'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BottomNavigation } from '@/components/bottom-navigation';
import { HomeScreen } from '@/components/screens/home-screen';
import { BusinessDetailScreen } from '@/components/screens/business-detail-screen';
import { SchedulingScreen } from '@/components/screens/scheduling-screen';
import { ConfirmationScreen } from '@/components/screens/confirmation-screen';
import { QueueTrackingScreen } from '@/components/screens/queue-tracking-screen';
import { ProfileScreen } from '@/components/screens/profile-screen';
import { AdminDashboardScreen } from '@/components/screens/admin-dashboard-screen';
import type { Business, Service, Appointment } from '@/lib/types';

type Screen = 'home' | 'business' | 'scheduling' | 'confirmation' | 'queue' | 'profile' | 'admin';
type TabKey = 'home' | 'search' | 'queue' | 'profile' | 'admin';

export default function BaixouMarcouApp() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [createdAppointment, setCreatedAppointment] = useState<Partial<Appointment> | null>(null);

  const handleSelectBusiness = (business: Business) => {
    setSelectedBusiness(business);
    setCurrentScreen('business');
  };

  const handleSchedule = (service: Service) => {
    setSelectedService(service);
    setCurrentScreen('scheduling');
  };

  const handleConfirmAppointment = (appointment: Partial<Appointment>) => {
    setCreatedAppointment(appointment);
    setCurrentScreen('confirmation');
  };

  const handleGoHome = () => {
    setCurrentScreen('home');
    setActiveTab('home');
    setSelectedBusiness(null);
    setSelectedService(null);
    setCreatedAppointment(null);
  };

  const handleGoToQueue = () => {
    setCurrentScreen('queue');
    setActiveTab('queue');
  };

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    if (tab === 'home' || tab === 'search') {
      setCurrentScreen('home');
      setSelectedBusiness(null);
    } else if (tab === 'queue') {
      setCurrentScreen('queue');
    } else if (tab === 'profile') {
      setCurrentScreen('profile');
    } else if (tab === 'admin') {
      setCurrentScreen('admin');
    }
  };

  const showBottomNav = !['business', 'scheduling', 'confirmation'].includes(currentScreen);

  return (
    <div className="relative min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {currentScreen === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <HomeScreen 
              onSelectBusiness={handleSelectBusiness}
              onNavigateToQueue={handleGoToQueue}
            />
          </motion.div>
        )}

        {currentScreen === 'business' && selectedBusiness && (
          <motion.div
            key="business"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ type: 'tween', duration: 0.3 }}
          >
            <BusinessDetailScreen
              business={selectedBusiness}
              onBack={handleGoHome}
              onSchedule={handleSchedule}
            />
          </motion.div>
        )}

        {currentScreen === 'scheduling' && selectedBusiness && selectedService && (
          <motion.div
            key="scheduling"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ type: 'tween', duration: 0.3 }}
          >
            <SchedulingScreen
              business={selectedBusiness}
              service={selectedService}
              onBack={() => setCurrentScreen('business')}
              onConfirm={handleConfirmAppointment}
            />
          </motion.div>
        )}

        {currentScreen === 'confirmation' && selectedBusiness && createdAppointment && (
          <motion.div
            key="confirmation"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', duration: 0.5 }}
          >
            <ConfirmationScreen
              appointment={createdAppointment}
              business={selectedBusiness}
              onDone={handleGoHome}
              onViewQueue={handleGoToQueue}
            />
          </motion.div>
        )}

        {currentScreen === 'queue' && (
          <motion.div
            key="queue"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <QueueTrackingScreen />
          </motion.div>
        )}

        {currentScreen === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ProfileScreen />
          </motion.div>
        )}

        {currentScreen === 'admin' && (
          <motion.div
            key="admin"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <AdminDashboardScreen />
          </motion.div>
        )}
      </AnimatePresence>

      {showBottomNav && (
        <BottomNavigation
          activeTab={activeTab}
          onTabChange={handleTabChange}
          isAdmin={true}
        />
      )}
    </div>
  );
}
