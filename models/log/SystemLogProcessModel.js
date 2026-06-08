import { pool } from "../../database/conn.js";

export default async function systemLogProcess(route, message = "", status, method) {
  try {

    const sql = await pool.query(
      "INSERT INTO log_processamento (rota, mensagem, status, metodo, data) VALUES ($1, $2, $3, $4, NOW())",
      [route, message, status, method],
    );

    return {
      success: true,
    };

  } catch (error) {
    console.log(error);

    return {
      success: false,
      message: "Erro ao registrar log de processamento, favor verificar.",
    };
  }
}
