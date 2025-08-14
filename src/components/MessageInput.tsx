import { Loader2, Paperclip, Send, X } from "lucide-react";
import React, { useState } from "react";

interface MessageInputProps {
  selectedUser: string | null;
  message: string;
  setMessage: (message: string) => void;
  handleMessageSend: (e: any, imageFile?: File | null) => void;
}

const MessageInput = ({
  selectedUser,
  message,
  setMessage,
  handleMessageSend,
}: MessageInputProps) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!message.trim() && !imageFile) return;

    try {
      setIsUploading(true);
      await handleMessageSend(e, imageFile);
      setMessage("");
      setImageFile(null);
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setIsUploading(false);
    }
  };

  if (!selectedUser) return null;
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 pt-2 pb-2">
      {imageFile && (
        <div className="relative w-fit group">
          <img
            src={URL.createObjectURL(imageFile)}
            alt="preview"
            className="w-24 h-24 object-cover rounded-lg border border-[#202c33] shadow-sm transition-all duration-300"
          />
          <button
            type="button"
            className="absolute -top-2 -right-2 bg-[#202c33] rounded-full p-1.5 shadow-sm transition-all duration-200 hover:bg-[#ef4444]"
            onClick={() => setImageFile(null)}
          >
            <X className="w-3.5 h-3.5 text-white" />
          </button>
        </div>
      )}

      <div className="flex items-center gap-2 bg-[#202c33] rounded-lg p-1.5">
        <label className="cursor-pointer hover:bg-[#384147] rounded-full p-2 transition-all duration-200">
          <Paperclip
            size={20}
            className="text-[#8696a0] transition-colors hover:text-[#aebac1]"
          />
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file && file.type.startsWith("image/")) {
                setImageFile(file);
              }
            }}
          />
        </label>

        <input
          type="text"
          className="flex-1 bg-transparent px-3 py-1.5 text-white placeholder-[#8696a0] focus:outline-none"
          placeholder={imageFile ? "Add a caption..." : "Type a message"}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          type="submit"
          disabled={(!imageFile && !message) || isUploading}
          className="bg-[#00a884] hover:bg-[#018c6f] p-2 rounded-full transition-all duration-200 flex items-center disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#00a884]"
        >
          {isUploading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
        </button>
      </div>
    </form>
  );
};

export default MessageInput;
