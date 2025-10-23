'use server';

/**
 * @fileOverview An AI threat hunting agent.
 * 
 * - aiThreatHunting - A function that handles the AI threat hunting process.
 * - AiThreatHuntingInput - The input type for the aiThreatHunting function.
 * - AiThreatHuntingOutput - The return type for the aiThreatHunting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiThreatHuntingInputSchema = z.object({
  logData: z
    .string()
    .describe(
      'System log data to analyze for potential threats.'
    ),
});
export type AiThreatHuntingInput = z.infer<typeof AiThreatHuntingInputSchema>;

const AiThreatHuntingOutputSchema = z.object({
  anomalies: z.array(z.string()).describe('List of identified anomalies.'),
  recommendations:
    z.string()
      .describe('Recommendations for mitigating identified threats.'),
});
export type AiThreatHuntingOutput = z.infer<typeof AiThreatHuntingOutputSchema>;

export async function aiThreatHunting(input: AiThreatHuntingInput): Promise<AiThreatHuntingOutput> {
  return aiThreatHuntingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiThreatHuntingPrompt',
  input: {schema: AiThreatHuntingInputSchema},
  output: {schema: AiThreatHuntingOutputSchema},
  prompt: `You are an AI threat hunting expert analyzing system logs to identify potential security threats and anomalies.

Analyze the following log data:

{{{logData}}}

Identify any anomalies or suspicious patterns and provide recommendations for mitigating the identified threats.  Return anomalies as a list.

Anomalies:

Recommendations:`, 
});

const aiThreatHuntingFlow = ai.defineFlow(
  {
    name: 'aiThreatHuntingFlow',
    inputSchema: AiThreatHuntingInputSchema,
    outputSchema: AiThreatHuntingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
