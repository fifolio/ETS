import { useTranslation } from "@/hooks/use-translation";
import type { JobSkillListProps } from "@/types/jobs-history";

export function JobSkillList({ title, items }: JobSkillListProps) {
    const { t } = useTranslation();
    if (!items || items.length === 0) return null;
    return (
        <>
            <h3>{t(title)}</h3>
            <ul>
                {items.map((item, index) => (
                    <li key={`${item}-${index}`}>{item}</li>
                ))}
            </ul>
        </>
    );
}
