import IconButton from '@mui/material/IconButton';
import SunnyIcon from '@mui/icons-material/Sunny';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { useState,useEffect } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    const [isDark,setIsDark] = useState(()=>{
        return localStorage.getItem("theme") === "dark"
    })
    function handleTheme(){
        setIsDark(!isDark)

    }

useEffect(() => {
  if (isDark) {
    document.documentElement.classList.add("dark")
    localStorage.setItem("theme", "dark")
  } else {
    document.documentElement.classList.remove("dark")
    localStorage.setItem("theme", "light")
  }
}, [isDark])

  return (
        <header className=" bg-header text-text flex items-center justify-between px-2 py-2 md:px-4 md:py-4 lg:px-6  sticky top-0 z-10">
          <Link to="/">  <p className=" text-button-text font-bold text-3xl md:text-5xl ">ShopHub</p> </Link>
            <div className=" flex justify-between items-center">
                <IconButton onClick={handleTheme} >
                    {isDark?<SunnyIcon className=' text-yellow-300 size-8! sm:size-10! md:size-12! lg:size-14! rounded-full '/>:<DarkModeIcon className='text-white bg-[#222222] size-8! sm:size-10!  md:size-12! lg:size-14! rounded-full'/>}
                </IconButton>
                <Link to="/fav">
                    <IconButton  className='  text-icon!'>
                        <FavoriteBorderIcon  className=' size-8! sm:size-10! md:size-12! lg:size-14! rounded-full'/>
                    </IconButton>
                </Link>
                <Link to="/cart">
                    <IconButton  className=' text-icon!'>
                        <ShoppingCartOutlinedIcon className='size-8! sm:size-10! md:size-12! lg:size-14! rounded-full'/>
                    </IconButton>
                </Link>

            </div>
        </header>  )
}

export default Header