const videos=[...document.querySelectorAll('.panel video')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function playback(){for(const v of videos){v.muted=true;v.playsInline=true;if(document.hidden||reduced.matches){v.pause()}else{v.play().catch(()=>{})}}}
for(const v of videos){v.addEventListener('loadeddata',()=>{if(reduced.matches)v.pause()},{once:true})}
document.addEventListener('visibilitychange',playback);
window.addEventListener('pageshow',playback);
reduced.addEventListener('change',playback);
document.addEventListener('pointerdown',playback,{passive:true});
playback();
