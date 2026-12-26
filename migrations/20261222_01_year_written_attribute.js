const { DataTypes, Sequelize } = require("sequelize")

module.exports = {
    up: async({ context: queryInterface }) => {
        
        await queryInterface.addColumn('blogs', 'written_year', {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: Sequelize.literal('EXTRACT(YEAR FROM NOW())'),
        })
    },
    down: async({ context: queryInterface}) => {
        await queryInterface.removeColumn('blogs', 'written_year')
    }
}