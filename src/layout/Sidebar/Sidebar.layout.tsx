"use client";
import React, { useState } from 'react';
import "./Sidebar.styles.scss";

import { AppBar } from '@/components/AppBar';
import { SideDrawer } from '@/components/SideDrawer';

interface SidebarLayoutProps {
    children: React.ReactNode;
}

export const SidebarLayout = (props: SidebarLayoutProps) => {
    const { children } = props;
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div id='sidebar-layout'>
            <div id='app-bar'><AppBar toggleSideDrawer={() => setCollapsed(pre => !pre)} /></div>
            <div id='sidebar-content' className={collapsed ? "collapsed" : "expanded"}>
                <div id='sidebar-drawer' >
                    <SideDrawer />
                </div>
                <div id='sidebar-main' >
                    {children}
                </div>
            </div>
        </div>
    );
};
