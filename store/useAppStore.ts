
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { User, LegalizationRequest, RequestStatus, DocumentType, Urgency } from '../types';
import { calculatePricing, calculateTimeline, getChecklist, generateRequestId } from '../utils/businessLogic';

interface AppState {
  user: User | null;
  requests: LegalizationRequest[];
  currentDraft: Partial<LegalizationRequest> | null;
  
  // Auth Actions
  login: (email: string, role: 'user' | 'admin') => void;
  logout: () => void;
  
  // Request Actions
  startDraft: () => void;
  updateDraft: (data: Partial<LegalizationRequest>) => void;
  submitDraft: () => string; // Returns new ID
  updateRequestStatus: (id: string, status: RequestStatus, note?: string) => void;
  updateCourier: (id: string, tracking: string, type: 'inbound' | 'outbound') => void;
  
  // Getters (in components, we use selectors, but helper functions here)
  getRequestById: (id: string) => LegalizationRequest | undefined;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      user: null,
      requests: [],
      currentDraft: null,

      login: (email, role) => {
        set({ 
          user: { 
            id: 'u-' + Math.random(), 
            name: email.split('@')[0], 
            email, 
            role 
          } 
        });
      },

      logout: () => set({ user: null }),

      startDraft: () => {
        set({ currentDraft: { urgency: Urgency.Regular } });
      },

      updateDraft: (data) => {
        set((state) => ({ currentDraft: { ...state.currentDraft, ...data } }));
      },

      submitDraft: () => {
        const { currentDraft, user } = get();
        if (!currentDraft || !user) throw new Error("No draft or user");

        const id = generateRequestId();
        const docType = currentDraft.documentType as DocumentType;
        const urgency = currentDraft.urgency as Urgency;
        const country = currentDraft.destinationCountry || 'Nigeria';

        const pricing = calculatePricing(docType, urgency, country);
        const timeline = calculateTimeline(urgency);
        const checklist = getChecklist(docType, country);

        const newRequest: LegalizationRequest = {
          id,
          userId: user.id,
          clientName: user.name,
          email: user.email,
          documentType: docType,
          destinationCountry: country,
          embassy: currentDraft.embassy || 'N/A',
          urgency: urgency,
          status: RequestStatus.AwaitingDocuments,
          statusHistory: [{ 
            status: RequestStatus.AwaitingDocuments, 
            timestamp: new Date().toISOString(), 
            actor: 'system',
            note: 'Request created'
          }],
          checklist,
          pricing,
          timeline,
          courier: {},
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({ 
          requests: [newRequest, ...state.requests],
          currentDraft: null 
        }));

        return id;
      },

      updateRequestStatus: (id, status, note) => {
        set((state) => ({
          requests: state.requests.map(req => {
            if (req.id !== id) return req;
            return {
              ...req,
              status,
              updatedAt: new Date().toISOString(),
              statusHistory: [
                {
                  status,
                  timestamp: new Date().toISOString(),
                  actor: state.user?.role || 'system',
                  note
                },
                ...req.statusHistory
              ]
            };
          })
        }));
      },

      updateCourier: (id, tracking, type) => {
         set((state) => ({
          requests: state.requests.map(req => {
            if (req.id !== id) return req;
            const courierUpdate = type === 'inbound' ? { inboundTracking: tracking } : { outboundTracking: tracking };
            
            // Auto update status if inbound tracking is provided
            let newStatus = req.status;
            let historyToAdd = [];
            
            if (type === 'inbound' && req.status === RequestStatus.AwaitingDocuments) {
                newStatus = RequestStatus.ReceivedAtHub;
                historyToAdd.push({
                    status: newStatus,
                    timestamp: new Date().toISOString(),
                    actor: 'user',
                    note: `Inbound Courier: ${tracking}`
                });
            }

            return {
              ...req,
              courier: { ...req.courier, ...courierUpdate },
              status: newStatus,
              statusHistory: historyToAdd.length > 0 ? [...historyToAdd, ...req.statusHistory] : req.statusHistory
            };
          })
        }));
      },

      getRequestById: (id) => get().requests.find(r => r.id === id),
    }),
    {
      name: 'doculink-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
