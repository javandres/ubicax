import { Module } from "@nestjs/common";
import { DirectoryController } from "./directory.controller";
import { DirectoryService } from "./directory.service";
import { GuideSearchService } from "./guide-search.service";

@Module({
  controllers: [DirectoryController],
  providers: [DirectoryService, GuideSearchService],
})
export class DirectoryModule {}
