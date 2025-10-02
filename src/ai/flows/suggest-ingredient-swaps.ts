'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting healthier ingredient swaps in recipes.
 *
 * The flow takes a recipe and suggests healthier alternatives for some of the ingredients.
 *
 * @exported suggestIngredientSwaps - An async function that calls the suggestIngredientSwapsFlow.
 * @exported SuggestIngredientSwapsInput - The input type for suggestIngredientSwaps.
 * @exported SuggestIngredientSwapsOutput - The output type for suggestIngredientSwaps.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestIngredientSwapsInputSchema = z.object({
  recipe: z
    .string()
    .describe('The recipe for which to suggest healthier ingredient swaps.'),
});
export type SuggestIngredientSwapsInput = z.infer<typeof SuggestIngredientSwapsInputSchema>;

const SuggestIngredientSwapsOutputSchema = z.object({
  swaps: z
    .string()
    .describe(
      'A list of suggested ingredient swaps, with the original ingredient and the healthier alternative.'
    ),
});
export type SuggestIngredientSwapsOutput = z.infer<typeof SuggestIngredientSwapsOutputSchema>;

export async function suggestIngredientSwaps(
  input: SuggestIngredientSwapsInput
): Promise<SuggestIngredientSwapsOutput> {
  return suggestIngredientSwapsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestIngredientSwapsPrompt',
  input: {schema: SuggestIngredientSwapsInputSchema},
  output: {schema: SuggestIngredientSwapsOutputSchema},
  prompt: `You are a nutritionist. Given the following recipe, suggest healthier ingredient swaps:

Recipe: {{{recipe}}}

Suggest healthier ingredient swaps:
`,
});

const suggestIngredientSwapsFlow = ai.defineFlow(
  {
    name: 'suggestIngredientSwapsFlow',
    inputSchema: SuggestIngredientSwapsInputSchema,
    outputSchema: SuggestIngredientSwapsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
