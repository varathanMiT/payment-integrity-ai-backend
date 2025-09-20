import express, { Application, Request, Response } from "express";
import cors from "cors";
import multer from "multer";
import { WrapperController } from "./wrapperController";

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Configure multer for file uploads
const upload = multer({
  dest: "uploads/",
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    // Allow common file types for payment integrity processing
    const allowedTypes = [
      "text/csv",
      "application/json",
      "text/plain",
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-excel",
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`File type ${file.mimetype} not supported`));
    }
  },
});

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Routes
app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Payment Integrity AI Backend",
    version: "1.0.0",
    endpoints: {
      health: "/health",
      events: "/events",
      supportedEvents: "/events/supported",
      processEvent: "POST /process",
    },
  });
});

// Health check endpoint
app.get("/health", WrapperController.healthCheck);

// Get supported event types
app.get("/events/supported", WrapperController.getSupportedEvents);

// Main processing endpoint - handles both file uploads and JSON data
app.post("/process", upload.single("file"), WrapperController.handleEvent);

// Error handling middleware
app.use((error: any, req: Request, res: Response, next: any): void => {
  console.error("Unhandled error:", error);

  if (error instanceof multer.MulterError) {
    if (error.code === "LIMIT_FILE_SIZE") {
      res.status(400).json({
        status: "error",
        message: "File too large. Maximum size is 10MB.",
      });
      return;
    }
  }

  res.status(500).json({
    status: "error",
    message: "Internal server error",
    error: error.message || "Unknown error",
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    status: "error",
    message: "Endpoint not found",
    availableEndpoints: {
      health: "GET /health",
      supportedEvents: "GET /events/supported",
      processEvent: "POST /process",
    },
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Payment Integrity AI Backend server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/health`);
  console.log(`🔧 Supported events: http://localhost:${PORT}/events/supported`);
  console.log(`⚡ Process endpoint: http://localhost:${PORT}/process`);
});

export default app;
