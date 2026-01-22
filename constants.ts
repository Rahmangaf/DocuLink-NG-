
import { DocumentType, RequestStatus, Urgency, LegalizationRequest, ChecklistItem } from './types';

export const MOCK_REQUESTS: LegalizationRequest[] = [
  {
    id: 'REQ-2024-001',
    userId: 'user-1',
    clientName: 'User One',
    email: 'user1@example.com',
    documentType: DocumentType.DegreeCertificate,
    destinationCountry: 'United Kingdom',
    embassy: 'UK High Commission',
    urgency: Urgency.Regular,
    status: RequestStatus.ProcessingMoFA,
    createdAt: '2024-05-10T10:00:00Z',
    updatedAt: '2024-05-15T14:30:00Z',
    timeline: {
      minDays: 5,
      maxDays: 7,
      estimatedCompletionDate: '2024-05-25'
    },
    pricing: {
      base: 15000,
      ministryFee: 10000,
      handlingFee: 12000,
      courierFee: 8000,
      urgencyMultiplier: 1,
      total: 45000,
      currency: 'NGN'
    },
    checklist: [],
    statusHistory: [],
    courier: {}
  },
  {
    id: 'REQ-2024-002',
    userId: 'user-1',
    clientName: 'User One',
    email: 'user1@example.com',
    documentType: DocumentType.PoliceCharacterCertificate,
    destinationCountry: 'Canada',
    embassy: 'Canadian High Commission',
    urgency: Urgency.Express,
    status: RequestStatus.ReceivedAtHub,
    createdAt: '2024-05-18T09:00:00Z',
    updatedAt: '2024-05-19T11:20:00Z',
    timeline: {
      minDays: 2,
      maxDays: 3,
      estimatedCompletionDate: '2024-05-22'
    },
    pricing: {
      base: 18000,
      ministryFee: 10000,
      handlingFee: 15000,
      courierFee: 12000,
      urgencyMultiplier: 1.5,
      total: 75000,
      currency: 'NGN'
    },
    checklist: [],
    statusHistory: [],
    courier: {}
  },
  {
    id: 'REQ-2024-003',
    userId: 'user-2',
    clientName: 'User Two',
    email: 'user2@example.com',
    documentType: DocumentType.Transcript,
    destinationCountry: 'USA',
    embassy: 'US Embassy',
    urgency: Urgency.Regular,
    status: RequestStatus.Completed,
    createdAt: '2024-04-01T10:00:00Z',
    updatedAt: '2024-04-15T14:30:00Z',
    timeline: {
      minDays: 5,
      maxDays: 7,
      estimatedCompletionDate: '2024-04-15'
    },
    pricing: {
      base: 15000,
      ministryFee: 10000,
      handlingFee: 15000,
      courierFee: 10000,
      urgencyMultiplier: 1,
      total: 50000,
      currency: 'NGN'
    },
    checklist: [],
    statusHistory: [],
    courier: {}
  }
];

export const CHECKLISTS: Record<string, ChecklistItem[]> = {
  general: [
    { id: '1', text: 'Original Document', required: true },
    { id: '2', text: 'Photocopy of Data Page of International Passport', required: true },
    { id: '3', text: 'Sworn Affidavit (if applicable)', required: false },
  ],
  education: [
    { id: '4', text: 'Letter from University Registrar', required: true },
    { id: '5', text: 'WAEC/NECO Certificate (for undergraduate)', required: false },
  ],
  mofa: [
    { id: '6', text: 'Remita Payment Receipt for MoFA', required: true },
  ]
};

export const PRICING = {
  handlingFee: 15000,
  mofaFee: 5000, // Estimate
  moeFee: 5000, // Estimate
  courierLocal: 8000,
  courierIntl: 45000,
};
