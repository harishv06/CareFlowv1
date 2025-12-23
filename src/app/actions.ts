'use server';

import {
  adjustLabAvailabilityWithAIExplanation,
  type AdjustLabAvailabilityInput,
} from '@/ai/flows/adjust-lab-availability-explanation';

export async function getAIAdjustment(input: AdjustLabAvailabilityInput) {
  try {
    const result = await adjustLabAvailabilityWithAIExplanation(input);
    return result;
  } catch (error) {
    console.error('Error getting AI adjustment:', error);
    return {
      adjustedAvailability: input.aiPredictedAvailability,
      aiExplanation: 'An error occurred while communicating with the AI. Please try again.',
    };
  }
}
