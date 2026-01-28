
export interface AnalysisResult {
  isHealthy: boolean;
  diseaseName: string;
  description: string;
  symptoms: string[];
  possibleTreatments: string[];
  preventionTips: string[];
  confidenceScore?: number;
}