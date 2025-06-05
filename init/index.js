const mongoose= require("mongoose");//mongoose
const initData = require("./data.js");//require model
const Listing = require("../models/listing.js");//require model


const MONGO_URL="mongodb://127.0.0.1:27017/wonderlust";

main().then(()=>{
    console.log("connected to db")
}).catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect(MONGO_URL);
}



const initDB=async()=>{
    await Listing.deleteMany({});
    //map will made new array hence we save it in data.data
    initData.data=initData.data.map((obj)=>({
        ...obj,
        owner:"6780a70877161d2264375a41"
    }));
    
    await Listing.insertMany(initData.data);
    console.log("data was intialize");
};

initDB();
