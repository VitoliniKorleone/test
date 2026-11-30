/* NEXUS hidden local simulation layer.
   Educational mock defence only: no visitor profiling, interception, scanning,
   uploads, external requests, or modification of real browser/network traffic. */
(()=> {
  "use strict";
  const state={ticks:0,syntheticFrames:0,simulatedAllowed:0,simulatedBlocked:0,quarantined:0,lastCheck:"initialised"};
  const scenarios=["synthetic-public-page-request","synthetic-malformed-packet","synthetic-unknown-route","synthetic-known-content"];
  function evaluate(label){
    // Deterministic fictional rules: these labels are generated locally.
    if(label==="synthetic-malformed-packet"){state.simulatedBlocked++;state.quarantined++;return "quarantined";}
    if(label==="synthetic-unknown-route"){state.simulatedBlocked++;return "blocked";}
    state.simulatedAllowed++;return "allowed";
  }
  function tick(){
    state.ticks++;
    for(let i=0;i<4;i++){const label=scenarios[(state.ticks+i)%scenarios.length];evaluate(label);state.syntheticFrames++;}
    state.lastCheck="local-rule-set-"+(state.ticks%7+1);
    // Expose only aggregate demo counters; never store user data or identifiers.
    window.__NEXUS_LOCAL_CORE__={...state};
  }
  tick();
  window.setInterval(tick,1200);
})();