import { getNotesById } from "@/actions/noteActions";
import { notFound } from "next/navigation";
import { Metadata } from "next";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function NotePage({
  params,
}: PageProps) {
  const { id } = await params;

  const note = await getNotesById(id);

  if (!note) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-bold mb-4">
          {note.title}
        </h1>

        <p className="text-gray-700 whitespace-pre-wrap">
          {note.content}
        </p>

        <div className="mt-8 text-sm text-gray-500">
          <p>
            Created:
            {" "}
            {new Date(
              note.createdAt
            ).toLocaleString()}
          </p>

          <p>
            Updated:
            {" "}
            {new Date(
              note.updatedAt
            ).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
export async function generateMetadata(
  { params }: PageProps
): Promise<Metadata> {
  const { id } = await params;

  const note = await getNotesById(id);

  if (!note) {
    return {
      title: "Note Not Found",
    };
  }

  return {
    title: `Note: ${note.title}`,
    description: note.content.slice(0, 100),
  };
}


