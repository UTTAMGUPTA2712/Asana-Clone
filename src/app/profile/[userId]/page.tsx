import React from 'react';

const ProfilePage = async () => {
    const data = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    return (
        <div>{data.text()}</div>
    );
};
export default ProfilePage;