import Fastify from 'fastify';
import { routes } from './routes.ts';

export const app = Fastify();

app.register(routes)