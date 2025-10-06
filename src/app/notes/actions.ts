'use server';
import { ADMIN_UUID, NOTE_TABLE, sql } from "@/db";
import { CreateNoteSchema } from "@/types";
import { serverSideError } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type NoteState = {
    validationErrors: {
        category?: string[];
        content?: string[];
    },
    backendError?: string;
}

export async function createNote(prevState: NoteState, formData: FormData): Promise<NoteState> {
    const validationResult = CreateNoteSchema.safeParse({
        category: formData.get("category"),
        content: formData.get("content"),
    })

    if (!validationResult.success) {
        console.log("Validation errors:", validationResult.error.flatten().fieldErrors);
        return {
            validationErrors: validationResult.error.flatten().fieldErrors,
        }
    }

    const { category, content } = validationResult.data;

    let id = -1;
    try {
        // TODO: replace with real user id    
        const result = await sql.unsafe(`
        insert into ${NOTE_TABLE} (author, category, content) values 
        ('${ADMIN_UUID}','${category}','${content}')
        returning id
        ;
        `);

        console.log("Insert result:", result);
        id = result[0]?.id;

        revalidatePath('/notes');
        if (id !== -1) {
            redirect(`/notes/${id}`);
        }
        return {
            validationErrors: {},
        }
    } catch (e) {
        serverSideError(e);
        return {
            validationErrors: {},
            backendError: "Failed to create note due to internal error.",
        }
    }
}