const { Sequelize } = require('sequelize')
require('dotenv').config()
const path = require('path')

const isProduction = process.env.NODE_ENV === 'production'

let sequelize

if (isProduction) {
  sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      dialect: 'mysql',
      logging: false,
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
        // 🔥 ADICIONE ESTAS LINHAS:

        connectTimeout: 60000
      },
      pool: {
        max: 5,
        min: 0,
        acquire: 60000,
        idle: 10000
      }
    }
  )
} else {
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../database.sqlite'),
    logging: false
  })
  console.log('📦 Usando SQLite local (desenvolvimento)')
}

module.exports = { sequelize }