
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generatePersonalizedMealPlan } from '@/ai/flows/generate-personalized-meal-plan';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Loader2, Sparkles, Utensils } from 'lucide-react';
import type { GeneratePersonalizedMealPlanOutput } from '@/ai/flows/generate-personalized-meal-plan';

const formSchema = z.object({
  dietaryPreferences: z.string().min(1, 'Please select a dietary preference.'),
  healthGoals: z.string().min(1, 'Please select a health goal.'),
  calorieTarget: z.coerce.number().min(1000, 'Calorie target must be at least 1000.').max(10000, 'Calorie target must be at most 10000.'),
  allergies: z.string().optional(),
  availableIngredients: z.string().optional(),
});

type MealPlanFormValues = z.infer<typeof formSchema>;

export default function MealPlanPage() {
  const [mealPlan, setMealPlan] = useState<GeneratePersonalizedMealPlanOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<MealPlanFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dietaryPreferences: 'balanced',
      healthGoals: 'weight-maintenance',
      calorieTarget: 2000,
      allergies: '',
      availableIngredients: '',
    },
  });

  async function onSubmit(values: MealPlanFormValues) {
    setIsLoading(true);
    setError(null);
    setMealPlan(null);
    try {
      const result = await generatePersonalizedMealPlan(values);
      setMealPlan(result);
    } catch (e) {
      setError('Failed to generate meal plan. Please try again.');
      console.error(e);
    }
    setIsLoading(false);
  }

  const breakfastText = mealPlan?.mealPlan?.split('Lunch:')[0].replace('Breakfast:', '').trim() || '';
  const lunchText = mealPlan?.mealPlan?.includes('Lunch:') ? `Lunch: ${mealPlan.mealPlan.split('Lunch:')[1]?.split('Dinner:')[0] || ''}`.trim() : '';
  const dinnerText = mealPlan?.mealPlan?.includes('Dinner:') ? `Dinner: ${mealPlan.mealPlan.split('Dinner:')[1] || ''}`.trim() : '';

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Sparkles className="text-primary" /> Create Your Meal Plan
            </CardTitle>
            <CardDescription>
              Tell us your preferences and goals, and our AI will create a personalized meal plan for you.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="dietaryPreferences"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dietary Preference</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a diet" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="balanced">Balanced</SelectItem>
                          <SelectItem value="vegan">Vegan</SelectItem>
                          <SelectItem value="keto">Keto</SelectItem>
                          <SelectItem value="paleo">Paleo</SelectItem>
                          <SelectItem value="gluten-free">Gluten-Free</SelectItem>
                          <SelectItem value="vegetarian">Vegetarian</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="healthGoals"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Health Goal</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a goal" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="weight-loss">Weight Loss</SelectItem>
                          <SelectItem value="weight-maintenance">Weight Maintenance</SelectItem>
                          <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                          <SelectItem value="general-health">General Health</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="calorieTarget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Daily Calorie Target</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 2000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="allergies"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Allergies (optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., peanuts, shellfish" {...field} />
                      </FormControl>
                      <FormDescription>Separate allergies with a comma.</FormDescription>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="availableIngredients"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Available Ingredients (optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., chicken breast, broccoli, rice..." {...field} />
                      </FormControl>
                       <FormDescription>Help us create recipes with what you have.</FormDescription>
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...
                    </>
                  ) : (
                    'Generate Meal Plan'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
        {isLoading && (
          <Card className="flex flex-col items-center justify-center min-h-[500px]">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">Our AI chef is cooking up your plan...</p>
          </Card>
        )}
        {error && (
          <Card className="flex flex-col items-center justify-center min-h-[500px] bg-destructive/10 text-destructive">
            <p>{error}</p>
          </Card>
        )}
        {!isLoading && !mealPlan && !error && (
          <Card className="flex flex-col items-center justify-center min-h-[500px] border-dashed">
            <Utensils className="h-16 w-16 text-muted-foreground/50" />
            <p className="mt-4 text-muted-foreground">Your personalized meal plan will appear here.</p>
          </Card>
        )}
        {mealPlan && (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Your Personalized Meal Plan</CardTitle>
              <CardDescription>Here is a delicious and healthy plan for your day.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Calories</p>
                  <p className="text-2xl font-bold">{mealPlan.totalCalories} kcal</p>
                </div>
                 <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Protein</p>
                  <p className="text-2xl font-bold">{mealPlan.totalProtein}g</p>
                </div>
                 <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Carbs</p>
                  <p className="text-2xl font-bold">{mealPlan.totalCarbs}g</p>
                </div>
                 <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground">Fats</p>
                  <p className="text-2xl font-bold">{mealPlan.totalFats}g</p>
                </div>
              </div>

              <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Breakfast</AccordionTrigger>
                  <AccordionContent>
                    <pre className="whitespace-pre-wrap font-body text-sm">{breakfastText}</pre>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Lunch</AccordionTrigger>
                  <AccordionContent>
                    <pre className="whitespace-pre-wrap font-body text-sm">{lunchText}</pre>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>Dinner</AccordionTrigger>
                  <AccordionContent>
                    <pre className="whitespace-pre-wrap font-body text-sm">{dinnerText}</pre>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
            <CardFooter>
               <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                Generate Grocery List
               </Button>
            </CardFooter>
          </Card>
        )}
      </div>
    </div>
  );
}
