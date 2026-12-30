import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Book, User, BorrowedBook, Library } from '@/types';
import { api } from '@/lib/api';
import { authService } from '@/lib/auth';
import { BookCard } from '@/components/BookCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, LogOut, Search, MapPin, DollarSign, Upload, QrCode } from 'lucide-react';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { QRCodeSVG } from 'qrcode.react';

const UserDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [books, setBooks] = useState<Book[]>([]);
  const [libraries, setLibraries] = useState<Library[]>([]);
  const [borrowedBooks, setBorrowedBooks] = useState<BorrowedBook[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLibrary, setSelectedLibrary] = useState<string>('all');
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser || currentUser.role !== 'user') {
      navigate('/auth');
      return;
    }
    setUser(currentUser);
    loadData(currentUser);
  }, [navigate]);

  const loadData = async (currentUser: User) => {
    const [booksData, librariesData, borrowedData] = await Promise.all([
      api.getBooks(),
      api.getLibraries(),
      api.getBorrowedBooks(currentUser.id)
    ]);
    setBooks(booksData);
    setLibraries(librariesData);
    setBorrowedBooks(borrowedData);
  };

  const handleLogout = () => {
    authService.logout();
    toast.success('Logged out successfully');
    navigate('/auth');
  };

  const handleBorrow = async (book: Book) => {
    if (!user) return;
    
    try {
      await api.borrowBook(user.id, book.id);
      toast.success(`Successfully borrowed "${book.title}"`);
      loadData(user);
    } catch (error) {
      toast.error('Failed to borrow book');
    }
  };

  const handleBuy = async (book: Book) => {
    if (!user) return;
    
    try {
      await api.createTransaction({
        userId: user.id,
        bookId: book.id,
        type: 'buy',
        amount: book.price,
        date: new Date(),
        status: 'completed'
      });
      toast.success(`Successfully purchased "${book.title}" for $${book.price}`);
    } catch (error) {
      toast.error('Failed to purchase book');
    }
  };

  const handlePayFine = async () => {
    if (!user || user.fines === 0) return;
    
    try {
      await api.payFine(user.id, user.fines);
      toast.success(`Successfully paid $${user.fines} in fines`);
      const updatedUser = await api.getUserById(user.id);
      if (updatedUser) {
        setUser(updatedUser);
        authService.setCurrentUser(updatedUser);
      }
    } catch (error) {
      toast.error('Failed to pay fine');
    }
  };

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLibrary = selectedLibrary === 'all' || book.libraryId === selectedLibrary;
    return matchesSearch && matchesLibrary;
  });

  const getBorrowedBookDetails = (borrowed: BorrowedBook) => {
    return books.find(b => b.id === borrowed.bookId);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-primary">BookWorm</h1>
              <p className="text-sm text-muted-foreground">Welcome, {user.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {user.fines > 0 && (
              <Button variant="destructive" size="sm" onClick={handlePayFine}>
                <DollarSign className="h-4 w-4 mr-1" />
                Pay Fines: ${user.fines}
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={() => setShowQRScanner(true)}>
              <QrCode className="h-4 w-4 mr-1" />
              Scan QR
            </Button>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-1" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="browse" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="browse">Browse Books</TabsTrigger>
            <TabsTrigger value="borrowed">My Books</TabsTrigger>
            <TabsTrigger value="libraries">Libraries</TabsTrigger>
          </TabsList>

          {/* Browse Books Tab */}
          <TabsContent value="browse" className="space-y-4">
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search books by title or author..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedLibrary} onValueChange={setSelectedLibrary}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Select library" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Libraries</SelectItem>
                  {libraries.map(lib => (
                    <SelectItem key={lib.id} value={lib.id}>{lib.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredBooks.map(book => (
                <BookCard
                  key={book.id}
                  book={book}
                  onBorrow={handleBorrow}
                  onBuy={handleBuy}
                />
              ))}
            </div>
          </TabsContent>

          {/* Borrowed Books Tab */}
          <TabsContent value="borrowed" className="space-y-4">
            <h2 className="text-2xl font-bold mb-4">My Borrowed Books</h2>
            {borrowedBooks.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No borrowed books yet</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4">
                {borrowedBooks.map(borrowed => {
                  const book = getBorrowedBookDetails(borrowed);
                  if (!book) return null;
                  
                  const isOverdue = new Date() > new Date(borrowed.dueDate);
                  
                  return (
                    <Card key={borrowed.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle>{book.title}</CardTitle>
                            <CardDescription>{book.author}</CardDescription>
                          </div>
                          {isOverdue && (
                            <Badge variant="destructive">Overdue</Badge>
                          )}
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">Borrowed</p>
                            <p className="font-medium">{new Date(borrowed.borrowDate).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Due Date</p>
                            <p className={`font-medium ${isOverdue ? 'text-destructive' : ''}`}>
                              {new Date(borrowed.dueDate).toLocaleDateString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Condition</p>
                            <p className="font-medium capitalize">{borrowed.condition}</p>
                          </div>
                          {borrowed.fine > 0 && (
                            <div>
                              <p className="text-muted-foreground">Fine</p>
                              <p className="font-medium text-destructive">${borrowed.fine}</p>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          {/* Libraries Tab */}
          <TabsContent value="libraries" className="space-y-4">
            <h2 className="text-2xl font-bold mb-4">Browse Libraries</h2>
            <div className="grid gap-4">
              {libraries.map(library => (
                <Card key={library.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      {library.name}
                    </CardTitle>
                    <CardDescription>{library.address}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{library.books.length} books</Badge>
                        <Badge variant="outline">⭐ {library.rating}</Badge>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedLibrary(library.id)}
                      >
                        View Catalog
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* QR Scanner Dialog */}
      <Dialog open={showQRScanner} onOpenChange={setShowQRScanner}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Library QR Codes</DialogTitle>
            <DialogDescription>
              Scan these QR codes at any library to view their catalog instantly
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6">
            {libraries.map(library => (
              <div key={library.id} className="flex items-center gap-4 p-4 border rounded-lg">
                <QRCodeSVG value={library.qrCode} size={80} />
                <div className="flex-1">
                  <h4 className="font-semibold">{library.name}</h4>
                  <p className="text-sm text-muted-foreground">{library.address}</p>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UserDashboard;
