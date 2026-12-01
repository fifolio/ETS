import type { FaqItem } from "@/types/help";

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do credits work?",
    answer:
      "Each job evaluation uses 1 credit, and evaluating a job page you already evaluated costs nothing. Credits are used in this order: your monthly allowance, then your welcome bonus, then credits you bought. The monthly allowance resets every period and doesn't roll over. The welcome bonus and purchased credits don't expire. You can buy more in Settings, under Credits.",
  },
  {
    question: "I didn't receive my verification email",
    answer:
      "Check your spam or junk folder and make sure the address you signed up with is correct. You can ask for a new verification email from your account. If it still hasn't arrived after a few minutes, send us a request below: you can do that without logging in.",
  },
  {
    question: "My CV was rejected",
    answer:
      "Upload a PDF of up to 5 MB with text you can select (a picture of a page can't be read). It must contain the name and the email of your account, and at least one of these sections: Education, Experience, Skills, or Profile. The message you get tells you what is missing.",
  },
  {
    question: "How do I change my plan or cancel?",
    answer:
      "Open Settings. Under Subscription you can upgrade, cancel, and open your billing page. Payments are processed in US dollars: amounts shown in your own currency are estimates.",
  },
  {
    question: "I was charged but my plan or credits didn't change",
    answer:
      "Confirmation usually takes a few seconds and shows in your notifications and under Payments in Settings. If a payment shows as failed or not applied, or nothing appears after ten minutes, send us a request about a payment, subscription, or refund with the date and the amount.",
  },
  {
    question: "How do I delete my account?",
    answer:
      "Settings has a Delete account button. If you have a paid plan, cancel it first. Deleting removes your CV, evaluations, credits, and extensions. Payment records and any testimonial you gave are kept. To prevent abuse of free credits, we keep a one-way hash of the email of deleted accounts: a new account with the same email doesn't get a second welcome bonus.",
  },
];