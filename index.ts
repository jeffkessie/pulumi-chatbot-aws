import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";


const lambdaRole = new aws.iam.Role("lambdaRole", {
  assumeRolePolicy: JSON.stringify({
    Version: "2012-10-17",
    Statement: [{
      Action: "sts:AssumeRole",
      Principal: { Service: "lambda.amazonaws.com" },
      Effect: "Allow",
    }],
  }),
});

new aws.iam.RolePolicyAttachment("lambdaBasicExec", {
  role: lambdaRole.name,
  policyArn: "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole",
});

const handlerCode = `
const qa = [
  { question: "How are you?", answer: "I'm doing great, thanks!" },
  { question: "What is AWS?", answer: "AWS is Amazon Web Services." },
  { question: "Who created you?", answer: "" }
];

exports.handler = async (event) => {
  // Handle OPTIONS preflight request
  if (event.requestContext.http.method === "OPTIONS") {
    return {
      statusCode: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST,OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
      body: "",
    };
  }

  const body = event.body ? JSON.parse(event.body) : {};
  const msg = (body.message || "").toLowerCase();

  const match = qa.find(q => q.question.toLowerCase() === msg);
  const reply = match ? match.answer : "Sorry, I don't understand that.";

  return {
    statusCode: 200,
    headers: { 
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    },
    body: JSON.stringify({ reply }),
  };
};
`;


const botLambda = new aws.lambda.Function("botHandler", {
  runtime: "nodejs18.x",
  role: lambdaRole.arn,
  handler: "index.handler",
  code: new pulumi.asset.AssetArchive({
    "index.js": new pulumi.asset.StringAsset(handlerCode),
  }),
});


const api = new aws.apigatewayv2.Api("chatApi", { protocolType: "HTTP" });

const integration = new aws.apigatewayv2.Integration("lambdaIntegration", {
  apiId: api.id,
  integrationType: "AWS_PROXY",
  integrationUri: botLambda.arn,
  integrationMethod: "POST",
  payloadFormatVersion: "2.0",
});


new aws.apigatewayv2.Route("chatRoute", {
  apiId: api.id,
  routeKey: "POST /chat",
  target: pulumi.interpolate`integrations/${integration.id}`,
});


new aws.apigatewayv2.Route("optionsChatRoute", {
  apiId: api.id,
  routeKey: "OPTIONS /chat",
  target: pulumi.interpolate`integrations/${integration.id}`,
});


new aws.apigatewayv2.Stage("defaultStage", {
  apiId: api.id,
  name: "$default",
  autoDeploy: true,
});


new aws.lambda.Permission("apiGwInvokeLambda", {
  action: "lambda:InvokeFunction",
  function: botLambda.name,
  principal: "apigateway.amazonaws.com",
  sourceArn: pulumi.interpolate`${api.executionArn}/*/*`,
});

export const url = api.apiEndpoint;
