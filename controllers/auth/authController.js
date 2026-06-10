import { login, register } from "../../models/auth/AuthModel.js";
import jwt from "jsonwebtoken";

const SECRET = process.env.SECRET;

export async function loginController(request, response) {
  const { email, password } = request.body;

  const result = await login(email, password);

  if (!result.success) {
    return response.send(result);
  }

  const token = jwt.sign(
    {
      id: result.user.id,
      email: result.user.email,
    },
    SECRET,
    { expiresIn: "1h" }
  );

  return response.send({
    success: true,
    token,
  });
}

export async function registerController(request, response) {
  const { name, email, password } = request.body;

  if (!name || !email || !password) {
    return response.code(400).send({
      success: false,
      message: "Todos os campos são obrigatórios.",
    });
  }

  const result = await register(name, email, password);

  if (!result.success) {
    return response.code(400).send(result);
  }

  return response.code(201).send({
    success: true,
    message: "Usuário registrado com sucesso.",
  });
}

