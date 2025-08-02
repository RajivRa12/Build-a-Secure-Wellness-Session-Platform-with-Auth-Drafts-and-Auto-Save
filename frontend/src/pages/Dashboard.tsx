import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import {
  BarChart3,
  Users,
  TrendingUp,
  Shield,
  Activity,
  Settings,
  Bell,
  LogOut,
  Cpu,
  Database,
  Globe,
  Zap,
  Heart,
  Brain,
  Flower2,
  Play,
  Plus,
  BookOpen,
  Edit,
  Save,
  Eye
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "Demo User", email: "demo@advance.com" });
  const [stats, setStats] = useState({
    totalSessions: 156,
    myDrafts: 8,
    publishedSessions: 12,
    totalViews: 2847
  });

  const [notifications, setNotifications] = useState([
    { id: 1, message: "New meditation session published", type: "success" },
    { id: 2, message: "Draft auto-saved", type: "info" }
  ]);

  const [wellnessSessions, setWellnessSessions] = useState([
    {
      id: 1,
      title: "Morning Sunrise Yoga",
      tags: ["yoga", "morning", "beginner"],
      author: "Sarah Chen",
      duration: "20 min",
      type: "yoga",
      views: 1247,
      published: true
    },
    {
      id: 2,
      title: "Deep Sleep Meditation",
      tags: ["meditation", "sleep", "relaxation"],
      author: "Marcus Johnson",
      duration: "15 min",
      type: "meditation",
      views: 892,
      published: true
    },
    {
      id: 3,
      title: "Mindful Breathing Exercise",
      tags: ["breathing", "mindfulness", "stress-relief"],
      author: "Demo User",
      duration: "10 min",
      type: "breathing",
      views: 324,
      published: false
    }
  ]);

  const [realTimeData, setRealTimeData] = useState(0);

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setRealTimeData(prev => prev + Math.random() * 10);
      setStats(prev => ({
        ...prev,
        totalViews: prev.totalViews + Math.floor(Math.random() * 5),
        totalSessions: prev.totalSessions + (Math.random() > 0.9 ? 1 : 0)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('demoUser');
    window.location.href = '/';
  };

  const handleNotifications = () => {
    alert(`You have ${notifications.length} notifications:\n` +
          notifications.map(n => `• ${n.message}`).join('\n'));
  };

  const handleSettings = () => {
    alert('Settings panel opened!\n\n• Profile Settings\n• Notification Preferences\n• Privacy Controls\n• Account Management');
  };

  const handleManageUsers = () => {
    alert('User Management System\n\n• View all users\n• Manage permissions\n• Monitor activity\n• Send invitations');
  };

  const handleViewReports = () => {
    alert('Analytics Dashboard\n\n• Session popularity\n• User engagement\n• Performance metrics\n• Revenue reports');
  };

  const handleSystemConfig = () => {
    alert('System Configuration\n\n• Server settings\n• Database optimization\n• Cache management\n• Security policies');
  };

  const handleSecurity = () => {
    alert('Security Center\n\n• Two-factor authentication\n• Access logs\n• Threat monitoring\n• Data encryption status');
  };

  const handleExploreAI = () => {
    alert('AI-Powered Features\n\n• Personalized session recommendations\n• Auto-generated wellness plans\n• Mood analysis\n• Progress predictions');
  };

  const handleAdvancedAnalytics = () => {
    alert('Advanced Analytics\n\n• User behavior patterns\n• Session effectiveness metrics\n• Engagement heatmaps\n• Predictive insights');
  };

  const handleSecurityCenter = () => {
    alert('Security Center\n\n• Real-time threat detection\n• Access control management\n• Compliance monitoring\n• Incident response');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="flex items-center justify-between p-4 lg:px-8">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold">Wellness Dashboard</span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={handleNotifications}>
              <Bell className="w-4 h-4" />
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                  {notifications.length}
                </span>
              )}
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSettings}>
              <Settings className="w-4 h-4" />
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-sm font-medium">{user.name.charAt(0)}</span>
              </div>
              <span className="hidden md:block text-sm font-medium">{user.name}</span>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="p-4 lg:p-8 space-y-8">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Welcome back, {user.name}! 🧘‍♀️</h1>
          <p className="text-foreground/70">Your wellness journey continues. Here's what's happening with your sessions today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-xl bg-card border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/70">Total Sessions</p>
                <p className="text-2xl font-bold">{stats.totalSessions.toLocaleString()}</p>
              </div>
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-500">+15.2%</span>
              <span className="text-foreground/70 ml-1">this week</span>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-card border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/70">My Drafts</p>
                <p className="text-2xl font-bold">{stats.myDrafts}</p>
              </div>
              <Edit className="w-8 h-8 text-yellow-500" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <Save className="w-4 h-4 text-blue-500 mr-1" />
              <span className="text-blue-500">Auto-saved</span>
              <span className="text-foreground/70 ml-1">2 min ago</span>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-card border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/70">Published</p>
                <p className="text-2xl font-bold">{stats.publishedSessions}</p>
              </div>
              <BookOpen className="w-8 h-8 text-green-500" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-500">+3 published</span>
              <span className="text-foreground/70 ml-1">this month</span>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-card border border-border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-foreground/70">Total Views</p>
                <p className="text-2xl font-bold">{stats.totalViews.toLocaleString()}</p>
              </div>
              <Eye className="w-8 h-8 text-purple-500" />
            </div>
            <div className="flex items-center mt-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
              <span className="text-green-500">Growing audience</span>
            </div>
          </div>
        </div>

        {/* Featured Wellness Sessions */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Featured Wellness Sessions</h2>
            <Button onClick={() => navigate('/sessions')} className="bg-gradient-to-r from-primary to-purple-600">
              <Plus className="w-4 h-4 mr-2" />
              Create Session
            </Button>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {wellnessSessions.map((session) => (
              <div key={session.id} className="group p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    {session.type === 'yoga' && <Flower2 className="w-5 h-5 text-green-500" />}
                    {session.type === 'meditation' && <Brain className="w-5 h-5 text-purple-500" />}
                    {session.type === 'breathing' && <Activity className="w-5 h-5 text-blue-500" />}
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
                      {session.type}
                    </span>
                  </div>
                  {!session.published && (
                    <span className="text-xs px-2 py-1 rounded-full bg-yellow-500/10 text-yellow-500">
                      Draft
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {session.title}
                </h3>

                <p className="text-sm text-foreground/70 mb-4">
                  by {session.author} • {session.duration}
                </p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {session.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="text-xs px-2 py-1 rounded bg-secondary text-foreground/80">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-sm text-foreground/70">
                    <Eye className="w-4 h-4" />
                    <span>{session.views} views</span>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => alert(`Opening ${session.title} session...`)}
                  >
                    <Play className="w-3 h-3 mr-1" />
                    {session.published ? 'Play' : 'Edit'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Wellness Analytics */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Live Session Activity */}
          <div className="p-6 rounded-xl bg-card border border-border">
            <h3 className="text-lg font-semibold mb-4">Live Session Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-foreground/70">Active Sessions</span>
                <span className="text-lg font-mono">{Math.floor(realTimeData/10)}</span>
              </div>
              <div className="h-2 bg-secondary rounded-full">
                <div
                  className="h-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (realTimeData % 100))}%` }}
                />
              </div>
              <div className="text-sm text-foreground/70">
                {Math.floor(realTimeData * 5)} users practicing wellness right now
              </div>
            </div>
          </div>

          {/* Platform Health */}
          <div className="p-6 rounded-xl bg-card border border-border">
            <h3 className="text-lg font-semibold mb-4">Platform Health</h3>
            <div className="space-y-3">
              {[
                { name: "Session Streaming", status: "optimal", icon: Play },
                { name: "Auto-Save System", status: "active", icon: Save },
                { name: "User Authentication", status: "secure", icon: Shield },
                { name: "Content Delivery", status: "fast", icon: Zap }
              ].map((service, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <service.icon className="w-4 h-4 text-primary" />
                    <span>{service.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <span className="text-sm text-green-500 capitalize">{service.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="p-6 rounded-xl bg-card border border-border">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button
              className="h-auto p-4 flex flex-col items-center space-y-2"
              onClick={() => navigate('/my-sessions')}
            >
              <BookOpen className="w-6 h-6" />
              <span className="text-sm">My Sessions</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto p-4 flex flex-col items-center space-y-2"
              onClick={handleViewReports}
            >
              <BarChart3 className="w-6 h-6" />
              <span className="text-sm">Analytics</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto p-4 flex flex-col items-center space-y-2"
              onClick={() => navigate('/session-editor')}
            >
              <Plus className="w-6 h-6" />
              <span className="text-sm">New Session</span>
            </Button>
            <Button
              variant="outline"
              className="h-auto p-4 flex flex-col items-center space-y-2"
              onClick={handleSecurity}
            >
              <Shield className="w-6 h-6" />
              <span className="text-sm">Security</span>
            </Button>
          </div>
        </div>

        {/* Demo Features */}
        <div className="p-6 rounded-xl bg-gradient-to-r from-primary/10 to-purple-600/10 border border-primary/20">
          <h3 className="text-lg font-semibold mb-2">🧘 Wellness Platform Demo Features</h3>
          <p className="text-foreground/70 mb-4">
            You're using a demo account with full access to all wellness platform features.
            Create sessions, explore auto-save functionality, and experience our secure wellness ecosystem.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={handleExploreAI}>
              <Brain className="w-3 h-3 mr-1" />
              AI Wellness Coach
            </Button>
            <Button variant="outline" size="sm" onClick={handleAdvancedAnalytics}>
              <Activity className="w-3 h-3 mr-1" />
              Wellness Analytics
            </Button>
            <Button variant="outline" size="sm" onClick={handleSecurityCenter}>
              <Heart className="w-3 h-3 mr-1" />
              Health Privacy
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
