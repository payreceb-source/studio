'use server';

/**
 * @fileOverview A promotion performance analysis AI agent.
 *
 * - analyzePromotionPerformance - A function that handles the promotion performance analysis process.
 * - AnalyzePromotionPerformanceInput - The input type for the analyzePromotionPerformance function.
 * - AnalyzePromotionPerformanceOutput - The return type for the analyzePromotionPerformance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePromotionPerformanceInputSchema = z.object({
  promotionDescription: z
    .string()
    .describe('The current description of the promotion.'),
  views: z.number().describe('The number of views the promotion has received.'),
  saves: z.number().describe('The number of times the promotion has been saved by users.'),
  category: z.string().describe('The category of the promoted product.'),
  city: z.string().describe('The city where the promotion is targeted.'),
  validity: z.string().describe('The validity period of the promotion.'),
  targetAudience: z.string().describe('The current target audience of the promotion.'),
});
export type AnalyzePromotionPerformanceInput = z.infer<
  typeof AnalyzePromotionPerformanceInputSchema
>;

const AnalyzePromotionPerformanceOutputSchema = z.object({
  suggestedImprovements: z.string().describe(
    'Suggestions for improving the promotion description or target audience to optimize performance.'
  ),
});
export type AnalyzePromotionPerformanceOutput = z.infer<
  typeof AnalyzePromotionPerformanceOutputSchema
>;

export async function analyzePromotionPerformance(
  input: AnalyzePromotionPerformanceInput
): Promise<AnalyzePromotionPerformanceOutput> {
  return analyzePromotionPerformanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzePromotionPerformancePrompt',
  input: {schema: AnalyzePromotionPerformanceInputSchema},
  output: {schema: AnalyzePromotionPerformanceOutputSchema},
  prompt: `You are an AI assistant that analyzes the performance of promotions and suggests improvements.

  Analyze the following promotion data and provide suggestions for improving the promotion description or target audience.

  Promotion Description: {{{promotionDescription}}}
  Views: {{{views}}}
  Saves: {{{saves}}}
  Category: {{{category}}}
  City: {{{city}}}
  Validity: {{{validity}}}
  Target Audience: {{{targetAudience}}}

  Consider factors such as clarity, relevance, and appeal to the target audience.
  Focus on providing actionable and specific recommendations that can help optimize the promotion and increase sales.
  Return the suggestions in the suggestedImprovements field.
  `,
});

const analyzePromotionPerformanceFlow = ai.defineFlow(
  {
    name: 'analyzePromotionPerformanceFlow',
    inputSchema: AnalyzePromotionPerformanceInputSchema,
    outputSchema: AnalyzePromotionPerformanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
