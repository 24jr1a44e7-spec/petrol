"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2, Wand2 } from "lucide-react";
import { ImageUploader } from "@/components/app/image-uploader";
import { FuelResults } from "@/components/app/fuel-results";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { verifyFuelAction } from "./actions";
import { useToast } from "@/hooks/use-toast";
import type { VerificationResult } from "@/lib/types";

const formSchema = z.object({
  pumpName: z.string().min(1, "Petrol pump name is required."),
  expectedFuel: z.coerce.number().positive("Must be a positive number."),
});

const fileToDataURL = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export default function DashboardPage() {
  const { toast } = useToast();
  const [beforeImageFile, setBeforeImageFile] = useState<File | null>(null);
  const [afterImageFile, setAfterImageFile] = useState<File | null>(null);
  const [beforeImagePreview, setBeforeImagePreview] = useState<string | null>(null);
  const [afterImagePreview, setAfterImagePreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      pumpName: "",
      expectedFuel: undefined,
    },
  });

  const handleImageChange = async (file: File | null, type: 'before' | 'after') => {
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      if (type === 'before') {
        setBeforeImageFile(file);
        setBeforeImagePreview(previewUrl);
      } else {
        setAfterImageFile(file);
        setAfterImagePreview(previewUrl);
      }
    } else {
       if (type === 'before') {
        setBeforeImageFile(null);
        setBeforeImagePreview(null);
      } else {
        setAfterImageFile(null);
        setAfterImagePreview(null);
      }
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!beforeImageFile || !afterImageFile) {
      toast({
        variant: "destructive",
        title: "Missing Images",
        description: "Please upload both 'before' and 'after' images.",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const [beforeImageData, afterImageData] = await Promise.all([
        fileToDataURL(beforeImageFile),
        fileToDataURL(afterImageFile),
      ]);

      const actionResult = await verifyFuelAction({
        beforeImage: beforeImageData,
        afterImage: afterImageData,
        expectedFuel: values.expectedFuel,
      });

      if (actionResult.success && actionResult.data) {
        setResult(actionResult.data);
      } else {
        throw new Error(actionResult.error || "An unknown error occurred.");
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      toast({
        variant: "destructive",
        title: "Verification Failed",
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  }

  const emptyGauge = PlaceHolderImages.find(p => p.id === 'fuel-gauge-empty');
  const fullGauge = PlaceHolderImages.find(p => p.id === 'fuel-gauge-full');

  return (
    <div className="container py-8">
      <div className="mx-auto max-w-2xl space-y-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight font-headline">Fuel Verification</h1>
          <p className="mt-2 text-muted-foreground">Upload images and let our AI verify your fueling.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>1. Refueling Details</CardTitle>
            <CardDescription>Enter information about your fueling stop.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                    control={form.control}
                    name="pumpName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Petrol Pump Name</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., City Fuel Stop" {...field} disabled={isLoading} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="expectedFuel"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Expected Fuel (Liters)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="e.g., 5.5" {...field} disabled={isLoading} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                  <ImageUploader
                    title="Before Refueling"
                    onImageChange={(file) => handleImageChange(file, 'before')}
                    imagePreviewUrl={beforeImagePreview}
                    placeholderImageUrl={emptyGauge?.imageUrl || ''}
                    placeholderHint={emptyGauge?.imageHint || 'fuel gauge'}
                    disabled={isLoading}
                  />
                  <ImageUploader
                    title="After Refueling"
                    onImageChange={(file) => handleImageChange(file, 'after')}
                    imagePreviewUrl={afterImagePreview}
                    placeholderImageUrl={fullGauge?.imageUrl || ''}
                    placeholderHint={fullGauge?.imageHint || 'fuel gauge'}
                    disabled={isLoading}
                  />
                </div>

                <Button type="submit" className="w-full !mt-8" size="lg" disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                  )}
                  {isLoading ? 'Analyzing...' : 'Verify Fuel'}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        {result && <FuelResults result={result} expectedFuel={form.getValues("expectedFuel")} />}
      </div>
    </div>
  );
}
