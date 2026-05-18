import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { transferRoutes } from './routes/transfers';

const app = new Hono();

app.use('*', cors({ origin: process.env.FRONTEND_URL || '*' }));
app.route('/api/transfers', transferRoutes);
app.get('/health', (c) => c.json({ ok: true, service: 'stellar-remit-backend' }));

const port = Number(process.env.PORT) || 3001;
serve({ fetch: app.fetch, port });
console.log('Backend running on http://localhost:' + port);
