const express = require('express')
const Html = require('@kitajs/html')
const db = require('../lib/db')
const router = express.Router()

const FRUITS = [
  'Apple', 'Apricot', 'Avocado', 'Banana', 'Blackberry', 'Blueberry',
  'Cherry', 'Coconut', 'Date', 'Elderberry', 'Fig', 'Grape', 'Grapefruit',
  'Guava', 'Honeydew', 'Kiwi', 'Lemon', 'Lime', 'Lychee', 'Mango',
  'Nectarine', 'Orange', 'Papaya', 'Peach', 'Pear', 'Pineapple',
  'Plum', 'Pomegranate', 'Quince', 'Raspberry', 'Strawberry', 'Watermelon',
]

let count = 0

// --- Counter ---

router.get('/counter/increment', (req, res) => {
  count++
  const html = <span class="counter__value" id="count">{count}</span>
  res.type('html').send(html)
})

router.get('/counter/decrement', (req, res) => {
  count--
  const html = <span class="counter__value" id="count">{count}</span>
  res.type('html').send(html)
})

// --- Live search ---

router.get('/search', (req, res) => {
  const q = (req.query.q || '').toLowerCase().trim()
  if (!q) return res.type('html').send('')

  const results = FRUITS.filter(f => f.toLowerCase().includes(q))
  const html = results.length
    ? results.map(f => <li class="results-list__item">{f}</li>).join('')
    : <li class="results-list__item results-list__item--empty">No results for "{q}"</li>

  res.type('html').send(html)
})

// --- Todo list ---

router.post('/todos', (req, res) => {
  const text = req.body.text?.trim()
  if (!text) return res.status(400).type('html').send('')

  const { lastInsertRowid: id } = db.prepare('INSERT INTO todos (text) VALUES (?)').run(text)

  const html = (
    <li class="todo-list__item" id={`todo-${id}`}>
      <span class="todo-list__text">{text}</span>
      <button
        class="btn btn--danger btn--sm"
        hx-delete={`/api/todos/${id}`}
        hx-target={`#todo-${id}`}
        hx-swap="outerHTML swap:200ms"
        hx-confirm="Delete this item?"
      >Delete</button>
    </li>
  )
  res.type('html').send(html)
})

router.delete('/todos/:id', (req, res) => {
  db.prepare('DELETE FROM todos WHERE id = ?').run(Number(req.params.id))
  res.type('html').send('')
})

// --- Lazy load ---

router.get('/lazy', (req, res) => {
  setTimeout(() => {
    const html = (
      <div class="lazy-content__result">
        <strong>Loaded at {new Date().toLocaleTimeString()}</strong>
        <p>This simulates a slow database query or third-party API call.</p>
      </div>
    )
    res.type('html').send(html)
  }, 800)
})

// --- Inline edit ---

router.get('/edit', (req, res) => {
  const html = (
    <div id="editable-field">
      <form
        hx-put="/api/edit"
        hx-target="#editable-field"
        hx-swap="outerHTML"
        class="form form--inline"
      >
        <div class="form__group">
          <input type="text" name="value" class="input" value="Hello from the server" autofocus />
          <button type="submit" class="btn btn--primary btn--sm">Save</button>
          <button
            type="button"
            hx-get="/api/edit/cancel"
            hx-target="#editable-field"
            hx-swap="outerHTML"
            class="btn btn--secondary btn--sm"
          >Cancel</button>
        </div>
      </form>
    </div>
  )
  res.type('html').send(html)
})

router.put('/edit', (req, res) => {
  const value = req.body.value?.trim() || 'Hello from the server'
  const html = (
    <div id="editable-field">
      <span class="editable-value">
        {value}
        <button
          hx-get="/api/edit"
          hx-target="#editable-field"
          hx-swap="outerHTML"
          class="btn btn--secondary btn--sm"
        >Edit</button>
      </span>
    </div>
  )
  res.type('html').send(html)
})

router.get('/edit/cancel', (req, res) => {
  const html = (
    <div id="editable-field">
      <span class="editable-value">
        Hello from the server
        <button
          hx-get="/api/edit"
          hx-target="#editable-field"
          hx-swap="outerHTML"
          class="btn btn--secondary btn--sm"
        >Edit</button>
      </span>
    </div>
  )
  res.type('html').send(html)
})

module.exports = router
