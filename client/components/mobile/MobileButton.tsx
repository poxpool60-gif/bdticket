import React from "react";
import { Button } from "../ui/button";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MobileButtonProps
  extends React.ComponentPropsWithoutRef<typeof Button> {
  /** Full width on mobile, auto on larger screens */
  fullWidthMobile?: boolean;
  /** Show loading state */
  isLoading?: boolean;
  /** Haptic feedback on tap (requires mobile support) */
  enableHaptic?: boolean;
  /** Icon to display with text */
  icon?: React.ReactNode;
  /** Icon position */
  iconPosition?: "left" | "right";
}

/**
 * Mobile-optimized button component
 * - 44×44px minimum touch target
 * - Full-width on mobile by default
 * - Haptic feedback support
 * - Reduced motion support
 */
export const MobileButton = React.forwardRef<
  HTMLButtonElement,
  MobileButtonProps
>(
  (
    {
      children,
      fullWidthMobile = true,
      isLoading = false,
      enableHaptic = true,
      icon,
      iconPosition = "left",
      disabled,
      className,
      onClick,
      ...props
    },
    ref,
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      // Haptic feedback if enabled and supported
      if (enableHaptic && navigator.vibrate && !disabled && !isLoading) {
        navigator.vibrate(10);
      }

      onClick?.(e);
    };

    return (
      <motion.div
        whileTap={!disabled && !isLoading ? { scale: 0.96 } : {}}
        transition={{ duration: 0.1 }}
      >
        <Button
          ref={ref}
          disabled={disabled || isLoading}
          onClick={handleClick}
          className={cn(
            "touch-target transition-all duration-200",
            fullWidthMobile && "w-full sm:w-auto",
            "flex items-center justify-center gap-2",
            className,
          )}
          {...props}
        >
          {icon && iconPosition === "left" && (
            <span className="flex-shrink-0 h-4 w-4 sm:h-5 sm:w-5">{icon}</span>
          )}

          {isLoading ? (
            <span className="inline-flex items-center gap-2">
              <span className="inline-block w-4 h-4 border-2 border-current border-r-transparent rounded-full animate-spin" />
              <span className="hidden sm:inline">Loading...</span>
            </span>
          ) : (
            children
          )}

          {icon && iconPosition === "right" && (
            <span className="flex-shrink-0 h-4 w-4 sm:h-5 sm:w-5">{icon}</span>
          )}
        </Button>
      </motion.div>
    );
  },
);

MobileButton.displayName = "MobileButton";

export default MobileButton;
