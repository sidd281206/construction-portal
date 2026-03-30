"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";

type SortOption = {
    label: string;
    field: string;
};

interface ClientFilterSortProps<T> {
    data: T[];
    searchKeys: string[];
    sortOptions: SortOption[];
    children: (filteredData: T[]) => React.ReactNode;
}

function getValuePath(obj: any, path: string): any {
    return path.split(".").reduce((acc, part) => acc && acc[part], obj);
}

export function ClientFilterSort<T>({ data, searchKeys, sortOptions, children }: ClientFilterSortProps<T>) {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortField, setSortField] = useState(sortOptions[0]?.field || "");
    const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

    const filteredAndSorted = useMemo(() => {
        let result = [...(data || [])];

        // Search
        if (searchTerm.trim()) {
            const lowerSearch = searchTerm.toLowerCase();
            result = result.filter((item) => {
                return searchKeys.some((key) => {
                    const val = getValuePath(item, key);
                    return val != null && String(val).toLowerCase().includes(lowerSearch);
                });
            });
        }

        // Sort
        if (sortField) {
            result.sort((a, b) => {
                const valA = getValuePath(a, sortField);
                const valB = getValuePath(b, sortField);

                if (valA == null && valB == null) return 0;
                if (valA == null) return sortOrder === "asc" ? -1 : 1;
                if (valB == null) return sortOrder === "asc" ? 1 : -1;

                if (typeof valA === "number" && typeof valB === "number") {
                    return sortOrder === "asc" ? valA - valB : valB - valA;
                }

                const strA = String(valA).toLowerCase();
                const strB = String(valB).toLowerCase();

                if (strA < strB) return sortOrder === "asc" ? -1 : 1;
                if (strA > strB) return sortOrder === "asc" ? 1 : -1;
                return 0;
            });
        }

        return result;
    }, [data, searchTerm, sortField, sortOrder, searchKeys]);

    return (
        <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ position: "relative", flex: "1 1 300px", maxWidth: "400px" }}>
                    <Search size={18} style={{ position: "absolute", left: "0.75rem", top: "50%", transform: "translateY(-50%)", color: "#94a3b8" }} />
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="form-input"
                        style={{ paddingLeft: "2.5rem", width: "100%" }}
                    />
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    <label htmlFor="sortField" style={{ fontSize: "0.875rem", fontWeight: 500, color: "#64748b" }}>Sort by:</label>
                    <select
                        id="sortField"
                        className="form-input"
                        value={sortField}
                        onChange={(e) => setSortField(e.target.value)}
                        style={{ width: "auto", minWidth: "140px" }}
                    >
                        {sortOptions.map(opt => (
                            <option key={opt.field} value={opt.field}>{opt.label}</option>
                        ))}
                    </select>
                    <select
                        className="form-input"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
                        style={{ width: "auto" }}
                    >
                        <option value="desc">Desc ⬇</option>
                        <option value="asc">Asc ⬆</option>
                    </select>
                </div>
            </div>

            {children(filteredAndSorted)}
        </div>
    );
}
