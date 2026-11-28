const Listing=require("../models/listings.js");
const Review=require("../models/review.js");

//----------create route (POST)-------
module.exports.createReview=async(req,res)=>{
    let listing=await Listing.findById(req.params.id);
    let newReview=new Review(req.body.review);
    newReview.author=req.user._id;
    console.log(newReview);
    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();
    console.log("new review saved!");
    req.flash("success","Review Added Succesfully!");
    res.redirect(`/listings/${req.params.id}`);
};
//-----------Delete route-------------
module.exports.deleteReview=async(req,res)=>{
    let{id,reviewid}=req.params;
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewid}});
    await Review.findByIdAndDelete(reviewid);
    req.flash("success","Review Deleted!");
    res.redirect(`/listings/${id}`);
};
