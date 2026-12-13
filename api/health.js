export default function handler(req, res) {
  res.status(200).json({
    status: "ok",
    message: "Everyday Fashion API is running"
  });
}
