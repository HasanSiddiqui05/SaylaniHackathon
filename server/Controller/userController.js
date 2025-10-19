import User from "../Model/userModel.js";
import bcrypt from 'bcrypt'
import crypto from 'crypto'
import { setAccess, setRefresh, sendEmail, generateOTP , getRefreshUser} from "../Service/Auth.js";

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password)
    return res.status(400).json({ message: "All fields are required" });

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      isVerified: true, // ✅ auto-verify for now
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: { _id: user._id, email: user.email },
    });
  } catch (err) {
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const verifyOTP = async (req, res) => {
  const { otp } = req.body;

  if ( !otp) return res.status(400).json({ message: "Missing fields" });

  try {
    const user = await User.findOne({
			verificationToken: otp,
			verificationTokenExpiresAt: { $gt: Date.now() },
		});

    if ( !user || user.verificationToken !== otp || Date.now() > user.verificationTokenExpiresAt ) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }



    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpiresAt = undefined;
    
    await user.save();

    return res.status(200) .json({ success: true, message: "Account Verification Complete",
        user: {
            _id: user._id,
            email: user.email,
        },
    });
  } catch (err) {
    return res.status(500).json({ msg: err.message });
  }
};

export const login = async (req,res) => {
    const {email,password} = req.body;

    if( !email || !password) return res.status(400).json({message:"All fields are required"});

    try{
        const user = await User.findOne({email});
        if(!user) return res.status(404).json({message:"Invalid Login Credentials"})
        
        if(!user.isVerified) return res.status(404).json({message:"Please verify your Account to Login"})
            
        const isValid = await bcrypt.compare(password,user.password);

        if(!isValid) return res.status(401).json({message:"Invalid Login Credentials"})

        const accToken = setAccess(user)
        const refToken = setRefresh(user)
        user.refreshToken = refToken;

        const options = {
          httpOnly: true,
          secure: true
        }

		    return res
        .status(200)
        .cookie('accessToken', accToken, options)
        .cookie('refreshToken', refToken, options)
        .cookie('user', user._id)
        .json({ success: true, message: "Login Complete",
            user: {
                _id: user._id,
                email: user.email,
                accessToken: accToken,
                refreshToken: refToken,
            },
        });
        
    }catch(err){
        return res.status(500).json({message:"Something went wrong"})
    }


}



export const logoutUser = async(req, res)=> {
    await User.findByIdAndUpdate(
        req.user._id,{
            $set: {
                refreshToken: undefined,
            }
        }
    )

    const options = {
        httpOnly: true,
        secure: true
    }

    return res
    .status(200)
    .clearCookie('accessToken', options)
    .clearCookie('refreshToken', options)
    .json({
        success: true,
        message: 'User logged out Successfully'
    })
} 

export const refreshAccessToken = async(req, res)=> {
  const incomingRefToken = req.cookies.refreshToken

  if(!incomingRefToken)
    return res.status(401).json({message: 'Unauthorized Request'})

  const decodeUser = getRefreshUser(incomingRefToken)

  const user = await User.findById(decodeUser?._id)

  if(!user)
    return res.status(401).json({message: 'Invalid refresh token'})

  if(incomingRefToken != user?.refreshToken)
    return res.status(401).json({message: 'refresh token is used'})

  const accToken = setAccess(user)
  const refToken = setRefresh(user)
    
  const options = {
    httpOnly: true,
    secure: true
  }

  user.refreshToken = refToken;
  await user.save();

  return res
  .status(200)
  .cookie('accessToken', accToken, options)
  .cookie('refreshToken', refToken, options)
  .json({
      success: true,
      message: "Access Token refreshed",
      user: {
          _id: user._id,
          email: user.email,
          accessToken: accToken,
          refreshToken: refToken
      },
  });
}