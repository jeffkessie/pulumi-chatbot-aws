#!/bin/bash
set -e




docker run --rm \
  -e AWS_ACCESS_KEY_ID=$AWS_ACCESS_KEY_ID \
  -e AWS_SECRET_ACCESS_KEY=$AWS_SECRET_ACCESS_KEY \
  -e AWS_REGION=us-$AWS_REGION \
  pulumi-chat

# Fetches the value of the url output you defined in your Pulumi program.
API_URL=$(pulumi stack output url)


curl -X POST "$API_URL/chat" \
  -H "Content-Type: application/json" \
  -d '{"message":"What is AWS?"}'
