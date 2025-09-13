import { BooksRepository } from '../../infrastructure/repositories/books-repository-mysql.ts';
import { ReadBookUseCase } from '../../usecases/read-book-usecase.ts';
import { ReadBooksController } from '../../infrastructure/controllers/read-books-controller.ts';

export const makeReadBooks = () => {
  const repository = new BooksRepository
  const useCase = new ReadBookUseCase(repository);
  const controller = new ReadBooksController(useCase);
  return { handle: controller.handle };
}