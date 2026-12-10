const router = require('express').Router()
const { Blog, User } = require('../models')
const jwt = require('jsonwebtoken')
const { SECRET } = require('../util/config')
const { Op } = require('sequelize')

const blogFinder = async(req, res, next) => {
  req.blog = await Blog.findByPk(req.params.id)

  if (!req.blog) {
    return res.status(404).end()
  }

  next()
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
    return res.status(401).json({ error: 'Token missing' })
  }

  next()

}

router.get('/', async(req, res) => {
  const { query } = req
  let where = {}

  if (query.search) {
    where = {
      [Op.or]: [
        {
          title: {
            [Op.iLike]: `%${query.search}%`
          }
        },
        {
          author: {
            [Op.iLike]: `%${query.search}%`
          }
        }
      ]
    }
  }

  const blogs = await Blog.findAll({
    include: {
      model: User,
      attributes: ['name']
    },
    where,
    order: [
      ['likes', 'DESC']
    ]
  })
  
  res.json(blogs)
})

router.post('/', tokenExtractor, async(req, res, next) => {
  try {
    const user = await User.findByPk(req.decodedToken.id)
    const blog = await Blog.create({...req.body, userId: user.id})

    res.json(blog)

  } catch(error) {
    next(error)
  }
})

router.get('/:id', blogFinder, async (req, res) => {
  res.json(req.blog)
})

router.put('/:id', blogFinder, async(req, res, next) => {
  try {
    req.blog.likes = req.body.likes
    await req.blog.save()
    
    res.json(req.blog)
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', tokenExtractor, blogFinder, async (req, res, next) => {
  try {
    const user = await User.findByPk(req.decodedToken.id)
    if (!user) {
      res.status(404).json({ error: 'User not found' })
    }

    if (user.id === req.blog.userId) {
      await req.blog.destroy()
      res.status(204).end()

    } else {
      res.status(403).json({ error: 'You cannot delete this blog' })
    }
  } catch (error) {
    next(error)
  }
})

module.exports = router