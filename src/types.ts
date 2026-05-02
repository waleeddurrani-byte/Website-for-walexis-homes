/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  location: {
    address: string;
    city: string;
    area: string;
    lat: number;
    lng: number;
  };
  type: 'House' | 'Plot' | 'Commercial' | 'Apartment' | 'Shop' | 'Office';
  status: 'For Sale' | 'For Rent' | 'Sold' | 'Rented';
  rentalTerms?: {
    monthlyRent: number;
    securityDepositMonths: number;
    agentCommissionMonths: number;
  };
  features: {
    bedrooms?: number;
    bathrooms?: number;
    size: number;
    unit: 'Marla' | 'Kanal' | 'Sq.Ft';
  };
  images: string[];
  agentId: string;
  isFeatured: boolean;
  createdAt: string;
}

export interface Agent {
  id: string;
  name: string;
  email: string;
  phone: string;
  agency?: string;
  rating: number;
  reviewsCount: number;
  image: string;
  bio: string;
  isVerified: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  image: string;
  date: string;
  category: string;
}

export interface InspectionRequest {
  id: string;
  propertyId: string;
  userId: string;
  inspectorName: string;
  date: string;
  status: 'pending' | 'confirmed' | 'completed';
}

export interface User {
  id: string;
  name: string;
  role: 'buyer' | 'agent';
  favorites: string[];
  inspections?: InspectionRequest[];
}
