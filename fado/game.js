/* Copyright (c) 2015 Michelle Bu and Eric Zhang, http://peerjs.com

(The MIT License)

Permission is hereby granted, free of charge, to any person obtaining
a copy of this software and associated documentation files (the
"Software"), to deal in the Software without restriction, including
without limitation the rights to use, copy, modify, merge, publish,
distribute, sublicense, and/or sell copies of the Software, and to
permit persons to whom the Software is furnished to do so, subject to
the following conditions:

The above copyright notice and this permission notice shall be
included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
The MIT License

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
(()=>{var bg=Object.create;var Mh=Object.defineProperty;var Mg=Object.getOwnPropertyDescriptor;var Sg=Object.getOwnPropertyNames;var Tg=Object.getPrototypeOf,Eg=Object.prototype.hasOwnProperty;var wg=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports),Sa=(n,e)=>{for(var t in e)Mh(n,t,{get:e[t],enumerable:!0})},Ag=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Sg(e))!Eg.call(n,r)&&r!==t&&Mh(n,r,{get:()=>e[r],enumerable:!(i=Mg(e,r))||i.enumerable});return n};var Pd=(n,e,t)=>(t=n!=null?bg(Tg(n)):{},Ag(e||!n||!n.__esModule?Mh(t,"default",{value:n,enumerable:!0}):t,n));var Qf=wg(($E,Kf)=>{"use strict";var he={};he.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};he.localCName=he.generateIdentifier();he.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};he.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};he.getDescription=function(n){let e=he.splitSections(n);return e&&e[0]};he.getMediaSections=function(n){let e=he.splitSections(n);return e.shift(),e};he.matchPrefix=function(n,e){return he.splitLines(n).filter(t=>t.indexOf(e)===0)};he.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};he.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};he.parseIceOptions=function(n){return n.substring(14).split(" ")};he.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};he.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};he.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};he.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};he.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[r,...s]=t[i].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};he.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(r=>{n.parameters[r]!==void 0?i.push(r+"="+n.parameters[r]):i.push(r)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};he.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};he.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};he.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};he.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};he.getMid=function(n){let e=he.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};he.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};he.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:he.matchPrefix(n+e,"a=fingerprint:").map(he.parseFingerprint)}};he.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};he.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};he.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?he.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};he.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};he.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};he.getCryptoParameters=function(n,e){return he.matchPrefix(n+e,"a=crypto:").map(he.parseCryptoLine)};he.getIceParameters=function(n,e){let t=he.matchPrefix(n+e,"a=ice-ufrag:")[0],i=he.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};he.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};he.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=he.splitLines(n)[0].split(" ");e.profile=i[2];for(let s=3;s<i.length;s++){let o=i[s],a=he.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let c=he.parseRtpMap(a),l=he.matchPrefix(n,"a=fmtp:"+o+" ");switch(c.parameters=l.length?he.parseFmtp(l[0]):{},c.rtcpFeedback=he.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(he.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}he.matchPrefix(n,"a=extmap:").forEach(s=>{e.headerExtensions.push(he.parseExtmap(s))});let r=he.matchPrefix(n,"a=rtcp-fb:* ").map(he.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(o=>{s.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||s.rtcpFeedback.push(o)})}),e};he.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=he.writeRtpMap(r),t+=he.writeFmtp(r),t+=he.writeRtcpFb(r)});let i=0;return e.codecs.forEach(r=>{r.maxptime>i&&(i=r.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=he.writeExtmap(r)}),t};he.parseRtpEncodingParameters=function(n){let e=[],t=he.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=he.matchPrefix(n,"a=ssrc:").map(h=>he.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=s.length>0&&s[0].ssrc,a,c=he.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(d=>parseInt(d,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let f={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(f.rtx={ssrc:a}),e.push(f),i&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:o,mechanism:r?"red+ulpfec":"red"},e.push(f))}}),e.length===0&&o&&e.push({ssrc:o});let l=he.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};he.parseRtcpParameters=function(n){let e={},t=he.matchPrefix(n,"a=ssrc:").map(s=>he.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=he.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let r=he.matchPrefix(n,"a=rtcp-mux");return e.mux=r.length>0,e};he.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};he.parseMsid=function(n){let e,t=he.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=he.matchPrefix(n,"a=ssrc:").map(r=>he.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};he.parseSctpDescription=function(n){let e=he.parseMLine(n),t=he.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let r=he.matchPrefix(n,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let s=he.matchPrefix(n,"a=sctpmap:");if(s.length>0){let o=s[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};he.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};he.generateSessionId=function(){return Math.random().toString().substr(2,22)};he.writeSessionBoilerplate=function(n,e,t){let i,r=e!==void 0?e:2;return n?i=n:i=he.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};he.getDirection=function(n,e){let t=he.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?he.getDirection(e):"sendrecv"};he.getKind=function(n){return he.splitLines(n)[0].split(" ")[0].substring(2)};he.isRejected=function(n){return n.split(" ",2)[1]==="0"};he.parseMLine=function(n){let t=he.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};he.parseOLine=function(n){let t=he.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};he.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=he.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof Kf=="object"&&(Kf.exports=he)});var tt={hire:[0,1,3,6,10,15],premium:[1,2,1],applause:[0,0,1,2,2,3,3],fans:[[0,2],[0,1],[0,2]],tables:[2,3,4],critic:[3,3,2,2,1,1,0,0,0],dinner:[1,1,1,2,2,2,2,3,3],awards:[[14,8,5],[12,7,4],[10,6,3]],marketSize:[0,0,4,5,6],promoByType:["joao","vital","marina"],starTotals:[0,10,15,21,28,36],sheetTotals:[0,3,6,10,15]},ln=["\u8461\u8404\u7259\u5409\u4ED6","\u6B4C\u624B","\u53E4\u5178\u5409\u4ED6"],Yn=["\u7070","\u9ED1","\u68D5"],Zn=["\u8C31\u53F7","\u2669","\u266B","\u4E09\u8FDE\u97F3"],Id=[["Menor",7,1,2,2],["Mouraria",3,1,3],["Lopes",3,1,2],["Cravo",5,2,3],["Corrida",5,1,1,2],["\u8FDC\u822A",3,2,2],["\u84DD\u74F7",5,1,1,3],["\u65E7\u7801\u5934",7,2,3,3],["\u963F\u5C14\u6CD5\u739B",3,1,1],["\u767D\u5E06",7,1,2,3],["\u79BB\u6B4C",5,3,3],["\u665A\u7977",5,1,1,1],["\u6A58\u56ED",7,2,2,3],["\u4FE1\u7B3A",3,1,3],["\u6447\u7BEE",5,2,3],["\u6CE2\u6D6A",7,1,2,2],["\u5F52\u9014",3,1,2],["\u70DB\u5149",5,1,1,2],["\u6668\u9732",3,2,2],["\u8857\u89D2",7,1,3,3],["\u6D77\u76D0",5,1,1,3],["\u6708\u6842",7,1,2,3],["\u77F3\u9636",5,3,3],["\u6CB3\u53E3",3,1,1]],Sh=[["\xC2ngelo","Cust\xF3dio","Vilela","Pedro","Jos\xE9","Lu\xEDs"],["Carmo","Carlos","Maria","Manuel","Sandra","Rute"],["Andr\xE9","Bernardo","Ricardo","Marco","Lativ","Jorge"]];function $i(n,e){let t=Sh[n].indexOf(e);return t>=0?t:n===1&&e==="Vital"?1:n===1&&e==="Rui"||n===2&&e==="V\xEDtor"?3:0}var Ld=[[2,0,1,3,0,2],[1,0,2,3,1,0],[0,1,2,1,3,0]],Qs=["\u897F\u5E02","\u4E1C\u5E02","\u897F\u8857","\u4E1C\u8857","\u6392\u7EC3\u5BA4","\u897F\u770B\u677F","\u4E1C\u770B\u677F","\u5173\u5E97"],lt=["\u84DD\u74F7","\u77F3\u69B4","\u6708\u6842","\u843D\u65E5"],Th=[["\u9886 1 \u5143","\u5427\u53F0\u63A5\u5BA2","\u82B1 1 \u5143\u63A5\u5BA2"],["\u9886 1 \u5143","\u5427\u53F0\u63A5\u5BA2","\u82B1 1 \u5143\u63A5\u5BA2"],["\u9886 1 \u5143","\u82B1 1 \u5143\u62FF\u97F3\u7B26","\u82B1 2 \u5143\u62FF\u97F3\u7B26"],["\u9886 1 \u5143","\u82B1 1 \u5143\u62FF\u97F3\u7B26","\u82B1 2 \u5143\u62FF\u97F3\u7B26"],["\u9886 2 \u5143","\u4ED8\u8D39\u5347\u540D\u6C14","\u4ED8\u8D39\u5347\u540D\u6C14"],...Array.from({length:2},()=>["\u9886 2 \u5143","\u62FF\u97F3\u7B26","\u5427\u53F0\u63A5\u5BA2"])];var Cg=['<path fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" d="M9 26C15 30 18 27 16 21L11 7Q10 3 14 1Q20 7 10 13C1 19 7 26 14 23C23 20 15 11 11 17Q9 20 12 21"/><path d="M7 18Q6 15 12 11Q18 7 14 2Q17 10 9 12Z"/><circle cx="9" cy="26" r="2.25"/>','<ellipse cx="10" cy="22" rx="6.3" ry="4.5" transform="rotate(-23 10 22)"/><path d="M13 22V3h3v19Z"/>','<path d="M6 23V7L21 3V20H18V9L9 11V23Z"/><ellipse cx="5" cy="23" rx="4.4" ry="3.7"/><ellipse cx="17" cy="20" rx="4.4" ry="3.7"/>','<path d="M4 25V11L23 8V22H21V12L15 13V23H13V13L6 14V25Z"/><ellipse cx="3" cy="25" rx="3.2" ry="3"/><ellipse cx="12" cy="23" rx="3.2" ry="3"/><ellipse cx="20" cy="22" rx="3.2" ry="3"/><path d="M8 2Q14 -2 15 2Q16 3 14 4Q17 8 9 9L8 7Q15 7 11 5V3Q15 1 9 4Z"/>','<path d="M2 3h20v24H2Z" opacity=".28"/><path d="M4 7H20M4 12H20M4 17H20M4 22H20M14 7V19" stroke="currentColor" stroke-width="2"/><ellipse cx="11" cy="19" rx="4.5" ry="3"/>'],Rg=["\u9AD8\u97F3\u8C31\u53F7","\u56DB\u5206\u97F3\u7B26","\u53CC\u516B\u5206\u97F3\u7B26","\u4E09\u8FDE\u97F3","\u5DF2\u5199\u4E50\u8C31"],Si=n=>'<svg class="tile-note n'+n+'" role="img" aria-label="'+Rg[n]+'" viewBox="-3 -2 30 34" fill="currentColor">'+Cg[n]+"</svg>",Ta=n=>n.map(Si).join(""),hn=n=>n.replace(/谱号|♩|♫|三连音/g,e=>Si(Zn.indexOf(e))),Pg=n=>'<svg class="patron c'+n+'" role="img" aria-label="'+(Yn[n]||"\u4EFB\u610F")+'\u5BA2\u4EBA" viewBox="0 0 30 34"><path d="M11 10C6 11 -2 25 6 22L9 20L5 32H12L15 26L18 32H25L21 20L24 22C32 25 24 11 19 10C26 -1 4 -1 11 10Z" fill="var(--paint)" stroke="#e3c796" stroke-width="1.4"/></svg>',Kr=n=>n.map(Pg).join("")||"\u7A7A",Ig=['<g transform="rotate(39 12 12)"><path d="M11 2H14V14H11ZM9 1H16L15 5H10ZM9 10Q0 22 12 23Q24 22 15 10Z"/><circle cx="12" cy="15" r="2.7" fill="#21423a"/><path stroke="#21423a" d="M9 20H15"/></g>','<path d="M2 10L5 8V16L2 14ZM6 8L14 4V20L6 16ZM17 6Q24 12 17 18L16 15Q20 12 16 9Z"/><path d="M11 16L20 21L17 23L9 18Z"/>','<path d="M6 8C-2 13 0 17 5 14L2 21H7L9 17L11 21H15L12 14C19 17 17 12 12 8C17 0 1 0 6 8ZM17 10C13 3 25 3 21 10Q27 17 21 15L23 21H19L17 18L16 20L14 15Z"/>','<path d="M6 19V5L21 2V16H18V7L9 9V19Z"/><ellipse cx="5" cy="19" rx="4.4" ry="3.6"/><ellipse cx="17" cy="16" rx="4.4" ry="3.6"/>','<path d="M12 0L15 4L22 8L18 19L12 24L6 19L2 8L9 4Z"/><path d="M7 9H17L15 17L12 19L9 17Z" fill="#21423a"/><path d="M12 9V18" stroke="currentColor" stroke-width="2"/>','<path d="M2 15H22Q22 8 13 6V5H15V3H9V5H11V6Q2 8 2 15ZM1 17H23V20H1Z"/>'],Ea=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="74%" height="74%" fill="currentColor">'+Ig[[0,1,2,2,3,4,4,5][Math.min(n,7)]]+"</svg>";var Dd=n=>n?.role==="assistant",Ud=n=>n?.role==="worker";function Ti(n,e){if(!n)throw new Error(e)}function Eh(n){return Ti(n===0||n===1,"\u52A9\u624B\u53D8\u4F53\u4EC5\u4F9B\u53CC\u4EBA\u5BF9\u5C40\u4F7F\u7528"),[0,1,2].map(e=>({owner:n,role:"assistant",id:e}))}function Nd(n,e){for(let[t,i]of n.entries()){let r=i.findIndex(s=>s&&s.role===e.role&&s.owner===e.owner&&s.id===e.id);if(r!==-1)return[t,r]}}function Fd(n,e,t,{leave:i,clear:r,seat:s}={}){let o=n.map(p=>[...p]),a=o[t];Ti(Ud(e)&&a,"\u65E0\u6548\u7684\u5458\u5DE5\u6216\u884C\u52A8\u533A");let c=e.owner;Ti(Number.isInteger(c)&&c>=0&&c<4,"\u65E0\u6548\u7684\u5458\u5DE5\u5F52\u5C5E"),Ti(!a.some(p=>Ud(p)&&p.owner===c),"\u8BE5\u533A\u57DF\u5DF2\u6709\u5DF1\u65B9\u5458\u5DE5");let l=Nd(o,e);l&&(o[l[0]][l[1]]=null);let h=a[0],f=Dd(h)&&h.owner===c;if(i!=null){Ti(l?.[1]===0,"\u53EA\u6709\u79BB\u5F00\u4E3B\u884C\u52A8\u683C\u7684\u5458\u5DE5\u80FD\u7559\u4E0B\u52A9\u624B");let p=Eh(c)[i];Ti(p,"\u52A9\u624B\u7F16\u53F7\u65E0\u6548");let u=Nd(o,p);u&&(o[u[0]][u[1]]=null),o[l[0]][0]=p}if(a[0]=e,!h||f)return{rows:o,benefit:null,returned:f&&h.id!==i?h:null};let d=null,m=a.map((p,u)=>u).slice(1),_=m.filter(p=>a[p]===null);if(!_.length){let p=m.filter(x=>Dd(a[x])),u=p.filter(x=>a[x].owner===c),v=u.length?u:p;if(Ti(v.length,"\u6CA1\u6709\u53EF\u7528\u7684\u6324\u51FA\u4F4D\uFF0C\u4E0D\u80FD\u7528\u52A9\u624B\u66FF\u6362\u5458\u5DE5"),r==null)return{decision:"clear",owner:c,options:v};Ti(v.includes(r),"\u5FC5\u987B\u4F18\u5148\u79FB\u8D70\u5DF1\u65B9\u52A9\u624B\uFF0C\u4E0D\u80FD\u79FB\u8D70\u5458\u5DE5"),d=a[r],a[r]=null,_=[r]}if(s==null&&_.length>1)return{decision:"seat",owner:h.owner,options:_};let g=s??_[0];return Ti(_.includes(g),"\u8BE5\u6324\u51FA\u4F4D\u4E0D\u53EF\u7528"),a[g]=h,{rows:o,returned:d,benefit:{owner:h.owner,area:t,seat:g}}}var eo=Object.freeze({joao:Object.freeze({name:"Jo\xE3o",start:2}),vital:Object.freeze({name:"Vital",start:3}),marina:Object.freeze({name:"Marina",start:2})});function Ei(n,e){if(!n)throw new Error(e)}function Od(n,e=Math.random){let t=new Map;for(let o of n)Ei(o.type!=null&&o.notation!=null,"\u7F3A\u5C11\u4E50\u624B\u7C7B\u578B\u6216\u8BB0\u8C31\u7B26\u53F7"),t.has(o.type)||t.set(o.type,[]),t.get(o.type).push(o);let i=[...t.values()];Ei(i.length===3&&i.every(o=>o.length===6),"\u9700\u8981\u4E09\u7C7B\u5404\u516D\u4F4D\u57FA\u7840\u4E50\u624B");let r=[];for(let o of i[0])for(let a of i[1])for(let c of i[2])new Set([o.notation,a.notation,c.notation]).size===3&&r.push([o,a,c]);Ei(r.length,"\u6CA1\u6709\u8BB0\u8C31\u7B26\u53F7\u4E92\u4E0D\u91CD\u590D\u7684\u7EC4\u5408");let s=r[Math.floor(e()*r.length)];return{removed:s,kept:n.filter(o=>!s.includes(o))}}function kd(n){return Ei(Object.hasOwn(eo,n),"\u672A\u77E5\u4E50\u624B"),{id:n,fame:null,spent:!1}}function Bd({slot:n,money:e},t,i){Ei(!n,"\u9910\u5385\u6700\u591A\u540C\u65F6\u62E5\u6709\u4E00\u4F4D\u7279\u9080\u4E50\u624B"),Ei(Number.isInteger(i)&&i>=0&&Number.isInteger(e)&&e>=i,"\u987B\u5148\u4ED8\u6E05\u8D39\u7528");let r=t.id==="marina"&&!t.spent,s=t.fame??eo[t.id].start;return{money:e-i+(r?2:0),slot:{...t,fame:s,spent:t.spent||r}}}function wh(n,{critic:e=!1,prestigeCubes:t=0,colors:i=[]}={}){return Ei(n&&!n.spent,"\u672C\u6B21\u8058\u7528\u7684\u5956\u52B1\u5DF2\u7528\u5B8C"),n.id==="joao"?(Ei(e&&t>0,"\u9700\u8981\u8BC4\u8BBA\u5BB6\u5728\u573A\u4E14\u6709\u53EF\u79FB\u9664\u7684\u58F0\u671B\u65B9\u5757"),{slot:{...n,spent:!0},extraCubes:1}):(Ei(n.id==="vital"&&i.length===2&&i.every(r=>r!=null),"\u987B\u6307\u5B9A\u4E24\u4E2A\u638C\u58F0\u7684\u989C\u8272"),{slot:{...n,spent:!0},fameOnlyApplause:[...i]})}function Ah(n){return{...n,spent:!1}}var no=[0,1,2],Ca=[0,1,2,3],io=n=>{for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n},fn=n=>n.ps[n.actor],ji=n=>n.reduce((e,t)=>e+t,0),Xd=n=>n.track>=5?3:2,to=n=>ji(n.tables.map(e=>e.people.length)),Jt=n=>Qs[Math.min(7,n)],un=(n,e,t)=>{n.log.unshift(lt[e]+" \xB7 "+t),n.log.length=Math.min(n.log.length,36)},Aa=n=>n===0?"\u897F\u4FA7":n===1?"\u4E2D\u592E":"\u4E1C\u4FA7",ro=(n,e)=>n.filter(t=>t===e).length,Lg=n=>({id:n,money:5,book:{opening:5,earned:0,spent:0,entries:[]},points:0,track:0,stars:[],band:[null,null,null],tables:[],bar:[],critic:!1,notes:[1,0,0,0],sheets:[],turns:0}),Dg=n=>n.band.some(e=>e?.id);function Ug(n){return io(Id.slice(0,n===2?12:24).map(([e,t,...i])=>({name:e,points:t,need:[0,...i]})))}function Ng(n,e){let t=no.flatMap(r=>Ld[r].map((s,o)=>({type:r,notation:s,name:Sh[r][o],fame:1}))),i=e?Od(t).removed:[];return no.map(r=>{let s=io(t.filter(o=>o.type===r&&!i.includes(o))).slice(0,tt.marketSize[n]-(e?1:0));if(e){let o=tt.promoByType[r];s.push({...kd(o),type:r,name:eo[o].name})}return s})}function qd(n){for(let e of n.street)if(e.people.length<2)for(;e.people.length<4&&(n.bag.length||(n.bag=io(n.discard.splice(0))),!!n.bag.length);)e.people.push(n.bag.pop())}function Ra(n=2,{duo:e=!1,special:t=!1,lesson:i=!1,first:r=0}={}){if(![2,3,4].includes(n))throw Error("\u9700\u8981 2 \u81F3 4 \u5BB6\u9910\u5385");let s=Ug(n),o={ps:Array.from({length:n},(a,c)=>Lg(c)),first:r,turn:r,actor:r,round:1,seq:0,phase:"place",over:!1,duo:n===2&&e,special:t,lesson:i,board:Array.from({length:7+n},(a,c)=>Array(c<7?4:1).fill(null)),bag:io(Array.from({length:n},()=>[0,0,1,1,1,2,2,2,2]).flat()),discard:[],street:no.map(a=>({people:[],critic:n===4||(n===3?a!==1:a===1)})),market:Ng(n,t),deck:s,songs:s.splice(0,4),bill:[null,null,null],ads:no.map(()=>Array(n).fill(0)),awards:io([...tt.awards]).slice(0,3).map(a=>a.slice(0,n===2?2:3)),milestones:[null,null,null,null,null],retired:[],log:["\u91CC\u65AF\u672C\u5165\u591C\uFF0C\u9910\u5385\u5F00\u95E8\u4E86\u3002"]};return qd(o),o}function Rt(n){return n?.fame??eo[n?.id]?.start??0}function yn(n,e=!1){return tt.hire[Rt(n)]+(e?0:tt.premium[n.type])}function zd(n,e,t=!1){return!!e&&!n.band[e.type]&&Rt(e)<6&&(!e.id||!Dg(n))&&n.money>=yn(e,t)}function Fg(n,e,t){return e.track<8&&Rt(e.band[t])>=2&&Rt(e.band[t])>Rt(n.bill[t])}var wa=n=>[n%2,1+n%2],Og=n=>n.tables.length+Number(n.critic)<Xd(n),kg=(n,e)=>e&&Ca.every(t=>n.notes[t]>=ro(e.need,t)),Bg=(n,e)=>e<Xd(n)&&!n.tables.some(t=>t.table===e)&&n.criticAt!==e,so=n=>n.milestones.filter(e=>e!==null).length;function Uh(n,e,t){n.milestones[t]===null&&(n.milestones[t]=e.id,e.stars.push(t),un(n,e.id,"\u83B7\u5F97\u661F\u661F \xB7 "+(ln[t]||["\u4F5C\u66F2\u5BB6","\u540D\u5E97"][t-3])))}function Ch(n,e,t){let i=e.track;e.track=Math.min(8,e.track+t),i<5&&e.track>=5&&un(n,e.id,"\u5F00\u653E\u56DB\u4EBA\u684C"),e.track===8&&Uh(n,e,4)}function Yd(n){let e=n.ps[n.turn];e.turns++,qd(n);for(let t of["before","move","pending","from","destination","hired","benefit","applause","paidRate","wild","kept","decision"])delete n[t];n.turn=(n.turn+1)%n.ps.length,n.actor=n.turn,n.phase="place",n.turn===n.first&&(so(n)>=3?(n.over=!0,n.phase="over",n.results=ao(n)):n.round++)}function Ih(n,e){let t=[];for(let[i,r]of n.board.entries())for(let[s,o]of r.entries())o?.role==="worker"&&o.owner===e&&t.push({r:i,s,man:o});return t}function Lh(n,e,t){return Math.max(0,...e.songs.filter(Boolean).map(i=>ro(i.need,t)>n.notes[t]?6-ji(Ca.map(r=>Math.max(0,ro(i.need,r)-n.notes[r]))):0))}function Zd(n,e,t){let i=new Map;for(let r=1;r<1<<n.length;r++){let s=n.filter((o,a)=>r&1<<a).sort();s.length>=e&&s.length<=t&&i.set(s.join(""),s)}return[...i.values()]}var $d=n=>n.map(e=>Yn[e]??"\u638C\u58F0").join("\xB7");function Vd(n,e,t,i){if(t<2)for(let r of wa(t))for(let[s,o]of n.market[r].entries()){if(!zd(e,o))continue;let a=o.id?{joao:"\u6709\u8BC4\u8BBA\u5BB6\u65F6\u53EF\u591A\u79FB\u4E00\u679A\u65B9\u5757",marina:"\u4ED8\u8D39\u540E\u5F97 2 \u5143",vital:"\u5173\u5E97\u65F6\u53EF\u591A\u7528\u4E24\u4E2A\u638C\u58F0"}[o.id]:"\u83B7\u5F97 "+Zn[o.notation];i(["hire",r,s],o.name+"\u3000"+yn(o)+" \u5143",ln[r]+" \xB7 \u540D\u6C14 "+Rt(o)+" \xB7 "+a,8+Rt(o)+(o.id?2:0)+(o.id?0:Lh(e,n,o.notation)*.2))}else if(t<4)for(let r of wa(t)){let s=n.street[r];if(!Og(e))continue;let o=no.filter(c=>Bg(e,c)),a=tt.critic[e.track];if(s.critic&&!e.critic&&e.money>=a)for(let c of o)i(["critic",r,c],Aa(r)+"\u8BC4\u8BBA\u5BB6 \xB7 "+a+" \u5143","\u72EC\u5360 "+tt.tables[c]+" \u4EBA\u684C",9-c+(e.track>=6?7:0)+(e.money<a+1?-4:0));for(let c of Zd(s.people,1,4))for(let l of o.filter(h=>tt.tables[h]>=c.length))i(["seat",r,l,...c],Aa(r)+" \xB7 "+c.length+" \u4F4D\u5165\u5EA7",$d(c)+" \u2192 "+tt.tables[l]+" \u4EBA\u684C \xB7 \u5F85\u6536 "+c.length*tt.dinner[e.track]+" \u5143",c.length*2-l*.2+(e.money<4?7:0)+ro(c,0)*.42)}else if(t===4){for(let[r,s]of n.songs.entries())kg(e,s)&&i(["compose",r],s.name+"\u3000+"+s.points+" \u5206",s.need.map(o=>Zn[o]).join(" "),17);for(let r of Ca)i(["note",r],Zn[r]+"\u3000\u53D6\u97F3\u7B26","\u73B0\u6709 "+e.notes[r]+" \u679A",Lh(e,n,r)+2)}else if(t<7)for(let r of wa(t-5)){let s=n.bill[r];Fg(n,e,r)&&i(["post",r],"\u5BA3\u4F20 "+e.band[r].name,"\u5F97 "+Rt(e.band[r])+" \u5206 \xB7 \u540D\u8A89\u8F68\u524D\u8FDB 1",n.milestones[r]===null&&e.band[r].fame>=3?2:10+Rt(e.band[r])),zd(e,s,!0)&&i(["sign",r],"\u7B7E\u7EA6 "+s.name,"\u540D\u6C14 "+s.fame+" \xB7 \u652F\u4ED8 "+yn(s,!0)+" \u5143",10+s.fame)}else i(["close"],"\u5173\u5E97\u7ED3\u7B97","\u9910\u8D39 "+to(e)*tt.dinner[e.track]+" \u5143 \xB7 \u638C\u58F0 "+(to(e)+e.bar.length),e.critic||to(e)||e.bar.length?10+(e.critic?6:0)+to(e):-1)}function zg(n,e,t){let{area:i,seat:r}=n.benefit;if(r===1)t(["cash",i>=4?2:1],Th[i][0],"\u6324\u51FA\u5956\u52B1",9);else if(i<2||i>=5&&r===3){let s=i<2?r-2:0;if(e.money>=s&&e.bar.length<2)for(let o of i<2?wa(i):[1])for(let a of new Set(n.street[o].people))t(["bar",o,a,s],Aa(o)+" \xB7 "+Yn[a]+"\u5BA2\u4EBA","\u5427\u53F0 \xB7 "+(s?"\u82B1 1 \u5143":"\u514D\u8D39"),8)}else if(i===4)e.band.forEach((s,o)=>{s&&s.fame<6&&e.money>s.fame&&t(["raise",o],s.name+" \u540D\u6C14 +1","\u4ED8 "+(s.fame+1)+" \u5143",10)});else{let s=i>=5?0:r-1;if(e.money>=s)for(let o of Ca)t(["bonusNote",o,s],Zn[o]+"\u3000\u53D6\u97F3\u7B26",s?"\u652F\u4ED8 "+s+" \u5143":"\u514D\u8D39",5+Lh(e,n,o))}t(["skip"],"\u653E\u5F03\u5956\u52B1","\u4E0D\u652F\u4ED8\u8D39\u7528",-1)}function wi(n){if(n.over)return[];let e=fn(n),t=e.id,i=[],r=(s,o,a="",c=0)=>i.push({action:s,label:o,detail:a,weight:c});switch(n.phase){case"place":{let s=Ih(n,t);for(let o=0;o<=7;o++){let a=o===7?7+t:o;if(s.some(f=>f.r===a))continue;let c=[];if(Vd(n,e,a,(f,d,m,_)=>c.push(_)),!c.length)continue;let l=n.board[a][0],h=l?"\u6324\u51FA "+lt[l.owner]+(l.role==="assistant"?"\u7684\u52A9\u624B":"\u7684\u5458\u5DE5"):["\u8058\u8461\u7434\u624B\u6216\u6B4C\u624B","\u8058\u6B4C\u624B\u6216\u53E4\u7434\u624B","\u897F\u4FA7\u6216\u4E2D\u592E\u5BA2\u7FA4","\u4E2D\u592E\u6216\u4E1C\u4FA7\u5BA2\u7FA4","\u53D6\u97F3\u7B26\u6216\u5199\u8C31","\u8461\u7434\u624B\u6216\u6B4C\u624B","\u6B4C\u624B\u6216\u53E4\u7434\u624B","\u6536 "+On(n,e).due+" \u5143 \xB7 \u5206\u914D\u638C\u58F0"][o];r(["place",a],Jt(a),h,Math.max(...c)+(o<2&&!e.band.some(Boolean)?5:0))}if(!i.length)for(let o of[0,1,2,3])s.some(a=>a.r===o)||r(["place",o],Jt(o),"\u65E0\u53EF\u6267\u884C\u7684\u884C\u52A8 \xB7 \u4EC5\u8C03\u52A8\u5458\u5DE5");break}case"source":for(let{r:s,s:o,man:a}of Ih(n,t))r(["source",a.id],Jt(s)+" \xB7 "+(o?"\u6324\u51FA\u4F4D "+o:"\u884C\u52A8\u4F4D"),"\u8C03\u5F80"+Jt(n.destination),s>=7?2:o?1:0);break;case"assistant":{r(["leave",-1],"\u4E0D\u7559\u52A9\u624B","\u7A7A\u51FA\u539F\u884C\u52A8\u683C");for(let{id:s}of Eh(t)){let o=n.board.findIndex(a=>a.some(c=>c?.owner===t&&c.role==="assistant"&&c.id===s));r(["leave",s],"\u7559\u4E0B\u52A9\u624B "+(s+1),o<0?"\u4ECE\u4F9B\u5E94\u533A\u6D3E\u51FA":"\u4ECE"+Jt(o)+"\u8C03\u56DE",o<0?3:1)}break}case"decision":for(let s of n.decision.options){let o=n.decision.decision==="clear";r(["resolve",s],o?"\u64A4\u56DE "+lt[n.board[n.destination][s].owner]+"\u7684\u52A9\u624B":Th[n.destination][s-1],Jt(n.destination)+" \xB7 \u6324\u51FA\u4F4D "+s,s===1?3:1)}break;case"reward":zg(n,e,r);break;case"action":Vd(n,e,n.destination,r),(n.hired||!i.length)&&r(["end"],"\u5B8C\u6210\u672C\u6B21\u884C\u52A8",n.hired?"\u7ED3\u675F\u96C7\u7528":"\u6CA1\u6709\u53EF\u6267\u884C\u7684\u9009\u9879",0);break;case"applause":{e.band.find(o=>o?.id==="vital"&&!o.spent)&&r(["vital"],"\u4F7F\u7528 Vital \u7684\u638C\u58F0","\u4E24\u4E2A\u81EA\u9009\u989C\u8272\u7684\u638C\u58F0\uFF0C\u4EC5\u7528\u4E8E\u5347\u7EA7",1),e.band.forEach((o,a)=>{if(!o||o.fame>=6)return;let c=tt.applause[o.fame+1],l=n.applause.filter(h=>tt.fans[a].includes(h));for(let h of Zd([...l,...Array(n.wild).fill(3)],c,c))r(["clap",a,...h],o.name+"\u3000"+o.fame+" \u2192 "+(o.fame+1),$d(h),8+o.fame-ro(h,3)+(n.milestones[a]===null?6:0))}),r(["done"],"\u7ED3\u675F\u638C\u58F0","\u672A\u4F7F\u7528\u7684\u638C\u58F0\u4E0D\u4FDD\u7559");break}case"peak":r(["retire"],"\u8C22\u5E55 \xB7 +6 \u5206",e.band[n.pending].name+" \u79BB\u5F00\u9910\u5385",7),r(["retain"],"\u7559\u5728\u53F0\u4E0A","\u4FDD\u7559\u540D\u6C14 6 \u7684\u97F3\u4E50\u5BB6");break;case"renew":e.critic&&e.track<8&&e.band.some(s=>s?.id==="joao"&&!s.spent)&&r(["joao"],"\u4F7F\u7528 Jo\xE3o \u7684\u80FD\u529B","\u8BC4\u8BBA\u5BB6\u989D\u5916\u79FB\u9664 1 \u679A\u65B9\u5757",9),e.band.forEach((s,o)=>{s&&!n.kept.includes(o)&&r(["dismiss",o],"\u89E3\u8058 "+s.name,"\u4FDD\u7559\u540D\u6C14\u56DE\u5230\u5E02\u573A \xB7 +"+s.fame+" \u5206",n.milestones[o]!==null&&s.fame>=4?2:-1)}),r(["renew"],"\u5176\u4F59\u5168\u90E8\u7EED\u7EA6",e.critic?"\u8FDB\u5165\u8BC4\u8BBA\u5BB6\u5BA1\u67E5":"\u5BA2\u4EBA\u79BB\u573A",1);break;case"return":n.street.forEach((s,o)=>{s.critic||r(["return",o],Aa(o)+"\u5BA2\u7FA4","\u9001\u56DE\u8BC4\u8BBA\u5BB6")});break}return n.before&&n.actor===n.turn&&r(["undo"],"\u91CD\u65B0\u6D3E\u9063","\u9000\u56DE\u9009\u5730\u70B9",-100),i}function Rh(n,e){n.move={man:e};let t=n.board.findIndex(i=>i[0]?.role==="worker"&&i[0].id===e.id&&i[0].owner===e.owner);n.duo&&t>=0&&t<7?n.phase="assistant":Dh(n)}function Dh(n){let e=Fd(n.board,n.move.man,n.destination,n.move);if(e.decision){e.owner!==n.turn&&delete n.before,n.decision=e,n.actor=e.owner,n.phase="decision";return}n.board=e.rows,un(n,n.turn,"\u6D3E\u5458\u5DE5\u524D\u5F80"+Jt(n.destination)),e.benefit?(delete n.before,n.actor=e.benefit.owner,n.benefit=e.benefit,n.phase="reward"):(n.actor=n.turn,n.phase="action")}function On(n,e){let t=n.turn===e.id&&Array.isArray(n.applause),i=t?n.paidRate??tt.dinner[e.track]:tt.dinner[e.track],r=to(e);return{paid:t,rate:i,count:r,total:r*i,due:t?0:r*i}}function oo(n,[e,t,i,r]){let s=fn(n),o,a=[],c;switch(e){case"hire":case"sign":{let f=e==="sign",d=f?n.bill[t]:n.market[t][i],m=yn(d,f);if(o=(f?"\u7B7E\u7EA6 ":"\u96C7\u7528 ")+d.name,a.push(["\u540D\u6C14 "+Rt(d)+" \u7EA7 \xB7 \u57FA\u7840\u4EF7",-tt.hire[Rt(d)]]),f||a.push([ln[t]+" \xB7 \u5E02\u96C6\u52A0\u4EF7",-tt.premium[t]]),d.id){let _=Bd({slot:s.band.find(p=>p?.id),money:s.money},d,m);c=_.slot;let g=_.money-(s.money-m);g&&a.push(["Marina \xB7 \u4ED8\u6B3E\u540E\u8FD4\u8FD8",g])}break}case"close":{o="\u5173\u5E97\u6536\u6B3E";let{rate:f}=On(n,s);for(let{table:d,people:m}of s.tables)a.push([tt.tables[d]+" \u4EBA\u684C \xB7 "+m.length+" \u5BA2 \xD7 "+f+" \u5143",m.length*f]);s.critic&&a.push(["\u8BC4\u8BBA\u5BB6 \xB7 \u53EA\u505A\u5BA1\u67E5",0]),s.bar.length&&a.push(["\u5427\u53F0 "+s.bar.length+" \u5BA2 \xB7 \u53EA\u9F13\u638C",0]),a.length||a.push(["\u6CA1\u6709\u4ED8\u8D39\u7684\u5BA2\u4EBA",0]);break}case"critic":o="\u9080\u8BF7\u8BC4\u8BBA\u5BB6",a=[["\u9910\u5385\u540D\u8A89 "+s.track+" \xB7 \u9080\u8BF7\u8D39",-tt.critic[s.track]]];break;case"cash":o="\u6324\u51FA\u5956\u52B1",a=[[Qs[n.benefit.area]+" \xB7 \u9886\u53D6\u73B0\u91D1",t]];break;case"bar":o="\u5427\u53F0\u63A5\u5BA2",a=[["\u6324\u51FA\u4F4D \xB7 \u63A5\u5BA2\u8D39",-r]];break;case"bonusNote":o="\u8D2D\u4E70\u97F3\u7B26",a=[["\u6324\u51FA\u4F4D \xB7 "+Zn[t],-i]];break;case"raise":o="\u63D0\u5347\u540D\u6C14",a=[[s.band[t].name+" \xB7 \u5347\u81F3 "+(s.band[t].fame+1)+" \u7EA7",-(s.band[t].fame+1)]];break;default:return null}let l=ji(a.map(([,f])=>Math.max(0,-f))),h=ji(a.map(([,f])=>Math.max(0,f)));return{title:o,lines:a,spent:l,income:h,before:s.money,after:s.money-l+h,slot:c}}function Vg(n,e,t){let{slot:i,...r}=t;if(!r.spent&&!r.income&&n.event.k!=="close")return;let s=e.book??={opening:e.money,earned:0,spent:0,entries:[]};s.earned+=r.income,s.spent+=r.spent,e.money=r.after;let o={...r,round:n.round,seq:n.seq};s.entries.unshift(o),s.entries.length>36&&s.entries.pop(),n.event.receipt=o,un(n,e.id,r.title+" \xB7 "+(r.spent?"\u4ED8 "+r.spent+" \u5143 ":"")+(r.income?"\u6536 "+r.income+" \u5143 ":"")+"\u4F59 "+r.after+" \u5143")}function Gd(n,e,t,i,r){t.id?e.band[t.type]=r:(e.band[t.type]=t,e.notes[t.notation]++),un(n,e.id,(i?"\u7B7E\u7EA6 ":"\u8058\u8BF7 ")+t.name+" \xB7 \u540D\u6C14 "+Rt(t))}function Ph(n,e){n.splice(n.indexOf(e),1)}function Hd(n,e,t,i){let r=e.band[t];if(n.milestones[t]===null){Uh(n,e,t),e.points+=6,e.band[t]=null,n.retired.push(r),un(n,e.id,r.name+" \u767B\u9876 \xB7 +6 \u5206");return}n.phase="peak",n.pending=t,n.afterPeak=i?"applause":"action"}function Wd(n,e){for(let t of e.tables)n.discard.push(...t.people);n.discard.push(...e.bar),e.tables=[],e.bar=[],Yd(n)}function Gg(n,e){n.paidRate=tt.dinner[e.track],n.applause=[...e.tables.flatMap(t=>t.people),...e.bar],n.wild=0,n.kept=[],n.phase="applause"}function Qr(n,e){if(!Array.isArray(e)||n.over)return!1;let t=e[0]==="place"&&e.length===3,i=e[0]==="place"?Ih(n,n.actor).map(_=>_.man.id):[];if(t){let _=fn(n).turns>=3;if(![0,1,2].includes(e[2])||i.includes(e[2])!==_)return!1}let r=t?e.slice(0,2):e,s=wi(n).find(({action:_})=>_.length===r.length&&_.every((g,p)=>g===r[p]));if(!s)return!1;let[o,a,c,...l]=e,h=fn(n),f=h.id,d=n.history??=[];if(o==="undo")d.at(-1)?.round===n.round&&d.at(-1).id===n.turn&&d.pop();else{(!d.length||d.at(-1).round!==n.round||d.at(-1).id!==n.turn)&&d.push({round:n.round,id:n.turn,steps:[]});let _={place:(t&&h.turns>=3?"\u8C03\u52A8\u5458\u5DE5 "+(c+1):"\u6D3E\u9063")+" \u2192 "+s.label,source:"\u4ECE"+s.label+"\u8C03\u52A8\u5458\u5DE5",resolve:s.detail,seat:s.label+" \xB7 "+s.detail,note:s.label,compose:"\u5199\u8C31 \xB7 "+s.label,return:"\u8BC4\u8BBA\u5BB6\u56DE\u5230"+s.label,clap:"\u63D0\u5347\u540D\u6C14 \xB7 "+s.label,hire:"\u96C7\u7528 "+s.label,critic:"\u9080\u8BF7"+s.label+" \xB7 "+s.detail,close:"\u5173\u5E97 \xB7 "+s.detail}[o]??s.label;d.at(-1).steps.push([f,_]),d.length>400&&d.shift()}if(n.seq++,n.event={id:f,k:o,text:s.label,action:[...e]},o==="undo"){n.board=n.before.board,n.log=n.before.log,n.phase="place";for(let _ of["before","move","decision","destination"])delete n[_];return!0}if(o==="place")return n.before={board:n.board,log:[...n.log]},n.destination=a,t?Rh(n,{owner:f,id:c,role:"worker"}):h.turns<3?Rh(n,{owner:f,id:[0,1,2].find(_=>!i.includes(_)),role:"worker"}):n.phase="source",!0;if(o==="source")return Rh(n,{owner:f,id:a,role:"worker"}),!0;if(o==="leave")return a!==-1&&(n.move.leave=a),Dh(n),!0;if(o==="resolve")return n.move[n.decision.decision]=a,Dh(n),!0;delete n.before;let m=oo(n,e);if(m&&Vg(n,h,m),n.phase==="reward")return o==="bonusNote"&&h.notes[a]++,o==="bar"&&(Ph(n.street[a].people,c),h.bar.push(c)),o==="raise"&&h.band[a].fame++,un(n,f,"\u6324\u51FA \xB7 "+s.label),o==="raise"&&h.band[a].fame===6&&(Hd(n,h,a,!1),n.phase==="peak")||(n.phase="action",n.actor=n.turn),!0;switch(o){case"hire":{let _=n.market[a].splice(c,1)[0];if(Gd(n,h,_,!1,m.slot),n.hired=!0,wi(n).some(g=>g.action[0]==="hire"))return!0;break}case"sign":Gd(n,h,n.bill[a],!0,m.slot),n.bill[a]=null;break;case"post":{let _=h.band[a];n.bill[a]&&n.market[a].push(n.bill[a]),n.bill[a]=_.id?Ah(_):_,h.band[a]=null,n.ads[a][f]++,h.points+=_.fame,un(n,f,"\u5BA3\u4F20 "+_.name+" \xB7 +"+_.fame+" \u5206"),Ch(n,h,1);break}case"seat":l.forEach(_=>Ph(n.street[a].people,_)),h.tables.push({table:c,people:l}),un(n,f,"\u8FCE\u6765 "+l.length+" \u4F4D\u5BA2\u4EBA");break;case"critic":n.street[a].critic=!1,h.critic=!0,h.criticAt=c,un(n,f,"\u9080\u8BF7\u8BC4\u8BBA\u5BB6");break;case"note":h.notes[a]++,un(n,f,"\u6536\u96C6 "+Zn[a]);break;case"compose":{let _=n.songs[a];for(let g of _.need)h.notes[g]--;h.sheets.push(_),h.points+=_.points,n.songs[a]=n.deck.shift()??null,un(n,f,"\u8C31\u5199\u300A"+_.name+"\u300B \xB7 +"+_.points+" \u5206"),h.sheets.length===3&&Uh(n,h,3);break}case"close":return Gg(n,h),!0;case"vital":{let _=h.band.findIndex(p=>p?.id==="vital"),g=wh(h.band[_],{colors:["wild","wild"]});return h.band[_]=g.slot,n.wild=g.fameOnlyApplause.length,!0}case"clap":for(let _ of[c,...l])_===3?n.wild--:Ph(n.applause,_);return un(n,f,h.band[a].name+" \u540D\u6C14\u5347\u81F3 "+ ++h.band[a].fame),h.band[a].fame===6&&Hd(n,h,a,!0),!0;case"done":return n.phase="renew",!0;case"retain":case"retire":return o==="retire"?(n.retired.push(h.band[n.pending]),h.band[n.pending]=null,h.points+=6):n.afterPeak==="applause"&&n.kept.push(n.pending),n.phase=n.afterPeak,delete n.afterPeak,n.phase==="action"&&(n.actor=n.turn),!0;case"joao":{let _=h.band.findIndex(p=>p?.id==="joao"),g=wh(h.band[_],{critic:h.critic,prestigeCubes:8-h.track});return h.band[_]=g.slot,Ch(n,h,g.extraCubes),!0}case"dismiss":{let _=h.band[a];return h.points+=_.fame,n.market[a].push(_.id?Ah(_):_),h.band[a]=null,un(n,f,"\u89E3\u8058 "+_.name+" \xB7 +"+_.fame+" \u5206"),!0}case"renew":return h.critic?(Ch(n,h,2),n.phase="return"):Wd(n,h),!0;case"return":return h.critic=!1,delete h.criticAt,n.street[a].critic=!0,un(n,f,"\u8BC4\u8BBA\u5BB6\u79BB\u5E2D \xB7 \u540D\u8A89 "+h.track+"/8"),Wd(n,h),!0}return Yd(n),!0}function Hg(n,e,t){let i=n[t];if(!i)return 0;let r=n.filter(o=>o>i).length,s=n.filter(o=>o===i).length;return Math.floor(ji(e.slice(r,r+s))/s)}function ao(n){let e=n.ps.map(i=>{let r=[i.points,ji(i.band.map(Rt)),tt.starTotals[i.stars.length],ji(n.ads.map((s,o)=>Hg(s,n.awards[o],i.id))),tt.sheetTotals[Math.min(4,i.sheets.length)],Math.floor(i.money/5)];return{id:i.id,parts:r,total:ji(r)}}),t=(i,r)=>{let s=n.ps[i.id],o=n.ps[r.id];return r.total-i.total||o.stars.length-s.stars.length||o.sheets.length-s.sheets.length||o.money-s.money};return e.sort(t),e.map(i=>({...i,win:!t(i,e[0])}))}function Pa(n){return wi(n).map(t=>({...t,rank:t.weight+Math.random()*2})).sort((t,i)=>i.rank-t.rank)[0]?.action}function Ia(n){let e=n.ps.map((s,o)=>(n.first+o)%n.ps.length),t=n.over?e.length:e.indexOf(n.turn),i=so(n)>=3,r=n.over||i&&t===e.length-1?null:e[(t+1)%e.length];return{ids:e,position:t,next:r,final:i}}function jd(n){if(n.over)return"\u7EC8\u5C40\u8BA1\u5206";let e=lt[n.actor],t={place:"\u9009\u5730\u70B9",source:"\u8C03\u5458\u5DE5",assistant:"\u7559\u52A9\u624B",decision:"\u9009\u6324\u51FA\u4F4D",reward:"\u9886\u5956\u52B1",action:n.hired?"\u7EE7\u7EED\u96C7\u7528":"\u5728"+Jt(n.destination??0)+"\u9009\u62E9\u884C\u52A8",applause:"\u5206\u638C\u58F0",renew:"\u7EED\u7EA6\u6216\u89E3\u8058",peak:"\u51B3\u5B9A\u53BB\u7559",return:"\u9001\u56DE\u8BC4\u8BBA\u5BB6"}[n.phase];return e+" \xB7 "+t}function Jd(n){let{position:e,final:t,next:i}=Ia(n),r=lt[n.turn],s=n.turn!==n.actor,o=i===null?"\u7ED3\u675F\u8BA1\u5206":(i===n.first?"\u4E0B\u8F6E ":"\u4E0B\u4E00\u4F4D ")+lt[i];return'<button class="round-tab" data-do="log" aria-live="polite"><b>\u7B2C '+n.round+" \u8F6E"+(t?" \xB7 \u672B\u8F6E":"")+"\u3000"+(n.over?"\u5DF2\u7ED3\u675F":e+1+" / "+n.ps.length)+"</b><span>"+("\u2605".repeat(so(n))+"\u2606".repeat(5-so(n)))+"</span><small>"+(n.over?"\u7EC8\u5C40\u8BA1\u5206":s?r+"\u56DE\u5408 \xB7 "+jd(n):r+"\u7684\u56DE\u5408\u3000\u2192 "+o)+"</small></button>"}function Kd(n,e){let{ids:t,position:i,next:r,final:s}=Ia(n),o=["applause","renew","return"].includes(n.phase)||n.destination>=7,a=n.turn!==n.actor,c=n.over?"\u672C\u8F6E\u5DF2\u5B8C\u6210\uFF0C\u8FDB\u5165\u7EC8\u5C40\u8BA1\u5206\u3002":(a?lt[n.turn]+"\u7684\u56DE\u5408\u4E2D\uFF0C"+lt[n.actor]+"\u5148\u5904\u7406\u6324\u51FA\uFF0C\u968F\u540E\u7531"+lt[n.turn]+"\u7EE7\u7EED\u3002":jd(n)+"\u3002")+(r===null?"\u672C\u56DE\u5408\u7ED3\u675F\u540E\u8BA1\u5206\u3002":"\u4E0B\u4E00\u4F4D\u662F"+(r===n.first?"\u4E0B\u8F6E\u5148\u624B":"")+lt[r]+"\u3002"),l=t.map((d,m)=>'<li class="'+(m===i?"here":"")+'"><b>'+e(d)+"</b><span>"+(m===i?"\u672C\u56DE\u5408":m<i?"\u5DF2\u5B8C\u6210":"\u5F85\u884C\u52A8")+(d===n.actor&&!n.over?" \xB7 \u6B63\u5728\u64CD\u4F5C":"")+"</span></li>").join(""),h,f="";for(let d of[...n.history||[]].reverse())h!==d.round&&(h&&(f+="</details>"),h=d.round,f+="<details "+(h>=n.round-1?"open":"")+"><summary>\u7B2C "+h+" \u8F6E</summary>"),f+="<h4>"+e(d.id)+" \u7684\u56DE\u5408</h4>"+d.steps.map(([m,_])=>"<p>"+(m===d.id?"":"\u6324\u51FA \xB7 "+lt[m]+" \xB7 ")+hn(_)+"</p>").join("");return'<section class="turnbook"><h3>\u7B2C '+n.round+" \u8F6E"+(s?" \xB7 \u672B\u8F6E":"")+"</h3><p>"+c+"</p><ol>"+l+"</ol><p>\u6BCF\u8F6E\u6BCF\u5E97\u884C\u52A8\u4E00\u6B21\u3002\u6D3E\u51FA\u6216\u8C03\u52A8\u5458\u5DE5 \u2192 \u5904\u7406\u6324\u51FA \u2192 \u6267\u884C\u5730\u70B9\u884C\u52A8\u3002\u62FF\u5230\u7B2C\u4E09\u9897\u661F\u65F6\uFF0C\u6253\u5B8C\u672C\u8F6E\u518D\u8BA1\u5206\u3002</p>"+(o?"<p>\u5173\u5E97\u987A\u5E8F\u4E3A\u6536\u9910\u8D39 \u2192 \u5206\u638C\u58F0 \u2192 \u7EED\u7EA6\u6216\u89E3\u8058 \u2192 \u5BA1\u67E5 \u2192 \u987E\u5BA2\u79BB\u573A\u3002</p>":"")+"<h3>\u9010\u8F6E\u8BB0\u5F55</h3>"+(f?f+"</details>":"<p>\u6D3E\u51FA\u7B2C\u4E00\u540D\u5458\u5DE5\u540E\u5F00\u59CB\u8BB0\u5F55\u3002</p>")+"<details><summary>\u8FD1\u671F\u7ECF\u8425\u52A8\u6001</summary>"+n.log.map(d=>"<p>"+hn(d)+"</p>").join("")+"</details></section>"}var Pp=0,bu=1,Ip=2;var Mu=1,Lc=2,mi=3,Ui=0,pn=1,gi=2,zi=0,Sr=1,Qo=2,Su=3,Tu=4,Lp=5,rr=100,Dp=101,Up=102,Np=103,Fp=104,Op=200,kp=201,Bp=202,zp=203,sc=204,oc=205,Vp=206,Gp=207,Hp=208,Wp=209,Xp=210,qp=211,Yp=212,Zp=213,$p=214,Dc=0,Uc=1,Nc=2,Tr=3,Fc=4,Oc=5,kc=6,Bc=7,zc=0,jp=1,Jp=2,Vi=0,Kp=1,Qp=2,em=3,Vc=4,tm=5,nm=6,im=7;var Eu=300,Dr=301,Ur=302,Gc=303,Hc=304,ea=306,_s=1e3,ir=1001,ac=1002,zn=1003,rm=1004;var ta=1005;var ei=1006,Wc=1007;var cr=1008;var ai=1009,wu=1010,Au=1011,Ls=1012,Xc=1013,lr=1014,_i=1015,Ds=1016,qc=1017,Yc=1018,Us=1020,Cu=35902,Ru=35899,Pu=1021,Iu=1022,Wn=1023,xs=1026,Ns=1027,Lu=1028,Zc=1029,Du=1030,$c=1031;var jc=1033,na=33776,ia=33777,ra=33778,sa=33779,Jc=35840,Kc=35841,Qc=35842,el=35843,tl=36196,nl=37492,il=37496,rl=37808,sl=37809,ol=37810,al=37811,cl=37812,ll=37813,hl=37814,ul=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,_l=37821,xl=36492,yl=36494,vl=36495,bl=36283,Ml=36284,Sl=36285,Tl=36286;var Mo=2300,cc=2301,rc=2302,cu=2400,lu=2401,hu=2402;var sm=3200,om=3201;var El=0,am=1,Gi="",Tt="srgb",Er="srgb-linear",So="linear",yt="srgb";var Mr=7680;var uu=519,cm=512,lm=513,hm=514,Uu=515,um=516,fm=517,dm=518,pm=519,lc=35044;var Nu="300 es",Qn=2e3,To=2001;var Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qd=1234567,xo=Math.PI/180,wr=180/Math.PI;function di(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function Fu(n,e){return(n%e+e)%e}function Wg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Xg(n,e,t){return n!==e?(t-n)/(e-n):0}function yo(n,e,t){return(1-t)*n+t*e}function qg(n,e,t,i){return yo(n,e,1-Math.exp(-t*i))}function Yg(n,e=1){return e-Math.abs(Fu(n,e*2)-e)}function Zg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $g(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Jg(n,e){return n+Math.random()*(e-n)}function Kg(n){return n*(.5-Math.random())}function Qg(n){n!==void 0&&(Qd=n);let e=Qd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function e_(n){return n*xo}function t_(n){return n*wr}function n_(n){return(n&n-1)===0&&n!==0}function i_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function r_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function s_(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),m=s((i-e)/2),_=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*_,c*m,a*l);break;case"YXY":n.set(c*m,a*h,c*_,a*l);break;case"ZYZ":n.set(c*_,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ou={DEG2RAD:xo,RAD2DEG:wr,generateUUID:di,clamp:st,euclideanModulo:Fu,mapLinear:Wg,inverseLerp:Xg,lerp:yo,damp:qg,pingpong:Yg,smoothstep:Zg,smootherstep:$g,randInt:jg,randFloat:Jg,randFloatSpread:Kg,seededRandom:Qg,degToRad:e_,radToDeg:t_,isPowerOfTwo:n_,ceilPowerOfTwo:i_,floorPowerOfTwo:r_,setQuaternionFromProperEuler:s_,normalize:_t,denormalize:Kn},_e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],m=s[o+1],_=s[o+2],g=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(f!==g||c!==d||l!==m||h!==_){let p=1-a,u=c*d+l*m+h*_+f*g,v=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){let T=Math.sqrt(x),w=Math.atan2(T,u*v);p=Math.sin(p*w)/T,a=Math.sin(a*w)/T}let y=a*v;if(c=c*p+d*y,l=l*p+m*y,h=h*p+_*y,f=f*p+g*y,p===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=T,l*=T,h*=T,f*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],f=s[o],d=s[o+1],m=s[o+2],_=s[o+3];return e[t]=a*_+h*f+c*m-l*d,e[t+1]=c*_+h*d+l*f-a*m,e[t+2]=l*_+h*m+a*d-c*f,e[t+3]=h*_-a*f-c*d-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),f=a(s/2),d=c(i/2),m=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=d*h*f+l*m*_,this._y=l*m*f-d*h*_,this._z=l*h*_+d*m*f,this._w=l*h*f-d*m*_;break;case"YXZ":this._x=d*h*f+l*m*_,this._y=l*m*f-d*h*_,this._z=l*h*_-d*m*f,this._w=l*h*f+d*m*_;break;case"ZXY":this._x=d*h*f-l*m*_,this._y=l*m*f+d*h*_,this._z=l*h*_+d*m*f,this._w=l*h*f-d*m*_;break;case"ZYX":this._x=d*h*f-l*m*_,this._y=l*m*f+d*h*_,this._z=l*h*_-d*m*f,this._w=l*h*f+d*m*_;break;case"YZX":this._x=d*h*f+l*m*_,this._y=l*m*f+d*h*_,this._z=l*h*_-d*m*f,this._w=l*h*f-d*m*_;break;case"XZY":this._x=d*h*f-l*m*_,this._y=l*m*f-d*h*_,this._z=l*h*_+d*m*f,this._w=l*h*f+d*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=i+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(i>a&&i>f){let m=2*Math.sqrt(1+i-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-i-f);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ep.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+c*l+o*f-a*h,this.y=i+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Nh.copy(this).projectOnVector(e),this.sub(Nh)}reflect(e){return this.sub(Nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nh=new U,ep=new Fi,Qe=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],m=i[5],_=i[8],g=r[0],p=r[3],u=r[6],v=r[1],x=r[4],y=r[7],T=r[2],w=r[5],R=r[8];return s[0]=o*g+a*v+c*T,s[3]=o*p+a*x+c*w,s[6]=o*u+a*y+c*R,s[1]=l*g+h*v+f*T,s[4]=l*p+h*x+f*w,s[7]=l*u+h*y+f*R,s[2]=d*g+m*v+_*T,s[5]=d*p+m*x+_*w,s[8]=d*u+m*y+_*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,d=a*c-h*s,m=l*s-o*c,_=t*f+i*d+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return e[0]=f*g,e[1]=(r*l-h*i)*g,e[2]=(a*i-r*o)*g,e[3]=d*g,e[4]=(h*t-r*c)*g,e[5]=(r*s-a*t)*g,e[6]=m*g,e[7]=(i*c-l*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fh.makeScale(e,t)),this}rotate(e){return this.premultiply(Fh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fh=new Qe;function ku(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Eo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mm(){let n=Eo("canvas");return n.style.display="block",n}var tp={};function ys(n){n in tp||(tp[n]=!0,console.warn(n))}function gm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var np=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ip=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function o_(){let n={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===yt&&(r.r=Di(r.r),r.g=Di(r.g),r.b=Di(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gi?So:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Er]:{primaries:e,whitePoint:i,transfer:So,toXYZ:np,fromXYZ:ip,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:np,fromXYZ:ip,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),n}var ht=o_();function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var es,hc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{es===void 0&&(es=Eo("canvas")),es.width=e.width,es.height=e.height;let r=es.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=es}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Eo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Di(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},a_=0,vs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Oh(r[o].image)):s.push(Oh(r[o]))}else s=Oh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Oh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var c_=0,kh=new U,vn=class n extends Ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ir,r=ir,s=ei,o=cr,a=Wn,c=ai,l=n.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=di(),this.name="",this.source=new vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kh).x}get height(){return this.source.getSize(kh).y}get depth(){return this.source.getSize(kh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _s:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _s:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Eu;vn.DEFAULT_ANISOTROPY=1;var xt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],m=c[5],_=c[9],g=c[2],p=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(m+1)/2,T=(u+1)/2,w=(h+d)/4,R=(f+g)/4,A=(_+p)/4;return x>y&&x>T?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=R/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=A/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=R/s,r=A/s),this.set(i,r,s,t),this}let v=Math.sqrt((p-_)*(p-_)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(p-_)/v,this.y=(f-g)/v,this.z=(d-h)/v,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uc=class extends Ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new vn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new vs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends uc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wo=class extends vn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fc=class extends vn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sr=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(s,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),La.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(e.matrixWorld),this.union(La)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),Da.subVectors(this.max,co),ts.subVectors(e.a,co),ns.subVectors(e.b,co),is.subVectors(e.c,co),Ji.subVectors(ns,ts),Ki.subVectors(is,ns),xr.subVectors(ts,is);let t=[0,-Ji.z,Ji.y,0,-Ki.z,Ki.y,0,-xr.z,xr.y,Ji.z,0,-Ji.x,Ki.z,0,-Ki.x,xr.z,0,-xr.x,-Ji.y,Ji.x,0,-Ki.y,Ki.x,0,-xr.y,xr.x,0];return!Bh(t,ts,ns,is,Da)||(t=[1,0,0,0,1,0,0,0,1],!Bh(t,ts,ns,is,Da))?!1:(Ua.crossVectors(Ji,Ki),t=[Ua.x,Ua.y,Ua.z],Bh(t,ts,ns,is,Da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new U,new U,new U,new U,new U,new U,new U,new U],$n=new U,La=new sr,ts=new U,ns=new U,is=new U,Ji=new U,Ki=new U,xr=new U,co=new U,Da=new U,Ua=new U,yr=new U;function Bh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){yr.fromArray(n,s);let a=r.x*Math.abs(yr.x)+r.y*Math.abs(yr.y)+r.z*Math.abs(yr.z),c=e.dot(yr),l=t.dot(yr),h=i.dot(yr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var l_=new sr,lo=new U,zh=new U,Ar=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):l_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(lo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(zh)),this.expandByPoint(lo.copy(e.center).sub(zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ci=new U,Vh=new U,Na=new U,Qi=new U,Gh=new U,Fa=new U,Hh=new U,bs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Vh.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),Qi.copy(this.origin).sub(Vh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Na),a=Qi.dot(this.direction),c=-Qi.dot(Na),l=Qi.lengthSq(),h=Math.abs(1-o*o),f,d,m,_;if(h>0)if(f=o*c-a,d=o*a-c,_=s*h,f>=0)if(d>=-_)if(d<=_){let g=1/h;f*=g,d*=g,m=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;else d<=-_?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),m=-f*f+d*(d+2*c)+l):d<=_?(f=0,d=Math.min(Math.max(-s,-c),s),m=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),m=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Vh).addScaledVector(Na,d),m}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let i=Ci.dot(this.direction),r=Ci.dot(Ci)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,r,s){Gh.subVectors(t,e),Fa.subVectors(i,e),Hh.crossVectors(Gh,Fa);let o=this.direction.dot(Hh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qi.subVectors(this.origin,e);let c=a*this.direction.dot(Fa.crossVectors(Qi,Fa));if(c<0)return null;let l=a*this.direction.dot(Gh.cross(Qi));if(l<0||c+l>o)return null;let h=-a*Qi.dot(Hh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class n{constructor(e,t,i,r,s,o,a,c,l,h,f,d,m,_,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,f,d,m,_,g,p)}set(e,t,i,r,s,o,a,c,l,h,f,d,m,_,g,p){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=m,u[7]=_,u[11]=g,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/rs.setFromMatrixColumn(e,0).length(),s=1/rs.setFromMatrixColumn(e,1).length(),o=1/rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*h,m=o*f,_=a*h,g=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=m+_*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=_+m*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,m=c*f,_=l*h,g=l*f;t[0]=d+g*a,t[4]=_*a-m,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=m*a-_,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,m=c*f,_=l*h,g=l*f;t[0]=d-g*a,t[4]=-o*f,t[8]=_+m*a,t[1]=m+_*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,m=o*f,_=a*h,g=a*f;t[0]=c*h,t[4]=_*l-m,t[8]=d*l+g,t[1]=c*f,t[5]=g*l+d,t[9]=m*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,m=o*l,_=a*c,g=a*l;t[0]=c*h,t[4]=g-d*f,t[8]=_*f+m,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=m*f+_,t[10]=d-g*f}else if(e.order==="XZY"){let d=o*c,m=o*l,_=a*c,g=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+g,t[5]=o*h,t[9]=m*f-_,t[2]=_*f-m,t[6]=a*h,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(h_,e,u_)}lookAt(e,t,i){let r=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),er.crossVectors(i,En),er.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),er.crossVectors(i,En)),er.normalize(),Oa.crossVectors(En,er),r[0]=er.x,r[4]=Oa.x,r[8]=En.x,r[1]=er.y,r[5]=Oa.y,r[9]=En.y,r[2]=er.z,r[6]=Oa.z,r[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],m=i[13],_=i[2],g=i[6],p=i[10],u=i[14],v=i[3],x=i[7],y=i[11],T=i[15],w=r[0],R=r[4],A=r[8],M=r[12],b=r[1],P=r[5],N=r[9],B=r[13],G=r[2],L=r[6],D=r[10],V=r[14],F=r[3],ee=r[7],ae=r[11],me=r[15];return s[0]=o*w+a*b+c*G+l*F,s[4]=o*R+a*P+c*L+l*ee,s[8]=o*A+a*N+c*D+l*ae,s[12]=o*M+a*B+c*V+l*me,s[1]=h*w+f*b+d*G+m*F,s[5]=h*R+f*P+d*L+m*ee,s[9]=h*A+f*N+d*D+m*ae,s[13]=h*M+f*B+d*V+m*me,s[2]=_*w+g*b+p*G+u*F,s[6]=_*R+g*P+p*L+u*ee,s[10]=_*A+g*N+p*D+u*ae,s[14]=_*M+g*B+p*V+u*me,s[3]=v*w+x*b+y*G+T*F,s[7]=v*R+x*P+y*L+T*ee,s[11]=v*A+x*N+y*D+T*ae,s[15]=v*M+x*B+y*V+T*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],m=e[14],_=e[3],g=e[7],p=e[11],u=e[15];return _*(+s*c*f-r*l*f-s*a*d+i*l*d+r*a*m-i*c*m)+g*(+t*c*m-t*l*d+s*o*d-r*o*m+r*l*h-s*c*h)+p*(+t*l*f-t*a*m-s*o*f+i*o*m+s*a*h-i*l*h)+u*(-r*a*h-t*c*f+t*a*d+r*o*f-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],m=e[11],_=e[12],g=e[13],p=e[14],u=e[15],v=f*p*l-g*d*l+g*c*m-a*p*m-f*c*u+a*d*u,x=_*d*l-h*p*l-_*c*m+o*p*m+h*c*u-o*d*u,y=h*g*l-_*f*l+_*a*m-o*g*m-h*a*u+o*f*u,T=_*f*c-h*g*c-_*a*d+o*g*d+h*a*p-o*f*p,w=t*v+i*x+r*y+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=v*R,e[1]=(g*d*s-f*p*s-g*r*m+i*p*m+f*r*u-i*d*u)*R,e[2]=(a*p*s-g*c*s+g*r*l-i*p*l-a*r*u+i*c*u)*R,e[3]=(f*c*s-a*d*s-f*r*l+i*d*l+a*r*m-i*c*m)*R,e[4]=x*R,e[5]=(h*p*s-_*d*s+_*r*m-t*p*m-h*r*u+t*d*u)*R,e[6]=(_*c*s-o*p*s-_*r*l+t*p*l+o*r*u-t*c*u)*R,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*m+t*c*m)*R,e[8]=y*R,e[9]=(_*f*s-h*g*s-_*i*m+t*g*m+h*i*u-t*f*u)*R,e[10]=(o*g*s-_*a*s+_*i*l-t*g*l-o*i*u+t*a*u)*R,e[11]=(h*a*s-o*f*s-h*i*l+t*f*l+o*i*m-t*a*m)*R,e[12]=T*R,e[13]=(h*g*r-_*f*r+_*i*d-t*g*d-h*i*p+t*f*p)*R,e[14]=(_*a*r-o*g*r-_*i*c+t*g*c+o*i*p-t*a*p)*R,e[15]=(o*f*r-h*a*r+h*i*c-t*f*c-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,f=a+a,d=s*l,m=s*h,_=s*f,g=o*h,p=o*f,u=a*f,v=c*l,x=c*h,y=c*f,T=i.x,w=i.y,R=i.z;return r[0]=(1-(g+u))*T,r[1]=(m+y)*T,r[2]=(_-x)*T,r[3]=0,r[4]=(m-y)*w,r[5]=(1-(d+u))*w,r[6]=(p+v)*w,r[7]=0,r[8]=(_+x)*R,r[9]=(p-v)*R,r[10]=(1-(d+g))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=rs.set(r[0],r[1],r[2]).length(),o=rs.set(r[4],r[5],r[6]).length(),a=rs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],jn.copy(this);let l=1/s,h=1/o,f=1/a;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,t.setFromRotationMatrix(jn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Qn,c=!1){let l=this.elements,h=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),m=(i+r)/(i-r),_,g;if(c)_=s/(o-s),g=o*s/(o-s);else if(a===Qn)_=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===To)_=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Qn,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),m=-(i+r)/(i-r),_,g;if(c)_=1/(o-s),g=o/(o-s);else if(a===Qn)_=-2/(o-s),g=-(o+s)/(o-s);else if(a===To)_=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},rs=new U,jn=new Et,h_=new U(0,0,0),u_=new U(1,1,1),er=new U,Oa=new U,En=new U,rp=new Et,sp=new Fi,Vn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return rp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sp.setFromEuler(this),this.setFromQuaternion(sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},f_=0,op=new U,ss=new Fi,Ri=new Et,ka=new U,ho=new U,d_=new U,p_=new Fi,ap=new U(1,0,0),cp=new U(0,1,0),lp=new U(0,0,1),hp={type:"added"},m_={type:"removed"},os={type:"childadded",child:null},Wh={type:"childremoved",child:null},kt=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new Vn,i=new Fi,r=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new Qe}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(ap,e)}rotateY(e){return this.rotateOnAxis(cp,e)}rotateZ(e){return this.rotateOnAxis(lp,e)}translateOnAxis(e,t){return op.copy(e).applyQuaternion(this.quaternion),this.position.add(op.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ap,e)}translateY(e){return this.translateOnAxis(cp,e)}translateZ(e){return this.translateOnAxis(lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ka.copy(e):ka.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(ho,ka,this.up):Ri.lookAt(ka,ho,this.up),this.quaternion.setFromRotationMatrix(Ri),r&&(Ri.extractRotation(r.matrixWorld),ss.setFromRotationMatrix(Ri),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hp),os.child=e,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(m_),Wh.child=e,this.dispatchEvent(Wh),Wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hp),os.child=e,this.dispatchEvent(os),os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,d_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,p_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};kt.DEFAULT_UP=new U(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new U,Pi=new U,Xh=new U,Ii=new U,as=new U,cs=new U,up=new U,qh=new U,Yh=new U,Zh=new U,$h=new xt,jh=new xt,Jh=new xt,Li=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Jn.subVectors(e,t),r.cross(Jn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Jn.subVectors(r,t),Pi.subVectors(i,t),Xh.subVectors(e,t);let o=Jn.dot(Jn),a=Jn.dot(Pi),c=Jn.dot(Xh),l=Pi.dot(Pi),h=Pi.dot(Xh),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,m=(l*c-a*h)*d,_=(o*h-a*c)*d;return s.set(1-m-_,_,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ii.x),c.addScaledVector(o,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return $h.setScalar(0),jh.setScalar(0),Jh.setScalar(0),$h.fromBufferAttribute(e,t),jh.fromBufferAttribute(e,i),Jh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector($h,s.x),o.addScaledVector(jh,s.y),o.addScaledVector(Jh,s.z),o}static isFrontFacing(e,t,i,r){return Jn.subVectors(i,t),Pi.subVectors(e,t),Jn.cross(Pi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Jn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;as.subVectors(r,i),cs.subVectors(s,i),qh.subVectors(e,i);let c=as.dot(qh),l=cs.dot(qh);if(c<=0&&l<=0)return t.copy(i);Yh.subVectors(e,r);let h=as.dot(Yh),f=cs.dot(Yh);if(h>=0&&f<=h)return t.copy(r);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(as,o);Zh.subVectors(e,s);let m=as.dot(Zh),_=cs.dot(Zh);if(_>=0&&m<=_)return t.copy(s);let g=m*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(i).addScaledVector(cs,a);let p=h*_-m*f;if(p<=0&&f-h>=0&&m-_>=0)return up.subVectors(s,r),a=(f-h)/(f-h+(m-_)),t.copy(r).addScaledVector(up,a);let u=1/(p+g+d);return o=g*u,a=d*u,t.copy(i).addScaledVector(as,o).addScaledVector(cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},tr={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Kh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=Fu(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Kh(o,s,e+1/3),this.g=Kh(o,s,e),this.b=Kh(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Tt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let i=_m[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return ht.workingToColorSpace(en.copy(this),e),Math.round(st(en.r*255,0,255))*65536+Math.round(st(en.g*255,0,255))*256+Math.round(st(en.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(en.copy(this),t);let i=en.r,r=en.g,s=en.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Tt){ht.workingToColorSpace(en.copy(this),e);let t=en.r,i=en.g,r=en.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(tr),this.setHSL(tr.h+e,tr.s+t,tr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(tr),e.getHSL(Ba);let i=yo(tr.h,Ba.h,t),r=yo(tr.s,Ba.s,t),s=yo(tr.l,Ba.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new je;je.NAMES=_m;var g_=0,ti=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Sr,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=oc,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mr,this.stencilZFail=Mr,this.stencilZPass=Mr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sc&&(i.blendSrc=this.blendSrc),this.blendDst!==oc&&(i.blendDst=this.blendDst),this.blendEquation!==rr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Mr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Mr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Bt=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new U,za=new _e,__=0,$t=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:__++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=lc,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),r=_t(r,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lc&&(e.usage=this.usage),e}};var Ao=class extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Co=class extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bt=class extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}},x_=0,kn=new Et,Qh=new kt,ls=new U,wn=new sr,uo=new sr,Yt=new U,zt=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ku(e)?Co:Ao)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return Qh.lookAt(e),Qh.updateMatrix(),this.applyMatrix4(Qh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(wn.min,uo.min),wn.expandByPoint(Yt),Yt.addVectors(wn.max,uo.max),wn.expandByPoint(Yt)):(wn.expandByPoint(uo.min),wn.expandByPoint(uo.max))}wn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Yt.fromBufferAttribute(a,l),c&&(ls.fromBufferAttribute(e,l),Yt.add(ls)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new U,c[A]=new U;let l=new U,h=new U,f=new U,d=new _e,m=new _e,_=new _e,g=new U,p=new U;function u(A,M,b){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,b),d.fromBufferAttribute(s,A),m.fromBufferAttribute(s,M),_.fromBufferAttribute(s,b),h.sub(l),f.sub(l),m.sub(d),_.sub(d);let P=1/(m.x*_.y-_.x*m.y);isFinite(P)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(P),p.copy(f).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(P),a[A].add(g),a[M].add(g),a[b].add(g),c[A].add(p),c[M].add(p),c[b].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,M=v.length;A<M;++A){let b=v[A],P=b.start,N=b.count;for(let B=P,G=P+N;B<G;B+=3)u(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new U,y=new U,T=new U,w=new U;function R(A){T.fromBufferAttribute(r,A),w.copy(T);let M=a[A];x.copy(M),x.sub(T.multiplyScalar(T.dot(M))).normalize(),y.crossVectors(w,M);let P=y.dot(c[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,P)}for(let A=0,M=v.length;A<M;++A){let b=v[A],P=b.start,N=b.count;for(let B=P,G=P+N;B<G;B+=3)R(e.getX(B+0)),R(e.getX(B+1)),R(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let r=new U,s=new U,o=new U,a=new U,c=new U,l=new U,h=new U,f=new U;if(e)for(let d=0,m=e.count;d<m;d+=3){let _=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),m=0,_=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?m=c[g]*a.data.stride+a.offset:m=c[g]*h;for(let u=0;u<h;u++)d[_++]=l[m++]}return new $t(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],m=e(d,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let m=l[f];h.push(m.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],f=s[l];for(let d=0,m=f.length;d<m;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fp=new Et,vr=new bs,Va=new Ar,dp=new U,Ga=new U,Ha=new U,Wa=new U,eu=new U,Xa=new U,pp=new U,qa=new U,ft=class extends kt{constructor(e=new zt,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Xa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(eu.fromBufferAttribute(f,e),o?Xa.addScaledVector(eu,h):Xa.addScaledVector(eu.sub(t),h))}t.add(Xa)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(s),vr.copy(e.ray).recast(e.near),!(Va.containsPoint(vr.origin)===!1&&(vr.intersectSphere(Va,dp)===null||vr.origin.distanceToSquared(dp)>(e.far-e.near)**2))&&(fp.copy(s).invert(),vr.copy(e.ray).applyMatrix4(fp),!(i.boundingBox!==null&&vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let p=d[_],u=o[p.materialIndex],v=Math.max(p.start,m.start),x=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,T=x;y<T;y+=3){let w=a.getX(y),R=a.getX(y+1),A=a.getX(y+2);r=Ya(this,u,e,i,l,h,f,w,R,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let _=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let p=_,u=g;p<u;p+=3){let v=a.getX(p),x=a.getX(p+1),y=a.getX(p+2);r=Ya(this,o,e,i,l,h,f,v,x,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){let p=d[_],u=o[p.materialIndex],v=Math.max(p.start,m.start),x=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let y=v,T=x;y<T;y+=3){let w=y,R=y+1,A=y+2;r=Ya(this,u,e,i,l,h,f,w,R,A),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let _=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let p=_,u=g;p<u;p+=3){let v=p,x=p+1,y=p+2;r=Ya(this,o,e,i,l,h,f,v,x,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function y_(n,e,t,i,r,s,o,a){let c;if(e.side===pn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ui,a),c===null)return null;qa.copy(a),qa.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(qa);return l<t.near||l>t.far?null:{distance:l,point:qa.clone(),object:n}}function Ya(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Ga),n.getVertexPosition(c,Ha),n.getVertexPosition(l,Wa);let h=y_(n,e,t,i,Ga,Ha,Wa,pp);if(h){let f=new U;Li.getBarycoord(pp,Ga,Ha,Wa,f),r&&(h.uv=Li.getInterpolatedAttribute(r,a,c,l,f,new _e)),s&&(h.uv1=Li.getInterpolatedAttribute(s,a,c,l,f,new _e)),o&&(h.normal=Li.getInterpolatedAttribute(o,a,c,l,f,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};Li.getNormal(Ga,Ha,Wa,d.normal),h.face=d,h.barycoord=f}return h}var Gn=class n extends zt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,m=0;_("z","y","x",-1,-1,i,t,e,o,s,0),_("z","y","x",1,-1,i,t,-e,o,s,1),_("x","z","y",1,1,e,i,t,r,o,2),_("x","z","y",1,-1,e,i,-t,r,o,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(f,2));function _(g,p,u,v,x,y,T,w,R,A,M){let b=y/R,P=T/A,N=y/2,B=T/2,G=w/2,L=R+1,D=A+1,V=0,F=0,ee=new U;for(let ae=0;ae<D;ae++){let me=ae*P-B;for(let Ce=0;Ce<L;Ce++){let Ie=Ce*b-N;ee[g]=Ie*v,ee[p]=me*x,ee[u]=G,l.push(ee.x,ee.y,ee.z),ee[g]=0,ee[p]=0,ee[u]=w>0?1:-1,h.push(ee.x,ee.y,ee.z),f.push(Ce/R),f.push(1-ae/A),V+=1}}for(let ae=0;ae<A;ae++)for(let me=0;me<R;me++){let Ce=d+me+L*ae,Ie=d+me+L*(ae+1),nt=d+(me+1)+L*(ae+1),te=d+(me+1)+L*ae;c.push(Ce,Ie,te),c.push(Ie,nt,te),F+=6}a.addGroup(m,F,M),m+=F,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Nr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=Nr(n[t]);for(let r in i)e[r]=i[r]}return e}function v_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var xm={clone:Nr,merge:nn},b_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=b_,this.fragmentShader=M_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=v_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ro=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},nr=new U,mp=new _e,gp=new _e,Zt=class extends Ro{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,t){return this.getViewBounds(e,mp,gp),t.subVectors(gp,mp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=-90,us=1,dc=class extends kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zt(hs,us,e,t);r.layers=this.layers,this.add(r);let s=new Zt(hs,us,e,t);s.layers=this.layers,this.add(s);let o=new Zt(hs,us,e,t);o.layers=this.layers,this.add(o);let a=new Zt(hs,us,e,t);a.layers=this.layers,this.add(a);let c=new Zt(hs,us,e,t);c.layers=this.layers,this.add(c);let l=new Zt(hs,us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===To)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,d,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Po=class extends vn{constructor(e=[],t=Dr,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pc=class extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Po(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gn(5,5,5),s=new An({name:"CubemapFromEquirect",uniforms:Nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:zi});s.uniforms.tEquirect.value=t;let o=new ft(r,s),a=t.minFilter;return t.minFilter===cr&&(t.minFilter=ei),new dc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Ht=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},S_={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let p=t.getJointPose(g,i),u=this._getHandJoint(l,g);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),m=.02,_=.005;l.inputState.pinching&&d>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(S_)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ht;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ni=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Io=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lc,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new U,Ts=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),r=_t(r,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Es=class extends ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fs,fo=new U,ds=new U,ps=new U,ms=new _e,po=new _e,ym=new Et,Za=new U,mo=new U,$a=new U,_p=new _e,tu=new _e,xp=new _e,Lo=class extends kt{constructor(e=new Es){if(super(),this.isSprite=!0,this.type="Sprite",fs===void 0){fs=new zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Io(t,5);fs.setIndex([0,1,2,0,2,3]),fs.setAttribute("position",new Ts(i,3,0,!1)),fs.setAttribute("uv",new Ts(i,2,3,!1))}this.geometry=fs,this.material=e,this.center=new _e(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ds.setFromMatrixScale(this.matrixWorld),ym.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ds.multiplyScalar(-ps.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;ja(Za.set(-.5,-.5,0),ps,o,ds,r,s),ja(mo.set(.5,-.5,0),ps,o,ds,r,s),ja($a.set(.5,.5,0),ps,o,ds,r,s),_p.set(0,0),tu.set(1,0),xp.set(1,1);let a=e.ray.intersectTriangle(Za,mo,$a,!1,fo);if(a===null&&(ja(mo.set(-.5,.5,0),ps,o,ds,r,s),tu.set(0,1),a=e.ray.intersectTriangle(Za,$a,mo,!1,fo),a===null))return;let c=e.ray.origin.distanceTo(fo);c<e.near||c>e.far||t.push({distance:c,point:fo.clone(),uv:Li.getInterpolation(fo,Za,mo,$a,_p,tu,xp,new _e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ja(n,e,t,i,r,s){ms.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(po.x=s*ms.x-r*ms.y,po.y=r*ms.x+s*ms.y):po.copy(ms),n.copy(e),n.x+=po.x,n.y+=po.y,n.applyMatrix4(ym)}var nu=new U,T_=new U,E_=new Qe,Bn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=nu.subVectors(i,t).cross(T_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(nu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||E_.getNormalMatrix(e),r=this.coplanarPoint(nu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},br=new Ar,w_=new _e(.5,.5),Ja=new U,ws=class{constructor(e=new Bn,t=new Bn,i=new Bn,r=new Bn,s=new Bn,o=new Bn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],d=s[6],m=s[7],_=s[8],g=s[9],p=s[10],u=s[11],v=s[12],x=s[13],y=s[14],T=s[15];if(r[0].setComponents(l-o,m-h,u-_,T-v).normalize(),r[1].setComponents(l+o,m+h,u+_,T+v).normalize(),r[2].setComponents(l+a,m+f,u+g,T+x).normalize(),r[3].setComponents(l-a,m-f,u-g,T-x).normalize(),i)r[4].setComponents(c,d,p,y).normalize(),r[5].setComponents(l-c,m-d,u-p,T-y).normalize();else if(r[4].setComponents(l-c,m-d,u-p,T-y).normalize(),t===Qn)r[5].setComponents(l+c,m+d,u+p,T+y).normalize();else if(t===To)r[5].setComponents(c,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=w_.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ja.x=r.normal.x>0?e.max.x:e.min.x,Ja.y=r.normal.y>0?e.max.y:e.min.y,Ja.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var As=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yp=new Et,fu=new bs,Ka=new Ar,Qa=new U,Do=class extends kt{constructor(e=new zt,t=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ka.copy(i.boundingSphere),Ka.applyMatrix4(r),Ka.radius+=s,e.ray.intersectsSphere(Ka)===!1)return;yp.copy(r).invert(),fu.copy(e.ray).applyMatrix4(yp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,f=i.attributes.position;if(l!==null){let d=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let _=d,g=m;_<g;_++){let p=l.getX(_);Qa.fromBufferAttribute(f,p),vp(Qa,p,c,r,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=d,g=m;_<g;_++)Qa.fromBufferAttribute(f,_),vp(Qa,_,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function vp(n,e,t,i,r,s,o){let a=fu.distanceSqToPoint(n);if(a<t){let c=new U;fu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var tn=class extends vn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Uo=class extends vn{constructor(e,t,i=lr,r,s,o,a=zn,c=zn,l,h=xs,f=1){if(h!==xs&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},No=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ii=class n extends zt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],m=[],_=0,g=[],p=i/2,u=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(m,2));function v(){let y=new U,T=new U,w=0,R=(t-e)/i;for(let A=0;A<=s;A++){let M=[],b=A/s,P=b*(t-e)+e;for(let N=0;N<=r;N++){let B=N/r,G=B*c+a,L=Math.sin(G),D=Math.cos(G);T.x=P*L,T.y=-b*i+p,T.z=P*D,f.push(T.x,T.y,T.z),y.set(L,R,D).normalize(),d.push(y.x,y.y,y.z),m.push(B,1-b),M.push(_++)}g.push(M)}for(let A=0;A<r;A++)for(let M=0;M<s;M++){let b=g[M][A],P=g[M+1][A],N=g[M+1][A+1],B=g[M][A+1];(e>0||M!==0)&&(h.push(b,P,B),w+=3),(t>0||M!==s-1)&&(h.push(P,N,B),w+=3)}l.addGroup(u,w,0),u+=w}function x(y){let T=_,w=new _e,R=new U,A=0,M=y===!0?e:t,b=y===!0?1:-1;for(let N=1;N<=r;N++)f.push(0,p*b,0),d.push(0,b,0),m.push(.5,.5),_++;let P=_;for(let N=0;N<=r;N++){let G=N/r*c+a,L=Math.cos(G),D=Math.sin(G);R.x=M*D,R.y=p*b,R.z=M*L,f.push(R.x,R.y,R.z),d.push(0,b,0),w.x=L*.5+.5,w.y=D*.5*b+.5,m.push(w.x,w.y),_++}for(let N=0;N<r;N++){let B=T+N,G=P+N;y===!0?h.push(G,G+1,B):h.push(G+1,G,B),A+=3}l.addGroup(u,A,y===!0?1:2),u+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cs=class n extends ii{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,m=(o-h)/d;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new _e:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,r=[],s=[],o=[],a=new U,c=new Et;for(let m=0;m<=e;m++){let _=m/e;r[m]=this.getTangentAt(_,new U)}s[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(st(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,_))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(st(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let _=1;_<=e;_++)s[_].applyMatrix4(c.makeRotationAxis(r[_],m*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Rs=class extends Cn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new _e){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,m=l-this.aY;c=d*h-m*f+this.aX,l=d*f+m*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mc=class extends Rs{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zu(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,m*=h,r(o,a,d,m)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var ec=new U,iu=new zu,ru=new zu,su=new zu,Ps=class extends Cn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new U){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(ec.subVectors(r[0],r[1]).add(r[0]),l=ec);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(ec.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ec),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(d),m),p=Math.pow(d.distanceToSquared(h),m);g<1e-4&&(g=1),_<1e-4&&(_=g),p<1e-4&&(p=g),iu.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,_,g,p),ru.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,_,g,p),su.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,_,g,p)}else this.curveType==="catmullrom"&&(iu.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),ru.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),su.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(iu.calc(c),ru.calc(c),su.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bp(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function A_(n,e){let t=1-n;return t*t*e}function C_(n,e){return 2*(1-n)*n*e}function R_(n,e){return n*n*e}function vo(n,e,t,i){return A_(n,e)+C_(n,t)+R_(n,i)}function P_(n,e){let t=1-n;return t*t*t*e}function I_(n,e){let t=1-n;return 3*t*t*n*e}function L_(n,e){return 3*(1-n)*n*n*e}function D_(n,e){return n*n*n*e}function bo(n,e,t,i,r){return P_(n,e)+I_(n,t)+L_(n,i)+D_(n,r)}var Fo=class extends Cn{constructor(e=new _e,t=new _e,i=new _e,r=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new _e){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(bo(e,r.x,s.x,o.x,a.x),bo(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gc=class extends Cn{constructor(e=new U,t=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new U){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(bo(e,r.x,s.x,o.x,a.x),bo(e,r.y,s.y,o.y,a.y),bo(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oo=class extends Cn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends Cn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Cn{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(vo(e,r.x,s.x,o.x),vo(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends Cn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(vo(e,r.x,s.x,o.x),vo(e,r.y,s.y,o.y),vo(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(bp(a,c.x,l.x,h.x,f.x),bp(a,c.y,l.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new _e().fromArray(r))}return this}},xc=Object.freeze({__proto__:null,ArcCurve:mc,CatmullRomCurve3:Ps,CubicBezierCurve:Fo,CubicBezierCurve3:gc,EllipseCurve:Rs,LineCurve:Oo,LineCurve3:_c,QuadraticBezierCurve:ko,QuadraticBezierCurve3:Bo,SplineCurve:zo}),yc=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new xc[r.type]().fromJSON(r))}return this}},Vo=class extends yc{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Oo(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new ko(this.currentPoint.clone(),new _e(e,t),new _e(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Fo(this.currentPoint.clone(),new _e(e,t),new _e(i,r),new _e(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new zo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Rs(e,t,i,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Oi=class extends Vo{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Vo().fromJSON(r))}return this}};function U_(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=vm(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=B_(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=t;d<r;d+=t){let m=n[d],_=n[d+1];m<a&&(a=m),_<c&&(c=_),m>h&&(h=m),_>f&&(f=_)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Go(s,o,t,a,c,l,0),o}function vm(n,e,t,i,r){let s;if(r===j_(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Mp(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Mp(o/i|0,n[o],n[o+1],s);return s&&Is(s,s.next)&&(Wo(s),s=s.next),s}function Cr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Is(t,t.next)||Dt(t.prev,t,t.next)===0)){if(Wo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Go(n,e,t,i,r,s,o){if(!n)return;!o&&s&&W_(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?F_(n,i,r,s):N_(n)){e.push(c.i,n.i,l.i),Wo(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=O_(Cr(n),e),Go(n,e,t,i,r,s,2)):o===2&&k_(n,e,t,i,r,s):Go(Cr(n),e,t,i,r,s,1);break}}}function N_(n){let e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(r,s,o),f=Math.min(a,c,l),d=Math.max(r,s,o),m=Math.max(a,c,l),_=i.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=f&&_.y<=m&&_o(r,a,s,c,o,l,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function F_(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Dt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,f=s.y,d=o.y,m=Math.min(a,c,l),_=Math.min(h,f,d),g=Math.max(a,c,l),p=Math.max(h,f,d),u=du(m,_,e,t,i),v=du(g,p,e,t,i),x=n.prevZ,y=n.nextZ;for(;x&&x.z>=u&&y&&y.z<=v;){if(x.x>=m&&x.x<=g&&x.y>=_&&x.y<=p&&x!==r&&x!==o&&_o(a,h,c,f,l,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=m&&y.x<=g&&y.y>=_&&y.y<=p&&y!==r&&y!==o&&_o(a,h,c,f,l,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=u;){if(x.x>=m&&x.x<=g&&x.y>=_&&x.y<=p&&x!==r&&x!==o&&_o(a,h,c,f,l,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=v;){if(y.x>=m&&y.x<=g&&y.y>=_&&y.y<=p&&y!==r&&y!==o&&_o(a,h,c,f,l,d,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function O_(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Is(i,r)&&Mm(i,t,t.next,r)&&Ho(i,r)&&Ho(r,i)&&(e.push(i.i,t.i,r.i),Wo(t),Wo(t.next),t=n=r),t=t.next}while(t!==n);return Cr(t)}function k_(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Y_(o,a)){let c=Sm(o,a);o=Cr(o,o.next),c=Cr(c,c.next),Go(o,e,t,i,r,s,0),Go(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function B_(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=vm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(q_(l))}r.sort(z_);for(let s=0;s<r.length;s++)t=V_(r[s],t);return t}function z_(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function V_(n,e){let t=G_(n,e);if(!t)return e;let i=Sm(t,n);return Cr(i,i.next),Cr(t,t.next)}function G_(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Is(n,t))return t;do{if(Is(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&bm(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);Ho(t,n)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&H_(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function H_(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function W_(n,e,t,i){let r=n;do r.z===0&&(r.z=du(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,X_(r)}function X_(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function du(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function q_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function bm(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function _o(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&bm(n,e,t,i,r,s,o,a)}function Y_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Z_(n,e)&&(Ho(n,e)&&Ho(e,n)&&$_(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||Is(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Is(n,e){return n.x===e.x&&n.y===e.y}function Mm(n,e,t,i){let r=nc(Dt(n,e,t)),s=nc(Dt(n,e,i)),o=nc(Dt(t,i,n)),a=nc(Dt(t,i,e));return!!(r!==s&&o!==a||r===0&&tc(n,t,e)||s===0&&tc(n,i,e)||o===0&&tc(t,n,i)||a===0&&tc(t,e,i))}function tc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function nc(n){return n>0?1:n<0?-1:0}function Z_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Mm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ho(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function $_(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Sm(n,e){let t=pu(n.i,n.x,n.y),i=pu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Mp(n,e,t,i){let r=pu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Wo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function pu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function j_(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var mu=class{static triangulate(e,t,i=2){return U_(e,t,i)}},fi=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Sp(e),Tp(i,e);let o=e.length;t.forEach(Sp);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Tp(i,t[c]);let a=mu.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Sp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Tp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Rr=class n extends zt{constructor(e=new Oi([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new bt(r,3)),this.setAttribute("uv",new bt(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:m-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,u=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:J_,x,y=!1,T,w,R,A;u&&(x=u.getSpacedPoints(h),y=!0,d=!1,T=u.computeFrenetFrames(h,!1),w=new U,R=new U,A=new U),d||(p=0,m=0,_=0,g=0);let M=a.extractPoints(l),b=M.shape,P=M.holes;if(!fi.isClockWise(b)){b=b.reverse();for(let Y=0,ne=P.length;Y<ne;Y++){let K=P[Y];fi.isClockWise(K)&&(P[Y]=K.reverse())}}function B(Y){let K=10000000000000001e-36,J=Y[0];for(let ce=1;ce<=Y.length;ce++){let se=ce%Y.length,ue=Y[se],He=ue.x-J.x,Xe=ue.y-J.y,C=He*He+Xe*Xe,S=Math.max(Math.abs(ue.x),Math.abs(ue.y),Math.abs(J.x),Math.abs(J.y)),X=K*S*S;if(C<=X){Y.splice(se,1),ce--;continue}J=ue}}B(b),P.forEach(B);let G=P.length,L=b;for(let Y=0;Y<G;Y++){let ne=P[Y];b=b.concat(ne)}function D(Y,ne,K){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ne,K)}let V=b.length;function F(Y,ne,K){let J,ce,se,ue=Y.x-ne.x,He=Y.y-ne.y,Xe=K.x-Y.x,C=K.y-Y.y,S=ue*ue+He*He,X=ue*C-He*Xe;if(Math.abs(X)>Number.EPSILON){let j=Math.sqrt(S),oe=Math.sqrt(Xe*Xe+C*C),Q=ne.x-He/j,ke=ne.y+ue/j,ve=K.x-C/oe,Ne=K.y+Xe/oe,Fe=((ve-Q)*C-(Ne-ke)*Xe)/(ue*C-He*Xe);J=Q+ue*Fe-Y.x,ce=ke+He*Fe-Y.y;let fe=J*J+ce*ce;if(fe<=2)return new _e(J,ce);se=Math.sqrt(fe/2)}else{let j=!1;ue>Number.EPSILON?Xe>Number.EPSILON&&(j=!0):ue<-Number.EPSILON?Xe<-Number.EPSILON&&(j=!0):Math.sign(He)===Math.sign(C)&&(j=!0),j?(J=-He,ce=ue,se=Math.sqrt(S)):(J=ue,ce=He,se=Math.sqrt(S/2))}return new _e(J/se,ce/se)}let ee=[];for(let Y=0,ne=L.length,K=ne-1,J=Y+1;Y<ne;Y++,K++,J++)K===ne&&(K=0),J===ne&&(J=0),ee[Y]=F(L[Y],L[K],L[J]);let ae=[],me,Ce=ee.concat();for(let Y=0,ne=G;Y<ne;Y++){let K=P[Y];me=[];for(let J=0,ce=K.length,se=ce-1,ue=J+1;J<ce;J++,se++,ue++)se===ce&&(se=0),ue===ce&&(ue=0),me[J]=F(K[J],K[se],K[ue]);ae.push(me),Ce=Ce.concat(me)}let Ie;if(p===0)Ie=fi.triangulateShape(L,P);else{let Y=[],ne=[];for(let K=0;K<p;K++){let J=K/p,ce=m*Math.cos(J*Math.PI/2),se=_*Math.sin(J*Math.PI/2)+g;for(let ue=0,He=L.length;ue<He;ue++){let Xe=D(L[ue],ee[ue],se);ge(Xe.x,Xe.y,-ce),J===0&&Y.push(Xe)}for(let ue=0,He=G;ue<He;ue++){let Xe=P[ue];me=ae[ue];let C=[];for(let S=0,X=Xe.length;S<X;S++){let j=D(Xe[S],me[S],se);ge(j.x,j.y,-ce),J===0&&C.push(j)}J===0&&ne.push(C)}}Ie=fi.triangulateShape(Y,ne)}let nt=Ie.length,te=_+g;for(let Y=0;Y<V;Y++){let ne=d?D(b[Y],Ce[Y],te):b[Y];y?(R.copy(T.normals[0]).multiplyScalar(ne.x),w.copy(T.binormals[0]).multiplyScalar(ne.y),A.copy(x[0]).add(R).add(w),ge(A.x,A.y,A.z)):ge(ne.x,ne.y,0)}for(let Y=1;Y<=h;Y++)for(let ne=0;ne<V;ne++){let K=d?D(b[ne],Ce[ne],te):b[ne];y?(R.copy(T.normals[Y]).multiplyScalar(K.x),w.copy(T.binormals[Y]).multiplyScalar(K.y),A.copy(x[Y]).add(R).add(w),ge(A.x,A.y,A.z)):ge(K.x,K.y,f/h*Y)}for(let Y=p-1;Y>=0;Y--){let ne=Y/p,K=m*Math.cos(ne*Math.PI/2),J=_*Math.sin(ne*Math.PI/2)+g;for(let ce=0,se=L.length;ce<se;ce++){let ue=D(L[ce],ee[ce],J);ge(ue.x,ue.y,f+K)}for(let ce=0,se=P.length;ce<se;ce++){let ue=P[ce];me=ae[ce];for(let He=0,Xe=ue.length;He<Xe;He++){let C=D(ue[He],me[He],J);y?ge(C.x,C.y+x[h-1].y,x[h-1].x+K):ge(C.x,C.y,f+K)}}}k(),q();function k(){let Y=r.length/3;if(d){let ne=0,K=V*ne;for(let J=0;J<nt;J++){let ce=Ie[J];be(ce[2]+K,ce[1]+K,ce[0]+K)}ne=h+p*2,K=V*ne;for(let J=0;J<nt;J++){let ce=Ie[J];be(ce[0]+K,ce[1]+K,ce[2]+K)}}else{for(let ne=0;ne<nt;ne++){let K=Ie[ne];be(K[2],K[1],K[0])}for(let ne=0;ne<nt;ne++){let K=Ie[ne];be(K[0]+V*h,K[1]+V*h,K[2]+V*h)}}i.addGroup(Y,r.length/3-Y,0)}function q(){let Y=r.length/3,ne=0;ie(L,ne),ne+=L.length;for(let K=0,J=P.length;K<J;K++){let ce=P[K];ie(ce,ne),ne+=ce.length}i.addGroup(Y,r.length/3-Y,1)}function ie(Y,ne){let K=Y.length;for(;--K>=0;){let J=K,ce=K-1;ce<0&&(ce=Y.length-1);for(let se=0,ue=h+p*2;se<ue;se++){let He=V*se,Xe=V*(se+1),C=ne+J+He,S=ne+ce+He,X=ne+ce+Xe,j=ne+J+Xe;Re(C,S,X,j)}}}function ge(Y,ne,K){c.push(Y),c.push(ne),c.push(K)}function be(Y,ne,K){Ve(Y),Ve(ne),Ve(K);let J=r.length/3,ce=v.generateTopUV(i,r,J-3,J-2,J-1);I(ce[0]),I(ce[1]),I(ce[2])}function Re(Y,ne,K,J){Ve(Y),Ve(ne),Ve(J),Ve(ne),Ve(K),Ve(J);let ce=r.length/3,se=v.generateSideWallUV(i,r,ce-6,ce-3,ce-2,ce-1);I(se[0]),I(se[1]),I(se[3]),I(se[1]),I(se[2]),I(se[3])}function Ve(Y){r.push(c[Y*3+0]),r.push(c[Y*3+1]),r.push(c[Y*3+2])}function I(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return K_(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new xc[r.type]().fromJSON(r)),new n(i,e.options)}},J_={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new _e(s,o),new _e(a,c),new _e(l,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],f=e[i*3+2],d=e[r*3],m=e[r*3+1],_=e[r*3+2],g=e[s*3],p=e[s*3+1],u=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new _e(o,1-c),new _e(l,1-f),new _e(d,1-_),new _e(g,1-u)]:[new _e(a,1-c),new _e(h,1-f),new _e(m,1-_),new _e(p,1-u)]}};function K_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ri=class n extends zt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,f=e/a,d=t/c,m=[],_=[],g=[],p=[];for(let u=0;u<h;u++){let v=u*d-o;for(let x=0;x<l;x++){let y=x*f-s;_.push(y,-v,0),g.push(0,0,1),p.push(x/a),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<a;v++){let x=v+l*u,y=v+l*(u+1),T=v+1+l*(u+1),w=v+1+l*u;m.push(x,y,w),m.push(y,T,w)}this.setIndex(m),this.setAttribute("position",new bt(_,3)),this.setAttribute("normal",new bt(g,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xo=class n extends zt{constructor(e=new Oi([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(s,3)),this.setAttribute("uv",new bt(o,2));function l(h){let f=r.length/3,d=h.extractPoints(t),m=d.shape,_=d.holes;fi.isClockWise(m)===!1&&(m=m.reverse());for(let p=0,u=_.length;p<u;p++){let v=_[p];fi.isClockWise(v)===!0&&(_[p]=v.reverse())}let g=fi.triangulateShape(m,_);for(let p=0,u=_.length;p<u;p++){let v=_[p];m=m.concat(v)}for(let p=0,u=m.length;p<u;p++){let v=m[p];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let p=0,u=g.length;p<u;p++){let v=g[p],x=v[0]+f,y=v[1]+f,T=v[2]+f;i.push(x,y,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Q_(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function Q_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var qo=class n extends zt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new U,d=new U,m=[],_=[],g=[],p=[];for(let u=0;u<=i;u++){let v=[],x=u/i,y=0;u===0&&o===0?y=.5/t:u===i&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let w=T/t;f.x=-e*Math.cos(r+w*s)*Math.sin(o+x*a),f.y=e*Math.cos(o+x*a),f.z=e*Math.sin(r+w*s)*Math.sin(o+x*a),_.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),p.push(w+y,1-x),v.push(l++)}h.push(v)}for(let u=0;u<i;u++)for(let v=0;v<t;v++){let x=h[u][v+1],y=h[u][v],T=h[u+1][v],w=h[u+1][v+1];(u!==0||o>0)&&m.push(x,y,w),(u!==i-1||c<Math.PI)&&m.push(y,T,w)}this.setIndex(m),this.setAttribute("position",new bt(_,3)),this.setAttribute("normal",new bt(g,3)),this.setAttribute("uv",new bt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ki=class n extends zt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new U,f=new U,d=new U;for(let m=0;m<=i;m++)for(let _=0;_<=r;_++){let g=_/r*s,p=m/i*Math.PI*2;f.x=(e+t*Math.cos(p))*Math.cos(g),f.y=(e+t*Math.cos(p))*Math.sin(g),f.z=t*Math.sin(p),a.push(f.x,f.y,f.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(_/r),l.push(m/i)}for(let m=1;m<=i;m++)for(let _=1;_<=r;_++){let g=(r+1)*m+_-1,p=(r+1)*(m-1)+_-1,u=(r+1)*(m-1)+_,v=(r+1)*m+_;o.push(g,p,v),o.push(p,u,v)}this.setIndex(o),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Yo=class n extends zt{constructor(e=new Bo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new _e,h=new U,f=[],d=[],m=[],_=[];g(),this.setIndex(_),this.setAttribute("position",new bt(f,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(m,2));function g(){for(let x=0;x<t;x++)p(x);p(s===!1?t:0),v(),u()}function p(x){h=e.getPointAt(x/t,h);let y=o.normals[x],T=o.binormals[x];for(let w=0;w<=r;w++){let R=w/r*Math.PI*2,A=Math.sin(R),M=-Math.cos(R);c.x=M*y.x+A*T.x,c.y=M*y.y+A*T.y,c.z=M*y.z+A*T.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function u(){for(let x=1;x<=t;x++)for(let y=1;y<=r;y++){let T=(r+1)*(x-1)+(y-1),w=(r+1)*x+(y-1),R=(r+1)*x+y,A=(r+1)*(x-1)+y;_.push(T,w,A),_.push(w,R,A)}}function v(){for(let x=0;x<=t;x++)for(let y=0;y<=r;y++)l.x=x/t,l.y=y/r,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new xc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Hn=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Pr=class extends ti{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new je(16777215),this.specular=new je(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=El,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vc=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bc=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ic(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ex(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ir=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mc=class extends Ir{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case lu:s=e,a=2*t-i;break;case hu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case lu:o=e,c=2*i-t;break;case hu:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,_=(i-t)/(r-t),g=_*_,p=g*_,u=-d*p+2*d*g-d*_,v=(1+d)*p+(-1.5-2*d)*g+(-.5+d)*_+1,x=(-1-m)*p+(1.5+m)*g+.5*_,y=m*p-m*g;for(let T=0;T!==a;++T)s[T]=u*o[h+T]+v*o[l+T]+x*o[c+T]+y*o[f+T];return s}},Sc=class extends Ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),f=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*h;return s}},Tc=class extends Ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ic(t,this.TimeBufferType),this.values=ic(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ic(e.times,Array),values:ic(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mo:t=this.InterpolantFactoryMethodDiscrete;break;case cc:t=this.InterpolantFactoryMethodLinear;break;case rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mo;case this.InterpolantFactoryMethodLinear:return cc;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&ex(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===rc,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let f=a*i,d=f-i,m=f+i;for(let _=0;_!==i;++_){let g=t[f+_];if(g!==t[d+_]||g!==t[m+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[f+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=cc;var or=class extends Rn{constructor(e,t,i){super(e,t,i)}};or.prototype.ValueTypeName="bool";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Mo;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends Rn{constructor(e,t,i,r){super(e,t,i,r)}};Ec.prototype.ValueTypeName="color";var wc=class extends Rn{constructor(e,t,i,r){super(e,t,i,r)}};wc.prototype.ValueTypeName="number";var Ac=class extends Ir{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)Fi.slerpFlat(s,0,o,l-a,o,l,c);return s}},Zo=class extends Rn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Rn{constructor(e,t,i){super(e,t,i)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Mo;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends Rn{constructor(e,t,i,r){super(e,t,i,r)}};Cc.prototype.ValueTypeName="vector";var Rc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let m=l[f],_=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Tm=new Rc,Pc=class{constructor(e){this.manager=e!==void 0?e:Tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},si=class extends Lr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ou=new Et,Ep=new U,wp=new U,$o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ws,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ep),wp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wp),t.updateMatrixWorld(),ou.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},gu=class extends $o{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=wr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},jo=class extends Lr{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new gu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ap=new Et,go=new U,au=new U,_u=class extends $o{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),go.setFromMatrixPosition(e.matrixWorld),i.position.copy(go),au.copy(i.position),au.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(au),i.updateMatrixWorld(),r.makeTranslation(-go.x,-go.y,-go.z),Ap.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ap,i.coordinateSystem,i.reversedDepth)}},Jo=class extends Lr{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new _u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},oi=class extends Ro{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xu=class extends $o{constructor(){super(new oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bi=class extends Lr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new xu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ic=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vu="\\[\\]\\.:\\/",tx=new RegExp("["+Vu+"]","g"),Gu="[^"+Vu+"]",nx="[^"+Vu.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",Gu),rx=/(WCOD+)?/.source.replace("WCOD",nx),sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),ax=new RegExp("^"+ix+rx+sx+ox+"$"),cx=["material","materials","bones","map"],yu=class{constructor(e,t,i){let r=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);cx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=yu;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HM=new Float32Array(1);var Cp=new Et,Ko=class{constructor(e,t,i=0,r=1/0){this.ray=new bs(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ms,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Cp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cp),this}intersectObject(e,t=!0,i=[]){return vu(e,this,i,t),i.sort(Rp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)vu(e[r],this,i,t);return i.sort(Rp),i}};function Rp(n,e){return n.distance-e.distance}function vu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)vu(s[o],e,t,!0)}}function Hu(n,e,t,i){let r=lx(i);switch(t){case Pu:return n*e;case Lu:return n*e/r.components*r.byteLength;case Zc:return n*e/r.components*r.byteLength;case Du:return n*e*2/r.components*r.byteLength;case $c:return n*e*2/r.components*r.byteLength;case Iu:return n*e*3/r.components*r.byteLength;case Wn:return n*e*4/r.components*r.byteLength;case jc:return n*e*4/r.components*r.byteLength;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ra:case sa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kc:case el:return Math.max(n,16)*Math.max(e,8)/4;case Jc:case Qc:return Math.max(n,8)*Math.max(e,8)/2;case tl:case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case xl:case yl:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bl:case Ml:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Sl:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lx(n){switch(n){case ai:case wu:return{byteLength:1,components:1};case Ls:case Au:case Ds:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case lr:case Xc:case _i:return{byteLength:4,components:1};case Cu:case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function mx(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<f.length;m++){let _=f[d],g=f[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,f[d]=g)}f.length=d+1;for(let m=0,_=f.length;m<_;m++){let g=f[m];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var gx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_x=`#ifdef USE_ALPHAHASH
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
#endif`,xx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mx=`#ifdef USE_AOMAP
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
#endif`,Sx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tx=`#ifdef USE_BATCHING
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
#endif`,Ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ax=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rx=`#ifdef USE_IRIDESCENCE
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
#endif`,Px=`#ifdef USE_BUMPMAP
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
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bx=`#define PI 3.141592653589793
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
} // validated`,zx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zx=`#ifdef USE_ENVMAP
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
#endif`,$x=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ey=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ty=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ny=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iy=`#ifdef USE_GRADIENTMAP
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
}`,ry=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ay=`uniform bool receiveShadow;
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
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,ly=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dy=`PhysicalMaterial material;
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
#endif`,py=`struct PhysicalMaterial {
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
}`,my=`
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
#endif`,gy=`#if defined( RE_IndirectDiffuse )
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
#endif`,_y=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,My=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ey=`#if defined( USE_POINTS_UV )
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
#endif`,wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ry=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Py=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ly=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ky=`#ifdef USE_NORMALMAP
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
#endif`,By=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ev=`float getShadowMask() {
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
}`,tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ov=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gv=`uniform sampler2D t2D;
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`#include <common>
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
}`,Mv=`#if DEPTH_PACKING == 3200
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
}`,Sv=`#define DISTANCE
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
}`,Tv=`#define DISTANCE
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`uniform float scale;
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#define LAMBERT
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
}`,Lv=`#define LAMBERT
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
}`,Dv=`#define MATCAP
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
}`,Uv=`#define MATCAP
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
}`,Nv=`#define NORMAL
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
}`,Fv=`#define NORMAL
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
}`,Ov=`#define PHONG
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
}`,kv=`#define PHONG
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
}`,Bv=`#define STANDARD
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
}`,zv=`#define STANDARD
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
}`,Vv=`#define TOON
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
}`,Gv=`#define TOON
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
}`,Hv=`uniform float size;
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#include <common>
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
}`,qv=`uniform vec3 color;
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
}`,Yv=`uniform float rotation;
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
}`,Zv=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:gx,alphahash_pars_fragment:_x,alphamap_fragment:xx,alphamap_pars_fragment:yx,alphatest_fragment:vx,alphatest_pars_fragment:bx,aomap_fragment:Mx,aomap_pars_fragment:Sx,batching_pars_vertex:Tx,batching_vertex:Ex,begin_vertex:wx,beginnormal_vertex:Ax,bsdfs:Cx,iridescence_fragment:Rx,bumpmap_pars_fragment:Px,clipping_planes_fragment:Ix,clipping_planes_pars_fragment:Lx,clipping_planes_pars_vertex:Dx,clipping_planes_vertex:Ux,color_fragment:Nx,color_pars_fragment:Fx,color_pars_vertex:Ox,color_vertex:kx,common:Bx,cube_uv_reflection_fragment:zx,defaultnormal_vertex:Vx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Hx,emissivemap_fragment:Wx,emissivemap_pars_fragment:Xx,colorspace_fragment:qx,colorspace_pars_fragment:Yx,envmap_fragment:Zx,envmap_common_pars_fragment:$x,envmap_pars_fragment:jx,envmap_pars_vertex:Jx,envmap_physical_pars_fragment:cy,envmap_vertex:Kx,fog_vertex:Qx,fog_pars_vertex:ey,fog_fragment:ty,fog_pars_fragment:ny,gradientmap_pars_fragment:iy,lightmap_pars_fragment:ry,lights_lambert_fragment:sy,lights_lambert_pars_fragment:oy,lights_pars_begin:ay,lights_toon_fragment:ly,lights_toon_pars_fragment:hy,lights_phong_fragment:uy,lights_phong_pars_fragment:fy,lights_physical_fragment:dy,lights_physical_pars_fragment:py,lights_fragment_begin:my,lights_fragment_maps:gy,lights_fragment_end:_y,logdepthbuf_fragment:xy,logdepthbuf_pars_fragment:yy,logdepthbuf_pars_vertex:vy,logdepthbuf_vertex:by,map_fragment:My,map_pars_fragment:Sy,map_particle_fragment:Ty,map_particle_pars_fragment:Ey,metalnessmap_fragment:wy,metalnessmap_pars_fragment:Ay,morphinstance_vertex:Cy,morphcolor_vertex:Ry,morphnormal_vertex:Py,morphtarget_pars_vertex:Iy,morphtarget_vertex:Ly,normal_fragment_begin:Dy,normal_fragment_maps:Uy,normal_pars_fragment:Ny,normal_pars_vertex:Fy,normal_vertex:Oy,normalmap_pars_fragment:ky,clearcoat_normal_fragment_begin:By,clearcoat_normal_fragment_maps:zy,clearcoat_pars_fragment:Vy,iridescence_pars_fragment:Gy,opaque_fragment:Hy,packing:Wy,premultiplied_alpha_fragment:Xy,project_vertex:qy,dithering_fragment:Yy,dithering_pars_fragment:Zy,roughnessmap_fragment:$y,roughnessmap_pars_fragment:jy,shadowmap_pars_fragment:Jy,shadowmap_pars_vertex:Ky,shadowmap_vertex:Qy,shadowmask_pars_fragment:ev,skinbase_vertex:tv,skinning_pars_vertex:nv,skinning_vertex:iv,skinnormal_vertex:rv,specularmap_fragment:sv,specularmap_pars_fragment:ov,tonemapping_fragment:av,tonemapping_pars_fragment:cv,transmission_fragment:lv,transmission_pars_fragment:hv,uv_pars_fragment:uv,uv_pars_vertex:fv,uv_vertex:dv,worldpos_vertex:pv,background_vert:mv,background_frag:gv,backgroundCube_vert:_v,backgroundCube_frag:xv,cube_vert:yv,cube_frag:vv,depth_vert:bv,depth_frag:Mv,distanceRGBA_vert:Sv,distanceRGBA_frag:Tv,equirect_vert:Ev,equirect_frag:wv,linedashed_vert:Av,linedashed_frag:Cv,meshbasic_vert:Rv,meshbasic_frag:Pv,meshlambert_vert:Iv,meshlambert_frag:Lv,meshmatcap_vert:Dv,meshmatcap_frag:Uv,meshnormal_vert:Nv,meshnormal_frag:Fv,meshphong_vert:Ov,meshphong_frag:kv,meshphysical_vert:Bv,meshphysical_frag:zv,meshtoon_vert:Vv,meshtoon_frag:Gv,points_vert:Hv,points_frag:Wv,shadow_vert:Xv,shadow_frag:qv,sprite_vert:Yv,sprite_frag:Zv},Te={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},xi={basic:{uniforms:nn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:nn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new je(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:nn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:nn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:nn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new je(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:nn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:nn([Te.points,Te.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:nn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:nn([Te.common,Te.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:nn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:nn([Te.sprite,Te.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:nn([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:nn([Te.lights,Te.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};xi.physical={uniforms:nn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var wl={r:0,b:0,g:0},Fr=new Vn,$v=new Et;function jv(n,e,t,i,r,s,o){let a=new je(0),c=s===!0?0:1,l,h,f=null,d=0,m=null;function _(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function g(x){let y=!1,T=_(x);T===null?u(a,c):T&&T.isColor&&(u(T,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,y){let T=_(y);T&&(T.isCubeTexture||T.mapping===ea)?(h===void 0&&(h=new ft(new Gn(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:Nr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Fr.copy(y.backgroundRotation),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($v.makeRotationFromEuler(Fr)),h.material.toneMapped=ht.getTransfer(T.colorSpace)!==yt,(f!==T||d!==T.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=T,d=T.version,m=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ft(new ri(2,2),new An({name:"BackgroundMaterial",uniforms:Nr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ht.getTransfer(T.colorSpace)!==yt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,f=T,d=T.version,m=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function u(x,y){x.getRGB(wl,Bu(n)),i.buffers.color.setClear(wl.r,wl.g,wl.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,u(a,c)},render:g,addToRenderList:p,dispose:v}}function Jv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(b,P,N,B,G){let L=!1,D=f(B,N,P);s!==D&&(s=D,l(s.object)),L=m(b,B,N,G),L&&_(b,B,N,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(b,P,N,B),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function f(b,P,N){let B=N.wireframe===!0,G=i[b.id];G===void 0&&(G={},i[b.id]=G);let L=G[P.id];L===void 0&&(L={},G[P.id]=L);let D=L[B];return D===void 0&&(D=d(c()),L[B]=D),D}function d(b){let P=[],N=[],B=[];for(let G=0;G<t;G++)P[G]=0,N[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:B,object:b,attributes:{},index:null}}function m(b,P,N,B){let G=s.attributes,L=P.attributes,D=0,V=N.getAttributes();for(let F in V)if(V[F].location>=0){let ae=G[F],me=L[F];if(me===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(me=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(me=b.instanceColor)),ae===void 0||ae.attribute!==me||me&&ae.data!==me.data)return!0;D++}return s.attributesNum!==D||s.index!==B}function _(b,P,N,B){let G={},L=P.attributes,D=0,V=N.getAttributes();for(let F in V)if(V[F].location>=0){let ae=L[F];ae===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor));let me={};me.attribute=ae,ae&&ae.data&&(me.data=ae.data),G[F]=me,D++}s.attributes=G,s.attributesNum=D,s.index=B}function g(){let b=s.newAttributes;for(let P=0,N=b.length;P<N;P++)b[P]=0}function p(b){u(b,0)}function u(b,P){let N=s.newAttributes,B=s.enabledAttributes,G=s.attributeDivisors;N[b]=1,B[b]===0&&(n.enableVertexAttribArray(b),B[b]=1),G[b]!==P&&(n.vertexAttribDivisor(b,P),G[b]=P)}function v(){let b=s.newAttributes,P=s.enabledAttributes;for(let N=0,B=P.length;N<B;N++)P[N]!==b[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function x(b,P,N,B,G,L,D){D===!0?n.vertexAttribIPointer(b,P,N,G,L):n.vertexAttribPointer(b,P,N,B,G,L)}function y(b,P,N,B){g();let G=B.attributes,L=N.getAttributes(),D=P.defaultAttributeValues;for(let V in L){let F=L[V];if(F.location>=0){let ee=G[V];if(ee===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),ee!==void 0){let ae=ee.normalized,me=ee.itemSize,Ce=e.get(ee);if(Ce===void 0)continue;let Ie=Ce.buffer,nt=Ce.type,te=Ce.bytesPerElement,k=nt===n.INT||nt===n.UNSIGNED_INT||ee.gpuType===Xc;if(ee.isInterleavedBufferAttribute){let q=ee.data,ie=q.stride,ge=ee.offset;if(q.isInstancedInterleavedBuffer){for(let be=0;be<F.locationSize;be++)u(F.location+be,q.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let be=0;be<F.locationSize;be++)p(F.location+be);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let be=0;be<F.locationSize;be++)x(F.location+be,me/F.locationSize,nt,ae,ie*te,(ge+me/F.locationSize*be)*te,k)}else{if(ee.isInstancedBufferAttribute){for(let q=0;q<F.locationSize;q++)u(F.location+q,ee.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let q=0;q<F.locationSize;q++)p(F.location+q);n.bindBuffer(n.ARRAY_BUFFER,Ie);for(let q=0;q<F.locationSize;q++)x(F.location+q,me/F.locationSize,nt,ae,me*te,me/F.locationSize*q*te,k)}}else if(D!==void 0){let ae=D[V];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv(F.location,ae);break;case 3:n.vertexAttrib3fv(F.location,ae);break;case 4:n.vertexAttrib4fv(F.location,ae);break;default:n.vertexAttrib1fv(F.location,ae)}}}}v()}function T(){A();for(let b in i){let P=i[b];for(let N in P){let B=P[N];for(let G in B)h(B[G].object),delete B[G];delete P[N]}delete i[b]}}function w(b){if(i[b.id]===void 0)return;let P=i[b.id];for(let N in P){let B=P[N];for(let G in B)h(B[G].object),delete B[G];delete P[N]}delete i[b.id]}function R(b){for(let P in i){let N=i[P];if(N[b.id]===void 0)continue;let B=N[b.id];for(let G in B)h(B[G].object),delete B[G];delete N[b.id]}}function A(){M(),o=!0,s!==r&&(s=r,l(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function Kv(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_];t.update(m,i,1)}function c(l,h,f,d){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)o(l[_],h[_],d[_]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let _=0;for(let g=0;g<f;g++)_+=h[g]*d[g];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Wn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let A=R===Ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ai&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==_i&&!A)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:u,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:T,maxSamples:w}}function e1(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Bn,a=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||i!==0||r;return r=d,i=f.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,m){let _=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,u=n.get(f);if(!r||_===null||_.length===0||s&&!p)s?h(null):l();else{let v=s?0:i,x=v*4,y=u.clippingState||null;c.value=y,y=h(_,d,x,m);for(let T=0;T!==x;++T)y[T]=t[T];u.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,m,_){let g=f!==null?f.length:0,p=null;if(g!==0){if(p=c.value,_!==!0||p===null){let u=m+g*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<u)&&(p=new Float32Array(u));for(let x=0,y=m;x!==g;++x,y+=4)o.copy(f[x]).applyMatrix4(v,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function t1(n){let e=new WeakMap;function t(o,a){return a===Gc?o.mapping=Dr:a===Hc&&(o.mapping=Ur),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gc||a===Hc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new pc(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Os=4,Em=[.125,.215,.35,.446,.526,.582],Br=20,Wu=new oi,wm=new je,Xu=null,qu=0,Yu=0,Zu=!1,kr=(1+Math.sqrt(5))/2,Fs=1/kr,Am=[new U(-kr,Fs,0),new U(kr,Fs,0),new U(-Fs,0,kr),new U(Fs,0,kr),new U(0,kr,-Fs),new U(0,kr,Fs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],n1=new U,Rl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=n1}=s;Xu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xu,qu,Yu),this._renderer.xr.enabled=Zu,e.scissorTest=!1,Al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Dr||e.mapping===Ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xu=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Yu=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Ds,format:Wn,colorSpace:Er,depthBuffer:!1},r=Cm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cm(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i1(s)),this._blurMaterial=r1(s,e,t)}return r}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Wu)}_sceneToCubeUV(e,t,i,r,s){let c=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(wm),f.toneMapping=Vi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let g=new Bt({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),p=new ft(new Gn,g),u=!1,v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,u=!0):(g.color.copy(wm),u=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[x],s.y,s.z)):y===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[x]));let T=this._cubeSize;Al(r,y*T,x>2?T:0,T,T),f.setRenderTarget(r),u&&f.render(p,c),f.render(e,c)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=m,f.autoClear=d,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Dr||e.mapping===Ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Al(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Wu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Am[(r-s-1)%Am.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ft(this._lodPlanes[r],l),d=l.uniforms,m=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Br-1),g=s/_,p=isFinite(s)?1+Math.floor(h*g):Br;p>Br&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Br}`);let u=[],v=0;for(let R=0;R<Br;++R){let A=R/g,M=Math.exp(-A*A/2);u.push(M),R===0?v+=M:R<p&&(v+=2*M)}for(let R=0;R<u.length;R++)u[R]=u[R]/v;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-i;let y=this._sizeLods[r],T=3*y*(r>x-Os?r-x+Os:0),w=4*(this._cubeSize-y);Al(t,T,w,3*y,2*y),c.setRenderTarget(t),c.render(f,Wu)}};function i1(n){let e=[],t=[],i=[],r=n,s=n-Os+1+Em.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Os?c=Em[o-n+Os-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,_=6,g=3,p=2,u=1,v=new Float32Array(g*_*m),x=new Float32Array(p*_*m),y=new Float32Array(u*_*m);for(let w=0;w<m;w++){let R=w%3*2/3-1,A=w>2?0:-1,M=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];v.set(M,g*_*w),x.set(d,p*_*w);let b=[w,w,w,w,w,w];y.set(b,u*_*w)}let T=new zt;T.setAttribute("position",new $t(v,g)),T.setAttribute("uv",new $t(x,p)),T.setAttribute("faceIndex",new $t(y,u)),e.push(T),r>Os&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Cm(n,e,t){let i=new pi(n,e,t);return i.texture.mapping=ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Al(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function r1(n,e,t){let i=new Float32Array(Br),r=new U(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:sf(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Rm(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sf(),fragmentShader:`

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
		`,blending:zi,depthTest:!1,depthWrite:!1})}function Pm(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zi,depthTest:!1,depthWrite:!1})}function sf(){return`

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
	`}function s1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Gc||c===Hc,h=c===Dr||c===Ur;if(l||h){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Rl(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return l&&m&&m.height>0||h&&m&&r(m)?(t===null&&(t=new Rl(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function o1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ys("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function a1(n,e,t,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function l(f){let d=[],m=f.index,_=f.attributes.position,g=0;if(m!==null){let v=m.array;g=m.version;for(let x=0,y=v.length;x<y;x+=3){let T=v[x+0],w=v[x+1],R=v[x+2];d.push(T,w,w,R,R,T)}}else if(_!==void 0){let v=_.array;g=_.version;for(let x=0,y=v.length/3-1;x<y;x+=3){let T=x+0,w=x+1,R=x+2;d.push(T,w,w,R,R,T)}}else return;let p=new(ku(d)?Co:Ao)(d,1);p.version=g;let u=s.get(f);u&&e.remove(u),s.set(f,p)}function h(f){let d=s.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function c1(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,m){n.drawElements(i,m,s,d*o),t.update(m,i,1)}function l(d,m,_){_!==0&&(n.drawElementsInstanced(i,m,s,d*o,_),t.update(m,i,_))}function h(d,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,_);let p=0;for(let u=0;u<_;u++)p+=m[u];t.update(p,i,1)}function f(d,m,_,g){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<d.length;u++)l(d[u]/o,m[u],g[u]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,g,0,_);let u=0;for(let v=0;v<_;v++)u+=m[v]*g[v];t.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function l1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function h1(n,e,t){let i=new WeakMap,r=new xt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let M=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],x=0;m===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let y=a.attributes.position.count*x,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*T*4*f),R=new wo(w,y,T,f);R.type=_i,R.needsUpdate=!0;let A=x*4;for(let b=0;b<f;b++){let P=p[b],N=u[b],B=v[b],G=y*T*4*b;for(let L=0;L<P.count;L++){let D=L*A;m===!0&&(r.fromBufferAttribute(P,L),w[G+D+0]=r.x,w[G+D+1]=r.y,w[G+D+2]=r.z,w[G+D+3]=0),_===!0&&(r.fromBufferAttribute(N,L),w[G+D+4]=r.x,w[G+D+5]=r.y,w[G+D+6]=r.z,w[G+D+7]=0),g===!0&&(r.fromBufferAttribute(B,L),w[G+D+8]=r.x,w[G+D+9]=r.y,w[G+D+10]=r.z,w[G+D+11]=B.itemSize===4?r.w:1)}}d={count:f,texture:R,size:new _e(y,T)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];let _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function u1(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var $m=new vn,Im=new Uo(1,1),jm=new wo,Jm=new fc,Km=new Po,Lm=[],Dm=[],Um=new Float32Array(16),Nm=new Float32Array(9),Fm=new Float32Array(4);function zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Lm[r];if(s===void 0&&(s=new Float32Array(r),Lm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pl(n,e){let t=Dm[e];t===void 0&&(t=new Int32Array(e),Dm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function d1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function p1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function g1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Fm.set(i),n.uniformMatrix2fv(this.addr,!1,Fm),Xt(t,i)}}function _1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Nm.set(i),n.uniformMatrix3fv(this.addr,!1,Nm),Xt(t,i)}}function x1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,i))return;Um.set(i),n.uniformMatrix4fv(this.addr,!1,Um),Xt(t,i)}}function y1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function v1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function b1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function M1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function S1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function E1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function w1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function A1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Im.compareFunction=Uu,s=Im):s=$m,t.setTexture2D(e||s,r)}function C1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Jm,r)}function R1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Km,r)}function P1(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||jm,r)}function I1(n){switch(n){case 5126:return f1;case 35664:return d1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return _1;case 35676:return x1;case 5124:case 35670:return y1;case 35667:case 35671:return v1;case 35668:case 35672:return b1;case 35669:case 35673:return M1;case 5125:return S1;case 36294:return T1;case 36295:return E1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return P1}}function L1(n,e){n.uniform1fv(this.addr,e)}function D1(n,e){let t=zs(e,this.size,2);n.uniform2fv(this.addr,t)}function U1(n,e){let t=zs(e,this.size,3);n.uniform3fv(this.addr,t)}function N1(n,e){let t=zs(e,this.size,4);n.uniform4fv(this.addr,t)}function F1(n,e){let t=zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O1(n,e){let t=zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function k1(n,e){let t=zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B1(n,e){n.uniform1iv(this.addr,e)}function z1(n,e){n.uniform2iv(this.addr,e)}function V1(n,e){n.uniform3iv(this.addr,e)}function G1(n,e){n.uniform4iv(this.addr,e)}function H1(n,e){n.uniform1uiv(this.addr,e)}function W1(n,e){n.uniform2uiv(this.addr,e)}function X1(n,e){n.uniform3uiv(this.addr,e)}function q1(n,e){n.uniform4uiv(this.addr,e)}function Y1(n,e,t){let i=this.cache,r=e.length,s=Pl(t,r);Wt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||$m,s[o])}function Z1(n,e,t){let i=this.cache,r=e.length,s=Pl(t,r);Wt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Jm,s[o])}function $1(n,e,t){let i=this.cache,r=e.length,s=Pl(t,r);Wt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Km,s[o])}function j1(n,e,t){let i=this.cache,r=e.length,s=Pl(t,r);Wt(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||jm,s[o])}function J1(n){switch(n){case 5126:return L1;case 35664:return D1;case 35665:return U1;case 35666:return N1;case 35674:return F1;case 35675:return O1;case 35676:return k1;case 5124:case 35670:return B1;case 35667:case 35671:return z1;case 35668:case 35672:return V1;case 35669:case 35673:return G1;case 5125:return H1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return j1}}var ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I1(t.type)}},Ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J1(t.type)}},Ku=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},$u=/(\w+)(\])?(\[|\.)?/g;function Om(n,e){n.seq.push(e),n.map[e.id]=e}function K1(n,e,t){let i=n.name,r=i.length;for($u.lastIndex=0;;){let s=$u.exec(i),o=$u.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Om(t,l===void 0?new ju(a,n,e):new Ju(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Ku(a),Om(t,f)),t=f}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);K1(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function km(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Q1=37297,eb=0;function tb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Bm=new Qe;function nb(n){ht._getMatrix(Bm,ht.workingColorSpace,n);let e=`mat3( ${Bm.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case So:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function zm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+tb(n.getShaderSource(e),a)}else return s}function ib(n,e){let t=nb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rb(n,e){let t;switch(e){case Kp:t="Linear";break;case Qp:t="Reinhard";break;case em:t="Cineon";break;case Vc:t="ACESFilmic";break;case nm:t="AgX";break;case im:t="Neutral";break;case tm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cl=new U;function sb(){ht.getLuminanceCoefficients(Cl);let n=Cl.x.toFixed(4),e=Cl.y.toFixed(4),t=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ob(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function ab(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function oa(n){return n!==""}function Vm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qu(n){return n.replace(lb,ub)}var hb=new Map;function ub(n,e){let t=it[e];if(t===void 0){let i=hb.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Qu(t)}var fb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hm(n){return n.replace(fb,db)}function db(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Wm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function pb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Mu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Lc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function mb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Dr:case Ur:e="ENVMAP_TYPE_CUBE";break;case ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ur:e="ENVMAP_MODE_REFRACTION";break}return e}function _b(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zc:e="ENVMAP_BLENDING_MULTIPLY";break;case jp:e="ENVMAP_BLENDING_MIX";break;case Jp:e="ENVMAP_BLENDING_ADD";break}return e}function xb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function yb(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=pb(t),l=mb(t),h=gb(t),f=_b(t),d=xb(t),m=ob(t),_=ab(s),g=r.createProgram(),p,u,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(oa).join(`
`),p.length>0&&(p+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(oa).join(`
`),u.length>0&&(u+=`
`)):(p=[Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),u=[Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?it.tonemapping_pars_fragment:"",t.toneMapping!==Vi?rb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,ib("linearToOutputTexel",t.outputColorSpace),sb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oa).join(`
`)),o=Qu(o),o=Vm(o,t),o=Gm(o,t),a=Qu(a),a=Vm(a,t),a=Gm(a,t),o=Hm(o),a=Hm(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,u=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let x=v+p+o,y=v+u+a,T=km(r,r.VERTEX_SHADER,x),w=km(r,r.FRAGMENT_SHADER,y);r.attachShader(g,T),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function R(P){if(n.debug.checkShaderErrors){let N=r.getProgramInfoLog(g)||"",B=r.getShaderInfoLog(T)||"",G=r.getShaderInfoLog(w)||"",L=N.trim(),D=B.trim(),V=G.trim(),F=!0,ee=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,T,w);else{let ae=zm(r,T,"vertex"),me=zm(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+ae+`
`+me)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||V==="")&&(ee=!1);ee&&(P.diagnostics={runnable:F,programLog:L,vertexShader:{log:D,prefix:p},fragmentShader:{log:V,prefix:u}})}r.deleteShader(T),r.deleteShader(w),A=new ks(r,g),M=cb(r,g)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(g,Q1)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}var vb=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new tf(e),t.set(e,i)),i}},tf=class{constructor(e){this.id=vb++,this.code=e,this.usedTimes=0}};function bb(n,e,t,i,r,s,o){let a=new Ms,c=new ef,l=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,b,P,N,B){let G=N.fog,L=B.geometry,D=M.isMeshStandardMaterial?N.environment:null,V=(M.isMeshStandardMaterial?t:e).get(M.envMap||D),F=V&&V.mapping===ea?V.image.height:null,ee=_[M.type];M.precision!==null&&(m=r.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let ae=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,me=ae!==void 0?ae.length:0,Ce=0;L.morphAttributes.position!==void 0&&(Ce=1),L.morphAttributes.normal!==void 0&&(Ce=2),L.morphAttributes.color!==void 0&&(Ce=3);let Ie,nt,te,k;if(ee){let mt=xi[ee];Ie=mt.vertexShader,nt=mt.fragmentShader}else Ie=M.vertexShader,nt=M.fragmentShader,c.update(M),te=c.getVertexShaderID(M),k=c.getFragmentShaderID(M);let q=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),ge=B.isInstancedMesh===!0,be=B.isBatchedMesh===!0,Re=!!M.map,Ve=!!M.matcap,I=!!V,Y=!!M.aoMap,ne=!!M.lightMap,K=!!M.bumpMap,J=!!M.normalMap,ce=!!M.displacementMap,se=!!M.emissiveMap,ue=!!M.metalnessMap,He=!!M.roughnessMap,Xe=M.anisotropy>0,C=M.clearcoat>0,S=M.dispersion>0,X=M.iridescence>0,j=M.sheen>0,oe=M.transmission>0,Q=Xe&&!!M.anisotropyMap,ke=C&&!!M.clearcoatMap,ve=C&&!!M.clearcoatNormalMap,Ne=C&&!!M.clearcoatRoughnessMap,Fe=X&&!!M.iridescenceMap,fe=X&&!!M.iridescenceThicknessMap,Ae=j&&!!M.sheenColorMap,Ye=j&&!!M.sheenRoughnessMap,ze=!!M.specularMap,Ee=!!M.specularColorMap,et=!!M.specularIntensityMap,O=oe&&!!M.transmissionMap,xe=oe&&!!M.thicknessMap,Me=!!M.gradientMap,Le=!!M.alphaMap,de=M.alphaTest>0,re=!!M.alphaHash,Oe=!!M.extensions,Ke=Vi;M.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ke=n.toneMapping);let St={shaderID:ee,shaderType:M.type,shaderName:M.name,vertexShader:Ie,fragmentShader:nt,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:k,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:be,batchingColor:be&&B._colorsTexture!==null,instancing:ge,instancingColor:ge&&B.instanceColor!==null,instancingMorph:ge&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Er,alphaToCoverage:!!M.alphaToCoverage,map:Re,matcap:Ve,envMap:I,envMapMode:I&&V.mapping,envMapCubeUVHeight:F,aoMap:Y,lightMap:ne,bumpMap:K,normalMap:J,displacementMap:d&&ce,emissiveMap:se,normalMapObjectSpace:J&&M.normalMapType===am,normalMapTangentSpace:J&&M.normalMapType===El,metalnessMap:ue,roughnessMap:He,anisotropy:Xe,anisotropyMap:Q,clearcoat:C,clearcoatMap:ke,clearcoatNormalMap:ve,clearcoatRoughnessMap:Ne,dispersion:S,iridescence:X,iridescenceMap:Fe,iridescenceThicknessMap:fe,sheen:j,sheenColorMap:Ae,sheenRoughnessMap:Ye,specularMap:ze,specularColorMap:Ee,specularIntensityMap:et,transmission:oe,transmissionMap:O,thicknessMap:xe,gradientMap:Me,opaque:M.transparent===!1&&M.blending===Sr&&M.alphaToCoverage===!1,alphaMap:Le,alphaTest:de,alphaHash:re,combine:M.combine,mapUv:Re&&g(M.map.channel),aoMapUv:Y&&g(M.aoMap.channel),lightMapUv:ne&&g(M.lightMap.channel),bumpMapUv:K&&g(M.bumpMap.channel),normalMapUv:J&&g(M.normalMap.channel),displacementMapUv:ce&&g(M.displacementMap.channel),emissiveMapUv:se&&g(M.emissiveMap.channel),metalnessMapUv:ue&&g(M.metalnessMap.channel),roughnessMapUv:He&&g(M.roughnessMap.channel),anisotropyMapUv:Q&&g(M.anisotropyMap.channel),clearcoatMapUv:ke&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:ve&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ne&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&g(M.sheenRoughnessMap.channel),specularMapUv:ze&&g(M.specularMap.channel),specularColorMapUv:Ee&&g(M.specularColorMap.channel),specularIntensityMapUv:et&&g(M.specularIntensityMap.channel),transmissionMapUv:O&&g(M.transmissionMap.channel),thicknessMapUv:xe&&g(M.thicknessMap.channel),alphaMapUv:Le&&g(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(J||Xe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!L.attributes.uv&&(Re||Le),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ie,skinning:B.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Ce,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ke,decodeVideoTexture:Re&&M.map.isVideoTexture===!0&&ht.getTransfer(M.map.colorSpace)===yt,decodeVideoTextureEmissive:se&&M.emissiveMap.isVideoTexture===!0&&ht.getTransfer(M.emissiveMap.colorSpace)===yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===gi,flipSided:M.side===pn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&M.extensions.multiDraw===!0||be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function u(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(v(b,M),x(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function x(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let b=_[M.type],P;if(b){let N=xi[b];P=xm.clone(N.uniforms)}else P=M.uniforms;return P}function T(M,b){let P;for(let N=0,B=h.length;N<B;N++){let G=h[N];if(G.cacheKey===b){P=G,++P.usedTimes;break}}return P===void 0&&(P=new yb(n,b,M,s),h.push(P)),P}function w(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function A(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:A}}function Mb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Sb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Xm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,m,_,g,p){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:m,groupOrder:_,renderOrder:f.renderOrder,z:g,group:p},n[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=m,u.groupOrder=_,u.renderOrder=f.renderOrder,u.z=g,u.group=p),e++,u}function a(f,d,m,_,g,p){let u=o(f,d,m,_,g,p);m.transmission>0?i.push(u):m.transparent===!0?r.push(u):t.push(u)}function c(f,d,m,_,g,p){let u=o(f,d,m,_,g,p);m.transmission>0?i.unshift(u):m.transparent===!0?r.unshift(u):t.unshift(u)}function l(f,d){t.length>1&&t.sort(f||Sb),i.length>1&&i.sort(d||Xm),r.length>1&&r.sort(d||Xm)}function h(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function Tb(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new qm,n.set(i,[o])):r>=s.length?(o=new qm,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Eb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new je};break;case"SpotLight":t={position:new U,direction:new U,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function wb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ab=0;function Cb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Rb(n){let e=new Eb,t=wb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let r=new U,s=new Et,o=new Et;function a(l){let h=0,f=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let m=0,_=0,g=0,p=0,u=0,v=0,x=0,y=0,T=0,w=0,R=0;l.sort(Cb);for(let M=0,b=l.length;M<b;M++){let P=l[M],N=P.color,B=P.intensity,G=P.distance,L=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*B,f+=N.g*B,d+=N.b*B;else if(P.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(P.sh.coefficients[D],B);R++}else if(P.isDirectionalLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,F=t.get(P);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.directionalShadow[m]=F,i.directionalShadowMap[m]=L,i.directionalShadowMatrix[m]=P.shadow.matrix,v++}i.directional[m]=D,m++}else if(P.isSpotLight){let D=e.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(N).multiplyScalar(B),D.distance=G,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,i.spot[g]=D;let V=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,V.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[g]=V.matrix,P.castShadow){let F=t.get(P);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=L,y++}g++}else if(P.isRectAreaLight){let D=e.get(P);D.color.copy(N).multiplyScalar(B),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=D,p++}else if(P.isPointLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let V=P.shadow,F=t.get(P);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,F.shadowCameraNear=V.camera.near,F.shadowCameraFar=V.camera.far,i.pointShadow[_]=F,i.pointShadowMap[_]=L,i.pointShadowMatrix[_]=P.shadow.matrix,x++}i.point[_]=D,_++}else if(P.isHemisphereLight){let D=e.get(P);D.skyColor.copy(P.color).multiplyScalar(B),D.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[u]=D,u++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==m||A.pointLength!==_||A.spotLength!==g||A.rectAreaLength!==p||A.hemiLength!==u||A.numDirectionalShadows!==v||A.numPointShadows!==x||A.numSpotShadows!==y||A.numSpotMaps!==T||A.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=p,i.point.length=_,i.hemi.length=u,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,A.directionalLength=m,A.pointLength=_,A.spotLength=g,A.rectAreaLength=p,A.hemiLength=u,A.numDirectionalShadows=v,A.numPointShadows=x,A.numSpotShadows=y,A.numSpotMaps=T,A.numLightProbes=R,i.version=Ab++)}function c(l,h){let f=0,d=0,m=0,_=0,g=0,p=h.matrixWorldInverse;for(let u=0,v=l.length;u<v;u++){let x=l[u];if(x.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),f++}else if(x.isSpotLight){let y=i.spot[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),m++}else if(x.isRectAreaLight){let y=i.rectArea[_];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),o.identity(),s.copy(x.matrixWorld),s.premultiply(p),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function Ym(n){let e=new Rb(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Pb(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Ym(n),e.set(r,[a])):s>=o.length?(a=new Ym(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ib=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lb=`uniform sampler2D shadow_pass;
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
}`;function Db(n,e,t){let i=new ws,r=new _e,s=new _e,o=new xt,a=new vc({depthPacking:om}),c=new bc,l={},h=t.maxTextureSize,f={[Ui]:pn,[pn]:Ui,[gi]:gi},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:Ib,fragmentShader:Lb}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let _=new zt;_.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ft(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mu;let u=this.type;this.render=function(w,R,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let M=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(zi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=u!==mi&&this.type===mi,G=u===mi&&this.type!==mi;for(let L=0,D=w.length;L<D;L++){let V=w[L],F=V.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let ee=F.getFrameExtents();if(r.multiply(ee),s.copy(F.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ee.x),r.x=s.x*ee.x,F.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ee.y),r.y=s.y*ee.y,F.mapSize.y=s.y)),F.map===null||B===!0||G===!0){let me=this.type!==mi?{minFilter:zn,magFilter:zn}:{};F.map!==null&&F.map.dispose(),F.map=new pi(r.x,r.y,me),F.map.texture.name=V.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let ae=F.getViewportCount();for(let me=0;me<ae;me++){let Ce=F.getViewport(me);o.set(s.x*Ce.x,s.y*Ce.y,s.x*Ce.z,s.y*Ce.w),N.viewport(o),F.updateMatrices(V,me),i=F.getFrustum(),y(R,A,F.camera,V,this.type)}F.isPointLightShadow!==!0&&this.type===mi&&v(F,A),F.needsUpdate=!1}u=this.type,p.needsUpdate=!1,n.setRenderTarget(M,b,P)};function v(w,R){let A=e.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new pi(r.x,r.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,A,d,g,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,A,m,g,null)}function x(w,R,A,M){let b=null,P=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)b=P;else if(b=A.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=b.uuid,B=R.uuid,G=l[N];G===void 0&&(G={},l[N]=G);let L=G[B];L===void 0&&(L=b.clone(),G[B]=L,R.addEventListener("dispose",T)),b=L}if(b.visible=R.visible,b.wireframe=R.wireframe,M===mi?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:f[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=n.properties.get(b);N.light=A}return b}function y(w,R,A,M,b){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===mi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let B=e.update(w),G=w.material;if(Array.isArray(G)){let L=B.groups;for(let D=0,V=L.length;D<V;D++){let F=L[D],ee=G[F.materialIndex];if(ee&&ee.visible){let ae=x(w,ee,M,b);w.onBeforeShadow(n,w,R,A,B,ae,F),n.renderBufferDirect(A,null,B,ae,w,F),w.onAfterShadow(n,w,R,A,B,ae,F)}}}else if(G.visible){let L=x(w,G,M,b);w.onBeforeShadow(n,w,R,A,B,L,null),n.renderBufferDirect(A,null,B,L,w,null),w.onAfterShadow(n,w,R,A,B,L,null)}}let N=w.children;for(let B=0,G=N.length;B<G;B++)y(N[B],R,A,M,b)}function T(w){w.target.removeEventListener("dispose",T);for(let A in l){let M=l[A],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Ub={[Dc]:Uc,[Nc]:kc,[Fc]:Bc,[Tr]:Oc,[Uc]:Dc,[kc]:Nc,[Bc]:Fc,[Oc]:Tr};function Nb(n,e){function t(){let O=!1,xe=new xt,Me=null,Le=new xt(0,0,0,0);return{setMask:function(de){Me!==de&&!O&&(n.colorMask(de,de,de,de),Me=de)},setLocked:function(de){O=de},setClear:function(de,re,Oe,Ke,St){St===!0&&(de*=Ke,re*=Ke,Oe*=Ke),xe.set(de,re,Oe,Ke),Le.equals(xe)===!1&&(n.clearColor(de,re,Oe,Ke),Le.copy(xe))},reset:function(){O=!1,Me=null,Le.set(-1,0,0,0)}}}function i(){let O=!1,xe=!1,Me=null,Le=null,de=null;return{setReversed:function(re){if(xe!==re){let Oe=e.get("EXT_clip_control");re?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),xe=re;let Ke=de;de=null,this.setClear(Ke)}},getReversed:function(){return xe},setTest:function(re){re?q(n.DEPTH_TEST):ie(n.DEPTH_TEST)},setMask:function(re){Me!==re&&!O&&(n.depthMask(re),Me=re)},setFunc:function(re){if(xe&&(re=Ub[re]),Le!==re){switch(re){case Dc:n.depthFunc(n.NEVER);break;case Uc:n.depthFunc(n.ALWAYS);break;case Nc:n.depthFunc(n.LESS);break;case Tr:n.depthFunc(n.LEQUAL);break;case Fc:n.depthFunc(n.EQUAL);break;case Oc:n.depthFunc(n.GEQUAL);break;case kc:n.depthFunc(n.GREATER);break;case Bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=re}},setLocked:function(re){O=re},setClear:function(re){de!==re&&(xe&&(re=1-re),n.clearDepth(re),de=re)},reset:function(){O=!1,Me=null,Le=null,de=null,xe=!1}}}function r(){let O=!1,xe=null,Me=null,Le=null,de=null,re=null,Oe=null,Ke=null,St=null;return{setTest:function(mt){O||(mt?q(n.STENCIL_TEST):ie(n.STENCIL_TEST))},setMask:function(mt){xe!==mt&&!O&&(n.stencilMask(mt),xe=mt)},setFunc:function(mt,Mi,ui){(Me!==mt||Le!==Mi||de!==ui)&&(n.stencilFunc(mt,Mi,ui),Me=mt,Le=Mi,de=ui)},setOp:function(mt,Mi,ui){(re!==mt||Oe!==Mi||Ke!==ui)&&(n.stencilOp(mt,Mi,ui),re=mt,Oe=Mi,Ke=ui)},setLocked:function(mt){O=mt},setClear:function(mt){St!==mt&&(n.clearStencil(mt),St=mt)},reset:function(){O=!1,xe=null,Me=null,Le=null,de=null,re=null,Oe=null,Ke=null,St=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,m=[],_=null,g=!1,p=null,u=null,v=null,x=null,y=null,T=null,w=null,R=new je(0,0,0),A=0,M=!1,b=null,P=null,N=null,B=null,G=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,V=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=V>=2);let ee=null,ae={},me=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),Ie=new xt().fromArray(me),nt=new xt().fromArray(Ce);function te(O,xe,Me,Le){let de=new Uint8Array(4),re=n.createTexture();n.bindTexture(O,re),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<Me;Oe++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(xe+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return re}let k={};k[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(Tr),K(!1),J(bu),q(n.CULL_FACE),Y(zi);function q(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function ie(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function ge(O,xe){return f[O]!==xe?(n.bindFramebuffer(O,xe),f[O]=xe,O===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=xe),O===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function be(O,xe){let Me=m,Le=!1;if(O){Me=d.get(xe),Me===void 0&&(Me=[],d.set(xe,Me));let de=O.textures;if(Me.length!==de.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let re=0,Oe=de.length;re<Oe;re++)Me[re]=n.COLOR_ATTACHMENT0+re;Me.length=de.length,Le=!0}}else Me[0]!==n.BACK&&(Me[0]=n.BACK,Le=!0);Le&&n.drawBuffers(Me)}function Re(O){return _!==O?(n.useProgram(O),_=O,!0):!1}let Ve={[rr]:n.FUNC_ADD,[Dp]:n.FUNC_SUBTRACT,[Up]:n.FUNC_REVERSE_SUBTRACT};Ve[Np]=n.MIN,Ve[Fp]=n.MAX;let I={[Op]:n.ZERO,[kp]:n.ONE,[Bp]:n.SRC_COLOR,[sc]:n.SRC_ALPHA,[Xp]:n.SRC_ALPHA_SATURATE,[Hp]:n.DST_COLOR,[Vp]:n.DST_ALPHA,[zp]:n.ONE_MINUS_SRC_COLOR,[oc]:n.ONE_MINUS_SRC_ALPHA,[Wp]:n.ONE_MINUS_DST_COLOR,[Gp]:n.ONE_MINUS_DST_ALPHA,[qp]:n.CONSTANT_COLOR,[Yp]:n.ONE_MINUS_CONSTANT_COLOR,[Zp]:n.CONSTANT_ALPHA,[$p]:n.ONE_MINUS_CONSTANT_ALPHA};function Y(O,xe,Me,Le,de,re,Oe,Ke,St,mt){if(O===zi){g===!0&&(ie(n.BLEND),g=!1);return}if(g===!1&&(q(n.BLEND),g=!0),O!==Lp){if(O!==p||mt!==M){if((u!==rr||y!==rr)&&(n.blendEquation(n.FUNC_ADD),u=rr,y=rr),mt)switch(O){case Sr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qo:n.blendFunc(n.ONE,n.ONE);break;case Su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Su:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,x=null,T=null,w=null,R.set(0,0,0),A=0,p=O,M=mt}return}de=de||xe,re=re||Me,Oe=Oe||Le,(xe!==u||de!==y)&&(n.blendEquationSeparate(Ve[xe],Ve[de]),u=xe,y=de),(Me!==v||Le!==x||re!==T||Oe!==w)&&(n.blendFuncSeparate(I[Me],I[Le],I[re],I[Oe]),v=Me,x=Le,T=re,w=Oe),(Ke.equals(R)===!1||St!==A)&&(n.blendColor(Ke.r,Ke.g,Ke.b,St),R.copy(Ke),A=St),p=O,M=!1}function ne(O,xe){O.side===gi?ie(n.CULL_FACE):q(n.CULL_FACE);let Me=O.side===pn;xe&&(Me=!Me),K(Me),O.blending===Sr&&O.transparent===!1?Y(zi):Y(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let Le=O.stencilWrite;a.setTest(Le),Le&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),se(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(O){b!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),b=O)}function J(O){O!==Pp?(q(n.CULL_FACE),O!==P&&(O===bu?n.cullFace(n.BACK):O===Ip?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ie(n.CULL_FACE),P=O}function ce(O){O!==N&&(D&&n.lineWidth(O),N=O)}function se(O,xe,Me){O?(q(n.POLYGON_OFFSET_FILL),(B!==xe||G!==Me)&&(n.polygonOffset(xe,Me),B=xe,G=Me)):ie(n.POLYGON_OFFSET_FILL)}function ue(O){O?q(n.SCISSOR_TEST):ie(n.SCISSOR_TEST)}function He(O){O===void 0&&(O=n.TEXTURE0+L-1),ee!==O&&(n.activeTexture(O),ee=O)}function Xe(O,xe,Me){Me===void 0&&(ee===null?Me=n.TEXTURE0+L-1:Me=ee);let Le=ae[Me];Le===void 0&&(Le={type:void 0,texture:void 0},ae[Me]=Le),(Le.type!==O||Le.texture!==xe)&&(ee!==Me&&(n.activeTexture(Me),ee=Me),n.bindTexture(O,xe||k[O]),Le.type=O,Le.texture=xe)}function C(){let O=ae[ee];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function S(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ne(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Fe(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(O){Ie.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),Ie.copy(O))}function Ye(O){nt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),nt.copy(O))}function ze(O,xe){let Me=l.get(xe);Me===void 0&&(Me=new WeakMap,l.set(xe,Me));let Le=Me.get(O);Le===void 0&&(Le=n.getUniformBlockIndex(xe,O.name),Me.set(O,Le))}function Ee(O,xe){let Le=l.get(xe).get(O);c.get(xe)!==Le&&(n.uniformBlockBinding(xe,Le,O.__bindingPointIndex),c.set(xe,Le))}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ee=null,ae={},f={},d=new WeakMap,m=[],_=null,g=!1,p=null,u=null,v=null,x=null,y=null,T=null,w=null,R=new je(0,0,0),A=0,M=!1,b=null,P=null,N=null,B=null,G=null,Ie.set(0,0,n.canvas.width,n.canvas.height),nt.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:ie,bindFramebuffer:ge,drawBuffers:be,useProgram:Re,setBlending:Y,setMaterial:ne,setFlipSided:K,setCullFace:J,setLineWidth:ce,setPolygonOffset:se,setScissorTest:ue,activeTexture:He,bindTexture:Xe,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:X,texImage2D:Fe,texImage3D:fe,updateUBOMapping:ze,uniformBlockBinding:Ee,texStorage2D:ve,texStorage3D:Ne,texSubImage2D:j,texSubImage3D:oe,compressedTexSubImage2D:Q,compressedTexSubImage3D:ke,scissor:Ae,viewport:Ye,reset:et}}function Fb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,h=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,S){return m?new OffscreenCanvas(C,S):Eo("canvas")}function g(C,S,X){let j=1,oe=Xe(C);if((oe.width>X||oe.height>X)&&(j=X/Math.max(oe.width,oe.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Q=Math.floor(j*oe.width),ke=Math.floor(j*oe.height);f===void 0&&(f=_(Q,ke));let ve=S?_(Q,ke):f;return ve.width=Q,ve.height=ke,ve.getContext("2d").drawImage(C,0,0,Q,ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Q+"x"+ke+")."),ve}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function p(C){return C.generateMipmaps}function u(C){n.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(C,S,X,j,oe=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=S;if(S===n.RED&&(X===n.FLOAT&&(Q=n.R32F),X===n.HALF_FLOAT&&(Q=n.R16F),X===n.UNSIGNED_BYTE&&(Q=n.R8)),S===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.R8UI),X===n.UNSIGNED_SHORT&&(Q=n.R16UI),X===n.UNSIGNED_INT&&(Q=n.R32UI),X===n.BYTE&&(Q=n.R8I),X===n.SHORT&&(Q=n.R16I),X===n.INT&&(Q=n.R32I)),S===n.RG&&(X===n.FLOAT&&(Q=n.RG32F),X===n.HALF_FLOAT&&(Q=n.RG16F),X===n.UNSIGNED_BYTE&&(Q=n.RG8)),S===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RG8UI),X===n.UNSIGNED_SHORT&&(Q=n.RG16UI),X===n.UNSIGNED_INT&&(Q=n.RG32UI),X===n.BYTE&&(Q=n.RG8I),X===n.SHORT&&(Q=n.RG16I),X===n.INT&&(Q=n.RG32I)),S===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),X===n.UNSIGNED_INT&&(Q=n.RGB32UI),X===n.BYTE&&(Q=n.RGB8I),X===n.SHORT&&(Q=n.RGB16I),X===n.INT&&(Q=n.RGB32I)),S===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),X===n.UNSIGNED_INT&&(Q=n.RGBA32UI),X===n.BYTE&&(Q=n.RGBA8I),X===n.SHORT&&(Q=n.RGBA16I),X===n.INT&&(Q=n.RGBA32I)),S===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),S===n.RGBA){let ke=oe?So:ht.getTransfer(j);X===n.FLOAT&&(Q=n.RGBA32F),X===n.HALF_FLOAT&&(Q=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Q=ke===yt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(C,S){let X;return C?S===null||S===lr||S===Us?X=n.DEPTH24_STENCIL8:S===_i?X=n.DEPTH32F_STENCIL8:S===Ls&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===lr||S===Us?X=n.DEPTH_COMPONENT24:S===_i?X=n.DEPTH_COMPONENT32F:S===Ls&&(X=n.DEPTH_COMPONENT16),X}function T(C,S){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==zn&&C.minFilter!==ei?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function w(C){let S=C.target;S.removeEventListener("dispose",w),A(S),S.isVideoTexture&&h.delete(S)}function R(C){let S=C.target;S.removeEventListener("dispose",R),b(S)}function A(C){let S=i.get(C);if(S.__webglInit===void 0)return;let X=C.source,j=d.get(X);if(j){let oe=j[S.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&M(C),Object.keys(j).length===0&&d.delete(X)}i.remove(C)}function M(C){let S=i.get(C);n.deleteTexture(S.__webglTexture);let X=C.source,j=d.get(X);delete j[S.__cacheKey],o.memory.textures--}function b(C){let S=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let oe=0;oe<S.__webglFramebuffer[j].length;oe++)n.deleteFramebuffer(S.__webglFramebuffer[j][oe]);else n.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)n.deleteFramebuffer(S.__webglFramebuffer[j]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let X=C.textures;for(let j=0,oe=X.length;j<oe;j++){let Q=i.get(X[j]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(X[j])}i.remove(C)}let P=0;function N(){P=0}function B(){let C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function G(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function L(C,S){let X=i.get(C);if(C.isVideoTexture&&ue(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(X,C,S);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+S)}function D(C,S){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){k(X,C,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+S)}function V(C,S){let X=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){k(X,C,S);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+S)}function F(C,S){let X=i.get(C);if(C.version>0&&X.__version!==C.version){q(X,C,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+S)}let ee={[_s]:n.REPEAT,[ir]:n.CLAMP_TO_EDGE,[ac]:n.MIRRORED_REPEAT},ae={[zn]:n.NEAREST,[rm]:n.NEAREST_MIPMAP_NEAREST,[ta]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[Wc]:n.LINEAR_MIPMAP_NEAREST,[cr]:n.LINEAR_MIPMAP_LINEAR},me={[cm]:n.NEVER,[pm]:n.ALWAYS,[lm]:n.LESS,[Uu]:n.LEQUAL,[hm]:n.EQUAL,[dm]:n.GEQUAL,[um]:n.GREATER,[fm]:n.NOTEQUAL};function Ce(C,S){if(S.type===_i&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===ei||S.magFilter===Wc||S.magFilter===ta||S.magFilter===cr||S.minFilter===ei||S.minFilter===Wc||S.minFilter===ta||S.minFilter===cr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ee[S.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ee[S.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ee[S.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ae[S.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ae[S.minFilter]),S.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,me[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===zn||S.minFilter!==ta&&S.minFilter!==cr||S.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ie(C,S){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",w));let j=S.source,oe=d.get(j);oe===void 0&&(oe={},d.set(j,oe));let Q=G(S);if(Q!==C.__cacheKey){oe[Q]===void 0&&(oe[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),oe[Q].usedTimes++;let ke=oe[C.__cacheKey];ke!==void 0&&(oe[C.__cacheKey].usedTimes--,ke.usedTimes===0&&M(S)),C.__cacheKey=Q,C.__webglTexture=oe[Q].texture}return X}function nt(C,S,X){return Math.floor(Math.floor(C/X)/S)}function te(C,S,X,j){let Q=C.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,X,j,S.data);else{Q.sort((fe,Ae)=>fe.start-Ae.start);let ke=0;for(let fe=1;fe<Q.length;fe++){let Ae=Q[ke],Ye=Q[fe],ze=Ae.start+Ae.count,Ee=nt(Ye.start,S.width,4),et=nt(Ae.start,S.width,4);Ye.start<=ze+1&&Ee===et&&nt(Ye.start+Ye.count-1,S.width,4)===Ee?Ae.count=Math.max(Ae.count,Ye.start+Ye.count-Ae.start):(++ke,Q[ke]=Ye)}Q.length=ke+1;let ve=n.getParameter(n.UNPACK_ROW_LENGTH),Ne=n.getParameter(n.UNPACK_SKIP_PIXELS),Fe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let fe=0,Ae=Q.length;fe<Ae;fe++){let Ye=Q[fe],ze=Math.floor(Ye.start/4),Ee=Math.ceil(Ye.count/4),et=ze%S.width,O=Math.floor(ze/S.width),xe=Ee,Me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,et),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),t.texSubImage2D(n.TEXTURE_2D,0,et,O,xe,Me,X,j,S.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ve),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,Fe)}}function k(C,S,X){let j=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=n.TEXTURE_3D);let oe=Ie(C,S),Q=S.source;t.bindTexture(j,C.__webglTexture,n.TEXTURE0+X);let ke=i.get(Q);if(Q.version!==ke.__version||oe===!0){t.activeTexture(n.TEXTURE0+X);let ve=ht.getPrimaries(ht.workingColorSpace),Ne=S.colorSpace===Gi?null:ht.getPrimaries(S.colorSpace),Fe=S.colorSpace===Gi||ve===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let fe=g(S.image,!1,r.maxTextureSize);fe=He(S,fe);let Ae=s.convert(S.format,S.colorSpace),Ye=s.convert(S.type),ze=x(S.internalFormat,Ae,Ye,S.colorSpace,S.isVideoTexture);Ce(j,S);let Ee,et=S.mipmaps,O=S.isVideoTexture!==!0,xe=ke.__version===void 0||oe===!0,Me=Q.dataReady,Le=T(S,fe);if(S.isDepthTexture)ze=y(S.format===Ns,S.type),xe&&(O?t.texStorage2D(n.TEXTURE_2D,1,ze,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,ze,fe.width,fe.height,0,Ae,Ye,null));else if(S.isDataTexture)if(et.length>0){O&&xe&&t.texStorage2D(n.TEXTURE_2D,Le,ze,et[0].width,et[0].height);for(let de=0,re=et.length;de<re;de++)Ee=et[de],O?Me&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Ae,Ye,Ee.data):t.texImage2D(n.TEXTURE_2D,de,ze,Ee.width,Ee.height,0,Ae,Ye,Ee.data);S.generateMipmaps=!1}else O?(xe&&t.texStorage2D(n.TEXTURE_2D,Le,ze,fe.width,fe.height),Me&&te(S,fe,Ae,Ye)):t.texImage2D(n.TEXTURE_2D,0,ze,fe.width,fe.height,0,Ae,Ye,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){O&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,ze,et[0].width,et[0].height,fe.depth);for(let de=0,re=et.length;de<re;de++)if(Ee=et[de],S.format!==Wn)if(Ae!==null)if(O){if(Me)if(S.layerUpdates.size>0){let Oe=Hu(Ee.width,Ee.height,S.format,S.type);for(let Ke of S.layerUpdates){let St=Ee.data.subarray(Ke*Oe/Ee.data.BYTES_PER_ELEMENT,(Ke+1)*Oe/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ke,Ee.width,Ee.height,1,Ae,St)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,fe.depth,Ae,Ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,ze,Ee.width,Ee.height,fe.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,fe.depth,Ae,Ye,Ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,ze,Ee.width,Ee.height,fe.depth,0,Ae,Ye,Ee.data)}else{O&&xe&&t.texStorage2D(n.TEXTURE_2D,Le,ze,et[0].width,et[0].height);for(let de=0,re=et.length;de<re;de++)Ee=et[de],S.format!==Wn?Ae!==null?O?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(n.TEXTURE_2D,de,ze,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Me&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Ae,Ye,Ee.data):t.texImage2D(n.TEXTURE_2D,de,ze,Ee.width,Ee.height,0,Ae,Ye,Ee.data)}else if(S.isDataArrayTexture)if(O){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Le,ze,fe.width,fe.height,fe.depth),Me)if(S.layerUpdates.size>0){let de=Hu(fe.width,fe.height,S.format,S.type);for(let re of S.layerUpdates){let Oe=fe.data.subarray(re*de/fe.data.BYTES_PER_ELEMENT,(re+1)*de/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,re,fe.width,fe.height,1,Ae,Ye,Oe)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ae,Ye,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ze,fe.width,fe.height,fe.depth,0,Ae,Ye,fe.data);else if(S.isData3DTexture)O?(xe&&t.texStorage3D(n.TEXTURE_3D,Le,ze,fe.width,fe.height,fe.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ae,Ye,fe.data)):t.texImage3D(n.TEXTURE_3D,0,ze,fe.width,fe.height,fe.depth,0,Ae,Ye,fe.data);else if(S.isFramebufferTexture){if(xe)if(O)t.texStorage2D(n.TEXTURE_2D,Le,ze,fe.width,fe.height);else{let de=fe.width,re=fe.height;for(let Oe=0;Oe<Le;Oe++)t.texImage2D(n.TEXTURE_2D,Oe,ze,de,re,0,Ae,Ye,null),de>>=1,re>>=1}}else if(et.length>0){if(O&&xe){let de=Xe(et[0]);t.texStorage2D(n.TEXTURE_2D,Le,ze,de.width,de.height)}for(let de=0,re=et.length;de<re;de++)Ee=et[de],O?Me&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Ae,Ye,Ee):t.texImage2D(n.TEXTURE_2D,de,ze,Ae,Ye,Ee);S.generateMipmaps=!1}else if(O){if(xe){let de=Xe(fe);t.texStorage2D(n.TEXTURE_2D,Le,ze,de.width,de.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae,Ye,fe)}else t.texImage2D(n.TEXTURE_2D,0,ze,Ae,Ye,fe);p(S)&&u(j),ke.__version=Q.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function q(C,S,X){if(S.image.length!==6)return;let j=Ie(C,S),oe=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);let Q=i.get(oe);if(oe.version!==Q.__version||j===!0){t.activeTexture(n.TEXTURE0+X);let ke=ht.getPrimaries(ht.workingColorSpace),ve=S.colorSpace===Gi?null:ht.getPrimaries(S.colorSpace),Ne=S.colorSpace===Gi||ke===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Fe=S.isCompressedTexture||S.image[0].isCompressedTexture,fe=S.image[0]&&S.image[0].isDataTexture,Ae=[];for(let re=0;re<6;re++)!Fe&&!fe?Ae[re]=g(S.image[re],!0,r.maxCubemapSize):Ae[re]=fe?S.image[re].image:S.image[re],Ae[re]=He(S,Ae[re]);let Ye=Ae[0],ze=s.convert(S.format,S.colorSpace),Ee=s.convert(S.type),et=x(S.internalFormat,ze,Ee,S.colorSpace),O=S.isVideoTexture!==!0,xe=Q.__version===void 0||j===!0,Me=oe.dataReady,Le=T(S,Ye);Ce(n.TEXTURE_CUBE_MAP,S);let de;if(Fe){O&&xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,et,Ye.width,Ye.height);for(let re=0;re<6;re++){de=Ae[re].mipmaps;for(let Oe=0;Oe<de.length;Oe++){let Ke=de[Oe];S.format!==Wn?ze!==null?O?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe,0,0,Ke.width,Ke.height,ze,Ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe,et,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe,0,0,Ke.width,Ke.height,ze,Ee,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe,et,Ke.width,Ke.height,0,ze,Ee,Ke.data)}}}else{if(de=S.mipmaps,O&&xe){de.length>0&&Le++;let re=Xe(Ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Le,et,re.width,re.height)}for(let re=0;re<6;re++)if(fe){O?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ae[re].width,Ae[re].height,ze,Ee,Ae[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,et,Ae[re].width,Ae[re].height,0,ze,Ee,Ae[re].data);for(let Oe=0;Oe<de.length;Oe++){let St=de[Oe].image[re].image;O?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe+1,0,0,St.width,St.height,ze,Ee,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe+1,et,St.width,St.height,0,ze,Ee,St.data)}}else{O?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ze,Ee,Ae[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,et,ze,Ee,Ae[re]);for(let Oe=0;Oe<de.length;Oe++){let Ke=de[Oe];O?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe+1,0,0,ze,Ee,Ke.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,Oe+1,et,ze,Ee,Ke.image[re])}}}p(S)&&u(n.TEXTURE_CUBE_MAP),Q.__version=oe.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ie(C,S,X,j,oe,Q){let ke=s.convert(X.format,X.colorSpace),ve=s.convert(X.type),Ne=x(X.internalFormat,ke,ve,X.colorSpace),Fe=i.get(S),fe=i.get(X);if(fe.__renderTarget=S,!Fe.__hasExternalTextures){let Ae=Math.max(1,S.width>>Q),Ye=Math.max(1,S.height>>Q);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,Q,Ne,Ae,Ye,S.depth,0,ke,ve,null):t.texImage2D(oe,Q,Ne,Ae,Ye,0,ke,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),se(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,oe,fe.__webglTexture,0,ce(S)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,oe,fe.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(C,S,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),S.depthBuffer){let j=S.depthTexture,oe=j&&j.isDepthTexture?j.type:null,Q=y(S.stencilBuffer,oe),ke=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=ce(S);se(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,Q,S.width,S.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,Q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ke,n.RENDERBUFFER,C)}else{let j=S.textures;for(let oe=0;oe<j.length;oe++){let Q=j[oe],ke=s.convert(Q.format,Q.colorSpace),ve=s.convert(Q.type),Ne=x(Q.internalFormat,ke,ve,Q.colorSpace),Fe=ce(S);X&&se(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,Ne,S.width,S.height):se(S)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,Ne,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,Ne,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),L(S.depthTexture,0);let oe=j.__webglTexture,Q=ce(S);if(S.depthTexture.format===xs)se(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(S.depthTexture.format===Ns)se(S)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Re(C){let S=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){let oe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",oe)};j.addEventListener("dispose",oe),S.__depthDisposeCallback=oe}S.__boundDepthTexture=j}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let j=C.texture.mipmaps;j&&j.length>0?be(S.__webglFramebuffer[0],C):be(S.__webglFramebuffer,C)}else if(X){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=n.createRenderbuffer(),ge(S.__webglDepthbuffer[j],C,!1);else{let oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Q)}}else{let j=C.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ge(S.__webglDepthbuffer,C,!1);else{let oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(C,S,X){let j=i.get(C);S!==void 0&&ie(j.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Re(C)}function I(C){let S=C.texture,X=i.get(C),j=i.get(S);C.addEventListener("dispose",R);let oe=C.textures,Q=C.isWebGLCubeRenderTarget===!0,ke=oe.length>1;if(ke||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=S.version,o.memory.textures++),Q){X.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[ve]=[];for(let Ne=0;Ne<S.mipmaps.length;Ne++)X.__webglFramebuffer[ve][Ne]=n.createFramebuffer()}else X.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let ve=0;ve<S.mipmaps.length;ve++)X.__webglFramebuffer[ve]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ke)for(let ve=0,Ne=oe.length;ve<Ne;ve++){let Fe=i.get(oe[ve]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&se(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ve=0;ve<oe.length;ve++){let Ne=oe[ve];X.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ve]);let Fe=s.convert(Ne.format,Ne.colorSpace),fe=s.convert(Ne.type),Ae=x(Ne.internalFormat,Fe,fe,Ne.colorSpace,C.isXRRenderTarget===!0),Ye=ce(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,Ae,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,X.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,S);for(let ve=0;ve<6;ve++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)ie(X.__webglFramebuffer[ve][Ne],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ne);else ie(X.__webglFramebuffer[ve],C,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(S)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ke){for(let ve=0,Ne=oe.length;ve<Ne;ve++){let Fe=oe[ve],fe=i.get(Fe),Ae=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ae=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,fe.__webglTexture),Ce(Ae,Fe),ie(X.__webglFramebuffer,C,Fe,n.COLOR_ATTACHMENT0+ve,Ae,0),p(Fe)&&u(Ae)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ve=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,j.__webglTexture),Ce(ve,S),S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)ie(X.__webglFramebuffer[Ne],C,S,n.COLOR_ATTACHMENT0,ve,Ne);else ie(X.__webglFramebuffer,C,S,n.COLOR_ATTACHMENT0,ve,0);p(S)&&u(ve),t.unbindTexture()}C.depthBuffer&&Re(C)}function Y(C){let S=C.textures;for(let X=0,j=S.length;X<j;X++){let oe=S[X];if(p(oe)){let Q=v(C),ke=i.get(oe).__webglTexture;t.bindTexture(Q,ke),u(Q),t.unbindTexture()}}}let ne=[],K=[];function J(C){if(C.samples>0){if(se(C)===!1){let S=C.textures,X=C.width,j=C.height,oe=n.COLOR_BUFFER_BIT,Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=i.get(C),ve=S.length>1;if(ve)for(let Fe=0;Fe<S.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ke.__webglMultisampledFramebuffer);let Ne=C.texture.mipmaps;Ne&&Ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let Fe=0;Fe<S.length;Fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Fe]);let fe=i.get(S[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,fe,0)}n.blitFramebuffer(0,0,X,j,0,0,X,j,oe,n.NEAREST),c===!0&&(ne.length=0,K.length=0,ne.push(n.COLOR_ATTACHMENT0+Fe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ne.push(Q),K.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let Fe=0;Fe<S.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,ke.__webglColorRenderbuffer[Fe]);let fe=i.get(S[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ke.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ke.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function ce(C){return Math.min(r.maxSamples,C.samples)}function se(C){let S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ue(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function He(C,S){let X=C.colorSpace,j=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Er&&X!==Gi&&(ht.getTransfer(X)===yt?(j!==Wn||oe!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function Xe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=Ve,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=se}function Ob(n,e){function t(i,r=Gi){let s,o=ht.getTransfer(r);if(i===ai)return n.UNSIGNED_BYTE;if(i===qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wu)return n.BYTE;if(i===Au)return n.SHORT;if(i===Ls)return n.UNSIGNED_SHORT;if(i===Xc)return n.INT;if(i===lr)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===Ds)return n.HALF_FLOAT;if(i===Pu)return n.ALPHA;if(i===Iu)return n.RGB;if(i===Wn)return n.RGBA;if(i===xs)return n.DEPTH_COMPONENT;if(i===Ns)return n.DEPTH_STENCIL;if(i===Lu)return n.RED;if(i===Zc)return n.RED_INTEGER;if(i===Du)return n.RG;if(i===$c)return n.RG_INTEGER;if(i===jc)return n.RGBA_INTEGER;if(i===na||i===ia||i===ra||i===sa)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===na)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===na)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ra)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jc||i===Kc||i===Qc||i===el)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Jc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Qc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===el)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tl||i===nl||i===il)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===tl||i===nl)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===il)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rl||i===sl||i===ol||i===al||i===cl||i===ll||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===_l)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===rl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ol)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===al)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ll)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ul)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ml)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gl)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xl||i===yl||i===vl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===xl)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bl||i===Ml||i===Sl||i===Tl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===bl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ml)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bb=`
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

}`,nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new No(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new An({vertexShader:kb,fragmentShader:Bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends Ni{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,m=null,_=null,g=typeof XRWebGLBinding<"u",p=new nf,u={},v=t.getContextAttributes(),x=null,y=null,T=[],w=[],R=new _e,A=null,M=new Zt;M.viewport=new xt;let b=new Zt;b.viewport=new xt;let P=[M,b],N=new Ic,B=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let q=T[k];return q===void 0&&(q=new Ss,T[k]=q),q.getTargetRaySpace()},this.getControllerGrip=function(k){let q=T[k];return q===void 0&&(q=new Ss,T[k]=q),q.getGripSpace()},this.getHand=function(k){let q=T[k];return q===void 0&&(q=new Ss,T[k]=q),q.getHandSpace()};function L(k){let q=w.indexOf(k.inputSource);if(q===-1)return;let ie=T[q];ie!==void 0&&(ie.update(k.inputSource,k.frame,l||o),ie.dispatchEvent({type:k.type,data:k.inputSource}))}function D(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",V);for(let k=0;k<T.length;k++){let q=w[k];q!==null&&(w[k]=null,T[k].disconnect(q))}B=null,G=null,p.reset();for(let k in u)delete u[k];e.setRenderTarget(x),m=null,d=null,f=null,r=null,y=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",D),r.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,ge=null,be=null;v.depth&&(be=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=v.stencil?Ns:xs,ge=v.stencil?Us:lr);let Re={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Re),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pi(d.textureWidth,d.textureHeight,{format:Wn,type:ai,depthTexture:new Uo(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new pi(m.framebufferWidth,m.framebufferHeight,{format:Wn,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function V(k){for(let q=0;q<k.removed.length;q++){let ie=k.removed[q],ge=w.indexOf(ie);ge>=0&&(w[ge]=null,T[ge].disconnect(ie))}for(let q=0;q<k.added.length;q++){let ie=k.added[q],ge=w.indexOf(ie);if(ge===-1){for(let Re=0;Re<T.length;Re++)if(Re>=w.length){w.push(ie),ge=Re;break}else if(w[Re]===null){w[Re]=ie,ge=Re;break}if(ge===-1)break}let be=T[ge];be&&be.connect(ie)}}let F=new U,ee=new U;function ae(k,q,ie){F.setFromMatrixPosition(q.matrixWorld),ee.setFromMatrixPosition(ie.matrixWorld);let ge=F.distanceTo(ee),be=q.projectionMatrix.elements,Re=ie.projectionMatrix.elements,Ve=be[14]/(be[10]-1),I=be[14]/(be[10]+1),Y=(be[9]+1)/be[5],ne=(be[9]-1)/be[5],K=(be[8]-1)/be[0],J=(Re[8]+1)/Re[0],ce=Ve*K,se=Ve*J,ue=ge/(-K+J),He=ue*-K;if(q.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(He),k.translateZ(ue),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),be[10]===-1)k.projectionMatrix.copy(q.projectionMatrix),k.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Xe=Ve+ue,C=I+ue,S=ce-He,X=se+(ge-He),j=Y*I/C*Xe,oe=ne*I/C*Xe;k.projectionMatrix.makePerspective(S,X,j,oe,Xe,C),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function me(k,q){q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let q=k.near,ie=k.far;p.texture!==null&&(p.depthNear>0&&(q=p.depthNear),p.depthFar>0&&(ie=p.depthFar)),N.near=b.near=M.near=q,N.far=b.far=M.far=ie,(B!==N.near||G!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,G=N.far),N.layers.mask=k.layers.mask|6,M.layers.mask=N.layers.mask&3,b.layers.mask=N.layers.mask&5;let ge=k.parent,be=N.cameras;me(N,ge);for(let Re=0;Re<be.length;Re++)me(be[Re],ge);be.length===2?ae(N,M,b):N.projectionMatrix.copy(M.projectionMatrix),Ce(k,N,ge)};function Ce(k,q,ie){ie===null?k.matrix.copy(q.matrixWorld):(k.matrix.copy(ie.matrixWorld),k.matrix.invert(),k.matrix.multiply(q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(q.projectionMatrix),k.projectionMatrixInverse.copy(q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=wr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(k){c=k,d!==null&&(d.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(k){return u[k]};let Ie=null;function nt(k,q){if(h=q.getViewerPose(l||o),_=q,h!==null){let ie=h.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let ge=!1;ie.length!==N.cameras.length&&(N.cameras.length=0,ge=!0);for(let I=0;I<ie.length;I++){let Y=ie[I],ne=null;if(m!==null)ne=m.getViewport(Y);else{let J=f.getViewSubImage(d,Y);ne=J.viewport,I===0&&(e.setRenderTargetTextures(y,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(y))}let K=P[I];K===void 0&&(K=new Zt,K.layers.enable(I),K.viewport=new xt,P[I]=K),K.matrix.fromArray(Y.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Y.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(ne.x,ne.y,ne.width,ne.height),I===0&&(N.matrix.copy(K.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ge===!0&&N.cameras.push(K)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let I=f.getDepthInformation(ie[0]);I&&I.isValid&&I.texture&&p.init(I,r.renderState)}if(be&&be.includes("camera-access")&&g){e.state.unbindTexture(),f=i.getBinding();for(let I=0;I<ie.length;I++){let Y=ie[I].camera;if(Y){let ne=u[Y];ne||(ne=new No,u[Y]=ne);let K=f.getCameraImage(Y);ne.sourceTexture=K}}}}for(let ie=0;ie<T.length;ie++){let ge=w[ie],be=T[ie];ge!==null&&be!==void 0&&be.update(ge,q,l||o)}Ie&&Ie(k,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),_=null}let te=new Zm;te.setAnimationLoop(nt),this.setAnimationLoop=function(k){Ie=k},this.dispose=function(){}}},Or=new Vn,zb=new Et;function Vb(n,e){function t(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function i(p,u){u.color.getRGB(p.fogColor.value,Bu(n)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function r(p,u,v,x,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(p,u):u.isMeshToonMaterial?(s(p,u),f(p,u)):u.isMeshPhongMaterial?(s(p,u),h(p,u)):u.isMeshStandardMaterial?(s(p,u),d(p,u),u.isMeshPhysicalMaterial&&m(p,u,y)):u.isMeshMatcapMaterial?(s(p,u),_(p,u)):u.isMeshDepthMaterial?s(p,u):u.isMeshDistanceMaterial?(s(p,u),g(p,u)):u.isMeshNormalMaterial?s(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?c(p,u,v,x):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,t(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===pn&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,t(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===pn&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,t(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,t(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let v=e.get(u),x=v.envMap,y=v.envMapRotation;x&&(p.envMap.value=x,Or.copy(y),Or.x*=-1,Or.y*=-1,Or.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),p.envMapRotation.value.setFromMatrix4(zb.makeRotationFromEuler(Or)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap&&(p.lightMap.value=u.lightMap,p.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,p.lightMapTransform)),u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,v,x){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*v,p.scale.value=x*.5,u.map&&(p.map.value=u.map,t(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,t(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,t(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function f(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function d(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,p.roughnessMapTransform)),u.envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,v){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===pn&&p.clearcoatNormalScale.value.negate())),u.dispersion>0&&(p.dispersion.value=u.dispersion),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,u){u.matcap&&(p.matcap.value=u.matcap)}function g(p,u){let v=e.get(u).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Gb(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,x){let y=x.program;i.uniformBlockBinding(v,y)}function l(v,x){let y=r[v.id];y===void 0&&(_(v),y=h(v),r[v.id]=y,v.addEventListener("dispose",p));let T=x.program;i.updateUBOMapping(v,T);let w=e.render.frame;s[v.id]!==w&&(d(v),s[v.id]=w)}function h(v){let x=f();v.__bindingPointIndex=x;let y=n.createBuffer(),T=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let x=r[v.id],y=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,R=y.length;w<R;w++){let A=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,b=A.length;M<b;M++){let P=A[M];if(m(P,w,M,T)===!0){let N=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],G=0;for(let L=0;L<B.length;L++){let D=B[L],V=g(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,N+G,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,G),G+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(v,x,y,T){let w=v.value,R=x+"_"+y;if(T[R]===void 0)return typeof w=="number"||typeof w=="boolean"?T[R]=w:T[R]=w.clone(),!0;{let A=T[R];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return T[R]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function _(v){let x=v.uniforms,y=0,T=16;for(let R=0,A=x.length;R<A;R++){let M=Array.isArray(x[R])?x[R]:[x[R]];for(let b=0,P=M.length;b<P;b++){let N=M[b],B=Array.isArray(N.value)?N.value:[N.value];for(let G=0,L=B.length;G<L;G++){let D=B[G],V=g(D),F=y%T,ee=F%V.boundary,ae=F+ee;y+=ee,ae!==0&&T-ae<V.storage&&(y+=T-ae),N.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=V.storage}}}let w=y%T;return w>0&&(y+=T-w),v.__size=y,v.__cache={},this}function g(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){let x=v.target;x.removeEventListener("dispose",p);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function u(){for(let v in r)n.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:c,update:l,dispose:u}}var Bs=class{constructor(e={}){let{canvas:t=mm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=new Uint32Array(4),g=new Int32Array(4),p=null,u=null,v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=Tt;let w=0,R=0,A=null,M=-1,b=null,P=new xt,N=new xt,B=null,G=new je(0),L=0,D=t.width,V=t.height,F=1,ee=null,ae=null,me=new xt(0,0,D,V),Ce=new xt(0,0,D,V),Ie=!1,nt=new ws,te=!1,k=!1,q=new Et,ie=new U,ge=new xt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ve(){return A===null?F:1}let I=i;function Y(E,H){return t.getContext(E,H)}try{let E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",de,!1),I===null){let H="webgl2";if(I=Y(H,E),I===null)throw Y(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ne,K,J,ce,se,ue,He,Xe,C,S,X,j,oe,Q,ke,ve,Ne,Fe,fe,Ae,Ye,ze,Ee,et;function O(){ne=new o1(I),ne.init(),ze=new Ob(I,ne),K=new Qv(I,ne,e,ze),J=new Nb(I,ne),K.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),ce=new l1(I),se=new Mb,ue=new Fb(I,ne,J,se,K,ze,ce),He=new t1(y),Xe=new s1(y),C=new mx(I),Ee=new Jv(I,C),S=new a1(I,C,ce,Ee),X=new u1(I,S,C,ce),fe=new h1(I,K,ue),ve=new e1(se),j=new bb(y,He,Xe,ne,K,Ee,ve),oe=new Vb(y,se),Q=new Tb,ke=new Pb(ne),Fe=new jv(y,He,Xe,J,X,m,c),Ne=new Db(y,X,K),et=new Gb(I,ce,K,J),Ae=new Kv(I,ne,ce),Ye=new c1(I,ne,ce),ce.programs=j.programs,y.capabilities=K,y.extensions=ne,y.properties=se,y.renderLists=Q,y.shadowMap=Ne,y.state=J,y.info=ce}O();let xe=new rf(y,I);this.xr=xe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=ne.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ne.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(D,V,!1))},this.getSize=function(E){return E.set(D,V)},this.setSize=function(E,H,Z=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,V=H,t.width=Math.floor(E*F),t.height=Math.floor(H*F),Z===!0&&(t.style.width=E+"px",t.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(D*F,V*F).floor()},this.setDrawingBufferSize=function(E,H,Z){D=E,V=H,F=Z,t.width=Math.floor(E*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(me)},this.setViewport=function(E,H,Z,$){E.isVector4?me.set(E.x,E.y,E.z,E.w):me.set(E,H,Z,$),J.viewport(P.copy(me).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(Ce)},this.setScissor=function(E,H,Z,$){E.isVector4?Ce.set(E.x,E.y,E.z,E.w):Ce.set(E,H,Z,$),J.scissor(N.copy(Ce).multiplyScalar(F).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(E){J.setScissorTest(Ie=E)},this.setOpaqueSort=function(E){ee=E},this.setTransparentSort=function(E){ae=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,Z=!0){let $=0;if(E){let W=!1;if(A!==null){let pe=A.texture.format;W=pe===jc||pe===$c||pe===Zc}if(W){let pe=A.texture.type,we=pe===ai||pe===lr||pe===Ls||pe===Us||pe===qc||pe===Yc,Ue=Fe.getClearColor(),Pe=Fe.getClearAlpha(),qe=Ue.r,$e=Ue.g,Ge=Ue.b;we?(_[0]=qe,_[1]=$e,_[2]=Ge,_[3]=Pe,I.clearBufferuiv(I.COLOR,0,_)):(g[0]=qe,g[1]=$e,g[2]=Ge,g[3]=Pe,I.clearBufferiv(I.COLOR,0,g))}else $|=I.COLOR_BUFFER_BIT}H&&($|=I.DEPTH_BUFFER_BIT),Z&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Fe.dispose(),Q.dispose(),ke.dispose(),se.dispose(),He.dispose(),Xe.dispose(),X.dispose(),Ee.dispose(),et.dispose(),j.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",ui),xe.removeEventListener("sessionend",Td),gr.stop()};function Me(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=ce.autoReset,H=Ne.enabled,Z=Ne.autoUpdate,$=Ne.needsUpdate,W=Ne.type;O(),ce.autoReset=E,Ne.enabled=H,Ne.autoUpdate=Z,Ne.needsUpdate=$,Ne.type=W}function de(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function re(E){let H=E.target;H.removeEventListener("dispose",re),Oe(H)}function Oe(E){Ke(E),se.remove(E)}function Ke(E){let H=se.get(E).programs;H!==void 0&&(H.forEach(function(Z){j.releaseProgram(Z)}),E.isShaderMaterial&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,Z,$,W,pe){H===null&&(H=be);let we=W.isMesh&&W.matrixWorld.determinant()<0,Ue=mg(E,H,Z,$,W);J.setMaterial($,we);let Pe=Z.index,qe=1;if($.wireframe===!0){if(Pe=S.getWireframeAttribute(Z),Pe===void 0)return;qe=2}let $e=Z.drawRange,Ge=Z.attributes.position,ct=$e.start*qe,vt=($e.start+$e.count)*qe;pe!==null&&(ct=Math.max(ct,pe.start*qe),vt=Math.min(vt,(pe.start+pe.count)*qe)),Pe!==null?(ct=Math.max(ct,0),vt=Math.min(vt,Pe.count)):Ge!=null&&(ct=Math.max(ct,0),vt=Math.min(vt,Ge.count));let Ft=vt-ct;if(Ft<0||Ft===1/0)return;Ee.setup(W,$,Ue,Z,Pe);let wt,Mt=Ae;if(Pe!==null&&(wt=C.get(Pe),Mt=Ye,Mt.setIndex(wt)),W.isMesh)$.wireframe===!0?(J.setLineWidth($.wireframeLinewidth*Ve()),Mt.setMode(I.LINES)):Mt.setMode(I.TRIANGLES);else if(W.isLine){let We=$.linewidth;We===void 0&&(We=1),J.setLineWidth(We*Ve()),W.isLineSegments?Mt.setMode(I.LINES):W.isLineLoop?Mt.setMode(I.LINE_LOOP):Mt.setMode(I.LINE_STRIP)}else W.isPoints?Mt.setMode(I.POINTS):W.isSprite&&Mt.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))Mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let We=W._multiDrawStarts,It=W._multiDrawCounts,ut=W._multiDrawCount,Sn=Pe?C.get(Pe).bytesPerElement:1,Jr=se.get($).currentProgram.getUniforms();for(let Tn=0;Tn<ut;Tn++)Jr.setValue(I,"_gl_DrawID",Tn),Mt.render(We[Tn]/Sn,It[Tn])}else if(W.isInstancedMesh)Mt.renderInstances(ct,Ft,W.count);else if(Z.isInstancedBufferGeometry){let We=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,It=Math.min(Z.instanceCount,We);Mt.renderInstances(ct,Ft,It)}else Mt.render(ct,Ft)};function St(E,H,Z){E.transparent===!0&&E.side===gi&&E.forceSinglePass===!1?(E.side=pn,E.needsUpdate=!0,Ma(E,H,Z),E.side=Ui,E.needsUpdate=!0,Ma(E,H,Z),E.side=gi):Ma(E,H,Z)}this.compile=function(E,H,Z=null){Z===null&&(Z=E),u=ke.get(Z),u.init(H),x.push(u),Z.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(u.pushLight(W),W.castShadow&&u.pushShadow(W))}),E!==Z&&E.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(u.pushLight(W),W.castShadow&&u.pushShadow(W))}),u.setupLights();let $=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pe=W.material;if(pe)if(Array.isArray(pe))for(let we=0;we<pe.length;we++){let Ue=pe[we];St(Ue,Z,W),$.add(Ue)}else St(pe,Z,W),$.add(pe)}),u=x.pop(),$},this.compileAsync=function(E,H,Z=null){let $=this.compile(E,H,Z);return new Promise(W=>{function pe(){if($.forEach(function(we){se.get(we).currentProgram.isReady()&&$.delete(we)}),$.size===0){W(E);return}setTimeout(pe,10)}ne.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let mt=null;function Mi(E){mt&&mt(E)}function ui(){gr.stop()}function Td(){gr.start()}let gr=new Zm;gr.setAnimationLoop(Mi),typeof self<"u"&&gr.setContext(self),this.setAnimationLoop=function(E){mt=E,xe.setAnimationLoop(E),E===null?gr.stop():gr.start()},xe.addEventListener("sessionstart",ui),xe.addEventListener("sessionend",Td),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(H),H=xe.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,H,A),u=ke.get(E,x.length),u.init(H),x.push(u),q.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),nt.setFromProjectionMatrix(q,Qn,H.reversedDepth),k=this.localClippingEnabled,te=ve.init(this.clippingPlanes,k),p=Q.get(E,v.length),p.init(),v.push(p),xe.enabled===!0&&xe.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&vh(pe,H,-1/0,y.sortObjects)}vh(E,H,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(ee,ae),Re=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Re&&Fe.addToRenderList(p,E),this.info.render.frame++,te===!0&&ve.beginShadows();let Z=u.state.shadowsArray;Ne.render(Z,E,H),te===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=p.opaque,W=p.transmissive;if(u.setupLights(),H.isArrayCamera){let pe=H.cameras;if(W.length>0)for(let we=0,Ue=pe.length;we<Ue;we++){let Pe=pe[we];wd($,W,E,Pe)}Re&&Fe.render(E);for(let we=0,Ue=pe.length;we<Ue;we++){let Pe=pe[we];Ed(p,E,Pe,Pe.viewport)}}else W.length>0&&wd($,W,E,H),Re&&Fe.render(E),Ed(p,E,H);A!==null&&R===0&&(ue.updateMultisampleRenderTarget(A),ue.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(y,E,H),Ee.resetDefaultState(),M=-1,b=null,x.pop(),x.length>0?(u=x[x.length-1],te===!0&&ve.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function vh(E,H,Z,$){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||nt.intersectsSprite(E)){$&&ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(q);let we=X.update(E),Ue=E.material;Ue.visible&&p.push(E,we,Ue,Z,ge.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||nt.intersectsObject(E))){let we=X.update(E),Ue=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ge.copy(E.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ge.copy(we.boundingSphere.center)),ge.applyMatrix4(E.matrixWorld).applyMatrix4(q)),Array.isArray(Ue)){let Pe=we.groups;for(let qe=0,$e=Pe.length;qe<$e;qe++){let Ge=Pe[qe],ct=Ue[Ge.materialIndex];ct&&ct.visible&&p.push(E,we,ct,Z,ge.z,Ge)}}else Ue.visible&&p.push(E,we,Ue,Z,ge.z,null)}}let pe=E.children;for(let we=0,Ue=pe.length;we<Ue;we++)vh(pe[we],H,Z,$)}function Ed(E,H,Z,$){let W=E.opaque,pe=E.transmissive,we=E.transparent;u.setupLightsView(Z),te===!0&&ve.setGlobalState(y.clippingPlanes,Z),$&&J.viewport(P.copy($)),W.length>0&&ba(W,H,Z),pe.length>0&&ba(pe,H,Z),we.length>0&&ba(we,H,Z),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function wd(E,H,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[$.id]===void 0&&(u.state.transmissionRenderTarget[$.id]=new pi(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Ds:ai,minFilter:cr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let pe=u.state.transmissionRenderTarget[$.id],we=$.viewport||P;pe.setSize(we.z*y.transmissionResolutionScale,we.w*y.transmissionResolutionScale);let Ue=y.getRenderTarget(),Pe=y.getActiveCubeFace(),qe=y.getActiveMipmapLevel();y.setRenderTarget(pe),y.getClearColor(G),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),Re&&Fe.render(Z);let $e=y.toneMapping;y.toneMapping=Vi;let Ge=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),u.setupLightsView($),te===!0&&ve.setGlobalState(y.clippingPlanes,$),ba(E,Z,$),ue.updateMultisampleRenderTarget(pe),ue.updateRenderTargetMipmap(pe),ne.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let vt=0,Ft=H.length;vt<Ft;vt++){let wt=H[vt],Mt=wt.object,We=wt.geometry,It=wt.material,ut=wt.group;if(It.side===gi&&Mt.layers.test($.layers)){let Sn=It.side;It.side=pn,It.needsUpdate=!0,Ad(Mt,Z,$,We,It,ut),It.side=Sn,It.needsUpdate=!0,ct=!0}}ct===!0&&(ue.updateMultisampleRenderTarget(pe),ue.updateRenderTargetMipmap(pe))}y.setRenderTarget(Ue,Pe,qe),y.setClearColor(G,L),Ge!==void 0&&($.viewport=Ge),y.toneMapping=$e}function ba(E,H,Z){let $=H.isScene===!0?H.overrideMaterial:null;for(let W=0,pe=E.length;W<pe;W++){let we=E[W],Ue=we.object,Pe=we.geometry,qe=we.group,$e=we.material;$e.allowOverride===!0&&$!==null&&($e=$),Ue.layers.test(Z.layers)&&Ad(Ue,H,Z,Pe,$e,qe)}}function Ad(E,H,Z,$,W,pe){E.onBeforeRender(y,H,Z,$,W,pe),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(y,H,Z,$,E,pe),W.transparent===!0&&W.side===gi&&W.forceSinglePass===!1?(W.side=pn,W.needsUpdate=!0,y.renderBufferDirect(Z,H,$,W,E,pe),W.side=Ui,W.needsUpdate=!0,y.renderBufferDirect(Z,H,$,W,E,pe),W.side=gi):y.renderBufferDirect(Z,H,$,W,E,pe),E.onAfterRender(y,H,Z,$,W,pe)}function Ma(E,H,Z){H.isScene!==!0&&(H=be);let $=se.get(E),W=u.state.lights,pe=u.state.shadowsArray,we=W.state.version,Ue=j.getParameters(E,W.state,pe,H,Z),Pe=j.getProgramCacheKey(Ue),qe=$.programs;$.environment=E.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(E.isMeshStandardMaterial?Xe:He).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",re),qe=new Map,$.programs=qe);let $e=qe.get(Pe);if($e!==void 0){if($.currentProgram===$e&&$.lightsStateVersion===we)return Rd(E,Ue),$e}else Ue.uniforms=j.getUniforms(E),E.onBeforeCompile(Ue,y),$e=j.acquireProgram(Ue,Pe),qe.set(Pe,$e),$.uniforms=Ue.uniforms;let Ge=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ge.clippingPlanes=ve.uniform),Rd(E,Ue),$.needsLights=_g(E),$.lightsStateVersion=we,$.needsLights&&(Ge.ambientLightColor.value=W.state.ambient,Ge.lightProbe.value=W.state.probe,Ge.directionalLights.value=W.state.directional,Ge.directionalLightShadows.value=W.state.directionalShadow,Ge.spotLights.value=W.state.spot,Ge.spotLightShadows.value=W.state.spotShadow,Ge.rectAreaLights.value=W.state.rectArea,Ge.ltc_1.value=W.state.rectAreaLTC1,Ge.ltc_2.value=W.state.rectAreaLTC2,Ge.pointLights.value=W.state.point,Ge.pointLightShadows.value=W.state.pointShadow,Ge.hemisphereLights.value=W.state.hemi,Ge.directionalShadowMap.value=W.state.directionalShadowMap,Ge.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ge.spotShadowMap.value=W.state.spotShadowMap,Ge.spotLightMatrix.value=W.state.spotLightMatrix,Ge.spotLightMap.value=W.state.spotLightMap,Ge.pointShadowMap.value=W.state.pointShadowMap,Ge.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=$e,$.uniformsList=null,$e}function Cd(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=ks.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Rd(E,H){let Z=se.get(E);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function mg(E,H,Z,$,W){H.isScene!==!0&&(H=be),ue.resetTextureUnits();let pe=H.fog,we=$.isMeshStandardMaterial?H.environment:null,Ue=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Er,Pe=($.isMeshStandardMaterial?Xe:He).get($.envMap||we),qe=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,$e=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ge=!!Z.morphAttributes.position,ct=!!Z.morphAttributes.normal,vt=!!Z.morphAttributes.color,Ft=Vi;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ft=y.toneMapping);let wt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Mt=wt!==void 0?wt.length:0,We=se.get($),It=u.state.lights;if(te===!0&&(k===!0||E!==b)){let cn=E===b&&$.id===M;ve.setState($,E,cn)}let ut=!1;$.version===We.__version?(We.needsLights&&We.lightsStateVersion!==It.state.version||We.outputColorSpace!==Ue||W.isBatchedMesh&&We.batching===!1||!W.isBatchedMesh&&We.batching===!0||W.isBatchedMesh&&We.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&We.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&We.instancing===!1||!W.isInstancedMesh&&We.instancing===!0||W.isSkinnedMesh&&We.skinning===!1||!W.isSkinnedMesh&&We.skinning===!0||W.isInstancedMesh&&We.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&We.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&We.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&We.instancingMorph===!1&&W.morphTexture!==null||We.envMap!==Pe||$.fog===!0&&We.fog!==pe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ve.numPlanes||We.numIntersection!==ve.numIntersection)||We.vertexAlphas!==qe||We.vertexTangents!==$e||We.morphTargets!==Ge||We.morphNormals!==ct||We.morphColors!==vt||We.toneMapping!==Ft||We.morphTargetsCount!==Mt)&&(ut=!0):(ut=!0,We.__version=$.version);let Sn=We.currentProgram;ut===!0&&(Sn=Ma($,H,W));let Jr=!1,Tn=!1,Ks=!1,Lt=Sn.getUniforms(),Nn=We.uniforms;if(J.useProgram(Sn.program)&&(Jr=!0,Tn=!0,Ks=!0),$.id!==M&&(M=$.id,Tn=!0),Jr||b!==E){J.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Lt.setValue(I,"projectionMatrix",E.projectionMatrix),Lt.setValue(I,"viewMatrix",E.matrixWorldInverse);let xn=Lt.map.cameraPosition;xn!==void 0&&xn.setValue(I,ie.setFromMatrixPosition(E.matrixWorld)),K.logarithmicDepthBuffer&&Lt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Lt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Tn=!0,Ks=!0)}if(W.isSkinnedMesh){Lt.setOptional(I,W,"bindMatrix"),Lt.setOptional(I,W,"bindMatrixInverse");let cn=W.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Lt.setValue(I,"boneTexture",cn.boneTexture,ue))}W.isBatchedMesh&&(Lt.setOptional(I,W,"batchingTexture"),Lt.setValue(I,"batchingTexture",W._matricesTexture,ue),Lt.setOptional(I,W,"batchingIdTexture"),Lt.setValue(I,"batchingIdTexture",W._indirectTexture,ue),Lt.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&Lt.setValue(I,"batchingColorTexture",W._colorsTexture,ue));let Fn=Z.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&fe.update(W,Z,Sn),(Tn||We.receiveShadow!==W.receiveShadow)&&(We.receiveShadow=W.receiveShadow,Lt.setValue(I,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Nn.envMap.value=Pe,Nn.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Nn.envMapIntensity.value=H.environmentIntensity),Tn&&(Lt.setValue(I,"toneMappingExposure",y.toneMappingExposure),We.needsLights&&gg(Nn,Ks),pe&&$.fog===!0&&oe.refreshFogUniforms(Nn,pe),oe.refreshMaterialUniforms(Nn,$,F,V,u.state.transmissionRenderTarget[E.id]),ks.upload(I,Cd(We),Nn,ue)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ks.upload(I,Cd(We),Nn,ue),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Lt.setValue(I,"center",W.center),Lt.setValue(I,"modelViewMatrix",W.modelViewMatrix),Lt.setValue(I,"normalMatrix",W.normalMatrix),Lt.setValue(I,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let cn=$.uniformsGroups;for(let xn=0,bh=cn.length;xn<bh;xn++){let _r=cn[xn];et.update(_r,Sn),et.bind(_r,Sn)}}return Sn}function gg(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function _g(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,H,Z){let $=se.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),se.get(E.texture).__webglTexture=H,se.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){let Z=se.get(E);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};let xg=I.createFramebuffer();this.setRenderTarget=function(E,H=0,Z=0){A=E,w=H,R=Z;let $=!0,W=null,pe=!1,we=!1;if(E){let Pe=se.get(E);if(Pe.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Pe.__webglFramebuffer===void 0)ue.setupRenderTarget(E);else if(Pe.__hasExternalTextures)ue.rebindTextures(E,se.get(E.texture).__webglTexture,se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ge=E.depthTexture;if(Pe.__boundDepthTexture!==Ge){if(Ge!==null&&se.has(Ge)&&(E.width!==Ge.image.width||E.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(E)}}let qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(we=!0);let $e=se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray($e[H])?W=$e[H][Z]:W=$e[H],pe=!0):E.samples>0&&ue.useMultisampledRTT(E)===!1?W=se.get(E).__webglMultisampledFramebuffer:Array.isArray($e)?W=$e[Z]:W=$e,P.copy(E.viewport),N.copy(E.scissor),B=E.scissorTest}else P.copy(me).multiplyScalar(F).floor(),N.copy(Ce).multiplyScalar(F).floor(),B=Ie;if(Z!==0&&(W=xg),J.bindFramebuffer(I.FRAMEBUFFER,W)&&$&&J.drawBuffers(E,W),J.viewport(P),J.scissor(N),J.setScissorTest(B),pe){let Pe=se.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pe.__webglTexture,Z)}else if(we){let Pe=H;for(let qe=0;qe<E.textures.length;qe++){let $e=se.get(E.textures[qe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+qe,$e.__webglTexture,Z,Pe)}}else if(E!==null&&Z!==0){let Pe=se.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pe.__webglTexture,Z)}M=-1},this.readRenderTargetPixels=function(E,H,Z,$,W,pe,we,Ue=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe){J.bindFramebuffer(I.FRAMEBUFFER,Pe);try{let qe=E.textures[Ue],$e=qe.format,Ge=qe.type;if(!K.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-$&&Z>=0&&Z<=E.height-W&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ue),I.readPixels(H,Z,$,W,ze.convert($e),ze.convert(Ge),pe))}finally{let qe=A!==null?se.get(A).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(E,H,Z,$,W,pe,we,Ue=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&we!==void 0&&(Pe=Pe[we]),Pe)if(H>=0&&H<=E.width-$&&Z>=0&&Z<=E.height-W){J.bindFramebuffer(I.FRAMEBUFFER,Pe);let qe=E.textures[Ue],$e=qe.format,Ge=qe.type;if(!K.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ct=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ct),I.bufferData(I.PIXEL_PACK_BUFFER,pe.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ue),I.readPixels(H,Z,$,W,ze.convert($e),ze.convert(Ge),0);let vt=A!==null?se.get(A).__webglFramebuffer:null;J.bindFramebuffer(I.FRAMEBUFFER,vt);let Ft=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await gm(I,Ft,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ct),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,pe),I.deleteBuffer(ct),I.deleteSync(Ft),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,Z=0){let $=Math.pow(2,-Z),W=Math.floor(E.image.width*$),pe=Math.floor(E.image.height*$),we=H!==null?H.x:0,Ue=H!==null?H.y:0;ue.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,we,Ue,W,pe),J.unbindTexture()};let yg=I.createFramebuffer(),vg=I.createFramebuffer();this.copyTextureToTexture=function(E,H,Z=null,$=null,W=0,pe=null){pe===null&&(W!==0?(ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=W,W=0):pe=0);let we,Ue,Pe,qe,$e,Ge,ct,vt,Ft,wt=E.isCompressedTexture?E.mipmaps[pe]:E.image;if(Z!==null)we=Z.max.x-Z.min.x,Ue=Z.max.y-Z.min.y,Pe=Z.isBox3?Z.max.z-Z.min.z:1,qe=Z.min.x,$e=Z.min.y,Ge=Z.isBox3?Z.min.z:0;else{let Fn=Math.pow(2,-W);we=Math.floor(wt.width*Fn),Ue=Math.floor(wt.height*Fn),E.isDataArrayTexture?Pe=wt.depth:E.isData3DTexture?Pe=Math.floor(wt.depth*Fn):Pe=1,qe=0,$e=0,Ge=0}$!==null?(ct=$.x,vt=$.y,Ft=$.z):(ct=0,vt=0,Ft=0);let Mt=ze.convert(H.format),We=ze.convert(H.type),It;H.isData3DTexture?(ue.setTexture3D(H,0),It=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ue.setTexture2DArray(H,0),It=I.TEXTURE_2D_ARRAY):(ue.setTexture2D(H,0),It=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);let ut=I.getParameter(I.UNPACK_ROW_LENGTH),Sn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Jr=I.getParameter(I.UNPACK_SKIP_PIXELS),Tn=I.getParameter(I.UNPACK_SKIP_ROWS),Ks=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,wt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,wt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,qe),I.pixelStorei(I.UNPACK_SKIP_ROWS,$e),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ge);let Lt=E.isDataArrayTexture||E.isData3DTexture,Nn=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let Fn=se.get(E),cn=se.get(H),xn=se.get(Fn.__renderTarget),bh=se.get(cn.__renderTarget);J.bindFramebuffer(I.READ_FRAMEBUFFER,xn.__webglFramebuffer),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,bh.__webglFramebuffer);for(let _r=0;_r<Pe;_r++)Lt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,se.get(E).__webglTexture,W,Ge+_r),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,se.get(H).__webglTexture,pe,Ft+_r)),I.blitFramebuffer(qe,$e,we,Ue,ct,vt,we,Ue,I.DEPTH_BUFFER_BIT,I.NEAREST);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||se.has(E)){let Fn=se.get(E),cn=se.get(H);J.bindFramebuffer(I.READ_FRAMEBUFFER,yg),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,vg);for(let xn=0;xn<Pe;xn++)Lt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fn.__webglTexture,W,Ge+xn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Fn.__webglTexture,W),Nn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,cn.__webglTexture,pe,Ft+xn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,cn.__webglTexture,pe),W!==0?I.blitFramebuffer(qe,$e,we,Ue,ct,vt,we,Ue,I.COLOR_BUFFER_BIT,I.NEAREST):Nn?I.copyTexSubImage3D(It,pe,ct,vt,Ft+xn,qe,$e,we,Ue):I.copyTexSubImage2D(It,pe,ct,vt,qe,$e,we,Ue);J.bindFramebuffer(I.READ_FRAMEBUFFER,null),J.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Nn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(It,pe,ct,vt,Ft,we,Ue,Pe,Mt,We,wt.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(It,pe,ct,vt,Ft,we,Ue,Pe,Mt,wt.data):I.texSubImage3D(It,pe,ct,vt,Ft,we,Ue,Pe,Mt,We,wt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,pe,ct,vt,we,Ue,Mt,We,wt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,pe,ct,vt,wt.width,wt.height,Mt,wt.data):I.texSubImage2D(I.TEXTURE_2D,pe,ct,vt,we,Ue,Mt,We,wt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ut),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Sn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Jr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Tn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ks),pe===0&&H.generateMipmaps&&I.generateMipmap(It),J.unbindTexture()},this.initRenderTarget=function(E){se.get(E).__webglFramebuffer===void 0&&ue.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ue.setTextureCube(E,0):E.isData3DTexture?ue.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ue.setTexture2DArray(E,0):ue.setTexture2D(E,0),J.unbindTexture()},this.resetState=function(){w=0,R=0,A=null,J.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};function of(n){if(!Number.isSafeInteger(n)||n<0)return[];let e=[];for(let t of n<=5?[1]:[100,50,10,5,1])for(;n>=t;)e.push(t),n-=t;return e}function Hb(n){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.translate(128,128),t.rotate(-Math.PI/2);let i=n===1?"#693209":n===5?"#194940":"#671f2a",r=t.createLinearGradient(-96,-100,66,122);for(let[c,l]of[[0,"#ffec9c"],[.27,"#daa13c"],[.53,"#fff1a5"],[.73,"#efb447"],[1,"#a25516"]])r.addColorStop(c,l);function s(c,l,h=0,f=0){t.fillStyle=l,t.beginPath(),t.arc(h,f,c,0,Math.PI*2),t.fill()}s(128,r),s(119,"#915116"),s(115,r);for(let c=0;c<28;c++)t.rotate(Math.PI/14),s(5,"#814316",0,-104),s(4,"#fff4ad",-1,-105);s(95,"#92430b"),s(90,n===1?r:i);let o=n<10?156:n<100?119:85;t.font="bold "+o+"px Georgia,serif",t.textAlign="center",t.fillStyle="#fff2a4",t.fillText(n,2,4+o*.34),t.fillStyle=n===1?i:r,t.fillText(n,0,o*.34);let a=new tn(e);return a.colorSpace=Tt,new Pr({map:a,specular:7688744,shininess:28})}function Wb(){let n=document.createElement("canvas"),e=n.getContext("webgl2",{alpha:!0,antialias:!0});if(!e)return;n.id="money-pieces",n.setAttribute("aria-hidden","true"),document.body.append(n);let t=new Bs({context:e,canvas:n,alpha:!0,antialias:!0});t.setClearColor(0,0);let i=new ni,r=new oi(0,1,1,0,.1,3e3);r.position.z=1600;let s=new Bi(16773327,2.05);s.position.set(-2,5,3),i.add(s,new si(16777215,16759908,1.84));let o=new Pr({color:12878373,specular:16771999,shininess:22}),a=new ii(1,1,.23,60),c=new ki(.966,.039,6,56),l=new Pr({color:16767865,shininess:50}),h=new Map,f=new Ht;i.add(f);let d=0,m=0;return{begin(){(innerWidth!==d||innerHeight!==m)&&(d=innerWidth,m=innerHeight,t.setPixelRatio(Math.min(devicePixelRatio,1.65)),t.setSize(d,m,!1),r.right=d,r.top=m,r.updateProjectionMatrix()),f.clear()},add(_,g,p,u,v,x=0){if(!h.has(_)){let w=Hb(_);h.set(_,new ft(a,[o,w,w]))}let y=h.get(_).clone(),T=new ft(c,l);T.rotation.x=-Math.PI/2,T.position.y=.117,y.add(T),y.scale.setScalar(u),y.position.set(g,m-p,v),y.rotation.set(1+x,.035*Math.sin(g),0),f.add(y)},end(){t.render(i,r)}}}var Il=n=>{let e=n.getBoundingClientRect();return{x:e.left+e.width/2,y:e.top+e.height/2,w:e.width,h:e.height}};function Qm(){let n,e,t=[],i,r=[],s=!1,o=matchMedia("(prefers-reduced-motion: reduce)"),a=document.createElement("div");a.id="coin-fallback",a.setAttribute("aria-hidden","true"),document.body.append(a);let c={begin(){a.replaceChildren()},add(g,p,u,v,x,y=0){let T=document.createElement("i");T.textContent=g,T.style.cssText="left:"+p+"px;top:"+u+"px;width:"+2*v+"px;height:"+2*v+"px;font-size:"+v*(g>9?.78:1.2)+"px;transform:translate(-50%,-50%) rotateX("+(y+.51)+"rad)",a.append(T)},end(){}},l=()=>document.querySelector(".cash-coins"),h=()=>document.querySelector(".bill-coins");function f(){if(!n){try{n=Wb()}catch{}n??=c}r=[];for(let g of[l(),h()]){if(!g)continue;let{x:p,y:u,w:v,h:x}=Il(g),y=of(Number(g.dataset.value));if(!v||!x||!y.length)continue;let T=g.closest(".slip")?.getBoundingClientRect();if(T&&(u-x/2<T.top||u+x/2>T.bottom))continue;let w=Math.min(y.length,5),R=Math.min(x*.47,v/(2+1.14*(w-1)),27),A=Math.min(R*1.6,(v-2*R)/Math.max(1,w-1));y.forEach((M,b)=>{let P=Math.min(b,w-1),N=b-P;r.push([M,p+(P-(w-1)/2)*A,u+Math.min(4,y.length/w*1.4)-Math.min(4,N)*2,R,50+b*R*.8])})}d()}function d(){if(cancelAnimationFrame(e),!n)return;let g=performance.now();n.begin();for(let p of r)n.add(...p);t=t.filter(p=>g<p.start+630);for(let{start:p,n:u,from:v,to:x}of t){if(g<p)continue;let y=(g-p)/630,T=1-(1-y)**2,w=v.x+(x.x-v.x)*T,R=Math.sin(y*Math.PI),A=v.y+(x.y-v.y)*T-R*Math.min(92,innerHeight*.11);n.add(u,w,A,14+9*R,420+R*150,Math.PI*2*y)}i?.moved&&i.list.forEach((p,u)=>{let v=u-(i.list.length-1)/2;n.add(p,i.x+v*13,i.y-9-2*u,22,800+u*18)}),n.end(),t.length&&(e=requestAnimationFrame(d))}function m(g,p,u){if(i=null,!l()){t=[],n&&f();return}if(f(),!g||o.matches)return;let v=Il(u||l()),x=p||Il(document.querySelector("aside h2")||document.querySelector("aside"));function y(T,w,R,A=0){for(let[M,b]of of(T).entries())t.push({n:b,from:w,to:R,start:performance.now()+A+M*82})}y(g.spent,v,x),y(g.income,x,v,g.spent?565:0),t.length&&d()}window.addEventListener("resize",()=>{n&&f()}),document.addEventListener("scroll",()=>{h()&&f()},!0),document.addEventListener("pointerdown",g=>{let p=g.target.closest("[data-transfer]");if(!p||!g.isPrimary||g.button!==0)return;let u=document.querySelector("[data-drop]");if(!u)return;let v=Number(p.dataset.transfer);i={id:g.pointerId,x:g.clientX,y:g.clientY,list:of(v),target:u},p.setPointerCapture(g.pointerId)}),document.addEventListener("pointermove",g=>{!i||g.pointerId!==i.id||!i.moved&&Math.hypot(g.clientX-i.x,g.clientY-i.y)<7||(i.moved=!0,i.x=g.clientX,i.y=g.clientY,i.target.classList.add("receiving"),d())});function _(g){if(!i||g.pointerId!==i.id)return;let{moved:p,target:u}=i;u.classList.remove("receiving"),i=null,d(),!(!p||g.type==="pointercancel")&&(s=!0,setTimeout(()=>s=!1,0),u.contains(document.elementFromPoint(g.clientX,g.clientY))&&document.querySelector('[data-do="settle"]')?.click())}return document.addEventListener("pointerup",_),document.addEventListener("pointercancel",_),document.addEventListener("click",g=>{s&&g.isTrusted&&g.stopImmediatePropagation()},!0),{refresh:m,point:Il}}var af=n=>n>0?"+"+n:String(n).replace("-","\u2212"),e0=(n,e)=>'<div class="charge"><span>'+hn(n)+'</span><b class="'+(e>0?"earned":"")+'">'+af(e)+" \u5143</b></div>",t0=(n,e)=>'<span class="'+e+'" data-value="'+n+'" aria-hidden="true">'+(n?"":"\u7A7A")+"</span>";function n0(n,e,t){let i=n.ps[e],{paid:r,rate:s,count:o,total:a}=On(n,i),c=i.book?.entries[0],l=c?c.title+" "+af(c.after-c.before):"\u5F00\u5C40\u8D44\u91D1";return'<button class="cashtray" '+(t?.spent?'data-transfer="'+t.spent+'"':t?.income?"data-drop":"")+' data-do="book:'+e+'" aria-label="\u6211\u7684\u94B1\u76D8\uFF0C\u73B0\u6709 '+i.money+' \u5143\uFF0C\u67E5\u770B\u8D26\u7C3F">'+t0(i.money,"cash-coins")+'<span class="balance"><small>\u6211\u7684\u94B1\u76D8</small><strong>'+i.money+' <em>\u5143</em></strong></span><span class="lastmoney"><small>\u6700\u8FD1\u4E00\u7B14</small>'+l+'</span><span class="dues"><small>'+(r?"\u5DF2\u6536":o+" \u5BA2 \xD7 "+s+" \u5143")+"</small>"+(r?"\u5230\u8D26 ":"\u5F85\u6536 ")+"<b>"+a+'</b></span><span class="book-spine">\u8D26\u7C3F</span></button>'}function i0(n,e,t,i){let r=n.ps[e],s=r.book??{opening:r.money,earned:0,spent:0,entries:[]},o=On(n,r);return'<div class="tabs">'+n.ps.map(a=>'<button data-do="book:'+a.id+'" class="'+(a.id===e?"sel":"")+'">'+lt[a.id]+(a.id===t?" \xB7 \u6211":"")+"</button>").join("")+'</div><div class="statement"><h3>\u73B0\u6709 '+r.money+" \u5143\u3000\u6298\u7B97 "+Math.floor(r.money/5)+" \u58F0\u671B</h3><p>\u671F\u521D "+s.opening+" \u5143\u3000\u6536\u5165 +"+s.earned+" \u5143\u3000\u652F\u51FA \u2212"+s.spent+" \u5143</p><p>\u6BCF\u5269 5 \u5143\u5728\u7EC8\u5C40\u5F97 1 \u5206\u3002"+(o.paid?"\u672C\u6B21\u9910\u8D39\u5DF2\u5165\u8D26\u3002":"\u5173\u5E97\u8FD8\u53EF\u6536 "+o.due+" \u5143\u3002")+"</p>"+(e===t?'<button data-do="fast" class="speed">'+(i?"\u5DF2\u5F00\u5FEB\u901F\u7ED3\u7B97 \xB7 \u70B9\u6B64\u6062\u590D\u9010\u7B14\u786E\u8BA4":"\u9010\u7B14\u786E\u8BA4\u6536\u4ED8\u6B3E \xB7 \u70B9\u6B64\u5F00\u542F\u5FEB\u901F\u7ED3\u7B97")+"</button>":"")+"<h3>\u6536\u652F\u6D41\u6C34</h3>"+(r.book?"":"<p>\u65E7\u5B58\u6863\u4ECE\u672C\u6B21\u4F59\u989D\u5F00\u59CB\u8BB0\u8D26\u3002</p>")+(s.entries.length?s.entries.map(a=>"<details><summary>\u7B2C "+a.round+" \u8F6E\u3000"+a.title+"\u3000<strong>"+af(a.after-a.before)+" \u5143</strong></summary>"+a.lines.map(c=>e0(...c)).join("")+'<div class="charge">\u4F59\u989D\u53D8\u5316<b>'+a.before+" \u2192 "+a.after+" \u5143</b></div></details>").join(""):"<p>\u8FD8\u6CA1\u6709\u6536\u652F\u3002\u5148\u53BB\u5E02\u96C6\u96C7\u4E50\u624B\uFF0C\u6216\u63A5\u5BA2\u540E\u5173\u5E97\u6536\u6B3E\u3002</p>")+"<p>\u4FDD\u7559\u6700\u8FD1 36 \u7B14\u660E\u7EC6\uFF0C\u7D2F\u8BA1\u6536\u652F\u5305\u542B\u66F4\u65E9\u7684\u4EA4\u6613\u3002</p></div>"}function r0(n,e){let t=n.spent>0,i=t?n.spent:n.income,r=i?t?"\u5C06\u94B1\u76D8\u91CC\u7684\u91D1\u5E01\u62D6\u5230\u8FD9\u91CC\uFF0C\u6216\u70B9\u4E0B\u65B9\u4ED8\u6B3E":"\u5C06\u91D1\u5E01\u62D6\u8FDB\u6211\u7684\u94B1\u76D8\uFF0C\u6216\u70B9\u4E0B\u65B9\u6536\u6B3E":"\u672C\u6B21\u6CA1\u6709\u9910\u8D39";return'<div class="bill-top"><h2>'+n.title+'</h2><button data-do="back">\u8FD4\u56DE</button></div><div class="slip" '+(t?"data-drop":"")+'><div class="serial">CASA DE FADO\u3000 \xB7\u3000 \u7B2C '+e+" \u8F6E</div>"+n.lines.map(s=>e0(...s)).join("")+'<div class="charge subtotal">\u94B1\u76D8\u4F59\u989D<b>'+n.before+" \u2192 "+n.after+" \u5143</b></div>"+(i?'<button class="coin-pad" data-do="settle" '+(t?"":'data-transfer="'+i+'"')+">"+t0(i,"bill-coins")+"<strong>"+i+" \u5143</strong></button>":"")+"<small>"+r+'</small></div><button class="commit" data-do="settle">'+(t?"\u652F\u4ED8 "+i+" \u5143":i?"\u6536\u53D6 "+i+" \u5143":"\u786E\u8BA4\u5173\u5E97")+"</button>"}function s0(n){let e=n.ps[n.actor];if(n.phase==="place"&&e.money<2){let{due:i}=On(n,e);return'<div class="tip">'+(i?"\u5173\u5E97\u53EF\u6536 "+i+" \u5143\u3002\u82E5\u5173\u5E97\u683C\u6709\u4EBA\uFF0C\u5148\u628A\u4ED6\u8C03\u8D70\u3002":"\u96C7\u4E50\u624B\u81F3\u5C11\u8981 2 \u5143\u3002\u5148\u4E0A\u8857\u63A5\u5BA2\uFF0C\u5173\u5E97\u6536\u9910\u8D39\u3002")+"</div>"}if(n.phase!=="action"||n.destination>=2)return"";let t=n.market.slice(n.destination,n.destination+2).flat().filter(i=>!e.band[i.type]&&Rt(i)<6&&yn(i)>e.money&&(!i.id||!e.band.some(r=>r?.id))).sort((i,r)=>yn(i)-yn(r))[0];return t?'<div class="tip">'+t.name+" \u8981 "+yn(t)+" \u5143\uFF0C\u8FD8\u5DEE "+(yn(t)-e.money)+" \u5143\u3002\u5F85\u6536\u9910\u8D39\u8981\u5173\u5E97\u540E\u624D\u80FD\u7528\u3002</div>":""}function o0(n,e,t,i){let[r,s]=e;if(t=hn(t),i=hn(i),r==="seat"&&(i=Kr(e.slice(3))+" \u2192 "+i.split(" \u2192 ")[1]),r==="clap"&&(i=Kr(e.slice(2))),r==="place"){let l=Ea(s),h=n.board[s][0],f=h?'<i class="worker owner'+h.owner+'"></i>':"";return'<span class="medal">'+l+"</span><b>"+t+"</b>"+f+"<small>"+i+"</small>"}let o=oo(n,e);if(!o)return"<b>"+t+"</b><small>"+i+"</small>";let a=o.spent||o.income;return"<b>"+(["bar","bonusNote","raise"].includes(r)?t:r==="critic"?t.split(" \xB7 ")[0]:o.title)+"</b><small>"+i+'</small><span class="tag '+(o.spent?"out":"in")+'">'+(a?(o.spent?"\u4ED8 ":"\u6536 ")+a+" \u5143":"0 \u5143")+"</span>"}function c0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new zt,l=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,f=[];for(let d=0;d<n.length;++d){let m=n[d].index;for(let _=0;_<m.count;++_)f.push(m.getX(_)+h);h+=n[d].attributes.position.count}c.setIndex(f)}for(let h in s){let f=a0(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let m=[];for(let g=0;g<o[h].length;++g)m.push(o[h][g][d]);let _=a0(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function a0(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new $t(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let d=0,m=h.count;d<m;d++)for(let _=0;_<t;_++){let g=h.getComponent(d,_);a.setComponent(d+f,_,g)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var yi=Math.PI,Be=15314e3,Je=16245949,dt=7812903,pt=1511718,Xb=new Gn,qb=new qo(1,20,14),Yb=new ii(1,1,1,20),cf=new Map;function ot(n,e=0,t=0,i=0){let r=new Ht;return r.position.set(e,t,i),n.add(r),r}function ci(n,e,t,i,r,s,o,a,c,l=0){cf.has(t)||cf.set(t,t.isMaterial?t:new Hn({color:t,roughness:t===Be?.31:.75,metalness:t===Be?.48:.03}));let h=new ft(e,cf.get(t));return h.position.set(i,r,s),h.scale.set(o,a,c),h.rotation.z=l,h.castShadow=h.receiveShadow=!0,n.add(h),h}var le=(n,...e)=>ci(n,Xb,...e),Se=(n,...e)=>ci(n,qb,...e),ye=(n,e,t,i,r,s,o)=>ci(n,Yb,e,t,i,r,s,o,s);function Wi(n,e,t,...i){let r=new Ps(i.map(s=>new U(...s)));return ci(n,new Yo(r,20,t,8),e,0,0,0,1,1,1)}function Ll(n,e,t,i,r,s,o){let a=new Jo(e,t,i);return a.position.set(r,s,o),n.add(a),a}function Pn(n){let e=new Map;n.updateMatrixWorld(),n.traverse(i=>{i.isMesh&&(e.has(i.material)||e.set(i.material,[]),e.get(i.material).push(i.geometry.clone().applyMatrix4(i.matrixWorld)))});let t=[];n.traverse(i=>{i.isLight&&t.push(i)});for(let i of t)n.attach(i);for(let i of[...n.children])i.isLight||n.remove(i);for(let[i,r]of e){let s=new ft(c0(r),i);s.castShadow=s.receiveShadow=!0,n.add(s),r.forEach(o=>o.dispose())}}function zr(n=29,e=13){let t=document.createElement("canvas");t.width=t.height=256;let i=t.getContext("2d");i.fillStyle="#ede4cf",i.fillRect(0,0,256,256),i.save(),i.strokeStyle="#144075",i.lineWidth=5,i.strokeRect(4,4,248,248),i.translate(128,128);function r(o,a,c,l){i.fillStyle=l,i.beginPath(),i.ellipse(0,o,a,c,0,0,yi*2),i.fill()}for(let o=0;o<8;o++)i.rotate(yi/4),r(-59,17,46,"#184582"),r(-54,7,25,"#b5d6df"),o%2===0&&(r(-162,38,42,"#164580"),r(-151,19,27,"#6096b9"));r(0,23,23,"#ce8933"),r(0,14,14,"#0b3879"),i.restore();let s=new tn(t);return s.wrapS=s.wrapT=_s,s.repeat.set(n,e),s.colorSpace=Tt,new Hn({map:s})}var l0,Dl;function h0(){if(Dl)return Dl;let n=document.createElement("canvas");n.width=1024,n.height=640;let e=n.getContext("2d");e.fillStyle="#806e5d",e.fillRect(0,0,1024,640);for(let i=-5;i<60;i++)for(let r=-2;r<104;r++){let s=r*10+i%2*4,o=l=>32*Math.sin(l*yi/134),a=i*12,c=Math.sin(i*67+r*7)*1.43;e.beginPath(),e.moveTo(s,a+o(s)),e.lineTo(s+9,a+o(s+9)+c),e.lineTo(s+9,a+11+o(s+9)),e.lineTo(s,a+11+o(s)+c),e.closePath(),e.fillStyle=(i+15)%10<3?c>0?"#232236":"#353444":c>0?"#f4e1b7":"#dfcba8",e.fill()}let t=new tn(n);return t.colorSpace=Tt,t.anisotropy=4,Dl=new Hn({map:t,roughness:.85}),Dl}function Ul(n,e,t,i,r,s=!1){le(n,Je,e,t,i,r,.054,.29);for(let a of[.07,.314])le(n,pt,e,t+a,i+.13,r,.033,.028);let o=Math.floor(r/.13);for(let a=0;a<=o;a++)le(n,pt,e-r/2+a*r/o,t+.19,i+.13,.021,.27,.026);if(s)for(let a of[-1,1]){let c=e+a*r*.32;le(n,10699817,c,t+.094,i+.15,.232,.105,.131),Se(n,1986865,c,t+.186,i+.156,.163,.088,.094);for(let l=-1;l<=1;l++)Se(n,l?13375801:16757844,c+l*.069,t+.242,i+.223,.044,.048,.036)}}function lf(n,e,t,i,r){let s=[12275756,13657666,10894884,12867624][r%4];for(let o of[-1,1]){let c=le(n,s,0,t+.18,i*o*.488,e,.11,i*1.12);c.rotation.x=o*.404;for(let l=0;l<e/.15;l++){let h=le(n,l%3?14909006:12935994,-e/2+.054+l*.15,t+.249,i*o*.488,.058,.052,i*1.13);h.rotation.x=o*.404}for(let l=1;l<5;l++){let h=le(n,9978668,0,t+.246-l*i*.083,o*i*l*.194,e,.018,.022);h.rotation.x=o*.404}}le(n,14710854,0,t+.25+i*.21,0,e+.04,.098,.108)}function u0(n,e,t){l0??=zr(11,10);let i=[2.03,1.94,2.155,2.04,2.16,1.955,2.16,1.99][e],r=[14723400,15779719,12023127,8498585,16376255,9153465,14987675,16044149][e],s=[480329,8332848,2183241,1130069][e%4];le(n,[1,3,7].includes(e)?l0:r,0,i/2,0,2.52,i,1.68),le(n,Je,0,i-.055,.876,2.58,.12,.157),le(n,Je,0,.081,.899,2.51,.16,.139);for(let o of[-1,1]){let a=o*.781;le(n,Je,o*1.195,i/2,.859,.11,i,.082),le(n,Je,a,.62,.859,.591,.905,.143),le(n,s,a,.627,.941,.465,.812,.046),le(n,t,a,.637,.965,.384,.733,.038),le(n,dt,a,.639,.999,.03,.769,.029),le(n,dt,a,.774,.999,.393,.041,.029);for(let c of[-1,1])le(n,s,a+.29*c,.664,.997,.112,.791,.047);e%2===0&&Ul(n,a,.207,1.055,.665,!0)}le(n,Je,0,.54,.881,.72,1.09,.098),Se(n,Je,0,1.071,.881,.358,.307,.05),Se(n,t,0,1.023,.93,.284,.25,.042),le(n,s,0,.492,.951,.574,.993,.053);for(let o=-1;o<=1;o++)le(n,t,o*.145,.737,.981,.109,.36,.037);for(let o of[-1,1])le(n,dt,o*.121,.311,.986,.185,.334,.026);if(Se(n,Be,.203,.495,1.016,.036,.041,.034),e%2===1||e===4)for(let o=-5;o<=5;o++){let a=le(n,o%2===0?Je:s,o*.213,1.155,1.037,.215,.065,.48);a.rotation.x=.29,Se(n,o%2===0?Je:s,o*.213,1.066,1.26,.105,.085,.046)}lf(n,2.64,i+.013,.937,e),le(n,Je,e%3?.78:-.82,i+.39,-.353,.204,.764,.256),le(n,Zb(e),e%3?.78:-.82,i+.792,-.353,.29,.084,.313)}function Zb(n){return n%2?12608328:12013105}function Nl(n,e,t,i,r){ye(n,Je,e,t,i,.193,.045),ye(n,2969997,e,t+.028,i,.168,.016),ye(n,Je,e,t+.04,i,.144,.011),Se(n,11501653,e,t+.065,i,.127,.029,.047),Se(n,16435275,e+.05,t+.069,i+.071,.045,.015,.036),le(n,12175823,e-.21,t+.012,i,.023,.02,.295);let s=e+(r%2?.23:-.12);ye(n,Je,s,t+.097,i-.197,.018,.146),Se(n,9246512,s,t+.205,i-.197,.072,.08,.072),ye(n,Be,s,t+.25,i-.197,.073,.015)}var Xi=[1153722,16757787,8885559,9064371],Vs=[11911114,1644328,10047515,16749956],$b=new Bt({color:16770728});function f0(n){let e=new Map,t=new ri(1,1),i=new An({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 pt; void main(){pt=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 pt; void main(){gl_FragColor=vec4(.035,.01,.015,.78*(1.-smoothstep(.12,.5,length(pt))));}"});function r(f,d){let m=new ft(t,i);m.rotation.x=-Math.PI/2,m.position.set(.085,.007,.035),m.scale.set(d,d,1),f.add(m)}function s(f,d,m){if(!e.has(d)){let g=new Ht;m(g),Pn(g),e.set(d,g)}let _=e.get(d).clone();return _.userData.round=!["town","market","guests"].includes(d),_.userData.round&&r(_,d.startsWith("table")?3.1:1.65),f.add(_),_}function o(f,d,m){return s(f,m+d,_=>{let g=new Oi;g.moveTo(-.22,1.21),g.bezierCurveTo(-.53,1.88,.53,1.88,.22,1.21),g.bezierCurveTo(.62,1.09,1.03,.31,.39,.7),g.lineTo(.26,.72),g.lineTo(.56,.032),g.lineTo(.155,.032),g.lineTo(0,.37),g.lineTo(-.155,.032),g.lineTo(-.56,.032),g.lineTo(-.26,.72),g.lineTo(-.39,.7),g.bezierCurveTo(-1.03,.31,-.62,1.09,-.22,1.21);let p=new ft(new Rr(g,{depth:.29,bevelSegments:3,bevelSize:.06,bevelThickness:.048}),new Hn({color:d,roughness:.48}));if(p.position.z=-.145,p.rotation.x=-.22,_.add(p),m==="worker"){for(let u of[-1,1])Se(_,Je,u*.099,1.053,-.006,.121,.082,.033,u*.23);Se(_,Be,0,1.053,.018,.05,.05,.043);for(let u=0;u<2;u++)Se(_,Be,0,.84-u*.155,.035+u*.034,.033,.033,.033)}if(m==="critic"){le(_,Je,0,.892,.028,.378,.468,.054,-.2);for(let u=0;u<3;u++)le(_,pt,0,1-u*.092,.062,.226,.024,.016,-.2)}})}function a(f,d,m){let _=$i(d,m);return s(f,"band"+d+"-"+_,g=>{let p=n(g,["joao","vital","marina"][d],_);p.root.scale.setScalar(.687),p.root.position.y=.133,ye(g,dt,0,.058,0,.604,.117),ye(g,Be,0,.125,0,.591,.053),ye(g,[2058610,9377334,3629896][d],0,.155,0,.566,.023)})}function c(f,d){return s(f,"table"+d,m=>{ye(m,dt,0,.38,0,.22,.76),ye(m,Be,0,.73,0,1.08,.12),ye(m,9969979,0,.812,0,1.046,.075),ye(m,Je,0,1,0,.071,.32),Se(m,$b,0,1.214,0,.063,.123,.063);for(let _=0;_<d;_++){let g=_*Math.PI*2/d+.16,p=Math.cos(g),u=Math.sin(g);Nl(m,p*.722,.87,u*.722,_),ye(m,dt,p*1.31,.237,u*1.31,.292,.471),ye(m,1667171,p*1.31,.488,u*1.31,.28,.084)}})}function l(f,d){return s(f,d,m=>{le(m,3217941,0,-.276,0,12.5,.4,15.15),le(m,Be,0,-.089,0,12.27,.08,14.98),le(m,d==="market"?5579050:1131327,0,-.044,0,12.12,.084,14.81);let _=zr(18,1);for(let g of[-1,1])le(m,_,0,.012,7.11*g,12.08,.04,.47),le(m,Be,0,.033,6.835*g,12.02,.038,.059),le(m,Be,5.94*g,.024,0,.045,.049,14.21);for(let g of[-2.62,1.98])le(m,dt,0,.004,g,11.82,.048,.16),le(m,Be,0,.032,g,11.82,.028,.035);if(d==="town")for(let g of[-3.846,0,3.846])ye(m,Be,g,.045,5.87,.919,.036),ye(m,1650737,g,.065,5.87,.887,.041),ye(m,2315857,g,.091,5.87,.83,.032);if(d==="market"){for(let g=0;g<14;g++)le(m,g%2?8666659:7353373,(g-6.5)*.82,.035,4.385,.807,.081,4.52);for(let g of[-1,1])for(let p=0;p<3;p++)ye(m,p%2?8655404:10821683,g*(5.58+.117*p),1.062,3.929,.155,2.14)}})}function h(f,d){let[m,_,g]=d.action;return["clap","dismiss","raise","post","sign"].includes(m)?a(f,_):m==="bar"||m==="return"?o(f,Vs[m==="bar"?g:3],m==="bar"?"guest":"critic"):["note","bonusNote","compose"].includes(m)?s(f,"music"+_,p=>{let u=[16766827,8249343,8454074,16746947][_];for(let v of[-.3,.3])Se(p,u,v-.15,.32+v*.25,0,.24,.169,.129,.2),le(p,u,v,.81+v*.25,0,.094,.97,.102);le(p,u,0,1.27,0,.712,.188,.12,.23)}):s(f,"medal",p=>{for(let u=0;u<4;u++)ye(p,Be,0,.15+u*.18,0,.53,.16);ye(p,Je,0,.783,0,.351,.033)})}return{person:o,artist:a,table:c,room:l,reward:h}}function d0(n){let e=fn(n),t=wi(n).map(o=>o.action),i=n.phase==="action"&&n.destination<2?"market":n.phase==="action"&&n.destination<4?"guests":"town",r=[],s=[];if(i==="town"){for(let o=0;o<3;o++){let a=n.board.findIndex(c=>c.some(l=>l?.owner===e.id&&l.role==="worker"&&l.id===o));r.push({key:"w"+o,id:o,from:a,enabled:n.phase==="source"?a>=0:n.phase==="place"&&(e.turns>=3||a<0),label:a<0?"\u5F85\u547D "+(o+1):Jt(a)})}for(let o of[0,1,4,7+e.id,2,3,5,6])s.push({id:o,label:Jt(o)})}else if(i==="market"){for(let o of[n.destination,n.destination+1])n.market[o].forEach((a,c)=>{let l=t.find(h=>h[0]==="hire"&&h[1]===o&&h[2]===c);r.push({key:"m"+o+"-"+c,id:c,type:o,action:l,enabled:!!l,label:a.name,cost:yn(a),fame:Rt(a),symbol:a.notation,promo:a.id})});ln.forEach((o,a)=>s.push({id:a,label:e.band[a]?.name||o,occupied:!!e.band[a]}))}else{for(let o of[n.destination-2,n.destination-1]){let a=n.street[o];[...a.people,...a.critic?[3]:[]].forEach((l,h)=>{let f=l===3;r.push({key:"g"+o+"-"+h,group:o,id:h,color:l,critic:f,label:f?"\u8BC4\u8BBA\u5BB6":Yn[l]+"\u5BA2",enabled:t.some(d=>d[1]===o&&(f?d[0]==="critic":d[0]==="seat"&&d.slice(3).includes(l)))})})}tt.tables.forEach((o,a)=>{let c=e.tables.find(l=>l.table===a)?.people||(e.criticAt===a?[3]:null);s.push({id:a,label:a===2&&e.track<5?"\u5F85\u89E3\u9501":o+" \u4EBA\u684C"+(c?" \xB7 \u6EE1":""),occupied:c})})}return{kind:i,pieces:r,targets:s,p:e,actions:t,g:n}}function Vr({kind:n,actions:e,p:t,g:i},r,s){let[o]=r;if(n==="town"){if(i.phase==="source")return e.find(l=>l[0]==="source"&&l[1]===o?.id&&i.destination===s);let c=e.find(l=>l[0]==="place"&&l[1]===s);return c?o?o.enabled?[...c,o.id]:void 0:c:void 0}if(n==="market"&&!o&&t.band[s])return e.find(c=>c[0]==="end");if(!o||r.some(c=>!c.enabled))return;if(n==="market")return o.type===s?o.action:void 0;if(r.some(c=>c.group!==o.group)||new Set(r).size!==r.length)return;if(o.critic)return r.length===1?e.find(c=>c[0]==="critic"&&c[1]===o.group&&c[2]===s):void 0;let a=r.map(c=>c.color).sort().join();return e.find(c=>c[0]==="seat"&&c[1]===o.group&&c[2]===s&&c.slice(3).sort().join()===a)}function hf(n,e,t){return e.includes(t)?e:n.kind!=="guests"||e[0]?.group!==t.group||t.critic||e[0]?.critic?[t]:[...e,t]}function p0(n,e){let[t,i,r,...s]=e.action||[],{pieces:o,kind:a}=n;if(a==="town"&&(t==="place"||t==="source")){let c=o.find(l=>l.id===(t==="source"?i:r))||o.find(l=>l.enabled);if(c&&(t==="source"||n.p.turns<3||r!=null))return{pieces:[c],to:t==="source"?n.g.destination:i}}if(a==="market"&&t==="hire")return{pieces:o.filter(c=>c.type===i&&c.id===r),to:i};if(a==="guests"&&(t==="seat"||t==="critic")){let c=o.filter(h=>h.group===i),l=(t==="critic"?[3]:s).map(h=>{let f=c.findIndex(d=>d.color===h);return f>=0?c.splice(f,1)[0]:null});if(l.every(Boolean))return{pieces:l,to:r}}}var uf=["#169ec0","#ffbd21","#819139","#8c54b0"],ff=["#b9b8b4","#211c25","#a35324","#ffa08c"],Ut="#211623",gt="#fff2cc",In="#ecab38",df=[[356,187],[844,187],[341,388],[859,388],[312,640],[509,680],[691,680],[1040,645]];function aa(n){let e=(g,p,u,v=2)=>{p&&(n.fillStyle=p,n.fill(g)),u&&(n.strokeStyle=u,n.lineWidth=v,n.stroke(g))};function t(g,p,u,v,x,y=0,T,w){let R=new Path2D;R.roundRect?R.roundRect(g,p,u,v,y):R.rect(g,p,u,v),e(R,x,T,w)}function i(g,p,u,v,x,y=0,T,w){let R=new Path2D;R.ellipse(g,p,u,v,y,0,2*Math.PI),e(R,x,T,w)}function r(g,...p){e(new Path2D(g),...p)}function s(g,p,u,v,x,y=1e3,T="Georgia,serif"){n.textAlign="center",n.textBaseline="middle",n.font="bold "+v+"px "+T,n.fillStyle=x,n.fillText(g,p,u,y)}function o(g,p,u,v){let x=n.createLinearGradient(0,g,0,g+p);return x.addColorStop(0,u),x.addColorStop(1,v),x}function a(g,p,u,v="#ffcf48ab"){let x=n.createRadialGradient(g,p,1,g,p,u);x.addColorStop(0,v),x.addColorStop(1,"#ffbc2300"),t(g-u,p-u,2*u,2*u,x)}function c(g,p,u,v,x=0){n.save(),n.translate(g,p),n.scale(u,u),n.rotate(x),v(),n.restore()}function l(g,p,u,v=In){let x=new Path2D;for(let y=0;y<10;y++){let T=u*(y%2?.51:1);x.lineTo(Math.sin(y*.6283)*T+g,p-Math.cos(y*.6283)*T)}x.closePath(),e(x,v,"#542d1f",1.5)}function h(g,p,u,v){c(g,p,u,()=>{let x="#0b332a";a(0,0,v?29:66),r("M-15 -9L-11 12L0 18L11 12L15 -9L3 -17L0 -25L-3 -17Z",x,"#091a23"),r("M-10 -8L10 -8L7 9L0 12L-7 9Z",o(-8,19,v&&v%5?"#fff3a3":gt,v&&v%5?"#ffb72a":"#f9fcda")),v?s(v,0,1,15,Ut,16):r("M-6 -8L-3 11M6 -8L3 11",null,x,1.8)})}function f(g,p,u,v){c(g,p,u,()=>{r("M-7 -11C-21 -7 -25 9 -17 7L-10 3L-17 23L-5 23L0 13L5 23L17 23L10 3L17 7C25 9 21 -7 7 -11C18 -29 -18 -29 -7 -11Z",v,gt,1.6),r("M-11 -6L-16 0M-4 -17Q-2 -21 3 -19",null,"#fff6",2)})}function d(g,p,u,v,x=Ut){c(p,u,v,()=>{if(g===0){r("M-3 16C7 21 4 9 -1 -5Q-6 -16 1 -20C13 -9 -12 -6 -9 5C-6 14 10 10 6 3Q2 -3 -3 4",null,x,2.4),i(-3,16,2.5,2.5,x);return}for(let y=0;y<g;y++){let T=(y-(g-1)/2)*(g===3?10:14);i(T-1,9-T*.12,5.3,3.9,x,-.45),t(T+2,-10-T*.12,2,19,x)}g>1&&r(g===2?"M-5 -9L11 -11V-6L-5 -4Z":"M-8 -9L14 -12V-7L-8 -4Z",x),g===3&&s(3,1,-16,11,x)})}function m(g,p,u,v,x,y=0){c(u,v,x,()=>{let T=g===1,w=["#221824","#213937","#612337","#172030","#331427","#453029"][p%6],R=["#ec8755","#fec38b","#c66c45","#ffb278","#ffc498","#d57e56"][p%6],A=["#48202a","#231622","#955028","#221927","#552029","#90817a"][p%6];if(i(0,42,31,5,"#140c2077"),T){let M=p===1||p===3;if(M?(r("M-11 -10H10L12 10L9 38L16 42H4L0 14L-4 42H-15L-10 38Z",w),r("M-5 -10L5 -10L1 4Z",gt)):r("M-10 -9Q-15 5 -9 10L-20 41Q-2 47 18 40L8 10L11 -10Z",w),r("M-3 5L-2 41L10 40Z","#fff1"),r("M-3 -9L-2 -22L6 -23L5 -7Z",R),c(0,-21,1,()=>{if(i(-6,-8,12,14,A),!M)for(let b=0;b<4;b++)i(-15+b,-6+b*7,6-b*.65,6,A);if(r("M-7 -8Q3 -19 9 -9L15 -3L11 -3Q11 8 2 6L-8 0Z",R),r("M-6 -9Q4 -10 11 -14Q8 -23 -8 -18Q-18 -10 -9 1Z",A),i(9,1,2.3,2.1,"#9c1630"),r("M3 -6Q6 -4 9 -7",null,Ut,1.4),M)p===3?t(3,-9,8,6,null,2,Ut,1.5):i(8,-1,3.4,1.2,A);else{for(let b=0;b<5;b++)i(-12+Math.sin(b*1.26)*4,-5+Math.cos(b*1.26)*4,3.6,3.6,"#bb1736");i(-12,-5,2,2,In),i(-6,2,2,4,In)}},-.2+y*.1),r("M-10 -9Q-27 6 -10 6L6 -7L1 -10L-12 -2Z",R),c(8,-7,1,()=>r("M-2 2Q12 14 18 -5L21 -18L19 -21L14 -12L11 -16L13 -7L7 -2L-3 -4Z",R),-.22*y),!M){r("M-13 -3L13 -10L13 -2L-12 17Z",Ut);for(let b=0;b<6;b++)t(-12+b*4,9-b*2,1,12,"#170f19")}}else t(-26,17,36,5,"#642718"),t(-24,22,4,19,"#713220"),r("M-19 10Q-16 24 10 22L13 38L27 39L20 34L19 13L0 10Z","#100e1b"),r("M-19 11L-8 24L-15 41H-2L-6 37L3 20Z",w),r("M-19 14Q-31 1 -22 -11L-12 -17L0 -14L11 13Z",w),r("M-13 -13L0 3L-1 -14Z",gt),c(-7,-22,1,()=>{if(i(0,-2,11,13,R),r("M-11 2Q-20 -16 -5 -18Q10 -21 12 -10L-5 -8L-6 0Z",A),r("M-6 -1Q-1 12 9 2Q4 19 -4 10Z",A),r("M0 -3Q2 0 5 -3M7 -3L10 -4",null,Ut,1.5),g===2||p===3)for(let M=0;M<2;M++)t(M*8-1,-5,8,6,null,2,Ut,1.7)},.28+y*.1),c(1,5,1,()=>{t(0,-3,42,6,"#371922"),t(36,-5,12,10,_,2);for(let M=0;M<3;M++)for(let b of[-1,1])i(38+M*4,b*6,1.4,1,gt);r(g===0?"M15 -3C-25 -41 -32 42 15 3Z":"M12 -5Q8 -14 0 -10C-20 -22 -21 23 0 10Q10 14 12 5Z",g===0?"#e29a31":"#b3481f","#6d231a"),i(2,0,5,5,Ut,0,"#ffe299",1.4);for(let M=-1;M<=1;M++)t(-9,M*1.4,46,.5,gt)},g===0?-.84:-1.02),i(16,-15,4,7,R,.36),r("M-23 -9Q-37 8 -12 15L-8 8L-21 2Z",w),i(-7,10+y*3,7,4,R,.43)})}let _="#89411b";return{rect:t,dot:i,path:r,label:s,shade:o,glow:a,place:c,star:l,lamp:h,meeple:f,notation:d,portrait:m}}function jb(n,e){let{rect:t,dot:i,label:r,shade:s,glow:o,place:a,path:c,star:l,lamp:h,meeple:f,portrait:d,notation:m}=aa(n),_=12,g=()=>(_=_*16807%2147483647)/2147483647;t(0,0,1200,840,s(0,350,"#101a44","#608199"));for(let p=0;p<140;p++)i(g()*1200,g()*197,1.3,1.3,"#fffa");for(let p=-12;p<1200;p+=34){let u=g()*75+90;t(p,u,38,246,"#132039"),c("M"+p+" "+u+"l19 -17l19 17Z","#111c35");for(let v=0;v<3;v++)for(let x=0;x<5;x++)t(p+3+v*10,u+6+14*x,5,8,g()<.29?"#ffda8199":"#0c1229")}c("M327 149V93Q353 41 379 93V149Z","#142445"),t(350,57,6,32,"#142445"),t(0,324,1200,516,s(324,480,"#3f3e4d","#171726"));for(let p=0;p<27;p++)for(let u=0;u<41;u++)t(u*31-p%2*14,324+18*p,29,16,g()<.5?"#8c969416":"#12131a32",5);for(let p of[345,855,980,1130])t(p-3,209,6,116,"#151d25"),h(p,205,1.45),o(p,314,67,"#ffc5516e");for(let[p,u]of[147,600,1053].entries()){let v=e.market[p];for(let T=0;T<6;T++){let w=v[T],R=u+85*(T%3-1),A=125+126*Math.floor(T/3);if(t(R-41,A-59,82,122,"#110e1dc9",6,"#ffedbe45"),!!w){t(R-40,A-61,80,120,s(A-61,118,"#9d521e","#42202a"),6,"#f8ce87"),t(R-39,A-1,78,18,"#bd9a78");for(let M=0;M<7;M++)i(R-33+M*11,A+8,2,4,"#2c5a67",.6);h(R-25,A-39,.59),d(p,$i(p,w.name),R,A-3,.99),t(R+16,A-55,20,21,gt,4),r(Rt(w),R+26,A-44,17,Ut),t(R-38,A+32,76,25,"#211423ec",3),w.id?l(R-26,A+44,8):m(w.notation,R-27,A+44,.58,gt),r(w.name,R+10,A+45,15,gt,53)}}let x=e.street[p],y=[...x.people,...x.critic?[3]:[]];y.forEach((T,w)=>{let R=u+(w-(y.length-1)/2)*51;i(R,403,20,6,"#090815b0"),f(R,372,1.2,ff[T])})}t(0,463,1200,201,s(460,185,"#424450","#7d624f"));for(let p=0;p<120;p++)t(p*10,450,9,16,p%2?"#602733":"#773835",3);e.songs.forEach((p,u)=>{let v=17+120*(u%2),x=485+85*Math.floor(u/2);if(t(v,x+4,115,77,Ut,6),!!p){t(v,x,115,77,gt,6),h(v+15,x+17,.85,p.points),r(p.name,v+69,x+17,16,Ut,81);for(let y=0;y<5;y++)t(v+5,x+38+y*6,105,1,"#382421");p.need.forEach((y,T)=>m(y,v+16+T*26,x+50,.84))}});for(let p=0;p<4;p++)t(20+57*p,698,51,53,gt,5,In),m(p,45+57*p,725,1.21);for(let p=0;p<3;p++){let u=420+p*180;t(u-86,448,172,186,["#0e7674","#bb782b","#85344f"][p],5);for(let v=0;v<10;v++)t(u-86,451+v*18,172,5,"#11152e38");t(u-62,460,124,160,"#170f23a6",12);for(let v=0;v<14;v++)for(let x of[-1,1])i(u+66*x,460+v*12,3,3,gt),v<11&&i(u-60+v*12,455,3,3,gt);o(u,520,107),t(u-35,473,70,98,"#15222f",24,gt,4),e.bill[p]?d(p,$i(p,e.bill[p].name),u,518,1):(t(u-28,479,56,82,s(475,80,"#feca73","#562832"),20),t(u-2,474,4,85,Ut),t(u-31,514,62,4,Ut),r(["Guitarra","Fado","Viola"][p],u,558,21,gt)),t(u-59,575,118,42,gt,6),e.awards[p].forEach((v,x,y)=>h(u+36*(x-(y.length-1)/2),597,1.02,v))}c("M850 449Q1003 505 1200 448M1075 473L1065 560",null,Ut,4),t(920,565,311,183,"#e8a124",18,"#271728",7),t(912,547,305,28,"#2c2432",12),t(921,576,280,105,"#ffda88",9);for(let p=0;p<5;p++)t(935+p*55,580,48,94,s(580,98,"#0f182f","#477177"),13);for(let p of[950,1165])o(p,710,83),i(p,710,11,11,gt,0,Ut);e.milestones.forEach((p,u)=>{let v=941+u*54;l(v,507,24,p==null?"#ffbf23":uf[p])});for(let[p,u]of df){o(p,u,106,"#ffdb7873"),i(p,u,64,64,"#100f22b5",0,"#fff3b15c",3);for(let v=0;v<4;v++){let x=v*Math.PI/2;i(p+Math.sin(x)*22,u+Math.cos(x)*22,24,24,"#16303c",0,"#ffe6aa",2)}i(p,u,31,31,"#16303c"),f(p,u,.94,"#cab486")}for(let p=0;p<50;p++){let u=48+46*(p%25),v=p<25?31:811;h(u,v,1.1,p+1);let x=e.ps.filter(y=>y.points>0&&(y.points-1)%50===p);x.forEach((y,T)=>i(u+(T-(x.length-1)/2)*13,v-1,11,11,uf[y.id],0,gt,2))}t(4,4,1192,832,null,22,"#ca9055",5)}function m0(n,e){let t=n.getContext("2d");t.setTransform(n.width/1200,0,0,n.height/840,0,0),jb(t,e)}function g0(n,e){let t=n.getContext("2d");t.shadowColor="#ffb63c",t.shadowBlur=13,aa(t).notation(e,64,64,2.72,"#ffec9c")}function _0(n){let e=n.getContext("2d"),{rect:t,glow:i,lamp:r,dot:s,path:o,shade:a}=aa(e);t(0,0,1600,800,a(0,800,"#533026","#b67236")),t(0,500,1600,300,"#ceb484");for(let l=0;l<1600;l+=36)for(let h=500;h<800;h+=36){t(l,h,36,36,null,1,"#8f745c",1);for(let f of[-1,1])s(l+18,h+18,3,12,"#295a68",f*.79);s(l+18,h+18,3,3,In)}o("M584 538V305A216 216 0 0 1 1016 305V538Z",a(80,500,"#0d1534","#375290"),"#163e34",24);for(let l=0;l<74;l++){let h=607+l*147.15%385,f=134+l*99.91%376;f<315&&Math.hypot(h-800,f-305)>194||(s(h,f,l%3?1.4:2,1.9,gt),l%6===0&&i(h,f,11,"#fffceb9e"))}t(789,86,22,450,"#163e34"),t(584,284,440,21,"#163e34");for(let l of[424,1176])i(l,292,274),r(l,292,4.3)}function x0(n,e,t,i){let r=document.createElement("canvas");r.width=n.width=820,r.height=n.height=478;let{rect:s,dot:o,label:a,shade:c,glow:l,place:h,path:f,star:d,lamp:m,meeple:_,notation:g}=aa(r.getContext("2d")),p=uf[e.id];s(0,0,820,478,c(5,430,"#85411f","#3c1922"));for(let A=0;A<45;A++)for(let M=0;M<4;M++){let b=18.25*A,P=112+M*18;s(b,P,18,18,"#d0a880");for(let N of[-1,1])o(b+9,P+9,1.7,6,"#4e646a",N*.78)}for(let A=0;A<840;A+=22)for(let M=186;M<398;M+=22)s(A,M,22,22,(A+M-186)/22%2?"#6d3331":"#59262b");s(0,0,107,200,p,9);for(let A=1;A<=6;A++){let M=209-31*A;o(24,M,14,14,"#ffce5a",0,gt),a(tt.hire[A]??"\u2605",24,M,18,Ut),a(A,50,M,23,gt);for(let b=0;b<tt.applause[A];b++)_(70+b*11,M,.42,Ut)}for(let A of[132,277,452,603,788])m(A,47,1.39);s(614,86,206,69,"#522420",6,In),s(604,85,216,12,"#37111c",4),a("BAR",708,59,34,gt);for(let A=0;A<2;A++){let M=664+89*A;s(M-5,147,10,40,Ut),o(M,147,29,10,"#af6234"),_(M,126,1.27,ff[e.bar[A]]||"#391a1de0")}for(let A=0;A<3;A++){let M=146+A*260,b=298;if(A===2&&e.track<5){s(M-110,209,220,178,"#3f1923",12,"#ffdf9c",2),h(M,b,1,()=>{f("M26 5L44 -11V-45Q0 -30 -57 -65L-31 2L28 -23V6Z",c(-63,81,"#ffbf42","#9f4615"),In),o(-44,-32,23,42,"#752327",-.44,In,5),s(-51,9,110,36,"#8b3e1c",4,In),o(0,8,54,10,Ut,0,In),o(0,8,15,5,In),a("\u540D\u8A89 5 \u89E3\u9501",0,67,22,gt)});continue}let P=e.criticAt===A?[3]:e.tables.find(N=>N.table===A)?.people||[];o(M,b+24,95,63,Ut),o(M,b,94,67,"#921d2f",0,"#d5a35a",6),o(M,b,72,56,"#b13e30",0,"#ffe7a7",1);for(let N=0;N<A+2;N++){let B=N*2*Math.PI/(A+2)+.18,G=Math.cos(B),L=Math.sin(B);o(M+G*54,b+L*38,22,15,gt,0,In),o(M+G*54,b+L*38,14,10,"#dbb783"),_(M+G*96,b+L*63,1.36,ff[P[N]]||"#331a22cf")}s(M-5,b-26,10,36,gt),o(M,b-30,4,9,In),l(M,b-30,81)}s(0,397,820,81,p,10);for(let A=0;A<8;A++){let M=22+50*A;s(M,423,40,40,"#35122778",5,"#fff4ae91"),A>=e.track&&(s(M,419,38,38,p,3,gt,2),f("M"+M+" 419l7 -5h38l-7 5Z","#fff9")),A===4&&a("4\u4EBA",M+20,411,17,gt),A===7&&d(M+20,411,13)}for(let A=0;A<4;A++){let M=466+A*75;s(M-27,409,56,56,e.notes[A]?gt:"#23142c36",5),g(A,M,437,1.19,e.notes[A]?Ut:"#fff6"),e.notes[A]>1&&(o(M+21,456,13,13,Ut),a(e.notes[A],M+21,456,18,gt))}_(777,437,1.3,p);let u=n.getContext("2d"),v=aa(u),x=!matchMedia("(prefers-reduced-motion: reduce)").matches,y=e.band.map((A,M)=>$i(M,A?.name)),T=-1e3,w=!1;function R(A){if(!n.isConnected||(x&&requestAnimationFrame(R),A-T<55))return;let M=x&&i();if(w&&!M)return;w=!M,T=A,u.drawImage(r,0,0);let b=M?t(A/1e3).count:0;for(let P=0;P<3;P++){let N=205+P*155,B=e.band[P];if(v.portrait(P,y[P],N,100,1.98,Math.sin(b*Math.PI/(P+1))),B&&(v.rect(N+28,15,38,38,gt,6),v.label(Rt(B),N+47,34,28,Ut)),M){let G=(b+P*1.5)%4/4;u.globalAlpha=Math.sin(Math.PI*G),v.notation(P+1,N-42-12*Math.sin(G*3),94-G*70,.89,"#ffdb79"),u.globalAlpha=1}}}R(performance.now())}var ur=.64,pf=Math.sqrt(1-ur*ur),y0=[-2.93,-.026,2.94],v0=(n,e)=>11.54*((n+.5)/e-.5),hr=(n,e,t,i=1,r=0)=>(n.position.set(e,r,(t+pf*r)/ur),n.scale.setScalar(i),n);function b0(n,e,t,i,r,s){let o=f0(e),a=new ni,c=new oi(-6,6,5,-5,.1,100),l=new Bi(16767398,2.45);l.position.set(-4,10,4),l.castShadow=!s,Object.assign(l.shadow.camera,{left:-10,right:10,top:10,bottom:-10}),l.shadow.camera.updateProjectionMatrix(),l.shadow.mapSize.set(1024,1024),l.shadow.bias=-38e-5,a.add(l,new si(16773855,13473427,1.55)),a.background=new je(1056297),c.position.set(0,22*ur,22*pf),c.lookAt(0,0,0);let h=ot(a),f=document.createElement("div");f.id="table-labels",document.body.append(f);let d=document.createElement("canvas");d.width=1800,d.height=1260;let m=new tn(d);m.colorSpace=Tt,m.anisotropy=4;let _=new ft(new ri(12.16,7.36/ur),new Bt({map:m,toneMapped:!1}));_.rotation.x=-Math.PI/2,_.position.set(0,.118,(-1.1+.118*pf)/ur);let g=matchMedia("(prefers-reduced-motion: reduce)"),p,u,v,x=[],y,T,w=1,R=1,A=-1;function M(){let{left:te,top:k,width:q,height:ie}=n.getBoundingClientRect();w=Math.min(q/12.52,ie/9.78),w&&(R=Math.min(q/12.52,w*1.6),Object.assign(c,{left:-q/(2*R),right:q/(2*R),top:ie/(2*w),bottom:-ie/(2*w)}),c.updateProjectionMatrix(),f.style.setProperty("--spread",R/w),Object.assign(f.style,{left:te+q/2+"px",top:k+ie/2+"px",fontSize:w+"px"}))}function b(te,k,q=""){let ie=document.createElement("span");ie.className="engraved "+q,ie.dataset.key=te.key||"target"+te.id,ie.style.left="calc("+te.x+"em * var(--spread))",ie.style.top=te.d+(te.caption??1.025)+"em",ie.innerHTML="<strong>"+k+"</strong>",f.append(ie),te.badge=ie}function P(){if(u){for(let te of u.pieces){let k=x.includes(te);te.badge.classList.toggle("chosen",k),y?.moved||(te.model.rotation.z=0),te.badge.classList.toggle("locked",!te.enabled),y?.moved||hr(te.model,te.x,te.d+.464-(k?.18:0),te.scale*(k?1.08:1),k?.28:.128)}for(let te of u.targets){let k=!!Vr(u,x,te.id)||!x.length&&u.pieces.some(q=>q.enabled&&Vr(u,[q],te.id));te.badge.classList.toggle("ready",k),te.badge.classList.toggle("aim",k&&y?.over===te),te.badge.classList.toggle("locked",!k&&x.length>0),te.ring.visible=k,te.ring.scale.setScalar(y?.over===te?1.12:1)}r()}}function N(te,k){let q=k*2*Math.PI/(te.id+2)+.16;return{x:te.x+1.208*Math.cos(q)*w/R,d:te.d+.075+.77*Math.sin(q)}}function B(te){if(u=te,x=[],y=null,h.clear(),f.replaceChildren(),!u)return;let{kind:k,pieces:q,targets:ie,g:ge,p:be}=u;o.room(h,k);let Re=k==="town",Ve=k==="market";Re&&(m0(d,ge),m.needsUpdate=!0,h.add(_));for(let[I,Y]of ie.entries()){if(Y.x=v0(I,3),Y.d=y0[2],Y.width=3.75,Re){let[ce,se]=df[Math.min(Y.id,7)];Y.x=(ce-600)*12.16/1200,Y.d=-4.78+se*7.36/840,Y.width=Y.id>=4?1.85:2.44,Y.height=Y.id>=4?.835:.9,Y.caption=.54;let ue=ge.board[Y.id].filter(Boolean);ue.forEach((He,Xe)=>{let C=Y.x+(Xe-(ue.length-1)/2)*.53,S=hr(o.person(h,Xi[He.owner],"worker"),C,Y.d+.341,He.role==="assistant"?.37:.54,.19);if(He.owner===be.id&&He.role==="worker"){let X=q.find(j=>j.id===He.id);X.shop={x:C,d:Y.d,obj:S}}})}else if(Ve)if(Y.occupied)hr(o.artist(h,Y.id,Y.label),Y.x,Y.d+.543,1.01,.13);else{let ce=ot(h,Y.x,0,Y.d/ur);ce.userData.round=!0,ye(ce,3413035,0,.119,0,.985,.114),ye(ce,Be,0,.183,0,.79,.042),ye(ce,8266032,0,.209,0,.745,.037)}else hr(o.table(h,Y.id+2),Y.x,Y.d+.329,.917),Y.occupied?.forEach((ce,se)=>{let ue=o.person(h,Vs[ce],ce===3?"critic":"guest");ue.userData.seat={table:Y,index:se}});let ne=Y.ring=ot(h,Y.x,.247,(Y.d+.32)/ur);for(let ce of[-1,1]){let se=ye(ne,16765803,ce*(Re?.498:1.48),0,0,.083,.087);se.castShadow=!1}let K=Re?'<i class="shop-sign">'+Ea(Y.id)+"</i>":"",J=Ve&&Y.occupied&&ge.hired?" \xB7 \u7ED3\u675F":"";b(Y,K+Y.label+J,Re?"receiver city":"receiver")}for(let I of q){let{id:Y,color:ne,critic:K,type:J}=I,ce=Re?2:Ve?J-ge.destination:I.group-(ge.destination-2),se=Re?3:Ve?ge.market[J].length:5;I.x=v0(Y,se),I.d=Re?3.48:y0[ce],Re&&(I.caption=.71,I.height=.982),I.width=11.54/se;let ue=I.label;Re?(I.model=o.person(h,Xi[be.id],"worker"),I.scale=.825,!I.enabled&&I.from>=0&&ge.phase==="place"&&(ue+=" \xB7 \u5728\u5C97")):Ve?(I.model=o.artist(h,J,I.label),I.scale=.985,ue+="<small>"+(I.promo?"\u2605":Si(I.symbol))+' <i class="mini"></i>'+I.cost+" \xB7 "+I.fame+"\u7EA7</small>"):(I.model=o.person(h,Vs[ne],K?"critic":"guest"),I.scale=1.04,ue=K?"\u8BC4\u8BBA\u5BB6 \xB7 "+tt.critic[be.track]+"\u5143":["\u897F","\u4E2D","\u4E1C"][I.group]+" \xB7 "+ue),b(I,ue,Ve?"artist":"")}P()}function G(te,k){let q=p0(u,k);if(!q?.pieces.length){if(u.kind!=="town"||["undo","place","skip","end","source"].includes(k.k))return!1;let be=u.g.benefit?.area??u.g.destination,Re=u.targets.find(I=>I.id===be);if(!Re)return!1;let Ve=o.reward(h,k);return Re.badge.classList.add("aim"),T={time:performance.now(),target:Re,next:te,reward:Ve},f.dataset.flying=k.k,r(),!0}let ie=u.targets.find(be=>be.id===q.to);if(!ie)return!1;let ge=p&&p.revision===u.g.seq&&p.to===q.to;return ge&&(q.pieces=p.items),x=q.pieces,P(),ie.badge.classList.add("aim"),T={time:performance.now(),next:te,target:ie,items:q.pieces,origin:ge?p.q:null},f.dataset.flying=k.k,r(),!0}function L(){if(!T)return;let{next:te}=T;T=null,delete f.dataset.flying,B(te)}function D(te,k){if(f.hidden=!te,!te){p=T=null,A=-1,delete f.dataset.flying,B(null);return}if(!(A!==te.seq)&&v===k)return;L();let ie=d0(structuredClone(te));v=k;let ge=u&&A+1===te.seq&&te.event&&!g.matches;A=te.seq,(!ge||!G(ie,te.event))&&B(ie),p=null,M()}function V(te){let k=n.getBoundingClientRect();return{x:(te.clientX-k.left-k.width/2)/R,d:(te.clientY-k.top-k.height/2)/w}}let F=(te,k)=>Math.abs(te.x-k.x)<k.width/2&&Math.abs(te.d-k.d)<(k.height??1.436),ee=te=>u.targets.find(k=>F(te,k)),ae=te=>u.pieces.find(k=>F(te,k))||u.pieces.filter(k=>k.shop&&Math.abs(te.x-k.shop.x)<.8&&Math.abs(te.d-k.shop.d)<.84).sort((k,q)=>Math.abs(te.x-k.shop.x)-Math.abs(te.x-q.shop.x))[0];function me(te){if(!u)return!1;if(!v||T||!te.isPrimary||te.button!==0)return!0;M();let k=V(te),q=ae(k);return y={id:te.pointerId,q:k,piece:q,target:ee(k),previous:x},n.setPointerCapture(te.pointerId),!0}function Ce(te){if(!u)return!1;let k=V(te);return!y||te.pointerId!==y.id?(n.style.cursor=v&&ae(k)?.enabled?"grab":v&&ee(k)?"pointer":"default",!0):(!y.piece?.enabled||!y.moved&&Math.hypot(k.x-y.q.x,k.d-y.q.d)*w<6||(y.moved=!0,n.style.cursor="grabbing",x=hf(u,y.previous,y.piece),y.over=ee(k),x.forEach((q,ie)=>{q.shop&&(q.shop.obj.visible=!1),hr(q.model,k.x+(ie-(x.length-1)/2)*.61,k.d+.21,q.scale*1.13,3.5),q.model.rotation.z=-.1}),P()),!0)}function Ie(te,k=!1){if(!u)return!1;if(!y||y.id!==te.pointerId)return!0;let{piece:q,moved:ie,previous:ge,target:be}=y,Re=ee(V(te));y=null,n.style.cursor="";for(let I of u.pieces)I.model.rotation.z=0,I.shop&&(I.shop.obj.visible=!0);let Ve;if(k)x=ge;else if(ie)Re&&(Ve=Vr(u,x,Re.id)),Ve&&(p={revision:A,to:Re.id,items:x,q:V(te)}),Ve||(x=ge,Re&&i("\u8FD9\u91CC\u4E0D\u80FD\u653E\uFF0C\u8BF7\u9009\u91D1\u8272\u6807\u8BB0\u7684\u4F4D\u7F6E"));else if(q)if(!q.enabled)i(u.kind==="market"?"\u6B64\u4E50\u624B\u5DF2\u6EE1\u989D\u6216\u8D39\u7528\u4E0D\u8DB3":"\u8FD9\u679A\u68CB\u5B50\u5F53\u524D\u4E0D\u53EF\u7528");else if(u.g.phase==="source")Ve=Vr(u,[q],u.g.destination);else if(ge.includes(q))x=ge.filter(I=>I!==q);else{let I=hf(u,ge,q);u.targets.some(Y=>Vr(u,I,Y.id))?x=I:i("\u4EBA\u6570\u8D85\u8FC7\u7A7A\u684C\u5BB9\u91CF\uFF0C\u53EF\u70B9\u9009\u68CB\u5B50\u53D6\u6D88")}else Re&&Re===be?(Ve=Vr(u,x,Re.id),Ve||i(x.length?"\u8FD9\u91CC\u4E0D\u80FD\u653E\uFF0C\u8BF7\u9009\u91D1\u8272\u6807\u8BB0\u7684\u4F4D\u7F6E":"\u5148\u9009\u4E0A\u65B9\u7684\u68CB\u5B50")):x=[];return P(),Ve&&t(Ve,A,{x:te.clientX,y:te.clientY}),!0}function nt(te,k){if(!u)return!1;if(M(),T){let q=u.kind==="guests",ie=T.origin?q?470:230:q?810:700,ge=Math.max(0,Math.min(1,(k-T.time)/ie));if(ge>=1)L();else if(T.reward){let{reward:be,target:Re}=T,Ve=Math.sin(ge*Math.PI);hr(be,Re.x,Re.d+.38-.75*ge,Ve*1.11,3.2),be.rotation.y=.56*Math.sin(2*ge*Math.PI),r()}else{let{target:be,items:Re,origin:Ve}=T;Re.forEach((I,Y)=>{let ne=q?Math.min(1,ge/.75):ge,K=Math.max(0,(ne-.055*Y)/(1-.055*Y)),J=K*K*(3-2*K),ce=Math.sin(Math.PI*K);I.shop&&(I.shop.obj.visible=!1);let se=Ve||I.shop||I,ue=Y-(Re.length-1)/2,He=q?N(be,Y):{x:be.x,d:be.d+.45},Xe=(se.x+(Ve?ue*.61:0))*(1-J)+He.x*J,C=(se.d+.45)*(1-J)+He.d*J-(Ve?.21:.81)*ce,S=I.scale*(1-J+.19*ce)+(q?.528:I.scale*.82)*J;hr(I.model,Xe,C,S,q&&K===1?.49:3.33),I.model.rotation.z=-.14*Math.sin(K*Math.PI*2)}),r()}}for(let q of h.children){if(q.userData.seat){let{table:ie,index:ge}=q.userData.seat,be=N(ie,ge);hr(q,be.x,be.d,.528,.49)}q.userData.round&&(q.scale.x=q.scale.y*w/R)}return te.render(a,c),!0}return{show:D,render:nt,down:me,move:Ce,release:Ie,active:()=>!!u}}var M0=[[40,45,50,55,59,64,69],[52,55,59,62,65,69,72,74]];function S0(n,e){let t;fetch("guitars.mp3").then(s=>s.arrayBuffer()).then(s=>n.decodeAudioData(s)).then(s=>t=s).catch(()=>console.warn("\u5409\u4ED6\u91C7\u6837\u52A0\u8F7D\u5931\u8D25\uFF0C\u4F7F\u7528\u5907\u7528\u97F3\u8272"));let i=new Map;function r(s,o,a,c,l,h){if(!t)return!1;let f=M0[Number(c)],d=f.reduce((v,x)=>Math.abs(x-s)<Math.abs(v-s)?x:v),m=2.5*(f.indexOf(d)+(c?M0[0].length:0)),_=c?"solo":s<=52?"bass":"nylon"+d,g=i.get(_);if(g&&g.time<o-.015)for(let v of g.amps)v.gain.cancelScheduledValues(o),v.gain.setTargetAtTime(0,o,c?.038:.056);let p=[];i.set(_,{time:o,amps:p});let u=a*(.95+.1*Math.random());for(let v=0;v<(c?2:1);v++){let x=n.createBufferSource(),y=n.createGain(),T=n.createStereoPanner();x.buffer=t;let w=o+(v?.006+Math.random()*.005:0),R=2**((s-d+(c?v?.044:-.034:0))/12);if(x.playbackRate.value=R,h&&(x.detune.setValueAtTime(-75,w),x.detune.linearRampToValueAtTime(0,w+.074)),c&&!l)for(let M=0;M<15;M++)x.detune.linearRampToValueAtTime((M%2?1:-1)*Math.min(8,M*2),w+.21+M*.09);let A=Math.min(l?.34:2.1,2.45/R);y.gain.value=u*(c?v?.61:.93:1.25),y.gain.setTargetAtTime(0,w+A*.62,A*.07),T.pan.value=c?v?-.15:-.38:s<=52?.09:.32,x.connect(y).connect(T).connect(e),x.start(w,m),x.stop(w+A),p.push(y)}return!0}return r}function T0(n){let e=n.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,e.attack.value=.004,e.release.value=.18,e.connect(n.destination);let t=n.createConvolver(),i=n.createBuffer(2,n.sampleRate*1.38|0,n.sampleRate);for(let L=0;L<2;L++){let D=i.getChannelData(L);for(let V=0;V<D.length;V++)D[V]=(Math.random()*2-1)*Math.exp(-7.4*V/D.length)*(V>n.sampleRate*.016?1:0)}t.buffer=i;let r=n.createGain();r.gain.value=.21,t.connect(r).connect(e);function s(){let L=n.createGain();return L.connect(e),L.connect(t),L}let o=s(),a=s(),c=s(),l=s(),h=s(),f=n.createBuffer(1,n.sampleRate*3,n.sampleRate),d=f.getChannelData(0);for(let L=0;L<d.length;L++)d[L]=Math.random()*2-1;function m(L,D,V=.15){L.gain.setTargetAtTime(D,n.currentTime,V)}function _(L,D,V,F,ee,ae,me=.002){let Ce=n.createGain(),Ie=n.createStereoPanner();Ie.pan.value=Math.min(1,Math.max(-1,ae)),Ce.gain.setValueAtTime(1e-5,V),Ce.gain.exponentialRampToValueAtTime(Math.max(1e-4,F),V+me),Ce.gain.exponentialRampToValueAtTime(1e-5,V+me+ee),L.connect(Ce).connect(Ie).connect(D)}function g(L,D,V,F,ee,ae,me,Ce){let Ie=n.createBufferSource(),nt=n.createBiquadFilter();nt.type="bandpass",nt.frequency.value=V,nt.Q.value=F,Ie.buffer=f,Ie.loop=!0,Ie.connect(nt),_(nt,L,D,ee,ae,me,Ce),Ie.start(D,Math.random()*2),Ie.stop(D+ae+(Ce||0)+.03)}function p(L,D,V,F,ee,ae,me=1,Ce=.002){let Ie=n.createOscillator();Ie.frequency.setValueAtTime(V,D),Ie.frequency.exponentialRampToValueAtTime(V*me,D+ee),_(Ie,L,D,F,ee,ae,Ce),Ie.start(D),Ie.stop(D+ee+Ce+.02)}let u=S0(n,o),v=new Map;function x(L,D,V,F=!1,ee=!1,ae=!1){if(u(L,D,V,F,ee,ae))return;let me=24e3,Ce=Math.round(L/3)*3,Ie=Ce+":"+F;if(!v.has(Ie)){let te=n.createBuffer(1,me*2,me),k=te.getChannelData(0),q=440*2**((Ce-69)/12);for(let ie=1;ie<=(F?19:12);ie++){let ge=q*ie*Math.sqrt(1+ie*ie*(F?35e-6:16e-6));if(ge>9600)break;let Re=(1+.6*Math.exp(-(((ge-190)/59)**2))+.27*Math.exp(-(((ge-480)/115)**2)))*Math.sin(ie*(F?.44:.79))/ie**(F?1.09:1.22),Ve=Math.exp(-(3.1+ie*(F?.63:1.32))/me),I=2*Math.cos(2*Math.PI*ge/me)*Ve,Y=Ve*Ve,ne=0,K=Math.sin(2*Math.PI*ge/me)*Re;for(let J=0;J<k.length;J++){let ce=I*K-Y*ne;ne=K,K=ce,k[J]+=ce}}for(let ie=0;ie<k.length;ie++)k[ie]=Math.tanh(k[ie])*Math.min(1,ie/72,(k.length-ie)/140);v.set(Ie,te)}let nt=F?-.28:.25;for(let te of F?[-4,4]:[0]){let k=n.createBufferSource();k.buffer=v.get(Ie),k.playbackRate.value=2**((L-Ce+te/100)/12);let q=D+(te>0?.009:0);_(k,o,q,V*(F?.66:1),ee?.75:3.8,nt),k.start(q)}g(o,D,F?3200:1390,1,V*.12,.064,nt)}function y(L,D,V,F,ee,ae,me){g(L,D,3340,1,F*.77,.067,ae),me.forEach((Ce,Ie)=>p(L,D,V*Ce,F/(1+Ie*.64),ee/(1+Ie*.28),ae))}function T(L,D){for(let[V,F]of[[0,1],[.105,.62],[.169,.4],[.211,.22],[.243,.13]])y(a,L+V,1670+Math.random()*105,.055*F,.37,D+V,[1,1.59,2.73,3.08,4.17]),p(a,L+V,280,.097*F,.11,D,.52)}function w(L,D,V){y(L,D,1290,.042,1.4,V,[1,2.4,4.33]),y(L,D+.071,1546,.032,1.16,V+.19,[1,2.51,4.14])}function R(L,D,V){y(L,D,685,.029,.26,V,[1,1.36,2.22,3.17]),g(L,D+.08,2340,3,.074,.4,V,.074),y(L,D+.29,2210,.021,.32,V-.12,[1,1.49,2.5]);for(let F=0;F<8;F++)g(L,D+.59+F*.028,500+Math.random()*1700,1,.028,.058,V)}function A(L,D,V){g(L,D,980,.85,.051,1.36,V,.126);for(let F=0;F<26;F++)p(L,D+F*.031,280+13*F+Math.random()*139,.016,.079,V,1.54);w(L,D+1.03,V)}function M(L,D,V){for(let F=0;F<4;F++){let ee=D+F*.262,ae=V+F*.12;p(L,ee,175,.047,.131,ae,.56),g(L,ee,770,.94,.1,.14,ae),g(L,ee+.064,2330,.83,.024,.16,ae)}}function b(L,D){for(let V=0;V<2;V++)y(L,D+.42*V,746,.053,1.14,-.65+V*.19,[1,1.51,2.06,2.76,3.81]);for(let V=0;V<17;V++){let F=D+V*.157,ee=V*.11-.88;g(L,F,151,.76,.132,.694,ee,.052),p(L,F,86+V%2*11,.048,.29,ee,.93),g(L,F+.061,896,1.6,.034,.283,ee)}}function P(L,D){for(let V=0;V<64;V++){let F=Math.random()*1.8-.9,ee=D+Math.random()*1.65;g(L,ee,754+Math.random()*520,.88,.111,.185,F),g(L,ee+.006,3150,1,.048,.082,F)}}function N(L,D,V){for(let F=0;F<3;F++){let ee=D+F*.21;for(let ae of[390,810,1480])g(L,ee,ae*(.74+Math.random()*.52),5,.054,.49,V,.092)}}function B(L,D,V){L==="street"?(M(c,D,V),Math.random()<.43?b(c,D+.15):(N(c,D+.16,V),p(c,D+.5,823,.012,.89,-V,.62,.14))):L==="cafe"?(N(l,D,V),[R,w,A][Math.floor(Math.random()*3)](l,D+.37,-V)):L==="house"&&g(h,D,440,1.8,.036,1.52,V,.56)}function G(L,D){["hire","sign","cash","critic","raise"].includes(L)&&T(D,-.22),L==="close"&&(T(D,.13),T(D+.24,-.22)),(L==="seat"||L==="dine")&&R(a,D,.42),(L==="seat"||L==="bar"||L==="pour")&&A(a,D+.27,-.48),(L==="glass"||L==="renew")&&w(a,D,.09),L==="place"&&M(a,D,-.23),L==="tram"&&b(a,D),["clap","star","post","curtain"].includes(L)&&P(a,D),["compose","note","bonusNote","star"].includes(L)&&(g(a,D,1267,1.3,.091,.38,-.08,.066),[440,554,659].forEach((V,F)=>p(a,D+.12*F,V,.047,.77,.1)))}return{music:o,fx:a,street:c,cafe:l,house:h,gain:m,string:x,cue:G,ambient:B}}var Jb={a:[45,52,57,60,64],d:[38,45,53,57,62],e:[40,47,56,59,62],g:[43,50,55,59,65],c:[36,43,55,60,64],f:[41,48,53,57,60],b:[47,53,57,62,65],A:[45,52,55,61,64]},A0=[["cggccgacAdgcaeaa",.254,[[76,79,79,0,76,74,72,0],[71,74,77,76,74,71,67,0],[67,69,71,0,74,77,74,71],[72,76,79,0,76,0,0,0],[79,81,79,76,72,76,79,0],[74,71,67,0,74,76,77,74],[76,72,69,0,72,0,71,69],[67,72,76,79,84,0,0,0],[81,0,79,76,73,69,73,76],[77,0,76,74,69,74,77,0],[79,77,74,71,67,0,71,74],[76,79,76,72,67,0,0,0],[72,71,69,76,72,69,0,0],[68,71,74,77,76,74,71,68],[69,72,76,0,81,79,76,72],[69,0,0,64,69,0,0,0]]],["aeaaAddeagcfbeaa",.347,[[0,0,76,0,74,72,71,72],[68,71,74,0,76,0,74,71],[72,0,71,69,64,0,67,69],[72,71,69,0,0,0,0,0],[73,0,76,0,79,77,76,73],[74,77,81,0,81,79,77,76],[77,0,76,74,72,74,0,69],[68,0,71,74,76,0,0,0],[76,0,74,72,69,71,72,0],[71,0,74,77,79,0,77,74],[76,0,74,72,67,0,69,71],[72,0,77,76,74,72,71,69],[71,74,77,0,74,71,69,0],[68,0,71,74,76,0,77,76],[76,72,0,71,69,0,64,0],[69,0,0,0,0,0,0,0]]],["addaeeaacgfdbeaa",.292,[[69,72,76,81,0,0,79,76],[77,0,81,0,77,74,69,0],[74,77,76,74,72,69,65,0],[64,69,72,76,0,72,71,69],[68,71,74,76,77,0,74,71],[76,0,71,68,64,68,71,74],[72,76,81,0,83,81,76,0],[72,0,71,69,64,0,0,0],[84,0,79,76,79,0,76,72],[71,74,77,79,83,0,79,77],[81,79,77,76,72,69,65,0],[69,74,77,81,86,0,81,77],[77,74,71,0,74,77,74,71],[76,0,77,76,74,71,68,64],[69,72,76,81,84,0,83,81],[81,0,0,76,81,0,0,0]]]],bn,Ct,E0,fr,qi=0,vi=0,Fl=1,li="live",Ol=0,kl=0,Bl=!1,Dn={music:68,room:62,effects:74};try{let n=JSON.parse(localStorage.getItem("fado.levels"));for(let e of Object.keys(Dn))Number.isFinite(n?.[e])&&(Dn[e]=Math.max(0,Math.min(100,n[e])))}catch{}function mf(){if(!Ct)return;let n=["street","district","bill","board"].includes(li),e=["theatre","live"].includes(li);Ct.gain(Ct.music,Dn.music/86*(n?.68:e?1:.78)),Ct.gain(Ct.fx,Dn.effects/75,.035);let t=Dn.room/64;Ct.gain(Ct.street,t*(n?1:li==="dining"?.12:0)),Ct.gain(Ct.cafe,t*(li==="dining"?1:li==="district"?.57:.09)*Math.min(1,Ol*.32)),Ct.gain(Ct.house,t*(e?.43:0))}function C0(n,e){Dn[n]=Number(e),mf();try{localStorage.setItem("fado.levels",JSON.stringify(Dn))}catch{}}function zl(n,e="live",t=0){Fl!==n&&(qi=0,vi=0,Gr.length=0,Fl=n);let i=li!==e;(i||!Ol&&t)&&(kl=0),li=e,Ol=t,mf(),i&&li==="theatre"&&Yi("curtain")}var Gr=[];function Gs(n){let e=bn?.currentTime,t;if(!Ln&&Bl){for(let r=Gr.length-1;r>=0;r--)if(Gr[r].start<=e){t=Gr[r];break}}let i=t?t.step+Math.min(1,(e-t.start)/t.duration):n/A0[Fl][1];return{count:i,melody:t?.melody??!0,accent:Math.exp(-5*(i%1))}}function w0(){let n=bn.currentTime;fr<n&&(fr=n+.018);let[e,t,i]=A0[Fl];for(;!Ln&&fr<n+.15;){let r=qi>>3,s=qi%8,o=Jb[e[r]],a=r%4===3,c=r<2&&vi===0,l=a&&s>=5,h=fr+(s%2?t*.065:0)+(Math.random()-.5)*.012,f=1+.09*Math.sin(qi*.21)-.08*(r%4===3),d=o[0]<40?o[0]+12:o[0];if(s===0||s===4&&!c){let u=s===0?d:o[1];Ct.string(u,h,.223*f)}else if(!l&&(s===2||s===6)){let u=o.slice(2);s===6&&u.reverse(),u.forEach((v,x)=>Ct.string(v,h+.016*x,.083*f,!1,s===6))}else!l&&s%2&&(s===3||vi%2)&&!c&&Ct.string(o[s===3?4:2],h,.064,!1,!0);let m=i[r][s],_=vi%3===1&&r%4===0&&s<4,g=!i[r][s+1]||l;if(m&&!_){let u=m-(vi%3===2&&r<8?12:0);(r+vi)%3===1&&s===2&&Ct.string(u-1,h-.048,.082,!0,!0),Ct.string(u,h+.025,(s%2?.141:.191)*f,!0,!g,g&&s!==7&&(r+vi)%2===0),s===4&&(r+vi)%4===1&&Ct.string(u,h+t*.56,.086,!0,!0)}else!m&&s===6&&a&&r!==15&&(Ct.string(o[3],h,.111,!0,!0),Ct.string(o[4],h+t*.57,.126,!0,!0));let p=t*(1+.028*Math.sin(qi*.42)+(l?.098:0)+(a&&s===7?.18:0));Gr.push({step:vi*128+qi,start:fr,duration:p,melody:!!m&&!_}),Gr.length>12&&Gr.shift(),fr+=p,qi===127&&vi++,qi=(qi+1)%128}if(n>=kl){let r=Math.random()*1.4-.7;["street","district","bill","board"].includes(li)&&Ct.ambient("street",n+.08,r),Ol&&["dining","district"].includes(li)&&Ct.ambient("cafe",n+.36,-r),["live","theatre"].includes(li)&&Ct.ambient("house",n+.1,r),kl=n+3.2+Math.random()*3.1}}function Vl(n){window.AudioContext&&(bn||(bn=new AudioContext,Ct=T0(bn),mf(),document.addEventListener("visibilitychange",()=>{Bl&&(document.hidden?(bn.suspend(),Ln?.player.pause()):(bn.resume(),Ln?.player.play().catch(()=>Hr(null))))})),clearInterval(E0),Bl=n,n?(bn.resume(),Ln?.player.play().catch(()=>Hr(null)),fr=bn.currentTime+.05,kl=0,w0(),E0=setInterval(w0,80)):(Ln?.player.pause(),bn.suspend()))}function Yi(n){bn&&Bl&&Ct.cue(n,bn.currentTime+.015)}var Ln=null,Gl=()=>Ln?.name;async function Hr(n){if(Ln&&(Ln.player.pause(),URL.revokeObjectURL(Ln.player.src),Ln.source.disconnect(),Ln=null),n){let e=new Audio(URL.createObjectURL(n));e.loop=!0;let t=bn.createMediaElementSource(e);t.connect(Ct.music),Ln={player:e,source:t,name:n.name};try{await e.play()}catch(i){throw Hr(null),i}}else fr=bn.currentTime+.05}var gf=[];function Kb(n){if(!gf[n]){let e=document.createElement("canvas");e.width=e.height=128,g0(e,n);let t=new tn(e);t.colorSpace=Tt,gf[n]=t}return gf[n]}function _f(n,e){let t=[],i=["joao","vital","marina"],r=i.map(()=>new Map);function s(o=[]){i.forEach((a,c)=>{let l=$i(c,o[c]?.name);r[c].has(l)||r[c].set(l,e(n,a,l)),t[c]&&(t[c].root.visible=!1),t[c]=r[c].get(l),t[c].root.visible=!0})}return{book:s,trio:t}}function Hl(n,e){let{book:t,trio:i}=_f(n,e);t();let r=Array.from({length:12},(o,a)=>{let c=new Es({map:Kb([1,2,1,3,2,0][a%6]),transparent:!0,depthWrite:!1,toneMapped:!1}),l=new Lo(c);return l.visible=!1,n.add(l),l});return{book:t,trio:i,perform:s};function s(o,a,c){let{count:l,accent:h,melody:f}=Gs(o),d=a&&!c?l:0,m=d*Math.PI,_=Math.sin(m*.25);for(let[g,p]of i.entries()){let u=g===1,v=Math.cos(m*(g===0?1:.5)+g*.5),x=a&&!c?1:0,y=Math.sin(m*.125+g*1.55);p.body.rotation.z=x*(.074*y+.018*v),p.body.rotation.x=x*(u?-.055*_:.085+.055*y),p.body.rotation.y=x*.102*Math.sin(m*.13+g),p.head.rotation.y=x*(u?.23*y:.12*_),p.head.rotation.x=u?-.13-x*.132*_:.13+x*(.104*v+.03*h),p.head.rotation.z=x*(u?-.12*_:.038*v),p.arm.rotation.z=x*(u?-.32-.39*_:.24*v),p.arm.rotation.x=x*(u?.12*y:.056*v),p.mouth.scale.y=u?.028+x*(f?.066:.019)*(.6+.4*_):.014,u?(p.braid&&(p.braid.rotation.z=.125*_*x),p.gesture.rotation.z=x*(.16+.24*y)):(p.hand.position.x=.44+.072*y*x,p.hand.position.y=.455+.032*y*x)}r.forEach((g,p)=>{let u=(d+p*1.37)%6/6;if(g.visible=a&&!c&&u>.02&&u<.99,!g.visible)return;let v=p%3,x=i[v].root,y=x.position,T=v===1?p%2?1:-1:v-1,w=Math.sin(Math.PI*u),R=T*((v===1?.5:.77)+.45*u+.1*Math.sin(6*u+p)),A=(v===1?2.22:1.36)+(v===1?1.44:2.02)*u;g.position.set(y.x+R*x.scale.x,y.y+A*x.scale.x,y.z+.61),g.scale.setScalar((.19+.23*w+.06*h)*x.scale.x),g.material.opacity=w*(v===1&&!f?.42:.9),g.material.rotation=.31*Math.sin(p+u*6)})}}var hi=[{name:"\u5723\u5B89\u4E1C\u5C3C\u8282",song:"\u963F\u5C14\u6CD5\u739B\u7684\u6E38\u884C",desc:"\u516D\u6708\u7684\u8001\u8857\u6302\u8D77\u5F69\u65D7\uFF0C\u94DC\u94C3\u4F34\u7740\u5409\u4ED6\uFF0C\u90BB\u5C45\u4EEC\u8D70\u4E0A\u8857\u5934\u3002",color:16746550},{name:"\u6CD5\u6735\u4E4B\u591C",song:"\u6CB3\u5CB8\u7684\u56DE\u58F0",desc:"\u84DD\u706F\u70B9\u4EAE\u8001\u5267\u9662\u3002\u8F7B\u58F0\u7684\u4E09\u91CD\u594F\uFF0C\u732E\u7ED9\u4ECE\u7279\u8339\u6CB3\u51FA\u53D1\u7684\u4EBA\u3002",color:5885951},{name:"\u8DE8\u5E74\u591C",song:"\u5348\u591C\u5341\u4E8C\u54CD",desc:"\u91D1\u8272\u793C\u82B1\u8D8A\u8FC7\u5C4B\u9876\uFF0C\u4E50\u961F\u7528\u5347\u8C03\u548C\u9E23\u8FCE\u63A5\u65B0\u5E74\u3002",color:16768633}],R0=n=>Math.floor((n-1)/3)%hi.length;function P0(n,e,t,i,r){let s=ot(e,0,2.1,-5.12);le(s,7486521,0,-1.3,0,11.5,2.6,3);let o=new Bt({color:16767877}),a=zr(7,15);for(let g of[-1,1]){for(let p=0;p<2;p++){let u=g*(3.2+p*1.57),v=2.3+p*.64;le(s,p?a:g===1?14525778:14125686,u,v/2,0,1.52,v,2.25),lf(ot(s,u,0,0),1.59,v,1.17,p+1),Ul(s,u,1.49,1.35,1.33,!0);for(let x=0;x<3;x++)for(let y of[-1,1])le(s,dt,u+y*.34,.42+x*.706,1.16,.46,.6,.08),le(s,o,u+y*.34,.42+x*.706,1.23,.36,.51,.08),le(s,dt,u+y*.34,.42+x*.706,1.29,.043,.51,.05)}for(let p=0;p<5;p++)le(s,Je,g*(2.1+p*.036),.09+p*.075,1.2-p*.14,.4,.15,.3)}le(s,13874838,0,1.54,0,4.59,3.1,2.39);for(let g of[-2,-1.45,1.45,2]){ye(s,Je,g,1.29,1.19,.141,2.55);for(let p of[.19,2.49])ye(s,Be,g,p,1.19,.21,.19)}le(s,Je,0,2.64,0,4.82,.21,2.82);for(let g=-1;g<=1;g++)le(s,7346738,g*.785,.876,1.203,.657,1.746,.077);Ul(s,0,1.42,1.34,2.59);for(let g of[-1,1])le(s,Je,g*1.13,3.283,1.32,2.58,.207,.196,-.437*g);for(let g=0;g<8;g++)le(s,g%2?13003327:13268290,0,2.87+g*.12,0,4.82-g*.55,.14,2.62);for(let g=-7;g<=7;g++)Se(s,o,g*.278,2.65,1.43,.067,.066,.07);let c=t(n,0,4.12,-3.69,2.56,.83),l=new ft(new Gn(4.63,2.92,2.26));l.position.set(0,4.2,-5.14),l.updateMatrixWorld(),l.userData.id="theatre",r.push(l);let h=ot(n),f=hi.map((g,p)=>{let u=ot(h);for(let v of[-1,1])for(let x=0;x<12;x++){let y=(x*.443+.13)*v,T=4.54+.27*((x-5)/6)**2,w=[g.color,16757264,p===1?2657500:13838146,2725511][x%4];if(le(u,Be,y,T+.22,.12,.451,.022,.028),p===0){let R=new ft(new Cs(.202,.41,4),new Hn({color:w}));R.position.set(y,T,.12),R.rotation.x=yi,u.add(R)}else p===1?Se(u,new Bt({color:x%2?16767132:g.color}),y,T,.12,.127,.19,.127):le(u,Be,y,T,.12,.19,.19,.19,.79)}return Pn(u),u}),d=Array.from({length:9},(g,p)=>i(n,0,3.57,[2455945,9581641,Je,12093987][p%4]).f),m=[];for(let g of[-1,1]){let p=new Float32Array(210),u=new zt;u.setAttribute("position",new $t(p,3));let v=new Do(u,new As({size:.091,color:g===1?16767605:16748970}));v.frustumCulled=!1,v.position.set(3.96*g,5.93,-5.32),n.add(v),m.push(v)}let _=0;return{set(g){_=g,c("\u5927\u5267\u9662",!0),f.forEach((p,u)=>p.visible=g===u),d.forEach(p=>p.visible=g===0),m.forEach(p=>p.visible=g===2)},animate(g){h.rotation.z=.015*Math.sin(g*1.6),_===0&&d.forEach((p,u)=>{p.position.x=(g*.85+u*1.17)%10.6-5.25,p.rotation.z=.14*Math.sin(g*8+u),p.position.y=.1*Math.abs(Math.sin(g*5+u))}),_===2&&m.forEach((p,u)=>{let v=p.geometry.attributes.position,x=(g*.52+.39+u*.25)%1;for(let y=0;y<v.count;y++){let T=x*2.32*(.55+y%4*.15),w=yi*y*.5729;v.setXYZ(y,Math.cos(w)*T,Math.sin(w)*T-x*x*.84,y%5*.05)}v.needsUpdate=!0,p.material.size=.145*(1-x)})}}}function I0(n,e,t){let i=ot(n),r=ot(i);le(r,4001825,0,2,-2,11.6,6,.39),le(r,dt,0,.1,-.13,11.65,.4,4);let s=new Bt({color:16772530});for(let d=0;d<4;d++)ye(r,d%2?Be:8066358,0,.3+d*.066,-.27,4.02-d*.26,.086);for(let d=-11;d<=11;d++){let m=d*.43;ye(r,d%2?6558261:9442356,m,2.2,-1.56,.312,4.56),Se(r,s,m,4.38-.66*Math.cos(m*.84),-1.17,.082,.082,.082)}for(let d of[-1,1]){for(let m of[0,1,2]){let _=(4.61+.34*m)*d;ye(r,m===1?Je:Be,_,2.57,.51,.166,5.31);for(let g of[.58,4.55])ye(r,Be,_,g,.51,.228,.19)}for(let m=0;m<7;m++)Se(r,10754870,d*(m*.67+.39),4.75+.34*Math.cos(m),.07,.85,.53,.5)}let o=[];for(let d=0;d<2;d++)for(let m=0;m<12-d;m++){let _=(m-5.5+d*.5)*.86,g=2.36+d*.92;le(r,6886955,_,.1,g,.77,.42,.62);let p=t(i,_,g,[1065310,dt,pt,4548188][m%4]).f;p.rotation.y=yi,p.position.y=.22,p.scale.setScalar(1.23),o.push(p)}Pn(r);let{trio:a,perform:c,book:l}=Hl(i,e),h=[];for(let d of[-2.28,0,2.28]){let m=new ft(new Cs(1.34,4.74,26),new Bt({transparent:!0,opacity:.104,blending:Qo,depthWrite:!1}));m.position.set(d,2.9,0),i.add(m),h.push(m)}let f=[-1,1].map(d=>{let m=ot(i);for(let _=0;_<14;_++)ye(m,_%2?11411e3:7868973,d*(_*.4+.15),2.67,1.31,.29,4.79);return Pn(m),m});return{world:i,update(d,m,_,g){l(m?.band),a.forEach((p,u)=>{p.root.position.set((u-1)*2.26,.54,u===1?.3:-.32),p.root.scale.setScalar(1.16)}),h.forEach(p=>p.material.color.setHex(hi[g].color))},animate(d,m,_,g,p){let u=Math.min(1,m*1.15);f.forEach((v,x)=>v.position.x=(x?1:-1)*4.22*(1-(1-u)**3)),o.forEach((v,x)=>v.rotation.z=.084*Math.sin(d*2.5+x)),c(d,p,g),a.forEach((v,x)=>{h[x].rotation.z=.18*Math.sin(d+x)})}}}var Hs=new Bt({color:16767625});function Wr(n,e,t,i,r,s){let o=document.createElement("canvas");o.width=512,o.height=Math.round(512*s/r);let a=o.getContext("2d"),c=new tn(o);c.colorSpace=Tt;let l=new ft(new ri(r,s),new Bt({map:c,toneMapped:!1}));l.position.set(e,t,i),n.add(l);let h;return(f,d=!1)=>{let m=f+d;if(h===m)return;h=m,a.fillStyle=d?"#ffcb75":"#14253b",a.fillRect(0,0,o.width,o.height),a.strokeStyle="#d09b50",a.lineWidth=10,a.strokeRect(4,4,o.width-8,o.height-8),a.fillStyle=d?"#471922":"#ffedc8",a.textAlign="center",a.textBaseline="middle";let _=f.split("|"),g=Math.round(o.height/(_.length+.33)*.83);a.font="bold "+g+"px system-ui,sans-serif",_.forEach((p,u)=>a.fillText(p,256,o.height*(u+.5)/_.length,475)),c.needsUpdate=!0}}function Wl(n,e,t,i){let r=ot(n,e,0,t),s=Se(r,i,0,.26,0,.149,.21,.129);Se(r,14981989,0,.55,0,.145,.153,.14),Se(r,pt,0,.63,-.014,.153,.102,.151);for(let o of[-1,1])ye(r,pt,.07*o,.1,0,.047,.19),Se(r,pt,o*.061,.55,.129,.017,.019,.014);return{f:r,paint(o){s.material.color.getHex()!==o&&(s.userData.own||(s.material=s.material.clone(),s.userData.own=!0),s.material.color.setHex(o))}}}function xf(n){le(n,3619926,0,-.23,0,11.48,.41,7.38),le(n,Be,0,-.38,0,11.57,.085,7.46);for(let e=0;e<22;e++)for(let t=0;t<14;t++){let i=[7889755,7233635,9732210][(e+t*2)%3];le(n,i,(e-10.5)*.52,-.039,(t-6.5)*.522,.5,.081,.503)}}function Qb(){let n=new Ht,e=ot(n),t=[],i=[];le(e,4605020,0,-.23,0,11.48,.38,7.38),le(e,h0(),0,-.024,0,11.48,.049,7.38);for(let o=0;o<8;o++){let a=[0,1,4,7,2,3,5,6][o],c=(o%4-1.5)*2.68,l=o<4?-2.41:.96,h=o<4?1.24:0,f=ot(e,c,h,l);if(h&&le(f,8081729,0,-.63,0,2.67,1.26,2.29),u0(f,a,Hs),a>=5&&a<7&&le(f,Be,0,1.575,.86,2.28,.76,.17),a===4)for(let g=-4;g<=4;g++)le(f,g%2?pt:Je,g*.19,2.01,.58,.17,.12,.32);if(a===2||a===3)for(let g of[-1,1])ye(f,6304027,.83*g,.35,1.45,.062,.72),Se(f,2654301,.83*g,.823,1.45,.26,.381,.26);let d=new ft(new Gn(2.57,2.94,2.25));d.position.set(c,h+1.46,l+.14),d.updateMatrixWorld(),d.userData.id=a,i.push(d);let m=Wr(n,c,h+1.56,l+1.004,2.1,.66),_=Array.from({length:4},(g,p)=>{let u=Wl(n,c-.54+p*.36,l+1.43,Xi[0]);return u.f.position.y=h,u});t[a]={label:m,workers:_}}for(let o of[2.91,3.33])le(e,Be,0,.036,o,11.45,.028,.036);for(let o of[-5.31,5.31])ye(e,pt,o,.89,2.68,.052,1.78),ye(e,Be,o,.22,2.68,.119,.42),Se(e,Hs,o,1.86,2.68,.19,.226,.19),ye(e,pt,o,2.09,2.68,.213,.09);let r=P0(n,e,Wr,Wl,i);Pn(e);let s=ot(n,0,0,3.12);le(s,16756491,0,.375,0,1.61,.52,.53),le(s,Je,0,.66,0,1.68,.39,.58);for(let o=-2;o<=2;o++)le(s,2111319,o*.308,.678,0,.24,.28,.615);le(s,4596778,0,.92,0,1.77,.117,.65),le(s,Je,0,1.002,0,1.368,.104,.55),le(s,pt,-.356,1.136,0,.923,.026,.029,-.224),le(s,Be,0,.399,.291,1.61,.061,.051);for(let o of[-1,1]){Se(s,Hs,o*.82,.31,0,.049,.087,.08);for(let a of[-.24,.24])Se(s,pt,o*.53,.14,a,.126,.126,.079)}return{world:n,animate(o,a,c,l){r.animate(o),s.position.x=Math.sin(o*.25)*4.16;for(let h of t)for(let{f}of h.workers)if(f.visible){let d=l?1:Math.min(1,Math.max(0,(c-(f.userData.enter??0))/500));f.rotation.z=.085*Math.sin(o*2.2+f.position.x),f.position.z=(f.position.y>1?-2.41:.96)+1.43+(1-d)*.77}},update(o,a,c,l){r.set(l),t.forEach(({label:h,workers:f},d)=>{let m=d===7?7+a.id:d;h(d===7?lt[a.id]+"\u9910\u5385":Qs[d],c.includes(m)),f.forEach(({f:_,paint:g},p)=>{let u=o.board[m][p];u&&!_.visible&&(_.userData.enter=performance.now()),_.visible=!!u,u&&(g(Xi[u.owner]),_.scale.setScalar(u.role==="assistant"?.63:1))})})},hit(o,a){let c=o.intersectObjects(i,!1)[0]?.object.userData.id;return c===7?7+a.id:c}}}function eM(){let n=new Ht,e=ot(n);xf(e),le(e,zr(26,5),0,1,-3.49,11.44,2,.25);for(let i of[-4.5,-1.5,1.5,4.5]){le(e,dt,i,.86,-3.31,2.76,1.54,.15);for(let r=-3;r<=3;r++){let s=i+r*.35;ye(e,r%2?1590069:8925762,s,1.28,-3.12,.135,.52),ye(e,Be,s,1.61,-3.12,.055,.18),ye(e,Je,s,1.28,-3.12,.138,.17)}}let t=[];for(let i=0;i<4;i++){let r=(i%2?1:-1)*2.63,s=i<2?-1.49:1.92,o=ot(e,r,0,s),a=tt.tables[i]||2;i<3?(ye(o,dt,0,.37,0,.18,.74),ye(o,Be,0,.72,0,1.16,.12),ye(o,9580612,0,.8,0,1.12,.088),ye(o,Je,0,1,0,.083,.34),Se(o,Hs,0,1.24,0,.072,.12,.072)):(le(o,dt,0,.46,0,3.3,.9,.84),le(o,Be,0,.92,0,3.4,.084,.93));let c=Array.from({length:a},(f,d)=>{let m=(d/a+.25)*yi*2,_=Math.sin(m),g=Math.cos(m),p=i<3?_*1.37:_*.79,u=i<3?g*1.37:.74;ye(o,dt,p,.22,u,.32,.445),ye(o,2384985,p,.46,u,.32,.05),Nl(o,_*.719,i<3?.865:.99,g*.719,d);let v=Wl(n,r+p,s+u,pt);return v.f.scale.setScalar(1.65),v.f.position.y=.43,v.f.rotation.y=Math.atan2(-p,-u),v}),l=Wr(n,r,1.69,s,2.77,.61);n.children.at(-1).rotation.x=-.55;let h=i===3?[]:Array.from({length:a},(f,d)=>{let m=ot(n,r+(d-(a-1)/2)*.37,.87,s+.38);return Array.from({length:3},(_,g)=>{let p=ot(m,0,.074*g,0);return ye(p,11691540,0,0,0,.185,.067),ye(p,16767828,0,.038,0,.183,.026),ye(p,16098337,0,.056,0,.126,.022),le(p,16772233,0,.073,0,.045,.025,.167),p})});t.push({patrons:c,sign:l,coins:h})}return Pn(e),{world:n,hit(i){let r=i.ray.intersectPlane(new Bn(new U(0,1,0),-.92),new U);if(r&&Math.abs(r.x)<5.2&&Math.abs(r.z)<3.75)return"table:"+((r.z>.2?2:0)+(r.x>0?1:0))},animate(i){for(let{patrons:r}of t)for(let{f:s}of r)s.visible&&(s.rotation.z=.07*Math.sin(2.81*i+s.position.x))},update(i,r){let{paid:s,rate:o}=On(i,r);t.forEach(({patrons:a,sign:c,coins:l},h)=>{let f=h===3?r.bar:r.criticAt===h?[3]:r.tables.find(m=>m.table===h)?.people||[],d=h===3||r.criticAt===h?0:f.length*o;l.forEach((m,_)=>m.forEach((g,p)=>g.visible=!!d&&!s&&_<f.length&&p<o)),c((h===3?"\u5427\u53F0":tt.tables[h]+"\u4EBA\u684C")+" \xB7 "+(h===2&&r.track<5?"\u5F85\u89E3\u9501":d?(s?"\u5DF2\u6536":"\u5F85\u6536")+d+"\u5143":f.map(m=>Yn[m]||"\u8BC4").join("")||"\u7A7A"),!!f.length),a.forEach(({f:m,paint:_},g)=>{m.visible=g<f.length,m.visible&&_(Vs[f[g]])})})}}}function tM(){let n=new Ht,e=ot(n);xf(e);for(let i=-10;i<=10;i++)ye(e,i%2?5838637:9970234,i*.52,2,-3,.36,4.5),Se(e,Hs,i*.52,4,-2.64,.105,.102,.1);Pn(e);let t=Xi.map(i=>{let r=ot(n);le(r,i,0,1,0,2.42,2,2.15);for(let c of[.1,2])le(r,Be,0,c,0,2.49,.117,2.2);let s=Wr(r,0,1.09,1.101,2.29,1.65),o=r.children.at(-1),a=ot(n);ye(a,Be,0,.3,0,.105,.6),ye(a,Be,0,.065,0,.39,.13),Se(a,Be,0,.76,0,.42,.421,.42),ye(a,Be,0,.966,0,.455,.094);for(let c of[-1,1]){let l=new ft(new ki(.217,.045,8,20),a.children[0].material);l.position.set(c*.396,.766,0),a.add(l)}return{part:r,label:s,face:o,trophy:a,height:0}});return{world:n,update(i){t.forEach(s=>s.part.visible=s.trophy.visible=!1);let r=ao(i);r.forEach(({id:s,total:o,win:a},c)=>{let l=t[s],h=([[1,0],[1,0,2],[1,2,0,3]][r.length-2][c]-(r.length-1)/2)*2.68;l.height=a?3.52:3.1-c*.415,l.part.visible=l.trophy.visible=!0,l.part.position.x=l.trophy.position.x=h,l.trophy.scale.setScalar(a?1.12:.78),l.face.scale.y=1.98/l.height,l.label((a?"\u9996\u4F4D ":c+1+" \xB7 ")+lt[s]+"|"+o+" \u5206 \xB7 "+i.ps[s].stars.length+"\u2605",a)})},animate(i,r){for(let s of t)if(s.part.visible){let o=s.height*(1-(1-Math.min(1,r*1.55))**3);s.part.scale.y=o/2,s.trophy.position.y=o+.08,s.trophy.rotation.y=Math.sin(i*1.4)*.34}}}}function nM(n){let e=new Ht,t=ot(e);xf(t);let{book:i,trio:r}=_f(e,n),s=Xi.slice(0,3).map((o,a)=>{let c=(a-1)*3.75,l=ot(t,c,0,-.56);le(l,o,0,3,0,3.56,6,.57);for(let _ of[-1,1]){le(l,Be,_*1.716,3,.32,.104,6,.08);for(let g=.24;g<6;g+=.3)Se(l,Hs,1.55*_,g,.41,.075,.075,.062)}for(let _ of[.09,4.92,5.93])le(l,Be,0,_,.39,3.52,.088,.08);let h=Wr(e,c,5.45,-.1,3.05,.79),f=Wr(e,c,1.45,.02,2.96,.6),d=Wr(e,c,.76,.02,3.14,.55),m=Xi.map((_,g)=>{let p=[];for(let u=0;u<8;u++)p.push(le(e,_,c+(g-1.5)*.76,.12+u*.195,1.52,.571,.18,.46));return p});return{who:h,awards:f,name:d,x:c,chips:m}});return Pn(t),{world:e,update(o){i(o.bill),s.forEach(({who:a,awards:c,name:l,x:h,chips:f},d)=>{let m=o.bill[d],_=r[d];a(ln[d],!!m),l(m?m.name+" \xB7 "+m.fame+"\u7EA7":"\u7B49\u5F85\u767B\u699C"),c(o.awards[d].join(" / ")+" \u5206",!0),_.root.scale.setScalar(m?1:.8),_.root.position.set(h,2.06,m?.55:.3),f.forEach((g,p)=>g.forEach((u,v)=>u.visible=v<o.ads[d][p]))})},animate(o){r.forEach((a,c)=>{a.root.rotation.y=Math.sin(o+c)*.21,a.arm.rotation.z=Math.sin(Gs(o).count*Math.PI)*.15})}}}function L0(n,e,t){let i={},r={street:Qb,dining:eM,rank:tM,bill:()=>nM(t),theatre:()=>I0(new Ht,t,Wl)},s=new ni,o=new Bi(16769966,2.25);o.position.set(-5,12,6),o.castShadow=!0,Object.assign(o.shadow.camera,{left:-10,right:10,top:10,bottom:-10}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.set(1024,1024),o.shadow.bias=-5e-4,s.background=new je(726824),s.add(new si(16768959,9603021,1.65),o);let a=[],c,l,h,f;return n.addEventListener("pointerdown",d=>f=[d.clientX,d.clientY]),n.addEventListener("pointerup",d=>{if(!f||Math.hypot(d.clientX-f[0],d.clientY-f[1])>9)return;let m=n.getBoundingClientRect(),_=d.clientX-m.left,g=m.bottom-d.clientY,p=a.find(v=>_>=v.x&&_<=v.x+v.w&&g>=v.y&&g<=v.y+v.h);if(!p)return;if(p.id==="rank"&&c==="district"){e("rank");return}if(!p.model.hit)return;let u=new Ko;u.setFromCamera(new _e((_-p.x)*2/p.w-1,(g-p.y)*2/p.h-1),p.camera),e(p.model.hit(u,h))}),{show(d,m,_,g,p){c!==d&&(c=d,a=(c==="district"?["street","dining","rank"]:d?[d]:[]).map(u=>({id:u,model:i[u]??=r[u](),camera:new oi(-6,6,4,-4,.1,100)})),l=performance.now()),h=_;for(let u of a)u.model.update(m,_,g,p)},render(d,m,_,g,p,u,v){if(!a.length)return!1;let x=n.clientWidth,y=n.clientHeight,T=Math.round(x*.626),w=Math.round(y*.475);d.setScissorTest(!0);for(let[R,A]of a.entries()){let{id:M,model:b,camera:P}=A,[N,B,G,L]=c!=="district"?[0,0,x,y]:[[0,0,T,y],[T,w,x-T,y-w],[T,0,x-T,w]][R];Object.assign(A,{x:N,y:B,w:G,h:L}),d.setScissor(N,B,G,L),d.setViewport(N,B,G,L);let[D,V,F,ee]={street:[.54,3.29,11.56,12.34],dining:[1.02,.6,7.87,11.94],rank:[.34,2.19,7.32,11.82],bill:[.24,2.93,7.35,11.9],theatre:[.255,2.14,6.3,11.7]}[M],ae=G/L,me=g*.52+.061*Math.sin(_*.41),Ce=Math.max(F,ee/ae)/2*(1+Math.abs(me)*.28);P.left=-Ce*ae,P.right=Ce*ae,P.top=Ce,P.bottom=-Ce;let Ie=18*Math.cos(D);P.position.set(Math.sin(me)*Ie,V+18*Math.sin(D),Math.cos(me)*Ie),P.lookAt(0,V,0),P.updateProjectionMatrix(),b.animate?.(_,u?1:Math.max(0,(p-l)/1e3),p,u,v),s.add(b.world),d.render(s,P),s.remove(b.world)}return d.setScissorTest(!1),d.setViewport(0,0,x,y),!0}}}function iM(n){let e=document.createElement("canvas");e.width=1600,e.height=800,_0(e);let t=new tn(e);t.colorSpace=Tt,le(n,new Bt({map:t,toneMapped:!1}),0,2.5,-2.3,10.4,5.2,.08);for(let r=0;r<19;r++)le(n,[10047793,7024926,8930608][r%3],0,-.11,-2.25+r*.335,14,.2,.327);for(let r of[-1,1]){for(let s=0;s<10;s++){let o=ye(n,s%2?8588838:11936308,r*(1.49+.206*s),2.33,-1.62,.24,5.6);o.rotation.z=r*(.031+.017*s)}ye(n,Be,1.78*r,1.4,-1.36,.05,2.8),le(n,dt,4.35*r,1.25,-.65,2.32,2.52,1.18);for(let s=0;s<4;s++){le(n,Be,4.3*r,.71*s+.29,.022,2.5,.054,.1);for(let o=0;o<9;o++){let a=ot(n,r*(3.4+.219*o),.71*s+.33,.02),c=.2+.125*((s+o)%3)/2;ye(a,[8662309,3039823,3228512][(o+2*s)%3],0,c/2,0,.079,c),ye(a,Je,0,c*.48,0,.082,c*.32),ye(a,4219716,0,c*1.23,0,.03,c*.46),ye(a,Be,0,c*1.46,0,.033,.04)}}}let i=new Bt({color:16770203});for(let r=-4;r<=4;r++){let s=r*1.025,o=3.43+Math.abs(r)*.13;ye(n,pt,s,o+.7,-.4,.015,1.5),ci(n,new ii(.062,.203,.231,20),Be,s,o,-.4,1,1,1),Se(n,i,s,o-.112,-.4,.116,.138,.116)}for(let r of[-1,1]){let s=ot(n,2.45*r,-.18,1.36);ye(s,dt,0,.55,0,.09,1.1),ye(s,4396837,0,1.06,0,.78,.08),ye(s,Je,0,1.1,0,.741,.032),ye(s,Be,0,1.112,0,.726,.004),ye(s,7545652,0,1.121,0,.692,.014);for(let a of[-1,1])ye(s,Je,.22*a,1.146,.17*a,.179,.026),ye(s,Be,.22*a,1.17,.17*a,.109,.027),ye(s,dt,.22*a,1.19,.17*a,.079,.018);let o=.36*r;ye(s,Be,o,1.2,-.27,.086,.19),ye(s,Je,o,1.38,-.27,.05,.3),Se(s,i,o,1.59,-.27,.043,.095,.043),Ll(s,16748594,2.5,2,o,1.6,-.27)}for(let r=0;r<3;r++)ye(n,[12878403,7082528,14718790][r],0,.004+r*.012,0,1.49-.07*r,.018);ye(n,9578041,0,.041,0,1.31,.01)}function yf(n,e,t=0){let i=e==="vital",r=e==="marina",s=i&&(t===1||t===3),o=[16035191,13336665,15044962,15381123,11887937,16104850][t],a=[i?2363170:1578789,1587762,6497076,1515576,3675176,4534313][t],c=[i?6828833:3087387,2167329,8799778,2889761,5514023,6705483][t],l=ot(n),h=ot(l,0,i?1.08:.852,0),f=ot(h,0,1.08,0),d,m,_;if(s)for(let u of[-1,1])Wi(l,a,.151,[u*.149,1.19,0],[u*.203,.12,.055]),Se(l,pt,u*.203,.119,.128,.17,.108,.27);else if(i){ci(l,new ii(.257,.526,1.22,32),a,0,.673,0,1,1,.9);for(let u=-4;u<5;u++){let v=u*.34;Wi(l,u%2?4332592:2625827,.022,[Math.sin(v)*.249,1.18,Math.cos(v)*.21],[Math.sin(v)*.505,.094,Math.cos(v)*.465])}ye(l,8073772,0,.077,0,.525,.036)}else{ye(l,dt,0,.742,-.083,.41,.12);for(let u of[-1,1]){for(let v of[-.31,.13])ye(l,dt,u*.253,.37,v,.048,.74);Wi(l,a,.147,[u*.145,.85,0],[u*.235,.76,.375],[u*.255,.188,.46]),Se(l,pt,u*.255,.139,.54,.164,.109,.259)}}Se(h,a,0,.297,0,.401,.576,.301),ye(h,o,0,.77,.014,.131,.27),le(h,Je,0,.542,.286,.193,.445,.041);for(let u of[-1,1])Se(h,pt,u*.134,.556,.29,.069,.254,.042,-u*.39),Se(f,o,u*.386,-.008,.012,.075,.106,.063),i&&!s&&Se(f,Be,u*.396,-.135,.052,.044,.076,.045);if(i&&!s){Se(f,c,-.18,.23,-.185,.36,.424,.313),d=ot(f,-.36,0,-.11);for(let u=0;u<6;u++)Se(d,c,u%2?-.022:.02,-.09*u,0,.114-.01*u,.089,.083);for(let u=0;u<2;u++)for(let v=0;v<7;v++){let x=v*.898;Se(f,u?14959675:10291238,-.36+(.116-.053*u)*Math.sin(x),.187+(.116-.053*u)*Math.cos(x),.238+.05*u,.073,.087,.043,-x)}Se(f,Be,-.36,.187,.34,.029,.036,.024);for(let u=-5;u<=5;u++){Se(h,Be,u*.045,.491+u*u*.004,.348,.022,.024,.025);let v=.065*u;Wi(h,1314586,.013,[v,.37,.332],[v-.055,.13-.014*u,.334],[v-.037,-.21-.02*u,.317])}Se(h,Be,0,.443,.35,.048,.063,.028)}else for(let u of[-1,1])Se(h,pt,u*.075,.667,.34,.089,.071,.046,u*.24);Se(f,o,0,.054,0,.405,.46,.374),Se(f,c,0,.25,-.044,.431,.334,.397);for(let u of[-1,1])Se(f,c,u*.34,.16,.06,.071,.166,.158),Se(f,2562073,u*.155,.025,.344,.032,.061,.023),Se(f,Je,u*.148,.047,.364,.009,.011,.009),Se(f,c,u*.165,.142,.334,.093,.022,.027,u*.099);Se(f,o,0,-.059,.377,.05,.057,.048);let g=Se(f,i?9441577:4922902,0,-.167,.338,.083,.037,.027);if(r||t===3){for(let u of[-1,1])ci(f,new ki(.114,.019,6,24),pt,.147*u,.027,.371,1,.81,1);le(f,pt,0,.046,.386,.074,.021,.028)}else if(!i||s){for(let u of[-1,1])Se(f,c,.061*u,-.116,.365,.081,.032,.026,-u*.21);Se(f,c,0,-.266,.127,.309,.145,.219)}else for(let u of[-1,1])Se(f,12017477,.222*u,-.076,.309,.059,.026,.017);let p=ot(h,-.325,.524,.005);if(i){for(let u=0;u<4;u++)Se(p,o,-.531+u*.03,.22+.02*Math.sin(u),.34,.016,.077,.021,.15+u*.08);Wi(p,a,.105,[0,0,0],[-.26,-.219,.126],[-.47,.049,.29]),Se(p,o,-.48,.124,.321,.09,.135,.092,-.34),m=ot(h,.314,.493,.02),Wi(m,a,.101,[0,0,0],[.218,-.187,.184],[.396,.105,.281]),Se(m,o,.425,.198,.307,.084,.14,.068,-.276);for(let u=0;u<4;u++)Se(m,o,.38+u*.038,.315+.024*Math.sin(u),.334,.019,.087,.022,-u*.143);ye(l,pt,0,.912,.657,.022,1.74),ye(l,pt,0,.066,.657,.19,.034),Se(l,Be,0,1.825,.657,.092,.141,.092);for(let u=-2;u<=2;u++)ye(l,pt,0,1.835+u*.026,.657,.091,.01)}else{let u=ot(h,-.2,.237,.393);u.rotation.z=r?.376:.34;let v=new Oi;v.moveTo(.34,-.054),r?(v.bezierCurveTo(.31,-.38,.03,-.156,-.099,-.228),v.bezierCurveTo(-.35,-.393,-.516,-.202,-.516,0),v.bezierCurveTo(-.516,.202,-.35,.393,-.099,.228),v.bezierCurveTo(.03,.156,.31,.38,.34,.054)):(v.bezierCurveTo(-.12,-.532,-.518,-.294,-.518,0),v.bezierCurveTo(-.518,.294,-.12,.532,.34,.054)),v.closePath();let x=new Rr(v,{depth:.209,bevelSegments:2,bevelSize:.017,bevelThickness:.014}),y=new Xo(v);ci(u,x,6496538,0,0,-.067,1,1,1),ci(u,y,Je,0,0,.16,1,1,1),ci(u,y,r?12210205:16234556,0,0,.164,.97,.96,1);for(let[T,w,R]of[[.173,.118,dt],[.179,.103,Je],[.182,.092,pt]])Se(u,R,.052,0,T,w,w,.019);le(u,pt,.578,0,.134,.786,.115,.066);for(let T=0;T<11;T++)le(u,Be,.244+T*.057,0,.172,.008,.112,.009);le(u,dt,-.331,0,.172,.061,.18,.041);for(let T=0;T<6;T++)for(let w of r?[0]:[-.003,.003])le(u,Je,.306,(T-2.5)*.017+w,.204,1.264,.0025,.0035);if(r){le(u,dt,1.033,0,.144,.235,.139,.052);for(let T=0;T<3;T++)for(let w of[-1,1])Se(u,Je,.953+T*.073,w*.091,.143,.023,.034,.022)}else{Se(u,Be,1.069,0,.144,.148,.122,.035);for(let T=-5.5;T<=5.5;T++)le(u,Je,1.034,T*.014,.183,.177,.005,.009,T*.115),Se(u,Be,1.169-.016*Math.abs(T),T*.024,.176,.018,.016,.011);Se(u,dt,1.235,.012,.157,.061,.059,.032),Se(u,Be,1.241,.015,.184,.031,.033,.014)}Wi(h,a,.099,[.319,.55,.019],[.551,.138,.142],[.495,.344,.472]),_=Se(h,o,.44,.455,.54,.092,.109,.089),Wi(p,a,.111,[0,0,0],[-.246,-.109,.266],[-.072,-.35,.647]),Se(p,o,.028,-.346,.663,.133,.087,.051);for(let T=0;T<4;T++)Se(p,o,.131,-.3-T*.035,.651,.083,.021,.028,-.14*T)}return{root:l,body:h,arm:p,head:f,singer:i,braid:d,gesture:m,hand:_,mouth:g}}function D0(n,e,t,i){let r=n.getContext("webgl2",{antialias:!0});if(!r)return null;let s=new Bs({canvas:n,context:r,antialias:!0}),o=L0(n,e,yf),a=new ni,c=new Zt(35,1,.1,50),l=r.getExtension("WEBGL_debug_renderer_info"),h=l&&/SwiftShader|llvmpipe/.test(r.getParameter(l.UNMASKED_RENDERER_WEBGL)),f=matchMedia("(prefers-reduced-motion: reduce)").matches;s.toneMapping=Vc,s.toneMappingExposure=1.11,s.shadowMap.enabled=!h,s.shadowMap.type=Lc,a.background=new je(1511715);let d=ot(a);iM(d),Pn(d);let m=new jo(16768419,46,12,.52,.41);m.position.set(-1.7,4.86,3.1),m.castShadow=!0,m.shadow.mapSize.set(1024,1024),m.shadow.bias=-3e-4,m.target.position.set(0,1.31,0),a.add(m,m.target,new si(16766653,12089800,.82)),Ll(a,16746543,13,6,1.35,3,-1.12),Ll(a,7446015,6,6,2.22,2,1);let{trio:_,book:g,perform:p}=Hl(a,yf),u=[];for(let B of[-1,1])for(let G=0;G<2;G++){let L=ot(a,B*(2.03+G*.86),-.29,1.74),D=Se(L,3556704,0,.91,0,.29,.49,.26);Se(L,G?9654586:15248513,0,1.54,0,.267,.31,.25),Se(L,G?3741224:6370857,0,1.624,.08,.29,.27,.235),ye(L,dt,0,.45,0,.265,.85),D.material=D.material.clone(),u[G*2+(B>0?1:0)]={guest:L,top:D}}u.forEach(({guest:B})=>B.visible=!1);let v=!0,x=[],y=0,T=null,w=-1e3,R=!1,A=!1,M=!0,b=b0(n,yf,t,i,()=>M=!0,h);for(let[B,G]of Object.entries({pointerdown:b.down,pointermove:b.move,pointerup:b.release,pointercancel:L=>b.release(L,!0),lostpointercapture:L=>b.release(L,!0)}))n.addEventListener(B,L=>{b.active()&&(G(L),L.stopImmediatePropagation())},!0);function P(){let B=n.clientWidth||1,G=n.clientHeight||1;s.setPixelRatio(Math.min(devicePixelRatio,1.8,(h?1350:1920)/B)),s.setSize(B,G,!1),c.aspect=B/G,c.updateProjectionMatrix(),M=!0}n.onpointerdown=B=>{T=B.clientX-y*360,n.setPointerCapture(B.pointerId)},n.onpointermove=B=>{T!=null&&(y=Ou.clamp((B.clientX-T)/360,-.59,.59),M=!0)},n.onlostpointercapture=()=>T=null,new ResizeObserver(P).observe(n),P();function N(B){if(requestAnimationFrame(N),!M&&(b.active()||f||h&&!A||B-w<(h?125:32)))return;w=B,M=!1;let G=f?0:B/1e3,L=y+.064*Math.sin(G*.42);if(b.render(s,B)||o.render(s,c.aspect,G,y,B,f,R))return;let D=v&&c.aspect>1.3,V=Math.max(5.85,(D?14.1:9.1)/c.aspect);D?c.setViewOffset(1e3,1e3/c.aspect,-174,0,1e3,1e3/c.aspect):c.clearViewOffset(),c.position.set(Math.sin(L)*V,2.023,Math.cos(L)*V),c.lookAt(0,1.42,0),_.forEach(({root:F},ee)=>{F.position.x=(ee-1)*1.56,F.position.z=ee===1?.29:0,F.rotation.y=(1-ee)*.22;let ae=v||x[ee]?1:.89;F.scale.setScalar(ae)}),p(G,R,f),s.render(a,c)}return N(0),{show(B,G,L,D,V,F,ee){if(b.show(L==="board"?D:null,ee),L==="board"){o.show(null),M=!0;return}n.style.cursor="",o.show(L,D,B,V,F),v=!B,x=B?.band||[],L||g(x),A=!!B&&(!L||L==="theatre"),R=G&&Dn.music>0;let ae=B?[...B.tables.flatMap(me=>me.people),...B.bar,...B.critic?[3]:[]]:[];u.forEach(({guest:me,top:Ce},Ie)=>{me.visible=Ie<ae.length,me.visible&&Ce.material.color.setHex([11911114,pt,dt,16749956][ae[Ie]])}),M=!0}}}var vf=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return rM(e).buffer}};function rM(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,i),i+=r.byteLength}return t}function Sf(n){return new bf(n).unpack()}function Tf(n){let e=new Mf,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var bf=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,r="",s,o;for(;i<e;)s=t[i],s<160?(o=s,i++):(s^192)<32?(o=(s&31)<<6|t[i+1]&63,i+=2):(s^224)<16?(o=(s&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(s&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Mf=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,s=Math.floor(r*2**52),o=2**32,a=t<<31|i+1023<<20|s/o&1048575,c=s%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let o=t[s];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new vf,this._textEncoder=new TextEncoder}};var N0=!0,F0=!0;function Ws(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function bi(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){ca("Unable to polyfill events");return}let r=n.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(a,c){if(a!==e)return s.apply(this,arguments);let l=h=>{let f=t(h);f&&(c.handleEvent?c.handleEvent(f):c(f))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),s.apply(this,[a,l])};let o=r.removeEventListener;r.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function O0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(N0=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function k0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(F0=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function ca(){if(typeof window=="object"){if(N0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Xs(n,e){F0&&console.warn(n+" is deprecated, please use "+e+" instead.")}function B0(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){let r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Ws(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Ws(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Ws(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=Ws(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function U0(n){return Object.prototype.toString.call(n)==="[object Object]"}function wf(n){return U0(n)?Object.keys(n).reduce(function(e,t){let i=U0(n[t]),r=i?wf(n[t]):n[t],s=i&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):n}function Ef(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Ef(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{Ef(n,n.get(r),t)})}))}function Af(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&Ef(n,a,r)})}),r}var Yl={};Sa(Yl,{fixNegotiationNeeded:()=>Df,shimAddTrackRemoveTrack:()=>Lf,shimAddTrackRemoveTrackWithNative:()=>V0,shimGetSendersWithDtmf:()=>Pf,shimGetUserMedia:()=>Xl,shimMediaStream:()=>Cf,shimOnTrack:()=>Rf,shimPeerConnection:()=>ql,shimSenderReceiverGetStats:()=>If});var z0=ca;function Xl(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let f=function(d,m){return d?d+m.charAt(0).toUpperCase()+m.slice(1):m==="deviceId"?"sourceId":m};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[f("min",l)]=h.ideal,c.optional.push(d),d={},d[f("max",l)]=h.ideal,c.optional.push(d)):(d[f("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[f("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[f(d,l)]=h[d])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},r=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,f,d){f in h&&!(d in h)&&(h[d]=h[f],delete h[f])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let f;if(l.exact==="environment"||l.ideal==="environment"?f=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(f=["front"]),f)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(_=>_.kind==="videoinput");let m=d.find(_=>f.some(g=>_.label.toLowerCase().includes(g)));return!m&&d.length&&f.includes("back")&&(m=d[d.length-1]),m&&(a.video.deviceId=l.exact?{exact:m.deviceId}:{ideal:m.deviceId}),a.video=i(a.video),z0("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return z0("chrome: "+JSON.stringify(a)),c(a)},s=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){r(a,h=>{t.webkitGetUserMedia(h,c,f=>{l&&l(s(f))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return r(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(f=>{f.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(s(h))))}}}function Cf(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Rf(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.track.id):o={track:s.track};let a=new Event("track");a.track=s.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)}),r.stream.getTracks().forEach(s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.id):o={track:s};let a=new Event("track");a.track=s,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else bi(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Pf(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=r.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){s.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],i.apply(this,[s]),s.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function If(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=r.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Af(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let s=i.apply(this,[]);return s.forEach(o=>o._pc=this),s}),bi(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(o=>Af(o,s.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let r=arguments[0],s,o,a;return this.getSenders().forEach(c=>{c.track===r&&(s?a=!0:s=c)}),this.getReceivers().forEach(c=>(c.track===r&&(o?a=!0:o=c),c.track===r)),a||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function V0(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(f=>f.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),r.apply(this,arguments)}}function Lf(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return V0(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(f=>this._reverseStreams[f.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(f=>{if(this.getSenders().find(m=>m.track===f))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let f=new n.MediaStream(h.getTracks());this._streams[h.id]=f,this._reverseStreams[f.id]=h,h=f}i.apply(this,[h])};let r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,f){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(g=>g===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(g=>g.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let _=this._streams[f.id];if(_)_.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let g=new n.MediaStream([h]);this._streams[f.id]=g,this._reverseStreams[g.id]=f,this.addStream(g)}return this.getSenders().find(g=>g.track===h)};function s(l,h){let f=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let m=l._reverseStreams[d],_=l._streams[m.id];f=f.replace(new RegExp(_.id,"g"),m.id)}),new RTCSessionDescription({type:h.type,sdp:f})}function o(l,h){let f=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{let m=l._reverseStreams[d],_=l._streams[m.id];f=f.replace(new RegExp(m.id,"g"),_.id)}),new RTCSessionDescription({type:h.type,sdp:f})}["createOffer","createAnswer"].forEach(function(l){let h=n.RTCPeerConnection.prototype[l],f={[l](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[_=>{let g=s(this,_);d[0].apply(null,[g])},_=>{d[1]&&d[1].apply(null,_)},arguments[2]]):h.apply(this,arguments).then(_=>s(this,_))}};n.RTCPeerConnection.prototype[l]=f[l]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:s(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(m=>{this._streams[m].getTracks().find(g=>h.track===g)&&(d=this._streams[m])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function ql(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function Df(n,e){e.version>102||bi(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var jl={};Sa(jl,{shimAddTransceiver:()=>zf,shimCreateAnswer:()=>Hf,shimCreateOffer:()=>Gf,shimGetDisplayMedia:()=>G0,shimGetParameters:()=>Vf,shimGetStats:()=>Nf,shimGetUserMedia:()=>Zl,shimOnTrack:()=>Uf,shimPeerConnection:()=>$l,shimRTCDataChannel:()=>Bf,shimReceiverGetStats:()=>Of,shimRemoveStream:()=>kf,shimSenderGetStats:()=>Ff});function Zl(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){Xs("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return r(a,"mozAutoGainControl","autoGainControl"),r(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a,"autoGainControl","mozAutoGainControl"),r(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function G0(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Uf(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function $l(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function Nf(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[s,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[s||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,f)=>{c.set(f,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function Ff(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Of(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),bi(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function kf(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Xs("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Bf(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function zf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(s){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=r,a.sendEncodings=r,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Vf(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function Gf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Hf(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Jl={};Sa(Jl,{shimAudioContext:()=>Jf,shimCallbacksAPI:()=>qf,shimConstraints:()=>H0,shimCreateOfferLegacy:()=>jf,shimGetUserMedia:()=>Yf,shimLocalStreamsAPI:()=>Wf,shimRTCIceServerUrls:()=>Zf,shimRemoteStreamsAPI:()=>Xf,shimTrackEventTransceiver:()=>$f});function Wf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function Xf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(s)>=0)return;i._remoteStreams.push(s);let o=new Event("addstream");o.stream=s,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function qf(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let f=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[f]);return h?(d.then(l,h),Promise.resolve()):d},e.createAnswer=function(l,h){let f=arguments.length>=2?arguments[2]:arguments[0],d=i.apply(this,[f]);return h?(d.then(l,h),Promise.resolve()):d};let a=function(c,l,h){let f=r.apply(this,[c]);return h?(f.then(l,h),Promise.resolve()):f};e.setLocalDescription=a,a=function(c,l,h){let f=s.apply(this,[c]);return h?(f.then(l,h),Promise.resolve()):f},e.setRemoteDescription=a,a=function(c,l,h){let f=o.apply(this,[c]);return h?(f.then(l,h),Promise.resolve()):f},e.addIceCandidate=a}function Yf(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i(H0(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,r,s){e.mediaDevices.getUserMedia(i).then(r,s)}.bind(e))}function H0(n){return n&&n.video!==void 0?Object.assign({},n,{video:wf(n.video)}):n}function Zf(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){let s=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(Xs("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,s.push(a)):s.push(i.iceServers[o])}i.iceServers=s}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function $f(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function jf(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Jf(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var ed={};Sa(ed,{removeExtmapAllowMixed:()=>eh,shimAddIceCandidateNullOrEmpty:()=>fa,shimConnectionState:()=>Ql,shimMaxMessageSize:()=>ha,shimParameterlessSetLocalDescription:()=>da,shimRTCIceCandidate:()=>la,shimRTCIceCandidateRelayProtocol:()=>Kl,shimSendThrowTypeError:()=>ua});var qs=Pd(Qf());function la(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let r=new e(i),s=qs.default.parseCandidate(i.candidate);for(let o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,bi(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Kl(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||bi(n,"icecandidate",e=>{if(e.candidate){let t=qs.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function ha(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=qs.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=qs.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},r=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},s=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=qs.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=r(c),h=s(arguments[0],c),f;l===0&&h===0?f=Number.POSITIVE_INFINITY:l===0||h===0?f=Math.max(l,h):f=Math.min(l,h);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return f}}),this._sctp=d}return o.apply(this,arguments)}}function ua(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let o=r.send;r.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(r.readyState==="open"&&s.sctp&&l>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let s=i.apply(this,arguments);return t(s,this),s},bi(n,"datachannel",r=>(t(r.channel,r.target),r))}function Ql(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function eh(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function fa(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function da(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var sM=Pd(Qf());function W0({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=ca,i=B0(n),r={browserDetails:i,commonShim:ed,extractVersion:Ws,disableLog:O0,disableWarnings:k0,sdp:sM};switch(i.browser){case"chrome":if(!Yl||!ql||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=Yl,fa(n,i),da(n,i),Xl(n,i),Cf(n,i),ql(n,i),Rf(n,i),Lf(n,i),Pf(n,i),If(n,i),Df(n,i),la(n,i),Kl(n,i),Ql(n,i),ha(n,i),ua(n,i),eh(n,i);break;case"firefox":if(!jl||!$l||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=jl,fa(n,i),da(n,i),Zl(n,i),$l(n,i),Nf(n,i),Uf(n,i),kf(n,i),Ff(n,i),Of(n,i),Bf(n,i),zf(n,i),Vf(n,i),Gf(n,i),Hf(n,i),la(n,i),Ql(n,i),ha(n,i),ua(n,i);break;case"safari":if(!Jl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=Jl,fa(n,i),da(n,i),Zf(n,i),jf(n,i),qf(n,i),Wf(n,i),Xf(n,i),$f(n,i),Yf(n,i),Jf(n,i),la(n,i),Kl(n,i),ha(n,i),ua(n,i),eh(n,i);break;default:t("Unsupported browser!");break}return r}var oM=W0({window:typeof window>"u"?void 0:window}),td=oM;function qr(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var nh=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU),s=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:s,data:c,total:r};t.push(l),o=a,s++}return this._dataCount++,t}}};function aM(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n)t.set(r,i),i+=r.byteLength;return t}var nd=td.default||td,pa=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return nd.browserDetails.browser}getVersion(){return nd.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=nd.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},cM=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),q0=()=>Math.random().toString(36).slice(2),X0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},id=class extends nh{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=X0,this.browser=pa.getBrowser(),this.browserVersion=pa.getVersion(),this.pack=Tf,this.unpack=Sf,this.supports=(function(){let t={browser:pa.isBrowserSupported(),webRTC:pa.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(X0),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!pa.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=cM,this.randomToken=q0}},Kt=new id,lM="PeerJS: ";var rd=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[lM,...t];for(let r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},De=new rd,ud={},hM=Object.prototype.hasOwnProperty,mn="~";function ga(){}Object.create&&(ga.prototype=Object.create(null),new ga().__proto__||(mn=!1));function uM(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Y0(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new uM(t,i||n,r),o=mn?mn+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],s]:n._events[o].push(s):(n._events[o]=s,n._eventsCount++),n}function th(n,e){--n._eventsCount===0?n._events=new ga:delete n._events[e]}function sn(){this._events=new ga,this._eventsCount=0}sn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)hM.call(t,i)&&e.push(mn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};sn.prototype.listeners=function(e){var t=mn?mn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,s=i.length,o=new Array(s);r<s;r++)o[r]=i[r].fn;return o};sn.prototype.listenerCount=function(e){var t=mn?mn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};sn.prototype.emit=function(e,t,i,r,s,o){var a=mn?mn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,f;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,r),!0;case 5:return c.fn.call(c.context,t,i,r,s),!0;case 6:return c.fn.call(c.context,t,i,r,s,o),!0}for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c.fn.apply(c.context,h)}else{var d=c.length,m;for(f=0;f<d;f++)switch(c[f].once&&this.removeListener(e,c[f].fn,void 0,!0),l){case 1:c[f].fn.call(c[f].context);break;case 2:c[f].fn.call(c[f].context,t);break;case 3:c[f].fn.call(c[f].context,t,i);break;case 4:c[f].fn.call(c[f].context,t,i,r);break;default:if(!h)for(m=1,h=new Array(l-1);m<l;m++)h[m-1]=arguments[m];c[f].fn.apply(c[f].context,h)}}return!0};sn.prototype.on=function(e,t,i){return Y0(this,e,t,i,!1)};sn.prototype.once=function(e,t,i){return Y0(this,e,t,i,!0)};sn.prototype.removeListener=function(e,t,i,r){var s=mn?mn+e:e;if(!this._events[s])return this;if(!t)return th(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!i||o.context===i)&&th(this,s);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||r&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[s]=c.length===1?c[0]:c:th(this,s)}return this};sn.prototype.removeAllListeners=function(e){var t;return e?(t=mn?mn+e:e,this._events[t]&&th(this,t)):(this._events=new ga,this._eventsCount=0),this};sn.prototype.off=sn.prototype.removeListener;sn.prototype.addListener=sn.prototype.on;sn.prefixed=mn;sn.EventEmitter=sn;ud=sn;var Yr={};qr(Yr,"ConnectionType",()=>pr);qr(Yr,"PeerErrorType",()=>Vt);qr(Yr,"BaseConnectionErrorType",()=>sd);qr(Yr,"DataConnectionErrorType",()=>fd);qr(Yr,"SerializationType",()=>lh);qr(Yr,"SocketEventType",()=>dr);qr(Yr,"ServerMessageType",()=>rn);var pr=(function(n){return n.Data="data",n.Media="media",n})({}),Vt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),sd=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),fd=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),lh=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),dr=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),rn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Z0="1.5.5",od=class extends ud.EventEmitter{constructor(e,t,i,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+r+"peerjs?key="+s}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Z0),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),De.log("Server message received:",s)}catch{De.log("Invalid server message",r.data);return}this.emit(dr.Message,s)},this._socket.onclose=r=>{this._disconnected||(De.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(dr.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),De.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){De.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:rn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(dr.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},ih=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===pr.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(i.label,r);i._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){De.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;De.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(De.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:rn.Candidate,payload:{candidate:o.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":De.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(sd.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":De.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(sd.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":De.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},De.log("Listening for data channel"),e.ondatachannel=o=>{De.log("Received data channel");let a=o.channel;s.getConnection(t,i)._initializeDataChannel(a)},De.log("Listening for remote stream"),e.ontrack=o=>{De.log("Received remote stream");let a=o.streams[0],c=s.getConnection(t,i);if(c.type===pr.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){De.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);De.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),De.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===pr.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:rn.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Vt.WebRTC,r),De.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(Vt.WebRTC,i),De.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();De.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),De.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:rn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(Vt.WebRTC,r),De.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(Vt.WebRTC,i),De.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,r=this.connection.provider;De.log("Setting remote description",t);let s=this;try{await i.setRemoteDescription(t),De.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(Vt.WebRTC,o),De.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){De.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),De.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Vt.WebRTC,t),De.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(De.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return De.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){De.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},rh=class extends ud.EventEmitter{emitError(e,t){De.error("Error:",t),this.emit("error",new ad(`${e}`,t))}},ad=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},sh=class extends rh{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},oh=class n extends sh{static#e=this.ID_PREFIX="mc_";get type(){return pr.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Kt.randomToken(),this._negotiator=new ih(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{De.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{De.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){De.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case rn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case rn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:De.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){De.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},cd=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:r,path:s,key:o}=this._options,a=new URL(`${t}://${i}:${r}${s}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Z0),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){De.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Kt.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Kt.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw De.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},ah=class n extends sh{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return pr.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+q0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new ih(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{De.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{De.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{De.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(fd.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case rn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case rn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:De.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},_a=class extends ah{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>ah.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return De.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},ma=class extends _a{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new nh,this.serialization=lh.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Sf(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let r=aM(i.data);this._handleDataMessage({data:r})}}_send(e,t){let i=Tf(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);De.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},ld=class extends _a{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=lh.None}},hd=class extends _a{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Kt.chunkedMTU){this.emitError(fd.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=lh.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var ch=class n extends rh{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:ld,json:hd,binary:ma,"binary-utf8":ma,default:ma},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Kt.CLOUD_HOST,port:Kt.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Kt.randomToken(),config:Kt.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Kt.CLOUD_HOST?this._options.secure=Kt.isSecure():this._options.host==Kt.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&De.setLogFunction(this._options.logFunction),De.logLevel=this._options.debug||0,this._api=new cd(t),this._socket=this._createServerConnection(),!Kt.supports.audioVideo&&!Kt.supports.data){this._delayedAbort(Vt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Kt.validateId(i)){this._delayedAbort(Vt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(Vt.ServerError,r))}_createServerConnection(){let e=new od(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(dr.Message,t=>{this._handleMessage(t)}),e.on(dr.Error,t=>{this._abort(Vt.SocketError,t)}),e.on(dr.Disconnected,()=>{this.disconnected||(this.emitError(Vt.Network,"Lost connection to server."),this.disconnect())}),e.on(dr.Close,()=>{this.disconnected||this._abort(Vt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,r=e.src;switch(t){case rn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case rn.Error:this._abort(Vt.ServerError,i.msg);break;case rn.IdTaken:this._abort(Vt.UnavailableID,`ID "${this.id}" is taken`);break;case rn.InvalidKey:this._abort(Vt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case rn.Leave:De.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case rn.Expire:this.emitError(Vt.PeerUnavailable,`Could not connect to peer ${r}`);break;case rn.Offer:{let s=i.connectionId,o=this.getConnection(r,s);if(o&&(o.close(),De.warn(`Offer received for existing Connection ID:${s}`)),i.type===pr.Media){let c=new oh(r,this,{connectionId:s,_payload:i,metadata:i.metadata});o=c,this._addConnection(r,o),this.emit("call",c)}else if(i.type===pr.Data){let c=new this._serializers[i.serialization](r,this,{connectionId:s,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(r,o),this.emit("connection",c)}else{De.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(s);for(let c of a)o.handleMessage(c);break}default:{if(!i){De.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=i.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):De.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){De.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Vt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){De.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Vt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){De.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new oh(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){De.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){De.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(De.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;De.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)De.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)De.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Vt.ServerError,t))}};var $0=["\xCDris","Luz","Tom\xE1s","Nuno"];function hh(n,e=0){return String(n??"").replace(/[^\p{L}\p{N}_-]/gu,"").slice(0,8)||"\u5E97\u957F"+(e+1)}function j0(n,e,t={}){if(!Number.isInteger(e)||e<2||e>4)throw Error("\u65E0\u6548\u4EBA\u6570");return{limit:e,options:t,seats:[{name:hh(n),online:!0}],version:0,game:null}}function J0(n,e,t){if(typeof e!="string"||!/^[a-f0-9]{32}$/.test(e))return-1;let i=n.seats.findIndex(r=>r.token===e);if(i<0){if(n.game||(i=n.seats.findIndex(r=>!r.online),i<0&&(i=n.seats.length),i>=n.limit))return-1;n.seats[i]={token:e,name:hh(t,i)}}return n.seats[i].online=!0,i}function K0(n){n.game||(n.seats=Array.from({length:n.limit},(e,t)=>n.seats[t]?.online?n.seats[t]:{name:$0[t],ai:!0}),n.game=Ra(n.limit,n.options),n.version++)}function Q0(n,e){let t=n.seats[e];!n.game||n.game.over||!e||!t||t.online||t.ai||(n.seats[e]={name:$0[e],ai:!0})}function uh(n,e){let{limit:t,version:i}=n,r=n.game?fM(n.game,e):null;return{id:e,limit:t,version:i,options:n.options,seats:n.seats.map(s=>({name:s.name,online:!!s.online,ai:!!s.ai})),game:n.game?r:null}}function dd(n,e,t){let i=n.game;return!i||i.over||fn(i).id!==e||!n.seats[e]?.online||t?.version!==n.version||!Qr(i,t.action)?!1:(n.version++,!0)}function eg(n){let e=n.game;if(!e||e.over||!n.seats[fn(e).id].ai)return!1;let t=Pa(e);return Qr(e,t)?(n.version++,!0):!1}function fM(n){let{deck:e,bag:t,...i}=n;return{...i,next:e[0],remaining:e.length,available:t.length}}var pd=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),Zi=()=>location.hash.match(/^#room=([a-f0-9]{32})$/)?.[1];function md(n,e){try{let t="fado.room.v2."+n;if(e===null)sessionStorage.removeItem(t);else if(e)sessionStorage.setItem(t,JSON.stringify(e));else return JSON.parse(sessionStorage.getItem(t))}catch{}}var tg=()=>Zi()&&md(Zi()),dM=["localhost","127.0.0.1"].includes(location.hostname)&&new URLSearchParams(location.search).get("signal")==="local",pM={...Kt.defaultConfig,iceServers:Kt.defaultConfig.iceServers.map(n=>Array.isArray(n.urls)?{...n,urls:n.urls.flatMap(e=>e.startsWith("turn:")?[e,e+"?transport=tcp"]:[e])}:n)},mM=dM?{host:location.hostname,port:9100,path:"/signal",secure:!1,config:{iceServers:[{urls:"turn:127.0.0.1:3499?transport=tcp",username:"test",credential:"local"}]}}:{config:pM};function ng({name:n,limit:e,restore:t,rules:i},r,s){let o=e?pd():Zi(),a="fado2-"+o,c=e?j0(n,e,i):t?.room,l=t?.token??pd();if(c)for(let b of c.seats.slice(1))b.online=!1;history.replaceState(null,"","#room="+o);let h=()=>md(o,c?{room:c}:{token:l,name:n});h();let f,d,m=!1,_,g,p,u=0,v=new Map;function x(b,P){b?.open&&b.send(JSON.stringify(P))}function y(b,P){let N=Date.now(),B=setInterval(()=>{m||Date.now()-N>22e3?(clearInterval(B),b.close()):b.open&&b.send("ping")},4500);b.on("close",()=>clearInterval(B)),b.on("data",G=>{if(m||typeof G!="string"||G.length>15e4)return;if(N=Date.now(),G==="ping"){b.open&&b.send("pong");return}if(G==="pong")return;let L;try{L=JSON.parse(G,(D,V)=>{if(typeof V=="string"&&/[<>&"']/.test(V))throw Error("Invalid text");return V})}catch{return}L&&typeof L=="object"&&P(L)})}function T(){if(m)return;h();for(let[P,N]of v)x(N,uh(c,P));r(structuredClone(uh(c,0))),clearTimeout(p);let b=c.game;b&&!b.over&&c.seats[fn(b).id].ai&&(p=setTimeout(()=>{eg(c)&&T()},b.phase==="place"?1320:870))}function w(b){let P=-1,N=setTimeout(()=>{P<0&&b.close()},15e3);y(b,G=>{if(G.leave){b.close();return}if(P<0){if(P=J0(c,G.token,G.name),G.leave){b.close();return}if(P<0){x(b,{rejected:!0}),setTimeout(()=>b.close(),600);return}clearTimeout(N);let L=v.get(P);v.set(P,b),L?.close(),T()}else v.get(P)===b&&(dd(c,P,G)?T():x(b,uh(c,P)))});function B(){clearTimeout(N),!(v.get(P)!==b||m)&&(v.delete(P),c.seats[P].online=!1,f&&T())}b.on("close",B),b.on("error",B)}function R(){clearTimeout(g),clearTimeout(_),clearTimeout(p);let b=f;if(f=d=null,c){for(let P of v.keys())c.seats[P].online=!1;v.clear()}b?.destroy()}function A(){if(!(m||_)){if(clearTimeout(g),u++>=4){s("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u548C\u623F\u4E3B\u9875\u9762\u540E\u91CD\u8BD5\u3002",!0);return}s("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8FDE\u2026"),_=setTimeout(()=>{_=null,M()},2200)}}function M(){if(R(),m)return;let b=f=new ch(c?a:"dg-guest-"+pd(),mM);g=setTimeout(A,18e3),b.on("open",()=>{if(m||f!==b)return;if(c){clearTimeout(g),u=0,T();return}let P=d=b.connect(a,{reliable:!0});P.on("open",()=>x(P,{token:l,name:hh(n)})),y(P,N=>{if(P===d&&!(N.seats&&!Array.isArray(N.seats))){if(N.rejected){m=!0,R(),s("\u623F\u95F4\u5DF2\u6EE1\u6216\u5BF9\u5C40\u5DF2\u7ECF\u5F00\u59CB\u3002\u8BF7\u8054\u7CFB\u623F\u4E3B\u91CD\u65B0\u9080\u8BF7\u3002",!0);return}clearTimeout(g),u=0,r(N)}}),P.on("close",()=>{d===P&&A()}),P.on("error",()=>{d===P&&A()})}),b.on("connection",P=>{c&&f===b?w(P):P.close()}),b.on("disconnected",()=>{f===b&&!m&&setTimeout(()=>{f===b&&!b.destroyed&&b.disconnected&&b.reconnect()},2500)}),b.on("error",P=>{f!==b||m||c&&(P.type==="webrtc"||P.type==="peer-unavailable")||!c&&d?.open&&P.type==="network"||A()})}return s(c?"\u6B63\u5728\u521B\u5EFA\u623F\u95F4\u2026":"\u6B63\u5728\u8FDE\u63A5\u623F\u4E3B\u2026"),window.addEventListener("pagehide",()=>{x(d,{leave:!0}),m=!0,R()}),window.addEventListener("pageshow",b=>{b.persisted&&location.reload()}),M(),{host:!!c,link:location.href,start(){c&&(K0(c),T())},replace(b){c&&(Q0(c,b),T())},move(b){c?(dd(c,0,b),T()):d?.open?x(d,b):A()},close(){x(d,{leave:!0}),m=!0,clearTimeout(p),R(),c&&md(o,null)}}}var Nt=n=>document.querySelector(n),og=Nt("main"),_n=Nt("dialog"),ag=Nt("canvas"),rt=null,fh,xa=!1,Zr="all",jt,z,Mn,on,at=0,qn=2,$s=!1,js=!1,gn=!0,gd,ig,mh="",Xn=[],Gt=0,ya=0,gh=Qm(),Pt=null,Ys=!1,Js=null,cg=0,dh=!1;try{Ys=localStorage.getItem("fado.fast")==="yes"}catch{}var _d="fado.table.v1",Ze=(n,e,t="")=>'<button data-do="'+n+'" class="'+t+'">'+e+"</button>",Un=(n,e)=>'<div class="row"><span>'+n+"</span><b>"+e+"</b></div>",_h=Kr,ph=n=>!on&&n<(z?.humans||1),$r=n=>lt[n]+" \xB7 "+(Mn?n===at?"\u4F60":Mn.seats[n].ai?"AI":Mn.seats[n].name:ph(n)?z.humans?"\u73A9\u5BB6"+(n+1):"\u4F60":"AI"),lg=()=>Ze("mixer",gn?"\u266B \u58F0\u97F3":"\u5DF2\u9759\u97F3","sound");function xd(){an("\u963F\u5C14\u6CD5\u739B \xB7 \u58F0\u97F3",'<p>\u5DE6\u4FA7\u662F\u590D\u5F26\u4E3B\u65CB\u5F8B\uFF0C\u53F3\u4FA7\u662F\u5C3C\u9F99\u5F26\u4F34\u594F\u3002\u4E09\u9996\u539F\u521B\u5668\u4E50\u66F2\u4F7F\u7528 <a class="credits" href="MUSIC.md" target="_blank" rel="noopener">CC BY \u5409\u4ED6\u91C7\u6837</a>\u3002</p><div class="playlist">'+hi.map((n,e)=>Ze("listen:"+e,n.song,!Gl()&&(z?jr():mr??1)===e?"sel":"")).join("")+'</div><label class="disc">\u64AD\u653E\u672C\u673A\u5F55\u97F3<input type="file" accept="audio/*" id="disc"></label><small id="track"></small>'+Ze("listen:auto","\u6062\u590D\u8282\u5E86\u914D\u4E50","wide")+Ze("music",gn?"\u5168\u90E8\u9759\u97F3":"\u6253\u5F00\u58F0\u97F3","wide")+[["music","\u4E50\u961F"],["room","\u8857\u9053\u4E0E\u9910\u9986"],["effects","\u52A8\u4F5C\u97F3\u6548"]].map(([n,e])=>'<label class="level">'+e+'<input type="range" min="0" max="100" data-level="'+n+'" value="'+Dn[n]+'"><output>'+Dn[n]+"</output></label>").join("")+'<h3>\u8BD5\u542C\u97F3\u6548</h3><div class="samples">'+[["tram","\u7535\u8F66\u9A76\u8FC7"],["cash","\u786C\u5E01\u843D\u684C"],["dine","\u9910\u5177\u4E0E\u8FDB\u9910"],["pour","\u5012\u9152"],["glass","\u78B0\u676F"],["clap","\u6EE1\u5802\u638C\u58F0"]].map(([n,e])=>Ze("sample:"+n,e)).join("")+"</div>"),Nt("#track").textContent=Gl()||"\u4EC5\u5728\u672C\u673A\u64AD\u653E\uFF0C\u4E0D\u4E0A\u4F20\u5F55\u97F3\u3002"}document.addEventListener("change",async n=>{if(n.target.id!=="disc")return;let e=n.target.files?.[0];if(e){gn||Nt('[data-do="music"]').click();try{await Hr(e),xd()}catch{Nt("#track")&&(Nt("#track").textContent="\u65E0\u6CD5\u64AD\u653E\u8BE5\u5F55\u97F3\uFF0C\u8BF7\u9009\u62E9\u6D4F\u89C8\u5668\u652F\u6301\u7684\u97F3\u9891\u6587\u4EF6\u3002")}}});_n.addEventListener("input",n=>{let e=n.target.dataset.level;e&&(C0(e,n.target.value),e==="music"&&z&&yh(),n.target.nextElementSibling.value=n.target.value)});function bd(n){Nt("#notice").textContent=n,clearTimeout(ig),ig=setTimeout(()=>Nt("#notice").textContent="",2500)}function an(n,e){_n.innerHTML="<header><h2>"+n+"</h2>"+Ze("cancel","\u5173\u95ED")+"</header><article>"+e+"</article>",_n.open||_n.showModal()}function xh(){try{return JSON.parse(localStorage.getItem(_d))}catch{return null}}function Zs(){Pt=Js=null,dh=xa=!1,fh=null,Nt("#cash-note").className="",rt=null,mr=null,zl(1),delete document.body.dataset.view,document.body.className="menu",og.innerHTML='<div class="toolbar"><a href="../">\u2039 \u6E38\u620F\u5927\u5385</a>'+Ze("guide","\u73A9\u6CD5")+lg()+'</div><section class="welcome"><div><div class="kicker">\u2726\u3000LISBOA\u3000 \xB7\u3000 1955\u3000\u2726</div><h1>\u6CD5\u6735\u4E4B\u5BB6</h1><div class="roman">H O U S E\u3000 O F\u3000 F A D O</div><p>\u5728\u91CC\u65AF\u672C\u7684\u591C\u91CC\uFF0C\u628A\u638C\u58F0\u8C31\u6210\u6B4C\u3002</p></div><div class="setup"><div class="counts"><b>\u9910\u5385\u6570</b>'+[2,3,4].map(n=>Ze("count:"+n,n+" \u4EBA",n===qn?"sel":"")).join("")+'</div><div class="switches">'+Ze("special",($s?"\u25C6":"\u25C7")+" \u7279\u9080\u4E50\u624B",$s?"lit":"")+(qn===2?Ze("duo",(js?"\u25C6":"\u25C7")+" \u53CC\u4EBA\u52A9\u624B",js?"lit":""):"")+"</div>"+(xh()?Ze("resume","\u7EE7\u7EED\u4E0A\u6B21\u7ECF\u8425","wide primary"):"")+Ze("local","\u5355\u4EBA\u5BF9\u6218 \xB7 "+(qn-1)+" \u4F4D\u7535\u8111\u3000\u203A","wide "+(xh()?"":"primary"))+'<div class="pair modes">'+Ze("shared","\u540C\u5C4F\u8F6E\u73A9")+Ze("lesson","\u6559\u5B66\u5C40")+Ze("online","\u8054\u673A\u623F\u95F4")+"</div></div></section>",gh.refresh(),jt?.show(null,gn)}function gM(){an("\u7ECF\u8425\u6307\u5357",`<h3>\u5728\u68CB\u76D8\u4E0A\u73A9</h3>\u62D6\u52A8\u5458\u5DE5\u8FDB\u5E97\uFF0C\u5E02\u96C6\u91CC\u7684\u4E50\u624B\u62D6\u5230\u821E\u53F0\uFF0C\u8857\u5934\u7684\u5BA2\u4EBA\u62D6\u5230\u9910\u684C\u3002\u53EF\u4EE5\u5148\u70B9\u540C\u4E00\u6392\u7684\u591A\u4F4D\u5BA2\u4EBA\uFF0C\u518D\u62D6\u52A8\u5176\u4E2D\u4E00\u4F4D\u3002\u91D1\u8272\u724C\u5B50\u6307\u793A\u53EF\u653E\u7684\u4F4D\u7F6E\u3002\u4E5F\u53EF\u4EE5\u5148\u70B9\u68CB\u5B50\u518D\u70B9\u843D\u70B9\uFF0C\u843D\u4E0B\u5373\u6309\u6807\u4EF7\u4ED8\u6B3E\u3002\u60F3\u9010\u7B14\u6838\u5BF9\u53EF\u5C55\u5F00\u884C\u52A8\u5217\u8868\u3002<h3>\u8F6E\u6B21\u548C\u56DE\u5408</h3>\u6BCF\u8F6E\u4ECE\u5148\u624B\u987A\u65F6\u9488\uFF0C\u6BCF\u4EBA\u884C\u52A8\u4E00\u6B21\u3002\u9876\u90E8\u663E\u793A\u8F6E\u6B21\u548C\u5F53\u524D\u5EA7\u6B21\uFF0C\u70B9\u5B83\u53EF\u4EE5\u770B\u6574\u8F6E\u8BB0\u5F55\u3002\u6D3E\u5458\u5DE5\u5230\u4E00\u4E2A\u5730\u70B9\uFF0C\u88AB\u6324\u51FA\u8005\u5148\u9886\u5956\uFF0C\u63A5\u7740\u7531\u539F\u73A9\u5BB6\u5B8C\u6210\u5730\u70B9\u884C\u52A8\u3002\u7B2C\u4E09\u9897\u661F\u51FA\u73B0\u540E\uFF0C\u5176\u4ED6\u8FD8\u6CA1\u884C\u52A8\u7684\u73A9\u5BB6\u6253\u5B8C\u672C\u8F6E\u3002<h3>\u4E50\u8C31\u56FE\u4F8B</h3>${Ta([0,1,2,3])}\u3000\u5199\u8C31\u65F6\u6309\u56FE\u6848\u548C\u6570\u91CF\u4EA4\u4ED8\u3002\u6BCF\u9996\u66F2\u5B50\u90FD\u8981\u7528\u6389 ${Si(0)}\u3002<h3>\u684C\u8FB9\u7684\u94B1\u76D8</h3>\u4F60\u6709 5 \u5143\u8D77\u59CB\u8D44\u91D1\u3002\u666E\u901A\u987E\u5BA2\u5165\u5EA7\u540E\uFF0C\u9910\u8D39\u8981\u7B49\u5173\u5E97\u65F6\u624D\u6536\u8FDB\u94B1\u76D8\u3002\u6BCF\u4EBA\u4ED8 1 \u5143\uFF0C\u540D\u8A89\u5230 3 \u6216 7 \u540E\uFF0C\u6BCF\u4EBA\u4ED8 2 \u6216 3 \u5143\u3002\u88AB\u6324\u51FA\u4E5F\u80FD\u9009\u73B0\u91D1\u5956\u52B1\u3002\u652F\u4ED8\u65F6\u628A\u94B1\u76D8\u91CC\u7684\u91D1\u5E01\u62D6\u5230\u5C0F\u7968\uFF0C\u6536\u6B3E\u65F6\u628A\u5C0F\u7968\u4E0A\u7684\u91D1\u5E01\u62D6\u56DE\u94B1\u76D8\uFF0C\u6216\u76F4\u63A5\u70B9\u786E\u8BA4\u3002\u70B9\u51FB\u94B1\u76D8\u67E5\u770B\u6D41\u6C34\u3001\u5207\u6362\u5FEB\u901F\u7ED3\u7B97\u3002\u6BCF\u5269 5 \u5143\u5728\u7EC8\u5C40\u503C 1 \u5206\u3002
 <h3>\u7B2C\u4E00\u665A\uFF0C\u5148\u8BF7\u4E00\u540D\u4E50\u624B</h3>\u5728\u8857\u533A\u70B9\u5927\u5267\u9662\u770B\u6F14\u51FA\uFF0C\u70B9\u8282\u5E86\u540D\u79F0\u9009\u62E9\u591C\u666F\u3002\u70B9\u9910\u684C\u53EF\u67E5\u770B\u9910\u8D39\u4E0E\u638C\u58F0\uFF0C\u63A5\u5BA2\u65F6\u53EF\u76F4\u63A5\u7B5B\u9009\u7A7A\u684C\u3002\u70B9\u4EAE\u8D77\u7684\u5E97\u9762\uFF0C\u6216\u4F7F\u7528\u884C\u52A8\u6309\u94AE\u3002\u5DE6\u53F3\u62D6\u52A8\u53EF\u65CB\u8F6C\u573A\u666F\u3002\u70B9\u897F\u5E02\u6216\u4E1C\u5E02\uFF0C\u96C7\u4E00\u540D\u5409\u4ED6\u624B\u548C\u4E00\u540D\u6B4C\u624B\u3002\u666E\u901A\u4E50\u624B\u4F1A\u5E26\u6765\u4E00\u4E2A\u97F3\u7B26\u3002\u4E0B\u4E00\u56DE\u5408\u53BB\u8857\u4E0A\u63A5\u5BA2\uFF0C\u4F18\u5148\u9009\u7070\u5BA2\uFF0C\u518D\u5230\u81EA\u5DF1\u9910\u5385\u5173\u5E97\uFF0C\u628A\u638C\u58F0\u5206\u7ED9\u4E50\u624B\u3002
 <h3>\u4E09\u540D\u5458\u5DE5\uFF0C\u8F6E\u6D41\u8C03\u5EA6</h3>\u524D\u4E09\u6B21\u4ECE\u624B\u4E2D\u6D3E\u5458\u5DE5\uFF0C\u6B64\u540E\u4ECE\u539F\u5E97\u94FA\u62D6\u5230\u65B0\u5730\u70B9\uFF0C\u4E5F\u53EF\u5148\u9009\u76EE\u7684\u5730\u518D\u9009\u5458\u5DE5\u3002\u81EA\u5DF1\u6709\u4EBA\u9A7B\u5B88\u7684\u533A\u57DF\uFF08\u542B\u6324\u51FA\u4F4D\uFF09\u4E0D\u53EF\u9009\u3002\u6324\u51FA\u5176\u4ED6\u9910\u5385\u7684\u5458\u5DE5\u65F6\uFF0C\u5BF9\u65B9\u7ACB\u5373\u9009\u7A7A\u4F4D\u62FF\u5956\u52B1\uFF0C\u7136\u540E\u4F60\u7EE7\u7EED\u884C\u52A8\u3002\u6240\u6709\u6709\u6548\u5730\u70B9\u90FD\u88AB\u81EA\u5DF1\u5360\u7528\u65F6\u53EF\u4EE5\u53EA\u8C03\u52A8\u3002
 <h3>\u8857\u5934\u4E0E\u5173\u5E97</h3>\u4ECE\u540C\u4E00\u5BA2\u7FA4\u9009\u5BA2\u4EBA\u5750\u540C\u4E00\u5F20\u7A7A\u684C\u3002\u8BC4\u8BBA\u5BB6\u72EC\u5360\u4E00\u684C\uFF0C\u4E0D\u4ED8\u6B3E\u4E5F\u4E0D\u9F13\u638C\u3002\u5173\u5E97\u5148\u6536\u9910\u8D39\uFF0C\u518D\u7528\u7070\u3001\u68D5\u638C\u58F0\u5347\u5409\u4ED6\u624B\uFF0C\u7528\u7070\u3001\u9ED1\u5347\u6B4C\u624B\u3002\u5347\u81F3 2 \u81F3 6 \u7EA7\u4F9D\u6B21\u9700 1\u30012\u30012\u30013\u30013 \u4EBA\u3002\u5427\u53F0\u53EA\u7ED9\u638C\u58F0\u3002\u89E3\u8058\u53EF\u5F97\u540D\u6C14\u5206\uFF0C\u7EED\u7EA6\u5219\u7559\u4E0B\u4E50\u624B\u3002\u8BC4\u8BBA\u5BB6\u79BB\u573A\u4F7F\u540D\u8A89\u524D\u8FDB\u4E24\u683C\uFF0C\u8FBE\u5230 5 \u89E3\u9501\u56DB\u4EBA\u684C\u3002
 <h3>\u6392\u7EC3\u4E0E\u5BA3\u4F20</h3>\u6392\u7EC3\u5BA4\u53EF\u62FF\u4E00\u4E2A\u97F3\u7B26\u6216\u4EA4\u51FA\u5B8C\u6574\u4E50\u8C31\u9700\u8981\u7684\u97F3\u7B26\u3002\u770B\u677F\u53EF\u5BA3\u4F20\u81F3\u5C11 2 \u7EA7\u4E14\u8D85\u8FC7\u5728\u699C\u8005\u7684\u4E50\u624B\uFF0C\u5F97\u540D\u6C14\u5206\u3001\u63A8\u8FDB\u540D\u8A89\uFF0C\u5E76\u7559\u4E0B\u6392\u540D\u6807\u8BB0\u3002\u4E5F\u53EF\u4ED8\u94B1\u7B7E\u56DE\u672A\u6EE1 6 \u7EA7\u7684\u5728\u699C\u4E50\u624B\u3002
 <h3>\u4E94\u9897\u661F\uFF0C\u7B2C\u4E09\u9897\u89E6\u53D1\u7EC8\u5C40</h3>\u6BCF\u7C7B\u4E50\u624B\u9996\u4F4D\u6EE1 6 \u7EA7\u3001\u9996\u4F4D\u5B8C\u6210\u4E09\u9996\u66F2\u5B50\u3001\u9996\u4F4D\u540D\u8A89\u6EE1 8 \u5404\u83B7\u4E00\u661F\u3002\u7B2C\u4E09\u9897\u51FA\u73B0\u540E\u6253\u5B8C\u672C\u8F6E\u3002\u5408\u8BA1\u5C40\u5185\u5206\u3001\u5728\u573A\u540D\u6C14\u3001\u661F\u7EA7\u3001\u770B\u677F\u6392\u540D\u3001\u4E50\u8C31\u548C\u4F59\u94B1\u3002\u5E73\u5C40\u4F9D\u6B21\u6BD4\u661F\u3001\u66F2\u6570\u548C\u94B1\u3002
 <h3>\u53EF\u9009\u6269\u5C55</h3>\u53CC\u4EBA\u52A9\u624B\u53EF\u7559\u5B88\u79BB\u5F00\u7684\u516C\u5171\u4E3B\u683C\uFF0C\u88AB\u5BF9\u624B\u6324\u51FA\u65F6\u4E5F\u6709\u5956\u52B1\u3002\u7279\u9080\u4E50\u624B\u4E0D\u7ED9\u97F3\u7B26\uFF0C\u6BCF\u5E97\u9650\u4E00\u4F4D\u3002Jo\xE3o \u53EF\u5728\u5BA1\u67E5\u65F6\u591A\u63A8\u8FDB\u4E00\u683C\uFF0CVital \u53EF\u8865\u4E24\u4E2A\u4EFB\u610F\u638C\u58F0\uFF0CMarina \u4ED8\u6E05\u540E\u8FD4\u4E24\u5143\u3002\u6BCF\u6B21\u8058\u671F\u5404\u9650\u4E00\u6B21\u3002
 <h3>\u963F\u5C14\u6CD5\u739B\u7684\u591C\u665A \xB7 1955</h3>\u4ECE\u7279\u8339\u6CB3\u8FB9\u5F80\u5761\u4E0A\u8D70\uFF0C\u53EF\u4EE5\u770B\u89C1\u7EA2\u9676\u74E6\u3001\u82B1\u7816\u5916\u5899\u548C\u7A97\u5916\u7684\u94C1\u827A\u9633\u53F0\u3002\u811A\u4E0B\u7684\u9ED1\u767D\u77F3\u94FA\u5730\u53EB cal\xE7ada portuguesa\uFF0C\u5899\u9762\u5F69\u91C9\u7816\u53EB azulejos\u3002\u6E38\u620F\u628A\u8FD9\u4E9B\u5143\u7D20\u6D53\u7F29\u5728\u4E00\u5EA7\u865A\u6784\u8857\u533A\u3002
 <p>\u4F20\u7EDF\u4E09\u91CD\u594F\u4E2D\uFF0C\u6B4C\u624B\u7AD9\u5728\u4E2D\u95F4\u3002\u5DE6\u8FB9\u7684\u8461\u8404\u7259\u5409\u4ED6\u6709\u516D\u5BF9\u91D1\u5C5E\u5F26\uFF0C\u5E38\u7528\u6E05\u4EAE\u7684\u77ED\u53E5\u5E94\u7B54\u6B4C\u58F0\u3002\u53F3\u8FB9\u7684\u53E4\u5178\u5409\u4ED6\u8D1F\u8D23\u4F4E\u97F3\u4E0E\u548C\u5F26\u3002\u6E38\u620F\u7528\u539F\u521B\u5668\u4E50\u8868\u73B0\u8FD9\u7EC4\u5BF9\u8BDD\u3002\u8FDB\u9910\u65F6\u6709\u676F\u76D8\u548C\u4EBA\u58F0\uFF0C\u8FDB\u5267\u9662\u540E\u4F1A\u5B89\u9759\u4E0B\u6765\u3002</p>
 <p>\u672C\u7248\u6309\u6240\u63D0\u4F9B\u56FE\u6587\u53CA v12 \u89C4\u5219\u4E66\u5236\u4F5C\uFF0C\u6CBF\u7528\u539F\u6709\u5BF9\u5C40\uFF0C\u672A\u5C55\u793A\u7684\u66F2\u76EE\u3001\u53CC\u4EBA\u770B\u677F\u5206\u503C\u548C\u90E8\u5206\u5F00\u5C40\u914D\u7F6E\u4F7F\u7528\u8865\u914D\u6570\u636E\u3002</p>`)}function hg(n){let e=!!Zi();if(n){ug(n.name,n);return}an(e?"\u5E94\u9080\u5165\u5E2D":"\u521B\u5EFA\u8054\u673A\u623F\u95F4","<p>"+(e?"\u8F93\u5165\u6635\u79F0\u52A0\u5165\u670B\u53CB\u7684\u9910\u5385\u3002":qn+" \u4EBA\u5C40 \xB7 \u5F00\u5C40\u65F6\u7A7A\u4F4D\u7531\u7535\u8111\u8865\u9F50\u3002\u8BF7\u623F\u4E3B\u4FDD\u6301\u9875\u9762\u6253\u5F00\u3002")+'</p><input id="nick" maxlength="8" placeholder="\u5E97\u957F\u6635\u79F0">'+Ze("connect",e?"\u52A0\u5165\u623F\u95F4":"\u521B\u5EFA\u5E76\u9080\u8BF7","wide primary"))}function ug(n,e){on=ng({name:n,limit:Zi()?null:qn,restore:e,rules:{duo:js,special:$s}},t=>{if(mh="",Mn=t,at=t.id,!t.game){_M();return}!z&&(_n.close(),Gt=at,ya=-1),z=t.game,qt()},(t,i)=>{mh=t,i?an("\u672A\u80FD\u8FDE\u63A5","<p>"+hn(t)+"</p>"+Ze("retry","\u91CD\u8BD5")+Ze("leave","\u9000\u51FA\u623F\u95F4")):z?bd(t):an("\u8054\u673A\u623F\u95F4","<p>"+hn(t)+"</p>"+Ze("leave","\u8FD4\u56DE"))})}function _M(){an("\u8054\u673A\u623F\u95F4 \xB7 "+Mn.limit+" \u4EBA",'<p>\u5C06\u4E0B\u65B9\u94FE\u63A5\u53D1\u7ED9\u670B\u53CB\u3002\u7A7A\u4F4D\u7531\u7535\u8111\u63A5\u624B\uFF0C\u623F\u4E3B\u8BF7\u4FDD\u6301\u5728\u7EBF\u3002</p><input id="url" readonly>'+Ze("copy","\u590D\u5236\u9080\u8BF7\u94FE\u63A5","wide")+Array.from({length:Mn.limit},(n,e)=>Un(lt[e],Mn.seats[e]?.online?Mn.seats[e].name:"\u7B49\u5F85\u52A0\u5165")).join("")+"<p>"+(Mn.options.special?"\u7279\u9080\u4E50\u624B\u3000":"")+(Mn.limit===2&&Mn.options.duo?"\u53CC\u4EBA\u52A9\u624B":"")+"</p>"+(at===0?Ze("begin","\u5F00\u59CB\u8425\u4E1A","wide primary"):"\u7B49\u5F85\u623F\u4E3B\u5F00\u5C40")+Ze("leave","\u9000\u51FA\u623F\u95F4","wide")),Nt("#url").value=on.link}function rg(n){let e=Ra(qn,{duo:js,special:$s,lesson:n==="lesson"});+n>=2&&+n<=qn&&(e.humans=+n),fg(e)}function fg(n){_n.close(),z=n,at=Gt=ya=0,qt()}function yd(){clearTimeout(gd),on?.close(),history.replaceState(null,"",location.pathname+location.search),on=Mn=z=null,mh="",ya=at=Gt=0,_n.close(),Zs()}function xM(){let n=t=>t?Un(t.name+"\u3000+"+t.points,Ta(t.need)):"",e=z.deck?.[0]||z.next;an("\u91CC\u65AF\u672C \xB7 \u516C\u5171\u56FE\u677F","<h3>\u661F\u7EA7\u91CC\u7A0B\u7891</h3>"+z.milestones.map((t,i)=>Un([...ln,"\u4E09\u9996\u66F2\u5B50","\u540D\u8A89\u6EE1\u683C"][i],t==null?"\u25C7":lt[t]+" \u2605")).join("")+"<h3>\u4E50\u8C31\u4F9B\u5E94</h3>"+z.songs.map(n).join("")+(e?"<h4>\u4E0B\u4E00\u9996 \xB7 \u53EA\u4F5C\u9884\u544A</h4>"+n(e):"")+"<h3>\u8857\u5934</h3>"+z.street.map((t,i)=>Un(["\u897F","\u4E2D","\u4E1C"][i]+(t.critic?" \xB7 \u8BC4\u8BBA\u5BB6":""),_h(t.people))).join("")+"<h3>\u4E50\u624B\u5E02\u96C6</h3>"+z.market.map((t,i)=>"<h4>"+ln[i]+"</h4>"+t.map(r=>Un(r.name+" \xB7 "+(r.id?"\u7279\u9080":Si(r.notation)),Rt(r)+" \u7EA7 \xB7 "+(Rt(r)===6?"\u5DF2\u767B\u9876":yn(r)+" \u5143"))).join("")).join("")+"<h3>\u5BA3\u4F20\u770B\u677F \xB7 \u6392\u540D\u5956\u52B1</h3>"+z.bill.map((t,i)=>Un(ln[i]+" \xB7 "+(t?t.name+" "+t.fame+"\u7EA7":"\u7A7A"),z.awards[i].join(" / "))+"<small>"+z.ads[i].map((r,s)=>lt[s]+" "+r).join("\u3000")+"</small>").join("")+"<h3>\u5458\u5DE5\u4F4D\u7F6E \xB7 \u4E3B\u683C\u5728\u524D</h3>"+z.board.map((t,i)=>Un(i<7?Jt(i):lt[i-7]+"\u5173\u5E97",t.map(r=>r?lt[r.owner]+(r.role==="assistant"?"\u52A9\u624B":""):"\u2014").join("\u3000"))).join(""))}function yM(n){let e="\u540D\u8A89 "+n.track+"/8\u3000\u6BCF\u5BA2 "+tt.dinner[n.track]+" \u5143\u3000\u8BC4\u8BBA\u5BB6 "+tt.critic[n.track]+" \u5143";return'<div class="band">'+n.band.map((t,i)=>"<div><b>"+(t?t.name+" \xB7 "+t.fame+"\u7EA7":"\u9A7B\u573A \xB7 0\u7EA7")+"</b><small>"+ln[i]+" \xB7 "+Kr(tt.fans[i])+"</small></div>").join("")+'</div><div class="cafe">'+n0(z,at,Pt?.deal)+'<div class="ledger"><b>'+lt[n.id]+(n.id===at?" \xB7 \u6211\u7684\u5E97":" \xB7 "+n.money+" \u5143")+"</b><span>"+e+'</span></div><div class="tables">'+tt.tables.map((t,i)=>'<button data-do="table:'+i+'">'+t+"\u4EBA\u684C <b>"+(n.criticAt===i?"\u8BC4\u8BBA\u5BB6":i===2&&n.track<5?"\u672A\u5F00\u653E":_h(n.tables.find(r=>r.table===i)?.people||[]).replaceAll(" \xB7 ",""))+"</b></button>").join("")+'<button data-do="table:3">\u5427\u53F0 <b>'+_h(n.bar).replaceAll(" \xB7 ","")+'</b></button></div><div class="ledger resources"><span>'+Si(4)+" \xD7 "+n.sheets.length+"</span>"+Zn.map((t,i)=>"<b>"+Si(i)+" \xD7 "+n.notes[i]+"</b>").join("")+"</div></div>"}function vM(){let n=fn(z);if(z.phase==="place"){if(!n.turns&&!z.special)return"\u70B9\u897F\u5E02\u6216\u4E1C\u5E02\u30025 \u5143\u521A\u597D\u591F\u8BF7\u4E00\u540D\u666E\u901A\u5409\u4ED6\u624B\u548C\u4E00\u540D\u6B4C\u624B\u3002";if(!n.turns)return"\u91D1\u8FB9\u63A8\u8350\u4E00\u540D\u53EF\u7528\u4E50\u624B\u3002\u7279\u9080\u4E50\u624B\u5E26\u6765\u4E00\u6B21\u6027\u6280\u80FD\uFF0C\u6BCF\u5BB6\u9650\u4E00\u4F4D\u3002";if(!n.tables.length&&!n.critic)return"\u53BB\u8857\u4E0A\u63A5\u5BA2\uFF0C\u7070\u5BA2\u80FD\u7ED9\u6240\u6709\u4E50\u624B\u9F13\u638C\u3002\u4E5F\u53EF\u4EE5\u8BF7\u8BC4\u8BBA\u5BB6\u63A8\u8FDB\u540D\u8A89\u3002";if(n.tables.length||n.critic)return"\u5173\u5E97\u6536\u6B3E\u3001\u5347\u7EA7\uFF0C\u7136\u540E\u51B3\u5B9A\u7559\u4E0B\u8C01\u3002\u5173\u5E97\u683C\u6709\u5458\u5DE5\u65F6\uFF0C\u5148\u628A\u4ED6\u8C03\u5230\u522B\u5904\u3002"}return{source:"\u4ECE\u539F\u5C97\u4F4D\u8C03\u8D70\u4E00\u4EBA\u3002\u5EFA\u8BAE\u4F18\u5148\u817E\u51FA\u5173\u5E97\u683C\u3002",decision:"\u4F60\u7684\u4EBA\u88AB\u6324\u51FA\u4E86\uFF0C\u9009\u4E00\u4E2A\u7A7A\u4F4D\u62FF\u5956\u52B1\u3002",applause:"\u540C\u4E00\u4F4D\u5BA2\u4EBA\u53EA\u80FD\u9F13\u638C\u4E00\u6B21\u3002\u5148\u5347\u7EA7\u63A5\u8FD1\u767B\u9876\u7684\u4E50\u624B\u3002",renew:"\u89E3\u8058\u7ACB\u5373\u5F97\u5206\uFF0C\u7EED\u7EA6\u53EF\u4EE5\u7EE7\u7EED\u5347\u7EA7\u3002",reward:"\u6324\u51FA\u5956\u52B1\u5C5E\u4E8E\u4F60\uFF0C\u9886\u53D6\u540E\u539F\u73A9\u5BB6\u7EE7\u7EED\u884C\u52A8\u3002"}[z.phase]||"\u91D1\u8FB9\u6807\u51FA\u4E00\u79CD\u53EF\u884C\u9009\u62E9\u3002\u70B9\u516C\u5171\u56FE\u677F\u53EF\u67E5\u66F2\u8C31\u3001\u770B\u677F\u5956\u52B1\u548C\u5458\u5DE5\u53BB\u5411\u3002"}var Md=matchMedia("(min-width: 700px) and (min-height: 600px)"),va=()=>Md.matches?"district":"street",mr=null,jr=()=>mr??R0(z.round);function bM(){let n=jr(),e=hi[n],t=z.ps[Gt].sheets;an("\u91CC\u65AF\u672C \xB7 \u6F14\u51FA\u65E5\u5386","<h3>"+e.name+"\u3000\u300A"+e.song+"\u300B</h3><p>"+e.desc+"</p><p>\u6BCF\u4E09\u8F6E\u66F4\u6362\u8857\u666F\u548C\u914D\u4E50\u3002\u53EF\u5728\u672C\u673A\u9884\u89C8\u5176\u4ED6\u8282\u5E86\uFF0C\u4E0D\u6539\u53D8\u5BF9\u5C40\u89C4\u5219\u3002</p>"+hi.map((i,r)=>Ze("night:"+r,(n===r?"\u25C6 ":"")+i.name+" \xB7 "+i.song,"wide")).join("")+Ze("night:auto",mr===null?"\u2713 \u8DDF\u968F\u8F6E\u6B21":"\u6062\u590D\u8DDF\u968F\u8F6E\u6B21","wide")+(t.length?"<h3>\u672C\u5E97\u5DF2\u521B\u4F5C</h3>"+t.map(i=>Un(i.name,Ta(i.need))).join(""):"")+(jt?Ze("theatre","\u8FDB\u5165\u5927\u5267\u9662","wide primary"):""))}function dg(n){if(Pt)return;let e=z.ps[Gt],t=n===3,i=t?e.bar:e.tables.find(c=>c.table===n)?.people||[],r=n===2&&e.track<5,s=e.criticAt===n;if(Gt===at&&z.actor===at&&!z.over&&wi(z).some(c=>c.action[0]==="seat"&&c.action[2]===n)){xa=!0,Zr=String(n),rt==="rank"&&(rt=va()),qt();return}let a=i.map((c,l)=>Un("\u5EA7\u4F4D "+(l+1)+" \xB7 "+Yn[c]+"\u5BA2",c===0?"\u5168\u4F53\u4E50\u624B":c===1?"\u6B4C\u624B":"\u4E24\u79CD\u5409\u4ED6\u624B")).join("");an(lt[e.id]+" \xB7 "+(t?"\u5427\u53F0":tt.tables[n]+"\u4EBA\u684C"),r?"<p>\u540D\u8A89\u8FBE\u5230 5 \u65F6\u5F00\u653E\uFF0C\u8FD8\u9700 "+(5-e.track)+" \u683C\u3002</p>":s?"<p>\u8BC4\u8BBA\u5BB6\u72EC\u5360\u6574\u684C\u3002\u672C\u6B21\u5173\u5E97\u4E0D\u4ED8\u9910\u8D39\u3001\u4E0D\u9F13\u638C\uFF0C\u5BA1\u67E5\u4F7F\u540D\u8A89\u524D\u8FDB\u4E24\u683C\u3002</p>":Un("\u5165\u5EA7\u4EBA\u6570",i.length+" / "+(t?2:tt.tables[n]))+Un(On(z,e).paid?"\u5DF2\u6536\u9910\u8D39":"\u5173\u5E97\u5F85\u6536\u9910\u8D39",(t?0:i.length*On(z,e).rate)+" \u5143")+"<h3>\u53EF\u9F13\u638C\u7684\u5BF9\u8C61</h3>"+(a||"<p>"+(t?"\u901A\u8FC7\u6324\u51FA\u5956\u52B1\u9080\u8BF7\u5427\u53F0\u5BA2\u4EBA\u3002":"\u524D\u5F80\u8857\u5934\uFF0C\u5728\u540C\u4E00\u5BA2\u7FA4\u4E2D\u9009\u5BA2\u5165\u5EA7\u3002")+"</p>")+(jt?Ze("inspect","\u67E5\u770B\u9910\u5385\u5168\u666F","wide primary"):""))}Md.addEventListener("change",()=>{z&&jt&&["street","district"].includes(rt)&&(rt=va(),qt())});function MM(n,e,t){!z||z.over||e!==z.seq||z.actor!==at||Pt||rt!=="board"||_n.open||(Js=t,vd(n))}function SM(){if(rt!=="board"||z.actor!==at||Pt)return"";let n=z.phase==="action"&&z.destination<2,e=z.phase==="action"&&z.destination>=2&&z.destination<4,t;return z.phase==="place"&&(t=fn(z).turns<3?"\u628A\u5F85\u547D\u5DE5\u4EBA\u62D6\u5230\u4EAE\u8D77\u7684\u5E97\u94FA":"\u4ECE\u5E97\u95E8\u6216\u4E0B\u65B9\u62D6\u52A8\u5728\u5C97\u5DE5\u4EBA\uFF0C\u8C03\u5F80\u65B0\u5730\u70B9"),z.phase==="source"&&(t="\u70B9\u9009\u8981\u8C03\u52A8\u7684\u5DE5\u4EBA\uFF0C\u6216\u62D6\u5230"+Jt(z.destination)),n&&(t="\u62D6\u5230\u821E\u53F0\u5373\u4ED8\u8D39"+(z.hired?"\uFF0C\u70B9\u5DF2\u5165\u56E2\u7684\u4E50\u624B\u7ED3\u675F\u96C7\u7528":"\uFF0C\u8BF7\u5BF9\u51C6\u76F8\u5E94\u7684\u4E50\u5668\u4F4D")),e&&(t="\u540C\u6392\u53EF\u591A\u9009\uFF0C\u62D6\u5230\u7A7A\u684C\u3002\u8BC4\u8BBA\u5BB6\u72EC\u5360\u4E00\u684C\uFF0C\u843D\u5EA7\u5373\u4ED8\u8D39"),t?'<div class="board-guide">'+t+"<small>\u4E5F\u53EF\u5148\u70B9\u68CB\u5B50\uFF0C\u518D\u70B9\u843D\u70B9</small></div>":""}function TM(n){let e=z.phase==="place"?[["\u4E50\u624B\u5E02\u96C6","\u897F\u5E02\u6709\u8461\u8404\u7259\u5409\u4ED6\u624B\uFF0C\u4E1C\u5E02\u6709\u53E4\u5178\u5409\u4ED6\u624B\u3002\u4E24\u8FB9\u90FD\u80FD\u8BF7\u6B4C\u624B\u3002"],["\u8857\u5934","\u5728\u897F\u8857\u6216\u4E1C\u8857\u9009\u540C\u4E00\u7EC4\u5BA2\u4EBA\uFF0C\u5B89\u6392\u5230\u4E00\u5F20\u7A7A\u684C\u3002"],["\u6392\u7EC3\u4E0E\u5BA3\u4F20","\u6392\u7EC3\u5BA4\u53D6\u97F3\u7B26\u6216\u5199\u8C31\u3002\u540D\u6C14\u8FBE\u5230 2 \u5C31\u53EF\u4EE5\u4E0A\u770B\u677F\u3002"],["\u5173\u5E97","\u672C\u6B21\u53EF\u6536 "+On(z,n).due+" \u5143\uFF0C\u518D\u7528\u638C\u58F0\u63D0\u5347\u4E50\u624B\u540D\u6C14\u3002"]]:z.destination<2?[["\u5E02\u96C6 \xB7 \u4ECE\u4E0A\u5230\u4E0B",ln.slice(z.destination,z.destination+2).join("\u3001")+"\u3002\u6BCF\u884C\u81F3\u591A\u8BF7\u4E00\u4EBA\u3002"],["\u4E50\u624B\u94ED\u724C","\u56FE\u6848\u4EE3\u8868\u5165\u56E2\u8D60\u9001\u7684\u97F3\u7B26\uFF0C\u91D1\u5E01\u662F\u672C\u6B21\u96C7\u7528\u8D39\u3002\u661F\u6807\u4E3A\u7279\u9080\u4E50\u624B\u3002"]]:z.destination<4?[["\u4E00\u684C\u4E00\u6279","\u70B9\u9009\u540C\u6392\u5BA2\u4EBA\uFF0C\u518D\u70B9\u91D1\u8272\u684C\u724C\u3002\u518D\u6B21\u70B9\u9009\u53EF\u53D6\u6D88\u3002"],["\u638C\u58F0","\u7070\u5BA2\u652F\u6301\u5168\u90E8\u4E50\u624B\uFF0C\u68D5\u5BA2\u652F\u6301\u5409\u4ED6\u624B\uFF0C\u9ED1\u5BA2\u652F\u6301\u6B4C\u624B\u3002\u8BC4\u8BBA\u5BB6\u53EA\u63D0\u5347\u540D\u8A89\u3002"]]:[];return'<div class="scorecard"><div class="private-mat"><button class="performance-link" data-do="view:live" aria-label="\u9910\u5385\u56FE\u677F\uFF0C\u8FDB\u5165\u4E09\u91CD\u594F\u821E\u53F0"><canvas id="restaurant" aria-hidden="true"></canvas></button><div class="lineup">'+ln.map((t,i)=>{let r=n.band[i];return"<span>"+t+"<b>"+(r?r.name+" \xB7 "+Rt(r):"\u865A\u4F4D\u4EE5\u5F85")+"</b></span>"}).join("")+"</div></div>"+e.map(([t,i])=>"<p><b>"+t+"</b>\u3000"+i+"</p>").join("")+"<h3>\u8857\u533A\u52A8\u6001</h3>"+z.log.slice(0,3).map(t=>"<p>"+hn(t)+"</p>").join("")+"</div>"}function EM(){return jt?'<div class="views">'+[["board","\u68CB\u76D8"],...Md.matches?[["district","\u5168\u666F"]]:[],["live","\u821E\u53F0"],["dining","\u9910\u5385"],["street","\u8857\u533A"],["bill","\u770B\u677F"],["theatre","\u5267\u9662"],["rank","\u6392\u540D"]].map(([n,e])=>Ze("view:"+n,e,(rt||"live")===n?"sel":"")).join("")+Ze("festival","\u2726 "+hi[jr()].name,"festival")+"</div>":""}function yh(){let n=z&&!z.over&&z.actor===at&&z.phase==="place"?wi(z).map(i=>i.action[1]):[],e=z?jr():mr??1,t=z?.ps[Gt];zl(e,rt||(!jt&&z?"district":"live"),t?t.tables.reduce((i,r)=>i+r.people.length,t.bar.length):0),jt?.show(z?.ps[Gt],gn,rt,z,n,e,!Pt&&z?.actor===at&&Gt===at&&!z?.over)}function wM(n){if(Pt)return;if(n==="theatre"){rt="theatre",qt();return}if(n==="rank"){Sd();return}if(typeof n=="string"&&n.startsWith("table:")){dg(Number(n.slice(-1)));return}if(!["street","district"].includes(rt)||n==null)return;if(Gt!==at&&n>=7){Gt=at,qt();return}let e=Xn.findIndex(t=>t.action[0]==="place"&&t.action[1]===n);e>=0&&z.phase==="place"&&z.actor===at&&!z.over?Nt('[data-do="play:'+e+'"]')?.click():bd(Jt(n)+" \xB7 "+(z.phase==="place"?"\u5F53\u524D\u4E0D\u53EF\u6D3E\u9063":"\u8BF7\u5148\u5B8C\u6210\u5F53\u524D\u884C\u52A8"))}function AM(){if(Pt||rt==="rank"||z.over||z.phase!=="place"||z.actor!==at)return"";let n=hi[jr()];return'<div class="bulletin">'+(jt?Ze("theatre","<small>TEATRO\u3000\xB7\u3000"+n.name+"</small><b>\u4ECA\u591C\u4E0A\u6F14\u3000\u300A"+n.song+"\u300B</b>","ticket"):"")+'<div class="chronicle"><b>\u8857\u533A\u52A8\u6001</b>'+z.log.slice(0,3).map(e=>"<p>"+hn(e)+"</p>").join("")+"</div></div>"}function CM(){if(Pt)return r0(Pt.deal,z.round);if(rt==="rank")return"<h2>"+(z.over?"\u7EC8\u573A \xB7 "+z.results.filter(h=>h.win).map(h=>lt[h.id]).join("\u3001")+" \u83B7\u80DC":"\u9884\u8BA1\u58F0\u671B")+'</h2><div class="scores">'+pg()+"</div>"+Ze(z.over?"leave":"view:"+va(),z.over?"\u8FD4\u56DE\u83DC\u5355":"\u7EE7\u7EED\u7ECF\u8425","wide primary");let n=z.actor===at,e=fn(z),t={place:"\u6D3E\u5458\u5DE5\u53BB\u54EA\u513F\uFF1F",source:"\u8C03\u52A8\u54EA\u4F4D\u5458\u5DE5\uFF1F",assistant:"\u662F\u5426\u7559\u5B88\uFF1F",decision:"\u9009\u62E9\u6324\u51FA\u4F4D",reward:"\u9886\u53D6\u6324\u51FA\u5956\u52B1",action:Jt(z.destination||0)+" \xB7 "+(z.hired?"\u7EE7\u7EED\u96C7\u7528\uFF1F":"\u9009\u62E9\u884C\u52A8"),applause:"\u5206\u914D\u638C\u58F0",peak:"\u804C\u4E1A\u5DC5\u5CF0",renew:"\u51B3\u5B9A\u53BB\u7559",return:"\u9001\u56DE\u8BC4\u8BBA\u5BB6",over:"\u4ECA\u665A\u7684\u6210\u7EE9"}[z.phase];if(z.over)return"<h2>\u6F14\u51FA\u843D\u5E55</h2><p>"+z.results.filter(h=>h.win).map(h=>$r(h.id)).join("\u3001")+" \u83B7\u80DC</p>"+Ze("results","\u67E5\u770B\u8BA1\u5206","primary wide")+Ze("leave","\u8FD4\u56DE\u83DC\u5355","wide");if(!n)return"<h2>"+$r(e.id)+"</h2><p>"+t+'</p><div class="wait"></div><p>'+z.log.slice(0,4).map(hn).join("<br>")+"</p>";Xn=wi(z).sort((h,f)=>z.phase==="place"?0:f.weight-h.weight);let i=Xn.filter(h=>h.action[0]==="seat"),r=i.length?'<div class="filters">'+[["all","\u5168\u90E8"],...Array.from(new Set(i.map(h=>h.action[2]))).sort().map(h=>[String(h),tt.tables[h]+"\u4EBA\u684C"]),...Xn.some(h=>h.action[0]==="critic")?[["critic","\u8BC4\u8BBA\u5BB6"]]:[]].map(([h,f])=>Ze("filter:"+h,f,Zr===h?"sel":"")).join("")+"</div>":"";r&&Zr!=="all"&&(Xn=Xn.filter(({action:h})=>h[0]==="undo"||(Zr==="critic"?h[0]==="critic":h[0]==="seat"&&h[2]===Number(Zr))));let s=SM(),o=s&&!z.lesson&&Xn.some(h=>!["undo","end"].includes(h.action[0])),a=o&&!xa,c=Xn.findIndex(h=>h.action[0]==="undo"),l=Xn.reduce((h,f)=>h.weight>=f.weight?h:f);return'<div class="row"><h2>'+t+"</h2>"+(c>=0?Ze("play:"+c,"\u91CD\u65B0\u6D3E\u9063","undo"):'<b class="actor">'+(z.actor!==z.turn?"\u6324\u51FA \xB7 "+lt[at]:z.humans?$r(at):"\u4F60\u7684\u56DE\u5408")+"</b>")+(o?Ze("actions",a?"\u884C\u52A8\u5217\u8868 \u2304":"\u6536\u8D77\u5217\u8868 \u2303","toggle-actions"):"")+"</div>"+(z.actor!==z.turn?'<div class="interrupt">'+lt[z.turn]+"\u56DE\u5408\u4E2D\uFF0C"+lt[z.actor]+"\u5148\u5904\u7406\u6324\u51FA\u3002</div>":"")+s+(a?TM(e):r+(s0(z)||(z.lesson?'<div class="tip">'+vM()+"</div>":""))+(z.phase==="applause"?'<div class="tip">\u5269\u4F59\u638C\u58F0\u3000'+_h(z.applause)+(z.wild?"\u3000\u4EFB\u610F \xD7 "+z.wild:"")+"</div>":"")+'<div class="options">'+Xn.map(({label:h,detail:f,action:d},m)=>d[0]==="undo"?"":Ze("play:"+m,o0(z,d,h,f),(z.lesson&&Xn[m]===l?"best ":"")+"opt "+d[0])).join("")+"</div>")}function qt(){if(clearTimeout(gd),!on)try{z.over?localStorage.removeItem(_d):localStorage.setItem(_d,JSON.stringify(z))}catch{}!on&&z.humans&&ph(z.actor)&&!z.over&&(at=z.actor);let n=!dh,e=ya!==z.seq,t=e&&dh&&z.event?.receipt;if(dh=!0,e&&(Pt=null),e){if(Zr="all",jt&&z.event&&!["board","rank","district","theatre"].includes(rt)&&((z.event.k==="seat"||z.event.k==="critic")&&(rt="dining"),["hire","sign","clap","close"].includes(z.event.k)&&(rt=null),z.event.k==="post"&&(rt="bill")),z.event&&(!z.event.receipt||!z.event.receipt.income&&!z.event.receipt.spent)&&z.event.k!=="close"&&Yi(z.over?"star":z.event.k),t&&(t.income||t.spent)){["bar","bonusNote"].includes(z.event.k)&&Yi(z.event.k);let c=z.event.k==="close"?"close":"cash";setTimeout(()=>Yi(c),matchMedia("(prefers-reduced-motion: reduce)").matches?0:425),t.spent&&t.income&&setTimeout(()=>Yi("cash"),990)}ya=z.seq,Gt=z.actor===at||z.over?at:z.actor}document.body.className="playing",jt&&!z.over&&n&&(rt="board"),jt&&e&&z.phase==="place"&&z.actor===at&&!["rank","theatre"].includes(rt)&&(rt="board"),z.over&&e&&jt&&(rt="rank"),document.body.dataset.view=rt||"live",document.body.classList.toggle("paying",!!Pt),yh();let{ids:i,position:r}=Ia(z);og.innerHTML="<nav>"+Ze("exit","\u2039 \u83DC\u5355")+Jd(z)+lg()+Ze("guide","\u73A9\u6CD5")+'</nav><div class="players">'+i.map(c=>z.ps[c]).map((c,l)=>Ze("focus:"+c.id,'<b><i class="seat-mark seat'+c.id+'">'+(l<r?"\u2713":l+1)+"</i>"+$r(c.id)+"</b><span>"+c.points+" \u5206\u3000"+c.stars.length+' \u2605 <i class="mini"></i>'+c.money+"</span>",(Gt===c.id?"viewing ":"")+(!z.over&&z.turn===c.id?"turn-owner ":"")+(!z.over&&z.actor===c.id?"current":""))).join("")+'</div><section class="stage">'+EM()+(rt==="theatre"?'<div class="playbill">'+hi[jr()].name+"\u3000\u300A"+hi[jr()].song+"\u300B</div>":"")+'<div class="caption">'+(mh||hn(z.log[0]))+"</div>"+yM(z.ps[Gt])+"</section><aside>"+CM()+AM()+"<footer>"+Ze("market","\u516C\u5171\u56FE\u677F")+Ze("log","\u7ECF\u8425\u8BB0\u5F55")+Ze("results","\u8BA1\u5206")+(on?Ze("players","\u623F\u95F4"):"")+"</footer></aside>";let s=Nt("#restaurant");s&&x0(s,z.ps[Gt],Gs,()=>gn&&Dn.music>0);let o=z.ps.map(c=>[c.sheets.length,...c.notes]);if(e&&fh){let c=o[Gt],l=fh[Gt];document.querySelectorAll(".resources .tile-note").forEach((h,f)=>{!l||l[f]===c[f]||h.classList.add(c[f]>l[f]?"note-gain":"note-spent")})}if(fh=o,!n&&e&&z.event&&!t&&rt==="board"&&(z.event.id!==at||z.humans)){let c=document.createElement("div");c.className="board-move";let l={place:"\u6D3E\u5F80",hire:"\u96C7\u7528 ",critic:"\u9080\u8BF7",clap:"\u638C\u58F0 \xB7 ",post:"\u5BA3\u4F20 ",compose:"\u5199\u8C31 ",source:"\u8C03\u79BB"}[z.event.k]||"";c.innerHTML=lt[z.event.id]+" \xB7 "+l+hn(z.event.text),Nt("aside").append(c),setTimeout(()=>c.remove(),1650)}let a=t&&z.event.id!==at;if(gh.refresh(t,Js,a?Nt('.players [data-do="focus:'+z.event.id+'"] .mini'):null),e&&(Js=null),t&&(ph(z.event.id)||z.event.id===at||!Nt("#cash-note").classList.contains("mine"))){let{title:c,spent:l,income:h,after:f}=t,d=z.event.id,m=document.querySelector("#cash-note");m.textContent=lt[d]+" \xB7 "+c+"\u3000"+(l?"\u2212"+l+" ":"")+(h?"+"+h+" ":"")+"\u4F59 "+f+" \u5143",m.className=d===at?"mine":"other",clearTimeout(m.hide),m.hide=setTimeout(()=>m.className="",d===at?2450:1200)}z.over&&e&&!jt&&Sd(),!on&&!ph(z.actor)&&!z.over&&(gd=setTimeout(()=>{Qr(z,Pa(z)),qt()},z.phase==="place"?1320:870))}function sg(n){cg=n,an(lt[n]+" \xB7 \u8D26\u7C3F",i0(z,n,at,Ys))}function vd(n){on?on.move({version:Mn.version,action:n}):Qr(z,n)&&qt()}document.addEventListener("keydown",n=>{n.key==="Escape"&&Pt&&!_n.open&&(Pt=null,qt())});function pg(){return ao(z).map(n=>"<h3>"+$r(n.id)+"\u3000"+n.total+" \u5206 \xB7 "+z.ps[n.id].stars.length+" \u2605</h3>"+n.parts.map((e,t)=>Un(["\u5C40\u5185","\u9A7B\u573A\u540D\u6C14","\u661F\u7EA7","\u770B\u677F\u6392\u540D","\u66F2\u76EE\u6536\u85CF","\u4F59\u6B3E"][t],e)).join("")).join("")}function Sd(){if(Pt=null,jt){rt="rank",qt();return}an(z.over?"\u7EC8\u573A \xB7 "+z.results.filter(n=>n.win).map(n=>lt[n.id]).join("\u3001")+" \u83B7\u80DC":"\u9884\u8BA1\u58F0\u671B",pg())}document.addEventListener("click",async n=>{let e=n.target.closest("[data-do]");if(!e)return;let[t,i]=e.dataset.do.split(":"),r=Number(i);if(t==="music"){document.body.dataset.audio="1",gn=!gn,e.textContent=gn?"\u5168\u90E8\u9759\u97F3":"\u6253\u5F00\u58F0\u97F3",Nt(".sound").textContent=gn?"\u266B \u58F0\u97F3":"\u5DF2\u9759\u97F3",Vl(gn),yh();return}switch(gn&&!document.body.dataset.audio&&(Vl(!0),document.body.dataset.audio="1"),t){case"listen":Hr(null),mr=i==="auto"?null:r,gn||(gn=!0,Vl(!0),Nt(".sound").textContent="\u266B \u58F0\u97F3"),z?yh():zl(mr??1),xd();break;case"mixer":xd();break;case"sample":gn||Nt('[data-do="music"]').click(),Yi(i);break;case"count":qn=r,Zs();break;case"special":$s=!$s,Zs();break;case"duo":js=!js,Zs();break;case"guide":gM();break;case"shared":an("\u540C\u5C4F\u8F6E\u73A9 \xB7 "+qn+" \u5BB6\u9910\u5385","<p>\u6BCF\u4EBA\u7ECF\u8425\u4E00\u5BB6\u5E97\uFF0C\u6309\u5EA7\u6B21\u8F6E\u6D41\u64CD\u4F5C\u3002\u8F6E\u5230\u53E6\u4E00\u4F4D\u73A9\u5BB6\u6216\u9700\u8981\u5BF9\u65B9\u9886\u5956\u65F6\uFF0C\u94B1\u76D8\u548C\u64CD\u4F5C\u533A\u4F1A\u81EA\u52A8\u5207\u6362\u5230\u5BF9\u65B9\u3002</p>"+Array.from({length:qn-1},(s,o)=>Ze("hot:"+(o+2),o+2+" \u4F4D\u73A9\u5BB6"+(qn>o+2?" \uFF0B "+(qn-o-2)+" \u4F4D\u7535\u8111":""),"wide")).join(""));break;case"hot":case"lesson":case"local":xh()?an("\u5F00\u59CB\u65B0\u5C40","<p>\u5F53\u524D\u5355\u4EBA\u5B58\u6863\u5C06\u88AB\u66FF\u6362\u3002</p>"+Ze("new:"+(t==="hot"?i:t),"\u5F00\u59CB\u65B0\u5C40","wide primary")):rg(t==="hot"?i:t);break;case"new":rg(i);break;case"resume":{let s=xh();s?fg(s):Zs();break}case"online":hg();break;case"connect":ug(Nt("#nick").value);break;case"retry":location.reload();break;case"copy":try{await navigator.clipboard.writeText(on.link),e.textContent="\u5DF2\u590D\u5236"}catch{Nt("#url")?.select(),e.textContent="\u8BF7\u624B\u52A8\u590D\u5236"}break;case"begin":on.start();break;case"players":an("\u623F\u95F4\u6210\u5458",Mn.seats.map((s,o)=>Un($r(o),s.ai?"AI":s.online?"\u5728\u7EBF":"\u79BB\u7EBF")+(!at&&!s.online&&!s.ai?Ze("replace:"+o,"\u8BA9\u7535\u8111\u63A5\u7BA1 "+lt[o]):"")).join("")+'<input readonly id="url">'+Ze("copy","\u590D\u5236\u623F\u95F4\u94FE\u63A5","wide")),Nt("#url").value=on.link;break;case"replace":on.replace(r),_n.close();break;case"book":sg(r);break;case"fast":Ys=!Ys;try{localStorage.setItem("fado.fast",Ys?"yes":"no")}catch{}sg(cg);break;case"back":Pt=null,qt();break;case"settle":{if(!Pt||Pt.seq!==z.seq||z.actor!==at||z.over)break;let{action:s}=Pt;Js=gh.point(Nt(".bill-coins")||e),Pt=null,vd(s);break}case"actions":xa=!xa,qt();break;case"filter":Zr=i,qt();break;case"play":if(!Pt&&z.actor===at&&!z.over){let s=Xn[r].action,o=oo(z,s);if(o&&(o.spent||o.income||s[0]==="close")){if(!Ys){Pt={action:s,deal:o,seq:z.seq},Gt=at,qt();return}Js=gh.point(e)}if(jt&&s[0]==="place"&&rt==="street"){let a=s[1];a>=7||a===2||a===3?rt="dining":a===5||a===6?rt="bill":a<2&&(rt=null)}jt&&s[0]==="place"&&rt==="district"&&(s[1]===5||s[1]===6)&&(rt="bill"),vd(s)}break;case"table":dg(r);break;case"festival":bM();break;case"night":Gl()&&Hr(null),mr=i==="auto"?null:r,rt=va(),_n.close(),qt(),Yi("star");break;case"theatre":_n.close(),Yi("compose"),rt="theatre",qt();break;case"inspect":_n.close(),rt="dining",qt();break;case"view":i==="board"&&(Gt=z.actor),Pt=null,rt=i==="live"?null:i,qt();break;case"focus":Pt=null,Gt=r,rt==="board"&&r!==z.actor&&(rt=va()),rt==="rank"&&(rt=null),qt();break;case"market":xM();break;case"log":an("\u8F6E\u6B21\u4E0E\u7ECF\u8425\u8BB0\u5F55",Kd(z,$r));break;case"results":Sd();break;case"exit":an("\u79BB\u5F00\u9910\u5385","<p>"+(on?at?"\u9000\u51FA\u540E\u53EF\u7528\u539F\u94FE\u63A5\u5728\u672C\u6807\u7B7E\u91CD\u8FDE\u3002":"\u623F\u4E3B\u79BB\u5F00\u5C06\u7ED3\u675F\u8054\u673A\u623F\u95F4\u3002":"\u5DF2\u5728\u6B64\u8BBE\u5907\u81EA\u52A8\u4FDD\u5B58\u3002")+"</p>"+Ze("leave","\u8FD4\u56DE\u83DC\u5355","wide primary"));break;case"leave":yd();break;case"cancel":!z&&Zi()?yd():_n.close();break}});_n.oncancel=n=>{!z&&Zi()&&yd()};Zs();try{jt=D0(ag,wM,MM,bd)}catch(n){console.warn("3D unavailable",n)}jt||(ag.className="fallback");Zi()&&hg(tg());})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
