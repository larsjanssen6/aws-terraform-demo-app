import { S3Client, ListObjectsV2Command, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import type { APIGatewayProxyHandler } from "aws-lambda";

const s3 = new S3Client({});
const BUCKET_NAME = process.env.BUCKET_NAME!;
const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg"];

export const handler: APIGatewayProxyHandler = async () => {
  try {
    const { Contents: objects = [] } = await s3.send(
      new ListObjectsV2Command({ Bucket: BUCKET_NAME })
    );

    const images = await Promise.all(
      objects
        .filter((obj) => {
          const key = obj.Key?.toLowerCase() ?? "";
          return IMAGE_EXTENSIONS.some((ext) => key.endsWith(ext));
        })
        .map(async (obj) => ({
          key: obj.Key,
          url: await getSignedUrl(
            s3,
            new GetObjectCommand({ Bucket: BUCKET_NAME, Key: obj.Key }),
            { expiresIn: 300 }
          ),
          size: obj.Size,
          lastModified: obj.LastModified?.toISOString(),
        }))
    );

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ images }),
    };
  } catch (error) {
    console.error("Error listing images:", error);
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Kon afbeeldingen niet ophalen" }),
    };
  }
};
