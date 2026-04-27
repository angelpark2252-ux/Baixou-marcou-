'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Calendar, Clock, Users, ChevronLeft, ChevronRight,
  Check, AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Business, Service, PriorityType, Appointment } from '@/lib/types';
import { priorityLabels } from '@/lib/types';
import { format, addDays, isSameDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface SchedulingScreenProps {
  business: Business;
  service: Service;
  onBack: () => void;
  onConfirm: (appointment: Partial<Appointment>) => void;
}

const timeSlots = [
  { time: '08:00', available: true },
  { time: '08:30', available: true },
  { time: '09:00', available: false },
  { time: '09:30', available: true },
  { time: '10:00', available: true },
  { time: '10:30', available: true },
  { time: '11:00', available: false },
  { time: '11:30', available: true },
  { time: '14:00', available: true },
  { time: '14:30', available: true },
  { time: '15:00', available: false },
  { time: '15:30', available: true },
  { time: '16:00', available: true },
  { time: '16:30', available: true },
  { time: '17:00', available: true },
  { time: '17:30', available: false },
];

const priorities: { key: PriorityType; icon: string }[] = [
  { key: 'normal', icon: '👤' },
  { key: 'elderly', icon: '👴' },
  { key: 'pregnant', icon: '🤰' },
  { key: 'disabled', icon: '♿' },
  { key: 'child', icon: '👶' },
];

export function SchedulingScreen({ business, service, onBack, onConfirm }: SchedulingScreenProps) {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [numberOfPeople, setNumberOfPeople] = useState(1);
  const [priority, setPriority] = useState<PriorityType>('normal');
  const [weekStart, setWeekStart] = useState(new Date());

  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const handleConfirm = () => {
    if (!selectedTime) return;
    
    const ticketNumber = `${business.name.charAt(0).toUpperCase()}${String(Math.floor(Math.random() * 900) + 100)}`;
    
    onConfirm({
      businessId: business.id,
      businessName: business.name,
      businessImage: business.image,
      serviceId: service.id,
      serviceName: service.name,
      date: selectedDate,
      time: selectedTime,
      status: 'scheduled',
      ticketNumber,
      priority,
      numberOfPeople,
      createdAt: new Date(),
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/50 bg-card/95 px-4 pb-4 pt-safe-area-top backdrop-blur-lg">
        <div className="flex items-center gap-3 pt-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            className="h-10 w-10"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold text-foreground">Agendar</h1>
            <p className="text-sm text-muted-foreground">{service.name} • {business.name}</p>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4 flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                s <= step ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>
      </header>

      <div className="flex-1 px-4 pt-6">
        <AnimatePresence mode="wait">
          {/* Step 1: Date & Time */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {/* Calendar Header */}
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">Escolha a data</h2>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setWeekStart(addDays(weekStart, -7))}
                    className="h-8 w-8"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setWeekStart(addDays(weekStart, 7))}
                    className="h-8 w-8"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Week Days */}
              <div className="mb-6 grid grid-cols-7 gap-2">
                {days.map((day) => {
                  const isSelected = isSameDay(day, selectedDate);
                  const isToday = isSameDay(day, new Date());
                  const isPast = day < new Date(new Date().setHours(0, 0, 0, 0));

                  return (
                    <button
                      key={day.toISOString()}
                      onClick={() => !isPast && setSelectedDate(day)}
                      disabled={isPast}
                      className={`flex flex-col items-center rounded-xl py-3 transition-all ${
                        isSelected
                          ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25'
                          : isPast
                          ? 'text-muted-foreground/50'
                          : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                      }`}
                    >
                      <span className="text-xs font-medium">
                        {format(day, 'EEE', { locale: ptBR })}
                      </span>
                      <span className={`text-lg font-bold ${isToday && !isSelected ? 'text-primary' : ''}`}>
                        {format(day, 'd')}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Time Slots */}
              <h2 className="mb-4 text-lg font-semibold text-foreground">Horários disponíveis</h2>
              <div className="grid grid-cols-4 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.time}
                    onClick={() => slot.available && setSelectedTime(slot.time)}
                    disabled={!slot.available}
                    className={`rounded-xl py-3 text-sm font-medium transition-all ${
                      selectedTime === slot.time
                        ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25'
                        : slot.available
                        ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                        : 'bg-muted/50 text-muted-foreground line-through'
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Details */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {/* Number of People */}
              <h2 className="mb-4 text-lg font-semibold text-foreground">Quantidade de pessoas</h2>
              <div className="mb-6 flex items-center justify-center gap-4">
                <Button
                  variant="secondary"
                  size="icon"
                  onClick={() => setNumberOfPeople(Math.max(1, numberOfPeople - 1))}
                  className="h-12 w-12 rounded-full"
                >
                  <span className="text-xl">−</span>
                </Button>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  {numberOfPeople}
                </div>
                <Button
                  variant="secondary"
                  size="icon"
                  onClick={() => setNumberOfPeople(Math.min(10, numberOfPeople + 1))}
                  className="h-12 w-12 rounded-full"
                >
                  <span className="text-xl">+</span>
                </Button>
              </div>

              {/* Priority */}
              <h2 className="mb-4 text-lg font-semibold text-foreground">Prioridade</h2>
              <div className="grid grid-cols-2 gap-2">
                {priorities.map((p) => (
                  <button
                    key={p.key}
                    onClick={() => setPriority(p.key)}
                    className={`flex items-center gap-3 rounded-xl p-4 transition-all ${
                      priority === p.key
                        ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25'
                        : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                    }`}
                  >
                    <span className="text-2xl">{p.icon}</span>
                    <span className="font-medium">{priorityLabels[p.key]}</span>
                  </button>
                ))}
              </div>

              {priority !== 'normal' && (
                <Card className="mt-4 border-amber-500/30 bg-amber-500/5 p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 text-amber-500" />
                    <p className="text-sm text-amber-700 dark:text-amber-300">
                      Atendimento preferencial pode ser solicitado. Apresente documento comprobatório no local.
                    </p>
                  </div>
                </Card>
              )}
            </motion.div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <div className="text-center">
                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  <Check className="h-10 w-10 text-primary" />
                </div>
                <h2 className="mb-2 text-xl font-bold text-foreground">Confirme seu agendamento</h2>
                <p className="text-muted-foreground">Verifique os detalhes antes de confirmar</p>
              </div>

              <Card className="mt-6 p-4">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Calendar className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Data e Horário</p>
                      <p className="font-medium text-foreground">
                        {format(selectedDate, "EEEE, d 'de' MMMM", { locale: ptBR })} às {selectedTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Serviço</p>
                      <p className="font-medium text-foreground">{service.name}</p>
                      <p className="text-sm text-muted-foreground">Duração: {service.duration} min</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Detalhes</p>
                      <p className="font-medium text-foreground">
                        {numberOfPeople} {numberOfPeople === 1 ? 'pessoa' : 'pessoas'} • {priorityLabels[priority]}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-card/95 px-4 py-4 backdrop-blur-lg safe-area-pb">
        <div className="mx-auto flex max-w-md gap-3">
          {step > 1 && (
            <Button
              variant="secondary"
              onClick={() => setStep(step - 1)}
              className="flex-1"
            >
              Voltar
            </Button>
          )}
          <Button
            onClick={() => {
              if (step < 3) {
                setStep(step + 1);
              } else {
                handleConfirm();
              }
            }}
            disabled={step === 1 && !selectedTime}
            className="flex-1 gap-2 bg-gradient-to-r from-primary to-accent py-6 font-semibold shadow-lg shadow-primary/25"
          >
            {step === 3 ? (
              <>
                <Check className="h-5 w-5" />
                Confirmar Agendamento
              </>
            ) : (
              'Continuar'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
