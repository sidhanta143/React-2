import './home.css'
import { MdMessage } from "react-icons/md";

const Home = () => {
  return (
    <div className='home'>
        <div className="head">
           <h1>CONTACT US</h1>
        </div>
        <p>
          
            Lorem ipsum dolor sit amet consecteturadipisicing elit. Debitis nesciunt explicab ad ea quaerat <br />quam quisquamiure est a aut ducimus 
             iusto exercitationem, voluptatem nostrum culpanam, <br />
              sit amet consectetur adipisicing elit.Vero vitae atque sequi, eos dolores error.
        </p>
        <div className="but">
            <button style={{backgroundColor: "black", color: "white",borderRadius: "5px"}}>VIA SUPPORT CHART</button>
            <button style={{backgroundColor:"black ",color:"white",borderRadius: "5px"  }}>VIA CALL</button>
          
        </div>
       <div>
      
         <div className="input">
           <label htmlFor="name">Name</label>
          <input type="text" />
         </div>
         <div className="input">
           <label htmlFor="E-mail">E-mail</label>
          <input type="text" />
         </div>
         <div className="input1">
           <label htmlFor="E-mail">Text</label>
          <textarea ></textarea>
         </div>
    <div className="pic">
      <img src="public/servece.png" alt="img" />
    </div>
    <button  className='pos' type='submit'>SUBMIT</button>
        
       </div>
    </div>
  )
}

export default Home
