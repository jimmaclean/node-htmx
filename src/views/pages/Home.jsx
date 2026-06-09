const Html = require('@kitajs/html')
const Base = require('../layouts/Base')

function Home({ count }) {
  return (
    <Base title="Home — Node HTMX">
      <div class="hero">
        <h1>Hello, World!</h1>
        <p>Node.js + Express + JSX + HTMX + SCSS boilerplate</p>
        <a href="/examples" class="btn btn--primary btn--lg">View Examples</a>
      </div>

      <section class="card">
        <h2>Counter</h2>
        <p>Simple state mutation via HTMX GET — no page reload.</p>
        <div class="counter">
          <button
            hx-get="/api/counter/decrement"
            hx-target="#count"
            hx-swap="outerHTML"
            class="btn btn--secondary"
          >-</button>
          <span class="counter__value" id="count">{count}</span>
          <button
            hx-get="/api/counter/increment"
            hx-target="#count"
            hx-swap="outerHTML"
            class="btn btn--primary"
          >+</button>
        </div>
      </section>
    </Base>
  )
}

module.exports = Home
