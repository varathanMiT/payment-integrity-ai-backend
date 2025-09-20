import { EventType, EventRequest } from "./eventType.constants";
import { PaymentValidationController } from "../controllers/paymentValidationController";
import { FraudDetectionController } from "../controllers/fraudDetectionController";
import { ComplianceCheckController } from "../controllers/complianceCheckController";

export class EventDispatcher {
  static async dispatchEvent(eventRequest: EventRequest): Promise<any> {
    try {
      console.log(`Dispatching event: ${eventRequest.eventType}`);

      switch (eventRequest.eventType) {
        case EventType.PAYMENT_VALIDATION:
          return await PaymentValidationController.processPaymentValidation(
            eventRequest
          );

        case EventType.FRAUD_DETECTION:
          return await FraudDetectionController.processFraudDetection(
            eventRequest
          );

        case EventType.COMPLIANCE_CHECK:
          return await ComplianceCheckController.processComplianceCheck(
            eventRequest
          );

        case EventType.TRANSACTION_ANALYSIS:
          // For demo purposes, using payment validation logic
          console.log(
            "Transaction Analysis - using payment validation logic as sample"
          );
          return await PaymentValidationController.processPaymentValidation(
            eventRequest
          );

        case EventType.DOCUMENT_PROCESSING:
          // For demo purposes, using compliance check logic
          console.log(
            "Document Processing - using compliance check logic as sample"
          );
          return await ComplianceCheckController.processComplianceCheck(
            eventRequest
          );

        default:
          throw new Error(`Unsupported event type: ${eventRequest.eventType}`);
      }
    } catch (error) {
      console.error("Error in event dispatcher:", error);
      return {
        status: "error",
        message: "Event processing failed",
        error: error instanceof Error ? error.message : "Unknown error",
        eventType: eventRequest.eventType,
      };
    }
  }

  static getSupportedEventTypes(): EventType[] {
    return Object.values(EventType);
  }

  static isValidEventType(eventType: string): boolean {
    return Object.values(EventType).includes(eventType as EventType);
  }
}
