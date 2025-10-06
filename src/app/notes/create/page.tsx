"use client"

import { useActionState } from "react"
import { createNote, NoteState } from "../actions"

const categories = [
    "数学",
    "语文",
    "Javascript"
]

const initialState: NoteState = {
    validationErrors: {},
    backendError: '',
}
export default function CreateNotePage() {
    const [state, action, pending] = useActionState(createNote, initialState);

    return (
        <div>
            <form action={action}>
                <div>
                    <div>
                        Category:
                    </div>
                    <select name="category">
                        {categories.map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <div>
                        Content:
                    </div>
                    <textarea name="content" />
                </div>
                <div>
                    <button>取消</button>
                    <button disabled={pending} type='submit'>提交</button>
                </div>
            </form>

            {
                state.validationErrors?.category && <div>Category error: {state.validationErrors.category.join(',')}</div>
            }
            {
                state.validationErrors?.content && <div>Category error: {state.validationErrors.content.join(',')}</div>
            }
            {
                state.backendError && <div>Backend error: {state.backendError}</div>
            }
        </div>
    )
}