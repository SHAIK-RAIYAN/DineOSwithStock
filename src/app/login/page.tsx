"use client";

import { useAuthStore, UserRole } from "@/lib/store/authStore";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const setAuth = useAuthStore((state) => state.setAuth);
  const router = useRouter();

  const handleLogin = (role: UserRole, route: string) => {
    // For demo purposes, we can hardcode some IDs if needed, or leave them null
    setAuth(
      role,
      "33333333-0000-0000-0000-000000000001",
      "22222222-0000-0000-0000-000000000001",
    );
    router.push(route);
  };

  const roles: {
    id: UserRole;
    label: string;
    route: string;
    description: string;
  }[] = [
    {
      id: "WAITER",
      label: "Floor Waiter",
      route: "/waiter",
      description: "Opens tables, takes orders.",
    },
    {
      id: "CASHIER",
      label: "Cashier",
      route: "/cashier",
      description: "Processes bills and payments.",
    },
    {
      id: "CHEF",
      label: "Normal Chef",
      route: "/kds",
      description: "Manages KDS ticket board.",
    },
    {
      id: "CHEF",
      label: "Head Chef",
      route: "/chef",
      description: "Manages stockroom and kitchen requests.",
    },
    {
      id: "STORE_KEEPER",
      label: "Store Keeper",
      route: "/store",
      description: "Receives deliveries and logs waste.",
    },
    {
      id: "FB_MANAGER",
      label: "F&B Manager",
      route: "/dashboard",
      description: "Oversees operations and approves requests.",
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
          DineOS
        </h1>
        <p className="text-center text-gray-500 mb-8">
          Select your role to continue
        </p>

        <div className="flex flex-col gap-3">
          {roles.map((role) => (
            <button
              key={role.label}
              onClick={() => handleLogin(role.id, role.route)}
              className="flex flex-col items-start p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-left">
              <span className="font-semibold text-gray-900">{role.label}</span>
              <span className="text-sm text-gray-500">{role.description}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
