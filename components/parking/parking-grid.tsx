"use client";

import { useState } from "react";
import { Car, Bike, Truck, Clock, User, Wrench } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ParkingSlot } from "@/lib/parking-data";
import { formatDuration } from "@/lib/parking-data";

interface ParkingGridProps {
  slots: ParkingSlot[];
  onSlotClick: (slot: ParkingSlot) => void;
}

export function ParkingGrid({ slots, onSlotClick }: ParkingGridProps) {
  const [selectedZone, setSelectedZone] = useState<string>("all");
  const [selectedSlot, setSelectedSlot] = useState<ParkingSlot | null>(null);

  const zones = ["all", "A", "B", "C", "D"];
  
  const filteredSlots = selectedZone === "all" 
    ? slots 
    : slots.filter(slot => slot.zone === selectedZone);

  const getSlotColor = (status: ParkingSlot["status"]) => {
    switch (status) {
      case "available":
        return "bg-chart-1/20 border-chart-1 hover:bg-chart-1/30";
      case "occupied":
        return "bg-chart-4/20 border-chart-4 hover:bg-chart-4/30";
      case "reserved":
        return "bg-chart-3/20 border-chart-3 hover:bg-chart-3/30";
      case "maintenance":
        return "bg-muted border-muted-foreground/30";
      default:
        return "bg-card border-border";
    }
  };

  const getStatusIcon = (slot: ParkingSlot) => {
    if (slot.status === "maintenance") {
      return <Wrench className="h-4 w-4 text-muted-foreground" />;
    }
    if (slot.status === "reserved") {
      return <User className="h-4 w-4 text-chart-3" />;
    }
    if (slot.vehicleType === "bike") {
      return <Bike className="h-4 w-4 text-chart-4" />;
    }
    if (slot.vehicleType === "truck") {
      return <Truck className="h-4 w-4 text-chart-4" />;
    }
    if (slot.status === "occupied") {
      return <Car className="h-4 w-4 text-chart-4" />;
    }
    return <Car className="h-4 w-4 text-chart-1" />;
  };

  const handleSlotClick = (slot: ParkingSlot) => {
    setSelectedSlot(slot);
    onSlotClick(slot);
  };

  const getTimeSinceEntry = (entryTime?: Date) => {
    if (!entryTime) return null;
    const minutes = Math.floor((Date.now() - new Date(entryTime).getTime()) / 60000);
    return formatDuration(minutes);
  };

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-lg font-semibold text-foreground">
            Parking Slots
          </CardTitle>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs">
              <div className="h-3 w-3 rounded-full bg-chart-1" />
              <span className="text-muted-foreground">Available</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="h-3 w-3 rounded-full bg-chart-4" />
              <span className="text-muted-foreground">Occupied</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="h-3 w-3 rounded-full bg-chart-3" />
              <span className="text-muted-foreground">Reserved</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="h-3 w-3 rounded-full bg-muted" />
              <span className="text-muted-foreground">Maintenance</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="all" onValueChange={setSelectedZone}>
          <TabsList className="mb-4 bg-secondary">
            {zones.map((zone) => (
              <TabsTrigger 
                key={zone} 
                value={zone}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                {zone === "all" ? "All Zones" : `Zone ${zone}`}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {zones.map((zone) => (
            <TabsContent key={zone} value={zone} className="mt-0">
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12">
                {filteredSlots.map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => handleSlotClick(slot)}
                    disabled={slot.status === "maintenance"}
                    className={`
                      flex flex-col items-center justify-center gap-1 rounded-lg border-2 p-3 
                      transition-all duration-200 ${getSlotColor(slot.status)}
                      ${slot.status === "maintenance" ? "cursor-not-allowed opacity-60" : "cursor-pointer"}
                    `}
                  >
                    {getStatusIcon(slot)}
                    <span className="text-xs font-medium text-foreground">{slot.id}</span>
                    {slot.status === "occupied" && slot.entryTime && (
                      <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                        <Clock className="h-2.5 w-2.5" />
                        {getTimeSinceEntry(slot.entryTime)}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Slot Details Dialog */}
        <Dialog open={!!selectedSlot} onOpenChange={() => setSelectedSlot(null)}>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-foreground">
                Slot {selectedSlot?.id} Details
              </DialogTitle>
              <DialogDescription>
                Zone {selectedSlot?.zone} - Slot #{selectedSlot?.number}
              </DialogDescription>
            </DialogHeader>
            
            {selectedSlot && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Status</span>
                  <Badge 
                    variant={selectedSlot.status === "available" ? "default" : "secondary"}
                    className={
                      selectedSlot.status === "available" 
                        ? "bg-chart-1 text-chart-1-foreground" 
                        : selectedSlot.status === "occupied"
                        ? "bg-chart-4 text-foreground"
                        : "bg-chart-3 text-foreground"
                    }
                  >
                    {selectedSlot.status.charAt(0).toUpperCase() + selectedSlot.status.slice(1)}
                  </Badge>
                </div>

                {selectedSlot.status === "occupied" && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Vehicle</span>
                      <span className="font-medium text-foreground">{selectedSlot.vehicleNumber}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Type</span>
                      <span className="font-medium text-foreground capitalize">{selectedSlot.vehicleType}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-medium text-foreground">{getTimeSinceEntry(selectedSlot.entryTime)}</span>
                    </div>
                  </>
                )}

                {selectedSlot.status === "reserved" && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Reserved By</span>
                      <span className="font-medium text-foreground">{selectedSlot.reservedBy}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Reserved Until</span>
                      <span className="font-medium text-foreground">
                        {selectedSlot.reservedUntil?.toLocaleTimeString()}
                      </span>
                    </div>
                  </>
                )}

                <div className="flex gap-2 pt-4">
                  {selectedSlot.status === "available" && (
                    <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                      Book Now
                    </Button>
                  )}
                  {selectedSlot.status === "occupied" && (
                    <Button className="flex-1 bg-chart-4 text-foreground hover:bg-chart-4/90">
                      Process Exit
                    </Button>
                  )}
                  {selectedSlot.status === "reserved" && (
                    <>
                      <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                        Check In
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Cancel
                      </Button>
                    </>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
