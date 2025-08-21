 
import {useState} from 'react';
import {Chatbot} from 'supersimpledev';
 function Search({Messages,SetMessages}){
        const [inputText,SetInputText] = useState('');
         function handleChange(event){
            SetInputText(event.target.value);
         }
      
         function handleClick(){
             const response = Chatbot.getResponse(inputText);
             SetMessages([
                ...Messages,{
                    message: inputText,
                    sender : "user",
                    key : 30
                },
                {
                    message: response,
                    sender : "machine",
                    key : crypto.randomUUID()
                }
             ]);
         }
        return (
            <div className = "search-bar">
                <input className = "input-box" onChange = {handleChange}/>
                <button className = "SendButton" onClick = {handleClick}>send</button>
               
            </div>
        );
     }
     export default Search;
