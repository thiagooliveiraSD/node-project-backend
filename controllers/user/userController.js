import { getUsers } from "../../models/user/UserModel.js";
import { deleteUser } from "../../models/user/UserModel.js";
import { editUser } from "../../models/user/UserModel.js";

export async function getUsersController() {
  return await getUsers();
}

export async function editUserController(request, reply) {
  const { id } = request.params;
  const { nome, email } = request.body;

  return await editUser(id, nome, email);
}

export async function deleteUserController(request, response) {
  const { id } = request.params;

  return await deleteUser(id);
}
