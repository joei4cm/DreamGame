/* The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
 */
(()=>{var xp=Object.create;var Oc=Object.defineProperty;var vp=Object.getOwnPropertyDescriptor;var yp=Object.getOwnPropertyNames;var bp=Object.getPrototypeOf,Mp=Object.prototype.hasOwnProperty;var Sp=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports),Kr=(n,e)=>{for(var t in e)Oc(n,t,{get:e[t],enumerable:!0})},Tp=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of yp(e))!Mp.call(n,s)&&s!==t&&Oc(n,s,{get:()=>e[s],enumerable:!(i=vp(e,s))||i.enumerable});return n};var bu=(n,e,t)=>(t=n!=null?xp(bp(n)):{},Tp(e||!n||!n.__esModule?Oc(t,"default",{value:n,enumerable:!0}):t,n));var Sl=Sp((Hv,Ml)=>{"use strict";var ne={};ne.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};ne.localCName=ne.generateIdentifier();ne.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};ne.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};ne.getDescription=function(n){let e=ne.splitSections(n);return e&&e[0]};ne.getMediaSections=function(n){let e=ne.splitSections(n);return e.shift(),e};ne.matchPrefix=function(n,e){return ne.splitLines(n).filter(t=>t.indexOf(e)===0)};ne.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};ne.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};ne.parseIceOptions=function(n){return n.substring(14).split(" ")};ne.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};ne.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};ne.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};ne.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};ne.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};ne.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};ne.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};ne.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};ne.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};ne.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};ne.getMid=function(n){let e=ne.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};ne.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};ne.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:ne.matchPrefix(n+e,"a=fingerprint:").map(ne.parseFingerprint)}};ne.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};ne.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};ne.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?ne.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};ne.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};ne.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};ne.getCryptoParameters=function(n,e){return ne.matchPrefix(n+e,"a=crypto:").map(ne.parseCryptoLine)};ne.getIceParameters=function(n,e){let t=ne.matchPrefix(n+e,"a=ice-ufrag:")[0],i=ne.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};ne.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};ne.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=ne.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=ne.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let c=ne.parseRtpMap(a),l=ne.matchPrefix(n,"a=fmtp:"+o+" ");switch(c.parameters=l.length?ne.parseFmtp(l[0]):{},c.rtcpFeedback=ne.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(ne.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}ne.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(ne.parseExtmap(r))});let s=ne.matchPrefix(n,"a=rtcp-fb:* ").map(ne.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};ne.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=ne.writeRtpMap(s),t+=ne.writeFmtp(s),t+=ne.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=ne.writeExtmap(s)}),t};ne.parseRtpEncodingParameters=function(n){let e=[],t=ne.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=ne.matchPrefix(n,"a=ssrc:").map(h=>ne.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=ne.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),i&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let l=ne.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};ne.parseRtcpParameters=function(n){let e={},t=ne.matchPrefix(n,"a=ssrc:").map(r=>ne.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=ne.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=ne.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};ne.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};ne.parseMsid=function(n){let e,t=ne.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=ne.matchPrefix(n,"a=ssrc:").map(s=>ne.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};ne.parseSctpDescription=function(n){let e=ne.parseMLine(n),t=ne.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=ne.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=ne.matchPrefix(n,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};ne.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};ne.generateSessionId=function(){return Math.random().toString().substr(2,22)};ne.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=ne.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};ne.getDirection=function(n,e){let t=ne.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?ne.getDirection(e):"sendrecv"};ne.getKind=function(n){return ne.splitLines(n)[0].split(" ")[0].substring(2)};ne.isRejected=function(n){return n.split(" ",2)[1]==="0"};ne.parseMLine=function(n){let t=ne.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};ne.parseOLine=function(n){let t=ne.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};ne.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=ne.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Ml=="object"&&(Ml.exports=ne)});var kc=[["classic","\u5B63\u98CE\u822A\u7EBF","#318681","#ffe3a1","#305a57"],["lantern","\u5357\u6D0B\u706F\u5E02","#402559","#ff9761","#211737"],["jade","\u7FE1\u7FE0\u7FA4\u5C9B","#39bebb","#fff3a2","#146653"]],Mu=[["\u4E30\u5BCC\u7248 \xB7 \u5B63\u98CE\u5546\u4F1A","\u6BCF\u822A\u7ADE\u4EF7\u524D\u516C\u5E03\u4E00\u6B21\u9884\u62A5\u3002\u70B9\u9876\u90E8\u516C\u62A5\u67E5\u770B\u672C\u822A\u4E8B\u4EF6\u3001\u5404\u8239\u9996\u6BB5\u4FEE\u6B63\u548C\u516C\u5F00\u5408\u7EA6\u3002"],["\u98CE\u5411\u4E0E\u6E2F\u52A1","\u987A\u98CE\u6216\u9006\u98CE\u8BA9\u6240\u6709\u8239\u9996\u6BB5\u591A\u8D70\u6216\u5C11\u8D70\u4E00\u6B65\u3002\u6A2A\u98CE\u6216\u56DE\u6D41\u53EA\u5F71\u54CD A\u3001C \u4E24\u8239\uFF0C\u65B9\u5411\u76F8\u53CD\u3002\u6E2F\u52A1\u6216\u4FEE\u8239\u5956\u52B1\u7ED9\u6709\u8239\u505C\u9760\u7684\u5BF9\u5E94\u5DE5\u4F4D\u5404\u52A0 4 \u5143\uFF0C\u4FDD\u9669\u8D54\u4ED8\u4E0D\u53D8\u3002"],["\u8D38\u6613\u5408\u7EA6","\u6392\u597D\u8D77\u70B9\u540E\uFF0C\u4ECE\u8239\u957F\u8D77\u6BCF\u4EBA\u53EF\u4EE5\u4ED8 2 \u5143\u9009\u4E00\u8239\uFF0C\u6216\u653E\u5F03\u3002\u8BA9\u81EA\u5DF1\u7684\u8239\u5458\u968F\u8FD9\u8258\u8239\u6B63\u5E38\u5165\u6E2F\uFF0C\u4E14\u672A\u88AB\u52AB\uFF0C\u624D\u80FD\u9886\u8D4F\u3002\u5931\u8D25\u4E0D\u9000\u7B7E\u91D1\u3002"],["\u7B7E\u7EA6\u987A\u5E8F","\u8D4F\u91D1\u4E3A 12 \u51CF\u8D77\u70B9\u6B65\u6570\uFF0C\u518D\u51CF\u8BE5\u8239\u5DF2\u6709\u5408\u7EA6\u6570\uFF0C\u6700\u4F4E 4 \u5143\u3002\u8D77\u70B9\u8D8A\u8FDC\u3001\u7B7E\u5F97\u8D8A\u65E9\uFF0C\u8D4F\u91D1\u8D8A\u9AD8\u3002"]];function Qr(n){return kc.map(([e,t,i,s,r])=>`<button data-key="theme/${e}" aria-pressed="${e===n}" style="--sky:${i};--sun:${s};--ocean:${r}">
   <svg class="port" aria-hidden="true" viewBox="0 0 76 44" fill="none">
    <rect width="76" height="44" rx="3" fill="var(--sky)"/>
    <circle cx="53" cy="15" r="11" fill="var(--sun)"/>
    <path d="M0 26 9 17 17 24 29 20 54 30 68 22 76 24V44H0Z" fill="var(--ocean)"/>
    <path d="M38 4V32M20 31H57L52 36H27Z" stroke="#361e16" stroke-width="2" fill="#71352b"/>
    <path d="M36 7Q32 17 21 27L36 25ZM40 9Q54 16 55 26L40 24Z" fill="var(--sun)" stroke="#5c321a" stroke-width=".8"/>
    <path stroke="#ffdc9c" d="M8 34h11M53 38h16M24 40h19M60 32h10"/>
    ${e==="lantern"?'<path d="M0 0 Q38 17 76 0" stroke="#34172b"/><g fill="#ffb040" stroke="#d64424" stroke-width="2"><circle cx="10" cy="8" r="4"/><circle cx="23" cy="11" r="4"/><circle cx="66" cy="8" r="4"/></g>':""}
    ${e==="jade"?'<path d="M9 32Q9 20 14 13M4 14Q10 6 15 13Q24 8 25 17M14 13L11 5M15 12L20 4" stroke="#104839" stroke-width="3"/>':""}
   </svg><span>${t}</span></button>`).join("")}var lt=[{name:"\u8C46\u853B",color:"#ac6740",fees:[2,3,4],pay:24},{name:"\u4E1D\u7EF8",color:"#407ac8",fees:[3,4,5],pay:30},{name:"\u4EBA\u53C2",color:"#e3bd67",fees:[1,2,3],pay:18},{name:"\u7389\u77F3",color:"#30a878",fees:[3,4,5,5],pay:36}],wi=[{fee:4,pay:6},{fee:3,pay:8},{fee:2,pay:15}],Vn=[{fee:4,pay:6},{fee:3,pay:8},{fee:2,pay:15}],Ep=[{fee:2,pay:0},{fee:5,pay:0}],Ap=[{fee:5,pay:0},{fee:5,pay:0}],to=[0,5,10,20,30],en=n=>n.reduce((e,t)=>e+t,0),si=[0,1,2,3],tn=n=>lt[n].name,is=(n,e)=>tn(n.boats[e].good),zc=n=>n.count===3?4:3,Ws=n=>n.cash+en(n.shares)*12,yn=n=>n.dock==null&&n.repair==null,pn=n=>n+1+" \u53F7",no=(n,e)=>Math.max(5,n.prices[e]),Xs=n=>"ABC"[n];function Vc(n){return n.rng=Math.imul(1664525,n.rng)+1013904223>>>0,n.rng/4294967296}function Yt(n,e){n.log.push(e)}var Tu=["\u987A\u98CE \xB7 \u9996\u6BB5\u5168\u8239 +1","\u9006\u98CE \xB7 \u9996\u6BB5\u5168\u8239 \u22121","\u6A2A\u98CE \xB7 \u9996\u6BB5 A +1 / C \u22121","\u56DE\u6D41 \xB7 \u9996\u6BB5 C +1 / A \u22121","\u8D76\u96C6 \xB7 \u6E2F\u53E3\u5DE5\u4F4D +4","\u8239\u575E\u8282 \xB7 \u4FEE\u8239\u5DE5\u4F4D +4"],Cp=[[1,1,1],[-1,-1,-1],[1,0,-1],[-1,0,1]],so=n=>n?.advanced?Tu[n.weather]:"",Ri=(n,e)=>n.advanced?Cp[n.weather]?.[e]??0:0,ro=(n,e)=>n.leg===1?Ri(n,e):0,vn=(n,e)=>n.advanced&&n.weather===(e==="dock"?4:5)?4:0,qs=2;function oo(n,e){let t=n?.contracts?.[e];return t?tn(t.good)+" \xB7 \u5408\u7EA6 +"+t.reward:""}function wp(n,e){let t=n.contracts.filter(i=>i?.boat===e).length;return Math.max(4,12-n.boats[e].pos-t)}function Rp(n){n.lastContracts=n.contracts.map((e,t)=>{if(!e)return null;let i=n.boats[e.boat],s=i.dock!=null&&!i.looted&&i.crew.includes(t);return s&&(n.players[t].cash+=e.reward),Yt(n,pn(t)+" \xB7 "+tn(e.good)+(s?" \u5C65\u7EA6 +"+e.reward:" \u5408\u7EA6\u843D\u7A7A")),{...e,fulfilled:s}})}function Eu(n){if(Object.assign(n,{round:n.round+1,leg:1,bid:0,bidder:null,passed:[],phase:"auction",turn:n.master,boats:[],dock:[null,null,null],repair:[null,null,null],pilots:[null,null],pirates:[null,null],insurer:null,dice:[0,0,0],placement:0,boardQueue:[],lootQueue:[],pilotIndex:0,redemption:[]}),n.advanced){let e=Math.floor(Vc(n)*(Tu.length-(n.weather==null?0:1)));n.weather=n.weather!=null&&e>=n.weather?e+1:e,n.contracts=Array(n.count).fill(null),Yt(n,so(n))}for(let e of n.players)e.workers=zc(n);Yt(n,"\u7B2C "+n.round+" \u822A\u6B21\uFF0C"+pn(n.turn)+" \u7387\u5148\u7ADE\u4EF7\u3002")}function ao({count:n=3,first:e=0,variant:t=!1,advanced:i=!1,seed:s=Math.floor(Math.random()*2**32)}={}){if(!Number.isInteger(n)||n<3||n>5)throw Error("\u9700 3 \u81F3 5 \u540D\u73A9\u5BB6");let r={count:n,rng:s>>>0,variant:!!t,advanced:!!i,round:0,master:Number.isInteger(e)&&e>=0&&e<n?e:0,prices:[0,0,0,0],stock:[5,5,5,5],players:[],seq:0,ledger:[],log:[],event:null,winners:[]},o=[...si,...si,...si];for(let a=0;a<n;a++){let c={cash:30,shares:[0,0,0,0],loans:[0,0,0,0],shareCount:2,loanCount:0,score:null};for(let l=0;l<2;l++){let[h]=o.splice(Math.floor(Vc(r)*o.length),1);c.shares[h]++,r.stock[h]--}r.players.push(c)}return Eu(r),r.hint=Au(r),r}function Au(n){switch(n.phase){case"auction":return n.bid?"\u51FA\u4EF7\u8D85\u8FC7 "+n.bid+"\uFF0C\u6216\u9000\u51FA\u672C\u6B21\u7ADE\u4EF7":"\u7ADE\u9009\u8239\u957F\uFF0C\u6700\u4F4E\u51FA\u4EF7 1";case"buy":return"\u8239\u957F\u53EF\u6309\u5E02\u4EF7\u8D2D\u5165\u4E00\u80A1\uFF0C\u6700\u4F4E 5 \u5143";case"load":return"\u6307\u5B9A\u4E00\u79CD\u8D27\u7269\u7559\u5728\u5CB8\u4E0A\uFF0C\u4F59\u4E0B\u4E09\u79CD\u88C5\u8239";case"start":return"\u5206\u914D 9 \u6B65\uFF0C\u6BCF\u8239\u8D77\u70B9\u4E3A 0 \u81F3 5";case"contract":return"\u7B7E\u91D1 2 \u5143\uFF0C\u6D3E\u81EA\u5DF1\u7684\u8239\u5458\u968F\u8239\u5E73\u5B89\u8FDB\u6E2F\u624D\u6709\u5956\u91D1";case"place":return"\u7B2C "+(Math.floor(n.placement/n.count)+1)+" \u6B21\u6D3E\u5DE5\uFF0C\u9009\u62E9\u4E00\u4E2A\u7A7A\u4F4D\u6216\u8DF3\u8FC7";case"roll":return"\u8239\u957F\u63B7\u9AB0\uFF0C\u822A\u884C\u7B2C "+n.leg+" \u6BB5";case"board":return"\u6D77\u76D7\u53EF\u767B\u4E0A\u505C\u5728 13 \u7684\u8239\uFF0C\u6216\u7559\u5728\u6D77\u76D7\u8239";case"pilot":return"\u9886\u822A\u5458\u53EF\u79FB\u52A8 "+(n.pilotIndex+1)+" \u6B65\uFF0C\u505C\u5728 13 \u5373\u53EF\u8FDB\u6E2F";case"plunder":return"\u6D77\u76D7\u8239\u957F\u51B3\u5B9A"+is(n,n.lootQueue[0])+"\u8239\u7684\u53BB\u5411";case"pay":return"\u7ED3\u7B97\u85AA\u6C34\u3001\u5378\u8D27\u8D39\u3001\u4FEE\u7406\u8D39\u548C\u80A1\u4EF7";case"redeem":return"\u7EC8\u5C40\u8BA1\u5206\u524D\u53EF\u7528\u73B0\u91D1\u8D4E\u56DE\u62B5\u62BC\u80A1\u7968";case"end":return"\u9ED1\u5E02\u4EF7\u683C\u8FBE\u5230 30\uFF0C\u822A\u5B63\u7ED3\u675F"}}var vt=(n,e,t={})=>({id:n,label:e,...t});function Pp(n){let e=[],t=n.players[n.turn],i=(a,c,l)=>e.push(vt(a,c,{fee:l}));for(let[a,c]of n.boats.entries()){let{fees:l,pay:h,name:u}=lt[c.good];yn(c)&&c.crew.length<l.length&&i("boat:"+a,u+"\u8239 \xB7 \u5206 "+h,l[c.crew.length])}let s=(a,c,l,h,u)=>c.forEach(({fee:f,pay:p},_)=>{l[_]==null&&!n.boats.some(v=>v[h]===_)&&i(a+":"+_,u+" "+Xs(_)+" \xB7 \u8D5A "+(p+vn(n,h)),f)});s("dock",wi,n.dock,"dock","\u6E2F\u53E3"),s("repair",Vn,n.repair,"repair","\u4FEE\u8239");for(let[a,c]of n.pilots.entries())c==null&&i("pilot:"+a,"\u9886\u822A \xB1"+(a+1),Ep[a].fee);let r=n.pirates.indexOf(null);r!==-1&&i("pirate",r?"\u6D77\u76D7\u8239\u5C3E":"\u6D77\u76D7\u8239\u957F",Ap[r].fee);let o=e.length>0&&Math.min(...e.map(a=>a.fee))>Ws(t);for(let a of e)o&&(a.fee=Ws(t),a.stowaway=!0),a.label+=(o?" \xB7 \u76F2\u4EBA\u65C5\u5BA2":"")+"\u3000\u2212"+a.fee;return n.insurer==null&&i("insurance","\u4FDD\u9669\u516C\u53F8 \xB7 \u5148\u6536 10\uFF0C\u627F\u62C5\u4FEE\u7406\u8D39",-10),e.push(vt("skip","\u672C\u6B21\u4E0D\u6D3E\u5DE5")),e.filter(a=>a.fee==null||a.fee<=Ws(t))}function Ip(n){let e=[vt("skip","\u653E\u5F03\u9886\u822A")],t=i=>{let s=i.map((r,o)=>r?is(n,o)+(r>0?" +":" ")+r:"").filter(Boolean);e.push(vt("pilotMove:"+i.join(":"),s.join(" \xB7 "),{moves:i}))};for(let i=-2;i<=2;i++)for(let s=-2;s<=2;s++)for(let r=-2;r<=2;r++){let o=[i,s,r],a=en(o.map(Math.abs));!a||a>n.pilotIndex+1||o.every((c,l)=>!c||yn(n.boats[l])&&n.boats[l].pos+c>=0)&&t(o)}return e}function Lp(n,e){let t=[];switch(n.phase){case"auction":for(let i=n.bid+1;i<=Ws(e);i++)t.push(vt("bid:"+i,"\u51FA\u4EF7 "+i,{amount:i}));t.push(vt("pass","\u9000\u51FA\u7ADE\u4EF7"));break;case"buy":for(let i of si)n.stock[i]&&Ws(e)>=no(n,i)&&t.push(vt("buy:"+i,"\u4E70"+tn(i)+"\u80A1\u3000\u2212"+no(n,i)));t.push(vt("skip","\u4E0D\u4E70\u80A1\u7968"));break;case"load":return si.map(i=>vt("load:"+i,tn(i)+"\u7559\u5CB8"));case"start":for(let i=0;i<=5;i++)for(let s=0;s<=5;s++){let r=9-i-s;r<0||r>5||t.push(vt("start:"+i+":"+s+":"+r,[i,s,r].map((o,a)=>is(n,a)+" "+o).join(" \xB7 "),{positions:[i,s,r]}))}break;case"contract":e.cash>=qs&&n.boats.forEach((i,s)=>{let r=wp(n,s);t.push(vt("contract:"+s,Xs(s)+" "+tn(i.good)+" \xB7 \u22122 / +"+r,{boat:s,reward:r,fee:qs}))}),t.push(vt("skip","\u4E0D\u7B7E\u7EA6"));break;case"place":return Pp(n);case"roll":return[vt("roll","\u63B7\u9AB0\u822A\u884C")];case"board":n.boats.forEach((i,s)=>{!yn(i)||i.pos!==13||(i.crew.length<lt[i.good].fees.length?t.push(vt("board:"+s,"\u767B\u4E0A"+is(n,s)+"\u8239")):n.variant&&i.crew.forEach((r,o)=>{o!==i.protected&&t.push(vt("board:"+s+":"+o,"\u6324\u4E0B"+is(n,s)+"\u8239 "+pn(r)+"\u8239\u5458"))}))}),t.push(vt("skip","\u7559\u5728\u6D77\u76D7\u8239"));break;case"pilot":return Ip(n);case"plunder":return[vt("send:0","\u9001\u5165\u6E2F\u53E3"),vt("send:1","\u9001\u53BB\u4FEE\u8239")];case"pay":return[vt("pay","\u5206\u7EA2\u7ED3\u7B97")];case"redeem":return[vt("skip","\u7ED3\u675F\u8D4E\u56DE")]}return t}function Cu(n,e=n.turn){if(n.phase==="end"||e!==n.turn||!n.players[e]?.shares)return[];let t=n.players[e],i=Lp(n,t);for(let s of si)t.shares[s]&&n.phase!=="redeem"&&i.push(vt("mortgage:"+s,"\u62B5\u62BC"+tn(s)+"\u3000+12")),t.loans[s]&&t.cash>=15&&i.push(vt("redeem:"+s,"\u8D4E\u56DE"+tn(s)+"\u3000\u221215"));return i}function Hc(n,e){let t=structuredClone(n);delete t.rng;for(let[i,s]of t.players.entries())e!==i&&n.phase!=="end"&&(s.shares=null,s.loans=null);return t.actions=Cu(n,e??-1),t}function wu(n,e){n.shares[e]--,n.loans[e]++,n.cash+=12,n.shareCount--,n.loanCount++}function co(n,e,t){let i=n.players[e];if(t>i.cash){let r=[...si].sort((a,c)=>n.prices[a]-n.prices[c]),o=i.loanCount;for(let a of r)for(;t>i.cash&&i.shares[a]>0;)wu(i,a);o!==i.loanCount&&Yt(n,pn(e)+" \u81EA\u52A8\u62B5\u62BC "+(i.loanCount-o)+" \u80A1\u3002")}let s=Math.min(t,i.cash);return i.cash-=s,s<t&&Yt(n,"\u94F6\u884C\u4EE3\u4ED8 "+(t-s)+" \u5143\u4FEE\u7406\u8D39\u3002"),s}function Dp(n,e,t){e==="pass"?n.passed.push(n.turn):(n.bid=t,n.bidder=n.turn);do n.turn=(n.turn+1)%n.count;while(n.passed.includes(n.turn));n.passed.length===n.count-1&&(n.master=n.turn,co(n,n.master,n.bid),n.phase="buy",Yt(n,pn(n.master)+" \u6210\u4E3A\u8239\u957F\uFF0C\u652F\u4ED8 "+n.bid+" \u5143\u3002"))}function Up(n,e,t,i){if(e!=="skip"&&(co(n,n.turn,i.fee),e==="boat"?n.boats[t].crew.push(n.turn):e==="pirate"?n.pirates[n.pirates.indexOf(null)]=n.turn:e==="insurance"?n.insurer=n.turn:e==="pilot"?n.pilots[t]=n.turn:n[e][t]=n.turn,n.players[n.turn].workers--),n.placement++,n.turn=(n.turn+1)%n.count,n.placement===n.count*(zc(n)-3+n.leg)){if(n.leg===3)return Ru(n);n.turn=n.master,n.phase="roll"}}function io(n,e,t=!1){let i=t?"repair":"dock",s=n.boats.filter(r=>r[i]!=null).length;e[i]=s,t||(e.pos=13),Yt(n,tn(e.good)+"\u8239\u8FDB\u5165"+(t?"\u4FEE\u8239\u533A":"\u6E2F\u53E3")+Xs(s)+"\u3002")}function Ru(n){for(;n.pilotIndex<2;){let e=n.pilots[n.pilotIndex];if(e!=null&&n.boats.some(yn)){n.turn=e,n.phase="pilot";return}n.pilotIndex++}n.turn=n.master,n.phase="roll"}function Np(n,e){e.moves&&e.moves.forEach((t,i)=>{if(!t)return;let s=n.boats[i];s.pos+=t,s.pos>=13&&io(n,s)}),n.pilotIndex++,Ru(n)}function Pu(n){let e=n.boats.some(t=>yn(t)&&t.pos===13&&(n.variant||t.crew.length<lt[t.good].fees.length));if(n.boardQueue.length&&e)n.turn=n.pirates[n.boardQueue[0]],n.phase="board";else{let t=n.pirates.filter(i=>i!=null);n.pirates=[t[0]??null,t[1]??null],n.boardQueue=[],n.leg=3,n.turn=n.master,n.phase="place"}}function Fp(n,e,t,i){let s=n.boardQueue.shift();if(e==="board"){let r=n.boats[t];i!=null?(n.players[r.crew[i]].workers++,r.crew[i]=n.turn):r.crew.push(n.turn),s===0&&(r.protected=i??r.crew.length-1),n.pirates[s]=null,s===0&&n.pirates[1]!=null&&(n.pirates=[n.pirates[1],null],n.boardQueue=[0])}Pu(n)}function Iu(n){n.lootQueue.length?(n.turn=n.pirates[0],n.phase="plunder"):(n.turn=n.master,n.phase="pay")}function Op(n){let e=n.boats.map(i=>yn(i)?Math.floor(Vc(n)*6)+1:0);n.dice=e;let t=e.map((i,s)=>i?ro(n,s):0);for(let[i,s]of n.boats.entries())e[i]&&(s.pos+=e[i]+t[i],(s.pos>13||n.leg===3&&s.pos===13&&n.pirates[0]==null)&&io(n,s));if(n.leg===1)n.leg=2,n.turn=n.master,n.phase="place";else if(n.leg===2)n.boardQueue=[0,1].filter(i=>n.pirates[i]!=null),Pu(n);else{let i=n.pirates.filter(s=>s!=null);for(let[s,r]of n.boats.entries())if(yn(r))if(r.pos<13)io(n,r,!0);else{for(let a of r.crew)n.players[a].workers++;r.crew=[],r.looted=!0,n.lootQueue.push(s);let o=lt[r.good].pay/i.length;for(let a of i)n.players[a].cash+=o;Yt(n,tn(r.good)+"\u8239\u5728 13 \u906D\u52AB\uFF0C\u6D77\u76D7\u5404\u5F97 "+o+" \u5143\u3002")}Iu(n)}return e.map((i,s)=>is(n,s)+" "+(i||"\u5DF2\u9760\u5CB8")+(t[s]>0?"+1":t[s]<0?"\u22121":"")).join(" \xB7 ")}function kp(n){n.phase="end";let e=n.players.map(i=>(i.score=i.cash+en(i.shares.map((s,r)=>s*n.prices[r]))-15*i.loanCount,i.score)),t=Math.max(...e);n.winners=n.players.flatMap((i,s)=>i.score===t?[s]:[]),Yt(n,"\u822A\u5B63\u7ED3\u675F\uFF0C"+n.winners.map(pn).join("\u3001")+" \u83B7\u80DC\u3002")}function Bc(n){let e=n.redemption[0];if(e==null)return kp(n);n.phase="redeem",n.turn=e}function Bp(n){let e=n.players.map(o=>o.cash),t=0,i=[];for(let o of n.boats)if(o.dock!=null){if(!o.looted&&o.crew.length){let c=lt[o.good].pay/o.crew.length;for(let l of o.crew)n.players[l].cash+=c;Yt(n,tn(o.good)+"\u8239 \xB7 "+o.crew.map(pn).join("\u3001")+" \u6BCF\u540D\u8239\u5458\u9886 "+c+" \u5143\u3002")}let a=n.dock[o.dock];if(a!=null){let c=wi[o.dock].pay+vn(n,"dock");n.players[a].cash+=c,Yt(n,"\u6E2F\u53E3 "+Xs(o.dock)+" \xB7 "+pn(a)+" \u9886\u5378\u8D27\u8D39 "+c+" \u5143\u3002")}n.prices[o.good]=to[to.indexOf(n.prices[o.good])+1],i.push(tn(o.good)+" "+n.prices[o.good])}else{let a=n.repair[o.repair],c=Vn[o.repair].pay;if(t+=c,a!=null){let l=c+vn(n,"repair");n.players[a].cash+=l,Yt(n,"\u4FEE\u8239\u533A "+Xs(o.repair)+" \xB7 "+pn(a)+" \u9886\u4FEE\u7406\u8D39 "+l+" \u5143\u3002")}}n.advanced&&Rp(n),n.insurer!=null&&t&&(co(n,n.insurer,t),Yt(n,pn(n.insurer)+" \u4FDD\u9669\u7406\u8D54 "+t+" \u5143\u3002")),n.ledger=n.players.map((o,a)=>o.cash-e[a]);let s=n.ledger.map((o,a)=>pn(a)+(o>=0?" +":" ")+o).join(" \xB7 ");Yt(n,s);let r=i.length?"\u5165\u6E2F\u6DA8\u4EF7\u3000"+i.join(" \xB7 "):"\u65E0\u8239\u8FDB\u6E2F\uFF0C\u80A1\u4EF7\u4E0D\u53D8";if(n.prices.includes(30)){for(let o of n.players)o.workers=zc(n);for(let o of n.boats)o.crew=[],delete o.protected;for(let o of[n.dock,n.repair,n.pilots,n.pirates])o.fill(null);n.insurer=null,n.redemption=n.players.flatMap((o,a)=>o.loanCount&&o.cash>=15?[a]:[]),Bc(n)}else Eu(n);return{delta:s,result:r}}function Gc(n,e,t=n.turn){let i=typeof e=="string"?e:e?.id;if(typeof i!="string"||t!==n.turn||n.phase==="end")return!1;let s=Cu(n,t).find(d=>d.id===i);if(!s)return!1;let r=n.players[t],o=n.phase,a=n.round,c=n.leg,l=n.log.length,[h,...u]=i.split(":"),[f,p]=u.map(Number),_=s.label,v={};if(h==="mortgage")wu(r,f),_="\u62B5\u62BC\u4E00\u80A1\uFF0C\u83B7\u5F97 12 \u5143";else if(h==="redeem")r.cash-=15,r.loans[f]--,r.shares[f]++,r.shareCount++,r.loanCount--,_="\u82B1 15 \u5143\u8D4E\u56DE\u4E00\u80A1",o==="redeem"&&(!r.loanCount||r.cash<15)&&(n.redemption.shift(),Bc(n));else switch(o){case"auction":Dp(n,h,f);break;case"buy":h==="buy"&&(co(n,t,no(n,f)),n.stock[f]--,r.shares[f]++,r.shareCount++),n.phase="load";break;case"load":n.boats=si.filter(d=>d!==f).map(d=>({good:d,pos:0,crew:[],dock:null,repair:null,looted:!1})),n.phase="start";break;case"start":n.boats.forEach((d,A)=>d.pos=s.positions[A]),n.phase=n.advanced?"contract":"place";break;case"contract":h==="contract"&&(r.cash-=qs,n.contracts[t]={boat:f,good:n.boats[f].good,reward:s.reward}),n.turn=(n.turn+1)%n.count,n.turn===n.master&&(n.phase="place");break;case"place":Up(n,h,f,s);break;case"roll":_=Op(n),v={dice:n.dice};break;case"pilot":Np(n,s);break;case"board":Fp(n,h,f,p);break;case"plunder":{let d=n.boats[n.lootQueue.shift()];_=tn(d.good)+"\u8239"+s.label,io(n,d,!!f),Iu(n);break}case"pay":{let{delta:d,result:A}=Bp(n);_=A,v=n.advanced?{delta:d,contracts:n.lastContracts}:{delta:d};break}case"redeem":n.redemption.shift(),Bc(n);break}let m=h==="mortgage"||h==="redeem"||h==="skip"||o==="auction"?h:o;return n.seq++,n.event={type:m,seat:t,text:_,round:a,leg:c,...v},n.log.splice(l,0,pn(t)+" \xB7 "+_),n.log.length>100&&n.log.splice(0,n.log.length-100),n.hint=Au(n),!0}var Ys=[[0]];for(let n=1;n<=3;n++)Ys.push(Ys[n-1].flatMap(e=>[1,2,3,4,5,6].map(t=>e+t)));function eo(n,e,t=0){if(!yn(n))return+(n.dock!=null);let i=Ys[4-e];return i.filter(s=>s+n.pos+t>=13).length/i.length}function Su(n){let e=[1];for(let t of n)e=Array.from({length:e.length+1},(i,s)=>(e[s]||0)*(1-t)+(e[s-1]||0)*t);return e}function Lu(n,e,t=0){if(n.pirates[0]==null||!yn(e))return 0;let i=Ys[4-n.leg],s=ro(n,n.boats.indexOf(e));return i.filter(r=>e.pos+t+s+r===13).length/i.length}function zp(n,e,t,i){let[s,r]=e.id.split(":"),o=Number(r),a=n.players[n.turn],c=0;if(s==="insurance")for(let h=0;h<=3;h++)c-=i[h]*en(Vn.slice(0,3-h).map(u=>u.pay));else if(s==="dock")c=(wi[o].pay+vn(n,"dock"))*en(i.slice(o+1));else if(s==="repair")c=(Vn[o].pay+vn(n,"repair"))*en(i.slice(0,3-o));else if(s==="boat"){let h=n.boats[o],u=lt[h.good],f=h.crew.length,p=Math.min(u.fees.length,f+1+.5*(3-n.leg)),_=h.crew.filter(A=>A===n.turn).length,v=Math.min(u.fees.length,f+.5*(3-n.leg)),m=t[o]-Lu(n,h);c=m*u.pay*((_+1)/p-(_?_/v:0));let d=n.contracts?.[n.turn];!_&&d?.boat===o&&(c+=m*d.reward)}else s==="pilot"?c=en(n.boats.map((h,u)=>{let f=a.shares[h.good]*2+h.crew.filter(p=>p===n.turn).length*4;return yn(h)&&t[u]<1?f*.5*(o+1):0})):s==="pirate"&&(c=en(n.boats.map(h=>{if(!yn(h))return 0;let u=Ys[4-n.leg];return u.filter(p=>h.pos+p+ro(n,n.boats.indexOf(h))===13).length/u.length*lt[h.good].pay/(n.pirates[0]==null?1.3:2)})));let l=e.fee||0;return c-l-(l>a.cash?6:0)}function Vp(n){let e=n.players[n.turn],t=n.actions.filter(r=>!/^(redeem|mortgage):/.test(r.id)),i=r=>n.actions.find(o=>o.id===r);function s(r,o){let a,c=-1/0;for(let l of r){let h=o(l);h>c&&(c=h,a=l)}return a}if(n.phase==="redeem")return s(n.actions,r=>r.id==="skip"?-1:n.prices[+r.id.split(":")[1]]);if(n.phase==="auction"){let r=Math.min(e.cash-7,3+Math.max(...e.shares)+(n.round+n.turn)%3);return n.bid>=r?i("pass"):i("bid:"+(n.bid+1))??i("pass")}if(n.phase==="buy"){let r=t.filter(o=>o.id!=="skip"&&e.cash>=no(n,+o.id.split(":")[1])+5);return s(r,o=>{let a=+o.id.split(":")[1];return n.prices[a]*.36-e.shares[a]+n.stock[a]*.08})??i("skip")}if(n.phase==="load")return s(t,r=>{let o=+r.id.split(":")[1];return-e.shares[o]*20+(5-n.stock[o])*2+(n.prices[o]||0)*.1});if(n.phase==="start")return s(t,r=>en(n.boats.map((o,a)=>(e.shares[o.good]*9+lt[o.good].pay/22)*eo({...o,pos:r.positions[a]},1,Ri(n,a)))));if(n.phase==="contract")return s(t,r=>{if(r.id==="skip")return 0;let o=n.boats[r.boat],a=n.contracts.filter(l=>l?.boat===r.boat).length,c=lt[o.good].fees;return a>=c.length||e.cash<qs+c[a]?-1:eo(o,1,Ri(n,r.boat))*r.reward-qs-a*.45});if(n.phase==="place"){let r=n.boats.map((a,c)=>eo(a,n.leg,ro(n,c))),o=Su(r);return s(t,a=>zp(n,a,r,o))}if(n.phase==="board")return s(t,r=>{if(r.id==="skip")return 1;let[,o,a]=r.id.split(":"),c=n.boats[+o];if(a!=null&&c.crew[+a]===n.turn)return 0;let l=n.contracts?.[n.turn];return(l?.boat===+o&&!c.crew.includes(n.turn)?l.reward:0)+lt[c.good].pay/Math.min(lt[c.good].fees.length,c.crew.length+1)});if(n.phase==="pilot"){let r=n.pirates.filter(a=>a!=null),o=r.length?r.filter(a=>a===n.turn).length/r.length:0;return s(t,a=>{let c=0,l=n.boats.map((u,f)=>{let p=a.moves?.[f]??0,_=Lu(n,u,p),v=eo(u,3,p)-_,m=v+_*.5,d=lt[u.good].pay,A=u.crew.length?en(u.crew.map(L=>L===n.turn?1:-.25))/u.crew.length:0,T=n.prices[u.good];c+=m*e.shares[u.good]*(to[to.indexOf(T)+1]-T),c+=d*(v*A+_*o);let y=n.contracts?.[n.turn];return y?.boat===f&&u.crew.includes(n.turn)&&(c+=v*y.reward),m}),h=Su(l);for(let u=0;u<3;u++){n.dock[u]===n.turn&&(c+=(wi[u].pay+vn(n,"dock"))*en(h.slice(u+1)));let f=Vn[u].pay*en(h.slice(0,3-u));n.repair[u]===n.turn&&(c+=f+vn(n,"repair")*en(h.slice(0,3-u))),n.insurer===n.turn&&(c-=f)}return c})}if(n.phase==="plunder"){let r=n.boats[n.lootQueue[0]],o=n.boats.filter(h=>h.dock!=null).length,a=n.boats.filter(h=>h.repair!=null).length,c=e.shares[r.good]*6+(n.dock[o]===n.turn?wi[o].pay+vn(n,"dock"):0),l=1+(n.repair[a]===n.turn?Vn[a].pay+vn(n,"repair"):0)-(n.insurer===n.turn?Vn[a].pay:0);return i(c>=l?"send:0":"send:1")}return t[0]}function Du(n){return n.phase==="end"||!n.players[n.turn]?.shares?null:Vp(Hc(n,n.turn))}var lo=n=>globalThis.dreamLanguage?.t(n)??n,Uu=n=>e=>(globalThis.dreamLanguage?.protect(e?.seats),n(e));var Wc=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return Hp(e).buffer}};function Hp(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function Yc(n){return new Xc(n).unpack()}function $c(n){let e=new qc,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Xc=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},qc=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Wc,this._textEncoder=new TextEncoder}};var Fu=!0,Ou=!0;function ss(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Ln(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){$s("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let l=h=>{let u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[a,l])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function ku(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Fu=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Bu(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Ou=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function $s(){if(typeof window=="object"){if(Fu)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function rs(n,e){Ou&&console.warn(n+" is deprecated, please use "+e+" instead.")}function zu(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(ss(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(ss(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(ss(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=ss(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Nu(n){return Object.prototype.toString.call(n)==="[object Object]"}function Jc(n){return Nu(n)?Object.keys(n).reduce(function(e,t){let i=Nu(n[t]),s=i?Jc(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function Zc(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Zc(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{Zc(n,n.get(s),t)})}))}function jc(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&Zc(n,a,s)})}),s}var fo={};Kr(fo,{fixNegotiationNeeded:()=>il,shimAddTrackRemoveTrack:()=>nl,shimAddTrackRemoveTrackWithNative:()=>Hu,shimGetSendersWithDtmf:()=>el,shimGetUserMedia:()=>ho,shimMediaStream:()=>Kc,shimOnTrack:()=>Qc,shimPeerConnection:()=>uo,shimSenderReceiverGetStats:()=>tl});var Vu=$s;function ho(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(f,p){return f?f+p.charAt(0).toUpperCase()+p.slice(1):p==="deviceId"?"sourceId":p};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[u("min",l)]=h.ideal,c.optional.push(f),f={},f[u("max",l)]=h.ideal,c.optional.push(f)):(f[u("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,l)]=h[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,f){u in h&&!(f in h)&&(h[f]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(_=>_.kind==="videoinput");let p=f.find(_=>u.some(v=>_.label.toLowerCase().includes(v)));return!p&&f.length&&u.includes("back")&&(p=f[f.length-1]),p&&(a.video.deviceId=l.exact?{exact:p.deviceId}:{ideal:p.deviceId}),a.video=i(a.video),Vu("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return Vu("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Kc(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Qc(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ln(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function el(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function tl(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>jc(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Ln(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>jc(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Hu(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function nl(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Hu(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(p=>p.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new n.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}i.apply(this,[h])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(v=>v===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(v=>v.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let _=this._streams[u.id];if(_)_.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let v=new n.MediaStream([h]);this._streams[u.id]=v,this._reverseStreams[v.id]=u,this.addStream(v)}return this.getSenders().find(v=>v.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let p=l._reverseStreams[f],_=l._streams[p.id];u=u.replace(new RegExp(_.id,"g"),p.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let p=l._reverseStreams[f],_=l._streams[p.id];u=u.replace(new RegExp(p.id,"g"),_.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=n.RTCPeerConnection.prototype[l],u={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[_=>{let v=r(this,_);f[0].apply(null,[v])},_=>{f[1]&&f[1].apply(null,_)},arguments[2]]):h.apply(this,arguments).then(_=>r(this,_))}};n.RTCPeerConnection.prototype[l]=u[l]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(p=>{this._streams[p].getTracks().find(v=>h.track===v)&&(f=this._streams[p])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function uo(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function il(n,e){e.version>102||Ln(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var go={};Kr(go,{shimAddTransceiver:()=>hl,shimCreateAnswer:()=>dl,shimCreateOffer:()=>fl,shimGetDisplayMedia:()=>Gu,shimGetParameters:()=>ul,shimGetStats:()=>rl,shimGetUserMedia:()=>po,shimOnTrack:()=>sl,shimPeerConnection:()=>mo,shimRTCDataChannel:()=>ll,shimReceiverGetStats:()=>al,shimRemoveStream:()=>cl,shimSenderGetStats:()=>ol});function po(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){rs("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Gu(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function sl(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function mo(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function rl(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function ol(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function al(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Ln(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function cl(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){rs("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function ll(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function hl(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function ul(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function fl(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function dl(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var _o={};Kr(_o,{shimAudioContext:()=>bl,shimCallbacksAPI:()=>gl,shimConstraints:()=>Wu,shimCreateOfferLegacy:()=>yl,shimGetUserMedia:()=>_l,shimLocalStreamsAPI:()=>pl,shimRTCIceServerUrls:()=>xl,shimRemoteStreamsAPI:()=>ml,shimTrackEventTransceiver:()=>vl});function pl(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function ml(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function gl(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f},e.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f};let a=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function _l(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(Wu(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function Wu(n){return n&&n.video!==void 0?Object.assign({},n,{video:Jc(n.video)}):n}function xl(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(rs("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function vl(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function yl(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function bl(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Tl={};Kr(Tl,{removeExtmapAllowMixed:()=>yo,shimAddIceCandidateNullOrEmpty:()=>Ks,shimConnectionState:()=>vo,shimMaxMessageSize:()=>Js,shimParameterlessSetLocalDescription:()=>Qs,shimRTCIceCandidate:()=>Zs,shimRTCIceCandidateRelayProtocol:()=>xo,shimSendThrowTypeError:()=>js});var os=bu(Sl());function Zs(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=os.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Ln(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function xo(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Ln(n,"icecandidate",e=>{if(e.candidate){let t=os.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Js(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=os.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=os.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=os.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=s(c),h=r(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return o.apply(this,arguments)}}function js(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},Ln(n,"datachannel",s=>(t(s.channel,s.target),s))}function vo(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function yo(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Ks(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Qs(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var Gp=bu(Sl());function Xu({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=$s,i=zu(n),s={browserDetails:i,commonShim:Tl,extractVersion:ss,disableLog:ku,disableWarnings:Bu,sdp:Gp};switch(i.browser){case"chrome":if(!fo||!uo||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=fo,Ks(n,i),Qs(n,i),ho(n,i),Kc(n,i),uo(n,i),Qc(n,i),nl(n,i),el(n,i),tl(n,i),il(n,i),Zs(n,i),xo(n,i),vo(n,i),Js(n,i),js(n,i),yo(n,i);break;case"firefox":if(!go||!mo||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=go,Ks(n,i),Qs(n,i),po(n,i),mo(n,i),rl(n,i),sl(n,i),cl(n,i),ol(n,i),al(n,i),ll(n,i),hl(n,i),ul(n,i),fl(n,i),dl(n,i),Zs(n,i),vo(n,i),Js(n,i),js(n,i);break;case"safari":if(!_o||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=_o,Ks(n,i),Qs(n,i),xl(n,i),yl(n,i),gl(n,i),pl(n,i),ml(n,i),vl(n,i),_l(n,i),bl(n,i),Zs(n,i),xo(n,i),Js(n,i),js(n,i),yo(n,i);break;default:t("Unsupported browser!");break}return s}var Wp=Xu({window:typeof window>"u"?void 0:window}),El=Wp;function Ii(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var Mo=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),o=a,r++}return this._dataCount++,t}}};function Xp(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var Al=El.default||El,er=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Al.browserDetails.browser}getVersion(){return Al.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Al.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},qp=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Yu=()=>Math.random().toString(36).slice(2),qu={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Cl=class extends Mo{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=qu,this.browser=er.getBrowser(),this.browserVersion=er.getVersion(),this.pack=$c,this.unpack=Yc,this.supports=(function(){let t={browser:er.isBrowserSupported(),webRTC:er.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(qu),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!er.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=qp,this.randomToken=Yu}},Pt=new Cl,Yp="PeerJS: ";var wl=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[Yp,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Ee=new wl,Nl={},$p=Object.prototype.hasOwnProperty,Gt="~";function nr(){}Object.create&&(nr.prototype=Object.create(null),new nr().__proto__||(Gt=!1));function Zp(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function $u(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new Zp(t,i||n,s),o=Gt?Gt+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function bo(n,e){--n._eventsCount===0?n._events=new nr:delete n._events[e]}function Ut(){this._events=new nr,this._eventsCount=0}Ut.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)$p.call(t,i)&&e.push(Gt?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Ut.prototype.listeners=function(e){var t=Gt?Gt+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};Ut.prototype.listenerCount=function(e){var t=Gt?Gt+e:e,i=this._events[t];return i?i.fn?1:i.length:0};Ut.prototype.emit=function(e,t,i,s,r,o){var a=Gt?Gt+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var f=c.length,p;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,i);break;case 4:c[u].fn.call(c[u].context,t,i,s);break;default:if(!h)for(p=1,h=new Array(l-1);p<l;p++)h[p-1]=arguments[p];c[u].fn.apply(c[u].context,h)}}return!0};Ut.prototype.on=function(e,t,i){return $u(this,e,t,i,!1)};Ut.prototype.once=function(e,t,i){return $u(this,e,t,i,!0)};Ut.prototype.removeListener=function(e,t,i,s){var r=Gt?Gt+e:e;if(!this._events[r])return this;if(!t)return bo(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&bo(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:bo(this,r)}return this};Ut.prototype.removeAllListeners=function(e){var t;return e?(t=Gt?Gt+e:e,this._events[t]&&bo(this,t)):(this._events=new nr,this._eventsCount=0),this};Ut.prototype.off=Ut.prototype.removeListener;Ut.prototype.addListener=Ut.prototype.on;Ut.prefixed=Gt;Ut.EventEmitter=Ut;Nl=Ut;var Li={};Ii(Li,"ConnectionType",()=>oi);Ii(Li,"PeerErrorType",()=>bt);Ii(Li,"BaseConnectionErrorType",()=>Rl);Ii(Li,"DataConnectionErrorType",()=>Fl);Ii(Li,"SerializationType",()=>Ro);Ii(Li,"SocketEventType",()=>ri);Ii(Li,"ServerMessageType",()=>Dt);var oi=(function(n){return n.Data="data",n.Media="media",n})({}),bt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Rl=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Fl=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),Ro=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),ri=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),Dt=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Zu="1.5.5",Pl=class extends Nl.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Zu),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Ee.log("Server message received:",r)}catch{Ee.log("Invalid server message",s.data);return}this.emit(ri.Message,r)},this._socket.onclose=s=>{this._disconnected||(Ee.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ri.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ee.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ee.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:Dt.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(ri.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},So=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===oi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ee.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Ee.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ee.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:Dt.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ee.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Rl.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ee.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Rl.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ee.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ee.log("Listening for data channel"),e.ondatachannel=o=>{Ee.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},Ee.log("Listening for remote stream"),e.ontrack=o=>{Ee.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,i);if(c.type===oi.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ee.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Ee.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ee.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===oi.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:Dt.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(bt.WebRTC,s),Ee.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(bt.WebRTC,i),Ee.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Ee.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ee.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:Dt.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(bt.WebRTC,s),Ee.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(bt.WebRTC,i),Ee.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;Ee.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),Ee.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(bt.WebRTC,o),Ee.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ee.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ee.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(bt.WebRTC,t),Ee.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ee.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ee.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Ee.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},To=class extends Nl.EventEmitter{emitError(e,t){Ee.error("Error:",t),this.emit("error",new Il(`${e}`,t))}},Il=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},Eo=class extends To{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},Ao=class n extends Eo{static#e=this.ID_PREFIX="mc_";get type(){return oi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Pt.randomToken(),this._negotiator=new So(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ee.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ee.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ee.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case Dt.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case Dt.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Ee.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ee.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},Ll=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Zu),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ee.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Pt.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Pt.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ee.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Co=class n extends Eo{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return oi.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+Yu(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new So(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ee.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ee.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ee.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Fl.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case Dt.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Dt.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ee.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},ir=class extends Co{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Co.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ee.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},tr=class extends ir{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new Mo,this.serialization=Ro.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Yc(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=Xp(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=$c(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ee.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},Dl=class extends ir{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Ro.None}},Ul=class extends ir{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Pt.chunkedMTU){this.emitError(Fl.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=Ro.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var wo=class n extends To{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:Dl,json:Ul,binary:tr,"binary-utf8":tr,default:tr},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Pt.CLOUD_HOST,port:Pt.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Pt.randomToken(),config:Pt.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Pt.CLOUD_HOST?this._options.secure=Pt.isSecure():this._options.host==Pt.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ee.setLogFunction(this._options.logFunction),Ee.logLevel=this._options.debug||0,this._api=new Ll(t),this._socket=this._createServerConnection(),!Pt.supports.audioVideo&&!Pt.supports.data){this._delayedAbort(bt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Pt.validateId(i)){this._delayedAbort(bt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(bt.ServerError,s))}_createServerConnection(){let e=new Pl(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(ri.Message,t=>{this._handleMessage(t)}),e.on(ri.Error,t=>{this._abort(bt.SocketError,t)}),e.on(ri.Disconnected,()=>{this.disconnected||(this.emitError(bt.Network,"Lost connection to server."),this.disconnect())}),e.on(ri.Close,()=>{this.disconnected||this._abort(bt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case Dt.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Dt.Error:this._abort(bt.ServerError,i.msg);break;case Dt.IdTaken:this._abort(bt.UnavailableID,`ID "${this.id}" is taken`);break;case Dt.InvalidKey:this._abort(bt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Dt.Leave:Ee.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case Dt.Expire:this.emitError(bt.PeerUnavailable,`Could not connect to peer ${s}`);break;case Dt.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),Ee.warn(`Offer received for existing Connection ID:${r}`)),i.type===oi.Media){let c=new Ao(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(i.type===oi.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Ee.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!i){Ee.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):Ee.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ee.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(bt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Ee.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(bt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ee.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new Ao(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){Ee.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ee.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ee.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ee.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ee.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ee.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(bt.ServerError,t))}};var Ju=["\u963F\u5C9A","\u7C73\u6D1B","\u5C0F\u590F","\u4E54\u4F0A","\u8BFA\u62C9","\u91CC\u5965"];function Po(n,e=0){return String(n??"").replace(/[^\p{L}\p{N}_-]/gu,"").slice(0,8)||"\u6D77\u5546"+(e+1)}function Ol(n,e,t={}){if(!Number.isInteger(e)||e<3||e>5)throw Error("\u65E0\u6548\u4EBA\u6570");return{limit:e,options:t,seats:[{name:Po(n),online:!0}],version:0,game:null}}function ju(n,e,t){if(typeof e!="string"||!/^[a-f0-9]{32}$/.test(e))return-1;let i=n.seats.findIndex(s=>s.token===e);if(i<0){if(n.game||(i=n.seats.findIndex(s=>!s.online),i<0&&(i=n.seats.length),i>=n.limit))return-1;n.seats[i]={token:e,name:Po(t,i)}}return n.seats[i].online=!0,i}function kl(n){n.game||(n.seats=Array.from({length:n.limit},(e,t)=>n.seats[t]?.online?n.seats[t]:{name:Ju[t],ai:!0}),n.game=ao({...n.options,count:n.limit}),n.version++)}function Ku(n,e){let t=n.seats[e];!n.game||n.game.phase==="end"||!e||!t||t.online||t.ai||(n.seats[e]={name:Ju[e],ai:!0})}function sr(n,e){let{limit:t,version:i}=n;return{seat:e,limit:t,revision:i,advanced:!!n.options.advanced,options:{first:n.options.first,variant:!!n.options.variant,advanced:!!n.options.advanced},seats:n.seats.map(s=>({name:s.name,online:!!s.online,ai:!!s.ai})),game:n.game?Hc(n.game,e):null}}function Io(n,e,t){let i=n.game;return!i||i.phase==="end"||!n.seats[e]?.online||t?.revision!==n.version||!Gc(i,t.action,e)?!1:(n.version++,!0)}function Bl(n){let e=n.game;return!e||e.phase==="end"||!n.seats[e.turn]?.ai||!Gc(e,Du(e),e.turn)?!1:(n.version++,!0)}var zl=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),rr=()=>location.hash.match(/^#room=([a-f0-9]{32})$/)?.[1];function Vl(n,e){try{let t="manila.harbour.1."+n;if(e===null)sessionStorage.removeItem(t);else if(e)sessionStorage.setItem(t,JSON.stringify(e));else return JSON.parse(sessionStorage.getItem(t))}catch{}}var Lo=()=>rr()&&Vl(rr()),Jp=["localhost","127.0.0.1"].includes(location.hostname)&&new URLSearchParams(location.search).get("signal")==="local",jp={...Pt.defaultConfig,iceServers:Pt.defaultConfig.iceServers.map(n=>Array.isArray(n.urls)?{...n,urls:n.urls.flatMap(e=>e.startsWith("turn:")?[e,e+"?transport=tcp"]:[e])}:n)},Kp=Jp?{host:location.hostname,port:9100,path:"/signal",secure:!1,config:{iceServers:[{urls:"turn:127.0.0.1:3499?transport=tcp",username:"test",credential:"local"}]}}:{config:jp};function Qu({name:n,limit:e,restore:t,first:i=0,variant:s=!1,advanced:r=!1},o,a){let c=Uu(o),l=e?zl():rr(),h="manila1-"+l,u=e?Ol(n,e,{first:i,variant:s,advanced:r}):t?.room,f=t?.token??zl();if(u)for(let C of u.seats.slice(1))C.online=!1;history.replaceState(null,"","#room="+l);let p=()=>Vl(l,u?{room:u}:{token:f,name:n});p();let _,v,m=!1,d,A,T,y=0,L=new Map;function R(C,I){C?.open&&C.send(JSON.stringify(I))}function w(C,I){let N=Date.now(),F=setInterval(()=>{m||Date.now()-N>22e3?(clearInterval(F),C.close()):C.open&&C.send("ping")},4500);C.on("close",()=>clearInterval(F)),C.on("data",B=>{if(m||typeof B!="string"||B.length>15e4)return;if(N=Date.now(),B==="ping"){C.open&&C.send("pong");return}if(B==="pong")return;let O;try{O=JSON.parse(B,(X,j)=>{if(typeof j=="string"&&/[<>&"']/.test(j))throw Error("Invalid text");return j})}catch{return}O&&typeof O=="object"&&I(O)})}function E(){if(m)return;p();for(let[I,N]of L)R(N,sr(u,I));c(structuredClone(sr(u,0))),clearTimeout(T);let C=u.game;C&&C.phase!=="end"&&u.seats[C.turn].ai&&(T=setTimeout(()=>{Bl(u)&&E()},ef(C)))}function x(C){let I=-1,N=setTimeout(()=>{I<0&&C.close()},15e3);w(C,B=>{if(B.leave){C.close();return}if(I<0){if(I=ju(u,B.token,B.name),B.leave){C.close();return}if(I<0){R(C,{rejected:!0}),setTimeout(()=>C.close(),600);return}clearTimeout(N);let O=L.get(I);L.set(I,C),O?.close(),E()}else L.get(I)===C&&(Io(u,I,B)?E():R(C,sr(u,I)))});function F(){clearTimeout(N),!(L.get(I)!==C||m)&&(L.delete(I),u.seats[I].online=!1,_&&E())}C.on("close",F),C.on("error",F)}function g(){clearTimeout(A),clearTimeout(d),clearTimeout(T);let C=_;if(_=v=null,u){for(let I of L.keys())u.seats[I].online=!1;L.clear()}C?.destroy()}function M(){if(!(m||d)){if(clearTimeout(A),y++>=4){a("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u548C\u623F\u4E3B\u9875\u9762\u540E\u91CD\u8BD5\u3002",!0);return}a("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8FDE\u2026"),d=setTimeout(()=>{d=null,P()},2200)}}function P(){if(g(),m)return;let C=_=new wo(u?h:"dg-guest-"+zl(),Kp);A=setTimeout(M,18e3),C.on("open",()=>{if(m||_!==C)return;if(u){clearTimeout(A),y=0,E();return}let I=v=C.connect(h,{reliable:!0});I.on("open",()=>R(I,{token:f,name:Po(n)})),w(I,N=>{if(I===v&&!(N.seats&&!Array.isArray(N.seats))){if(N.rejected){m=!0,g(),a("\u623F\u95F4\u5DF2\u6EE1\u6216\u5BF9\u5C40\u5DF2\u7ECF\u5F00\u59CB\u3002\u8BF7\u8054\u7CFB\u623F\u4E3B\u91CD\u65B0\u9080\u8BF7\u3002",!0);return}clearTimeout(A),y=0,c(N)}}),I.on("close",()=>{v===I&&M()}),I.on("error",()=>{v===I&&M()})}),C.on("connection",I=>{u&&_===C?x(I):I.close()}),C.on("disconnected",()=>{_===C&&!m&&setTimeout(()=>{_===C&&!C.destroyed&&C.disconnected&&C.reconnect()},2500)}),C.on("error",I=>{_!==C||m||u&&(I.type==="webrtc"||I.type==="peer-unavailable")||!u&&v?.open&&I.type==="network"||M()})}return a(u?"\u6B63\u5728\u521B\u5EFA\u623F\u95F4\u2026":"\u6B63\u5728\u8FDE\u63A5\u623F\u4E3B\u2026"),window.addEventListener("pagehide",()=>{R(v,{leave:!0}),m=!0,g()}),window.addEventListener("pageshow",C=>{C.persisted&&location.reload()}),P(),{host:!!u,link:location.href,start(){u&&(kl(u),E())},replace(C){u&&(Ku(u,C),E())},move(C){u?(Io(u,0,C),E()):v?.open?R(v,C):M()},close(){R(v,{leave:!0}),m=!0,clearTimeout(T),g(),u&&Vl(l,null)}}}function ef(n){return n.event?.type==="roll"?1850:n.event?.type==="pay"?2100:820}function tf({name:n,limit:e,humans:t=1,first:i=0,variant:s=!1,advanced:r=!1},o){let a=Ol(n,e,{first:i,variant:s,advanced:r});for(let f=1;f<Math.min(e,t);f++)a.seats.push({name:"\u73A9\u5BB6"+(f+1),online:!0});kl(a);let c,l=!1,h=0;function u(){if(l)return;clearTimeout(c);let f=a.game,p=f.phase!=="end"&&a.seats[f.turn]?.ai;!p&&f.phase!=="end"&&(h=f.turn);let _=sr(a,p&&t>1?-1:h);o({..._,seat:h}),p&&(c=setTimeout(()=>{Bl(a)&&u()},ef(f)))}return queueMicrotask(u),{host:!0,link:"",start:u,replace(){},move(f){!l&&Io(a,h,f)&&u()},close(){l=!0,clearTimeout(c)}}}var Mf=0,yh=1,Sf=2;var Ur=1,Tf=2,Nn=3,Zn=0,Wt=1,_n=2,jn=0,ki=1,bh=2,Mh=3,Sh=4,Ef=5,mi=100,Af=101,Cf=102,wf=103,Rf=104,Pf=200,If=201,Lf=202,Df=203,Ko=204,Qo=205,Uf=206,Nf=207,Ff=208,Of=209,kf=210,Bf=211,zf=212,Vf=213,Hf=214,Sa=0,Ta=1,Ea=2,Bi=3,Aa=4,Ca=5,wa=6,Ra=7,Pa=0,Gf=1,Wf=2,Kn=0,Xf=1,qf=2,Yf=3,$f=4,Zf=5,Jf=6,jf=7;var Th=300,Xi=301,qi=302,Ia=303,La=304,Nr=306,ea=1e3,pi=1001,ta=1002,gn=1003,Kf=1004;var Fr=1005;var En=1006,Da=1007;var bi=1008;var Cn=1009,Eh=1010,Ah=1011,Cs=1012,Ua=1013,Mi=1014,Fn=1015,ws=1016,Na=1017,Fa=1018,Rs=1020,Ch=35902,wh=35899,Rh=1021,Ph=1022,xn=1023,ys=1026,Ps=1027,Ih=1028,Oa=1029,Lh=1030,ka=1031;var Ba=1033,Or=33776,kr=33777,Br=33778,zr=33779,za=35840,Va=35841,Ha=35842,Ga=35843,Wa=36196,Xa=37492,qa=37496,Ya=37808,$a=37809,Za=37810,Ja=37811,ja=37812,Ka=37813,Qa=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,cc=36494,lc=36495,hc=36283,uc=36284,fc=36285,dc=36286;var ur=2300,na=2301,jo=2302,fh=2400,dh=2401,ph=2402;var Qf=3200,ed=3201;var Dh=0,td=1,Qn="",rn="srgb",zi="srgb-linear",fr="linear",nt="srgb";var Oi=7680;var mh=519,nd=512,id=513,sd=514,Uh=515,rd=516,od=517,ad=518,cd=519,gh=35044;var Nh="300 es",Tn=2e3,dr=2001;var Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hl=Math.PI/180,ia=180/Math.PI;function Vr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function Qp(n,e){return(n%e+e)%e}function Gl(n,e,t){return(1-t)*n+t*e}function or(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var $e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],p=r[o+1],_=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=_,e[t+3]=v;return}if(u!==v||c!==f||l!==p||h!==_){let m=1-a,d=c*f+l*p+h*_+u*v,A=d>=0?1:-1,T=1-d*d;if(T>Number.EPSILON){let L=Math.sqrt(T),R=Math.atan2(L,d*A);m=Math.sin(m*R)/L,a=Math.sin(a*R)/L}let y=a*A;if(c=c*m+f*y,l=l*m+p*y,h=h*m+_*y,u=u*m+v*y,m===1-a){let L=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=L,l*=L,h*=L,u*=L}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return e[t]=a*_+h*u+c*p-l*f,e[t+1]=c*_+h*f+l*u-a*p,e[t+2]=l*_+h*p+a*f-c*u,e[t+3]=h*_-a*u-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),u=a(r/2),f=c(i/2),p=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*_,this._y=l*p*u-f*h*_,this._z=l*h*_+f*p*u,this._w=l*h*u-f*p*_;break;case"YXZ":this._x=f*h*u+l*p*_,this._y=l*p*u-f*h*_,this._z=l*h*_-f*p*u,this._w=l*h*u+f*p*_;break;case"ZXY":this._x=f*h*u-l*p*_,this._y=l*p*u+f*h*_,this._z=l*h*_+f*p*u,this._w=l*h*u-f*p*_;break;case"ZYX":this._x=f*h*u-l*p*_,this._y=l*p*u+f*h*_,this._z=l*h*_-f*p*u,this._w=l*h*u+f*p*_;break;case"YZX":this._x=f*h*u+l*p*_,this._y=l*p*u+f*h*_,this._z=l*h*_-f*p*u,this._w=l*h*u-f*p*_;break;case"XZY":this._x=f*h*u-l*p*_,this._y=l*p*u-f*h*_,this._z=l*h*_+f*p*u,this._w=l*h*u+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*i),h=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wl.copy(this).projectOnVector(e),this.sub(Wl)}reflect(e){return this.sub(Wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new H,nf=new An,He=class n{constructor(e,t,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l)}set(e,t,i,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],p=i[5],_=i[8],v=s[0],m=s[3],d=s[6],A=s[1],T=s[4],y=s[7],L=s[2],R=s[5],w=s[8];return r[0]=o*v+a*A+c*L,r[3]=o*m+a*T+c*R,r[6]=o*d+a*y+c*w,r[1]=l*v+h*A+u*L,r[4]=l*m+h*T+u*R,r[7]=l*d+h*y+u*w,r[2]=f*v+p*A+_*L,r[5]=f*m+p*T+_*R,r[8]=f*d+p*y+_*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,_=t*u+i*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(a*i-s*o)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Xl.makeScale(e,t)),this}rotate(e){return this.premultiply(Xl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new He;function Fh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ld(){let n=pr("canvas");return n.style.display="block",n}var sf={};function bs(n){n in sf||(sf[n]=!0,console.warn(n))}function hd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var rf=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function em(){let n={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===nt&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===nt&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return bs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return bs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zi]:{primaries:e,whitePoint:i,transfer:fr,toXYZ:rf,fromXYZ:of,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:i,transfer:nt,toXYZ:rf,fromXYZ:of,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var Ke=em();function $n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var as,sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{as===void 0&&(as=pr("canvas")),as.width=e.width,as.height=e.height;let s=as.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=as}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($n(t[i]/255)*255):t[i]=$n(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tm=0,Ms=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ql(s[o].image)):r.push(ql(s[o]))}else r=ql(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nm=0,Yl=new H,an=class n extends Jn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=pi,s=pi,r=En,o=bi,a=xn,c=Cn,l=n.DEFAULT_ANISOTROPY,h=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Vr(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ea:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ea:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Th;an.DEFAULT_ANISOTROPY=1;var ft=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],_=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,y=(p+1)/2,L=(d+1)/2,R=(h+f)/4,w=(u+v)/4,E=(_+m)/4;return T>y&&T>L?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=R/i,r=w/i):y>L?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=R/s,r=E/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=w/r,s=E/r),this.set(i,s,r,t),this}let A=Math.sqrt((m-_)*(m-_)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(m-_)/A,this.y=(u-v)/A,this.z=(f-h)/A,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends Jn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new an(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ra{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},mr=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oa=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Do.copy(i.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),Uo.subVectors(this.max,ar),cs.subVectors(e.a,ar),ls.subVectors(e.b,ar),hs.subVectors(e.c,ar),ai.subVectors(ls,cs),ci.subVectors(hs,ls),Di.subVectors(cs,hs);let t=[0,-ai.z,ai.y,0,-ci.z,ci.y,0,-Di.z,Di.y,ai.z,0,-ai.x,ci.z,0,-ci.x,Di.z,0,-Di.x,-ai.y,ai.x,0,-ci.y,ci.x,0,-Di.y,Di.x,0];return!$l(t,cs,ls,hs,Uo)||(t=[1,0,0,0,1,0,0,0,1],!$l(t,cs,ls,hs,Uo))?!1:(No.crossVectors(ai,ci),t=[No.x,No.y,No.z],$l(t,cs,ls,hs,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new H,new H,new H,new H,new H,new H,new H,new H],bn=new H,Do=new gi,cs=new H,ls=new H,hs=new H,ai=new H,ci=new H,Di=new H,ar=new H,Uo=new H,No=new H,Ui=new H;function $l(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ui.fromArray(n,r);let a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),c=e.dot(Ui),l=t.dot(Ui),h=i.dot(Ui);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var im=new gi,cr=new H,Zl=new H,Ss=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):im.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);let t=cr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(cr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(Zl)),this.expandByPoint(cr.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gn=new H,Jl=new H,Fo=new H,li=new H,jl=new H,Oo=new H,Kl=new H,aa=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Jl.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),li.copy(this.origin).sub(Jl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=li.dot(this.direction),c=-li.dot(Fo),l=li.lengthSq(),h=Math.abs(1-o*o),u,f,p,_;if(h>0)if(u=o*c-a,f=o*a-c,_=r*h,u>=0)if(f>=-_)if(f<=_){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-_?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=_?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jl).addScaledVector(Fo,f),p}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);let i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,i,s,r){jl.subVectors(t,e),Oo.subVectors(i,e),Kl.crossVectors(jl,Oo);let o=this.direction.dot(Kl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,e);let c=a*this.direction.dot(Oo.crossVectors(li,Oo));if(c<0)return null;let l=a*this.direction.dot(jl.cross(li));if(l<0||c+l>o)return null;let h=-a*li.dot(Kl);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class n{constructor(e,t,i,s,r,o,a,c,l,h,u,f,p,_,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,l,h,u,f,p,_,v,m)}set(e,t,i,s,r,o,a,c,l,h,u,f,p,_,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=_,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/us.setFromMatrixColumn(e,0).length(),r=1/us.setFromMatrixColumn(e,1).length(),o=1/us.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,_=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+_*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=_+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,p=c*u,_=l*h,v=l*u;t[0]=f+v*a,t[4]=_*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-_,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,p=c*u,_=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,p=o*u,_=a*h,v=a*u;t[0]=c*h,t[4]=_*l-p,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=p*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,_=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=_*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+_,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,p=o*l,_=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=p*u-_,t[2]=_*u-p,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sm,e,rm)}lookAt(e,t,i){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),hi.crossVectors(i,nn),hi.lengthSq()===0&&(Math.abs(i.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),hi.crossVectors(i,nn)),hi.normalize(),ko.crossVectors(nn,hi),s[0]=hi.x,s[4]=ko.x,s[8]=nn.x,s[1]=hi.y,s[5]=ko.y,s[9]=nn.y,s[2]=hi.z,s[6]=ko.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],p=i[13],_=i[2],v=i[6],m=i[10],d=i[14],A=i[3],T=i[7],y=i[11],L=i[15],R=s[0],w=s[4],E=s[8],x=s[12],g=s[1],M=s[5],P=s[9],C=s[13],I=s[2],N=s[6],F=s[10],B=s[14],O=s[3],X=s[7],j=s[11],ee=s[15];return r[0]=o*R+a*g+c*I+l*O,r[4]=o*w+a*M+c*N+l*X,r[8]=o*E+a*P+c*F+l*j,r[12]=o*x+a*C+c*B+l*ee,r[1]=h*R+u*g+f*I+p*O,r[5]=h*w+u*M+f*N+p*X,r[9]=h*E+u*P+f*F+p*j,r[13]=h*x+u*C+f*B+p*ee,r[2]=_*R+v*g+m*I+d*O,r[6]=_*w+v*M+m*N+d*X,r[10]=_*E+v*P+m*F+d*j,r[14]=_*x+v*C+m*B+d*ee,r[3]=A*R+T*g+y*I+L*O,r[7]=A*w+T*M+y*N+L*X,r[11]=A*E+T*P+y*F+L*j,r[15]=A*x+T*C+y*B+L*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],p=e[14],_=e[3],v=e[7],m=e[11],d=e[15];return _*(+r*c*u-s*l*u-r*a*f+i*l*f+s*a*p-i*c*p)+v*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+t*l*u-t*a*p-r*o*u+i*o*p+r*a*h-i*l*h)+d*(-s*a*h-t*c*u+t*a*f+s*o*u-i*o*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],p=e[11],_=e[12],v=e[13],m=e[14],d=e[15],A=u*m*l-v*f*l+v*c*p-a*m*p-u*c*d+a*f*d,T=_*f*l-h*m*l-_*c*p+o*m*p+h*c*d-o*f*d,y=h*v*l-_*u*l+_*a*p-o*v*p-h*a*d+o*u*d,L=_*u*c-h*v*c-_*a*f+o*v*f+h*a*m-o*u*m,R=t*A+i*T+s*y+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/R;return e[0]=A*w,e[1]=(v*f*r-u*m*r-v*s*p+i*m*p+u*s*d-i*f*d)*w,e[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*d+i*c*d)*w,e[3]=(u*c*r-a*f*r-u*s*l+i*f*l+a*s*p-i*c*p)*w,e[4]=T*w,e[5]=(h*m*r-_*f*r+_*s*p-t*m*p-h*s*d+t*f*d)*w,e[6]=(_*c*r-o*m*r-_*s*l+t*m*l+o*s*d-t*c*d)*w,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*p+t*c*p)*w,e[8]=y*w,e[9]=(_*u*r-h*v*r-_*i*p+t*v*p+h*i*d-t*u*d)*w,e[10]=(o*v*r-_*a*r+_*i*l-t*v*l-o*i*d+t*a*d)*w,e[11]=(h*a*r-o*u*r-h*i*l+t*u*l+o*i*p-t*a*p)*w,e[12]=L*w,e[13]=(h*v*s-_*u*s+_*i*f-t*v*f-h*i*m+t*u*m)*w,e[14]=(_*a*s-o*v*s-_*i*c+t*v*c+o*i*m-t*a*m)*w,e[15]=(o*u*s-h*a*s+h*i*c-t*u*c-o*i*f+t*a*f)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,_=r*u,v=o*h,m=o*u,d=a*u,A=c*l,T=c*h,y=c*u,L=i.x,R=i.y,w=i.z;return s[0]=(1-(v+d))*L,s[1]=(p+y)*L,s[2]=(_-T)*L,s[3]=0,s[4]=(p-y)*R,s[5]=(1-(f+d))*R,s[6]=(m+A)*R,s[7]=0,s[8]=(_+T)*w,s[9]=(m-A)*w,s[10]=(1-(f+v))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),a=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Mn.copy(this);let l=1/r,h=1/o,u=1/a;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Tn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),_,v;if(c)_=r/(o-r),v=o*r/(o-r);else if(a===Tn)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===dr)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Tn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),_,v;if(c)_=1/(o-r),v=o/(o-r);else if(a===Tn)_=-2/(o-r),v=-(o+r)/(o-r);else if(a===dr)_=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},us=new H,Mn=new gt,sm=new H(0,0,0),rm=new H(1,1,1),hi=new H,ko=new H,nn=new H,af=new gt,cf=new An,cn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(af,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cf.setFromEuler(this),this.setFromQuaternion(cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},om=0,lf=new H,fs=new An,Wn=new gt,Bo=new H,lr=new H,am=new H,cm=new An,hf=new H(1,0,0),uf=new H(0,1,0),ff=new H(0,0,1),df={type:"added"},lm={type:"removed"},ds={type:"childadded",child:null},Ql={type:"childremoved",child:null},Ot=class n extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new cn,i=new An,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new He}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(hf,e)}rotateY(e){return this.rotateOnAxis(uf,e)}rotateZ(e){return this.rotateOnAxis(ff,e)}translateOnAxis(e,t){return lf.copy(e).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hf,e)}translateY(e){return this.translateOnAxis(uf,e)}translateZ(e){return this.translateOnAxis(ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bo.copy(e):Bo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(lr,Bo,this.up):Wn.lookAt(Bo,lr,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(Wn),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(df),ds.child=e,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lm),Ql.child=e,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(df),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,cm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ot.DEFAULT_UP=new H(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new H,Xn=new H,eh=new H,qn=new H,ps=new H,ms=new H,pf=new H,th=new H,nh=new H,ih=new H,sh=new ft,rh=new ft,oh=new ft,di=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Sn.subVectors(e,t),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Sn.subVectors(s,t),Xn.subVectors(i,t),eh.subVectors(e,t);let o=Sn.dot(Sn),a=Sn.dot(Xn),c=Sn.dot(eh),l=Xn.dot(Xn),h=Xn.dot(eh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,_=(o*h-a*c)*f;return r.set(1-p-_,_,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(o,qn.y),c.addScaledVector(a,qn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return sh.setScalar(0),rh.setScalar(0),oh.setScalar(0),sh.fromBufferAttribute(e,t),rh.fromBufferAttribute(e,i),oh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sh,r.x),o.addScaledVector(rh,r.y),o.addScaledVector(oh,r.z),o}static isFrontFacing(e,t,i,s){return Sn.subVectors(i,t),Xn.subVectors(e,t),Sn.cross(Xn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Sn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;ps.subVectors(s,i),ms.subVectors(r,i),th.subVectors(e,i);let c=ps.dot(th),l=ms.dot(th);if(c<=0&&l<=0)return t.copy(i);nh.subVectors(e,s);let h=ps.dot(nh),u=ms.dot(nh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(ps,o);ih.subVectors(e,r);let p=ps.dot(ih),_=ms.dot(ih);if(_>=0&&p<=_)return t.copy(r);let v=p*l-c*_;if(v<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(i).addScaledVector(ms,a);let m=h*_-p*u;if(m<=0&&u-h>=0&&p-_>=0)return pf.subVectors(r,s),a=(u-h)/(u-h+(p-_)),t.copy(s).addScaledVector(pf,a);let d=1/(m+v+f);return o=v*d,a=f*d,t.copy(i).addScaledVector(ps,o).addScaledVector(ms,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},zo={h:0,s:0,l:0};function ah(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ke.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ke.workingColorSpace){if(e=Qp(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=ah(o,r,e+1/3),this.g=ah(o,r,e),this.b=ah(o,r,e-1/3)}return Ke.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let i=ud[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Ke.workingToColorSpace(Ft.copy(this),e),Math.round(Je(Ft.r*255,0,255))*65536+Math.round(Je(Ft.g*255,0,255))*256+Math.round(Je(Ft.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.workingToColorSpace(Ft.copy(this),t);let i=Ft.r,s=Ft.g,r=Ft.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ke.workingColorSpace){return Ke.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=rn){Ke.workingToColorSpace(Ft.copy(this),e);let t=Ft.r,i=Ft.g,s=Ft.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(zo);let i=Gl(ui.h,zo.h,t),s=Gl(ui.s,zo.s,t),r=Gl(ui.l,zo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new Xe;Xe.NAMES=ud;var hm=0,_i=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=ki,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=Qo,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ko&&(i.blendSrc=this.blendSrc),this.blendDst!==Qo&&(i.blendDst=this.blendDst),this.blendEquation!==mi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_r=class extends _i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new H,Vo=new $e,um=0,on=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gh,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Vo.fromBufferAttribute(this,t),Vo.applyMatrix3(e),this.setXY(t,Vo.x,Vo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=or(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=or(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=or(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=or(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=or(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gh&&(e.usage=this.usage),e}};var xr=class extends on{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var vr=class extends on{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var et=class extends on{constructor(e,t,i){super(new Float32Array(e),t,i)}},fm=0,mn=new gt,ch=new Ot,gs=new H,sn=new gi,hr=new gi,wt=new H,kt=class n extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fh(e)?vr:xr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,i){return mn.makeTranslation(e,t,i),this.applyMatrix4(mn),this}scale(e,t,i){return mn.makeScale(e,t,i),this.applyMatrix4(mn),this}lookAt(e){return ch.lookAt(e),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];hr.setFromBufferAttribute(a),this.morphTargetsRelative?(wt.addVectors(sn.min,hr.min),sn.expandByPoint(wt),wt.addVectors(sn.max,hr.max),sn.expandByPoint(wt)):(sn.expandByPoint(hr.min),sn.expandByPoint(hr.max))}sn.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)wt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(wt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)wt.fromBufferAttribute(a,l),c&&(gs.fromBufferAttribute(e,l),wt.add(gs)),s=Math.max(s,i.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<i.count;E++)a[E]=new H,c[E]=new H;let l=new H,h=new H,u=new H,f=new $e,p=new $e,_=new $e,v=new H,m=new H;function d(E,x,g){l.fromBufferAttribute(i,E),h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,g),f.fromBufferAttribute(r,E),p.fromBufferAttribute(r,x),_.fromBufferAttribute(r,g),h.sub(l),u.sub(l),p.sub(f),_.sub(f);let M=1/(p.x*_.y-_.x*p.y);isFinite(M)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(M),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(M),a[E].add(v),a[x].add(v),a[g].add(v),c[E].add(m),c[x].add(m),c[g].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let E=0,x=A.length;E<x;++E){let g=A[E],M=g.start,P=g.count;for(let C=M,I=M+P;C<I;C+=3)d(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let T=new H,y=new H,L=new H,R=new H;function w(E){L.fromBufferAttribute(s,E),R.copy(L);let x=a[E];T.copy(x),T.sub(L.multiplyScalar(L.dot(x))).normalize(),y.crossVectors(R,x);let M=y.dot(c[E])<0?-1:1;o.setXYZW(E,T.x,T.y,T.z,M)}for(let E=0,x=A.length;E<x;++E){let g=A[E],M=g.start,P=g.count;for(let C=M,I=M+P;C<I;C+=3)w(e.getX(C+0)),w(e.getX(C+1)),w(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(e)for(let f=0,p=e.count;f<p;f+=3){let _=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,_=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*h;for(let d=0;d<h;d++)f[_++]=l[p++]}return new on(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=e(f,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mf=new gt,Ni=new aa,Ho=new Ss,gf=new H,Go=new H,Wo=new H,Xo=new H,lh=new H,qo=new H,_f=new H,Yo=new H,Bt=class extends Ot{constructor(e=new kt,t=new _r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){qo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(lh.fromBufferAttribute(u,e),o?qo.addScaledVector(lh,h):qo.addScaledVector(lh.sub(t),h))}t.add(qo)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ho.copy(i.boundingSphere),Ho.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(Ho.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Ho,gf)===null||Ni.origin.distanceToSquared(gf)>(e.far-e.near)**2))&&(mf.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(mf),!(i.boundingBox!==null&&Ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){let m=f[_],d=o[m.materialIndex],A=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,L=T;y<L;y+=3){let R=a.getX(y),w=a.getX(y+1),E=a.getX(y+2);s=$o(this,d,e,i,l,h,u,R,w,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=_,d=v;m<d;m+=3){let A=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);s=$o(this,o,e,i,l,h,u,A,T,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){let m=f[_],d=o[m.materialIndex],A=Math.max(m.start,p.start),T=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=A,L=T;y<L;y+=3){let R=y,w=y+1,E=y+2;s=$o(this,d,e,i,l,h,u,R,w,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=_,d=v;m<d;m+=3){let A=m,T=m+1,y=m+2;s=$o(this,o,e,i,l,h,u,A,T,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function dm(n,e,t,i,s,r,o,a){let c;if(e.side===Wt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===Zn,a),c===null)return null;Yo.copy(a),Yo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Yo);return l<t.near||l>t.far?null:{distance:l,point:Yo.clone(),object:n}}function $o(n,e,t,i,s,r,o,a,c,l){n.getVertexPosition(a,Go),n.getVertexPosition(c,Wo),n.getVertexPosition(l,Xo);let h=dm(n,e,t,i,Go,Wo,Xo,_f);if(h){let u=new H;di.getBarycoord(_f,Go,Wo,Xo,u),s&&(h.uv=di.getInterpolatedAttribute(s,a,c,l,u,new $e)),r&&(h.uv1=di.getInterpolatedAttribute(r,a,c,l,u,new $e)),o&&(h.normal=di.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new H,materialIndex:0};di.getNormal(Go,Wo,Xo,f.normal),h.face=f,h.barycoord=u}return h}var xi=class n extends kt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;_("z","y","x",-1,-1,i,t,e,o,r,0),_("z","y","x",1,-1,i,t,-e,o,r,1),_("x","z","y",1,1,e,i,t,s,o,2),_("x","z","y",1,-1,e,i,-t,s,o,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function _(v,m,d,A,T,y,L,R,w,E,x){let g=y/w,M=L/E,P=y/2,C=L/2,I=R/2,N=w+1,F=E+1,B=0,O=0,X=new H;for(let j=0;j<F;j++){let ee=j*M-C;for(let _e=0;_e<N;_e++){let se=_e*g-P;X[v]=se*A,X[m]=ee*T,X[d]=I,l.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[d]=R>0?1:-1,h.push(X.x,X.y,X.z),u.push(_e/w),u.push(1-j/E),B+=1}}for(let j=0;j<E;j++)for(let ee=0;ee<w;ee++){let _e=f+ee+N*j,se=f+ee+N*(j+1),ce=f+(ee+1)+N*(j+1),fe=f+(ee+1)+N*j;c.push(_e,se,fe),c.push(se,ce,fe),O+=6}a.addGroup(p,O,x),p+=O,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yi(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function zt(n){let e={};for(let t=0;t<n.length;t++){let i=Yi(n[t]);for(let s in i)e[s]=i[s]}return e}function pm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Oh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}var fd={clone:Yi,merge:zt},mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends _i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},yr=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new H,xf=new $e,vf=new $e,Zt=class extends yr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,xf,vf),t.subVectors(vf,xf)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hl*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_s=-90,xs=1,ca=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(_s,xs,e,t);s.layers=this.layers,this.add(s);let r=new Zt(_s,xs,e,t);r.layers=this.layers,this.add(r);let o=new Zt(_s,xs,e,t);o.layers=this.layers,this.add(o);let a=new Zt(_s,xs,e,t);a.layers=this.layers,this.add(a);let c=new Zt(_s,xs,e,t);c.layers=this.layers,this.add(c);let l=new Zt(_s,xs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},br=class extends an{constructor(e=[],t=Xi,i,s,r,o,a,c,l,h){super(e,t,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},la=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new br(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new xi(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Yi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:jn});r.uniforms.tEquirect.value=t;let o=new Bt(s,r),a=t.minFilter;return t.minFilter===bi&&(t.minFilter=En),new ca(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},Yn=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},_m={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,_=.005;l.inputState.pinching&&f>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_m)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Yn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Mr=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var hh=new H,xm=new H,vm=new He,Dn=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=hh.subVectors(i,t).cross(xm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(hh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||vm.getNormalMatrix(e),s=this.coplanarPoint(hh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new Ss,ym=new $e(.5,.5),Zo=new H,Es=class{constructor(e=new Dn,t=new Dn,i=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Tn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],p=r[7],_=r[8],v=r[9],m=r[10],d=r[11],A=r[12],T=r[13],y=r[14],L=r[15];if(s[0].setComponents(l-o,p-h,d-_,L-A).normalize(),s[1].setComponents(l+o,p+h,d+_,L+A).normalize(),s[2].setComponents(l+a,p+u,d+v,L+T).normalize(),s[3].setComponents(l-a,p-u,d-v,L-T).normalize(),i)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,p-f,d-m,L-y).normalize();else if(s[4].setComponents(l-c,p-f,d-m,L-y).normalize(),t===Tn)s[5].setComponents(l+c,p+f,d+m,L+y).normalize();else if(t===dr)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);let t=ym.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Zo.x=s.normal.x>0?e.max.x:e.min.x,Zo.y=s.normal.y>0?e.max.y:e.min.y,Zo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Sr=class extends an{constructor(e,t,i=Mi,s,r,o,a=gn,c=gn,l,h=ys,u=1){if(h!==ys&&h!==Ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Tr=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Er=class n extends kt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new H,h=new $e;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=i+u/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vi=class n extends kt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],_=0,v=[],m=i/2,d=0;A(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(f,3)),this.setAttribute("uv",new et(p,2));function A(){let y=new H,L=new H,R=0,w=(t-e)/i;for(let E=0;E<=r;E++){let x=[],g=E/r,M=g*(t-e)+e;for(let P=0;P<=s;P++){let C=P/s,I=C*c+a,N=Math.sin(I),F=Math.cos(I);L.x=M*N,L.y=-g*i+m,L.z=M*F,u.push(L.x,L.y,L.z),y.set(N,w,F).normalize(),f.push(y.x,y.y,y.z),p.push(C,1-g),x.push(_++)}v.push(x)}for(let E=0;E<s;E++)for(let x=0;x<r;x++){let g=v[x][E],M=v[x+1][E],P=v[x+1][E+1],C=v[x][E+1];(e>0||x!==0)&&(h.push(g,M,C),R+=3),(t>0||x!==r-1)&&(h.push(M,P,C),R+=3)}l.addGroup(d,R,0),d+=R}function T(y){let L=_,R=new $e,w=new H,E=0,x=y===!0?e:t,g=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*g,0),f.push(0,g,0),p.push(.5,.5),_++;let M=_;for(let P=0;P<=s;P++){let I=P/s*c+a,N=Math.cos(I),F=Math.sin(I);w.x=x*F,w.y=m*g,w.z=x*N,u.push(w.x,w.y,w.z),f.push(0,g,0),R.x=N*.5+.5,R.y=F*.5*g+.5,p.push(R.x,R.y),_++}for(let P=0;P<s;P++){let C=L+P,I=M+P;y===!0?h.push(I,I+1,C):h.push(I+1,I,C),E+=3}l.addGroup(d,E,y===!0?1:2),d+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ar=class n extends Vi{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ha=class n extends kt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new et(r,3)),this.setAttribute("normal",new et(r.slice(),3)),this.setAttribute("uv",new et(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let T=new H,y=new H,L=new H;for(let R=0;R<t.length;R+=3)p(t[R+0],T),p(t[R+1],y),p(t[R+2],L),c(T,y,L,A)}function c(A,T,y,L){let R=L+1,w=[];for(let E=0;E<=R;E++){w[E]=[];let x=A.clone().lerp(y,E/R),g=T.clone().lerp(y,E/R),M=R-E;for(let P=0;P<=M;P++)P===0&&E===R?w[E][P]=x:w[E][P]=x.clone().lerp(g,P/M)}for(let E=0;E<R;E++)for(let x=0;x<2*(R-E)-1;x++){let g=Math.floor(x/2);x%2===0?(f(w[E][g+1]),f(w[E+1][g]),f(w[E][g])):(f(w[E][g+1]),f(w[E+1][g+1]),f(w[E+1][g]))}}function l(A){let T=new H;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(A),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function h(){let A=new H;for(let T=0;T<r.length;T+=3){A.x=r[T+0],A.y=r[T+1],A.z=r[T+2];let y=m(A)/2/Math.PI+.5,L=d(A)/Math.PI+.5;o.push(y,1-L)}_(),u()}function u(){for(let A=0;A<o.length;A+=6){let T=o[A+0],y=o[A+2],L=o[A+4],R=Math.max(T,y,L),w=Math.min(T,y,L);R>.9&&w<.1&&(T<.2&&(o[A+0]+=1),y<.2&&(o[A+2]+=1),L<.2&&(o[A+4]+=1))}}function f(A){r.push(A.x,A.y,A.z)}function p(A,T){let y=A*3;T.x=e[y+0],T.y=e[y+1],T.z=e[y+2]}function _(){let A=new H,T=new H,y=new H,L=new H,R=new $e,w=new $e,E=new $e;for(let x=0,g=0;x<r.length;x+=9,g+=6){A.set(r[x+0],r[x+1],r[x+2]),T.set(r[x+3],r[x+4],r[x+5]),y.set(r[x+6],r[x+7],r[x+8]),R.set(o[g+0],o[g+1]),w.set(o[g+2],o[g+3]),E.set(o[g+4],o[g+5]),L.copy(A).add(T).add(y).divideScalar(3);let M=m(L);v(R,g+0,A,M),v(w,g+2,T,M),v(E,g+4,y,M)}}function v(A,T,y,L){L<0&&A.x===1&&(o[T]=A.x-1),y.x===0&&y.z===0&&(o[T]=L/2/Math.PI+.5)}function m(A){return Math.atan2(A.z,-A.x)}function d(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Cr=class n extends ha{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Hi=class n extends kt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,p=[],_=[],v=[],m=[];for(let d=0;d<h;d++){let A=d*f-o;for(let T=0;T<l;T++){let y=T*u-r;_.push(y,-A,0),v.push(0,0,1),m.push(T/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let A=0;A<a;A++){let T=A+l*d,y=A+l*(d+1),L=A+1+l*(d+1),R=A+1+l*d;p.push(T,y,R),p.push(y,L,R)}this.setIndex(p),this.setAttribute("position",new et(_,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var wr=class n extends kt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,f=new H,p=[],_=[],v=[],m=[];for(let d=0;d<=i;d++){let A=[],T=d/i,y=0;d===0&&o===0?y=.5/t:d===i&&c===Math.PI&&(y=-.5/t);for(let L=0;L<=t;L++){let R=L/t;u.x=-e*Math.cos(s+R*r)*Math.sin(o+T*a),u.y=e*Math.cos(o+T*a),u.z=e*Math.sin(s+R*r)*Math.sin(o+T*a),_.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(R+y,1-T),A.push(l++)}h.push(A)}for(let d=0;d<i;d++)for(let A=0;A<t;A++){let T=h[d][A+1],y=h[d][A],L=h[d+1][A],R=h[d+1][A+1];(d!==0||o>0)&&p.push(T,y,R),(d!==i-1||c<Math.PI)&&p.push(y,L,R)}this.setIndex(p),this.setAttribute("position",new et(_,3)),this.setAttribute("normal",new et(v,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var As=class n extends kt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new H,u=new H,f=new H;for(let p=0;p<=i;p++)for(let _=0;_<=s;_++){let v=_/s*r,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(_/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let _=1;_<=s;_++){let v=(s+1)*p+_-1,m=(s+1)*(p-1)+_-1,d=(s+1)*(p-1)+_,A=(s+1)*p+_;o.push(v,m,A),o.push(m,d,A)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Rr=class extends _i{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xe(16777215),this.specular=new Xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dh,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Pa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ua=class extends _i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fa=class extends _i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jo(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function bm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Gi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},da=class extends Gi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dh:r=e,a=2*t-i;break;case ph:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case dh:o=e,c=2*i-t;break;case ph:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,_=(i-t)/(s-t),v=_*_,m=v*_,d=-f*m+2*f*v-f*_,A=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*_+1,T=(-1-p)*m+(1.5+p)*v+.5*_,y=p*m-p*v;for(let L=0;L!==a;++L)r[L]=d*o[h+L]+A*o[l+L]+T*o[c+L]+y*o[u+L];return r}},pa=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},ma=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jo(t,this.TimeBufferType),this.values=Jo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Jo(e.times,Array),values:Jo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new da(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case na:t=this.InterpolantFactoryMethodLinear;break;case jo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return na;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&bm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jo,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*i,f=u-i,p=u+i;for(let _=0;_!==i;++_){let v=t[u+_];if(v!==t[f+_]||v!==t[p+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=na;var vi=class extends hn{constructor(e,t,i){super(e,t,i)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=ur;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ga=class extends hn{constructor(e,t,i,s){super(e,t,i,s)}};ga.prototype.ValueTypeName="color";var _a=class extends hn{constructor(e,t,i,s){super(e,t,i,s)}};_a.prototype.ValueTypeName="number";var xa=class extends Gi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)An.slerpFlat(r,0,o,l-a,o,l,c);return r}},Pr=class extends hn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends hn{constructor(e,t,i){super(e,t,i)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=ur;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends hn{constructor(e,t,i,s){super(e,t,i,s)}};va.prototype.ValueTypeName="vector";var ya=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],_=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},dd=new ya,ba=class{constructor(e){this.manager=e!==void 0?e:dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Lr=class extends Ir{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},uh=new gt,yf=new H,bf=new H,_h=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),bf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bf),t.updateMatrixWorld(),uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(uh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Wi=class extends yr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xh=class extends _h{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new xh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ma=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var kh="\\[\\]\\.:\\/",Mm=new RegExp("["+kh+"]","g"),Bh="[^"+kh+"]",Sm="[^"+kh.replace("\\.","")+"]",Tm=/((?:WC+[\/:])*)/.source.replace("WC",Bh),Em=/(WCOD+)?/.source.replace("WCOD",Sm),Am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bh),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bh),wm=new RegExp("^"+Tm+Em+Am+Cm+"$"),Rm=["material","materials","bones","map"],vh=class{constructor(e,t,i){let s=i||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(e){let t=wm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Rm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=vh;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ny=new Float32Array(1);function zh(n,e,t,i){let s=Pm(i);switch(t){case Rh:return n*e;case Ih:return n*e/s.components*s.byteLength;case Oa:return n*e/s.components*s.byteLength;case Lh:return n*e*2/s.components*s.byteLength;case ka:return n*e*2/s.components*s.byteLength;case Ph:return n*e*3/s.components*s.byteLength;case xn:return n*e*4/s.components*s.byteLength;case Ba:return n*e*4/s.components*s.byteLength;case Or:case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Br:case zr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Va:case Ga:return Math.max(n,16)*Math.max(e,8)/4;case za:case Ha:return Math.max(n,8)*Math.max(e,8)/2;case Wa:case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Za:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ac:case cc:case lc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case hc:case uc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fc:case dc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pm(n){switch(n){case Cn:case Eh:return{byteLength:1,components:1};case Cs:case Ah:case ws:return{byteLength:2,components:1};case Na:case Fa:return{byteLength:2,components:4};case Mi:case Ua:case Fn:return{byteLength:4,components:1};case Ch:case wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Od(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Lm(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,_)=>p.start-_.start);let f=0;for(let p=1;p<u.length;p++){let _=u[f],v=u[p];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let v=u[p];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ym=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,n0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,i0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,s0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,r0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l0="gl_FragColor = linearToOutputTexel( gl_FragColor );",h0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,d0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,g0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,b0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,E0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,A0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,I0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,L0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,D0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,H0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_g=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Bg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Vg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Yg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Qg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,e_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,t_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,i_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,a_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,h_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,u_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ye={alphahash_fragment:Dm,alphahash_pars_fragment:Um,alphamap_fragment:Nm,alphamap_pars_fragment:Fm,alphatest_fragment:Om,alphatest_pars_fragment:km,aomap_fragment:Bm,aomap_pars_fragment:zm,batching_pars_vertex:Vm,batching_vertex:Hm,begin_vertex:Gm,beginnormal_vertex:Wm,bsdfs:Xm,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:$m,clipping_planes_pars_fragment:Zm,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:jm,color_fragment:Km,color_pars_fragment:Qm,color_pars_vertex:e0,color_vertex:t0,common:n0,cube_uv_reflection_fragment:i0,defaultnormal_vertex:s0,displacementmap_pars_vertex:r0,displacementmap_vertex:o0,emissivemap_fragment:a0,emissivemap_pars_fragment:c0,colorspace_fragment:l0,colorspace_pars_fragment:h0,envmap_fragment:u0,envmap_common_pars_fragment:f0,envmap_pars_fragment:d0,envmap_pars_vertex:p0,envmap_physical_pars_fragment:E0,envmap_vertex:m0,fog_vertex:g0,fog_pars_vertex:_0,fog_fragment:x0,fog_pars_fragment:v0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:b0,lights_lambert_fragment:M0,lights_lambert_pars_fragment:S0,lights_pars_begin:T0,lights_toon_fragment:A0,lights_toon_pars_fragment:C0,lights_phong_fragment:w0,lights_phong_pars_fragment:R0,lights_physical_fragment:P0,lights_physical_pars_fragment:I0,lights_fragment_begin:L0,lights_fragment_maps:D0,lights_fragment_end:U0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:F0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:k0,map_fragment:B0,map_pars_fragment:z0,map_particle_fragment:V0,map_particle_pars_fragment:H0,metalnessmap_fragment:G0,metalnessmap_pars_fragment:W0,morphinstance_vertex:X0,morphcolor_vertex:q0,morphnormal_vertex:Y0,morphtarget_pars_vertex:$0,morphtarget_vertex:Z0,normal_fragment_begin:J0,normal_fragment_maps:j0,normal_pars_fragment:K0,normal_pars_vertex:Q0,normal_vertex:eg,normalmap_pars_fragment:tg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:og,packing:ag,premultiplied_alpha_fragment:cg,project_vertex:lg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:fg,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:_g,skinbase_vertex:xg,skinning_pars_vertex:vg,skinning_vertex:yg,skinnormal_vertex:bg,specularmap_fragment:Mg,specularmap_pars_fragment:Sg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Eg,transmission_fragment:Ag,transmission_pars_fragment:Cg,uv_pars_fragment:wg,uv_pars_vertex:Rg,uv_vertex:Pg,worldpos_vertex:Ig,background_vert:Lg,background_frag:Dg,backgroundCube_vert:Ug,backgroundCube_frag:Ng,cube_vert:Fg,cube_frag:Og,depth_vert:kg,depth_frag:Bg,distanceRGBA_vert:zg,distanceRGBA_frag:Vg,equirect_vert:Hg,equirect_frag:Gg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:$g,meshlambert_frag:Zg,meshmatcap_vert:Jg,meshmatcap_frag:jg,meshnormal_vert:Kg,meshnormal_frag:Qg,meshphong_vert:e_,meshphong_frag:t_,meshphysical_vert:n_,meshphysical_frag:i_,meshtoon_vert:s_,meshtoon_frag:r_,points_vert:o_,points_frag:a_,shadow_vert:c_,shadow_frag:l_,sprite_vert:h_,sprite_frag:u_},pe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},On={basic:{uniforms:zt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:zt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:zt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:zt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:zt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:zt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:zt([pe.points,pe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:zt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:zt([pe.common,pe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:zt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:zt([pe.sprite,pe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:zt([pe.common,pe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:zt([pe.lights,pe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};On.physical={uniforms:zt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var pc={r:0,b:0,g:0},$i=new cn,f_=new gt;function d_(n,e,t,i,s,r,o){let a=new Xe(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function _(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?t:e).get(y)),y}function v(T){let y=!1,L=_(T);L===null?d(a,c):L&&L.isColor&&(d(L,1),y=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(T,y){let L=_(y);L&&(L.isCubeTexture||L.mapping===Nr)?(h===void 0&&(h=new Bt(new xi(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Yi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$i.copy(y.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler($i)),h.material.toneMapped=Ke.getTransfer(L.colorSpace)!==nt,(u!==L||f!==L.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=L,f=L.version,p=n.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new Bt(new Hi(2,2),new ln({name:"BackgroundMaterial",uniforms:Yi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(L.colorSpace)!==nt,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(u!==L||f!==L.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=L,f=L.version,p=n.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function d(T,y){T.getRGB(pc,Oh(n)),i.buffers.color.setClear(pc.r,pc.g,pc.b,y,o)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,y=1){a.set(T),c=y,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,d(a,c)},render:v,addToRenderList:m,dispose:A}}function p_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(g,M,P,C,I){let N=!1,F=u(C,P,M);r!==F&&(r=F,l(r.object)),N=p(g,C,P,I),N&&_(g,C,P,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(g,M,P,C),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(g){return n.bindVertexArray(g)}function h(g){return n.deleteVertexArray(g)}function u(g,M,P){let C=P.wireframe===!0,I=i[g.id];I===void 0&&(I={},i[g.id]=I);let N=I[M.id];N===void 0&&(N={},I[M.id]=N);let F=N[C];return F===void 0&&(F=f(c()),N[C]=F),F}function f(g){let M=[],P=[],C=[];for(let I=0;I<t;I++)M[I]=0,P[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:P,attributeDivisors:C,object:g,attributes:{},index:null}}function p(g,M,P,C){let I=r.attributes,N=M.attributes,F=0,B=P.getAttributes();for(let O in B)if(B[O].location>=0){let j=I[O],ee=N[O];if(ee===void 0&&(O==="instanceMatrix"&&g.instanceMatrix&&(ee=g.instanceMatrix),O==="instanceColor"&&g.instanceColor&&(ee=g.instanceColor)),j===void 0||j.attribute!==ee||ee&&j.data!==ee.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function _(g,M,P,C){let I={},N=M.attributes,F=0,B=P.getAttributes();for(let O in B)if(B[O].location>=0){let j=N[O];j===void 0&&(O==="instanceMatrix"&&g.instanceMatrix&&(j=g.instanceMatrix),O==="instanceColor"&&g.instanceColor&&(j=g.instanceColor));let ee={};ee.attribute=j,j&&j.data&&(ee.data=j.data),I[O]=ee,F++}r.attributes=I,r.attributesNum=F,r.index=C}function v(){let g=r.newAttributes;for(let M=0,P=g.length;M<P;M++)g[M]=0}function m(g){d(g,0)}function d(g,M){let P=r.newAttributes,C=r.enabledAttributes,I=r.attributeDivisors;P[g]=1,C[g]===0&&(n.enableVertexAttribArray(g),C[g]=1),I[g]!==M&&(n.vertexAttribDivisor(g,M),I[g]=M)}function A(){let g=r.newAttributes,M=r.enabledAttributes;for(let P=0,C=M.length;P<C;P++)M[P]!==g[P]&&(n.disableVertexAttribArray(P),M[P]=0)}function T(g,M,P,C,I,N,F){F===!0?n.vertexAttribIPointer(g,M,P,I,N):n.vertexAttribPointer(g,M,P,C,I,N)}function y(g,M,P,C){v();let I=C.attributes,N=P.getAttributes(),F=M.defaultAttributeValues;for(let B in N){let O=N[B];if(O.location>=0){let X=I[B];if(X===void 0&&(B==="instanceMatrix"&&g.instanceMatrix&&(X=g.instanceMatrix),B==="instanceColor"&&g.instanceColor&&(X=g.instanceColor)),X!==void 0){let j=X.normalized,ee=X.itemSize,_e=e.get(X);if(_e===void 0)continue;let se=_e.buffer,ce=_e.type,fe=_e.bytesPerElement,Y=ce===n.INT||ce===n.UNSIGNED_INT||X.gpuType===Ua;if(X.isInterleavedBufferAttribute){let $=X.data,ue=$.stride,Me=X.offset;if($.isInstancedInterleavedBuffer){for(let K=0;K<O.locationSize;K++)d(O.location+K,$.meshPerAttribute);g.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let K=0;K<O.locationSize;K++)m(O.location+K);n.bindBuffer(n.ARRAY_BUFFER,se);for(let K=0;K<O.locationSize;K++)T(O.location+K,ee/O.locationSize,ce,j,ue*fe,(Me+ee/O.locationSize*K)*fe,Y)}else{if(X.isInstancedBufferAttribute){for(let $=0;$<O.locationSize;$++)d(O.location+$,X.meshPerAttribute);g.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let $=0;$<O.locationSize;$++)m(O.location+$);n.bindBuffer(n.ARRAY_BUFFER,se);for(let $=0;$<O.locationSize;$++)T(O.location+$,ee/O.locationSize,ce,j,ee*fe,ee/O.locationSize*$*fe,Y)}}else if(F!==void 0){let j=F[B];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(O.location,j);break;case 3:n.vertexAttrib3fv(O.location,j);break;case 4:n.vertexAttrib4fv(O.location,j);break;default:n.vertexAttrib1fv(O.location,j)}}}}A()}function L(){E();for(let g in i){let M=i[g];for(let P in M){let C=M[P];for(let I in C)h(C[I].object),delete C[I];delete M[P]}delete i[g]}}function R(g){if(i[g.id]===void 0)return;let M=i[g.id];for(let P in M){let C=M[P];for(let I in C)h(C[I].object),delete C[I];delete M[P]}delete i[g.id]}function w(g){for(let M in i){let P=i[M];if(P[g.id]===void 0)continue;let C=P[g.id];for(let I in C)h(C[I].object),delete C[I];delete P[g.id]}}function E(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:x,dispose:L,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:v,enableAttribute:m,disableUnusedAttributes:A}}function m_(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];t.update(p,i,1)}function c(l,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],h[_],f[_]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let _=0;for(let v=0;v<u;v++)_+=h[v]*f[v];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function g_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==xn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Cn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Fn&&!E)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,R=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:A,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:L,maxSamples:R}}function __(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Dn,a=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||i!==0||s;return s=f,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let _=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=n.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let A=r?0:i,T=A*4,y=d.clippingState||null;c.value=y,y=h(_,f,T,p);for(let L=0;L!==T;++L)y[L]=t[L];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,p,_){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,_!==!0||m===null){let d=p+v*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<d)&&(m=new Float32Array(d));for(let T=0,y=p;T!==v;++T,y+=4)o.copy(u[T]).applyMatrix4(A,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function x_(n){let e=new WeakMap;function t(o,a){return a===Ia?o.mapping=Xi:a===La&&(o.mapping=qi),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ia||a===La)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new la(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ls=4,pd=[.125,.215,.35,.446,.526,.582],ji=20,Vh=new Wi,md=new Xe,Hh=null,Gh=0,Wh=0,Xh=!1,Ji=(1+Math.sqrt(5))/2,Is=1/Ji,gd=[new H(-Ji,Is,0),new H(Ji,Is,0),new H(-Is,0,Ji),new H(Is,0,Ji),new H(0,Ji,-Is),new H(0,Ji,Is),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],v_=new H,_c=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=v_}=r;Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hh,Gh,Wh),this._renderer.xr.enabled=Xh,e.scissorTest=!1,mc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hh=this._renderer.getRenderTarget(),Gh=this._renderer.getActiveCubeFace(),Wh=this._renderer.getActiveMipmapLevel(),Xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:ws,format:xn,colorSpace:zi,depthBuffer:!1},s=_d(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y_(r)),this._blurMaterial=b_(r,e,t)}return s}_compileMaterial(e){let t=new Bt(this._lodPlanes[0],e);this._renderer.compile(t,Vh)}_sceneToCubeUV(e,t,i,s,r){let c=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(md),u.toneMapping=Kn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let v=new _r({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),m=new Bt(new xi,v),d=!1,A=e.background;A?A.isColor&&(v.color.copy(A),e.background=null,d=!0):(v.color.copy(md),d=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[T],r.y,r.z)):y===1?(c.up.set(0,0,l[T]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[T],r.z)):(c.up.set(0,l[T],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[T]));let L=this._cubeSize;mc(s,y*L,T>2?L:0,L,L),u.setRenderTarget(s),d&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=f,e.background=A}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Xi||e.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Bt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;mc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Vh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gd[(s-r-1)%gd.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Bt(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ji-1),v=r/_,m=isFinite(r)?1+Math.floor(h*v):ji;m>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);let d=[],A=0;for(let w=0;w<ji;++w){let E=w/v,x=Math.exp(-E*E/2);d.push(x),w===0?A+=x:w<m&&(A+=2*x)}for(let w=0;w<d.length;w++)d[w]=d[w]/A;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=_,f.mipInt.value=T-i;let y=this._sizeLods[s],L=3*y*(s>T-Ls?s-T+Ls:0),R=4*(this._cubeSize-y);mc(t,L,R,3*y,2*y),c.setRenderTarget(t),c.render(u,Vh)}};function y_(n){let e=[],t=[],i=[],s=n,r=n-Ls+1+pd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-Ls?c=pd[o-n+Ls-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,v=3,m=2,d=1,A=new Float32Array(v*_*p),T=new Float32Array(m*_*p),y=new Float32Array(d*_*p);for(let R=0;R<p;R++){let w=R%3*2/3-1,E=R>2?0:-1,x=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];A.set(x,v*_*R),T.set(f,m*_*R);let g=[R,R,R,R,R,R];y.set(g,d*_*R)}let L=new kt;L.setAttribute("position",new on(A,v)),L.setAttribute("uv",new on(T,m)),L.setAttribute("faceIndex",new on(y,d)),e.push(L),s>Ls&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function _d(n,e,t){let i=new Un(n,e,t);return i.texture.mapping=Nr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function mc(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function b_(n,e,t){let i=new Float32Array(ji),s=new H(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function xd(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function vd(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function tu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function M_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ia||c===La,h=c===Xi||c===qi;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new _c(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new _c(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function S_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&bs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function T_(n,e,t,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER)}function l(u){let f=[],p=u.index,_=u.attributes.position,v=0;if(p!==null){let A=p.array;v=p.version;for(let T=0,y=A.length;T<y;T+=3){let L=A[T+0],R=A[T+1],w=A[T+2];f.push(L,R,R,w,w,L)}}else if(_!==void 0){let A=_.array;v=_.version;for(let T=0,y=A.length/3-1;T<y;T+=3){let L=T+0,R=T+1,w=T+2;f.push(L,R,R,w,w,L)}}else return;let m=new(Fh(f)?vr:xr)(f,1);m.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function E_(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){n.drawElements(i,p,r,f*o),t.update(p,i,1)}function l(f,p,_){_!==0&&(n.drawElementsInstanced(i,p,r,f*o,_),t.update(p,i,_))}function h(f,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,_);let m=0;for(let d=0;d<_;d++)m+=p[d];t.update(m,i,1)}function u(f,p,_,v){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,f,0,v,0,_);let d=0;for(let A=0;A<_;A++)d+=p[A]*v[A];t.update(d,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function A_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function C_(n,e,t){let i=new WeakMap,s=new ft;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let x=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],T=0;p===!0&&(T=1),_===!0&&(T=2),v===!0&&(T=3);let y=a.attributes.position.count*T,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*L*4*u),w=new mr(R,y,L,u);w.type=Fn,w.needsUpdate=!0;let E=T*4;for(let g=0;g<u;g++){let M=m[g],P=d[g],C=A[g],I=y*L*4*g;for(let N=0;N<M.count;N++){let F=N*E;p===!0&&(s.fromBufferAttribute(M,N),R[I+F+0]=s.x,R[I+F+1]=s.y,R[I+F+2]=s.z,R[I+F+3]=0),_===!0&&(s.fromBufferAttribute(P,N),R[I+F+4]=s.x,R[I+F+5]=s.y,R[I+F+6]=s.z,R[I+F+7]=0),v===!0&&(s.fromBufferAttribute(C,N),R[I+F+8]=s.x,R[I+F+9]=s.y,R[I+F+10]=s.z,R[I+F+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new $e(y,L)},i.set(a,f),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function w_(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var kd=new an,yd=new Sr(1,1),Bd=new mr,zd=new oa,Vd=new br,bd=[],Md=[],Sd=new Float32Array(16),Td=new Float32Array(9),Ed=new Float32Array(4);function Us(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=bd[s];if(r===void 0&&(r=new Float32Array(s),bd[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function St(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vc(n,e){let t=Md[e];t===void 0&&(t=new Int32Array(e),Md[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function R_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2fv(this.addr,e),Tt(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(St(t,e))return;n.uniform3fv(this.addr,e),Tt(t,e)}}function L_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4fv(this.addr,e),Tt(t,e)}}function D_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,i))return;Ed.set(i),n.uniformMatrix2fv(this.addr,!1,Ed),Tt(t,i)}}function U_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,i))return;Td.set(i),n.uniformMatrix3fv(this.addr,!1,Td),Tt(t,i)}}function N_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(St(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(St(t,i))return;Sd.set(i),n.uniformMatrix4fv(this.addr,!1,Sd),Tt(t,i)}}function F_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2iv(this.addr,e),Tt(t,e)}}function k_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3iv(this.addr,e),Tt(t,e)}}function B_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4iv(this.addr,e),Tt(t,e)}}function z_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function V_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(St(t,e))return;n.uniform2uiv(this.addr,e),Tt(t,e)}}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(St(t,e))return;n.uniform3uiv(this.addr,e),Tt(t,e)}}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(St(t,e))return;n.uniform4uiv(this.addr,e),Tt(t,e)}}function W_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(yd.compareFunction=Uh,r=yd):r=kd,t.setTexture2D(e||r,s)}function X_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||zd,s)}function q_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Vd,s)}function Y_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Bd,s)}function $_(n){switch(n){case 5126:return R_;case 35664:return P_;case 35665:return I_;case 35666:return L_;case 35674:return D_;case 35675:return U_;case 35676:return N_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return k_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return V_;case 36295:return H_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}function Z_(n,e){n.uniform1fv(this.addr,e)}function J_(n,e){let t=Us(e,this.size,2);n.uniform2fv(this.addr,t)}function j_(n,e){let t=Us(e,this.size,3);n.uniform3fv(this.addr,t)}function K_(n,e){let t=Us(e,this.size,4);n.uniform4fv(this.addr,t)}function Q_(n,e){let t=Us(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ex(n,e){let t=Us(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function tx(n,e){let t=Us(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function nx(n,e){n.uniform1iv(this.addr,e)}function ix(n,e){n.uniform2iv(this.addr,e)}function sx(n,e){n.uniform3iv(this.addr,e)}function rx(n,e){n.uniform4iv(this.addr,e)}function ox(n,e){n.uniform1uiv(this.addr,e)}function ax(n,e){n.uniform2uiv(this.addr,e)}function cx(n,e){n.uniform3uiv(this.addr,e)}function lx(n,e){n.uniform4uiv(this.addr,e)}function hx(n,e,t){let i=this.cache,s=e.length,r=vc(t,s);St(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||kd,r[o])}function ux(n,e,t){let i=this.cache,s=e.length,r=vc(t,s);St(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zd,r[o])}function fx(n,e,t){let i=this.cache,s=e.length,r=vc(t,s);St(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Vd,r[o])}function dx(n,e,t){let i=this.cache,s=e.length,r=vc(t,s);St(i,r)||(n.uniform1iv(this.addr,r),Tt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Bd,r[o])}function px(n){switch(n){case 5126:return Z_;case 35664:return J_;case 35665:return j_;case 35666:return K_;case 35674:return Q_;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return cx;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}var Yh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=$_(t.type)}},$h=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=px(t.type)}},Zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},qh=/(\w+)(\])?(\[|\.)?/g;function Ad(n,e){n.seq.push(e),n.map[e.id]=e}function mx(n,e,t){let i=n.name,s=i.length;for(qh.lastIndex=0;;){let r=qh.exec(i),o=qh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ad(t,l===void 0?new Yh(a,n,e):new $h(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Zh(a),Ad(t,u)),t=u}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);mx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Cd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var gx=37297,_x=0;function xx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var wd=new He;function vx(n){Ke._getMatrix(wd,Ke.workingColorSpace,n);let e=`mat3( ${wd.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(n)){case fr:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+xx(n.getShaderSource(e),a)}else return r}function yx(n,e){let t=vx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bx(n,e){let t;switch(e){case Xf:t="Linear";break;case qf:t="Reinhard";break;case Yf:t="Cineon";break;case $f:t="ACESFilmic";break;case Jf:t="AgX";break;case jf:t="Neutral";break;case Zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new H;function Mx(){Ke.getLuminanceCoefficients(gc);let n=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function Tx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ex(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Hr(n){return n!==""}function Pd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Id(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(n){return n.replace(Ax,wx)}var Cx=new Map;function wx(n,e){let t=Ye[e];if(t===void 0){let i=Cx.get(e);if(i!==void 0)t=Ye[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Jh(t)}var Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(n){return n.replace(Rx,Px)}function Px(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ix(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ur?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Tf?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function Lx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xi:case qi:e="ENVMAP_TYPE_CUBE";break;case Nr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case qi:e="ENVMAP_MODE_REFRACTION";break}return e}function Ux(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Pa:e="ENVMAP_BLENDING_MULTIPLY";break;case Gf:e="ENVMAP_BLENDING_MIX";break;case Wf:e="ENVMAP_BLENDING_ADD";break}return e}function Nx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Fx(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ix(t),l=Lx(t),h=Dx(t),u=Ux(t),f=Nx(t),p=Sx(t),_=Tx(r),v=s.createProgram(),m,d,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Hr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Hr).join(`
`),d.length>0&&(d+=`
`)):(m=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),d=[Dd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Kn?bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,yx("linearToOutputTexel",t.outputColorSpace),Mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),o=Jh(o),o=Pd(o,t),o=Id(o,t),a=Jh(a),a=Pd(a,t),a=Id(a,t),o=Ld(o),a=Ld(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let T=A+m+o,y=A+d+a,L=Cd(s,s.VERTEX_SHADER,T),R=Cd(s,s.FRAGMENT_SHADER,y);s.attachShader(v,L),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(M){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(v)||"",C=s.getShaderInfoLog(L)||"",I=s.getShaderInfoLog(R)||"",N=P.trim(),F=C.trim(),B=I.trim(),O=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,L,R);else{let j=Rd(s,L,"vertex"),ee=Rd(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+N+`
`+j+`
`+ee)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||B==="")&&(X=!1);X&&(M.diagnostics={runnable:O,programLog:N,vertexShader:{log:F,prefix:m},fragmentShader:{log:B,prefix:d}})}s.deleteShader(L),s.deleteShader(R),E=new Ds(s,v),x=Ex(s,v)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(v,gx)),g},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_x++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=R,this}var Ox=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kh(e),t.set(e,i)),i}},Kh=class{constructor(e){this.id=Ox++,this.code=e,this.usedTimes=0}};function kx(n,e,t,i,s,r,o){let a=new gr,c=new jh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,g,M,P,C){let I=P.fog,N=C.geometry,F=x.isMeshStandardMaterial?P.environment:null,B=(x.isMeshStandardMaterial?t:e).get(x.envMap||F),O=B&&B.mapping===Nr?B.image.height:null,X=_[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ee=j!==void 0?j.length:0,_e=0;N.morphAttributes.position!==void 0&&(_e=1),N.morphAttributes.normal!==void 0&&(_e=2),N.morphAttributes.color!==void 0&&(_e=3);let se,ce,fe,Y;if(X){let tt=On[X];se=tt.vertexShader,ce=tt.fragmentShader}else se=x.vertexShader,ce=x.fragmentShader,c.update(x),fe=c.getVertexShaderID(x),Y=c.getFragmentShaderID(x);let $=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Me=C.isInstancedMesh===!0,K=C.isBatchedMesh===!0,le=!!x.map,Ue=!!x.matcap,D=!!B,Fe=!!x.aoMap,ve=!!x.lightMap,we=!!x.bumpMap,ye=!!x.normalMap,rt=!!x.displacementMap,Ae=!!x.emissiveMap,qe=!!x.metalnessMap,Ct=!!x.roughnessMap,yt=x.anisotropy>0,U=x.clearcoat>0,b=x.dispersion>0,G=x.iridescence>0,J=x.sheen>0,te=x.transmission>0,Z=yt&&!!x.anisotropyMap,De=U&&!!x.clearcoatMap,he=U&&!!x.clearcoatNormalMap,Pe=U&&!!x.clearcoatRoughnessMap,Ie=G&&!!x.iridescenceMap,oe=G&&!!x.iridescenceThicknessMap,be=J&&!!x.sheenColorMap,Be=J&&!!x.sheenRoughnessMap,Le=!!x.specularMap,ge=!!x.specularColorMap,We=!!x.specularIntensityMap,k=te&&!!x.transmissionMap,ae=te&&!!x.thicknessMap,de=!!x.gradientMap,Te=!!x.alphaMap,ie=x.alphaTest>0,Q=!!x.alphaHash,Re=!!x.extensions,Ge=Kn;x.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let ct={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:se,fragmentShader:ce,defines:x.defines,customVertexShaderID:fe,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:K,batchingColor:K&&C._colorsTexture!==null,instancing:Me,instancingColor:Me&&C.instanceColor!==null,instancingMorph:Me&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:zi,alphaToCoverage:!!x.alphaToCoverage,map:le,matcap:Ue,envMap:D,envMapMode:D&&B.mapping,envMapCubeUVHeight:O,aoMap:Fe,lightMap:ve,bumpMap:we,normalMap:ye,displacementMap:f&&rt,emissiveMap:Ae,normalMapObjectSpace:ye&&x.normalMapType===td,normalMapTangentSpace:ye&&x.normalMapType===Dh,metalnessMap:qe,roughnessMap:Ct,anisotropy:yt,anisotropyMap:Z,clearcoat:U,clearcoatMap:De,clearcoatNormalMap:he,clearcoatRoughnessMap:Pe,dispersion:b,iridescence:G,iridescenceMap:Ie,iridescenceThicknessMap:oe,sheen:J,sheenColorMap:be,sheenRoughnessMap:Be,specularMap:Le,specularColorMap:ge,specularIntensityMap:We,transmission:te,transmissionMap:k,thicknessMap:ae,gradientMap:de,opaque:x.transparent===!1&&x.blending===ki&&x.alphaToCoverage===!1,alphaMap:Te,alphaTest:ie,alphaHash:Q,combine:x.combine,mapUv:le&&v(x.map.channel),aoMapUv:Fe&&v(x.aoMap.channel),lightMapUv:ve&&v(x.lightMap.channel),bumpMapUv:we&&v(x.bumpMap.channel),normalMapUv:ye&&v(x.normalMap.channel),displacementMapUv:rt&&v(x.displacementMap.channel),emissiveMapUv:Ae&&v(x.emissiveMap.channel),metalnessMapUv:qe&&v(x.metalnessMap.channel),roughnessMapUv:Ct&&v(x.roughnessMap.channel),anisotropyMapUv:Z&&v(x.anisotropyMap.channel),clearcoatMapUv:De&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:he&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:be&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Be&&v(x.sheenRoughnessMap.channel),specularMapUv:Le&&v(x.specularMap.channel),specularColorMapUv:ge&&v(x.specularColorMap.channel),specularIntensityMapUv:We&&v(x.specularIntensityMap.channel),transmissionMapUv:k&&v(x.transmissionMap.channel),thicknessMapUv:ae&&v(x.thicknessMap.channel),alphaMapUv:Te&&v(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ye||yt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(le||Te),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:C.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:_e,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&M.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:le&&x.map.isVideoTexture===!0&&Ke.getTransfer(x.map.colorSpace)===nt,decodeVideoTextureEmissive:Ae&&x.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(x.emissiveMap.colorSpace)===nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_n,flipSided:x.side===Wt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Re&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&x.extensions.multiDraw===!0||K)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function d(x){let g=[];if(x.shaderID?g.push(x.shaderID):(g.push(x.customVertexShaderID),g.push(x.customFragmentShaderID)),x.defines!==void 0)for(let M in x.defines)g.push(M),g.push(x.defines[M]);return x.isRawShaderMaterial===!1&&(A(g,x),T(g,x),g.push(n.outputColorSpace)),g.push(x.customProgramCacheKey),g.join()}function A(x,g){x.push(g.precision),x.push(g.outputColorSpace),x.push(g.envMapMode),x.push(g.envMapCubeUVHeight),x.push(g.mapUv),x.push(g.alphaMapUv),x.push(g.lightMapUv),x.push(g.aoMapUv),x.push(g.bumpMapUv),x.push(g.normalMapUv),x.push(g.displacementMapUv),x.push(g.emissiveMapUv),x.push(g.metalnessMapUv),x.push(g.roughnessMapUv),x.push(g.anisotropyMapUv),x.push(g.clearcoatMapUv),x.push(g.clearcoatNormalMapUv),x.push(g.clearcoatRoughnessMapUv),x.push(g.iridescenceMapUv),x.push(g.iridescenceThicknessMapUv),x.push(g.sheenColorMapUv),x.push(g.sheenRoughnessMapUv),x.push(g.specularMapUv),x.push(g.specularColorMapUv),x.push(g.specularIntensityMapUv),x.push(g.transmissionMapUv),x.push(g.thicknessMapUv),x.push(g.combine),x.push(g.fogExp2),x.push(g.sizeAttenuation),x.push(g.morphTargetsCount),x.push(g.morphAttributeCount),x.push(g.numDirLights),x.push(g.numPointLights),x.push(g.numSpotLights),x.push(g.numSpotLightMaps),x.push(g.numHemiLights),x.push(g.numRectAreaLights),x.push(g.numDirLightShadows),x.push(g.numPointLightShadows),x.push(g.numSpotLightShadows),x.push(g.numSpotLightShadowsWithMaps),x.push(g.numLightProbes),x.push(g.shadowMapType),x.push(g.toneMapping),x.push(g.numClippingPlanes),x.push(g.numClipIntersection),x.push(g.depthPacking)}function T(x,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),g.batchingColor&&a.enable(21),g.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){let g=_[x.type],M;if(g){let P=On[g];M=fd.clone(P.uniforms)}else M=x.uniforms;return M}function L(x,g){let M;for(let P=0,C=h.length;P<C;P++){let I=h[P];if(I.cacheKey===g){M=I,++M.usedTimes;break}}return M===void 0&&(M=new Fx(n,g,x,r),h.push(M)),M}function R(x){if(--x.usedTimes===0){let g=h.indexOf(x);h[g]=h[h.length-1],h.pop(),x.destroy()}}function w(x){c.remove(x)}function E(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:L,releaseProgram:R,releaseShaderCache:w,programs:h,dispose:E}}function Bx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function zx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ud(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,f,p,_,v,m){let d=n[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:_,renderOrder:u.renderOrder,z:v,group:m},n[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=_,d.renderOrder=u.renderOrder,d.z=v,d.group=m),e++,d}function a(u,f,p,_,v,m){let d=o(u,f,p,_,v,m);p.transmission>0?i.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(u,f,p,_,v,m){let d=o(u,f,p,_,v,m);p.transmission>0?i.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(u,f){t.length>1&&t.sort(u||zx),i.length>1&&i.sort(f||Ud),s.length>1&&s.sort(f||Ud)}function h(){for(let u=e,f=n.length;u<f;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Vx(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new Nd,n.set(i,[o])):s>=r.length?(o=new Nd,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Hx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Xe};break;case"SpotLight":t={position:new H,direction:new H,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function Gx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Wx=0;function Xx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function qx(n){let e=new Hx,t=Gx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let s=new H,r=new gt,o=new gt;function a(l){let h=0,u=0,f=0;for(let x=0;x<9;x++)i.probe[x].set(0,0,0);let p=0,_=0,v=0,m=0,d=0,A=0,T=0,y=0,L=0,R=0,w=0;l.sort(Xx);for(let x=0,g=l.length;x<g;x++){let M=l[x],P=M.color,C=M.intensity,I=M.distance,N=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)h+=P.r*C,u+=P.g*C,f+=P.b*C;else if(M.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(M.sh.coefficients[F],C);w++}else if(M.isDirectionalLight){let F=e.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let B=M.shadow,O=t.get(M);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=M.shadow.matrix,A++}i.directional[p]=F,p++}else if(M.isSpotLight){let F=e.get(M);F.position.setFromMatrixPosition(M.matrixWorld),F.color.copy(P).multiplyScalar(C),F.distance=I,F.coneCos=Math.cos(M.angle),F.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),F.decay=M.decay,i.spot[v]=F;let B=M.shadow;if(M.map&&(i.spotLightMap[L]=M.map,L++,B.updateMatrices(M),M.castShadow&&R++),i.spotLightMatrix[v]=B.matrix,M.castShadow){let O=t.get(M);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,i.spotShadow[v]=O,i.spotShadowMap[v]=N,y++}v++}else if(M.isRectAreaLight){let F=e.get(M);F.color.copy(P).multiplyScalar(C),F.halfWidth.set(M.width*.5,0,0),F.halfHeight.set(0,M.height*.5,0),i.rectArea[m]=F,m++}else if(M.isPointLight){let F=e.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),F.distance=M.distance,F.decay=M.decay,M.castShadow){let B=M.shadow,O=t.get(M);O.shadowIntensity=B.intensity,O.shadowBias=B.bias,O.shadowNormalBias=B.normalBias,O.shadowRadius=B.radius,O.shadowMapSize=B.mapSize,O.shadowCameraNear=B.camera.near,O.shadowCameraFar=B.camera.far,i.pointShadow[_]=O,i.pointShadowMap[_]=N,i.pointShadowMatrix[_]=M.shadow.matrix,T++}i.point[_]=F,_++}else if(M.isHemisphereLight){let F=e.get(M);F.skyColor.copy(M.color).multiplyScalar(C),F.groundColor.copy(M.groundColor).multiplyScalar(C),i.hemi[d]=F,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==p||E.pointLength!==_||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==d||E.numDirectionalShadows!==A||E.numPointShadows!==T||E.numSpotShadows!==y||E.numSpotMaps!==L||E.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=v,i.rectArea.length=m,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=y+L-R,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=w,E.directionalLength=p,E.pointLength=_,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=d,E.numDirectionalShadows=A,E.numPointShadows=T,E.numSpotShadows=y,E.numSpotMaps=L,E.numLightProbes=w,i.version=Wx++)}function c(l,h){let u=0,f=0,p=0,_=0,v=0,m=h.matrixWorldInverse;for(let d=0,A=l.length;d<A;d++){let T=l[d];if(T.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(T.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let y=i.rectArea[_];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(T.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let y=i.hemi[v];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function Fd(n){let e=new qx(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Yx(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Fd(n),e.set(s,[a])):r>=o.length?(a=new Fd(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var $x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Jx(n,e,t){let i=new Es,s=new $e,r=new $e,o=new ft,a=new ua({depthPacking:ed}),c=new fa,l={},h=t.maxTextureSize,u={[Zn]:Wt,[Wt]:Zn,[_n]:_n},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:$x,fragmentShader:Zx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let _=new kt;_.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Bt(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let d=this.type;this.render=function(R,w,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let x=n.getRenderTarget(),g=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),P=n.state;P.setBlending(jn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=d!==Nn&&this.type===Nn,I=d===Nn&&this.type!==Nn;for(let N=0,F=R.length;N<F;N++){let B=R[N],O=B.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let X=O.getFrameExtents();if(s.multiply(X),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/X.x),s.x=r.x*X.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/X.y),s.y=r.y*X.y,O.mapSize.y=r.y)),O.map===null||C===!0||I===!0){let ee=this.type!==Nn?{minFilter:gn,magFilter:gn}:{};O.map!==null&&O.map.dispose(),O.map=new Un(s.x,s.y,ee),O.map.texture.name=B.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let j=O.getViewportCount();for(let ee=0;ee<j;ee++){let _e=O.getViewport(ee);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),P.viewport(o),O.updateMatrices(B,ee),i=O.getFrustum(),y(w,E,O.camera,B,this.type)}O.isPointLightShadow!==!0&&this.type===Nn&&A(O,E),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(x,g,M)};function A(R,w){let E=e.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Un(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(w,null,E,f,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(w,null,E,p,v,null)}function T(R,w,E,x){let g=null,M=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(M!==void 0)g=M;else if(g=E.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=g.uuid,C=w.uuid,I=l[P];I===void 0&&(I={},l[P]=I);let N=I[C];N===void 0&&(N=g.clone(),I[C]=N,w.addEventListener("dispose",L)),g=N}if(g.visible=w.visible,g.wireframe=w.wireframe,x===Nn?g.side=w.shadowSide!==null?w.shadowSide:w.side:g.side=w.shadowSide!==null?w.shadowSide:u[w.side],g.alphaMap=w.alphaMap,g.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,g.map=w.map,g.clipShadows=w.clipShadows,g.clippingPlanes=w.clippingPlanes,g.clipIntersection=w.clipIntersection,g.displacementMap=w.displacementMap,g.displacementScale=w.displacementScale,g.displacementBias=w.displacementBias,g.wireframeLinewidth=w.wireframeLinewidth,g.linewidth=w.linewidth,E.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let P=n.properties.get(g);P.light=E}return g}function y(R,w,E,x,g){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&g===Nn)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);let C=e.update(R),I=R.material;if(Array.isArray(I)){let N=C.groups;for(let F=0,B=N.length;F<B;F++){let O=N[F],X=I[O.materialIndex];if(X&&X.visible){let j=T(R,X,x,g);R.onBeforeShadow(n,R,w,E,C,j,O),n.renderBufferDirect(E,null,C,j,R,O),R.onAfterShadow(n,R,w,E,C,j,O)}}}else if(I.visible){let N=T(R,I,x,g);R.onBeforeShadow(n,R,w,E,C,N,null),n.renderBufferDirect(E,null,C,N,R,null),R.onAfterShadow(n,R,w,E,C,N,null)}}let P=R.children;for(let C=0,I=P.length;C<I;C++)y(P[C],w,E,x,g)}function L(R){R.target.removeEventListener("dispose",L);for(let E in l){let x=l[E],g=R.target.uuid;g in x&&(x[g].dispose(),delete x[g])}}}var jx={[Sa]:Ta,[Ea]:wa,[Aa]:Ra,[Bi]:Ca,[Ta]:Sa,[wa]:Ea,[Ra]:Aa,[Ca]:Bi};function Kx(n,e){function t(){let k=!1,ae=new ft,de=null,Te=new ft(0,0,0,0);return{setMask:function(ie){de!==ie&&!k&&(n.colorMask(ie,ie,ie,ie),de=ie)},setLocked:function(ie){k=ie},setClear:function(ie,Q,Re,Ge,ct){ct===!0&&(ie*=Ge,Q*=Ge,Re*=Ge),ae.set(ie,Q,Re,Ge),Te.equals(ae)===!1&&(n.clearColor(ie,Q,Re,Ge),Te.copy(ae))},reset:function(){k=!1,de=null,Te.set(-1,0,0,0)}}}function i(){let k=!1,ae=!1,de=null,Te=null,ie=null;return{setReversed:function(Q){if(ae!==Q){let Re=e.get("EXT_clip_control");Q?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ae=Q;let Ge=ie;ie=null,this.setClear(Ge)}},getReversed:function(){return ae},setTest:function(Q){Q?$(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(Q){de!==Q&&!k&&(n.depthMask(Q),de=Q)},setFunc:function(Q){if(ae&&(Q=jx[Q]),Te!==Q){switch(Q){case Sa:n.depthFunc(n.NEVER);break;case Ta:n.depthFunc(n.ALWAYS);break;case Ea:n.depthFunc(n.LESS);break;case Bi:n.depthFunc(n.LEQUAL);break;case Aa:n.depthFunc(n.EQUAL);break;case Ca:n.depthFunc(n.GEQUAL);break;case wa:n.depthFunc(n.GREATER);break;case Ra:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Te=Q}},setLocked:function(Q){k=Q},setClear:function(Q){ie!==Q&&(ae&&(Q=1-Q),n.clearDepth(Q),ie=Q)},reset:function(){k=!1,de=null,Te=null,ie=null,ae=!1}}}function s(){let k=!1,ae=null,de=null,Te=null,ie=null,Q=null,Re=null,Ge=null,ct=null;return{setTest:function(tt){k||(tt?$(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(tt){ae!==tt&&!k&&(n.stencilMask(tt),ae=tt)},setFunc:function(tt,zn,In){(de!==tt||Te!==zn||ie!==In)&&(n.stencilFunc(tt,zn,In),de=tt,Te=zn,ie=In)},setOp:function(tt,zn,In){(Q!==tt||Re!==zn||Ge!==In)&&(n.stencilOp(tt,zn,In),Q=tt,Re=zn,Ge=In)},setLocked:function(tt){k=tt},setClear:function(tt){ct!==tt&&(n.clearStencil(tt),ct=tt)},reset:function(){k=!1,ae=null,de=null,Te=null,ie=null,Q=null,Re=null,Ge=null,ct=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,p=[],_=null,v=!1,m=null,d=null,A=null,T=null,y=null,L=null,R=null,w=new Xe(0,0,0),E=0,x=!1,g=null,M=null,P=null,C=null,I=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,B=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=B>=1):O.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=B>=2);let X=null,j={},ee=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),se=new ft().fromArray(ee),ce=new ft().fromArray(_e);function fe(k,ae,de,Te){let ie=new Uint8Array(4),Q=n.createTexture();n.bindTexture(k,Q),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<de;Re++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Te,0,n.RGBA,n.UNSIGNED_BYTE,ie):n.texImage2D(ae+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ie);return Q}let Y={};Y[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(Bi),we(!1),ye(yh),$(n.CULL_FACE),Fe(jn);function $(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function ue(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Me(k,ae){return u[k]!==ae?(n.bindFramebuffer(k,ae),u[k]=ae,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ae),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function K(k,ae){let de=p,Te=!1;if(k){de=f.get(ae),de===void 0&&(de=[],f.set(ae,de));let ie=k.textures;if(de.length!==ie.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Q=0,Re=ie.length;Q<Re;Q++)de[Q]=n.COLOR_ATTACHMENT0+Q;de.length=ie.length,Te=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Te=!0);Te&&n.drawBuffers(de)}function le(k){return _!==k?(n.useProgram(k),_=k,!0):!1}let Ue={[mi]:n.FUNC_ADD,[Af]:n.FUNC_SUBTRACT,[Cf]:n.FUNC_REVERSE_SUBTRACT};Ue[wf]=n.MIN,Ue[Rf]=n.MAX;let D={[Pf]:n.ZERO,[If]:n.ONE,[Lf]:n.SRC_COLOR,[Ko]:n.SRC_ALPHA,[kf]:n.SRC_ALPHA_SATURATE,[Ff]:n.DST_COLOR,[Uf]:n.DST_ALPHA,[Df]:n.ONE_MINUS_SRC_COLOR,[Qo]:n.ONE_MINUS_SRC_ALPHA,[Of]:n.ONE_MINUS_DST_COLOR,[Nf]:n.ONE_MINUS_DST_ALPHA,[Bf]:n.CONSTANT_COLOR,[zf]:n.ONE_MINUS_CONSTANT_COLOR,[Vf]:n.CONSTANT_ALPHA,[Hf]:n.ONE_MINUS_CONSTANT_ALPHA};function Fe(k,ae,de,Te,ie,Q,Re,Ge,ct,tt){if(k===jn){v===!0&&(ue(n.BLEND),v=!1);return}if(v===!1&&($(n.BLEND),v=!0),k!==Ef){if(k!==m||tt!==x){if((d!==mi||y!==mi)&&(n.blendEquation(n.FUNC_ADD),d=mi,y=mi),tt)switch(k){case ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bh:n.blendFunc(n.ONE,n.ONE);break;case Mh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}A=null,T=null,L=null,R=null,w.set(0,0,0),E=0,m=k,x=tt}return}ie=ie||ae,Q=Q||de,Re=Re||Te,(ae!==d||ie!==y)&&(n.blendEquationSeparate(Ue[ae],Ue[ie]),d=ae,y=ie),(de!==A||Te!==T||Q!==L||Re!==R)&&(n.blendFuncSeparate(D[de],D[Te],D[Q],D[Re]),A=de,T=Te,L=Q,R=Re),(Ge.equals(w)===!1||ct!==E)&&(n.blendColor(Ge.r,Ge.g,Ge.b,ct),w.copy(Ge),E=ct),m=k,x=!1}function ve(k,ae){k.side===_n?ue(n.CULL_FACE):$(n.CULL_FACE);let de=k.side===Wt;ae&&(de=!de),we(de),k.blending===ki&&k.transparent===!1?Fe(jn):Fe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Te=k.stencilWrite;a.setTest(Te),Te&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ae(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function we(k){g!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),g=k)}function ye(k){k!==Mf?($(n.CULL_FACE),k!==M&&(k===yh?n.cullFace(n.BACK):k===Sf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),M=k}function rt(k){k!==P&&(F&&n.lineWidth(k),P=k)}function Ae(k,ae,de){k?($(n.POLYGON_OFFSET_FILL),(C!==ae||I!==de)&&(n.polygonOffset(ae,de),C=ae,I=de)):ue(n.POLYGON_OFFSET_FILL)}function qe(k){k?$(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function Ct(k){k===void 0&&(k=n.TEXTURE0+N-1),X!==k&&(n.activeTexture(k),X=k)}function yt(k,ae,de){de===void 0&&(X===null?de=n.TEXTURE0+N-1:de=X);let Te=j[de];Te===void 0&&(Te={type:void 0,texture:void 0},j[de]=Te),(Te.type!==k||Te.texture!==ae)&&(X!==de&&(n.activeTexture(de),X=de),n.bindTexture(k,ae||Y[k]),Te.type=k,Te.texture=ae)}function U(){let k=j[X];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function b(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function oe(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(k){se.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),se.copy(k))}function Be(k){ce.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ce.copy(k))}function Le(k,ae){let de=l.get(ae);de===void 0&&(de=new WeakMap,l.set(ae,de));let Te=de.get(k);Te===void 0&&(Te=n.getUniformBlockIndex(ae,k.name),de.set(k,Te))}function ge(k,ae){let Te=l.get(ae).get(k);c.get(ae)!==Te&&(n.uniformBlockBinding(ae,Te,k.__bindingPointIndex),c.set(ae,Te))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},X=null,j={},u={},f=new WeakMap,p=[],_=null,v=!1,m=null,d=null,A=null,T=null,y=null,L=null,R=null,w=new Xe(0,0,0),E=0,x=!1,g=null,M=null,P=null,C=null,I=null,se.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:$,disable:ue,bindFramebuffer:Me,drawBuffers:K,useProgram:le,setBlending:Fe,setMaterial:ve,setFlipSided:we,setCullFace:ye,setLineWidth:rt,setPolygonOffset:Ae,setScissorTest:qe,activeTexture:Ct,bindTexture:yt,unbindTexture:U,compressedTexImage2D:b,compressedTexImage3D:G,texImage2D:Ie,texImage3D:oe,updateUBOMapping:Le,uniformBlockBinding:ge,texStorage2D:he,texStorage3D:Pe,texSubImage2D:J,texSubImage3D:te,compressedTexSubImage2D:Z,compressedTexSubImage3D:De,scissor:be,viewport:Be,reset:We}}function Qx(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $e,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(U,b){return p?new OffscreenCanvas(U,b):pr("canvas")}function v(U,b,G){let J=1,te=yt(U);if((te.width>G||te.height>G)&&(J=G/Math.max(te.width,te.height)),J<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Z=Math.floor(J*te.width),De=Math.floor(J*te.height);u===void 0&&(u=_(Z,De));let he=b?_(Z,De):u;return he.width=Z,he.height=De,he.getContext("2d").drawImage(U,0,0,Z,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Z+"x"+De+")."),he}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),U;return U}function m(U){return U.generateMipmaps}function d(U){n.generateMipmap(U)}function A(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(U,b,G,J,te=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Z=b;if(b===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),b===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),b===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),b===n.RGBA){let De=te?fr:Ke.getTransfer(J);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=De===nt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(U,b){let G;return U?b===null||b===Mi||b===Rs?G=n.DEPTH24_STENCIL8:b===Fn?G=n.DEPTH32F_STENCIL8:b===Cs&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mi||b===Rs?G=n.DEPTH_COMPONENT24:b===Fn?G=n.DEPTH_COMPONENT32F:b===Cs&&(G=n.DEPTH_COMPONENT16),G}function L(U,b){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==gn&&U.minFilter!==En?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function R(U){let b=U.target;b.removeEventListener("dispose",R),E(b),b.isVideoTexture&&h.delete(b)}function w(U){let b=U.target;b.removeEventListener("dispose",w),g(b)}function E(U){let b=i.get(U);if(b.__webglInit===void 0)return;let G=U.source,J=f.get(G);if(J){let te=J[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&x(U),Object.keys(J).length===0&&f.delete(G)}i.remove(U)}function x(U){let b=i.get(U);n.deleteTexture(b.__webglTexture);let G=U.source,J=f.get(G);delete J[b.__cacheKey],o.memory.textures--}function g(U){let b=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let te=0;te<b.__webglFramebuffer[J].length;te++)n.deleteFramebuffer(b.__webglFramebuffer[J][te]);else n.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)n.deleteFramebuffer(b.__webglFramebuffer[J]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=U.textures;for(let J=0,te=G.length;J<te;J++){let Z=i.get(G[J]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(G[J])}i.remove(U)}let M=0;function P(){M=0}function C(){let U=M;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),M+=1,U}function I(U){let b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function N(U,b){let G=i.get(U);if(U.isVideoTexture&&qe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&G.__version!==U.version){let J=U.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,U,b);return}}else U.isExternalTexture&&(G.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function F(U,b){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){Y(G,U,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function B(U,b){let G=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&G.__version!==U.version){Y(G,U,b);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function O(U,b){let G=i.get(U);if(U.version>0&&G.__version!==U.version){$(G,U,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}let X={[ea]:n.REPEAT,[pi]:n.CLAMP_TO_EDGE,[ta]:n.MIRRORED_REPEAT},j={[gn]:n.NEAREST,[Kf]:n.NEAREST_MIPMAP_NEAREST,[Fr]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[Da]:n.LINEAR_MIPMAP_NEAREST,[bi]:n.LINEAR_MIPMAP_LINEAR},ee={[nd]:n.NEVER,[cd]:n.ALWAYS,[id]:n.LESS,[Uh]:n.LEQUAL,[sd]:n.EQUAL,[ad]:n.GEQUAL,[rd]:n.GREATER,[od]:n.NOTEQUAL};function _e(U,b){if(b.type===Fn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===En||b.magFilter===Da||b.magFilter===Fr||b.magFilter===bi||b.minFilter===En||b.minFilter===Da||b.minFilter===Fr||b.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,X[b.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,X[b.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,X[b.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,j[b.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,j[b.minFilter]),b.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,ee[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===gn||b.minFilter!==Fr&&b.minFilter!==bi||b.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function se(U,b){let G=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",R));let J=b.source,te=f.get(J);te===void 0&&(te={},f.set(J,te));let Z=I(b);if(Z!==U.__cacheKey){te[Z]===void 0&&(te[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),te[Z].usedTimes++;let De=te[U.__cacheKey];De!==void 0&&(te[U.__cacheKey].usedTimes--,De.usedTimes===0&&x(b)),U.__cacheKey=Z,U.__webglTexture=te[Z].texture}return G}function ce(U,b,G){return Math.floor(Math.floor(U/G)/b)}function fe(U,b,G,J){let Z=U.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,G,J,b.data);else{Z.sort((oe,be)=>oe.start-be.start);let De=0;for(let oe=1;oe<Z.length;oe++){let be=Z[De],Be=Z[oe],Le=be.start+be.count,ge=ce(Be.start,b.width,4),We=ce(be.start,b.width,4);Be.start<=Le+1&&ge===We&&ce(Be.start+Be.count-1,b.width,4)===ge?be.count=Math.max(be.count,Be.start+Be.count-be.start):(++De,Z[De]=Be)}Z.length=De+1;let he=n.getParameter(n.UNPACK_ROW_LENGTH),Pe=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let oe=0,be=Z.length;oe<be;oe++){let Be=Z[oe],Le=Math.floor(Be.start/4),ge=Math.ceil(Be.count/4),We=Le%b.width,k=Math.floor(Le/b.width),ae=ge,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,We,k,ae,de,G,J,b.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,he),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function Y(U,b,G){let J=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=n.TEXTURE_3D);let te=se(U,b),Z=b.source;t.bindTexture(J,U.__webglTexture,n.TEXTURE0+G);let De=i.get(Z);if(Z.version!==De.__version||te===!0){t.activeTexture(n.TEXTURE0+G);let he=Ke.getPrimaries(Ke.workingColorSpace),Pe=b.colorSpace===Qn?null:Ke.getPrimaries(b.colorSpace),Ie=b.colorSpace===Qn||he===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let oe=v(b.image,!1,s.maxTextureSize);oe=Ct(b,oe);let be=r.convert(b.format,b.colorSpace),Be=r.convert(b.type),Le=T(b.internalFormat,be,Be,b.colorSpace,b.isVideoTexture);_e(J,b);let ge,We=b.mipmaps,k=b.isVideoTexture!==!0,ae=De.__version===void 0||te===!0,de=Z.dataReady,Te=L(b,oe);if(b.isDepthTexture)Le=y(b.format===Ps,b.type),ae&&(k?t.texStorage2D(n.TEXTURE_2D,1,Le,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,Le,oe.width,oe.height,0,be,Be,null));else if(b.isDataTexture)if(We.length>0){k&&ae&&t.texStorage2D(n.TEXTURE_2D,Te,Le,We[0].width,We[0].height);for(let ie=0,Q=We.length;ie<Q;ie++)ge=We[ie],k?de&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ge.width,ge.height,be,Be,ge.data):t.texImage2D(n.TEXTURE_2D,ie,Le,ge.width,ge.height,0,be,Be,ge.data);b.generateMipmaps=!1}else k?(ae&&t.texStorage2D(n.TEXTURE_2D,Te,Le,oe.width,oe.height),de&&fe(b,oe,be,Be)):t.texImage2D(n.TEXTURE_2D,0,Le,oe.width,oe.height,0,be,Be,oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){k&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Le,We[0].width,We[0].height,oe.depth);for(let ie=0,Q=We.length;ie<Q;ie++)if(ge=We[ie],b.format!==xn)if(be!==null)if(k){if(de)if(b.layerUpdates.size>0){let Re=zh(ge.width,ge.height,b.format,b.type);for(let Ge of b.layerUpdates){let ct=ge.data.subarray(Ge*Re/ge.data.BYTES_PER_ELEMENT,(Ge+1)*Re/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Ge,ge.width,ge.height,1,be,ct)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,ge.width,ge.height,oe.depth,be,ge.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,Le,ge.width,ge.height,oe.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,ge.width,ge.height,oe.depth,be,Be,ge.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,Le,ge.width,ge.height,oe.depth,0,be,Be,ge.data)}else{k&&ae&&t.texStorage2D(n.TEXTURE_2D,Te,Le,We[0].width,We[0].height);for(let ie=0,Q=We.length;ie<Q;ie++)ge=We[ie],b.format!==xn?be!==null?k?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,ge.width,ge.height,be,ge.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,Le,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?de&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,ge.width,ge.height,be,Be,ge.data):t.texImage2D(n.TEXTURE_2D,ie,Le,ge.width,ge.height,0,be,Be,ge.data)}else if(b.isDataArrayTexture)if(k){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Le,oe.width,oe.height,oe.depth),de)if(b.layerUpdates.size>0){let ie=zh(oe.width,oe.height,b.format,b.type);for(let Q of b.layerUpdates){let Re=oe.data.subarray(Q*ie/oe.data.BYTES_PER_ELEMENT,(Q+1)*ie/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,oe.width,oe.height,1,be,Be,Re)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,be,Be,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,oe.width,oe.height,oe.depth,0,be,Be,oe.data);else if(b.isData3DTexture)k?(ae&&t.texStorage3D(n.TEXTURE_3D,Te,Le,oe.width,oe.height,oe.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,be,Be,oe.data)):t.texImage3D(n.TEXTURE_3D,0,Le,oe.width,oe.height,oe.depth,0,be,Be,oe.data);else if(b.isFramebufferTexture){if(ae)if(k)t.texStorage2D(n.TEXTURE_2D,Te,Le,oe.width,oe.height);else{let ie=oe.width,Q=oe.height;for(let Re=0;Re<Te;Re++)t.texImage2D(n.TEXTURE_2D,Re,Le,ie,Q,0,be,Be,null),ie>>=1,Q>>=1}}else if(We.length>0){if(k&&ae){let ie=yt(We[0]);t.texStorage2D(n.TEXTURE_2D,Te,Le,ie.width,ie.height)}for(let ie=0,Q=We.length;ie<Q;ie++)ge=We[ie],k?de&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,be,Be,ge):t.texImage2D(n.TEXTURE_2D,ie,Le,be,Be,ge);b.generateMipmaps=!1}else if(k){if(ae){let ie=yt(oe);t.texStorage2D(n.TEXTURE_2D,Te,Le,ie.width,ie.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Be,oe)}else t.texImage2D(n.TEXTURE_2D,0,Le,be,Be,oe);m(b)&&d(J),De.__version=Z.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function $(U,b,G){if(b.image.length!==6)return;let J=se(U,b),te=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+G);let Z=i.get(te);if(te.version!==Z.__version||J===!0){t.activeTexture(n.TEXTURE0+G);let De=Ke.getPrimaries(Ke.workingColorSpace),he=b.colorSpace===Qn?null:Ke.getPrimaries(b.colorSpace),Pe=b.colorSpace===Qn||De===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Ie=b.isCompressedTexture||b.image[0].isCompressedTexture,oe=b.image[0]&&b.image[0].isDataTexture,be=[];for(let Q=0;Q<6;Q++)!Ie&&!oe?be[Q]=v(b.image[Q],!0,s.maxCubemapSize):be[Q]=oe?b.image[Q].image:b.image[Q],be[Q]=Ct(b,be[Q]);let Be=be[0],Le=r.convert(b.format,b.colorSpace),ge=r.convert(b.type),We=T(b.internalFormat,Le,ge,b.colorSpace),k=b.isVideoTexture!==!0,ae=Z.__version===void 0||J===!0,de=te.dataReady,Te=L(b,Be);_e(n.TEXTURE_CUBE_MAP,b);let ie;if(Ie){k&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,We,Be.width,Be.height);for(let Q=0;Q<6;Q++){ie=be[Q].mipmaps;for(let Re=0;Re<ie.length;Re++){let Ge=ie[Re];b.format!==xn?Le!==null?k?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re,0,0,Ge.width,Ge.height,Le,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re,We,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re,0,0,Ge.width,Ge.height,Le,ge,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re,We,Ge.width,Ge.height,0,Le,ge,Ge.data)}}}else{if(ie=b.mipmaps,k&&ae){ie.length>0&&Te++;let Q=yt(be[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,We,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(oe){k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,be[Q].width,be[Q].height,Le,ge,be[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,We,be[Q].width,be[Q].height,0,Le,ge,be[Q].data);for(let Re=0;Re<ie.length;Re++){let ct=ie[Re].image[Q].image;k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re+1,0,0,ct.width,ct.height,Le,ge,ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re+1,We,ct.width,ct.height,0,Le,ge,ct.data)}}else{k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Le,ge,be[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,We,Le,ge,be[Q]);for(let Re=0;Re<ie.length;Re++){let Ge=ie[Re];k?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re+1,0,0,Le,ge,Ge.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Re+1,We,Le,ge,Ge.image[Q])}}}m(b)&&d(n.TEXTURE_CUBE_MAP),Z.__version=te.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function ue(U,b,G,J,te,Z){let De=r.convert(G.format,G.colorSpace),he=r.convert(G.type),Pe=T(G.internalFormat,De,he,G.colorSpace),Ie=i.get(b),oe=i.get(G);if(oe.__renderTarget=b,!Ie.__hasExternalTextures){let be=Math.max(1,b.width>>Z),Be=Math.max(1,b.height>>Z);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,Z,Pe,be,Be,b.depth,0,De,he,null):t.texImage2D(te,Z,Pe,be,Be,0,De,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Ae(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,te,oe.__webglTexture,0,rt(b)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,te,oe.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(U,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,U),b.depthBuffer){let J=b.depthTexture,te=J&&J.isDepthTexture?J.type:null,Z=y(b.stencilBuffer,te),De=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=rt(b);Ae(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,Z,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Z,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Z,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,U)}else{let J=b.textures;for(let te=0;te<J.length;te++){let Z=J[te],De=r.convert(Z.format,Z.colorSpace),he=r.convert(Z.type),Pe=T(Z.internalFormat,De,he,Z.colorSpace),Ie=rt(b);G&&Ae(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Pe,b.width,b.height):Ae(b)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,Pe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Pe,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function K(U,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(b.depthTexture);J.__renderTarget=b,(!J.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),N(b.depthTexture,0);let te=J.__webglTexture,Z=rt(b);if(b.depthTexture.format===ys)Ae(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(b.depthTexture.format===Ps)Ae(b)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function le(U){let b=i.get(U),G=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){let J=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),J){let te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,J.removeEventListener("dispose",te)};J.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=J}if(U.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let J=U.texture.mipmaps;J&&J.length>0?K(b.__webglFramebuffer[0],U):K(b.__webglFramebuffer,U)}else if(G){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]===void 0)b.__webglDepthbuffer[J]=n.createRenderbuffer(),Me(b.__webglDepthbuffer[J],U,!1);else{let te=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Z)}}else{let J=U.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Me(b.__webglDepthbuffer,U,!1);else{let te=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(U,b,G){let J=i.get(U);b!==void 0&&ue(J.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&le(U)}function D(U){let b=U.texture,G=i.get(U),J=i.get(b);U.addEventListener("dispose",w);let te=U.textures,Z=U.isWebGLCubeRenderTarget===!0,De=te.length>1;if(De||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=b.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[he]=[];for(let Pe=0;Pe<b.mipmaps.length;Pe++)G.__webglFramebuffer[he][Pe]=n.createFramebuffer()}else G.__webglFramebuffer[he]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let he=0;he<b.mipmaps.length;he++)G.__webglFramebuffer[he]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(De)for(let he=0,Pe=te.length;he<Pe;he++){let Ie=i.get(te[he]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&Ae(U)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let he=0;he<te.length;he++){let Pe=te[he];G.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[he]);let Ie=r.convert(Pe.format,Pe.colorSpace),oe=r.convert(Pe.type),be=T(Pe.internalFormat,Ie,oe,Pe.colorSpace,U.isXRRenderTarget===!0),Be=rt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,be,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,G.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Me(G.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),_e(n.TEXTURE_CUBE_MAP,b);for(let he=0;he<6;he++)if(b.mipmaps&&b.mipmaps.length>0)for(let Pe=0;Pe<b.mipmaps.length;Pe++)ue(G.__webglFramebuffer[he][Pe],U,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Pe);else ue(G.__webglFramebuffer[he],U,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);m(b)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let he=0,Pe=te.length;he<Pe;he++){let Ie=te[he],oe=i.get(Ie),be=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(be=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(be,oe.__webglTexture),_e(be,Ie),ue(G.__webglFramebuffer,U,Ie,n.COLOR_ATTACHMENT0+he,be,0),m(Ie)&&d(be)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(he=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,J.__webglTexture),_e(he,b),b.mipmaps&&b.mipmaps.length>0)for(let Pe=0;Pe<b.mipmaps.length;Pe++)ue(G.__webglFramebuffer[Pe],U,b,n.COLOR_ATTACHMENT0,he,Pe);else ue(G.__webglFramebuffer,U,b,n.COLOR_ATTACHMENT0,he,0);m(b)&&d(he),t.unbindTexture()}U.depthBuffer&&le(U)}function Fe(U){let b=U.textures;for(let G=0,J=b.length;G<J;G++){let te=b[G];if(m(te)){let Z=A(U),De=i.get(te).__webglTexture;t.bindTexture(Z,De),d(Z),t.unbindTexture()}}}let ve=[],we=[];function ye(U){if(U.samples>0){if(Ae(U)===!1){let b=U.textures,G=U.width,J=U.height,te=n.COLOR_BUFFER_BIT,Z=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(U),he=b.length>1;if(he)for(let Ie=0;Ie<b.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Pe=U.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ie=0;Ie<b.length;Ie++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let oe=i.get(b[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,oe,0)}n.blitFramebuffer(0,0,G,J,0,0,G,J,te,n.NEAREST),c===!0&&(ve.length=0,we.length=0,ve.push(n.COLOR_ATTACHMENT0+Ie),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ve.push(Z),we.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,we)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let Ie=0;Ie<b.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,De.__webglColorRenderbuffer[Ie]);let oe=i.get(b[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let b=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function rt(U){return Math.min(s.maxSamples,U.samples)}function Ae(U){let b=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function qe(U){let b=o.render.frame;h.get(U)!==b&&(h.set(U,b),U.update())}function Ct(U,b){let G=U.colorSpace,J=U.format,te=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||G!==zi&&G!==Qn&&(Ke.getTransfer(G)===nt?(J!==xn||te!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function yt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=P,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=B,this.setTextureCube=O,this.rebindTextures=Ue,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Ae}function ev(n,e){function t(i,s=Qn){let r,o=Ke.getTransfer(s);if(i===Cn)return n.UNSIGNED_BYTE;if(i===Na)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fa)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ch)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Eh)return n.BYTE;if(i===Ah)return n.SHORT;if(i===Cs)return n.UNSIGNED_SHORT;if(i===Ua)return n.INT;if(i===Mi)return n.UNSIGNED_INT;if(i===Fn)return n.FLOAT;if(i===ws)return n.HALF_FLOAT;if(i===Rh)return n.ALPHA;if(i===Ph)return n.RGB;if(i===xn)return n.RGBA;if(i===ys)return n.DEPTH_COMPONENT;if(i===Ps)return n.DEPTH_STENCIL;if(i===Ih)return n.RED;if(i===Oa)return n.RED_INTEGER;if(i===Lh)return n.RG;if(i===ka)return n.RG_INTEGER;if(i===Ba)return n.RGBA_INTEGER;if(i===Or||i===kr||i===Br||i===zr)if(o===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===za||i===Va||i===Ha||i===Ga)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wa||i===Xa||i===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Wa||i===Xa)return o===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ya||i===$a||i===Za||i===Ja||i===ja||i===Ka||i===Qa||i===ec||i===tc||i===nc||i===ic||i===sc||i===rc||i===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ya)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$a)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Za)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ja)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ja)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ka)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qa)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ec)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ic)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oc)return o===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ac||i===cc||i===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ac)return o===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hc||i===uc||i===fc||i===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===hc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ln({vertexShader:tv,fragmentShader:nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new Hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends Jn{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,_=null,v=typeof XRWebGLBinding<"u",m=new Qh,d={},A=t.getContextAttributes(),T=null,y=null,L=[],R=[],w=new $e,E=null,x=new Zt;x.viewport=new ft;let g=new Zt;g.viewport=new ft;let M=[x,g],P=new Ma,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=L[Y];return $===void 0&&($=new Ts,L[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=L[Y];return $===void 0&&($=new Ts,L[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=L[Y];return $===void 0&&($=new Ts,L[Y]=$),$.getHandSpace()};function N(Y){let $=R.indexOf(Y.inputSource);if($===-1)return;let ue=L[$];ue!==void 0&&(ue.update(Y.inputSource,Y.frame,l||o),ue.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",B);for(let Y=0;Y<L.length;Y++){let $=R[Y];$!==null&&(R[Y]=null,L[Y].disconnect($))}C=null,I=null,m.reset();for(let Y in d)delete d[Y];e.setRenderTarget(T),p=null,f=null,u=null,s=null,y=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",B),A.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Me=null,K=null;A.depth&&(K=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=A.stencil?Ps:ys,Me=A.stencil?Rs:Mi);let le={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Un(f.textureWidth,f.textureHeight,{format:xn,type:Cn,depthTexture:new Sr(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Un(p.framebufferWidth,p.framebufferHeight,{format:xn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),fe.setContext(s),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(Y){for(let $=0;$<Y.removed.length;$++){let ue=Y.removed[$],Me=R.indexOf(ue);Me>=0&&(R[Me]=null,L[Me].disconnect(ue))}for(let $=0;$<Y.added.length;$++){let ue=Y.added[$],Me=R.indexOf(ue);if(Me===-1){for(let le=0;le<L.length;le++)if(le>=R.length){R.push(ue),Me=le;break}else if(R[le]===null){R[le]=ue,Me=le;break}if(Me===-1)break}let K=L[Me];K&&K.connect(ue)}}let O=new H,X=new H;function j(Y,$,ue){O.setFromMatrixPosition($.matrixWorld),X.setFromMatrixPosition(ue.matrixWorld);let Me=O.distanceTo(X),K=$.projectionMatrix.elements,le=ue.projectionMatrix.elements,Ue=K[14]/(K[10]-1),D=K[14]/(K[10]+1),Fe=(K[9]+1)/K[5],ve=(K[9]-1)/K[5],we=(K[8]-1)/K[0],ye=(le[8]+1)/le[0],rt=Ue*we,Ae=Ue*ye,qe=Me/(-we+ye),Ct=qe*-we;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ct),Y.translateZ(qe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),K[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let yt=Ue+qe,U=D+qe,b=rt-Ct,G=Ae+(Me-Ct),J=Fe*D/U*yt,te=ve*D/U*yt;Y.projectionMatrix.makePerspective(b,G,J,te,yt,U),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ee(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let $=Y.near,ue=Y.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),P.near=g.near=x.near=$,P.far=g.far=x.far=ue,(C!==P.near||I!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),C=P.near,I=P.far),P.layers.mask=Y.layers.mask|6,x.layers.mask=P.layers.mask&3,g.layers.mask=P.layers.mask&5;let Me=Y.parent,K=P.cameras;ee(P,Me);for(let le=0;le<K.length;le++)ee(K[le],Me);K.length===2?j(P,x,g):P.projectionMatrix.copy(x.projectionMatrix),_e(Y,P,Me)};function _e(Y,$,ue){ue===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(ue.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ia*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return d[Y]};let se=null;function ce(Y,$){if(h=$.getViewerPose(l||o),_=$,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Me=!1;ue.length!==P.cameras.length&&(P.cameras.length=0,Me=!0);for(let D=0;D<ue.length;D++){let Fe=ue[D],ve=null;if(p!==null)ve=p.getViewport(Fe);else{let ye=u.getViewSubImage(f,Fe);ve=ye.viewport,D===0&&(e.setRenderTargetTextures(y,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(y))}let we=M[D];we===void 0&&(we=new Zt,we.layers.enable(D),we.viewport=new ft,M[D]=we),we.matrix.fromArray(Fe.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Fe.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(ve.x,ve.y,ve.width,ve.height),D===0&&(P.matrix.copy(we.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Me===!0&&P.cameras.push(we)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let D=u.getDepthInformation(ue[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(K&&K.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let D=0;D<ue.length;D++){let Fe=ue[D].camera;if(Fe){let ve=d[Fe];ve||(ve=new Tr,d[Fe]=ve);let we=u.getCameraImage(Fe);ve.sourceTexture=we}}}}for(let ue=0;ue<L.length;ue++){let Me=R[ue],K=L[ue];Me!==null&&K!==void 0&&K.update(Me,$,l||o)}se&&se(Y,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),_=null}let fe=new Od;fe.setAnimationLoop(ce),this.setAnimationLoop=function(Y){se=Y},this.dispose=function(){}}},Zi=new cn,iv=new gt;function sv(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Oh(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,A,T,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),_(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,A,T):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Wt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Wt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let A=e.get(d),T=A.envMap,y=A.envMapRotation;T&&(m.envMap.value=T,Zi.copy(y),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),m.envMapRotation.value.setFromMatrix4(iv.makeRotationFromEuler(Zi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,A,T){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*A,m.scale.value=T*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,A){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Wt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let A=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rv(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,T){let y=T.program;i.uniformBlockBinding(A,y)}function l(A,T){let y=s[A.id];y===void 0&&(_(A),y=h(A),s[A.id]=y,A.addEventListener("dispose",m));let L=T.program;i.updateUBOMapping(A,L);let R=e.render.frame;r[A.id]!==R&&(f(A),r[A.id]=R)}function h(A){let T=u();A.__bindingPointIndex=T;let y=n.createBuffer(),L=A.__size,R=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,L,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,y),y}function u(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){let T=s[A.id],y=A.uniforms,L=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let R=0,w=y.length;R<w;R++){let E=Array.isArray(y[R])?y[R]:[y[R]];for(let x=0,g=E.length;x<g;x++){let M=E[x];if(p(M,R,x,L)===!0){let P=M.__offset,C=Array.isArray(M.value)?M.value:[M.value],I=0;for(let N=0;N<C.length;N++){let F=C[N],B=v(F);typeof F=="number"||typeof F=="boolean"?(M.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,P+I,M.__data)):F.isMatrix3?(M.__data[0]=F.elements[0],M.__data[1]=F.elements[1],M.__data[2]=F.elements[2],M.__data[3]=0,M.__data[4]=F.elements[3],M.__data[5]=F.elements[4],M.__data[6]=F.elements[5],M.__data[7]=0,M.__data[8]=F.elements[6],M.__data[9]=F.elements[7],M.__data[10]=F.elements[8],M.__data[11]=0):(F.toArray(M.__data,I),I+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,T,y,L){let R=A.value,w=T+"_"+y;if(L[w]===void 0)return typeof R=="number"||typeof R=="boolean"?L[w]=R:L[w]=R.clone(),!0;{let E=L[w];if(typeof R=="number"||typeof R=="boolean"){if(E!==R)return L[w]=R,!0}else if(E.equals(R)===!1)return E.copy(R),!0}return!1}function _(A){let T=A.uniforms,y=0,L=16;for(let w=0,E=T.length;w<E;w++){let x=Array.isArray(T[w])?T[w]:[T[w]];for(let g=0,M=x.length;g<M;g++){let P=x[g],C=Array.isArray(P.value)?P.value:[P.value];for(let I=0,N=C.length;I<N;I++){let F=C[I],B=v(F),O=y%L,X=O%B.boundary,j=O+X;y+=X,j!==0&&L-j<B.storage&&(y+=L-j),P.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=B.storage}}}let R=y%L;return R>0&&(y+=L-R),A.__size=y,A.__cache={},this}function v(A){let T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=48,T.storage=48):A.isMatrix4?(T.boundary=64,T.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),T}function m(A){let T=A.target;T.removeEventListener("dispose",m);let y=o.indexOf(T.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function d(){for(let A in s)n.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var xc=class{constructor(e={}){let{canvas:t=ld(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,A=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,L=!1;this._outputColorSpace=rn;let R=0,w=0,E=null,x=-1,g=null,M=new ft,P=new ft,C=null,I=new Xe(0),N=0,F=t.width,B=t.height,O=1,X=null,j=null,ee=new ft(0,0,F,B),_e=new ft(0,0,F,B),se=!1,ce=new Es,fe=!1,Y=!1,$=new gt,ue=new H,Me=new ft,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function Ue(){return E===null?O:1}let D=i;function Fe(S,z){return t.getContext(S,z)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",ie,!1),D===null){let z="webgl2";if(D=Fe(z,S),D===null)throw Fe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ve,we,ye,rt,Ae,qe,Ct,yt,U,b,G,J,te,Z,De,he,Pe,Ie,oe,be,Be,Le,ge,We;function k(){ve=new S_(D),ve.init(),Le=new ev(D,ve),we=new g_(D,ve,e,Le),ye=new Kx(D,ve),we.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),rt=new A_(D),Ae=new Bx,qe=new Qx(D,ve,ye,Ae,we,Le,rt),Ct=new x_(y),yt=new M_(y),U=new Lm(D),ge=new p_(D,U),b=new T_(D,U,rt,ge),G=new w_(D,b,U,rt),oe=new C_(D,we,qe),he=new __(Ae),J=new kx(y,Ct,yt,ve,we,ge,he),te=new sv(y,Ae),Z=new Vx,De=new Yx(ve),Ie=new d_(y,Ct,yt,ye,G,p,c),Pe=new Jx(y,G,we),We=new rv(D,rt,we,ye),be=new m_(D,ve,rt),Be=new E_(D,ve,rt),rt.programs=J.programs,y.capabilities=we,y.extensions=ve,y.properties=Ae,y.renderLists=Z,y.shadowMap=Pe,y.state=ye,y.info=rt}k();let ae=new eu(y,D);this.xr=ae,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=ve.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ve.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(S){S!==void 0&&(O=S,this.setSize(F,B,!1))},this.getSize=function(S){return S.set(F,B)},this.setSize=function(S,z,W=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=S,B=z,t.width=Math.floor(S*O),t.height=Math.floor(z*O),W===!0&&(t.style.width=S+"px",t.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(F*O,B*O).floor()},this.setDrawingBufferSize=function(S,z,W){F=S,B=z,O=W,t.width=Math.floor(S*W),t.height=Math.floor(z*W),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(M)},this.getViewport=function(S){return S.copy(ee)},this.setViewport=function(S,z,W,q){S.isVector4?ee.set(S.x,S.y,S.z,S.w):ee.set(S,z,W,q),ye.viewport(M.copy(ee).multiplyScalar(O).round())},this.getScissor=function(S){return S.copy(_e)},this.setScissor=function(S,z,W,q){S.isVector4?_e.set(S.x,S.y,S.z,S.w):_e.set(S,z,W,q),ye.scissor(P.copy(_e).multiplyScalar(O).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(S){ye.setScissorTest(se=S)},this.setOpaqueSort=function(S){X=S},this.setTransparentSort=function(S){j=S},this.getClearColor=function(S){return S.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(S=!0,z=!0,W=!0){let q=0;if(S){let V=!1;if(E!==null){let re=E.texture.format;V=re===Ba||re===ka||re===Oa}if(V){let re=E.texture.type,xe=re===Cn||re===Mi||re===Cs||re===Rs||re===Na||re===Fa,Ce=Ie.getClearColor(),Se=Ie.getClearAlpha(),ke=Ce.r,ze=Ce.g,Ne=Ce.b;xe?(_[0]=ke,_[1]=ze,_[2]=Ne,_[3]=Se,D.clearBufferuiv(D.COLOR,0,_)):(v[0]=ke,v[1]=ze,v[2]=Ne,v[3]=Se,D.clearBufferiv(D.COLOR,0,v))}else q|=D.COLOR_BUFFER_BIT}z&&(q|=D.DEPTH_BUFFER_BIT),W&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Ie.dispose(),Z.dispose(),De.dispose(),Ae.dispose(),Ct.dispose(),yt.dispose(),G.dispose(),ge.dispose(),We.dispose(),J.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",In),ae.removeEventListener("sessionend",mu),Ai.stop()};function de(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let S=rt.autoReset,z=Pe.enabled,W=Pe.autoUpdate,q=Pe.needsUpdate,V=Pe.type;k(),rt.autoReset=S,Pe.enabled=z,Pe.autoUpdate=W,Pe.needsUpdate=q,Pe.type=V}function ie(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Q(S){let z=S.target;z.removeEventListener("dispose",Q),Re(z)}function Re(S){Ge(S),Ae.remove(S)}function Ge(S){let z=Ae.get(S).programs;z!==void 0&&(z.forEach(function(W){J.releaseProgram(W)}),S.isShaderMaterial&&J.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,W,q,V,re){z===null&&(z=K);let xe=V.isMesh&&V.matrixWorld.determinant()<0,Ce=fp(S,z,W,q,V);ye.setMaterial(q,xe);let Se=W.index,ke=1;if(q.wireframe===!0){if(Se=b.getWireframeAttribute(W),Se===void 0)return;ke=2}let ze=W.drawRange,Ne=W.attributes.position,Ze=ze.start*ke,st=(ze.start+ze.count)*ke;re!==null&&(Ze=Math.max(Ze,re.start*ke),st=Math.min(st,(re.start+re.count)*ke)),Se!==null?(Ze=Math.max(Ze,0),st=Math.min(st,Se.count)):Ne!=null&&(Ze=Math.max(Ze,0),st=Math.min(st,Ne.count));let xt=st-Ze;if(xt<0||xt===1/0)return;ge.setup(V,q,Ce,W,Se);let ht,ot=be;if(Se!==null&&(ht=U.get(Se),ot=Be,ot.setIndex(ht)),V.isMesh)q.wireframe===!0?(ye.setLineWidth(q.wireframeLinewidth*Ue()),ot.setMode(D.LINES)):ot.setMode(D.TRIANGLES);else if(V.isLine){let Oe=q.linewidth;Oe===void 0&&(Oe=1),ye.setLineWidth(Oe*Ue()),V.isLineSegments?ot.setMode(D.LINES):V.isLineLoop?ot.setMode(D.LINE_LOOP):ot.setMode(D.LINE_STRIP)}else V.isPoints?ot.setMode(D.POINTS):V.isSprite&&ot.setMode(D.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)bs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Oe=V._multiDrawStarts,pt=V._multiDrawCounts,Qe=V._multiDrawCount,Kt=Se?U.get(Se).bytesPerElement:1,ns=Ae.get(q).currentProgram.getUniforms();for(let Qt=0;Qt<Qe;Qt++)ns.setValue(D,"_gl_DrawID",Qt),ot.render(Oe[Qt]/Kt,pt[Qt])}else if(V.isInstancedMesh)ot.renderInstances(Ze,xt,V.count);else if(W.isInstancedBufferGeometry){let Oe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,pt=Math.min(W.instanceCount,Oe);ot.renderInstances(Ze,xt,pt)}else ot.render(Ze,xt)};function ct(S,z,W){S.transparent===!0&&S.side===_n&&S.forceSinglePass===!1?(S.side=Wt,S.needsUpdate=!0,jr(S,z,W),S.side=Zn,S.needsUpdate=!0,jr(S,z,W),S.side=_n):jr(S,z,W)}this.compile=function(S,z,W=null){W===null&&(W=S),d=De.get(W),d.init(z),T.push(d),W.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),S!==W&&S.traverseVisible(function(V){V.isLight&&V.layers.test(z.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights();let q=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let re=V.material;if(re)if(Array.isArray(re))for(let xe=0;xe<re.length;xe++){let Ce=re[xe];ct(Ce,W,V),q.add(Ce)}else ct(re,W,V),q.add(re)}),d=T.pop(),q},this.compileAsync=function(S,z,W=null){let q=this.compile(S,z,W);return new Promise(V=>{function re(){if(q.forEach(function(xe){Ae.get(xe).currentProgram.isReady()&&q.delete(xe)}),q.size===0){V(S);return}setTimeout(re,10)}ve.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let tt=null;function zn(S){tt&&tt(S)}function In(){Ai.stop()}function mu(){Ai.start()}let Ai=new Od;Ai.setAnimationLoop(zn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(S){tt=S,ae.setAnimationLoop(S),S===null?Ai.stop():Ai.start()},ae.addEventListener("sessionstart",In),ae.addEventListener("sessionend",mu),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(z),z=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,z,E),d=De.get(S,T.length),d.init(z),T.push(d),$.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ce.setFromProjectionMatrix($,Tn,z.reversedDepth),Y=this.localClippingEnabled,fe=he.init(this.clippingPlanes,Y),m=Z.get(S,A.length),m.init(),A.push(m),ae.enabled===!0&&ae.isPresenting===!0){let re=y.xr.getDepthSensingMesh();re!==null&&Nc(re,z,-1/0,y.sortObjects)}Nc(S,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(X,j),le=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,le&&Ie.addToRenderList(m,S),this.info.render.frame++,fe===!0&&he.beginShadows();let W=d.state.shadowsArray;Pe.render(W,S,z),fe===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=m.opaque,V=m.transmissive;if(d.setupLights(),z.isArrayCamera){let re=z.cameras;if(V.length>0)for(let xe=0,Ce=re.length;xe<Ce;xe++){let Se=re[xe];_u(q,V,S,Se)}le&&Ie.render(S);for(let xe=0,Ce=re.length;xe<Ce;xe++){let Se=re[xe];gu(m,S,Se,Se.viewport)}}else V.length>0&&_u(q,V,S,z),le&&Ie.render(S),gu(m,S,z);E!==null&&w===0&&(qe.updateMultisampleRenderTarget(E),qe.updateRenderTargetMipmap(E)),S.isScene===!0&&S.onAfterRender(y,S,z),ge.resetDefaultState(),x=-1,g=null,T.pop(),T.length>0?(d=T[T.length-1],fe===!0&&he.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Nc(S,z,W,q){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||ce.intersectsSprite(S)){q&&Me.setFromMatrixPosition(S.matrixWorld).applyMatrix4($);let xe=G.update(S),Ce=S.material;Ce.visible&&m.push(S,xe,Ce,W,Me.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||ce.intersectsObject(S))){let xe=G.update(S),Ce=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Me.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Me.copy(xe.boundingSphere.center)),Me.applyMatrix4(S.matrixWorld).applyMatrix4($)),Array.isArray(Ce)){let Se=xe.groups;for(let ke=0,ze=Se.length;ke<ze;ke++){let Ne=Se[ke],Ze=Ce[Ne.materialIndex];Ze&&Ze.visible&&m.push(S,xe,Ze,W,Me.z,Ne)}}else Ce.visible&&m.push(S,xe,Ce,W,Me.z,null)}}let re=S.children;for(let xe=0,Ce=re.length;xe<Ce;xe++)Nc(re[xe],z,W,q)}function gu(S,z,W,q){let V=S.opaque,re=S.transmissive,xe=S.transparent;d.setupLightsView(W),fe===!0&&he.setGlobalState(y.clippingPlanes,W),q&&ye.viewport(M.copy(q)),V.length>0&&Jr(V,z,W),re.length>0&&Jr(re,z,W),xe.length>0&&Jr(xe,z,W),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function _u(S,z,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[q.id]===void 0&&(d.state.transmissionRenderTarget[q.id]=new Un(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?ws:Cn,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));let re=d.state.transmissionRenderTarget[q.id],xe=q.viewport||M;re.setSize(xe.z*y.transmissionResolutionScale,xe.w*y.transmissionResolutionScale);let Ce=y.getRenderTarget(),Se=y.getActiveCubeFace(),ke=y.getActiveMipmapLevel();y.setRenderTarget(re),y.getClearColor(I),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),le&&Ie.render(W);let ze=y.toneMapping;y.toneMapping=Kn;let Ne=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),d.setupLightsView(q),fe===!0&&he.setGlobalState(y.clippingPlanes,q),Jr(S,W,q),qe.updateMultisampleRenderTarget(re),qe.updateRenderTargetMipmap(re),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let st=0,xt=z.length;st<xt;st++){let ht=z[st],ot=ht.object,Oe=ht.geometry,pt=ht.material,Qe=ht.group;if(pt.side===_n&&ot.layers.test(q.layers)){let Kt=pt.side;pt.side=Wt,pt.needsUpdate=!0,xu(ot,W,q,Oe,pt,Qe),pt.side=Kt,pt.needsUpdate=!0,Ze=!0}}Ze===!0&&(qe.updateMultisampleRenderTarget(re),qe.updateRenderTargetMipmap(re))}y.setRenderTarget(Ce,Se,ke),y.setClearColor(I,N),Ne!==void 0&&(q.viewport=Ne),y.toneMapping=ze}function Jr(S,z,W){let q=z.isScene===!0?z.overrideMaterial:null;for(let V=0,re=S.length;V<re;V++){let xe=S[V],Ce=xe.object,Se=xe.geometry,ke=xe.group,ze=xe.material;ze.allowOverride===!0&&q!==null&&(ze=q),Ce.layers.test(W.layers)&&xu(Ce,z,W,Se,ze,ke)}}function xu(S,z,W,q,V,re){S.onBeforeRender(y,z,W,q,V,re),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(y,z,W,q,S,re),V.transparent===!0&&V.side===_n&&V.forceSinglePass===!1?(V.side=Wt,V.needsUpdate=!0,y.renderBufferDirect(W,z,q,V,S,re),V.side=Zn,V.needsUpdate=!0,y.renderBufferDirect(W,z,q,V,S,re),V.side=_n):y.renderBufferDirect(W,z,q,V,S,re),S.onAfterRender(y,z,W,q,V,re)}function jr(S,z,W){z.isScene!==!0&&(z=K);let q=Ae.get(S),V=d.state.lights,re=d.state.shadowsArray,xe=V.state.version,Ce=J.getParameters(S,V.state,re,z,W),Se=J.getProgramCacheKey(Ce),ke=q.programs;q.environment=S.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(S.isMeshStandardMaterial?yt:Ct).get(S.envMap||q.environment),q.envMapRotation=q.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,ke===void 0&&(S.addEventListener("dispose",Q),ke=new Map,q.programs=ke);let ze=ke.get(Se);if(ze!==void 0){if(q.currentProgram===ze&&q.lightsStateVersion===xe)return yu(S,Ce),ze}else Ce.uniforms=J.getUniforms(S),S.onBeforeCompile(Ce,y),ze=J.acquireProgram(Ce,Se),ke.set(Se,ze),q.uniforms=Ce.uniforms;let Ne=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ne.clippingPlanes=he.uniform),yu(S,Ce),q.needsLights=pp(S),q.lightsStateVersion=xe,q.needsLights&&(Ne.ambientLightColor.value=V.state.ambient,Ne.lightProbe.value=V.state.probe,Ne.directionalLights.value=V.state.directional,Ne.directionalLightShadows.value=V.state.directionalShadow,Ne.spotLights.value=V.state.spot,Ne.spotLightShadows.value=V.state.spotShadow,Ne.rectAreaLights.value=V.state.rectArea,Ne.ltc_1.value=V.state.rectAreaLTC1,Ne.ltc_2.value=V.state.rectAreaLTC2,Ne.pointLights.value=V.state.point,Ne.pointLightShadows.value=V.state.pointShadow,Ne.hemisphereLights.value=V.state.hemi,Ne.directionalShadowMap.value=V.state.directionalShadowMap,Ne.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ne.spotShadowMap.value=V.state.spotShadowMap,Ne.spotLightMatrix.value=V.state.spotLightMatrix,Ne.spotLightMap.value=V.state.spotLightMap,Ne.pointShadowMap.value=V.state.pointShadowMap,Ne.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=ze,q.uniformsList=null,ze}function vu(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=Ds.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function yu(S,z){let W=Ae.get(S);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function fp(S,z,W,q,V){z.isScene!==!0&&(z=K),qe.resetTextureUnits();let re=z.fog,xe=q.isMeshStandardMaterial?z.environment:null,Ce=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:zi,Se=(q.isMeshStandardMaterial?yt:Ct).get(q.envMap||xe),ke=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ze=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!W.morphAttributes.position,Ze=!!W.morphAttributes.normal,st=!!W.morphAttributes.color,xt=Kn;q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(xt=y.toneMapping);let ht=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ot=ht!==void 0?ht.length:0,Oe=Ae.get(q),pt=d.state.lights;if(fe===!0&&(Y===!0||S!==g)){let Ht=S===g&&q.id===x;he.setState(q,S,Ht)}let Qe=!1;q.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==pt.state.version||Oe.outputColorSpace!==Ce||V.isBatchedMesh&&Oe.batching===!1||!V.isBatchedMesh&&Oe.batching===!0||V.isBatchedMesh&&Oe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Oe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Oe.instancing===!1||!V.isInstancedMesh&&Oe.instancing===!0||V.isSkinnedMesh&&Oe.skinning===!1||!V.isSkinnedMesh&&Oe.skinning===!0||V.isInstancedMesh&&Oe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Oe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Oe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Oe.instancingMorph===!1&&V.morphTexture!==null||Oe.envMap!==Se||q.fog===!0&&Oe.fog!==re||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==he.numPlanes||Oe.numIntersection!==he.numIntersection)||Oe.vertexAlphas!==ke||Oe.vertexTangents!==ze||Oe.morphTargets!==Ne||Oe.morphNormals!==Ze||Oe.morphColors!==st||Oe.toneMapping!==xt||Oe.morphTargetsCount!==ot)&&(Qe=!0):(Qe=!0,Oe.__version=q.version);let Kt=Oe.currentProgram;Qe===!0&&(Kt=jr(q,z,V));let ns=!1,Qt=!1,Gs=!1,mt=Kt.getUniforms(),fn=Oe.uniforms;if(ye.useProgram(Kt.program)&&(ns=!0,Qt=!0,Gs=!0),q.id!==x&&(x=q.id,Qt=!0),ns||g!==S){ye.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),mt.setValue(D,"projectionMatrix",S.projectionMatrix),mt.setValue(D,"viewMatrix",S.matrixWorldInverse);let qt=mt.map.cameraPosition;qt!==void 0&&qt.setValue(D,ue.setFromMatrixPosition(S.matrixWorld)),we.logarithmicDepthBuffer&&mt.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&mt.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),g!==S&&(g=S,Qt=!0,Gs=!0)}if(V.isSkinnedMesh){mt.setOptional(D,V,"bindMatrix"),mt.setOptional(D,V,"bindMatrixInverse");let Ht=V.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),mt.setValue(D,"boneTexture",Ht.boneTexture,qe))}V.isBatchedMesh&&(mt.setOptional(D,V,"batchingTexture"),mt.setValue(D,"batchingTexture",V._matricesTexture,qe),mt.setOptional(D,V,"batchingIdTexture"),mt.setValue(D,"batchingIdTexture",V._indirectTexture,qe),mt.setOptional(D,V,"batchingColorTexture"),V._colorsTexture!==null&&mt.setValue(D,"batchingColorTexture",V._colorsTexture,qe));let dn=W.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&oe.update(V,W,Kt),(Qt||Oe.receiveShadow!==V.receiveShadow)&&(Oe.receiveShadow=V.receiveShadow,mt.setValue(D,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(fn.envMap.value=Se,fn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(fn.envMapIntensity.value=z.environmentIntensity),Qt&&(mt.setValue(D,"toneMappingExposure",y.toneMappingExposure),Oe.needsLights&&dp(fn,Gs),re&&q.fog===!0&&te.refreshFogUniforms(fn,re),te.refreshMaterialUniforms(fn,q,O,B,d.state.transmissionRenderTarget[S.id]),Ds.upload(D,vu(Oe),fn,qe)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ds.upload(D,vu(Oe),fn,qe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&mt.setValue(D,"center",V.center),mt.setValue(D,"modelViewMatrix",V.modelViewMatrix),mt.setValue(D,"normalMatrix",V.normalMatrix),mt.setValue(D,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Ht=q.uniformsGroups;for(let qt=0,Fc=Ht.length;qt<Fc;qt++){let Ci=Ht[qt];We.update(Ci,Kt),We.bind(Ci,Kt)}}return Kt}function dp(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function pp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(S,z,W){let q=Ae.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ae.get(S.texture).__webglTexture=z,Ae.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,z){let W=Ae.get(S);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0};let mp=D.createFramebuffer();this.setRenderTarget=function(S,z=0,W=0){E=S,R=z,w=W;let q=!0,V=null,re=!1,xe=!1;if(S){let Se=Ae.get(S);if(Se.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Se.__webglFramebuffer===void 0)qe.setupRenderTarget(S);else if(Se.__hasExternalTextures)qe.rebindTextures(S,Ae.get(S.texture).__webglTexture,Ae.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ne=S.depthTexture;if(Se.__boundDepthTexture!==Ne){if(Ne!==null&&Ae.has(Ne)&&(S.width!==Ne.image.width||S.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(S)}}let ke=S.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(xe=!0);let ze=Ae.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[z])?V=ze[z][W]:V=ze[z],re=!0):S.samples>0&&qe.useMultisampledRTT(S)===!1?V=Ae.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?V=ze[W]:V=ze,M.copy(S.viewport),P.copy(S.scissor),C=S.scissorTest}else M.copy(ee).multiplyScalar(O).floor(),P.copy(_e).multiplyScalar(O).floor(),C=se;if(W!==0&&(V=mp),ye.bindFramebuffer(D.FRAMEBUFFER,V)&&q&&ye.drawBuffers(S,V),ye.viewport(M),ye.scissor(P),ye.setScissorTest(C),re){let Se=Ae.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,Se.__webglTexture,W)}else if(xe){let Se=z;for(let ke=0;ke<S.textures.length;ke++){let ze=Ae.get(S.textures[ke]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ke,ze.__webglTexture,W,Se)}}else if(S!==null&&W!==0){let Se=Ae.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,W)}x=-1},this.readRenderTargetPixels=function(S,z,W,q,V,re,xe,Ce=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ae.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){ye.bindFramebuffer(D.FRAMEBUFFER,Se);try{let ke=S.textures[Ce],ze=ke.format,Ne=ke.type;if(!we.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-q&&W>=0&&W<=S.height-V&&(S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(z,W,q,V,Le.convert(ze),Le.convert(Ne),re))}finally{let ke=E!==null?Ae.get(E).__webglFramebuffer:null;ye.bindFramebuffer(D.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(S,z,W,q,V,re,xe,Ce=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ae.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se)if(z>=0&&z<=S.width-q&&W>=0&&W<=S.height-V){ye.bindFramebuffer(D.FRAMEBUFFER,Se);let ke=S.textures[Ce],ze=ke.format,Ne=ke.type;if(!we.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.bufferData(D.PIXEL_PACK_BUFFER,re.byteLength,D.STREAM_READ),S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ce),D.readPixels(z,W,q,V,Le.convert(ze),Le.convert(Ne),0);let st=E!==null?Ae.get(E).__webglFramebuffer:null;ye.bindFramebuffer(D.FRAMEBUFFER,st);let xt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await hd(D,xt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ze),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,re),D.deleteBuffer(Ze),D.deleteSync(xt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,z=null,W=0){let q=Math.pow(2,-W),V=Math.floor(S.image.width*q),re=Math.floor(S.image.height*q),xe=z!==null?z.x:0,Ce=z!==null?z.y:0;qe.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,xe,Ce,V,re),ye.unbindTexture()};let gp=D.createFramebuffer(),_p=D.createFramebuffer();this.copyTextureToTexture=function(S,z,W=null,q=null,V=0,re=null){re===null&&(V!==0?(bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=V,V=0):re=0);let xe,Ce,Se,ke,ze,Ne,Ze,st,xt,ht=S.isCompressedTexture?S.mipmaps[re]:S.image;if(W!==null)xe=W.max.x-W.min.x,Ce=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,ke=W.min.x,ze=W.min.y,Ne=W.isBox3?W.min.z:0;else{let dn=Math.pow(2,-V);xe=Math.floor(ht.width*dn),Ce=Math.floor(ht.height*dn),S.isDataArrayTexture?Se=ht.depth:S.isData3DTexture?Se=Math.floor(ht.depth*dn):Se=1,ke=0,ze=0,Ne=0}q!==null?(Ze=q.x,st=q.y,xt=q.z):(Ze=0,st=0,xt=0);let ot=Le.convert(z.format),Oe=Le.convert(z.type),pt;z.isData3DTexture?(qe.setTexture3D(z,0),pt=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(qe.setTexture2DArray(z,0),pt=D.TEXTURE_2D_ARRAY):(qe.setTexture2D(z,0),pt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);let Qe=D.getParameter(D.UNPACK_ROW_LENGTH),Kt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ns=D.getParameter(D.UNPACK_SKIP_PIXELS),Qt=D.getParameter(D.UNPACK_SKIP_ROWS),Gs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ht.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ht.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ke),D.pixelStorei(D.UNPACK_SKIP_ROWS,ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ne);let mt=S.isDataArrayTexture||S.isData3DTexture,fn=z.isDataArrayTexture||z.isData3DTexture;if(S.isDepthTexture){let dn=Ae.get(S),Ht=Ae.get(z),qt=Ae.get(dn.__renderTarget),Fc=Ae.get(Ht.__renderTarget);ye.bindFramebuffer(D.READ_FRAMEBUFFER,qt.__webglFramebuffer),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,Fc.__webglFramebuffer);for(let Ci=0;Ci<Se;Ci++)mt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.get(S).__webglTexture,V,Ne+Ci),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.get(z).__webglTexture,re,xt+Ci)),D.blitFramebuffer(ke,ze,xe,Ce,Ze,st,xe,Ce,D.DEPTH_BUFFER_BIT,D.NEAREST);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Ae.has(S)){let dn=Ae.get(S),Ht=Ae.get(z);ye.bindFramebuffer(D.READ_FRAMEBUFFER,gp),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,_p);for(let qt=0;qt<Se;qt++)mt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dn.__webglTexture,V,Ne+qt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dn.__webglTexture,V),fn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.__webglTexture,re,xt+qt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ht.__webglTexture,re),V!==0?D.blitFramebuffer(ke,ze,xe,Ce,Ze,st,xe,Ce,D.COLOR_BUFFER_BIT,D.NEAREST):fn?D.copyTexSubImage3D(pt,re,Ze,st,xt+qt,ke,ze,xe,Ce):D.copyTexSubImage2D(pt,re,Ze,st,ke,ze,xe,Ce);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else fn?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(pt,re,Ze,st,xt,xe,Ce,Se,ot,Oe,ht.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(pt,re,Ze,st,xt,xe,Ce,Se,ot,ht.data):D.texSubImage3D(pt,re,Ze,st,xt,xe,Ce,Se,ot,Oe,ht):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,re,Ze,st,xe,Ce,ot,Oe,ht.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,re,Ze,st,ht.width,ht.height,ot,ht.data):D.texSubImage2D(D.TEXTURE_2D,re,Ze,st,xe,Ce,ot,Oe,ht);D.pixelStorei(D.UNPACK_ROW_LENGTH,Qe),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Kt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ns),D.pixelStorei(D.UNPACK_SKIP_ROWS,Qt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Gs),re===0&&z.generateMipmaps&&D.generateMipmap(pt),ye.unbindTexture()},this.initRenderTarget=function(S){Ae.get(S).__webglFramebuffer===void 0&&qe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qe.setTextureCube(S,0):S.isData3DTexture?qe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qe.setTexture2DArray(S,0):qe.setTexture2D(S,0),ye.unbindTexture()},this.resetState=function(){R=0,w=0,E=null,ye.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}};function Ki(n,e,t,i,s=1){n.put("ball",16730140,e,t,i,.227*s,.232*s,.227*s),n.rod(16760126,e,t,i,.235*s,.099*s,.235*s);for(let r of[-1,1])n.rod(16757048,e,t+r*.11*s,i,.125*s,.032*s,.125*s);n.rod(10822963,e,t-.172*s,i,.033*s,.112*s,.034*s)}function Hd(n,e,t){let i=Math.cos(t),s=Math.sin(t),r=([a,c,l])=>[e+i*(a-e),c,l-s*(a-e)],o=(a,c,l,h,u,f,p,_,v=0,m=0,d=0)=>n.put(a,c,...r([l,h,u]),f,p,_,v+t,m,d);return{put:o,box:(...a)=>o("block",...a),yard:(a,c,l,h)=>n.yard(a,r(c),r(l),h)}}function Gd(n,e,t,i){let{rod:s,box:r,put:o,yard:a}=n;if(e==="lantern"){for(let c of[-1,1]){a(16757048,[1.016,.559,.342*c],[1.613,.861,.121*c],.073),a(10822963,[1.063,.675,.348*c],[1.615,.928,.128*c],.06),o("ball",16757048,1.58,.911,.111*c,.246,.176,.128),o("ball",3154486,1.597,.933,.178*c,.065,.067,.036),a(16757048,[1.521,.947,.12*c],[1.331,1.113,.12*c],.045),Ki(n,-1.311,.822,.497*c,.81),r(3154486,-1.107,1.042,.303*c,.856,.069,.585,0,0,c*.212);for(let l=0;l<6;l++)r(16757048,-1.478+.148*l,1.084,.295*c,.029,.027,.58,0,0,c*.213);a(16757048,[-1.527,.977,.562*c],[-.699,.977,.562*c],.042);for(let l=-1;l<=1;l++)Ki(n,.423*l,.547,.549*c,.53)}if(!i){let{yard:c,box:l,put:h}=Hd(n,-.82,-.482);c(3154486,[-.812,.59,-.25],[-.812,2.352,-.693],.061);for(let u=0;u<9;u++){let f=u/8,p=.812+.251*Math.sin(f*3.4),_=1.133+.124*u,v=-.37-.044*u;l(u===0||u===8?16757048:u%2?10822963:13120301,-.819-p*.382,_,v,p,.139,.048,0,.145,-.32),l(16757048,-.819-p*.382,_-.062,v+.024,p+.055,.023,.039,0,.145,-.32)}h("pennant",t,-.799,2.29,-.68,.611,.213,.343),h("ball",16757048,-1.139,1.636,-.482,.344,.347,.048,0,0,-.31),h("ball",t,-1.139,1.636,-.464,.231,.234,.042,0,0,-.31),n.yard(16773834,[-.817,2.326,-.692],[1.189,.626,-.315],.022)}}else if(e==="jade"){for(let c of[-1,1]){for(let l of[-1,1]){a(13539662,[.697*l,.517,.337*c],[.697*l,.192,.946*c],.061);for(let h=0;h<3;h++)r(554591,.692*l+h*.043,.169,.917*c,.025,.135,.159)}o("hull",554591,0,.144,.929*c,2.496,.226,.172),o("hull",16773834,0,.21,.929*c,2.54,.105,.181),r(13539662,.027,.293,.827*c,1.556,.052,.052);for(let l=0;l<5;l++)r(t,-.506+.216*l,.53,.562*c,.156,.115,.027,0,l%2?.34:-.34);a(554591,[1.078,.53,.217*c],[1.671,.822,.063*c],.072),o("palm",1611115,1.581,.766,.084*c,.361,.32,.142,c*.35,.779),o("palm",12834885,1.579,.771,.089*c,.296,.29,.124,c*.543,.24)}if(!i){let{yard:c,box:l,put:h}=Hd(n,-.62,-.481);c(13539662,[-.62,.537,-.249],[-.622,2.38,-.69],.043);for(let u=0;u<10;u++){let f=u/10,p=1.476*(1-f)+.064;l(u%3===0?554591:u%3===1?16773834:u===5?t:7528366,-.621+p/2,1.159+f*1.109,-.372-.299*f,p,.129,.034,0,0,-.267)}c(13539662,[-.62,2.282,-.681],[.943,1.115,-.352],.039),h("pennant",t,-.619,2.303,-.688,.535,.171,.289)}}}function Wd(n,e,t){let{put:i,rod:s,box:r,yard:o}=n;e==="lantern"?(i("ball",3154486,0,.609,-.02,.244,.144,.226),s(t,0,.598,-.009,.247,.037,.246),s(16757048,0,.674,-.028,.046,.052,.046),i("ball",10822963,0,.712,-.029,.066,.066,.066),o(13539662,[.129,.261,.091],[.236,.455,.147],.023),Ki(n,.224,.358,.145,.58),r(16757048,0,.356,.098,.029,.155,.012)):(i("cap",15977592,0,.652,-.007,.439,.183,.439),s(t,0,.576,-.008,.449,.027,.442),i("cap",t,0,.706,-.007,.229,.087,.228),i("palm",554591,.116,.611,.107,.15,.081,.074,.26,1.016),i("ball",15751507,.116,.607,.117,.076,.074,.069),o(13539662,[.129,.261,.091],[.273,.559,.12],.021),i("pennant",t,.267,.51,.12,.189,.099,.117))}function iu(n,e,t,i){let{put:s,box:r,rod:o,yard:a}=n;if(e==="lantern"){o(3154486,t-.68,.973,1.241,.052,1.326,.052);for(let c of[-1,1])a(16757048,[t,.491+1,1.241],[t+.683*c,1.601,1.241],.019),Ki(n,t+.321*c,1.412,1.241,.843),r(10822963,t+.183*c,.999,.997,.42,.062,.57,0,-.263*c);r(16757048,t,1.044,.986,.06,.083,.622),r(3154486,t,.698,.979,.697,.088,.57);for(let c=0;c<3;c++)s("rock",c===1?16764745:16730140,t+(c-1)*.189,.786,1.162,.161,.153,.155)}else if(e==="jade"){for(let c=0;c<7;c++)s("palm",[1394739,3244358,7646007][c%3],t-.34,.369,1.279,.594,.31,.214,c*2.16,.452+c%2*.55),c%2&&s("rock",i%2?14763615:16756305,t-.37+.151*Math.cos(c*2.3),.615,1.34+.161*Math.sin(c*2.3),.122,.149,.127);i%3===0&&(a(13539662,[t+.291,.366,1.19],[t+.291,1.384,1.19],.042),s("cap",16310937,t+.291,1.402,1.19,.797,.309,.797),s("cap",554591,t+.291,1.455,1.19,.582,.229,.582))}}var Xr={block:new xi,mast:new Vi(.5,.5,1,9),rock:new Cr(.5),body:new Vi(.53,.414,1,10),ball:new wr(.5,10,7),shade:new Er(.5,12),cap:new Ar(.5,1,9),ring:new As(.443,.057,5,16),arc:new As(.451,.049,5,12,Math.PI)};function su(n){let e=[],t=[];for(let[r,[o,a,c,l]]of n.entries())if(e.push(o,l,-a,o,c,-a*.79,o,c,a*.79,o,l,a),r)for(let h=0;h<4;h++){let u=r*4+h,f=r*4+(h+1)%4;t.push(u-4,f-4,f,u-4,f,u)}let i=e.length/3;t.push(0,1,2,2,3,0,i-1,i-2,i-3,i-3,i-4,i-1);let s=new kt;return s.setAttribute("position",new et(e,3)),s.setIndex(t),s.toNonIndexed()}Xr.hull=su([[-.5,.238,-.12,.411],[-.424,.411,-.47,.238],[-.24,.5,-.5,.203],[.243,.5,-.5,.203],[.433,.273,-.336,.292],[.54,.048,.221,.5]]);Xr.palm=su([[0,.013,0,.013],[.284,.39,.32,.4],[.55,.5,.342,.386],[.832,.28,-.012,.066],[1,0,-.591,-.53]]);Xr.pennant=su([[0,.036,-.5,.5],[.556,.214,-.45,.5],[1,.036,-.19,.289]]);for(let n of Object.values(Xr))n.attributes.normal||n.computeVertexNormals();var dt=16772541,Vt=16760136,wn=9589036,Gr=13997648,_t=4401433,kn=1258055,bc=11289904,Qi=16775135,Jt=Math.PI;function qr(n="classic"){let e=[],t=[],i=[],s=[],r=[],o=new gt,a=new He,c=new H,l=new H,h=new An,u=new cn,f=new Xe;function p(T,y,L,R,w,E,x,g,M=0,P=0,C=0){let I=Xr[T],{position:N,normal:F}=I.attributes,B=e.length/3;o.compose(l.set(L,R,w),h.setFromEuler(u.set(C,M,P,"YXZ")),c.set(E,x,g)),a.getNormalMatrix(o),n==="lantern"?y===kn?y=16760126:y===bc?y=2434124:y===13591860&&(y=9712457):n==="jade"&&(y===bc?y=1273961:y===13591860?y=1354369:y===15173698&&(y=14211995)),f.set(y);for(let O=0;O<N.count;O++){c.fromBufferAttribute(N,O).applyMatrix4(o),e.push(c.x,c.y,c.z),r.push(T==="pennant"?N.getX(O):T==="palm"?.32*N.getX(O):0);let X=Math.max(-.5,Math.min(.5,N.getY(O)));c.fromBufferAttribute(F,O).applyNormalMatrix(a),t.push(c.x,c.y,c.z);let j=T==="block"?.86+.28*X:.9+.2*X;s.push(f.r*j,f.g*j,f.b*j)}for(let O=0;O<(I.index?.count??N.count);O++)i.push(B+(I.index?I.index.getX(O):O))}function _(T,y,L,R=.024){let w=L[0]-y[0],E=L[1]-y[1],x=L[2]-y[2],g=Math.hypot(w,E,x);p("mast",T,y[0]+w*.5,y[1]+E*.5,y[2]+x*.5,R,g,R,Math.atan2(w,x),0,Math.acos(E/g))}function v(T){let y=(w,E)=>{let x=Math.sin(w*Jt)*Math.sin(E*Jt);return[-.865-.607*w-.053*x,1.085+.886*E-.29*w*E,-.31+.114*w-.266*E+.187*x]};for(let w=0;w<10;w++)for(let E=0;E<8;E++){let x=e.length/3,g=w===0||w===9||E===7||E===0;f.set(g?T:w%3===0?dt:Qi);for(let[M,P]of[[0,0],[1,0],[1,1],[0,1]]){let C=(E+M)/8,I=(w+P)/10;e.push(...y(C,I));let N=Math.cos(Jt*C),F=new H(.57*N,-.41*Math.cos(Jt*I),1).normalize();t.push(F.x,F.y,F.z);let B=.72+.24*I+.11*N;s.push(f.r*B,f.g*B,f.b*B),r.push(Math.sin(C*Jt)*Math.sin(I*Jt))}i.push(x,x+2,x+1,x,x+3,x+2)}for(let w of[0,.46,1])_(w===.46?12815700:_t,y(0,w),y(1,w),w===.46?.016:.037);_(_t,[-.865,.478,-.177],[-.865,2.1,-.608],.049),_(dt,y(1,1),[-1.357,.496,.291],.018),_(dt,y(0,1),[.561,.638,-.483],.021),_(dt,y(1,0),[-1.331,.465,-.128],.019),p("pennant",T,-.867,2,-.604,.548,.174,.371)}function m(){let T=new kt;T.setAttribute("position",new et(e,3)),T.setAttribute("normal",new et(t,3)),T.setAttribute("color",new et(s,3)),T.setAttribute("flex",new et(r,1)),T.setIndex(i);let y=new Rr({vertexColors:!0,side:_n,shininess:19,specular:3355178}),L={value:0};y.defines=n==="lantern"?{PORT_LANTERNS:1}:{},y.userData.breeze=L,y.onBeforeCompile=w=>{w.uniforms.windTime=L,w.vertexShader=`attribute float flex;uniform float windTime;varying vec3 wood;
`+w.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      wood=position;
      if(flex>0.001) {
        float pulse=windTime*3.3-position.x*5.3+position.y*1.9;
        transformed.z+=flex*(.079*sin(pulse)+.036*cos(pulse*1.97));
        transformed.y+=flex*.052*sin(pulse*.93);
      }
      `),w.fragmentShader=`varying vec3 wood;
`+w.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float grain=sin(wood.z*177.+1.15*sin(wood.x*14.)+wood.y*29.);
      diffuseColor.rgb*=.986+.056*grain;
      #ifdef PORT_LANTERNS
      if (diffuseColor.r>.6 && diffuseColor.g<.57 && diffuseColor.b<.12) {
        totalEmissiveRadiance+=diffuseColor.rgb*(.72+.14*cos(wood.x*6.+wood.y*5.));
      }
      #endif
      `)};let R=new Bt(T,y);return R.castShadow=R.receiveShadow=!0,R}return{put:p,box:(...T)=>p("block",...T),rod:(...T)=>p("mast",...T),finish:m,yard:_,sail:v}}function Wr({rod:n},e,t,i,s=1){n(9982246,e,t+.17*s,i,.286*s,.34*s,.286*s);for(let r of[.072,.261])n(3484452,e,t+r*s,i,.301*s,.04*s,.301*s);n(Gr,e,t+.338*s,i,.236*s,.021*s,.236*s)}function Mc({box:n},e,t,i,s=1){n(wn,e,t+.14*s,i,.421*s,.278*s,.324*s),n(Gr,e,t+.272*s,i,.439*s,.054*s,.34*s);for(let r of[-1,1])n(_t,e+r*.12*s,t+.162*s,i,.035*s,.304*s,.347*s)}function ru({put:n,rod:e},t,i,s,r,o=1){e(_t,t,i+.514*o,s,.03*o,1.028*o,.03*o),e(Vt,t,i+1.05*o,s,.059*o,.074*o,.059*o),n("pennant",r,t,i+.85*o,s,.62*o,.312*o,.395*o)}function Sc(n,e=!1,t=-1,i="classic"){let s=qr(i),{put:r,box:o,rod:a}=s;r("hull",_t,0,.211,0,2.91,.585,1.07),r("hull",e?1580325:n,0,.309,0,2.98,.431,1.1),r("hull",Vt,0,.393,0,3.04,.216,1.125),r("hull",e?3811875:wn,0,.43,0,2.964,.176,1.062);for(let c=0;c<9;c++)o(c%2?wn:Gr,0,.478,(c-4)*.106,1.97-Math.max(0,Math.abs(c-4)-3)*.391,.047,.099);for(let c of[-1,1]){o(_t,-.081,.552,.487*c,1.496,.142,.046),o(Vt,-.081,.638,.487*c,1.529,.031,.052);for(let l=-3;l<=3;l++)o(Gr,l*.242,.51,.516*c,.042,.221,.041);o(_t,1.078,.534,.284*c,.94,.12,.06,c*.472),o(Vt,1.078,.599,.284*c,.946,.028,.063,c*.472),r("ring",Qi,-.539,.427,.57*c,.266,.266,.256),a(Vt,1.216,.39,.319*c,.136,.039,.136,0,0,Jt/2),a(kn,1.216,.39,.346*c,.071,.029,.071,0,0,Jt/2),o(_t,-1.11,.743,.294*c,.049,.614,.049)}for(let c=0;c<6;c++)o(c%2?dt:n,-1.049,.985,(c-2.5)*.146,.718,.048,.159,0,0,(c-2.5)*.055);if(e){a(_t,0,1.163,0,.066,1.381,.066),o(_t,0,1.71,0,1.356,.059,.062);for(let c=0;c<7;c++){let l=c/6;o(2237232,0,1.722-.576*l,-.031+.472*l,1.354-l*.411,.102,.102)}r("rock",dt,0,1.552,.196,.348,.331,.217);for(let c of[-1,1])o(_t,.081*c,1.625,.277,.073,.056,.073),o(dt,0,1.311,.461,.542,.043,.052,c*.329,0,.52);ru(s,0,1.355,0,15087127,.691),s.yard(dt,[0,1.73,0],[1.371,.492,0],.02),s.yard(dt,[0,1.73,0],[-1.366,.492,0],.02);for(let c of[-1,0,1])a(kn,c*.316,.634,.498,.129,.307,.129,0,0,Jt*.5),a(198154,c*.316,.634,.659,.088,.015,.088,0,0,Jt*.5)}else{if(t===3)Mc(s,.845,.483,.062,1.124),r("rock",889950,.819,.911,.089,.31,.303,.35),r("rock",6014602,.887,.866,-.053,.173,.206,.24);else if(t===1)for(let c=0;c<3;c++){let l=[3559372,4233950,10542322][c];a(l,.876,.597+c*.128,.018,.16,.483,.16,0,0,Jt*.5),a(dt,.876,.597+c*.128,.018,.167,.07,.168,0,0,Jt*.5)}else if(t===0||t===2)for(let c=0;c<5;c++)r("rock",t===0?13466684:16767841,.732+.113*(c%3),.565+.159*Math.floor(c/3),.034,.245,.207,.387);else Mc(s,.845,.483,.062,1.193);o(n,-.011,.634,.527,1.432,.122,.037),o(n,.162,.515,-.001,.917,.042,.796),Wr(s,.418,.498,.197),Wr(s,.419,.492,-.132,.866),i==="classic"&&s.sail(n),s.yard(_t,[1.119,.521,0],[1.83,.823,0],.053);for(let c of[-1,1]){s.yard(dt,[1.807,.804,0],[.868,.638,.444*c],.017),o(dt,-.081,.374,.547*c,1.343,.035,.029);for(let l=-1;l<=2;l++){let h=l*.318;a(Vt,h,.427,.561*c,.119,.029,.118,0,0,Jt*.5),a(kn,h,.427,.582*c,.078,.023,.078,0,0,Jt*.5)}o(Vt,-1.414,.539,c*.246,.148,.269,.038,0,.18),r("ball",16756022,-1.196,.782,c*.396,.149,.187,.154),a(_t,-1.19,.899,c*.397,.086,.101,.084)}o(_t,-1.46,.363,0,.119,.664,.115,0,.168),o(wn,-1.54,.159,0,.208,.323,.047),o(dt,-.729,1.007,0,.054,.059,.93);for(let c=0;c<8;c++)o(Vt,-.087+.193*c,.642,.558,.036,.026,.024)}return i!=="classic"&&Gd(s,i,n,e),s.finish()}function Xd(n,e="classic"){let t=qr(e),{rod:i,put:s,box:r,finish:o,yard:a}=t,c=14984565;i(3548707,0,.013,0,.327,.041,.327),i(Vt,0,.035,0,.309,.014,.309);for(let l of[-1,1])r(_t,l*.056,.066,.026,.092,.052,.143),s("body",kn,l*.054,.144,.005,.097,.142,.102,0,l*.087),s("body",n,l*.127,.359,0,.081,.162,.103,0,l*.286),i(Qi,l*.145,.308,0,.087,.035,.091,0,l*.286),a(c,[l*.147,.301,.005],[l*.133,.263,.087],.055),s("ball",c,l*.129,.261,.09,.073,.069,.076),s("ball",c,l*.099,.502,.009,.041,.056,.045);s("body",n,0,.322,0,.228,.226,.194),i(dt,0,.239,0,.219,.039,.192),i(_t,0,.263,0,.226,.022,.198),i(Qi,0,.421,.004,.181,.046,.174),r(Qi,.036,.383,.093,.037,.089,.028,0,.345),s("ball",_t,0,.531,-.032,.208,.212,.196),s("ball",c,0,.519,.032,.199,.19,.191);for(let l of[-1,1])s("ball",2955540,l*.037,.53,.118,.022,.031,.018);return r(9061944,0,.478,.117,.048,.009,.011),e!=="classic"?Wd(t,e,n):(i(n,0,.593,-.026,.307,.033,.308,0,0,-.263),i(n,0,.629,-.034,.198,.073,.192,0,0,-.253),i(Vt,0,.614,-.031,.205,.018,.196,0,0,-.253),s("ball",Qi,0,.636,.061,.042,.047,.035)),o()}function yc({put:n,rod:e},t,i,s,r){for(let o=0;o<5;o++)e(o%2?wn:6501659,t+o*.025,i+r*(o+.5)/5,s,.123-o*.009,r*.217,.125-o*.009,0,-.077);for(let o=0;o<9;o++){let a=r*(o%2?.548:.405);n("palm",[6853942,2261573,5155913][o%3],t+.11,i+r,s,a,a*.536,.238,2.41*o,o%2?.115:.682)}for(let o of[-1,1])n("rock",wn,t+.121+o*.068,i+r-.065,s+.046,.134,.142,.141)}function ov({box:n,rod:e,put:t},i,s,r,o){let a=o?1.974:1.13;n(15185784,i,s+a*.5,r,.942,a,.94);for(let c of[.03,a-.709,a-.104,a])n(dt,i,s+c,r,1.042,.065,1.042);for(let c of[-1,1]){for(let l of[-1,1])n(dt,i+.439*c,s+a*.5,r+.439*l,.116,a,.116);n(kn,i,s+a-.401,r+c*.48,.34,.427,.024),t("arc",dt,i,s+a-.301,r+c*.491,.455,.381,.415),n(kn,i+c*.479,s+a-.401,r,.025,.43,.32)}t("cap",o?3109492:bc,i,s+a+.465,r,1.421,.893,1.417),e(Vt,i,s+a+.99,r,.05,.356,.05),o&&n(Vt,i,s+a+1.053,r,.287,.051,.052)}function qd(n,e,t,i,s,r,o){let{box:a,put:c}=n;a(o,e,t+r*.5,i,s,r,1.15),a(dt,e,t+r-.084,i,s+.093,.106,1.183);for(let l of[-1,1]){a(bc,e,t+r+.131,i+l*.314,s+.15,.079,.769,0,0,l*.512);for(let h=-3;h<=3;h++)a(13591860,e+s*h*.151,t+r+.166,i+l*.314,.044,.042,.77,0,0,l*.512);a(kn,e+s*l*.229,t+r*.42,i+.591,.246,r*.672,.03),c("arc",Qi,e+s*l*.229,t+r*.633,i+.612,.317,.301,.384),a(dt,e+s*l*.466,t+r*.462,i+.62,.087,r*.898,.116),a(dt,e+l*s*.509,t+r*.36,i,.061,r*.702,.779)}a(15173698,e,t+r+.339,i,s+.152,.089,.112),a(wn,e,t+r*.275,i+.662,s,.072,.135);for(let l of[-1,1]){for(let h of[-1,1]){let u=e+l*.229*s+h*.16;a(3630434,u,t+r*.48,i+.611,.08,r*.414,.047)}a(16761448,e+l*.229*s,t+r*.59,i+.607,.139,.082,.026)}for(let l=0;l<6;l++)a(l%2?dt:2583922,e+s*(l-2.5)/6,t+r*.777,i+.74,s/6,.041,.369,0,0,.245);a(wn,e+.253,t+r+.317,i+.216,.159,.315,.145),a(dt,e+.253,t+r+.493,i+.216,.207,.071,.179)}function Yd(n,e="classic"){let t=qr(e),{box:i,put:s}=t;i(9791298,0,.067,0,n,.441,3.04),i(15253381,0,.296,0,n,.104,3.024);let r=Math.ceil(n/1.36);for(let o=0;o<r;o++){let a=(o-(r-1)*.5)*1.36;e!=="classic"&&iu(t,e,a,o),o%5===2?ov(t,a,.316,-.068,o%10===2):qd(t,a,.34,-.082,1.202,.82+o%4*.166,[13863522,15717531,16773062,15643728][o%4]),o%3!==0?yc(t,a+.51,.327,.739,1.41+.12*(o%4)):ru(t,a-.41,.354,.885,10693910,.916),o%2===0?Mc(t,a,.347,.934):Wr(t,a,.352,.891);for(let c=0;c<3;c++)i(13083774,a-.442+c*.445,.19,1.496,.436,.374,.16),s("rock",6707286,a-.442+c*.445,.01,1.61,.478,.29,.414)}return t.finish()}function ou(n=!1,e="classic"){let t=qr(e),{box:i,rod:s}=t;for(let r=0;r<13;r++)i(r%3?12549182:11825462,-.066,.19,(r-6)*.192,1.796,.162,.18);for(let r of[-1,1]){i(wn,.767*r,.094,0,.144,.161,2.719);for(let o=-1;o<=1;o++)e==="lantern"&&Ki(t,.781*r,.72,1.142*o,.91),s(_t,.781*r,.147,1.142*o,.192,.722,.192),s(dt,.781*r,.441,1.142*o,.204,.072,.204),s(Gr,.781*r,.517,1.142*o,.187,.025,.187)}for(let r of[-1,1])for(let o=0;o<2;o++)t.yard(dt,[.781*r,.461,1.142*(o-1)],[.781*r,.461,1.142*o],.032);if(n){i(wn,-.513,.998,-.814,.112,1.529,.112),i(_t,-.513,1.651,-.194,.094,.118,1.74),i(wn,-.513,1.197,-.356,.089,1.273,.089,0,0,.82),s(kn,-.514,1.294,.578,.027,.71,.024),t.put("ring",Vt,-.514,.916,.577,.206,.212,.171),i(_t,-.085,1.59,-.813,1.064,.078,.084),s(_t,.32,1.136,-.816,.025,.871,.025),t.put("ring",Vt,.32,.721,-.816,.225,.219,.225);for(let r=-1;r<=1;r++)i(r===0?Vt:_t,-.191+r*.197,1.592,-.813,.091,.083,.092);Wr(t,.373,.265,-.793)}else Mc(t,.246,.262,-.656,1.296),Wr(t,-.432,.26,-.649,1.12);return t.finish()}function Tc(n=!1,e=!1,t="classic"){let i=qr(t),{put:s,rod:r}=i;for(let o=0;o<16;o++){let a=o*.393;s("rock",o%3?7693395:10191964,1.145*Math.sin(a),.048,.841*Math.cos(a),.628,.56,.509)}if(r(16041335,0,.159,0,2.65,.305,1.971),n)qd(i,0,.311,-.144,1.36,.821,16374677);else{for(let o=0;o<4;o++)r(o%2?dt:e?2315658:12337196,0,.522+o*.327,-.116,.814-o*.083,.352,.814-o*.083);r(kn,0,1.711,-.116,.874,.076,.874),r(16764745,0,1.934,-.116,.427,.421,.427);for(let o of[-1,1])for(let a of[-1,1])r(_t,.164*o,1.934,-.116+.164*a,.043,.449,.043);s("cap",e?2315658:12337196,0,2.316,-.116,.812,.384,.817),ru(i,0,2.374,-.116,Vt,.61)}if(t==="lantern")for(let o=-1;o<=1;o++)Ki(i,o*.397,.827,.806,.94);else t==="jade"&&(yc(i,.317,.292,-.39,1.93),iu(i,t,.291,2));return yc(i,-.883,.267,-.01,1.36),yc(i,.821,.278,-.167,1.176),i.finish()}function $d(){let n={seconds:{value:0},hour:{value:0},styleId:{value:0},islands:{value:[0,1,2,3].map(()=>new H)},ratio:{value:1},tall:{value:!1},boats:{value:[0,1,2].map(()=>new ft)}},e=new ln({uniforms:n,vertexShader:`
      varying vec2 chart;
      void main(){
        chart=vec2(uv.x,1.-uv.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:`
      varying vec2 chart;
      uniform float seconds,ratio,hour,styleId;
      uniform vec3 islands[4];
      uniform bool tall;
      uniform vec4 boats[3];
      float hash(vec2 p){
        vec3 h=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
        h+=dot(h,h.yzx+33.33);
        return fract((h.x+h.y)*h.z);
      }
      float noise(vec2 v){
        vec2 i=floor(v),f=fract(v);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),
                   mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);
      }
      void main(){
        vec2 p=chart*vec2(ratio,1.);
        float t=seconds*.53;
        // Two crossing wave trains. Warp the small ripples around the tidal shelf.
        float swell=noise(p*vec2(5.,19.)+vec2(t*.167,-t*.18));
        float sand=noise(p*9.)*.38+noise(p*22.)*.114;
        vec2 tide=p+vec2(.006*swell,.014*swell);
        float coast=tall?chart.y:1.-chart.x;
        float shoal=1.-smoothstep(.035,.36,coast+sand*.25);
        float wave=noise(tide*vec2(24.,135.)+vec2(t*.5,-t*.43))*.694+noise(tide*vec2(96.,355.)-vec2(t,-t*.44))*.399;
        float depth=clamp(shoal+sand+.19*sin(p.x*10.+p.y*4.),0.,1.);
        vec3 col=mix(vec3(.003,.067,.128),vec3(.026,.46,.386),depth);
        col=mix(col,vec3(.153,.612,.522),smoothstep(.37,.88,swell)*.215);
        float sunline=abs(tide.x/ratio-.243-.178*p.y-.106*(swell-.5));
        float shaft=1.-smoothstep(.0,.174,sunline);
        float caustic=sin(tide.x*48.+swell*17.+t*.5)*cos(83.*tide.y+swell*16.);
        col+=vec3(.019,.076,.064)*smoothstep(.7,1.,caustic)*depth;
        col*=mix(vec3(1.),vec3(.785,.475,.565),hour);
        col+=vec3(.94,.557,.209)*shaft*(.07+hour*.17)*(.1+wave)*(1.-chart.y*.536);
        col+=vec3(1.,.89,.594)*shaft*smoothstep(.683,.881,wave);
        col*=.84+wave*.39;
        float fringe=sin(119.*coast+wave*3.+t*4.);
        col+=vec3(.18,.32,.27)*shoal*smoothstep(.79,.99,fringe);
        col+=vec3(.41,.52,.411)*smoothstep(.784,.981,wave)*(.48+depth);

        if(styleId==1.){
          // Moonlight breaks on one side of the bay, warm night-market
          // reflections scatter down the opposite bank.
          col=mix(vec3(.002,.007,.041),vec3(.041,.077,.195),depth*.82+wave*.21);
          col+=vec3(.17,.35,.68)*shaft*(.071+smoothstep(.56,.88,wave));
          float along=tall?chart.x:chart.y;
          float bands=cos((along+.014*swell+.021*wave)*109.);
          float glow=exp(-13.*max(0.,coast-.08))*(.26+wave)*(1.+.45*bands);
          col+=vec3(.833,.116,.041)*glow;
          col+=vec3(1.,.498,.088)*glow*smoothstep(.52,.78,wave);
          col+=vec3(.19,.46,.9)*smoothstep(.84,.96,wave);
        }else if(styleId==2.){
          // Sunlit translucent shoals over sand and reef. Tidal caustics
          // are locked to the sea bed while the highlights move with the waves.
          float shelf=clamp(depth+sand*.38+.15*sin(swell*7.2),0.,1.);
          col=mix(vec3(.005,.137,.222),vec3(.018,.68,.483),shelf);
          col=mix(col,vec3(.52,.863,.55),smoothstep(.72,1.,shelf)*.81);
          float rings=abs(sin(105.*p.x+swell*16.+t*1.24)+cos(131.*p.y+swell*12.-t*.73));
          col+=vec3(.113,.231,.125)*shelf*(1.-smoothstep(.019,.172,rings));
          col+=vec3(.81,.86,.61)*shaft*smoothstep(.56,.919,wave);
          col+=vec3(.475,.723,.532)*smoothstep(.762,.93,wave);
          col*=.876+wave*.291;
        }
        for(int i=0;i<4;i++){
          vec3 island=islands[i];
          vec2 at=(p-island.xy*vec2(ratio,1.))/island.z;
          if(abs(at.x)<2.13&&abs(at.y)<2.13){
            if(styleId==1.)col+=vec3(.985,.311,.043)*exp(-1.53*dot(at,at))*(.33+wave);
            float radius=length(at*vec2(.804,1.323));
            col*=.39+.61*smoothstep(.77,1.47,radius);
            float foam=abs(radius-1.16+.134*wave);
            col+=vec3(.318,.55,.466)*wave*(1.-smoothstep(.014,.194,foam));
          }
        }
        for(int i=0;i<3;i++){
          vec4 boat=boats[i];
          vec2 d=(p-boat.xy*vec2(ratio,1.))/max(.001,boat.z);
          if(tall)d=vec2(-d.y,d.x);
          if(abs(d.x)>1.7||abs(d.y)>.731)continue;
          if(styleId==1.){
            vec2 lamp=(d+vec2(.304,-.137))*vec2(6.7,3.1);
            col+=vec3(.844,.235,.059)*exp(-dot(lamp,lamp))*(.35+wave);
          }
          float radius=length((d-vec2(.026,-.023))*vec2(1.,2.52));
          col*=.306+.694*smoothstep(.34,.852,radius);
          // A vertically broken reflection along the lee rail.
          vec2 below=d+vec2(.02*(wave-.52),.103);
          float side=length(below*vec2(1.,1.71));
          col=mix(col,vec3(.257,.102,.027),max(0.,.435-side)*wave);
          float wake=abs(abs(d.y)-.26+.22*d.x);
          float foam=(1.-smoothstep(.012,.097,wake))*smoothstep(-1.44,-.41,d.x)*(1.-smoothstep(-.1,.41,d.x));
          col+=vec3(.63,.88,.78)*foam*boat.w*wave;
          col+=vec3(.268,.61,.638)*(1.-smoothstep(.022,.118,abs(radius-.559+.073*wave)))*wave;
          col+=vec3(.373,.70,.731)*(1.-smoothstep(.018,.24,abs(radius-.641+.115*wave)))*wave*boat.w;
        }
        col*=1.-.81*dot(chart-.5,chart-.5);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}),t=new Bt(new Hi(1,1),e);return t.rotation.x=-Math.PI/2,t}var Si=["#bc3d35","#2379bc","#f6bc32","#33835c","#a75995"],it=Math.PI,Ti=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Zd=n=>n*n*(3-2*n),Jd=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;function av(n,e){let t=n<e*1.053||n<505&&n<e*1.27,i=a=>t?.231+a*.245:.318+a*.187,s=(a,c)=>t?[i(a),.785-c*.0399]:[.115+c*.0493,i(a)],r=(a,c)=>a==="dock"?t?[i(c),.139]:[.872,i(c)]:a==="repair"?t?[.923,.329+c*.195]:[.303+c*.212,.888]:a==="insurance"?t?[.138,.908]:[.154,.119]:a==="pirate"?t?[.838,.908]:[.724,.114]:t?[.379+c*.22,.908]:[.388+c*.141,.119];function o(a,c){if(a?.repair!=null){let[l,h]=r("repair",a.repair);return t?[l-.071,h]:[l,h-.041]}if(a?.dock!=null){let[l,h]=r("dock",a.dock);return t?[l,h+.047]:[l-.036,h]}return s(c,Math.min(13,a?.pos??0))}return{tall:t,lane:i,route:s,bay:r,position:o}}function cv(n){let e=new xc({canvas:n,antialias:!0,alpha:!1}),t=e.getContext(),i=t.getExtension("WEBGL_debug_renderer_info"),s=!!i&&/swiftshader|llvmpipe/i.test(t.getParameter(i.UNMASKED_RENDERER_WEBGL)),r=new Mr,o=new Wi(-1,1,1,-1,.1,100),a=new Dr(16772555,2.46);a.position.set(-9,17,7);let c=new Lr(16774370,7576751,1.602),l=new Xe(16772042),h=new Xe(16753756);r.add(c,a);let u=$d();r.add(u);let f=.689,p=Math.sqrt(1-f*f);o.position.set(0,f*53,p*53),o.lookAt(0,0,0),!s&&innerWidth>820&&(e.shadowMap.enabled=!0,e.shadowMap.type=Ur,a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:46}),a.shadow.normalBias=.009,a.shadow.bias=-21e-5,a.shadow.camera.updateProjectionMatrix(),u.receiveShadow=!0);let _=new Yn;r.add(_);let v=[];function m(se){return v.push(se),se}let d,A,T,y,L,R,w,E,x;function g(){for(let se of v)se.geometry.dispose(),se.material.dispose();v.length=0}function M(se){x!==se&&(x=se,g(),u.material.uniforms.styleId.value=se==="lantern"?1:se==="jade"?2:0,d=[...lt.map((ce,fe)=>m(Sc(ce.color,!1,fe,x))),m(Sc(10185033,!1,-1,x))],A=Si.map(ce=>m(Xd(ce,x))),T=m(Yd(30,x)),y=[m(ou(!1,x)),m(ou(!0,x))],L=m(Tc(!0,!1,x)),R=m(Tc(!1,!1,x)),w=m(Tc(!1,!0,x)),E=m(Sc(10037527,!0,-1,x)))}M("classic");let P=0,C=0,I=1,N=[],F=[],B,O=!1;function X(se,[ce,fe],Y=1,$=0,ue=0){let Me=se.clone();return Me.scale.setScalar(Y),Me.position.set((ce-.5)*P,ue,(fe-.5)*C/f),Me.rotation.y=$,_.add(Me),Me}function j(se,ce){C=14/Math.max(1,se/ce/1.72),P=C*se/ce,I=Math.min(P*(se<ce?1.316:1.1),C*1.44)/20,o.left=-P/2,o.right=P/2,o.top=C/2,o.bottom=-C/2,o.updateProjectionMatrix();let fe=s?64e4:175e4;e.setPixelRatio(Math.min(s?1:1.72,window.devicePixelRatio,Math.sqrt(fe/(se*ce)))),e.setSize(se,ce,!1),u.scale.set(P,C/f,1),u.material.uniforms.ratio.value=se/ce}function ee(se,ce,fe){_.clear(),O=fe;let{bay:Y,tall:$}=ce;u.material.uniforms.tall.value=$;let ue=O?.13:[0,.18,.75,.345][(se.round-1)%4]||0;u.material.uniforms.hour.value=ue,a.color.copy(l).lerp(h,ue),a.intensity=2.371+ue*.21,c.intensity=1.604-ue*.444,c.color.set(16774370),c.groundColor.set(7576751),x==="lantern"?(a.color.set(16765333),a.intensity=1.52+ue*.15,c.color.set(10332927),c.groundColor.set(14839891),c.intensity=1.177):x==="jade"&&(a.color.set(16775388),a.intensity=2.96-ue*.3,c.color.set(14547455),c.groundColor.set(6805691),c.intensity=1.643);let Me=$?Math.min(1.026,P*.135):Math.min(1.161,P*.066);X(T,$?[.5,.012]:[.975,.5],Me,$?.02:-it/2+.027);let K=$?Math.min(.818,P*.096):Math.min(1.047,P*.062,C*.071);for(let[Ue,D]of["dock","repair"].entries())for(let Fe=0;Fe<3;Fe++){let[ve,we]=Y(D,Fe),ye=$?D==="dock":D==="repair";X(y[Ue],ye?[ve,we+($?-.037:.048)]:[ve+.043,we],K,ye?-.057:-it/2+.011)}let le=(Ue,D=0)=>{let[Fe,ve]=Y(Ue,D);return[Fe,ve-($?.012:.006)]};for(let[Ue,D]of[le("insurance"),le("pilot"),le("pilot",1),le("pirate")].entries())u.material.uniforms.islands.value[Ue].set(...D,K/C*(Ue===0?.92:Ue===3?1:.728));X(L,le("insurance"),K*($?1:.887)),X(R,le("pilot"),K*($?.85:.681)),X(w,le("pilot",1),K*($?.85:.681)),B=X(E,le("pirate"),K*1.07,.133),N=[0,1,2].map(Ue=>{let D=se.boats[Ue],Fe=X(d[D?.good??4],ce.position(D,Ue),I,$?it/2:0);for(let[ve,we]of(D?.crew||[]).entries()){if(we==null)continue;let ye=A[we].clone();ye.position.set(-.426+ve%2*.388,.491,.206-.423*Math.floor(ve/2)),ye.scale.setScalar(1.146),ye.rotation.y=$?-it/2:0,Fe.add(ye)}return Fe}),F=[];for(let[Ue,D]of[[se.dock,"dock"],[se.repair,"repair"],[se.pilots,"pilot"],[se.pirates,"pirate"],[[se.insurer],"insurance"]])for(let[Fe,ve]of Ue.entries()){if(ve==null)continue;let[we,ye]=Y(D,Fe),rt=D==="insurance"||D==="pilot",Ae=X(A[ve],[we+(D==="pirate"?(Fe-.5)*.032:0),ye+(rt?.021:0)],(rt?1.18:1.52)*K,0,D==="pirate"?.5*K:.242*K);F.push([Ae,Ae.position.y])}}function _e(se,ce){u.material.uniforms.seconds.value=ce;for(let fe of v)fe.material.userData.breeze.value=ce;B.position.y=.048*Math.sin(ce*1.7),B.rotation.z=.055*Math.sin(ce*1.375);for(let[fe,Y]of F.entries())Y[0].position.y=Y[1]+.043*Math.sin(ce*3.2+fe);for(let[fe,[Y,$,ue]]of se.entries()){let Me=N[fe],K=ue===-1,le=K?I*.75:O?I*1.405:I;Me.scale.setScalar(le),Me.position.set((Y-.5)*P,.041*Math.sin(ce*2+fe*2)+.03+(K?.255:0),($-.5)*C/f),Me.rotation.x=.042*Math.sin(ce*1.462+fe),Me.rotation.z=.031*Math.sin(ce*1.979+fe*2.09),u.material.uniforms.boats.value[fe].set(Y,$,3*le/C,Math.max(0,ue))}O?o.zoom=1.009+.009*Math.sin(ce*.272):o.zoom=1,o.updateProjectionMatrix(),e.render(r,o)}return{build:ee,theme:M,resize:j,paint:_e,software:s,dispose(){for(let se of[...v,u])se.geometry.dispose(),se.material.dispose();a.shadow.dispose(),e.dispose()}}}function jd(n,e){let t=document.createElement("canvas");t.className="harbor-ink",t.setAttribute("aria-hidden","true"),Object.assign(t.style,{pointerEvents:"none",position:"absolute",inset:"0",width:"100%",height:"100%"}),n.parentElement.appendChild(t);let i=t.getContext("2d"),s,r="classic";try{s=cv(n)}catch(N){console.warn("\u6D77\u56FE\u4F7F\u7528\u5E73\u9762\u6A21\u5F0F",N)}let o,a,c,l,h=[],u={},f=0,p=null,_=0,v=-999,m=!0,d=[],A=null,T=null,y=N=>[N[0]*o,N[1]*a];function L(){if(!l)return;let N=n.clientWidth,F=n.clientHeight;if(!N||!F||o===N&&a===F)return;o=N,a=F,c=av(o,a),d=[];let B=Math.min(2,devicePixelRatio);t.width=o*B,t.height=a*B,i.setTransform(B,0,0,B,0,0),s?.resize(o,a),s?.build(l,c,u.preview),C=-1/0,m=!0}let R=new ResizeObserver(L);R.observe(n);function w(N,F=[],B={}){let O=[N.round,N.seq,N.phase,B.revision,B.preview,N.leg].join("/"),X=O!==T;if(X){let ee=B.previous??l;p=ee&&ee.round===N.round&&ee.boats.length===N.boats.length&&!B.preview&&!u.preview?ee:null,T=O,f=performance.now()}l=N,A=void 0,n.style.cursor="",h=F,u=B,d=[];let j=c;L(),j===c&&c&&X&&(s?.build(N,c,B.preview),C=-1/0),m=!0,_||(_=requestAnimationFrame(I))}function E(N,F){if(!d.length||!Number.isFinite(N)||!Number.isFinite(F))return;let B=n.getBoundingClientRect();if(N<B.left||N>B.right||F<B.top||F>B.bottom)return;let O=(N-B.left)*o/B.width,X=(F-B.top)*a/B.height,j,ee=1/0;for(let _e of d){let se=Math.abs(_e.x-O),ce=Math.abs(_e.y-X);if(se>_e.w*.5||ce>_e.h*.5)continue;let fe=se*se+ce*ce-(_e.priority||0);fe<ee&&(j=_e.action,ee=fe)}return j}function x(N,F){let B=E(N,F);return B!==A&&(A=B,n.style.cursor=B?"pointer":"",m=!0),B}function g(N){x(N.clientX,N.clientY)}function M(){x()}function P(N){let F=E(N.clientX,N.clientY);F&&h.includes(F)&&e(F)}n.addEventListener("pointerleave",M),n.addEventListener("pointermove",g),n.addEventListener("click",P);let C=-1/0;function I(N){if(_=requestAnimationFrame(I),!l||!c||document.hidden||!n.getClientRects().length)return;let F=Jd(),B=F?0:N*.001,O=F?10:Math.max(0,(N-f)*.001);if(!m&&(F||N-v<(s?.software?82:32)))return;let X=[0,1,2].map(ee=>{let _e=l.boats[ee],se=p?.boats[ee],[ce,fe]=c.position(_e,ee),Y=_e&&(_e.dock!=null||_e.repair!=null);if(!se||O>1.68)return[ce,fe,Y?-1:0];let[$,ue]=c.position(se,ee);if($===ce&&ue===fe)return[ce,fe,Y?-1:0];let Me=l.event?.type==="roll",K=Zd(Ti((O-ee*.044-(Me?.291:0))/(Me?1.19:.63)));return[$+(ce-$)*K,ue+(fe-ue)*K,K===1&&Y?-1:Math.min(1,Math.hypot($-ce,ue-fe)*14)*Math.sin(K*it)]}),j=O<1.7&&X.some(ee=>ee[2]>0);(C<0||!F&&N-C>(s?.software&&!j?164:32))&&(s?.paint(X,B),C=N),i.clearRect(0,0,o,a),s||hv(i,o,a,c,y,B,r),d=[],lv({c:i,w:o,h:a,L:c,pixel:y,model:s,style:r,game:l,old:p,actions:h,options:u,hover:A,t:B,dt:O,points:X,hit:d}),v=N,m=!1}return{draw:w,theme(N){if(N===void 0)return r;let F=["jade","lantern"].includes(N)?N:"classic";return F===r||(r=F,s?.theme(r),l&&c&&s?.build(l,c,u.preview),C=-1/0,m=!0),r},pick:E,aim:x,dispose(){cancelAnimationFrame(_),R.disconnect(),n.removeEventListener("pointerleave",M),n.removeEventListener("pointermove",g),n.removeEventListener("click",P),t.remove(),s?.dispose()}}}var at="#ffedc6",ei="#ffc564",Ns="#102c34",au="#07343bcc";function lv({c:n,w:e,h:t,L:i,pixel:s,model:r,style:o,game:a,old:c,actions:l,options:h,hover:u,t:f,dt:p,points:_,hit:v}){let{tall:m,bay:d,route:A}=i,T=e<690||t<406,y=Ti(Math.min(e/58,t/37),e<355||t<280?10:T?11:12,16),L=e<505,R=(g,M,P,C=at,I=y,N="center")=>{n.font="bold "+I+'px Georgia, "Noto Sans CJK SC",sans-serif',n.textAlign=N,n.textBaseline="middle",n.fillStyle=C,n.fillText(lo(g),M,P+.5)};function w(g,M,P,C,I,N,F=7){n.beginPath(),n.roundRect(g-P*.5,M-C*.5,P,C,F),n.fillStyle=I,n.fill(),N&&(n.lineWidth=1.22,n.strokeStyle=N,n.stroke())}function E(g,M,P,C,I){n.beginPath(),n.arc(g,M,P,0,it*2),n.fillStyle=C,n.fill(),I&&(n.lineWidth=1.14,n.strokeStyle=I,n.stroke())}function x([g,M],P,C,I,N,F,B=!1){if(h.preview)return;let O=l.find(fe=>fe.id===C),X=!!O,j=X&&(u===O||h.focus===C),ee=X&&O.fee!=null?(O.fee<0?" +":" \u2212")+Math.abs(O.fee):"",_e=P+(ee?(L?" ":"  ")+ee:"");n.font="bold "+y+'px Georgia, "Noto Sans CJK SC",sans-serif';let se=Math.max(39,Math.ceil(n.measureText(lo(_e)).width)+(I!=null?L?26:30:L?11:14)),ce=y*1.924;if(g=Ti(g,se*.5+3,e-se*.5-3),M=Ti(M,ce*.5+3,t-ce*.5-3),X){j&&(n.beginPath(),n.roundRect(g-se/2-5,M-ce/2-5,se+10,ce+10,ce*.6),n.strokeStyle="#fff8cf",n.lineWidth=2.6,n.stroke());let fe=1+Math.sin(f*4)*.5;n.shadowColor="#ffe284",n.shadowBlur=j?19:fe*6,w(g,M,se+3,ce+3,"#ab6718",j?"white":"#fdc36b",ce*.49),n.shadowBlur=0,v.push({x:g,y:M,w:se+3,h:ce+3,priority:1e4,action:O}),v.push({x:g,y:M-(B?ce*.48:ce*.084),w:se+3,h:Math.max(36,ce*(B?2.45:1.67)),action:O})}if(w(g,M,se,ce,j?"#fff9d8":X?"#ffdc89":"#103036eb",X?"#643914":N||"#d9bd83",ce*.49),I!=null&&(E(g-se/2+12,M,7,Si[I],at),R(I+1,g-se/2+12,M,I===2?Ns:"white",10)),ee){let fe=g+se/2-(L?4:6)-n.measureText(lo(ee)).width,Y=g-se/2+(I!=null?L?21:22:L?4:6);R(P,Y,M,"#421e13",y,"left"),R(ee,fe,M,O.fee<0?"#0b5833":"#942810",y,"left"),n.fillStyle="#ae7636ac",n.fillRect(fe-1,M-y*.58,1,y*1.16)}else R(_e,g+(I!=null?8:0),M,X?"#421e13":at);F&&!T&&M+ce*.5+y*1.21<t&&(n.save(),n.shadowBlur=3,n.shadowColor="black",R(F,g,M+ce*.5+y*.7,at,y*.85),n.restore())}if(o==="lantern"){n.save(),n.globalCompositeOperation="screen";for(let g=0;g<19;g++){let M=(g+.5)/19,P=.097+.014*Math.sin(g*2.2),C=m?e*M:e*(1-P),I=m?t*P:t*M,N=Math.min(e,t)*(.051+.004*Math.sin(3*f+g)),F=n.createRadialGradient(C,I,0,C,I,N);F.addColorStop(0,"#ffae3378"),F.addColorStop(1,"#fe8a1100"),E(C,I,N,F);let B=(f*.18+.64*g)%1;n.globalAlpha=Math.sin(B*it)*.8,E(C-18*B+7*Math.cos(f+g),I-36*B,1.6,"#ffdf77"),n.globalAlpha=1}n.restore()}if(o==="jade"){n.save(),n.fillStyle="#00393e45";for(let g=0;g<3;g++)for(let M=0;M<6;M++){let P=(.028*f+g*.349+.023*(M%3))%1,C=(m?.354:.412)+g*(m?.245:.187),I=.014*Math.sin(f*1.54+M)+.018*Math.floor(M/3),N=.13+.572*P,F=m?e*(C+I):e*N,B=m?t*(1-N):t*(C+I);if(_.some(([X,j])=>Math.abs(F-e*X)<.11*e&&Math.abs(B-t*j)<.12*t))continue;n.save(),n.globalAlpha=Math.sin(it*P),n.translate(F,B);let O=Math.min(e,t)*.002;n.scale(O,O),n.rotate((m?-it/2:0)+.19*Math.sin(3*f+M)),n.beginPath(),n.ellipse(0,0,5,1.8,0,0,2*it),n.moveTo(-3.6,0),n.lineTo(-8,2.4+Math.sin(f*8+M)),n.lineTo(-8,-2.4+Math.sin(f*8+M)),n.closePath(),n.fill(),n.restore()}n.restore()}if(r&&(o==="lantern"||!h.preview&&(a.round-1)%4===2))for(let g=0;g<2;g++){let[M,P]=s(d("pilot",g)),C=Math.min(t,e)*.257,I=P-Math.min(m?e*.13:e*.061,t*.092);n.save(),n.translate(M,I),n.rotate((m?-1:1)*it/2+Math.sin(f*.457+g*3.23)*1.17);let N=n.createLinearGradient(0,0,C,0);N.addColorStop(0,"#ffec97ad"),N.addColorStop(1,"#ffef9100"),n.fillStyle=N,n.beginPath(),n.moveTo(0,-1),n.lineTo(C,-C*.158),n.lineTo(C,C*.158),n.lineTo(0,1),n.fill(),n.shadowColor="#ffab26",n.shadowBlur=10,E(0,0,3,"#fffbc8"),n.restore()}if(!m&&e>590){let g=Math.min(e*.065,t*.097);n.save(),n.translate(e*.096,t*.853),n.strokeStyle="#e8e2c879",n.lineWidth=1.18;for(let M of[1,.886,.409])n.beginPath(),n.arc(0,0,g*M,0,it*2),n.stroke();for(let M=0;M<24;M++)n.rotate(it/12),n.beginPath(),n.moveTo(0,-g),n.lineTo(0,-g*.871),n.stroke(),M%3===2&&(n.beginPath(),n.moveTo(0,-g*(M%2?1.092:.746)),n.lineTo(-g*.201,0),n.lineTo(g*.201,0),n.closePath(),n.fillStyle="#fff9cb69",n.fill(),n.lineTo(0,0),n.lineTo(0,-g),n.stroke());E(0,0,g*.107,"#f9e8b2"),R("N",0,-g*1.23,"#ffedc9",y),n.restore()}if(!h.preview)for(let g=0;g<3;g++){let[M,P]=s(A(g,0)),[C,I]=s(A(g,13));n.beginPath();let[N,F]=s(_[g]),B=Math.min(e*.069,t*.098);n.moveTo(M,P),_[g][2]===-1?n.lineTo(C,I):m?(n.lineTo(M,Math.min(P,F+B)),n.moveTo(M,Math.max(I,F-B)),n.lineTo(C,I)):(n.lineTo(Math.max(M,N-B),P),n.moveTo(Math.min(C,N+B),P),n.lineTo(C,I)),n.lineWidth=1,n.strokeStyle="#e8ffff70",n.setLineDash([4,4]),n.stroke(),n.setLineDash([]);for(let X=0;X<=13;X++){let[j,ee]=s(A(g,X));Math.hypot(j-N,ee-F)<B||E(j,ee,X===13?4:2.33,X===13?"#f99b37":"#e2f7dcbd",au)}let O=a.leg===1?Ri(a,g):0;if(O){let X=Jd()?.5:f*.55%1,[j,ee]=s(A(g,9.5+O*(X-.5)*2));n.save(),n.translate(j,ee),m&&n.rotate(-it/2),O<0&&n.rotate(it);let _e=O>0?"#b9fff2":"#ffca95";n.lineWidth=2.5,n.strokeStyle=_e,n.shadowBlur=3,n.shadowColor="#021822";for(let fe=-1;fe<=1;fe++)n.globalAlpha=.82-.22*Math.abs(fe),n.beginPath(),n.moveTo(fe*8-3,-5),n.lineTo(fe*8+2,0),n.lineTo(fe*8-3,5),n.stroke();n.restore();let[se,ce]=s(A(g,11.6));w(se,ce,26,16,au,_e,5),R(O>0?"+1":"\u22121",se,ce,_e,11)}}if(!h.preview)for(let g=0;g<=13;g++){let M=A(0,g),[P,C]=s(m?[.058,M[1]]:[M[0],.222]),I=Ti((m?t*.0399:e*.0493)*.37,6,y*.786);E(P,C,I,g===13?"#953d1e":au,g===13?ei:"#c4f2d26e"),R(g,P,C,at,Math.min(y,I*1.3))}for(let g=0;g<4;g++){let M=f*.029+g*.068,P=e*(1.05-M%1*1.14),C=t*(.292+g*.118)+Math.sin(f*.637+g)*13,I=4*Math.sin(5*f+g*2);n.strokeStyle="#fff7d5bb",n.lineWidth=1.52,n.beginPath(),n.moveTo(P-8,C-I),n.quadraticCurveTo(P-4,C-3,P,C+1),n.quadraticCurveTo(P+3,C-3,P+8,C-I),n.stroke()}if(!(h.preview&&r)){for(let g of["dock","repair"])for(let M=0;M<3;M++){let[P,C]=d(g,M),I=a.boats.find(_e=>_e[g]===M),N=(g==="dock"?"\u6E2F":"\u4FEE")+"ABC"[M]+(I?" "+lt[I.good].name:""),B=a.phase==="plunder"&&M===a.boats.filter(_e=>_e[g]!=null).length?g==="dock"?"send:0":"send:1":g+":"+M,O=(g==="dock"?wi:Vn)[M],X=vn(a,g),j=s([P,C+(g==="dock"&&m?-.061:g==="repair"&&!m?.044:.056)]);x(j,N+(X&&!I?" +"+X:""),B,a[g][M],I?lt[I.good].color:"#e8b95c",I?"\u5DF2\u505C\u9760":"\u6536 "+(O.pay+X));let ee=l.find(_e=>_e.id===B);ee&&v.push({x:P*e,y:C*t,w:Math.min(e*.133,94),h:Math.min(t*.134,105),action:ee})}for(let g of["insurance","pilot:0","pilot:1","pirate"]){let[M,P]=g.split(":"),C=Number(P||0),[I,N]=d(M,C),F=M==="insurance"?"\u4FDD\u9669":M==="pirate"?"\u6D77\u76D7":(T?"\u9886":"\u9886\u822A")+(C+1),B=M==="insurance"?a.insurer:M==="pirate"?a.pirates[0]:a.pilots[C];x(s([I,N+(m?.053:.042)]),F,g,B,M==="pirate"?"#ff9666":"#fcd87c",null,!0);let O=l.find(X=>X.id===g);if(O&&v.push({x:I*e,y:(N-.029)*t,w:Math.min((m?.19:.121)*e,148),h:.12*t,action:O}),!h.preview&&M==="pirate"&&a.pirates[1]!=null){let[X,j]=s([I+.043,N-.035]);E(X,j,8,Si[a.pirates[1]],at),R(a.pirates[1]+1,X,j,at,11)}}for(let[g,[M,P,C]]of _.entries()){let[I,N]=s([M,P]),F=a.boats[g],B=lt[F?.good],O=B?.color||"#b0743b",X=C===-1;if(!r){n.save(),n.translate(I,N),m&&n.rotate(-it/2),w(0,0,64,20,O,at,9);{n.shadowColor="#0008",n.shadowBlur=5,n.shadowOffsetY=4,w(0,0,61,18,"#874725","#ebbf6d"),n.shadowBlur=0,n.shadowOffsetY=0;for(let le=-2;le<3;le++)w(le*9,0,8,15,le%2?"#be8346":"#da9b59",null,1);w(3,0,36,13,O,null,2),E(17,1,5,"#925c32","#ffe29c");for(let[le,Ue]of(F?.crew||[]).entries())Ue!=null&&E(-8+le*7,0,3.3,Si[Ue],at);let K=o==="lantern";if(n.beginPath(),n.moveTo(-15,-2),n.lineTo(-19,-27),n.lineTo(K?-33:6,K?-21:-3),K&&n.lineTo(-36,0),n.closePath(),n.fillStyle=K?"#a12a28":"#f7eed1",n.fill(),n.lineWidth=1.35,n.strokeStyle=K?"#ffc262":o==="jade"?"#12665d":"#896439",n.stroke(),K)E(-26,-13,4,O,"#ffde7e");else if(o==="classic"){n.beginPath(),n.moveTo(-19,-27),n.lineTo(-7,-25),n.lineTo(-18,-20),n.closePath(),n.fillStyle=O,n.fill(),n.stroke();for(let le of[-1,1])w(7,le*9,28,2,"#ffd985",null,1)}else for(let le=0;le<3;le++)n.fillStyle="#198563",n.fillRect(-16,-18+5*le,5+5*le,2.6)}if(o==="lantern"){for(let K of[-1,1])E(-19,K*9,4,"#fb6921","#ffe168");w(-19,0,11,13,"#783049","#ffbe4c")}else if(o==="jade")for(let K of[-1,1])n.fillStyle="#e2c379",n.fillRect(K*16-1,-16,2,32),w(0,K*16,48,4,"#087864",at,2);n.restore()}if(h.preview)continue;if(!F){x([I,N+(m?-32:26)],"\u5F85\u88C5",null,null,O);continue}if(C>0){let K=Math.min(e*(m?.184:.147),t*.203);n.save(),n.translate(I,N),m&&n.rotate(-it/2);for(let le=0;le<28;le++){let Ue=(p*3.58+le*.2373)%1,D=le%2?-1:1,Fe=Math.sin(Ue*it);n.globalAlpha=C*Fe,E(K*(.531-Ue*.97),K*D*(.054+Fe*(.15+le*.003)+Ue*.139),.6+Fe*1.37,"#f1fff4")}n.restore()}let j=c?.boats[g];if(X){if(j&&j.dock==null&&j.repair==null){let K=(p-g*.044-(a.event?.type==="roll"?1.481:.63))/.61;if(K>=0&&K<1){n.save(),n.globalAlpha=1-K;for(let le=0;le<20;le++){let Ue=it*le/10,D=(.48+K)*(23+le%4*6);E(I+Math.cos(Ue)*D,N+Math.sin(Ue)*D*.641-17*Math.sin(K*it),2+K,F.dock!=null?ei:"#bcf6ff",at)}n.restore()}}continue}let ee=h.draft?.[g],_e=Number.isFinite(ee)&&ee!==F.pos;if(_e){let[K,le]=s(A(g,Ti(ee,0,13))),Ue=ee>=13,D=y*1.06;n.save(),n.beginPath(),n.moveTo(I,N),n.lineTo(K,le),n.lineWidth=4,n.strokeStyle="#1e290c99",n.stroke(),n.setLineDash([5,4]),n.lineDashOffset=-f*23,n.lineWidth=2.6,n.strokeStyle=ei,n.stroke(),n.restore(),E(K,le,D+3+Math.sin(f*4),"#fcb93142",ei),E(K,le,D,Ue?"#ae341b":Ns,at),R(Ue?"\u6E2F":ee,K,le,ei,y*1.16)}let se=L?Math.min(I,e*(m?.705:.668)):I,ce=N+(m?(_e&&ee<F.pos?-1:1)*Math.min(t*.063,50):Math.min(t*.055,34)),fe=a.phase==="contract",Y=(fe?"contract:":a.phase==="board"?"board:":"boat:")+g,$=B.name+(F.looted?" \u906D\u52AB":(L?" ":" \xB7 ")+F.pos);x([se,ce],fe?"ABC"[g]+" "+B.name:$,Y,null,O,null,!0);let ue=l.find(K=>K.id===Y);ue&&v.push({x:I,y:N-t*.018,w:Math.min(e*.159,153),h:t*.117,action:ue});let Me=B.fees.length;for(let K=0;K<Me;K++){let le=a.phase==="board"&&F.pos===13&&a.variant&&F.crew.length===Me,Ue=m||T,D=le?I+(K-(Me-1)/2)*22:Ue?Math.min(e-7,I+(m?Math.min(e*.072,37):Math.min(t*.117,64))):I+(K-(Me-1)/2)*12,Fe=le?N-Math.min(37,t*.058):Ue?N-8+(K-(Me-1)/2)*11:N-Math.min(t*.073,56),ve=F.crew[K];E(D,Fe,5.55,ve==null?"#113337c4":Si[ve],ve==null?O:at),ve!=null&&R(ve+1,D,Fe,ve===2?Ns:at,9);let we=l.find(ye=>ye.id==="board:"+g+":"+K);we&&(E(D,Fe,u===we?12:10,Si[ve],u===we?at:ei),R(ve+1,D,Fe,ve===2?Ns:at,11),v.push({x:D,y:Fe,w:22,h:32,priority:2e4,action:we}))}if(a.dice?.[g]&&!_e){let K=a.event?.type==="roll"&&p<.658,le=K?1+Math.floor(p*22+g)%6:a.dice[g],Ue=y*(K?2.45:1.62);n.save(),n.translate(I+(m||T?-1:1)*Math.min(m?e*.083:e*.094,106),N-(K?Math.sin(p*it/.66)*13:0)),n.rotate(K?p*13.25:.081),w(0,2.2,Ue,Ue,"#351f17",null,Ue*.196),w(0,0,Ue,Ue,O,at,Ue*.191);let D=Ue*.257,Fe=Ue*.079;if(le%2&&E(0,0,Fe,at),le>=2)for(let ve of[-1,1])E(ve*D,ve*D,Fe,at);if(le>=4)for(let ve of[-1,1])E(ve*D,-ve*D,Fe,at);if(le===6)for(let ve of[-1,1])E(ve*D,0,Fe,at);n.restore()}}if(a.event?.type==="pay"&&p<1.37)for(let[g,M]of a.ledger.entries()){if(M<=0)continue;let P=e*(g+.5)/a.ledger.length,C=Ti((p-g*.053)/1.11),I=t*(.58-C*.22);n.save(),n.globalAlpha=Math.min(1,Math.sin(it*C)*3);for(let N=0;N<10;N++){let F=Ti(C*1.31-N*.033),B=P+Math.sin(N*19.13)*F*y*2.86,O=I+F*61-Math.sin(F*it)*(27+4*(N%5));n.save(),n.translate(B,O),n.scale(.21+.79*Math.abs(Math.cos(C*8+N)),1),E(0,0,6.9,ei,"#78471a"),E(0,0,5,"#dd8632",at),n.restore()}w(P,I,y*4.72,y*2.18,Ns,ei),E(P-y*1.45,I,y*.67,Si[g],at),R(g+1,P-y*1.45,I,g===2?Ns:at,y*.86),R("+"+M,P+y*.45,I,ei,y*1.19),n.restore()}if(["place","board"].includes(a.event?.type)&&p<.62){let g=a.event,M=Math.sin(it*p/.62),P;if(c){for(let[O,X]of a.boats.entries())X.crew.some((j,ee)=>j!==c.boats[O].crew[ee])&&(P=_[O]);for(let[O,X]of[["dock","dock"],["repair","repair"],["pirate","pirates"],["pilot","pilots"]]){let j=a[X].findIndex((ee,_e)=>ee!=null&&c[X][_e]==null);j>=0&&(P=d(O,j))}a.insurer!==c.insurer&&(P=d("insurance"))}if(!P)return;let C=Zd(p/.62),[I,N]=g.type==="board"?d("pirate",0):[.5,.52],F=e*(I+(P[0]-I)*C),B=t*(N+(P[1]-N)*C)-M*69;n.globalAlpha=Math.min(1,M*1.69),E(F,B+M*69,10,"#08171355"),E(F,B,13+6*M,Si[g.seat],at),R(g.seat+1,F,B,at,16),n.globalAlpha=1}}}function hv(n,e,t,{bay:i,tall:s},r,o,a){let c=n.createLinearGradient(0,t,e,0),l=a==="lantern"?["#080f32","#253870","#df743c"]:a==="jade"?["#046877","#31bd94","#ade7ab"]:["#185962","#168383","#5cbcb3"];c.addColorStop(0,l[0]),c.addColorStop(.73,l[1]),c.addColorStop(1,l[2]),n.fillStyle=c,n.fillRect(0,0,e,t),n.strokeStyle="#c5ead736";for(let h=0;h<330;h++){let u=e*(h*.676131%1)+7*Math.sin(o*.86+h),f=t*(h*.156132%1);n.beginPath(),n.moveTo(u-5,f),n.quadraticCurveTo(u,f+2,u+4,f-.53),n.stroke()}if(n.fillStyle=a==="lantern"?"#663549":a==="jade"?"#f6d590":"#dca864",s?n.fillRect(0,0,e,t*.085):n.fillRect(e*.92,0,e*.08,t),a!=="classic")for(let h=0;h<16;h++){let u=(h+.5)/16;if(n.save(),n.translate(e*(s?u:.958),t*(s?.042:u)),a==="lantern")n.shadowBlur=15,n.shadowColor="#ff8e0a",n.fillStyle="#ff691b",n.beginPath(),n.ellipse(0,0,7,9,0,0,it*2),n.fill(),n.fillStyle="#ffde75",n.fillRect(-7,-2,14,4);else for(let f=0;f<6;f++)n.rotate(it/3),n.fillStyle=f%2?"#027961":"#3da03c",n.beginPath(),n.ellipse(9,0,13,4,.21,0,it*2),n.fill();n.restore()}for(let h=0;h<3;h++)for(let u of["dock","repair"]){let[f,p]=r(i(u,h)),_=s&&u==="dock";n.save(),n.translate(f,p),!_&&(s||u==="dock")&&n.rotate(-it/2);for(let v=-3;v<=4;v++)n.fillStyle=v%2?"#ac6e38":"#cb9456",n.fillRect(-24,v*7,48,6.4);n.restore()}for(let h of["insurance","pilot","pilot2","pirate"]){let[u,f]=r(h==="pilot2"?i("pilot",1):i(h,0));n.beginPath(),n.ellipse(u,f-7,27,16,0,0,2*it),n.fillStyle=h==="pirate"?"#42271a":"#e3bd74",n.fill(),n.fillStyle=h==="pirate"?"#1c1a14":"#a44223",n.fillRect(u-9,f-29,18,21),n.fillStyle=at,n.fillRect(u-8,f-21,16,5)}}var uv={d:[38,57,62,65],g:[43,55,58,62],a:[33,57,61,64],f:[41,57,60,65],b:[34,53,58,62],c:[36,55,60,64],e:[40,55,58,64],D:[38,57,62,66]},Kd=[["d",74,0,69,65,67,69],["g",70,0,67,62,0,65],["a",64,0,67,69,73,0],["d",74,0,0,0,69,72],["b",74,0,77,79,77,74],["f",72,0,69,65,0,67],["e",70,0,69,67,64,0],["a",69,0,0,0,0,73],["d",74,0,69,65,0,62],["g",67,0,70,74,0,70],["a",73,0,76,79,76,73],["d",74,0,0,0,72,69],["b",70,0,74,77,0,74],["g",79,0,0,77,74,70],["a",69,0,73,76,73,69],["d",74,0,0,0,0,0],["f",69,0,72,77,0,0],["c",79,0,76,72,0,67],["d",69,0,74,77,76,74],["b",70,0,0,0,65,67],["g",70,0,67,74,0,77],["d",81,0,0,77,76,74],["e",76,0,70,67,0,64],["a",69,0,73,76,0,0],["d",77,0,76,74,69,0],["c",79,0,76,72,0,67],["b",70,0,74,77,74,70],["a",69,0,0,0,0,64],["g",67,0,70,74,0,77],["d",76,74,69,65,0,62],["a",64,0,69,73,0,76],["D",74,0,0,0,0,0]],fv=n=>440*2**((n-69)/12),dv=2*Math.PI,Qd=.245;function pv(n,e,t){let s={bass:1.38,string:2.7,lute:1.48,metal:1.25,drum:.52,surf:3.4,dice:.105}[e],r=n.createBuffer(1,Math.floor(s*24e3),24e3),o=r.getChannelData(0),a=fv(t),c=a*dv/24e3,l=Math.sin,h=Math.exp,u=0,f=0;for(let p=0;p<o.length;p++){let _=p/24e3,v=c*p,m=Math.random()*2-1;u+=.043*(m-u),f+=.29*(m-f);let d;if(e==="lute"||e==="bass"){let A=e==="bass";d=.34*(l(v)+.76*l(v*1.0034+.14)+.58*h(-2*_)*l(v*2.0006)+.34*h(-5*_)*l(3.008*v))*h(-(A?2.7:3.6)*_)+.11*f*h(-55*_),A||(d+=.15*h(-8*_)*l(v*5.022))}else if(e==="string"){let A=.18*l(33*_+t),T=v+A,y=v*1.004-.7*A;d=.21*(l(T)+l(y)+l(.996*v+.04)+.34*l(2*y)+.24*l(3*T)+.13*l(5*y)+.12*f)}else e==="metal"?d=.38*h(-4*_)*(l(v)+.51*l(v*2.69)+.24*l(v*4.13)*h(-9*_)):e==="drum"?d=.81*h(-10*_)*l(v+9*(1-h(-48*_)))+.35*h(-24*_)*f:e==="surf"?d=(u+.23*f)*l(Math.PI*_/s)**2*(.68+.16*l(_*4)):d=h(-68*_)*(.55*f+.5*l(v)+.35*l(v*1.68)+.28*m);o[p]=d*Math.min(1,p/20,(o.length-p)/240)}return r}var mv={pizz:[0,[57.04,36.02,49.96,43]],cello:[4,[57.04,49.96,43]],horn:[7,[57,59.99,49.9,55]],short:[11,[68.92,61.87,75.97]],fiddle:[14,[57.04,69.02,64.07,76.06]],flute:[18,[68.98,81,63.97,75.98,88.01]],tambourine:[23,[60]],click:[24,[60]],drum:[25,[60]],glock:[26,[79.08]]};function gv(n){let e;return fetch("ensemble.mp3").then(t=>{if(!t.ok)throw new Error("sample bank unavailable");return t.arrayBuffer()}).then(t=>n.decodeAudioData(t)).then(t=>{e=t}).catch(()=>{}),(t,i,s,r,o,a,c=0,l=0)=>{if(!e)return!1;let[h,u]=mv[i],f=0;for(let T=1;T<u.length;T++)Math.abs(u[T]-s)<Math.abs(u[f]-s)&&(f=T);let p=n.createBufferSource(),_=n.createGain(),v=n.createStereoPanner();p.buffer=e;let m=2**((s-u[f])/12),d=r+Math.min(2.14/m,o),A=Math.min(.11,(d-r)*.3);return p.playbackRate.setValueAtTime(m*2**(l/12),r),l&&p.playbackRate.exponentialRampToValueAtTime(m,r+Math.min(.065,A)),v.pan.value=c,_.gain.setValueAtTime(0,r),_.gain.linearRampToValueAtTime(a,r+.004),_.gain.setValueAtTime(a,d-A),_.gain.linearRampToValueAtTime(0,d),p.connect(_).connect(v).connect(t),p.start(r,(h+f)*2.25+.017),p.stop(d+.004),!0}}function ep(){let n,e,t,i,s=!1,r=0,o=0,a=0,c=new Map,l,h="auction",u={music:1,ambience:1,effects:1},f={};function p(w){for(let[E,x]of Object.entries(w))!(E in u)||!Number.isFinite(+x)||(u[E]=Math.min(1,Math.max(0,+x)),n&&f[E].gain.setTargetAtTime(u[E],n.currentTime,.04))}function _(){let w=window.AudioContext||window.webkitAudioContext;if(!w)return;n=new w,e=n.createGain(),e.gain.value=.64,l=gv(n);for(let[g,M]of Object.entries(u)){let P=n.createGain();P.gain.value=M,P.connect(e),f[g]=P}let E=n.createDynamicsCompressor();E.threshold.value=-12,E.ratio.value=5,e.connect(E).connect(n.destination),t=n.createGain(),t.gain.value=.132,f.music.connect(t);let x=n.createBiquadFilter();x.frequency.value=2800,t.connect(x);for(let g of[.092,.154,.247]){let M=n.createDelay();M.delayTime.value=g,x.connect(M).connect(e)}}function v(w,E,x,g,M,P=0,C=2.9){let I=f[w];if(E==="bass"&&l(I,"pizz",x,g,Math.min(C,1.3),M*1.45,P)||E==="drum"&&l(I,"drum",x+23,g,.85,M*1.41,P)||E==="string"&&l(I,x<56?"cello":"fiddle",x,g,C,M,P))return;E==="dice"&&l(I,"click",x-17,g,.124,M*.45,P);let N=E==="lute"||E==="string"||E==="bass"?Math.round(x/5)*5:x,F=E+N;c.has(F)||c.set(F,pv(n,E,N));let B=n.createBufferSource(),O=n.createGain();B.buffer=c.get(F),B.playbackRate.value=2**((x-N)/12);let X=O.gain;X.setValueAtTime(0,g),X.linearRampToValueAtTime(M,g+(E==="string"?Math.min(C*.4,.215):.002)),X.setValueAtTime(M,g+C*(E==="string"?.7:.85)),X.linearRampToValueAtTime(0,g+C);let j=n.createStereoPanner();j.pan.value=P,B.connect(O).connect(j),j.connect(I),B.start(g),B.stop(g+C+.005)}function m(w,E){let x=w%4?-.36:.34;if(v("ambience","surf",55,E,.223,x,3.4),w%6===2&&v("ambience","surf",55,E+1.23,.144,-x,2.82),w%12===4&&(l(f.ambience,"glock",62,E+.52,1.96,.096,-.66),l(f.ambience,"glock",57,E+1.1,1.81,.088,.32)),w%14===0)for(let g of[.6,1.07]){let M=n.createOscillator(),P=n.createGain(),C=n.createStereoPanner(),I=E+g;M.frequency.setValueAtTime(853,I),M.frequency.exponentialRampToValueAtTime(1432,I+.11),M.frequency.exponentialRampToValueAtTime(806,I+.345),P.gain.setValueAtTime(0,I),P.gain.linearRampToValueAtTime(.011,I+.09),P.gain.linearRampToValueAtTime(0,I+.36),C.pan.value=-.61,M.connect(P).connect(C).connect(f.ambience),M.start(I),M.stop(I+.39)}}function d(w,E){let x=(...ce)=>v("music",...ce),g=Math.floor(w/6),M=w%6,[P,...C]=Kd[g],[I,N,F,B]=uv[P],O=["start","roll","pilot","board","plunder"].includes(h),X=h==="plunder"||h==="board",j=g>=16&&g<24,ee=g>=8&&g<16||g>=24||O;M||(x("bass",I,E,.325,-.1),g%2===0&&m(g,E),(ee||j)&&x("string",F-12,E,.204,-.35,1.67),ee&&x("string",B-12,E+.04,.132,.41,1.49),X&&l(f.music,"horn",I+12,E,1.14,.25,-.35)),M===3&&x("bass",I+7,E,.175,.05,.78);let _e=(a%2?[N,B,F,N,F,B]:[N,F,B,N,B,F])[M];x("lute",_e,E+.013,.122,-.43,.86),O&&M%3===1&&l(f.music,"short",B,E+.01,.4,.219,-.25);let se=C[M];if(se){let ce=C.slice(M+1).findIndex(Boolean),fe=(ce===-1?6-M:ce+1)*Qd;if(X||j||a%2?x("string",se,E,.254,.22,fe+.135):l(f.music,"flute",se,E+.016,fe+.065,.18,.4),x("lute",se,E,j?.134:.213,.27,fe+.31),ee&&fe>=.73)for(let Y=1;Y<5;Y++)x("lute",se,E+.105*Y,.092,.3,.24)}ee&&(M===0||M===3||X&&M===5)&&x("drum",37,E,M===0?.26:.15),O&&M===3&&l(f.music,"tambourine",62,E,.37,.134,.57),g%8===7&&!M&&x("metal",N+12,E,.081,.48)}function A(){if(!s||document.hidden)return;let w=n.currentTime;for(o<w-.04&&(o=w+.05);o<w+.46;)d(r,o),++r===Kd.length*6&&(r=0,a++),o+=Qd}function T(){if(n){if(clearInterval(i),!s||document.hidden){n.suspend().catch(()=>{});return}n.resume().catch(()=>{}),A(),i=setInterval(A,140)}}function y(w){if(w&&!n){try{_()}catch{return}if(!n)return;document.addEventListener("visibilitychange",T)}s=!!w,T()}function L(w){if(!n||!s||document.hidden||!w)return;let E=(...P)=>v("effects",...P);["wake","arrival","skip","pass","redeem","mortgage"].includes(w.type)||(h=w.type);let x=n.currentTime+.016,g=(P=3)=>{for(let C=0;C<P;C++)E("metal",[88,93,100,95][C%4],x+C*.069,.23-.012*C,C%2?-.32:.3)},M=(P,C=0)=>E("dice",P,x+C,.4);switch(w.type){case"wake":E("surf",55,x,.47,-.4,1.3),E("surf",55,x+.31,.32,.55,1.89);break;case"arrival":l(f.effects,"glock",66,x,1.54,.45,-.2),l(f.effects,"glock",74,x+.29,1.47,.44,.2);break;case"roll":for(let P=0;P<13;P++)E("dice",60+[8,5,12,2,16][P%5],x+P*.027+P*P*.0026,.46-P*.017,(P%3-1)*.43);for(let[P,C]of(w.dice||[]).entries())C&&E("lute",[62,65,69][P],x+.7+P*.08,.24,(P-1)*.4);break;case"bid":M(46),g(1);break;case"buy":case"mortgage":case"redeem":g(3);break;case"start":case"pilot":E("metal",74,x,.39,-.33),E("metal",81,x+.26,.34,.25),E("surf",55,x,.39);break;case"load":case"place":M(52),M(63,.075),E("lute",57,x+.034,.25);break;case"board":case"plunder":E("drum",37,x,.6),E("drum",32,x+.17,.49),E("string",45,x,.46,-.25,.9),E("string",48,x+.04,.34,.25,.86),E("metal",67,x+.19,.3);break;case"end":l(f.effects,"horn",50,x+.64,1.71,.36,-.32),l(f.effects,"horn",57,x+.86,1.71,.33,.31),l(f.effects,"flute",74,x+1.14,1.56,.31,.04),E("drum",37,x+.62,.433);break;case"pay":g(7);for(let[P,C]of[50,57,62,65,69,74].entries())E("lute",C,x+.085*P,.35,P*.12-.34);E("string",62,x,.22,.14,1.84);break;default:M(58)}}function R(){s=!1,clearInterval(i),document.removeEventListener("visibilitychange",T),n?.close().catch(()=>{}),n=null,c.clear(),l=e=t=null;for(let w of Object.keys(f))delete f[w];o=r=a=0}return{enable:y,play:L,close:R,mix:p}}var me=n=>document.getElementById(n),Bs=ep(),Hs=jd(me("harbor"),n=>du(n.id)),uu=["#bc3d35","#2379bc","#f6bc32","#33835c","#a75995"],_v={ship:"M2 15L6 20H18L22 15Z M12 2V15 M11 4L4 13H11 M14 5Q20 6 20 13H14",back:"M15 5L8 12L15 19",invite:"M10 13A5 5 0 0 1 11 6L14 3A5 5 0 0 1 21 10L18 13 M14 11A5 5 0 0 1 13 18L10 21A5 5 0 0 1 3 14L6 11",sound:"M3 9H7L12 5V19L7 15H3Z M16 8Q20 12 16 16 M19 5Q26 12 19 19",mute:"M3 9H7L12 5V19L7 15H3Z M16 9L22 15 M16 15L22 9",rules:"M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20",journal:"M6 3H20V21H6Q3 21 3 18V6Q3 3 6 3 M7 3V21 M10 8H17M10 12H16",solo:"M10 7A2 2 0 1 1 14 7A2 2 0 1 1 10 7M12 9V21 M3 13Q3 20 12 21Q21 20 21 13M1 16L3 13L6 16 M18 16L21 13L23 16 M7 11H17",multi:"M4 8A4 4 0 1 1 12 8A4 4 0 1 1 4 8 M15 4A4 4 0 0 1 15 12 M1 20Q1 14 8 14Q15 14 15 20 M16 14Q23 14 23 20",online:"M2 12A10 10 0 1 1 22 12A10 10 0 1 1 2 12M12 2Q3 12 12 22Q21 12 12 2 M2 12H22",pawn:"M9 11L8 17L5 20V21H19V20L16 17L15 11H17V10H14A4 4 0 1 0 10 10H7V11Z",bank:"M1 8L12 2L23 8ZM3 20H21 M5 11V17 M10 11V17 M14 11V17 M19 11V17",good0:"M13 7C18 -2 27 11 18 18Q13 22 10 18 M5 10Q15 6 13 16C10 26 -4 17 5 10 M5 19L11 11 M15 14L19 7",good1:"M3 7L13 2Q19 1 20 7L20 14L9 21L9 11Q7 5 3 7C0 10 7 15 7 11Q6 8 5 10M10 11L20 5 M11 17L17 13",good2:"M13 2L12 6L6 3 M12 6L18 3 M12 6Q5 6 8 13L4 19 M11 12L9 22 M12 6Q17 7 15 11L18 16L21 14 M13 11L14 16L12 20",good3:"M2 9L7 4H17L22 9L12 21Z M2 9H22 M12 21L8 9L12 4L16 9L12 21"},un=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="'+_v[n]+'"/></svg>',It=n=>String(n??"").replace(/[<>&"']/g,e=>"&#"+e.charCodeAt()+";"),ti=n=>'<span class="cargo" style="--g:'+lt[n].color+'">'+un("good"+n)+lt[n].name+"</span>",ts=n=>'<span class="money"><i class="medal"></i>'+n+"</span>",ii=n=>'<i class="pawn" style="--p:'+uu[n]+'">'+(n+1)+"</i>",je=(n,e,t="",i=!1)=>'<button data-key="'+It(n)+'" class="'+t+'" '+(i?"disabled":"")+">"+e+"</button>",Rn=(n,e,t="",i=!1)=>je("go/"+n,e,t,i),sp={contract:"\u8D38\u6613\u5408\u7EA6",auction:"\u7ADE\u9009\u8239\u957F",buy:"\u8BA4\u8D2D\u80A1\u7968",load:"\u88C5\u8F7D\u8D27\u7269",start:"\u5B89\u6392\u8D77\u822A",place:"\u6D3E\u9063\u5DE5\u4EBA",roll:"\u63B7\u9AB0\u822A\u884C",pilot:"\u9886\u822A",board:"\u6D77\u76D7\u767B\u8239",plunder:"\u74DC\u5206\u6218\u5229\u54C1",pay:"\u7ED3\u7B97\u5206\u7EA2",redeem:"\u8D4E\u56DE\u80A1\u7968",end:"\u822A\u5B63\u7ED3\u675F"},At,Ve,Xt=rr()?"join":"solo",Ei=3,$r=0,Os=3,cu=!1,ks=!1,es="classic",Rc="",ni=!1,jt=1,Bn=[],tp,Lc=-1,Fs="",zs=!1,Et=me("book"),Pn=()=>Ve.seats.map((n,e)=>It(n.name)||"\u73A9\u5BB6"+(e+1)),Ac=(n,e,t)=>Array.from({length:n},(i,s)=>t(s+e)).join(""),Vs=n=>n>0?"+"+n:String(n);function lu(n){clearTimeout(tp),me("notice").textContent=n,tp=setTimeout(()=>me("notice").textContent="",3400)}function Lt(n,e,t){me("book").querySelector("h2").textContent=e,me("book").querySelector("article").innerHTML=t,me("book").querySelector("article").scrollTop=0,Fs=n,Et.open||Et.showModal()}function Dc(){let n=Ve?.game,e=!At&&!n;document.body.dataset.state=n?"game":"home",me("themes").hidden=!!n,me("game").hidden=!n,me("lounge").hidden=me("hero").hidden=!!n,me("ticker").hidden=me("log").hidden=!n,me("exit").title=me("exit").ariaLabel=e?"\u8FD4\u56DE\u6E38\u620F\u5927\u5385":"\u9000\u51FA\u5BF9\u5C40",me("exit").innerHTML=un("back"),me("room").hidden=!n||!At?.link,me("room").innerHTML=un("invite")+"<span>\u623F\u95F4</span>",me("log").innerHTML=un("journal")+"<span>\u65E5\u5FD7</span>",me("sound").innerHTML=un(ni?"mute":"sound")+"<span>"+(ni?"\u9759\u97F3":"\u58F0\u97F3")+"</span>",me("sound").ariaPressed=String(!ni),me("help").innerHTML=un("rules")+"<span>\u89C4\u5219</span>",n||(me("steps").innerHTML="")}var Rt,xv=matchMedia("(prefers-reduced-motion: reduce)"),Ec={music:1,ambience:1,effects:1};function rp(){let e=Object.entries({music:"\u80CC\u666F\u97F3\u4E50",ambience:"\u6D77\u98CE\u4E0E\u6E2F\u6E7E",effects:"\u68CB\u5B50\u4E0E\u8239\u53EA"}).map(([t,i])=>'<label class="track">'+i+'<input type="range" min="0" max="100" value="'+Math.round(Ec[t]*100)+'" data-mix="'+t+'"><output>'+Math.round(Ec[t]*100)+"%</output></label>").join("");Lt("mixer","\u6E2F\u6E7E\u7559\u58F0\u673A",'<div class="disc">'+un("ship")+"<div>\u5B63\u98CE\u56DE\u822A<small>\u539F\u521B\u914D\u4E50\u3000\xB7\u30006/8 \u62CD</small></div></div>"+e+je("mute",ni?"\u5F00\u542F\u5168\u5C40\u58F0\u97F3":"\u5168\u90E8\u9759\u97F3","big"));for(let t of Et.querySelectorAll("[data-mix]"))t.oninput=()=>{Ec[t.dataset.mix]=Number(t.value)/100,t.nextElementSibling.textContent=t.value+"%",Bs.mix?.(Ec)}}var op=n=>'<span class="deckhand" style="--p:'+uu[n]+'"><i></i></span>',Pc=()=>!me("curtain").hidden;function Zr(){let n=Rt;Rt=null,me("hand").hidden=!0,Hs.aim(),n?.target.hasPointerCapture(n.pointer)&&n.target.releasePointerCapture(n.pointer)}function ap(n){if(!Rt||n.pointerId!==Rt.pointer||!Rt.started&&Math.hypot(n.clientX-Rt.x,n.clientY-Rt.y)<6)return;Rt.started=!0;let e=me("hand");e.hidden=!1,e.style.left=n.clientX+"px",e.style.top=n.clientY+"px";let t=Hs.aim(n.clientX,n.clientY),i=e.querySelector("b");i.classList.toggle("target",!!t),i.textContent=t?.label||"\u79FB\u5230\u4EAE\u8D77\u7684\u7A7A\u4F4D";let s=Math.min(innerWidth-i.offsetWidth/2-8,Math.max(i.offsetWidth/2+8,n.clientX))-n.clientX;i.style.left=s+"px",i.style.top=n.clientY<96?"26px":"-91px"}me("orders").addEventListener("click",n=>{n.detail===0&&n.target.closest(".drag-worker")&&Lt("jobs","\u6D3E\u5DE5\u5230\u54EA\u91CC\uFF1F",Uc(Ve.game))});me("orders").addEventListener("pointerdown",n=>{let e=n.target.closest(".drag-worker");!e||!n.isPrimary||n.button!==0||Pc()||zs||(n.preventDefault(),Rt={target:e,pointer:n.pointerId,x:n.clientX,y:n.clientY,revision:Ve.revision,started:!1},e.setPointerCapture(n.pointerId),me("hand").innerHTML=op(Ve.seat)+"<b></b>")});me("orders").addEventListener("pointermove",ap);me("orders").addEventListener("pointerup",n=>{if(!Rt||n.pointerId!==Rt.pointer)return;ap(n);let t=Rt.started&&Rt.revision===Ve.revision&&Hs.pick(n.clientX,n.clientY),i=Rt.started;Zr(),t?du(t.id):i||Lt("jobs","\u6D3E\u5DE5\u5230\u54EA\u91CC\uFF1F",Uc(Ve.game))});for(let n of["lostpointercapture","pointercancel"])me("orders").addEventListener(n,e=>{e.pointerId===Rt?.pointer&&Zr()});window.addEventListener("blur",()=>{Rt&&Zr()});function Ic(n){let{game:e,seat:t,revision:i}=Ve,s=!Pc()&&t===e.turn&&["start","pilot"].includes(e.phase)?e.boats.map((r,o)=>Bn[o]+(e.phase==="start"?0:r.pos)):null;Hs.draw(e,Pc()?[]:e.actions,{seat:t,names:Ve.seats.map(r=>r.name),revision:i,previous:n,draft:s})}function vv(n){let e=n.players[Ve.seat],t=!Pc()&&e.shares&&(Xt!=="multi"||n.turn===Ve.seat);return lt.map((i,s)=>{let r=t?e.shares[s]:0,o=t?e.loans[s]:0,a=r||o?'<em class="owned" aria-label="\u6301\u6709 '+r+" \u80A1\uFF0C\u62B5\u62BC "+o+' \u80A1">'+(r?"\xD7"+r:"")+(o?" \u62BC"+o:"")+"</em>":"";return je("bank",ti(s)+"<b>"+n.prices[s]+"</b>"+a,"stock")}).join("")+je("bank",un("bank")+"\u8D26\u623F","bank")}function yv(n){let{game:e,seats:t}=Ve,i=e.players[n],s=[],r=(o,a)=>{a&&s.push('<div class="item">'+o+"<strong>\xD7 "+a+"</strong></div>")};e.boats.forEach(o=>r(ti(o.good)+"\u8239",o.crew.filter(a=>a===n).length));for(let[o,a]of[["dock","\u6E2F\u53E3"],["repair","\u4FEE\u8239\u533A"],["pilots","\u9886\u822A\u5458"],["pirates","\u6D77\u76D7"]])e[o].forEach((c,l)=>{let h=o==="pirates"?["\u8239\u5934","\u8239\u5C3E"][l]:o==="pilots"?" \xB1"+(l+1):" "+"ABC"[l];c===n&&r(a+h,1)});e.advanced&&oo(e,n)&&s.push("<p>"+It(oo(e,n))+"</p>"),e.insurer===n&&r("\u4FDD\u9669\u516C\u53F8",1),Lt("detail",t[n].name,'<div class="item">'+ii(n)+(e.master===n&&e.phase!=="auction"?"\u8239\u957F":"\u6D77\u5546")+"\u3000"+ts(i.cash)+"<strong>"+un("pawn")+" "+i.workers+" \u5F85\u547D</strong></div><p>\u5728\u624B "+i.shareCount+" \u80A1\u3000\u62B5\u62BC "+i.loanCount+" \u80A1</p><h3>\u672C\u822A\u6B21\u6D3E\u5DE5</h3>"+(s.join("")||"<p>\u6682\u65E0\u5728\u5C97\u5DE5\u4EBA</p>")+(n===Ve.seat?je("bank","\u7BA1\u7406\u6211\u7684\u80A1\u7968","primary big"):""))}function bv(n,e){let t=n.event;if(!t||!e||xv.matches)return;let i=me("seats").children;if(n.players.forEach((s,r)=>{let o=s.cash-e.players[r].cash;if(!o)return;let a=document.createElement("i");a.textContent=Vs(o),a.className="receipt "+(o>0?"earn":"spent"),i[r].appendChild(a)}),n.prices.forEach((s,r)=>{if(s===e.prices[r])return;let o=me("market").children[r];o.classList.add("rise"),o.title=lt[r].name+"\u4ECE "+e.prices[r]+" \u6DA8\u81F3 "+s}),t.type==="pay"){let s=me("dividend");s.hidden=!1,s.innerHTML="<b>\u7B2C "+t.round+" \u822A\u6B21\u5206\u7EA2</b>"+n.ledger.map((o,a)=>"<span>"+ii(a)+" "+Vs(o)+"</span>").join("");let r=String(Ve.revision);s.dataset.show=r,setTimeout(()=>{s.dataset.show===r&&(s.hidden=!0)},2250)}}function Mv(n){let e=kc.find(([t])=>t===n);e&&(es=n,document.querySelector("#hero .ribbon").textContent=es==="classic"?"\u5B63 \u98CE \u822A \u7EBF":e[1],document.body.dataset.theme=es,me("themes").innerHTML=Qr(es),Hs.theme(es),Ve?.game?Ic():fu())}function fu(){let n=ao({count:3,seed:1821});n.boats=[0,1,3].map((e,t)=>({good:e,pos:[2,6,10][t],crew:[t,(t+1)%3],dock:null,repair:null,looted:!1})),n.pirates=[1,null],n.pilots=[null,2],n.dock=[2,null,0],n.repair=[0,1,null],Hs.draw(n,[],{preview:!0,seat:0,names:["","",""]})}var np=(n,e,t)=>'<option value="'+n+'" '+(e===n?"selected":"")+">"+t+"</option>";function Yr(){Dc();let n=Xt==="join",e=Xt==="multi",t={solo:"\u4E00\u4EBA\u638C\u8235\uFF0C\u7535\u8111\u6D77\u5546\u4E0E\u4F60\u7ADE\u9010\u3002",multi:"\u8F6E\u6D41\u4EA4\u63A5\u8BBE\u5907\uFF0C\u79C1\u4EBA\u6301\u80A1\u53EA\u5411\u672C\u4EBA\u5C55\u793A\u3002",online:"\u5206\u4EAB\u4E13\u5C5E\u94FE\u63A5\uFF0C\u7A7A\u4F4D\u7531\u7535\u8111\u6D77\u5546\u8865\u9F50\u3002"},i=(s,r)=>'<div class="field"><span>'+s+"</span>"+r+"</div>";me("lounge").innerHTML='<div class="crest">'+un("ship")+'</div><div class="intro"><h2>'+(n?"\u540C\u822A\u9080\u8BF7":"\u7B79\u5907\u822A\u5B63")+"</h2><small>\u4E09\u8258\u5546\u8239\u3000\u56DB\u79CD\u8D27\u7269\u30003 \u2013 5 \u4EBA</small></div>"+(n?"":'<div class="segments" id="tabs">'+["solo","multi","online"].map((s,r)=>je("mode/"+s,un(s)+["\u4EBA\u673A","\u540C\u673A","\u8054\u673A"][r],s===Xt?"on":"")).join("")+"</div>")+(n?"":'<div id="edition"><div class="segments">'+je("edition/classic","\u7ECF\u5178\u7248",ks?"":"on")+je("edition/advanced","\u4E30\u5BCC\u7248",ks?"on":"")+"</div>"+je("differences",ks?"\u5B63\u98CE\u9884\u62A5 \xB7 \u7B7E\u7EA6\u62BC\u8239 \u2197":"\u6807\u51C6\u822A\u7A0B \xB7 \u67E5\u770B\u7248\u672C\u533A\u522B \u2197","differences")+"</div>")+i("\u6D77\u5546\u540D\u53F7",'<input id="nickname" aria-label="\u6D77\u5546\u540D\u53F7" placeholder="\u6D77\u55461" maxlength="8" autocomplete="off" value="'+It(Rc)+'">')+(n?"":i("\u603B\u5E2D\u4F4D",'<div class="segments">'+Ac(3,3,s=>je("size/"+s,s+" \u4EBA",Ei===s?"on":"")).toString()+"</div>")+(e?i("\u771F\u4EBA\u5E2D\u4F4D",'<select id="human" aria-label="\u771F\u4EBA\u5E2D\u4F4D">'+Ac(Ei-1,2,s=>np(s,Os,s+" \u4EBA \xB7 \u7535\u8111 "+(Ei-s)+" \u4EBA"))+"</select>"):"")+i("\u7387\u5148\u7ADE\u4EF7",'<select id="first" aria-label="\u7387\u5148\u7ADE\u4EF7">'+Ac(Ei,0,s=>np(s,$r,"\u7B2C "+(s+1)+" \u5E2D"+(s?"":" \xB7 \u4F60")))+"</select>")+'<label class="variant"><input type="checkbox" id="variant" '+(cu?"checked":"")+">\u6D77\u76D7\u53D8\u4F53\u3000\u6EE1\u8239\u4E5F\u53EF\u6324\u4E0B\u8239\u5458</label>")+(n&&Lo()?je("resume","\u6062\u590D\u4E0A\u6B21\u8FDE\u63A5","primary big"):"")+je("start",n?"\u52A0\u5165\u623F\u95F4":Xt==="online"?"\u521B\u5EFA\u623F\u95F4":"\u5F00\u59CB\u822A\u5B63",n&&Lo()?"":"primary big")+(n?je("cancel","\u8FD4\u56DE\u4E3B\u83DC\u5355"):'<p class="intro-note">'+t[Xt]+"</p>"),me("nickname").oninput=s=>Rc=s.target.value,!n&&(me("first").onchange=s=>$r=+s.target.value,me("variant").onchange=s=>cu=s.target.checked,e&&(me("human").onchange=s=>Os=+s.target.value))}function Sv(n,e){if(zs=!1,Ve?.game&&!e){lu(n);return}let t='<p role="status">'+It(n)+"</p>"+je("leave","\u8FD4\u56DE\u4E3B\u83DC\u5355");Ve?.game?Lt("connection","\u822A\u7EBF\u4E2D\u65AD",t):me("lounge").innerHTML=t,me("exit").title="\u8FD4\u56DE\u4E3B\u83DC\u5355"}function ip(n){Bs.enable(!ni),Lc=-1;let e={name:Rc,limit:Ei,first:$r,humans:Xt==="multi"?Os:1,variant:cu,advanced:ks};if(Xt==="online"||Xt==="join"){let t=n?Lo():null;At=Qu(Xt==="join"?{name:t?.name??Rc,restore:t}:e,hu,Sv)}else At=tf(e,hu);Dc()}function cp(){Et.open&&Et.close(),At?.close(),At=Ve=null,Xt="solo",zs=!1,Lc=-1,history.replaceState(null,"",location.pathname+location.search),me("curtain").hidden=!0,me("game").inert=me("sea").inert=document.querySelector("header").inert=!1,me("dividend").hidden=!0,Rt&&Zr(),me("effects").innerHTML="",fu(),Yr()}function Cc(){let n=Ac(Ve.limit,0,e=>{let t=Ve.seats[e],i=Ve.game&&!t?.online&&!t?.ai&&e&&At.host&&Ve.game.phase!=="end";return"<div>"+ii(e)+It(t?.name||"\u7A7A\u4F4D")+"<small>"+(t?t.ai?"\u7535\u8111":t.online?e?"\u5728\u7EBF":"\u623F\u4E3B":"\u79BB\u7EBF":"\u7B49\u5F85\u52A0\u5165")+"</small>"+(i?je("fill/"+e,"\u7535\u8111\u63A5\u624B"):"")+"</div>"});return"<strong>"+(Ve.game?.advanced??Ve.advanced?"\u4E30\u5BCC\u7248":"\u7ECF\u5178\u7248")+'</strong><div class="waitlist">'+n+"</div>"+(Ve.game?"":"<p>\u5F00\u5C40\u540E\u7A7A\u4F4D\u7531\u7535\u8111\u8865\u9F50\u3002\u623F\u4E3B\u8BF7\u4FDD\u6301\u672C\u9875\u6253\u5F00\u3002</p>")+'<div class="segments">'+je("copy","\u590D\u5236\u9080\u8BF7\u94FE\u63A5")+(navigator.share?je("share","\u5206\u4EAB"):"")+'</div><input id="link" aria-label="\u9080\u8BF7\u94FE\u63A5" value="'+It(At.link)+'" readonly style="width:100%;font-size:12px">'+(!Ve.game&&At.host?je("begin","\u8239\u957F\u5C31\u4F4D\uFF0C\u5F00\u822A","primary big"):"")}function hu(n){Rt&&Zr();let e=Ve;zs=!1,Ve=n;let{game:t,seat:i}=Ve;if(Dc(),!t){me("lounge").innerHTML='<div class="intro"><h2>\u6D77\u5546\u4F1A\u9986</h2><small>\u7B49\u5F85\u8239\u961F\u96C6\u7ED3</small></div>'+Cc()+je("leave","\u9000\u51FA\u623F\u95F4");return}let s=e?.revision!==Ve.revision,r=t.turn===i&&t.phase!=="end"&&t.actions.length;s&&(jt=t.bid+1,Bn=t.phase==="start"?[3,3,3]:[0,0,0],t.event&&(Bs.play(t.event),t.event.type==="roll"&&Ev(t),t.phase==="end"&&Bs.play({type:"end"})));let o=Xt==="multi"&&r&&Lc!==i;me("curtain").hidden=!o,me("game").inert=me("sea").inert=!!o,document.querySelector("header").inert=!!o,o&&(Et.open&&Et.close(),me("curtain").innerHTML="<div>"+ii(i)+"<h2>\u8BF7\u4EA4\u7ED9 "+Pn()[i]+"</h2><p>\u7B2C "+t.round+" \u822A\u6B21 \xB7 "+sp[t.phase]+"</p>"+je("reveal","\u63A5\u624B \xB7 \u67E5\u770B\u6211\u7684\u80A1\u7968","primary")+"</div>"),Et.open&&((o||s)&&["bank","jobs","confirm"].includes(Fs)||Fs==="connection")&&Et.close(),Et.open&&s&&Fs==="detail"&&Et.close(),Et.open&&Fs==="room"&&Lt("room","\u8054\u673A\u623F\u95F4",Cc()),Ic(e?.game);let a=["auction","buy","load","start","contract"].includes(t.phase)?0:["place","roll","board","pilot","plunder"].includes(t.phase)?1:2,c=["\u7ADE\u6807\u5907\u822A","\u7B2C "+t.leg+" \u6BB5","\u5206\u7EA2\u7ED3\u7B97"];me("steps").innerHTML="<b>\u7B2C "+t.round+" \u822A\u6B21</b>"+c.map((l,h)=>t.advanced&&a!==h?"":'<span class="'+(a===h?"active":"")+'">'+l+"</span>").join("")+(t.advanced?je("report",It(so(t))+" \u2197","weather"):""),me("seats").innerHTML=t.players.map((l,h)=>{let u=Ve.seats[h],f=i===h&&Xt!=="multi";return'<button data-key="detail/'+h+'" style="--p:'+uu[h]+'" class="seat '+(t.phase!=="end"&&h===t.turn?"active":"")+'">'+ii(h)+"<strong>"+Pn()[h]+"</strong><small>"+(!u.ai&&!u.online?"\u79BB\u7EBF":f?"\u4F60":u.ai?"\u7535\u8111":"")+(t.phase!=="auction"&&h===t.master?" \u2693":t.phase==="auction"&&t.passed.includes(h)?" \u5DF2\u9000":"")+"</small>"+ts(l.cash)+'<span class="worker">'+un("pawn")+l.workers+"</span></button>"}).join(""),me("market").innerHTML=vv(t),s&&bv(t,e?.game),me("ticker").textContent=t.event?Pn()[t.event.seat]+" \xB7 "+t.event.text:"\u7B2C "+t.round+" \u822A\u6B21\u3000"+Pn()[t.turn]+" \u7387\u5148\u51FA\u4EF7",wc(),t.phase==="end"&&s&&hp(),At.link&&At.host&&Ve.seats.some(l=>!l.online&&!l.ai)&&!Et.open&&Lt("room","\u6D77\u5546\u6682\u65F6\u79BB\u7EBF",Cc())}function Tv(n){return"<i>"+[[],[5],[1,9],[1,5,9],[1,3,7,9],[1,3,5,7,9],[1,3,4,6,7,9]][n].map(t=>'<b style="grid-column:'+((t-1)%3+1)+";grid-row:"+Math.ceil(t/3)+'"></b>').join("")+"</i>"}function Ev(n){me("effects").innerHTML=n.dice.map((e,t)=>{if(!e)return"";let[i,s]=[1,2,3].filter(r=>r!==Math.min(e,7-e));return'<div class="cube" style="--g:'+lt[n.boats[t].good].color+'">'+[e,i,7-e,7-i,s,7-s].map(Tv).join("")+"</div>"}).join("")}var lp=n=>n.actions.filter(e=>!/^mortgage:|^redeem:/.test(e.id));function Uc(n,e=!1){return'<div class="choices">'+lp(n).map(t=>{if(t.id==="skip")return e?"":Rn(t.id,"\u4E0D\u6D3E\u5DE5","skip");let i=t.id==="insurance",s=t.label.split("\u3000")[0].split(" \xB7 ")[0],r=i?"\u4EE3\u4ED8\u4FEE\u7406\u8D39":t.stowaway?"\u76F2\u4EBA\u65C5\u5BA2":t.label.split("\u3000")[0].split(" \xB7 ")[1]||"";return Rn(t.id,It(s)+' <span class="cost '+(i?"earn":"")+'">'+Vs(-t.fee)+"</span>"+(r?"<small>"+It(r)+"</small>":""),i?"wide":"")}).join("")+"</div>"}function Av(n){let e=lp(n);if(n.phase==="contract")return'<div class="contracts">'+e.map(i=>i.id==="skip"?Rn("skip","\u653E\u5F03"):Rn(i.id,"<b>"+"ABC"[i.boat]+"</b>"+ti(n.boats[i.boat].good)+"<strong>"+ts(i.reward)+"</strong>")).join("")+"</div>";if(n.phase==="auction"){let i=e.at(-2)?.amount;return(i?'<div class="bid">'+je("adjust/-1","\u2212","",jt<=n.bid+1)+"<output>"+jt+" \u5143</output>"+je("adjust/1","\uFF0B","",jt>=i)+'</div><input type="range" aria-label="\u7ADE\u4EF7\u91D1\u989D" id="bid" class="price-slider" min="'+(n.bid+1)+'" value="'+jt+'" max="'+i+'">':"")+'<div class="segments">'+Rn("pass","\u9000\u51FA\u7ADE\u4EF7")+(i?Rn("bid:"+jt,"\u51FA\u4EF7 "+jt,"primary"):"")+"</div>"}if(n.phase==="start"||n.phase==="pilot"){let i=n.phase==="start",s=Bn.reduce((l,h)=>l+(i?h:Math.abs(h)),0),r=i?9:n.pilotIndex+1,o=(i?"start:":"pilotMove:")+Bn.join(":"),a=s>r?"\u8D85\u51FA "+(s-r)+" \u6B65":i&&s<r?"\u4F59 "+(r-s)+" \u6B65":(i?"\u8D77\u822A":"\u9886\u822A")+" "+s+"/"+r;return n.boats.map((l,h)=>!i&&(l.dock!==null||l.repair!==null)?"":'<div class="offset">'+ti(l.good)+je("offset/"+h+"/-1","\u2212","",Bn[h]<=(i?0:-Math.min(l.pos,r)))+"<b>"+(i?Bn[h]:Vs(Bn[h]))+"</b>"+je("offset/"+h+"/1","\uFF0B","",Bn[h]>=(i?5:r))+"</div>").join("")+'<div class="segments">'+(i?je("even","\u5E73\u5206"):Rn("skip","\u653E\u5F03"))+Rn(o,a,"primary",!e.some(l=>l.id===o))+"</div>"}if(n.phase==="place")return'<div class="dispatch"><button class="drag-worker" aria-label="\u62D6\u52A8\u5DE5\u4EBA\u4E0A\u8239\u6216\u70B9\u6309\u9009\u62E9\u7A7A\u4F4D">'+op(Ve.seat)+"<span>\u62D6\u5230\u7A7A\u4F4D</span></button>"+je("jobs","\u7A7A\u4F4D\u8868","fieldpick")+Rn("skip","\u4E0D\u6D3E\u5DE5")+'</div><div class="alljobs">'+Uc(n,!0)+"</div>";let t=n.phase==="redeem"?n.actions:e;return'<div class="buttons">'+t.map(i=>{let s=/^(buy|load|redeem):/.test(i.id)?ti(+i.id.split(":")[1]):"";return Rn(i.id,s?s+"<br>"+It(i.label.replace(/买|股|赎回|豆蔻|丝绸|人参|玉石/g,"")):It(i.label),t.length===1?"primary":"")}).join("")+"</div>"}function wc(){let{game:n,seat:e}=Ve;if(n.phase==="end"){me("orders").innerHTML=je("results","\u67E5\u770B\u6700\u7EC8\u6392\u540D","primary big")+je("leave","\u8FD4\u56DE\u4E3B\u83DC\u5355");return}let t=e===n.turn&&n.actions.length&&me("curtain").hidden,i=n.players[e],s=n.phase==="auction"&&n.bid?Pn()[n.bidder]+"\u3000"+n.bid+" \u5143":Pn()[n.turn]+" \u884C\u52A8",r=t?Av(n):'<div class="working"><strong>'+Pn()[n.turn]+" \u6B63\u5728\u884C\u52A8</strong><b>\u25C6 \u25C6 \u25C6</b></div>";if(me("orders").innerHTML='<div class="prompt"><h2>'+(t?"<sup>\u4F60\u7684\u56DE\u5408</sup>":"")+sp[n.phase]+"</h2><small>"+s+"</small><p>"+It(n.phase==="place"&&t?"\u76F4\u63A5\u70B9\u5DE5\u4F4D\uFF0C\u6216\u628A\u5C0F\u4EBA\u62D6\u4E0A\u68CB\u76D8":n.hint)+'</p></div><div class="actions">'+r+"</div>",n.phase!=="place"&&i.shares&&me("curtain").hidden&&(Xt!=="multi"||t)){let a=lt.flatMap((c,l)=>{let h=i.shares[l]+i.loans[l];return h?'<button data-key="bank" class="share" style="--g:'+c.color+'">'+un("good"+l)+"<b>"+c.name+" \xD7 "+h+"</b><small>"+(i.loans[l]?"\u5DF2\u62B5\u62BC "+i.loans[l]:"\u5E02\u503C "+n.prices[l]*h)+"</small></button>":[]});me("orders").insertAdjacentHTML("beforeend",'<div class="holding"><strong>\u79C1\u4EBA\u6301\u80A1</strong><div>'+a.join("")+"</div><p>\u62B5\u62BC\u6BCF\u80A1\u53EF\u501F 12 \u5143\u3000\xB7\u3000\u8D4E\u56DE 15 \u5143</p></div>")}let o=me("bid");o&&(o.oninput=()=>{jt=+o.value,document.querySelector(".bid output").textContent=jt+" \u5143";let a=document.querySelector('[data-key^="go/bid:"]');a.textContent="\u51FA\u4EF7 "+jt,a.dataset.key="go/bid:"+jt,document.querySelector('[data-key="adjust/-1"]').disabled=jt<=n.bid+1,document.querySelector('[data-key="adjust/1"]').disabled=jt>=+o.max})}function du(n,e=!1){let{game:t,seat:i,revision:s}=Ve,r=t.actions.find(c=>c.id===n);if(!r||!me("curtain").hidden||zs||i!==t.turn)return;let o=t.players[i],a=r.fee??r.amount??(n.startsWith("buy:")?Math.max(5,t.prices[+n.slice(4)]):0);if(!e&&(a>o.cash||n==="insurance")){Lt("confirm",n==="insurance"?"\u627F\u4FDD\u822A\u6B21":"\u9700\u8981\u62B5\u62BC","<p>"+(n==="insurance"?"\u7ACB\u5373\u9886\u53D6 10 \u5143\uFF0C\u7ED3\u7B97\u65F6\u8981\u4E3A\u6240\u6709\u9001\u4FEE\u8239\u53EA\u652F\u4ED8\u4FEE\u7406\u8D39\u3002":"\u73B0\u91D1\u4E0D\u8DB3\uFF0C\u7CFB\u7EDF\u5C06\u4F18\u5148\u62B5\u62BC\u4F4E\u4EF7\u80A1\uFF0C\u6BCF\u80A1\u501F 12 \u5143\u3002\u4E5F\u53EF\u4EE5\u5148\u5230\u8D26\u623F\u81EA\u9009\u62B5\u62BC\u3002")+'</p><div class="segments">'+je("close","\u8FD4\u56DE")+je("confirm/"+n,"\u786E\u8BA4","primary")+"</div>");return}Et.open&&Et.close(),zs=!0,At.move({revision:s,action:n})}function Cv(){let{game:n,seat:e}=Ve,t=n.players[e];Lt("bank","\u9ED1\u5E02\u4E0E\u8D26\u623F","<p>\u4EFB\u4E00\u80A1\u4EF7\u6DA8\u81F3 30 \u65F6\u7ED3\u675F\u3002\u6BCF\u80A1\u53EF\u501F 12 \u5143\uFF0C\u8D4E\u56DE\u4ED8 15 \u5143\u3002</p>"+(t.shares?'<div class="totals">'+[["\u73B0\u91D1",t.cash],["\u80A1\u7968\u5E02\u503C",t.shares.reduce((i,s,r)=>i+s*n.prices[r],0)],["\u6B20\u6B3E",t.loanCount*15]].map(([i,s])=>"<div><small>"+i+"</small>"+ts(s)+"</div>").join("")+"</div>":"")+lt.map((i,s)=>{let r=n.actions.filter(o=>o.id==="mortgage:"+s||o.id==="redeem:"+s);return'<div class="certificate" style="--g:'+i.color+'"><div>'+ti(s)+"\u3000"+ts(n.prices[s])+"<small>\u4F59\u80A1 "+n.stock[s]+(t.shares?"\u3000\u6301\u6709 "+t.shares[s]+"\u3000\u62B5\u62BC "+t.loans[s]:"")+"</small></div>"+r.map(o=>Rn(o.id,It(o.label))).join("")+"</div>"}).join("")+"<p>\u5269\u4F59\u989D\u5EA6 "+ts(t.shareCount*12)+"\u3000"+(n.turn===e?"\u62B5\u62BC\u4E0E\u8D4E\u56DE\u4E0D\u6D88\u8017\u884C\u52A8\u3002":"\u8F6E\u5230\u4F60\u65F6\u53EF\u529E\u7406\u3002")+"</p>")}function wv(){let n=Ve.game;Lt("log","\u822A\u6D77\u65E5\u5FD7","<p>\u672C\u822A\u6B21\u7684\u9AB0\u70B9\u3000"+(n.dice.some(Boolean)?n.boats.map((e,t)=>ti(e.good)+" "+(n.dice[t]||"\u2014")).join("\u3000"):"\u672A\u63B7\u9AB0")+"</p>"+(n.ledger.length?"<p>\u6700\u8FD1\u5206\u7EA2\u3000"+n.ledger.map((e,t)=>ii(t)+" "+Vs(e)).join("\u3000")+"</p>":"")+"<ol>"+n.log.slice().reverse().map(e=>"<li>"+It(e)+"</li>").join("")+"</ol>")}function hp(){let n=Ve.game,e=n.winners.map(i=>Pn()[i]).join("\u3001"),t=n.players.map((i,s)=>({p:i,i:s})).sort((i,s)=>s.p.score-i.p.score);Lt("results","\u822A\u5B63\u843D\u5E55",'<div class="stamp">'+e+" \u80DC\u51FA</div><table><tr><th>\u6D77\u5546</th><th>\u73B0\u91D1</th><th>\u6301\u80A1</th><th>\u6B20\u6B3E</th><th>\u8D44\u4EA7</th></tr>"+t.map(({p:i,i:s})=>"<tr><td>"+ii(s)+" "+Pn()[s]+"</td><td>"+i.cash+"</td><td>"+i.shares.reduce((r,o,a)=>r+n.prices[a]*o,0)+"</td><td>"+i.loanCount*15+"</td><td><b>"+i.score+"</b></td></tr>").join("")+'</table><div class="segments">'+je("close","\u67E5\u770B\u6E2F\u53E3")+je("leave","\u8FD4\u56DE\u4E3B\u83DC\u5355","primary")+"</div>")}var pu=()=>Mu.map(([n,e])=>"<h3>"+n+"</h3><p>"+e+"</p>").join("");function Rv(){let n=Ve?.game;if(!n?.advanced)return;let e=n.boats.map((s,r)=>'<div class="item">'+"ABC"[r]+ti(s.good)+"<strong>"+Vs(Ri(n,r))+"</strong></div>").join(""),t=Pn().map((s,r)=>'<div class="item">'+ii(r)+s+"<strong>"+It(oo(n,r)||"\u2014")+"</strong></div>").join(""),i=(n.lastContracts||[]).map((s,r)=>s?'<div class="item">'+ii(r)+Pn()[r]+ti(s.good)+"<strong>"+(s.fulfilled?ts(s.reward):"\u672A\u5151\u73B0")+"</strong></div>":"").join("");Lt("report","\u4E30\u5BCC\u7248 \xB7 \u7B2C "+n.round+" \u822A\u6B21","<h3>"+It(so(n))+"</h3>"+(e?"<p>\u9996\u6BB5\u6B65\u6570\u4FEE\u6B63</p>"+e:"")+"<h3>\u8D38\u6613\u5408\u7EA6</h3>"+t+(i?"<h3>\u6700\u8FD1\u7ED3\u7B97</h3>"+i:"")+pu())}function up(){Lt("help","\u822A\u6D77\u624B\u518C",'<div class="harborThemes">'+Qr(es)+"</div>"+(Ve?.game?.advanced??ks?pu():"")+[["\u6D77\u5546\u7684\u76EE\u6807","\u6BCF\u4EBA\u8D77\u624B 30 \u5143\u548C\u4E24\u80A1\u79D8\u5BC6\u80A1\u7968\u3002\u4EFB\u610F\u8D27\u7269\u80A1\u4EF7\u8FBE\u5230 30 \u5143\u540E\uFF0C\u73B0\u91D1\u52A0\u672A\u62B5\u62BC\u80A1\u7968\u5E02\u503C\uFF0C\u518D\u6263\u6389\u6BCF\u80A1 15 \u5143\u7684\u672A\u8D4E\u56DE\u8D37\u6B3E\uFF0C\u8D44\u4EA7\u6700\u9AD8\u8005\u80DC\u3002"],["\u4E00\u3000\u7ADE\u9009\u8239\u957F","\u8F6E\u6D41\u52A0\u4EF7\u6216\u9000\u51FA\uFF0C\u6700\u540E\u4E00\u4EBA\u652F\u4ED8\u51FA\u4EF7\uFF0C\u5F53\u9009\u8239\u957F\u3002\u8239\u957F\u53EF\u4EE5\u8D2D\u4E70\u4E00\u80A1\u80A1\u7968\uFF0C\u6700\u4F4E 5 \u5143\u3002\u9009\u4E00\u79CD\u8D27\u7269\u7559\u5CB8\uFF0C\u7ED9\u5176\u4F59\u4E09\u8239\u5206\u914D 9 \u6B65\uFF0C\u6BCF\u8239 0 \u5230 5 \u6B65\u3002"],["\u4E8C\u3000\u6D3E\u5DE5\u4E0E\u63B7\u9AB0","\u70B9\u68CB\u76D8\u7A7A\u4F4D\u3001\u62D6\u52A8\u6728\u5DE5\u4EBA\uFF0C\u6216\u70B9\u5C0F\u4EBA\u6253\u5F00\u7A7A\u4F4D\u8868\u3002\u70B9\u5E2D\u4F4D\u67E5\u770B\u6BCF\u4EBA\u7684\u6D3E\u5DE5\u53BB\u5411\u3002\u4E09\u4EBA\u5C40\u6BCF\u4EBA\u56DB\u4E2A\u5DE5\u4EBA\uFF0C\u7B2C\u4E00\u63B7\u524D\u6D3E\u4E24\u8F6E\u3002\u56DB\u81F3\u4E94\u4EBA\u5C40\u6BCF\u4EBA\u4E09\u4E2A\u5DE5\u4EBA\u3002\u6BCF\u6B21\u6D3E\u5DE5\u540E\u7531\u8239\u957F\u63B7\u9AB0\uFF0C\u5404\u8239\u6309\u540C\u8272\u9AB0\u70B9\u524D\u8FDB\u3002\u6BCF\u822A\u6B21\u5171\u63B7\u4E09\u6B21\u3002"],["\u4E09\u3000\u5230\u6E2F\u6216\u9001\u4FEE","\u8D85\u8FC7 13 \u7684\u8239\u4F9D\u6B21\u8FDB\u6E2F\uFF0C\u672B\u63B7\u505C\u5728 13 \u7684\u8239\u6309\u6D77\u76D7\u89C4\u5219\u7ED3\u7B97\u3002\u5176\u4ED6\u672A\u62B5\u6E2F\u7684\u8239\u4F9D\u6B21\u9001\u4FEE\u3002\u62BC\u5BF9\u6CCA\u4F4D\u7684\u5DE5\u4EBA\u83B7\u5F97\u76F8\u5E94\u6536\u5165\u3002\u53EA\u6709\u5165\u6E2F\u8D27\u7269\u7684\u8239\u5458\u80FD\u5E73\u5206\u8BE5\u8239\u62A5\u916C\uFF0C\u4FDD\u9669\u516C\u53F8\u5148\u6536 10 \u5143\uFF0C\u518D\u8D1F\u62C5\u5168\u4F53\u4FEE\u7406\u8D39\u7528\u3002"],["\u9886\u822A\u5458\u4E0E\u6D77\u76D7","\u7B2C\u4E09\u63B7\u524D\uFF0C\u9886\u822A\u5458\u53EF\u8BA9\u8239\u524D\u8FDB\u6216\u540E\u9000\uFF0C\u6B63\u597D\u5230 13 \u4E5F\u80FD\u8FDB\u6E2F\u3002\u7B2C\u4E8C\u63B7\u505C\u5728 13\uFF0C\u6D77\u76D7\u53EF\u4E0A\u8239\u3002\u7B2C\u4E09\u63B7\u505C\u5728 13\uFF0C\u6D77\u76D7\u53EF\u5206\u8D70\u85AA\u6C34\u5E76\u51B3\u5B9A\u8239\u53EA\u53BB\u5411\u3002\u65E0\u4EBA\u52AB\u63A0\u65F6\u6B63\u5E38\u5165\u6E2F\u3002\u88AB\u52AB\u8239\u5458\u7ACB\u5373\u5F52\u961F\uFF0C\u6CA1\u6709\u85AA\u6C34\u3002"],["\u56DB\u3000\u5206\u7EA2\u4E0E\u9ED1\u5E02","\u5165\u6E2F\u8D27\u7269\u7684\u80A1\u7968\u4F9D\u6B21\u4ECE 0 \u6DA8\u5230 5\u300110\u300120\u300130\u3002\u4E2A\u4EBA\u6301\u80A1\u7528\u7EA2\u7B7E\u6807\u8BB0\uFF0C\u62BC\u5B57\u8868\u793A\u62B5\u62BC\u3002\u70B9\u8D26\u623F\u7BA1\u7406\u80A1\u7968\u3002\u73B0\u91D1\u4E0D\u8DB3\u65F6\u4F18\u5148\u81EA\u52A8\u62B5\u62BC\u4F4E\u4EF7\u80A1\u3002\u8D44\u91D1\u548C\u62B5\u62BC\u989D\u5EA6\u8FDE\u6700\u4FBF\u5B9C\u7684\u5DE5\u4F4D\u90FD\u4ED8\u4E0D\u8D77\uFF0C\u53EF\u6309\u76F2\u4EBA\u65C5\u5BA2\u89C4\u5219\u6D3E\u5DE5\u3002"],["\u4E00\u8D77\u73A9","\u540C\u673A\u6A21\u5F0F\u6309\u63D0\u793A\u4EA4\u63A5\u8BBE\u5907\u3002\u8054\u673A\u6A21\u5F0F\u7531\u623F\u4E3B\u53D1\u9001\u9080\u8BF7\u94FE\u63A5\uFF0C\u7A7A\u4F4D\u53EF\u7528\u7535\u8111\u8865\u9F50\u3002\u623F\u4E3B\u8BF7\u4FDD\u7559\u9875\u9762\u53CA\u7F51\u7EDC\u8FDE\u63A5\u3002"]].map(([n,e])=>"<h3>"+n+"</h3><p>"+e+"</p>").join(""))}me("help").onclick=up;me("log").onclick=me("ticker").onclick=wv;me("room").onclick=()=>Lt("room","\u8054\u673A\u623F\u95F4",Cc());me("sound").onclick=()=>{Bs.enable(!ni),rp()};me("exit").onclick=()=>{if(!At){location.href="../";return}if(!Ve?.game||Ve.game.phase==="end"){cp();return}Lt("exit","\u9000\u51FA\u8FD9\u4E00\u5C40\uFF1F","<p>"+(At.link?At.host?"\u9000\u51FA\u5C06\u7ED3\u675F\u6574\u4E2A\u623F\u95F4\u7684\u6E38\u620F\u3002":"\u79BB\u5F00\u540E\uFF0C\u540C\u4F34\u53EF\u80FD\u4F1A\u6539\u7531\u7535\u8111\u63A5\u624B\u4F60\u7684\u5E2D\u4F4D\u3002":"\u9000\u51FA\u4F1A\u653E\u5F03\u5F53\u524D\u822A\u5B63\u3002")+'</p><div class="segments">'+je("close","\u7EE7\u7EED\u6E38\u620F")+je("leave","\u9000\u51FA","primary")+"</div>")};me("close").onclick=()=>Et.close();async function Pv(n){if(!n&&navigator.share)try{await navigator.share({title:"\u9A6C\u5C3C\u62C9 \xB7 \u5B63\u98CE\u822A\u7EBF",url:At.link});return}catch(e){if(e.name==="AbortError")return}try{await navigator.clipboard.writeText(At.link),Et.open?me("link").select():lu("\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5373\u53EF\u52A0\u5165")}catch{me("link")?.select(),lu("\u8BF7\u590D\u5236\u9009\u4E2D\u7684\u94FE\u63A5")}}document.addEventListener("click",n=>{let e=n.target.closest("[data-key]")?.dataset.key;if(!e)return;let[t,i,s]=e.split("/");switch(t){case"theme":Mv(i),Fs==="help"&&Et.open&&up();break;case"edition":ks=i==="advanced",Yr();break;case"report":Rv();break;case"differences":Lt("edition","\u7248\u672C\u533A\u522B","<h3>\u7ECF\u5178\u7248</h3><p>\u7ADE\u6807\u3001\u88C5\u8239\u3001\u6D3E\u5DE5\u3001\u4E09\u6BB5\u822A\u884C\u548C\u5206\u7EA2\u3002\u4E24\u4E2A\u7248\u672C\u5747\u53EF\u53E6\u9009\u6D77\u76D7\u53D8\u4F53\u3002</p>"+pu());break;case"mode":Xt=i,Yr();break;case"size":(Os===Ei||Os>+i)&&(Os=+i),Ei=+i,$r=Math.min($r,Ei-1),Yr();break;case"resume":ip(!0);break;case"start":ip(!1);break;case"copy":case"share":Pv(t==="copy");break;case"begin":At.start();break;case"fill":At.replace(+i);break;case"cancel":case"leave":cp();break;case"bank":Cv();break;case"close":Et.close();break;case"reveal":Lc=Ve.seat,hu(Ve);break;case"jobs":Lt("jobs","\u9009\u62E9\u7A7A\u4F4D",Uc(Ve.game));break;case"adjust":jt+=+i,wc();break;case"detail":yv(+i);break;case"mute":ni=!ni,Bs.enable(!ni),Dc(),rp();break;case"offset":Bn[+i]+=+s,Ic(Ve.game),wc();break;case"even":Bn=[3,3,3],Ic(Ve.game),wc();break;case"go":case"confirm":du(i,t==="confirm");break;case"results":hp();break}});me("themes").innerHTML=Qr(es);fu();Yr();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
