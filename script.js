// ===============================
// HAPPY BIRTHDAY WEBSITE SCRIPT
// ===============================

// Loading Screen
window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {

            document.getElementById("loader").style.display = "none";

            document.getElementById("website").style.display = "block";

        }, 1000);

    }, 2500);

});

// ===============================
// PLAY MUSIC + START WEBSITE
// ===============================

function startWebsite(){

    const music = document.getElementById("bgMusic");

    music.play().catch(() => {
        console.log("Music couldn't autoplay until user interaction.");
    });

    nextPage("gallery");

}

// ===============================
// PAGE NAVIGATION
// ===============================

function nextPage(pageID){

    const pages = document.querySelectorAll(".page");

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    document.getElementById(pageID).classList.add("active");

}

// ===============================
// MOVING NO BUTTON
// ===============================

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover",moveButton);
noBtn.addEventListener("click",moveButton);

function moveButton(){

    const x = Math.random() * (window.innerWidth - 180);

    const y = Math.random() * (window.innerHeight - 120);

    noBtn.style.position = "fixed";

    noBtn.style.left = x + "px";

    noBtn.style.top = y + "px";

}

// ===============================
// YES BUTTON
// ===============================

function yesAnswer(){

    nextPage("final");

    createConfetti();

}

// ===============================
// FLOATING HEARTS
// ===============================

setInterval(createHeart,500);

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random()*100 + "%";

    heart.style.fontSize = (20 + Math.random()*30) + "px";

    heart.style.animationDuration = (4 + Math.random()*4) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

// ===============================
// CONFETTI
// ===============================

function createConfetti(){

    for(let i=0;i<120;i++){

        let confetti = document.createElement("div");

        confetti.innerHTML = "🎉";

        confetti.style.position = "fixed";

        confetti.style.left = Math.random()*100+"vw";

        confetti.style.top = "-50px";

        confetti.style.fontSize = (20+Math.random()*20)+"px";

        confetti.style.transition = "4s linear";

        document.body.appendChild(confetti);

        setTimeout(()=>{

            confetti.style.top = "110vh";

            confetti.style.transform =
            "rotate("+(Math.random()*720)+"deg)";

        },50);

        setTimeout(()=>{

            confetti.remove();

        },4500);

    }

}

// ===============================
// PHOTO SLIDESHOW EFFECT
// ===============================

const images = document.querySelectorAll(".gallery img");

let current = 0;

setInterval(()=>{

    images.forEach(img=>{

        img.style.opacity = ".45";

        img.style.transform = "scale(0.95)";

    });

    images[current].style.opacity = "1";

    images[current].style.transform = "scale(1.08)";

    current++;

    if(current >= images.length){

        current = 0;

    }

},2500);

// ===============================
// CARD ANIMATION
// ===============================

const cards = document.querySelectorAll(".card");

cards.forEach((card,index)=>{

    card.style.animation = "fade 1s ease";

    card.style.animationDelay = (index*0.3)+"s";

});

// ===============================
// BUTTON GLOW
// ===============================

setInterval(()=>{

    document.querySelectorAll("button").forEach(btn=>{

        btn.style.boxShadow =
        "0 0 25px rgba(255,255,255,.7)";

        setTimeout(()=>{

            btn.style.boxShadow =
            "0 10px 25px rgba(0,0,0,.3)";

        },500);

    });

},2500);

// ===============================
// END
// ===============================