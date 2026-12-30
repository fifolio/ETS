interface GuideRowProps {
    label: string;
    items: string[];
}

/** A labelled line of values, like "Work type: Remote, Hybrid". Renders nothing when empty. */
export function GuideRow({ label, items }: GuideRowProps) {
    if (items.length === 0) {
        return null;
    }
    return (
        <p>
            {label}: <strong>{items.join(", ")}</strong>
        </p>
    );
}
