import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MobileResponsiveCardProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  variant?: "default" | "primary" | "secondary";
  isClickable?: boolean;
  onClick?: () => void;
  delay?: number;
  className?: string;
}

/**
 * Mobile-optimized responsive card component
 * Automatically adapts spacing, padding, and text size for all screen sizes
 */
export const MobileResponsiveCard: React.FC<MobileResponsiveCardProps> = ({
  title,
  description,
  icon,
  children,
  variant = "default",
  isClickable = false,
  onClick,
  delay = 0,
  className,
}) => {
  const variantStyles = {
    default: "luxury-card border-0",
    primary:
      "luxury-card border-0 bg-gradient-to-br from-primary/5 to-primary/2",
    secondary:
      "luxury-card border-0 bg-gradient-to-br from-secondary to-secondary/50",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={isClickable ? { scale: 1.02, y: -5 } : {}}
      whileTap={isClickable ? { scale: 0.98 } : {}}
      className="w-full"
    >
      <Card
        className={cn(
          variantStyles[variant],
          "hover:shadow-lg transition-all duration-300 cursor-pointer",
          isClickable && "hover:ring-2 hover:ring-primary/20",
          className,
        )}
        onClick={isClickable ? onClick : undefined}
        role={isClickable ? "button" : undefined}
        tabIndex={isClickable ? 0 : undefined}
      >
        <CardHeader className="p-3 sm:p-4 md:p-6 space-y-1 sm:space-y-2">
          <div className="flex items-start justify-between gap-2 sm:gap-4">
            <div className="flex-1 min-w-0">
              <CardTitle className="font-heading text-base sm:text-lg line-clamp-2 velvet-text">
                {title}
              </CardTitle>
              {description && (
                <CardDescription className="font-body text-xs sm:text-sm mt-1">
                  {description}
                </CardDescription>
              )}
            </div>
            {icon && (
              <div className="flex-shrink-0 text-2xl sm:text-3xl">{icon}</div>
            )}
          </div>
        </CardHeader>
        <CardContent className="p-3 sm:p-4 md:p-6 pt-0 sm:pt-0 md:pt-0">
          {children}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default MobileResponsiveCard;
