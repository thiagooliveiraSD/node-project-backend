import { pool } from '../database/conn.js';

export async function getUsers() {

    const sql = await pool.query(
        'SELECT * FROM usuario'
    );

    return sql.rows;
}

export async function login(email, senha) {

    try {

        const sql = await pool.query(
            'SELECT * FROM usuario WHERE email = $1 AND senha = $2',
            [email, senha]
        );

        if (sql.rowCount > 0) {

            return {
                success: true
            };

        } else {

            return {
                success: false,
                message: 'Usuário ou senha inválido.'
            };
        }

    } catch (e) {

        console.log(e);

        return {
            success: false,
            message: 'Erro no banco de dados, tente novamente mais tarde.'
        };
    }
}