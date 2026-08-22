import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  isActive,
  IsActiveMatchOptions,
  provideRouter,
  Router,
  withInMemoryScrolling,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
      }),
      withViewTransitions({
        onViewTransitionCreated: ({ transition }) => {
          // This skips the animation if its the same route
          const router = inject(Router);
          const targetUrl = router.currentNavigation()!.finalUrl!;
          // Skip transition if only fragment or query params change
          const config: Partial<IsActiveMatchOptions> = {
            paths: 'exact',
            matrixParams: 'exact',
            fragment: 'ignored',
            queryParams: 'ignored',
          };
          const isTargetRouteCurrent = isActive(targetUrl, router, config);
          if (isTargetRouteCurrent()) {
            transition.skipTransition();
          }
        },
      }),
    ),
  ],
};
