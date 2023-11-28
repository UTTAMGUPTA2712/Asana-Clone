import React from 'react';
import './AppBar.scss';
import Image from 'next/image';

export const AppBar = () => {
  return (
    <div id='app-bar-container'>
      <div id='app-bar-logo'>
        <Image src='https://www.ironhack.com/assets/shared/logo.svg' alt='Ironhack Logo' />
      </div>
      <p>
        Asana
      </p>
      <input type='text' placeholder='Search' />
      <div>
        menu
      </div>
    </div>
  );
};
