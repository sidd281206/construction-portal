"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Building2,
    Users,
    CalendarClock,
    Package,
    ReceiptIndianRupee,
    LayoutDashboard,
    HardHat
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

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className={styles.sidebar}>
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
                        const isActive = pathname === item.href;

                        return (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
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
    );
}
