# **App Name**: FuelCheck

## Core Features:

- Pre-Refuel Image Capture: Capture an image of the fuel level before refueling using the device camera.
- Post-Refuel Image Capture: Capture an image of the fuel level after refueling using the device camera.
- Fuel Level Analysis: Use an AI tool to analyze both images and estimate fuel levels. The AI tool will estimate whether it needs to incorporate visual cues in determining fuel levels. This will allow it to measure non-standard fuel tanks.  
- Fuel Quantity Calculation: Calculate the difference in fuel level based on the AI analysis to determine the amount of petrol added.
- Fuel Level Display: Display the expected vs detected fuel quantity in a clear and user-friendly format.
- Refueling History Storage: Store refueling history (date, petrol pump name, estimated fuel added, images) in Cloud Firestore.
- User Authentication: Use Firebase Authentication for user login.

## Style Guidelines:

- Primary color: Vibrant blue (#29ABE2) to represent trust and accuracy.
- Background color: Light gray (#F0F0F0) for a clean, neutral interface.
- Accent color: Bright green (#90EE90) for 'Accurate' verification status and Alert Orange (#FFA500) for 'Mismatch' verification status.
- Body and headline font: 'Inter', a sans-serif font for clear and modern readability.
- Use petrol pump, fuel gauge and camera icons to help guide users. Avoid use of generic free icons: make sure the set is well-coordinated and harmonious.
- Simple, intuitive layout optimized for mobile use with clear visual comparisons.
- Subtle animations on image analysis and verification status updates.