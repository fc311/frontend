import { useState } from "react";
import { useQuery } from "@apollo/client/react";
import { LIST_SHIPMENTS } from "@/graphql/shipments";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreVertical } from "lucide-react";
import { useRole } from "@/context/useRole";

/* -------------------- Types -------------------- */

type Shipment = {
  id: string;
  shipperName: string;
  carrierName: string;
  pickupLocation: string;
  deliveryLocation: string;
  rate: number;
  status: string;
  createdAt: string;
};

type PageInfo = {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};

type ListShipmentsResponse = {
  shipments: {
    items: Shipment[];
    pageInfo: PageInfo;
  };
};

type ListShipmentsVars = {
  page: number;
  pageSize: number;
  sortBy?: "CREATED_AT" | "UPDATED_AT" | "SHIPPER_NAME" | "RATE" | "STATUS";
  sortOrder?: "ASC" | "DESC";
};

/* -------------------- Component -------------------- */

export function ShipmentGrid({ onSelect }: { onSelect: (id: string) => void }) {
  const [page, setPage] = useState(1);
  const { role } = useRole();

  const { data, loading, error } = useQuery<
    ListShipmentsResponse,
    ListShipmentsVars
  >(LIST_SHIPMENTS, {
    variables: {
      page,
      pageSize: 5,
      sortBy: "CREATED_AT",
      sortOrder: "DESC",
    },
  });

  if (loading) return <p>Loading shipments…</p>;
  if (error || !data) return <p>Error loading shipments</p>;

  const { items, pageInfo } = data.shipments;

  return (
    <div className="space-y-6">
      {/* Container Card */}
      <Card className="p-6">
        <CardContent className="p-0 space-y-2">
          {/* Column Header */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 px-4 py-2 text-xs font-semibold text-muted-foreground uppercase border-b">
            <div>Shipper</div>
            <div>Route</div>
            <div>Rate</div>
            <div className="flex justify-between">
              <span>Status</span>
              <span className="pr-2">Actions</span>
            </div>
          </div>

          {/* Rows */}
          {items.map((s) => (
            <Card
              key={s.id}
              className="relative hover:shadow-md cursor-pointer"
              onClick={() => onSelect(s.id)}
            >
              <CardContent className="p-4 flex items-center gap-6">
                {/* Row content */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm font-medium">{s.shipperName}</p>
                    <p className="text-xs text-muted-foreground">
                      {s.carrierName}
                    </p>
                  </div>

                  <div className="text-sm">
                    <p className="font-medium">
                      {s.pickupLocation} → {s.deliveryLocation}
                    </p>
                  </div>

                  <div className="text-sm font-medium">₹ {s.rate}</div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm">{s.status}</span>

                    {/* Actions */}
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center"
                    >
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="icon" variant="ghost">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end">
                          {role === "admin" && (
                            <>
                              <DropdownMenuItem>Edit</DropdownMenuItem>
                              <DropdownMenuItem>Delete</DropdownMenuItem>
                            </>
                          )}
                          <DropdownMenuItem>Flag</DropdownMenuItem>
                          {role === "employee" && (
                            <DropdownMenuItem>View</DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Page {pageInfo.page} of {pageInfo.totalPages}
        </p>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </Button>

          <Button
            size="sm"
            variant="outline"
            disabled={page === pageInfo.totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
