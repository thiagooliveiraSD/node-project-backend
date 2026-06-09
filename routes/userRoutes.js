import { getUsersController, deleteUserController, editUserController } from '../controllers/user/userController.js';

export default async function userRoutes(server) {
  server.get('/', getUsersController);
  server.put('/:id', editUserController);
  server.delete('/:id', deleteUserController);
}
