import type { Page } from '@playwright/test';

export const SAUCE_DEMO_ORIGIN = 'https://www.saucedemo.com';

export interface AppApiRequest {
  method: string;
  url: string;
  resourceType: string;
}

export interface AppApiResponse {
  method: string;
  url: string;
  status: number;
  resourceType: string;
}

export function observeSameOriginApiTraffic(page: Page): {
  requests: AppApiRequest[];
  responses: AppApiResponse[];
} {
  const requests: AppApiRequest[] = [];
  const responses: AppApiResponse[] = [];

  page.on('request', (request) => {
    const resourceType = request.resourceType();
    if (
      new URL(request.url()).origin === SAUCE_DEMO_ORIGIN &&
      (resourceType === 'xhr' || resourceType === 'fetch')
    ) {
      requests.push({ method: request.method(), url: request.url(), resourceType });
    }
  });

  page.on('response', (response) => {
    const request = response.request();
    const resourceType = request.resourceType();
    if (
      new URL(request.url()).origin === SAUCE_DEMO_ORIGIN &&
      (resourceType === 'xhr' || resourceType === 'fetch')
    ) {
      responses.push({
        method: request.method(),
        url: request.url(),
        status: response.status(),
        resourceType,
      });
    }
  });

  return { requests, responses };
}
