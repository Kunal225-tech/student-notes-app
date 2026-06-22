"use client";

import { useState } from "react";
import { createNote } from "@/actions/noteActions";

export default function NoteForm() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    async function handleSubmit(
        e: React.FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        const result = await createNote(
            title,
            content
        );

        if (result.success) {
            setTitle("");
            setContent("");
            alert("Note Created");
        } else {
            alert(result.message);
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl shadow-md"
        >
            <h2 className="text-2xl font-bold mb-4">
                Create Note
            </h2>

            <input
                type="text"
                placeholder="Title"
                value={title}
                onChange={(e) =>
                    setTitle(e.target.value)
                }
                className="w-full border p-3 rounded mb-4"
            />

            <textarea
                placeholder="Content"
                value={content}
                onChange={(e) =>
                    setContent(e.target.value)
                }
                className="w-full border p-3 rounded mb-4 h-32"
            />

            <button
                type="submit"
                className="bg-black text-white px-5 py-2 rounded"
            >
                Create Note
            </button>
        </form>
    );
}