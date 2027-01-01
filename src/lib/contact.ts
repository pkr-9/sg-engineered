import { z } from "zod";

export const contactSchema = z.object({
  username: z
    .string()
    .trim()
    .min(2, { message: "Name must be at least 2 characters." })
    .max(80, { message: "Name must be 80 characters or fewer." }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email address." })
    .max(254, { message: "Email must be 254 characters or fewer." }),
  message: z
    .string()
    .trim()
    .min(20, { message: "Message must be at least 20 characters long." })
    .max(2000, { message: "Message must be 2000 characters or fewer." }),
  botField: z.string().max(0).optional(),
});

export type ContactFields = z.infer<typeof contactSchema>;
