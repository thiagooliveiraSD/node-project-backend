import { pool } from "../../database/conn.js";
import systemLogProcess from "../log/SystemLogModel.js";

const usersRoute = "/users";

export async function getUsers(user) {
  try {
    const result = await pool.query("SELECT * FROM usuario ORDER BY id");

    await systemLogProcess(
      usersRoute,
      `Usuários listados pelo usuário de ID: ${user?.id}`,
      200,
      "GET",
    ).catch(() => {});

    return {
      success: true,
      users: result.rows,
    };
  } catch (error) {
    console.log(error);

    await systemLogProcess(
      usersRoute,
      `Erro: ${error.message} - usuário ID: ${user?.id}`,
      500,
      "GET",
    ).catch(() => {});

    return {
      success: false,
      message: "Erro no banco de dados, favor tentar novamente mais tarde.",
    };
  }
}

export async function editUser(id, nome, email, user) {
  try {
    const result = await pool.query(
      "UPDATE usuario SET nome = $1, email = $2 WHERE id = $3",
      [nome, email, id],
    );

    await systemLogProcess(
      usersRoute,
      `Usuário ${id} atualizado por usuário ${user?.id}`,
      200,
      "PUT",
    ).catch(() => {});

    return {
      success: true,
      message: "Usuário atualizado com sucesso.",
    };
  } catch (error) {
    console.error(error);

    await systemLogProcess(
      usersRoute,
      `Erro ao editar: ${error.message} - usuário ${user?.id}`,
      500,
      "PUT",
    ).catch(() => {});

    return {
      success: false,
      message: "Erro ao atualizar usuário.",
    };
  }
}

export async function deleteUser(id, user) {
  try {
    const result = await pool.query("DELETE FROM usuario WHERE id = $1", [id]);

    await systemLogProcess(
      usersRoute,
      `Usuário ${id} deletado por usuário ${user?.id}`,
      200,
      "DELETE",
    ).catch(() => {});

    return {
      success: true,
      message: "Usuário deletado com sucesso.",
    };
  } catch (error) {
    console.error(error);

    await systemLogProcess(
      usersRoute,
      `Erro ao deletar: ${error.message} - usuário ${user?.id}`,
      500,
      "DELETE",
    ).catch(() => {});

    return {
      success: false,
      message: "Erro ao deletar usuário.",
    };
  }
}
