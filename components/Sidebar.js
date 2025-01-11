import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"
import { LayoutDashboard, MessageSquare, CreditCard, Settings, Calendar, ChevronLeft, ChevronDown, Search } from 'lucide-react'
import { siteConfig } from "@/config/site"
import styles from './Sidebar.module.scss'

const menuItems = [
  { 
    name: 'Overview', 
    icon: LayoutDashboard, 
    href: '/dashboard',
    subItems: [
      { name: 'Analytics', href: '/dashboard/analytics' },
      { name: 'Reports', href: '/dashboard/reports' },
    ]
  },
  { name: 'Messages', icon: MessageSquare, href: '/dashboard/messages' },
  { name: 'Transactions', icon: CreditCard, href: '/dashboard/transactions' },
  { 
    name: 'Settings', 
    icon: Settings, 
    href: '/dashboard/settings',
    subItems: [
      { name: 'Profile', href: '/dashboard/settings/profile' },
      { name: 'Security', href: '/dashboard/settings/security' },
    ]
  },
  { name: 'Calendar', icon: Calendar, href: '/dashboard/calendar' },
]

export default function Sidebar({ open, setOpen }) {
  return (
    <div className={cn(styles.sidebar, !open && styles.collapsed)}>
      <div className={styles.sidebarContent}>
        <div className={styles.sidebarHeader}>
          <Link href="/" className={styles.logo}>
            <Image
              src={siteConfig.logo}
              alt={siteConfig.name}
              width={32}
              height={32}
              className="rounded-sm"
            />
            <span className={styles.logoText}>{siteConfig.name}</span>
          </Link>
          <Button variant="ghost" size="icon" onClick={() => setOpen(!open)} className={styles.toggleButton}>
            <ChevronLeft className={styles.toggleIcon} />
          </Button>
        </div>
        <div className={styles.searchContainer}>
          <div className={styles.searchWrapper}>
            <Search className={styles.searchIcon} />
            <Input 
              placeholder="Search" 
              className={styles.searchInput}
            />
          </div>
        </div>
        <ScrollArea className={styles.menuContainer}>
          <nav className={styles.menu}>
            {menuItems.map((item) => (
              <div key={item.name}>
                {item.subItems ? (
                  <Collapsible>
                    <CollapsibleTrigger className={styles.menuItem}>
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
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </CollapsibleContent>
                  </Collapsible>
                ) : (
                  <Link
                    href={item.href}
                    className={styles.menuItem}
                  >
                    <item.icon className={styles.menuItemIcon} />
                    <span className={styles.menuItemText}>{item.name}</span>
                  </Link>
                )}
              </div>
            ))}
          </nav>
        </ScrollArea>
        <div className={styles.upgradeContainer}>
          <Button className={styles.upgradeButton}>
            Upgrade to Pro
          </Button>
        </div>
      </div>
    </div>
  )
}

