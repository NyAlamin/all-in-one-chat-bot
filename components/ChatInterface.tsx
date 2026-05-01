"use client";

import { Sparkles } from 'lucide-react';
import Link from 'next/link';
import React, { useRef, useState } from 'react'
import { Badge } from './ui/badge';
import ModeToggle from './ModeToggle';

const ChatInterface = () => {
    const isAnonymouse = true; // Replace with actual authentication logic
    const [inputMessage, setInputMessage] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);

  return (
   <div className='flex flex-col h-screen bg-background w-full'>
     {/* header  */  }
    <header className='border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/60 px-4'>
        <div className='container flex h-16 items-center justify-between'>
            <Link href="/" className='flex items-center space-x-4'>
            <div className='flex items-center space-x-2'>
                <div className='ml-8 lg:ml-0 flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-purple-500 to-pink-500'>
                    <Sparkles className="h-6 w-6 text-white" />
                </div>
                <div >
                    <div className='flex'>
                        <h1 className="text-lg font-semibold hidden sm:block">All InOne Chat</h1>

                    
                    <Badge
                    variant={isAnonymouse ? "secondary" : "default"}
                    className='md:ml-2 border border-primary/50'
                    >
                    {isAnonymouse ? "Anonymous" : "Signed In"}
                    </Badge>

                </div>
                <p className='text-xs text-muted-foreground hidden sm:block'>
                    Multiple AI assistants in one place
                </p>
                </div>
            </div>
            </Link>
            <div>
                <ModeToggle />
            </div>
        </div>


    </header>

   </div>
  );
};

export default ChatInterface