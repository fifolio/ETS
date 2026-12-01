import type { HelpOptions, TicketFormValues } from "@/types/help";

export const HELP_OPTIONS: HelpOptions = {
  types: [
    {
      value: "problem",
      label: "Something is wrong",
      categories: [
        { value: "login", label: "Login, password, or email verification" },
        { value: "billing", label: "A payment, subscription, or refund" },
      ],
    },
    {
      value: "request",
      label: "A question or a request",
      categories: [
        { value: "question", label: "A general question" },
        { value: "feature", label: "A feature or job board request" },
      ],
    },
  ],
  urgencies: [
    { value: "normal", label: "Not urgent" },
    { value: "high", label: "It blocks me from using ETS" },
  ],
  limits: {
    subject_min: 3,
    subject_max: 120,
    message_min: 20,
    message_max: 5000,
    screenshot_max_bytes: 3145728,
    screenshot_types: ["image/png", "image/jpeg", "image/webp"],
  },
};

export const VALID_VALUES: TicketFormValues = {
  type: "problem",
  category: "billing",
  urgency: "normal",
  subject: "Charged twice",
  message: "I see two payments on my card for the same top-up.",
  contactEmail: "",
  website: "",
};