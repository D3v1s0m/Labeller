"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { siteConfig } from '@/config/site';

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
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
      <div className="flex items-center gap-2 p-6">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={siteConfig.logo}
            alt={siteConfig.name}
            width={32}
            height={32}
            className="rounded-sm"
          />
          <span className="text-lg font-bold text-gray-800 dark:text-white">{siteConfig.name}</span>
        </Link>
      </div>
      <p className="text-xl text-gray-800 dark:text-white">Logging out...</p>
      <p className="text-sm text-gray-600 dark:text-gray-400">
        Redirecting to the homepage in {countdown} seconds...
      </p>
    </div>
  );
}