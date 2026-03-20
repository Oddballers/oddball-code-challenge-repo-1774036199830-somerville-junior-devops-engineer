import express, { Request, Response } from 'express';

const app = express();
const port = Number(process.env.PORT || 3000);

app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Junior DevOps challenge app is running',
    service: 'joseph-devops-challenge',
    port
  });
});

app.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
