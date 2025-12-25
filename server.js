
const express=require('express');
const cors=require('cors');
const bodyParser=require('body-parser');
const {Pool}=require('pg');

const app=express();
app.use(cors());
app.use(bodyParser.json());

const pool=new Pool({
user:'postgres',
host:'localhost',
database:'citoyen',
password:'password',
port:5432
});

app.post('/api/auth/login',(req,res)=>res.json({success:true}));

app.post('/api/paiement',(req,res)=>{
res.json({success:true,reference:Date.now()});
});

app.post('/api/plaintes',async(req,res)=>{
const {name,type,commissariat,description}=req.body;
await pool.query(
'INSERT INTO plaintes(name,type,commissariat,description) VALUES($1,$2,$3,$4)',
[name,type,commissariat,description]
);
res.json({success:true});
});

app.listen(3000,()=>console.log("Backend lancé sur 3000"));
