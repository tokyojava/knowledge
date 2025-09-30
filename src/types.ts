import { z } from 'zod';

export type User = {
    id: string;
    name: string;
    type: 'normal' | 'admin';
}

const NoteSchema = z.object({
    id: z.string(),
    author: z.string(), // user Id
    category: z.string(),
    content: z.string(),
});


export type Note = z.infer<typeof NoteSchema>;
export const CreateNoteSchema = NoteSchema.omit({ id: true });
