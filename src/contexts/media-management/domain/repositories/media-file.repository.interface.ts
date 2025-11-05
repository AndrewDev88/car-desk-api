import { MediaFile } from '../models/media-file.model';

export const MEDIA_FILE_REPOSITORY = Symbol('MEDIA_FILE_REPOSITORY');

export interface MediaFileRepository {
  save(file: MediaFile): Promise<MediaFile>;
  findByVehicle(vehicleId: string): Promise<MediaFile[]>;
  findPrimaryByVehicle(vehicleId: string): Promise<MediaFile | null>;
  findById(id: string): Promise<MediaFile | null>;
  deleteByVehicle(vehicleId: string): Promise<void>;
  deleteById(id: string): Promise<void>;
}