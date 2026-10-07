kitten.db.counter ??= { count: 0 }

export default () => kitten.html`
  <h1>Counter, updated by a scheduled check</h1>
  <p id='count'>${kitten.db.counter.count}</p>
`
