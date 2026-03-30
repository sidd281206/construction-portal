"use client";

import { Trash2 } from "lucide-react";
import { useTransition } from "react";

interface DeleteButtonProps {
    onDelete: () => Promise<void>;
    itemName?: string;
}

export function DeleteButton({ onDelete, itemName = "this item" }: DeleteButtonProps) {
    const [isPending, startTransition] = useTransition();

    const handleDelete = () => {
        if (window.confirm(`Are you sure you want to delete ${itemName}? This action cannot be undone.`)) {
            startTransition(async () => {
                await onDelete();
            });
        }
    };

    return (
        <button
            onClick={handleDelete}
            disabled={isPending}
            style={{
                background: "none", border: "none", cursor: isPending ? "not-allowed" : "pointer",
                color: "var(--destructive)", display: "inline-flex", alignItems: "center",
                justifyContent: "center", padding: "0.25rem", opacity: isPending ? 0.5 : 1,
                marginLeft: "0.5rem"
            }}
            title="Delete"
        >
            <Trash2 size={18} />
        </button>
    );
}
