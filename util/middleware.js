const errorHandler = (error, req, res, next) => {
  if (error.name.includes('Sequelize')) {
    res.status(418).json({ error })
    // return res.status(400).json({
    //   error: error.errors.map((err) => err.message)
    // })
  }

  next(error)
}

module.exports = {
    errorHandler
}