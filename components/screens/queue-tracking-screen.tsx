'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, Users, MapPin, Phone, QrCode, Bell, X, 
  CheckCircle2, AlertCircle, ChevronRight, Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Appointment } from '@/lib/types';
import { mockAppointments, priorityLabels } from '@/lib/types';
import { format, isToday, isTomorrow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import Image from 'next/image';

interface QueueTrackingScreenProps {
  onSelectAppointment?: (appointment: Appointment) => void;
}

export function QueueTrackingScreen({ onSelectAppointment }: QueueTrackingScreenProps) {
  const [activeAppointment, setActiveAppointment] = useState<Appointment | null>(
    mockAppointments.find(a => a.status === 'waiting') || null
  );
  const [showQRCode, setShowQRCode] = useState(false);
  const [queuePosition, setQueuePosition] = useState(activeAppointment?.queuePosition || 5);

  // Simulate real-time queue updates
  useEffect(() => {
    if (!activeAppointment || activeAppointment.status !== 'waiting') return;

    const interval = setInterval(() => {
      setQueuePosition((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 1;
        }
        return prev - 1;
      });
    }, 15000); // Update every 15 seconds for demo

    return () => clearInterval(interval);
  }, [activeAppointment]);

  const scheduledAppointments = mockAppointments.filter(a => a.status === 'scheduled');

  const formatAppointmentDate = (date: Date) => {
    if (isToday(date)) return 'Hoje';
    if (isTomorrow(date)) return 'Amanhã';
    return format(date, "EEE, d 'de' MMM", { locale: ptBR });
  };

  return (
    <div className="flex min-h-screen flex-col pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/50 bg-card/95 px-4 pb-4 pt-safe-area-top backdrop-blur-lg">
        <div className="pt-4">
          <h1 className="text-2xl font-bold text-foreground">Minha Fila</h1>
          <p className="text-sm text-muted-foreground">Acompanhe seus agendamentos</p>
        </div>
      </header>

      <div className="flex-1 px-4 pt-6">
        {/* Active Queue */}
        {activeAppointment && activeAppointment.status === 'waiting' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-foreground">Atendimento ativo</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowQRCode(true)}
                className="gap-1 text-primary"
              >
                <QrCode className="h-4 w-4" />
                QR Code
              </Button>
            </div>

            <Card className="overflow-hidden border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="p-4">
                {/* Business Info */}
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-xl">
                    <Image
                      src={activeAppointment.businessImage}
                      alt={activeAppointment.businessName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{activeAppointment.businessName}</p>
                    <p className="text-sm text-muted-foreground">{activeAppointment.serviceName}</p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-3xl font-bold text-primary">#{queuePosition}</span>
                    <span className="text-xs text-muted-foreground">na fila</span>
                  </div>
                </div>

                {/* Queue Progress */}
                <div className="mt-4">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progresso da fila</span>
                    <span className="font-medium text-foreground">
                      ~{queuePosition * 3} min restantes
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                      initial={{ width: '10%' }}
                      animate={{ width: `${Math.max(10, 100 - queuePosition * 10)}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* Ticket Info */}
                <div className="mt-4 grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-card/80 p-3 text-center backdrop-blur-sm">
                    <p className="text-2xl font-bold text-primary">{activeAppointment.ticketNumber}</p>
                    <p className="text-xs text-muted-foreground">Sua senha</p>
                  </div>
                  <div className="rounded-xl bg-card/80 p-3 text-center backdrop-blur-sm">
                    <p className="text-2xl font-bold text-foreground">{activeAppointment.time}</p>
                    <p className="text-xs text-muted-foreground">Agendado</p>
                  </div>
                  <div className="rounded-xl bg-card/80 p-3 text-center backdrop-blur-sm">
                    <p className="text-2xl font-bold text-foreground">{activeAppointment.numberOfPeople}</p>
                    <p className="text-xs text-muted-foreground">Pessoas</p>
                  </div>
                </div>

                {/* Priority Badge */}
                {activeAppointment.priority !== 'normal' && (
                  <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-amber-500/10 p-2 text-amber-600">
                    <AlertCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">
                      Atendimento {priorityLabels[activeAppointment.priority]}
                    </span>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-4 flex gap-2">
                  <Button variant="secondary" className="flex-1 gap-2">
                    <MapPin className="h-4 w-4" />
                    Como chegar
                  </Button>
                  <Button variant="secondary" className="flex-1 gap-2">
                    <Phone className="h-4 w-4" />
                    Ligar
                  </Button>
                </div>
              </div>

              {/* Notification Banner */}
              <div className="flex items-center gap-3 border-t border-border/50 bg-card/50 px-4 py-3">
                <Bell className="h-5 w-5 text-primary" />
                <p className="flex-1 text-sm text-muted-foreground">
                  Você será notificado quando for sua vez
                </p>
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              </div>
            </Card>
          </motion.div>
        )}

        {/* No Active Appointment */}
        {!activeAppointment && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
              <Clock className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-foreground">
              Nenhum atendimento ativo
            </h3>
            <p className="text-sm text-muted-foreground">
              Você não está em nenhuma fila no momento
            </p>
          </motion.div>
        )}

        {/* Scheduled Appointments */}
        {scheduledAppointments.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8"
          >
            <h2 className="mb-4 font-semibold text-foreground">Próximos agendamentos</h2>
            <div className="space-y-3">
              {scheduledAppointments.map((appointment, index) => (
                <motion.div
                  key={appointment.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Card 
                    className="cursor-pointer transition-all hover:border-primary/30 hover:shadow-md"
                    onClick={() => onSelectAppointment?.(appointment)}
                  >
                    <div className="flex items-center gap-4 p-4">
                      <div className="relative h-14 w-14 overflow-hidden rounded-xl">
                        <Image
                          src={appointment.businessImage}
                          alt={appointment.businessName}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{appointment.businessName}</p>
                        <p className="text-sm text-muted-foreground">{appointment.serviceName}</p>
                        <div className="mt-1 flex items-center gap-2 text-xs">
                          <Calendar className="h-3 w-3 text-primary" />
                          <span className="font-medium text-primary">
                            {formatAppointmentDate(appointment.date)} às {appointment.time}
                          </span>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Empty State for Scheduled */}
        {scheduledAppointments.length === 0 && !activeAppointment && (
          <div className="mt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Você não possui agendamentos futuros
            </p>
            <Button variant="link" className="mt-2 text-primary">
              Buscar estabelecimentos
            </Button>
          </div>
        )}
      </div>

      {/* QR Code Modal */}
      <AnimatePresence>
        {showQRCode && activeAppointment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
            onClick={() => setShowQRCode(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative mx-4 w-full max-w-sm rounded-3xl bg-card p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowQRCode(false)}
                className="absolute right-2 top-2"
              >
                <X className="h-5 w-5" />
              </Button>

              <div className="text-center">
                <h3 className="mb-2 text-xl font-bold text-foreground">Check-in no local</h3>
                <p className="mb-6 text-sm text-muted-foreground">
                  Apresente este QR Code ao chegar
                </p>

                {/* QR Code Placeholder */}
                <div className="mx-auto mb-6 flex h-48 w-48 items-center justify-center rounded-2xl bg-foreground p-4">
                  <div className="grid h-full w-full grid-cols-5 gap-1">
                    {Array.from({ length: 25 }).map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-sm ${
                          Math.random() > 0.3 ? 'bg-background' : 'bg-foreground'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-muted p-4">
                  <p className="text-sm text-muted-foreground">Senha</p>
                  <p className="text-3xl font-bold text-primary">{activeAppointment.ticketNumber}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
