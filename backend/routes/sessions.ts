import express, { Response } from 'express';
import { body, validationResult } from 'express-validator';
import Session, { ISession } from '../models/Session.js';
import { authenticateToken, optionalAuth, AuthRequest } from '../middleware/auth.js';

const router = express.Router();

// GET /sessions - Public wellness sessions
router.get('/', optionalAuth, async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const skip = (page - 1) * limit;
    
    const sessions = await Session.find({ status: 'published' })
      .populate('user_id', 'name email')
      .sort({ created_at: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Session.countDocuments({ status: 'published' });

    res.json({
      success: true,
      data: {
        sessions,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    console.error('Error fetching public sessions:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching sessions'
    });
  }
});

// GET /my-sessions - User's own sessions (requires auth)
router.get('/my-sessions', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const status = req.query.status as string;
    
    let filter: any = { user_id: userId };
    if (status && ['draft', 'published'].includes(status)) {
      filter.status = status;
    }

    const sessions = await Session.find(filter)
      .sort({ updated_at: -1 });

    res.json({
      success: true,
      data: sessions
    });
  } catch (error) {
    console.error('Error fetching user sessions:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching your sessions'
    });
  }
});

// GET /my-sessions/:id - Get single user session
router.get('/my-sessions/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const sessionId = req.params.id;
    const userId = req.user!.userId;

    const session = await Session.findOne({ 
      _id: sessionId, 
      user_id: userId 
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    res.json({
      success: true,
      data: session
    });
  } catch (error) {
    console.error('Error fetching session:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching session'
    });
  }
});

// POST /my-sessions/save-draft - Save or update draft
router.post('/my-sessions/save-draft', [
  authenticateToken,
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').optional().trim(),
  body('tags').optional().isArray(),
  body('json_file_url').optional().isURL().withMessage('Must be a valid URL')
], async (req: AuthRequest, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation errors',
        errors: errors.array()
      });
    }

    const userId = req.user!.userId;
    const { id, title, description, tags, json_file_url } = req.body;

    if (id) {
      // Update existing session
      const session = await Session.findOneAndUpdate(
        { _id: id, user_id: userId },
        {
          title,
          description: description || '',
          tags: tags || [],
          json_file_url: json_file_url || '',
          updated_at: new Date()
        },
        { new: true }
      );

      if (!session) {
        return res.status(404).json({
          success: false,
          message: 'Session not found'
        });
      }

      res.json({
        success: true,
        message: 'Draft updated successfully',
        data: session
      });
    } else {
      // Create new session
      const newSession = new Session({
        user_id: userId,
        title,
        description: description || '',
        tags: tags || [],
        json_file_url: json_file_url || '',
        status: 'draft'
      });

      await newSession.save();

      res.status(201).json({
        success: true,
        message: 'Draft created successfully',
        data: newSession
      });
    }
  } catch (error) {
    console.error('Error saving draft:', error);
    res.status(500).json({
      success: false,
      message: 'Error saving draft'
    });
  }
});

// POST /my-sessions/publish - Publish a session
router.post('/my-sessions/publish', [
  authenticateToken,
  body('id').notEmpty().withMessage('Session ID is required')
], async (req: AuthRequest, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation errors',
        errors: errors.array()
      });
    }

    const userId = req.user!.userId;
    const { id } = req.body;

    const session = await Session.findOne({ _id: id, user_id: userId });
    
    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    // Validation for publishing
    if (!session.title.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Title is required for publishing'
      });
    }

    if (!session.json_file_url || !session.json_file_url.trim()) {
      return res.status(400).json({
        success: false,
        message: 'JSON file URL is required for publishing'
      });
    }

    session.status = 'published';
    session.updated_at = new Date();
    await session.save();

    res.json({
      success: true,
      message: 'Session published successfully',
      data: session
    });
  } catch (error) {
    console.error('Error publishing session:', error);
    res.status(500).json({
      success: false,
      message: 'Error publishing session'
    });
  }
});

// DELETE /my-sessions/:id - Delete session
router.delete('/my-sessions/:id', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const sessionId = req.params.id;
    const userId = req.user!.userId;

    const deletedSession = await Session.findOneAndDelete({ 
      _id: sessionId, 
      user_id: userId 
    });

    if (!deletedSession) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    res.json({
      success: true,
      message: 'Session deleted successfully',
      data: deletedSession
    });
  } catch (error) {
    console.error('Error deleting session:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting session'
    });
  }
});

// GET /analytics - Session analytics for authenticated user
router.get('/analytics', authenticateToken, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;

    const [totalSessions, publishedSessions, draftSessions, userSessions] = await Promise.all([
      Session.countDocuments({ user_id: userId }),
      Session.countDocuments({ user_id: userId, status: 'published' }),
      Session.countDocuments({ user_id: userId, status: 'draft' }),
      Session.find({ user_id: userId }).sort({ updated_at: -1 }).limit(5)
    ]);

    const totalViews = await Session.aggregate([
      { $match: { user_id: userId } },
      { $group: { _id: null, total: { $sum: '$views' } } }
    ]);

    const totalLikes = await Session.aggregate([
      { $match: { user_id: userId } },
      { $group: { _id: null, total: { $sum: '$likes' } } }
    ]);

    const mostPopular = await Session.findOne({ user_id: userId })
      .sort({ views: -1 });

    const analytics = {
      total_sessions: totalSessions,
      published_sessions: publishedSessions,
      draft_sessions: draftSessions,
      total_views: totalViews[0]?.total || 0,
      total_likes: totalLikes[0]?.total || 0,
      most_popular: mostPopular,
      recent_activity: userSessions
    };

    res.json({
      success: true,
      data: analytics
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching analytics'
    });
  }
});

export default router;
