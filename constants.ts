import { DocumentType, RequestStatus, Urgency, LegalizationRequest, ChecklistItem } from './types';

export const MOCK_REQUESTS: LegalizationRequest[] = [
  {
    id: 'REQ-2024-001',
    userId: 'user-1',
    documentType: DocumentType.DegreeCertificate,
    destinationCountry: 'United Kingdom',
    embassy: 'UK High Commission',
    urgency: Urgency.Regular,
    status: RequestStatus.ProcessingMoFA,
    createdAt: '2024-05-10T10:00:00Z',
    updatedAt: '2024-05-15T14:30:00Z',
    estimatedCompletion: '2024-05-25',
    cost: 45000
  },
  {
    id: 'REQ-2024-002',
    userId: 'user-1',
    documentType: DocumentType.PoliceCharacterCertificate,
    destinationCountry: 'Canada',
    embassy: 'Canadian High Commission',
    urgency: Urgency.Express,
    status: RequestStatus.ReceivedAtHub,
    createdAt: '2024-05-18T09:00:00Z',
    updatedAt: '2024-05-19T11:20:00Z',
    estimatedCompletion: '2024-05-22',
    cost: 75000
  },
  {
    id: 'REQ-2024-003',
    userId: 'user-2',
    documentType: DocumentType.Transcript,
    destinationCountry: 'USA',
    embassy: 'US Embassy',
    urgency: Urgency.Regular,
    status: RequestStatus.Completed,
    createdAt: '2024-04-01T10:00:00Z',
    updatedAt: '2024-04-15T14:30:00Z',
    estimatedCompletion: '2024-04-15',
    cost: 50000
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