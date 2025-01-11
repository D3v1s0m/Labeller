// import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import styles from "./ThemeToggle.module.scss";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className={styles.themeToggle}>
      <Button
        variant="outline"
        size="icon"
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      >
        <Sun className={styles.sunIcon} />
        <Moon className={styles.moonIcon} />
        <span className="sr-only">Toggle theme</span>
      </Button>
    </div>
  );
}
