/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Property, Agent, BlogPost } from './types';

export const agents: Agent[] = [
  {
    id: 'a1',
    name: 'Haris Ahmed',
    email: 'haris@walexis.com',
    phone: '+92 300 1234567',
    agency: 'Elite Realtors',
    rating: 4.8,
    reviewsCount: 124,
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Specializing in DHA Lahore and Bahria Town for over 10 years.',
    isVerified: true,
  },
  {
    id: 'a2',
    name: 'Zainab Khan',
    email: 'zainab@walexis.com',
    phone: '+92 321 7654321',
    agency: 'Blue Sky Properties',
    rating: 4.9,
    reviewsCount: 89,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200',
    bio: 'Expert in commercial property investments in Karachi.',
    isVerified: true,
  },
];

export const properties: Property[] = [
  {
    id: 'p1',
    title: 'Modern 1 Kanal Villa in DHA Phase 6',
    description: 'Beautifully designed 1 Kanal villa featuring 5 ensuite bedrooms, a designer kitchen, and a lush garden.',
    price: 85000000,
    location: {
      address: 'Block K, DHA Phase 6',
      city: 'Lahore',
      area: 'DHA',
      lat: 31.4782,
      lng: 74.4533,
    },
    type: 'House',
    status: 'For Sale',
    features: {
      bedrooms: 5,
      bathrooms: 6,
      size: 1,
      unit: 'Kanal',
    },
    images: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    ],
    agentId: 'a1',
    isFeatured: true,
    createdAt: '2024-03-01T10:00:00Z',
  },
  {
    id: 'p2',
    title: 'Luxury Apartment with Sea View',
    description: '3 bedroom luxury apartment in Emaar Oceanfront with breathtaking views of the Arabian Sea.',
    price: 120000000,
    location: {
      address: 'Emaar Oceanfront',
      city: 'Karachi',
      area: 'Clifton',
      lat: 24.8138,
      lng: 67.0011,
    },
    type: 'Apartment',
    status: 'For Sale',
    features: {
      bedrooms: 3,
      bathrooms: 4,
      size: 3200,
      unit: 'Sq.Ft',
    },
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800',
    ],
    agentId: 'a2',
    isFeatured: true,
    createdAt: '2024-03-05T12:00:00Z',
  },
  {
    id: 'p3',
    title: '10 Marla Plot in Bahria Town Phase 8',
    description: 'Prime location 10 Marla residential plot, ready for possession. Near mosque and park.',
    price: 15000000,
    location: {
      address: 'Sector F, Block 2',
      city: 'Rawalpindi',
      area: 'Bahria Town',
      lat: 33.5133,
      lng: 73.0805,
    },
    type: 'Plot',
    status: 'For Sale',
    features: {
      size: 10,
      unit: 'Marla',
    },
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800',
    ],
    agentId: 'a1',
    isFeatured: false,
    createdAt: '2024-03-10T09:00:00Z',
  },
   {
    id: 'p4',
    title: 'Elegant 5 Marla House in Gulberg',
    description: 'Compact and stylish house in the heart of Gulberg, ideal for small families.',
    price: 25000000,
    location: {
      address: 'Block B, Gulberg III',
      city: 'Lahore',
      area: 'Gulberg',
      lat: 31.5115,
      lng: 74.3411,
    },
    type: 'House',
    status: 'For Sale',
    features: {
      bedrooms: 3,
      bathrooms: 3,
      size: 5,
      unit: 'Marla',
    },
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800',
    ],
    agentId: 'a1',
    isFeatured: true,
    createdAt: '2024-03-12T14:00:00Z',
  },
  {
    id: 'p5',
    title: 'Brand New Shop in Liberty Market',
    description: 'Prime commercial shop available for rent in Liberty Market, Lahore. High footfall area.',
    price: 350000,
    location: {
      address: 'Liberty Market',
      city: 'Lahore',
      area: 'Gulberg',
      lat: 31.5115,
      lng: 74.3411,
    },
    type: 'Shop',
    status: 'For Rent',
    rentalTerms: {
      monthlyRent: 350000,
      securityDepositMonths: 3,
      agentCommissionMonths: 1,
    },
    features: {
      size: 1.5,
      unit: 'Marla',
    },
    images: [
      'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=800',
    ],
    agentId: 'a1',
    isFeatured: true,
    createdAt: '2024-03-15T11:00:00Z',
  },
  {
    id: 'p6',
    title: 'Studio Apartment for Rent in Bahria Enclave',
    description: 'Fully furnished studio apartment available for long term rent in Bahria Enclave, Islamabad. Includes all utilities.',
    price: 45000,
    location: {
      address: 'Enclave Heights, Block C',
      city: 'Islamabad',
      area: 'Bahria Enclave',
      lat: 33.71,
      lng: 73.15,
    },
    type: 'Apartment',
    status: 'For Rent',
    rentalTerms: {
      monthlyRent: 45000,
      securityDepositMonths: 2,
      agentCommissionMonths: 0.5,
    },
    features: {
      bedrooms: 1,
      bathrooms: 1,
      size: 500,
      unit: 'Sq.Ft',
    },
    images: [
      'https://images.unsplash.com/photo-1536376074432-8f27074462e4?auto=format&fit=crop&q=80&w=800',
    ],
    agentId: 'a2',
    isFeatured: false,
    createdAt: '2024-03-18T10:00:00Z',
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 'b1',
    title: 'Why DHA Lahore is the Safest Investment in 2024',
    excerpt: 'Explore the reasons why investors keep flocking to DHA Lahore despite market fluctuations.',
    content: 'Full article content here about DHA Lahore trends...',
    author: 'Haris Ahmed',
    image: 'https://images.unsplash.com/photo-1590066822830-681b4766b3f4?auto=format&fit=crop&q=80&w=800',
    date: '2024-02-28',
    category: 'Investment Tips',
  },
  {
    id: 'b2',
    title: '5 Things to Check Before Buying a Plot in Pakistan',
    excerpt: 'Legal paperwork and on-ground verification are key. Learn how to protect your investment.',
    content: 'Detailed guide on legal verification...',
    author: 'Zainab Khan',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800',
    date: '2024-03-08',
    category: 'Buying Guides',
  },
];
