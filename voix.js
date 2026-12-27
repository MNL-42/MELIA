// Voix naturelle via le serveur ; en cas d'échec, l'hologramme reprend la voix du navigateur
window.Voice=(()=>{
  let ac,an,src,data,off=0;
  const ctx=()=>{if(!ac){ac=new AudioContext();an=ac.createAnalyser();an.fftSize=256;an.connect(ac.destination);data=new Uint8Array(an.frequencyBinCount)}if(ac.state==='suspended')ac.resume();return ac};
  addEventListener('pointerdown',ctx,{once:true});
  const V={playing:false,
    route:()=>window.claude||Date.now()<off?'browser':'serveur',
    async synth(text){
      const r=await fetch(API_URL.replace(/melia$/,'voix'),{method:'POST',headers:{'content-type':'application/json',apikey:API_KEY,authorization:'Bearer '+API_KEY},body:JSON.stringify({text,male:!!window.MELIA_MALE,device:deviceId()}),signal:AbortSignal.timeout(8000)});
      if(!r.ok){off=Date.now()+600000;throw Error('voix')}
      return{buf:await ctx().decodeAudioData(await r.arrayBuffer()),rate:1.05};
    },
    play(res,{rate,onstart,onend}){
      V.stopPlaying();const s=ctx().createBufferSource();s.buffer=res.buf;s.playbackRate.value=rate;s.connect(an);src=s;
      s.onended=()=>{if(src===s){V.playing=false;src=null;onend()}};V.playing=true;s.start();onstart();return{stop:V.stopPlaying};
    },
    stopPlaying(){const s=src;src=null;V.playing=false;try{s?.stop()}catch{}},
    abortAll(){},explain:()=>'',
    spectrum(){an.getByteFrequencyData(data);return data},
    level(){an.getByteFrequencyData(data);return Math.min(1,data.reduce((a,b)=>a+b,0)/data.length/90)}
  };
  return V;
})();
