'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Clock, TrendingUp, Bell, ChevronRight, 
  UserCheck, UserX, Play, Pause, BarChart3, Calendar,
  Settings, RefreshCw, Volume2, CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { QueueStatusBadge } from '@/components/queue-status-badge';
import { priorityLabels, type PriorityType, type QueueStatus } from '@/lib/types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface QueueClient {
  id: string;
  ticketNumber: string;
  name: string;
  service: string;
  priority: PriorityType;
  numberOfPeople: number;
  scheduledTime: string;
  status: 'waiting' | 'in-progress' | 'completed' | 'no-show';
  waitingTime: number; // in minutes
}

const mockQueueClients: QueueClient[] = [
  { id: '1', ticketNumber: 'A042', name: 'João Santos', service: 'Consulta Geral', priority: 'normal', numberOfPeople: 1, scheduledTime: '14:00', status: 'in-progress', waitingTime: 5 },
  { id: '2', ticketNumber: 'A043', name: 'Maria Oliveira', service: 'Exames', priority: 'elderly', numberOfPeople: 1, scheduledTime: '14:15', status: 'waiting', waitingTime: 12 },
  { id: '3', ticketNumber: 'A044', name: 'Carlos Souza', service: 'Consulta Geral', priority: 'normal', numberOfPeople: 2, scheduledTime: '14:30', status: 'waiting', waitingTime: 8 },
  { id: '4', ticketNumber: 'A045', name: 'Ana Costa', service: 'Exames', priority: 'pregnant', numberOfPeople: 1, scheduledTime: '14:45', status: 'waiting', waitingTime: 3 },
  { id: '5', ticketNumber: 'A046', name: 'Pedro Lima', service: 'Consulta Geral', priority: 'normal', numberOfPeople: 1, scheduledTime: '15:00', status: 'waiting', waitingTime: 0 },
];

const mockStats = {
  todayTotal: 45,
  attended: 32,
  waiting: 8,
  noShow: 5,
  averageWaitTime: 18,
  peakHour: '10:00',
};

