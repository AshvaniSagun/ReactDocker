import React from 'react';
import useToggle from './customHook';

function CustomHookComponent() {

const [value, toggle] = useToggle();

const appTheme = {
    backgroundColor: value === 'light' ? 'yellow' : 'red',
    color: value === 'light' ? 'red' : 'yellow'
}

    return (
        <div style={appTheme}> 
             <p>The switch is {value === 'light' ? 'light' : "dark"}</p>
            <button onClick={toggle}>Toggle</button>
        </div>
    );
};

export default CustomHookComponent;