import Image from 'next/image';
import './Search.scss';

import React from 'react';

export const Search = () => {
    return (
        <div id='search-container'>
            <Image style={{ margin: "2px" }} src={"/svg/SearchIcon.svg"} width={16} height={16} alt='Search Icon' />
            <input id='search-input' type='text' placeholder='Search' />
        </div>
    );
};

export default Search;