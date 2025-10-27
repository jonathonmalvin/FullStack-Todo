const express = require('express'); // Importing express module
const { createTodoController , getAllTodo, updateTodo, deleteTodo } = require('../controller/todoController');
const authMiddleWare = require('../middlewares/authMiddleWare'); 
const multer = require('multer'); //chobi upload korar jonno multer use kora holo
const router = express.Router(); // Creating a router object
const cloudinary = require("../config/cloudinaryConfig") //cloudinary config import kora holo
const  {CloudinaryStorage}  = require("multer-storage-cloudinary") //cloudinary storage import kora holo



// frontend theke chobi upload korar por backend e chobi save korar jonno multer use kora holo
//multer er storage create kora holo
/*const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './uploads')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null,  uniqueSuffix + '-' + file.originalname )
  }
})*/

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "todo",
    resource_type: "auto", //image ba video jekono ekta hote pare
    allowed_formats: ["jpg", "png", "jpeg", "mp4", "mov"],
  },
});

const upload = multer({ storage: storage })

//ekta middleware banano holo jeta token ta check korbe




router.post("/create",authMiddleWare,upload.single('avatar'),createTodoController) //middleware pass houwar por a single pic upload korbe tarpor todo take upload korbe

router.get("/getAll",authMiddleWare,getAllTodo) // sob todo gulo dekhabe
router.put("/update/:id",authMiddleWare,authMiddleWare,upload.single('avatar'),updateTodo) // put er kaaj holo update kora //id nilam karon id dhore update korbe
router.delete("/delete/:id",authMiddleWare,deleteTodo)



module.exports = router; // Exporting the router object