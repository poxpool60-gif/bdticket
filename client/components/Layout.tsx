import React from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useLocation, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Plane,
  LayoutDashboard,
  Globe,
  Ticket,
  Package,
  ShoppingCart,
  Settings,
  BarChart3,
  LogOut,
  User,
  Menu,
  X,
  MapPin,
} from "lucide-react";
import { Button } from "./ui/button";
import { NotificationCenter } from "./NotificationCenter";
import { OnlineStatusIndicator } from "./OnlineStatusIndicator";
import { useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  permission?: string;
}

export default function Layout({ children }: LayoutProps) {
  const { user, logout, hasPermission } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const navigationItems: NavItem[] = [
    {
      path: "/dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard className="h-4 w-4" />,
    },
    {
      path: "/countries",
      label: "Countries",
      icon: <Globe className="h-4 w-4" />,
    },
    {
      path: "/tickets",
      label: "Tickets",
      icon: <Ticket className="h-4 w-4" />,
    },
    {
      path: "/bookings",
      label: "Bookings",
      icon: <Package className="h-4 w-4" />,
    },
    {
      path: "/umrah",
      label: "Umrah Management",
      icon: <MapPin className="h-4 w-4" />,
    },
    {
      path: "/admin/buying",
      label: "Buy Tickets",
      icon: <ShoppingCart className="h-4 w-4" />,
      permission: "create_batches",
    },
    {
      path: "/reports",
      label: "Reports",
      icon: <BarChart3 className="h-4 w-4" />,
      permission: "view_profit",
    },
    {
      path: "/settings",
      label: "Settings",
      icon: <Settings className="h-4 w-4" />,
    },
  ];

  const visibleNavItems = navigationItems.filter(
    (item) => !item.permission || hasPermission(item.permission),
  );

  const handleLogout = () => {
    logout();
  };

  const NavLink = ({ item }: { item: NavItem }) => {
    const isActive = location.pathname === item.path;

    return (
      <Link
        to={item.path}
        className={`flex items-center space-x-3 px-3 py-2 rounded-lg font-body font-medium transition-all duration-300 transform hover:scale-105 ${
          isActive
            ? "velvet-button text-primary-foreground shadow-lg"
            : "text-foreground hover:bg-gradient-to-r hover:from-cream-200 hover:to-cream-300 hover:shadow-md"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        {item.icon}
        <span>{item.label}</span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-luxury-pearl to-cream-100">
      <OnlineStatusIndicator />
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 luxury-card shadow-lg border-b border-border/30 backdrop-blur-md bg-gradient-to-r from-card to-cream-100">
        <div className="flex items-center justify-between px-3 sm:px-4 py-2 sm:py-3 safe-area-top">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-cream-200/50 transition-all duration-200 flex-shrink-0 touch-target"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            <Link
              to="/dashboard"
              className="flex items-center space-x-2 min-w-0 flex-shrink-0"
            >
              <div className="p-2 bg-gradient-to-br from-luxury-gold to-luxury-bronze rounded-lg animate-glow flex-shrink-0">
                <Plane className="h-4 sm:h-5 w-4 sm:w-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="font-heading font-bold text-base sm:text-lg velvet-text whitespace-nowrap">
                  BD TicketPro
                </h1>
              </div>
            </Link>
          </div>

          {/* User Profile and Actions */}
          <div className="flex items-center space-x-2 sm:space-x-4 flex-shrink-0">
            <NotificationCenter />

            <div className="hidden sm:flex items-center space-x-2 animate-luxury-fade">
              <div className="p-2 bg-gradient-to-br from-cream-200 to-cream-300 rounded-full flex-shrink-0">
                <User className="h-3 sm:h-4 w-3 sm:w-4 text-foreground/70" />
              </div>
              <div className="text-right hidden lg:block">
                <p className="font-body font-medium text-xs sm:text-sm text-foreground truncate">
                  {user.name}
                </p>
                <p className="font-body text-xs text-foreground/60 capitalize truncate">
                  {user.role}
                </p>
              </div>
            </div>

            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="font-body hover:scale-105 transform transition-all duration-200 border-border/50 text-xs sm:text-sm touch-target"
            >
              <LogOut className="h-3 sm:h-4 w-3 sm:w-4 mr-1 sm:mr-2" />
              <span className="hidden xs:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar */}
        <aside className="hidden md:flex md:flex-col w-48 lg:w-56 xl:w-64 luxury-card shadow-lg border-r border-border/30 h-[calc(100vh-73px)] backdrop-blur-md overflow-y-auto scrollbar-hide will-change-transform">
          <nav className="flex-1 p-2 lg:p-3 space-y-0.5">
            {visibleNavItems.map((item) => (
              <NavLink key={item.path} item={item} />
            ))}
          </nav>

          {/* User info at bottom */}
          <div className="p-2 lg:p-3 border-t border-border/30 bg-gradient-to-r from-cream-100 to-cream-200 flex-shrink-0 safe-area-bottom">
            <div className="flex items-center space-x-2 lg:space-x-3 animate-velvet-slide">
              <div className="p-1.5 bg-gradient-to-br from-luxury-gold/20 to-luxury-bronze/20 rounded-full flex-shrink-0">
                <User className="h-3 lg:h-4 w-3 lg:w-4 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-body font-medium text-xs lg:text-sm text-foreground truncate">
                  {user.name}
                </p>
                <p className="font-body text-xs text-foreground/60 capitalize truncate">
                  {user.role}
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="w-64 sm:w-72 luxury-card h-full shadow-2xl backdrop-blur-md flex flex-col safe-area-bottom will-change-transform"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-3 sm:p-4 border-b border-border/30 flex-shrink-0 safe-area-top">
                <div className="flex items-center space-x-2">
                  <div className="p-2 bg-gradient-to-br from-luxury-gold to-luxury-bronze rounded-lg animate-glow flex-shrink-0">
                    <Plane className="h-5 w-5 text-white" />
                  </div>
                  <h1 className="font-heading font-bold text-lg velvet-text truncate">
                    BD TicketPro
                  </h1>
                </div>
              </div>

              <nav className="flex-1 p-2 sm:p-3 space-y-1 overflow-y-auto -webkit-overflow-scrolling: touch">
                {visibleNavItems.map((item) => (
                  <NavLink key={item.path} item={item} />
                ))}
              </nav>

              <div className="p-3 sm:p-4 border-t border-border/30 bg-gradient-to-r from-cream-100 to-cream-200 flex-shrink-0 safe-area-bottom">
                <div className="flex items-center space-x-2 sm:space-x-3 animate-velvet-slide">
                  <div className="p-2 bg-gradient-to-br from-luxury-gold/20 to-luxury-bronze/20 rounded-full flex-shrink-0">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-body font-medium text-sm text-foreground truncate">
                      {user.name}
                    </p>
                    <p className="font-body text-xs text-foreground/60 capitalize truncate">
                      {user.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-3 sm:p-4 md:p-5 lg:p-6 overflow-auto bg-gradient-to-br from-transparent to-cream-50/30 will-change-scroll safe-area-bottom safe-area-right">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            style={{ transformOrigin: "top" }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
