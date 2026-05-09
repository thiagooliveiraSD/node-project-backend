import { createServer } from 'node:http';

const server = createServer((request, response) => {

    response.write('Servidor funcionando!');
    return response.end();
    
});

server.listen(3333, () => {
    console.log('Servidor rodando em http://localhost:3333');
});