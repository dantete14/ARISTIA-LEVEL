import { LucideIcon } from 'lucide-react';
import React from 'react';

export interface ServiceItem {
  title: string;
  description: string;
  icon: LucideIcon | React.FC<{ className?: string }>;
  colSpan?: number; 
}

export interface MetricItem {
  value: string;
  label: string;
  subLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PricingItem {
  title: string;
  description: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}