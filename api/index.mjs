import { createApp, installErrorHandler } from '../server.mjs';

const app = createApp();
installErrorHandler(app);

export default app;
