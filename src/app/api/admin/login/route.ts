import { NextResponse } from "next/server"
import { cookies } from "next/headers"

export async function POST(req: Request) {

  const data = await req.formData()

  const email = data.get("email")
  const password = data.get("password")

  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {

    const cookieStore = await cookies()

    cookieStore.set("admin", "true", {
      httpOnly: true,
      path: "/",
    })

    return NextResponse.json({ success: true })
  }

  return NextResponse.json(
    { error: "Invalid credentials" },
    { status: 401 }
  )
}