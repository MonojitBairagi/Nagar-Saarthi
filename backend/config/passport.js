import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import dotenv from "dotenv";
import {User} from "../models/userModel.js";

dotenv.config();

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, cb) => {
      try {
        let email= profile.emails?.[0]?.value
        console.log("Google profile:", profile);
        // Find existing user
        let user = await User.findOne({ email: email });
        if (!user) {
          // Create new user
          user = await User.create({
            name: profile.displayName,
            email: email,
            avatar: profile.photos?.[0]?.value,
            role: "User",
            password: Math.random().toString(36).slice(-8), // Generate a random password
            accountVerified:true,

          });
        }
        return cb(null, user);
      } catch (err) {
        return cb(err, null);
      }
    }
  )
);

export default passport;