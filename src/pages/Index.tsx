import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BookOpen, Library, Users } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Auto-redirect to auth if not logged in
    const timer = setTimeout(() => {
      navigate('/auth');
    }, 100);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-library-sage via-background to-library-cream">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-6">
            <BookOpen className="h-16 w-16 text-primary" />
            <h1 className="text-6xl font-bold text-primary">BookWorm</h1>
          </div>
          
          <p className="text-2xl text-muted-foreground mb-8">
            Your Digital Library Management System
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 bg-card rounded-lg shadow-md">
              <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Browse & Borrow</h3>
              <p className="text-muted-foreground">
                Explore thousands of books, manga, and comics. Borrow or buy with ease.
              </p>
            </div>

            <div className="p-6 bg-card rounded-lg shadow-md">
              <Library className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Multiple Libraries</h3>
              <p className="text-muted-foreground">
                Scan QR codes or browse online to access catalogs from libraries near you.
              </p>
            </div>

            <div className="p-6 bg-card rounded-lg shadow-md">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Smart Management</h3>
              <p className="text-muted-foreground">
                Real-time availability, fine tracking, and seamless returns.
              </p>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <Button size="lg" onClick={() => navigate('/auth')} className="text-lg px-8">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
