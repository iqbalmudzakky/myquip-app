"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import Swal from "sweetalert2";

export default function RegisterPage() {
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = {
      fullname: formData.get("fullname"),
      username: formData.get("username"),
      email: formData.get("email"),
      password: formData.get("password"),
      // subscribe: formData.get("subscribe") === "on"
    };

    // Handle registration logic here (POST request)
    console.log("Register data:", data);
    // TODO: Add API call here
    const res = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) {
      setError(json.message || "Registration failed");
      console.error("Registration failed:", json);
    } else {
      setError(null);
      Swal.fire({
        icon: "success",
        title: "Registration Successful",
        text: "Your account has been created successfully.",
        confirmButtonColor: "#2563EB",
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = "/login";
        }
      });
    }
  };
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Create Account
              </h1>
            </div>
            {/* Registration Form */}
            <form
              className="space-y-6"
              onSubmit={handleRegister}
              autoComplete="off"
            >
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
                  {error}
                </div>
              )}
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullname"
                  className="block text-sm font-medium text-gray-900 mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullname"
                  name="fullname"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-quip-blue focus:border-transparent transition-colors"
                  // required={true}
                />
              </div>
              {/* Username */}
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-900 mb-2"
                >
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-quip-blue focus:border-transparent transition-colors"
                  // required={true}
                />
              </div>
              {/* Email Address */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-900 mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-quip-blue focus:border-transparent transition-colors"
                  // required={true}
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
                  // required={true}
                />
                <p className="mt-2 text-xs text-gray-600">
                  Password must be at least 6 characters
                </p>
              </div>
              {/* Subscribe Checkbox */}
              <div className="flex items-start">
                <div className="flex items-center h-5 mt-1">
                  <input
                    id="subscribe"
                    name="subscribe"
                    type="checkbox"
                    className="w-4 h-4 border-2 border-gray-300 rounded text-quip-blue focus:ring-0 focus:ring-offset-0"
                  />
                </div>
                <div className="ml-3">
                  <label
                    htmlFor="subscribe"
                    className="text-sm font-medium text-gray-600"
                  >
                    Subscribe to our emails!
                  </label>
                </div>
              </div>
              {/* Create Account Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-quip-blue hover:bg-blue-700 text-white font-medium text-base py-3.5 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-quip-blue focus:ring-offset-2"
                >
                  Create account
                </button>
              </div>
            </form>
            {/* Login Link */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?
                <Link
                  href="/login"
                  className="font-semibold text-quip-blue hover:text-blue-700 underline"
                >
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
