
import { getUsers } from '../../models/user/UserModel.js';

export async function getUsersController() {
  return await getUsers();
}