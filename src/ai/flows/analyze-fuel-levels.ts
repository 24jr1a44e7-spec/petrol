'use server';

/**
 * @fileOverview Analyzes fuel levels from 'before' and 'after' images to estimate fuel added.
 *
 * - analyzeFuelLevels - A function that handles the fuel level analysis process.
 * - AnalyzeFuelLevelsInput - The input type for the analyzeFuelLevels function.
 * - AnalyzeFuelLevelsOutput - The return type for the analyzeFuelLevels function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeFuelLevelsInputSchema = z.object({
  beforeImage: z
    .string()
    .describe(
      "A photo of the fuel level before refueling, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  afterImage: z
    .string()
    .describe(
      "A photo of the fuel level after refueling, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeFuelLevelsInput = z.infer<typeof AnalyzeFuelLevelsInputSchema>;

const AnalyzeFuelLevelsOutputSchema = z.object({
  beforeFuelLevel: z.number().describe('Estimated fuel level before refueling (in liters).'),
  afterFuelLevel: z.number().describe('Estimated fuel level after refueling (in liters).'),
  estimatedFuelAdded: z
    .number()
    .describe('Estimated amount of fuel added (in liters), calculated as the difference between afterFuelLevel and beforeFuelLevel.'),
  verificationStatus: z.enum(['Accurate', 'Mismatch']).describe('Verification status of the fuel added.'),
});
export type AnalyzeFuelLevelsOutput = z.infer<typeof AnalyzeFuelLevelsOutputSchema>;

export async function analyzeFuelLevels(input: AnalyzeFuelLevelsInput): Promise<AnalyzeFuelLevelsOutput> {
  return analyzeFuelLevelsFlow(input);
}

const analyzeFuelLevelsPrompt = ai.definePrompt({
  name: 'analyzeFuelLevelsPrompt',
  input: {schema: AnalyzeFuelLevelsInputSchema},
  output: {schema: AnalyzeFuelLevelsOutputSchema},
  prompt: `You are an AI assistant specialized in analyzing fuel levels in two-wheeler vehicles.

You will receive two images: one taken before refueling and one taken after refueling. Your task is to estimate the fuel level in each image and calculate the difference to determine the amount of petrol added.

Based on your analysis, determine if the amount of fuel added seems accurate or if there is a mismatch.

Before Refueling Image: {{media url=beforeImage}}
After Refueling Image: {{media url=afterImage}}

Consider visual cues such as the fuel tank shape, size, and markings to provide accurate estimations.

Output the fuel levels before and after, the estimated fuel added, and a verification status ('Accurate' or 'Mismatch').`,
});

const analyzeFuelLevelsFlow = ai.defineFlow(
  {
    name: 'analyzeFuelLevelsFlow',
    inputSchema: AnalyzeFuelLevelsInputSchema,
    outputSchema: AnalyzeFuelLevelsOutputSchema,
  },
  async input => {
    const {output} = await analyzeFuelLevelsPrompt(input);
    return output!;
  }
);
