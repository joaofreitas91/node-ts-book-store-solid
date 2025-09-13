import type { Book } from '../../domain/books.ts';

export interface IReadAllBooks {
  readAll: () => Promise<Book[]>;
}

export class BooksRepository implements IReadAllBooks {
  async readAll(): Promise<Book[]> {
    return [{
      id: '1',
      title: '1984',
      author: 'George Orwell'
    }];
  }
}