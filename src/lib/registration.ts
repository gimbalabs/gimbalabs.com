import { z } from "zod";

export const stages = [
  "Idea or concept",
  "Product under development",
  "Working prototype",
  "Working product",
  "Live product with users",
  "Generating revenue",
  "Established business or operation",
] as const;
const required = z.string().trim().min(1, "Please answer this question.");
const amount = z
  .string()
  .trim()
  .regex(/^\d{1,12}(\.\d{1,2})?$/, "Enter a USD amount such as 0 or 125.50.");
export const registration = z.object({
  name: required.max(200),
  email: required.email("Enter a valid email address.").max(254),
  country: z.string().trim().max(150),
  project: required.max(250),
  description: required.max(3000),
  website: z
    .string()
    .trim()
    .max(1000)
    .refine(
      (v) => !v || (/^https?:\/\//i.test(v) && URL.canParse(v)),
      "Include https:// in the website address.",
    ),
  stage: z.enum(stages, {
    errorMap: () => ({ message: "Choose your project stage." }),
  }),
  revenue: amount,
  expenses: required.max(5000),
  human: required.max(3000),
  goal: amount.or(z.literal("")),
  challenges: z.string().trim().max(3000),
  agreement: z.literal(true, {
    errorMap: () => ({ message: "Confirm your agreement to register." }),
  }),
});
