import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
          <h1 className="text-6xl font-bold text-foreground">404</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            This page doesn&apos;t exist.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-lg bg-orange-dark px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-hover"
          >
            Go home
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
