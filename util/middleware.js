const { Blog, User } = require("../models")
const { fn, col } = require('sequelize')
const jwt = require('jsonwebtoken')
const { SECRET } = require('../util/config')

const errorHandler = (error, req, res, next) => {
  if (error.name === 'SequelizeValidationError') {
    return res.status(400).json({
      error: error.errors.map((err) => err.message)
    })
  }

  next(error)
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
    try {
      req.decodedToken = jwt.verify(authorization.substring(7), SECRET)
    } catch (error) {
      return res.status(401).json({ error: 'Token invalid'})
    }
  } else {
    return res.status(400).json({ error: 'Token missing' })
  }

  next()

}

const reset = async (req, res) => {
  await Blog.destroy({ truncate: true, restartIdentity: true })
  await User.destroy({ truncate: true, cascade: true, restartIdentity: true })
  res.status(204).end()
}

module.exports = {
  errorHandler,
  getAuthors,
  tokenExtractor,
  reset
}