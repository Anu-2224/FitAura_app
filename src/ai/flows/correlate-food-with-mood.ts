'use server';
/**
 * @fileOverview This file defines a Genkit flow for correlating food choices with mood and energy levels.
 *
 * The flow takes food choices as input and predicts the impact on mood and energy.
 * It exports:
 *   - `correlateFoodWithMood`: The main function to trigger the flow.
 *   - `CorrelateFoodWithMoodInput`: The input type for the flow.
 *   - `CorrelateFoodWithMoodOutput`: The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CorrelateFoodWithMoodInputSchema = z.object({
  foodChoices: z
    .string()
    .describe(
      'A description of the food choices made by the user, including meal names and ingredients.'
    ),
  currentMood: z
    .string()
    .describe('A description of the users current mood.'),
  energyLevel: z
    .string()
    .describe('A description of the users current energy level.'),
});
export type CorrelateFoodWithMoodInput = z.infer<typeof CorrelateFoodWithMoodInputSchema>;

const CorrelateFoodWithMoodOutputSchema = z.object({
  predictedMood: z
    .string()
    .describe(
      'The predicted mood of the user based on their food choices. Be specific.'
    ),
  predictedEnergyLevel: z
    .string()
    .describe(
      'The predicted energy level of the user based on their food choices. Be specific.'
    ),
  insights: z
    .string()
    .describe(
      'Insights into how the food choices are affecting the user’s mood and energy levels. Be specific and provide suggestions.'
    ),
});
export type CorrelateFoodWithMoodOutput = z.infer<typeof CorrelateFoodWithMoodOutputSchema>;

export async function correlateFoodWithMood(
  input: CorrelateFoodWithMoodInput
): Promise<CorrelateFoodWithMoodOutput> {
  return correlateFoodWithMoodFlow(input);
}

const correlateFoodWithMoodPrompt = ai.definePrompt({
  name: 'correlateFoodWithMoodPrompt',
  input: {schema: CorrelateFoodWithMoodInputSchema},
  output: {schema: CorrelateFoodWithMoodOutputSchema},
  prompt: `You are an AI assistant designed to correlate food choices with mood and energy levels and to provide insights and suggestions.

  Given the following information about the user's food choices, current mood, and energy level, predict the user's mood and energy level after some time and provide insights into how the food choices are affecting the user and any actionable suggestions.

  Food Choices: {{{foodChoices}}}
  Current Mood: {{{currentMood}}}
  Energy Level: {{{energyLevel}}}

  Format your response in the following JSON format:
  {
    "predictedMood": "...",
    "predictedEnergyLevel": "...",
    "insights": "..."
  }`,
});

const correlateFoodWithMoodFlow = ai.defineFlow(
  {
    name: 'correlateFoodWithMoodFlow',
    inputSchema: CorrelateFoodWithMoodInputSchema,
    outputSchema: CorrelateFoodWithMoodOutputSchema,
  },
  async input => {
    const {output} = await correlateFoodWithMoodPrompt(input);
    return output!;
  }
);
