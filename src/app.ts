import 'dotenv/config';

import { errors } from 'celebrate';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import mongoose from 'mongoose';

import BookmarkRouter from './bookmarks/bookmarks.routes.js';
import { NotFoundError } from './errors/not-found-error.js';
import AuthMiddleware from './middleware/auth.js';
import { errorHandler } from './middleware/error-handler.js';
import UserRouter from './users/user.routes.js';
import { getMongoUri } from './utils/mongo-uri.js';

const app = express(); // Создание приложения

const PORT = Number(process.env.PORT) || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';

const MONGO_URI = getMongoUri(process.env);

app.use(
  helmet({
    contentSecurityPolicy: false,
    xPoweredBy: false,
  }),
);
app.disable('x-powered-by');
app.use(
  cors({
    origin: CORS_ORIGIN as string,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.get('/health', (_req, res) => {
  const isConnected = mongoose.connection.readyState === 1;
  res.sendStatus(isConnected ? 200 : 503);
});

app.use(UserRouter);

app.use(AuthMiddleware);

app.use(BookmarkRouter);

app.use(errors());
app.use((request, res, next) => next(new NotFoundError('Not found')));
app.use(errorHandler);

const connectWithRetry = async () => {
  try {
    await mongoose.connect(MONGO_URI as string);
    console.log('MongoDB connected successfully.');
  } catch (error) {
    const errorName = error instanceof Error ? error.name : 'UnknownError';
    // Do not log raw driver errors: they can include the connection URI.
    console.error(
      `MongoDB connection error (${errorName}), retrying in 5 seconds...`,
    );
    setTimeout(connectWithRetry, 5000);
  }
};

const run = async () => {
  try {
    await connectWithRetry();
    const server = app.listen(Number(PORT), '0.0.0.0');

    server.on('listening', () => {
      console.log('Server listening:', server.address());
    });
  } catch (error) {
    console.error(error);
  }
};

run();
