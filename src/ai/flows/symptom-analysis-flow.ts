'use server';
/**
 * @fileOverview A symptom analysis AI agent for doctors.
 *
 * - doctorSymptomAnalysis - A function that handles the symptom analysis process.
 * - DoctorSymptomAnalysisInput - The input type for the doctorSymptomAnalysis function.
 * - DoctorSymptomAnalysisOutput - The return type for the doctorSymptomAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DoctorSymptomAnalysisInputSchema = z.object({
  symptoms: z.string().describe('A detailed description of the patient\'s symptoms.'),
  age: z.number().int().min(0).describe('The patient\'s age in years.'),
  gender: z.enum(['male', 'female', 'other']).describe('The patient\'s gender.'),
  history: z.string().describe('Relevant past medical history of the patient.'),
});
export type DoctorSymptomAnalysisInput = z.infer<typeof DoctorSymptomAnalysisInputSchema>;

const DoctorSymptomAnalysisOutputSchema = z.object({
  possibleConditions: z.array(z.string()).describe('A list of possible medical conditions based on the input.'),
  riskLevel: z.enum(['low', 'medium', 'high', 'critical']).describe('The assessed risk level associated with the patient\'s symptoms and history.'),
  suggestedTests: z.array(z.string()).describe('A list of suggested diagnostic tests.'),
  explanation: z.string().describe('A brief explanation for the AI\'s assessment.'),
});
export type DoctorSymptomAnalysisOutput = z.infer<typeof DoctorSymptomAnalysisOutputSchema>;

export async function doctorSymptomAnalysis(input: DoctorSymptomAnalysisInput): Promise<DoctorSymptomAnalysisOutput> {
  return doctorSymptomAnalysisFlow(input);
}

const doctorSymptomAnalysisPrompt = ai.definePrompt({
  name: 'doctorSymptomAnalysisPrompt',
  input: {schema: DoctorSymptomAnalysisInputSchema},
  output: {schema: DoctorSymptomAnalysisOutputSchema},
  prompt: `You are an AI assistant specialized in medical symptom analysis, designed to help doctors. Your goal is to provide preliminary insights based on patient data, but not to replace professional medical judgment. You must provide a JSON response according to the output schema.

Analyze the following patient information and provide:
1. A list of possible medical conditions.
2. An assessment of the risk level.
3. A list of suggested diagnostic tests.
4. A brief explanation for your assessment.

Patient Symptoms: {{{symptoms}}}
Patient Age: {{{age}}}
Patient Gender: {{{gender}}}
Patient Medical History: {{{history}}}`,
});

const doctorSymptomAnalysisFlow = ai.defineFlow(
  {
    name: 'doctorSymptomAnalysisFlow',
    inputSchema: DoctorSymptomAnalysisInputSchema,
    outputSchema: DoctorSymptomAnalysisOutputSchema,
  },
  async (input) => {
    const {output} = await doctorSymptomAnalysisPrompt(input);
    return output!;
  }
);
