import { APP_INITIALIZER } from '@angular/core';
import { initializeApp } from './config/app-init.factory';
import { ConfigService } from './config/config.service';


export const appInitializerProviders = [
  {
    provide: APP_INITIALIZER,
    useFactory: initializeApp,
    multi: true,
    deps: [ConfigService],
  }
];
