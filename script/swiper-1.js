// swiper-1
const wrap = document.querySelector('#wrap');
const web = document.querySelector('.web');
const graphic = document.querySelector('.graphic');

const wrapSwiper = new Swiper(wrap,{
    mousewheel:true,
    speed:1000,
    direction:'horizontal',
});
const webSwiper = new Swiper(web,{
    // effect:'fade',
    autoplay:{delay:20000,},
    loop:true,
    pagination:{
        /*페이지대상HTML연결, 모양, 동적옵션*/
        el:'.web + .web_page', //부모 선택자1~2는 작성해서 구분해주기
        type:'fraction', //bullets(기본값),fraction
        //dynamicBullets:true, //type이 bullets(기본값)일때만 가능
    },
})
const graphicSwiper = new Swiper(graphic,{
    loop:true,
    autoplay:{delay:1000,},
    pagination:{
        el:'.graphic_group .graphic_page',
        type:'bullets',
    },
})

console.log(wrap, web, graphic);
