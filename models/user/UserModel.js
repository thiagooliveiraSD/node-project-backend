import { pool } from '../../database/conn.js';

export async function getUsers() {

    const sql = await pool.query(
        'SELECT * FROM usuario'
    );

    return sql.rows;
}