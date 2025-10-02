'use client';

import { useState, useEffect, useRef } from 'react';
import { getFitnessTips } from '@/ai/flows/get-fitness-tips';
import type { FitnessTip } from '@/ai/flows/get-fitness-tips';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Dumbbell, Flame, Loader2, Play, Square, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TrackedFitnessTip extends FitnessTip {
  timerIsActive: boolean;
  elapsedTime: number;
  timerInterval: NodeJS.Timeout | null;
}

export default function FitnessTipsPage() {
  const [tips, setTips] = useState<TrackedFitnessTip[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const activeTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    async function loadTips() {
      setIsLoading(true);
      setError(null);
      try {
        const result = await getFitnessTips();
        const trackedTips: TrackedFitnessTip[] = result.tips.map(tip => ({
          ...tip,
          timerIsActive: false,
          elapsedTime: 0,
          timerInterval: null,
        }));
        setTips(trackedTips);
      } catch (e) {
        setError('Failed to load fitness tips. Please try refreshing the page.');
        console.error(e);
      }
      setIsLoading(false);
    }
    loadTips();

    // Clear interval on component unmount
    return () => {
      if (activeTimerRef.current) {
        clearInterval(activeTimerRef.current);
      }
    };
  }, []);

  const handleToggleTimer = (activityName: string) => {
    setTips(currentTips =>
      currentTips.map(tip => {
        if (tip.activity === activityName) {
          if (tip.timerIsActive) {
            // Stop the timer
            if (activeTimerRef.current) {
              clearInterval(activeTimerRef.current);
              activeTimerRef.current = null;
            }
            return { ...tip, timerIsActive: false };
          } else {
            // Stop any other active timer
            if (activeTimerRef.current) {
              clearInterval(activeTimerRef.current);
            }
            
            // Start a new timer
            const newInterval = setInterval(() => {
              setTips(prevTips =>
                prevTips.map(t =>
                  t.activity === activityName
                    ? { ...t, elapsedTime: t.elapsedTime + 1 }
                    : t
                )
              );
            }, 1000);
            activeTimerRef.current = newInterval;
            
            // Reset other tips and start this one
            return { ...tip, timerIsActive: true, elapsedTime: 0 };
          }
        }
        // Stop and reset any other tip that might have been running
        return { ...tip, timerIsActive: false };
      })
    );
  };
  
  const formatTime = (seconds: number) => {
    const getSeconds = `0${seconds % 60}`.slice(-2);
    const minutes = Math.floor(seconds / 60);
    const getMinutes = `0${minutes % 60}`.slice(-2);
    const getHours = `0${Math.floor(seconds / 3600)}`.slice(-2);
    return `${getHours}:${getMinutes}:${getSeconds}`;
  };
  
  const calculateCaloriesBurned = (tip: TrackedFitnessTip) => {
    const caloriesPer30Min = parseFloat(tip.caloriesBurned.split(' ')[0]);
    if (isNaN(caloriesPer30Min)) return 0;
    const caloriesPerSecond = caloriesPer30Min / (30 * 60);
    return (caloriesPerSecond * tip.elapsedTime).toFixed(1);
  };


  return (
    <div className="mx-auto grid w-full max-w-6xl gap-6">
      <div className="flex flex-col items-center text-center">
        <h1 className="text-3xl font-bold font-headline">Fitness Timer</h1>
        <p className="text-muted-foreground max-w-2xl">
          Track your workouts and see how many calories you burn. Select an activity and press start!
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
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tips.map((tip) => (
            <Card key={tip.activity} className="flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Dumbbell className="h-6 w-6 text-primary" />
                  {tip.activity}
                </CardTitle>
                <CardDescription>{tip.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                 <div className="flex items-center gap-4 bg-muted p-3 rounded-lg">
                    <Timer className="h-6 w-6 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="text-2xl font-bold font-mono tracking-wider">
                        {formatTime(tip.elapsedTime)}
                      </p>
                      <p className="text-xs text-muted-foreground">Elapsed Time</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 bg-muted p-3 rounded-lg">
                    <Flame className="h-6 w-6 text-destructive" />
                    <div>
                      <p className="text-2xl font-bold">
                         {(tip.timerIsActive || tip.elapsedTime > 0) ? calculateCaloriesBurned(tip) : '0.0'}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Calories Burned (Live)
                      </p>
                    </div>
                     <div className="ml-auto text-right">
                        <p className="text-lg font-semibold">{tip.caloriesBurned.split(' ')[0]}</p>
                        <p className="text-xs text-muted-foreground">/ 30 min (Est.)</p>
                    </div>
                  </div>
              </CardContent>
              <CardFooter>
                <Button
                  onClick={() => handleToggleTimer(tip.activity)}
                  className="w-full"
                  variant={tip.timerIsActive ? 'destructive' : 'default'}
                >
                  {tip.timerIsActive ? <Square className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
                  {tip.timerIsActive ? 'Stop' : 'Start'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
