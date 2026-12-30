const express = require('express')
const app = express()

const { connectToDatabase } = require('./util/db')
// const { syncModels } = require('./models')
const { PORT } = require('./util/config')

const loginRouter = require('./controllers/login')
const logoutRouter = require('./controllers/logout')
const blogsRouter = require('./controllers/blogs')
const usersRouter = require('./controllers/users')
const readingListsRouter = require('./controllers/readingLists')
const { errorHandler, getAuthors, reset } = require('./util/middleware')

app.use(express.json())

app.use('/api/login', loginRouter)
app.use('/api/logout', logoutRouter)
app.use('/api/users', usersRouter)
app.use('/api/blogs', blogsRouter)
app.use('/api/readinglists', readingListsRouter)


app.get('/api/authors', getAuthors)
app.post('/api/reset', reset)
app.get('/', (req, res) => res.status(200).end())

app.use(errorHandler)

const start = async () => {
  await connectToDatabase()
  // await syncModels()
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

start()