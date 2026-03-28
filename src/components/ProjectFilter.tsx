"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";

export function ProjectFilter({ projects }: { projects: { id: number, name: string }[] }) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const currentProjectId = searchParams.get("projectId") || "";

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value;
        const params = new URLSearchParams(searchParams);
        if (val) {
            params.set("projectId", val);
        } else {
            params.delete("projectId");
        }
        router.push(`${pathname}?${params.toString()}`);
    };

    return (
        <div style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <label htmlFor="project-filter" style={{ fontWeight: 600, color: '#475569' }}>Filter by Project:</label>
            <select
                id="project-filter"
                value={currentProjectId}
                onChange={handleChange}
                style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '0.375rem',
                    border: '1px solid #cbd5e1',
                    backgroundColor: 'white',
                    outline: 'none',
                    minWidth: '250px'
                }}
            >
                <option value="">All Projects</option>
                {projects.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                ))}
            </select>
        </div>
    );
}
