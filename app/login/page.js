"use client";
import { signInAction } from "../action/authAction";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-xl shadow-md p-10 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome to <span className="text-blue-600">ShopHub</span>
        </h1>

        <p className="text-gray-500 mb-8">
          Sign in to continue shopping smarter
        </p>

        <form action={signInAction}>
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-3 px-6 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-100 transition"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              alt="Google"
              className="w-5 h-5"
            />
            Sign in with Google
          </button>
        </form>

        <p className="text-xs text-gray-400 mt-6">
          Secure authentication powered by Google
        </p>
      </div>
    </div>
  );
}
