const mysql= require('mysql2');
const express= require('express');
const app= express();
app.use(express.json());

const conn= mysql.createConnection({
   host:'localhost',
   database:'todo',
   password:'',
   user:'root'
})
conn.connect((err,result)=>{
    if(err){
        console.log('server not connected')
    }console.log('mysql connected');
  });
//all todos
app.get('/gettodo',(req,res)=>{
const sql='SELECT * FROM todolist ORDER BY id DESC';
   conn.query(sql,(err,result)=>{
if(err){
    return res.send(error);
}res.send(result);
});
});
//post api
app.post('/addtodo/',(req,res)=>{
 const{name} = req.body;  
const sql='INSERT INTO todolist (name) VALUES (?)';

    conn.query(sql,[name],(err,result)=>{
if(err){
    console.log(error);
   return  res.status(500).json({err});
}console.log(' todo added');
res.send(result)
console.log(result);
});
});
//delete api
app.delete('/deletetodo/:id',(req,res)=>{
 const id= req.params.id;  
const sql='DELETE FROM todolist where id = ?'[id];
    conn.query(sql,(err,result)=>{
if(err){
    console.log(error);
    res.send(err);
}console.log(' todo deleted');
res.send(result)
});
});
//update api
app.put('/puttodo/:id',(req,res)=>{
 const id= req.params.id; 
 const{tittle} =req.body;
const sql='UPDATE todolist SET tittle=? WHERE id = ?';[id];
    conn.query(sql[tittle,id],(err,result)=>{
if(err){
    console.log(error);
    res.send(err);
}console.log(' todo updated');
res.send(result)
});
});
//port access
app.listen(5000,()=>{
console.log('server runs in the port');
 });

 module.exports = conn;