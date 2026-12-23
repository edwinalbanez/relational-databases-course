const { Blog, User } = require("../models")
const { fn, col } = require('sequelize');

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

const reset = async (req, res) => {
  await Blog.destroy({ truncate: true, restartIdentity: true })
  await User.destroy({ truncate: true, cascade: true, restartIdentity: true })
  res.status(204).end()
}

module.exports = {
  errorHandler,
  getAuthors,
  reset
}