import React from 'react'
import './Sidebar.css'
import { Avatar } from '@mui/material'

function Sidebar() {

  const recentItem = (topic) => (
    <div className="sidebar__recentItem">
      <span className="sidebar__hash">#</span>
      <p>{topic}</p>
    </div>
  )

  return (
    <div className='sidebar'>
      <div className="sidebar__top">
        <img src="https://tse1.explicit.bing.net/th/id/OIP.tOPLalw71ZV7UGfm2SOK3AHaEK?rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
        <Avatar className='sidebar__avatar'/>
        <h2>Shabeeb MM</h2>
        <h4>shabeebmm155@gmail.com</h4> 
      </div>
      <div className="sidebar__stats">
        <div className="sidebar__stat">
          <p>Who viewed you</p>
          <p className="sidebar__statNumber">2,543</p>
        </div>
        <div className="sidebar__stat">
          <p>Views on post</p>
          <p className="sidebar__statNumber">2,443</p>

        </div>
      </div>
      <div className="sidebar__bottom">
        <p>Recent</p>
        {recentItem ('react.js')}
        {recentItem ('golang')}
        {recentItem ('developer')}
        {recentItem ('programmer')}
      </div>
    </div>
  )
}

export default Sidebar
