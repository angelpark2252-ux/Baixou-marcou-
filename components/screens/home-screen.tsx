'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Bell, Sparkles, Download, Smartphone } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { BusinessCard } from '@/components/business-card';
import { mockBusinesses, mockAppointments, categoryLabels, type BusinessCategory, type Business } from '@/lib/types';

const categories: { key: BusinessCategory | 'all'; label: string; icon: string }[] = [
  { key: 'all', label: 'Todos', icon: '🏪' },
  { key: 'health', label: 'Saúde', icon: '🏥' },
  { key: 'beauty', label: 'Beleza', icon: '💇' },
  { key: 'restaurant', label: 'Restaurante', icon: '🍽️' },
  { key: 'government', label: 'Público', icon: '🏛️' },
  { key: 'bank', label: 'Banco', icon: '🏦' },
];

interface HomeScreenProps {
  onSelectBusiness: (business: Business) => void;
  onNavigateToQueue: () => void;
}

export function HomeScreen({ onSelectBusiness, onNavigateToQueue }: HomeScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<BusinessCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBusinesses = mockBusinesses.filter((business) => {
    const matchesCategory = selectedCategory === 'all' || business.category === selectedCategory;
    const matchesSearch = business.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      business.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeAppointment = mockAppointments.find(a => a.status === 'waiting');

  return (
    <div className="flex flex-col pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/50 bg-card/95 px-4 pb-4 pt-safe-area-top backdrop-blur-lg">
        <div className="flex items-center justify-between pt-4">
          <div>
            <p className="text-sm text-muted-foreground">Olá, Angela!</p>
            <h1 className="flex items-center gap-2 text-2xl font-bold text-foreground">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Baixou Marcou
              </span>
              <Sparkles className="h-5 w-5 text-primary" />
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-primary" />
            </Button>
            <Button variant="ghost" size="icon">
              <MapPin className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar estabelecimento..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-secondary/50 pl-10"
          />
        </div>
      </header>

      {/* Active Appointment Banner */}
      {activeAppointment && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mt-4"
        >
          <button
            onClick={onNavigateToQueue}
            className="w-full rounded-2xl bg-gradient-to-r from-primary to-accent p-4 text-left text-primary-foreground shadow-lg shadow-primary/25 transition-transform active:scale-[0.98]"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium opacity-80">Você está na fila</p>
                <p className="text-lg font-bold">{activeAppointment.businessName}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">#{activeAppointment.queuePosition}</p>
                <p className="text-xs opacity-80">~{activeAppointment.estimatedTime} min</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <div className="flex-1 rounded-full bg-primary-foreground/20">
                <div 
                  className="h-1.5 rounded-full bg-primary-foreground transition-all duration-500"
                  style={{ width: `${100 - (activeAppointment.queuePosition || 1) * 10}%` }}
                />
              </div>
              <span className="text-xs font-medium">Senha: {activeAppointment.ticketNumber}</span>
            </div>
          </button>
        </motion.div>
      )}

      {/* Categories */}
      <section className="mt-6 px-4">
        <h2 className="mb-3 text-lg font-semibold text-foreground">Categorias</h2>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.key}
              onClick={() => setSelectedCategory(category.key)}
              className={`flex flex-shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                selectedCategory === category.key
                  ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              <span>{category.icon}</span>
              <span>{category.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Nearby Businesses */}
      <section className="mt-6 px-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Próximos a você</h2>
          <button className="text-sm font-medium text-primary">Ver todos</button>
        </div>
        <div className="flex flex-col gap-3">
          {filteredBusinesses.map((business, index) => (
            <BusinessCard
              key={business.id}
              business={business}
              onClick={() => onSelectBusiness(business)}
              index={index}
            />
          ))}
        </div>
        {filteredBusinesses.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-4 rounded-full bg-muted p-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-lg font-medium text-foreground">Nenhum resultado</p>
            <p className="text-sm text-muted-foreground">
              Tente buscar por outro termo ou categoria
            </p>
          </div>
        )}
      </section>

      {/* Download App Banner */}
      <section className="mx-4 mt-8 mb-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-accent p-5 text-primary-foreground shadow-xl shadow-primary/30"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
              <Smartphone className="h-7 w-7" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold">Baixe o App</h3>
              <p className="text-sm opacity-90">
                Tenha o Baixou Marcou sempre com você
              </p>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <a
              href="https://play.google.com/store/apps/details?id=com.baixoumarcou"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white/20 px-4 py-3 font-medium backdrop-blur transition-all hover:bg-white/30 active:scale-[0.98]"
            >
              <Download className="h-4 w-4" />
              <span>Google Play</span>
            </a>
            <a
              href="https://apps.apple.com/app/baixou-marcou/id123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white/20 px-4 py-3 font-medium backdrop-blur transition-all hover:bg-white/30 active:scale-[0.98]"
            >
              <Download className="h-4 w-4" />
              <span>App Store</span>
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
