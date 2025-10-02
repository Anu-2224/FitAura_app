'use server';
/**
 * @fileOverview This file defines a Genkit flow for analyzing a user's meal and providing a diet plan.
 *
 * It exports:
 *   - `analyzeTodaysMeal`: The main function to trigger the flow.
 *   - `AnalyzeTodaysMealInput`: The input type for the flow.
 *   - `AnalyzeTodaysMealOutput`: The output type for the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeTodaysMealInputSchema = z.object({
  mealDescription: z.string().describe('A description of the meal the user has eaten.'),
});
export type AnalyzeTodaysMealInput = z.infer<typeof AnalyzeTodaysMealInputSchema>;

const AnalyzeTodaysMealOutputSchema = z.object({
  calories: z.number().describe('Estimated calories in the meal.'),
  protein: z.number().describe('Estimated protein in grams.'),
  carbs: z.number().describe('Estimated carbohydrates in grams.'),
  fats: z.number().describe('Estimated fats in grams.'),
  dietPlan: z.string().describe('A suggested diet plan for the rest of the day based on the meal.'),
});
export type AnalyzeTodaysMealOutput = z.infer<typeof AnalyzeTodaysMealOutputSchema>;

export async function analyzeTodaysMeal(
  input: AnalyzeTodaysMealInput
): Promise<AnalyzeTodaysMealOutput> {
  return analyzeTodaysMealFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeTodaysMealPrompt',
  input: {schema: AnalyzeTodaysMealInputSchema},
  output: {schema: AnalyzeTodaysMealOutputSchema},
  prompt: `You are an expert nutritionist. A user has provided a description of a meal they've eaten.
  
  Meal Description: {{{mealDescription}}}

  Analyze this meal and provide an estimation of its nutritional content (calories, protein, carbs, fats).
  
  Then, create a simple and healthy diet plan for the remainder of the day, assuming a total daily target of 2000 calories. The plan should be complementary to the meal they've already had.
  `,
});

const analyzeTodaysMealFlow = ai.defineFlow(
  {
    name: 'analyzeTodaysMealFlow',
    inputSchema: AnalyzeTodaysMealInputSchema,
    outputSchema: AnalyzeTodaysMealOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
