export type RefuelingRecord = {
  id: string;
  date: Date;
  pumpName: string;
  expectedFuel: number;
  detectedFuel: number;
  status: 'Accurate' | 'Mismatch';
  beforeImageUrl: string;
  afterImageUrl: string;
};

export type VerificationResult = {
  detectedFuelAdded: number;
  isAccurate: boolean;
  beforeFuelLevel: number;
  afterFuelLevel: number;
};
