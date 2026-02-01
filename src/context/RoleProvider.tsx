import { useState } from "react";
import { RoleContext, type UserRole } from "./RoleContext";

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>(
    (localStorage.getItem("user-role") as UserRole) ?? "admin",
  );

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
}
