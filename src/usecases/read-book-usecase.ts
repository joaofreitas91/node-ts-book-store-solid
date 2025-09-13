import type { IReadAllBooks } from '../infrastructure/repositories/books-repository-mysql.ts';

export interface IReadBookUseCase {
  execute: () => Promise<unknown>;
}

export class ReadBookUseCase implements IReadBookUseCase {
  constructor(private readonly booksRepository: IReadAllBooks) {}

  async execute(): Promise<unknown> {
    return this.booksRepository.readAll();
  }
}