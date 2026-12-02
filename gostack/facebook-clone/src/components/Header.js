import React from 'react';
import { FaFacebook, FaUserCircle } from 'react-icons/fa';

function Header() {
  return (
    <header>
      <FaFacebook size={24} color="#fff" />
      <div>
        <p>Meu perfil</p>
        <FaUserCircle size={24} color="#fff"/>
      </div>

    </header>
  )
}

export default Header;