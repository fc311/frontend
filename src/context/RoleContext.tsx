import { createContext } from "react";

export type UserRole = "admin" | "employee";

export type RoleContextType = {
  role: UserRole;
  setRole: (role: UserRole) => void;
};

export const RoleContext = createContext<RoleContextType | null>(null);
