import { pool } from '../database/conn.js';
import bcrypt from 'bcryptjs';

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

    } catch (error) {
        console.log(error);

        return {
            success: false,
            message: 'Erro no banco de dados, favor tentar novamente mais tarde.'
        };
    }
}

export async function register(name, email, password){
    try{
         const sql = await pool.query(
            'SELECT * FROM usuario WHERE email = $1',
            [email]
        );

        if (sql.rowCount > 0) {
            return {
                success: false,
                message: 'Já existe um usuário com esse e-mail.'
            };
        } else {

            const passwordHash = await bcrypt.hash(password, 10);   
            
            const sql = await pool.query(
                'INSERT INTO usuario (nome, email, senha) VALUES ($1, $2, $3)',
                [name, email, passwordHash]
            );

            return {
                success: true,
                message: 'Cadastro realizado com sucesso.'
            };
            
        }

    } catch (error){
        console.log(error);

        return {
            success: false,
            message: 'Erro no banco de dados, favor tentar novamente mais tarde.'
        };
    }
}