import { Controller, Get, Param, ParseUUIDPipe, StreamableFile } from '@nestjs/common';
import { createReadStream } from 'fs';
import { MediaApplicationService } from '../../application/services/media.service';

@Controller('media')
export class MediaController {
  constructor(private readonly mediaService: MediaApplicationService) {}

  @Get('files/:id')
  async streamFile(
    @Param('id', new ParseUUIDPipe({ version: '4' })) id: string,
  ): Promise<StreamableFile> {
    const { absolutePath, mimeType, originalName } = await this.mediaService.getFileStreamInfo(id);
    const stream = createReadStream(absolutePath);
    return new StreamableFile(stream, {
      type: mimeType,
      disposition: `inline; filename="${originalName}"`,
    });
  }
}