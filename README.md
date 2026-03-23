# oddball-code-challenge-repo-1774036199830-somerville-junior-devops-engineer

# DevOps Coding Challenge

## Problem Description
Joseph, this coding challenge is designed for a **Junior Devops Engineer** position and is scoped for a **junior level** candidate to complete in approximately **90 minutes**.

Your task is to complete and validate a small infrastructure-as-code and containerization setup that reflects common entry-level DevOps responsibilities. The challenge focuses primarily on the job requirements: **AWS, Terraform, Docker, EC2, S3, RDS, and ECR**, while keeping the implementation size appropriate for a junior engineer.

You are provided with starter files for:
- A simple Dockerized Node.js application
- Terraform configuration that provisions AWS resources
- Basic project configuration files

The goal is to:
1. Review and understand the provided application and infrastructure starter code
2. Complete the Terraform configuration so it is ready to provision a simple AWS environment
3. Ensure the application can be built into a Docker image
4. Document the deployment flow clearly

This challenge is tailored toward practical DevOps fundamentals such as containerization, infrastructure as code, cloud resource configuration, and deployment thinking.

## Requirements
Complete the following tasks:

1. **Terraform Infrastructure Completion**
   - Review the Terraform starter in `infra/main.tf`
   - Configure resources for:
     - **EC2** instance
     - **S3** bucket
     - **RDS** instance
     - **ECR** repository
   - Move Variables and Outputs to separate files for better organization
   - Deploy the infrastructure to the AWS account provided.

2. **Docker Application Validation**
    - Review the provided Node.js app in `src/app.ts`
    - Confirm the Docker image builds successfully using the provided `Dockerfile`
    - Ensure the container exposes the expected application port
    - Build and run the Docker container locally to verify it works as expected!

3. **Github Actions Workflow**
   - Create a simple GitHub Actions workflow that:
     - Builds the Docker image from the provided `Dockerfile`
     - Pushes the image to ECR
     - Validates the Terraform configuration (e.g., using `terraform validate`)

4. **Stretch Goal (Optional)**
   - If time allows, write a simple script or command that would run the Docker container on the provisioned EC2 instance using the image from ECR.

## Technical Specifications
- Language/runtime for app: **Node.js + TypeScript**
- Containerization: **Docker**
- Infrastructure as Code: **Terraform**
- Cloud provider: **AWS**
- AWS services in scope:
  - EC2
  - S3
  - RDS
  - ECR

### Provided Starter Files
You have been given these starter files:
- `package.json`
- `tsconfig.json`
- `src/app.ts`
- `Dockerfile`
- `infra/main.tf`

### Expected Constraints
- Keep the solution at a **junior level** of complexity
- Aim for something realistically completable in **90 minutes**
- Do not over-engineer networking or security configurations
- Focus on correctness, clarity, and maintainability

## Evaluation Criteria
Your submission will be evaluated on:

1. **Correctness**
   - Terraform syntax is valid and logically structured
   - Docker configuration builds and runs successfully
   - AWS resources included match the challenge requirements

2. **Readability**
   - Clear naming conventions
   - Reasonable organization of Terraform blocks and variables
   - Simple, understandable implementation

3. **DevOps Fundamentals**
   - Demonstrates understanding of Docker image workflow
   - Demonstrates basic Terraform usage for AWS
   - Shows awareness of how EC2, S3, RDS, and ECR work together

4. **Practicality**
   - Solution is scoped appropriately for a **Junior Devops Engineer**
   - Avoids unnecessary complexity
   - Reflects a realistic junior engineer approach

## Submission Instructions
Please submit:

1. Your completed code files
2. Any Terraform updates you made
3. A short note including:
   - How to build and run the Docker container locally
   - How to initialize and validate the Terraform configuration
   - A brief explanation of how the Docker image would be pushed to ECR and then run on EC2
   - Any assumptions you made

If you add files, keep the structure simple and clearly named.
