import { useState } from 'react';
import  ChatMessages from './components/ChatMessages';
import Search from './components/Search';

function App(){
        const [Messages, SetMessages] = useState([
            {
                message : "hello this is sudheer",
                sender : "user",
                id : 27
            },
            {
                message : "hai welcome to chatBot",
                sender : "machine",
                id : 28
            },
        ])
        return(
          <div className = "app-component">
            <ChatMessages Messages = {Messages}/>
            <Search Messages = {Messages} SetMessages = {SetMessages}/>
          </div>
        );
     }


export default App;
