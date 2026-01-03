"use server";

import { analyzeFuelLevels } from '@/ai/flows/analyze-fuel-levels';
import { calculateFuelDifference } from '@/ai/flows/calculate-fuel-difference';

export async function verifyFuelAction(input: {
  beforeImage: string;
  afterImage: string;
  expectedFuel: number;
}) {
  try {
    const analysisResult = await analyzeFuelLevels({
      beforeImage: input.beforeImage,
      afterImage: input.afterImage,
    });

    if (!analysisResult) {
      throw new Error("AI analysis failed to return a result.");
    }

    const differenceResult = await calculateFuelDifference({
      beforeFuelLevel: analysisResult.beforeFuelLevel,
      afterFuelLevel: analysisResult.afterFuelLevel,
      expectedFuelAdded: input.expectedFuel,
    });
    
    return {
      success: true,
      data: {
        detectedFuelAdded: differenceResult.fuelDifference,
        isAccurate: differenceResult.isAccurate,
        beforeFuelLevel: analysisResult.beforeFuelLevel,
        afterFuelLevel: analysisResult.afterFuelLevel,
      },
    };
  } catch (error) {
    console.error("Error in verifyFuelAction:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred during fuel verification.";
    return { success: false, error: errorMessage };
  }
}
