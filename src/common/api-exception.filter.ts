import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import type { Request, Response } from "express";

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ApiExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const http = host.switchToHttp();
    const response = http.getResponse<Response>();
    const request = http.getRequest<Request>();
    const status = this.readStatus(exception);
    const message = this.readMessage(exception);
    const where = this.readLocation(exception);

    this.logger.error(
      `${request.method} ${request.originalUrl} ${status} ${message}${where ? ` @ ${where}` : ""}`,
      exception instanceof Error ? exception.stack : undefined,
    );

    const body: Record<string, unknown> = {
      statusCode: status,
      message,
      path: request.originalUrl,
    };

    if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      body.error = exception instanceof Error ? exception.name : "Error";
      if (where) body.where = where;
    }

    response.status(status).json(body);
  }

  private readStatus(exception: unknown) {
    return exception instanceof HttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;
  }

  private readMessage(exception: unknown) {
    if (exception instanceof HttpException) {
      const response = exception.getResponse();
      if (typeof response === "string") return response;
      if (response && typeof response === "object" && "message" in response) {
        const message = (response as { message?: unknown }).message;
        if (Array.isArray(message)) return message.join("; ");
        if (typeof message === "string" && message.length > 0) return message;
      }
      return exception.message;
    }

    if (exception instanceof Error && exception.message) return exception.message;
    return "Internal server error";
  }

  private readLocation(exception: unknown) {
    if (!(exception instanceof Error) || !exception.stack) return "";

    const frames = exception.stack
      .split("\n")
      .slice(1)
      .map((line) => line.trim())
      .filter(
        (line) =>
          line.includes("/dist/") ||
          line.includes("\\dist\\") ||
          line.includes("/src/") ||
          line.includes("\\src\\"),
      )
      .slice(0, 4)
      .map((line) => line.replace(/^at\s+/, ""));

    return frames.join(" | ");
  }
}
