import { GlobalStateProvider } from "@/components/providers/GlobalStateProvider";

export default function StockLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <GlobalStateProvider>{children}</GlobalStateProvider>;
}
