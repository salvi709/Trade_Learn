import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Compass,
  BookOpen,
  TrendingUp,
  FileText,
  Newspaper,
  Bot,
} from 'lucide-react';
import { cn } from '../../lib/utils';

export interface BottomNavItem {
  id: string;
  label: string;
  shortLabel?: string;
  icon: React.ComponentType<{
    className?: string;
    size?: number;
    strokeWidth?: number;
  }>;
}

export const SHARE_MARKET_BOTTOM_NAV_ITEMS: BottomNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', shortLabel: 'Home', icon: Compass },
  { id: 'roadmap', label: 'Learn', shortLabel: 'Learn', icon: BookOpen },
  { id: 'paper_trading', label: 'Paper Lab', shortLabel: 'Trade', icon: TrendingUp },
  { id: 'journal', label: 'Journal', shortLabel: 'Journal', icon: FileText },
  { id: 'market_news', label: 'Market News', shortLabel: 'News', icon: Newspaper },
  { id: 'mentor', label: 'AI Mentor', shortLabel: 'Mentor', icon: Bot },
];

const PREMIUM_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface BottomNavBarProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  items?: BottomNavItem[];
  isSidebarCollapsed?: boolean;
  hidden?: boolean;
  className?: string;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  onSelectTab,
  items = SHARE_MARKET_BOTTOM_NAV_ITEMS,
  isSidebarCollapsed = false,
  hidden = false,
  className,
}) => {
  const shouldReduceMotion = useReducedMotion();

  // Map sub-routes (like lesson_viewer) back to their primary curriculum tab
  const effectiveActiveTab = activeTab === 'lesson_viewer' ? 'roadmap' : activeTab;

  return (
    <AnimatePresence>
      {!hidden && (
        <div
          className={cn(
            'fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] md:bottom-5 z-30 pointer-events-none flex justify-center px-2 sm:px-4 transition-[left] duration-300 ease-in-out',
            isSidebarCollapsed ? 'md:left-20' : 'md:left-68 lg:left-72'
          )}
        >
          <motion.nav
            initial={shouldReduceMotion ? false : { y: 18, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { y: 16, opacity: 0, scale: 0.96 }}
            transition={
              shouldReduceMotion
                ? { duration: 0.12 }
                : { duration: 0.24, ease: PREMIUM_EASE }
            }
            role="navigation"
            aria-label="Quick Navigation"
            className={cn(
              'pointer-events-auto inline-flex items-center gap-0.5 sm:gap-1 p-1.5 rounded-full max-w-[calc(100vw-1rem)]',
              'bg-white/95 dark:bg-[#0A0F0D]/95 backdrop-blur-md',
              'border border-slate-200/90 dark:border-white/12',
              'shadow-[0_10px_28px_-6px_rgba(15,23,42,0.14),0_2px_8px_-2px_rgba(13,104,71,0.08)]',
              'dark:shadow-[0_14px_34px_-4px_rgba(0,0,0,0.92),0_0_20px_-6px_rgba(16,185,129,0.16)]',
              className
            )}
          >
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = effectiveActiveTab === item.id;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  title={item.label}
                  className={cn(
                    'group relative flex items-center justify-center h-10 min-w-[40px] sm:min-w-[44px] rounded-full transition-colors duration-200 cursor-pointer select-none',
                    isActive
                      ? 'bg-[#0D6847] text-white px-3 sm:px-3.5 shadow-xs'
                      : 'bg-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/90 dark:hover:bg-white/[0.08] px-2.5 sm:px-3'
                  )}
                >
                  <Icon
                    size={19}
                    strokeWidth={isActive ? 2.25 : 2}
                    aria-hidden="true"
                    className={cn(
                      'shrink-0 transition-transform duration-200',
                      !isActive && 'group-hover:-translate-y-0.5'
                    )}
                  />

                  <motion.div
                    initial={false}
                    animate={{
                      width: isActive ? 'auto' : 0,
                      opacity: isActive ? 1 : 0,
                    }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : {
                            width: { duration: 0.22, ease: PREMIUM_EASE },
                            opacity: { duration: 0.16 },
                          }
                    }
                    className="overflow-hidden flex items-center"
                  >
                    <span className="pl-1.5 pr-0.5 text-xs font-semibold whitespace-nowrap tracking-tight leading-none">
                      <span className="sm:hidden">{item.shortLabel || item.label}</span>
                      <span className="hidden sm:inline">{item.label}</span>
                    </span>
                  </motion.div>

                  {/* Restrained Desktop Hover Tooltip for Inactive Destinations (Zero Layout Shift) */}
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="hidden md:block absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-medium whitespace-nowrap shadow-md border border-slate-800 dark:border-white/10 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 pointer-events-none"
                    >
                      {item.label}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BottomNavBar;
