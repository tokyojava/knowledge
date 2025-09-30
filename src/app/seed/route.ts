import { ADMIN_NAME, ADMIN_UUID, sql, USER_TABLE } from "@/db";
import { serverSideError, serverSideLog } from "@/utils";

async function createUUIDExtension() {
    await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`
    serverSideLog("Successfully added extension uuid-ossp");
}

async function seedAdmin() {
    await sql`CREATE TABLE IF NOT EXISTS ${USER_TABLE} (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name TEXT NOT NULL,
        role TEXT NOT NULL CHECK (role IN ('admin', 'user')),
        created_at TIMESTAMPTZ DEFAULT NOW()
    );`

    const isAdminExists = await sql`SELECT * FROM ${USER_TABLE} WHERE role = 'admin' and name='${ADMIN_NAME}';`;

    if (!isAdminExists) {
        serverSideLog("Admin not exist, create the default one");
        await sql`INSERT INTO ${USER_TABLE} (id, name, role) VALUES ('${ADMIN_UUID}', '${ADMIN_NAME}', 'admin');`
        serverSideLog("Default Admin created");
    }else{
        serverSideLog("Admin already exists, skip creating the default one");
    }
}

export async function GET() {
    try {
        await createUUIDExtension();
        await seedAdmin();
        return Response.json({ message: "Seeded successfully" }, { status: 200 });
    } catch (error: unknown) {
        serverSideError(error);
        return Response.json({ message: "Seeding failed", error }, { status: 500 });
    }
}