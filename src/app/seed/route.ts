import { ADMIN_NAME, sql, USER_TABLE } from "@/db";
import { serverSideError, serverSideLog } from "@/lib/utils";

async function createUUIDExtension() {
    await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`
    serverSideLog("Successfully added extension uuid-ossp");
}

async function createTables() {
    await sql.unsafe(`CREATE TABLE IF NOT EXISTS ${USER_TABLE} (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name TEXT NOT NULL,
        role TEXT NOT NULL CHECK (role IN ('admin', 'user')),
        created_at TIMESTAMPTZ DEFAULT NOW()
    );`);
    serverSideLog(`Successfully ensured table ${USER_TABLE} exists`);

    await sql.unsafe(`CREATE TABLE IF NOT EXISTS notes (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        author UUID REFERENCES ${USER_TABLE}(id) ON DELETE SET NULL,
        category TEXT NOT NULL,
        content TEXT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
    );`);
    serverSideLog("Successfully ensured table notes exists");
}

async function seedAdmin() {
    const admins = await sql.unsafe(`SELECT * FROM ${USER_TABLE} WHERE role = 'admin' and name='${ADMIN_NAME}';`);
    const isAdminExists = admins.length > 0;
    if (!isAdminExists) {
        serverSideLog("Admin not exist, create the default one");
        await sql.unsafe(`INSERT INTO ${USER_TABLE} (name, role) VALUES ('${ADMIN_NAME}', 'admin');`);
        serverSideLog("Default Admin created");
    } else {
        serverSideLog("Admin already exists, skip creating the default one");
    }
}

export async function GET() {
    try {
        await createUUIDExtension();
        await createTables();
        await seedAdmin();
        return Response.json({ message: "Seeded successfully" }, { status: 200 });
    } catch (error: unknown) {
        serverSideError(error);
        return Response.json({ message: "Seeding failed", error }, { status: 500 });
    }
}