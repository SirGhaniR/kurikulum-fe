"use client"

import { logo } from "@/assets";
import PublicRoute from "@/components/PublicRoute";
import { useLogin } from "@/Hooks/useLogin";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react"

export default function Home() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [time] = useState(() => new Date().getFullYear());

  const mutation = useLogin();
  const router = useRouter();

  const submit = (e: unknown) => {
    e?.preventDefault();

    setErrorMessage(""); // reset error

    mutation.mutate(
      { username, password },
      {
        onSuccess: () => {
          router.replace("/dashboard");
        },
        onError: (error) => {
          if (axios.isAxiosError(error)) {
            console.log(error)
            const msg = error.response?.data?.message || "Terjadi kesalahan";
            setErrorMessage(msg);
            console.log("error:", msg);
            return
          }
          console.log(error)
          setErrorMessage("Password atau username salah!");

        },
      }
    );
  };

  return (
    <PublicRoute>
      <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-lg shadow-md p-8">

          <Image
            src={logo}
            alt="Logo"
            loading="eager"
            className="h-auto w-50 h-50 mx-auto mb-3 p-8" />


          {errorMessage && (
            <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">
              {errorMessage}
            </div>
          )}

          <form
            onSubmit={submit}
            className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Username</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full border rounded px-3 py-2"
                placeholder="username"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded px-3 py-2"
                placeholder="••••••••"
              />
            </div>

            {/* button */}
            <button
              type="submit"
              disabled={mutation.isPending}
              className="w-full bg-sky-600 hover:bg-sky-700 text-white py-2 rounded disabled:opacity-60"
            >
              {mutation.isPending ? "Memproses..." : "Masuk"}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-slate-400">
            PI School © {time}
          </div>
        </div>
      </main>
    </PublicRoute>
  );
}
