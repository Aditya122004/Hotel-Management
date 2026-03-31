const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'hotel',
  password: 'aditya',
  port: 5432,
});

module.exports = {
  query: (text, params) => {
    console.log(`Executing query: ${text}`);
    return pool.query(text, params);
  },
};