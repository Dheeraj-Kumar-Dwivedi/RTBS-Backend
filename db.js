const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Dheeraj123",   // ⚠️ change if your mysql password different
  database: "restaurant_db"
});

db.connect((err)=>{
  if(err){
    console.log("Database connection failed", err);
  }else{
    console.log("MySQL Connected Successfully");
  }
});

module.exports = db;
