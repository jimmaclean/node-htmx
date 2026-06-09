const Html = require('@kitajs/html')

function Base({ title = 'Node HTMX', children }) {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <link rel="stylesheet" href="/css/main.css" />
        <script src="https://unpkg.com/htmx.org@2.0.0" defer></script>
      </head>
      <body>
        <nav class="nav">
          <span class="nav__brand">Node + HTMX</span>
          <div class="nav__links">
            <a href="/" class="nav__link">Home</a>
            <a href="/examples" class="nav__link">Examples</a>
          </div>
        </nav>
        <main class="main">
          {children}
        </main>
      </body>
    </html>
  )
}

module.exports = Base
