import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, BorrowedBook, Book } from '@/types';
import { api } from '@/lib/api';
import { authService } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { LogOut, Phone, MapPin, Package, Users, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

const LibrarianDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [allBorrowedBooks, setAllBorrowedBooks] = useState<BorrowedBook[]>([]);
  const [books, setBooks] = useState<Book[]>([]);
  const [overdueBooks, setOverdueBooks] = useState<BorrowedBook[]>([]);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser || currentUser.role !== 'librarian') {
      navigate('/auth');
      return;
    }
    setUser(currentUser);
    loadData();
  }, [navigate]);

  const loadData = async () => {
    const [borrowedData, booksData, overdueData] = await Promise.all([
      api.getAllBorrowedBooks(),
      api.getBooks(),
      api.getOverdueBooks()
    ]);
    setAllBorrowedBooks(borrowedData.filter(b => !b.returnDate));
    setBooks(booksData);
    setOverdueBooks(overdueData);
  };

  const handleLogout = () => {
    authService.logout();
    toast.success('Logged out successfully');
    navigate('/auth');
  };

  const getBookDetails = (bookId: string) => {
    return books.find(b => b.id === bookId);
  };

  const handleSimulateCall = (userId: string) => {
    toast.info(`Simulating call to user ${userId}...`, {
      description: 'This is a mock action for demonstration'
    });
  };

  const handleSimulateTrack = (userId: string) => {
    toast.info(`Simulating location tracking for user ${userId}...`, {
      description: 'Mock coordinates: 40.7128, -74.0060'
    });
  };

  const handleUpdateStock = async (bookId: string, change: number) => {
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    const newAvailable = Math.max(0, Math.min(book.totalCopies, book.availableCopies + change));
    
    try {
      await api.updateBookCopies(bookId, newAvailable);
      toast.success('Stock updated successfully');
      loadData();
    } catch (error) {
      toast.error('Failed to update stock');
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Users className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-primary">BookWorm Librarian</h1>
              <p className="text-sm text-muted-foreground">Welcome, {user.name}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-1" />
            Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Borrowed</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{allBorrowedBooks.length}</div>
              <p className="text-xs text-muted-foreground">Currently active borrows</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Overdue Books</CardTitle>
              <AlertCircle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{overdueBooks.length}</div>
              <p className="text-xs text-muted-foreground">Requires attention</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Books</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{books.length}</div>
              <p className="text-xs text-muted-foreground">In catalog</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="borrowed" className="space-y-6">
          <TabsList>
            <TabsTrigger value="borrowed">Borrowed Books</TabsTrigger>
            <TabsTrigger value="overdue">Overdue</TabsTrigger>
            <TabsTrigger value="stock">Stock Management</TabsTrigger>
          </TabsList>

          {/* Borrowed Books Tab */}
          <TabsContent value="borrowed">
            <Card>
              <CardHeader>
                <CardTitle>All Borrowed Books</CardTitle>
                <CardDescription>Track who has borrowed which books and when they're due</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Book</TableHead>
                      <TableHead>User ID</TableHead>
                      <TableHead>Borrowed Date</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allBorrowedBooks.map(borrowed => {
                      const book = getBookDetails(borrowed.bookId);
                      const isOverdue = new Date() > new Date(borrowed.dueDate);
                      
                      return (
                        <TableRow key={borrowed.id}>
                          <TableCell className="font-medium">{book?.title || 'Unknown'}</TableCell>
                          <TableCell>{borrowed.userId}</TableCell>
                          <TableCell>{new Date(borrowed.borrowDate).toLocaleDateString()}</TableCell>
                          <TableCell className={isOverdue ? 'text-destructive' : ''}>
                            {new Date(borrowed.dueDate).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <Badge variant={isOverdue ? 'destructive' : 'default'}>
                              {isOverdue ? 'Overdue' : 'Active'}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleSimulateCall(borrowed.userId)}
                              >
                                <Phone className="h-3 w-3" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleSimulateTrack(borrowed.userId)}
                              >
                                <MapPin className="h-3 w-3" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Overdue Tab */}
          <TabsContent value="overdue">
            <Card>
              <CardHeader>
                <CardTitle>Overdue Books</CardTitle>
                <CardDescription>Books that need immediate attention</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Book</TableHead>
                      <TableHead>User ID</TableHead>
                      <TableHead>Days Overdue</TableHead>
                      <TableHead>Fine</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {overdueBooks.map(borrowed => {
                      const book = getBookDetails(borrowed.bookId);
                      const daysOverdue = Math.ceil((Date.now() - new Date(borrowed.dueDate).getTime()) / (24 * 60 * 60 * 1000));
                      
                      return (
                        <TableRow key={borrowed.id}>
                          <TableCell className="font-medium">{book?.title || 'Unknown'}</TableCell>
                          <TableCell>{borrowed.userId}</TableCell>
                          <TableCell className="text-destructive">{daysOverdue} days</TableCell>
                          <TableCell className="text-destructive">${daysOverdue}</TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleSimulateCall(borrowed.userId)}
                              >
                                <Phone className="h-3 w-3 mr-1" />
                                Call
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleSimulateTrack(borrowed.userId)}
                              >
                                <MapPin className="h-3 w-3 mr-1" />
                                Track
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Stock Management Tab */}
          <TabsContent value="stock">
            <Card>
              <CardHeader>
                <CardTitle>Stock Management</CardTitle>
                <CardDescription>Manage book inventory and availability</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Book</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>Total Copies</TableHead>
                      <TableHead>Available</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {books.map(book => (
                      <TableRow key={book.id}>
                        <TableCell className="font-medium">{book.title}</TableCell>
                        <TableCell>{book.author}</TableCell>
                        <TableCell>{book.totalCopies}</TableCell>
                        <TableCell>
                          <Badge variant={book.availableCopies === 0 ? 'destructive' : 'default'}>
                            {book.availableCopies}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleUpdateStock(book.id, -1)}
                              disabled={book.availableCopies === 0}
                            >
                              -
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleUpdateStock(book.id, 1)}
                              disabled={book.availableCopies >= book.totalCopies}
                            >
                              +
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default LibrarianDashboard;
