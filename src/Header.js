import React from 'react'
import './Header.css'
import SearchIcon from '@mui/icons-material/Search';
import HeaderOption from './HeaderOption';
import HomeIcone from '@mui/icons-material/Home';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import ChatIcon from '@mui/icons-material/Chat';
import NotificationsIcon from '@mui/icons-material/Notifications';

function Header() {
  return (
    <div className='header'>

      <div className='header__left'>
        <img src="https://www.freepnglogos.com/uploads/linkedin-blue-style-logo-png-0.png" alt="" />
        
        <div className="header__search">
          <SearchIcon />
          <input placeholder='Search' type="text" />
        </div>
      </div>


      <div className='header__right'>
        <HeaderOption Icon={HomeIcone} title='Home'/>
        <HeaderOption Icon={SupervisorAccountIcon} title='My Network'/>
        <HeaderOption Icon={BusinessCenterIcon} title='Jobs'/>
        <HeaderOption Icon={ChatIcon} title='Messaging'/>
        <HeaderOption Icon={NotificationsIcon} title='Notifications'/>
        <HeaderOption avatar='https://lh3.googleusercontent.com/a/ACg8ocJ9M14nybNGjKYi_jpLiCXgsos7DiX8rrvvwuRoFzBiuQNWFAOD=s360-c-no' title='me' />
      </div>
    </div>
  )
}

export default Header
