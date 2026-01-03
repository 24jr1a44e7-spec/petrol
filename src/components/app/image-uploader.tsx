"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Camera, GaugeCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ImageUploaderProps = {
  title: string;
  onImageChange: (file: File | null) => void;
  imagePreviewUrl: string | null;
  placeholderImageUrl: string;
  placeholderHint: string;
  disabled?: boolean;
};

export function ImageUploader({
  title,
  onImageChange,
  imagePreviewUrl,
  placeholderImageUrl,
  placeholderHint,
  disabled = false,
}: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCardClick = () => {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    onImageChange(file);
  };

  return (
    <div className="flex flex-col items-center space-y-2">
      <h3 className="font-semibold text-lg">{title}</h3>
      <Card
        className={cn(
          "w-full max-w-xs aspect-video overflow-hidden transition-all",
          !disabled && "cursor-pointer hover:shadow-lg hover:border-primary",
          disabled && "cursor-not-allowed opacity-70"
        )}
        onClick={handleCardClick}
      >
        <CardContent className="p-0 h-full w-full">
          <input
            type="file"
            accept="image/*"
            capture="environment"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            disabled={disabled}
          />
          <div className="relative h-full w-full flex items-center justify-center bg-muted/50">
            {imagePreviewUrl ? (
              <Image
                src={imagePreviewUrl}
                alt={`${title} preview`}
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex flex-col items-center text-muted-foreground text-center p-4">
                 <div className="relative w-24 h-24 mb-2">
                    <Image
                        src={placeholderImageUrl}
                        alt="Placeholder fuel gauge"
                        fill
                        className="object-cover rounded-full"
                        data-ai-hint={placeholderHint}
                    />
                 </div>
                <div className="flex items-center gap-2 mt-2">
                  <Camera className="h-5 w-5" />
                  <span>Tap to capture</span>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
