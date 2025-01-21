'use client';

import { useState, useEffect } from "react";
import { ThemeProvider, useTheme } from "next-themes";
import { Moon, Sun, Laptop, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "@/components/ui/use-toast";

export default function PreferencesPage() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [previewTheme, setPreviewTheme] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false); // Track if the component is mounted
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setIsMounted(true); // Ensure rendering only happens after mounting
  }, []);

  useEffect(() => {
    if (resolvedTheme) {
      setPreviewTheme(resolvedTheme);
    }
  }, [resolvedTheme]);

  const handleThemeChange = (value: string) => {
    setPreviewTheme(value);
    setTheme(value);
    setIsSaved(false); // Reset save status when a new theme is selected
  };

  const handleSave = () => {
    localStorage.setItem("theme", previewTheme || "");
    toast({
      title: "Theme Saved",
      description: `Your theme preference has been saved as ${previewTheme}.`,
    });
    setIsSaved(true); // Indicate that the theme has been saved
  };

  const themes = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Laptop },
  ];

  if (!isMounted) return null; // Prevent server-side rendering issues

  return (
    <ThemeProvider attribute="class" enableSystem disableTransitionOnChange>
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Preferences</h1>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Theme Options</CardTitle>
              <CardDescription>
                Choose your preferred theme for the dashboard. Click on a theme to preview, then save to apply permanently.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={previewTheme || ""}
                onValueChange={handleThemeChange}
                className="grid grid-cols-3 gap-4"
              >
                {themes.map(({ value, label, icon: Icon }) => (
                  <div key={value} className="relative">
                    <RadioGroupItem value={value} id={value} className="sr-only" />
                    <Label
                      htmlFor={value}
                      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary"
                    >
                      <Icon className="mb-3 h-6 w-6" />
                      {label}
                      {previewTheme === value && (
                        <Check className="absolute top-1 right-1 h-4 w-4 text-primary" />
                      )}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
            <CardFooter>
              <Button
                onClick={handleSave}
                className={`ml-auto ${isSaved ? "bg-green-500 text-white" : ""}`}
              >
                {isSaved ? "Saved" : "Save Theme Preference"}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </ThemeProvider>
  );
}
