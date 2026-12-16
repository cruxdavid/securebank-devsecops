// Academic scanner fixture only. Never imported by the banking API.
import * as crypto from 'node:crypto';

export function educationalChecksum(): string {
  return crypto.createHash('sha256').update('synthetic-demo-data').digest('hex');
}
