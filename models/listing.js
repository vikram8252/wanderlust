const mongoose = require("mongoose");
const review = require("./review.js");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title:{
        type:String,
        required:true,
    },
    description:String,
    image:{
        filename:String,
        url: String
    },
    price:Number,
    location:String,
    country:String, 
    reviews:[
        {
          type : Schema.Types.ObjectId,
          ref:"Review",
        }, 
    ],
   owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
},
});

listingSchema.post("findOneandDelete",async(listing)=>{
    if(listing){
        await review.deleteMany({_id : {$in: listing.reviews}});
    
    }
});

//create model and exprot to app.js
const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;
