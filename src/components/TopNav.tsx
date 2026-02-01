import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRole } from "@/context/useRole";

export function TopNav() {
  const { role, setRole } = useRole();

  function switchRole(newRole: "admin" | "employee") {
    localStorage.setItem("user-role", newRole);
    setRole(newRole);
  }

  return (
    <div className="flex items-center justify-between border-b px-6 py-3">
      {/* Left: App Title */}
      <h2 className="font-semibold">Transportation Management</h2>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Role Switch */}
        <Button
          size="sm"
          variant={role === "admin" ? "default" : "outline"}
          onClick={() => switchRole("admin")}
        >
          Admin
        </Button>

        <Button
          size="sm"
          variant={role === "employee" ? "default" : "outline"}
          onClick={() => switchRole("employee")}
        >
          Employee
        </Button>

        {/* Hamburger Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon" variant="outline">
              <Menu className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuItem>Dashboard</DropdownMenuItem>
            <DropdownMenuItem>Shipments</DropdownMenuItem>
            <DropdownMenuItem>Reports</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
