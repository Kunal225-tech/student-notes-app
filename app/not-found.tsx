import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold">
        404
      </h1>

      <p className="text-gray-600 mt-3">
        Note not found
      </p>

      <Link
        href="/notes"
        className="mt-6 bg-black text-white px-5 py-2 rounded"
      >
        Back To Notes
      </Link>
    </div>
  );
}