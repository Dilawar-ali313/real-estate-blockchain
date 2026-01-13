
const Property = require("../models/Property");

exports.pending = async (req,res)=>{
 res.json(await Property.find({status:"pending"}));
};

exports.verify = async (req,res)=>{
 const prop = await Property.findByIdAndUpdate(
  req.params.id,
  {status:"verified", verifiedAt:new Date(), verifiedBy:req.user.wallet},
  {new:true}
 );
 res.json(prop);
};
