const mongoose = require('mongoose');

const workspaceSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true
    },
    tasks: {
      type: mongoose.Schema.Types.Mixed,
      default: []
    },
    notes: {
      type: mongoose.Schema.Types.Mixed,
      default: []
    },
    study: {
      type: mongoose.Schema.Types.Mixed,
      default: {
        sessions: 0,
        minutes: 0,
        subjects: ['Computer Science', 'Mathematics'],
        goals: [],
        notes: ''
      }
    },
    projects: {
      type: mongoose.Schema.Types.Mixed,
      default: []
    },
    finance: {
      type: mongoose.Schema.Types.Mixed,
      default: {
        budget: 50000,
        goalName: 'Savings Goal',
        goalTarget: 150000,
        goalSaved: 0,
        transactions: []
      }
    },
    resume: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    activities: {
      type: mongoose.Schema.Types.Mixed,
      default: []
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Workspace', workspaceSchema);
