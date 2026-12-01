import express from 'express'
import bodyParser from "body-parser"
import { router } from './controller/banking.controller.js'
export const app = express()

const port = 3000

app.use(bodyParser.json({ limit: '5mb' }))

app.use('/', router)

app.listen(port, () => {
  console.log(`Banking API listening on port ${port}`)
})
