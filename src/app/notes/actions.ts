export type NoteState = {
    validationErrors: {
        category?: string[],
        content?: string[],
    },
    backendError?: string;
}