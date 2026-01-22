
export enum RequestStatus {
  Draft = 'Draft',
  AwaitingUserConfirmation = 'Awaiting User Confirmation', // Wizard complete, not submitted
  Confirmed = 'Confirmed', // Request ID generated
  AwaitingDocuments = 'Awaiting Documents', // User needs to ship
  ReceivedAtHub = 'Received at Hub',
  Submitted = 'Submitted', // Submitted to Ministry
  ProcessingMoE = 'Processing (MoE)',
  ProcessingMoFA = 'Processing (MoFA)',
  ProcessingEmbassy = 'Processing (Embassy)',
  ReadyForReturn = 'Ready for Return',
  Returned = 'Returned', // Shipped back to user
  Completed = 'Completed', // User confirmed receipt
}

export enum DocumentType {
  DegreeCertificate = 'Degree Certificate',
  Transcript = 'Academic Transcript',
  BirthCertificate = 'Birth Certificate',
  MarriageCertificate = 'Marriage Certificate',
  PoliceCharacterCertificate = 'Police Character Certificate',
  CompanyRegistration = 'Company Registration',
}

export enum Urgency {
  Regular = 'Regular',
  Express = 'Express',
}

export interface StatusEvent {
  status: RequestStatus;
  timestamp: string;
  note?: string;
  actor: 'user' | 'admin' | 'system';
}

export interface PricingBreakdown {
  base: number;
  ministryFee: number;
  handlingFee: number;
  courierFee: number;
  urgencyMultiplier: number;
  total: number;
  currency: string;
}

export interface LegalizationRequest {
  id: string;
  userId: string;
  clientName: string;
  email: string;
  documentType: DocumentType;
  destinationCountry: string;
  embassy: string;
  urgency: Urgency;
  status: RequestStatus;
  statusHistory: StatusEvent[];
  checklist: ChecklistItem[];
  pricing: PricingBreakdown;
  timeline: {
    minDays: number;
    maxDays: number;
    estimatedCompletionDate: string;
  };
  courier: {
    inboundTracking?: string;
    outboundTracking?: string;
    serviceName?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  subtext?: string;
  required: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export type ViewState = string; // Deprecated in favor of Router, kept for compatibility if needed
