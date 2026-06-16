"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError("");
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));

    if (mode === "register") {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(formData.get("name")),
          email,
          password
        })
      });
      if (!response.ok) {
        const data = await response.json();
        setError(data.error || "Registration failed.");
        setLoading(false);
        return;
      }
    }

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false
    });

    if (result?.error) {
      setError("Invalid email or password.");
      setLoading(false);
      return;
    }

    router.push(searchParams.get("callbackUrl") || "/dashboard");
    router.refresh();
  }

  return (
    <form action={handleSubmit} className="panel mx-auto w-full max-w-md space-y-4">
      <div>
        <h1 className="text-2xl font-bold">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          {mode === "login" ? "Pick up your study session where you left off." : "Start saving homework help, quizzes, and flashcards."}
        </p>
      </div>
      {mode === "register" ? (
        <label className="block text-sm font-medium">
          Name
          <input className="mt-1" name="name" required minLength={2} />
        </label>
      ) : null}
      <label className="block text-sm font-medium">
        Email
        <input className="mt-1" name="email" type="email" required />
      </label>
      <label className="block text-sm font-medium">
        Password
        <input className="mt-1" name="password" type="password" required minLength={8} />
      </label>
      {error ? <p className="rounded-md bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-200">{error}</p> : null}
      <button className="button-primary w-full" disabled={loading}>
        {loading ? "Working..." : mode === "login" ? "Login" : "Register"}
      </button>
      <p className="text-center text-sm text-zinc-500">
        {mode === "login" ? "Need an account?" : "Already registered?"}{" "}
        <Link className="font-semibold text-mint" href={mode === "login" ? "/register" : "/login"}>
          {mode === "login" ? "Register" : "Login"}
        </Link>
      </p>
    </form>
  );
}
