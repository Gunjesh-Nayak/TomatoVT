import foodModel from "../models/foodModel.js";
import fs from "fs";

//add food item
const addFood = async (req, res) => {

    let image_filename = `${req.file.filename}`;
    const food = new foodModel({
        name: req.body.name,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        image: image_filename
    })
    try {
        await food.save();
        res.json({ success: true, message: "food added" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "food not added" })
    }
}

    //list food items
const listFood = async (req, res) => {
    try {
        const foods = await foodModel.find({});
        res.json({ success: true, foods });
    } catch (error) {
        
    }
}

const removeFood = async (req, res) => {

    try {
        const foodId= await foodModel.findById(req.body.id);
        fs.unlink(`uploads/${foodId.image}`,()=>{});            //delete from folder

         await foodModel.findByIdAndDelete(req.body.id);        //delete from database

        res.json({success:true,message:"food removed"})


    } catch (error) {
        console.log(error);
        res.json({success:false,message:"cannot remove food"})
        
    }

}





export { addFood, listFood ,removeFood };