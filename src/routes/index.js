const express = require("express");
const router = express.Router();
const { render } = require("../lib/render");
const Home = require("../views/pages/Home");
const Examples = require("../views/pages/Examples");

let count = 0;

router.get("/", (req, res) => {
  const html = render(res, Home, { count });
  res.type("html").send(html);
});

router.get("/examples", (req, res) => {
  const html = render(res, Examples);
  res.type("html").send(html);
});

module.exports = router;
