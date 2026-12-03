(()=>{'use strict';
const pressedPointers=new Set();
const syncCursor=()=>document.documentElement.classList.toggle('cursor-pressed',pressedPointers.size>0);
window.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'&&e.button===0){pressedPointers.add(e.pointerId);syncCursor();}},true);
for(const event of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(event,e=>{pressedPointers.delete(e.pointerId);syncCursor();},true);
const clearCursor=()=>{pressedPointers.clear();syncCursor();};
window.addEventListener('blur',clearCursor);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearCursor();});
})();
