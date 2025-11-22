import { z } from "zod";

export const resourceCategorySchema = z.enum([
  "worksheets",
  "guides",
  "videos",
  "articles",
  "tools"
]);

export const userGroupSchema = z.enum([
  "teachers",
  "students",
  "parents",
  "administrators"
]);

export const resourceSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  category: resourceCategorySchema,
  targetGroup: z.array(userGroupSchema),
  downloadUrl: z.string().optional(),
  imageUrl: z.string().optional(),
  createdAt: z.string()
});

export const faqSchema = z.object({
  id: z.string(),
  question: z.string(),
  answer: z.string(),
  category: z.string()
});

export const insertResourceSchema = resourceSchema.omit({ id: true, createdAt: true });
export const insertFaqSchema = faqSchema.omit({ id: true });

export type Resource = z.infer<typeof resourceSchema>;
export type InsertResource = z.infer<typeof insertResourceSchema>;
export type FAQ = z.infer<typeof faqSchema>;
export type InsertFAQ = z.infer<typeof insertFaqSchema>;
export type ResourceCategory = z.infer<typeof resourceCategorySchema>;
export type UserGroup = z.infer<typeof userGroupSchema>;
