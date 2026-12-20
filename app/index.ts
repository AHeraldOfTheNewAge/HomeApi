import express, { Request, Response, NextFunction } from 'express';
import uptimeRouter from './routes/uptime';

const app = express();
app.use(express.json());

app.use('/uptime', uptimeRouter);

app.use((req: Request, res: Response) => { // 404: nothing above matched
  res.status(404).json({ error: 'not found', path: req.originalUrl });
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => { // errors, always last
  console.error(err);
  res.status(err.status || 500).json({ error: 'internal server error' });
});

app.listen(3000, '0.0.0.0', () => console.log('homeApi running on :3000'));