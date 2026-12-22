import express from 'express'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const app = express()
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dist = path.join(__dirname, 'dist')

app.disable('x-powered-by')
app.use('/assets', express.static(path.join(dist, 'assets'), {
  immutable: true,
  maxAge: '1y',
}))
app.use(express.static(dist, {maxAge: 0}))
app.use((_request, response) => {
  if (_request.path.startsWith('/assets/') || _request.path.startsWith('/favicon')) {
    response.sendStatus(404)
    return
  }
  response.set({
    'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
    'Pragma': 'no-cache',
    'Expires': '0',
  })
  response.sendFile(path.join(dist, 'index.html'))
})

const port = Number(process.env.PORT || 8080)
app.listen(port, '0.0.0.0', () => {
  console.log(`Client Project Billing listening on ${port}`)
})
