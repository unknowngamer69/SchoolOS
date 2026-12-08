import * as api from "@/lib/api";
import {
  AdminUserResponseDto,
  StaffUserResponseDto,
  GuardianUserResponseDto,
  StudentUserResponseDto,
} from "@/lib/api";
import { useRouter } from "next/navigation";
import React, { createContext, useContext, useEffect, useState } from "react";

export type UserResponseDto =
  | AdminUserResponseDto
  | StaffUserResponseDto
  | GuardianUserResponseDto
  | StudentUserResponseDto;

interface AuthContext {
  user: UserResponseDto | null;
  setUser: (user: UserResponseDto) => void;
}

const AuthContext = createContext<AuthContext | null>(null);

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("AuthContext used outside o scope");
  return ctx;
};

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [user, setUser] = useState<UserResponseDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      console.log("test");
      const access_token = localStorage.getItem("access_token");
      if (!access_token) return router.push("/");

      const userRes = await api.users.usersControllerFindMeV1({
        auth: access_token,
      });

      if (userRes.error) {
      } else {
        setUser(userRes.data);
        if (user?.role === "school_admin") router.push("/dashboard/admin");
        if (user?.role === "parent") router.push("/dashboard/parent");
        if (user?.role === "student") router.push("/dashboard/student");
        if (user?.role === "teacher") router.push("/dashboard/staff");
      }
      setIsLoading(false);
    };
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  return !isLoading ? (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  ) : (
    <></>
  );
}
