"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import Cookies from 'js-cookie';
import Loading from "../components/loading"

interface Session {
  username: string;
  email: string;
}

interface VerifyResponse {
  success: boolean;
  message: string;
  data: {
    id: number;
    username: string;
    email: string;
    is_admin: boolean;
    createdAt: string;
    updatedAt: string;
  };
}

interface SessionContextType {
  session: Session | null;
  setSession: (session: Session | null) => void;
  logout: () => void;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeSession = async () => {
      try {
        const token = Cookies.get('authToken');

        if (!token) {
          setIsLoading(false);
          return;
        }

        const response = await fetch("/api/admin/verify", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json() as VerifyResponse;

        if (response.ok && data.success && data.data) {
          setSession({
            username: data.data.username,
            email: data.data.email,
          });
        } else {
          Cookies.remove('authToken', { path: '/' });
          setSession(null);
        }
      } catch (error) {
        console.error("Failed to initialize session:", error);
        Cookies.remove('authToken', { path: '/' });
        setSession(null);
      } finally {
        setIsLoading(false);
      }
    };

    void initializeSession();
  }, []);

  const logout = () => {
    Cookies.remove('authToken', { path: '/' });
    setSession(null);
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <SessionContext.Provider value={{ session, setSession, logout }}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
}