import mongoose from "mongoose";


const connectToDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Mongoose DB Connected Successfully');
    }
    catch(err){
        console.log("DB Connection error on db.js: ", err)
        process.exit(1);
    }
}

export default connectToDB;