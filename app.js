const mysql=require("mysql2")
const path=require("path")
const express=require("express")
const app=express()
const db =mysql.createConnection({
  host:"localhost",
  user:"root",
  password:"pass",
  database:"travel"
})
db.connect((err)=>{
 if(err){
   console.log(err)
   return;}
 console.log("mysql connected succsefully")
})
app.use(express.urlencoded({extended:true}))


app.use(express.text())   // parses text/plain bodies
app.use(express.static(path.join(__dirname,'src')))
app.use('/assets',express.static(path.join(__dirname,'assets')))
app.use(express.json())

// save orders

app.post("/:orgname/orders",(req,res)=>{
  const owner=req.params.orgname.toLowerCase() +'_orders'
  
  const {from,to,full_name,date,travel_time,phone}=req.body;
 
  const sql=`INSERT INTO \`${owner}\`(full_name,phone,\`from\`,\`to\`,travel_date,travel_time) values(?,?,?,?,?,?)`
let order=[full_name,phone,from,to,date,travel_time]

  db.query(sql,order,(err,result)=>{
    if(err) console.error(err)
    
    res.redirect('/');
    console.log("order submited")
  })
})
// messages register
app.post("/:orgname/comments",(req,res)=>{
  const orgname=req.params.orgname
  const {email,phone,FristName,lastName,message}=req.body;
  const sql=`INSERT INTO \`${orgname}_comments\`(firstName,lastName,phone,email,message) values(?,?,?,?,?)`
let order=[FristName,lastName,phone,email,message]

  db.query(sql,order,(err,result)=>{
    if(err) console.error(err)
    res.send()
    console.log("order submited")
  })
})

//display comments logic



// like btn 
app.post('/liked', (req, res) => {
  const { id, status,orgname} = req.body;

  if (!id) return res.status(400).send('No ID provided');

  db.query(`SELECT \`like\` FROM \`${orgname}_comments\` WHERE id = ?`, [id], (err, results) => {
    if (err) return res.status(500).send(err);
    if (results.length === 0) return res.status(404).send('Message not found');

    if (status === 'true' || status === true) {
      let { like } = results[0];
      let likeAmount = like + 1;

      let sql = `UPDATE \`${orgname}_comments\` SET \`like\` = ? WHERE id = ?`;
      db.query(sql, [likeAmount, id], (err, updateResults) => {
        if (err) return res.status(500).send(err);
        res.send('liked');
      });
    } else if(status === 'false'){
    let { like } = results[0];
      let likeAmount = like - 1;

      let sql = `UPDATE \`${orgname}_comments\` SET \`like\` = ? WHERE id = ?`;
      db.query(sql, [likeAmount, id], (err, updateResults) => {
        if (err) return res.status(500).send(err);
        res.send('liked');  
    })
  };
});
})

// cheack organization name exist
app.post('/cheack_orgname', (req, res) => {
  const name = req.body.trim();

  db.query('SELECT EXISTS(SELECT 1 FROM owners WHERE orgname = ?) AS name_exists', [name], (err, results) => {
    if (err) return res.status(500).send(err);

    const result = Number(results[0].name_exists);

    if (result === 1) {
      res.send('name_exist');
    } else {
      res.send('not_exist');
    }
  });
});

// acount purchase
app.post('/purchaseAcount',(req,res)=>{
  const {fname,lname,phone,orgname,location,email}=req.body
const name=orgname.toLowerCase().trim()
const new_owner=[fname,lname,phone,name,email,location]
// create messages table
db.query(`create table \`${name}_comments\`(
  id int auto_increment primary key,
  firstName varchar(255),
  lastName varchar(255),
  phone varchar(255),
  message varchar(255),
  email varchar(255),
  isliked TINYINT,
  \`like\` BIGINT
  )`) 
  
  // create  orders table
 db.query(`create table \`${name}_orders\`(
  id int auto_increment primary key,
  full_name varchar(255),
  phone varchar(255),
  \`from\` varchar(255),
  \`to\` varchar(255),
  travel_date date
  
  )`) 
  
db.query('INSERT INTO owners(fname,lname,phone,orgname,email,location) values (?,?,?,?,?,?)',new_owner,(err,results)=>{
  if(err) console.error(err);
  console.log('new user purchased acount')
  res.send('purchased succsefully')
})
})

 
//db.query(`create table ordersTable(id int auto_increment primary key,


  
//const ordersTable=orgname+'orders'
//const messagesTable=orgname+'messages'

  // search owner
app.post('/search_owner',(req,res)=>{
 const searched_owner=req.body.trim()
 db.query('select * from owners where orgname = ? ',[searched_owner],(err,results)=>{
  if(err) throw err;
  else if(results.length===0){
    res.send(JSON.stringify({state:'not-found'}))
  }
  else{
    res.json(results[0])
  }
 })
 }) 
 
// see_comment
 app.get('/see_comment_of/:orgname',(req,res)=>{
  const orgname=req.params.orgname +"_comments"
  let comments=''
  db.query(`select * from \`${orgname}\``,(err,results)=>{
    res.json(results)
  })
 })
 
 // show suggeations 
app.get('/suggestions', (req, res) => {
  const { letter } = req.query;  // get query param

  // Use placeholder to prevent SQL injection
  const sql = "SELECT * FROM owners WHERE orgname LIKE ?";
  const values = [`%${letter}%`]; // contains the letter anywhere

  db.query(sql, values, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Database error");
    }
    if (results.length === 0) {
  res.json([{ exist: false }]); // now it's an array with one object
}else{
    res.json(results);  // send the results back as JSON
    }
  });
});
 
app.listen(3000, "0.0.0.0", () => {
  console.log("server listening at port 3000")
})