export function AdminDashboardScreen() {
  const [queueClients, setQueueClients] = useState(mockQueueClients);
  const [queueStatus, setQueueStatus] = useState<QueueStatus>('medium');
  const [isCallingSoundEnabled, setIsCallingSoundEnabled] = useState(true);
  const [selectedTab, setSelectedTab] = useState<'queue' | 'stats'>('queue');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every minute
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  // Calculate queue status based on waiting clients
  useEffect(() => {
    const waitingCount = queueClients.filter(c => c.status === 'waiting').length;
    if (waitingCount <= 3) setQueueStatus('low');
    else if (waitingCount <= 8) setQueueStatus('medium');
    else setQueueStatus('high');
  }, [queueClients]);

  const handleCallNext = () => {
    const nextClient = queueClients.find(c => c.status === 'waiting');
    if (!nextClient) return;

    // Mark current in-progress as completed
    setQueueClients(prev => prev.map(c => {
      if (c.status === 'in-progress') return { ...c, status: 'completed' as const };
      if (c.id === nextClient.id) return { ...c, status: 'in-progress' as const };
      return c;
    }));
  };

  const handleMarkNoShow = (clientId: string) => {
    setQueueClients(prev => prev.map(c => {
      if (c.id === clientId) return { ...c, status: 'no-show' as const };
      return c;
    }));
  };

  const handleMarkCompleted = (clientId: string) => {
    setQueueClients(prev => prev.map(c => {
      if (c.id === clientId) return { ...c, status: 'completed' as const };
      return c;
    }));
  };

  const waitingClients = queueClients.filter(c => c.status === 'waiting');
  const inProgressClient = queueClients.find(c => c.status === 'in-progress');

  return (
    <div className="flex min-h-screen flex-col bg-sidebar pb-24">
      {/* Header */}
      <header className="border-b border-sidebar-border bg-sidebar px-4 pb-4 pt-safe-area-top">
        <div className="flex items-center justify-between pt-4">
          <div>
            <p className="text-sm text-sidebar-foreground/70">Painel Administrativo</p>
            <h1 className="text-xl font-bold text-sidebar-foreground">Clínica São Lucas</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCallingSoundEnabled(!isCallingSoundEnabled)}
              className="text-sidebar-foreground"
            >
              <Volume2 className={`h-5 w-5 ${!isCallingSoundEnabled ? 'opacity-50' : ''}`} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-sidebar-foreground"
            >
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Date/Time & Status */}
        <div className="mt-4 flex items-center justify-between">
          <div className="text-sidebar-foreground/70">
            <p className="text-lg font-semibold text-sidebar-foreground">
              {format(currentTime, 'HH:mm')}
            </p>
            <p className="text-xs">
              {format(currentTime, "EEEE, d 'de' MMMM", { locale: ptBR })}
            </p>
          </div>
          <QueueStatusBadge status={queueStatus} peopleWaiting={waitingClients.length} />
        </div>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-2 bg-sidebar p-4">
        <Card className="bg-sidebar-accent p-3 text-center">
          <p className="text-2xl font-bold text-primary">{mockStats.todayTotal}</p>
          <p className="text-xs text-sidebar-foreground/70">Total</p>
        </Card>
        <Card className="bg-sidebar-accent p-3 text-center">
          <p className="text-2xl font-bold text-emerald-400">{mockStats.attended}</p>
          <p className="text-xs text-sidebar-foreground/70">Atendidos</p>
        </Card>
        <Card className="bg-sidebar-accent p-3 text-center">
          <p className="text-2xl font-bold text-amber-400">{waitingClients.length}</p>
          <p className="text-xs text-sidebar-foreground/70">Aguardando</p>
        </Card>
        <Card className="bg-sidebar-accent p-3 text-center">
          <p className="text-2xl font-bold text-red-400">{mockStats.noShow}</p>
          <p className="text-xs text-sidebar-foreground/70">Ausentes</p>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex bg-sidebar px-4">
        <button
          onClick={() => setSelectedTab('queue')}
          className={`flex-1 py-3 text-center text-sm font-medium transition-colors ${
            selectedTab === 'queue'
              ? 'border-b-2 border-primary text-primary'
              : 'text-sidebar-foreground/70'
          }`}
        >
          <Users className="mr-2 inline h-4 w-4" />
          Fila
        </button>
        <button
          onClick={() => setSelectedTab('stats')}
          className={`flex-1 py-3 text-center text-sm font-medium transition-colors ${
            selectedTab === 'stats'
              ? 'border-b-2 border-primary text-primary'
              : 'text-sidebar-foreground/70'
          }`}
        >
          <BarChart3 className="mr-2 inline h-4 w-4" />
          Estatísticas
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto bg-background p-4">
        <AnimatePresence mode="wait">
          {selectedTab === 'queue' ? (
            <motion.div
              key="queue"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              {/* Current Client */}
              {inProgressClient && (
                <div className="mb-4">
                  <h3 className="mb-2 text-sm font-medium text-muted-foreground">Em atendimento</h3>
                  <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-accent/5 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-xl font-bold text-primary-foreground">
                          {inProgressClient.ticketNumber}
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{inProgressClient.name}</p>
                          <p className="text-sm text-muted-foreground">{inProgressClient.service}</p>
                          {inProgressClient.priority !== 'normal' && (
                            <span className="mt-1 inline-flex rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-600">
                              {priorityLabels[inProgressClient.priority]}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleMarkNoShow(inProgressClient.id)}
                          className="gap-1"
                        >
                          <UserX className="h-4 w-4" />
                          Ausente
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleMarkCompleted(inProgressClient.id)}
                          className="gap-1 bg-emerald-500 hover:bg-emerald-600"
                        >
                          <CheckCircle2 className="h-4 w-4" />
                          Concluir
                        </Button>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {/* Call Next Button */}
              <Button
                onClick={handleCallNext}
                disabled={waitingClients.length === 0 || !!inProgressClient}
                className="mb-6 w-full gap-2 bg-gradient-to-r from-primary to-accent py-6 text-lg font-semibold shadow-lg shadow-primary/25"
              >
                <Bell className="h-5 w-5" />
                Chamar Próximo
                {waitingClients.length > 0 && (
                  <span className="ml-2 rounded-full bg-primary-foreground/20 px-2 py-0.5 text-sm">
                    {waitingClients[0]?.ticketNumber}
                  </span>
                )}
              </Button>

              {/* Waiting Queue */}
              <h3 className="mb-3 flex items-center justify-between text-sm font-medium text-muted-foreground">
                <span>Fila de espera ({waitingClients.length})</span>
                <Button variant="ghost" size="sm" className="gap-1 text-primary">
                  <RefreshCw className="h-3 w-3" />
                  Atualizar
                </Button>
              </h3>

              {waitingClients.length > 0 ? (
                <div className="space-y-2">
                  {waitingClients.map((client, index) => (
                    <motion.div
                      key={client.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * index }}
                    >
                      <Card className="p-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted font-bold text-foreground">
                            {client.ticketNumber}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-foreground">{client.name}</p>
                              {client.priority !== 'normal' && (
                                <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-600">
                                  {priorityLabels[client.priority]}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{client.service}</span>
                              <span>•</span>
                              <span>{client.scheduledTime}</span>
                              <span>•</span>
                              <span>{client.numberOfPeople} pessoa(s)</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className={`text-lg font-bold ${client.waitingTime > 15 ? 'text-red-500' : client.waitingTime > 10 ? 'text-amber-500' : 'text-emerald-500'}`}>
                              {client.waitingTime}min
                            </p>
                            <p className="text-xs text-muted-foreground">espera</p>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10">
                    <CheckCircle2 className="h-8 w-8 text-emerald-500" />
                  </div>
                  <p className="font-medium text-foreground">Fila vazia</p>
                  <p className="text-sm text-muted-foreground">
                    Nenhum cliente aguardando no momento
                  </p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="stats"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {/* Stats Cards */}
              <div className="grid grid-cols-2 gap-3">
                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{mockStats.averageWaitTime}min</p>
                      <p className="text-xs text-muted-foreground">Tempo médio de espera</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                      <TrendingUp className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">{mockStats.peakHour}</p>
                      <p className="text-xs text-muted-foreground">Horário de pico</p>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Daily Chart Placeholder */}
              <Card className="mt-4 p-4">
                <h3 className="mb-4 font-semibold text-foreground">Fluxo do dia</h3>
                <div className="flex h-40 items-end justify-between gap-2">
                  {[3, 5, 8, 12, 10, 15, 18, 14, 10, 8, 5, 3].map((value, index) => (
                    <div key={index} className="flex flex-1 flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-sm bg-gradient-to-t from-primary to-accent transition-all"
                        style={{ height: `${(value / 18) * 100}%` }}
                      />
                      <span className="text-[10px] text-muted-foreground">
                        {8 + index}h
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Performance */}
              <Card className="mt-4 p-4">
                <h3 className="mb-4 font-semibold text-foreground">Desempenho</h3>
                <div className="space-y-4">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Taxa de atendimento</span>
                      <span className="font-medium text-emerald-500">87%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-[87%] rounded-full bg-emerald-500" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Taxa de ausência</span>
                      <span className="font-medium text-red-500">11%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-[11%] rounded-full bg-red-500" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Satisfação</span>
                      <span className="font-medium text-primary">92%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-[92%] rounded-full bg-primary" />
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
