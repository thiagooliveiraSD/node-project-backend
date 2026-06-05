import { login, register } from "../../models/auth/AuthModel.js";

export async function loginController(request, response) {
  const { email, password } = request.body;
  return await login(email, password);
}

export async function registerController(request, response) {
  const { name, email, password } = request.body;
  return await register(name, email, password);
}
