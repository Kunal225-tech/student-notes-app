import Link from "next/link";
import DeleteButton from './DeleteButton';

type NoteCardProps = {
  note: {
    _id: string;
    title: string;
    content: string;
    createdAt: string;
  };
};

export default function NoteCard({ note }: NoteCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100">
      {/* Clickable Content */}
      <Link href={`/notes/${note._id}`} className="block">
        <h2 className="text-xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
          {note.title}
        </h2>

        <p className="text-gray-600 mt-3 line-clamp-3">
          {note.content.length > 150
            ? note.content.slice(0, 150) + "..."
            : note.content}
        </p>

        <p className="text-sm text-gray-400 mt-4">
          Created:{" "}
          {new Date(note.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>
      </Link>

      {/* Actions */}
      <div className="flex items-center gap-4 mt-5 pt-4 border-t border-gray-100">
        <Link
          href={`/notes/${note._id}`}
          className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
        >
          View
        </Link>

        <Link
          href={`/notes/${note._id}/edit`}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          Edit
        </Link>
        <DeleteButton noteId={note._id} />
      </div>
    </div>
  );
}