'use server';

/**
 * @fileOverview A mindset coaching AI agent.
 *
 * - generateMindsetCoaching - A function that handles the generation of personalized mindset coaching strategies.
 * - GenerateMindsetInput - The input type for the generateMindsetCoaching function.
 * - GenerateMindsetOutput - The return type for the generateMindsetCoaching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMindsetInputSchema = z.object({
  goals: z
    .string()
    .describe('Description of personal and professional goals.'),
  challenges: z.string().describe('Description of current challenges.'),
});
export type GenerateMindsetInput = z.infer<typeof GenerateMindsetInputSchema>;

const GenerateMindsetOutputSchema = z.object({
  strategies: z.array(z.string()).describe('A list of personalized mindset coaching strategies.'),
});
export type GenerateMindsetOutput = z.infer<typeof GenerateMindsetOutputSchema>;

export async function generateMindsetCoaching(input: GenerateMindsetInput): Promise<GenerateMindsetOutput> {
  return generateMindsetCoachingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMindsetCoachingPrompt',
  input: {schema: GenerateMindsetInputSchema},
  output: {schema: GenerateMindsetOutputSchema},
  prompt: `You are an AI-powered mindset coach. Generate personalized mindset coaching strategies based on the user's goals and challenges.

Goals: {{{goals}}}
Challenges: {{{challenges}}}

Strategies:`, // asking LLM to return a list of strategies
});

const generateMindsetCoachingFlow = ai.defineFlow(
  {
    name: 'generateMindsetCoachingFlow',
    inputSchema: GenerateMindsetInputSchema,
    outputSchema: GenerateMindsetOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
