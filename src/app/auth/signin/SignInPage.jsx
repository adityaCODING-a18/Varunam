"use client";
import { signIn } from "next-auth/react";
import Link from "next/link";
import Navbar from "../../Component/Navbar";

export default function SignInPage() {

  return (
    <>
      <div className="min-h-screen bg-warm-100">
        <Navbar />
        <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center bg-gradient-to-br from-warm-100 via-warm-50 to-gold-50 p-4">
        <div className="flex w-full max-w-lg flex-col items-center gap-7 rounded-3xl border border-warm-200 bg-white p-8 shadow-elevated sm:p-12">

          {/* Logo */}
          <div className="flex justify-center">
            <img
              src="/signin logo.png"
              alt="Varunam Logo"
              className="w-52 sm:w-60"
            />
          </div>

          {/* Title */}
          <h1 className="text-center font-display text-2xl font-black text-navy-950 sm:text-3xl">
            Welcome Back to Varunam
          </h1>
          <p className="text-center text-sm text-navy-700 sm:text-base">
            Sign in to access your dashboard and continue your journey.
          </p>

          {/* Google Sign-In Button */}
          <button
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-navy-950 bg-navy-900 px-6 py-3 font-semibold text-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-800 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
          >
            <img
              src="/google.png"
              alt="Google Logo"
              width={24}
              height={24}
              className="inline-block"
            />
            Sign in with Google
          </button>

          {/* Note */}
          <p className="text-center text-sm text-navy-700">
            Don’t have an account yet?{" "}
            <Link
              href="/auth/signup"
              className="font-bold text-gold-700 underline transition-colors hover:text-navy-900"
            >
              Sign Up here
            </Link>
          </p>
        </div>
        </main>
      </div>
    </>

  );
}
