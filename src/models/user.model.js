import mongoose, {Schema} from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const userSchema = new Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            index: true
        },
        email: {
            type: String,
            required: true,
            trim: true,
            index: true

        },
        fullName: {
            type: String,
            required: true
        },
        avatar: {
            type: String, //Cloudinary url
            required: true
        },
        coverImage: {
            type: String
        },
        watchHistory: [
            {
                type: Schema.Types.ObjectId,
                ref: "Video"
            }
        ],
        password: {
            type: String,
            required: [true, 'Password is required!!']
        },
        refreshToken: {
            type: String
        }
    },{timestamps: true}
)
//using the pre hook for encryption and you can use save, validate and many more. These all are middlewares
userSchema.pre("save", async function () {
    if(!this.isModified("password")) return next();

    this.password = await bcrypt.hash(this.password, 10) //ketna round lagawe k ba
    
})

//to design the custom methods

userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password, this.password) //password = the password you are providing, this.password = encrypted password
}

userSchema.methods.generateAccessToken = function(){
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            username: this.username,
            fullName : this.fullName
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}
userSchema.methods.generateRefreshToken = function(){
        return jwt.sign(
        {
            _id: this._id
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}

export const User = mongoose.model("User", userSchema)