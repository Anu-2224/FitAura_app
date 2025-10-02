'use client';

import { useState, useEffect } from 'react';
import { getFitnessTips } from '@/ai/flows/get-fitness-tips';
import type { FitnessTip } from '@/ai/flows/get-fitness-tips';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dumbbell, Flame, Loader2 } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function FitnessTipsPage() {
  const [tips, setTips] = useState<FitnessTip[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadTips() {
      setIsLoading(true);
      setError(null);
      try {
        const result = await getFitnessTips();
        setTips(result.tips);
      } catch (e) {
        setError('Failed to load fitness tips. Please try refreshing the page.');
        console.error(e);
      }
      setIsLoading(false);
    }
    loadTips();
  }, []);

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-3xl font-bold font-headline">Fitness Tips</h1>
        <p className="text-muted-foreground max-w-2xl">
          Discover effective exercises to help you reach your goals. Here are some tips and the estimated calories you can burn.
        </p>
      </div>

      {isLoading && (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      )}

      {error && (
        <Card className="bg-destructive/10 text-destructive text-center p-8">
          <p>{error}</p>
        </Card>
      )}

      {!isLoading && !error && (
        <Accordion type="single" collapsible className="w-full">
          {tips.map((tip, index) => (
            <AccordionItem value={`item-${index}`} key={index}>
              <AccordionTrigger>
                <div className="flex items-center gap-4">
                  <Dumbbell className="h-5 w-5 text-primary" />
                  <span className="font-semibold">{tip.activity}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4">
                  <p className="text-muted-foreground">{tip.description}</p>
                  <div className="flex items-center gap-2 bg-muted p-3 rounded-lg">
                    <Flame className="h-5 w-5 text-destructive" />
                    <div>
                      <p className="font-semibold">{tip.caloriesBurned}</p>
                      <p className="text-xs text-muted-foreground">Calories burned per 30 minutes (estimate)</p>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </div>
  );
}
