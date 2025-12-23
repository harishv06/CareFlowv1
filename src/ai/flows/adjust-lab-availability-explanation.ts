'use server';

/**
 * @fileOverview This file defines a Genkit flow for adjusting lab availability with AI explanation.
 *
 * It allows lab technicians to view the AI's reasoning behind lab test availability predictions
 * and manually override them with confidence.
 *
 * - adjustLabAvailabilityWithAIExplanation - The main function to adjust lab availability with AI explanation.
 * - AdjustLabAvailabilityInput - The input type for the adjustLabAvailabilityWithAIExplanation function.
 * - AdjustLabAvailabilityOutput - The output type for the adjustLabAvailabilityWithAIExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustLabAvailabilityInputSchema = z.object({
  labName: z.string().describe('The name of the lab.'),
  testName: z.string().describe('The name of the lab test.'),
  aiPredictedAvailability: z
    .enum(['Open', 'Busy', 'Closed'])
    .describe('The AI predicted availability of the lab test.'),
  technicianOverrideReason: z
    .string()
    .optional()
    .describe('The reason for the technician override, if any.'),
});

export type AdjustLabAvailabilityInput = z.infer<
  typeof AdjustLabAvailabilityInputSchema
>;

const AdjustLabAvailabilityOutputSchema = z.object({
  adjustedAvailability: z
    .enum(['Open', 'Busy', 'Closed'])
    .describe('The adjusted availability of the lab test.'),
  aiExplanation: z.string().describe('The AI explanation for the predicted availability.'),
});

export type AdjustLabAvailabilityOutput = z.infer<
  typeof AdjustLabAvailabilityOutputSchema
>;

export async function adjustLabAvailabilityWithAIExplanation(
  input: AdjustLabAvailabilityInput
): Promise<AdjustLabAvailabilityOutput> {
  return adjustLabAvailabilityExplanationFlow(input);
}

const adjustLabAvailabilityExplanationPrompt = ai.definePrompt({
  name: 'adjustLabAvailabilityExplanationPrompt',
  input: {schema: AdjustLabAvailabilityInputSchema},
  output: {schema: AdjustLabAvailabilityOutputSchema},
  prompt: `You are an AI assistant that helps lab technicians understand and adjust lab test availability.

You will receive the following information:
- Lab Name: {{{labName}}}
- Test Name: {{{testName}}}
- AI Predicted Availability: {{{aiPredictedAvailability}}}

Provide a clear and concise explanation of why the AI predicted the given availability. Based on the AI explanation, decide on an adjusted availability for the lab test, considering that the technician may have additional information.

{{#if technicianOverrideReason}}
The technician has provided the following reason for overriding the AI prediction: {{{technicianOverrideReason}}}
{{/if}}

Output the adjusted availability and the AI explanation.
`,
});

const adjustLabAvailabilityExplanationFlow = ai.defineFlow(
  {
    name: 'adjustLabAvailabilityExplanationFlow',
    inputSchema: AdjustLabAvailabilityInputSchema,
    outputSchema: AdjustLabAvailabilityOutputSchema,
  },
  async input => {
    const {output} = await adjustLabAvailabilityExplanationPrompt(input);
    return output!;
  }
);
