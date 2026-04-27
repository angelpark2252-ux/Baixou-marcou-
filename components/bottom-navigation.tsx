'use client';

import { cn } from '@/lib/utils';
import { Home, Search, Clock, User, Building2 } from 'lucide-react';

type TabKey = 'home' | 'search' | 'queue' | 'profile' | 'admin';

interface BottomNavigationProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
  isAdmin?: boolean;
}

const tabs: { key: TabKey; label: string; icon: typeof Home }[] = [
  { key: 'home', label: 'Início', icon: Home },
  { key: 'search', label: 'Buscar', icon: Search },
  { key: 'queue', label: 'Fila', icon: Clock },
  { key: 'profile', label: 'Perfil', icon: User },
];

const adminTab = { key: 'admin' as TabKey, label: 'Admin', icon: Building2 };

export function BottomNavigation({ activeTab, onTabChange, isAdmin = false }: BottomNavigationProps) {
  const displayTabs = isAdmin ? [...tabs, adminTab] : tabs;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-lg safe-area-pb">
      <div className="mx-auto flex max-w-md items-center justify-around">
        {displayTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          
          return (
            <button
              key={tab.key}
              onClick={() => onTabChange(tab.key)}
              className={cn(
                'flex flex-1 flex-col items-center gap-1 py-3 transition-all duration-200',
                isActive 
                  ? 'text-primary' 
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <div className="relative">
                <Icon 
                  className={cn(
                    'h-6 w-6 transition-transform duration-200',
                    isActive && 'scale-110'
                  )} 
                  strokeWidth={isActive ? 2.5 : 2}
                />
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
                )}
              </div>
              <span className={cn(
                'text-xs font-medium transition-all duration-200',
                isActive && 'font-semibold'
              )}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
