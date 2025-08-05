// src/ai/flows/creative-solution-brainstormer.ts
'use server';
/**
 * @fileOverview A creative solution brainstormer AI agent.
 *
 * - creativeSolutionBrainstormer - A function that handles the creative solution brainstorming process.
 * - CreativeSolutionBrainstormerInput - The input type for the creativeSolutionBrainstormer function.
 * - CreativeSolutionBrainstormerOutput - The return type for the creativeSolutionBrainstormer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreativeSolutionBrainstormerInputSchema = z.object({
  projectDetails: z
    .string()
    .describe(
      'Details of the creative project or challenge for which innovative solutions are needed.'
    ),
});
export type CreativeSolutionBrainstormerInput = z.infer<typeof CreativeSolutionBrainstormerInputSchema>;

const CreativeSolutionBrainstormerOutputSchema = z.object({
  solutions: z
    .array(z.string())
    .describe('A list of innovative solutions for the creative project or challenge.'),
});
export type CreativeSolutionBrainstormerOutput = z.infer<typeof CreativeSolutionBrainstormerOutputSchema>;

export async function creativeSolutionBrainstormer(
  input: CreativeSolutionBrainstormerInput
): Promise<CreativeSolutionBrainstormerOutput> {
  return creativeSolutionBrainstormerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'creativeSolutionBrainstormerPrompt',
  input: {schema: CreativeSolutionBrainstormerInputSchema},
  output: {schema: CreativeSolutionBrainstormerOutputSchema},
  prompt: `You are a creative brainstorming assistant. Generate a list of innovative solutions for the following creative project or challenge:

{{projectDetails}}

Please provide at least 3 solutions.`,
});

const creativeSolutionBrainstormerFlow = ai.defineFlow(
  {
    name: 'creativeSolutionBrainstormerFlow',
    inputSchema: CreativeSolutionBrainstormerInputSchema,
    outputSchema: CreativeSolutionBrainstormerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
