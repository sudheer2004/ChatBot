import hum from '../assets/hum.png';
import rob from '../assets/robot.png';
function ChatMessage(props){
        const message = props.message;
        const sender = props.sender;
        return(
            <div className = {sender === 'user' ? 'user-message' : 'machine-message'}>
                {sender==="machine" && <img className = "chat-img" src = {rob} />}
                <div className = "message-style">
                {message}
                </div>
                {sender==="user" && <img className = "chat-img" src = {hum} />}     
            </div>
        );
     }
export default ChatMessage;