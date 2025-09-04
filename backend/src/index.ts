import express from 'express'
import 'dotenv/config'

import { errorHandler } from './middlewares/error.handler'
import authRoutes from './routes/auth.routes'
import userRoutes from './routes/user.routes'
import contractsRoutes from './routes/contracts.routes'

const app = express()
const port = 3333

app.use(express.json())

app.use('/auth', authRoutes)
app.use('/user', userRoutes)
app.use('/contracts', contractsRoutes)
app.use(errorHandler)

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});