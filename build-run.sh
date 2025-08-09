#!/bin/bash


tsc index.ts


docker build -t pulumi-chat .


docker run -p 9000:8080 pulumi-chat
