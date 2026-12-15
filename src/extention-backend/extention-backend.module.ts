import { Module } from "@nestjs/common";
import { ExtentionBackendController } from "./extention-backend.controller";
import { ExtentionBackendService } from "./extention-backend.service";

@Module({
  controllers: [ExtentionBackendController],
  providers: [ExtentionBackendService],
})
export class ExtentionBackendModule {}
