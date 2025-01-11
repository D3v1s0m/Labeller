'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import styles from './page.module.scss'

export default function DashboardPage() {
  return (
    <div className={styles.dashboardPage}>
      <h1 className={styles.pageTitle}>Dashboard Overview</h1>
      <div className={styles.content}>
        <Card>
          <CardHeader>
            <CardTitle>Welcome to Your Dashboard</CardTitle>
          </CardHeader>
          <CardContent>
            <p>This is your personalized dashboard. Here you can view and manage your tasks, projects, and overall progress.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

