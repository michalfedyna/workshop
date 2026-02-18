import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lessons = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/data/lessons' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['javascript', 'typescript', 'react-native', 'jest', 'rntl', 'maestro']),
    categoryLabel: z.string(),
    order: z.number(),
    editorType: z.enum(['stackblitz', 'expo-snack', 'none']),
    editorUrl: z.string().url().optional(),
    editorOptions: z
      .object({
        file: z.string().optional(),
        view: z.string().optional(),
        theme: z.string().optional(),
        platform: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { lessons };
