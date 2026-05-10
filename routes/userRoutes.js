import { getUsers } from '../models/UserModel.js';

async function userRoutes(server, options) {

    server.get('/home', async () => {

        return await getUsers();

    });
}

export default userRoutes;