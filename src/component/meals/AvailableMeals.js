import React, { useEffect, useState } from 'react'
import MealItem from './MealItems/MealItem'
import classes from './AvailableMeals.module.css'
import Card from '../U.I/Card'



function AvailableMeals() {

         const [meals, setMeals]=useState([])
         const [isLoading,setIsLoading]=useState(true);
         const [error, setError]=useState()

         useEffect(()=>{
            const fetchmeals= async ()=>{
                setIsLoading(true)
                setError()
               
                try{
                    const response =await fetch('https://meals-38eac-default-rtdb.firebaseio.com/meals.json')

                  if(!response.ok){
                    throw new Error('Failed to fetch meals!')

                  }
                  const data =await response.json()

                  const loadedMeals =[]

                  for(const key in data) {
                    loadedMeals.push({
                        id:key,
                        name:data[key].name,
                        price:data[key].price,
                        description:data[key].description,
                    })
                  }
                  setMeals(loadedMeals)
                }
                catch (err){
                    setError(err.message)
                }
                setIsLoading(false)
            }
            fetchmeals()
         },[])
        
        if (isLoading){
            return (<section className={classes.meals}>
                <p>Loading Meals....</p>
            </section>)
        }
        if(error){
            return(
                <section>
                    <p>{error}</p>
                </section>
            )
        }



    const mealslist = meals.map((meal) => (
        <MealItem
        key={meal.id}
        id={meal.id}
        name={meal.name}
        price={meal.price}
        description={meal.description}/>
 ))
    

      return (
      <section className={classes.meals}>
        <Card>
           <ul>{mealslist}</ul>
        </Card>
      </section>
      )
}


export default AvailableMeals
