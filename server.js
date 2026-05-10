import 'dotenv/config';

import { app } from './app.js';

try {

    await app.listen({
        port: process.env.PORT || 3333
    });


} catch (err) {

    console.log(err);

    process.exit(1);
}