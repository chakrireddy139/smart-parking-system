"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/parking/header";
import { StatsCards } from "@/components/parking/stats-cards";
import { ParkingGrid } from "@/components/parking/parking-grid";
import { BookingForm } from "@/components/parking/booking-form";
import { RecentActivity } from "@/components/parking/recent-activity";
import { AnalyticsChart } from "@/components/parking/analytics-chart";
import { 
  generateParkingSlots, 
  calculateStats, 
  type ParkingSlot, 
  type ParkingStats 
} from "@/lib/parking-data";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

export default function SmartParkingSystem() {
  const [slots, setSlots] = useState<ParkingSlot[]>([]);
  const [stats, setStats] = useState<ParkingStats>({
    totalSlots: 0,
    available: 0,
    occupied: 0,
    reserved: 0,
    maintenance: 0,
    todayRevenue: 0,
    todayVehicles: 0,
    avgDuration: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  // Initialize parking data
  useEffect(() => {
    const initializeData = () => {
      const parkingSlots = generateParkingSlots();
      setSlots(parkingSlots);
      setStats(calculateStats(parkingSlots));
      setIsLoading(false);
    };

    initializeData();
  }, []);

  // Handle slot click
  const handleSlotClick = (slot: ParkingSlot) => {
    console.log("[v0] Slot clicked:", slot.id, slot.status);
  };

  // Handle new booking
  const handleBooking = (booking: {
    slotId: string;
    vehicleNumber: string;
    vehicleType: "car" | "bike" | "truck";
    customerName: string;
    customerPhone: string;
  }) => {
    // Update slot status
    setSlots((prevSlots) =>
      prevSlots.map((slot) =>
        slot.id === booking.slotId
          ? {
              ...slot,
              status: "occupied" as const,
              vehicleNumber: booking.vehicleNumber,
              vehicleType: booking.vehicleType,
              entryTime: new Date(),
            }
          : slot
      )
    );

    // Update stats
    setStats((prevStats) => ({
      ...prevStats,
      available: prevStats.available - 1,
      occupied: prevStats.occupied + 1,
      todayVehicles: prevStats.todayVehicles + 1,
    }));

    // Show success toast
    toast.success("Booking Confirmed!", {
      description: `Slot ${booking.slotId} booked for ${booking.vehicleNumber}`,
    });
  };

  // Get available slots for booking
  const availableSlots = slots.filter((slot) => slot.status === "available");

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <p className="text-muted-foreground">Loading parking system...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 md:px-6">
        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground md:text-3xl text-balance">
            Parking Dashboard
          </h1>
          <p className="mt-1 text-muted-foreground">
            Real-time parking slot monitoring and management
          </p>
        </div>

        {/* Stats Cards */}
        <section className="mb-6">
          <StatsCards stats={stats} />
        </section>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Parking Grid - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <ParkingGrid slots={slots} onSlotClick={handleSlotClick} />
          </div>

          {/* Sidebar - Booking Form & Activity */}
          <div className="space-y-6">
            <BookingForm 
              availableSlots={availableSlots} 
              onBooking={handleBooking} 
            />
            <RecentActivity />
          </div>
        </div>

        {/* Analytics Section */}
        <section className="mt-6">
          <AnalyticsChart />
        </section>

        {/* Footer */}
        <footer className="mt-8 border-t border-border pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Smart Parking System - SCM Project
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Built with Next.js, React, and Tailwind CSS | Demonstrating Software Configuration Management
          </p>
        </footer>
      </main>

      <Toaster position="top-right" />
    </div>
  );
}
