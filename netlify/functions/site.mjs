import app from '../../lib/netlify.mjs';
export default app;
export const config = { path: '/*', excludedPath: ['/desk/login', '/subscribe', '/contact'], preferStatic: true };
