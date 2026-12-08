const errorHandler = (error, req, res, next) => {
  if (error.name.includes('Sequelize')) {
    return res.status(400).json({
      error: error.errors.map((err) => err.message)
    })
  }

  next(error)
}

module.exports = {
    errorHandler
}