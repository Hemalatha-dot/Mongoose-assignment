var express = require("express");
var app = express();
var mongoose = require("mongoose");
var port = 3000;
app.use(express.json());
app.use(express.urlencoded({extended:true}));

mongoose.connect("mongodb+srv://assignment13:assignment13@cluster0.3peh6lc.mongodb.net/Atlasdb?retryWrites=true&w=majority&appName=Cluster0").then(()=>{
   console.log("database connected successfully");
}).catch((e)=>console.log("error while connecting",e));

var postSchema = new mongoose.Schema({
    title:{type:String},
    content:{type:String}
});

var postModel = new mongoose.model("posts",postSchema);

app.get("/getPosts",async(req,res)=>{
     try{
       var getPost = await postModel.find({});
      res.json({"message":"success","data":getPost});
     } catch(e){
         console.log("error connecting",e)
         res.json({"message":"error occured","error":e})
     }

})

app.post("/addPosts",async(req,res)=>{
     try{
         var addedPost =  new postModel({
        title:req.body.title,
        content:req.body.content
      })
      console.log(addedPost);
      await addedPost.save();
      res.json({"message":"sucess","data":addedPost});
     } catch(e){
         console.log("error connecting",e)
         res.json({"message":"error occured","error":e})
     }
     
})

app.patch("/post/:id",async(req,res)=>{
   try{
     var updatePost = await postModel.findByIdAndUpdate(req.params.id,{
        title:req.body.title,
        content:req.body.content
    })
    console.log(updatePost);
    res.json({"message":"sucess","data":updatePost});
   } catch(e){
         console.log("error connecting",e)
         res.json({"message":"error occured","error":e})
     }
})
app.delete("/delPosts/:id",async(req,res)=>{
    try{
      var deletedPost = await postModel.findByIdAndDelete(req.params.id);
    console.log(deletedPost);
    res.json({"message":"sucess","data":deletedPost});
    } catch(e){
         console.log("error connecting",e)
         res.json({"message":"error occured","error":e})
     }
    
})
app.listen(port,()=>{
    console.log(`port is running in: ${port}`);
})