import { Controller, Get } from "@nestjs/common";
import { ExtentionBackendService } from "./extention-backend.service";

@Controller("extention-backend")
export class ExtentionBackendController {
  constructor(
    private readonly extentionBackendService: ExtentionBackendService,
  ) {}

  @Get("get-all-extention-data")
  getAllExtentionData() {
    return this.extentionBackendService.getAllExtentionData();
  }
}
