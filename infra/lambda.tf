resource "aws_iam_role" "lambda" {
  name = "demo-list-images-lambda-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action = "sts:AssumeRole"
      Effect = "Allow"
      Principal = {
        Service = "lambda.amazonaws.com"
      }
    }]
  })
}

resource "aws_iam_role_policy_attachment" "lambda_basic" {
  role       = aws_iam_role.lambda.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaBasicExecutionRole"
}

resource "aws_iam_role_policy" "lambda_s3_read" {
  name = "s3-read-images"
  role = aws_iam_role.lambda.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect = "Allow"
      Action = [
        "s3:GetObject",
        "s3:ListBucket",
      ]
      Resource = [
        aws_s3_bucket.images.arn,
        "${aws_s3_bucket.images.arn}/*",
      ]
    }]
  })
}

resource "null_resource" "lambda_build" {
  triggers = {
    source_hash = filemd5("${path.module}/../backend/src/list-images.ts")
  }

  provisioner "local-exec" {
    command     = "npx esbuild src/list-images.ts --bundle --platform=node --target=node20 --outfile=dist/list-images.js --external:@aws-sdk/*"
    working_dir = "${path.module}/../backend"
  }
}

data "archive_file" "lambda" {
  type        = "zip"
  source_file = "${path.module}/../backend/dist/list-images.js"
  output_path = "${path.module}/../backend/dist/lambda.zip"

  depends_on = [null_resource.lambda_build]
}

resource "aws_lambda_function" "list_images" {
  function_name = "demo-list-images"
  role          = aws_iam_role.lambda.arn
  handler       = "list-images.handler"
  runtime       = "nodejs20.x"
  timeout       = 10

  filename         = data.archive_file.lambda.output_path
  source_code_hash = data.archive_file.lambda.output_base64sha256

  environment {
    variables = {
      BUCKET_NAME = aws_s3_bucket.images.bucket
    }
  }
}
