const inBtn = document.getElementById('in-btn');
const decBtn = document.getElementById('out-btn');
const reset = document.getElementById('Reset');
const txtValue = document.getElementById('Values');

let count = 0;
let intervalId = null;

function increase(){
  if(intervalId === null){
    intervalId = setInterval(()=>{
      count++;
      txtValue.innerHTML = count;
    },1000)
  }else {
        clearInterval(intervalId);
        intervalId = null;
      }
  
}
function decrease(){
  if(intervalId === null){
    intervalId = setInterval(()=>{
      count--;
      txtValue.innerHTML = count;
    },1000)
  }else {
        clearInterval(intervalId);
        intervalId = null;
      }
  
}
function resetBtn(){
  clearInterval(intervalId);
  intervalId = null;
  count = 0 ;
  txtValue.innerHTML=count;
}