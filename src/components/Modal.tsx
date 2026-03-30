"use client";

import { X } from "lucide-react";
import { useEffect } from "react";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 1000, padding: "1rem"
        }}>
            <div style={{
                backgroundColor: "var(--card)", borderRadius: "0.5rem",
                width: "100%", maxWidth: "500px", maxHeight: "90vh",
                display: "flex", flexDirection: "column",
                boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
                animation: "modalSlideIn 0.2s ease-out forwards"
            }}>
                <div style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--border)"
                }}>
                    <h2 style={{ margin: 0, fontSize: "1.25rem", color: "var(--primary)" }}>{title}</h2>
                    <button
                        onClick={onClose}
                        style={{
                            background: "none", border: "none", cursor: "pointer",
                            color: "#64748b", display: "flex", alignItems: "center", justifyContent: "center"
                        }}
                    >
                        <X size={20} />
                    </button>
                </div>
                <div style={{ padding: "1.5rem", overflowY: "auto" }}>
                    {children}
                </div>
            </div>
            <style jsx>{`
                @keyframes modalSlideIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}
