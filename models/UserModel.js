import { pool } from '../database/conn.js';
import bcrypt from 'bcryptjs';

export async function getUsers() {

    const sql = await pool.query(
        'SELECT * FROM usuario'
    );

    return sql.rows;
}

export async function login(email, password) {

    try {
        const sql = await pool.query(
            'SELECT * FROM usuario WHERE email = $1',
            [email]
        );

        if (sql.rowCount === 0) {
            return {
                success: false,
                message: 'Email ou senha inválido.'
            };
        }

        const user = sql.rows[0];

        const validatedPassword = await bcrypt.compare(password, user.senha);

        if (validatedPassword) {

             const sql = await pool.query(
                'INSERT INTO log_acesso (usuario, data) VALUES ($1, NOW())',
                [user.email]
            );
            
            return {
                success: true
            };
            
        } else {
            return {
                success: false,
                message: 'Email ou senha inválido.'
            };
        }

    } catch (e) {
        console.log(e);

        return {
            success: false,
            message: 'Erro ao consultar no banco de dados.'
        };
    }
}