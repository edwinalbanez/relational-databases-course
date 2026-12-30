const router = require('express').Router()
const { ReadingList, User, Blog } = require('../models')
const { tokenExtractor } = require('../util/middleware')

router.post('/', async (req, res, next) => {
    try {
        const { userId, blogId } = req.body

        if (!userId) {
            return res.status(400).json({error: '"userId" is missing'})
            
        } else if(!blogId) {
            return res.status(400).json({error: '"blogId" is missing'})
        }

        const duplicateReadingList = await ReadingList.findOne({
            where: {
                userId,
                blogId
            }
        })

        if (duplicateReadingList) {
            return res.status(400).json({ error: 'Blog is already in the reading list' })
        }

        const user = await User.findByPk(userId)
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

    if (req.decodedToken.id !== readingList.userId) {
        return res.status(401).json({ error: 'You cannot mark this blog as read' })
    }

    readingList.read = req.body.read

    try {
        await readingList.save()
        res.status(200).json(readingList)

    } catch (error) {
        next(error)
    }
})

module.exports = router