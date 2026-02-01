import { useQuery } from "@apollo/client/react";
import { GET_SHIPMENT } from "@/graphql/shipments";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/* -------------------- Types -------------------- */

type Shipment = {
  id: string;
  shipperName: string;
  carrierName: string;
  pickupLocation: string;
  deliveryLocation: string;
  trackingNumber: string;
  rate: number;
  status: string;
  createdAt: string;
  updatedAt: string;
};

type GetShipmentResponse = {
  shipment: Shipment | null;
};

type GetShipmentVars = {
  id: string;
};

/* -------------------- Component -------------------- */

export function ShipmentDialog({
  shipmentId,
  onClose,
}: {
  shipmentId: string | null;
  onClose: () => void;
}) {
  const { data, loading } = useQuery<GetShipmentResponse, GetShipmentVars>(
    GET_SHIPMENT,
    {
      skip: !shipmentId,
      variables: {
        id: shipmentId ?? "",
      },
    },
  );

  const shipment = data?.shipment;

  return (
    <Dialog open={!!shipmentId} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        {loading || !shipment ? (
          <p>Loading…</p>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>{shipment.shipperName}</DialogTitle>
            </DialogHeader>

            <div className="space-y-2 text-sm">
              <p>
                <b>Carrier:</b> {shipment.carrierName}
              </p>
              <p>
                <b>Pickup:</b> {shipment.pickupLocation}
              </p>
              <p>
                <b>Delivery:</b> {shipment.deliveryLocation}
              </p>
              <p>
                <b>Status:</b> {shipment.status}
              </p>
              <p>
                <b>Rate:</b> ₹ {shipment.rate}
              </p>
              <p>
                <b>Tracking:</b> {shipment.trackingNumber}
              </p>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
