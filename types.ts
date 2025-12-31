
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Project {
  id: string;
  title: string;
  type: string;
  description: string;
  image: string;
  url?: string;
  category?: string;
  tags?: string[];
}

export interface NavItem {
  label: string;
  href: string;
}