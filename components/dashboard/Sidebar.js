import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import {
  Home,
  Tag,
  Clock,
  BarChart2,
  Book,
  RefreshCw,
  Filter,
  Settings,
  Sliders,
  Shield,
  Key,
  Lock,
  Plug,
  HelpCircle,
  ChevronDown,
  Search,
  ChevronLeft,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { siteConfig } from "@/config/site";
import styles from "./Sidebar.module.css";

const menuItems = [
  { name: "Overview", icon: Home, href: "/dashboard" },
  { name: "Label Settings", icon: Tag, href: "/dashboard/label-settings" },
  { name: "Recent Activity", icon: Clock, href: "/dashboard/recent-activity" },
  {
    name: "Analytics & Reports",
    icon: BarChart2,
    href: "/dashboard/analytics",
  },
  {
    name: "Activity Log",
    icon: Book,
    href: "/dashboard/activity-log",
    subItems: [
      {
        name: "Last update",
        icon: RefreshCw,
        href: "/dashboard/activity-log/last-update",
      },
      {
        name: "Filter Settings",
        icon: Filter,
        href: "/dashboard/filter-settings",
      },
    ],
  },
  {
    name: "Account Settings",
    icon: Settings,
    href: "/dashboard/account-settings",
    subItems: [
      { name: "Preferences", icon: Sliders, href: "/dashboard/preferences" },
      { name: "MFA", icon: Shield, href: "/dashboard/mfa" },
      {
        name: "API Access",
        icon: Key,
        href: "/dashboard/account-settings/api-access",
      },
    ],
  },
  { name: "Help & Support", icon: HelpCircle, href: "/dashboard/help" },
];

export default function Sidebar({ open, setOpen }) {
  const [searchValue, setSearchValue] = useState("");
  const searchInputRef = useRef(null);

  const toggleSidebar = () => {
    setOpen(!open);
    if (!open) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 300);
    }
  };

  const handleSearchClick = () => {
    if (window.innerWidth > 768 && !open) {
      setOpen(true);
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 300);
    }
  };

  const renderMenuItem = (item) => {
    const menuItemContent = (
      <>
        <item.icon className={styles.menuItemIcon} />
        <span className={styles.menuItemText}>{item.name}</span>
      </>
    );

    if (item.subItems) {
      return (
        <Collapsible>
          <div className={styles.menuItemWrapper}>
            <Link href={item.href} className={styles.menuItem}>
              {menuItemContent}
            </Link>
            <CollapsibleTrigger
              className={styles.chevronWrapper}
            >
              <ChevronDown
                className={cn(styles.menuItemChevron, {
                  [styles.rotated]: open,
                })}
              />
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent
            className={cn(styles.subMenu, {
              [styles.collapsedSubMenu]: !open,
            })}
          >
            {item.subItems.map((subItem) => (
              <Link
                key={subItem.name}
                href={subItem.href || "#"}
                className={styles.subMenuItem}
              >
                <subItem.icon className={styles.subMenuItemIcon} />
                <span className={styles.subMenuItemText}>{subItem.name}</span>
              </Link>
            ))}
          </CollapsibleContent>
        </Collapsible>
      );
    }

    return (
      <Link href={item.href} className={styles.menuItem}>
        {menuItemContent}
      </Link>
    );
  };

  return (
    <div className={cn(styles.sidebar, { [styles.collapsed]: !open })}>
      <div className={styles.sidebarContent}>
        <div className={styles.sidebarHeader}>
          <Link href="/" className={styles.logo}>
            <Image
              src={siteConfig.logo || "/placeholder.svg"}
              alt={siteConfig.name}
              width={32}
              height={32}
              className="rounded-sm"
            />
            <span className={styles.logoText}>{siteConfig.name}</span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className={styles.toggleButton}
          >
            <ChevronLeft className={styles.toggleIcon} />
          </Button>
        </div>
        <div className={styles.searchContainer}>
          <Search className={styles.searchIcon} />
          {open || window.innerWidth < 768 ? (
            <div className={styles.searchWrapper}>
              <Input
                ref={searchInputRef}
                type="search"
                placeholder="Search"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className={styles.searchInput}
              />
            </div>
          ) : (
            <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleSearchClick}
                    className={styles.searchButton}
                    aria-label="Expand sidebar and search"
                  >
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Search</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
        <ScrollArea className={styles.menuContainer}>
          <nav className={styles.menu}>
            {menuItems.map((item) => (
              <div key={item.name}>{renderMenuItem(item)}</div>
            ))}
          </nav>
        </ScrollArea>
      </div>
    </div>
  );
}
