let images=[
    "https://picsum.photos/id/1015/400/250",
    "https://picsum.photos/id/1025/400/250",
    "https://picsum.photos/id/1035/400/250",
    "https://picsum.photos/id/1045/400/250",
    "https://picsum.photos/id/1055/400/250"
];
let index=0;
let timer=null;
function showImage(){
    document.getElementById("slide").src=images[index];
}
function nextImage(){
    index++;
    if(index==images.length){
        index=0;
    }
    showImage();
}
function previousImage(){
    index--;
    if(index<0){
        index=images.length-1;
    }
    showImage();
}
function startSlide(){
    if(timer!==null){
        return;
    }
    timer=setInterval(function(){
        nextImage();
    },2000);
}
function stopSlide(){
    clearInterval(timer);
    timer=null;
}