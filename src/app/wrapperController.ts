import { Request, Response } from "express";
import { EventDispatcher } from "../dispatcher/routeByEventType";
import { EventType, EventRequest } from "../dispatcher/eventType.constants";

export class WrapperController {
  /**
   * Main endpoint to handle all event processing requests
   * Accepts eventType and optional file upload
   */
  static async handleEvent(req: Request, res: Response): Promise<void> {
    try {
      const { eventType, data } = req.body;
      const file = req.file;

      // Validate event type
      if (!eventType) {
        res.status(400).json({
          status: "error",
          message: "Event type is required",
          supportedEventTypes: EventDispatcher.getSupportedEventTypes(),
        });
        return;
      }

      if (!EventDispatcher.isValidEventType(eventType)) {
        res.status(400).json({
          status: "error",
          message: `Invalid event type: ${eventType}`,
          supportedEventTypes: EventDispatcher.getSupportedEventTypes(),
        });
        return;
      }

      // Create event request object
      const eventRequest: EventRequest = {
        eventType: eventType as EventType,
        file,
        data,
        metadata: {
          userId: (req.headers["x-user-id"] as string) || "anonymous",
          timestamp: new Date(),
          requestId: `req_${Date.now()}_${Math.random()
            .toString(36)
            .substr(2, 9)}`,
        },
      };

      console.log(
        `Received request - Event: ${eventType}, File: ${
          file?.originalname || "none"
        }`
      );

      // Dispatch to appropriate controller
      const result = await EventDispatcher.dispatchEvent(eventRequest);

      res.status(200).json({
        ...result,
        metadata: eventRequest.metadata,
      });
    } catch (error) {
      console.error("Error in wrapper controller:", error);
      res.status(500).json({
        status: "error",
        message: "Internal server error",
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
  }

  /**
   * Health check endpoint
   */
  static async healthCheck(req: Request, res: Response): Promise<void> {
    res.status(200).json({
      status: "healthy",
      service: "payment-integrity-ai-backend",
      timestamp: new Date().toISOString(),
      supportedEventTypes: EventDispatcher.getSupportedEventTypes(),
    });
  }

  /**
   * Get supported event types
   */
  static async getSupportedEvents(req: Request, res: Response): Promise<void> {
    res.status(200).json({
      status: "success",
      supportedEventTypes: EventDispatcher.getSupportedEventTypes(),
      description: "List of all supported event types for processing",
    });
  }
}
