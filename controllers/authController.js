
import { login } from '../models/UserModel.js';

export async function loginController(request, reply) {
  const { email, password } = request.body;
  return await login(email, password);
}
