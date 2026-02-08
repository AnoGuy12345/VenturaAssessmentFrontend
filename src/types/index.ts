import { type ReactNode } from 'react';

export type TimelineStatus = 'completed' | 'current' | 'upcoming';

export type UserApplicationStatus = 'none' | 'applied' | 'allotted' | 'refunded' | 'not_allotted';

export type MarketStatus = 'TBA' | 'UPCOMING' | 'OPEN' | 'CLOSED';

export interface TimelineStep {
  label: string;
  date: string;
  status?: TimelineStatus;
}

export interface IPODetailStats {
  issueSizeRange: string;
  priceRange: string;
  minAmount: string;
  issueDates: string;
  listedOn: string;
  listedPrice: string;
  listingGains: string;
  lotSize: string;
}

export interface IPOData {
  id: number;
  company: string;
  symbol: string;
  logo: ReactNode;
  logoBg: string;
  
  openDate: string | null;
  closeDate: string | null;
  allotmentDate: string | null;
  refundDate: string | null;
  dematDate: string | null;
  listingDate: string | null;

  issueDate: string;
  issueSize: string;
  priceRange: string;
  minInvestAmt: string;
  minInvestQty: string;
  fullDescription: string;
  status: string;
  timeline: TimelineStep[];
  details: IPODetailStats;

  userStatus?: UserApplicationStatus;
}