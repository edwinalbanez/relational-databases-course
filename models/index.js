const User = require('./user')
const Blog = require('./blog')
const ReadingList = require('./readingList')

User.hasMany(Blog)
Blog.belongsTo(User)

User.belongsToMany(Blog, { through: ReadingList, as: 'readings' })
Blog.belongsToMany(User, { through: ReadingList })

// const syncModels = async() => {
//   await User.sync({ alter: true})
//   await Blog.sync({ alter: true})
// }

module.exports = {
  User,
  Blog,
  ReadingList
  // syncModels
}