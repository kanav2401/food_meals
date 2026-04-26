import React, { Fragment } from 'react'
import classes from './Header.module.css'
import meal from '../../assets/meal.jpg'
import HeaderCartButton from './HeaderCartButton'
const Header = (props) => {
  return (
    <Fragment>
        <header className={classes.header}>
            <h1>ReactMeal</h1>
           <HeaderCartButton  onClick={props.onShowCart}/>
        </header>
        <div className={classes['main-image']}> 
            <img src={meal} alt='A table full of meals' />
            </div>

        
    </Fragment>

    
  )
}

export default Header