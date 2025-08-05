'use server';

/**
 * @fileOverview A future planning AI agent.
 *
 * - futurePlanningForecaster - A function that handles the future planning process.
 * - FuturePlanningForecasterInput - The input type for the futurePlanningForecaster function.
 * - FuturePlanningForecasterOutput - The return type for the futurePlanningForecaster function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FuturePlanningForecasterInputSchema = z.object({
  plans: z
    .string()
    .describe('Description of your future plans, goals, and aspirations.'),
  concerns: z
    .string()
    .describe('Description of your concerns and potential challenges.'),
});
export type FuturePlanningForecasterInput = z.infer<typeof FuturePlanningForecasterInputSchema>;

const FuturePlanningForecasterOutputSchema = z.object({
  predictions: z.string().describe('Predicted future challenges.'),
  solutions: z.string().describe('Suggested solutions for the predicted challenges.'),
});
export type FuturePlanningForecasterOutput = z.infer<typeof FuturePlanningForecasterOutputSchema>;

export async function futurePlanningForecaster(input: FuturePlanningForecasterInput): Promise<FuturePlanningForecasterOutput> {
  return futurePlanningForecasterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'futurePlanningForecasterPrompt',
  input: {schema: FuturePlanningForecasterInputSchema},
  output: {schema: FuturePlanningForecasterOutputSchema},
  prompt: `You are a future planning expert. Given the user's plans and concerns, predict potential future challenges and suggest solutions.

Plans: {{{plans}}}
Concerns: {{{concerns}}}

Challenges: 
Solutions:`,
});

const futurePlanningForecasterFlow = ai.defineFlow(
  {
    name: 'futurePlanningForecasterFlow',
    inputSchema: FuturePlanningForecasterInputSchema,
    outputSchema: FuturePlanningForecasterOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
