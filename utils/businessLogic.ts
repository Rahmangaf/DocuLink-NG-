
import { DocumentType, Urgency, ChecklistItem, PricingBreakdown } from '../types';
import { addBusinessDays, format } from 'date-fns';

export const getChecklist = (docType: DocumentType, country: string): ChecklistItem[] => {
  const base: ChecklistItem[] = [
    { id: '1', text: 'Original Document', subtext: 'Must be the original hard copy.', required: true },
    { id: '2', text: 'Valid ID Copy', subtext: 'International Passport Data Page', required: true },
  ];

  if (docType === DocumentType.DegreeCertificate || docType === DocumentType.Transcript) {
    base.push({ id: '3', text: 'Affidavit of Fact', subtext: 'Sworn at a High Court in Nigeria', required: true });
  }

  if (docType === DocumentType.Transcript) {
    base.push({ id: '4', text: 'University Cover Letter', subtext: 'Addressed to the Ministry', required: true });
  }

  // Country specific logic
  if (country === 'Italy') {
    base.push({ id: '5', text: 'Declaration of Value form', required: true });
  }

  return base;
};

export const calculatePricing = (docType: DocumentType, urgency: Urgency, country: string): PricingBreakdown => {
  let base = 15000;
  let ministryFee = 5000; // MoE + MoFA average
  const handlingFee = 10000;
  const courierFee = 8500; // Local average

  if (country !== 'Nigeria') {
    // International logic if needed
  }

  let urgencyMultiplier = 1;
  if (urgency === Urgency.Express) {
    urgencyMultiplier = 1.5;
    base = base * 1.2;
  }

  const total = (base + ministryFee + handlingFee + courierFee) * urgencyMultiplier;

  return {
    base,
    ministryFee,
    handlingFee,
    courierFee,
    urgencyMultiplier,
    total: Math.round(total),
    currency: 'NGN'
  };
};

export const calculateTimeline = (urgency: Urgency) => {
  const minDays = urgency === Urgency.Express ? 3 : 7;
  const maxDays = urgency === Urgency.Express ? 5 : 14;
  
  const estimatedCompletionDate = format(addBusinessDays(new Date(), maxDays), 'MMM dd, yyyy');

  return {
    minDays,
    maxDays,
    estimatedCompletionDate
  };
};

export const generateRequestId = () => {
  return `DL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
};
