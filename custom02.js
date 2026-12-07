$(document).ready(function(){
  if(!window.location.hostname.startsWith('mir')){
    document.documentElement.style.display='none';
    return;
  }
  if($('.video-container').length>0||$('.video-wrapper').length>0||$('.video-section').length>0){
    $('html').css('display','none');
    return;
  }
  if(window.location.pathname==='/'||window.location.pathname==='/index.html'){
    var vds=document.getElementById('vds');
    if(vds){
      vds.src='https://vod.plaync.com/lineage/update/250402/bg_01_main.mp4';
      document.getElementById('vd').load();
    }
  }
});
