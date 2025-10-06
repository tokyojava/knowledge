import postgres from 'postgres';

export const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

export const ADMIN_NAME = "admin";
export const ADMIN_UUID = "3f1b8157-6ec1-4ed1-881e-1c0bb0455736";

export const USER_TABLE = "note_users";
export const NOTE_TABLE = "notes";

export async function getNoteById(id: string) {
    const notes = await sql.unsafe(`SELECT * FROM ${NOTE_TABLE} WHERE id='${id}';`);
    return notes[0];
}

export async function getAllNotes() {
    const notes = await sql.unsafe(`SELECT * FROM ${NOTE_TABLE} ORDER BY created_at DESC;`);
    return notes;
}

export async function getUserById(id: string) {
    const users = await sql.unsafe(`SELECT * FROM ${USER_TABLE} WHERE id='${id}';`);
    return users[0];
}

export async function getAllUsers() {
    const users = await sql.unsafe(`SELECT * FROM ${USER_TABLE} ORDER BY created_at DESC;`);
    return users;
}   