import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
}))

app.use(express.json({limit: '16kb'}))
app.use(express.urlencoded({extended: true, limit: '16kb'}))
app.use(express.static('public'))
app.use(cookieParser())

// router declaration
import userRouter from './routes/user.router.js'
import tweetRouter from './routes/tweet.router.js'

app.use('/api/v1/users', userRouter)
app.use('/api/v1/tweets', tweetRouter)

// http://localhost:8000/api/v1/users/register   // demo url

export { app }