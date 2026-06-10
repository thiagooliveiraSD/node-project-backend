import { pool } from "../../database/conn.js";
import systemLogProcess from "../log/SystemLogModel.js";
import bcrypt from "bcryptjs";

const authRoute = "/auth";

export async function login(email, password) {
  try {
    const result = await pool.query("SELECT * FROM usuario WHERE email = $1", [
      email,
    ]);

    if (result.rowCount === 0) {
      const message = "Email ou senha inválido.";

      await systemLogProcess(authRoute, message, 404, "POST");

      return {
        success: false,
        message,
      };
    }

    const user = result.rows[0];

    const validatedPassword = await bcrypt.compare(password, user.senha);

    if (validatedPassword) {
      await pool.query(
        "INSERT INTO log_acesso (usuario, data) VALUES ($1, NOW())",
        [user.email],
      );

      await systemLogProcess(
        authRoute,
        `Login realizado pelo usuário ${user.id}`,
        200,
        "POST",
      );

      return {
        success: true,

        user: {
          id: user.id,
          email: user.email,
          nome: user.nome,
        },
      };
    } else {
      const message = "Email ou senha inválido.";

      await systemLogProcess(authRoute, message, 401, "POST");

      return {
        success: false,
        message,
      };
    }
  } catch (error) {
    console.log(error);

    await systemLogProcess(authRoute, error.message, 500, "POST");

    return {
      success: false,
      message: "Erro no banco de dados, favor tentar novamente mais tarde.",
    };
  }
}

export async function register(name, email, password) {
  try {
    const result = await pool.query("SELECT * FROM usuario WHERE email = $1", [
      email,
    ]);

    if (result.rowCount > 0) {
      const message = "Já existe um usuário com esse e-mail.";

      await systemLogProcess(authRoute, message, 409, "POST");

      return {
        success: false,
        message,
      };
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO usuario (nome, email, senha) VALUES ($1, $2, $3)",
      [name, email, passwordHash],
    );

    await systemLogProcess(authRoute, "Usuário registrado", 201, "POST");

    return {
      success: true,
      message: "Cadastro realizado com sucesso.",
    };
  } catch (error) {
    console.log(error);

    await systemLogProcess(authRoute, error.message, 500, "POST");

    return {
      success: false,
      message: "Erro no banco de dados, favor tentar novamente mais tarde.",
    };
  }
}
