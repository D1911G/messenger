import { useChats } from "../../../features/messages/hooks";
import ChatListItem from "./chatListItem/ChatListItem";
import ChatListSkeleton from "./ChatListSkeleton";

export default function ChatList() {
  const { data: chats = [], isPending } = useChats();
  if (isPending) return <ChatListSkeleton></ChatListSkeleton>;
  return (
    <ul>
      {chats.map((chat) => (
        <ChatListItem key={chat.id} chat={chat} />
      ))}
    </ul>
  );
}
