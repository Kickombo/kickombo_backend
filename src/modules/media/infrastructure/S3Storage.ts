import { DeleteObjectCommand, HeadObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { UploadTarget } from "../domain";
import { MediaStorage, StoredObject } from "../ports";

export interface S3Settings {
  bucket: string;
  region: string;
  endpoint?: string; // Cloudflare R2: https://<account>.r2.cloudflarestorage.com
  accessKeyId: string;
  secretAccessKey: string;
  publicBaseUrl: string; // where files are served from (bucket public URL or CDN)
}

/** Any S3-compatible store: Cloudflare R2, AWS S3, MinIO. The app uploads with a presigned PUT */
export class S3Storage implements MediaStorage {
  private client: S3Client;

  constructor(private settings: S3Settings, private now: () => number = Date.now) {
    this.client = new S3Client({
      region: settings.region,
      endpoint: settings.endpoint,
      forcePathStyle: Boolean(settings.endpoint),
      credentials: { accessKeyId: settings.accessKeyId, secretAccessKey: settings.secretAccessKey },
    });
  }

  async uploadTarget(key: string, mimeType: string, sizeBytes: number, expiresAt: Date): Promise<UploadTarget> {
    const command = new PutObjectCommand({ Bucket: this.settings.bucket, Key: key, ContentType: mimeType, ContentLength: sizeBytes });
    const expiresIn = Math.max(1, Math.floor((expiresAt.getTime() - this.now()) / 1000));
    // Signing Content-Type and Content-Length means the store rejects any other file
    const url = await getSignedUrl(this.client, command, { expiresIn, signableHeaders: new Set(["content-type", "content-length"]) });
    return { url, method: "PUT", headers: { "Content-Type": mimeType }, expires_at: expiresAt };
  }

  async stat(key: string): Promise<StoredObject | null> {
    try {
      const head = await this.client.send(new HeadObjectCommand({ Bucket: this.settings.bucket, Key: key }));
      return { size_bytes: Number(head.ContentLength ?? 0) };
    } catch (error) {
      if ((error as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode === 404) return null;
      throw error;
    }
  }

  publicUrl(key: string): string {
    return `${this.settings.publicBaseUrl.replace(/\/$/, "")}/${key}`;
  }

  async remove(key: string): Promise<void> {
    await this.client.send(new DeleteObjectCommand({ Bucket: this.settings.bucket, Key: key }));
  }
}
