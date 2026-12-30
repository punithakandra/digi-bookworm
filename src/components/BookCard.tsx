import { Book } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, ShoppingCart } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onBorrow?: (book: Book) => void;
  onBuy?: (book: Book) => void;
  onViewDetails?: (book: Book) => void;
}

export const BookCard = ({ book, onBorrow, onBuy, onViewDetails }: BookCardProps) => {
  const isAvailable = book.availableCopies > 0;

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <CardHeader className="p-0">
        <div className="relative aspect-[2/3] overflow-hidden bg-muted">
          <img
            src={book.coverImage}
            alt={book.title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
          <div className="absolute top-2 right-2 flex flex-col gap-1">
            <Badge variant={isAvailable ? "default" : "secondary"} className="shadow-sm">
              {isAvailable ? `${book.availableCopies} available` : 'Out of stock'}
            </Badge>
            <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
              {book.category}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg line-clamp-1 mb-1">{book.title}</h3>
        <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
        <p className="text-xs text-muted-foreground line-clamp-2">{book.description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-sm font-medium text-primary">{book.genre}</span>
          <span className="text-lg font-bold text-accent">${book.price}</span>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button
          variant="default"
          size="sm"
          className="flex-1"
          disabled={!isAvailable}
          onClick={() => onBorrow?.(book)}
        >
          <BookOpen className="h-4 w-4 mr-1" />
          Borrow
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={() => onBuy?.(book)}
        >
          <ShoppingCart className="h-4 w-4 mr-1" />
          Buy
        </Button>
      </CardFooter>
    </Card>
  );
};
