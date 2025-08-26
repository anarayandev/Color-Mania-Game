const colorNames = [
    'Crimson',
    'Green',
    'RoyalBlue',
    'Gold',
    'Purple',
    'Cyan',
    'Magenta',
    'Orange',
    'Pink',
    'Brown',
    'Lime',
    'Olive',
    'Teal',
    'Navy',
    'Maroon',
    'Silver'
]

// Global Variables
let winningScore = 4
let targetColor = ''
let score = 0
let timer = 120
let gameInterval, timerInterval

const bgm = document.querySelector('#backgroundMusic')

// Functions
// Random Color Generator
let setRandomColor = () => {
    const cells = document.querySelectorAll('.cell')
    cells.forEach(cell => {
        const randomIndex = Math.floor(Math.random() * colorNames.length)
        const randomColor = colorNames[randomIndex]
        cell.style.backgroundColor = randomColor
        cell.setAttribute('data-color', randomColor)
    })
}

// Set Target Color
let setTargetColor = () => {
    const randomIndex = Math.floor(Math.random() * colorNames.length)
    targetColor = colorNames[randomIndex]
    document.querySelector('#targetColor').innerText = targetColor
}

// To set the Time Format
let formatTime = (seconds) => {
    const minutes = Math.floor(seconds/60)
    const secs = seconds % 60
    
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`
}

// To Update the Timer
let updateTimer = () => {
    timer--
    document.getElementById('timer').innerText = formatTime(timer)

    if (timer <= 0) endGame(false)
}

// To Initialize Game
let initializeGame = () => {
    score = 0, timer = 120
    document.getElementById('score').innerText = score
    document.getElementById('timer').innerText = formatTime(timer)
    document.getElementById('congratsOverlay').style.display = 'none'
    document.getElementById('loseOverlay').style.display = 'none'

    setRandomColor()
    setTargetColor()

    gameInterval = setInterval(setRandomColor, 1200)
    timerInterval = setInterval(updateTimer, 1000)
}

// To Finish the Game
let endGame = (isWin) => {
    clearInterval(gameInterval)
    clearInterval(timerInterval)
    bgm.pause()

    const overlay = isWin ? document.getElementById('congratsOverlay') : document.getElementById('loseOverlay')
    overlay.style.display = 'block'
    
    if (isWin) document.getElementById('winMusic').play()
    else document.getElementById('loseMusic').play()
}

let handleClick = (e) => {
    bgm.play()

    const clickedColor = e.target.getAttribute('data-color')

    if (clickedColor == targetColor) {
        score++
        document.getElementById('score').innerText = score

        if (score == winningScore) {
            endGame(true)
        }
        setRandomColor()
        setTargetColor()
        document.getElementById('correctMusic').play()
    } else {
        document.getElementById('incorrectMusic').play()
    }
}

document.querySelectorAll('.cell').forEach(cell => {
    cell.addEventListener('click', handleClick)
})

document.querySelector('#restartGameOverlay').addEventListener('click', initializeGame)
document.querySelector('#restartGameOverlayLose').addEventListener('click', initializeGame)

initializeGame()