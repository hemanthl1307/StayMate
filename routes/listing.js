const express=require("express");
const router =express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const {isLoggedIn,isOwner,upload}=require("../middleware.js");
const {validatelisting}=require("../middleware.js");
const listingController=require("../controllers/listings.js");
//-----------------Index route--------------------
router.route("/")
    .get(wrapAsync(listingController.index))
    .post(
        isLoggedIn,
        upload.single("listing[image]"),
        validatelisting,
        wrapAsync(listingController.createListing)
    );
//------------------new route-------------------
router.get("/new",isLoggedIn,listingController.rendernewform);
//--------------------show route-------------------
//----------------------update route-----------------
//---------------------delete route==========================
router.route("/:id")
.get( wrapAsync (listingController.showListing))
.put(
    isLoggedIn,
    isOwner,
    upload.single("listing[image]"),
    validatelisting,
    wrapAsync(listingController.updateListing)
)
.delete(isLoggedIn,isOwner, wrapAsync(listingController.deleteListing));
//----------------------------edit route------------------
router.get("/:id/edit",isLoggedIn, isOwner, wrapAsync(listingController.editform));


module.exports = router;

