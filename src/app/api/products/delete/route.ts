import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST(req: Request) {

  const formData = await req.formData();
  const id = formData.get("id") as string;

  await prisma.product.delete({
    where: { id }
  });

  revalidatePath("/admin/dashboard");

  return NextResponse.redirect(new URL("/admin/dashboard", req.url));
}