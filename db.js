const mySql = require("mySql2");
const db = mySql.createConnection({
     host: "localhost", 
     database: "address", 
     user: "root",
      password: "" });
db.connect((error)=>{
if(error){
console.log("Database connection error"+error);
}
else{
    console.log("database connected");
}
}
)
module.exports=db;