import React from 'react'
import { cn } from "@/lib/utils"

const Preloader = ({ size = 'default', className }) => {
  const sizeClasses = {
    small: 'w-6 h-6',
    default: 'w-12 h-12',
    large: 'w-16 h-16'
  }

  return (
    <div className={cn("flex justify-center items-center", className)}>
      <div className={cn(
        "border-4 border-muted rounded-full animate-spin",
        sizeClasses[size],
        "border-t-primary"
      )}></div>
    </div>
  )
}

export default Preloader

