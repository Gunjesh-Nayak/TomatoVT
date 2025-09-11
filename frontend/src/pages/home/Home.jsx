import React,{ useState } from 'react'
import './Home.css';
import Header from '../../components/header/Header';
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu';
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay';
import ExploreApp from '../../components/ExploreApp/ExploreApp';

const Home = () => {
  const [category, setcategory] = useState('all')
  return (
    <div className='home'>
      <Header />
      <ExploreMenu category={category} setcategory={setcategory}/>
      <FoodDisplay category={category} />
      <ExploreApp />
    </div>
  )
}

export default Home
