const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());


// test API
app.get("/", (req,res)=>{
  res.send("Backend running");
});


// ADD booking
app.post("/add", (req,res)=>{
      console.log(req.body);   // 👈 ADD THIS LINE

 const data=req.body;

 const sql=`INSERT INTO table_booking
 (customer_name,contact_number,email,table_number,number_of_guests,booking_date,booking_time,special_request,advance_payment)
 VALUES (?,?,?,?,?,?,?,?,?)`;

 db.query(sql,[
  data.customer_name,
  data.contact_number,
  data.email,
  data.table_number,
  data.number_of_guests,
  data.booking_date,
  data.booking_time,
  data.special_request,
  data.advance_payment
 ],(err,result)=>{
   if(err) return res.send(err);
   res.send("Booking Added");
 });
});


// GET all
app.get("/bookings",(req,res)=>{
 db.query("SELECT * FROM table_booking",(err,result)=>{
  if(err) return res.send(err);
  res.send(result);
 });
});

// UPDATE BOOKING
app.put("/update/:id",(req,res)=>{
 const data=req.body;

 const sql=`UPDATE table_booking SET
 customer_name=?,contact_number=?,email=?,table_number=?,number_of_guests=?,booking_date=?,booking_time=?,special_request=?,advance_payment=? 
 WHERE booking_id=?`;

 db.query(sql,[
  data.customer_name,
  data.contact_number,
  data.email,
  data.table_number,
  data.number_of_guests,
  data.booking_date,
  data.booking_time,
  data.special_request,
  data.advance_payment,
  req.params.id
 ],(err,result)=>{
  if(err){
    console.log(err);
    return res.send(err);
  }
  res.send("Updated successfully");
 });
});

// DELETE
app.delete("/delete/:id",(req,res)=>{
 db.query("DELETE FROM table_booking WHERE booking_id=?",
 [req.params.id],
 (err,result)=>{
  if(err) return res.send(err);
  res.send("Deleted");
 });
});

app.listen(5000,()=>console.log("Server running on port 5000"));
