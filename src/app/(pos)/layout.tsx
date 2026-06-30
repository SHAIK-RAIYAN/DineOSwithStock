import { GlobalStateProvider } from "@/components/providers/GlobalStateProvider";

export default function PosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <GlobalStateProvider>{children}</GlobalStateProvider>;
}
