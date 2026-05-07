export type ComplaintChannel = 'whatsapp' | 'web' | 'kiosk';

export interface ComplaintDraft {
  category: string;
  channel: ComplaintChannel;
  description: string;
  location?: string;
}