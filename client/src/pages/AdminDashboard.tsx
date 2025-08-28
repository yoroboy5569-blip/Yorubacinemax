import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Edit, Trash2, Settings, LogOut, MessageSquare } from 'lucide-react';
import { Movie, Comment } from '@/types/movie';
import { isAdminAuthenticated, clearAdminAuthentication } from '@/utils/storage';
import { getMovies, getComments, deleteMovie, deleteComment } from '@/utils/api-storage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import MovieUploadForm from '@/components/admin/MovieUploadForm';
import SettingsForm from '@/components/admin/SettingsForm';
import { useIsMobile } from '@/hooks/use-mobile';

const AdminDashboard = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const isMobile = useIsMobile();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      navigate('/admin');
      return;
    }
    
    loadData();
  }, [navigate]);

  const loadData = async () => {
    try {
      const [moviesData, commentsData] = await Promise.all([
        getMovies(),
        getComments()
      ]);
      setMovies(moviesData);
      setComments(commentsData);
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleLogout = () => {
    clearAdminAuthentication();
    toast({ title: "Logged out successfully" });
    navigate('/');
  };

  const handleDeleteMovie = async (movieId: string) => {
    if (confirm('Are you sure you want to delete this movie? This will also delete all related comments.')) {
      try {
        await deleteMovie(movieId);
        await loadData();
        toast({ title: "Movie deleted successfully" });
      } catch (error) {
        console.error('Error deleting movie:', error);
        toast({ title: "Failed to delete movie", variant: "destructive" });
      }
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (confirm('Are you sure you want to delete this comment?')) {
      try {
        await deleteComment(commentId);
        await loadData();
        toast({ title: "Comment deleted successfully" });
      } catch (error) {
        console.error('Error deleting comment:', error);
        toast({ title: "Failed to delete comment", variant: "destructive" });
      }
    }
  };

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.genre.toLowerCase().includes(searchQuery.toLowerCase()) ||
    movie.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleMovieUpdate = async () => {
    await loadData();
    setIsUploadOpen(false);
    setEditingMovie(null);
  };

  if (!isAdminAuthenticated()) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className={`font-bold text-gradient ${
              isMobile ? 'text-lg' : 'text-2xl'
            }`}>Admin Dashboard</h1>
            <Button onClick={handleLogout} variant="outline" size={isMobile ? 'sm' : 'sm'}>
              <LogOut size={16} className={isMobile ? '' : 'mr-2'} />
              {!isMobile && 'Logout'}
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="movies" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="movies" className={isMobile ? 'text-xs p-2' : ''}>
              {isMobile ? `Movies (${movies.length})` : `Movies (${movies.length})`}
            </TabsTrigger>
            <TabsTrigger value="comments" className={isMobile ? 'text-xs p-2' : ''}>
              {isMobile ? `Comments (${comments.length})` : `Comments (${comments.length})`}
            </TabsTrigger>
            <TabsTrigger value="settings" className={isMobile ? 'text-xs p-2' : ''}>
              Settings
            </TabsTrigger>
          </TabsList>

          <TabsContent value="movies" className="space-y-6">
            <div className={`flex ${isMobile ? 'flex-col space-y-4' : 'justify-between items-center'}`}>
              <div className="flex items-center space-x-4 w-full">
                <div className="relative flex-1">
                  <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search movies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`pl-10 ${isMobile ? 'w-full' : 'w-64'}`}
                  />
                </div>
              </div>
              
              <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
                <DialogTrigger asChild>
                  <Button onClick={() => setEditingMovie(null)} className={isMobile ? 'w-full' : ''}>
                    <Plus size={16} className="mr-2" />
                    Add Movie
                  </Button>
                </DialogTrigger>
                <DialogContent className={`max-w-2xl max-h-[90vh] overflow-y-auto ${
                  isMobile ? 'w-[95vw] max-w-[95vw]' : ''
                }`}>
                  <DialogHeader>
                    <DialogTitle>{editingMovie ? 'Edit Movie' : 'Add New Movie'}</DialogTitle>
                  </DialogHeader>
                  <MovieUploadForm
                    movie={editingMovie}
                    onSuccess={handleMovieUpdate}
                    onCancel={() => {
                      setIsUploadOpen(false);
                      setEditingMovie(null);
                    }}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {filteredMovies.length > 0 ? (
                filteredMovies.map((movie) => (
                  <div key={movie.id} className="card-premium rounded-lg p-4">
                    <div className={`flex items-center ${
                      isMobile ? 'flex-col space-y-4' : 'justify-between'
                    }`}>
                      <div className={`flex items-center ${
                        isMobile ? 'w-full space-x-3' : 'space-x-4'
                      }`}>
                        <img
                          src={movie.poster}
                          alt={movie.title}
                          className={`object-cover rounded ${
                            isMobile ? 'w-12 h-16' : 'w-16 h-20'
                          }`}
                        />
                        <div className="flex-1">
                          <h3 className={`font-semibold text-foreground ${
                            isMobile ? 'text-sm' : ''
                          }`}>{movie.title}</h3>
                          <p className={`text-muted-foreground ${
                            isMobile ? 'text-xs' : 'text-sm'
                          }`}>{movie.genre} • {movie.category}</p>
                          <p className="text-xs text-muted-foreground">{movie.releaseDate}</p>
                        </div>
                      </div>
                      <div className={`flex space-x-2 ${
                        isMobile ? 'w-full justify-end' : ''
                      }`}>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingMovie(movie);
                            setIsUploadOpen(true);
                          }}
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDeleteMovie(movie.id)}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No movies found</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="comments" className="space-y-6">
            <div className="grid gap-4">
              {comments.length > 0 ? (
                comments.map((comment) => {
                  const movie = movies.find(m => m.id === comment.movieId);
                  return (
                    <div key={comment.id} className="card-premium rounded-lg p-4">
                      <div className={`flex items-start ${
                        isMobile ? 'flex-col space-y-3' : 'justify-between'
                      }`}>
                        <div className="flex-1 w-full">
                          <div className={`flex items-center mb-2 ${
                            isMobile ? 'flex-col items-start space-y-1' : 'space-x-2'
                          }`}>
                            <span className={`font-semibold text-foreground ${
                              isMobile ? 'text-sm' : ''
                            }`}>{comment.name}</span>
                            <span className={`text-muted-foreground ${
                              isMobile ? 'text-xs' : 'text-sm'
                            }`}>
                              on {movie?.title || 'Unknown Movie'}
                            </span>
                          </div>
                          <p className={`text-muted-foreground mb-2 ${
                            isMobile ? 'text-sm' : ''
                          }`}>{comment.comment}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(comment.timestamp).toLocaleString()}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDeleteComment(comment.id)}
                          className={isMobile ? 'w-full mt-2' : ''}
                        >
                          <Trash2 size={16} />
                          {isMobile && <span className="ml-2">Delete</span>}
                        </Button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8">
                  <MessageSquare size={48} className="mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No comments yet</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <div className="max-w-2xl">
              <SettingsForm />
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminDashboard;