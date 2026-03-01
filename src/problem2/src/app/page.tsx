import SwapForm from "@/components/SwapFrom/SwapForm";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-100 dark:bg-zinc-950 font-sans">
      <main className="mx-auto max-w-lg px-4 py-12 sm:py-16">
        <div className="mb-10 text-center">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
            Currency Swap
          </h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            Exchange tokens at live rates
          </p>
        </div>
        <SwapForm />
      </main>
    </div>
  );
}
