"use client";

import { Message } from "@/app/chat/page";
import { User } from "@/context/AppContext";
import React, { useEffect, useMemo, useRef } from "react";
import moment from "moment";
import { Check, CheckCheck } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

interface ChatMessagesProps {
  selectedUser: string | null;
  messages: Message[] | null;
  loggedInUser: User | null;
}

const ChatMessages = ({
  selectedUser,
  messages,
  loggedInUser,
}: ChatMessagesProps) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  //   seen feature
  const uniqueMessages = useMemo(() => {
    if (!messages) return [];
    const seen = new Set();
    return messages.filter((message) => {
      if (seen.has(message._id)) {
        return false;
      }
      seen.add(message._id);
      return true;
    });
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedUser, uniqueMessages]);
  const { isDarkMode } = useTheme();
  
  return (
    <div className="flex-1 overflow-hidden">
      <div className={`h-full max-h-[calc(100vh-215px)] overflow-y-auto p-2 space-y-2 custom-scroll ${
        isDarkMode ? 'bg-black' : 'bg-white'
      }`}>
        {!selectedUser ? (
          <p className={`text-center mt-20 ${
            isDarkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Please select a user to start chatting 📩
          </p>
        ) : (
          <>
            {uniqueMessages.map((e, i) => {
              const isSentByMe = e.sender === loggedInUser?._id;
              const uniqueKey = `${e._id}-${i}`;

              return (
                <div
                  className={`flex flex-col gap-1 mt-2 ${
                    isSentByMe ? "items-end" : "items-start"
                  }`}
                  key={uniqueKey}
                >
                  <div
                    className={`p-2 max-w-sm shadow-sm transition-all duration-200 relative ${
                      isSentByMe
                        ? isDarkMode 
                          ? "bg-gray-800 text-white ml-auto rounded-lg rounded-tr-none" 
                          : "bg-blue-500 text-white ml-auto rounded-lg rounded-tr-none"
                        : isDarkMode
                          ? "bg-gray-700 text-white mr-auto rounded-lg rounded-tl-none"
                          : "bg-gray-100 text-gray-900 mr-auto rounded-lg rounded-tl-none"
                    }`}
                  >
                    {e.messageType === "image" && e.image && (
                      <div className="relative group overflow-hidden rounded-lg">
                        <img
                          src={e.image.url}
                          alt="shared image"
                          className="max-w-full h-auto transform transition-transform duration-300 hover:scale-105"
                        />
                      </div>
                    )}

                    {e.text && <p className="px-1.5 py-1 leading-relaxed">{e.text}</p>}
                  </div>

                  <div
                    className={`flex items-center gap-2 text-xs font-medium ${
                      isDarkMode ? 'text-gray-400' : 'text-gray-500'
                    } ${
                      isSentByMe ? "pr-2 flex-row-reverse" : "pl-2"
                    }`}
                  >
                    <span>{moment(e.createdAt).format("hh:mm A . MMM D")}</span>

                    {isSentByMe && (
                      <div className="flex items-center ml-1">
                        {e.seen ? (
                          <div className={`flex items-center gap-1 ${
                            isDarkMode ? 'text-blue-400' : 'text-blue-600'
                          }`}>
                            <CheckCheck className="w-3 h-3" />
                            {e.seenAt && (
                              <span>{moment(e.seenAt).format("hh:mm A")}</span>
                            )}
                          </div>
                        ) : (
                          <Check className={`w-3 h-3 ${
                            isDarkMode ? 'text-gray-500' : 'text-gray-400'
                          }`} />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </>
        )}
      </div>
    </div>
  );
};

export default ChatMessages;
