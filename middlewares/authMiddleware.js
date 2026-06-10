import jwt from "jsonwebtoken";

const SECRET = process.env.SECRET;

export async function authMiddleware(request, response) {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      return response.code(401).send({
        success: false,
        message: "Token não informado",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, SECRET);

    request.user = decoded;
  } catch (error) {
    return response.code(401).send({
      success: false,
      message: "Token inválido",
    });
  }
}
