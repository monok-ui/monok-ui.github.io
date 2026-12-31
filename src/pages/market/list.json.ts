import { marketList } from '../../lib/market-list';

export const GET = () => new Response(JSON.stringify(marketList), { headers: { 'Content-Type': 'application/json' } });
