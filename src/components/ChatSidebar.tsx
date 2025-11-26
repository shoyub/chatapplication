"use client";

import { User } from "@/context/AppContext";
import { useTheme } from "@/context/ThemeContext";
import {
  CornerDownRight,
  CornerUpLeft,
  LogOut,
  MessageCircle,
  Plus,
  Search,
  UserCircle,
  X,
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation"; // ✅ import router

interface ChatSidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  showAllUsers: boolean;
  setShowAllUsers: (show: boolean | ((prev: boolean) => boolean)) => void;
  users: User[] | null;
  loggedInUser: User | null;
  chats: any[] | null;
  selectedUser: string | null;
  setSelectedUser: (userId: string | null) => void;
  handleLogout: () => void;
  createChat: (user: User) => void;
  onlineUsers: string[];
}

const ChatSidebar = ({
  sidebarOpen,
  setShowAllUsers,
  setSidebarOpen,
  showAllUsers,
  users,
  loggedInUser,
  chats,
  selectedUser,
  setSelectedUser,
  handleLogout,
  createChat,
  onlineUsers,
}: ChatSidebarProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter(); // ✅ hook used here
  const { isDarkMode } = useTheme();

  return (
    <aside
      className={`fixed z-20 sm:static top-0 left-0 h-screen w-80 ${
        isDarkMode ? "bg-black" : "bg-white"
      } backdrop-blur-xl border-r ${
        isDarkMode ? "border-gray-800" : "border-gray-200"
      } transform ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      } sm:translate-x-0 transition-transform duration-300 flex flex-col`}
    >
      {/* header */}
      <div
        className={`p-6 border-b ${
          isDarkMode ? "border-gray-800" : "border-gray-200"
        } bg-gradient-to-b ${
          isDarkMode ? "from-gray-900" : "from-gray-50"
        } to-transparent`}
      >
        <div className="sm:hidden flex justify-end mb-0">
          <button
            onClick={() => setSidebarOpen(false)}
            className={`p-2 ${
              isDarkMode ? "hover:bg-gray-800" : "hover:bg-gray-100"
            } rounded-xl transition-all duration-200`}
          >
            <X
              className={`w-5 h-5 ${
                isDarkMode ? "text-gray-300" : "text-gray-600"
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              {showAllUsers ? "New Chat" : "Messages"}
            </h2>
          </div>

          <button
            className={`p-2.5 rounded-xl transition-all duration-200 ${
              showAllUsers
                ? "bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white shadow-lg shadow-rose-500/20"
                : "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg shadow-emerald-500/20"
            }`}
            onClick={() => setShowAllUsers((prev) => !prev)}
          >
            {showAllUsers ? (
              <X className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* content */}
      <div className="flex-1  overflow-hidden px-4 py-2">
        {showAllUsers ? (
          <div className="space-y-4 h-full flex flex-col">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search Users..."
                className={`w-full pl-10 pr-4 py-3 ${
                  isDarkMode
                    ? "bg-gray-900 text-white placeholder-gray-400 focus:bg-gray-800"
                    : "bg-gray-50 text-gray-900 placeholder-gray-500 focus:bg-white"
                } border ${
                  isDarkMode ? "border-gray-800" : "border-gray-200"
                } rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 ${
                  isDarkMode ? "focus:ring-gray-700" : "focus:ring-gray-200"
                }`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex-1 overflow-y-auto">
              {users && users.length > 0 ? (
                <div className="space-y-2">
                  {users
                    .filter(
                      (user) =>
                        user._id !== loggedInUser?._id &&
                        (user.name
                          .toLowerCase()
                          .includes(searchQuery.toLowerCase()) ||
                          user.email
                            .toLowerCase()
                            .includes(searchQuery.toLowerCase()))
                    )
                    .map((user) => (
                      <button
                        key={user._id}
                        onClick={() => createChat(user)}
                        className={`w-full text-left p-4 rounded-xl transition-all duration-200 border ${
                          isDarkMode
                            ? "border-gray-800 hover:bg-gray-900"
                            : "border-gray-200 hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 via-slate-800 to-slate-700 flex items-center justify-center border border-slate-600/20 shadow-lg">
                              <UserCircle className="w-7 h-7 text-slate-300" />
                            </div>
                            {onlineUsers.includes(user._id) && (
                              <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 border-2 border-slate-900 shadow-lg" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <span
                                className={`font-semibold truncate ${
                                  isDarkMode ? "text-white" : "text-gray-900"
                                }`}
                              >
                                {user.name}
                              </span>
                              {onlineUsers.includes(user._id) && (
                                <span className="text-xs text-emerald-400 font-medium">
                                  Online
                                </span>
                              )}
                            </div>
                            <span className="text-sm text-gray-400 truncate">
                              {user.email}
                            </span>
                          </div>
                        </div>
                      </button>
                    ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="p-4 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl mb-4 shadow-lg border border-slate-600/20">
                    <UserCircle className="w-8 h-8 text-slate-400" />
                  </div>
                  <p className="font-medium bg-gradient-to-r from-slate-300 to-slate-400 bg-clip-text text-transparent">
                    No users found
                  </p>
                  <p className="text-sm text-slate-400 mt-2">
                    Try adjusting your search
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : chats && chats.length > 0 ? (
          <div className="space-y-2 overflow-y-auto h-full pb-4">
            {chats.map((chat) => {
              // Prefer chat.user if available and not the placeholder "Unknown User",
              // otherwise try to resolve the other user from the users list using the
              // chat.users id array (exclude the loggedInUser id).
              const resolvedUser = (() => {
                const placeholderName = "Unknown User";
                if (
                  chat.user &&
                  chat.user.name &&
                  chat.user.name !== placeholderName
                ) {
                  return chat.user;
                }

                // try to resolve using the users prop
                if (users && Array.isArray(chat.chat?.users)) {
                  const otherId = chat.chat.users.find(
                    (id: string) => id !== loggedInUser?._id
                  );
                  if (otherId)
                    return users.find((u) => u._id === otherId) || chat.user;
                }

                // fallback
                return chat.user;
              })();
              const latestMessage = chat.chat.latestMessage;
              const isSelected = selectedUser === chat.chat._id;
              const isSentByMe = latestMessage?.sender === loggedInUser?._id;
              const unseenCount = chat.chat.unseenCount || 0;

              return (
                <button
                  key={chat.chat._id}
                  onClick={() => {
                    setSelectedUser(chat.chat._id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-200 ${
                    isSelected
                      ? isDarkMode
                        ? "bg-gray-800 text-white"
                        : "bg-blue-500 text-white"
                      : `border ${
                          isDarkMode
                            ? "border-gray-800 hover:bg-gray-900"
                            : "border-gray-200 hover:bg-gray-50"
                        }`
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-700 via-slate-800 to-slate-700 flex items-center justify-center border border-slate-600/20 shadow-lg transition-all duration-300 group-hover:scale-105">
                        <UserCircle className="w-7 h-7 text-slate-300" />
                      </div>
                      {onlineUsers.includes(resolvedUser?._id) && (
                        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 border-2 border-slate-900 shadow-lg" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className={`font-semibold truncate ${
                            isSelected ? "text-white" : "text-gray-200"
                          }`}
                        >
                          {resolvedUser?.name ?? chat.user?.name}
                        </span>
                        {unseenCount > 0 && (
                          <div className="bg-red-600 text-white text-xs font-bold rounded-full min-w-[22px] h-5.5 flex items-center justify-center px-2">
                            {unseenCount > 99 ? "99+" : unseenCount}
                          </div>
                        )}
                      </div>

                      {latestMessage && (
                        <div className="flex items-center gap-2">
                          {isSentByMe ? (
                            <CornerUpLeft
                              size={14}
                              className="text-blue-400 text-shrink-0"
                            />
                          ) : (
                            <CornerDownRight
                              size={14}
                              className="text-green-400 text-shrink-0"
                            />
                          )}
                          <span className="text-sm text-gray-400 truncate flex-1">
                            {latestMessage.text}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="p-4 bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl mb-4 shadow-lg border border-slate-600/20">
              <MessageCircle className="w-8 h-8 text-slate-400" />
            </div>
            <p className="font-medium bg-gradient-to-r from-slate-300 to-slate-400 bg-clip-text text-transparent">
              No conversation yet
            </p>
            <p className="text-sm text-slate-400 mt-2">
              Start a new chat to begin messaging
            </p>
          </div>
        )}
      </div>

      {/* footer */}
      <div
        className={`p-4 border-t ${
          isDarkMode ? "border-gray-800" : "border-gray-200"
        } space-y-2 bg-gradient-to-t ${
          isDarkMode ? "from-gray-900/50" : "from-gray-50/50"
        } to-transparent`}
      >
        <Link
          href={"/profile"}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl ${
            isDarkMode ? "hover:bg-gray-800" : "hover:bg-gray-100"
          } transition-all duration-200 group`}
        >
          <div
            className={`p-1.5 ${
              isDarkMode ? "bg-gray-800" : "bg-gray-200"
            } rounded-lg`}
          >
            <UserCircle
              className={`w-4 h-4 ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              } transform transition-transform duration-200 group-hover:scale-110`}
            />
          </div>
          <span
            className={`font-medium ${
              isDarkMode ? "text-gray-300" : "text-gray-700"
            } ${
              isDarkMode
                ? "group-hover:text-white"
                : "group-hover:text-gray-900"
            } transition-colors`}
          >
            Profile
          </span>
        </Link>

        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl ${
            isDarkMode
              ? "hover:bg-gray-800 text-gray-400 hover:text-gray-200"
              : "hover:bg-gray-100 text-gray-700 hover:text-gray-900"
          } transition-all duration-200 group`}
        >
          <div className="p-1.5 bg-gradient-to-r from-rose-500 to-pink-500 rounded-lg shadow-lg shadow-rose-500/20">
            <LogOut className="w-4 h-4 text-white transform transition-transform duration-200 group-hover:scale-110" />
          </div>
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default ChatSidebar;
