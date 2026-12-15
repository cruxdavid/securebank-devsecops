import { expect, it } from 'vitest';
import { readConfig } from '../../src/config/environment.js';

it('defaults to a local memory database', () => {
  expect(readConfig({})).toEqual({ environment: 'development', port: 3000, databasePath: ':memory:' });
});

it('accepts explicit environment settings', () => {
  expect(readConfig({ NODE_ENV: 'test', PORT: '65535', DATABASE_PATH: 'lab.sqlite' }))
    .toEqual({ environment: 'test', port: 65535, databasePath: 'lab.sqlite' });
});

it.each([{ PORT: '0' }, { PORT: '65536' }, { PORT: '1.2' }, { PORT: '3000x' },
  { DATABASE_PATH: ' ' }, { NODE_ENV: 'invalid' }])('rejects invalid settings %j', settings => {
  expect(() => readConfig(settings)).toThrow();
});
