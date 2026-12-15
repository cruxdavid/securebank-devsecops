import { createApp } from './app.js';
import { readConfig } from './config/environment.js';
import { openDatabase } from './database/connection.js';
import { createRepository } from './repositories/bank.js';
import { createBankService } from './services/bank.js';

const config = readConfig(process.env);
const database = openDatabase(config.databasePath);
const app = createApp(createBankService(createRepository(database)));
const server = app.listen(config.port, '127.0.0.1', (error?: Error) => {
  if (error) throw error;
  console.log(`SecureBank listening on http://127.0.0.1:${config.port}`);
});
server.once('close', () => database.close());
process.once('SIGINT', () => server.close());
process.once('SIGTERM', () => server.close());
