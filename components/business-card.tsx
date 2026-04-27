'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { QueueStatusBadge } from '@/components/queue-status-badge';
import { Star, MapPin, Clock, Users, ChevronRight } from 'lucide-react';
import type { Business } from '@/lib/types';
import { categoryLabels } from '@/lib/types';
import Image from 'next/image';

interface BusinessCardProps {
  business: Business;
  onClick: () => void;
  index?: number;
}

export function BusinessCard({ business, onClick, index = 0 }: BusinessCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Card 
        className="group cursor-pointer overflow-hidden border-border/50 bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
        onClick={onClick}
      >
        <div className="flex gap-4 p-4">
          {/* Image */}
          <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl">
            <Image
              src={business.image}
              alt={business.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          {/* Content */}
          <div className="flex flex-1 flex-col justify-between">
            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-xs font-medium text-primary">
                  {categoryLabels[business.category]}
                </span>
                <QueueStatusBadge status={business.currentQueue.status} size="sm" showPulse={false} />
              </div>
              
              <h3 className="font-semibold text-foreground line-clamp-1">
                {business.name}
              </h3>
              
              <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-0.5">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-medium text-foreground">{business.rating}</span>
                  <span>({business.totalReviews})</span>
                </div>
                {business.distance && (
                  <>
                    <span className="text-border">•</span>
                    <div className="flex items-center gap-0.5">
                      <MapPin className="h-3 w-3" />
                      <span>{business.distance}</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Queue Info */}
            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-3 text-xs">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Users className="h-3.5 w-3.5" />
                  <span>{business.currentQueue.peopleWaiting} na fila</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  <span>~{business.currentQueue.estimatedWaitTime} min</span>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
