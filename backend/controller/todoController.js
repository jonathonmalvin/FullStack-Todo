const Todo = require('../model/todoModel'); // Importing the Todo model



//------------------- create todo controller-----------------
let createTodoController = async (req,res) => {
  try {
    const {text} = req.body; // text ta body theke nibe

    let mediaUrl = null;
    let mediaType = null;
    if(req.file){// jodi req ar modhe file thake tahole
      mediaUrl = req.file.path; // file er path ta nibe

      if(req.file.mimetype.startsWith('image')){// jodi file er type image thake start kore tahole image hobe 
        mediaType = 'image';
      }
      if(req.file.mimetype.startsWith('video')){// jodi file er type video thake start kore tahole video hobe
        mediaType = 'video';
      }
    }

    const todo = new Todo({ // new Todo object create korbe
      userId:req.user.id, // userID newa holo je কোন ইউজার তৈরি করেছে
      text: text,
      mediaUrl: mediaUrl,
      mediaType: mediaType
    }); 
    await todo.save(); // database a save korbe
    res.send({ // response hisebe todo ta send korbe
      message:"Todo created successfully",
    });
  }catch(err){
    res.send({error: err.message}); // jodi error hoy tahole error ta send korbe
  }
}

//------------------- get all todo controller-----------------
let getAllTodo = async (req,res) => {
  // user er id diye todo gulo find korbe
   // const todos = await Todo.find({userId: req.user.id}) //.populate("userId");  // populate korle user er details o pabo
   // res.send(todos);

   try{

    //filtering ar jonno

    const {page = 1, limit = 10, type, search} = req.query; // page ar limit ta query theke nibe, default hisebe page 1 ar limit 10
    const query = {userId: req.user.id}; // user er id diye query banano holo

    if(type){ // jodi type thake tahole query te type add korbe
      query.mediaType = type;
    }

    if(search){ // jodi search thake tahole query te text add korbe
      query.text = {$regex: search, $options: 'i'}; // regex diye search korbe, 'i' option diye case insensitive hobe
    }

    // pagination ar jonno
    const todos = await Todo.find(query) // query diye todo gulo find korbe
      .sort({createdAt: -1}) // latest todo gulo age dekhate sort korbe
      .skip((page - 1) * limit) // skip korbe page ar hisabe
      .limit(Number(limit)); // limit korbe limit ar hisabe

    const totalTodos = await Todo.countDocuments(query); // total todos count korbe

    const totalPages = Math.ceil(totalTodos / limit); // total pages calculate korbe
    res.send({
      page: Number(page),// current page ta send korbe
      limit: Number(limit), // jei koyta product dekte chabe shei koyta product dekhano hobe
      totalPages, // total pages ta send korbe
      totalTodos, // total todos ta send korbe
      todos
    })

   }catch(err){
    console.log(err);
    res.send({error: err.message}); // jodi error hoy tahole error ta send korbe
   }
}



//------------------- update todo controller-----------------
let updateTodo = async (req,res) => {
  try{
    const {text} = req.body; // text ta body theke nibe

    const todo = await Todo.findOne({_id: req.params.id , userId: req.user.id}); // jodi user er id ar todo er id mile tahole todo ta nibe
    if(!todo){
      return res.send({message: "Todo not found"}); // jodi todo na pay tahole message ta send korbe
    }

    if(text){
      todo.text = text; // jodi text thake tahole text ta update korbe
    }

    if(req.file){// jodi ekta video ba image upload kore tahole user chayle arkta image bah video upload korte parbe
      todo.mediaUrl = req.file.path; // file er path ta nibe

      if(req.file.mimetype.startsWith('image')){// jodi file er type image thake start kore tahole image hobe 
        todo.mediaType = 'image';
      }
      if(req.file.mimetype.startsWith('video')){// jodi file er type video thake start kore tahole video hobe
        todo.mediaType = 'video';
      }

      await todo.save(); // database a save korbe
      res.send({message: "Todo updated successfully"}); // response hisebe todo ta send korbe
    }

  }catch(err){
    res.send({error: err.message}); // jodi error hoy tahole error ta send korbe
  }
}

//------------------delete todo controller-----------------

let deleteTodo = async (req,res) => {
  try{
    const todo = await Todo.findOneAndDelete({_id: req.params.id ,userId: req.user.id});// jodi user er id ar todo er id mile tahole todo ta delete korbe

    if(!todo){
      return res.send({message: "Todo not found"}); // jodi todo na pay tahole message ta send korbe
    }
    res.send({message: "Todo deleted successfully"}); // jodi todo pay tahole success message ta send korbe

  }catch(err){
    res.send({error: err.message}); // jodi error hoy tahole error ta send korbe
  }
}

module.exports = {createTodoController,getAllTodo,updateTodo,deleteTodo}; // Exporting the createTodoController and getAllTodo functions