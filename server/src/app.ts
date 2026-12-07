import express, { type Express, type Request, type Response } from 'express';
import type { ServerHealthResponseType } from './types.ts';

const app: Express = express();

app.get('/api/health', (req: Request, res: Response<ServerHealthResponseType>) => {
    res.status(200).json({
        status: 'ok',
        uptime: process.uptime(),
        timestamp: Date.now()
    });
});

export default app;