import { GlobalStateProvider } from "@/components/providers/GlobalStateProvider";

export default function ManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <GlobalStateProvider>{children}</GlobalStateProvider>;
}
