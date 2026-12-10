import { z } from "zod"
import { defineCollection, defineConfig } from "v0-cms/config"

const projectSchema = z.object({
  order: z.number(),
  title: z.string(),
  role: z.string(),
  category: z.string(),
  badge: z.string().optional(),
  shortDescription: z.string(),
  tools: z.array(z.string()),
  description: z.string(),
  challenges: z.array(z.string()),
  impact: z.array(z.string()),
  image: z.string().optional(),
  additionalImages: z.array(z.string()),
  imageLabels: z.array(z.string()),
  note: z.string().optional(),
  linkedInUrl: z.string().url().optional(),
})

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: "Portfolio Projects",
      body: false,
      titleField: "title",
      schema: projectSchema,
    }),
  },
})
