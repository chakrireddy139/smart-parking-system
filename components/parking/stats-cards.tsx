"use client";

import { Car, CheckCircle, Clock, IndianRupee, AlertTriangle, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { ParkingStats } from "@/lib/parking-data";

interface StatsCardsProps {
  stats: ParkingStats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: "Total Slots",
      value: stats.totalSlots,
      icon: Car,
      color: "text-chart-2",
      bgColor: "bg-chart-2/10",
    },
    {
      title: "Available",
      value: stats.available,
      icon: CheckCircle,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
    },
    {
      title: "Occupied",
      value: stats.occupied,
      icon: Clock,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
    },
    {
      title: "Reserved",
      value: stats.reserved,
      icon: Calendar,
      color: "text-chart-5",
      bgColor: "bg-chart-5/10",
    },
    {
      title: "Maintenance",
      value: stats.maintenance,
      icon: AlertTriangle,
      color: "text-chart-4",
      bgColor: "bg-chart-4/10",
    },
    {
      title: "Today Revenue",
      value: `₹${stats.todayRevenue.toLocaleString()}`,
      icon: IndianRupee,
      color: "text-chart-1",
      bgColor: "bg-chart-1/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
      {cards.map((card) => (
        <Card key={card.title} className="border-border bg-card hover:bg-secondary/50 transition-colors">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-muted-foreground">{card.title}</p>
                <p className="mt-1 text-2xl font-bold text-foreground">{card.value}</p>
              </div>
              <div className={`rounded-lg p-2 ${card.bgColor}`}>
                <card.icon className={`h-5 w-5 ${card.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
