// Academic scanner fixture only. Never imported by the banking API.
import * as crypto from 'node:crypto';

export function educationalChecksum(): string {
  return crypto.createHash('md5').update('synthetic-demo-data').digest('hex');
}
