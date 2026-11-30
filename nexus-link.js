/* NEXUS duplex-link demonstration.
 * Creates synthetic outbound and inbound frames in memory only.
 * It does not open sockets, call APIs, upload page content, or contact the WWW.
 * Real publishing is handled by GitHub Pages; Search Console is connected
 * separately through the NEXUS OpenSEO project.
 */
(()=> {
  "use strict";
  if(window.__NEXUS_LINK__)return;
  const encoder=new TextEncoder();
  const stats={outboundBits:0,inboundBits:0,outboundFrames:0,inboundFrames:0,roundTrips:0,lastChecksum:"----",state:"starting"};
  let sequence=0,seed=0x4e585553,running=true;
  const frameSize=96;
  function byte(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed&255;}
  function checksum(bytes){let crc=0xffff;for(const value of bytes){crc^=value;for(let i=0;i<8;i++)crc=(crc&1)?((crc>>>1)^0xa001):(crc>>>1);}return crc&0xffff;}
  function makeFrame(label,id){
    const frame=new Uint8Array(frameSize),header=encoder.encode("NEXUS|"+label+"|"+id+"|");
    frame.set(header.subarray(0,Math.min(header.length,frame.length)));
    for(let i=header.length;i<frame.length;i++)frame[i]=byte();
    return frame;
  }
  function security(frame,direction){
    return window.NEXUS_SECURITY
      ? window.NEXUS_SECURITY.processFrame(frame,"bitstream")
      : {decision:"allow"};
  }
  function paint(){
    const put=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=String(value);};
    put("packetCount",String(stats.outboundFrames+stats.inboundFrames).padStart(4,"0"));
    put("routeCount","02");
    put("upBits",stats.outboundBits.toLocaleString("en-US"));
    put("downBits",stats.inboundBits.toLocaleString("en-US"));
    put("duplexStatus",stats.state.toUpperCase());
    put("simStatus","LOCAL DUPLEX SIMULATION");
  }
  function roundTrip(){
    if(!running)return;
    const id=++sequence;
    const outgoing=makeFrame("UPLINK",id);
    const outCheck=checksum(outgoing);
    const outGate=security(outgoing,"uplink");
    if(outGate.decision!=="allow"){stats.state="uplink held";paint();return;}
    stats.outboundFrames++;stats.outboundBits+=outgoing.length*8;
    // The remote side is represented by a fictional responder, not a server.
    const response=makeFrame("DOWNLINK-ACK-"+outCheck.toString(16),id);
    const responseCheck=checksum(response);
    const expectedAck=encoder.encode("NEXUS|DOWNLINK-ACK-"+outCheck.toString(16)+"|"+id+"|");
    const ackValid=expectedAck.every((value,index)=>response[index]===value);
    const inGate=security(response,"downlink");
    if(inGate.decision==="allow"&&ackValid){
      stats.inboundFrames++;stats.inboundBits+=response.length*8;stats.roundTrips++;
      stats.lastChecksum=responseCheck.toString(16).padStart(4,"0");
      stats.state="two-way loop complete";
    } else stats.state=inGate.decision==="allow"?"acknowledgement mismatch":"downlink held";
    window.__NEXUS_LINK__={...stats,lastSequence:id,checksumValid:ackValid};
    paint();
  }
  window.__NEXUS_LINK__={...stats,mode:"synthetic-duplex",externalConnections:0};
  paint();
  const timer=window.setInterval(roundTrip,1100);
  window.addEventListener("pagehide",()=>{running=false;window.clearInterval(timer);},{once:true});
})();