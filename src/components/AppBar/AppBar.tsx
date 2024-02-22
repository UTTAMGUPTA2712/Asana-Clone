import React from 'react';
import './AppBar.scss';
import Image from 'next/image';
import { Popper } from '../Popper';
import { Search } from '../Search';

interface AppBarPropsType {
  toggleSideDrawer?: () => void;
}

export const AppBar = (props:AppBarPropsType) => {
  const { toggleSideDrawer } = props;
  return (
    <div id='app-bar-container'>
      <div className='flex-1'>
        <div id='app-bar-content'>
          <button onClick={toggleSideDrawer} id='sidebar-trigger-button'>
            <Image src='/svg/MenuIcon.svg' alt='Menu Icon' width={16} height={16} />
          </button>
          <button className='create-button'>
            <Image src='/svg/CreateIcon.svg' style={{ borderRadius: "50%" }} alt='Create Icon' width={20} height={20} />
            <span className='px-1.5'>
              Create
            </span>
          </button>
        </div>
      </div>
      <Search />
      <div className='flex-1 flex justify-end'>
        <Popper ButtonChildren={"asdads"} PooperChildren={<div>Popper Content</div>} />
      </div>
    </div>
  );
};
