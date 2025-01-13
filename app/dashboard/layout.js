// filepath: /app/dashboard/layout.js
"use client";

import { useState, useEffect } from "react";
import { ThemeProvider } from "next-themes";
import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import ThemeToggle from "@/components/ThemeToggle";
import Preloader from "@/components/Preloader";
import styles from "./layout.module.scss";
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className={styles.dashboardLayout}>
        <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
        <div className={cn(styles.mainContent, !sidebarOpen && styles.expanded)}>
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          <ThemeToggle />
          {children}
        </div>
      </div>
    </ThemeProvider>
  );
}
