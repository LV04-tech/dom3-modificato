
let remainingTime = document.querySelector('#remainingTime');
let countdownInput = document.querySelector('#countdown-input');

// bottoni 

let startBtn = document.querySelector('#startBtn');
let stopBtn = document.querySelector('#stopBtn');
let resetBtn = document.querySelector('#resetBtn');


// tre variabili 
let interval;
let counter;
let remaingSeconds = 0;

// buttons 
startBtn.addEventListener ('click',()=>{
  clearInterval(interval)
  counter = countdownInput.value
  
  if (remaingSeconds !== 0){
    counter = remaingSeconds;
  }
  
  interval = setInterval(()=>{
    if (counter < 0){
      clearInterval(interval)
      remainingTime.innerHTML = 'tempo scaduto'
      countdownInput.value = ``
     
    }else{
      remainingTime.innerHTML = counter
      counter --
    }
  },1000);
})

stopBtn.addEventListener('click',()=>{
  clearInterval(interval)
  remaingSeconds = counter;
})

resetBtn.addEventListener('click',()=>{
  countdownInput.value = ``
  clearInterval(interval)
  remainingTime.innerHTML = ``
  remaingSeconds.innerHTML = ``
})

// end 