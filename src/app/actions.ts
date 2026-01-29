"use server";

import { analyzePromotionPerformance, AnalyzePromotionPerformanceInput, AnalyzePromotionPerformanceOutput } from "@/ai/flows/analyze-promotion-performance";

export async function getPromotionAnalysis(
  input: AnalyzePromotionPerformanceInput
): Promise<AnalyzePromotionPerformanceOutput> {
  try {
    const output = await analyzePromotionPerformance(input);
    return output;
  } catch (error) {
    console.error("Error analyzing promotion performance:", error);
    return {
      suggestedImprovements: "Ocorreu um erro ao analisar a promoção. Por favor, tente novamente mais tarde."
    };
  }
}
