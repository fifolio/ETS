import { ErrorMessage } from "@/components/error/error-message";

export default function NotFound() {
  return <ErrorMessage titleKey="error.notFound.title" messageKey="error.notFound.message" />;
}