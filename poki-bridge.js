(()=>{
  let ready=false,gameLoaded=false,announced=false,playing=false,waiting=false,initializing=false;
  const sdk=()=>globalThis.PokiSDK;
  function call(method){try{sdk()?.[method]?.()}catch(e){}}
  function announce(){
    if(ready&&gameLoaded&&!announced){
      announced=true;call('gameLoadingFinished');
      if(playing)call('gameplayStart');
    }
  }
  async function initialize(){
    if(initializing||!sdk())return;
    initializing=true;
    try{await sdk().init();ready=true;announce()}catch(e){/* Local play remains available. */}
  }
  function start(){
    if(playing||waiting)return;
    playing=true;if(ready&&announced)call('gameplayStart');
  }
  function stop(){
    if(!playing)return;
    playing=false;if(ready&&announced)call('gameplayStop');
  }
  async function continueLevel(action){
    if(waiting)return;
    stop();
    const root=document.getElementById('gameRoot'),overlay=document.getElementById('adWait');
    waiting=true;root.inert=true;overlay.hidden=false;
    try{
      if(ready&&announced&&sdk()?.commercialBreak)await sdk().commercialBreak(()=>{});
    }catch(e){/* Continue if the ad service is unavailable. */}
    finally{waiting=false;root.inert=false;overlay.hidden=true}
    action();start();
  }
  globalThis.PokiBridge={
    initialize,start,stop,continueLevel,isWaiting:()=>waiting,
    loaded(){gameLoaded=true;announce()}
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
})();
