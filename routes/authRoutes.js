import { login } from '../models/UserModel.js';

async function authRoutes(server, options) {

    server.post('/login', async (request, reply) => {

        const { email, senha } = request.body;

        return await login(email, senha);

    });
}

export default authRoutes;