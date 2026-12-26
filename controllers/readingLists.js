const router = require('express').Router()
const { ReadingList, User, Blog } = require('../models')

router.post('/', async(req, res, next) => {
    try {
        const { userId, blogId } = req.body;
        const user = await User.findByPk(userId);
        const blog = await Blog.findByPk(blogId)

        if (user && blog) {
            const readingList = await ReadingList.create({...req.body})
            res.status(201).json(readingList)

        } else if (!user) {
            return res.status(404).json({ error: 'User not found'})

        } else if (!blog) {
            return res.status(404).json({ error: 'Blog not found'})
            
        }

    } catch (error) {
        next(error)
    }
})

module.exports = router