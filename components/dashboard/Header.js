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
import styles from "./Header.module.css";
import { useSession } from "next-auth/react";

export default function Header({ sidebarOpen, setSidebarOpen }) {
  const router = useRouter();
  const { data: session } = useSession();

  const nameFallback = session?.user.name
    ? session.user.name[0].toUpperCase() +
      (session.user.name.split(" ")[1]
        ? session.user.name.split(" ")[1][0].toUpperCase()
        : "")
    : "";

  function handleSignOut() {
    router.push("/auth/logout");
  }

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
                <AvatarImage
                  src={session.user.image || "/avatars/01.png"}
                  alt={session.user.name}
                  className="h-full w-full object-cover"
                />
                <AvatarFallback>{nameFallback}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className={styles.userMenu}
            align="end"
            forceMount
          >
            <DropdownMenuLabel className={styles.userInfo}>
              <p className={styles.userName}>{session.user.name}</p>
              <p className={styles.userEmail}>{session.user.email}</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => handleSignOut()}>
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
