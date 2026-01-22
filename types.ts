export enum RequestStatus {
  Draft = 'Draft',
  Submitted = 'Submitted',
  ReceivedAtHub = 'Received at Hub',
  ProcessingMoE = 'Processing (MoE)',
  ProcessingMoFA = 'Processing (MoFA)',
  ProcessingEmbassy = 'Processing (Embassy)',
  ReadyForReturn = 'Ready for Return',
  Completed = 'Completed',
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

export interface LegalizationRequest {
  id: string;
  userId: string;
  documentType: DocumentType;
  destinationCountry: string;
  embassy: string;
  urgency: Urgency;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
  estimatedCompletion: string;
  cost: number;
  clientName?: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  subtext?: string;
  required: boolean;
}

export interface PricingTier {
  base: number;
  expressMultiplier: number;
  currency: string;
}

export type ViewState = 
  | 'landing' 
  | 'login' 
  | 'signup' 
  | 'dashboard' 
  | 'my-requests'
  | 'history'
  | 'support'
  | 'settings'
  | 'new-request' 
  | 'shipment-instructions' 
  | 'user-request-details' 
  | 'request-completed' 
  | 'admin-dashboard' 
  | 'admin-requests'
  | 'admin-customers'
  | 'admin-logistics'
  | 'admin-liaison'
  | 'admin-request-details';