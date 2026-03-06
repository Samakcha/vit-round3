'use client';

import { useEffect, useState } from 'react';
import { User, Bell } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { SidebarTrigger } from '@/components/ui/sidebar';

export function Navbar() {

    useEffect(() => {
        // Placeholder for future session checks
    }, []);

    return (
        <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-white px-6 dark:bg-slate-950">
            <div className="flex items-center gap-4">
                <SidebarTrigger />
                <div className="h-6 w-px bg-slate-200 hidden md:block" />
                <h2 className="text-sm font-semibold text-slate-500 hidden md:block uppercase tracking-wider">Clinical Portal</h2>
            </div>
            <div className="flex items-center gap-4">

                <button className="relative rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
                    <Bell className="h-5 w-5 text-slate-500" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
                </button>
                <div className="flex items-center gap-3 border-l pl-4">
                    <div className="hidden text-right md:block">
                        <p className="text-sm font-medium leading-none">Doctor</p>
                        <p className="text-xs text-slate-500">Chief Resident</p>
                    </div>
                    <Avatar>
                        <AvatarImage src="/placeholder-user.jpg" />
                        <AvatarFallback className="bg-primary/10 text-primary">D</AvatarFallback>
                    </Avatar>
                </div>
            </div>
        </header>
    );
}
