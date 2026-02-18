'use server';
/**
 * @fileOverview A Genkit flow for generating a professional healer bio based on keywords or short sentences.
 *
 * - generateHealerBio - A function that handles the bio generation process.
 * - HealerBioGeneratorInput - The input type for the generateHealerBio function.
 * - HealerBioGeneratorOutput - The return type for the generateHealerBio function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HealerBioGeneratorInputSchema = z.object({
  description: z
    .string()
    .describe(
      'Keywords or short sentences provided by the healer about their practice and approach.'
    ),
});
export type HealerBioGeneratorInput = z.infer<
  typeof HealerBioGeneratorInputSchema
>;

const HealerBioGeneratorOutputSchema = z.object({
  bio: z.string().describe('The professionally generated healer biography.'),
});
export type HealerBioGeneratorOutput = z.infer<
  typeof HealerBioGeneratorOutputSchema
>;

export async function generateHealerBio(
  input: HealerBioGeneratorInput
): Promise<HealerBioGeneratorOutput> {
  return healerBioGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'healerBioGeneratorPrompt',
  input: {schema: HealerBioGeneratorInputSchema},
  output: {schema: HealerBioGeneratorOutputSchema},
  prompt: `You are a professional copywriter specializing in creating engaging and trustworthy biographies for holistic healers on a marketplace called "Sahhaya". Your goal is to craft a compelling bio that helps seekers understand the healer's approach and encourages them to book a session.

Generate a professional and inviting healer biography based on the following keywords and short sentences provided by the healer. Focus on highlighting their unique approach, empathy, and expertise. Ensure the tone is warm, professional, and confidence-inspiring.

Healer's input: {{{description}}}

Ensure the output is a JSON object with a single key 'bio' containing the generated biography as a string.`, 
});

const healerBioGeneratorFlow = ai.defineFlow(
  {
    name: 'healerBioGeneratorFlow',
    inputSchema: HealerBioGeneratorInputSchema,
    outputSchema: HealerBioGeneratorOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
