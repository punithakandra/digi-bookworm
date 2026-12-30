import { Book, User, Library, BorrowedBook, Transaction } from '@/types';
import mockingbirdCover from '@/assets/books/mockingbird.jpg';
import cover1984 from '@/assets/books/1984.jpg';
import prideCover from '@/assets/books/pride.jpg';
import gatsbyCover from '@/assets/books/gatsby.jpg';
import harryPotterCover from '@/assets/books/harry-potter.jpg';
import hobbitCover from '@/assets/books/hobbit.jpg';
import onePieceCover from '@/assets/books/one-piece.jpg';
import narutoCover from '@/assets/books/naruto.jpg';
import spidermanCover from '@/assets/books/spiderman.jpg';
import catcherCover from '@/assets/books/catcher.jpg';
import duneCover from '@/assets/books/dune.jpg';
import alchemistCover from '@/assets/books/alchemist.jpg';
import davinciCover from '@/assets/books/davinci.jpg';
import sapiensCover from '@/assets/books/sapiens.jpg';
import educatedCover from '@/assets/books/educated.jpg';
import attackTitanCover from '@/assets/books/attack-titan.jpg';

// In-memory storage using hashmaps
const users = new Map<string, User>();
const books = new Map<string, Book>();
const libraries = new Map<string, Library>();
const borrowedBooks = new Map<string, BorrowedBook>();
const transactions = new Map<string, Transaction>();

