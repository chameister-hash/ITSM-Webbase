import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Change } from '../../entities/change.entity';
import { FreezeWindow } from '../../entities/freeze-window.entity';
import { Incident } from '../../entities/incident.entity';
import { Note } from '../../entities/note.entity';
import { AttachmentMeta } from '../../entities/attachment-meta.entity';
import { ChangesService } from './changes.service';
import { ChangesController } from './changes.controller';
import { SmartTaggingService } from './smart-tagging.service';

@Module({
  imports: [TypeOrmModule.forFeature([Change, FreezeWindow, Incident, Note, AttachmentMeta])],
  providers: [ChangesService, SmartTaggingService],
  controllers: [ChangesController],
  exports: [ChangesService],
})
export class ChangesModule {}
