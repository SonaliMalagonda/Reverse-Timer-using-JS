var timerText = document. querySelector ('#timer-text' )
var timerInMinutes = document. querySelector('#timer-in-minutes')
var btnStart = document. querySelector ('#btn-start')
var btnReset = document. querySelector ( '#btn-reset' )
var timerStatus = document.querySelector ('#timer-status')

var isRunning = false
var timer = null
var totalSeconds=0

btnStart.addEventListener('click', ()=>{
    if(!isRunning && btnStart.innerHTML ==='Start'){
        if(timerInMinutes.value === ''){
            alert('Enter time in minutes to start the timer !!')
            return
        }
        totalSeconds = Number.parseInt(timerInMinutes.value) * 60
        showTime()
    
    }
    else if(isRunning && btnStart.innerHTML === 'Pause'){
        clearInterval(timer)
        isRunning=false
        btnStart.innerHTML = 'Resume'
        timerStatus.innerHTML = ' Timer is paused...'
    }else if(!isRunning && btnStart.innerHTML==='Resume'){
        showTime()
    }
})

btnReset.addEventListener('click', ()=>{
    if(timer){
        clearInterval(timer)
    }
    timerText.innerHTML='00:00'
    timerInMinutes.value=''
    btnStart.innerHTML='Start'
    timerStatus.innerHTML='Timer Ready.'
    isRunning=false
    totalSeconds=0
    timer=null
})

function showTime(){
    timer =  setInterval (() => {
            let mins = Number. parseInt(totalSeconds / 60)
            let seconds = totalSeconds % 60
            totalSeconds -= 1
            if(totalSeconds < 0){
                clearInterval(timer)
                timerStatus.innerHTML = 'Time up !!'
            }
            mins = mins<10 ? `0${mins}` : mins
            seconds = seconds < 10 ? `0${seconds}` : seconds
            timerText.innerHTML=`${mins} : ${seconds}`
        },1000);
        btnStart.innerHTML = 'Pause'
        isRunning = true
        timerStatus.innerHTML= 'Timer is running....'

}