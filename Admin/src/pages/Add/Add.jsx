import React, { useState } from "react";
import "./Add.css";
import { assets } from "../../assets/assets";
import axios from "axios";
import { toast } from "react-toastify";

const Add = ({url}) => {
    // const url = 'http://localhost:4000';
    const [image, setImage] = useState(null);
    const [data, setData] = useState({
        name: "",
        description: "",
        price: "",
        category: 'Salad'
    })

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }))
    }

    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();// handle reload when data is uploaded
            const formData = new FormData(); // use to send data by destructuring it
            formData.append('name', data.name)
            formData.append('description', data.description)
            formData.append('price', Number(data.price))
            formData.append('category', data.category)
            formData.append('image', image);

            const response = await axios.post(`${url}/api/foods/add`, formData);      //api call POST 
            //formData is data send to express sever from admin frontend

            if (response.data.success) {
                console.log(response);
                setData({
                    name: "",
                    description: "",
                    price: "",
                    category: ''
                })
                setImage(false)
                toast.success(response.data.message)

            }

        } catch (error) {
            console.log(error);
            toast.error(response.data.message)

        }

    }

    // useEffect(() => {

    //     console.log(data);


    // }, [data])


    return (
        <div className="add">
            <form className="flex-col" onSubmit={onSubmitHandler}>
                <div className="add-img-upload flex-col">
                    <p>Upload Image</p>
                    <label htmlFor="image">
                        <img
                            src={image ? URL.createObjectURL(image) : assets.upload_area}
                            alt="Upload preview"
                        />
                    </label>
                    <input
                        id="image"
                        type="file"
                        hidden
                        required
                        accept="image/*"
                        onChange={(e) => {
                            if (e.target.files?.length) {
                                setImage(e.target.files[0]);
                            }
                        }}
                    />
                </div>

                <div className="add-product-name flex-col">
                    <p>Product Name</p>
                    <input onChange={onChangeHandler} value={data.name} type="text" name="name" placeholder="product name" required />
                </div>

                <div className="add-product-description flex-col">
                    <p>Product Description</p>
                    <textarea onChange={onChangeHandler} value={data.description}
                        name="description"
                        rows="6"
                        placeholder="write description of product"
                        required
                    ></textarea>
                </div>

                <div className="add-category-price">
                    <div className="add-category">
                        <p>Select Category</p>
                        <select name="category" required onChange={onChangeHandler}>
                            <option value="">-- Select --</option>
                            <option value="Salad">Salad</option>
                            <option value="Rolls">Rolls</option>
                            <option value="Deserts">Deserts</option>
                            <option value="Sandwich">Sandwich</option>
                            <option value="Cake">Cake</option>
                            <option value="Pure Veg">Pure Veg</option>
                            <option value="Pasta">Pasta</option>
                            <option value="Noodles">Noodles</option>
                        </select>
                    </div>

                    <div className="add-price flex-col">
                        <p>Add Price</p>
                        <input onChange={onChangeHandler} value={data.price}
                            type="number"
                            name="price"
                            placeholder="$........"
                            step="0.01"
                            min="0"
                            required
                        />
                    </div>
                </div>

                <button type="submit" className="add-button">ADD</button>
            </form>
        </div>
    );
};

export default Add;
