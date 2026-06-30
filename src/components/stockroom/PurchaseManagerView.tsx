import { dashboardStyles as styles } from "./dashboardStyles";
import PurchaseConsole from "./PurchaseConsole";
import type { RequestItem } from "@/types/stockroom";

type PurchaseManagerViewProps = {
  requests: RequestItem[];
  onConvertToVendorOrder: (requestId: string) => void;
};

export default function PurchaseManagerView({ requests, onConvertToVendorOrder }: PurchaseManagerViewProps) {
  return (
    <section style={styles.gridTwo}>
      <PurchaseConsole requests={requests} onConvertToVendorOrder={onConvertToVendorOrder} />
    </section>
  );
}

