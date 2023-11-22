/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useAppSelector } from '@/hooks';
import { redirect } from 'next/navigation';
import React, { useEffect } from 'react';

export default function IsAuthenticated(Component: any) {
    return function IsAuthenticated(props:any) {
        const auth = useAppSelector(state => state.auth.userId);
        console.log('auth: ', auth);
        useEffect(() => {
            if (!auth) return redirect('/login');
        });
        if(!auth) return (<div>loading...</div>);
        return <Component {...props}/>;
    };
}
