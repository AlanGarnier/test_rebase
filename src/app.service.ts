import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): object {
    return {
      title: 'Test',
      description: 'My first test on softr',
      year: 2025,
      url: 'https://storage.googleapis.com/api-bonanza/STORY/1744729303013.png',
    };
  }

  getData(data: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return data;
  }
}
