import { neon } from '@neondatabase/serverless';

const hasDb = !!process.env.DATABASE_URL;

export const sql = hasDb ? neon(process.env.DATABASE_URL!) : null;
