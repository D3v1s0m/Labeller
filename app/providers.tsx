"use client";

import { SessionProvider } from "next-auth/react";
import {Session} from "next-auth";

type Props = {
  children?: React.ReactNode;
  session: Session | null
};

export const NextAuthProvider = ({ children, session }: Props) => {
  return <>
    <SessionProvider
        session={session}
        refetchInterval={5 * 60}
        refetchOnWindowFocus={true}
    >
      {children}
    </SessionProvider>
  </>
};