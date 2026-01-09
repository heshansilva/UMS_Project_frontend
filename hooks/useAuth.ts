"use client";

import { useState, useEffect } from "react";

export interface AuthInfo {
  token: string | null;
  role: string | null;
}

export const useAuth = (): AuthInfo => {
  const [auth, setAuth] = useState<AuthInfo>({ token: null, role: null });

  useEffect(() => {
    // Ensure this code only runs on the client
    const token = localStorage.getItem("ums_token");
    const role = localStorage.getItem("ums_role");
    setAuth({ token, role });
  }, []);

  return auth;
};