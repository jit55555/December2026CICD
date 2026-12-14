import { env } from '../config/env';
import { Credentials } from './types';

export const Users = {
  admin: { username: env.adminUsername, password: env.adminPassword } satisfies Credentials,
} as const;

/** Data-driven negative login cases: [case name, credentials, expected message]. */
export const invalidLogins: ReadonlyArray<{ title: string; creds: Credentials; error: string }> = [
  { title: 'wrong password', creds: { username: 'Admin', password: 'wrong-pass' }, error: 'Invalid credentials' },
  { title: 'unknown user', creds: { username: 'no_such_user_x9', password: 'admin123' }, error: 'Invalid credentials' },
  { title: 'username in wrong case + wrong password', creds: { username: 'ADMIN', password: 'Admin123' }, error: 'Invalid credentials' },
];
