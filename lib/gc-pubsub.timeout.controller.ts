import { Controller, Get } from '@nestjs/common';
import { GCPubSubClientTimeoutInterceptor } from './gc-pubsub.timeout.decorator';

@Controller()
export class GCPubSubTimeoutController {
  // eslint-disable-next-line class-methods-use-this -- Nest route handler
  @GCPubSubClientTimeoutInterceptor(400)
  @Get()
  async sucess() {
    await GCPubSubTimeoutController.wait(100);
    return true;
  }

  // eslint-disable-next-line class-methods-use-this -- Nest route handler
  @GCPubSubClientTimeoutInterceptor(800)
  @Get('/fail')
  async fail() {
    await GCPubSubTimeoutController.wait(2000);
    return true;
  }

  private static wait(time: number) {
    return new Promise((resolve) => {
      setTimeout(resolve, time);
    });
  }
}
