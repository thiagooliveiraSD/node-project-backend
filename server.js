import { fastify } from "fastify";
import { routes } from "./routes/routes.js";
import { pool } from "./database/conn.js";

const server = fastify();

server.listen({ port: 3333 });

server.get(routes.get, async () => {

    const sql = await pool.query(
        'SELECT * FROM usuario'
    );
    
    const row = sql.rows;
    const nome = row[0].nome;

    return row

})

server.get(routes.post, () => {
    return 'Parâmetro POST'
});