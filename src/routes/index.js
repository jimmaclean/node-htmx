const express = require("express");
const router = express.Router();
const { render } = require("../lib/render");
const db = require("../lib/db");
const Home = require("../views/pages/Home");
const Examples = require("../views/pages/Examples");

let count = 0;

router.get("/", (req, res) => {
  const html = render(res, Home, { count });
  res.type("html").send(html);
});

router.get("/examples", (req, res) => {
  const todos = db.prepare("SELECT * FROM todos ORDER BY id DESC").all();
  const html = render(res, Examples, { todos });
  res.type("html").send(html);
});

module.exports = router;
