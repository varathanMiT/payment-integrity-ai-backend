# Payment Integrity AI Backend

A Node.js backend service that processes various payment integrity events through a wrapper controller system.

## Features

- **Event-driven architecture**: Process different types of payment integrity events
- **File upload support**: Handle file uploads for document processing
- **Modular controllers**: Separate controllers for different event types
- **Type safety**: Full TypeScript implementation
- **Flexible routing**: Automatic routing based on event types

## Supported Event Types

- `PAYMENT_VALIDATION`: Validate payment transactions
- `FRAUD_DETECTION`: Detect fraudulent activities
- `COMPLIANCE_CHECK`: Perform regulatory compliance checks
- `TRANSACTION_ANALYSIS`: Analyze transaction patterns
- `DOCUMENT_PROCESSING`: Process uploaded documents

## Installation

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Build for production
npm run build

# Run production build
npm start
```

## API Endpoints

### Health Check
```http
GET /health
```

### Get Supported Events
```http
GET /events/supported
```

### Process Event (Main Endpoint)
```http
POST /process
Content-Type: application/json

{
  "eventType": "PAYMENT_VALIDATION",
  "data": {
    "transactionId": "tx_123",
    "amount": 1000.00
  }
}
```

### Process Event with File Upload
```http
POST /process
Content-Type: multipart/form-data

eventType: FRAUD_DETECTION
file: [uploaded file]
data: {"userId": "user_123"}
```

## Usage Examples

### 1. Payment Validation with JSON Data
```bash
curl -X POST http://localhost:3000/process \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "PAYMENT_VALIDATION",
    "data": {
      "transactionId": "tx_123",
      "amount": 1000.00
    }
  }'
```

### 2. Fraud Detection with File Upload
```bash
curl -X POST http://localhost:3000/process \
  -F "eventType=FRAUD_DETECTION" \
  -F "file=@transactions.csv" \
  -F "data={\"userId\": \"user_123\"}"
```

### 3. Compliance Check
```bash
curl -X POST http://localhost:3000/process \
  -H "Content-Type: application/json" \
  -d '{
    "eventType": "COMPLIANCE_CHECK",
    "data": {
      "customerId": "cust_456",
      "documentType": "KYC"
    }
  }'
```

## Architecture

```
src/
├── app/
│   ├── index.ts              # Main server entry point
│   └── wrapperController.ts  # Main wrapper controller
├── controllers/              # Event-specific controllers
│   ├── paymentValidationController.ts
│   ├── fraudDetectionController.ts
│   └── complianceCheckController.ts
├── dispatcher/
│   ├── eventType.constants.ts    # Event types and interfaces
│   └── routeByEventType.ts       # Event routing logic
```

## Response Format

All endpoints return responses in the following format:

```json
{
  "status": "success|error",
  "message": "Description of the result",
  "result": {
    // Event-specific result data
  },
  "metadata": {
    "userId": "user_id",
    "timestamp": "2025-09-20T10:30:00.000Z",
    "requestId": "req_1695204600000_abc123xyz"
  }
}
```

## File Upload Support

The service supports the following file types:
- CSV files (`text/csv`)
- JSON files (`application/json`)
- Text files (`text/plain`)
- PDF files (`application/pdf`)
- Excel files (`.xlsx`, `.xls`)

Maximum file size: 10MB

## Development

The project uses TypeScript with strict mode enabled. All controllers are designed to be modular and easily extensible.

To add a new event type:
1. Add the event type to `EventType` enum in `eventType.constants.ts`
2. Create a new controller in the `controllers/` directory
3. Add the routing logic in `routeByEventType.ts`

## Environment Variables

- `PORT`: Server port (default: 3000)
