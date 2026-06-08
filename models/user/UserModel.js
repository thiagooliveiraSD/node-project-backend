import { pool } from '../../database/conn.js';
import systemLogProcess from '../log/SystemLogProcessModel.js';

const usersRoute = "/users";

export async function getUsers() {
    try{

        const result = await pool.query(
            'SELECT * FROM usuario'
        );

        const users = result.rows;

        await systemLogProcess(usersRoute, "Usuários listados com sucesso.", 200, "GET");
        
        return {
          success: true,
          users
        };
              
    } catch (error){
        console.log(error);
        
        await systemLogProcess(usersRoute, error.message, 500, "GET");
        
        return {
          success: false,
          message: "Erro no banco de dados, favor tentar novamente mais tarde.",
        };
    }
}