setTimeout(()=>{
    const mainHeading=document.getElementById("mainHeading");
    mainHeading.style.transition="color 2s ease";
    mainHeading.style.color="blue";

    const mainParagraph=document.getElementById("mainParagraph");
    mainParagraph.style.backgroundColor="lightgray";
},3000);

setTimeout(()=>{document.querySelector(".scroll-indicator").classList.add("show");},6000);

let hero2Shown=false, hero3Shown=false, hero4Shown=false, hero5Shown=false;
window.addEventListener("scroll", ()=>{
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const hero1 = document.querySelector(".hero");
    const hero2 = document.querySelector(".hero2");
    const hero2Overlay = document.querySelector(".hero2-overlay");
    const hero2Texts = document.querySelectorAll(".hero2-overlay .animated");
    const hero3 = document.querySelector(".hero3");
    const featuresContainer = document.getElementById("featuresContainer");
    const hero4Content = document.getElementById("hero4Content");
    const hero4 = document.querySelector(".hero4");
    const hero5 = document.querySelector(".hero5");

    hero1.style.transform = `translateY(${scrollY*0.2}px)`;
    hero2.style.transform = `translateY(${scrollY*0.15}px)`;
    hero3.style.transform = `translateY(${scrollY*0.1}px)`;
    hero4.style.transform = `translateY(${scrollY*0.05}px)`;
    hero5.style.transform = `translateY(${scrollY*0.03}px)`;

    hero1.style.opacity = Math.max(1 - scrollY/vh,0);
    hero2.style.opacity = Math.min(scrollY/vh,1);
    hero2.style.filter = `blur(${10 - scrollY/vh*10}px)`;
    hero3.style.opacity = Math.min((scrollY-vh*1)/vh,1);
    hero3.style.filter = `blur(${10 - (scrollY-vh*1)/vh*10}px)`;
    hero4.style.opacity = Math.min((scrollY-vh*2)/vh,1);
    hero4.style.filter = `blur(${10 - (scrollY-vh*2)/vh*10}px)`;
    hero5.style.opacity = Math.min((scrollY-vh*3)/vh,1);
    hero5.style.filter = `blur(${10 - (scrollY-vh*3)/vh*10}px)`;

    if(scrollY > vh*0.5 && !hero2Shown){ 
        hero2Texts.forEach(el=>el.style.animation="fadeIn 2s ease forwards"); 
        hero2Shown=true;
    }
    if(scrollY >= vh*1.2 && !hero3Shown){ featuresContainer.style.opacity=1; hero3Shown=true;}
    if(scrollY >= vh*2.2 && !hero4Shown){ hero4Content.classList.add("show"); hero4Shown=true;}
    if(scrollY >= vh*3.3 && !hero5Shown){ hero5.style.pointerEvents="auto"; hero5Shown=true;}
});
