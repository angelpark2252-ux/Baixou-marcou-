'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Mail, Phone, Bell, Shield, HelpCircle, LogOut,
  ChevronRight, Calendar, CheckCircle2, XCircle, Clock,
  Settings, Moon, Sun, Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { mockAppointments, priorityLabels } from '@/lib/types';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const menuItems = [
  { icon: Bell, label: 'Notificações', action: 'notifications' },
  { icon: Shield, label: 'Privacidade', action: 'privacy' },
  { icon: HelpCircle, label: 'Ajuda', action: 'help' },
  { icon: Settings, label: 'Configurações', action: 'settings' },
];

const mockUser = {
  name: 'Angela Cecília',
  email: 'angela.cecilia@email.com',
  phone: '(11) 98765-4321',
  priority: 'normal' as const,
};

export function ProfileScreen() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'history'>('info');

  const completedAppointments = mockAppointments.filter(
    a => a.status === 'completed' || a.status === 'cancelled' || a.status === 'no-show'
  );

  const stats = {
    total: mockAppointments.length,
    completed: mockAppointments.filter(a => a.status === 'completed').length,
    cancelled: mockAppointments.filter(a => a.status === 'cancelled').length,
    noShow: mockAppointments.filter(a => a.status === 'no-show').length,
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="flex min-h-screen flex-col pb-24">
      {/* Header */}
      <header className="border-b border-border/50 bg-gradient-to-br from-primary/10 to-accent/10 px-4 pb-6 pt-safe-area-top">
        <div className="pt-4">
          <h1 className="text-2xl font-bold text-foreground">Perfil</h1>
        </div>

        {/* User Info */}
        <div className="mt-6 flex items-center gap-4">
          <div className="relative">
            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 border-card bg-gradient-to-br from-primary/20 to-accent/20">
              <User className="h-10 w-10 text-primary" />
            </div>
            <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-foreground">{mockUser.name}</h2>
            <p className="text-sm text-muted-foreground">{mockUser.email}</p>
            <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              <Star className="h-3 w-3 fill-primary" />
              Cliente desde 2024
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab('info')}
          className={`flex-1 py-3 text-center text-sm font-medium transition-colors ${
            activeTab === 'info'
              ? 'border-b-2 border-primary text-primary'
              : 'text-muted-foreground'
          }`}
        >
          Informações
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`flex-1 py-3 text-center text-sm font-medium transition-colors ${
            activeTab === 'history'
              ? 'border-b-2 border-primary text-primary'
              : 'text-muted-foreground'
          }`}
        >
          Histórico
        </button>
      </div>

      <div className="flex-1 px-4 pt-6">
        {activeTab === 'info' ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Stats */}
            <div className="mb-6 grid grid-cols-3 gap-3">
              <Card className="p-4 text-center">
                <p className="text-2xl font-bold text-primary">{stats.total}</p>
                <p className="text-xs text-muted-foreground">Agendamentos</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-2xl font-bold text-emerald-500">{stats.completed}</p>
                <p className="text-xs text-muted-foreground">Concluídos</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-2xl font-bold text-red-500">{stats.cancelled}</p>
                <p className="text-xs text-muted-foreground">Cancelados</p>
              </Card>
            </div>

            {/* Contact Info */}
            <h3 className="mb-3 font-semibold text-foreground">Dados pessoais</h3>
            <Card className="mb-6 divide-y divide-border">
              <div className="flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Nome</p>
                  <p className="font-medium text-foreground">{mockUser.name}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">E-mail</p>
                  <p className="font-medium text-foreground">{mockUser.email}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-3 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">Telefone</p>
                  <p className="font-medium text-foreground">{mockUser.phone}</p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </Card>

            {/* Settings */}
            <h3 className="mb-3 font-semibold text-foreground">Preferências</h3>
            <Card className="mb-6">
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  {isDarkMode ? (
                    <Moon className="h-5 w-5 text-primary" />
                  ) : (
                    <Sun className="h-5 w-5 text-primary" />
                  )}
                  <span className="font-medium text-foreground">Modo escuro</span>
                </div>
                <Switch checked={isDarkMode} onCheckedChange={toggleDarkMode} />
              </div>
            </Card>

            {/* Menu Items */}
            <h3 className="mb-3 font-semibold text-foreground">Configurações</h3>
            <Card className="mb-6 divide-y divide-border">
              {menuItems.map((item) => (
                <button
                  key={item.action}
                  className="flex w-full items-center gap-3 p-4 transition-colors hover:bg-muted/50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <item.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="flex-1 text-left font-medium text-foreground">
                    {item.label}
                  </span>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </button>
              ))}
            </Card>

            {/* Logout */}
            <Button variant="destructive" className="w-full gap-2">
              <LogOut className="h-5 w-5" />
              Sair da conta
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* History */}
            {completedAppointments.length > 0 ? (
              <div className="space-y-3">
                {completedAppointments.map((appointment, index) => (
                  <motion.div
                    key={appointment.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                  >
                    <Card className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`flex h-10 w-10 items-center justify-center rounded-full ${
                          appointment.status === 'completed'
                            ? 'bg-emerald-500/10'
                            : appointment.status === 'cancelled'
                            ? 'bg-red-500/10'
                            : 'bg-amber-500/10'
                        }`}>
                          {appointment.status === 'completed' ? (
                            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                          ) : appointment.status === 'cancelled' ? (
                            <XCircle className="h-5 w-5 text-red-500" />
                          ) : (
                            <Clock className="h-5 w-5 text-amber-500" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-foreground">{appointment.businessName}</p>
                            <span className={`text-xs font-medium ${
                              appointment.status === 'completed'
                                ? 'text-emerald-500'
                                : appointment.status === 'cancelled'
                                ? 'text-red-500'
                                : 'text-amber-500'
                            }`}>
                              {appointment.status === 'completed' ? 'Concluído' :
                               appointment.status === 'cancelled' ? 'Cancelado' : 'Ausente'}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground">{appointment.serviceName}</p>
                          <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <span>
                              {format(appointment.date, "d 'de' MMMM 'de' yyyy", { locale: ptBR })}
                            </span>
                            <span>•</span>
                            <span>{appointment.time}</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                  <Calendar className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  Nenhum histórico
                </h3>
                <p className="text-sm text-muted-foreground">
                  Seus agendamentos passados aparecerão aqui
                </p>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
