'use server';
/**
 * @fileOverview A Genkit flow that matches seekers with suitable holistic healers
 * based on their wellness needs.
 *
 * - seekerHealerMatching - A function that handles the seeker-healer matching process.
 * - SeekerHealerMatchingInput - The input type for the seekerHealerMatching function.
 * - SeekerHealerMatchingOutput - The return type for the seekerHealerMatching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema for the seeker's wellness needs
const SeekerHealerMatchingInputSchema = z.object({
  wellnessNeeds: z.string().describe("A natural language description of the seeker's wellness needs."),
});
export type SeekerHealerMatchingInput = z.infer<typeof SeekerHealerMatchingInputSchema>;

// Output Schema for the recommended healers
const RecommendedHealerSchema = z.object({
  healerId: z.string().describe("The unique identifier of the recommended healer (user_id)."),
  firstName: z.string().describe("The first name of the recommended healer."),
  specialty: z.string().describe("The primary specialty of the recommended healer."),
  bio: z.string().describe("A brief biography or description of the healer."),
  reason: z.string().describe("A concise explanation of why this healer is suitable for the seeker's needs."),
});

const SeekerHealerMatchingOutputSchema = z.object({
  recommendedHealers: z.array(RecommendedHealerSchema).describe("A list of healers recommended based on the seeker's wellness needs."),
});
export type SeekerHealerMatchingOutput = z.infer<typeof SeekerHealerMatchingOutputSchema>;

// Placeholder for healer data. In a real app, this would come from Firestore.
// For the purpose of this Genkit flow implementation, we will use mock data.
const mockHealers = [
  {
    user_id: 'healer123',
    first_name: 'Dr. Emily',
    full_name: 'Dr. Emily Watson',
    specialty: 'Acupuncture, Traditional Chinese Medicine',
    services: ['Acupuncture', 'Herbal Medicine', 'Cupping'],
    charges: '150/hour',
    bio: 'Dr. Emily specializes in chronic pain management and stress reduction using ancient TCM techniques. She has 10 years of experience.',
    languages: ['English', 'Mandarin'],
    city: 'Los Angeles',
    country: 'USA',
    experience_years: 10,
  },
  {
    user_id: 'healer456',
    first_name: 'Sarah',
    full_name: 'Sarah Chen',
    specialty: 'Yoga Therapy, Mindfulness Coaching',
    services: ['Yoga Therapy', 'Meditation', 'Stress Management'],
    charges: '100/hour',
    bio: 'Sarah helps individuals find inner peace and physical well-being through personalized yoga therapy and mindfulness practices.',
    languages: ['English', 'Spanish'],
    city: 'New York',
    country: 'USA',
    experience_years: 7,
  },
  {
    user_id: 'healer789',
    first_name: 'Mark',
    full_name: 'Mark Johnson',
    specialty: 'Nutritional Therapy, Holistic Wellness',
    services: ['Diet Planning', 'Supplement Guidance', 'Weight Management'],
    charges: '120/hour',
    bio: 'Mark provides tailored nutritional plans and holistic wellness coaching to improve energy levels and overall health.',
    languages: ['English'],
    city: 'London',
    country: 'UK',
    experience_years: 12,
  },
  {
    user_id: 'healer012',
    first_name: 'Anna',
    full_name: 'Anna Petrova',
    specialty: 'Reiki, Energy Healing',
    services: ['Reiki Sessions', 'Chakra Balancing', 'Energetic Cleansing'],
    charges: '90/hour',
    bio: 'Anna is a compassionate Reiki Master dedicated to restoring energetic balance and promoting natural healing within her clients.',
    languages: ['English', 'Russian'],
    city: 'Berlin',
    country: 'Germany',
    experience_years: 5,
  },
  {
    user_id: 'healer345',
    first_name: 'David',
    full_name: 'David Lee',
    specialty: 'Massage Therapy, Pain Relief',
    services: ['Deep Tissue Massage', 'Swedish Massage', 'Sports Massage'],
    charges: '110/hour',
    bio: 'David helps clients alleviate muscle tension and chronic pain through therapeutic massage techniques.',
    languages: ['English'],
    city: 'Sydney',
    country: 'Australia',
    experience_years: 8,
  },
];

// Helper function to simulate fetching healer data.
// In a real application, this would fetch from Firestore.
async function getHealersForMatching() {
  // Simulate an async data fetch
  await new Promise(resolve => setTimeout(resolve, 50));
  // Filter relevant fields for the LLM to process efficiently
  return mockHealers.map(healer => ({
    user_id: healer.user_id,
    first_name: healer.first_name,
    specialty: healer.specialty,
    services: healer.services,
    bio: healer.bio,
    experience_years: healer.experience_years,
  }));
}

const seekerHealerMatchingPrompt = ai.definePrompt({
  name: 'seekerHealerMatchingPrompt',
  input: {schema: SeekerHealerMatchingInputSchema.extend({healersJson: z.string().describe("A JSON string array of available healer profiles.")})},
  output: {schema: SeekerHealerMatchingOutputSchema},
  prompt: `You are a helpful assistant that specializes in matching seekers with holistic healers.\nYour task is to analyze the seeker's wellness needs and recommend the most suitable healers from a provided list.\nFor each recommendation, you MUST provide the healer's user_id, first name, primary specialty, a brief bio, and a concise reason for the recommendation based on how well they align with the seeker's needs.\nFocus on the most relevant healers. If no healers are suitable, return an empty array.\n\nSeeker's Wellness Needs: {{{wellnessNeeds}}}\n\nAvailable Healers (JSON Array):\n{{{healersJson}}}`,
});

const seekerHealerMatchingFlow = ai.defineFlow(
  {
    name: 'seekerHealerMatchingFlow',
    inputSchema: SeekerHealerMatchingInputSchema,
    outputSchema: SeekerHealerMatchingOutputSchema,
  },
  async (input) => {
    // Fetch available healer data
    const healers = await getHealersForMatching();
    const healersJson = JSON.stringify(healers);

    // Call the prompt with seeker's needs and healer data
    const {output} = await seekerHealerMatchingPrompt({
      wellnessNeeds: input.wellnessNeeds,
      healersJson: healersJson,
    });

    if (!output) {
      throw new Error("Failed to generate healer recommendations.");
    }

    return output;
  }
);

export async function seekerHealerMatching(input: SeekerHealerMatchingInput): Promise<SeekerHealerMatchingOutput> {
  return seekerHealerMatchingFlow(input);
}
