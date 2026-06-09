const Html = require('@kitajs/html')
const Base = require('../layouts/Base')

function Examples({ todos = [] }) {
  return (
    <Base title="Examples — Node HTMX">
      <h1 class="page-title">HTMX Examples</h1>

      <section class="card">
        <h2>Live Search</h2>
        <p>Results update as you type with a 300ms debounce — no submit needed.</p>
        <input
          type="search"
          name="q"
          placeholder="Search fruits..."
          class="input"
          hx-get="/api/search"
          hx-trigger="keyup changed delay:300ms"
          hx-target="#search-results"
          hx-swap="innerHTML"
        />
        <ul id="search-results" class="results-list"></ul>
      </section>

      <section class="card">
        <h2>Todo List</h2>
        <p>Add and remove items — each action sends a targeted HTTP request.</p>
        <form
          hx-post="/api/todos"
          hx-target="#todo-list"
          hx-swap="afterbegin"
          class="form"
        >
          <div class="form__group">
            <input
              type="text"
              name="text"
              placeholder="What needs doing?"
              class="input"
              required
            />
            <button type="submit" class="btn btn--primary">Add</button>
          </div>
        </form>
        <ul id="todo-list" class="todo-list">
          {todos.map(todo => (
            <li class="todo-list__item" id={`todo-${todo.id}`}>
              <span class="todo-list__text">{todo.text}</span>
              <button
                class="btn btn--danger btn--sm"
                hx-delete={`/api/todos/${todo.id}`}
                hx-target={`#todo-${todo.id}`}
                hx-swap="outerHTML swap:200ms"
                hx-confirm="Delete this item?"
              >Delete</button>
            </li>
          )).join('')}
        </ul>
      </section>

      <section class="card">
        <h2>Lazy Load</h2>
        <p>Fetch content on demand — useful for slow or conditional data.</p>
        <button
          hx-get="/api/lazy"
          hx-target="#lazy-content"
          hx-swap="innerHTML"
          hx-indicator="#lazy-spinner"
          hx-disable-elt="this"
          class="btn btn--primary"
        >
          Load Content
        </button>
        <span id="lazy-spinner" class="spinner htmx-indicator"> Loading...</span>
        <div id="lazy-content" class="lazy-content"></div>
      </section>

      <section class="card">
        <h2>Inline Edit</h2>
        <p>Click a value to edit it in-place — replaces the element on save.</p>
        <div id="editable-field">
          <span class="editable-value">
            Hello from the server
            <button
              hx-get="/api/edit"
              hx-target="#editable-field"
              hx-swap="outerHTML"
              class="btn btn--secondary btn--sm"
            >
              Edit
            </button>
          </span>
        </div>
      </section>
    </Base>
  )
}

module.exports = Examples
