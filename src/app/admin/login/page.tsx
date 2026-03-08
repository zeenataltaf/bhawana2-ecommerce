"use client"

import { FormEvent } from "react"
import { useRouter } from "next/navigation"

export default function Login() {

  const router = useRouter()

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {

    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    const res = await fetch("/api/admin/login", {
      method: "POST",
      body: formData
    })

    if (res.ok) {
      router.push("/admin/dashboard")
    } else {
      alert("Invalid credentials")
    }
  }

  return (

    <div className="flex justify-center items-center min-h-[70vh]">

      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-lg p-6 rounded-xl w-87.5 space-y-4"
      >

        <h1 className="text-2xl font-bold text-center">
          Admin Login
        </h1>

        <div className="flex flex-col gap-1">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            required
            className="p-2 rounded text-black"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="p-2 rounded text-black"
          />
        </div>

        <button className="bg-blue-600 w-full py-2 rounded hover:bg-blue-700">
          Login
        </button>

      </form>

    </div>

  )
}