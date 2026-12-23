import { z } from "zod";

export const createEventSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  date: z.coerce.date().refine((d) => d.getTime() >= Date.now(), {
    message: "Event date must not be in the past",
  }),
  totalSeats: z.coerce
    .number()
    .int("totalSeats must be an integer")
    .min(1, "totalSeats must be at least 1"),
});

export const eventIdParamSchema = z.object({
  id: z
    .string()
    .regex(/^[a-fA-F0-9]{24}$/, "Invalid event ID format"),
});

export const createBookingSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().trim().toLowerCase().email("Invalid email address"),
});
