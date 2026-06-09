import { pool } from "../../database/conn.js";
import systemLogProcess from "../log/SystemLogProcessModel.js";

const usersRoute = "/users";

export async function getUsers() {
  try {
    const result = await pool.query("SELECT * FROM usuario ORDER BY id");

    const users = result.rows;

    await systemLogProcess(
      usersRoute,
      "Usuários listados com sucesso.",
      200,
      "GET",
    );

    return {
      success: true,
      users,
    };
  } catch (error) {
    console.log(error);

    await systemLogProcess(usersRoute, error.message, 500, "GET");

    return {
      success: false,
      message: "Erro no banco de dados, favor tentar novamente mais tarde.",
    };
  }
}

export async function editUser(id, nome, email) {
  try {
    const result = await pool.query(
      "UPDATE usuario SET nome = $1, email = $2 WHERE id = $3",
      [nome, email, id],
    );

    await systemLogProcess(
      usersRoute,
      "Usuário atualizado com sucesso.",
      200,
      "PUT",
    ).catch(() => {});

    return {
      success: true,
      message: "Usuário atualizado com sucesso.",
    };
  } catch (error) {
    console.error(error);

    await systemLogProcess(usersRoute, error.message, 500, "PUT").catch(
      () => {},
    );

    return {
      success: false,
      message: "Erro ao atualizar usuário.",
    };
  }
}

export async function deleteUser(id) {
  try {
    const result = await pool.query("DELETE FROM usuario WHERE id = $1", [id]);

    await systemLogProcess(
      usersRoute,
      "Usuário deletado com sucesso.",
      200,
      "DELETE",
    ).catch(() => {});

    return {
      success: true,
      message: "Usuário deletado com sucesso.",
    };
  } catch (error) {
    console.error(error);
    await systemLogProcess(usersRoute, error.message, 500, "DELETE").catch(
      () => {},
    );

    return {
      success: false,
      message: "Erro ao deletar usuário.",
    };
  }
}
