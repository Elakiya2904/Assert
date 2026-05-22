'use server';
/**
 * @fileOverview An AI-powered tool that analyzes asset health scores and frequency data
 * to reason about potential hardware failures and automatically suggest maintenance schedules.
 *
 * - predictiveMaintenanceSuggestion - A function that handles the predictive maintenance suggestion process.
 * - PredictiveMaintenanceSuggestionInput - The input type for the predictiveMaintenanceSuggestion function.
 * - PredictiveMaintenanceSuggestionOutput - The return type for the predictiveMaintenanceSuggestion function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PredictiveMaintenanceSuggestionInputSchema = z.object({
  assetId: z.string().describe('Unique identifier for the asset.'),
  assetName: z.string().describe('Name of the asset.'),
  category: z.string().describe('Category of the asset (e.g., HVAC, Electrical, Plumbing).'),
  healthScore: z.number().describe('Current health score of the asset (0-100, where higher is better).'),
  maintenanceFrequency: z.string().describe('Current or typical maintenance frequency (e.g., "monthly", "quarterly", "annually", or "every 500 hours").'),
  lastMaintenanceDate: z.string().optional().describe('ISO date of the last maintenance.'),
  operatingHours: z.number().optional().describe('Total operating hours of the asset, if applicable.'),
  historicalMaintenanceRecords: z.string().optional().describe('Summary of past maintenance issues or records, if available.'),
});
export type PredictiveMaintenanceSuggestionInput = z.infer<typeof PredictiveMaintenanceSuggestionInputSchema>;

const PredictiveMaintenanceSuggestionOutputSchema = z.object({
  potentialFailures: z.array(z.string()).describe('List of potential hardware failures identified based on the provided data.'),
  suggestedMaintenanceSchedule: z.string().describe('A detailed suggestion for an optimal maintenance schedule, including recommended actions and frequency.'),
  reasoning: z.string().describe('An explanation for the suggested maintenance schedule and identified potential failures, based on the input data.'),
});
export type PredictiveMaintenanceSuggestionOutput = z.infer<typeof PredictiveMaintenanceSuggestionOutputSchema>;

export async function predictiveMaintenanceSuggestion(input: PredictiveMaintenanceSuggestionInput): Promise<PredictiveMaintenanceSuggestionOutput> {
  return predictiveMaintenanceSuggestionFlow(input);
}

const predictiveMaintenancePrompt = ai.definePrompt({
  name: 'predictiveMaintenancePrompt',
  input: { schema: PredictiveMaintenanceSuggestionInputSchema },
  output: { schema: PredictiveMaintenanceSuggestionOutputSchema },
  prompt: `You are an expert in predictive maintenance for industrial assets. Your goal is to analyze the provided asset data to identify potential hardware failures and suggest an optimal maintenance schedule to prevent downtime and optimize resource allocation.

Analyze the following asset information:
Asset ID: {{{assetId}}}
Asset Name: {{{assetName}}}
Category: {{{category}}}
Health Score: {{{healthScore}}} (0-100, higher is better)
Maintenance Frequency: {{{maintenanceFrequency}}}
{{#if lastMaintenanceDate}}Last Maintenance Date: {{{lastMaintenanceDate}}}{{/if}}
{{#if operatingHours}}Operating Hours: {{{operatingHours}}}{{/if}}
{{#if historicalMaintenanceRecords}}Historical Maintenance Records: {{{historicalMaintenanceRecords}}}{{/if}}

Based on this data, provide:
1. A list of potential hardware failures this asset might experience.
2. A detailed, optimal maintenance schedule suggestion.
3. Your reasoning for these suggestions.`,
});

const predictiveMaintenanceSuggestionFlow = ai.defineFlow(
  {
    name: 'predictiveMaintenanceSuggestionFlow',
    inputSchema: PredictiveMaintenanceSuggestionInputSchema,
    outputSchema: PredictiveMaintenanceSuggestionOutputSchema,
  },
  async (input) => {
    const { output } = await predictiveMaintenancePrompt(input);
    return output!;
  }
);
