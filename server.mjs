import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.API_PORT ?? 3001);
const products = JSON.parse(
  readFileSync(join(root, "src/data/products.json"), "utf8"),
);
const database = new DatabaseSync(join(root, "everyday-fashion.sqlite"));

database.exec(`
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price REAL NOT NULL,
    image TEXT NOT NULL,
    badge TEXT,
    color TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
    title TEXT NOT NULL,
    comment TEXT NOT NULL,
    date TEXT NOT NULL
  );
`);

const seedProduct = database.prepare(`
  INSERT OR IGNORE INTO products (id, name, category, price, image, badge, color)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);
for (const product of products) {
  seedProduct.run(
    product.id,
    product.name,
    product.category,
    product.price,
    product.image,
    product.badge ?? null,
    product.color,
  );
}

const getProducts = database.prepare(
  "SELECT id, name, category, price, image, badge, color FROM products ORDER BY id",
);
const getReviews = database.prepare(
  "SELECT id, product_id AS productId, name, rating, title, comment, date FROM reviews WHERE product_id = ? ORDER BY date DESC, rowid DESC",
);
const getProduct = database.prepare("SELECT id FROM products WHERE id = ?");
const insertReview = database.prepare(`
  INSERT INTO reviews (id, product_id, name, rating, title, comment, date)
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

function sendJson(response, status, data) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(data));
}

async function readJson(request) {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 16_384) {
      throw new Error("Request body is too large");
    }
  }
  return JSON.parse(body);
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", `http://${request.headers.host}`);
  if (request.method === "GET" && url.pathname === "/api/health") {
    sendJson(response, 200, { status: "ok", database: "sqlite" });
    return;
  }
  if (request.method === "GET" && url.pathname === "/api/products") {
    sendJson(response, 200, getProducts.all());
    return;
  }

  const productRoute = url.pathname.match(/^\/api\/products\/(\d+)\/reviews$/);
  if (!productRoute) {
    sendJson(response, 404, { error: "Route not found" });
    return;
  }

  const productId = Number(productRoute[1]);
  if (!getProduct.get(productId)) {
    sendJson(response, 404, { error: "Product not found" });
    return;
  }

  if (request.method === "GET") {
    sendJson(response, 200, getReviews.all(productId));
    return;
  }

  if (request.method === "POST") {
    try {
      const body = await readJson(request);
      const name = typeof body.name === "string" ? body.name.trim() : "";
      const title = typeof body.title === "string" ? body.title.trim() : "";
      const comment =
        typeof body.comment === "string" ? body.comment.trim() : "";
      const rating = Number(body.rating);
      if (
        name.length < 1 ||
        name.length > 80 ||
        title.length < 1 ||
        title.length > 120 ||
        comment.length < 1 ||
        comment.length > 2000 ||
        !Number.isInteger(rating) ||
        rating < 1 ||
        rating > 5
      ) {
        sendJson(response, 400, {
          error:
            "Please provide a valid name, title, comment, and 1-5 star rating",
        });
        return;
      }

      const review = {
        id: crypto.randomUUID(),
        productId,
        name,
        rating,
        title,
        comment,
        date: new Date().toISOString().slice(0, 10),
      };
      insertReview.run(
        review.id,
        review.productId,
        review.name,
        review.rating,
        review.title,
        review.comment,
        review.date,
      );
      sendJson(response, 201, review);
    } catch (error) {
      const status =
        error instanceof SyntaxError ||
        error.message === "Request body is too large"
          ? 400
          : 500;
      sendJson(response, status, {
        error: status === 400 ? "Invalid review data" : "Unable to save review",
      });
    }
    return;
  }

  response.setHeader("Allow", "GET, POST");
  sendJson(response, 405, { error: "Method not allowed" });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`SQLite API listening at http://127.0.0.1:${port}`);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    server.close(() => {
      database.close();
      process.exit(0);
    });
  });
}
