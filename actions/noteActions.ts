"use server";
import { auth } from "@/auth";
import { connectDB } from '@/lib/mongodb';
import User from "@/models/User";
import Note from "@/models/Note";
import { revalidatePath } from "next/cache";

export async function createNote(
    title: string,
    content: string
) {
    try {
        await connectDB();
        const session = await auth();
        console.log("FULL SESSION:", session?.user?.email);
        if (!session) {
            throw new Error("Unauthorized");
        }
        const user = await User.findOne({ email: session.user?.email });
        console.log("User Found:", user);
        if (!user) {
            throw new Error("User not found");
        }
        // console.log("User ID:", user._id);
        // console.log("User ID Type:", typeof user._id);
        await Note.create({
            title,
            content,
            userId: user._id
        });
        revalidatePath("/notes");
        return {
            success: true,
            message: "Note created successfully"
        }
    } catch (error) {
        console.log("Error creating note:", error);
        return {
            success: false,
            message: "Failed to create note"
        }
    }
}


export async function getNotes() {
    try {
        await connectDB();
        const session = await auth();
        if (!session?.user?.email) {
            throw new Error("Unauthorized");
        }
        const user = await User.findOne({ email: session.user.email });
        if (!user) {
            throw new Error("User not found");
        }
        const notes = await Note.find({ userId: user._id }).sort({ createdAt: -1 });
        return notes;
    }
    catch (error) {
        console.log("Error fetching notes:", error);
        throw new Error("Failed to fetch notes");
    }
}

export async function getNotesById(id: string) {
    try {
        await connectDB();
        const note = await Note.findById(id);
        return note;
    }
    catch (error) {
        console.log("Error fetching note:", error);
        return null;
    }
}

export async function updateNote(
    id: string,
    title: string,
    content: string
) {
    try {
        await connectDB();
        await Note.findByIdAndUpdate(id, {
            title,
            content
        })
        revalidatePath("/notes");
        revalidatePath(`/notes/${id}`);
        return {
            success: true,
            message: "Note updated successfully"
        }
    }
    catch (error) {
        console.log("Error updating note:", error);
        return {
            success: false,
            message: "Failed to update note"
        }
    }
}
export async function deleteNote(id: string) {
    try {
        await connectDB();

        await Note.findByIdAndDelete(id);

        revalidatePath("/notes");

        return {
            success: true,
        };
    } catch (error) {
        console.log(error);

        return {
            success: false,
        };
    }
}