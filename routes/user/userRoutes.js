import { getUsersController, deleteUserController, editUserController} from "../../controllers/user/userController.js";
import { authMiddleware } from "../../middlewares/authMiddleware.js";

export default async function userRoutes(server) {
  server.addHook("preHandler", authMiddleware);

  server.get("/", getUsersController);
  server.put("/:id", editUserController);
  server.delete("/:id", deleteUserController);
}
