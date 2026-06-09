const Html = require("@kitajs/html");

function render(res, Component, props = {}) {
  return "<!DOCTYPE html>" + Html.createElement(Component, props);
}

module.exports = { render };
