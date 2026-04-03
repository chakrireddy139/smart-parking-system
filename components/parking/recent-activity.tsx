"use client";

import { ArrowDownLeft, ArrowUpRight, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Activity {
  id: string;
  type: "entry" | "exit";
  vehicleNumber: string;
  slotId: string;
  time: Date;
  amount?: number;
}

// Generate sample activity data
const generateActivities = (): Activity[] => {
  const activities: Activity[] = [];
  const vehicles = [
    "KA01AB1234", "MH02CD5678", "DL03EF9012", "TN04GH3456",
    "AP05IJ7890", "KL06KL2345", "GJ07MN6789", "RJ08OP1234"
  ];
  const slots = ["A1", "A5", "B2", "B7", "C3", "C6", "D1", "D4"];

  for (let i = 0; i < 10; i++) {
    const isEntry = Math.random() > 0.4;
    activities.push({
      id: `activity-${i}`,
      type: isEntry ? "entry" : "exit",
      vehicleNumber: vehicles[Math.floor(Math.random() * vehicles.length)],
      slotId: slots[Math.floor(Math.random() * slots.length)],
      time: new Date(Date.now() - i * 15 * 60000), // Every 15 minutes
      amount: isEntry ? undefined : Math.floor(Math.random() * 200) + 40,
    });
  }

  return activities;
};

export function RecentActivity() {
  const activities = generateActivities();

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getRelativeTime = (date: Date) => {
    const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground">
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[320px] pr-4">
          <div className="space-y-3">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center gap-3 rounded-lg border border-border bg-secondary/30 p-3 transition-colors hover:bg-secondary/50"
              >
                {/* Icon */}
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full ${
                    activity.type === "entry"
                      ? "bg-chart-1/20"
                      : "bg-chart-4/20"
                  }`}
                >
                  {activity.type === "entry" ? (
                    <ArrowDownLeft className="h-4 w-4 text-chart-1" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4 text-chart-4" />
                  )}
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground text-sm">
                      {activity.vehicleNumber}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-[10px] ${
                        activity.type === "entry"
                          ? "border-chart-1/50 text-chart-1"
                          : "border-chart-4/50 text-chart-4"
                      }`}
                    >
                      {activity.type === "entry" ? "Entry" : "Exit"}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Slot {activity.slotId}
                    {activity.amount && ` • ₹${activity.amount}`}
                  </p>
                </div>

                {/* Time */}
                <div className="text-right">
                  <p className="text-xs font-medium text-foreground">
                    {formatTime(activity.time)}
                  </p>
                  <p className="text-[10px] text-muted-foreground flex items-center gap-1 justify-end">
                    <Clock className="h-2.5 w-2.5" />
                    {getRelativeTime(activity.time)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