// Initialize mock data
const initializeData = () => {
  // Add libraries
  const library1: Library = {
    id: 'lib1',
    name: 'Central City Library',
    address: '123 Main St, Downtown',
    latitude: 40.7128,
    longitude: -74.0060,
    rating: 4.8,
    books: [],
    qrCode: 'lib1-qr-code'
  };
  
  const library2: Library = {
    id: 'lib2',
    name: 'Riverside Community Library',
    address: '456 River Rd, Riverside',
    latitude: 40.7489,
    longitude: -73.9680,
    rating: 4.5,
    books: [],
    qrCode: 'lib2-qr-code'
  };

  libraries.set('lib1', library1);
  libraries.set('lib2', library2);

  // Add books
  const mockBooks: Omit<Book, 'id'>[] = [
    {
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      category: 'book',
      genre: 'Classic Fiction',
      isbn: '9780061120084',
      price: 12.99,
      coverImage: mockingbirdCover,
      totalCopies: 5,
      availableCopies: 3,
      description: 'A classic American novel about racial injustice and childhood innocence.',
      libraryId: 'lib1'
    },
    {
      title: '1984',
      author: 'George Orwell',
      category: 'book',
      genre: 'Dystopian Fiction',
      isbn: '9780451524935',
      price: 13.99,
      coverImage: cover1984,
      totalCopies: 4,
      availableCopies: 2,
      description: 'A dystopian social science fiction novel and cautionary tale.',
      libraryId: 'lib1'
    },
    {
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      category: 'book',
      genre: 'Romance',
      isbn: '9780141439518',
      price: 11.99,
      coverImage: prideCover,
      totalCopies: 6,
      availableCopies: 4,
      description: 'A romantic novel of manners set in Georgian England.',
      libraryId: 'lib2'
    },
    {
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      category: 'book',
      genre: 'Classic Fiction',
      isbn: '9780743273565',
      price: 14.99,
      coverImage: gatsbyCover,
      totalCopies: 5,
      availableCopies: 5,
      description: 'A novel about the American Dream in the Jazz Age.',
      libraryId: 'lib1'
    },
    {
      title: "Harry Potter and the Philosopher's Stone",
      author: 'J.K. Rowling',
      category: 'book',
      genre: 'Fantasy',
      isbn: '9780439708180',
      price: 16.99,
      coverImage: harryPotterCover,
      totalCopies: 8,
      availableCopies: 1,
      description: 'The first novel in the Harry Potter series.',
      libraryId: 'lib2'
    },
    {
      title: 'The Hobbit',
      author: 'J.R.R. Tolkien',
      category: 'book',
      genre: 'Fantasy',
      isbn: '9780547928227',
      price: 15.99,
      coverImage: hobbitCover,
      totalCopies: 5,
      availableCopies: 3,
      description: 'A fantasy novel and prelude to The Lord of the Rings.',
      libraryId: 'lib1'
    },
    {
      title: 'One Piece Vol. 1',
      author: 'Eiichiro Oda',
      category: 'manga',
      genre: 'Adventure',
      isbn: '9781569319017',
      price: 9.99,
      coverImage: onePieceCover,
      totalCopies: 10,
      availableCopies: 7,
      description: 'The start of the legendary pirate adventure manga.',
      libraryId: 'lib2'
    },
    {
      title: 'Naruto Vol. 1',
      author: 'Masashi Kishimoto',
      category: 'manga',
      genre: 'Action',
      isbn: '9781569319000',
      price: 9.99,
      coverImage: narutoCover,
      totalCopies: 8,
      availableCopies: 5,
      description: 'The beginning of the ninja adventure manga.',
      libraryId: 'lib1'
    },
    {
      title: 'Spider-Man: Into the Spider-Verse',
      author: 'Marvel Comics',
      category: 'comic',
      genre: 'Superhero',
      isbn: '9781302913694',
      price: 19.99,
      coverImage: spidermanCover,
      totalCopies: 6,
      availableCopies: 4,
      description: 'An epic superhero adventure across dimensions.',
      libraryId: 'lib2'
    },
    {
      title: 'The Catcher in the Rye',
      author: 'J.D. Salinger',
      category: 'book',
      genre: 'Coming of Age',
      isbn: '9780316769174',
      price: 13.99,
      coverImage: catcherCover,
      totalCopies: 4,
      availableCopies: 2,
      description: 'A story about teenage rebellion and alienation.',
      libraryId: 'lib1'
    },
    {
      title: 'Dune',
      author: 'Frank Herbert',
      category: 'book',
      genre: 'Science Fiction',
      isbn: '9780441172719',
      price: 17.99,
      coverImage: duneCover,
      totalCopies: 5,
      availableCopies: 3,
      description: 'A science fiction epic set on the desert planet Arrakis.',
      libraryId: 'lib2'
    },
    {
      title: 'The Alchemist',
      author: 'Paulo Coelho',
      category: 'book',
      genre: 'Philosophy',
      isbn: '9780062315007',
      price: 14.99,
      coverImage: alchemistCover,
      totalCopies: 6,
      availableCopies: 4,
      description: 'A philosophical novel about following your dreams.',
      libraryId: 'lib1'
    },
    {
      title: 'The Da Vinci Code',
      author: 'Dan Brown',
      category: 'book',
      genre: 'Mystery Thriller',
      isbn: '9780307474278',
      price: 15.99,
      coverImage: davinciCover,
      totalCopies: 5,
      availableCopies: 2,
      description: 'A mystery thriller involving art, history, and conspiracy.',
      libraryId: 'lib2'
    },
    {
      title: 'Sapiens',
      author: 'Yuval Noah Harari',
      category: 'book',
      genre: 'Non-Fiction',
      isbn: '9780062316097',
      price: 18.99,
      coverImage: sapiensCover,
      totalCopies: 4,
      availableCopies: 3,
      description: 'A brief history of humankind.',
      libraryId: 'lib1'
    },
    {
      title: 'Educated',
      author: 'Tara Westover',
      category: 'book',
      genre: 'Memoir',
      isbn: '9780399590504',
      price: 16.99,
      coverImage: educatedCover,
      totalCopies: 5,
      availableCopies: 4,
      description: 'A memoir about education and self-invention.',
      libraryId: 'lib2'
    },
    {
      title: 'Attack on Titan Vol. 1',
      author: 'Hajime Isayama',
      category: 'manga',
      genre: 'Dark Fantasy',
      isbn: '9781612620244',
      price: 10.99,
      coverImage: attackTitanCover,
      totalCopies: 7,
      availableCopies: 5,
      description: 'A dark fantasy manga about humanity vs titans.',
      libraryId: 'lib1'
    }
  ];

  mockBooks.forEach((book, index) => {
    const id = `book${index + 1}`;
    books.set(id, { ...book, id });
    const library = libraries.get(book.libraryId);
    if (library) {
      library.books.push(id);
    }
  });

  // Add default users
  const defaultUser: User = {
    id: 'user1',
    email: 'user@bookworm.com',
    name: 'John Doe',
    role: 'user',
    fines: 0,
    borrowedBooks: []
  };

  const defaultLibrarian: User = {
    id: 'lib-user1',
    email: 'librarian@bookworm.com',
    name: 'Jane Smith',
    role: 'librarian',
    fines: 0,
    borrowedBooks: []
  };

  users.set('user1', defaultUser);
  users.set('lib-user1', defaultLibrarian);
};

initializeData();

