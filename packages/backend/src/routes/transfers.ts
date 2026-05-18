import { Hono } from 'hono';
import { Horizon } from '@stellar/stellar-sdk';

const HORIZON_URL = process.env.HORIZON_URL || 'https://horizon-testnet.stellar.org';
const server = new Horizon.Server(HORIZON_URL);

export const transferRoutes = new Hono();

transferRoutes.get('/health', (c) => c.json({ ok: true }));

transferRoutes.get('/:accountId', async (c) => {
  const { accountId } = c.req.param();
  try {
    const payments = await server.payments()
      .forAccount(accountId)
      .limit(20)
      .call();
    return c.json({ ok: true, payments: payments.records });
  } catch (e) {
    return c.json({ error: 'Account not found' }, 404);
  }
});

transferRoutes.post('/', async (c) => {
  const body = await c.req.json();
  const { sender, recipient, amount } = body;

  if (!recipient || !amount) {
    return c.json({ error: 'recipient and amount are required' }, 400);
  }

  const transfer = {
    id: crypto.randomUUID(),
    sender: sender || 'anonymous',
    recipient,
    amount,
    assetCode: 'USDC',
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  console.log('Transfer created:', transfer);
  return c.json(transfer, 201);
});
