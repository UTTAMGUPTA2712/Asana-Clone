/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useAppSelector } from '@/hooks';
import { redirect } from 'next/navigation';
import React, { useEffect } from 'react';
import { Loader } from '@/components/Loader/';

export default function IsAuthenticated(Component: any) {
    return function IsAuthenticated(props:any) {
        const auth = useAppSelector(state => state.auth.userId);
        console.log('auth: ', auth);
        useEffect(() => {
            if (!auth) return redirect('/login');
        });
        if(!auth) return (<Loader/>);
        return <Component {...props}/>;
    };
}