// API functions
export const api = {
  // Auth
  login: async (email: string, password: string): Promise<User | null> => {
    // Mock authentication
    const user = Array.from(users.values()).find(u => u.email === email);
    return user || null;
  },

  // Books
  getBooks: async (): Promise<Book[]> => {
    return Array.from(books.values());
  },

  getBookById: async (id: string): Promise<Book | null> => {
    return books.get(id) || null;
  },

  getBooksByLibrary: async (libraryId: string): Promise<Book[]> => {
    return Array.from(books.values()).filter(book => book.libraryId === libraryId);
  },

  searchBooks: async (query: string): Promise<Book[]> => {
    const lowerQuery = query.toLowerCase();
    return Array.from(books.values()).filter(book => 
      book.title.toLowerCase().includes(lowerQuery) ||
      book.author.toLowerCase().includes(lowerQuery) ||
      book.genre.toLowerCase().includes(lowerQuery)
    );
  },

  updateBookCopies: async (bookId: string, availableCopies: number): Promise<void> => {
    const book = books.get(bookId);
    if (book) {
      book.availableCopies = availableCopies;
      books.set(bookId, book);
    }
  },

  // Libraries
  getLibraries: async (): Promise<Library[]> => {
    return Array.from(libraries.values());
  },

  getLibraryById: async (id: string): Promise<Library | null> => {
    return libraries.get(id) || null;
  },

  getNearbyLibraries: async (lat: number, lng: number): Promise<Library[]> => {
    // Simple distance calculation (mock)
    return Array.from(libraries.values()).sort((a, b) => {
      const distA = Math.sqrt(Math.pow(a.latitude - lat, 2) + Math.pow(a.longitude - lng, 2));
      const distB = Math.sqrt(Math.pow(b.latitude - lat, 2) + Math.pow(b.longitude - lng, 2));
      return distA - distB;
    });
  },

  // Borrowing
  borrowBook: async (userId: string, bookId: string): Promise<BorrowedBook> => {
    const book = books.get(bookId);
    if (!book || book.availableCopies <= 0) {
      throw new Error('Book not available');
    }

    const borrowedBook: BorrowedBook = {
      id: `borrow${Date.now()}`,
      bookId,
      userId,
      borrowDate: new Date(),
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
      fine: 0,
      condition: 'good'
    };

    borrowedBooks.set(borrowedBook.id, borrowedBook);
    book.availableCopies -= 1;
    books.set(bookId, book);

    const user = users.get(userId);
    if (user) {
      user.borrowedBooks.push(borrowedBook);
      users.set(userId, user);
    }

    return borrowedBook;
  },

  returnBook: async (borrowId: string, condition: 'good' | 'damaged', damageImages?: string[]): Promise<void> => {
    const borrowed = borrowedBooks.get(borrowId);
    if (!borrowed) throw new Error('Borrow record not found');

    borrowed.returnDate = new Date();
    borrowed.condition = condition;
    borrowed.damageImages = damageImages;

    // Calculate fine if overdue
    if (new Date() > borrowed.dueDate) {
      const daysOverdue = Math.ceil((Date.now() - borrowed.dueDate.getTime()) / (24 * 60 * 60 * 1000));
      borrowed.fine = daysOverdue * 1; // $1 per day
    }

    // Damage fine
    if (condition === 'damaged') {
      borrowed.fine += 10;
    }

    borrowedBooks.set(borrowId, borrowed);

    const book = books.get(borrowed.bookId);
    if (book) {
      book.availableCopies += 1;
      books.set(borrowed.bookId, book);
    }

    const user = users.get(borrowed.userId);
    if (user) {
      user.fines += borrowed.fine;
      users.set(borrowed.userId, user);
    }
  },

  getBorrowedBooks: async (userId: string): Promise<BorrowedBook[]> => {
    return Array.from(borrowedBooks.values()).filter(b => b.userId === userId && !b.returnDate);
  },

  getAllBorrowedBooks: async (): Promise<BorrowedBook[]> => {
    return Array.from(borrowedBooks.values());
  },

  getOverdueBooks: async (): Promise<BorrowedBook[]> => {
    return Array.from(borrowedBooks.values()).filter(
      b => !b.returnDate && new Date() > b.dueDate
    );
  },

  // Users
  getUserById: async (id: string): Promise<User | null> => {
    return users.get(id) || null;
  },

  payFine: async (userId: string, amount: number): Promise<void> => {
    const user = users.get(userId);
    if (user) {
      user.fines = Math.max(0, user.fines - amount);
      users.set(userId, user);
    }
  },

  // Transactions
  createTransaction: async (transaction: Omit<Transaction, 'id'>): Promise<Transaction> => {
    const newTransaction: Transaction = {
      ...transaction,
      id: `trans${Date.now()}`
    };
    transactions.set(newTransaction.id, newTransaction);
    return newTransaction;
  },

  getUserTransactions: async (userId: string): Promise<Transaction[]> => {
    return Array.from(transactions.values()).filter(t => t.userId === userId);
  }
};
