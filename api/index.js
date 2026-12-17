import { createPortfolioApp } from '../server/app.js';

const app = createPortfolioApp({ serveStatic: false });

export default app;
