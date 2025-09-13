import type { FastifyInstance } from 'fastify';
import { makeReadBooks } from '../container-injection/make-read-books.ts';

export const routes = (app: FastifyInstance) => {
  app.get('/books', makeReadBooks().handle);
};
