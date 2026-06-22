"use client"

import { deleteNote } from "@/actions/noteActions"
import { useRouter } from "next/navigation"

type Props = {
    noteId: string
}

export default function DeleteButton({ noteId }: Props) {
    const router = useRouter()
    async function handleDelete() {
        const confirm = window.confirm("Are you sure you want to delete this note?")
        if (!confirm) return
        
        const result = await deleteNote(noteId)
        if (result.success) {
            router.push("/notes")
            router.refresh()
        }
    }
    return (
        <button
            onClick={handleDelete}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
        >
            Delete
        </button>
    )
}