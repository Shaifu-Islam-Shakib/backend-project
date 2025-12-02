import {Schema,model} from 'mongoose';
const userSchema = new Schema({
  name:{
    type: String,
    trim:true,
  required:[true,'Name is required']
  },
  email:{
    type: String,
    trim: true,
    lowercase: true,
    unique: [true,'Email is required'],
    validate:{
      validator:function(value){
        const regex= /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.?[a-zA-Z0-9_-]+)/gi;
        return value.match(regex);
      },
      message:'Please provide a valid email'
    }
  },
  phone:{
    type:String,
    required:[true,'Phone is required'],
    unique: true,
    validate:{
      validator: function (value) {
        const regex = /(\+88)?-?01[1-9]\d{8}/g;
        return value.match(regex);
      },
      message:'Please provide a valid phone number'
    }
  },
  password:{
    type:String,
    minlength:[8,'Password should be atleast 8 characters'],
    required:[true,'Password is required']
  },
  confirmPassword:{
    type:String,
    minlength:[8,'confirmPassword should be atleast 8 characters'],
    required:[true,'confirmPassword is required']
  },
  cover:{
    type: String,
    trim:true
  },
  status:{
    type:String,
    enum:{
      values:['approved','pending','inActive','blocked','declined'],
      message:['status should be confined with in (approved,pending,inActiv,blocked,declined)']
    },
    default:'approved'
  },
  role:{
    type: String,
    enum:{
      values:['user','admin'],
      message:'Only user and admin role are permitted'
    },
    default: 'user'
  },
refreshToken: {
    type: String
  }  
},{timestamps:true});
userSchema.pre('save',function (next){
   this.confirmPassword = undefined;
  next();
});
const User = model('User',userSchema);
export {User};