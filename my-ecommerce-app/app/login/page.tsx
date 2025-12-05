"use client";

import { checkCookies } from "@/actions";
import Image from "next/image";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    setLoading(true);
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = {
      email: formData.get("email"),
      password: formData.get("password"),
    };

    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const json = await res.json();

    if (!res.ok) {
      setLoading(false);
      setError(json.message || "Login failed");
      console.error("Login failed:", json);
    } else {
      setLoading(false);
      setError(null);
      Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: "You have logged in successfully!",
        confirmButtonColor: "#2563EB",
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = "/";
        }
      });
    }
  };

  // check authenticated user
  useEffect(() => {
    const checkAuth = async () => {
      const res = await checkCookies();
      if (res) {
        window.location.href = "/";
      }
    };
    checkAuth();
  }, []);

  return (
    <>
      {/* Main Content */}
      <main className="flex-1 flex bg-white my-12">
        {/* Left Side - Image */}
        <div className="hidden lg:flex lg:w-1/2 bg-white items-center justify-center">
          <Image
            src="https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=800&h=1000&fit=crop"
            alt="Person brushing teeth"
            width={600}
            height={800}
            className="object-cover"
            priority
          />
        </div>
        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 flex items-start justify-center bg-white px-6 py-12">
          <div className="w-full max-w-md">
            {/* Form Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Log in</h1>
            </div>
            {/* Login Form */}
            <form
              className="space-y-6"
              onSubmit={handleLogin}
              autoComplete="off"
            >
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
                  {error}
                </div>
              )}
              {/* Email Address */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-900 mb-2"
                >
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-quip-blue focus:border-transparent transition-colors"
                />
              </div>
              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-900 mb-2"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-quip-blue focus:border-transparent transition-colors"
                />
              </div>
              {/* Forgot Password Link */}
              <div className="text-left">
                <a
                  href="#"
                  className="text-sm font-semibold text-quip-blue hover:text-blue-700 underline"
                >
                  Forgot password?
                </a>
              </div>
              {/* Log In Button */}
              <div className="pt-2">
                {loading ? (
                  <button
                    type="button"
                    className="w-full bg-gray-400 text-white font-medium text-base py-3.5 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-quip-blue focus:ring-offset-2 cursor-not-allowed"
                    disabled
                  >
                    Loading...
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="w-full bg-quip-blue hover:bg-blue-700 text-white font-medium text-base py-3.5 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-quip-blue focus:ring-offset-2"
                  >
                    Log In
                  </button>
                )}
              </div>
            </form>
            {/* Create Account Link */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600">
                Don&apos;t have an account?
                <a
                  href="/register"
                  className="font-semibold text-quip-blue hover:text-blue-700 underline"
                >
                  Create an account
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
