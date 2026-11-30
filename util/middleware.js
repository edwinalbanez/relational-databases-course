const errorHandler = (error, req, res, next) => {
  if (error.name === 'SequelizeValidationError') {
    res.status(400).json({
      message: error.errors.map((err) => err.message)
    })
  }

  next(error)
}

module.exports = {
    errorHandler
}