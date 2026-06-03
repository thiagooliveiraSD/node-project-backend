
import { getUsers } from '../models/UserModel.js';

export async function getUsersController() {
  return await getUsers();
}