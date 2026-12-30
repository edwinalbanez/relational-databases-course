const router = require('express').Router()
const { Session } = require('../models')
const { tokenExtractor } = require('../util/middleware')

router.delete('/', tokenExtractor, async(req, res) => {
    const session = await Session.findOne({ where: { token: req.token }})
    if (session) {
        await session.destroy() 
    }
    
    res.status(202).end()
})

module.exports = router