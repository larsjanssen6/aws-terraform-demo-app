# AWS Demo — Image Gallery

Een serverless image gallery gebouwd op AWS. Gebruikers loggen in via Cognito en bekijken afbeeldingen uit een privé S3 bucket via presigned URLs.

## Architectuur

```
Browser → CloudFront → /         → S3 (frontend)
                     → /api/*    → API Gateway → Lambda → S3 (images)
```

## AWS Services

| Service | Doel |
|---|---|
| **Cognito** | Gebruikersregistratie en authenticatie (JWT tokens) |
| **S3** | Opslag voor afbeeldingen (privé) en hosting van de frontend |
| **Lambda** | Haalt afbeeldingen op uit S3 en genereert presigned URLs |
| **API Gateway** | REST API met Cognito token validatie |
| **CloudFront** | CDN dat frontend en API op één domein samenbrengt |

## Tech stack

- **Frontend:** React, TypeScript, AWS Amplify UI
- **Backend:** Node.js 20, TypeScript (Lambda)
- **Infra:** Terraform

## Deployen

```bash
# Infrastructuur
cd infra
terraform init
terraform plan
terraform apply

# Frontend bouwen en uploaden
cd ../frontend
npm run build
aws s3 sync dist/ s3://$(cd ../infra && terraform output -raw frontend_bucket_name)
```

Na `terraform apply` verschijnen de outputs (user pool ID, CloudFront URL, etc.). Vul deze in bij `frontend/src/aws-config.ts`.

## Opruimen

```bash
cd infra
terraform destroy
```
