import { Controller, Get, Post, Body, Logger } from '@nestjs/common';
import { AppService } from './app.service';
import { WebhookException } from './Exception/webhookException';

@Controller('sample')
export class AppController {
  private readonly logger = new Logger(this.constructor.name);
  constructor(private readonly appService: AppService) {}

  @Get('test')
  getHello(): object {
    return this.appService.getHello();
  }

  @Post('webhooks')
  handleSoftrWebhook(@Body() body: any) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      if (!body.email) {
        throw new WebhookException('Le champ est requis');
      }
      console.log('✅ Webhook reçu de Softr :');
      console.log(body);
      /*return {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
        received: body,
        status: 'success',
      };*/
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
