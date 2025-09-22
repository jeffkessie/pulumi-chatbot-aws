# Serverless AWS Chatbot with Pulumi IaC

[![Pulumi](https://img.shields.io/badge/pulumi-infra%20as%20code-f04e35)](https://www.pulumi.com/)
[![AWS](https://img.shields.io/badge/AWS-serverless-ff9900)](https://aws.amazon.com)
[![TypeScript](https://img.shields.io/badge/typescript-4.9+-3178c6)](https://www.typescriptlang.org/)

A lightweight, serverless chatbot application deployed on AWS using Pulumi for Infrastructure as Code. Features include:
- Serverless architecture with AWS Lambda and API Gateway
- CORS support for web frontend integration
- Predefined Q&A knowledge base
- Secure configuration management
- Containerized deployment option
- Infrastructure as Code with TypeScript


## Key Components

### 1. Infrastructure as Code (Pulumi)
- **AWS Resources**:
  - `AWS.Lambda.Function`: Chatbot logic handler
  - `AWS.APIGateway.RestApi`: HTTP endpoint with CORS support
  - `AWS.IAM.Role`: Least-privilege execution role
- **Security**:
  - Environment variables encrypted via Pulumi secrets
  - Resource policies enforcing encryption-at-rest
  - Input validation for all API requests
- **Deployment**:
  - Single-command provisioning: `pulumi up`
  - Environment-specific configuration

### 2. Chatbot Engine (Node.js)
```typescript
exports.handler = async (event) => {
  // Validate input
  if (!isValidRequest(event)) {
    return { statusCode: 400, body: 'Invalid request' };
  }
  
  // Process question
  const { question } = JSON.parse(event.body);
  const response = getAnswer(question) || "I don't understand that question";
  
  // Return response
  return {
    statusCode: 200,
    headers: { 
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*' 
    },
    body: JSON.stringify({ response })
  };
};
 ```


### 3. Clone Repository
```bash
git clone https://github.com/jeffkessie/pulumi-chatbot-aws.git
cd aws-chatbot-pulumi 
```

## **4. Infrastructure Provisioning and Security**

- **AWS Resources Provisioned:**
  - Lambda Function to handle chatbot logic  
  - API Gateway HTTP API for `/chat` endpoint with CORS support  
  - IAM Role and Policies following least-privilege principle  

- **Security Measures:**
  - Environment variables secured with Pulumi secrets  
  - Data encrypted at rest using AWS KMS  
  - Input validation on all API requests  
  

## **5. Deployment (Pulumi)**
  - Commands to provision:  
  ```bash
  pulumi up
  pulumi logs -f

  ```


---

This Node.js Lambda function acts as the chatbot’s backend logic, processing incoming HTTP requests via API Gateway and returning appropriate responses.

Input Validation (isValidRequest)

The first security checkpoint is the call to isValidRequest(event), which (presumably) validates that the incoming request meets expected criteria — such as correct HTTP method, content type, presence of required fields, and safe data formats.

This is a fundamental defense against injection attacks, malformed data, or unauthorized API calls. Validating inputs early prevents downstream processing of malicious payloads. This supports defense in depth by minimizing the attack surface and ensuring only legitimate traffic is processed. The function returns a response with HTTP status 200 only if input is valid, otherwise 400 — enforcing strict protocol adherence and minimizing ambiguous states that can be exploited.

The Access-Control-Allow-Origin: * header allows cross-origin browser clients to access the API, facilitating web frontend integration while balancing CORS policy needs. This is a security flaw and in enterprise settings should ideally be restricted to trusted domains to reduce risk of cross-site attacks. Logging, monitoring, and auditing can be integrated with AWS CloudWatch and CloudTrail for incident response and compliance.



## **6. Demo**

![Chatbot Architecture](demo/demo.png)



---

MIT License

Copyright (c) 2025 [Cloud Commercial Holdings LLC]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


---
