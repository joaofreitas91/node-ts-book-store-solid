import type { FastifyRequest, FastifyReply } from 'fastify';
import type { IController } from './controller.ts';
import type { IReadBookUseCase } from '../../usecases/read-book-usecase.ts';

export class ReadBooksController implements IController {
  constructor(private readonly readBookUseCase: IReadBookUseCase) {}

  handle = async (request: FastifyRequest, reply: FastifyReply): Promise<unknown> => {
    return this.readBookUseCase.execute();
  }
}