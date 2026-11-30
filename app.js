const countries=[
{name:"Bulgaria",period:"1946–1989",region:"Eastern Europe",summary:"A one-party socialist state closely aligned with the USSR. Study industrialisation, rural collectivisation, education, state security, cultural policy and the 1989 transition.",tag:"Balkan history"},
{name:"East Germany",period:"1949–1990",region:"Eastern Europe",summary:"The German Democratic Republic combined social provision and industrial modernisation with the Berlin Wall, Stasi surveillance, restricted travel and a tightly controlled political system.",tag:"Cold War Europe"},
{name:"Poland",period:"1944/1947–1989",region:"Eastern Europe",summary:"Post-war reconstruction and state socialism coexisted with Catholic social influence, worker unrest, the Solidarity movement, martial law and negotiated political change.",tag:"Labour & dissent"},
{name:"Czechoslovakia",period:"1948–1989",region:"Central Europe",summary:"From Stalinist consolidation to the Prague Spring of 1968, the period included reform, Warsaw Pact invasion, normalisation and the 1989 Velvet Revolution.",tag:"Reform & revolution"},
{name:"Hungary",period:"1949–1989",region:"Central Europe",summary:"The 1956 uprising, Kádár-era reforms and the so-called goulash socialism reveal a history that changed significantly across decades.",tag:"1956 uprising"},
{name:"Romania",period:"1947–1989",region:"Eastern Europe",summary:"Communist rule brought industrial and social transformation alongside severe political repression, surveillance, austerity and the distinctive personal dictatorship of Nicolae Ceaușescu.",tag:"State & society"},
{name:"Albania",period:"1946–1991",region:"Balkans",summary:"A highly isolated communist state under Enver Hoxha pursued extreme self-reliance, collectivisation and a campaign against religious institutions, before transition in the early 1990s.",tag:"Isolation & faith"},
{name:"Yugoslavia",period:"1945–1992 (federal state)",region:"Southeast Europe",summary:"Tito's socialist federation followed a distinct path after the 1948 split with Stalin, with workers' self-management, non-alignment and unresolved national tensions.",tag:"Non-alignment"},
{name:"Soviet Union",period:"1922–1991",region:"Eurasia",summary:"A multi-national federation shaped by revolution, forced collectivisation, industrialisation, world war, superpower rivalry, reform and dissolution. Experiences differed across republics.",tag:"Federal history"},
{name:"Estonia",period:"1940–1991, with interruption",region:"Baltic states",summary:"Soviet incorporation, wartime occupation, deportations, migration and Russification shaped society; independence was restored in 1991. The legal and historical status of annexation is central.",tag:"Baltic history"},
{name:"Latvia",period:"1940–1991, with interruption",region:"Baltic states",summary:"Occupation, deportations, demographic change, Soviet-era industry and language policy shaped the republic; independence was restored in 1991.",tag:"Baltic history"},
{name:"Lithuania",period:"1940–1991, with interruption",region:"Baltic states",summary:"Soviet rule followed an initial 1940 occupation and annexation, interrupted by Nazi occupation. Resistance, religious life and the independence movement remain important themes.",tag:"Baltic history"},
{name:"Ukraine",period:"1922–1991 (within USSR)",region:"Eastern Europe",summary:"The Ukrainian SSR experienced the Holodomor famine, industrialisation, wartime devastation, post-war rebuilding, dissident movements, Chornobyl and the independence vote of 1991.",tag:"Republic & identity"},
{name:"Belarus",period:"1922–1991 (within USSR)",region:"Eastern Europe",summary:"Soviet Belarus was transformed by industrialisation and the immense devastation of the Second World War. Language, memory, partisan history and post-Soviet politics remain significant.",tag:"War & memory"},
{name:"Georgia",period:"1921–1991 (within USSR)",region:"Caucasus",summary:"Soviet rule reshaped land, industry and culture. Georgian national movements, religious traditions, protest and the 1991 restoration of independence shaped the transition.",tag:"Caucasus"},
{name:"Armenia",period:"1920/1922–1991",region:"Caucasus",summary:"Soviet Armenia saw industrial and educational development alongside political repression, cultural preservation, religious continuity and the national movement of the late 1980s.",tag:"Caucasus"},
{name:"Azerbaijan",period:"1920/1922–1991",region:"Caucasus",summary:"Soviet rule transformed oil production, education and urban life. Secularisation, religious practice, national identity and late-Soviet political tensions are key themes.",tag:"Caucasus"},
{name:"Kazakhstan",period:"1920s–1991",region:"Central Asia",summary:"Collectivisation, famine, forced settlement, deportations, industrial development and the Semipalatinsk nuclear test site profoundly affected society and the environment.",tag:"Central Asia"},
{name:"Uzbekistan",period:"1924–1991",region:"Central Asia",summary:"Soviet rule transformed cotton agriculture, education and urban infrastructure, while central planning, environmental damage around the Aral Sea and political control left lasting legacies.",tag:"Central Asia"},
{name:"Kyrgyzstan",period:"1924–1991",region:"Central Asia",summary:"Soviet modernisation expanded literacy, infrastructure and industry while transforming pastoral life, religious institutions, language policy and local governance.",tag:"Central Asia"},
{name:"Tajikistan",period:"1929–1991",region:"Central Asia",summary:"Soviet rule reshaped education, agriculture and national institutions. Cotton monoculture, mountain development, cultural policy and the post-1991 civil war are important context.",tag:"Central Asia"},
{name:"Turkmenistan",period:"1924–1991",region:"Central Asia",summary:"Soviet-era gas development, cotton production, collectivisation and secular state institutions transformed society, while traditional and religious practices continued in varied forms.",tag:"Central Asia"},
{name:"Moldova",period:"1940/1944–1991",region:"Eastern Europe",summary:"Soviet Moldavia experienced deportations, collectivisation, language and identity policy, industrialisation and a contested transition to independence.",tag:"Borderland history"}
];
const grid=document.getElementById("countryGrid"),search=document.getElementById("countrySearch"),count=document.getElementById("countryCount");
function renderCountries(term=""){const cards=Array.from(grid.querySelectorAll(".country-card"));let visible=0;cards.forEach(card=>{const match=card.textContent.toLowerCase().includes(term.toLowerCase());card.hidden=!match;if(match)visible++});count.textContent=visible+" of "+countries.length+" country profiles";let empty=grid.querySelector(".no-results");if(!visible){if(!empty){empty=document.createElement("p");empty.className="no-results";empty.textContent="No matching profiles. Try another search term.";grid.append(empty)}}else if(empty)empty.remove()}
renderCountries();search.addEventListener("input",e=>renderCountries(e.target.value));
const menu=document.getElementById("menuToggle"),nav=document.getElementById("primaryNav");menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}));
document.getElementById("year").textContent=new Date().getFullYear();
// Decorative counters only: no network requests, packet capture, visitor profiling or data transmission.
let packets=0,routes=0;setInterval(()=>{packets+=Math.floor(2+Math.random()*7);routes=3+Math.floor(Math.random()*5);document.getElementById("packetCount").textContent=String(packets%10000).padStart(4,"0");document.getElementById("routeCount").textContent=String(routes).padStart(2,"0")},1800);

