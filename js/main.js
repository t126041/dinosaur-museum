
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



//exhibition
const dino = document.querySelector('#dino');

const lists =[
  {
    name:'ティラノサウルス',
    img:'Trex.png'
  },
  {
    name:'トリケラトプス',
    img:'トリケラ.png'
  },
  {
    name:'ステゴサウルス',
    img:'ステゴ.png'
  },
  {
    name:'デイノニクス',
    img:'デイノ.png'
  },
  {
    name:'ブラキオサウルス',
    img:'ブラキオ.png'
  },
  {
    name:'パキケファロサウルス',
    img:'パキケ.png'
  },
  {
    name:'エドモントサウルス',
    img:'エドモント.png'
  },
  {
    name:'カマラサウルス',
    img:'カマラ.png'
  },
  {
    name:'スピノサウルス',
    img:'スピノ.png'
  },
  {
    name:'プテラノドン',
    img:'プテラ.jpg'
  },
  {
    name:'エラスモサウルス',
    img:'エラスモ.png'
  },
  {
    name:'モササウルス',
    img:'モサ.png'
  },

];
for(let i = 0;i<lists.length;i++){
  const {name,img} = lists[i];
  const content = `<div class="ex"><img src="img/${img}" alt=""><h2>${name}<h2><div>`;
  dino.insertAdjacentHTML('beforeend',content);
};


