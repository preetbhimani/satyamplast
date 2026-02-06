import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const enquirySchema = new mongoose.Schema({
  enquiryId: {
    type: String,
    default: uuidv4,
    unique: true
  },
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: false
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  company: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  country: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['new', 'in-progress', 'closed'],
    default: 'new'
  }
}, {
  timestamps: true
});

enquirySchema.index({ name: 'text', company: 'text', email: 'text' });

export default mongoose.model('Enquiry', enquirySchema);