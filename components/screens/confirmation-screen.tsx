'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Calendar, Clock, MapPin, Users, Share2, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Appointment, Business } from '@/lib/types';
import { priorityLabels } from '@/lib/types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import Image from 'next/image';

interface ConfirmationScreenProps {
  appointment: Partial<Appointment>;
  business: Business;
  onDone: () => void;
  onViewQueue: () => void;
}

export function ConfirmationScreen({ appointment, business, onDone, onViewQueue }: ConfirmationScreenProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background pb-24">
      {/* Success Animation */}
      <div className="flex flex-col items-center justify-center px-4 pt-safe-area-top">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ 
            type: 'spring', 
            stiffness: 200, 
            damping: 15,
            delay: 0.2 
          }}
          className="relative mt-12"
        >
          <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-xl shadow-emerald-500/30">
            <CheckCircle2 className="h-16 w-16 text-white" />
          </div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
          >
            <span className="text-lg">🎉</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 text-center"
        >
          <h1 className="text-2xl font-bold text-foreground">Agendamento Confirmado!</h1>
          <p className="mt-2 text-muted-foreground">
            Você receberá uma notificação antes do horário
          </p>
        </motion.div>
      </div>

      {/* Appointment Details */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 px-4"
      >
        <Card className="overflow-hidden">
          {/* Header with Business */}
          <div className="relative h-24 bg-gradient-to-r from-primary to-accent">
            <div className="absolute inset-0 flex items-center gap-4 px-4">
              <div className="relative h-16 w-16 overflow-hidden rounded-xl border-2 border-white/20 bg-card">
                <Image
                  src={business.image}
                  alt={business.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-primary-foreground">{business.name}</p>
                <p className="text-sm text-primary-foreground/80">{appointment.serviceName}</p>
              </div>
            </div>
          </div>

          {/* Ticket Number */}
          <div className="-mt-4 flex justify-center">
            <div className="rounded-full bg-card px-6 py-2 shadow-lg">
              <p className="text-center text-xs text-muted-foreground">Sua senha</p>
              <p className="text-center text-2xl font-bold text-primary">{appointment.ticketNumber}</p>
            </div>
          </div>

          {/* Details */}
          <div className="p-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Data</p>
                  <p className="font-medium text-foreground">
                    {appointment.date && format(appointment.date, "EEEE, d 'de' MMMM 'de' yyyy", { locale: ptBR })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Horário</p>
                  <p className="font-medium text-foreground">{appointment.time}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Local</p>
                  <p className="font-medium text-foreground">{business.address}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Detalhes</p>
                  <p className="font-medium text-foreground">
                    {appointment.numberOfPeople} pessoa(s) • {priorityLabels[appointment.priority || 'normal']}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 border-t border-border p-4">
            <Button variant="secondary" className="flex-1 gap-2">
              <Share2 className="h-4 w-4" />
              Compartilhar
            </Button>
            <Button variant="secondary" className="flex-1 gap-2">
              <Download className="h-4 w-4" />
              Salvar
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Bottom Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-auto px-4 pt-6"
      >
        <Button
          onClick={onViewQueue}
          className="mb-3 w-full gap-2 bg-gradient-to-r from-primary to-accent py-6 font-semibold shadow-lg shadow-primary/25"
        >
          Ver minha fila
        </Button>
        <Button
          variant="ghost"
          onClick={onDone}
          className="w-full"
        >
          Voltar ao início
        </Button>
      </motion.div>
    </div>
  );
}
