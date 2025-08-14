"use client";

import { User } from "@/context/AppContext";
import { Menu, UserCircle } from "lucide-react";
import React from "react";
import { useTheme } from "@/context/ThemeContext";
import ThemeSwitch from "./ThemeSwitch";

interface ChatHeaderProps {
  user: User | null;
  setSidebarOpen: (open: boolean) => void;
  isTyping: boolean;
  onlineUsers: string[];
}

const ChatHeader = ({
  user,
  setSidebarOpen,
  isTyping,
  onlineUsers,
}: ChatHeaderProps) => {
  const isOnlineUser = user && onlineUsers.includes(user._id);
  const { isDarkMode } = useTheme();
  
  return (
    <>
      {/* mobile menu toggle */}
      <div className="sm:hidden fixed top-4 right-4 z-30">
        <button
          className={`p-3 ${
            isDarkMode 
              ? 'bg-gray-800 hover:bg-gray-700' 
              : 'bg-gray-100 hover:bg-gray-200'
          } backdrop-blur-sm rounded-xl border border-gray-700/20 transition-all duration-300 shadow-lg group`}
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className={`w-5 h-5 ${
            isDarkMode ? 'text-gray-200' : 'text-gray-700'
          } transform transition-transform duration-300 group-hover:scale-110`} />
        </button>
      </div>

      {/* chat header */}
      <div className={`${
        isDarkMode ? 'bg-gray-900' : 'bg-white'
      } p-3 flex items-center justify-between border-b ${
        isDarkMode ? 'border-gray-800' : 'border-gray-200'
      }`}>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <div className="relative group">
                <div
                  className={`relative w-10 h-10 rounded-full ${
                    isDarkMode 
                      ? 'bg-gray-800' 
                      : 'bg-gray-100'
                  } flex items-center justify-center transform transition-all duration-200`}
                >
                  <UserCircle className={`w-7 h-7 ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  }`} />
                </div>
                {/* online user setup */}
                {isOnlineUser && (
                  <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-500 border-2 ${
                    isDarkMode ? 'border-gray-900' : 'border-white'
                  }`}>
                    <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75"></span>
                  </span>
                )}
              </div>

              {/* user info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1.5">
                  <h2 className={`text-2xl font-bold truncate ${
                    isDarkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {user.name}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  {isTyping ? (
                    <div className="flex items-center gap-2">
                      <span className="text-green-500 text-sm">
                        typing...
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm ${
                          isOnlineUser 
                            ? "text-green-500" 
                            : isDarkMode ? "text-gray-400" : "text-gray-500"
                        }`}
                      >
                        {isOnlineUser ? "Online" : "Offline"}{" "}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center gap-5">
              <div className="relative group">
                <div className={`w-14 h-14 rounded-full ${
                  isDarkMode ? 'bg-gray-800' : 'bg-gray-100'
                } flex items-center justify-center transition-all duration-300`}>
                  <UserCircle className={`w-8 h-8 ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-600'
                  } transition-transform duration-300 group-hover:scale-110`} />
                </div>
              </div>
              <div>
                <h2 className={`text-2xl font-bold ${
                  isDarkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Select a conversation
                </h2>
                <p className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-500'
                } mt-2 leading-relaxed`}>
                  Choose a chat from the sidebar to start messaging
                </p>
              </div>
            </div>
          )}
        </div>
        
        {/* Theme Switch */}
        <div className="flex items-center">
          <ThemeSwitch />
        </div>
      </div>
    </>
  );
};

export default ChatHeader;
