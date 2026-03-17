import mongoose from 'mongoose';

const journalSchema = new mongoose.Schema(
  {
    journalDate: {
      type: String,
      required: true,
    },
    experience: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

const Journal = mongoose.model('Journal', journalSchema);

export default Journal;
