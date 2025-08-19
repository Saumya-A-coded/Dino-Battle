score = 0;//initialising score
cross = true;//score increses only when cross is true

audio = new Audio('music.mp3');//background music for the game
audiogo = new Audio('gameover.mp3');//gameover audo
setTimeout(() => {
    audio.play()
}, 1000);//music plays after 1 second of opening
document.onkeydown = function (e) {
    console.log("Key code is: ", e.code)
    if (e.code=== "ArrowUp" ) {
        dino = document.querySelector('.dino');
        dino.classList.add('animateDino');
        setTimeout(() => {
            dino.classList.remove('animateDino')
        }, 700);
    }
    if (e.code === "ArrowRight") {
        dino = document.querySelector('.dino');
        dinoX = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));//same as below-takes left value of dino
        dino.style.left = dinoX + 112 + "px";//to move forward the dino
    }
    if (e.code === "ArrowLeft") {
        dino = document.querySelector('.dino');
        dinoX = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));
        dino.style.left = (dinoX - 112) + "px";//exact opposite to drag the dino back
    }
}

setInterval(() => {
    dino = document.querySelector('.dino');
    gameOver = document.querySelector('.gameOver');
    obstacle = document.querySelector('.obstacle');

    dx = parseInt(window.getComputedStyle(dino, null).getPropertyValue('left'));//gives dino's computed left value through animation,takes current left value of dino in dx
    dy = parseInt(window.getComputedStyle(dino, null).getPropertyValue('top'));//dino's distance from top//parseint- to convert poxel

    ox = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('left'));//dragon's distance from left
    oy = parseInt(window.getComputedStyle(obstacle, null).getPropertyValue('top'));//dragon's distance from top

    offsetX = Math.abs(dx - ox);//gives absolute value of distance between dino and dragon to detech collison
    offsetY = Math.abs(dy - oy);//proximity
    // console.log(offsetX, offsetY)
    if (offsetX < 73 && offsetY < 52)//collison condition
     {
        gameOver.innerHTML = "Game Over - Reload to Play Again"
        obstacle.classList.remove('obstacleAni')//stops the dragon
        audiogo.play();//gameover audio plays at over
        setTimeout(() => {
            audiogo.pause();//pauses the gameover audio after 1 second
            audio.pause();//pauses the audio
        }, 1000);
    }
    else if (offsetX < 145 && cross) //when you jump successfully 
    {
        score += 1;//score increase per jump
        updateScore(score);
        cross = false;//cross fails so that score stops when dino is in air
        setTimeout(() => {
            cross = true;//when the dino is in air so cross becomes true afer dino comes dino
        }, 1000);
        setTimeout(() => //to avoid the jhatka dragon was having
        {
            aniDur = parseFloat(window.getComputedStyle(obstacle, null).getPropertyValue('animation-duration'));//parsefloat bcz we want exact value of durationn
            newDur = aniDur - 0.1;//increases the speed of obstacle once successfully crossed
            obstacle.style.animationDuration = newDur + 's';
            console.log('New animation duration: ', newDur)
        }, 500);

    }

}, 10);

function updateScore(score) {
    scoreCont.innerHTML = "Your Score: " + score
}