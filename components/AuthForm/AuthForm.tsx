"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import { useStore } from "../store/StoreProvider";
import { requestJson } from "@/lib/client-api";
import type { DemoUser } from "@/lib/demo-store";

export default function AuthForm({
  mode,
}: {
  mode: "sign-in" | "sign-up";
}) {
  const router = useRouter();
  const { cartCount, refreshSession } = useStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const isSignUp = mode === "sign-up";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await requestJson<{ user: DemoUser }>(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      await refreshSession();

      const next = new URLSearchParams(window.location.search).get("next");
      const destination =
        next?.startsWith("/") && !next.startsWith("//")
          ? next
          : isSignUp && cartCount > 0
            ? "/checkout"
            : "/orders";
      router.replace(destination);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Your request could not be completed.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <Navbar />
      <section className="mx-auto grid min-h-[65vh] max-w-[1260px] place-items-center px-5 py-12 sm:px-7">
        <div className="w-full max-w-[470px] rounded-[24px] bg-[#f4e9e4] p-6 sm:p-10">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-[#88645c]">
            YOUR LOWKEY ACCOUNT
          </p>
          <h1 className="mt-3 font-serif text-4xl text-[#4A0718]">
            {isSignUp ? "Create an account" : "Welcome back"}
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#70645d]">
            {isSignUp
              ? "Save your bag and keep your orders in one place."
              : "Sign in to see your bag, orders, and delivery updates."}
          </p>

          <form className="mt-7 grid gap-4" onSubmit={submit}>
            {isSignUp && (
              <label className="grid gap-2 text-sm text-[#4A0718]">
                Full name
                <input
                  autoComplete="name"
                  className="min-h-11 rounded-md border border-[#d7c7bf] bg-white px-3 text-[#231d1b]"
                  maxLength={80}
                  minLength={2}
                  name="name"
                  onChange={(event) => setName(event.target.value)}
                  required
                  value={name}
                />
              </label>
            )}
            <label className="grid gap-2 text-sm text-[#4A0718]">
              Email address
              <input
                autoComplete="email"
                className="min-h-11 rounded-md border border-[#d7c7bf] bg-white px-3 text-[#231d1b]"
                name="email"
                onChange={(event) => setEmail(event.target.value)}
                required
                type="email"
                value={email}
              />
            </label>
            <label className="grid gap-2 text-sm text-[#4A0718]">
              Password
              <input
                autoComplete={isSignUp ? "new-password" : "current-password"}
                className="min-h-11 rounded-md border border-[#d7c7bf] bg-white px-3 text-[#231d1b]"
                maxLength={128}
                minLength={isSignUp ? 8 : 1}
                name="password"
                onChange={(event) => setPassword(event.target.value)}
                required
                type="password"
                value={password}
              />
              {isSignUp && (
                <span className="text-xs text-[#77716C]">
                  Use at least 8 characters. Demo accounts are stored in memory.
                </span>
              )}
            </label>

            {error && (
              <p className="text-sm text-red-800" role="alert">
                {error}
              </p>
            )}

            <button
              className="mt-2 min-h-12 rounded-md bg-[#4A0718] px-5 text-sm font-medium text-white transition-colors hover:bg-[#651a2c] disabled:cursor-not-allowed disabled:opacity-60"
              disabled={submitting}
              type="submit"
            >
              {submitting
                ? "Please wait…"
                : isSignUp
                  ? "Create account"
                  : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#70645d]">
            {isSignUp ? "Already have an account?" : "New to LOWKEY?"}{" "}
            <Link
              className="font-medium text-[#4A0718] underline underline-offset-4"
              href={isSignUp ? "/login" : "/signup"}
              onClick={(event) => {
                const next = new URLSearchParams(window.location.search).get(
                  "next",
                );
                if (!next) return;
                event.preventDefault();
                const destination = isSignUp ? "/login" : "/signup";
                router.push(`${destination}?next=${encodeURIComponent(next)}`);
              }}
            >
              {isSignUp ? "Sign in" : "Create an account"}
            </Link>
          </p>
          <p className="mt-5 rounded-lg bg-white/70 p-3 text-xs leading-5 text-[#77716C]">
            Demo storefront only. Do not use a real password; accounts reset
            when the server restarts.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
