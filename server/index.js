import { createPortfolioApp } from './app.js';

const PORT = Number(process.env.PORT || 3001);
const app = createPortfolioApp({ serveStatic: true });

app.listen(PORT, () => {
  console.log(`Portfolio API running on http://localhost:${PORT}`);
});
