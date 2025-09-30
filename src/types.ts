import z from 'zod';

export type User = {
    id: string;
    name: string;
    type: 'normal' | 'admin';
}

const NoteSchema = z.object({
    id: z.string(),
    author: z.string(), // user Id
    category: z.string()
        .min(1, { message: "Category cannot be empty" }),
    content: z.string()
        .min(1, { message: "Content cannot be empty" }),
});

export type Note = z.infer<typeof NoteSchema>;
export const CreateNoteSchema = NoteSchema.omit({ id: true, author: true });
