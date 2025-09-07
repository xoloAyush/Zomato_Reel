const mongoose = require('mongoose');

function connectDB(){
mongoose.connect(process.env.MONGOOSE_URI)

.then(()=>{
    console.log("DB is Connected");
})

.catch((err)=>{
    console.log(err,"DB Connection Failed");
})
}
module.exports = connectDB

