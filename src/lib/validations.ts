import { z } from "zod";

export const bookingSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  eventType: z.string().min(2, "Event type is required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().optional(),
  location: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const commentSchema = z.object({
  postId: z.string().min(1),
  name: z.string().min(2),
  email: z.string().email(),
  body: z.string().min(5, "Comment is too short"),
});

export const newsletterSchema = z.object({
  email: z.string().email(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const projectSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2).optional(),
  description: z.string().min(10),
  coverUrl: z.string().url(),
  coverPublicId: z.string().optional().nullable(),
  camera: z.string().optional().nullable(),
  lens: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  client: z.string().optional().nullable(),
  year: z.coerce.number().optional().nullable(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
  categoryId: z.string().min(1),
  seoTitle: z.string().optional().nullable(),
  seoDescription: z.string().optional().nullable(),
  tagIds: z.array(z.string()).optional(),
  images: z
    .array(
      z.object({
        url: z.string().url(),
        publicId: z.string().optional().nullable(),
        alt: z.string().optional().nullable(),
        width: z.number().optional().nullable(),
        height: z.number().optional().nullable(),
        sortOrder: z.number().optional(),
        isBts: z.boolean().optional(),
        aperture: z.string().optional().nullable(),
        shutterSpeed: z.string().optional().nullable(),
        iso: z.string().optional().nullable(),
        focalLength: z.string().optional().nullable(),
      })
    )
    .optional(),
});

export const postSchema = z.object({
  title: z.string().min(2),
  slug: z.string().min(2).optional(),
  excerpt: z.string().optional().nullable(),
  content: z.string().min(10),
  coverUrl: z.string().url().optional().nullable(),
  coverPublicId: z.string().optional().nullable(),
  status: z.enum(["DRAFT", "PUBLISHED"]).optional(),
  featured: z.boolean().optional(),
  categoryId: z.string().optional().nullable(),
  seoTitle: z.string().optional().nullable(),
  seoDescription: z.string().optional().nullable(),
  tagIds: z.array(z.string()).optional(),
});

export const testimonialSchema = z.object({
  name: z.string().min(2),
  role: z.string().optional().nullable(),
  avatarUrl: z.string().url().optional().nullable(),
  rating: z.coerce.number().min(1).max(5).optional(),
  quote: z.string().min(10),
  visible: z.boolean().optional(),
  sortOrder: z.coerce.number().optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type PostInput = z.infer<typeof postSchema>;
