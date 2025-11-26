"use client";

import React, { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center h-full w-full">
        <div className="text-gray-600">Checking authentication...</div>
      </div>
    );
  }

  // If authenticated, render children; if unauthenticated, redirect is in progress
  return <>{children}</>;
}
