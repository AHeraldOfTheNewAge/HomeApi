import { Router, Request, Response } from 'express';
import os from 'os';

const router = Router();

function formatUptime(seconds: number): string {
  const s = Math.floor(seconds);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);

  return `${d}d ${h}h ${m}m ${s}s`;
}

router.get('/', (req: Request, res: Response) => {
    var processUptime: number = process.uptime();
    var systemUptime: number = os.uptime();

    res.json({ 
        status: 'ok',
        processUptimeSeconds: processUptime,
        systemUptimeSeconds: systemUptime,
        processUptime: formatUptime(processUptime),
        systemUptime: formatUptime(systemUptime),
 });
});

export default router;