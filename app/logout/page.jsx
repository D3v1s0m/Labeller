"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "next-auth/react";

export default function LogoutPage() {
  const router = useRouter();
  const { status } = useSession();
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    if (status === "authenticated") {
      async function logout() {
        signOut({ redirect: false });
      }
      logout();
    }
  }, [status]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCountdown((prevCountdown) => {
        if (prevCountdown > 0) {
          return prevCountdown - 1;
        } else {
          clearInterval(intervalId);
          router.push("/");
          return 0;
        }
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [countdown]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="text-center">
        <p className="text-xl text-gray-800 dark:text-white">Logging out...</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Redirecting to home page in {countdown} seconds
        </p>
      </div>
    </div>
  );
}
