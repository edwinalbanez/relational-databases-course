const router = require('express').Router()
const { User, Blog } = require('../models')

router.get('/', async(req, res) => {
    const users = await User.findAll({
        include: {
            model: Blog,
            attributes: {
                exclude: ['userId']
            }
        },
        attributes: {
            exclude: ['createdAt', 'updatedAt']
        }
    })

    res.json(users)
})

router.post('/', async(req, res, next) => {
    try {
       const user = await User.create(req.body)
       res.json(user) 
       
    } catch (error) {
        next(error)
    }
})

router.get('/:id', async(req, res) => {
    let where = {}
    if (req.query.read === 'true') {
        where.isRead = true

    } else if (req.query.read === 'false') {
        where.isRead = false   
    }

    const user = await User.findByPk(req.params.id, {
        attributes: ['name', 'username'],
        include: {
            model: Blog,
            as: 'readings',
            attributes: { exclude: ['createdAt', 'updatedAt', 'userId'] },
            through: {
                attributes: ['id','isRead'],
                where
            }
        }
    })
    if (user) {
        res.json(user)
    } else {
        res.status(404).end()
    }
})

router.put('/:username', async(req, res) => {
    const user = await User.findOne({
        where: { username: req.params.username }
    })

    if (!user) {
        return res.status(404).end()
    }

    user.username = req.body.username
    await user.save()
    
    res.json(user)
})

module.exports = router