// import mysql from 'mysql2/promise';

// Mocked pool for when the database is disconnected
export const pool = { query: async () => [[]] } as any;

/*
export const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Default XAMPP has no password
  database: 'adyeldb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
*/

export async function query(sql: string, values: any[] = []) {
  console.log('Database is disconnected, returning empty array for query.');
  return [];
  
  /*
  try {
    const [results] = await pool.query(sql, values);
    return results;
  } catch (error) {
    console.error('Database Error: ', error);
    throw error;
  }
  */
}
