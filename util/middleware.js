const { Blog, User, Session, ReadingList } = require("../models")
const { fn, col } = require('sequelize')
const jwt = require('jsonwebtoken')
const { SECRET } = require('../util/config')

const errorHandler = (error, req, res, next) => {
  if (error.name === 'SequelizeValidationError') {
    return res.status(400).json({
      error: error.errors.map((err) => err.message)
    })
  } else {
    res.status(500).json(error)
  }

}

const getAuthors = async (req, res) => {
  const authors = await Blog.findAll({
    attributes: [
      'author',
      [fn('COUNT', col('author')), 'blogs'],
      [fn('SUM', col('likes')), 'likes']
    ],
    group: 'author',
    order: [
      ['likes', 'DESC']
    ]
  })

  res.json(authors)
}

const tokenExtractor = async(req, res, next) => {
  const authorization = req.get('authorization')
  if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
    const token = authorization.substring(7)

    const session = await Session.findOne({
      where: { token },
      include: {
        model: User,
        attributes: ['username', 'disabled']
      }
    })   

    if (!session) {
      return res.status(401).json({ error: 'Session expired. Please log in'})
    }

    if (session.user.disabled) {
      await session.destroy()
      return res.status(403).json({ error: 'user disabled' })
    }

    let decodedToken = null
    try {
      decodedToken = jwt.verify(token, SECRET)
    } catch (error) {
      return res.status(401).json({ error: 'Token invalid'})
    }

    req.token = token
    req.decodedToken = decodedToken
    
  } else {
    return res.status(401).json({ error: 'Token missing' })
  }

  next()

}

const reset = async (req, res) => {
  await ReadingList.destroy({ truncate: true, restartIdentity: true})
  await Session.destroy({ truncate: true, restartIdentity: true})
  await Blog.destroy({ truncate: true, cascade: true, restartIdentity: true })
  await User.destroy({ truncate: true, cascade: true, restartIdentity: true })
  res.status(204).end()
}

module.exports = {
  errorHandler,
  getAuthors,
  tokenExtractor,
  reset
}