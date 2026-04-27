'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Star, MapPin, Clock, Phone, Mail, Users, 
  Heart, Share2, Navigation, ChevronRight, Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { QueueStatusBadge } from '@/components/queue-status-badge';
import type { Business, Service } from '@/lib/types';
import { categoryLabels } from '@/lib/types';
import Image from 'next/image';

interface BusinessDetailScreenProps {
  business: Business;
  onBack: () => void;
  onSchedule: (service: Service) => void;
}

export function BusinessDetailScreen({ business, onBack, onSchedule }: BusinessDetailScreenProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <div className="flex min-h-screen flex-col pb-24">
      {/* Hero Image */}
      <div className="relative h-56">
        <Image
          src={business.image}
          alt={business.name}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        {/* Top Actions */}
        <div className="absolute left-4 right-4 top-safe-area-top flex items-center justify-between pt-4">
          <Button
            variant="secondary"
            size="icon"
            onClick={onBack}
            className="h-10 w-10 rounded-full bg-card/90 backdrop-blur-sm"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="icon"
              onClick={() => setIsFavorite(!isFavorite)}
              className="h-10 w-10 rounded-full bg-card/90 backdrop-blur-sm"
            >
              <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              className="h-10 w-10 rounded-full bg-card/90 backdrop-blur-sm"
            >
              <Share2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="-mt-6 flex flex-1 flex-col rounded-t-3xl bg-background px-4 pt-6">
        {/* Header Info */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <span className="text-sm font-medium text-primary">
              {categoryLabels[business.category]}
            </span>
            <h1 className="mt-1 text-2xl font-bold text-foreground">{business.name}</h1>
            <div className="mt-2 flex items-center gap-3">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="font-semibold text-foreground">{business.rating}</span>
                <span className="text-sm text-muted-foreground">({business.totalReviews} avaliações)</span>
              </div>
            </div>
          </div>
          <QueueStatusBadge 
            status={business.currentQueue.status} 
            peopleWaiting={business.currentQueue.peopleWaiting}
          />
        </div>

        {/* Live Queue Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mt-6 overflow-hidden border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <div className="p-4">
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <span className="font-semibold text-foreground">Fila ao vivo</span>
                <span className="ml-auto text-xs text-muted-foreground">
                  Atualizado agora
                </span>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-3xl font-bold text-foreground">
                    {business.currentQueue.peopleWaiting}
                  </p>
                  <p className="text-xs text-muted-foreground">Na fila</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-foreground">
                    ~{business.currentQueue.estimatedWaitTime}
                  </p>
                  <p className="text-xs text-muted-foreground">Min. espera</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">
                    {business.currentQueue.currentTicket}
                  </p>
                  <p className="text-xs text-muted-foreground">Senha atual</p>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6"
        >
          <h2 className="mb-2 font-semibold text-foreground">Sobre</h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {business.description}
          </p>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6"
        >
          <h2 className="mb-3 font-semibold text-foreground">Informações</h2>
          <div className="space-y-3">
            <button className="flex w-full items-center gap-3 rounded-xl bg-secondary/50 p-3 text-left transition-colors hover:bg-secondary">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{business.address}</p>
                <p className="text-xs text-muted-foreground">{business.distance}</p>
              </div>
              <Navigation className="h-5 w-5 text-primary" />
            </button>

            <div className="flex gap-3">
              <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-secondary/50 p-3 transition-colors hover:bg-secondary">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-foreground">Ligar</span>
              </button>
              <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-secondary/50 p-3 transition-colors hover:bg-secondary">
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-foreground">E-mail</span>
              </button>
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-secondary/50 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Horário de Funcionamento</p>
                {business.openingHours.map((hours, index) => (
                  <p key={index} className="text-xs text-muted-foreground">
                    {hours.day}: {hours.open} - {hours.close}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6"
        >
          <h2 className="mb-3 font-semibold text-foreground">Serviços</h2>
          <div className="space-y-2">
            {business.services.map((service) => (
              <Card 
                key={service.id}
                className={`cursor-pointer border-2 transition-all duration-200 ${
                  selectedService?.id === service.id 
                    ? 'border-primary bg-primary/5' 
                    : 'border-transparent hover:border-border'
                }`}
                onClick={() => setSelectedService(service)}
              >
                <div className="flex items-center justify-between p-4">
                  <div>
                    <p className="font-medium text-foreground">{service.name}</p>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                    <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{service.duration} min</span>
                      {service.price && (
                        <>
                          <span>•</span>
                          <span className="font-medium text-foreground">
                            R$ {service.price.toFixed(2)}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <ChevronRight className={`h-5 w-5 transition-colors ${
                    selectedService?.id === service.id ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                </div>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Spacer */}
        <div className="flex-1" />
      </div>

      {/* Fixed Bottom CTA */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-0 left-0 right-0 border-t border-border bg-card/95 px-4 py-4 backdrop-blur-lg safe-area-pb"
          >
            <div className="mx-auto max-w-md">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Serviço selecionado:</span>
                <span className="font-medium text-foreground">{selectedService.name}</span>
              </div>
              <Button 
                onClick={() => onSchedule(selectedService)}
                className="w-full gap-2 bg-gradient-to-r from-primary to-accent py-6 text-lg font-semibold shadow-lg shadow-primary/25"
              >
                <Calendar className="h-5 w-5" />
                Agendar Atendimento
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
