'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { correlateFoodWithMood } from '@/ai/flows/correlate-food-with-mood';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Sparkles, BrainCircuit, Lightbulb } from 'lucide-react';
import type { CorrelateFoodWithMoodOutput } from '@/ai/flows/correlate-food-with-mood';

const formSchema = z.object({
  foodChoices: z.string().min(10, 'Please describe your meal.'),
  currentMood: z.string().min(1, 'Please select your current mood.'),
  energyLevel: z.string().min(1, 'Please select your current energy level.'),
});

type MoodFormValues = z.infer<typeof formSchema>;

export default function MoodTrackerPage() {
  const [insights, setInsights] = useState<CorrelateFoodWithMoodOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<MoodFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      foodChoices: '',
      currentMood: '',
      energyLevel: '',
    },
  });

  async function onSubmit(values: MoodFormValues) {
    setIsLoading(true);
    setError(null);
    setInsights(null);
    try {
      const result = await correlateFoodWithMood(values);
      setInsights(result);
    } catch (e) {
      setError('Failed to get insights. Please try again.');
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
              <Sparkles className="text-primary" /> Food & Mood Insights
            </CardTitle>
            <CardDescription>
              Log your meals and feelings to discover how food impacts your well-being.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="foodChoices"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>What did you eat?</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., A large pizza with extra cheese and a soda." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="currentMood"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>How are you feeling now?</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your mood" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="happy">Happy</SelectItem>
                          <SelectItem value="neutral">Neutral</SelectItem>
                          <SelectItem value="sad">Sad</SelectItem>
                          <SelectItem value="anxious">Anxious</SelectItem>
                          <SelectItem value="irritable">Irritable</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="energyLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>What's your energy level?</FormLabel>
                       <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your energy level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="crashed">Crashed</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Correlating...
                    </>
                  ) : (
                    'Get AI Insights'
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
            <p className="mt-4 text-muted-foreground">Connecting the dots between your plate and your mind...</p>
          </Card>
        )}
        {error && (
          <Card className="flex flex-col items-center justify-center min-h-[400px] bg-destructive/10 text-destructive">
            <p>{error}</p>
          </Card>
        )}
        {!isLoading && !insights && !error && (
          <Card className="flex flex-col items-center justify-center min-h-[400px] border-dashed">
            <BrainCircuit className="h-16 w-16 text-muted-foreground/50" />
            <p className="mt-4 text-muted-foreground">AI-powered insights on your food and mood will appear here.</p>
          </Card>
        )}
        {insights && (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Your AI-Powered Insights</CardTitle>
              <CardDescription>Here's what our AI thinks about the connection between your meal and your well-being.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Predicted Mood & Energy</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Predicted Mood</p>
                    <p className="text-lg font-semibold">{insights.predictedMood}</p>
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm text-muted-foreground">Predicted Energy</p>
                    <p className="text-lg font-semibold">{insights.predictedEnergyLevel}</p>
                  </div>
                </div>
              </div>
               <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2"><Lightbulb className="h-5 w-5 text-primary" /> Insights & Suggestions</h3>
                <div className="bg-muted p-4 rounded-lg">
                   <p className="text-sm leading-relaxed">{insights.insights}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
