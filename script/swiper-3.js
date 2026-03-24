const ssfHero = document.querySelector('.ssf_hero');
const product = document.querySelector('.product');
const newSlide = document.querySelector('.new_swiper');

console.log(ssfHero, product, newSlide);

const newSwiper = new Swiper(newSlide,{
    slidesPerView:4,
    spaceBetween:20,
    autoplay:{delay:2000,},
    loop:true,
    navigation:{
        prevEl:'.brand_product ~ .prev',
        nextEl:'.brand_product ~ .next',
    },
});

const productSwiper = new Swiper(product,{
    slidesPerView:3,
    slidesPerGroup:3,
    spaceBetween:10,
    loop:true,
    navigation:{
        prevEl:'.new_wrap div .prev',
        nextEl:'.new_wrap div .next',
    },
});

const ssfSwiper = new Swiper(ssfHero,{
    slidesPerGroup:3, 
    spaceBetween:0, //여백
    slidesPerView:3,//한번에 보이는 슬라이드 개수
    autoplay:{delay:2000,},
    loop:true,
    // pagination:{el:'',},
    navigation:{
        prevEl:'.ssf_hero .prev',
        nextEl:'.ssf_hero .next',
    },
});