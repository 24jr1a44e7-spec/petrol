'use server';

/**
 * @fileOverview Calculates the difference between fuel levels before and after refueling.
 *
 * - calculateFuelDifference - A function that calculates the fuel difference.
 * - CalculateFuelDifferenceInput - The input type for the calculateFuelDifference function.
 * - CalculateFuelDifferenceOutput - The return type for the calculateFuelDifference function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CalculateFuelDifferenceInputSchema = z.object({
  beforeFuelLevel: z.number().describe('The fuel level before refueling.'),
  afterFuelLevel: z.number().describe('The fuel level after refueling.'),
  expectedFuelAdded: z.number().describe('The amount of fuel expected to be added, in liters.'),
});
export type CalculateFuelDifferenceInput = z.infer<typeof CalculateFuelDifferenceInputSchema>;

const CalculateFuelDifferenceOutputSchema = z.object({
  fuelDifference: z
    .number()
    .describe('The calculated difference in fuel level after refueling.'),
  isAccurate: z
    .boolean()
    .describe(
      'Whether the calculated fuel difference matches the expected fuel added, within a reasonable tolerance.'
    ),
});
export type CalculateFuelDifferenceOutput = z.infer<typeof CalculateFuelDifferenceOutputSchema>;

export async function calculateFuelDifference(
  input: CalculateFuelDifferenceInput
): Promise<CalculateFuelDifferenceOutput> {
  return calculateFuelDifferenceFlow(input);
}

const calculateFuelDifferencePrompt = ai.definePrompt({
  name: 'calculateFuelDifferencePrompt',
  input: {schema: CalculateFuelDifferenceInputSchema},
  output: {schema: CalculateFuelDifferenceOutputSchema},
  prompt: `You are a fuel level expert. Calculate the difference between the fuel level before refueling ({{beforeFuelLevel}}) and the fuel level after refueling ({{afterFuelLevel}}). Also given the expected fuel added ({{expectedFuelAdded}}), determine if the calculated fuel difference matches the expected fuel added within a tolerance of 10%. Return whether or not it is accurate in the isAccurate output field.
`,
});

const calculateFuelDifferenceFlow = ai.defineFlow(
  {
    name: 'calculateFuelDifferenceFlow',
    inputSchema: CalculateFuelDifferenceInputSchema,
    outputSchema: CalculateFuelDifferenceOutputSchema,
  },
  async input => {
    const {beforeFuelLevel, afterFuelLevel, expectedFuelAdded} = input;
    const fuelDifference = afterFuelLevel - beforeFuelLevel;
    const tolerance = 0.1 * expectedFuelAdded;
    const isAccurate = Math.abs(fuelDifference - expectedFuelAdded) <= tolerance;

    const output: CalculateFuelDifferenceOutput = {
      fuelDifference,
      isAccurate,
    };

    return output;
  }
);
