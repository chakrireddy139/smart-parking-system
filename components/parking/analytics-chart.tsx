"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Generate hourly occupancy data
const generateOccupancyData = () => {
  const data = [];
  for (let i = 6; i <= 22; i++) {
    const hour = i % 12 || 12;
    const period = i < 12 ? "AM" : "PM";
    
    // Simulate peak hours (9-11 AM and 5-7 PM)
    let occupancy;
    if ((i >= 9 && i <= 11) || (i >= 17 && i <= 19)) {
      occupancy = Math.floor(Math.random() * 15) + 75; // 75-90%
    } else if (i >= 12 && i <= 14) {
      occupancy = Math.floor(Math.random() * 15) + 60; // 60-75%
    } else {
      occupancy = Math.floor(Math.random() * 25) + 30; // 30-55%
    }

    data.push({
      time: `${hour}${period}`,
      occupancy,
      vehicles: Math.floor(occupancy * 0.36), // Based on 36 total slots
    });
  }
  return data;
};

// Generate weekly revenue data
const generateRevenueData = () => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return days.map((day) => ({
    day,
    revenue: Math.floor(Math.random() * 3000) + 2000,
    bookings: Math.floor(Math.random() * 30) + 20,
  }));
};

export function AnalyticsChart() {
  const occupancyData = generateOccupancyData();
  const revenueData = generateRevenueData();

  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-foreground">
          Analytics
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="occupancy">
          <TabsList className="mb-4 bg-secondary">
            <TabsTrigger 
              value="occupancy"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Occupancy
            </TabsTrigger>
            <TabsTrigger 
              value="revenue"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Revenue
            </TabsTrigger>
          </TabsList>

          <TabsContent value="occupancy" className="mt-0">
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={occupancyData}>
                  <defs>
                    <linearGradient id="occupancyGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.75 0.18 160)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="oklch(0.75 0.18 160)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="time" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'oklch(0.65 0 0)', fontSize: 11 }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'oklch(0.65 0 0)', fontSize: 11 }}
                    tickFormatter={(value) => `${value}%`}
                    domain={[0, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'oklch(0.17 0.005 285)',
                      border: '1px solid oklch(0.28 0.005 285)',
                      borderRadius: '8px',
                      color: 'oklch(0.95 0 0)',
                    }}
                    formatter={(value: number) => [`${value}%`, 'Occupancy']}
                  />
                  <Area
                    type="monotone"
                    dataKey="occupancy"
                    stroke="oklch(0.75 0.18 160)"
                    strokeWidth={2}
                    fill="url(#occupancyGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex items-center justify-center gap-6 text-xs">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-chart-1" />
                <span className="text-muted-foreground">Peak: 9-11 AM, 5-7 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-chart-2" />
                <span className="text-muted-foreground">Avg: 65% occupancy</span>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="revenue" className="mt-0">
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <XAxis 
                    dataKey="day" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'oklch(0.65 0 0)', fontSize: 11 }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'oklch(0.65 0 0)', fontSize: 11 }}
                    tickFormatter={(value) => `₹${value/1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'oklch(0.17 0.005 285)',
                      border: '1px solid oklch(0.28 0.005 285)',
                      borderRadius: '8px',
                      color: 'oklch(0.95 0 0)',
                    }}
                    formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']}
                  />
                  <Bar 
                    dataKey="revenue" 
                    fill="oklch(0.75 0.18 160)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex items-center justify-center gap-6 text-xs">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-chart-1" />
                <span className="text-muted-foreground">Weekly Total: ₹23,450</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-chart-3" />
                <span className="text-muted-foreground">Peak: Friday</span>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
