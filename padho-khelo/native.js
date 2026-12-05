/* Native bridges for the store app (iPhone and Android). Does nothing in a normal browser. */
(function(){
  var C=window.Capacitor,isNative=!!(C&&C.isNativePlatform&&C.isNativePlatform());
  function P(n){try{return (C.Plugins&&C.Plugins[n])||C.registerPlugin(n)}catch(e){return null}}
  window.NATIVE={isNative:isNative,tts:isNative?P('TextToSpeech'):null,haptics:isNative?P('Haptics'):null};
  if(!isNative)return;
  var U=P('CapacitorUpdater');if(!U)return;
  U.notifyAppReady().catch(function(){});
  var MANIFEST='https://docrag.github.io/padho-khelo/updates/manifest.json';
  function cmp(a,b){var x=String(a).split('.').map(Number),y=String(b).split('.').map(Number);for(var i=0;i<3;i++){var d=(x[i]||0)-(y[i]||0);if(d)return d}return 0}
  var busy=false,last=0;
  async function check(){
    if(busy||Date.now()-last<60000)return;busy=true;last=Date.now();
    try{
      var cur=await U.current(),nativeV=cur.native;
      var r=await fetch(MANIFEST+'?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;
      var m=await r.json();
      if((m.hold||[]).indexOf(nativeV)>=0)return;          /* a store review is in progress for this build */
      if(m.minNative&&cmp(nativeV,m.minNative)<0)return;   /* needs a newer store build */
      if(cmp(m.version,WEB_VERSION)<=0)return;             /* already up to date */
      var list=await U.list(),have=(list.bundles||[]).find(function(b){return b.version===m.version&&b.status!=='error'});
      var b=have||await U.download({url:m.url,version:m.version});
      await U.next({id:b.id});                              /* applied quietly next time the app reopens */
    }catch(e){}finally{busy=false}
  }
  setTimeout(check,4000);
  document.addEventListener('visibilitychange',function(){if(!document.hidden)check()});
})();
