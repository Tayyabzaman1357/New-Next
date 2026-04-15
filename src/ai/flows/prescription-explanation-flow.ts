'use server';
/**
 * @fileOverview A Genkit flow for generating patient-friendly explanations for medical prescriptions.
 *
 * - getPrescriptionExplanation - A function that handles generating prescription explanations.
 * - PrescriptionExplanationInput - The input type for the getPrescriptionExplanation function.
 * - PrescriptionExplanationOutput - The return type for the getPrescriptionExplanation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PrescriptionExplanationInputSchema = z.object({
  medicines: z.array(z.string()).describe('List of prescribed medicine names.'),
  instructions: z.string().describe('Dosage instructions and any other specific notes from the doctor.'),
  patientDetails: z.string().optional().describe('Optional patient details like age, gender, or medical history relevant for personalized advice.'),
  requestUrduExplanation: z.boolean().optional().describe('Set to true if an explanation in Urdu is also requested.'),
});
export type PrescriptionExplanationInput = z.infer<typeof PrescriptionExplanationInputSchema>;

const PrescriptionExplanationOutputSchema = z.object({
  simpleExplanation: z.string().describe('A simple, easy-to-understand explanation of the prescription for the patient.'),
  lifestyleRecommendations: z.array(z.string()).describe('Actionable lifestyle recommendations related to the prescribed treatment.'),
  preventiveAdvice: z.array(z.string()).describe('Preventive advice to support health and treatment efficacy.'),
  urduExplanation: z.string().optional().describe('Optional explanation of the prescription in Urdu, if requested.'),
});
export type PrescriptionExplanationOutput = z.infer<typeof PrescriptionExplanationOutputSchema>;

export async function getPrescriptionExplanation(input: PrescriptionExplanationInput): Promise<PrescriptionExplanationOutput> {
  return prescriptionExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'prescriptionExplanationPrompt',
  input: { schema: PrescriptionExplanationInputSchema },
  output: { schema: PrescriptionExplanationOutputSchema },
  prompt: `You are an AI assistant specialized in explaining medical prescriptions to patients in a simple, understandable manner. Your goal is to provide clear, concise information about their medication, along with relevant lifestyle and preventive advice.

---
Prescription Details:
Medicines: {{#each medicines}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Instructions: {{{instructions}}}
Patient Context: {{{patientDetails}}}
---

Please provide the following information in a patient-friendly tone:

1.  **Simple Explanation**: Explain the purpose of the medication(s), how they work, and what the patient should expect. Avoid medical jargon.
2.  **Lifestyle Recommendations**: Suggest practical lifestyle changes or habits that can complement the treatment and improve overall well-being.
3.  **Preventive Advice**: Offer advice on how to prevent recurrence of conditions, manage symptoms, or maintain health long-term.

{{#if requestUrduExplanation}}
4.  **Urdu Explanation**: Provide a summary of the simple explanation in Urdu.
{{/if}}

Ensure the output is strictly in JSON format matching the schema provided.`,
});

const prescriptionExplanationFlow = ai.defineFlow(
  {
    name: 'prescriptionExplanationFlow',
    inputSchema: PrescriptionExplanationInputSchema,
    outputSchema: PrescriptionExplanationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
