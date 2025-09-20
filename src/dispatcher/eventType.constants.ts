export enum EventType {
  PAYMENT_VALIDATION = "PAYMENT_VALIDATION",
  FRAUD_DETECTION = "FRAUD_DETECTION",
  COMPLIANCE_CHECK = "COMPLIANCE_CHECK",
  TRANSACTION_ANALYSIS = "TRANSACTION_ANALYSIS",
  DOCUMENT_PROCESSING = "DOCUMENT_PROCESSING",
}

export interface EventRequest {
  eventType: EventType;
  file?: Express.Multer.File | undefined;
  data?: any;
  metadata?: {
    userId?: string;
    timestamp?: Date;
    requestId?: string;
  };
}
