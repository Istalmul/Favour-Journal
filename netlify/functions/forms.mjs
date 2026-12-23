// The three addresses strangers can send things to, each limited to 20 requests a minute per visitor.
import app from '../../lib/netlify.mjs';
export default app;
export const config = { path: ['/desk/login', '/subscribe', '/contact'], rateLimit: { windowLimit: 20, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
