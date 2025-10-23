"use client";

import { Button } from "../components/ui/Button";



export default function PlaygroundPage() {
  return (
    <main className="flex min-h-screen flex-col items-start justify-start gap-6 bg-[var(--color-background)] text-[var(--color-text)] p-8">
      <h1 className="text-2xl font-semibold">🎨 Component Playground</h1>
      <h2 className="relative font-bold text-2xl">Button</h2>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button isLoading>Loading...</Button>
      </div>
    </main>
  );
}
