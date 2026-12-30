export type UserRole = 'user' | 'librarian';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  fines: number;
  borrowedBooks: BorrowedBook[];
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: 'book' | 'manga' | 'comic';
  genre: string;
  isbn: string;
  price: number;
  coverImage: string;
  totalCopies: number;
  availableCopies: number;
  description: string;
  libraryId: string;
}

export interface BorrowedBook {
  id: string;
  bookId: string;
  userId: string;
  borrowDate: Date;
  dueDate: Date;
  returnDate?: Date;
  fine: number;
  condition: 'good' | 'damaged';
  damageImages?: string[];
}

export interface Library {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  rating: number;
  books: string[];
  qrCode: string;
}

export interface Transaction {
  id: string;
  userId: string;
  bookId: string;
  type: 'borrow' | 'buy' | 'return' | 'fine';
  amount: number;
  date: Date;
  status: 'pending' | 'completed' | 'overdue';
}
