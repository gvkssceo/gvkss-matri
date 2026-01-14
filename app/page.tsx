import Link from "next/link";

export default function Home() {
  return (
    <div className="text-center space-y-6">
      <h1 className="text-4xl font-bold mb-4">Welcome to Next.js!</h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
        Get started by logging in or creating an account
      </p>
      <div className="flex gap-4 justify-center">
        <Link
          href="/login"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 font-semibold py-3 px-6 rounded-lg transition-colors"
        >
          Register
        </Link>
      </div>
    </div>
  );
}
