import {  useEffect, useState } from "react";
import io from "socket.io-client";
import Chats from "./components/Chats";

const socket = io.connect("http://localhost:3000");
function App() {
    const [username,setUsername]=useState("")
    const [room,setRoom]=useState("")
    const[showChat,setShowChat]=useState(false)

    const joinRoom=()=>{
        if(username !== "" && room!==""){
          socket.emit("join_room",room)
          setShowChat(true)
        }
    }


  return (
    <>
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      {!showChat?(
      <div className="joinChat p-6 bg-white rounded-lg shadow-md w-80 flex flex-col gap-4">
     <h3  className="text-xl font-bold text-center">Join a chat</h3> 
     <input type="text" placeholder="Username..." className="border border-gray-300 rounded-md p-2 " onChange={(e)=>{
      setUsername(e.target.value)
     }}/>
     <input type="text" placeholder="room..." 
     className="border border-gray-300 rounded-md p-2 "
     onChange={(e)=>{
      setRoom(e.target.value)
     }} />
     <button onClick={joinRoom} className="bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition cursor-pointer">Join A Room</button>

</div>
      )
:(
     <Chats socket={socket} username={username} room={room}/>
)}
   </div>
    </>
  );
}

export default App;
