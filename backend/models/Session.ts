import mongoose, { Document, Schema } from 'mongoose';

export interface ISession extends Document {
  user_id: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  tags: string[];
  json_file_url?: string;
  status: 'draft' | 'published';
  views: number;
  likes: number;
  created_at: Date;
  updated_at: Date;
}

const SessionSchema: Schema = new Schema({
  user_id: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  tags: [{
    type: String,
    trim: true,
    lowercase: true
  }],
  json_file_url: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'draft'
  },
  views: {
    type: Number,
    default: 0,
    min: 0
  },
  likes: {
    type: Number,
    default: 0,
    min: 0
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  updated_at: {
    type: Date,
    default: Date.now
  }
});

// Indexes for better query performance
SessionSchema.index({ user_id: 1, status: 1 });
SessionSchema.index({ status: 1, created_at: -1 });
SessionSchema.index({ tags: 1 });

// Update the updated_at field before saving
SessionSchema.pre('save', function(next) {
  this.updated_at = new Date();
  next();
});

export default mongoose.model<ISession>('Session', SessionSchema);
