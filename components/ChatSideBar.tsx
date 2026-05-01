"use client";

import { LogIn, Plus, Sparkles, User } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";

const ChatSideBar = () => {
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
    const isAnonymous = true; // Replace with actual authentication logic
    const handleNewchat = () => {}
    const handleSignOut = () => {
        // Will Implement sign-out logic here
    }
    const SideBarContent = () => {
        return (
            <div className="flex h-full flex-col">
                  <div className="p-4">
                    <Link href="/" className="flex items-center space-x-2 mb-4">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                        <Sparkles className="h-4 w-4 text-white" />
                      </div>
                        <span className="font-semibold">All InOne Chat</span>
                    </Link>
                        <Button onClick={handleNewchat} className="w-full" variant={"outline"}>
                        <Plus/>
                        New Chat
                        </Button>
                  </div>
                  <Separator/>
                  {/* Anonymous User notice */}
                  {isAnonymous && (
                    <div className="p-4">
                      <Card className="border">
                        <CardContent className="p-3">
                            <p  className="text-sm mb-2 text-destructive">You&apos;re using an anonymous account. Sign in to save your chats.</p>
                            <p className="text-xs mb-3">Sign in to save your chats history.</p>
                            <Button onClick={() =>{
                                setAuthMode("signin") ;
                                setShowAuthModal(true);
                            }} 
                            className="w-full"
                            variant={"outline"} 
                            size={"sm"}>
                            <LogIn/>Sign In</Button>
                        </CardContent>
                            
                      </Card>
                    </div>
                  )}
                  {/* Chat History */}
                  <div className=" flex-1 overflow-hidden p-4">
                    <p>Chat list will go here...</p>
                  </div>
                  <Separator/>
                  {/* User Information */}
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Avatar className="h-8 w-8">
                                <AvatarFallback className={isAnonymous ? "bg-yellow-500" : "bg-blue-500"}>
                                    <User />
                                </AvatarFallback>
                            </Avatar>
                            <div className="min-h-0 flex-1">
                                <p className="text-sm font-medium line-clamp-1">Anonymouse User</p>
                                <div className="flex mt-0.5 items-center space-x-1">
                                    <Badge variant={isAnonymous ? "secondary" : "default"}>
                                        {isAnonymous ? "Anonymous" : "Signed In"}
                                    </Badge>

                                </div>

                            </div>
                        </div>
                        <div>
                            {! isAnonymous ? ( 
                               <Button
                               variant="ghost"
                               size="icon"
                               onClick={() => {
                                setAuthMode("signin");
                                setShowAuthModal(true);
                               }}
                               >
                                <LogIn className="h-4 w-4"/>
                               </Button> ) : <Button variant="ghost" size="icon">
                                <LogIn className="h-4 w-4" onClick={handleSignOut}/>
                               </Button> }
                        </div>
                    </div>
                    
                  </div>
             </div>

        );
    };

    return (
        <div className="max-h-screen">
            <div className="hidden h-full lg:flex lg:w-80 lg:flex-col lg:border-r">
                <SideBarContent />
            </div>
        </div>
    );
};

export default ChatSideBar;