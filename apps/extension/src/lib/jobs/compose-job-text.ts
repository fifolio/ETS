export function composeJobText(title: string, company: string, description: string): string {
  const header = [title && `Job title: ${title}`, company && `Company: ${company}`]
    .filter(Boolean)
    .join("\n")
  return header ? `${header}\n\n${description}` : description
}