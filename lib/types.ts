// Types for the Baixou Marcou app

export type QueueStatus = 'low' | 'medium' | 'high';
export type AppointmentStatus = 'scheduled' | 'waiting' | 'in-progress' | 'completed' | 'cancelled' | 'no-show';
export type PriorityType = 'normal' | 'elderly' | 'pregnant' | 'disabled' | 'child';
export type BusinessCategory = 'health' | 'beauty' | 'restaurant' | 'government' | 'bank' | 'services' | 'other';

export interface Business {
  id: string;
  name: string;
  category: BusinessCategory;
  description: string;
  address: string;
  phone: string;
  email: string;
  image: string;
  rating: number;
  totalReviews: number;
  openingHours: {
    day: string;
    open: string;
    close: string;
  }[];
  services: Service[];
  currentQueue: QueueInfo;
  location: {
    lat: number;
    lng: number;
  };
  distance?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  price?: number;
}

export interface QueueInfo {
  status: QueueStatus;
  peopleWaiting: number;
  estimatedWaitTime: number; // in minutes
  currentTicket: string;
  lastUpdate: Date;
}

export interface Appointment {
  id: string;
  businessId: string;
  businessName: string;
  businessImage: string;
  serviceId: string;
  serviceName: string;
  userId: string;
  date: Date;
  time: string;
  status: AppointmentStatus;
  ticketNumber: string;
  priority: PriorityType;
  numberOfPeople: number;
  queuePosition?: number;
  estimatedTime?: number;
  notes?: string;
  createdAt: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  priority: PriorityType;
  appointments: Appointment[];
  favorites: string[]; // business IDs
}

export interface TimeSlot {
  time: string;
  available: boolean;
  spotsLeft?: number;
}

export interface DaySchedule {
  date: Date;
  slots: TimeSlot[];
}

