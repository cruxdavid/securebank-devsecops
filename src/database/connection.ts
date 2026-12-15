import { DatabaseSync } from 'node:sqlite';
import { schema } from './schema.js';
import { seed } from './seed.js';

const applicationId = 1396851022;

export function openDatabase(path = ':memory:') {
  const database = new DatabaseSync(path, { enableForeignKeyConstraints: true });
  try {
    database.exec('BEGIN IMMEDIATE');
    if (!database.prepare('SELECT 1 FROM sqlite_schema LIMIT 1').get()) {
      database.exec(schema);
      seed(database);
      database.exec(`PRAGMA application_id = ${applicationId}`);
    } else if (database.prepare('PRAGMA application_id').get()?.application_id !== applicationId) {
      throw new Error('Expected a SecureBank lab database');
    }
    database.exec('COMMIT; PRAGMA query_only = ON');
    return database;
  } catch (error) {
    database.close();
    throw error;
  }
}
