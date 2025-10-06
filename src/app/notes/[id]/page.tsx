import { getNoteById } from "@/db";
import { notFound } from "next/navigation";

export default async function NotePage(
    props: {
        params: Promise<{ id: string }>
    }
) {
    const { id } = await props.params;
    const note = await getNoteById(id);
    if (!note) {
        notFound();
    }

    return (
        <div>
            Note Page
            <div>
                Id: {id}
            </div>
            <div>
                Category: {note.category}
            </div>
            <div>
                Content: {note.content} 
            </div>
        </div>
    )
}

