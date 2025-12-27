const {Pool}=require("pg")
const path=require("path")
const express=require("express")
const { error } = require("console")
const app=express()
const db =new Pool({
  host:"localhost",
  user:"bekam",
  password:"pass",
  database:"travel",
  port:"5432"
})

app.use(express.urlencoded({extended:true}))


app.use(express.text())   // parses text/plain bodies
app.use(express.static(path.join(__dirname,'src')))
app.use('/assets',express.static(path.join(__dirname,'assets')))
app.use(express.json())

// save orders

app.post("/:orgname/orders",(req,res)=>{
  try{
  const owner=req.params.orgname.toLowerCase().trim()
  const {from,to,full_name,date,travel_time,phone}=req.body;
 
  const sql=`INSERT INTO orders(orgname,full_name,phone,"from","to",travel_date,travel_time) values($1,$2,$3,$4,$5,$6,$7)`
let order=[owner,full_name,phone,from,to,date,travel_time]

  db.query(sql,order,(err,result)=>{
    if(err) throw err
    res.redirect('/');
    console.log("order submited")
  })
}catch(err){
  console.error(err)
}
})
// messages register
app.post("/:orgname/comments",(req,res)=>{
  try{
  const orgname=req.params.orgname
  console.log(orgname)
  const {email,phone,FristName,lastName,message}=req.body;
  const sql=`INSERT INTO comments(orgname,firstName,lastName,phone,email,message) values($1,$2,$3,$4,$5,$6)`
let order=[orgname,FristName,lastName,phone,email,message]

  db.query(sql,order,(err,result)=>{
    if(err) return console.error(err)
    console.log("message submited")
    res.status(200).redirect('/')
  })
}catch(err){
  console.log(err)
}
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
app.post('/check_orgname', async (req, res) => {
  try {
    const name = req.body.trim();

    const sql = 'SELECT EXISTS(SELECT 1 FROM owners WHERE orgname = $1) AS name_exists';
    const result = await db.query(sql, [name]);

    // Access the value correctly
    const exists = result.rows[0].name_exists; // true or false

    if (exists) {
      res.send('name_exist');
    } else {
      res.send('not_exist');
    }
  } catch (err) {
    console.error(err);
    res.status(500).send('Database error');
  }
});


// acount purchase
app.post('/purchaseAcount',(req,res)=>{
  try{
  const {fname,lname,phone,orgname,location,email}=req.body
const name=orgname.toLowerCase().trim()
const new_owner=[fname,lname,phone,name,email,location]
// create messages table
// db.query(`create table \`${name}_comments\`(
//   id int auto_increment primary key,
//   firstName varchar(255),
//   lastName varchar(255),
//   phone varchar(255),
//   message varchar(255),
//   email varchar(255),
//   isliked TINYINT,
//   \`like\` BIGINT
//   )`) 
  
  // create  orders table
//  db.query(`create table \`${name}_orders\`(
//   id int auto_increment primary key,
//   full_name varchar(255),
//   phone varchar(255),
//   \`from\` varchar(255),
//   \`to\` varchar(255),
//   travel_date date
  
//   )`) 
  
db.query('INSERT INTO owners(fname,lname,phone,orgname,email,location) values ($1,$2,$3,$4,$5,$6)',new_owner,(err,results)=>{
  if(err) console.error(err);
  console.log('new user purchased acount')
  res.send('purchased succsefully')
})
  }catch(err){
    console.error(err)
  }
})

 
//db.query(`create table ordersTable(id int auto_increment primary key,


  
//const ordersTable=orgname+'orders'
//const messagesTable=orgname+'messages'

  // search owner
app.post('/search_owner',(req,res)=>{
 const searched_owner=req.body.trim()
 console.log(searched_owner)
 try{
 db.query('select * from owners where orgname = ? ',[searched_owner],(err,results)=>{
  if(err) throw err;
  else if(results.length===0){
    res.send(JSON.stringify({state:'not-found'}))
  }
  else{
    res.json(results[0])
  }
 })
} catch(err){
console.log(err)
}
 }) 
 
// see_comment
 app.get('/see_comment_of/:orgname',(req,res)=>{
  const orgname=req.params.orgname
  db.query("select * from comments where orgname = $1",[orgname],(err,results)=>{
    if(err){
      res.status(500).json({message:"internal server error"})
      return console.log(err)
    }
    console.log(JSON.stringify(results.rows[0]))
    res.json(results.rows)
  })
 })
 
 // show suggeations 
app.get('/suggestions', (req, res) => {
  const { letter } = req.query;  // get query param
console.log(letter)
 try{
  // Use placeholder to prevent SQL injection
  const sql = "SELECT * FROM owners WHERE orgname LIKE $1";
  const values = [`%${letter}%`]; // contains the letter anywhere

  db.query(sql, values, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Database error");
    }
    if (results.length === 0) {
  res.json({ exist: false }); // now it's an array with one object
}else{
  console.log(results.rows)
    res.json({exist:true,message:results.rows});  // send the results back as JSON
    }
  });
  } catch(err){
console.log(err)
}
});
 
app.listen(5000, () => {
  console.log("server listening at port 3000")
})

