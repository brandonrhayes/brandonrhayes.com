import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages can't send custom headers, so the policy ships as a meta tag.
// The site loads everything from its own origin. A new embed, font host,
// analytics script or form target must be added here or the browser blocks it.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

// Build only: the dev server injects inline scripts and styles for hot reload.
const contentSecurityPolicy = () => ({
  name: 'content-security-policy',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: {
        'http-equiv': 'Content-Security-Policy',
        content: CONTENT_SECURITY_POLICY,
      },
      injectTo: 'head-prepend',
    },
  ],
});

export default defineConfig({
  plugins: [react(), contentSecurityPolicy()],
  server: {
    port: 3000,
  },
  build: {
    outDir: 'build',
  },
});
