import { Button } from "@/components/ui/button";
import { Bell, Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import styles from "./Header.module.scss";

export default function Header({ sidebarOpen, setSidebarOpen }) {
  const router = useRouter();

  return (
    <header className={styles.header}>
      <div className={styles.leftSection}>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className={styles.menuButton}
        >
          <Menu className={styles.menuIcon} />
        </Button>
        <h1 className={styles.pageTitle}>Dashboard</h1>
      </div>
      <div className={styles.rightSection}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={styles.notificationButton}
            >
              <Bell className={styles.bellIcon} />
              <Badge className={styles.notificationBadge}>3</Badge>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>New message from John</DropdownMenuItem>
            <DropdownMenuItem>
              Task "Project X" is due tomorrow
            </DropdownMenuItem>
            <DropdownMenuItem>3 new users joined your team</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className={styles.userButton}>
              <Avatar className={styles.userAvatar}>
                <AvatarImage src="/avatars/01.png" alt="@username" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className={styles.userMenu}
            align="end"
            forceMount
          >
            <DropdownMenuLabel className={styles.userInfo}>
              <p className={styles.userName}>John Doe</p>
              <p className={styles.userEmail}>john.doe@example.com</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => router.push("/auth/logout")}>
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
