"use client"

const categories = [
    "数学",
    "语文",
    "Javascript"
]

export default function CreateNotePage() {
    return (
        <div>
            <form>
                <div>
                    <div>
                        Category:
                    </div>
                    <select name="category">
                        {categories.map(c => (
                            <option value={c}>{c}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <div>
                        Content:
                    </div>
                    <textarea name="content" />
                </div>
            </form>
            
            <div>
                <button>取消</button>
                <button>提交</button>
            </div>
        </div>
    )
}