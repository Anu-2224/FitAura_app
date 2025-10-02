'use server';
/**
 * @fileOverview A Genkit flow that provides fitness tips and calorie burn estimates.
 *
 * This flow does not take any input and returns a list of fitness tips.
 *
 * @exported getFitnessTips - An async function that calls the getFitnessTipsFlow.
 * @exported FitnessTip - The type for a single fitness tip.
 * @exported GetFitnessTipsOutput - The output type for getFitnessTips.
 */
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FitnessTipSchema = z.object({
  activity: z.string().describe('The name of the fitness activity.'),
  description: z.string().describe('A brief description of the activity and its benefits.'),
  caloriesBurned: z
    .string()
    .describe('Estimated calories burned per 30 minutes for an average person.'),
});
export type FitnessTip = z.infer<typeof FitnessTipSchema>;

const GetFitnessTipsOutputSchema = z.object({
  tips: z.array(FitnessTipSchema),
});
export type GetFitnessTipsOutput = z.infer<typeof GetFitnessTipsOutputSchema>;

export async function getFitnessTips(): Promise<GetFitnessTipsOutput> {
  return getFitnessTipsFlow();
}

const prompt = ai.definePrompt({
  name: 'getFitnessTipsPrompt',
  output: {schema: GetFitnessTipsOutputSchema},
  prompt: `You are a fitness expert. Provide a list of 5-7 common fitness tips including activities like walking, running, jumping, cycling, and swimming.
For each activity, provide a brief description and an estimated number of calories burned per 30 minutes of activity for a person of average weight.
Format the output as a JSON object with a 'tips' array.`,
});

const getFitnessTipsFlow = ai.defineFlow(
  {
    name: 'getFitnessTipsFlow',
    outputSchema: GetFitnessTipsOutputSchema,
  },
  async () => {
    const {output} = await prompt();
    return output!;
  }
);
