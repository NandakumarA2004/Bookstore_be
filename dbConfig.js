const mongoose = require('mongoose')




const connectionstring = process.env.connectionstring;
mongoose.connect(connectionstring)

.then(()=>{
    console.log("connected to db")
  
})
.catch((err)=>{
    console.log(err)
})
