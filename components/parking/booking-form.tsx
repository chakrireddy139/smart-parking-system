"use client";

import { useState } from "react";
import { Car, Bike, Truck, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PRICING } from "@/lib/parking-data";
import type { ParkingSlot } from "@/lib/parking-data";

interface BookingFormProps {
  availableSlots: ParkingSlot[];
  onBooking: (booking: {
    slotId: string;
    vehicleNumber: string;
    vehicleType: "car" | "bike" | "truck";
    customerName: string;
    customerPhone: string;
  }) => void;
}

export function BookingForm({ availableSlots, onBooking }: BookingFormProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    slotId: "",
    vehicleNumber: "",
    vehicleType: "car" as "car" | "bike" | "truck",
    customerName: "",
    customerPhone: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.slotId) {
      newErrors.slotId = "Please select a parking slot";
    }
    if (!formData.vehicleNumber) {
      newErrors.vehicleNumber = "Vehicle number is required";
    } else if (!/^[A-Z]{2}[0-9]{2}[A-Z]{1,2}[0-9]{4}$/.test(formData.vehicleNumber.toUpperCase())) {
      newErrors.vehicleNumber = "Invalid vehicle number format (e.g., KA01AB1234)";
    }
    if (!formData.customerName) {
      newErrors.customerName = "Customer name is required";
    }
    if (!formData.customerPhone) {
      newErrors.customerPhone = "Phone number is required";
    } else if (!/^[0-9]{10}$/.test(formData.customerPhone)) {
      newErrors.customerPhone = "Invalid phone number (10 digits required)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onBooking({
        ...formData,
        vehicleNumber: formData.vehicleNumber.toUpperCase(),
      });
      setFormData({
        slotId: "",
        vehicleNumber: "",
        vehicleType: "car",
        customerName: "",
        customerPhone: "",
      });
      setOpen(false);
    }
  };

  const vehicleTypes = [
    { value: "car", label: "Car", icon: Car, rate: PRICING.car.hourly },
    { value: "bike", label: "Bike", icon: Bike, rate: PRICING.bike.hourly },
    { value: "truck", label: "Truck", icon: Truck, rate: PRICING.truck.hourly },
  ];

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-foreground">
            Quick Booking
          </CardTitle>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Plus className="mr-1 h-4 w-4" />
                New Booking
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-card border-border sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-foreground">New Parking Booking</DialogTitle>
                <DialogDescription>
                  Fill in the details to book a parking slot
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Slot Selection */}
                <div className="space-y-2">
                  <Label htmlFor="slot" className="text-foreground">Parking Slot</Label>
                  <Select
                    value={formData.slotId}
                    onValueChange={(value) => setFormData({ ...formData, slotId: value })}
                  >
                    <SelectTrigger className="bg-input border-border text-foreground">
                      <SelectValue placeholder="Select a slot" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      {availableSlots.map((slot) => (
                        <SelectItem key={slot.id} value={slot.id}>
                          {slot.id} - Zone {slot.zone}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.slotId && (
                    <p className="text-xs text-destructive">{errors.slotId}</p>
                  )}
                </div>

                {/* Vehicle Type */}
                <div className="space-y-2">
                  <Label className="text-foreground">Vehicle Type</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {vehicleTypes.map((type) => (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() => setFormData({ ...formData, vehicleType: type.value as "car" | "bike" | "truck" })}
                        className={`
                          flex flex-col items-center gap-1 rounded-lg border-2 p-3 transition-all
                          ${formData.vehicleType === type.value 
                            ? "border-primary bg-primary/10" 
                            : "border-border bg-secondary hover:border-primary/50"
                          }
                        `}
                      >
                        <type.icon className={`h-5 w-5 ${formData.vehicleType === type.value ? "text-primary" : "text-muted-foreground"}`} />
                        <span className="text-xs font-medium text-foreground">{type.label}</span>
                        <span className="text-[10px] text-muted-foreground">₹{type.rate}/hr</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Vehicle Number */}
                <div className="space-y-2">
                  <Label htmlFor="vehicleNumber" className="text-foreground">Vehicle Number</Label>
                  <Input
                    id="vehicleNumber"
                    placeholder="KA01AB1234"
                    value={formData.vehicleNumber}
                    onChange={(e) => setFormData({ ...formData, vehicleNumber: e.target.value.toUpperCase() })}
                    className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                  />
                  {errors.vehicleNumber && (
                    <p className="text-xs text-destructive">{errors.vehicleNumber}</p>
                  )}
                </div>

                {/* Customer Name */}
                <div className="space-y-2">
                  <Label htmlFor="customerName" className="text-foreground">Customer Name</Label>
                  <Input
                    id="customerName"
                    placeholder="John Doe"
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                  />
                  {errors.customerName && (
                    <p className="text-xs text-destructive">{errors.customerName}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <Label htmlFor="customerPhone" className="text-foreground">Phone Number</Label>
                  <Input
                    id="customerPhone"
                    placeholder="9876543210"
                    value={formData.customerPhone}
                    onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
                    className="bg-input border-border text-foreground placeholder:text-muted-foreground"
                  />
                  {errors.customerPhone && (
                    <p className="text-xs text-destructive">{errors.customerPhone}</p>
                  )}
                </div>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Confirm Booking
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {/* Pricing Info */}
        <div className="rounded-lg border border-border bg-secondary/50 p-4">
          <h4 className="mb-3 text-sm font-medium text-foreground">Parking Rates</h4>
          <div className="space-y-2">
            {vehicleTypes.map((type) => (
              <div key={type.value} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <type.icon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">{type.label}</span>
                </div>
                <span className="font-medium text-foreground">₹{type.rate}/hr</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            * Daily rates available for 8+ hours parking
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
