"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import {
    Building2,
    Users,
    CalendarClock,
    Package,
    ReceiptIndianRupee,
    LayoutDashboard,
    HardHat,
    ChevronDown,
    ChevronRight,
    Menu,
    X
} from "lucide-react";
import styles from "./Sidebar.module.css";

const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Projects", href: "/projects", icon: Building2 },
    { name: "Employees", href: "/employees", icon: Users },
    { name: "Attendance", href: "/attendance", icon: CalendarClock },
    { name: "Materials", href: "/materials", icon: Package },
    { name: "Expenses", href: "/expenses", icon: ReceiptIndianRupee },
];

function SidebarContent() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const projectId = searchParams.get("projectId");
    const [isDashboardOpen, setIsDashboardOpen] = useState(true);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    const isDashboardActive = pathname === "/" || pathname.startsWith("/dashboard");

    const getHref = (baseHref: string) => {
        if (!projectId) return baseHref;
        return `${baseHref}?projectId=${projectId}`;
    };

    return (
        <>
            <div className={styles.mobileHeader}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <HardHat size={24} color="var(--accent)" />
                    <span style={{ fontWeight: 'bold', fontSize: '1.2rem', letterSpacing: '0.5px' }}>BuildCore</span>
                </div>
                <button
                    className={styles.menuButton}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            <div 
                className={`${styles.backdrop} ${isMobileMenuOpen ? styles.open : ""}`} 
                onClick={closeMobileMenu}
            />

            <div className={`${styles.sidebar} ${isMobileMenuOpen ? styles.open : ""}`}>
                <div className={styles.logoContainer}>
                <div className={styles.logoIcon}>
                    <HardHat size={28} />
                </div>
                <div className={styles.logoText}>
                    <span className={styles.brandName}>BuildCore</span>
                    <span className={styles.brandSubtitle}>Data Portal</span>
                </div>
            </div>

            <nav className={styles.nav}>
                <ul className={styles.navList}>
                    {navItems.map((item) => {
                        const Icon = item.icon;

                        if (item.name === "Dashboard") {
                            return (
                                <li key={item.name}>
                                    <div
                                        className={`${styles.navLink} ${isDashboardActive ? styles.active : ""}`}
                                        onClick={() => setIsDashboardOpen(!isDashboardOpen)}
                                        style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}
                                    >
                                        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                                            <Icon size={20} className={styles.navIcon} />
                                            <span>{item.name}</span>
                                        </div>
                                        {isDashboardOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                    </div>

                                    {isDashboardOpen && (
                                        <ul style={{ paddingLeft: "2.5rem", listStyle: "none", marginTop: "0.5rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                            <li>
                                                <Link href={getHref("/")} onClick={closeMobileMenu} className={`${styles.navLink} ${pathname === "/" ? styles.active : ""}`} style={{ padding: "0.5rem", fontSize: "0.9rem" }}>
                                                    Project Overview
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href={getHref("/dashboard/cost")} onClick={closeMobileMenu} className={`${styles.navLink} ${pathname === "/dashboard/cost" ? styles.active : ""}`} style={{ padding: "0.5rem", fontSize: "0.9rem" }}>
                                                    Cost Analytics
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href={getHref("/dashboard/workforce")} onClick={closeMobileMenu} className={`${styles.navLink} ${pathname === "/dashboard/workforce" ? styles.active : ""}`} style={{ padding: "0.5rem", fontSize: "0.9rem" }}>
                                                    Workforce Analytics
                                                </Link>
                                            </li>
                                            <li>
                                                <Link href={getHref("/dashboard/material")} onClick={closeMobileMenu} className={`${styles.navLink} ${pathname === "/dashboard/material" ? styles.active : ""}`} style={{ padding: "0.5rem", fontSize: "0.9rem" }}>
                                                    Material Analytics
                                                </Link>
                                            </li>
                                        </ul>
                                    )}
                                </li>
                            );
                        }

                        const isActive = pathname === item.href;
                        return (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    onClick={closeMobileMenu}
                                    className={`${styles.navLink} ${isActive ? styles.active : ""}`}
                                >
                                    <Icon size={20} className={styles.navIcon} />
                                    <span>{item.name}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className={styles.footer}>
                <p>Enterprise Internal Tool</p>
                <p>&copy; {new Date().getFullYear()} BuildCore Inc.</p>
            </div>
        </div>
        </>
    );
}

export function Sidebar() {
    return (
        <Suspense fallback={<div className={styles.sidebar}>Loading Layout...</div>}>
            <SidebarContent />
        </Suspense>
    );
}
