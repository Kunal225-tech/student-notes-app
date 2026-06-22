import { auth } from "@/auth";
import { redirect } from "next/navigation";
import LogoutButton from "@/components/LogoutButton";
import type { Metadata } from 'next';


export const metadata: Metadata = {
  title: "Dashboard - Student Notes App",
  description: "View your dashboard and manage your notes.",
};

export default async function DashboardPage() {
  const session = await auth();
  console.log("FULL SESSION:", session?.user?.email);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-100 to-slate-200 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 rounded-full bg-blue-500 text-white flex items-center justify-center text-3xl font-bold">
            {session.user?.name?.charAt(0).toUpperCase()}
          </div>

          <h1 className="text-3xl font-bold mt-4">
            Dashboard
          </h1>

          <p className="text-gray-600 mt-2">
            Welcome back 👋
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Name</p>
            <p className="font-semibold">
              {session.user?.name}
            </p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-semibold break-all">
              {session.user?.email}
            </p>
          </div>
        </div>

        <div className="mt-8">
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}