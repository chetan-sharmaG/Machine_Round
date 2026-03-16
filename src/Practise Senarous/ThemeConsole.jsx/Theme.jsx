import React, { useContext } from 'react'
import { AppContext } from '../../context/Context'

const Theme = () => {
    const {theme} = useContext(AppContext);
    console.log(theme)
  return (
    <div>
      Theme
    </div>
  )
}

export default Theme
