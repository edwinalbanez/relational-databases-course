const router = require('express').Router()
const { ReadingList, User, Blog } = require('../models')
const { tokenExtractor } = require('../util/middleware')

router.post('/', async (req, res, next) => {
    try {
        const { userId, blogId } = req.body;
        const user = await User.findByPk(userId);
        const blog = await Blog.findByPk(blogId)

        if (user && blog) {
            const readingList = await ReadingList.create({ ...req.body })
            res.status(201).json(readingList)

        } else if (!user) {
            return res.status(404).json({ error: 'User not found' })

        } else if (!blog) {
            return res.status(404).json({ error: 'Blog not found' })

        }

    } catch (error) {
        next(error)
    }
})

router.put('/:id', tokenExtractor, async (req, res, next) => {
    const readingList = await ReadingList.findByPk(req.params.id)

    if (!readingList) {
        return res.status(404).json({ error: 'Reading list not found' })
    }

    if (req.decodedToken.id === readingList.userId) {
        
        readingList.isRead = req.body.read
        try {
            await readingList.save()
            res.json(readingList)

        } catch (error) {
            next(error)
        }

    } else {
        res.status(401).json({ error: 'You cannot mark this blog as read'})

    }
})

module.exports = router