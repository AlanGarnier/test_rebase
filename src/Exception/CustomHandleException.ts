import { HttpException, HttpStatus } from '@nestjs/common';

export class CustomHandleException extends HttpException {
  constructor(status: HttpStatus, message: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    super({ status, message }, status);
  }
}