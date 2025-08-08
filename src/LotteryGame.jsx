import { useState } from "react";
import "./LotteryGame.css";

export default function LotteryGame(){
let[ranTicket, setRanTicket] = useState("111");
// let [isWinner, setIsWinner] = useState(false);
let [message, setMessage] = useState("");


 let randomTicket = () => {
    let random = Math.ceil(Math.random()*300);
    console.log(random);
    setRanTicket(random);
    gameResult(random);

 }

 let gameResult = (random) =>{

    let total = 0;
    let x;
    while(random>0){
        x = random % 10;
        // console.log("x",x);
        total = total + x;
        // console.log("total", total);
        random = Math.floor(random/10);
        // console.log("random", random);
    }
    if(total === 15){
        setMessage("🎉 Congratulations! 🎉")
    } else{
        setMessage("Better Luck Next Time!");
    }
 };

    return (
        <div>
            <h1>Lottery Game</h1>
            <h2>{message}</h2>

            <br/><br/>
            
                 <p>Lottery Ticket = <span>{ranTicket}</span></p>
                 
           
            <br/>
           
            <button onClick={randomTicket}>Get New Ticket</button>


        </div>
    

    )
}