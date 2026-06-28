import React from 'react'
import Section1 from './component/Section1/Section1'
import Section2 from './component/Section2/Section2'
export const App = () => {
  const users = [
    {
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      textContent:'',
      Tag:"Satisfied",
      color:"royalblue"
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661416433434-63f310629968?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      textContent:'',
      Tag:"UnderServed",
      color:"orange"
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1722349512829-af804401baf0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      textContent:'',
      Tag:"Underbanked",
      color:"green"
    },
    {
      img: "https://images.unsplash.com/photo-1727268531066-1df9a7b21b3f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      textContent:'',
      Tag:"Underbanked",
      color:"blue"
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661627522817-99a84c5c77e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      textContent:'',
      Tag:"Underbanked",
      color:"green"
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661717854436-9cddb080b406?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      textContent:'',
      Tag:"Underbanked",
      color:"purple"
    }
  ];
  return (
    
    <div>
      <Section1 user={users}/>
      {/* <Section2 /> */}
    </div>
  )
}
export default App;
