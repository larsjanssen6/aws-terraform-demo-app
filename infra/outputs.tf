output "user_pool_id" {
  value = aws_cognito_user_pool.demo.id
}

output "user_pool_client_id" {
  value = aws_cognito_user_pool_client.demo.id
}

output "api_url" {
  value = aws_api_gateway_stage.prod.invoke_url
}

output "region" {
  value = data.aws_region.current.name
}

output "image_bucket_name" {
  value = aws_s3_bucket.images.bucket
}

output "frontend_bucket_name" {
  value = aws_s3_bucket.frontend.bucket
}

output "cloudfront_url" {
  value = "https://${aws_cloudfront_distribution.frontend.domain_name}"
}
