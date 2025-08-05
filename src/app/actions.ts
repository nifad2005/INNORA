"use server";

import { generateBusinessSolution, type BusinessSolutionInput } from '@/ai/flows/business-solution-generator';
import { generateMindsetCoaching, type GenerateMindsetInput } from '@/ai/flows/mindset-coaching';
import { creativeSolutionBrainstormer, type CreativeSolutionBrainstormerInput } from '@/ai/flows/creative-solution-brainstormer';
import { futurePlanningForecaster, type FuturePlanningForecasterInput } from '@/ai/flows/future-planning-forecaster';

async function handleAction<TInput, TOutput>(
  input: TInput,
  action: (input: TInput) => Promise<TOutput>
): Promise<{ data?: TOutput; error?: string }> {
  try {
    const data = await action(input);
    return { data };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate response from AI.' };
  }
}

export const generateBusinessSolutionAction = async (input: BusinessSolutionInput) => handleAction(input, generateBusinessSolution);
export const generateMindsetCoachingAction = async (input: GenerateMindsetInput) => handleAction(input, generateMindsetCoaching);
export const creativeSolutionBrainstormerAction = async (input: CreativeSolutionBrainstormerInput) => handleAction(input, creativeSolutionBrainstormer);
export const futurePlanningForecasterAction = async (input: FuturePlanningForecasterInput) => handleAction(input, futurePlanningForecaster);
