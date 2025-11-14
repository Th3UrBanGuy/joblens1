const { Pool } = require('pg');

const pool = new Pool({
  connectionString: 'postgresql://neondb_owner:npg_I1ndmxS7gWJh@ep-misty-violet-adbbzxru-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};
