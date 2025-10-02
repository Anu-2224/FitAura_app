'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis } from "recharts";
import { UtensilsCrossed } from 'lucide-react';

const chartData = [
  { day: "Mon", calories: 2200 },
  { day: "Tue", calories: 2100 },
  { day: "Wed", calories: 2350 },
  { day: "Thu", calories: 2000 },
  { day: "Fri", calories: 2500 },
  { day: "Sat", calories: 2600 },
  { day: "Sun", calories: 2400 },
];

const chartConfig = {
  calories: {
    label: "Calories",
    color: "hsl(var(--primary))",
  },
};


export default function DashboardPage() {
  return (
    <div className="grid gap-4 md:gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Welcome back!</h1>
          <p className="text-muted-foreground">Here's a look at your healthy journey today.</p>
        </div>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Calories</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,852 / 2,200 kcal</div>
            <p className="text-xs text-muted-foreground">+2.1% from yesterday</p>
            <Progress value={84} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Protein</CardTitle>
            <span className="text-muted-foreground font-bold">P</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">120 / 150 g</div>
            <p className="text-xs text-muted-foreground">80% of daily goal</p>
            <Progress value={80} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Carbs</CardTitle>
            <span className="text-muted-foreground font-bold">C</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">200 / 250 g</div>
            <p className="text-xs text-muted-foreground">80% of daily goal</p>
            <Progress value={80} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fats</CardTitle>
            <span className="text-muted-foreground font-bold">F</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">50 / 70 g</div>
            <p className="text-xs text-muted-foreground">71% of daily goal</p>
            <Progress value={71} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Weekly Calorie Intake</CardTitle>
            <CardDescription>A summary of your calorie consumption over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart accessibilityLayer data={chartData}>
                <XAxis dataKey="day" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} tickMargin={10} />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="calories" fill="var(--color-calories)" radius={8} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Today's Meals</CardTitle>
            <CardDescription>A quick glance at your scheduled meals for today.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <UtensilsCrossed className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Breakfast</p>
                <p className="text-sm text-muted-foreground">Oatmeal with Berries</p>
              </div>
              <p className="ml-auto text-sm font-medium">450 kcal</p>
            </div>
             <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <UtensilsCrossed className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Lunch</p>
                <p className="text-sm text-muted-foreground">Grilled Chicken Salad</p>
              </div>
              <p className="ml-auto text-sm font-medium">600 kcal</p>
            </div>
             <div className="flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded-full">
                <UtensilsCrossed className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Dinner</p>
                <p className="text-sm text-muted-foreground">Baked Salmon & Veggies</p>
              </div>
              <p className="ml-auto text-sm font-medium">802 kcal</p>
            </div>
            <Button asChild variant="outline" className="mt-2">
              <Link href="/dashboard/meal-plan">View Full Plan</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
