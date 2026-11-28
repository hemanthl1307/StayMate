const express=require("express");
const router =express.Router({mergeParams:true });
const wrapAsync=require("../utils/wrapAsync.js");
const {validatereview,isLoggedIn,isReviewAuthor}=require("../middleware.js");
const reviewController=require("../controllers/review.js");
//-------------------------reviews route--------------------
//------POST----------------
router.post("/", isLoggedIn,validatereview, wrapAsync (reviewController.createReview));

//-----------Delete-------------

router.delete("/:reviewid",isLoggedIn,isReviewAuthor,wrapAsync(reviewController.deleteReview));

module.exports = router;