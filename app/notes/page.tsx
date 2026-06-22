import NoteForm from "@/components/NoteForm";
import NoteCard from "@/components/NoteCard";
import { getNotes } from "@/actions/noteActions";

export default async function NotesPage() {
  const notes = await getNotes();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6">
        My Notes
      </h1>

      <div className="mb-8">
        <NoteForm />
      </div>

      {notes.length === 0 ? (
        <div className="bg-white rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold">
            No Notes Found
          </h2>

          <p className="text-gray-500 mt-2">
            Create your first note.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {notes.map((note) => (
            <NoteCard
              key={note._id.toString()}
              note={{
                _id: note._id.toString(),
                title: note.title,
                content: note.content,
                createdAt: note.createdAt,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}