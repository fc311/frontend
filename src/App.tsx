import { useState } from "react";
import { TopNav } from "@/components/TopNav";
import { ShipmentGrid } from "@/components/ShipmentGrid";
import { ShipmentDialog } from "@/components/ShipmentDialog";

function App() {
  const [selectedShipment, setSelectedShipment] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <TopNav />

      <main className="p-6 space-y-6">
        <ShipmentGrid onSelect={setSelectedShipment} />
        <ShipmentDialog
          shipmentId={selectedShipment}
          onClose={() => setSelectedShipment(null)}
        />
      </main>
    </div>
  );
}

export default App;
