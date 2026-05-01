
"use client";
import React, { useState, useRef } from "react";
import ChatInterface from "./ChatInterface";

const HomePageContent = () => {
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
    const messagesEndRef = useRef<HTMLDivElement>(null);
    return (
        <div>
            <ChatInterface />
        </div>   
        
    )
    }

    export default HomePageContent;
