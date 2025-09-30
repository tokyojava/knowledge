import postgres from 'postgres';

export const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export const ADMIN_NAME = "admin";
export const ADMIN_UUID = "92639e3d-6898-45957-8b024-ded4f3eeac44";

export const USER_TABLE = "users";