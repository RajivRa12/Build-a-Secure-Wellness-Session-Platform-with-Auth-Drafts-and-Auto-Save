import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  ArrowLeft,
  Plus,
  Edit,
  Eye,
  Trash2,
  Play,
  Heart,
  Clock,
  Users,
  BarChart3,
  Filter,
  Search,
  Flower2,
  Brain,
  Activity
} from "lucide-react";

export default function MySessions() {
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState<'all' | 'draft' | 'published'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [sessions, setSessions] = useState([
    {
      id: 1,
      title: "Morning Sunrise Yoga",
      description: "A gentle 20-minute yoga session to start your day with positive energy and mindful movement.",
      tags: ["yoga", "morning", "beginner"],
      type: "yoga",
      status: "published",
      views: 1247,
      likes: 89,
      createdAt: "2024-01-15",
      updatedAt: "2024-01-16",
      jsonFileUrl: "https://example.com/morning-yoga.json"
    },
    {
      id: 2,
      title: "Deep Breathing for Anxiety",
      description: "Powerful breathing techniques to calm your mind and reduce anxiety in just 10 minutes.",
      tags: ["breathing", "anxiety", "mental-health"],
      type: "breathing",
      status: "published",
      views: 892,
      likes: 156,
      createdAt: "2024-01-10",
      updatedAt: "2024-01-12",
      jsonFileUrl: "https://example.com/breathing-anxiety.json"
    },
    {
      id: 3,
      title: "Evening Wind-Down Meditation",
      description: "A peaceful meditation to help you release the day's stress and prepare for restful sleep.",
      tags: ["meditation", "evening", "sleep"],
      type: "meditation",
      status: "draft",
      views: 0,
      likes: 0,
      createdAt: "2024-01-20",
      updatedAt: "2024-01-21",
      jsonFileUrl: ""
    },
    {
      id: 4,
      title: "Mindful Walking Exercise",
      description: "Transform your daily walk into a mindfulness practice with guided awareness techniques.",
      tags: ["mindfulness", "walking", "outdoor"],
      type: "mindfulness",
      status: "draft",
      views: 0,
      likes: 0,
      createdAt: "2024-01-18",
      updatedAt: "2024-01-22",
      jsonFileUrl: ""
    }
  ]);

  const filteredSessions = sessions.filter(session => {
    const matchesFilter = filterStatus === 'all' || session.status === filterStatus;
    const matchesSearch = session.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         session.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const handleEdit = (sessionId: number) => {
    navigate(`/session-editor?id=${sessionId}`);
  };

  const handleView = (session: any) => {
    if (session.status === 'published') {
      alert(`Opening "${session.title}" session player...\n\nViews: ${session.views}\nLikes: ${session.likes}\nTags: ${session.tags.join(', ')}`);
    } else {
      alert(`This session is still in draft mode. You can edit it or publish it first.`);
    }
  };

  const handleDelete = (sessionId: number) => {
    const session = sessions.find(s => s.id === sessionId);
    if (confirm(`Are you sure you want to delete "${session?.title}"? This action cannot be undone.`)) {
      setSessions(sessions.filter(s => s.id !== sessionId));
      alert('Session deleted successfully.');
    }
  };

  const handlePublish = (sessionId: number) => {
    const session = sessions.find(s => s.id === sessionId);
    if (confirm(`Publish "${session?.title}" to make it available to all users?`)) {
      setSessions(sessions.map(s => 
        s.id === sessionId 
          ? { ...s, status: 'published' as const, updatedAt: new Date().toISOString().split('T')[0] }
          : s
      ));
      alert(`"${session?.title}" has been published successfully! 🎉`);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'yoga': return <Flower2 className="w-4 h-4 text-green-500" />;
      case 'meditation': return <Brain className="w-4 h-4 text-purple-500" />;
      case 'breathing': return <Activity className="w-4 h-4 text-blue-500" />;
      default: return <Heart className="w-4 h-4 text-pink-500" />;
    }
  };

  const stats = {
    total: sessions.length,
    published: sessions.filter(s => s.status === 'published').length,
    drafts: sessions.filter(s => s.status === 'draft').length,
    totalViews: sessions.reduce((sum, s) => sum + s.views, 0)
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between p-4 lg:px-8">
          <div className="flex items-center space-x-4">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </Link>
            <div className="w-px h-6 bg-border" />
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-primary" />
              <h1 className="text-lg font-semibold">My Wellness Sessions</h1>
            </div>
          </div>

          <Button 
            onClick={() => navigate('/session-editor')}
            className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create New Session
          </Button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-6 lg:p-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-4 rounded-lg bg-card border border-border">
            <div className="text-2xl font-bold text-primary">{stats.total}</div>
            <div className="text-sm text-foreground/70">Total Sessions</div>
          </div>
          <div className="p-4 rounded-lg bg-card border border-border">
            <div className="text-2xl font-bold text-green-500">{stats.published}</div>
            <div className="text-sm text-foreground/70">Published</div>
          </div>
          <div className="p-4 rounded-lg bg-card border border-border">
            <div className="text-2xl font-bold text-yellow-500">{stats.drafts}</div>
            <div className="text-sm text-foreground/70">Drafts</div>
          </div>
          <div className="p-4 rounded-lg bg-card border border-border">
            <div className="text-2xl font-bold text-purple-500">{stats.totalViews}</div>
            <div className="text-sm text-foreground/70">Total Views</div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-foreground/70" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              className="px-3 py-2 rounded-lg bg-card border border-border focus:border-primary focus:outline-none"
            >
              <option value="all">All Sessions</option>
              <option value="published">Published</option>
              <option value="draft">Drafts</option>
            </select>
          </div>

          <div className="flex-1 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-foreground/50" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sessions by title or tags..."
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-card border border-border focus:border-primary focus:outline-none"
            />
          </div>
        </div>

        {/* Sessions Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredSessions.map((session) => (
            <div key={session.id} className="group p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  {getTypeIcon(session.type)}
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
                    {session.type}
                  </span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  session.status === 'published' 
                    ? 'bg-green-500/10 text-green-500' 
                    : 'bg-yellow-500/10 text-yellow-500'
                }`}>
                  {session.status}
                </span>
              </div>

              <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                {session.title}
              </h3>

              <p className="text-sm text-foreground/70 mb-4 line-clamp-2">
                {session.description}
              </p>

              <div className="flex flex-wrap gap-1 mb-4">
                {session.tags.map((tag, index) => (
                  <span key={index} className="text-xs px-2 py-1 rounded bg-secondary text-foreground/80">
                    #{tag}
                  </span>
                ))}
              </div>

              {session.status === 'published' && (
                <div className="flex items-center space-x-4 mb-4 text-sm text-foreground/70">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{session.views}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Heart className="w-3 h-3" />
                    <span>{session.likes}</span>
                  </div>
                </div>
              )}

              <div className="text-xs text-foreground/50 mb-4">
                Created: {new Date(session.createdAt).toLocaleDateString()} • 
                Updated: {new Date(session.updatedAt).toLocaleDateString()}
              </div>

              <div className="flex items-center space-x-2">
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => handleEdit(session.id)}
                >
                  <Edit className="w-3 h-3 mr-1" />
                  Edit
                </Button>
                
                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => handleView(session)}
                >
                  {session.status === 'published' ? (
                    <>
                      <Play className="w-3 h-3 mr-1" />
                      View
                    </>
                  ) : (
                    <>
                      <Eye className="w-3 h-3 mr-1" />
                      Preview
                    </>
                  )}
                </Button>

                {session.status === 'draft' && (
                  <Button 
                    size="sm" 
                    onClick={() => handlePublish(session.id)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Publish
                  </Button>
                )}

                <Button 
                  size="sm" 
                  variant="outline" 
                  onClick={() => handleDelete(session.id)}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredSessions.length === 0 && (
          <div className="text-center py-12">
            <Heart className="w-12 h-12 text-foreground/30 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No sessions found</h3>
            <p className="text-foreground/70 mb-4">
              {searchQuery || filterStatus !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'Create your first wellness session to get started'
              }
            </p>
            <Button onClick={() => navigate('/session-editor')}>
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Session
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
