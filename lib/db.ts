import { sql } from '@vercel/postgres';

// We export the sql helper directly.
// Vercel Postgres handles the connection pool automatically.
export { sql };
