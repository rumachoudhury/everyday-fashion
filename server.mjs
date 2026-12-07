import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";
import {
  randomBytes,
  randomUUID,
  scryptSync,
  timingSafeEqual,
} from "node:crypto";

const root = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.API_PORT ?? 3001);
const products = JSON.parse(
  readFileSync(join(root, "src/data/products.json"), "utf8"),
);
const database = new DatabaseSync(
  process.env.DATABASE_PATH ?? join(root, "everyday-fashion.sqlite"),
);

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
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS cart_items (
    session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    PRIMARY KEY (session_id, product_id)
  );
  CREATE TABLE IF NOT EXISTS wishlist_items (
    session_id TEXT NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    PRIMARY KEY (session_id, product_id)
  );
  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    session_id TEXT NOT NULL REFERENCES sessions(id),
    user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
    email TEXT NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    postal_code TEXT NOT NULL,
    total REAL NOT NULL,
    status TEXT NOT NULL DEFAULT 'demo_placed',
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS order_items (
    order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES products(id),
    product_name TEXT NOT NULL,
    unit_price REAL NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    PRIMARY KEY (order_id, product_id)
  );
  CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    email TEXT PRIMARY KEY,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS contact_messages (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    topic TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL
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
const findSession = database.prepare(`
  SELECT sessions.id, sessions.user_id AS userId, users.email
  FROM sessions LEFT JOIN users ON users.id = sessions.user_id
  WHERE sessions.id = ?
`);
const createSession = database.prepare(
  "INSERT INTO sessions (id, created_at) VALUES (?, ?)",
);
const userByEmail = database.prepare(
  "SELECT id, email, password_hash AS passwordHash FROM users WHERE email = ?",
);
const createUser = database.prepare(
  "INSERT INTO users (id, email, password_hash, created_at) VALUES (?, ?, ?, ?)",
);
const setSessionUser = database.prepare(
  "UPDATE sessions SET user_id = ? WHERE id = ?",
);
const getCartItems = database.prepare(
  "SELECT product_id AS productId, quantity FROM cart_items WHERE session_id = ? ORDER BY rowid",
);
const getWishlistItems = database.prepare(
  "SELECT product_id AS productId FROM wishlist_items WHERE session_id = ? ORDER BY rowid",
);
const productExists = database.prepare("SELECT id FROM products WHERE id = ?");
const deleteCart = database.prepare(
  "DELETE FROM cart_items WHERE session_id = ?",
);
const addCartItem = database.prepare(
  "INSERT INTO cart_items (session_id, product_id, quantity) VALUES (?, ?, ?)",
);
const deleteWishlist = database.prepare(
  "DELETE FROM wishlist_items WHERE session_id = ?",
);
const addWishlistItem = database.prepare(
  "INSERT INTO wishlist_items (session_id, product_id) VALUES (?, ?)",
);
const createOrder = database.prepare(`
  INSERT INTO orders (id, session_id, user_id, email, first_name, last_name, address, city, postal_code, total, created_at)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);
const createOrderItem = database.prepare(`
  INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity)
  VALUES (?, ?, ?, ?, ?)
`);
const getOrderList = database.prepare(`
  SELECT id, email, first_name AS firstName, last_name AS lastName,
         address, city, postal_code AS postalCode, total, status, created_at AS createdAt
  FROM orders WHERE session_id = ? OR user_id = ? ORDER BY created_at DESC
`);
const getOrderItems = database.prepare(`
  SELECT product_id AS productId, product_name AS productName,
         unit_price AS unitPrice, quantity FROM order_items WHERE order_id = ?
`);
const getCartProducts = database.prepare(`
  SELECT products.id, products.name, products.price, cart_items.quantity
  FROM cart_items JOIN products ON products.id = cart_items.product_id
  WHERE cart_items.session_id = ?
`);
const addSubscriber = database.prepare(
  "INSERT OR IGNORE INTO newsletter_subscribers (email, created_at) VALUES (?, ?)",
);
const addContactMessage = database.prepare(`
  INSERT INTO contact_messages (id, name, email, topic, message, created_at)
  VALUES (?, ?, ?, ?, ?, ?)
`);

function parseCookies(request) {
  return Object.fromEntries(
    (request.headers.cookie ?? "")
      .split(";")
      .map((cookie) => cookie.trim().split("="))
      .filter(([name, value]) => name && value)
      .map(([name, ...value]) => [name, decodeURIComponent(value.join("="))]),
  );
}

function currentSession(request) {
  const sessionId = parseCookies(request).everyday_session;
  return sessionId ? findSession.get(sessionId) : undefined;
}

function validEmail(value) {
  return (
    typeof value === "string" &&
    value.length <= 254 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  );
}

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function passwordsMatch(password, storedHash) {
  const [salt, expectedHash] = storedHash.split(":");
  if (!salt || !expectedHash) return false;
  const actual = Buffer.from(
    scryptSync(password, salt, 64).toString("hex"),
    "hex",
  );
  const expected = Buffer.from(expectedHash, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

function transaction(callback) {
  database.exec("BEGIN IMMEDIATE");
  try {
    const result = callback();
    database.exec("COMMIT");
    return result;
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
}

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

  if (request.method === "GET" && url.pathname === "/api/session") {
    let session = currentSession(request);
    if (!session) {
      const id = randomUUID();
      createSession.run(id, new Date().toISOString());
      const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
      response.setHeader(
        "Set-Cookie",
        `everyday_session=${encodeURIComponent(id)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000${secure}`,
      );
      session = findSession.get(id);
    }
    const items = getCartItems.all(session.id);
    sendJson(response, 200, {
      user: session.userId
        ? { id: session.userId, email: session.email }
        : null,
      cart: items.flatMap(({ productId, quantity }) =>
        Array(quantity).fill(productId),
      ),
      wishlist: getWishlistItems.all(session.id).map((item) => item.productId),
    });
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/auth/register") {
    const session = currentSession(request);
    if (!session) {
      sendJson(response, 401, { error: "Start a session before registering" });
      return;
    }
    try {
      const body = await readJson(request);
      const email =
        typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
      const password = typeof body.password === "string" ? body.password : "";
      if (!validEmail(email) || password.length < 8 || password.length > 200) {
        sendJson(response, 400, {
          error: "Enter a valid email and a password of at least 8 characters",
        });
        return;
      }
      const id = randomUUID();
      try {
        createUser.run(
          id,
          email,
          hashPassword(password),
          new Date().toISOString(),
        );
      } catch (error) {
        if (error.code === "ERR_SQLITE_CONSTRAINT_UNIQUE") {
          sendJson(response, 409, {
            error: "An account with that email already exists",
          });
          return;
        }
        throw error;
      }
      setSessionUser.run(id, session.id);
      sendJson(response, 201, { user: { id, email } });
    } catch (error) {
      sendJson(response, error instanceof SyntaxError ? 400 : 500, {
        error:
          error instanceof SyntaxError
            ? "Invalid request body"
            : "Unable to create account",
      });
    }
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/auth/login") {
    const session = currentSession(request);
    if (!session) {
      sendJson(response, 401, { error: "Start a session before signing in" });
      return;
    }
    try {
      const body = await readJson(request);
      const email =
        typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
      const password = typeof body.password === "string" ? body.password : "";
      const user = userByEmail.get(email);
      if (!user || !passwordsMatch(password, user.passwordHash)) {
        sendJson(response, 401, { error: "Email or password is incorrect" });
        return;
      }
      setSessionUser.run(user.id, session.id);
      sendJson(response, 200, { user: { id: user.id, email: user.email } });
    } catch (error) {
      sendJson(response, error instanceof SyntaxError ? 400 : 500, {
        error:
          error instanceof SyntaxError
            ? "Invalid request body"
            : "Unable to sign in",
      });
    }
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/auth/logout") {
    const session = currentSession(request);
    if (session) setSessionUser.run(null, session.id);
    sendJson(response, 200, { user: null });
    return;
  }

  if (url.pathname === "/api/cart" && request.method === "GET") {
    const session = currentSession(request);
    if (!session) {
      sendJson(response, 401, { error: "Session required" });
      return;
    }
    const items = getCartItems.all(session.id);
    sendJson(
      response,
      200,
      items.flatMap(({ productId, quantity }) =>
        Array(quantity).fill(productId),
      ),
    );
    return;
  }

  if (url.pathname === "/api/cart" && request.method === "PUT") {
    const session = currentSession(request);
    if (!session) {
      sendJson(response, 401, { error: "Session required" });
      return;
    }
    try {
      const body = await readJson(request);
      if (
        !Array.isArray(body.items) ||
        body.items.length > 100 ||
        body.items.some((id) => !Number.isInteger(id) || !productExists.get(id))
      ) {
        sendJson(response, 400, { error: "Cart contains invalid items" });
        return;
      }
      const quantities = new Map();
      for (const id of body.items)
        quantities.set(id, (quantities.get(id) ?? 0) + 1);
      transaction(() => {
        deleteCart.run(session.id);
        for (const [productId, quantity] of quantities)
          addCartItem.run(session.id, productId, quantity);
      });
      sendJson(response, 200, body.items);
    } catch (error) {
      sendJson(response, error instanceof SyntaxError ? 400 : 500, {
        error: "Unable to save cart",
      });
    }
    return;
  }

  if (url.pathname === "/api/wishlist" && request.method === "GET") {
    const session = currentSession(request);
    if (!session) {
      sendJson(response, 401, { error: "Session required" });
      return;
    }
    sendJson(
      response,
      200,
      getWishlistItems.all(session.id).map((item) => item.productId),
    );
    return;
  }

  if (url.pathname === "/api/wishlist" && request.method === "PUT") {
    const session = currentSession(request);
    if (!session) {
      sendJson(response, 401, { error: "Session required" });
      return;
    }
    try {
      const body = await readJson(request);
      const ids = [...new Set(body.productIds)];
      if (
        !Array.isArray(body.productIds) ||
        ids.length > 100 ||
        ids.some((id) => !Number.isInteger(id) || !productExists.get(id))
      ) {
        sendJson(response, 400, {
          error: "Wishlist contains invalid products",
        });
        return;
      }
      transaction(() => {
        deleteWishlist.run(session.id);
        for (const productId of ids) addWishlistItem.run(session.id, productId);
      });
      sendJson(response, 200, ids);
    } catch (error) {
      sendJson(response, error instanceof SyntaxError ? 400 : 500, {
        error: "Unable to save wishlist",
      });
    }
    return;
  }

  if (url.pathname === "/api/orders" && request.method === "GET") {
    const session = currentSession(request);
    if (!session) {
      sendJson(response, 401, { error: "Session required" });
      return;
    }
    const orders = getOrderList
      .all(session.id, session.userId ?? "")
      .map((order) => ({
        ...order,
        items: getOrderItems.all(order.id),
      }));
    sendJson(response, 200, orders);
    return;
  }

  if (url.pathname === "/api/orders" && request.method === "POST") {
    const session = currentSession(request);
    if (!session) {
      sendJson(response, 401, { error: "Session required" });
      return;
    }
    try {
      const body = await readJson(request);
      const fields = ["firstName", "lastName", "address", "city", "postalCode"];
      const values = Object.fromEntries(
        fields.map((field) => [
          field,
          typeof body[field] === "string" ? body[field].trim() : "",
        ]),
      );
      const email =
        typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
      if (
        !validEmail(email) ||
        Object.values(values).some((value) => !value || value.length > 200)
      ) {
        sendJson(response, 400, {
          error: "Complete all shipping fields with valid details",
        });
        return;
      }
      const items = getCartProducts.all(session.id);
      if (items.length === 0) {
        sendJson(response, 409, { error: "Your cart is empty" });
        return;
      }
      const orderId = randomUUID();
      const total = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      );
      const createdAt = new Date().toISOString();
      transaction(() => {
        createOrder.run(
          orderId,
          session.id,
          session.userId,
          email,
          values.firstName,
          values.lastName,
          values.address,
          values.city,
          values.postalCode,
          total,
          createdAt,
        );
        for (const item of items)
          createOrderItem.run(
            orderId,
            item.id,
            item.name,
            item.price,
            item.quantity,
          );
        deleteCart.run(session.id);
      });
      sendJson(response, 201, {
        id: orderId,
        total,
        status: "demo_placed",
        createdAt,
      });
    } catch (error) {
      sendJson(response, error instanceof SyntaxError ? 400 : 500, {
        error: "Unable to place order",
      });
    }
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/newsletter") {
    try {
      const body = await readJson(request);
      const email =
        typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
      if (!validEmail(email)) {
        sendJson(response, 400, { error: "Enter a valid email address" });
        return;
      }
      addSubscriber.run(email, new Date().toISOString());
      sendJson(response, 201, { subscribed: true });
    } catch (error) {
      sendJson(response, error instanceof SyntaxError ? 400 : 500, {
        error: "Unable to save subscription",
      });
    }
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/contact") {
    try {
      const body = await readJson(request);
      const name = typeof body.name === "string" ? body.name.trim() : "";
      const email =
        typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
      const topic = typeof body.topic === "string" ? body.topic.trim() : "";
      const message =
        typeof body.message === "string" ? body.message.trim() : "";
      if (
        !name ||
        name.length > 120 ||
        !validEmail(email) ||
        !topic ||
        topic.length > 120 ||
        !message ||
        message.length > 5000
      ) {
        sendJson(response, 400, {
          error: "Complete the form with valid details",
        });
        return;
      }
      const id = randomUUID();
      addContactMessage.run(
        id,
        name,
        email,
        topic,
        message,
        new Date().toISOString(),
      );
      sendJson(response, 201, { id, received: true });
    } catch (error) {
      sendJson(response, error instanceof SyntaxError ? 400 : 500, {
        error: "Unable to save message",
      });
    }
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
