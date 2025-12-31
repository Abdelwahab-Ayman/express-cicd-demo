const express = require('express')
const app = express()

app.get('/', (req, res) => {
  res.send('<h1>🚀 CI/CD Pipeline is Working! Version 2.0</h1><p>Updated at: ' + new Date().toLocaleString() + '</p>')
})

const PORT = 8080

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})