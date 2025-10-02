'use server';

/**
 * @fileOverview Generates personalized meal plans based on dietary preferences and health goals.
 *
 * - generatePersonalizedMealPlan - A function that generates personalized meal plans.
 * - GeneratePersonalizedMealPlanInput - The input type for the generatePersonalizedMealPlan function.
 * - GeneratePersonalizedMealPlanOutput - The return type for the generatePersonalizedMealPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedMealPlanInputSchema = z.object({
  dietaryPreferences: z
    .string()
    .describe(
      'Dietary preferences such as vegan, keto, paleo, gluten-free, etc.'
    ),
  healthGoals: z
    .string()
    .describe('Health goals such as weight loss, muscle gain, etc.'),
  calorieTarget: z.number().describe('Target calorie intake for the meal plan.'),
  allergies: z
    .string()
    .optional()
    .describe('Any food allergies the user has.'),
  availableIngredients: z
    .string()
    .optional()
    .describe('Ingredients the user has readily available.'),
});
export type GeneratePersonalizedMealPlanInput = z.infer<
  typeof GeneratePersonalizedMealPlanInputSchema
>;

const GeneratePersonalizedMealPlanOutputSchema = z.object({
  mealPlan: z
    .string()
    .describe('A detailed meal plan including breakfast, lunch, and dinner.'),
  totalCalories: z.number().describe('Total calories for the meal plan.'),
  totalProtein: z.number().describe('Total protein content for the meal plan.'),
  totalCarbs: z.number().describe('Total carbohydrate content for the meal plan.'),
  totalFats: z.number().describe('Total fat content for the meal plan.'),
});
export type GeneratePersonalizedMealPlanOutput = z.infer<
  typeof GeneratePersonalizedMealPlanOutputSchema
>;

export async function generatePersonalizedMealPlan(
  input: GeneratePersonalizedMealPlanInput
): Promise<GeneratePersonalizedMealPlanOutput> {
  return generatePersonalizedMealPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedMealPlanPrompt',
  input: {schema: GeneratePersonalizedMealPlanInputSchema},
  output: {schema: GeneratePersonalizedMealPlanOutputSchema},
  prompt: `You are a nutritionist who specializes in creating personalized meal plans based on dietary preferences, health goals, and calorie targets.

  Create a meal plan based on the following information:

  Dietary Preferences: {{{dietaryPreferences}}}
  Health Goals: {{{healthGoals}}}
  Calorie Target: {{{calorieTarget}}}
  Allergies: {{#if allergies}}{{{allergies}}}{{else}}None{{/if}}
  Available Ingredients: {{#if availableIngredients}}{{{availableIngredients}}}{{else}}Any{{/if}}

  The meal plan should include breakfast, lunch, and dinner, and should list the total calories, protein, carbs, and fats for the day.

  Format the meal plan in a readable and easy-to-follow format.

  Make sure that the generated meal plan is aligned with the dietary preferences, health goals and any allergies.
  Consider the available ingredients when generating the meal plan, where applicable.
  Be creative with meal suggestions.

  RESPONSE:
  `,
});

const generatePersonalizedMealPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedMealPlanFlow',
    inputSchema: GeneratePersonalizedMealPlanInputSchema,
    outputSchema: GeneratePersonalizedMealPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
