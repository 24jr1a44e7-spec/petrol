"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { RefuelingRecord } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Fuel } from "lucide-react";

// Mock data for the prototype
const mockHistory: RefuelingRecord[] = [
  {
    id: "1",
    date: new Date("2024-07-20T10:00:00Z"),
    pumpName: "Highway Fuel & Go",
    expectedFuel: 8.0,
    detectedFuel: 7.9,
    status: "Accurate",
    beforeImageUrl: "https://picsum.photos/seed/hist1-before/100/75",
    afterImageUrl: "https://picsum.photos/seed/hist1-after/100/75",
  },
  {
    id: "2",
    date: new Date("2024-07-18T18:30:00Z"),
    pumpName: "Downtown Petrol",
    expectedFuel: 5.0,
    detectedFuel: 4.2,
    status: "Mismatch",
    beforeImageUrl: "https://picsum.photos/seed/hist2-before/100/75",
    afterImageUrl: "https://picsum.photos/seed/hist2-after/100/75",
  },
  {
    id: "3",
    date: new Date("2024-07-15T09:15:00Z"),
    pumpName: "Speedy Gas",
    expectedFuel: 10.0,
    detectedFuel: 10.1,
    status: "Accurate",
    beforeImageUrl: "https://picsum.photos/seed/hist3-before/100/75",
    afterImageUrl: "https://picsum.photos/seed/hist3-after/100/75",
  },
];

const statusStyles = {
    Accurate: "bg-status-accurate/20 text-status-accurate-foreground border-status-accurate/30",
    Mismatch: "bg-status-mismatch/20 text-status-mismatch-foreground border-status-mismatch/30",
}

export function HistoryList() {
  if (mockHistory.length === 0) {
    return (
        <div className="text-center py-16">
            <Fuel className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-medium">No History Yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">
                Your verified refueling sessions will appear here.
            </p>
        </div>
    );
  }

  return (
    <div className="space-y-4">
      {mockHistory.map((record) => (
        <Card key={record.id}>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-lg">{record.pumpName}</CardTitle>
                <CardDescription>
                  {record.date.toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </CardDescription>
              </div>
              <Badge variant="outline" className={cn(statusStyles[record.status])}>
                {record.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                    <p className="text-muted-foreground">Expected</p>
                    <p className="font-semibold">{record.expectedFuel.toFixed(2)} L</p>
                </div>
                 <div className="space-y-1">
                    <p className="text-muted-foreground">Detected</p>
                    <p className="font-semibold">{record.detectedFuel.toFixed(2)} L</p>
                </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
