import { Button } from "@/components/ui/button";
import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  ArrowLeft,
  Save,
  Eye,
  Send,
  Heart,
  Clock,
  Tag,
  FileText,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export default function SessionEditor() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    tags: "",
    jsonFileUrl: "",
    description: ""
  });
  
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved');
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);

  // Auto-save functionality
  const autoSave = useCallback(async () => {
    if (!formData.title.trim()) return;
    
    setSaveStatus('saving');
    
    // Simulate API call to save draft
    setTimeout(() => {
      localStorage.setItem('sessionDraft', JSON.stringify({
        ...formData,
        lastModified: new Date().toISOString()
      }));
      
      setSaveStatus('saved');
      setLastSaved(new Date());
    }, 1000);
  }, [formData]);

  // Debounced auto-save (5 seconds after user stops typing)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (saveStatus !== 'saved') {
        autoSave();
      }
    }, 5000);

    return () => clearTimeout(timeoutId);
  }, [formData, autoSave, saveStatus]);

  // Load draft on component mount
  useEffect(() => {
    const savedDraft = localStorage.getItem('sessionDraft');
    if (savedDraft) {
      const draft = JSON.parse(savedDraft);
      setFormData(draft);
      setLastSaved(new Date(draft.lastModified));
    }
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setSaveStatus('unsaved');
  };

  const handleManualSave = () => {
    autoSave();
  };

  const handlePreview = () => {
    alert(`Preview of "${formData.title}"\n\nTags: ${formData.tags}\nJSON URL: ${formData.jsonFileUrl}\nDescription: ${formData.description}`);
  };

  const handlePublish = async () => {
    if (!formData.title.trim()) {
      alert('Please add a title before publishing');
      return;
    }

    setIsPublishing(true);
    
    // Simulate API call to publish session
    setTimeout(() => {
      alert(`Session "${formData.title}" has been published successfully! 🎉\n\nYour wellness session is now live and available to all users.`);
      setIsPublishing(false);
      
      // Clear draft after publishing
      localStorage.removeItem('sessionDraft');
      navigate('/dashboard');
    }, 2000);
  };

  const getSaveStatusDisplay = () => {
    switch (saveStatus) {
      case 'saving':
        return { text: 'Saving...', icon: Clock, color: 'text-yellow-500' };
      case 'saved':
        return { 
          text: lastSaved ? `Saved ${lastSaved.toLocaleTimeString()}` : 'Saved', 
          icon: CheckCircle, 
          color: 'text-green-500' 
        };
      case 'unsaved':
        return { text: 'Unsaved changes', icon: AlertCircle, color: 'text-orange-500' };
    }
  };

  const statusDisplay = getSaveStatusDisplay();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center justify-between p-4 lg:px-8">
          <div className="flex items-center space-x-4">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </Link>
            <div className="w-px h-6 bg-border" />
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-primary" />
              <h1 className="text-lg font-semibold">Session Editor</h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Auto-save status */}
            <div className={`flex items-center space-x-2 text-sm ${statusDisplay.color}`}>
              <statusDisplay.icon className="w-4 h-4" />
              <span>{statusDisplay.text}</span>
            </div>

            <Button variant="outline" size="sm" onClick={handleManualSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Draft
            </Button>
            
            <Button variant="outline" size="sm" onClick={handlePreview}>
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            
            <Button 
              size="sm" 
              onClick={handlePublish}
              disabled={isPublishing}
              className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
            >
              {isPublishing ? (
                <>
                  <Clock className="w-4 h-4 mr-2 animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Publish
                </>
              )}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Editor */}
      <div className="max-w-4xl mx-auto p-6 lg:p-8">
        <div className="space-y-8">
          {/* Title */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center">
              <FileText className="w-4 h-4 mr-2" />
              Session Title *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              placeholder="e.g., Morning Sunrise Yoga, Deep Sleep Meditation..."
              className="w-full p-4 text-2xl font-semibold rounded-xl bg-card border border-border focus:border-primary focus:outline-none transition-colors placeholder:text-foreground/40"
            />
          </div>

          {/* Tags */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center">
              <Tag className="w-4 h-4 mr-2" />
              Tags (comma-separated)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => handleInputChange('tags', e.target.value)}
              placeholder="yoga, morning, beginner, meditation, relaxation..."
              className="w-full p-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition-colors"
            />
            <p className="text-xs text-foreground/60">
              Add relevant tags to help users discover your session
            </p>
          </div>

          {/* JSON File URL */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Session Content URL (JSON)
            </label>
            <input
              type="url"
              value={formData.jsonFileUrl}
              onChange={(e) => handleInputChange('jsonFileUrl', e.target.value)}
              placeholder="https://example.com/session-content.json"
              className="w-full p-3 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition-colors"
            />
            <p className="text-xs text-foreground/60">
              Link to your session's JSON configuration file
            </p>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Session Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe your wellness session... What can participants expect? What are the benefits?"
              rows={6}
              className="w-full p-4 rounded-lg bg-card border border-border focus:border-primary focus:outline-none transition-colors resize-none"
            />
          </div>

          {/* Auto-save Info */}
          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
            <h3 className="font-medium text-primary mb-2">✨ Auto-save Active</h3>
            <p className="text-sm text-foreground/70">
              Your changes are automatically saved every 5 seconds after you stop typing. 
              You can also manually save your draft at any time.
            </p>
          </div>

          {/* Preview Card */}
          {formData.title && (
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-lg font-semibold mb-4">Session Preview</h3>
              <div className="space-y-3">
                <h4 className="text-xl font-bold">{formData.title}</h4>
                {formData.tags && (
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.split(',').map((tag, index) => (
                      <span 
                        key={index} 
                        className="px-2 py-1 text-xs rounded bg-primary/10 text-primary"
                      >
                        #{tag.trim()}
                      </span>
                    ))}
                  </div>
                )}
                {formData.description && (
                  <p className="text-foreground/70">{formData.description}</p>
                )}
                {formData.jsonFileUrl && (
                  <p className="text-xs text-foreground/50">
                    Content URL: {formData.jsonFileUrl}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
