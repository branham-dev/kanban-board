import { Hono } from 'hono';
import authRoute from '@/modules/auth/auth.routes.js';
import { boardRoute } from '@/modules/boards/boards.routes';
import columnRoutes from '@/modules/columns/columns.routes';
import { cors } from 'hono/cors';
import { AppError } from './shared/errors/app.error';
import { classifyError } from './shared/errors/classifyError';
import { logger } from 'hono/logger';

const app = new Hono();

app.use('*', logger());

const allowedOrigins = (process.env.CORS_ORIGINS ?? 'http://localhost:5173')
  ?.split(',')
  .map((origin) => origin.trim());

app.use(
  '*',
  cors({
    origin: (origin) => (allowedOrigins.includes(origin) ? origin : ''),
    allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  }),
);

app.get('/api', (c) => {
  return c.text('Hello Kanban!');
});

app.route('/api/auth', authRoute);
app.route('/api', boardRoute);
app.route('/api', columnRoutes);

app.onError((error, c) => {
  console.log(error);

  if (error instanceof AppError) {
    return c.json(
      {
        success: false,
        message: error.message,
        errors: error.errors,
      },
      error.statusCode,
    );
  }

  const classifed = classifyError(error);

  return c.json(
    {
      success: false,
      message: classifed.message,
      errors: classifed.errors,
    },
    classifed.statusCode,
  );
});

export default app;