// Background-only synthetic bitstream demonstration.
// Each animation frame builds a compact NEXUS snapshot and fills a fixed-size
// in-memory frame with generated bytes. "Sending to the WWW" is simulated only:
// there are deliberately no fetch, WebSocket, beacon, or other network calls.
(()=>{
  const encoder=new TextEncoder();
  const pageSample=[
    document.title,
    document.querySelector('meta[name="description"]')?.content||"",
    ...Array.from(document.querySelectorAll('main h1, main h2, main h3')).slice(0,18).map(el=>el.textContent.trim()),
    ...countries.slice(0,12).map(c=>c.name+": "+c.period+" — "+c.summary)
  ].join("\\n").slice(0,1800);
  const sampleBytes=encoder.encode(pageSample);
  const frameBytes=256; // 2,048 simulated bits per rendered frame
  let sequence=0;
  let simulatedBits=0n;
  let seed=0x4e455855;
  let running=true;
  function nextByte(){
    seed^=seed<<13; seed^=seed>>>17; seed^=seed<<5;
    return seed&255;
  }
  function simulateFrame(){
    if(!running)return;
    const frame=new Uint8Array(frameBytes);
    const header=encoder.encode("NEXUS|WWW-SIM|"+(++sequence)+"|");
    frame.set(header.subarray(0,Math.min(header.length,frame.length)),0);
    const sampleOffset=Math.min(header.length,frame.length);
    const sampleLength=Math.min(sampleBytes.length,frame.length-sampleOffset);
    frame.set(sampleBytes.subarray(0,sampleLength),sampleOffset);
    for(let i=sampleOffset+sampleLength;i<frame.length;i++)frame[i]=nextByte();
    // Pass this locally generated frame through the shared seven-layer
    // educational security pipeline. Only synthetic frame length is inspected.
    const securityResult=window.NEXUS_SECURITY
      ? window.NEXUS_SECURITY.processFrame(frame,"bitstream")
      : {decision:"allow"};
    let checksum=0;
    for(let i=0;i<frame.length;i++)checksum=(checksum+frame[i])&65535;
    simulatedBits+=BigInt(frame.length*8);
    // Keep only rolling counters; never retain an unbounded packet queue.
    window.__nexusSimulationState={sequence,simulatedBits:simulatedBits.toString(),lastFrameChecksum:checksum,securityDecision:securityResult.decision};
    requestAnimationFrame(simulateFrame);
  }
  window.addEventListener("pagehide",()=>{running=false},{once:true});
  requestAnimationFrame(simulateFrame);
})();
