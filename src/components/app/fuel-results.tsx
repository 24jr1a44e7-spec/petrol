"use client";

import { CheckCircle2, AlertTriangle, Fuel, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { VerificationResult } from "@/lib/types";
import { cn } from "@/lib/utils";

type FuelResultsProps = {
  result: VerificationResult;
  expectedFuel: number;
};

export function FuelResults({ result, expectedFuel }: FuelResultsProps) {
  const { isAccurate, detectedFuelAdded } = result;
  const statusConfig = {
    Accurate: {
      Icon: CheckCircle2,
      bgColor: "bg-status-accurate/20",
      textColor: "text-status-accurate-foreground",
      title: "Fueling Accurate",
    },
    Mismatch: {
      Icon: AlertTriangle,
      bgColor: "bg-status-mismatch/20",
      textColor: "text-status-mismatch-foreground",
      title: "Possible Mismatch",
    },
  };

  const status = isAccurate ? "Accurate" : "Mismatch";
  const { Icon, bgColor, textColor, title } = statusConfig[status];

  const formatLiters = (value: number) => `${value.toFixed(2)} L`;

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Verification Result</CardTitle>
        <CardDescription>AI-powered analysis of your refueling session.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className={cn("p-4 rounded-lg flex items-center gap-4", bgColor)}>
          <Icon className={cn("h-8 w-8", textColor)} />
          <div>
            <h3 className={cn("font-bold text-lg", textColor)}>{title}</h3>
            <p className="text-sm text-muted-foreground">
              {isAccurate
                ? "The detected fuel amount matches your expectation."
                : "The detected fuel amount differs from your expectation."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="flex flex-col items-center justify-center p-2">
                <p className="text-sm text-muted-foreground">Before</p>
                <p className="text-2xl font-bold">{formatLiters(result.beforeFuelLevel)}</p>
            </div>
            <div className="flex items-center justify-center">
                <ArrowRight className="h-6 w-6 text-muted-foreground"/>
            </div>
            <div className="flex flex-col items-center justify-center p-2">
                <p className="text-sm text-muted-foreground">After</p>
                <p className="text-2xl font-bold">{formatLiters(result.afterFuelLevel)}</p>
            </div>
        </div>
        
        <Separator />

        <div className="space-y-4 text-sm">
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Expected Fuel Added</span>
            <span className="font-semibold">{formatLiters(expectedFuel)}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-muted-foreground flex items-center gap-2">
              <Fuel className="h-4 w-4" /> AI Detected Fuel Added
            </span>
            <span className="font-bold text-lg text-primary">{formatLiters(detectedFuelAdded)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
