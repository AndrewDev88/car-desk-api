export const FILE_STORAGE_SERVICE = Symbol('FILE_STORAGE_SERVICE');

export interface StoredFile {
  path: string;
  filename: string;
}

export interface FileStorageService {
  save(file: Express.Multer.File, vehicleId: string): Promise<StoredFile>;
  remove(path: string): Promise<void>;
  getAbsolutePath(path: string): string;
}