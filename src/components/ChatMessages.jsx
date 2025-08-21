 import { useRef , useEffect } from 'react';
 import ChatMessage from './ChatMessage.jsx';

 function ChatMessages({Messages}){
        const messageRef = useRef(null);
         useEffect(()=>{
            const messagesElem = messageRef.current;
            if(messagesElem){
                messagesElem.scrollTop = messagesElem.scrollHeight;
            }

        },[Messages]);
        return(
            <div className = "chat-messages" ref ={messageRef}> 
               { 
                    Messages.map((CurMessage)=>(
                        <ChatMessage 
                            message = {CurMessage.message} 
                            sender = {CurMessage.sender} 
                            key = {CurMessage.key}
                        />
                    )
                )
                 }
            </div>
        );
    
     }

export default ChatMessages;