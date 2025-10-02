'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { suggestIngredientSwaps } from '@/ai/flows/suggest-ingredient-swaps';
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
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import type { SuggestIngredientSwapsOutput } from '@/ai/flows/suggest-ingredient-swaps';

const formSchema = z.object({
  recipe: z.string().min(20, 'Please enter a recipe with at least 20 characters.'),
});

type RecipeFormValues = z.infer<typeof formSchema>;

export default function RecipesPage() {
  const [swaps, setSwaps] = useState<SuggestIngredientSwapsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<RecipeFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      recipe: '',
    },
  });

  async function onSubmit(values: RecipeFormValues) {
    setIsLoading(true);
    setError(null);
    setSwaps(null);
    try {
      const result = await suggestIngredientSwaps(values);
      setSwaps(result);
    } catch (e) {
      setError('Failed to get suggestions. Please try again.');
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
              <Sparkles className="text-primary" /> Healthier Swaps
            </CardTitle>
            <CardDescription>
              Enter a recipe, and we'll suggest healthier ingredient alternatives.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="recipe"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Recipe</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Paste your recipe here... e.g., 1 cup white flour, 1/2 cup sugar..."
                          className="min-h-[200px]"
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
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Thinking...
                    </>
                  ) : (
                    'Suggest Swaps'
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
            <p className="mt-4 text-muted-foreground">Analyzing your recipe for healthier options...</p>
          </Card>
        )}
        {error && (
          <Card className="flex flex-col items-center justify-center min-h-[400px] bg-destructive/10 text-destructive">
            <p>{error}</p>
          </Card>
        )}
        {!isLoading && !swaps && !error && (
          <Card className="flex flex-col items-center justify-center min-h-[400px] border-dashed">
            <Wand2 className="h-16 w-16 text-muted-foreground/50" />
            <p className="mt-4 text-muted-foreground">Ingredient suggestions will appear here.</p>
          </Card>
        )}
        {swaps && (
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Healthier Ingredient Swaps</CardTitle>
              <CardDescription>We've found some healthier alternatives for your recipe.</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="whitespace-pre-wrap font-body text-sm bg-muted p-4 rounded-lg">{swaps.swaps}</pre>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
