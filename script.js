function nextScreen(num){
    document.querySelectorAll(".screen").forEach(s=>{
        s.classList.remove("active");
    });

    document.getElementById("screen"+num).classList.add("active");
}

/* Song play */
function playSong(src){
    let player = document.getElementById("audioPlayer");
    player.src = src;
    player.play();
}