/* global window */
// The default runtime app URLs: none (Vite dev, the tests, an image run without AW_<APP>_URL variables). In a deployed
// image deploy/aw-app-urls.envsh rewrites this file at container start from the container's AW_<APP>_URL /
// AW_APP_DOMAINS variables; the apps read it in libs/shared/src/host-app/runtime-app-urls.ts.
window.__AW_APP_URLS__ = {};
