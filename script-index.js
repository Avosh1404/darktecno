const btn=document.getElementById('btn')

const nav=document.getElementById('meno-nav-hamberger')



function btnMeno(){
    document.getElementById('meno-nav-hamberger').style.display='block';
    document.getElementById('btn-black-back').style.display='block'
}

function showMeno(){
    document.getElementById('meno-nav-hamberger').style.display='none';
    document.getElementById('btn-black-back').style.display='none'
}

const blackTam=document.getElementById('light-tam-buttom');
const whiteTam=document.getElementById('night-tam-buttom');

whiteTam.addEventListener('click',function(){
    document.body.style.backgroundColor='rgb(39 39 39)'
    document.body.style.color='white'
})
blackTam.addEventListener('click',function(){
    document.body.style.backgroundColor='white'
    document.body.style.color='black'
})

const videos=[
    {
        title:'اموزش سرمایه گذاری معتبر با توجه به مقدار سرمایه و سود وکیفیت خدمات',
        thumbnail:'./26-facts-about-talent-1730629912.jpeg',
        explanation:'.شما میتوانید با ما سرمایه گذاری امن و معتبر را در بازار های بین الملل تجربه کنید',
        price:'رایگان',
        meta:'computer'
    },
    {
        title:'اموزش رباتیک(صفر تا صد+مینی پروژه )',
        thumbnail:'./InShot_۲۰۲۵۰۸۱۰_۱۶۲۵۳۵۲۱۵.jpg',
        explanation:'رباتیک یکی از مباحث جذاب و کابردی در امروزه . دوره ی رباتیک می تواند شما را به سمت جهان بی نهایت جذاب برنامه نویسی و ساخت و ساز هدایت کند',
        price:'رایگان',
        meta:'robotick'
    },
    {
    title:'اموزش هوش مصنوعی',
    thumbnail:'./InShot_۲۰۲۵۰۸۱۰_۱۶۵۴۴۷۱۸۵.jpg',
    explanation:'میتوان گفت که هوش مصنوعی از مهم ترین موضوعات امروزه است .هوش مصنوعی ساختاری از کد های پیچیده و کتابخانه های بزرگ است ',
    price:'رایگان',
    meta:'gpt'
    },
    {
    title:'اموزش هوش مصنوعی',
    thumbnail:'./InShot_۲۰۲۵۰۷۲۷_۰۰۰۷۰۴۴۰۳.png',
    explanation:'میتوان گفت که هوش مصنوعی از مهم ترین موضوعات امروزه است .هوش مصنوعی ساختاری از کد های پیچیده و کتابخانه های بزرگ است ',
    price:'رایگان',
    meta:'gpt'
    },
]

const container = document.getElementById("video-container");

videos.forEach(video => {
  const box = document.createElement("div");
  box.classList.add("video-box");
  box.dataset.meta=video.meta;
  box.innerHTML =`
    <img src="${video.thumbnail}" alt="${video.title}">
    <h3 class="video-title">${video.title}</h3>
    <p class='p-box'>${video.explanation}</p>
    <p class='p-box-price'>${video.price}</p>`
  ;

  container.appendChild(box);
});

const input = document.getElementById('search');

    input.addEventListener('input', () => {
  const q = input.value.trim().toLowerCase();
  document.querySelectorAll('#video-container .video-box').forEach(box => {
    const title = (box.querySelector('.video-title')?.textContent || '').toLowerCase();
    box.style.display = title.includes(q) ? '' : 'none';
  });
})
const btnFilterRobotick=document.getElementById('btnFilterRobotick')
const btnFilter=document.getElementById('btnFilter')
let isFilter= false;

function btnMetarobo(){
  const boxes=document.querySelectorAll('.video-box');

  isFilter= !isFilter;
  btnFilterRobotick.style.backgroundColor=isFilter?'blue':'';
  btnFilter.style.backgroundColor=isFilter?'blue':'';
  boxes.forEach(box1=>{
    box1.style.display=isFilter&& box1.dataset.meta !=='robotick'?'none':'block';
  });
}

const btnFiltercomputer=document.getElementById('btnFiltercomputer')
const btnFilterCR=document.getElementById('btnFilterCR')
function btnMetacomputer(){
  const boxes=document.querySelectorAll('.video-box');

  isFilter= !isFilter;
  btnFiltercomputer.style.backgroundColor=isFilter?'blue':'';
  btnFilterCR.style.backgroundColor=isFilter?'blue':'';
  boxes.forEach(box1=>{
    box1.style.display=isFilter&& box1.dataset.meta !=='computer'?'none':'block';
  });
}