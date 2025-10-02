import { config } from 'dotenv';
config();

import '@/ai/flows/generate-personalized-meal-plan.ts';
import '@/ai/flows/correlate-food-with-mood.ts';
import '@/ai/flows/suggest-ingredient-swaps.ts';
import '@/ai/flows/analyze-todays-meal.ts';
import '@/ai/flows/get-fitness-tips.ts';
