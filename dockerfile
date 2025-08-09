FROM public.ecr.aws/lambda/nodejs:18


COPY index.js ${LAMBDA_TASK_ROOT}


CMD ["index.handler"]


## Since AWS Lambda’s Node.js runtime (and the base Docker image) runs JavaScript, you must compile your TypeScript (index.ts) into JavaScript (index.js) before building the Docker image. ##