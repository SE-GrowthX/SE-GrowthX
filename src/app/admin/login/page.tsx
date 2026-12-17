import type { Metadata } from "next";
import { signIn } from "@/lib/admin/auth-actions";
import { Notice } from "@/components/admin/notice";

export const metadata: Metadata = { title: "Sign in" };

const ERROR_MESSAGES: Record<string, string> = {
  missing: "Enter your email and password.",
  invalid: "Email or password is incorrect.",
  "no-profile":
    "This account does not have dashboard access. Ask an admin to add you.",
};

export const instant = false;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const message = error ? ERROR_MESSAGES[error] : undefined;

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="text-xl font-bold text-charcoal">Staff sign in</h1>
        <p className="mt-1 text-sm text-gray-500">SE GrowthX dashboard</p>

        {message && (
          <div className="mt-6">
            <Notice tone="error">{message}</Notice>
          </div>
        )}

        <form action={signIn} className="mt-6 space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium">
              Work email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-orange focus:ring-1 focus:ring-orange"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-orange focus:ring-1 focus:ring-orange"
            />
          </div>
          <button
            type="submit"
            className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-orange-dark text-sm font-semibold text-white transition-colors hover:bg-orange-hover"
          >
            Sign in
          </button>
        </form>
      </div>
    </main>
  );
}
