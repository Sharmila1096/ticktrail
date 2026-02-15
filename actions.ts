"use server"

import { createSupabase } from "../../lib/supabaseServer"
import { redirect } from "next/navigation"

export async function loginAction(fd: FormData) {
  const supabase = await createSupabase()

  const email = fd.get("email") as string
  const password = fd.get("password") as string

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    redirect("/login")
  }

  redirect("/dashboard")
}
