//イベント詳細のページにjava.scriptが反応しなくなったので、別でjsファイルをつくりました

//loading
const loadingAreaGrey = document.querySelector('#loading');
const loadingAreaGreen = document.querySelector('#loading-screen');
const loadingText = document.querySelector('#loading p');

window.addEventListener('load', () => {
  console.log('opacity');
  loadingAreaGrey.animate(
    {
     opacity: [1,0],
     visibility:'hidden',
     
    },
    {
      duration:2000,
      delay:1200,
      easing:'ease',
      fill:'forwards',
    }
  );

  loadingAreaGreen.animate(
    {
      translate:['0 100vh', '0 0', '0 -100vh']
    },
    {
      duration:2000,
      delay:800,
      easing:'ease',
      fill:'forwards',
    }
  );

  loadingText.animate(
    [
      {
        opacity:1,
        offset: .8
      },
      {
        opacity:0,
        offset: 1
      },
    ],
    {
      duration: 1200,
      easing: 'ease',
      fill: 'forwards',
    }
  );
})



/*home main*/

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-15px)";

  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });
});

//ivent
const images = document.querySelectorAll(".zoomable-image");

images.forEach(image => {
  image.addEventListener("click", () => {
    image.classList.toggle("zoomed");
  });
});