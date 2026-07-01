const btn = document.getElementById("startBtn");
const letter = document.getElementById("letter");
const container = document.querySelector(".container");

btn.addEventListener("click", () => {
    container.style.display = "none";
    letter.classList.remove("hidden");

    createHearts();

    setInterval(createHearts, 300);
});

function createHearts(){

    const heart = document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";
    heart.style.left=Math.random()*100+"vw";
    heart.style.top="100vh";
    heart.style.fontSize=(20+Math.random()*30)+"px";
    heart.style.pointerEvents="none";
    heart.style.zIndex="999";

    document.body.appendChild(heart);

    let y=100;

    const timer=setInterval(()=>{

        y-=2;

        heart.style.top=y+"vh";

        heart.style.opacity=y/100;

        if(y<-10){

            clearInterval(timer);

            heart.remove();

        }

    },30);

}
