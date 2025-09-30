"use client"

export default function CreateNotePage() {
    return (
        <div>
            <div className="md:flex md:flex-row md:justify-between md:items-end mt-4">
                <h1 className="text-2xl font-semibold">
                    My Notes
                </h1>
                <button className="max-md:mt-2 w-full md:w-auto md:width-[60px] py-2 px-4 bg-black rounded-md text-white">
                    <span className="mr-4">+</span>  New Note
                </button>
            </div>
        </div>
    )
}