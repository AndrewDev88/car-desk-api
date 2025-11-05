import { randomUUID } from 'crypto';

export interface MediaFileProps {
  id?: string;
  vehicleId: string;
  ownerId: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  path: string;
  createdAt?: Date;
}

export class MediaFile {
  public readonly id: string;
  public readonly vehicleId: string;
  public readonly ownerId: string;
  public filename: string;
  public readonly originalName: string;
  public readonly mimeType: string;
  public readonly size: number;
  public readonly path: string;
  public readonly createdAt: Date;

  private constructor(props: MediaFileProps) {
    this.id = props.id ?? randomUUID();
    this.vehicleId = props.vehicleId;
    this.ownerId = props.ownerId;
    this.filename = props.filename;
    this.originalName = props.originalName;
    this.mimeType = props.mimeType;
    this.size = props.size;
    this.path = props.path;
    this.createdAt = props.createdAt ?? new Date();
  }

  static create(props: MediaFileProps): MediaFile {
    return new MediaFile(props);
  }
}