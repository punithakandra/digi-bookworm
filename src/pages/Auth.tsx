import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Library } from 'lucide-react';
import { api } from '@/lib/api';
import { authService } from '@/lib/auth';
import { toast } from 'sonner';

const Auth = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'user' | 'librarian'>('user');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const user = await api.login(email, password);
      if (user && user.role === role) {
        authService.setCurrentUser(user);
        toast.success(`Welcome back, ${user.name}!`);
        navigate(role === 'user' ? '/user-dashboard' : '/librarian-dashboard');
      } else if (user) {
        toast.error(`This account is registered as a ${user.role}. Please use the correct login tab.`);
      } else {
        toast.error('Invalid credentials');
      }
    } catch (error) {
      toast.error('Login failed');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-library-sage via-background to-library-cream flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <BookOpen className="h-10 w-10 text-primary" />
            <h1 className="text-4xl font-bold text-primary">BookWorm</h1>
          </div>
          <p className="text-muted-foreground">Digital Library System</p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>Choose your role and login to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={role} onValueChange={(v) => setRole(v as 'user' | 'librarian')}>
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="user">
                  <BookOpen className="h-4 w-4 mr-2" />
                  User
                </TabsTrigger>
                <TabsTrigger value="librarian">
                  <Library className="h-4 w-4 mr-2" />
                  Librarian
                </TabsTrigger>
              </TabsList>

              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={role === 'user' ? 'user@bookworm.com' : 'librarian@bookworm.com'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <Button type="submit" className="w-full">
                  Login as {role === 'user' ? 'User' : 'Librarian'}
                </Button>

                <div className="text-sm text-muted-foreground p-3 bg-muted/50 rounded-md">
                  <p className="font-semibold mb-1">Demo Credentials:</p>
                  {role === 'user' ? (
                    <p>Email: user@bookworm.com</p>
                  ) : (
                    <p>Email: librarian@bookworm.com</p>
                  )}
                  <p>Password: any password</p>
                </div>
              </form>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
