'use server';

/**
 * @fileOverview This file defines the Genkit flow for the Business Solution Generator feature.
 *
 * - generateBusinessSolution - A function that takes a business problem description and returns potential solutions.
 * - BusinessSolutionInput - The input type for the generateBusinessSolution function.
 * - BusinessSolutionOutput - The return type for the generateBusinessSolution function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BusinessSolutionInputSchema = z.object({
  problemDescription: z
    .string()
    .describe('A detailed description of the business problem.'),
});
export type BusinessSolutionInput = z.infer<typeof BusinessSolutionInputSchema>;

const BusinessSolutionOutputSchema = z.object({
  solutions: z
    .array(z.string())
    .describe('An array of potential solutions to the business problem.'),
});
export type BusinessSolutionOutput = z.infer<typeof BusinessSolutionOutputSchema>;

export async function generateBusinessSolution(
  input: BusinessSolutionInput
): Promise<BusinessSolutionOutput> {
  return businessSolutionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'businessSolutionPrompt',
  input: {schema: BusinessSolutionInputSchema},
  output: {schema: BusinessSolutionOutputSchema},
  prompt: `You are a business consultant specializing in providing solutions to various business problems. Based on the problem description provided, generate a list of potential solutions.

Problem Description: {{{problemDescription}}}

Solutions:`,
});

const businessSolutionFlow = ai.defineFlow(
  {
    name: 'businessSolutionFlow',
    inputSchema: BusinessSolutionInputSchema,
    outputSchema: BusinessSolutionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
