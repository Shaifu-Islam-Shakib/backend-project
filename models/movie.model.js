import {Schema,model} from 'mongoose';
const movieSchema = new Schema({
  title:{
    type: String,
    required: true,
    unique:true,
    trim:true
  },
  description:{
    type:String,
    trim: true,
    required: true
  },
  duration:{
    type:Number,
    required: true
  },
  director:{
    type:[String],
  },
  actors:{
    type:[String],
  },
  genres:{
    type:[String]
  },
  author:{
    type: Schema.ObjectId,
    ref:'User'
  }
//  review:Array
},{timestamps:true,
  toJSON:{virtuals:true},
  toObject:{virtuals:true}
  
}
);
movieSchema.virtual('reviews',{
  ref:'Review',
  foreignField:'movie',
  localField:'_id'
});
const Movie = model('movie',movieSchema);
// const reviewSchema = new Schema({
//   rating:Number,
//   review:String
// })
// const Review = model('review',reviewSchema);
// movieSchema.pre('save',async function(next){
//   const reviews = this.review.map(async id => await Review.findById(id))
//   this.review = await Promise.all(reviews)
// })
export {Movie}