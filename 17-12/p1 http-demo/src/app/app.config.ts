import { ApplicationConfig } from '@angular/core';

import {
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';

import { loggingInterceptor } from './logging-interceptor';
import { headerInterceptor } from './header-interceptor';
import { errorInterceptor } from './error-interceptor';
import { performanceInterceptor } from './performance-interceptor';

export const appConfig: ApplicationConfig = {

  providers: [

    provideHttpClient(

      withInterceptors([
        loggingInterceptor,
        headerInterceptor,
        performanceInterceptor,
        errorInterceptor
      ])

    )

  ]

};
