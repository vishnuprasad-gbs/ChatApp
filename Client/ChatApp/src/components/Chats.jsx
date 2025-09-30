import React, { useEffect, useState } from 'react'

function Chats({socket,username,room}) {
    const[currentMessage,setCurrentMessage]=useState("")
    const [messageList,setMessageList]=useState([])
    const sendMessage=async()=>{
        if(currentMessage!==""){
            const messageData={
                room:room,
                author:username,
                message:currentMessage,
                time:new Date(Date.now()).getHours()+":"+new Date(Date.now()).getMinutes(),
            }
            await socket.emit("send_message",messageData)
            setMessageList((list=>[...list,messageData]))
        }
    }

    useEffect(()=>{
        socket.on("receive_message",(data)=>{
            setMessageList((list=>[...list,data]))
            
        })
    },[socket])
  return (
    <div className="flex flex-col w-full max-w-2xl h-[80vh] bg-white  rounded-lg overflow-hidden">
        <div className="chat-header bg-blue-500 text-white p-4 font-bold text-center">
            <p>Chat Room: {room}</p>
            </div>
            <div className="chat-body flex-1 p-4 overflow-y-auto bg-gray-50 space-y-2">
                {messageList.map((msg)=>{
                    return <div  className={`message flex my-2 ${
                                username === msg.author ? "justify-end" : "justify-start"
                            }`}>
                        <div>
                            <div className="message-content"></div>
                            <p className={`message-content px-3 py-2 max-w-xs break-words rounded-lg ${
        username === msg.author
          ? "bg-blue-500 text-white rounded-br-none" 
          : "bg-gray-200 text-black rounded-bl-none" 
      }`} >{msg.message}</p>
                            <div className="message-meta">
                               <p className="font-semibold text-sm">{msg.author}</p> 
                               <p className="text-xs text-gray-600 mt-1">{msg.time}</p>
                            </div>
                        </div>
                    </div>
                })}
            </div>
                <div className="chat-footer flex p-4 gap-2 border-t border-gray-300">
                    <input type="text" placeholder='type your message...' 
                    className="flex-1 border border-gray-300 rounded-md p-2 "

                    onChange={(e)=>{
                        setCurrentMessage(e.target.value)
                    }} />
                    <button onClick={sendMessage} className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition cursor-pointer">Send</button>
                </div>
            
        
    </div>
  )
}

export default Chats