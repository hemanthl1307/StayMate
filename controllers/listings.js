const Listing=require("../models/listings.js");
const mongoose = require("mongoose");
const ExpressError=require("../utils/ExpressError.js");
const uploadToCloudinary = require("../utils/uploadToCloudinary");
const cloudinary = require("../config/cloudConfig");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient= mbxGeocoding({ accessToken: mapToken });
//-----------------Index route--------------------
module.exports.index = async (req, res) => {
    console.log(req.query);
    const { category, location } = req.query;
    let filter = {};
    if (category) {
        filter.category = category;
    }
    if (location && location.trim() !== "") {
        const search = location.trim();
        filter.$or = [
            { location: { $regex: search, $options: "i" } },
            { State: { $regex: search, $options: "i" } },
            { title: { $regex: search, $options: "i" } }
        ];
    }
    const allListing = await Listing.find(filter);
    res.render("../views/listings/index.ejs", { allListing });
};
//------------------new route-------------------
module.exports.rendernewform=(req,res)=>{
    res.render("../views/listings/new.ejs");
};
//--------------------show route-------------------
module.exports.showListing=async (req,res,next)=>{
    let {id}=req.params;
    if (!mongoose.isValidObjectId(id)) {
        throw new ExpressError(400, "Invalid listing ID!");
    }
    const listing=await Listing.findById(id).populate({
        path:"reviews",
        populate:{ path: "author",
        },
    })
    .populate("owner");
    console.log(listing);
    if (!listing) {
    //throw new ExpressError(404, "Listing Not found");
    req.flash("errormsg","Listing Not found!");
    return res.redirect("/listings");
    }
    res.render("../views/listings/show.ejs",{listing});
};
//--------------------------create route-----------------
// module.exports.createListing=async (req,res)=>{
//     // let {title,description,location,State,image,price,category}=req.body;
//     const listing=req.body.listing;
//     const newListing=new Listing(listing);
//     newListing.owner=req.user._id;
//     await newListing.save();
//     req.flash("success","New Listing Created!");
//     // console.log(listing);
//     res.redirect("/listings");
// };
module.exports.createListing = async (req, res) => {
    const { location, State } = req.body.listing;
    let response = await geocodingClient.forwardGeocode({
    query: `${location}, ${State}, India`,
    limit: 1,
    countries: ["in"],
}).send();
if (response.body.features.length === 0) {
    throw new ExpressError(400, "Location not found!");
}
    //console.log(response.body.features[0].geometry);
    const listing = req.body.listing;
    const newListing = new Listing(listing);
    if (req.file) {
        const result = await uploadToCloudinary(req.file.buffer);
        newListing.image = result.secure_url;
        newListing.imagePublicId = result.public_id;
    }
    newListing.owner = req.user._id;
    newListing.geometry=response.body.features[0].geometry;
    let savedlisting=await newListing.save();
    console.log(savedlisting);
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
};
//----------------------------edit route------------------
module.exports.editform=async (req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id);
    if (!listing) {
    throw new ExpressError(404, "Listing Not found");
    }
    res.render("../views/listings/edit.ejs",{listing});
};
//----------------------------update route------------------
// module.exports.updateListing=async (req,res)=>{
//     let {id}=req.params;
//     await Listing.findByIdAndUpdate(id, req.body.listing );
//     req.flash("success","Listing Updated!");
//     res.redirect(`/listings/${id}`);
// };
module.exports.updateListing = async (req, res) => {
    let { id } = req.params;

    // Find the existing listing
    let listing = await Listing.findById(id);

    // Update text fields
    Object.assign(listing, req.body.listing);

    // Check whether the user uploaded a new image
    if (req.file) {

        // Upload new image to Cloudinary
        const result = await uploadToCloudinary(req.file.buffer);

        // Save new image details
        const oldImagePublicId = listing.imagePublicId;

        listing.image = result.secure_url;
        listing.imagePublicId = result.public_id;

        // Save updated listing in MongoDB
        await listing.save();

        // Delete previous image from Cloudinary
        if (oldImagePublicId) {
            try {
                await cloudinary.uploader.destroy(oldImagePublicId);
            } catch (err) {
                console.error("Old image deletion failed:", err.message);
            }
        }
    } else {
        // No new image uploaded, keep existing image
        await listing.save();
    }
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};
//----------------------------delete route------------------
module.exports.deleteListing=async (req,res)=>{
    let {id}=req.params;
    let delList=await Listing.findByIdAndDelete(id);
    console.log(delList);
    req.flash("success","Listing Deleted!");
    res.redirect("/listings");
};


