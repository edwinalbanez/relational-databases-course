const { Model, DataTypes, Sequelize } = require('sequelize')

const { sequelize } = require('../util/db')

class Blog extends Model {}

Blog.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  author: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  title: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  url: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  likes: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  writtenYear: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: Sequelize.literal('EXTRACT(YEAR FROM NOW())'),
    validate: {
      isInt: {
        msg: 'Year must be a integer'
      },
      min: {
        args: [1991],
        msg: 'Year cannot be earlier than 1991'
      },
      max: {
        args: [new Date().getFullYear()],
        msg: `Year cannot be later than ${new Date().getFullYear()}`
      }
    }
  }

}, {
  sequelize,
  underscored: true,
  timestamps: true,
  modelName: 'blog'
})

module.exports = Blog