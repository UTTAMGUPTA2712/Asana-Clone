"use client";
import { useState } from 'react';
import './Popper.scss';
interface PopperPropsType {
    ButtonChildren: React.ReactNode;
    PooperChildren: React.ReactNode;
    className?: string;
}

export const Popper = (Props: PopperPropsType) => {
    const { ButtonChildren, PooperChildren, className } = Props;
    const [open, setOpen] = useState(false);
    return (
        <div id='popper' className={className}>
            <button id='popper-button' onClick={() => setOpen(!open)}>
                {ButtonChildren}
            </button>
            {open && (
                <div id='popper-content'>
                    {PooperChildren}
                </div>
            )}
        </div>
    );
};

export default Popper;