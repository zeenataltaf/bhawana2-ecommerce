import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST(req: Request) {
  const data = await req.formData();

  const name = data.get("name") as string;
  const description = data.get("description") as string;
  const price = Number(data.get("price"));
  const featured = data.get("featured") === "true";

  // ✅ Treat image as a string (URL), not a File
  const imageUrl = data.get("image") as string;

  await prisma.product.create({
    data: {
      name,
      description,
      price,
      image: imageUrl, // store the URL directly
      featured,
    },
  });

  revalidatePath("/admin/dashboard");

  return NextResponse.redirect(new URL("/admin/dashboard", req.url));
}
