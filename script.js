const minNum = 1
const maxNum = 100
const answer = Math.floor( Math.random()* ( maxNum - minNum + 1) + minNum)

console.log(answer);


let userValue 
let attempt = 0
let isUserAnswer = true

while(isUserAnswer){
      userValue = Number( window.prompt(`gues the number between${minNum} and ${maxNum}` ))

      console.log(typeof(userValue));
      
       attempt++
      if(userValue>=minNum && userValue<=maxNum){   
          if(userValue>answer){
               window.alert('your number is too high')
          }    
          else if(userValue<answer){
             window.alert('your number is too low')
          }
          else{
            window.alert(`your answer is correct ${answer}. you take ${attempt}attempts `)
            isUserAnswer = false
          }
          
      }
      else{ 
            window.alert('please enter a valid number')
      }

}