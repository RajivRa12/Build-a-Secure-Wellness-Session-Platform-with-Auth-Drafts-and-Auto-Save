import { RequestHandler } from "express";

// Mock database for sessions
let sessions = [
  {
    id: 1,
    user_id: "demo-user-id",
    title: "Morning Sunrise Yoga",
    description: "A gentle 20-minute yoga session to start your day with positive energy and mindful movement.",
    tags: ["yoga", "morning", "beginner"],
    json_file_url: "https://example.com/morning-yoga.json",
    status: "published",
    views: 1247,
    likes: 89,
    created_at: "2024-01-15T08:00:00Z",
    updated_at: "2024-01-16T09:30:00Z"
  },
  {
    id: 2,
    user_id: "demo-user-id",
    title: "Deep Breathing for Anxiety",
    description: "Powerful breathing techniques to calm your mind and reduce anxiety in just 10 minutes.",
    tags: ["breathing", "anxiety", "mental-health"],
    json_file_url: "https://example.com/breathing-anxiety.json",
    status: "published",
    views: 892,
    likes: 156,
    created_at: "2024-01-10T14:20:00Z",
    updated_at: "2024-01-12T16:45:00Z"
  },
  {
    id: 3,
    user_id: "demo-user-id",
    title: "Evening Wind-Down Meditation",
    description: "A peaceful meditation to help you release the day's stress and prepare for restful sleep.",
    tags: ["meditation", "evening", "sleep"],
    json_file_url: "",
    status: "draft",
    views: 0,
    likes: 0,
    created_at: "2024-01-20T19:15:00Z",
    updated_at: "2024-01-21T20:30:00Z"
  }
];

// GET /sessions - Public wellness sessions
export const getPublicSessions: RequestHandler = (req, res) => {
  const publicSessions = sessions.filter(session => session.status === 'published');
  res.json({
    success: true,
    data: publicSessions.map(session => ({
      ...session,
      author: "Demo User" // In real app, would join with user table
    }))
  });
};

// GET /my-sessions - User's own sessions (draft + published)
export const getMySessions: RequestHandler = (req, res) => {
  // In real app, would filter by authenticated user ID
  const userSessions = sessions.filter(session => session.user_id === "demo-user-id");
  
  res.json({
    success: true,
    data: userSessions
  });
};

// GET /my-sessions/:id - View a single user session
export const getMySession: RequestHandler = (req, res) => {
  const sessionId = parseInt(req.params.id);
  const session = sessions.find(s => s.id === sessionId && s.user_id === "demo-user-id");
  
  if (!session) {
    return res.status(404).json({
      success: false,
      message: "Session not found"
    });
  }
  
  res.json({
    success: true,
    data: session
  });
};

// POST /my-sessions/save-draft - Save or update a draft session
export const saveDraft: RequestHandler = (req, res) => {
  const { id, title, description, tags, json_file_url } = req.body;
  
  if (!title || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: "Title is required"
    });
  }
  
  const now = new Date().toISOString();
  
  if (id) {
    // Update existing session
    const sessionIndex = sessions.findIndex(s => s.id === id && s.user_id === "demo-user-id");
    if (sessionIndex === -1) {
      return res.status(404).json({
        success: false,
        message: "Session not found"
      });
    }
    
    sessions[sessionIndex] = {
      ...sessions[sessionIndex],
      title: title.trim(),
      description: description || "",
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map((t: string) => t.trim()) : []),
      json_file_url: json_file_url || "",
      updated_at: now
    };
    
    res.json({
      success: true,
      message: "Draft saved successfully",
      data: sessions[sessionIndex]
    });
  } else {
    // Create new session
    const newSession = {
      id: Math.max(...sessions.map(s => s.id)) + 1,
      user_id: "demo-user-id",
      title: title.trim(),
      description: description || "",
      tags: Array.isArray(tags) ? tags : (tags ? tags.split(',').map((t: string) => t.trim()) : []),
      json_file_url: json_file_url || "",
      status: "draft",
      views: 0,
      likes: 0,
      created_at: now,
      updated_at: now
    };
    
    sessions.push(newSession);
    
    res.json({
      success: true,
      message: "Draft created successfully",
      data: newSession
    });
  }
};

// POST /my-sessions/publish - Publish a session
export const publishSession: RequestHandler = (req, res) => {
  const { id } = req.body;
  
  const sessionIndex = sessions.findIndex(s => s.id === id && s.user_id === "demo-user-id");
  if (sessionIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Session not found"
    });
  }
  
  const session = sessions[sessionIndex];
  
  // Validation for publishing
  if (!session.title || !session.title.trim()) {
    return res.status(400).json({
      success: false,
      message: "Title is required for publishing"
    });
  }
  
  if (!session.json_file_url || !session.json_file_url.trim()) {
    return res.status(400).json({
      success: false,
      message: "JSON file URL is required for publishing"
    });
  }
  
  sessions[sessionIndex] = {
    ...session,
    status: "published",
    updated_at: new Date().toISOString()
  };
  
  res.json({
    success: true,
    message: "Session published successfully",
    data: sessions[sessionIndex]
  });
};

// DELETE /my-sessions/:id - Delete a session
export const deleteSession: RequestHandler = (req, res) => {
  const sessionId = parseInt(req.params.id);
  const sessionIndex = sessions.findIndex(s => s.id === sessionId && s.user_id === "demo-user-id");
  
  if (sessionIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Session not found"
    });
  }
  
  const deletedSession = sessions.splice(sessionIndex, 1)[0];
  
  res.json({
    success: true,
    message: "Session deleted successfully",
    data: deletedSession
  });
};

// GET /sessions/analytics - Get session analytics
export const getSessionAnalytics: RequestHandler = (req, res) => {
  const userSessions = sessions.filter(session => session.user_id === "demo-user-id");
  
  const analytics = {
    total_sessions: userSessions.length,
    published_sessions: userSessions.filter(s => s.status === 'published').length,
    draft_sessions: userSessions.filter(s => s.status === 'draft').length,
    total_views: userSessions.reduce((sum, s) => sum + s.views, 0),
    total_likes: userSessions.reduce((sum, s) => sum + s.likes, 0),
    most_popular: userSessions.reduce((max, session) => 
      session.views > (max?.views || 0) ? session : max, null
    ),
    recent_activity: userSessions
      .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
      .slice(0, 5)
  };
  
  res.json({
    success: true,
    data: analytics
  });
};
