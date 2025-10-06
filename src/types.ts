import z from 'zod';

const UserSchema = z.object({
    id: z.string(),
    name: z.string().min(1, { message: "Name cannot be empty" }),
    type: z.enum(['normal', 'admin']).default('normal'),
});

export type User = z.infer<typeof UserSchema>;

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
export const CreateUserSchema = UserSchema.omit({ id: true });
