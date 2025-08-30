'use server';
/**
 * @fileOverview Generates a circular profile picture from a rectangular photo.
 *
 * - generateCircularProfilePicture - A function that handles the profile picture generation process.
 * - GenerateCircularProfilePictureInput - The input type for the generateCircularProfilePicture function.
 * - GenerateCircularProfilePictureOutput - The return type for the generateCircularProfilePicture function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCircularProfilePictureInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A rectangular photo, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateCircularProfilePictureInput = z.infer<typeof GenerateCircularProfilePictureInputSchema>;

const GenerateCircularProfilePictureOutputSchema = z.object({
  circularPhotoDataUri: z
    .string()
    .describe('The circular profile picture as a data URI.'),
});
export type GenerateCircularProfilePictureOutput = z.infer<typeof GenerateCircularProfilePictureOutputSchema>;

export async function generateCircularProfilePicture(
  input: GenerateCircularProfilePictureInput
): Promise<GenerateCircularProfilePictureOutput> {
  return generateCircularProfilePictureFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCircularProfilePicturePrompt',
  input: {schema: GenerateCircularProfilePictureInputSchema},
  output: {schema: GenerateCircularProfilePictureOutputSchema},
  prompt: `Generate a circular profile picture from the given rectangular photo. The generated image should have a transparent background outside the circular region.

Rectangular Photo: {{media url=photoDataUri}}
`,
});

const generateCircularProfilePictureFlow = ai.defineFlow(
  {
    name: 'generateCircularProfilePictureFlow',
    inputSchema: GenerateCircularProfilePictureInputSchema,
    outputSchema: GenerateCircularProfilePictureOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: [
        {media: {url: input.photoDataUri}},
        {
          text: `Generate a circular profile picture from the given rectangular photo. The generated image should have a transparent background outside the circular region.`,
        },
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
      },
    });
    return {circularPhotoDataUri: media.url!};
  }
);
