"use client";

import { useState } from "react";

export default function NewsletterPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <main className="mx-auto flex max-w-md flex-col items-center gap-6 py-24 px-6">
      <img src="/globe.svg" width={64} height={64} />

      <h1 className="text-2xl font-semibold">Join our newsletter</h1>
      <p className="text-center text-zinc-600 dark:text-zinc-400">
        Get product updates once a month. No spam.
      </p>

      {subscribed ? (
        <p className="font-medium">Thanks! Check your inbox to confirm.</p>
      ) : (
        <div className="flex w-full flex-col gap-3">
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-11 rounded-md border border-zinc-300 px-3 dark:border-zinc-700"
          />
          <div
            onClick={() => email && setSubscribed(true)}
            className="flex h-11 cursor-pointer items-center justify-center rounded-md bg-foreground font-medium text-background"
          >
            Subscribe
          </div>
        </div>
      )}
    </main>
  );
}
