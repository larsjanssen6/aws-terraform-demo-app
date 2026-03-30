import { fetchAuthSession } from "aws-amplify/auth";
import { awsConfig } from "../aws-config";

export interface ImageItem {
  key: string;
  url: string;
  size: number;
  lastModified: string;
}

export async function fetchImages(): Promise<ImageItem[]> {
  const session = await fetchAuthSession();
  const token = session.tokens?.idToken?.toString();

  if (!token) {
    throw new Error("Geen geldig token — ben je ingelogd?");
  }

  const response = await fetch(`${awsConfig.apiUrl}/api/images`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`API fout: ${response.status}`);
  }

  const data = await response.json();
  return data.images;
}
