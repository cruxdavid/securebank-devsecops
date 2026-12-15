export function readConfig(environment: NodeJS.ProcessEnv) {
  const { NODE_ENV = 'development', PORT = '3000', DATABASE_PATH = ':memory:' } = environment;
  if (!['development', 'test', 'production'].includes(NODE_ENV)) {
    throw new Error('Invalid NODE_ENV');
  }
  if (!/^[1-9]\d{0,4}$/.test(PORT) || Number(PORT) > 65535) {
    throw new Error('Invalid PORT');
  }
  if (!DATABASE_PATH.trim() || DATABASE_PATH.includes('\0')) {
    throw new Error('Invalid DATABASE_PATH');
  }
  return { environment: NODE_ENV, port: Number(PORT), databasePath: DATABASE_PATH };
}
