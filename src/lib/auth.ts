import { cookies } from "next/headers"
import { redirect } from "next/navigation"

/**
 * Check if admin is logged in
 */
export async function checkAdmin() {

  const cookieStore = await cookies()

  const admin = cookieStore.get("admin")?.value

  if (admin !== "true") {
    redirect("/admin/login")
  }

  return true
}


/**
 * Get admin session
 */
export async function getAdminSession() {

  const cookieStore = await cookies()

  const admin = cookieStore.get("admin")?.value

  if (admin === "true") {
    return { admin: true }
  }

  return null
}