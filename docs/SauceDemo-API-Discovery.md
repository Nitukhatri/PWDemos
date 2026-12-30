# SauceDemo API discovery

## Summary

Network traffic was inspected in the Playwright MCP browser while loading the login page, logging in with the public demo account, attempting invalid and locked-user logins, adding and removing a product, proceeding through checkout, completing an order, and logging out.

No same-origin XHR or Fetch endpoint for login, product data, cart operations, checkout, or order completion was observed. Route changes and those workflow state changes occur in the frontend. The application document loads a JavaScript bundle and product images; product data is available without a product-data API request.

## Observed same-origin HTTP resources

| Method | URL | Status | Type / response content type | Body or observed fields |
|---|---|---:|---|---|
| GET | `https://www.saucedemo.com/` | 200 | document; `text/html; charset=utf-8` | Static SPA shell; title `Swag Labs`, `#root`, `/manifest.json`, and `/assets/index-…` script and stylesheet references. Captured response time: 234 ms. |
| GET | `https://www.saucedemo.com/manifest.json` | 200 | manifest; `application/json; charset=utf-8` | `theme_color`, `background_color`, `display`, `scope`, `start_url`, `name`, `short_name`, and `icons[]` (`src`, `sizes`, `type`). Captured response time: 200 ms. |
| GET | `https://www.saucedemo.com/assets/index-BTmmsA38.js` | 200 | script; `application/javascript; charset=utf-8` | Frontend application bundle. |
| GET | `https://www.saucedemo.com/assets/index-aSZoiKGF.css` | 200 | stylesheet; `text/css; charset=utf-8` | Frontend styles. |
| GET | `https://www.saucedemo.com/assets/sauce-backpack-1200x1500-CjRW-Djj.jpg` | 200 | image asset | Backpack product image. |
| GET | `https://www.saucedemo.com/assets/bike-light-1200x1500-DxcZRFOA.jpg` | 200 | image asset | Bike Light product image. |
| GET | `https://www.saucedemo.com/assets/bolt-shirt-1200x1500-mR0ldpVS.jpg` | 200 | image asset | Bolt T-Shirt product image. |
| GET | `https://www.saucedemo.com/assets/sauce-pullover-1200x1500-BfbI-PSd.jpg` | 200 | image asset | Fleece Jacket product image. |
| GET | `https://www.saucedemo.com/assets/red-onesie-1200x1500-BrSuq0ic.jpg` | 200 | image asset | Onesie product image. |
| GET | `https://www.saucedemo.com/assets/red-tatt-1200x1500-E-qp6aYf.jpg` | 200 | image asset | Red T-Shirt product image. |

The page also loads Google Fonts CSS/font resources. These are presentation assets, not SauceDemo APIs.

## Observed third-party telemetry

These are real browser XHR/Fetch requests, but they are sent to Backtrace, not to a SauceDemo application API.

| Method | URL | Status | Request headers/body | Response |
|---|---|---:|---|---|
| POST | `https://events.backtrace.io/api/unique-events/submit?universe=UNIVERSE&token=TOKEN` | 401 | `Content-Type: application/json`; JSON event envelope including app/version and browser/session metadata. No `Authorization` or `Cookie` header was present in the captured headers. | `application/json`: `{"error":{"message":"Unauthorized request","code":6}}`; captured duration 1710 ms. |
| POST | `https://events.backtrace.io/api/summed-events/submit?universe=UNIVERSE&token=TOKEN` | 401 | `Content-Type: application/json`; JSON summarized-event envelope and metadata. No `Authorization` or `Cookie` header was present in the captured headers. | `application/json`: `{"error":{"message":"Unauthorized request","code":6}}`; captured duration 1149 ms. |
| POST | `https://submit.backtrace.io/UNIVERSE/TOKEN/json` | Failed / `net::ERR_ABORTED` | `Content-Type: multipart/form-data`; fields included an error-event JSON payload and breadcrumb attachment. The invalid-login payload included a username field and the message `Someone tried to login with invalid credentials.`; the captured payload did not include a password. | No response was received before the request was aborted. |

The `UNIVERSE` and `TOKEN` strings above were the literal placeholders observed in the browser, not values supplied to this test. The browser request headers exposed `User-Agent`, `Referer`, and `Sec-CH-UA*` headers for these requests. No `Accept` or `Authorization` header was shown in the captured header details.

## Authentication and client state observations

- Valid, invalid, and locked-user login attempts produced their expected UI outcomes without a same-origin XHR/Fetch authentication request.
- After successful login, a JavaScript-readable `session-username` cookie was present. It was absent after logout. No `Authorization` header or server-issued auth response was observed.
- Cart contents were stored in `localStorage` under `cart-contents`; adding/removing items updated that client-side value. After order completion, the cart key was removed.
- Product listing and checkout route transitions did not produce same-origin XHR/Fetch calls. The product list rendered from the frontend application; product images were fetched as static files.
- The invalid-login Backtrace event payload included a username field. The captured request did not include the password. This is a third-party telemetry/privacy observation, not an application API response.

## API test coverage and unsupported cases

Automated Playwright `request` fixture tests cover only the independently callable, observed public GET resources (`/` and `/manifest.json`): status, success, a 5-second response-time ceiling, content type, and response structure. Browser tests monitor actual application XHR/Fetch traffic and verify the corresponding frontend session/cart/checkout state.

The following requested API checks are unsupported because no matching SauceDemo API endpoint or contract was observed: invalid-method behavior (TC_API_008), product API schema/types/completeness (TC_API_015–017), unauthenticated or modified-auth API access (TC_API_022–023), application API error contract (TC_API_025), API/UI product comparisons (TC_API_026–028), and a backend cart comparison (TC_API_029). The Backtrace telemetry POSTs are third-party reporting endpoints and are not replayed by the automated tests.
