import 'dotenv/config';
import { createServer } from 'node:http';
import type { Server } from 'node:http';

import app from './server.js';
import { env } from './config.js';
import logger from './lib/logger.js';

const port = env.PORT;

let server: Server;
async function main() {
  server = createServer(app);
  server.listen(port, () => {
    logger.info(`Server listening on port ${port}`);
  });
}

main();
