import { getUsersController } from '../controllers/userController.js';

export default async function userRoutes(server) {
  server.get('/home', getUsersController);
}