import express from "express";
import { addFood,listFood ,removeFood} from "../controllers/foodController.js";
import multer from "multer";  // img storage system

const foodRouter = express.Router();

//img storage engine


const storage = multer.diskStorage({                    
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // specify the directory to store images
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname); // create a unique filename
    }
});
const upload = multer({ storage: storage });

foodRouter.post('/add', upload.single("image"), addFood);
foodRouter.get('/list', listFood); // Assuming you will implement this later
foodRouter.post('/remove',removeFood);

export default foodRouter;
