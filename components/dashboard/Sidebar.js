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
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const searchInputRef = useRef(null);

  const toggleSidebar = () => {
    setOpen(!open);
    if (!open) {
      setSearchFocused(true);
      // Focus the search input when sidebar expands
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 300); // Wait for transition to complete
    }
  };

  const handleSearchClick = () => {
    if (!open) {
      toggleSidebar();
    }
  };

  const renderMenuItem = (item) => {
    const menuItemContent = (
      <>
        <item.icon className={styles.menuItemIcon} />
        <span className={styles.menuItemText}>{item.name}</span>
        {item.subItems && <ChevronDown className={styles.menuItemChevron} />}
      </>
    );

    if (!open) {
      return (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Link href={item.href} className={styles.menuItem}>
                {menuItemContent}
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right" sideOffset={20}>
              {item.name}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    }

    return (
      <Link href={item.href} className={styles.menuItem}>
        {menuItemContent}
      </Link>
    );
  };

  return (
    <div className={cn(styles.sidebar, !open && styles.collapsed)}>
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
            aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
          >
            <ChevronLeft className={styles.toggleIcon} />
          </Button>
        </div>
        <div className={styles.searchContainer}>
          {open ? (
            <div className={styles.searchWrapper}>
              <Search className={styles.searchIcon} />
              <Input
                ref={searchInputRef}
                type="search"
                placeholder="Search"
                className={styles.searchInput}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                aria-label="Search"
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
                    <Search className={styles.searchIcon} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={20}>
                  Search
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
        <ScrollArea className={styles.menuContainer} disabled={!open}>
          <nav className={styles.menu}>
            {menuItems.map((item) => (
              <div key={item.name}>
                {item.subItems ? (
                  <Collapsible disabled={!open}>
                    <CollapsibleTrigger
                      className={styles.menuItem}
                      disabled={!open}
                    >
                      <item.icon className={styles.menuItemIcon} />
                      <span className={styles.menuItemText}>{item.name}</span>
                      <ChevronDown className={styles.menuItemChevron} />
                    </CollapsibleTrigger>
                    <CollapsibleContent className={styles.subMenu}>
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.name}
                          href={subItem.href}
                          className={styles.subMenuItem}
                          tabIndex={!open ? -1 : undefined}
                        >
                          <subItem.icon className={styles.subMenuItemIcon} />
                          <span className={styles.subMenuItemText}>
                            {subItem.name}
                          </span>
                        </Link>
                      ))}
                    </CollapsibleContent>
                  </Collapsible>
                ) : (
                  renderMenuItem(item)
                )}
              </div>
            ))}
          </nav>
        </ScrollArea>
      </div>
    </div>
  );
}
