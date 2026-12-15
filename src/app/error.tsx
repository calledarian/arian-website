"use client";

import { Button } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-lg px-5 py-16">
      <h1 className="text-xl font-medium">Something went wrong</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
      <p className="mt-6">
        <Button type="button" variant="secondary" onClick={() => reset()}>
          Try again
        </Button>
      </p>
    </div>
  );
}