import express from "express";
import bodyParser from "body-parser";

const app = express();
const sites = new Map();

app.use(bodyParser.text({ type: "*/*" }));

// Upload HTML and get live URL
app.post("/upload", (req, res) => {
  const html = req.body;
  const randomId = Math.floor(Math.random() * 100000);
  const path = `/site-${randomId}`;
  sites.set(path, html);
  res.json({ url: `${req.protocol}://${req.get("host")}${path}` });
});

// Serve sites
app.get("/site-:id", (req, res) => {
  const path = `/site-${req.params.id}`;
  if (sites.has(path)) {
    res.type("html").send(sites.get(path));
  } else {
    res.status(404).send("<h1>404 - Not Found</h1>");
  }
});

app.listen(3000, () => console.log("✅ Server running on port 3000"));
