"use client";

import { useState } from "react";
import { updateNote } from "@/actions/noteActions";
import { useRouter } from "next/navigation";

type Props = {
  noteId: string;
  initialTitle: string;
  initialContent: string;
};

export default function EditNoteForm({
  noteId,
  initialTitle,
  initialContent,
}: Props) {
  const router = useRouter();

  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const result = await updateNote(
      noteId,
      title,
      content
    );

    if (result.success) {
      router.push(`/notes/${noteId}`);
    } else {
      alert("Failed to update note");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-md"
    >
      <h2 className="text-2xl font-bold mb-4">
        Edit Note
      </h2>

      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-3 rounded mb-4"
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full border p-3 rounded mb-4 h-40"
      />

      <button
        type="submit"
        className="bg-black text-white px-5 py-2 rounded"
      >
        Update Note
      </button>
    </form>
  );
}