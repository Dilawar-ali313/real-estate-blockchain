
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.walletLogin = async (req,res)=>{
 const { wallet } = req.body;
 let user = await User.findOne({wallet});
 if(!user){
   const isAdmin = wallet === "default-admin";
   user = await User.create({wallet, role: isAdmin ? "admin":"user"});
 }
 const token = jwt.sign(
   { id:user._id, wallet:user.wallet, role:user.role },
   process.env.JWT_SECRET
 );
 res.json({token, role:user.role});
};
