import { getNotesById } from "@/actions/noteActions";
import EditNoteForm from "@/components/EditNoteForm";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditPage({
  params,
}: PageProps) {
  const { id } = await params;

  const note = await getNotesById(id);

  if (!note) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <EditNoteForm
        noteId={note._id.toString()}
        initialTitle={note.title}
        initialContent={note.content}
      />
    </div>
  );
}