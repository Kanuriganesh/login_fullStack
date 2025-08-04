const express = require("express")
const path = require("path")
const { open } = require("sqlite")
const sqlite3 = require("sqlite3")
const bcrypt = require("bcrypt")
const app = express()  
const cors = require("cors");
app.use(cors({ origin: "http://127.0.0.1:61080" }));
const dbpath = path.join(__dirname, "Database.db")
app.use(express.json())
let db = null
const initilizingDBAndServer = async () => {
     try {
          db = await open({
               filename: dbpath,
               driver: sqlite3.Database
          })
          app.listen(3000,"0.0.0.0", () => {
               console.log("This server is running at http://localhost:3000")
          })
     }
     catch (err) {
          console.log(err.message)
     }
}
initilizingDBAndServer()
//1 inserting the bulk amount of data in to the database 
app.post("/register/", async(req, res) => {
     try {
          const userData = Array.isArray(req.body) ? req.body : [req.body];
          let insertingUsersData = `
           insert into users (username,password) 
           values
         `
          let addingQuery = []
          for (let i of userData) {
               //console.log(i)  
               const hashedPassword = await bcrypt.hash(i.password, 10)
               //console.log(hashedPassword)
               addingQuery.push(`('${i.username}' , '${hashedPassword}')`)
          }
          console.log(addingQuery.join(","))
          insertingUsersData += addingQuery.join(",")
          const dbResponse = await db.run(insertingUsersData)
          res.send(dbResponse)
     }
     catch (err) {
          res.status(500).send(err.message)
          console.log(err.message)
     }
})

//2 login option    
app.post("/login/", async (req, res) => {
     try {
          const { userName, password } = req.body;  
          console.log(userName , password)
          if (!userName || !password) {
               return res.json({ success: false, message: "Missing fields" });
          }
          const userValidity = `
             select 
             * 
             from 
             users 
             where 
             username = '${userName}'
           `
          const dbResponse = await db.get(userValidity)
          if (dbResponse !== undefined) {
               const passwordValidity =await bcrypt.compare(password, dbResponse.password)
               if (passwordValidity === true) { 
                    res.json({success:true, message:"Login Successfully"})
                    
               }
               else {
                    res.status(400).json({success:false, message:"Invalid Password"})
               }
          }
          else {
               return res.status(400).json({ success: false, message: "Invalid User" });
          }
     }
     catch (err) {
          res.status(500).json({ success: false, message: err.message });
     }
})