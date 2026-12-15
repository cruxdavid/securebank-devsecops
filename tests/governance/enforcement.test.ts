import { it } from 'vitest';

it('GOVERNANCE_SIMULATION: intentionally fail quality to demonstrate merge blocking', () => {
  throw new Error('GOVERNANCE_SIMULATION: intentional A-18/A-19 test failure, not a security finding.');
});
