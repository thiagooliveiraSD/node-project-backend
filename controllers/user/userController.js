import { getUsers } from "../../models/user/UserModel.js";
import { deleteUser } from "../../models/user/UserModel.js";
import { editUser } from "../../models/user/UserModel.js";

export async function getUsersController(request, response) {
  return await getUsers(request.user);
}

export async function editUserController(request, response) {
  const { id } = request.params;
  const { nome, email } = request.body;

  return await editUser(id, nome, email, request.user);
}

export async function deleteUserController(request, response) {
  const { id } = request.params;

  return await deleteUser(id, request.user);
}
