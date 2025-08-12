import React, { useState } from 'react'
import '../css/Home.css'
import Header from '../components/Header/header'
import ExploreMenu from '../components/Explore-menu/ExploreMenu'
import FoodDisplay from '../components/FoodDisplay/FoodDisplay'
import AppDownload from '../components/AppDownload/AppDownload'


export default function Home(){

const [category,setCategory] = useState("All")

  return (
    <div>
      <Header />
      <ExploreMenu category={category} setCategory={setCategory}/>
      <FoodDisplay category={category}/>
      <AppDownload />
    </div>
  )
}

