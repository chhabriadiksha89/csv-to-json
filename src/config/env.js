require('dotenv').config()

module.exports = {
    PORT: process.env.PORT || 4000,
    CSV_PATH: process.env.CSV_PATH,
    DB_URL: process.env.DB_URL,
    BATCH_SIZE: parseInt(process.env.BATCH_SIZE  || '1000',10)
}