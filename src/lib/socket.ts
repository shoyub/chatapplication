import { io } from "socket.io-client";

const socket = io(
  process.env.NEXT_PUBLIC_CHAT_SERVICE_URL || "http://localhost:5002"
); // Use your backend socket URL/port
export default socket;
