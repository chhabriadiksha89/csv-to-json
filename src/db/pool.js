const { Pool } = require('pg')
const { DB_URL } = require('../config/env');

const pool = new Pool({ connectionString : DB_URL });


module.exports = pool;