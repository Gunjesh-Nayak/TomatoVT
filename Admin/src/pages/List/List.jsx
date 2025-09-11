import React, { useEffect, useState } from 'react';
import './List.css';
import axios from 'axios';
import { toast } from 'react-toastify';



const List = ({url}) => {
  // const url = 'http://localhost:4000'
  const [list, setList] = useState([]);
  const fetchList = async () => {
    const response = await axios.get(`${url}/api/foods/list`)
    console.log(response.data);

    if (response.data.success) {
      setList(response.data.foods)
      console.log((response.data.foods))
    }
    else {
      toast.error("error")
    }
  }
  useEffect(() => {
    fetchList();
  }, [])

  const removeFood = async (foodId) => {
    console.log(foodId);
    const response = await axios.post(`${url}/api/foods/remove`,{id:foodId}) //goto server
    await fetchList();  //ui update
    if (response.data.success) {
      toast.success(response.data.message)
    }
    else{
      toast.error("cannot remove item")
    }
  }


  return (
    <div className='list-add'>
      <p>All Food List</p>
      <div className="list-table">
        <div className="list-table-formate title">
          <b>Image</b>
          <b>Name</b>
          <b>Price</b>
          <b>Category</b>
          <b>Action</b>
        </div>
        {
          list.map((item, index) => {
            return (
              <div key={index} className='list-table-formate'>

                <img src={`${url}/images/`+item.image} alt="" />
                <p>{item.name}</p>
                <p>${item.price}</p>
                <p>{item.category}</p>
                <button onClick={()=>{removeFood(item._id)}} >Remove</button>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default List
