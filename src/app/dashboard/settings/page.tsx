import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Zap } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

// Simple SVG for Apple Health logo
const AppleHealthIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.716 10.334C16.716 7.39 18.328 6.012 20.375 5.215C20.088 4.78 19.34 3.998 18.91 3.558C17.502 2.227 15.69 2.001 14.86 2C12.835 1.93 11.08 3.265 10.151 3.265C9.222 3.265 7.74 1.996 6.02 2.05C4.01 2.115 2.296 3.25 1.253 4.88C-0.932 8.358 0.44 13.565 2.536 16.27C3.593 17.632 4.908 19.04 6.55 19C8.13 18.966 8.653 18.06 10.704 18.06C12.755 18.06 13.21 18.966 14.88 18.95C16.61 18.93 17.75 17.64 18.77 16.275C19.462 15.34 19.96 14.238 20.256 13.142C18.23 12.618 16.716 11.455 16.716 10.334Z" fill="#F44336"/>
    <path d="M13.635 4.39C14.417 4.302 15.346 3.84 15.932 3.243C15.38 2.583 14.542 2.22 13.793 2.203C13.013 2.128 12.185 2.62 11.666 3.16C12.23 3.778 13.012 4.098 13.635 4.39Z" fill="#F44336"/>
  </svg>
);

// Simple SVG for Google Fit logo
const GoogleFitIcon = () => (
  <svg width="24" height="24" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.9999 43.12L12.8799 32L17.4399 27.44L28.5599 38.56L23.9999 43.12Z" fill="#3F51B5"/>
    <path d="M31.2918 24.8787L28.5598 22.1467L35.1198 15.5867L37.8518 18.3187L31.2918 24.8787Z" fill="#FFC107"/>
    <path d="M22.1466 28.56L15.5866 35.12L4.87866 24.412L11.4387 17.852L17.4387 23.852L22.1466 28.56Z" fill="#4CAF50"/>
    <path d="M32.0021 11.44L27.4421 6.88L38.5621 4.88L43.1221 9.44L32.0021 11.44Z" fill="#F44336"/>
  </svg>
);


export default function SettingsPage() {
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6">
      <h1 className="text-3xl font-bold font-headline">Settings</h1>
      
      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Zap className="h-5 w-5" /> Integrations</CardTitle>
            <CardDescription>Connect NutriPlan AI with your favorite fitness apps to sync activity data and get more accurate meal plans.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg border">
                <div className="flex items-center gap-3">
                    <AppleHealthIcon />
                    <span className="font-medium">Apple Health</span>
                </div>
                <Button variant="outline">Connect</Button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg border">
                <div className="flex items-center gap-3">
                    <GoogleFitIcon />
                    <span className="font-medium">Google Fit</span>
                </div>
                <Button variant="outline">Connect</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5" /> Notifications</CardTitle>
            <CardDescription>Manage your notification preferences.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="meal-reminders" className="flex flex-col gap-1">
                <span>Meal Reminders</span>
                <span className="font-normal text-sm text-muted-foreground">
                  Get notified when it's time for your next meal.
                </span>
              </Label>
              <Switch id="meal-reminders" defaultChecked />
            </div>
             <div className="flex items-center justify-between">
              <Label htmlFor="allergen-alerts" className="flex flex-col gap-1">
                <span>Allergen Alerts</span>
                <span className="font-normal text-sm text-muted-foreground">
                  Receive warnings about potential allergens in your plan.
                </span>
              </Label>
              <Switch id="allergen-alerts" defaultChecked />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
