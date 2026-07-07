import { z } from "zod";

export const idParamSchema = z.object({
  id: z.string().regex(/^[0-9]+$/).transform(Number),
});

export const slugParamSchema = z.object({
  slug: z.string().min(1),
});

export const softwareCreateSchema = z.object({
  title: z.string().min(3),
  slug: z.string().min(3),
  shortDescription: z.string().min(10),
  description: z.string().min(20),
  categoryId: z.number().int().positive(),
  githubUrl: z.string().url().optional().or(z.literal("")),
  demoUrl: z.string().url().optional().or(z.literal("")),
  downloadUrl: z.string().url().optional().or(z.literal("")),
  documentationUrl: z.string().url().optional().or(z.literal("")),
  license: z.string().min(1).optional(),
  featured: z.boolean().optional(),
  status: z.enum(["DEVELOPMENT", "BETA", "STABLE", "DEPRECATED"]).optional(),
});

export const softwareUpdateSchema = softwareCreateSchema.partial();
