import { Logger } from 'drizzle-orm/logger';
import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';

import { env } from '../../config.js';
import * as schema from './schema.js';
import _logger from '../logger.js';

const url = env.DATABASE_URL;

if (!url) {
  throw new Error('Missing env variable: DATABASE_URL');
}

const client = createClient({ url });

class CustomLogger implements Logger {
  logQuery(query: string, params: unknown[]): void {
    _logger.debug(`Query: ${query} -- params: ${JSON.stringify(params)}`);
  }
}
const logger = new CustomLogger();

const db = drizzle({ client, schema, logger });

export { db };
