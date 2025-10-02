'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { analyzeTodaysMeal } from '@/ai/flows/analyze-todays-meal';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, PieChart, Utensils } from 'lucide-react';
import type { AnalyzeTodaysMealOutput } from '@/ai/flows/analyze-todays-meal';

const formSchema = z.object({
  mealDescription: z.string().min(10, 'Please describe your meal in at least 10 characters.'),
});

type MealAnalysisFormValues = z.infer<typeof formSchema>;

export default function MealAnalysisPage() {
  const [analysis, setAnalysis] = useState<AnalyzeTodaysMealOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<MealAnalysisFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      mealDescription: '',
    },
  });

  async function onSubmit(values: MealAnalysisFormValues) {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      const result = await analyzeTodaysMeal(values);
      setAnalysis(result);
    } catch (e) {
      setError('Failed to analyze meal. Please try again.');
      console.error(e);
    }
    setIsLoading(false);
  }

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Sparkles className="text-primary" /> Analyze Your Meal
            </CardTitle>
            <CardDescription>
              Tell us what you ate, and we'll estimate the nutrition and suggest a plan for the rest of your day.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="mealDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Today's Meal</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., For breakfast I had two scrambled eggs, a slice of whole wheat toast with avocado, and a black coffee."
                          className="min-h-[150px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...
                    </>
                  ) : (
                    'Analyze Meal'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
        {isLoading && (
          <Card className="flex flex-col items-center justify-center min-h-[400px]">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">Our AI is analyzing your meal...</p>
          </Card>
        )}
        {error && (
          <Card className="flex flex-col items-center justify-center min-h-[400px] bg-destructive/10 text-destructive">
            <p>{error}</p>
          </Card>
        )}
        {!isLoading && !analysis && !error && (
          <Card className="flex flex-col items-center justify-center min-h-[400px] border-dashed">
            <PieChart className="h-16 w-16 text-muted-foreground/50" />
            <p className="mt-4 text-muted-foreground">Your meal analysis will appear here.</p>
          </Card>
        )}
        {analysis && (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Meal Analysis &amp; Plan</CardTitle>
              <CardDescription>Here's the nutritional breakdown of your meal and a suggested plan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Nutritional Estimate</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Calories</p>
                    <p className="text-2xl font-bold">{analysis.calories} kcal</p>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Protein</p>
                    <p className="text-2xl font-bold">{analysis.protein}g</p>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Carbs</p>
                    <p className="text-2xl font-bold">{analysis.carbs}g</p>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Fats</p>
                    <p className="text-2xl font-bold">{analysis.fats}g</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2"><Utensils className="h-5 w-5 text-primary" /> Rest of Day Plan</h3>
                <div className="bg-muted p-4 rounded-lg">
                  <pre className="whitespace-pre-wrap font-body text-sm">{analysis.dietPlan}</pre>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
