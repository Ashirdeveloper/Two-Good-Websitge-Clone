const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true,
});
function videoconAnimation(){
    var videocon=document.querySelector("#video-container");
var playbtn=document.querySelector("#play");
videocon.addEventListener("mouseenter",function(){
gsap.to("#play",{
    scale:1,
    opacity:100
})
})
videocon.addEventListener("mouseleave",function(){
gsap.to("#play",{
    scale:0,
    opacity:0
})
})
videocon.addEventListener("mousemove",function(e){
gsap.to("#play",{
    x:e.x-50,
    y:e.y-50
})
})
}
function loadingAnim(){
    gsap.from("#page1 h1",{
        y:90,
        stagger:1,
        duration:0.3,
        delay:0.2,
        opacity:0
    })
    // gsap.from("#video-container",{
    //     y:90,
    //     duration:0.1,
    //     delay:1.5,
    //     opacity:0
    // })
}
//cursor
var child=document.querySelectorAll(".child")
document.addEventListener("mousemove",function(e){
    gsap.to("#cursor",{
        x:e.x,
        y:e.y
    })
})
// child.addEventListener("mouseenter",function(e){
//     gsap.to("#cursor",{
//         transform: translate(-50%,-50%) scale(0);
//     })
// })
// child.addEventListener("mouseleave",function(e){
//     gsap.to("#cursor",{
//         scale:0,
//         opacity:0
//     })
// })
child.forEach(function(elem){
    elem.addEventListener("mouseenter",function(){
        gsap.to("#cursor",{
            opacity:100,
            transform: 'translate(-50%,-50%) scale(1)',
        })
    })
    elem.addEventListener("mouseleave",function(){
        gsap.to("#cursor",{
            opacity:0,
            transform: 'translate(-50%,-50%) scale(0)',
        })
    })

})



loadingAnim();
videoconAnimation();
