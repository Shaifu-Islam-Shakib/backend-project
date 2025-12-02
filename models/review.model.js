import {Schema,model} from 'mongoose';
const reviewSchema = new Schema({
  rating: Number,
  review: String,
  movie:{
    type: Schema.ObjectId,
    ref:'Movie'
  },
  author:{
    type: Schema.ObjectId,
    ref:'User'
  },
  
},{
  timestamps:true
});
const Review = model('Review',reviewSchema);
export {Review}; 
