"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getBooks(query?: string) {
  const keyword = (query || "").trim();

  return await prisma.book.findMany({
    where: keyword
      ? {
          OR: [
            { title: { contains: keyword, mode: "insensitive" } },
            { author: { contains: keyword, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });
}

export async function createBook(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const author = String(formData.get("author") || "").trim();
  const available = formData.get("available") === "on";

  if (!title || !author) return;

  await prisma.book.create({
    data: { title, author, available },
  });

  revalidatePath("/");
}

export async function updateBook(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const author = String(formData.get("author") || "").trim();
  const available = formData.get("available") === "on";

  if (!id || !title || !author) return;

  await prisma.book.update({
    where: { id },
    data: { title, author, available },
  });

  revalidatePath("/");
}

export async function deleteBook(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!id) return;

  await prisma.book.delete({
    where: { id },
  });

  revalidatePath("/");
}
