import { HttpStatus } from '@nestjs/common';
import { CustomHandleException } from './CustomHandleException';

export function WebhookException(error: string) {
  throw new CustomHandleException(HttpStatus.BAD_REQUEST, error);
}
