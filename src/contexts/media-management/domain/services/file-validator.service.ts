export const FILE_VALIDATOR = Symbol('FILE_VALIDATOR');

export interface FileValidatorService {
  validate(file: Express.Multer.File): void;
}