// Mock data
export const mockBusinesses: Business[] = [
  {
    id: '1',
    name: 'Clínica São Lucas',
    category: 'health',
    description: 'Clínica médica com diversas especialidades e atendimento humanizado.',
    address: 'Av. Paulista, 1000 - São Paulo, SP',
    phone: '(11) 3456-7890',
    email: 'contato@clinicasaolucas.com.br',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400',
    rating: 4.8,
    totalReviews: 245,
    openingHours: [
      { day: 'Seg-Sex', open: '08:00', close: '18:00' },
      { day: 'Sábado', open: '08:00', close: '12:00' },
    ],
    services: [
      { id: 's1', name: 'Consulta Geral', description: 'Atendimento médico geral', duration: 30 },
      { id: 's2', name: 'Exames', description: 'Coleta e exames laboratoriais', duration: 15 },
    ],
    currentQueue: {
      status: 'medium',
      peopleWaiting: 8,
      estimatedWaitTime: 25,
      currentTicket: 'A042',
      lastUpdate: new Date(),
    },
    location: { lat: -23.5629, lng: -46.6544 },
    distance: '1.2 km',
  },
  {
    id: '2',
    name: 'Salão Beleza Pura',
    category: 'beauty',
    description: 'Salão de beleza completo com os melhores profissionais da cidade.',
    address: 'Rua Augusta, 500 - São Paulo, SP',
    phone: '(11) 2345-6789',
    email: 'contato@belezapura.com.br',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400',
    rating: 4.9,
    totalReviews: 189,
    openingHours: [
      { day: 'Seg-Sex', open: '09:00', close: '20:00' },
      { day: 'Sábado', open: '09:00', close: '18:00' },
    ],
    services: [
      { id: 's3', name: 'Corte de Cabelo', description: 'Corte masculino ou feminino', duration: 45, price: 80 },
      { id: 's4', name: 'Manicure', description: 'Unhas decoradas ou simples', duration: 30, price: 35 },
    ],
    currentQueue: {
      status: 'low',
      peopleWaiting: 2,
      estimatedWaitTime: 10,
      currentTicket: 'B015',
      lastUpdate: new Date(),
    },
    location: { lat: -23.5557, lng: -46.6623 },
    distance: '800 m',
  },
  {
    id: '3',
    name: 'Restaurante Sabor da Terra',
    category: 'restaurant',
    description: 'Comida caseira brasileira com buffet variado.',
    address: 'Rua Oscar Freire, 300 - São Paulo, SP',
    phone: '(11) 3456-1234',
    email: 'contato@sabordaterra.com.br',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
    rating: 4.6,
    totalReviews: 312,
    openingHours: [
      { day: 'Seg-Dom', open: '11:30', close: '15:00' },
      { day: 'Seg-Sáb', open: '18:30', close: '23:00' },
    ],
    services: [
      { id: 's5', name: 'Mesa 2 pessoas', description: 'Reserva para casal', duration: 90 },
      { id: 's6', name: 'Mesa 4 pessoas', description: 'Reserva para família', duration: 90 },
    ],
    currentQueue: {
      status: 'high',
      peopleWaiting: 15,
      estimatedWaitTime: 45,
      currentTicket: 'M023',
      lastUpdate: new Date(),
    },
    location: { lat: -23.5619, lng: -46.6721 },
    distance: '2.5 km',
  },
  {
    id: '4',
    name: 'Cartório Central',
    category: 'government',
    description: 'Serviços de cartório e documentação.',
    address: 'Praça da Sé, 100 - São Paulo, SP',
    phone: '(11) 3333-4444',
    email: 'contato@cartoriocentral.com.br',
    image: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=400',
    rating: 3.8,
    totalReviews: 156,
    openingHours: [
      { day: 'Seg-Sex', open: '09:00', close: '17:00' },
    ],
    services: [
      { id: 's7', name: 'Reconhecimento de Firma', description: 'Autenticação de assinatura', duration: 10 },
      { id: 's8', name: 'Certidão', description: 'Emissão de certidões', duration: 15 },
    ],
    currentQueue: {
      status: 'high',
      peopleWaiting: 22,
      estimatedWaitTime: 55,
      currentTicket: 'G089',
      lastUpdate: new Date(),
    },
    location: { lat: -23.5505, lng: -46.6333 },
    distance: '3.1 km',
  },
  {
    id: '5',
    name: 'Banco Digital Plus',
    category: 'bank',
    description: 'Agência bancária com atendimento preferencial.',
    address: 'Av. Brigadeiro Faria Lima, 2000 - São Paulo, SP',
    phone: '(11) 4000-5000',
    email: 'contato@bancodigitalplus.com.br',
    image: 'https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?w=400',
    rating: 4.2,
    totalReviews: 89,
    openingHours: [
      { day: 'Seg-Sex', open: '10:00', close: '16:00' },
    ],
    services: [
      { id: 's9', name: 'Atendimento Geral', description: 'Serviços bancários diversos', duration: 20 },
      { id: 's10', name: 'Gerente de Conta', description: 'Atendimento personalizado', duration: 30 },
    ],
    currentQueue: {
      status: 'medium',
      peopleWaiting: 12,
      estimatedWaitTime: 35,
      currentTicket: 'N045',
      lastUpdate: new Date(),
    },
    location: { lat: -23.5874, lng: -46.6823 },
    distance: '4.2 km',
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: 'a1',
    businessId: '1',
    businessName: 'Clínica São Lucas',
    businessImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400',
    serviceId: 's1',
    serviceName: 'Consulta Geral',
    userId: 'u1',
    date: new Date(),
    time: '14:30',
    status: 'waiting',
    ticketNumber: 'A047',
    priority: 'normal',
    numberOfPeople: 1,
    queuePosition: 5,
    estimatedTime: 15,
    createdAt: new Date(),
  },
  {
    id: 'a2',
    businessId: '2',
    businessName: 'Salão Beleza Pura',
    businessImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400',
    serviceId: 's3',
    serviceName: 'Corte de Cabelo',
    userId: 'u1',
    date: new Date(Date.now() + 86400000 * 2),
    time: '10:00',
    status: 'scheduled',
    ticketNumber: 'B018',
    priority: 'normal',
    numberOfPeople: 1,
    createdAt: new Date(),
  },
];

export const categoryLabels: Record<BusinessCategory, string> = {
  health: 'Saúde',
  beauty: 'Beleza',
  restaurant: 'Restaurante',
  government: 'Órgão Público',
  bank: 'Banco',
  services: 'Serviços',
  other: 'Outros',
};

export const priorityLabels: Record<PriorityType, string> = {
  normal: 'Normal',
  elderly: 'Idoso (+60)',
  pregnant: 'Gestante',
  disabled: 'PcD',
  child: 'Criança de colo',
};
