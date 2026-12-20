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
(()=>{var m0=Object.create;var Nl=Object.defineProperty;var g0=Object.getOwnPropertyDescriptor;var _0=Object.getOwnPropertyNames;var x0=Object.getPrototypeOf,y0=Object.prototype.hasOwnProperty;var v0=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports),Ho=(n,e)=>{for(var t in e)Nl(n,t,{get:e[t],enumerable:!0})},b0=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of _0(e))!y0.call(n,r)&&r!==t&&Nl(n,r,{get:()=>e[r],enumerable:!(i=g0(e,r))||i.enumerable});return n};var Ff=(n,e,t)=>(t=n!=null?m0(x0(n)):{},b0(e||!n||!n.__esModule?Nl(t,"default",{value:n,enumerable:!0}):t,n));var rf=v0((vE,nf)=>{"use strict";var oe={};oe.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};oe.localCName=oe.generateIdentifier();oe.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};oe.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};oe.getDescription=function(n){let e=oe.splitSections(n);return e&&e[0]};oe.getMediaSections=function(n){let e=oe.splitSections(n);return e.shift(),e};oe.matchPrefix=function(n,e){return oe.splitLines(n).filter(t=>t.indexOf(e)===0)};oe.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};oe.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};oe.parseIceOptions=function(n){return n.substring(14).split(" ")};oe.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};oe.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};oe.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};oe.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};oe.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[r,...s]=t[i].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};oe.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(r=>{n.parameters[r]!==void 0?i.push(r+"="+n.parameters[r]):i.push(r)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};oe.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};oe.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};oe.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};oe.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};oe.getMid=function(n){let e=oe.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};oe.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};oe.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:oe.matchPrefix(n+e,"a=fingerprint:").map(oe.parseFingerprint)}};oe.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};oe.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};oe.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?oe.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};oe.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};oe.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};oe.getCryptoParameters=function(n,e){return oe.matchPrefix(n+e,"a=crypto:").map(oe.parseCryptoLine)};oe.getIceParameters=function(n,e){let t=oe.matchPrefix(n+e,"a=ice-ufrag:")[0],i=oe.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};oe.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};oe.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=oe.splitLines(n)[0].split(" ");e.profile=i[2];for(let s=3;s<i.length;s++){let o=i[s],a=oe.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let c=oe.parseRtpMap(a),h=oe.matchPrefix(n,"a=fmtp:"+o+" ");switch(c.parameters=h.length?oe.parseFmtp(h[0]):{},c.rtcpFeedback=oe.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(oe.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}oe.matchPrefix(n,"a=extmap:").forEach(s=>{e.headerExtensions.push(oe.parseExtmap(s))});let r=oe.matchPrefix(n,"a=rtcp-fb:* ").map(oe.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(o=>{s.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||s.rtcpFeedback.push(o)})}),e};oe.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=oe.writeRtpMap(r),t+=oe.writeFmtp(r),t+=oe.writeRtcpFb(r)});let i=0;return e.codecs.forEach(r=>{r.maxptime>i&&(i=r.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=oe.writeExtmap(r)}),t};oe.parseRtpEncodingParameters=function(n){let e=[],t=oe.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=oe.matchPrefix(n,"a=ssrc:").map(l=>oe.parseSsrcMedia(l)).filter(l=>l.attribute==="cname"),o=s.length>0&&s[0].ssrc,a,c=oe.matchPrefix(n,"a=ssrc-group:FID").map(l=>l.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(l=>{if(l.name.toUpperCase()==="RTX"&&l.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(l.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),i&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:r?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let h=oe.matchPrefix(n,"b=");return h.length&&(h[0].indexOf("b=TIAS:")===0?h=parseInt(h[0].substring(7),10):h[0].indexOf("b=AS:")===0?h=parseInt(h[0].substring(5),10)*1e3*.95-2e3*8:h=void 0,e.forEach(l=>{l.maxBitrate=h})),e};oe.parseRtcpParameters=function(n){let e={},t=oe.matchPrefix(n,"a=ssrc:").map(s=>oe.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=oe.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let r=oe.matchPrefix(n,"a=rtcp-mux");return e.mux=r.length>0,e};oe.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};oe.parseMsid=function(n){let e,t=oe.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=oe.matchPrefix(n,"a=ssrc:").map(r=>oe.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};oe.parseSctpDescription=function(n){let e=oe.parseMLine(n),t=oe.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let r=oe.matchPrefix(n,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let s=oe.matchPrefix(n,"a=sctpmap:");if(s.length>0){let o=s[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};oe.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};oe.generateSessionId=function(){return Math.random().toString().substr(2,22)};oe.writeSessionBoilerplate=function(n,e,t){let i,r=e!==void 0?e:2;return n?i=n:i=oe.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};oe.getDirection=function(n,e){let t=oe.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?oe.getDirection(e):"sendrecv"};oe.getKind=function(n){return oe.splitLines(n)[0].split(" ")[0].substring(2)};oe.isRejected=function(n){return n.split(" ",2)[1]==="0"};oe.parseMLine=function(n){let t=oe.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};oe.parseOLine=function(n){let t=oe.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};oe.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=oe.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof nf=="object"&&(nf.exports=oe)});var et={hire:[0,1,3,6,10,15],premium:[1,2,1],applause:[0,0,1,2,2,3,3],fans:[[0,2],[0,1],[0,2]],tables:[2,3,4],critic:[3,3,2,2,1,1,0,0,0],dinner:[1,1,1,2,2,2,2,3,3],awards:[[14,8,5],[12,7,4],[10,6,3]],marketSize:[0,0,4,5,6],promoByType:["joao","vital","marina"],starTotals:[0,10,15,21,28,36],sheetTotals:[0,3,6,10,15]},rn=["\u8461\u8404\u7259\u5409\u4ED6","\u6B4C\u624B","\u53E4\u5178\u5409\u4ED6"],Bn=["\u7070","\u9ED1","\u68D5"],zn=["\u8C31\u53F7","\u2669","\u266B","\u4E09\u8FDE\u97F3"],Of=[["Menor",7,1,2,2],["Mouraria",3,1,3],["Lopes",3,1,2],["Cravo",5,2,3],["Corrida",5,1,1,2],["\u8FDC\u822A",3,2,2],["\u84DD\u74F7",5,1,1,3],["\u65E7\u7801\u5934",7,2,3,3],["\u963F\u5C14\u6CD5\u739B",3,1,1],["\u767D\u5E06",7,1,2,3],["\u79BB\u6B4C",5,3,3],["\u665A\u7977",5,1,1,1],["\u6A58\u56ED",7,2,2,3],["\u4FE1\u7B3A",3,1,3],["\u6447\u7BEE",5,2,3],["\u6CE2\u6D6A",7,1,2,2],["\u5F52\u9014",3,1,2],["\u70DB\u5149",5,1,1,2],["\u6668\u9732",3,2,2],["\u8857\u89D2",7,1,3,3],["\u6D77\u76D0",5,1,1,3],["\u6708\u6842",7,1,2,3],["\u77F3\u9636",5,3,3],["\u6CB3\u53E3",3,1,1]],kf=[["\xC2ngelo","Cust\xF3dio","Vilela","Pedro","Jos\xE9","Lu\xEDs"],["Carmo","Carlos","Maria","Manuel","Sandra","Rui"],["Andr\xE9","Bernardo","Ricardo","Marco","V\xEDtor","Jorge"]],Bf=[[2,0,1,3,0,2],[1,0,2,3,1,0],[0,1,2,1,3,0]],Is=["\u897F\u5E02","\u4E1C\u5E02","\u897F\u8857","\u4E1C\u8857","\u6392\u7EC3\u5BA4","\u897F\u770B\u677F","\u4E1C\u770B\u677F","\u5173\u5E97"],rt=["\u84DD\u74F7","\u77F3\u69B4","\u6708\u6842","\u843D\u65E5"],Fl=[["\u9886 1 \u5143","\u5427\u53F0\u63A5\u5BA2","\u82B1 1 \u5143\u63A5\u5BA2"],["\u9886 1 \u5143","\u5427\u53F0\u63A5\u5BA2","\u82B1 1 \u5143\u63A5\u5BA2"],["\u9886 1 \u5143","\u82B1 1 \u5143\u62FF\u97F3\u7B26","\u82B1 2 \u5143\u62FF\u97F3\u7B26"],["\u9886 1 \u5143","\u82B1 1 \u5143\u62FF\u97F3\u7B26","\u82B1 2 \u5143\u62FF\u97F3\u7B26"],["\u9886 2 \u5143","\u4ED8\u8D39\u5347\u540D\u6C14","\u4ED8\u8D39\u5347\u540D\u6C14"],...Array.from({length:2},()=>["\u9886 2 \u5143","\u62FF\u97F3\u7B26","\u5427\u53F0\u63A5\u5BA2"])];var S0=['<path fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" d="M9 26C15 30 18 27 16 21L11 7Q10 3 14 1Q20 7 10 13C1 19 7 26 14 23C23 20 15 11 11 17Q9 20 12 21"/><path d="M7 18Q6 15 12 11Q18 7 14 2Q17 10 9 12Z"/><circle cx="9" cy="26" r="2.25"/>','<ellipse cx="10" cy="22" rx="6.3" ry="4.5" transform="rotate(-23 10 22)"/><path d="M13 22V3h3v19Z"/>','<path d="M6 23V7L21 3V20H18V9L9 11V23Z"/><ellipse cx="5" cy="23" rx="4.4" ry="3.7"/><ellipse cx="17" cy="20" rx="4.4" ry="3.7"/>','<path d="M4 25V11L23 8V22H21V12L15 13V23H13V13L6 14V25Z"/><ellipse cx="3" cy="25" rx="3.2" ry="3"/><ellipse cx="12" cy="23" rx="3.2" ry="3"/><ellipse cx="20" cy="22" rx="3.2" ry="3"/><path d="M8 2Q14 -2 15 2Q16 3 14 4Q17 8 9 9L8 7Q15 7 11 5V3Q15 1 9 4Z"/>','<path d="M2 3h20v24H2Z" opacity=".28"/><path d="M4 7H20M4 12H20M4 17H20M4 22H20M14 7V19" stroke="currentColor" stroke-width="2"/><ellipse cx="11" cy="19" rx="4.5" ry="3"/>'],M0=["\u9AD8\u97F3\u8C31\u53F7","\u56DB\u5206\u97F3\u7B26","\u53CC\u516B\u5206\u97F3\u7B26","\u4E09\u8FDE\u97F3","\u5DF2\u5199\u4E50\u8C31"],di=n=>'<svg class="tile-note n'+n+'" role="img" aria-label="'+M0[n]+'" viewBox="-3 -2 30 34" fill="currentColor">'+S0[n]+"</svg>",Go=n=>n.map(di).join(""),sn=n=>n.replace(/谱号|♩|♫|三连音/g,e=>di(zn.indexOf(e))),T0=n=>'<i class="patron c'+n+'" role="img" aria-label="'+(Bn[n]||"\u4EFB\u610F")+'\u5BA2\u4EBA"></i>',Fr=n=>n.map(T0).join("")||"\u7A7A",E0=['<path d="M14 5L18 1L21 4L17 8L15 7L11 13Q16 16 12 20Q8 25 3 20Q-1 15 4 12Q3 7 9 9L14 5Z"/><circle cx="8" cy="14" r="2.4" fill="#21423a"/>','<rect x="8" y="1" width="8" height="14" rx="4"/><path d="M5 10Q5 18 12 18T19 10M12 18V22M8 22H16" stroke="currentColor" stroke-width="2.3" fill="none"/>','<circle cx="8" cy="7" r="4"/><circle cx="17" cy="9" r="3"/><path d="M1 20Q1 12 8 12T15 20ZM16 20L14 14Q22 11 23 20Z"/>','<path d="M6 19V5L21 2V16H18V7L9 9V19Z"/><ellipse cx="5" cy="19" rx="4.4" ry="3.6"/><ellipse cx="17" cy="16" rx="4.4" ry="3.6"/>','<path d="M2 3H22V16H2ZM6 17H9V22H6ZM15 17H18V22H15Z"/><path d="M12 4L14 8H18L15 11L16 15L12 13L8 15L9 11L6 8H10Z" fill="#21423a"/>','<path d="M2 15H22Q22 8 13 6V5H15V3H9V5H11V6Q2 8 2 15ZM1 17H23V20H1Z"/>'],Wo=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="74%" height="74%" fill="currentColor">'+E0[[0,1,2,2,3,4,4,5][Math.min(n,7)]]+"</svg>";var zf=n=>n?.role==="assistant",Vf=n=>n?.role==="worker";function pi(n,e){if(!n)throw new Error(e)}function Ol(n){return pi(n===0||n===1,"\u52A9\u624B\u53D8\u4F53\u4EC5\u4F9B\u53CC\u4EBA\u5BF9\u5C40\u4F7F\u7528"),[0,1,2].map(e=>({owner:n,role:"assistant",id:e}))}function Hf(n,e){for(let[t,i]of n.entries()){let r=i.findIndex(s=>s&&s.role===e.role&&s.owner===e.owner&&s.id===e.id);if(r!==-1)return[t,r]}}function Gf(n,e,t,{leave:i,clear:r,seat:s}={}){let o=n.map(m=>[...m]),a=o[t];pi(Vf(e)&&a,"\u65E0\u6548\u7684\u5458\u5DE5\u6216\u884C\u52A8\u533A");let c=e.owner;pi(Number.isInteger(c)&&c>=0&&c<4,"\u65E0\u6548\u7684\u5458\u5DE5\u5F52\u5C5E"),pi(!a.some(m=>Vf(m)&&m.owner===c),"\u8BE5\u533A\u57DF\u5DF2\u6709\u5DF1\u65B9\u5458\u5DE5");let h=Hf(o,e);h&&(o[h[0]][h[1]]=null);let l=a[0],u=zf(l)&&l.owner===c;if(i!=null){pi(h?.[1]===0,"\u53EA\u6709\u79BB\u5F00\u4E3B\u884C\u52A8\u683C\u7684\u5458\u5DE5\u80FD\u7559\u4E0B\u52A9\u624B");let m=Ol(c)[i];pi(m,"\u52A9\u624B\u7F16\u53F7\u65E0\u6548");let p=Hf(o,m);p&&(o[p[0]][p[1]]=null),o[h[0]][0]=m}if(a[0]=e,!l||u)return{rows:o,benefit:null,returned:u&&l.id!==i?l:null};let f=null,d=a.map((m,p)=>p).slice(1),g=d.filter(m=>a[m]===null);if(!g.length){let m=d.filter(b=>zf(a[b])),p=m.filter(b=>a[b].owner===c),S=p.length?p:m;if(pi(S.length,"\u6CA1\u6709\u53EF\u7528\u7684\u6324\u51FA\u4F4D\uFF0C\u4E0D\u80FD\u7528\u52A9\u624B\u66FF\u6362\u5458\u5DE5"),r==null)return{decision:"clear",owner:c,options:S};pi(S.includes(r),"\u5FC5\u987B\u4F18\u5148\u79FB\u8D70\u5DF1\u65B9\u52A9\u624B\uFF0C\u4E0D\u80FD\u79FB\u8D70\u5458\u5DE5"),f=a[r],a[r]=null,g=[r]}if(s==null&&g.length>1)return{decision:"seat",owner:l.owner,options:g};let _=s??g[0];return pi(g.includes(_),"\u8BE5\u6324\u51FA\u4F4D\u4E0D\u53EF\u7528"),a[_]=l,{rows:o,returned:f,benefit:{owner:l.owner,area:t,seat:_}}}var Ds=Object.freeze({joao:Object.freeze({name:"Jo\xE3o",start:2}),vital:Object.freeze({name:"Vital",start:3}),marina:Object.freeze({name:"Marina",start:2})});function mi(n,e){if(!n)throw new Error(e)}function Wf(n,e=Math.random){let t=new Map;for(let o of n)mi(o.type!=null&&o.notation!=null,"\u7F3A\u5C11\u4E50\u624B\u7C7B\u578B\u6216\u8BB0\u8C31\u7B26\u53F7"),t.has(o.type)||t.set(o.type,[]),t.get(o.type).push(o);let i=[...t.values()];mi(i.length===3&&i.every(o=>o.length===6),"\u9700\u8981\u4E09\u7C7B\u5404\u516D\u4F4D\u57FA\u7840\u4E50\u624B");let r=[];for(let o of i[0])for(let a of i[1])for(let c of i[2])new Set([o.notation,a.notation,c.notation]).size===3&&r.push([o,a,c]);mi(r.length,"\u6CA1\u6709\u8BB0\u8C31\u7B26\u53F7\u4E92\u4E0D\u91CD\u590D\u7684\u7EC4\u5408");let s=r[Math.floor(e()*r.length)];return{removed:s,kept:n.filter(o=>!s.includes(o))}}function Xf(n){return mi(Object.hasOwn(Ds,n),"\u672A\u77E5\u4E50\u624B"),{id:n,fame:null,spent:!1}}function qf({slot:n,money:e},t,i){mi(!n,"\u9910\u5385\u6700\u591A\u540C\u65F6\u62E5\u6709\u4E00\u4F4D\u7279\u9080\u4E50\u624B"),mi(Number.isInteger(i)&&i>=0&&Number.isInteger(e)&&e>=i,"\u987B\u5148\u4ED8\u6E05\u8D39\u7528");let r=t.id==="marina"&&!t.spent,s=t.fame??Ds[t.id].start;return{money:e-i+(r?2:0),slot:{...t,fame:s,spent:t.spent||r}}}function kl(n,{critic:e=!1,prestigeCubes:t=0,colors:i=[]}={}){return mi(n&&!n.spent,"\u672C\u6B21\u8058\u7528\u7684\u5956\u52B1\u5DF2\u7528\u5B8C"),n.id==="joao"?(mi(e&&t>0,"\u9700\u8981\u8BC4\u8BBA\u5BB6\u5728\u573A\u4E14\u6709\u53EF\u79FB\u9664\u7684\u58F0\u671B\u65B9\u5757"),{slot:{...n,spent:!0},extraCubes:1}):(mi(n.id==="vital"&&i.length===2&&i.every(r=>r!=null),"\u987B\u6307\u5B9A\u4E24\u4E2A\u638C\u58F0\u7684\u989C\u8272"),{slot:{...n,spent:!0},fameOnlyApplause:[...i]})}function Bl(n){return{...n,spent:!1}}var Us=[0,1,2],Yo=[0,1,2,3],Ns=n=>{for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n},an=n=>n.ps[n.actor],Ni=n=>n.reduce((e,t)=>e+t,0),Kf=n=>n.track>=5?3:2,Ls=n=>Ni(n.tables.map(e=>e.people.length)),Gt=n=>Is[Math.min(7,n)],on=(n,e,t)=>{n.log.unshift(rt[e]+" \xB7 "+t),n.log.length=Math.min(n.log.length,36)},qo=n=>n===0?"\u897F\u4FA7":n===1?"\u4E2D\u592E":"\u4E1C\u4FA7",Fs=(n,e)=>n.filter(t=>t===e).length,A0=n=>({id:n,money:5,book:{opening:5,earned:0,spent:0,entries:[]},points:0,track:0,stars:[],band:[null,null,null],tables:[],bar:[],critic:!1,notes:[1,0,0,0],sheets:[],turns:0}),w0=n=>n.band.some(e=>e?.id);function C0(n){return Ns(Of.slice(0,n===2?12:24).map(([e,t,...i])=>({name:e,points:t,need:[0,...i]})))}function R0(n,e){let t=Us.flatMap(r=>Bf[r].map((s,o)=>({type:r,notation:s,name:kf[r][o],fame:1}))),i=e?Wf(t).removed:[];return Us.map(r=>{let s=Ns(t.filter(o=>o.type===r&&!i.includes(o))).slice(0,et.marketSize[n]-(e?1:0));if(e){let o=et.promoByType[r];s.push({...Xf(o),type:r,name:Ds[o].name})}return s})}function Qf(n){for(let e of n.street)if(e.people.length<2)for(;e.people.length<4&&(n.bag.length||(n.bag=Ns(n.discard.splice(0))),!!n.bag.length);)e.people.push(n.bag.pop())}function $o(n=2,{duo:e=!1,special:t=!1,lesson:i=!1,first:r=0}={}){if(![2,3,4].includes(n))throw Error("\u9700\u8981 2 \u81F3 4 \u5BB6\u9910\u5385");let s=C0(n),o={ps:Array.from({length:n},(a,c)=>A0(c)),first:r,turn:r,actor:r,round:1,seq:0,phase:"place",over:!1,duo:n===2&&e,special:t,lesson:i,board:Array.from({length:7+n},(a,c)=>Array(c<7?4:1).fill(null)),bag:Ns(Array.from({length:n},()=>[0,0,1,1,1,2,2,2,2]).flat()),discard:[],street:Us.map(a=>({people:[],critic:n===4||(n===3?a!==1:a===1)})),market:R0(n,t),deck:s,songs:s.splice(0,4),bill:[null,null,null],ads:Us.map(()=>Array(n).fill(0)),awards:Ns([...et.awards]).slice(0,3).map(a=>a.slice(0,n===2?2:3)),milestones:[null,null,null,null,null],retired:[],log:["\u91CC\u65AF\u672C\u5165\u591C\uFF0C\u9910\u5385\u5F00\u95E8\u4E86\u3002"]};return Qf(o),o}function It(n){return n?.fame??Ds[n?.id]?.start??0}function dn(n,e=!1){return et.hire[It(n)]+(e?0:et.premium[n.type])}function Yf(n,e,t=!1){return!!e&&!n.band[e.type]&&It(e)<6&&(!e.id||!w0(n))&&n.money>=dn(e,t)}function P0(n,e,t){return e.track<8&&It(e.band[t])>=2&&It(e.band[t])>It(n.bill[t])}var Xo=n=>[n%2,1+n%2],I0=n=>n.tables.length+Number(n.critic)<Kf(n),D0=(n,e)=>e&&Yo.every(t=>n.notes[t]>=Fs(e.need,t)),L0=(n,e)=>e<Kf(n)&&!n.tables.some(t=>t.table===e)&&n.criticAt!==e,Os=n=>n.milestones.filter(e=>e!==null).length;function ql(n,e,t){n.milestones[t]===null&&(n.milestones[t]=e.id,e.stars.push(t),on(n,e.id,"\u83B7\u5F97\u661F\u661F \xB7 "+(rn[t]||["\u4F5C\u66F2\u5BB6","\u540D\u5E97"][t-3])))}function zl(n,e,t){let i=e.track;e.track=Math.min(8,e.track+t),i<5&&e.track>=5&&on(n,e.id,"\u5F00\u653E\u56DB\u4EBA\u684C"),e.track===8&&ql(n,e,4)}function ed(n){let e=n.ps[n.turn];e.turns++,Qf(n);for(let t of["before","move","pending","from","destination","hired","benefit","applause","paidRate","wild","kept","decision"])delete n[t];n.turn=(n.turn+1)%n.ps.length,n.actor=n.turn,n.phase="place",n.turn===n.first&&(Os(n)>=3?(n.over=!0,n.phase="over",n.results=Bs(n)):n.round++)}function Gl(n,e){let t=[];for(let[i,r]of n.board.entries())for(let[s,o]of r.entries())o?.role==="worker"&&o.owner===e&&t.push({r:i,s,man:o});return t}function Wl(n,e,t){return Math.max(0,...e.songs.filter(Boolean).map(i=>Fs(i.need,t)>n.notes[t]?6-Ni(Yo.map(r=>Math.max(0,Fs(i.need,r)-n.notes[r]))):0))}function td(n,e,t){let i=new Map;for(let r=1;r<1<<n.length;r++){let s=n.filter((o,a)=>r&1<<a).sort();s.length>=e&&s.length<=t&&i.set(s.join(""),s)}return[...i.values()]}var nd=n=>n.map(e=>Bn[e]??"\u638C\u58F0").join("\xB7");function $f(n,e,t,i){if(t<2)for(let r of Xo(t))for(let[s,o]of n.market[r].entries()){if(!Yf(e,o))continue;let a=o.id?{joao:"\u6709\u8BC4\u8BBA\u5BB6\u65F6\u53EF\u591A\u79FB\u4E00\u679A\u65B9\u5757",marina:"\u4ED8\u8D39\u540E\u5F97 2 \u5143",vital:"\u5173\u5E97\u65F6\u53EF\u591A\u7528\u4E24\u4E2A\u638C\u58F0"}[o.id]:"\u83B7\u5F97 "+zn[o.notation];i(["hire",r,s],o.name+"\u3000"+dn(o)+" \u5143",rn[r]+" \xB7 \u540D\u6C14 "+It(o)+" \xB7 "+a,8+It(o)+(o.id?2:0)+(o.id?0:Wl(e,n,o.notation)*.2))}else if(t<4)for(let r of Xo(t)){let s=n.street[r];if(!I0(e))continue;let o=Us.filter(c=>L0(e,c)),a=et.critic[e.track];if(s.critic&&!e.critic&&e.money>=a)for(let c of o)i(["critic",r,c],qo(r)+"\u8BC4\u8BBA\u5BB6 \xB7 "+a+" \u5143","\u72EC\u5360 "+et.tables[c]+" \u4EBA\u684C",9-c+(e.track>=6?7:0)+(e.money<a+1?-4:0));for(let c of td(s.people,1,4))for(let h of o.filter(l=>et.tables[l]>=c.length))i(["seat",r,h,...c],qo(r)+" \xB7 "+c.length+" \u4F4D\u5165\u5EA7",nd(c)+" \u2192 "+et.tables[h]+" \u4EBA\u684C \xB7 \u5F85\u6536 "+c.length*et.dinner[e.track]+" \u5143",c.length*2-h*.2+(e.money<4?7:0)+Fs(c,0)*.42)}else if(t===4){for(let[r,s]of n.songs.entries())D0(e,s)&&i(["compose",r],s.name+"\u3000+"+s.points+" \u5206",s.need.map(o=>zn[o]).join(" "),17);for(let r of Yo)i(["note",r],zn[r]+"\u3000\u53D6\u97F3\u7B26","\u73B0\u6709 "+e.notes[r]+" \u679A",Wl(e,n,r)+2)}else if(t<7)for(let r of Xo(t-5)){let s=n.bill[r];P0(n,e,r)&&i(["post",r],"\u5BA3\u4F20 "+e.band[r].name,"\u5F97 "+It(e.band[r])+" \u5206 \xB7 \u540D\u8A89\u8F68\u524D\u8FDB 1",n.milestones[r]===null&&e.band[r].fame>=3?2:10+It(e.band[r])),Yf(e,s,!0)&&i(["sign",r],"\u7B7E\u7EA6 "+s.name,"\u540D\u6C14 "+s.fame+" \xB7 \u652F\u4ED8 "+dn(s,!0)+" \u5143",10+s.fame)}else i(["close"],"\u5173\u5E97\u7ED3\u7B97","\u9910\u8D39 "+Ls(e)*et.dinner[e.track]+" \u5143 \xB7 \u638C\u58F0 "+(Ls(e)+e.bar.length),e.critic||Ls(e)||e.bar.length?10+(e.critic?6:0)+Ls(e):-1)}function U0(n,e,t){let{area:i,seat:r}=n.benefit;if(r===1)t(["cash",i>=4?2:1],Fl[i][0],"\u6324\u51FA\u5956\u52B1",9);else if(i<2||i>=5&&r===3){let s=i<2?r-2:0;if(e.money>=s&&e.bar.length<2)for(let o of i<2?Xo(i):[1])for(let a of new Set(n.street[o].people))t(["bar",o,a,s],qo(o)+" \xB7 "+Bn[a]+"\u5BA2\u4EBA","\u5427\u53F0 \xB7 "+(s?"\u82B1 1 \u5143":"\u514D\u8D39"),8)}else if(i===4)e.band.forEach((s,o)=>{s&&s.fame<6&&e.money>s.fame&&t(["raise",o],s.name+" \u540D\u6C14 +1","\u4ED8 "+(s.fame+1)+" \u5143",10)});else{let s=i>=5?0:r-1;if(e.money>=s)for(let o of Yo)t(["bonusNote",o,s],zn[o]+"\u3000\u53D6\u97F3\u7B26",s?"\u652F\u4ED8 "+s+" \u5143":"\u514D\u8D39",5+Wl(e,n,o))}t(["skip"],"\u653E\u5F03\u5956\u52B1","\u4E0D\u652F\u4ED8\u8D39\u7528",-1)}function gi(n){if(n.over)return[];let e=an(n),t=e.id,i=[],r=(s,o,a="",c=0)=>i.push({action:s,label:o,detail:a,weight:c});switch(n.phase){case"place":{let s=Gl(n,t);for(let o=0;o<=7;o++){let a=o===7?7+t:o;if(s.some(u=>u.r===a))continue;let c=[];if($f(n,e,a,(u,f,d,g)=>c.push(g)),!c.length)continue;let h=n.board[a][0],l=h?"\u6324\u51FA "+rt[h.owner]+(h.role==="assistant"?"\u7684\u52A9\u624B":"\u7684\u5458\u5DE5"):["\u8058\u8461\u7434\u624B\u6216\u6B4C\u624B","\u8058\u6B4C\u624B\u6216\u53E4\u7434\u624B","\u897F\u4FA7\u6216\u4E2D\u592E\u5BA2\u7FA4","\u4E2D\u592E\u6216\u4E1C\u4FA7\u5BA2\u7FA4","\u53D6\u97F3\u7B26\u6216\u5199\u8C31","\u8461\u7434\u624B\u6216\u6B4C\u624B","\u6B4C\u624B\u6216\u53E4\u7434\u624B","\u6536 "+Cn(n,e).due+" \u5143 \xB7 \u5206\u914D\u638C\u58F0"][o];r(["place",a],Gt(a),l,Math.max(...c)+(o<2&&!e.band.some(Boolean)?5:0))}if(!i.length)for(let o of[0,1,2,3])s.some(a=>a.r===o)||r(["place",o],Gt(o),"\u65E0\u53EF\u6267\u884C\u7684\u884C\u52A8 \xB7 \u4EC5\u8C03\u52A8\u5458\u5DE5");break}case"source":for(let{r:s,s:o,man:a}of Gl(n,t))r(["source",a.id],Gt(s)+" \xB7 "+(o?"\u6324\u51FA\u4F4D "+o:"\u884C\u52A8\u4F4D"),"\u8C03\u5F80"+Gt(n.destination),s>=7?2:o?1:0);break;case"assistant":{r(["leave",-1],"\u4E0D\u7559\u52A9\u624B","\u7A7A\u51FA\u539F\u884C\u52A8\u683C");for(let{id:s}of Ol(t)){let o=n.board.findIndex(a=>a.some(c=>c?.owner===t&&c.role==="assistant"&&c.id===s));r(["leave",s],"\u7559\u4E0B\u52A9\u624B "+(s+1),o<0?"\u4ECE\u4F9B\u5E94\u533A\u6D3E\u51FA":"\u4ECE"+Gt(o)+"\u8C03\u56DE",o<0?3:1)}break}case"decision":for(let s of n.decision.options){let o=n.decision.decision==="clear";r(["resolve",s],o?"\u64A4\u56DE "+rt[n.board[n.destination][s].owner]+"\u7684\u52A9\u624B":Fl[n.destination][s-1],Gt(n.destination)+" \xB7 \u6324\u51FA\u4F4D "+s,s===1?3:1)}break;case"reward":U0(n,e,r);break;case"action":$f(n,e,n.destination,r),(n.hired||!i.length)&&r(["end"],"\u5B8C\u6210\u672C\u6B21\u884C\u52A8",n.hired?"\u7ED3\u675F\u96C7\u7528":"\u6CA1\u6709\u53EF\u6267\u884C\u7684\u9009\u9879",0);break;case"applause":{e.band.find(o=>o?.id==="vital"&&!o.spent)&&r(["vital"],"\u4F7F\u7528 Vital \u7684\u638C\u58F0","\u4E24\u4E2A\u81EA\u9009\u989C\u8272\u7684\u638C\u58F0\uFF0C\u4EC5\u7528\u4E8E\u5347\u7EA7",1),e.band.forEach((o,a)=>{if(!o||o.fame>=6)return;let c=et.applause[o.fame+1],h=n.applause.filter(l=>et.fans[a].includes(l));for(let l of td([...h,...Array(n.wild).fill(3)],c,c))r(["clap",a,...l],o.name+"\u3000"+o.fame+" \u2192 "+(o.fame+1),nd(l),8+o.fame-Fs(l,3)+(n.milestones[a]===null?6:0))}),r(["done"],"\u7ED3\u675F\u638C\u58F0","\u672A\u4F7F\u7528\u7684\u638C\u58F0\u4E0D\u4FDD\u7559");break}case"peak":r(["retire"],"\u8C22\u5E55 \xB7 +6 \u5206",e.band[n.pending].name+" \u79BB\u5F00\u9910\u5385",7),r(["retain"],"\u7559\u5728\u53F0\u4E0A","\u4FDD\u7559\u540D\u6C14 6 \u7684\u97F3\u4E50\u5BB6");break;case"renew":e.critic&&e.track<8&&e.band.some(s=>s?.id==="joao"&&!s.spent)&&r(["joao"],"\u4F7F\u7528 Jo\xE3o \u7684\u80FD\u529B","\u8BC4\u8BBA\u5BB6\u989D\u5916\u79FB\u9664 1 \u679A\u65B9\u5757",9),e.band.forEach((s,o)=>{s&&!n.kept.includes(o)&&r(["dismiss",o],"\u89E3\u8058 "+s.name,"\u4FDD\u7559\u540D\u6C14\u56DE\u5230\u5E02\u573A \xB7 +"+s.fame+" \u5206",n.milestones[o]!==null&&s.fame>=4?2:-1)}),r(["renew"],"\u5176\u4F59\u5168\u90E8\u7EED\u7EA6",e.critic?"\u8FDB\u5165\u8BC4\u8BBA\u5BB6\u5BA1\u67E5":"\u5BA2\u4EBA\u79BB\u573A",1);break;case"return":n.street.forEach((s,o)=>{s.critic||r(["return",o],qo(o)+"\u5BA2\u7FA4","\u9001\u56DE\u8BC4\u8BBA\u5BB6")});break}return n.before&&n.actor===n.turn&&r(["undo"],"\u91CD\u65B0\u6D3E\u9063","\u9000\u56DE\u9009\u5730\u70B9",-100),i}function Vl(n,e){n.move={man:e};let t=n.board.findIndex(i=>i[0]?.role==="worker"&&i[0].id===e.id&&i[0].owner===e.owner);n.duo&&t>=0&&t<7?n.phase="assistant":Xl(n)}function Xl(n){let e=Gf(n.board,n.move.man,n.destination,n.move);if(e.decision){e.owner!==n.turn&&delete n.before,n.decision=e,n.actor=e.owner,n.phase="decision";return}n.board=e.rows,on(n,n.turn,"\u6D3E\u5458\u5DE5\u524D\u5F80"+Gt(n.destination)),e.benefit?(delete n.before,n.actor=e.benefit.owner,n.benefit=e.benefit,n.phase="reward"):(n.actor=n.turn,n.phase="action")}function Cn(n,e){let t=n.turn===e.id&&Array.isArray(n.applause),i=t?n.paidRate??et.dinner[e.track]:et.dinner[e.track],r=Ls(e);return{paid:t,rate:i,count:r,total:r*i,due:t?0:r*i}}function ks(n,[e,t,i,r]){let s=an(n),o,a=[],c;switch(e){case"hire":case"sign":{let u=e==="sign",f=u?n.bill[t]:n.market[t][i],d=dn(f,u);if(o=(u?"\u7B7E\u7EA6 ":"\u96C7\u7528 ")+f.name,a.push(["\u540D\u6C14 "+It(f)+" \u7EA7 \xB7 \u57FA\u7840\u4EF7",-et.hire[It(f)]]),u||a.push([rn[t]+" \xB7 \u5E02\u96C6\u52A0\u4EF7",-et.premium[t]]),f.id){let g=qf({slot:s.band.find(m=>m?.id),money:s.money},f,d);c=g.slot;let _=g.money-(s.money-d);_&&a.push(["Marina \xB7 \u4ED8\u6B3E\u540E\u8FD4\u8FD8",_])}break}case"close":{o="\u5173\u5E97\u6536\u6B3E";let{rate:u}=Cn(n,s);for(let{table:f,people:d}of s.tables)a.push([et.tables[f]+" \u4EBA\u684C \xB7 "+d.length+" \u5BA2 \xD7 "+u+" \u5143",d.length*u]);s.critic&&a.push(["\u8BC4\u8BBA\u5BB6 \xB7 \u53EA\u505A\u5BA1\u67E5",0]),s.bar.length&&a.push(["\u5427\u53F0 "+s.bar.length+" \u5BA2 \xB7 \u53EA\u9F13\u638C",0]),a.length||a.push(["\u6CA1\u6709\u4ED8\u8D39\u7684\u5BA2\u4EBA",0]);break}case"critic":o="\u9080\u8BF7\u8BC4\u8BBA\u5BB6",a=[["\u9910\u5385\u540D\u8A89 "+s.track+" \xB7 \u9080\u8BF7\u8D39",-et.critic[s.track]]];break;case"cash":o="\u6324\u51FA\u5956\u52B1",a=[[Is[n.benefit.area]+" \xB7 \u9886\u53D6\u73B0\u91D1",t]];break;case"bar":o="\u5427\u53F0\u63A5\u5BA2",a=[["\u6324\u51FA\u4F4D \xB7 \u63A5\u5BA2\u8D39",-r]];break;case"bonusNote":o="\u8D2D\u4E70\u97F3\u7B26",a=[["\u6324\u51FA\u4F4D \xB7 "+zn[t],-i]];break;case"raise":o="\u63D0\u5347\u540D\u6C14",a=[[s.band[t].name+" \xB7 \u5347\u81F3 "+(s.band[t].fame+1)+" \u7EA7",-(s.band[t].fame+1)]];break;default:return null}let h=Ni(a.map(([,u])=>Math.max(0,-u))),l=Ni(a.map(([,u])=>Math.max(0,u)));return{title:o,lines:a,spent:h,income:l,before:s.money,after:s.money-h+l,slot:c}}function N0(n,e,t){let{slot:i,...r}=t;if(!r.spent&&!r.income&&n.event.k!=="close")return;let s=e.book??={opening:e.money,earned:0,spent:0,entries:[]};s.earned+=r.income,s.spent+=r.spent,e.money=r.after;let o={...r,round:n.round,seq:n.seq};s.entries.unshift(o),s.entries.length>36&&s.entries.pop(),n.event.receipt=o,on(n,e.id,r.title+" \xB7 "+(r.spent?"\u4ED8 "+r.spent+" \u5143 ":"")+(r.income?"\u6536 "+r.income+" \u5143 ":"")+"\u4F59 "+r.after+" \u5143")}function Zf(n,e,t,i,r){t.id?e.band[t.type]=r:(e.band[t.type]=t,e.notes[t.notation]++),on(n,e.id,(i?"\u7B7E\u7EA6 ":"\u8058\u8BF7 ")+t.name+" \xB7 \u540D\u6C14 "+It(t))}function Hl(n,e){n.splice(n.indexOf(e),1)}function Jf(n,e,t,i){let r=e.band[t];if(n.milestones[t]===null){ql(n,e,t),e.points+=6,e.band[t]=null,n.retired.push(r),on(n,e.id,r.name+" \u767B\u9876 \xB7 +6 \u5206");return}n.phase="peak",n.pending=t,n.afterPeak=i?"applause":"action"}function jf(n,e){for(let t of e.tables)n.discard.push(...t.people);n.discard.push(...e.bar),e.tables=[],e.bar=[],ed(n)}function F0(n,e){n.paidRate=et.dinner[e.track],n.applause=[...e.tables.flatMap(t=>t.people),...e.bar],n.wild=0,n.kept=[],n.phase="applause"}function Or(n,e){if(!Array.isArray(e)||n.over)return!1;let t=e[0]==="place"&&e.length===3,i=e[0]==="place"?Gl(n,n.actor).map(g=>g.man.id):[];if(t){let g=an(n).turns>=3;if(![0,1,2].includes(e[2])||i.includes(e[2])!==g)return!1}let r=t?e.slice(0,2):e,s=gi(n).find(({action:g})=>g.length===r.length&&g.every((_,m)=>_===r[m]));if(!s)return!1;let[o,a,c,...h]=e,l=an(n),u=l.id,f=n.history??=[];if(o==="undo")f.at(-1)?.round===n.round&&f.at(-1).id===n.turn&&f.pop();else{(!f.length||f.at(-1).round!==n.round||f.at(-1).id!==n.turn)&&f.push({round:n.round,id:n.turn,steps:[]});let g={place:(t&&l.turns>=3?"\u8C03\u52A8\u5458\u5DE5 "+(c+1):"\u6D3E\u9063")+" \u2192 "+s.label,source:"\u4ECE"+s.label+"\u8C03\u52A8\u5458\u5DE5",resolve:s.detail,seat:s.label+" \xB7 "+s.detail,note:s.label,compose:"\u5199\u8C31 \xB7 "+s.label,return:"\u8BC4\u8BBA\u5BB6\u56DE\u5230"+s.label,clap:"\u63D0\u5347\u540D\u6C14 \xB7 "+s.label,hire:"\u96C7\u7528 "+s.label,critic:"\u9080\u8BF7"+s.label+" \xB7 "+s.detail,close:"\u5173\u5E97 \xB7 "+s.detail}[o]??s.label;f.at(-1).steps.push([u,g]),f.length>400&&f.shift()}if(n.seq++,n.event={id:u,k:o,text:s.label,action:[...e]},o==="undo"){n.board=n.before.board,n.log=n.before.log,n.phase="place";for(let g of["before","move","decision","destination"])delete n[g];return!0}if(o==="place")return n.before={board:n.board,log:[...n.log]},n.destination=a,t?Vl(n,{owner:u,id:c,role:"worker"}):l.turns<3?Vl(n,{owner:u,id:[0,1,2].find(g=>!i.includes(g)),role:"worker"}):n.phase="source",!0;if(o==="source")return Vl(n,{owner:u,id:a,role:"worker"}),!0;if(o==="leave")return a!==-1&&(n.move.leave=a),Xl(n),!0;if(o==="resolve")return n.move[n.decision.decision]=a,Xl(n),!0;delete n.before;let d=ks(n,e);if(d&&N0(n,l,d),n.phase==="reward")return o==="bonusNote"&&l.notes[a]++,o==="bar"&&(Hl(n.street[a].people,c),l.bar.push(c)),o==="raise"&&l.band[a].fame++,on(n,u,"\u6324\u51FA \xB7 "+s.label),o==="raise"&&l.band[a].fame===6&&(Jf(n,l,a,!1),n.phase==="peak")||(n.phase="action",n.actor=n.turn),!0;switch(o){case"hire":{let g=n.market[a].splice(c,1)[0];if(Zf(n,l,g,!1,d.slot),n.hired=!0,gi(n).some(_=>_.action[0]==="hire"))return!0;break}case"sign":Zf(n,l,n.bill[a],!0,d.slot),n.bill[a]=null;break;case"post":{let g=l.band[a];n.bill[a]&&n.market[a].push(n.bill[a]),n.bill[a]=g.id?Bl(g):g,l.band[a]=null,n.ads[a][u]++,l.points+=g.fame,on(n,u,"\u5BA3\u4F20 "+g.name+" \xB7 +"+g.fame+" \u5206"),zl(n,l,1);break}case"seat":h.forEach(g=>Hl(n.street[a].people,g)),l.tables.push({table:c,people:h}),on(n,u,"\u8FCE\u6765 "+h.length+" \u4F4D\u5BA2\u4EBA");break;case"critic":n.street[a].critic=!1,l.critic=!0,l.criticAt=c,on(n,u,"\u9080\u8BF7\u8BC4\u8BBA\u5BB6");break;case"note":l.notes[a]++,on(n,u,"\u6536\u96C6 "+zn[a]);break;case"compose":{let g=n.songs[a];for(let _ of g.need)l.notes[_]--;l.sheets.push(g),l.points+=g.points,n.songs[a]=n.deck.shift()??null,on(n,u,"\u8C31\u5199\u300A"+g.name+"\u300B \xB7 +"+g.points+" \u5206"),l.sheets.length===3&&ql(n,l,3);break}case"close":return F0(n,l),!0;case"vital":{let g=l.band.findIndex(m=>m?.id==="vital"),_=kl(l.band[g],{colors:["wild","wild"]});return l.band[g]=_.slot,n.wild=_.fameOnlyApplause.length,!0}case"clap":for(let g of[c,...h])g===3?n.wild--:Hl(n.applause,g);return on(n,u,l.band[a].name+" \u540D\u6C14\u5347\u81F3 "+ ++l.band[a].fame),l.band[a].fame===6&&Jf(n,l,a,!0),!0;case"done":return n.phase="renew",!0;case"retain":case"retire":return o==="retire"?(n.retired.push(l.band[n.pending]),l.band[n.pending]=null,l.points+=6):n.afterPeak==="applause"&&n.kept.push(n.pending),n.phase=n.afterPeak,delete n.afterPeak,n.phase==="action"&&(n.actor=n.turn),!0;case"joao":{let g=l.band.findIndex(m=>m?.id==="joao"),_=kl(l.band[g],{critic:l.critic,prestigeCubes:8-l.track});return l.band[g]=_.slot,zl(n,l,_.extraCubes),!0}case"dismiss":{let g=l.band[a];return l.points+=g.fame,n.market[a].push(g.id?Bl(g):g),l.band[a]=null,on(n,u,"\u89E3\u8058 "+g.name+" \xB7 +"+g.fame+" \u5206"),!0}case"renew":return l.critic?(zl(n,l,2),n.phase="return"):jf(n,l),!0;case"return":return l.critic=!1,delete l.criticAt,n.street[a].critic=!0,on(n,u,"\u8BC4\u8BBA\u5BB6\u79BB\u5E2D \xB7 \u540D\u8A89 "+l.track+"/8"),jf(n,l),!0}return ed(n),!0}function O0(n,e,t){let i=n[t];if(!i)return 0;let r=n.filter(o=>o>i).length,s=n.filter(o=>o===i).length;return Math.floor(Ni(e.slice(r,r+s))/s)}function Bs(n){let e=n.ps.map(i=>{let r=[i.points,Ni(i.band.map(It)),et.starTotals[i.stars.length],Ni(n.ads.map((s,o)=>O0(s,n.awards[o],i.id))),et.sheetTotals[Math.min(4,i.sheets.length)],Math.floor(i.money/5)];return{id:i.id,parts:r,total:Ni(r)}}),t=(i,r)=>{let s=n.ps[i.id],o=n.ps[r.id];return r.total-i.total||o.stars.length-s.stars.length||o.sheets.length-s.sheets.length||o.money-s.money};return e.sort(t),e.map(i=>({...i,win:!t(i,e[0])}))}function Zo(n){return gi(n).map(t=>({...t,rank:t.weight+Math.random()*2})).sort((t,i)=>i.rank-t.rank)[0]?.action}function Jo(n){let e=n.ps.map((s,o)=>(n.first+o)%n.ps.length),t=n.over?e.length:e.indexOf(n.turn),i=Os(n)>=3,r=n.over||i&&t===e.length-1?null:e[(t+1)%e.length];return{ids:e,position:t,next:r,final:i}}function id(n){if(n.over)return"\u7EC8\u5C40\u8BA1\u5206";let e=rt[n.actor],t={place:"\u9009\u5730\u70B9",source:"\u8C03\u5458\u5DE5",assistant:"\u7559\u52A9\u624B",decision:"\u9009\u6324\u51FA\u4F4D",reward:"\u9886\u5956\u52B1",action:n.hired?"\u7EE7\u7EED\u96C7\u7528":"\u5728"+Gt(n.destination??0)+"\u9009\u62E9\u884C\u52A8",applause:"\u5206\u638C\u58F0",renew:"\u7EED\u7EA6\u6216\u89E3\u8058",peak:"\u51B3\u5B9A\u53BB\u7559",return:"\u9001\u56DE\u8BC4\u8BBA\u5BB6"}[n.phase];return e+" \xB7 "+t}function rd(n){let{position:e,final:t,next:i}=Jo(n),r=rt[n.turn],s=n.turn!==n.actor,o=i===null?"\u7ED3\u675F\u8BA1\u5206":(i===n.first?"\u4E0B\u8F6E ":"\u4E0B\u4E00\u4F4D ")+rt[i];return'<button class="round-tab" data-do="log" aria-live="polite"><b>\u7B2C '+n.round+" \u8F6E"+(t?" \xB7 \u672B\u8F6E":"")+"\u3000"+(n.over?"\u5DF2\u7ED3\u675F":e+1+" / "+n.ps.length)+"</b><span>"+("\u2605".repeat(Os(n))+"\u2606".repeat(5-Os(n)))+"</span><small>"+(n.over?"\u7EC8\u5C40\u8BA1\u5206":s?r+"\u56DE\u5408 \xB7 "+id(n):r+"\u7684\u56DE\u5408\u3000\u2192 "+o)+"</small></button>"}function sd(n,e){let{ids:t,position:i,next:r,final:s}=Jo(n),o=["applause","renew","return"].includes(n.phase)||n.destination>=7,a=n.turn!==n.actor,c=n.over?"\u672C\u8F6E\u5DF2\u5B8C\u6210\uFF0C\u8FDB\u5165\u7EC8\u5C40\u8BA1\u5206\u3002":(a?rt[n.turn]+"\u7684\u56DE\u5408\u4E2D\uFF0C"+rt[n.actor]+"\u5148\u5904\u7406\u6324\u51FA\uFF0C\u968F\u540E\u7531"+rt[n.turn]+"\u7EE7\u7EED\u3002":id(n)+"\u3002")+(r===null?"\u672C\u56DE\u5408\u7ED3\u675F\u540E\u8BA1\u5206\u3002":"\u4E0B\u4E00\u4F4D\u662F"+(r===n.first?"\u4E0B\u8F6E\u5148\u624B":"")+rt[r]+"\u3002"),h=t.map((f,d)=>'<li class="'+(d===i?"here":"")+'"><b>'+e(f)+"</b><span>"+(d===i?"\u672C\u56DE\u5408":d<i?"\u5DF2\u5B8C\u6210":"\u5F85\u884C\u52A8")+(f===n.actor&&!n.over?" \xB7 \u6B63\u5728\u64CD\u4F5C":"")+"</span></li>").join(""),l,u="";for(let f of[...n.history||[]].reverse())l!==f.round&&(l&&(u+="</details>"),l=f.round,u+="<details "+(l>=n.round-1?"open":"")+"><summary>\u7B2C "+l+" \u8F6E</summary>"),u+="<h4>"+e(f.id)+" \u7684\u56DE\u5408</h4>"+f.steps.map(([d,g])=>"<p>"+(d===f.id?"":"\u6324\u51FA \xB7 "+rt[d]+" \xB7 ")+sn(g)+"</p>").join("");return'<section class="turnbook"><h3>\u7B2C '+n.round+" \u8F6E"+(s?" \xB7 \u672B\u8F6E":"")+"</h3><p>"+c+"</p><ol>"+h+"</ol><p>\u6BCF\u8F6E\u6BCF\u5E97\u884C\u52A8\u4E00\u6B21\u3002\u6D3E\u51FA\u6216\u8C03\u52A8\u5458\u5DE5 \u2192 \u5904\u7406\u6324\u51FA \u2192 \u6267\u884C\u5730\u70B9\u884C\u52A8\u3002\u62FF\u5230\u7B2C\u4E09\u9897\u661F\u65F6\uFF0C\u6253\u5B8C\u672C\u8F6E\u518D\u8BA1\u5206\u3002</p>"+(o?"<p>\u5173\u5E97\u987A\u5E8F\u4E3A\u6536\u9910\u8D39 \u2192 \u5206\u638C\u58F0 \u2192 \u7EED\u7EA6\u6216\u89E3\u8058 \u2192 \u5BA1\u67E5 \u2192 \u987E\u5BA2\u79BB\u573A\u3002</p>":"")+"<h3>\u9010\u8F6E\u8BB0\u5F55</h3>"+(u?u+"</details>":"<p>\u6D3E\u51FA\u7B2C\u4E00\u540D\u5458\u5DE5\u540E\u5F00\u59CB\u8BB0\u5F55\u3002</p>")+"<details><summary>\u8FD1\u671F\u7ECF\u8425\u52A8\u6001</summary>"+n.log.map(f=>"<p>"+sn(f)+"</p>").join("")+"</details></section>"}var Dd=0,Ph=1,Ld=2;var Ih=1,Ya=2,ri=3,Mi=0,ln=1,si=2,Ci=0,cr=1,_o=2,Dh=3,Lh=4,Ud=5,Wi=100,Nd=101,Fd=102,Od=103,kd=104,Bd=200,zd=201,Vd=202,Hd=203,ya=204,va=205,Gd=206,Wd=207,Xd=208,qd=209,Yd=210,$d=211,Zd=212,Jd=213,jd=214,$a=0,Za=1,Ja=2,lr=3,ja=4,Ka=5,Qa=6,ec=7,tc=0,Kd=1,Qd=2,Ri=0,ep=1,tp=2,np=3,nc=4,ip=5,rp=6,sp=7;var Uh=300,_r=301,xr=302,ic=303,rc=304,xo=306,Kr=1e3,Gi=1001,ba=1002,In=1003,op=1004;var yo=1005;var Xn=1006,sc=1007;var $i=1008;var Jn=1009,Nh=1010,Fh=1011,ls=1012,oc=1013,Zi=1014,oi=1015,hs=1016,ac=1017,cc=1018,us=1020,Oh=35902,kh=35899,Bh=1021,zh=1022,Nn=1023,Qr=1026,fs=1027,Vh=1028,lc=1029,Hh=1030,hc=1031;var uc=1033,vo=33776,bo=33777,So=33778,Mo=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,_c=37492,xc=37496,yc=37808,vc=37809,bc=37810,Sc=37811,Mc=37812,Tc=37813,Ec=37814,Ac=37815,wc=37816,Cc=37817,Rc=37818,Pc=37819,Ic=37820,Dc=37821,Lc=36492,Uc=36494,Nc=36495,Fc=36283,Oc=36284,kc=36285,Bc=36286;var Zs=2300,Sa=2301,xa=2302,yh=2400,vh=2401,bh=2402;var ap=3200,cp=3201;var zc=0,lp=1,Pi="",Lt="srgb",hr="srgb-linear",Js="linear",dt="srgb";var ar=7680;var Sh=519,hp=512,up=513,fp=514,Gh=515,dp=516,pp=517,mp=518,gp=519,Mh=35044;var Wh="300 es",Wn=2e3,js=2001;var Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],od=1234567,Xs=Math.PI/180,ur=180/Math.PI;function ds(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function tt(n,e,t){return Math.max(e,Math.min(t,n))}function Xh(n,e){return(n%e+e)%e}function k0(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function B0(n,e,t){return n!==e?(t-n)/(e-n):0}function qs(n,e,t){return(1-t)*n+t*e}function z0(n,e,t,i){return qs(n,e,1-Math.exp(-t*i))}function V0(n,e=1){return e-Math.abs(Xh(n,e*2)-e)}function H0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function G0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function W0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function X0(n,e){return n+Math.random()*(e-n)}function q0(n){return n*(.5-Math.random())}function Y0(n){n!==void 0&&(od=n);let e=od+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $0(n){return n*Xs}function Z0(n){return n*ur}function J0(n){return(n&n-1)===0&&n!==0}function j0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function K0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Q0(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),h=s((e+i)/2),l=o((e+i)/2),u=s((e-i)/2),f=o((e-i)/2),d=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*l,c*u,c*f,a*h);break;case"YZY":n.set(c*f,a*l,c*u,a*h);break;case"ZXZ":n.set(c*u,c*f,a*l,a*h);break;case"XZX":n.set(a*l,c*g,c*d,a*h);break;case"YXY":n.set(c*d,a*l,c*g,a*h);break;case"ZYZ":n.set(c*g,c*d,a*l,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Jr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qh={DEG2RAD:Xs,RAD2DEG:ur,generateUUID:ds,clamp:tt,euclideanModulo:Xh,mapLinear:k0,inverseLerp:B0,lerp:qs,damp:z0,pingpong:V0,smoothstep:H0,smootherstep:G0,randInt:W0,randFloat:X0,randFloatSpread:q0,seededRandom:Y0,degToRad:$0,radToDeg:Z0,isPowerOfTwo:J0,ceilPowerOfTwo:j0,floorPowerOfTwo:K0,setQuaternionFromProperEuler:Q0,normalize:cn,denormalize:Jr},ke=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ei=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],h=i[r+1],l=i[r+2],u=i[r+3],f=s[o+0],d=s[o+1],g=s[o+2],_=s[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==f||h!==d||l!==g){let m=1-a,p=c*f+h*d+l*g+u*_,S=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let E=Math.sqrt(b),A=Math.atan2(E,p*S);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let y=a*S;if(c=c*m+f*y,h=h*m+d*y,l=l*m+g*y,u=u*m+_*y,m===1-a){let E=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=E,h*=E,l*=E,u*=E}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],h=i[r+2],l=i[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+l*u+c*d-h*f,e[t+1]=c*g+l*f+h*u-a*d,e[t+2]=h*g+l*d+a*f-c*u,e[t+3]=l*g-a*u-c*f-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(i/2),l=a(r/2),u=a(s/2),f=c(i/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*l*u+h*d*g,this._y=h*d*u-f*l*g,this._z=h*l*g+f*d*u,this._w=h*l*u-f*d*g;break;case"YXZ":this._x=f*l*u+h*d*g,this._y=h*d*u-f*l*g,this._z=h*l*g-f*d*u,this._w=h*l*u+f*d*g;break;case"ZXY":this._x=f*l*u-h*d*g,this._y=h*d*u+f*l*g,this._z=h*l*g+f*d*u,this._w=h*l*u-f*d*g;break;case"ZYX":this._x=f*l*u-h*d*g,this._y=h*d*u+f*l*g,this._z=h*l*g-f*d*u,this._w=h*l*u+f*d*g;break;case"YZX":this._x=f*l*u+h*d*g,this._y=h*d*u+f*l*g,this._z=h*l*g-f*d*u,this._w=h*l*u-f*d*g;break;case"XZY":this._x=f*l*u-h*d*g,this._y=h*d*u-f*l*g,this._z=h*l*g+f*d*u,this._w=h*l*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],h=t[2],l=t[6],u=t[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(l-c)*d,this._y=(s-h)*d,this._z=(o-r)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(l-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+h)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(s-h)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+l)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-r)/d,this._x=(s+h)/d,this._y=(c+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,h=t._z,l=t._w;return this._x=i*l+o*a+r*h-s*c,this._y=r*l+o*c+s*a-i*h,this._z=s*l+o*h+i*c-r*a,this._w=o*l-i*a-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),u=Math.sin((1-t)*l)/h,f=Math.sin(t*l)/h;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ad.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ad.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*r-a*i),l=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*h+o*u-a*l,this.y=i+c*l+a*h-s*u,this.z=r+c*u+s*l-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yl.copy(this).projectOnVector(e),this.sub(Yl)}reflect(e){return this.sub(Yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new L,ad=new Ei,Ze=class n{constructor(e,t,i,r,s,o,a,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,h)}set(e,t,i,r,s,o,a,c,h){let l=this.elements;return l[0]=e,l[1]=r,l[2]=a,l[3]=t,l[4]=s,l[5]=c,l[6]=i,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],l=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=r[0],m=r[3],p=r[6],S=r[1],b=r[4],y=r[7],E=r[2],A=r[5],R=r[8];return s[0]=o*_+a*S+c*E,s[3]=o*m+a*b+c*A,s[6]=o*p+a*y+c*R,s[1]=h*_+l*S+u*E,s[4]=h*m+l*b+u*A,s[7]=h*p+l*y+u*R,s[2]=f*_+d*S+g*E,s[5]=f*m+d*b+g*A,s[8]=f*p+d*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8];return t*o*l-t*a*h-i*s*l+i*a*c+r*s*h-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],u=l*o-a*h,f=a*c-l*s,d=h*s-o*c,g=t*u+i*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(r*h-l*i)*_,e[2]=(a*i-r*o)*_,e[3]=f*_,e[4]=(l*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=d*_,e[7]=(i*c-h*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*o+h*a)+o+e,-r*h,r*c,-r*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply($l.makeScale(e,t)),this}rotate(e){return this.premultiply($l.makeRotation(-e)),this}translate(e,t){return this.premultiply($l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$l=new Ze;function Yh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ks(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function _p(){let n=Ks("canvas");return n.style.display="block",n}var cd={};function es(n){n in cd||(cd[n]=!0,console.warn(n))}function xp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var ld=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hd=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let n={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(r.r=Si(r.r),r.g=Si(r.g),r.b=Si(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(r.r=jr(r.r),r.g=jr(r.g),r.b=jr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pi?Js:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return es("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return es("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hr]:{primaries:e,whitePoint:i,transfer:Js,toXYZ:ld,fromXYZ:hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:ld,fromXYZ:hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),n}var at=eg();function Si(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var kr,Ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{kr===void 0&&(kr=Ks("canvas")),kr.width=e.width,kr.height=e.height;let r=kr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=kr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Si(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Si(t[i]/255)*255):t[i]=Si(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tg=0,ts=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Zl(r[o].image)):s.push(Zl(r[o]))}else s=Zl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Zl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ma.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ng=0,Jl=new L,pn=class n extends Ti{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gi,r=Gi,s=Xn,o=$i,a=Nn,c=Jn,h=n.DEFAULT_ANISOTROPY,l=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ds(),this.name="",this.source=new ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jl).x}get height(){return this.source.getSize(Jl).y}get depth(){return this.source.getSize(Jl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kr:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kr:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Uh;pn.DEFAULT_ANISOTROPY=1;var ft=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,h=c[0],l=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(h+1)/2,y=(d+1)/2,E=(p+1)/2,A=(l+f)/4,R=(u+_)/4,U=(g+m)/4;return b>y&&b>E?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=A/i,s=R/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=U/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=R/s,r=U/s),this.set(i,r,s,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-l)*(f-l));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(f-l)/S,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Ti{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new pn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ts(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Ta{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qs=class extends pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=In,this.minFilter=In,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(s,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(e.matrixWorld),this.union(jo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zs),Ko.subVectors(this.max,zs),Br.subVectors(e.a,zs),zr.subVectors(e.b,zs),Vr.subVectors(e.c,zs),Fi.subVectors(zr,Br),Oi.subVectors(Vr,zr),ir.subVectors(Br,Vr);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-ir.z,ir.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,ir.z,0,-ir.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-ir.y,ir.x,0];return!jl(t,Br,zr,Vr,Ko)||(t=[1,0,0,0,1,0,0,0,1],!jl(t,Br,zr,Vr,Ko))?!1:(Qo.crossVectors(Fi,Oi),t=[Qo.x,Qo.y,Qo.z],jl(t,Br,zr,Vr,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new L,new L,new L,new L,new L,new L,new L,new L],Vn=new L,jo=new Xi,Br=new L,zr=new L,Vr=new L,Fi=new L,Oi=new L,ir=new L,zs=new L,Ko=new L,Qo=new L,rr=new L;function jl(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){rr.fromArray(n,s);let a=r.x*Math.abs(rr.x)+r.y*Math.abs(rr.y)+r.z*Math.abs(rr.z),c=e.dot(rr),h=t.dot(rr),l=i.dot(rr);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var ig=new Xi,Vs=new L,Kl=new L,fr=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ig.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vs.subVectors(e,this.center);let t=Vs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Vs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vs.copy(e.center).add(Kl)),this.expandByPoint(Vs.copy(e.center).sub(Kl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xi=new L,Ql=new L,ea=new L,ki=new L,eh=new L,ta=new L,th=new L,ns=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ql.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(Ql);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ea),a=ki.dot(this.direction),c=-ki.dot(ea),h=ki.lengthSq(),l=Math.abs(1-o*o),u,f,d,g;if(l>0)if(u=o*c-a,f=o*a-c,g=s*l,u>=0)if(f>=-g)if(f<=g){let _=1/l;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+h}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;else f<=-g?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+h):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+h):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+h);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ql).addScaledVector(ea,f),d}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let i=xi.dot(this.direction),r=xi.dot(xi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(i=(e.min.x-f.x)*h,r=(e.max.x-f.x)*h):(i=(e.max.x-f.x)*h,r=(e.min.x-f.x)*h),l>=0?(s=(e.min.y-f.y)*l,o=(e.max.y-f.y)*l):(s=(e.max.y-f.y)*l,o=(e.min.y-f.y)*l),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,i,r,s){eh.subVectors(t,e),ta.subVectors(i,e),th.crossVectors(eh,ta);let o=this.direction.dot(th),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);let c=a*this.direction.dot(ta.crossVectors(ki,ta));if(c<0)return null;let h=a*this.direction.dot(eh.cross(ki));if(h<0||c+h>o)return null;let l=-a*ki.dot(th);return l<0?null:this.at(l/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class n{constructor(e,t,i,r,s,o,a,c,h,l,u,f,d,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,h,l,u,f,d,g,_,m)}set(e,t,i,r,s,o,a,c,h,l,u,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=h,p[6]=l,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Hr.setFromMatrixColumn(e,0).length(),s=1/Hr.setFromMatrixColumn(e,1).length(),o=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),h=Math.sin(r),l=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*l,d=o*u,g=a*l,_=a*u;t[0]=c*l,t[4]=-c*u,t[8]=h,t[1]=d+g*h,t[5]=f-_*h,t[9]=-a*c,t[2]=_-f*h,t[6]=g+d*h,t[10]=o*c}else if(e.order==="YXZ"){let f=c*l,d=c*u,g=h*l,_=h*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*h,t[1]=o*u,t[5]=o*l,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*l,d=c*u,g=h*l,_=h*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*l,t[9]=_-f*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*l,d=o*u,g=a*l,_=a*u;t[0]=c*l,t[4]=g*h-d,t[8]=f*h+_,t[1]=c*u,t[5]=_*h+f,t[9]=d*h-g,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*h,g=a*c,_=a*h;t[0]=c*l,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*l,t[9]=-a*l,t[2]=-h*l,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*c,d=o*h,g=a*c,_=a*h;t[0]=c*l,t[4]=-u,t[8]=h*l,t[1]=f*u+_,t[5]=o*l,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*l,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rg,e,sg)}lookAt(e,t,i){let r=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Bi.crossVectors(i,yn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Bi.crossVectors(i,yn)),Bi.normalize(),na.crossVectors(yn,Bi),r[0]=Bi.x,r[4]=na.x,r[8]=yn.x,r[1]=Bi.y,r[5]=na.y,r[9]=yn.y,r[2]=Bi.z,r[6]=na.z,r[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],l=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],S=i[3],b=i[7],y=i[11],E=i[15],A=r[0],R=r[4],U=r[8],T=r[12],x=r[1],w=r[5],N=r[9],H=r[13],W=r[2],I=r[6],D=r[10],V=r[14],O=r[3],Q=r[7],re=r[11],_e=r[15];return s[0]=o*A+a*x+c*W+h*O,s[4]=o*R+a*w+c*I+h*Q,s[8]=o*U+a*N+c*D+h*re,s[12]=o*T+a*H+c*V+h*_e,s[1]=l*A+u*x+f*W+d*O,s[5]=l*R+u*w+f*I+d*Q,s[9]=l*U+u*N+f*D+d*re,s[13]=l*T+u*H+f*V+d*_e,s[2]=g*A+_*x+m*W+p*O,s[6]=g*R+_*w+m*I+p*Q,s[10]=g*U+_*N+m*D+p*re,s[14]=g*T+_*H+m*V+p*_e,s[3]=S*A+b*x+y*W+E*O,s[7]=S*R+b*w+y*I+E*Q,s[11]=S*U+b*N+y*D+E*re,s[15]=S*T+b*H+y*V+E*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],h=e[13],l=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*h*u-s*a*f+i*h*f+r*a*d-i*c*d)+_*(+t*c*d-t*h*f+s*o*f-r*o*d+r*h*l-s*c*l)+m*(+t*h*u-t*a*d-s*o*u+i*o*d+s*a*l-i*h*l)+p*(-r*a*l-t*c*u+t*a*f+r*o*u-i*o*f+i*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],S=u*m*h-_*f*h+_*c*d-a*m*d-u*c*p+a*f*p,b=g*f*h-l*m*h-g*c*d+o*m*d+l*c*p-o*f*p,y=l*_*h-g*u*h+g*a*d-o*_*d-l*a*p+o*u*p,E=g*u*c-l*_*c-g*a*f+o*_*f+l*a*m-o*u*m,A=t*S+i*b+r*y+s*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=S*R,e[1]=(_*f*s-u*m*s-_*r*d+i*m*d+u*r*p-i*f*p)*R,e[2]=(a*m*s-_*c*s+_*r*h-i*m*h-a*r*p+i*c*p)*R,e[3]=(u*c*s-a*f*s-u*r*h+i*f*h+a*r*d-i*c*d)*R,e[4]=b*R,e[5]=(l*m*s-g*f*s+g*r*d-t*m*d-l*r*p+t*f*p)*R,e[6]=(g*c*s-o*m*s-g*r*h+t*m*h+o*r*p-t*c*p)*R,e[7]=(o*f*s-l*c*s+l*r*h-t*f*h-o*r*d+t*c*d)*R,e[8]=y*R,e[9]=(g*u*s-l*_*s-g*i*d+t*_*d+l*i*p-t*u*p)*R,e[10]=(o*_*s-g*a*s+g*i*h-t*_*h-o*i*p+t*a*p)*R,e[11]=(l*a*s-o*u*s-l*i*h+t*u*h+o*i*d-t*a*d)*R,e[12]=E*R,e[13]=(l*_*r-g*u*r+g*i*f-t*_*f-l*i*m+t*u*m)*R,e[14]=(g*a*r-o*_*r-g*i*c+t*_*c+o*i*m-t*a*m)*R,e[15]=(o*u*r-l*a*r+l*i*c-t*u*c-o*i*f+t*a*f)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,h=s*o,l=s*a;return this.set(h*o+i,h*a-r*c,h*c+r*a,0,h*a+r*c,l*a+i,l*c-r*o,0,h*c-r*a,l*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,h=s+s,l=o+o,u=a+a,f=s*h,d=s*l,g=s*u,_=o*l,m=o*u,p=a*u,S=c*h,b=c*l,y=c*u,E=i.x,A=i.y,R=i.z;return r[0]=(1-(_+p))*E,r[1]=(d+y)*E,r[2]=(g-b)*E,r[3]=0,r[4]=(d-y)*A,r[5]=(1-(f+p))*A,r[6]=(m+S)*A,r[7]=0,r[8]=(g+b)*R,r[9]=(m-S)*R,r[10]=(1-(f+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Hr.set(r[0],r[1],r[2]).length(),o=Hr.set(r[4],r[5],r[6]).length(),a=Hr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Hn.copy(this);let h=1/s,l=1/o,u=1/a;return Hn.elements[0]*=h,Hn.elements[1]*=h,Hn.elements[2]*=h,Hn.elements[4]*=l,Hn.elements[5]*=l,Hn.elements[6]*=l,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,t.setFromRotationMatrix(Hn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Wn,c=!1){let h=this.elements,l=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r),g,_;if(c)g=s/(o-s),_=o*s/(o-s);else if(a===Wn)g=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===js)g=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=u,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Wn,c=!1){let h=this.elements,l=2/(t-e),u=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r),g,_;if(c)g=1/(o-s),_=o/(o-s);else if(a===Wn)g=-2/(o-s),_=-(o+s)/(o-s);else if(a===js)g=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=u,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Hr=new L,Hn=new bt,rg=new L(0,0,0),sg=new L(1,1,1),Bi=new L,na=new L,yn=new L,ud=new bt,fd=new Ei,Dn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],h=r[5],l=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(tt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ud,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fd.setFromEuler(this),this.setFromQuaternion(fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},og=0,dd=new L,Gr=new Ei,yi=new bt,ia=new L,Hs=new L,ag=new L,cg=new Ei,pd=new L(1,0,0),md=new L(0,1,0),gd=new L(0,0,1),_d={type:"added"},lg={type:"removed"},Wr={type:"childadded",child:null},nh={type:"childremoved",child:null},Ft=class n extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Dn,i=new Ei,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new Ze}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(pd,e)}rotateY(e){return this.rotateOnAxis(md,e)}rotateZ(e){return this.rotateOnAxis(gd,e)}translateOnAxis(e,t){return dd.copy(e).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pd,e)}translateY(e){return this.translateOnAxis(md,e)}translateZ(e){return this.translateOnAxis(gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ia.copy(e):ia.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Hs,ia,this.up):yi.lookAt(ia,Hs,this.up),this.quaternion.setFromRotationMatrix(yi),r&&(yi.extractRotation(r.matrixWorld),Gr.setFromRotationMatrix(yi),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lg),nh.child=e,this.dispatchEvent(nh),nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),l=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ft.DEFAULT_UP=new L(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new L,vi=new L,ih=new L,bi=new L,Xr=new L,qr=new L,xd=new L,rh=new L,sh=new L,oh=new L,ah=new ft,ch=new ft,lh=new ft,Hi=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Gn.subVectors(e,t),r.cross(Gn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Gn.subVectors(r,t),vi.subVectors(i,t),ih.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(vi),c=Gn.dot(ih),h=vi.dot(vi),l=vi.dot(ih),u=o*h-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(h*c-a*l)*f,g=(o*l-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,bi.x),c.addScaledVector(o,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return ah.setScalar(0),ch.setScalar(0),lh.setScalar(0),ah.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,i),lh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ah,s.x),o.addScaledVector(ch,s.y),o.addScaledVector(lh,s.z),o}static isFrontFacing(e,t,i,r){return Gn.subVectors(i,t),vi.subVectors(e,t),Gn.cross(vi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Gn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Xr.subVectors(r,i),qr.subVectors(s,i),rh.subVectors(e,i);let c=Xr.dot(rh),h=qr.dot(rh);if(c<=0&&h<=0)return t.copy(i);sh.subVectors(e,r);let l=Xr.dot(sh),u=qr.dot(sh);if(l>=0&&u<=l)return t.copy(r);let f=c*u-l*h;if(f<=0&&c>=0&&l<=0)return o=c/(c-l),t.copy(i).addScaledVector(Xr,o);oh.subVectors(e,s);let d=Xr.dot(oh),g=qr.dot(oh);if(g>=0&&d<=g)return t.copy(s);let _=d*h-c*g;if(_<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(i).addScaledVector(qr,a);let m=l*g-d*u;if(m<=0&&u-l>=0&&d-g>=0)return xd.subVectors(s,r),a=(u-l)/(u-l+(d-g)),t.copy(r).addScaledVector(xd,a);let p=1/(m+_+f);return o=_*p,a=f*p,t.copy(i).addScaledVector(Xr,o).addScaledVector(qr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},ra={h:0,s:0,l:0};function hh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=Xh(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=hh(o,s,e+1/3),this.g=hh(o,s,e),this.b=hh(o,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=Lt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let i=yp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return at.workingToColorSpace(Jt.copy(this),e),Math.round(tt(Jt.r*255,0,255))*65536+Math.round(tt(Jt.g*255,0,255))*256+Math.round(tt(Jt.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Jt.copy(this),t);let i=Jt.r,r=Jt.g,s=Jt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=l<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Lt){at.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,i=Jt.g,r=Jt.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(ra);let i=qs(zi.h,ra.h,t),r=qs(zi.s,ra.s,t),s=qs(zi.l,ra.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Xe;Xe.NAMES=yp;var hg=0,ti=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=cr,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=va,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ya&&(i.blendSrc=this.blendSrc),this.blendDst!==va&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xt=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new L,sa=new ke,ug=0,Wt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ug++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mh,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)sa.fromBufferAttribute(this,t),sa.applyMatrix3(e),this.setXY(t,sa.x,sa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Jr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=cn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jr(t,this.array)),t}setX(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jr(t,this.array)),t}setY(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jr(t,this.array)),t}setW(e,t){return this.normalized&&(t=cn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),r=cn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=cn(t,this.array),i=cn(i,this.array),r=cn(r,this.array),s=cn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mh&&(e.usage=this.usage),e}};var eo=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var to=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var wt=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},fg=0,Rn=new bt,uh=new Ft,Yr=new L,vn=new Xi,Gs=new Xi,zt=new L,qt=class n extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yh(e)?to:eo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,i){return Rn.makeTranslation(e,t,i),this.applyMatrix4(Rn),this}scale(e,t,i){return Rn.makeScale(e,t,i),this.applyMatrix4(Rn),this}lookAt(e){return uh.lookAt(e),uh.updateMatrix(),this.applyMatrix4(uh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Gs.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(vn.min,Gs.min),vn.expandByPoint(zt),zt.addVectors(vn.max,Gs.max),vn.expandByPoint(zt)):(vn.expandByPoint(Gs.min),vn.expandByPoint(Gs.max))}vn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)zt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(zt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)zt.fromBufferAttribute(a,h),c&&(Yr.fromBufferAttribute(e,h),zt.add(Yr)),r=Math.max(r,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new L,c[U]=new L;let h=new L,l=new L,u=new L,f=new ke,d=new ke,g=new ke,_=new L,m=new L;function p(U,T,x){h.fromBufferAttribute(i,U),l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,x),f.fromBufferAttribute(s,U),d.fromBufferAttribute(s,T),g.fromBufferAttribute(s,x),l.sub(h),u.sub(h),d.sub(f),g.sub(f);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(_.copy(l).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(w),m.copy(u).multiplyScalar(d.x).addScaledVector(l,-g.x).multiplyScalar(w),a[U].add(_),a[T].add(_),a[x].add(_),c[U].add(m),c[T].add(m),c[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,T=S.length;U<T;++U){let x=S[U],w=x.start,N=x.count;for(let H=w,W=w+N;H<W;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let b=new L,y=new L,E=new L,A=new L;function R(U){E.fromBufferAttribute(r,U),A.copy(E);let T=a[U];b.copy(T),b.sub(E.multiplyScalar(E.dot(T))).normalize(),y.crossVectors(A,T);let w=y.dot(c[U])<0?-1:1;o.setXYZW(U,b.x,b.y,b.z,w)}for(let U=0,T=S.length;U<T;++U){let x=S[U],w=x.start,N=x.count;for(let H=w,W=w+N;H<W;H+=3)R(e.getX(H+0)),R(e.getX(H+1)),R(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new L,s=new L,o=new L,a=new L,c=new L,h=new L,l=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),l.subVectors(o,s),u.subVectors(r,s),l.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,m),a.add(l),c.add(l),h.add(l),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),l.subVectors(o,s),u.subVectors(r,s),l.cross(u),i.setXYZ(f+0,l.x,l.y,l.z),i.setXYZ(f+1,l.x,l.y,l.z),i.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){let h=a.array,l=a.itemSize,u=a.normalized,f=new h.constructor(c.length*l),d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*l;for(let p=0;p<l;p++)f[g++]=h[d++]}return new Wt(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],h=e(c,i);t.setAttribute(a,h)}let s=this.morphAttributes;for(let a in s){let c=[],h=s[a];for(let l=0,u=h.length;l<u;l++){let f=h[l],d=e(f,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];l.push(d.toJSON(e.data))}l.length>0&&(r[c]=l,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let h in r){let l=r[h];this.setAttribute(h,l.clone(t))}let s=e.morphAttributes;for(let h in s){let l=[],u=s[h];for(let f=0,d=u.length;f<d;f++)l.push(u[f].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,l=o.length;h<l;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yd=new bt,sr=new ns,oa=new fr,vd=new L,aa=new L,ca=new L,la=new L,fh=new L,ha=new L,bd=new L,ua=new L,mt=class extends Ft{constructor(e=new qt,t=new Xt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ha.set(0,0,0);for(let c=0,h=s.length;c<h;c++){let l=a[c],u=s[c];l!==0&&(fh.fromBufferAttribute(u,e),o?ha.addScaledVector(fh,l):ha.addScaledVector(fh.sub(t),l))}t.add(ha)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(s),sr.copy(e.ray).recast(e.near),!(oa.containsPoint(sr.origin)===!1&&(sr.intersectSphere(oa,vd)===null||sr.origin.distanceToSquared(vd)>(e.far-e.near)**2))&&(yd.copy(s).invert(),sr.copy(e.ray).applyMatrix4(yd),!(i.boundingBox!==null&&sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,h=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,E=b;y<E;y+=3){let A=a.getX(y),R=a.getX(y+1),U=a.getX(y+2);r=fa(this,p,e,i,h,l,u,A,R,U),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let S=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);r=fa(this,o,e,i,h,l,u,S,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,E=b;y<E;y+=3){let A=y,R=y+1,U=y+2;r=fa(this,p,e,i,h,l,u,A,R,U),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let S=m,b=m+1,y=m+2;r=fa(this,o,e,i,h,l,u,S,b,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function dg(n,e,t,i,r,s,o,a){let c;if(e.side===ln?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Mi,a),c===null)return null;ua.copy(a),ua.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(ua);return h<t.near||h>t.far?null:{distance:h,point:ua.clone(),object:n}}function fa(n,e,t,i,r,s,o,a,c,h){n.getVertexPosition(a,aa),n.getVertexPosition(c,ca),n.getVertexPosition(h,la);let l=dg(n,e,t,i,aa,ca,la,bd);if(l){let u=new L;Hi.getBarycoord(bd,aa,ca,la,u),r&&(l.uv=Hi.getInterpolatedAttribute(r,a,c,h,u,new ke)),s&&(l.uv1=Hi.getInterpolatedAttribute(s,a,c,h,u,new ke)),o&&(l.normal=Hi.getInterpolatedAttribute(o,a,c,h,u,new L),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let f={a,b:c,c:h,normal:new L,materialIndex:0};Hi.getNormal(aa,ca,la,f.normal),l.face=f,l.barycoord=u}return l}var Ln=class n extends qt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],h=[],l=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new wt(h,3)),this.setAttribute("normal",new wt(l,3)),this.setAttribute("uv",new wt(u,2));function g(_,m,p,S,b,y,E,A,R,U,T){let x=y/R,w=E/U,N=y/2,H=E/2,W=A/2,I=R+1,D=U+1,V=0,O=0,Q=new L;for(let re=0;re<D;re++){let _e=re*w-H;for(let q=0;q<I;q++){let K=q*x-N;Q[_]=K*S,Q[m]=_e*b,Q[p]=W,h.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[p]=A>0?1:-1,l.push(Q.x,Q.y,Q.z),u.push(q/R),u.push(1-re/U),V+=1}}for(let re=0;re<U;re++)for(let _e=0;_e<R;_e++){let q=f+_e+I*re,K=f+_e+I*(re+1),ce=f+(_e+1)+I*(re+1),Te=f+(_e+1)+I*re;c.push(q,K,Te),c.push(K,ce,Te),O+=6}a.addGroup(d,O,T),d+=O,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function yr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function jt(n){let e={};for(let t=0;t<n.length;t++){let i=yr(n[t]);for(let r in i)e[r]=i[r]}return e}function pg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $h(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var vp={clone:yr,merge:jt},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bn=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},no=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new L,Sd=new ke,Md=new ke,Vt=class extends no{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-e/Vi.z)}getViewSize(e,t){return this.getViewBounds(e,Sd,Md),t.subVectors(Md,Sd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/h,r*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$r=-90,Zr=1,Aa=class extends Ft{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vt($r,Zr,e,t);r.layers=this.layers,this.add(r);let s=new Vt($r,Zr,e,t);s.layers=this.layers,this.add(s);let o=new Vt($r,Zr,e,t);o.layers=this.layers,this.add(o);let a=new Vt($r,Zr,e,t);a.layers=this.layers,this.add(a);let c=new Vt($r,Zr,e,t);c.layers=this.layers,this.add(c);let h=new Vt($r,Zr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let h of t)this.remove(h);if(e===Wn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===js)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,h,l]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,h),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,l),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},io=class extends pn{constructor(e=[],t=_r,i,r,s,o,a,c,h,l){super(e,t,i,r,s,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wa=class extends ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new io(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ln(5,5,5),s=new bn({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Ci});s.uniforms.tEquirect.value=t;let o=new mt(r,s),a=t.minFilter;return t.minFilter===$i&&(t.minFilter=Xn),new Aa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Nt=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(h,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=l.position.distanceTo(u.position),d=.02,g=.005;h.inputState.pinching&&f>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&f<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Nt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var qn=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var dh=new L,xg=new L,yg=new Ze,Pn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=dh.subVectors(i,t).cross(xg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(dh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||yg.getNormalMatrix(e),r=this.coplanarPoint(dh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},or=new fr,vg=new ke(.5,.5),da=new L,ss=class{constructor(e=new Pn,t=new Pn,i=new Pn,r=new Pn,s=new Pn,o=new Pn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wn,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],h=s[3],l=s[4],u=s[5],f=s[6],d=s[7],g=s[8],_=s[9],m=s[10],p=s[11],S=s[12],b=s[13],y=s[14],E=s[15];if(r[0].setComponents(h-o,d-l,p-g,E-S).normalize(),r[1].setComponents(h+o,d+l,p+g,E+S).normalize(),r[2].setComponents(h+a,d+u,p+_,E+b).normalize(),r[3].setComponents(h-a,d-u,p-_,E-b).normalize(),i)r[4].setComponents(c,f,m,y).normalize(),r[5].setComponents(h-c,d-f,p-m,E-y).normalize();else if(r[4].setComponents(h-c,d-f,p-m,E-y).normalize(),t===Wn)r[5].setComponents(h+c,d+f,p+m,E+y).normalize();else if(t===js)r[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);let t=vg.distanceTo(e.center);return or.radius=.7071067811865476+t,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(da.x=r.normal.x>0?e.max.x:e.min.x,da.y=r.normal.y>0?e.max.y:e.min.y,da.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var os=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Td=new bt,Th=new ns,pa=new fr,ma=new L,ro=class extends Ft{constructor(e=new qt,t=new os){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),pa.radius+=s,e.ray.intersectsSphere(pa)===!1)return;Td.copy(r).invert(),Th.copy(e.ray).applyMatrix4(Td);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=h.getX(g);ma.fromBufferAttribute(u,m),Ed(ma,m,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)ma.fromBufferAttribute(u,g),Ed(ma,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ed(n,e,t,i,r,s,o){let a=Th.distanceSqToPoint(n);if(a<t){let c=new L;Th.closestPointToPoint(n,c),c.applyMatrix4(i);let h=r.ray.origin.distanceTo(c);if(h<r.near||h>r.far)return;s.push({distance:h,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ni=class extends pn{constructor(e,t,i,r,s,o,a,c,h){super(e,t,i,r,s,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},so=class extends pn{constructor(e,t,i=Zi,r,s,o,a=In,c=In,h,l=Qr,u=1){if(l!==Qr&&l!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,a,c,l,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},oo=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yn=class n extends qt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let h=this;r=Math.floor(r),s=Math.floor(s);let l=[],u=[],f=[],d=[],g=0,_=[],m=i/2,p=0;S(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(l),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(d,2));function S(){let y=new L,E=new L,A=0,R=(t-e)/i;for(let U=0;U<=s;U++){let T=[],x=U/s,w=x*(t-e)+e;for(let N=0;N<=r;N++){let H=N/r,W=H*c+a,I=Math.sin(W),D=Math.cos(W);E.x=w*I,E.y=-x*i+m,E.z=w*D,u.push(E.x,E.y,E.z),y.set(I,R,D).normalize(),f.push(y.x,y.y,y.z),d.push(H,1-x),T.push(g++)}_.push(T)}for(let U=0;U<r;U++)for(let T=0;T<s;T++){let x=_[T][U],w=_[T+1][U],N=_[T+1][U+1],H=_[T][U+1];(e>0||T!==0)&&(l.push(x,w,H),A+=3),(t>0||T!==s-1)&&(l.push(w,N,H),A+=3)}h.addGroup(p,A,0),p+=A}function b(y){let E=g,A=new ke,R=new L,U=0,T=y===!0?e:t,x=y===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;let w=g;for(let N=0;N<=r;N++){let W=N/r*c+a,I=Math.cos(W),D=Math.sin(W);R.x=T*D,R.y=m*x,R.z=T*I,u.push(R.x,R.y,R.z),f.push(0,x,0),A.x=I*.5+.5,A.y=D*.5*x+.5,d.push(A.x,A.y),g++}for(let N=0;N<r;N++){let H=E+N,W=w+N;y===!0?l.push(W,W+1,H):l.push(W+1,W,H),U+=3}h.addGroup(p,U,y===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},as=class n extends Yn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,h;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),h=i[r]-o,h<0)a=r+1;else if(h>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let l=i[r],f=i[r+1]-l,d=(o-l)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ke:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,r=[],s=[],o=[],a=new L,c=new bt;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new L)}s[0]=new L,o[0]=new L;let h=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);l<=h&&(h=l,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),f<=h&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(tt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(tt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ao=class extends Un{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ke){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=h-this.aY;c=f*l-d*u+this.aX,h=f*u+d*l+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ca=class extends ao{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zh(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,h){r(o,a,h*(a-s),h*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,h,l,u){let f=(o-s)/h-(a-s)/(h+l)+(a-o)/l,d=(a-o)/l-(c-o)/(l+u)+(c-a)/u;f*=l,d*=l,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var ga=new L,ph=new Zh,mh=new Zh,gh=new Zh,cs=class extends Un{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new L){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let h,l;this.closed||a>0?h=r[(a-1)%s]:(ga.subVectors(r[0],r[1]).add(r[0]),h=ga);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?l=r[(a+2)%s]:(ga.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(l),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ph.initNonuniformCatmullRom(h.x,u.x,f.x,l.x,g,_,m),mh.initNonuniformCatmullRom(h.y,u.y,f.y,l.y,g,_,m),gh.initNonuniformCatmullRom(h.z,u.z,f.z,l.z,g,_,m)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(h.x,u.x,f.x,l.x,this.tension),mh.initCatmullRom(h.y,u.y,f.y,l.y,this.tension),gh.initCatmullRom(h.z,u.z,f.z,l.z,this.tension));return i.set(ph.calc(c),mh.calc(c),gh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ad(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function bg(n,e){let t=1-n;return t*t*e}function Sg(n,e){return 2*(1-n)*n*e}function Mg(n,e){return n*n*e}function Ys(n,e,t,i){return bg(n,e)+Sg(n,t)+Mg(n,i)}function Tg(n,e){let t=1-n;return t*t*t*e}function Eg(n,e){let t=1-n;return 3*t*t*n*e}function Ag(n,e){return 3*(1-n)*n*n*e}function wg(n,e){return n*n*n*e}function $s(n,e,t,i,r){return Tg(n,e)+Eg(n,t)+Ag(n,i)+wg(n,r)}var Ra=class extends Un{constructor(e=new ke,t=new ke,i=new ke,r=new ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ke){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set($s(e,r.x,s.x,o.x,a.x),$s(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pa=class extends Un{constructor(e=new L,t=new L,i=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set($s(e,r.x,s.x,o.x,a.x),$s(e,r.y,s.y,o.y,a.y),$s(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends Un{constructor(e=new ke,t=new ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ke){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends Un{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends Un{constructor(e=new ke,t=new ke,i=new ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ke){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ys(e,r.x,s.x,o.x),Ys(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends Un{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ys(e,r.x,s.x,o.x),Ys(e,r.y,s.y,o.y),Ys(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ke){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],h=r[o],l=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Ad(a,c.x,h.x,l.x,u.x),Ad(a,c.y,h.y,l.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ke().fromArray(r))}return this}},Cg=Object.freeze({__proto__:null,ArcCurve:Ca,CatmullRomCurve3:cs,CubicBezierCurve:Ra,CubicBezierCurve3:Pa,EllipseCurve:ao,LineCurve:Ia,LineCurve3:Da,QuadraticBezierCurve:La,QuadraticBezierCurve3:co,SplineCurve:Ua});var Ai=class n extends qt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),h=a+1,l=c+1,u=e/a,f=t/c,d=[],g=[],_=[],m=[];for(let p=0;p<l;p++){let S=p*f-o;for(let b=0;b<h;b++){let y=b*u-s;g.push(y,-S,0),_.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let b=S+h*p,y=S+h*(p+1),E=S+1+h*(p+1),A=S+1+h*p;d.push(b,y,A),d.push(y,E,A)}this.setIndex(d),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var lo=class n extends qt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,l=[],u=new L,f=new L,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let S=[],b=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let A=E/t;u.x=-e*Math.cos(r+A*s)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(r+A*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(A+y,1-b),S.push(h++)}l.push(S)}for(let p=0;p<i;p++)for(let S=0;S<t;S++){let b=l[p][S+1],y=l[p][S],E=l[p+1][S],A=l[p+1][S+1];(p!==0||o>0)&&d.push(b,y,A),(p!==i-1||c<Math.PI)&&d.push(y,E,A)}this.setIndex(d),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var dr=class n extends qt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],h=[],l=new L,u=new L,f=new L;for(let d=0;d<=i;d++)for(let g=0;g<=r;g++){let _=g/r*s,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),l.x=e*Math.cos(_),l.y=e*Math.sin(_),f.subVectors(u,l).normalize(),c.push(f.x,f.y,f.z),h.push(g/r),h.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=r;g++){let _=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,S=(r+1)*d+g;o.push(_,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ho=class n extends qt{constructor(e=new co(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,h=new ke,l=new L,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(d,2));function _(){for(let b=0;b<t;b++)m(b);m(s===!1?t:0),S(),p()}function m(b){l=e.getPointAt(b/t,l);let y=o.normals[b],E=o.binormals[b];for(let A=0;A<=r;A++){let R=A/r*Math.PI*2,U=Math.sin(R),T=-Math.cos(R);c.x=T*y.x+U*E.x,c.y=T*y.y+U*E.y,c.z=T*y.z+U*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=l.x+i*c.x,a.y=l.y+i*c.y,a.z=l.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let b=1;b<=t;b++)for(let y=1;y<=r;y++){let E=(r+1)*(b-1)+(y-1),A=(r+1)*b+(y-1),R=(r+1)*b+y,U=(r+1)*(b-1)+y;g.push(E,A,U),g.push(A,R,U)}}function S(){for(let b=0;b<=t;b++)for(let y=0;y<=r;y++)h.x=b/t,h.y=y/r,d.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Cg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ii=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var pr=class extends ti{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Xe(16777215),this.specular=new Xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Na=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fa=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _a(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Rg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var mr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Oa=class extends mr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yh,endingEnd:yh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case vh:s=e,a=2*t-i;break;case bh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case vh:o=e,c=2*i-t;break;case bh:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let h=(i-t)*.5,l=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-i),this._offsetPrev=s*l,this._offsetNext=o*l}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(r-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,S=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,b=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let E=0;E!==a;++E)s[E]=p*o[l+E]+S*o[h+E]+b*o[c+E]+y*o[u+E];return s}},ka=class extends mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=(i-t)/(r-t),u=1-l;for(let f=0;f!==a;++f)s[f]=o[h+f]*u+o[c+f]*l;return s}},Ba=class extends mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_a(t,this.TimeBufferType),this.values=_a(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_a(e.times,Array),values:_a(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zs:t=this.InterpolantFactoryMethodDiscrete;break;case Sa:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Rg(r))for(let a=0,c=r.length;a!==c;++a){let h=r[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===xa,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,h=e[a],l=e[a+1];if(h!==l&&(a!==1||h!==e[0]))if(r)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,h=0;h!==i;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Sa;var qi=class extends Sn{constructor(e,t,i){super(e,t,i)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Zs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}};za.prototype.ValueTypeName="color";var Va=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}};Va.prototype.ValueTypeName="number";var Ha=class extends mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),h=e*a;for(let l=h+a;h!==l;h+=4)Ei.slerpFlat(s,0,o,h-a,o,h,c);return s}},uo=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Sn{constructor(e,t,i){super(e,t,i)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Zs;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Sn{constructor(e,t,i,r){super(e,t,i,r)}};Ga.prototype.ValueTypeName="vector";var Wa=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(l){a++,s===!1&&r.onStart!==void 0&&r.onStart(l,o,a),s=!0},this.itemEnd=function(l){o++,r.onProgress!==void 0&&r.onProgress(l,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(l){r.onError!==void 0&&r.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],g=h[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bp=new Wa,Xa=class{constructor(e){this.manager=e!==void 0?e:bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$n=class extends gr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_h=new bt,wd=new L,Cd=new L,fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(wd),Cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cd),t.updateMatrixWorld(),_h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_h,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(_h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eh=class extends fo{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=ur*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},po=class extends gr{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Rd=new bt,Ws=new L,xh=new L,Ah=class extends fo{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ke(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ws.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ws),xh.copy(i.position),xh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(xh),i.updateMatrixWorld(),r.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Rd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rd,i.coordinateSystem,i.reversedDepth)}},mo=class extends gr{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Zn=class extends no{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,o=s+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wh=class extends fo{constructor(){super(new Zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wi=class extends gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new wh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qa=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Jh="\\[\\]\\.:\\/",Pg=new RegExp("["+Jh+"]","g"),jh="[^"+Jh+"]",Ig="[^"+Jh.replace("\\.","")+"]",Dg=/((?:WC+[\/:])*)/.source.replace("WC",jh),Lg=/(WCOD+)?/.source.replace("WCOD",Ig),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),Fg=new RegExp("^"+Dg+Lg+Ug+Ng+"$"),Og=["material","materials","bones","map"],Ch=class{constructor(e,t,i){let r=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pg,"")}static parseTrackName(e){let t=Fg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Og.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===h){h=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[r];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Ch;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x1=new Float32Array(1);var Pd=new bt,go=class{constructor(e,t,i=0,r=1/0){this.ray=new ns(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new is,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pd),this}intersectObject(e,t=!0,i=[]){return Rh(e,this,i,t),i.sort(Id),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Rh(e[r],this,i,t);return i.sort(Id),i}};function Id(n,e){return n.distance-e.distance}function Rh(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Rh(s[o],e,t,!0)}}function Kh(n,e,t,i){let r=kg(i);switch(t){case Bh:return n*e;case Vh:return n*e/r.components*r.byteLength;case lc:return n*e/r.components*r.byteLength;case Hh:return n*e*2/r.components*r.byteLength;case hc:return n*e*2/r.components*r.byteLength;case zh:return n*e*3/r.components*r.byteLength;case Nn:return n*e*4/r.components*r.byteLength;case uc:return n*e*4/r.components*r.byteLength;case vo:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case So:case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dc:case mc:return Math.max(n,16)*Math.max(e,8)/4;case fc:case pc:return Math.max(n,8)*Math.max(e,8)/2;case gc:case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Lc:case Uc:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Fc:case Oc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kc:case Bc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kg(n){switch(n){case Jn:case Nh:return{byteLength:1,components:1};case ls:case Fh:case hs:return{byteLength:2,components:1};case ac:case cc:return{byteLength:2,components:4};case Zi:case oc:case oi:return{byteLength:4,components:1};case Oh:case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xp(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function qg(n){let e=new WeakMap;function t(a,c){let h=a.array,l=a.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,l),a.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,h){let l=c.array,u=c.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,l);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];n.bufferSubData(h,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:r,remove:s,update:o}}var Yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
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
#endif`,Zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qg=`#ifdef USE_AOMAP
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
#endif`,e_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t_=`#ifdef USE_BATCHING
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
#endif`,n_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o_=`#ifdef USE_IRIDESCENCE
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
#endif`,a_=`#ifdef USE_BUMPMAP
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
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,g_=`#define PI 3.141592653589793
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
} // validated`,__=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x_=`vec3 transformedNormal = objectNormal;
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
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M_="gl_FragColor = linearToOutputTexel( gl_FragColor );",T_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U_=`#ifdef USE_GRADIENTMAP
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
}`,N_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k_=`uniform bool receiveShadow;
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
#endif`,B_=`#ifdef USE_ENVMAP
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
#endif`,z_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W_=`PhysicalMaterial material;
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
#endif`,X_=`struct PhysicalMaterial {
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
}`,q_=`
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
#endif`,Y_=`#if defined( RE_IndirectDiffuse )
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
#endif`,$_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ox=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ax=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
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
#endif`,lx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mx=`#ifdef USE_NORMALMAP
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
#endif`,gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ex=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ix=`float getShadowMask() {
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
}`,Dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lx=`#ifdef USE_SKINNING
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
#endif`,Ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Fx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ox=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yx=`uniform sampler2D t2D;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`#include <common>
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
}`,Qx=`#if DEPTH_PACKING == 3200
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
}`,ey=`#define DISTANCE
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
}`,ty=`#define DISTANCE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ry=`uniform float scale;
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
}`,sy=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ay=`uniform vec3 diffuse;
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
}`,cy=`#define LAMBERT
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
}`,ly=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,uy=`#define MATCAP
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
}`,fy=`#define NORMAL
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
}`,dy=`#define NORMAL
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
}`,py=`#define PHONG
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
}`,my=`#define PHONG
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
}`,gy=`#define STANDARD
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
}`,_y=`#define STANDARD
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
}`,xy=`#define TOON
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
}`,yy=`#define TOON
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
}`,vy=`uniform float size;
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
}`,by=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,My=`uniform vec3 color;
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
}`,Ty=`uniform float rotation;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Yg,alphahash_pars_fragment:$g,alphamap_fragment:Zg,alphamap_pars_fragment:Jg,alphatest_fragment:jg,alphatest_pars_fragment:Kg,aomap_fragment:Qg,aomap_pars_fragment:e_,batching_pars_vertex:t_,batching_vertex:n_,begin_vertex:i_,beginnormal_vertex:r_,bsdfs:s_,iridescence_fragment:o_,bumpmap_pars_fragment:a_,clipping_planes_fragment:c_,clipping_planes_pars_fragment:l_,clipping_planes_pars_vertex:h_,clipping_planes_vertex:u_,color_fragment:f_,color_pars_fragment:d_,color_pars_vertex:p_,color_vertex:m_,common:g_,cube_uv_reflection_fragment:__,defaultnormal_vertex:x_,displacementmap_pars_vertex:y_,displacementmap_vertex:v_,emissivemap_fragment:b_,emissivemap_pars_fragment:S_,colorspace_fragment:M_,colorspace_pars_fragment:T_,envmap_fragment:E_,envmap_common_pars_fragment:A_,envmap_pars_fragment:w_,envmap_pars_vertex:C_,envmap_physical_pars_fragment:B_,envmap_vertex:R_,fog_vertex:P_,fog_pars_vertex:I_,fog_fragment:D_,fog_pars_fragment:L_,gradientmap_pars_fragment:U_,lightmap_pars_fragment:N_,lights_lambert_fragment:F_,lights_lambert_pars_fragment:O_,lights_pars_begin:k_,lights_toon_fragment:z_,lights_toon_pars_fragment:V_,lights_phong_fragment:H_,lights_phong_pars_fragment:G_,lights_physical_fragment:W_,lights_physical_pars_fragment:X_,lights_fragment_begin:q_,lights_fragment_maps:Y_,lights_fragment_end:$_,logdepthbuf_fragment:Z_,logdepthbuf_pars_fragment:J_,logdepthbuf_pars_vertex:j_,logdepthbuf_vertex:K_,map_fragment:Q_,map_pars_fragment:ex,map_particle_fragment:tx,map_particle_pars_fragment:nx,metalnessmap_fragment:ix,metalnessmap_pars_fragment:rx,morphinstance_vertex:sx,morphcolor_vertex:ox,morphnormal_vertex:ax,morphtarget_pars_vertex:cx,morphtarget_vertex:lx,normal_fragment_begin:hx,normal_fragment_maps:ux,normal_pars_fragment:fx,normal_pars_vertex:dx,normal_vertex:px,normalmap_pars_fragment:mx,clearcoat_normal_fragment_begin:gx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:xx,iridescence_pars_fragment:yx,opaque_fragment:vx,packing:bx,premultiplied_alpha_fragment:Sx,project_vertex:Mx,dithering_fragment:Tx,dithering_pars_fragment:Ex,roughnessmap_fragment:Ax,roughnessmap_pars_fragment:wx,shadowmap_pars_fragment:Cx,shadowmap_pars_vertex:Rx,shadowmap_vertex:Px,shadowmask_pars_fragment:Ix,skinbase_vertex:Dx,skinning_pars_vertex:Lx,skinning_vertex:Ux,skinnormal_vertex:Nx,specularmap_fragment:Fx,specularmap_pars_fragment:Ox,tonemapping_fragment:kx,tonemapping_pars_fragment:Bx,transmission_fragment:zx,transmission_pars_fragment:Vx,uv_pars_fragment:Hx,uv_pars_vertex:Gx,uv_vertex:Wx,worldpos_vertex:Xx,background_vert:qx,background_frag:Yx,backgroundCube_vert:$x,backgroundCube_frag:Zx,cube_vert:Jx,cube_frag:jx,depth_vert:Kx,depth_frag:Qx,distanceRGBA_vert:ey,distanceRGBA_frag:ty,equirect_vert:ny,equirect_frag:iy,linedashed_vert:ry,linedashed_frag:sy,meshbasic_vert:oy,meshbasic_frag:ay,meshlambert_vert:cy,meshlambert_frag:ly,meshmatcap_vert:hy,meshmatcap_frag:uy,meshnormal_vert:fy,meshnormal_frag:dy,meshphong_vert:py,meshphong_frag:my,meshphysical_vert:gy,meshphysical_frag:_y,meshtoon_vert:xy,meshtoon_frag:yy,points_vert:vy,points_frag:by,shadow_vert:Sy,shadow_frag:My,sprite_vert:Ty,sprite_frag:Ey},ve={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ai={basic:{uniforms:jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:jt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:jt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:jt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:jt([ve.points,ve.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:jt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:jt([ve.common,ve.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:jt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:jt([ve.sprite,ve.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:jt([ve.common,ve.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:jt([ve.lights,ve.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};ai.physical={uniforms:jt([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Vc={r:0,b:0,g:0},vr=new Dn,Ay=new bt;function wy(n,e,t,i,r,s,o){let a=new Xe(0),c=s===!0?0:1,h,l,u=null,f=0,d=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1,E=g(b);E===null?p(a,c):E&&E.isColor&&(p(E,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){let E=g(y);E&&(E.isCubeTexture||E.mapping===xo)?(l===void 0&&(l=new mt(new Ln(1,1,1),new bn({name:"BackgroundCubeMaterial",uniforms:yr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),vr.copy(y.backgroundRotation),vr.x*=-1,vr.y*=-1,vr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),l.material.uniforms.envMap.value=E,l.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(vr)),l.material.toneMapped=at.getTransfer(E.colorSpace)!==dt,(u!==E||f!==E.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new mt(new Ai(2,2),new bn({name:"BackgroundMaterial",uniforms:yr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=at.getTransfer(E.colorSpace)!==dt,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function p(b,y){b.getRGB(Vc,$h(n)),i.buffers.color.setClear(Vc.r,Vc.g,Vc.b,y,o)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:_,addToRenderList:m,dispose:S}}function Cy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(x,w,N,H,W){let I=!1,D=u(H,N,w);s!==D&&(s=D,h(s.object)),I=d(x,H,N,W),I&&g(x,H,N,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,y(x,w,N,H),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return n.createVertexArray()}function h(x){return n.bindVertexArray(x)}function l(x){return n.deleteVertexArray(x)}function u(x,w,N){let H=N.wireframe===!0,W=i[x.id];W===void 0&&(W={},i[x.id]=W);let I=W[w.id];I===void 0&&(I={},W[w.id]=I);let D=I[H];return D===void 0&&(D=f(c()),I[H]=D),D}function f(x){let w=[],N=[],H=[];for(let W=0;W<t;W++)w[W]=0,N[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:N,attributeDivisors:H,object:x,attributes:{},index:null}}function d(x,w,N,H){let W=s.attributes,I=w.attributes,D=0,V=N.getAttributes();for(let O in V)if(V[O].location>=0){let re=W[O],_e=I[O];if(_e===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(_e=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(_e=x.instanceColor)),re===void 0||re.attribute!==_e||_e&&re.data!==_e.data)return!0;D++}return s.attributesNum!==D||s.index!==H}function g(x,w,N,H){let W={},I=w.attributes,D=0,V=N.getAttributes();for(let O in V)if(V[O].location>=0){let re=I[O];re===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(re=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(re=x.instanceColor));let _e={};_e.attribute=re,re&&re.data&&(_e.data=re.data),W[O]=_e,D++}s.attributes=W,s.attributesNum=D,s.index=H}function _(){let x=s.newAttributes;for(let w=0,N=x.length;w<N;w++)x[w]=0}function m(x){p(x,0)}function p(x,w){let N=s.newAttributes,H=s.enabledAttributes,W=s.attributeDivisors;N[x]=1,H[x]===0&&(n.enableVertexAttribArray(x),H[x]=1),W[x]!==w&&(n.vertexAttribDivisor(x,w),W[x]=w)}function S(){let x=s.newAttributes,w=s.enabledAttributes;for(let N=0,H=w.length;N<H;N++)w[N]!==x[N]&&(n.disableVertexAttribArray(N),w[N]=0)}function b(x,w,N,H,W,I,D){D===!0?n.vertexAttribIPointer(x,w,N,W,I):n.vertexAttribPointer(x,w,N,H,W,I)}function y(x,w,N,H){_();let W=H.attributes,I=N.getAttributes(),D=w.defaultAttributeValues;for(let V in I){let O=I[V];if(O.location>=0){let Q=W[V];if(Q===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){let re=Q.normalized,_e=Q.itemSize,q=e.get(Q);if(q===void 0)continue;let K=q.buffer,ce=q.type,Te=q.bytesPerElement,X=ce===n.INT||ce===n.UNSIGNED_INT||Q.gpuType===oc;if(Q.isInterleavedBufferAttribute){let J=Q.data,te=J.stride,ye=Q.offset;if(J.isInstancedInterleavedBuffer){for(let ie=0;ie<O.locationSize;ie++)p(O.location+ie,J.meshPerAttribute);x.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ie=0;ie<O.locationSize;ie++)m(O.location+ie);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ie=0;ie<O.locationSize;ie++)b(O.location+ie,_e/O.locationSize,ce,re,te*Te,(ye+_e/O.locationSize*ie)*Te,X)}else{if(Q.isInstancedBufferAttribute){for(let J=0;J<O.locationSize;J++)p(O.location+J,Q.meshPerAttribute);x.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let J=0;J<O.locationSize;J++)m(O.location+J);n.bindBuffer(n.ARRAY_BUFFER,K);for(let J=0;J<O.locationSize;J++)b(O.location+J,_e/O.locationSize,ce,re,_e*Te,_e/O.locationSize*J*Te,X)}}else if(D!==void 0){let re=D[V];if(re!==void 0)switch(re.length){case 2:n.vertexAttrib2fv(O.location,re);break;case 3:n.vertexAttrib3fv(O.location,re);break;case 4:n.vertexAttrib4fv(O.location,re);break;default:n.vertexAttrib1fv(O.location,re)}}}}S()}function E(){U();for(let x in i){let w=i[x];for(let N in w){let H=w[N];for(let W in H)l(H[W].object),delete H[W];delete w[N]}delete i[x]}}function A(x){if(i[x.id]===void 0)return;let w=i[x.id];for(let N in w){let H=w[N];for(let W in H)l(H[W].object),delete H[W];delete w[N]}delete i[x.id]}function R(x){for(let w in i){let N=i[w];if(N[x.id]===void 0)continue;let H=N[x.id];for(let W in H)l(H[W].object),delete H[W];delete N[x.id]}}function U(){T(),o=!0,s!==r&&(s=r,h(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Ry(n,e,t){let i;function r(h){i=h}function s(h,l){n.drawArrays(i,h,l),t.update(l,i,1)}function o(h,l,u){u!==0&&(n.drawArraysInstanced(i,h,l,u),t.update(l,i,u))}function a(h,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,l,0,u);let d=0;for(let g=0;g<u;g++)d+=l[g];t.update(d,i,1)}function c(h,l,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h.length;g++)o(h[g],l[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,l,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=l[_]*f[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Py(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Nn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let U=R===hs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Jn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==oi&&!U)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:E,maxSamples:A}}function Iy(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Pn,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||r;return r=f,i=u.length,d},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=l(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?l(null):h();else{let S=s?0:i,b=S*4,y=p.clippingState||null;c.value=y,y=l(g,f,b,d);for(let E=0;E!==b;++E)y[E]=t[E];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=d+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=d;b!==_;++b,y+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Dy(n){let e=new WeakMap;function t(o,a){return a===ic?o.mapping=_r:a===rc&&(o.mapping=xr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ic||a===rc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new wa(c.height);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",r),t(h.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ms=4,Sp=[.125,.215,.35,.446,.526,.582],Mr=20,Qh=new Zn,Mp=new Xe,eu=null,tu=0,nu=0,iu=!1,Sr=(1+Math.sqrt(5))/2,ps=1/Sr,Tp=[new L(-Sr,ps,0),new L(Sr,ps,0),new L(-ps,0,Sr),new L(ps,0,Sr),new L(0,Sr,-ps),new L(0,Sr,ps),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Ly=new L,Wc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Ly}=s;eu=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ap(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(eu,tu,nu),this._renderer.xr.enabled=iu,e.scissorTest=!1,Hc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),eu=this._renderer.getRenderTarget(),tu=this._renderer.getActiveCubeFace(),nu=this._renderer.getActiveMipmapLevel(),iu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:hs,format:Nn,colorSpace:hr,depthBuffer:!1},r=Ep(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ep(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uy(s)),this._blurMaterial=Ny(s,e,t)}return r}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Qh)}_sceneToCubeUV(e,t,i,r,s){let c=new Vt(90,1,t,i),h=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Mp),u.toneMapping=Ri,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let _=new Xt({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),m=new mt(new Ln,_),p=!1,S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,p=!0):(_.color.copy(Mp),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(c.up.set(0,h[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+l[b],s.y,s.z)):y===1?(c.up.set(0,0,h[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+l[b],s.z)):(c.up.set(0,h[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+l[b]));let E=this._cubeSize;Hc(r,y*E,b>2?E:0,E,E),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=S}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===_r||e.mapping===xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=wp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ap());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Hc(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Qh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Tp[(r-s-1)%Tp.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new mt(this._lodPlanes[r],h),f=h.uniforms,d=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Mr-1),_=s/g,m=isFinite(s)?1+Math.floor(l*_):Mr;m>Mr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mr}`);let p=[],S=0;for(let R=0;R<Mr;++R){let U=R/_,T=Math.exp(-U*U/2);p.push(T),R===0?S+=T:R<m&&(S+=2*T)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let y=this._sizeLods[r],E=3*y*(r>b-ms?r-b+ms:0),A=4*(this._cubeSize-y);Hc(t,E,A,3*y,2*y),c.setRenderTarget(t),c.render(u,Qh)}};function Uy(n){let e=[],t=[],i=[],r=n,s=n-ms+1+Sp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-ms?c=Sp[o-n+ms-1]:o===0&&(c=0),i.push(c);let h=1/(a-2),l=-h,u=1+h,f=[l,l,u,l,u,u,l,l,u,u,l,u],d=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*d),b=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let A=0;A<d;A++){let R=A%3*2/3-1,U=A>2?0:-1,T=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];S.set(T,_*g*A),b.set(f,m*g*A);let x=[A,A,A,A,A,A];y.set(x,p*g*A)}let E=new qt;E.setAttribute("position",new Wt(S,_)),E.setAttribute("uv",new Wt(b,m)),E.setAttribute("faceIndex",new Wt(y,p)),e.push(E),r>ms&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Ep(n,e,t){let i=new ei(n,e,t);return i.texture.mapping=xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hc(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ny(n,e,t){let i=new Float32Array(Mr),r=new L(0,1,0);return new bn({name:"SphericalGaussianBlur",defines:{n:Mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:du(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Ap(){return new bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:du(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function wp(){return new bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:du(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function du(){return`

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
	`}function Fy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,h=c===ic||c===rc,l=c===_r||c===xr;if(h||l){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Wc(n)),u=h?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return h&&d&&d.height>0||l&&d&&r(d)?(t===null&&(t=new Wc(n)),u=h?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function s(a){let c=a.target;c.removeEventListener("dispose",s);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Oy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&es("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function ky(n,e,t,i){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function h(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let S=d.array;_=d.version;for(let b=0,y=S.length;b<y;b+=3){let E=S[b+0],A=S[b+1],R=S[b+2];f.push(E,A,A,R,R,E)}}else if(g!==void 0){let S=g.array;_=g.version;for(let b=0,y=S.length/3-1;b<y;b+=3){let E=b+0,A=b+1,R=b+2;f.push(E,A,A,R,R,E)}}else return;let m=new(Yh(f)?to:eo)(f,1);m.version=_;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function l(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function By(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,s,f*o),t.update(d,i,1)}function h(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,s,f*o,g),t.update(d,i,g))}function l(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(f,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)h(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,s,f,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*_[S];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function zy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Vy(n,e,t){let i=new WeakMap,r=new ft;function s(o,a,c){let h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0,f=i.get(a);if(f===void 0||f.count!==u){let T=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;d===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*E*4*u),R=new Qs(A,y,E,u);R.type=oi,R.needsUpdate=!0;let U=b*4;for(let x=0;x<u;x++){let w=m[x],N=p[x],H=S[x],W=y*E*4*x;for(let I=0;I<w.count;I++){let D=I*U;d===!0&&(r.fromBufferAttribute(w,I),A[W+D+0]=r.x,A[W+D+1]=r.y,A[W+D+2]=r.z,A[W+D+3]=0),g===!0&&(r.fromBufferAttribute(N,I),A[W+D+4]=r.x,A[W+D+5]=r.y,A[W+D+6]=r.z,A[W+D+7]=0),_===!0&&(r.fromBufferAttribute(H,I),A[W+D+8]=r.x,A[W+D+9]=r.y,A[W+D+10]=r.z,A[W+D+11]=H.itemSize===4?r.w:1)}}f={count:u,texture:R,size:new ke(y,E)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<h.length;_++)d+=h[_];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Hy(n,e,t,i){let r=new WeakMap;function s(c){let h=i.render.frame,l=c.geometry,u=e.get(c,l);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}var qp=new pn,Cp=new so(1,1),Yp=new Qs,$p=new Ea,Zp=new io,Rp=[],Pp=[],Ip=new Float32Array(16),Dp=new Float32Array(9),Lp=new Float32Array(4);function xs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Rp[r];if(s===void 0&&(s=new Float32Array(r),Rp[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xc(n,e){let t=Pp[e];t===void 0&&(t=new Int32Array(e),Pp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Gy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),kt(t,e)}}function Xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),kt(t,e)}}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),kt(t,e)}}function Yy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,i))return;Lp.set(i),n.uniformMatrix2fv(this.addr,!1,Lp),kt(t,i)}}function $y(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,i))return;Dp.set(i),n.uniformMatrix3fv(this.addr,!1,Dp),kt(t,i)}}function Zy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,i))return;Ip.set(i),n.uniformMatrix4fv(this.addr,!1,Ip),kt(t,i)}}function Jy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),kt(t,e)}}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),kt(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),kt(t,e)}}function ev(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),kt(t,e)}}function nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),kt(t,e)}}function iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),kt(t,e)}}function rv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Cp.compareFunction=Gh,s=Cp):s=qp,t.setTexture2D(e||s,r)}function sv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||$p,r)}function ov(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Zp,r)}function av(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Yp,r)}function cv(n){switch(n){case 5126:return Gy;case 35664:return Wy;case 35665:return Xy;case 35666:return qy;case 35674:return Yy;case 35675:return $y;case 35676:return Zy;case 5124:case 35670:return Jy;case 35667:case 35671:return jy;case 35668:case 35672:return Ky;case 35669:case 35673:return Qy;case 5125:return ev;case 36294:return tv;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return av}}function lv(n,e){n.uniform1fv(this.addr,e)}function hv(n,e){let t=xs(e,this.size,2);n.uniform2fv(this.addr,t)}function uv(n,e){let t=xs(e,this.size,3);n.uniform3fv(this.addr,t)}function fv(n,e){let t=xs(e,this.size,4);n.uniform4fv(this.addr,t)}function dv(n,e){let t=xs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function pv(n,e){let t=xs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function mv(n,e){let t=xs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function gv(n,e){n.uniform1iv(this.addr,e)}function _v(n,e){n.uniform2iv(this.addr,e)}function xv(n,e){n.uniform3iv(this.addr,e)}function yv(n,e){n.uniform4iv(this.addr,e)}function vv(n,e){n.uniform1uiv(this.addr,e)}function bv(n,e){n.uniform2uiv(this.addr,e)}function Sv(n,e){n.uniform3uiv(this.addr,e)}function Mv(n,e){n.uniform4uiv(this.addr,e)}function Tv(n,e,t){let i=this.cache,r=e.length,s=Xc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||qp,s[o])}function Ev(n,e,t){let i=this.cache,r=e.length,s=Xc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||$p,s[o])}function Av(n,e,t){let i=this.cache,r=e.length,s=Xc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Zp,s[o])}function wv(n,e,t){let i=this.cache,r=e.length,s=Xc(t,r);Ot(i,s)||(n.uniform1iv(this.addr,s),kt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Yp,s[o])}function Cv(n){switch(n){case 5126:return lv;case 35664:return hv;case 35665:return uv;case 35666:return fv;case 35674:return dv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return _v;case 35668:case 35672:return xv;case 35669:case 35673:return yv;case 5125:return vv;case 36294:return bv;case 36295:return Sv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Tv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return wv}}var su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=cv(t.type)}},ou=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cv(t.type)}},au=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},ru=/(\w+)(\])?(\[|\.)?/g;function Up(n,e){n.seq.push(e),n.map[e.id]=e}function Rv(n,e,t){let i=n.name,r=i.length;for(ru.lastIndex=0;;){let s=ru.exec(i),o=ru.lastIndex,a=s[1],c=s[2]==="]",h=s[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===r){Up(t,h===void 0?new su(a,n,e):new ou(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new au(a),Up(t,u)),t=u}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Rv(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Np(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Pv=37297,Iv=0;function Dv(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Fp=new Ze;function Lv(n){at._getMatrix(Fp,at.workingColorSpace,n);let e=`mat3( ${Fp.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case Js:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Op(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Dv(n.getShaderSource(e),a)}else return s}function Uv(n,e){let t=Lv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Nv(n,e){let t;switch(e){case ep:t="Linear";break;case tp:t="Reinhard";break;case np:t="Cineon";break;case nc:t="ACESFilmic";break;case rp:t="AgX";break;case sp:t="Neutral";break;case ip:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gc=new L;function Fv(){at.getLuminanceCoefficients(Gc);let n=Gc.x.toFixed(4),e=Gc.y.toFixed(4),t=Gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ov(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function kv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Bv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function To(n){return n!==""}function kp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(n){return n.replace(zv,Hv)}var Vv=new Map;function Hv(n,e){let t=je[e];if(t===void 0){let i=Vv.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return cu(t)}var Gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zp(n){return n.replace(Gv,Wv)}function Wv(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Vp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Xv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ih?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ya?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function qv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _r:case xr:e="ENVMAP_TYPE_CUBE";break;case xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case xr:e="ENVMAP_MODE_REFRACTION";break}return e}function $v(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case tc:e="ENVMAP_BLENDING_MULTIPLY";break;case Kd:e="ENVMAP_BLENDING_MIX";break;case Qd:e="ENVMAP_BLENDING_ADD";break}return e}function Zv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Jv(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Xv(t),h=qv(t),l=Yv(t),u=$v(t),f=Zv(t),d=Ov(t),g=kv(s),_=r.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(To).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(To).join(`
`),p.length>0&&(p+=`
`)):(m=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),p=[Vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?je.tonemapping_pars_fragment:"",t.toneMapping!==Ri?Nv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Uv("linearToOutputTexel",t.outputColorSpace),Fv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(To).join(`
`)),o=cu(o),o=kp(o,t),o=Bp(o,t),a=cu(a),a=kp(a,t),a=Bp(a,t),o=zp(o),a=zp(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=S+m+o,y=S+p+a,E=Np(r,r.VERTEX_SHADER,b),A=Np(r,r.FRAGMENT_SHADER,y);r.attachShader(_,E),r.attachShader(_,A),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(w){if(n.debug.checkShaderErrors){let N=r.getProgramInfoLog(_)||"",H=r.getShaderInfoLog(E)||"",W=r.getShaderInfoLog(A)||"",I=N.trim(),D=H.trim(),V=W.trim(),O=!0,Q=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,E,A);else{let re=Op(r,E,"vertex"),_e=Op(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+re+`
`+_e)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(D===""||V==="")&&(Q=!1);Q&&(w.diagnostics={runnable:O,programLog:I,vertexShader:{log:D,prefix:m},fragmentShader:{log:V,prefix:p}})}r.deleteShader(E),r.deleteShader(A),U=new gs(r,_),T=Bv(r,_)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(_,Pv)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Iv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=A,this}var jv=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new hu(e),t.set(e,i)),i}},hu=class{constructor(e){this.id=jv++,this.code=e,this.usedTimes=0}};function Kv(n,e,t,i,r,s,o){let a=new is,c=new lu,h=new Set,l=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return h.add(T),T===0?"uv":`uv${T}`}function m(T,x,w,N,H){let W=N.fog,I=H.geometry,D=T.isMeshStandardMaterial?N.environment:null,V=(T.isMeshStandardMaterial?t:e).get(T.envMap||D),O=V&&V.mapping===xo?V.image.height:null,Q=g[T.type];T.precision!==null&&(d=r.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let re=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,_e=re!==void 0?re.length:0,q=0;I.morphAttributes.position!==void 0&&(q=1),I.morphAttributes.normal!==void 0&&(q=2),I.morphAttributes.color!==void 0&&(q=3);let K,ce,Te,X;if(Q){let ut=ai[Q];K=ut.vertexShader,ce=ut.fragmentShader}else K=T.vertexShader,ce=T.fragmentShader,c.update(T),Te=c.getVertexShaderID(T),X=c.getFragmentShaderID(T);let J=n.getRenderTarget(),te=n.state.buffers.depth.getReversed(),ye=H.isInstancedMesh===!0,ie=H.isBatchedMesh===!0,xe=!!T.map,_t=!!T.matcap,P=!!V,Qe=!!T.aoMap,Ce=!!T.lightMap,Ae=!!T.bumpMap,pe=!!T.normalMap,ct=!!T.displacementMap,we=!!T.emissiveMap,Ye=!!T.metalnessMap,Ct=!!T.roughnessMap,Tt=T.anisotropy>0,C=T.clearcoat>0,v=T.dispersion>0,G=T.iridescence>0,j=T.sheen>0,se=T.transmission>0,Z=Tt&&!!T.anisotropyMap,Oe=C&&!!T.clearcoatMap,de=C&&!!T.clearcoatNormalMap,Ue=C&&!!T.clearcoatRoughnessMap,Ne=G&&!!T.iridescenceMap,ue=G&&!!T.iridescenceThicknessMap,Me=j&&!!T.sheenColorMap,He=j&&!!T.sheenRoughnessMap,Fe=!!T.specularMap,be=!!T.specularColorMap,Je=!!T.specularIntensityMap,F=se&&!!T.transmissionMap,fe=se&&!!T.thicknessMap,me=!!T.gradientMap,Re=!!T.alphaMap,le=T.alphaTest>0,ee=!!T.alphaHash,De=!!T.extensions,$e=Ri;T.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&($e=n.toneMapping);let xt={shaderID:Q,shaderType:T.type,shaderName:T.name,vertexShader:K,fragmentShader:ce,defines:T.defines,customVertexShaderID:Te,customFragmentShaderID:X,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:ie,batchingColor:ie&&H._colorsTexture!==null,instancing:ye,instancingColor:ye&&H.instanceColor!==null,instancingMorph:ye&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?n.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:hr,alphaToCoverage:!!T.alphaToCoverage,map:xe,matcap:_t,envMap:P,envMapMode:P&&V.mapping,envMapCubeUVHeight:O,aoMap:Qe,lightMap:Ce,bumpMap:Ae,normalMap:pe,displacementMap:f&&ct,emissiveMap:we,normalMapObjectSpace:pe&&T.normalMapType===lp,normalMapTangentSpace:pe&&T.normalMapType===zc,metalnessMap:Ye,roughnessMap:Ct,anisotropy:Tt,anisotropyMap:Z,clearcoat:C,clearcoatMap:Oe,clearcoatNormalMap:de,clearcoatRoughnessMap:Ue,dispersion:v,iridescence:G,iridescenceMap:Ne,iridescenceThicknessMap:ue,sheen:j,sheenColorMap:Me,sheenRoughnessMap:He,specularMap:Fe,specularColorMap:be,specularIntensityMap:Je,transmission:se,transmissionMap:F,thicknessMap:fe,gradientMap:me,opaque:T.transparent===!1&&T.blending===cr&&T.alphaToCoverage===!1,alphaMap:Re,alphaTest:le,alphaHash:ee,combine:T.combine,mapUv:xe&&_(T.map.channel),aoMapUv:Qe&&_(T.aoMap.channel),lightMapUv:Ce&&_(T.lightMap.channel),bumpMapUv:Ae&&_(T.bumpMap.channel),normalMapUv:pe&&_(T.normalMap.channel),displacementMapUv:ct&&_(T.displacementMap.channel),emissiveMapUv:we&&_(T.emissiveMap.channel),metalnessMapUv:Ye&&_(T.metalnessMap.channel),roughnessMapUv:Ct&&_(T.roughnessMap.channel),anisotropyMapUv:Z&&_(T.anisotropyMap.channel),clearcoatMapUv:Oe&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:de&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ne&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:He&&_(T.sheenRoughnessMap.channel),specularMapUv:Fe&&_(T.specularMap.channel),specularColorMapUv:be&&_(T.specularColorMap.channel),specularIntensityMapUv:Je&&_(T.specularIntensityMap.channel),transmissionMapUv:F&&_(T.transmissionMap.channel),thicknessMapUv:fe&&_(T.thicknessMap.channel),alphaMapUv:Re&&_(T.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(pe||Tt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!I.attributes.uv&&(xe||Re),fog:!!W,useFog:T.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:te,skinning:H.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:q,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:xe&&T.map.isVideoTexture===!0&&at.getTransfer(T.map.colorSpace)===dt,decodeVideoTextureEmissive:we&&T.emissiveMap.isVideoTexture===!0&&at.getTransfer(T.emissiveMap.colorSpace)===dt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===si,flipSided:T.side===ln,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:De&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&T.extensions.multiDraw===!0||ie)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return xt.vertexUv1s=h.has(1),xt.vertexUv2s=h.has(2),xt.vertexUv3s=h.has(3),h.clear(),xt}function p(T){let x=[];if(T.shaderID?x.push(T.shaderID):(x.push(T.customVertexShaderID),x.push(T.customFragmentShaderID)),T.defines!==void 0)for(let w in T.defines)x.push(w),x.push(T.defines[w]);return T.isRawShaderMaterial===!1&&(S(x,T),b(x,T),x.push(n.outputColorSpace)),x.push(T.customProgramCacheKey),x.join()}function S(T,x){T.push(x.precision),T.push(x.outputColorSpace),T.push(x.envMapMode),T.push(x.envMapCubeUVHeight),T.push(x.mapUv),T.push(x.alphaMapUv),T.push(x.lightMapUv),T.push(x.aoMapUv),T.push(x.bumpMapUv),T.push(x.normalMapUv),T.push(x.displacementMapUv),T.push(x.emissiveMapUv),T.push(x.metalnessMapUv),T.push(x.roughnessMapUv),T.push(x.anisotropyMapUv),T.push(x.clearcoatMapUv),T.push(x.clearcoatNormalMapUv),T.push(x.clearcoatRoughnessMapUv),T.push(x.iridescenceMapUv),T.push(x.iridescenceThicknessMapUv),T.push(x.sheenColorMapUv),T.push(x.sheenRoughnessMapUv),T.push(x.specularMapUv),T.push(x.specularColorMapUv),T.push(x.specularIntensityMapUv),T.push(x.transmissionMapUv),T.push(x.thicknessMapUv),T.push(x.combine),T.push(x.fogExp2),T.push(x.sizeAttenuation),T.push(x.morphTargetsCount),T.push(x.morphAttributeCount),T.push(x.numDirLights),T.push(x.numPointLights),T.push(x.numSpotLights),T.push(x.numSpotLightMaps),T.push(x.numHemiLights),T.push(x.numRectAreaLights),T.push(x.numDirLightShadows),T.push(x.numPointLightShadows),T.push(x.numSpotLightShadows),T.push(x.numSpotLightShadowsWithMaps),T.push(x.numLightProbes),T.push(x.shadowMapType),T.push(x.toneMapping),T.push(x.numClippingPlanes),T.push(x.numClipIntersection),T.push(x.depthPacking)}function b(T,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),x.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){let x=g[T.type],w;if(x){let N=ai[x];w=vp.clone(N.uniforms)}else w=T.uniforms;return w}function E(T,x){let w;for(let N=0,H=l.length;N<H;N++){let W=l[N];if(W.cacheKey===x){w=W,++w.usedTimes;break}}return w===void 0&&(w=new Jv(n,x,T,s),l.push(w)),w}function A(T){if(--T.usedTimes===0){let x=l.indexOf(T);l[x]=l[l.length-1],l.pop(),T.destroy()}}function R(T){c.remove(T)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:A,releaseShaderCache:R,programs:l,dispose:U}}function Qv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function eb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Hp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Gp(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,f,d,g,_,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function h(u,f){t.length>1&&t.sort(u||eb),i.length>1&&i.sort(f||Hp),r.length>1&&r.sort(f||Hp)}function l(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:l,sort:h}}function tb(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Gp,n.set(i,[o])):r>=s.length?(o=new Gp,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function nb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Xe};break;case"SpotLight":t={position:new L,direction:new L,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function ib(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var rb=0;function sb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ob(n){let e=new nb,t=ib(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let r=new L,s=new bt,o=new bt;function a(h){let l=0,u=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,S=0,b=0,y=0,E=0,A=0,R=0;h.sort(sb);for(let T=0,x=h.length;T<x;T++){let w=h[T],N=w.color,H=w.intensity,W=w.distance,I=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)l+=N.r*H,u+=N.g*H,f+=N.b*H;else if(w.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(w.sh.coefficients[D],H);R++}else if(w.isDirectionalLight){let D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let V=w.shadow,O=t.get(w);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=I,i.directionalShadowMatrix[d]=w.shadow.matrix,S++}i.directional[d]=D,d++}else if(w.isSpotLight){let D=e.get(w);D.position.setFromMatrixPosition(w.matrixWorld),D.color.copy(N).multiplyScalar(H),D.distance=W,D.coneCos=Math.cos(w.angle),D.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),D.decay=w.decay,i.spot[_]=D;let V=w.shadow;if(w.map&&(i.spotLightMap[E]=w.map,E++,V.updateMatrices(w),w.castShadow&&A++),i.spotLightMatrix[_]=V.matrix,w.castShadow){let O=t.get(w);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,i.spotShadow[_]=O,i.spotShadowMap[_]=I,y++}_++}else if(w.isRectAreaLight){let D=e.get(w);D.color.copy(N).multiplyScalar(H),D.halfWidth.set(w.width*.5,0,0),D.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=D,m++}else if(w.isPointLight){let D=e.get(w);if(D.color.copy(w.color).multiplyScalar(w.intensity),D.distance=w.distance,D.decay=w.decay,w.castShadow){let V=w.shadow,O=t.get(w);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,O.shadowCameraNear=V.camera.near,O.shadowCameraFar=V.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=w.shadow.matrix,b++}i.point[g]=D,g++}else if(w.isHemisphereLight){let D=e.get(w);D.skyColor.copy(w.color).multiplyScalar(H),D.groundColor.copy(w.groundColor).multiplyScalar(H),i.hemi[p]=D,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=u,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==d||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==S||U.numPointShadows!==b||U.numSpotShadows!==y||U.numSpotMaps!==E||U.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,U.directionalLength=d,U.pointLength=g,U.spotLength=_,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=S,U.numPointShadows=b,U.numSpotShadows=y,U.numSpotMaps=E,U.numLightProbes=R,i.version=rb++)}function c(h,l){let u=0,f=0,d=0,g=0,_=0,m=l.matrixWorldInverse;for(let p=0,S=h.length;p<S;p++){let b=h[p];if(b.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(b.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(b.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:i}}function Wp(n){let e=new ob(n),t=[],i=[];function r(l){h.camera=l,t.length=0,i.length=0}function s(l){t.push(l)}function o(l){i.push(l)}function a(){e.setup(t)}function c(l){e.setupView(t,l)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function ab(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Wp(n),e.set(r,[a])):s>=o.length?(a=new Wp(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lb=`uniform sampler2D shadow_pass;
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
}`;function hb(n,e,t){let i=new ss,r=new ke,s=new ke,o=new ft,a=new Na({depthPacking:cp}),c=new Fa,h={},l=t.maxTextureSize,u={[Mi]:ln,[ln]:Mi,[si]:si},f=new bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:cb,fragmentShader:lb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new mt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ih;let p=this.type;this.render=function(A,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let T=n.getRenderTarget(),x=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ci),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=p!==ri&&this.type===ri,W=p===ri&&this.type!==ri;for(let I=0,D=A.length;I<D;I++){let V=A[I],O=V.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let Q=O.getFrameExtents();if(r.multiply(Q),s.copy(O.mapSize),(r.x>l||r.y>l)&&(r.x>l&&(s.x=Math.floor(l/Q.x),r.x=s.x*Q.x,O.mapSize.x=s.x),r.y>l&&(s.y=Math.floor(l/Q.y),r.y=s.y*Q.y,O.mapSize.y=s.y)),O.map===null||H===!0||W===!0){let _e=this.type!==ri?{minFilter:In,magFilter:In}:{};O.map!==null&&O.map.dispose(),O.map=new ei(r.x,r.y,_e),O.map.texture.name=V.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let re=O.getViewportCount();for(let _e=0;_e<re;_e++){let q=O.getViewport(_e);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),N.viewport(o),O.updateMatrices(V,_e),i=O.getFrustum(),y(R,U,O.camera,V,this.type)}O.isPointLightShadow!==!0&&this.type===ri&&S(O,U),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,x,w)};function S(A,R){let U=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ei(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,U,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,U,d,_,null)}function b(A,R,U,T){let x=null,w=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)x=w;else if(x=U.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=x.uuid,H=R.uuid,W=h[N];W===void 0&&(W={},h[N]=W);let I=W[H];I===void 0&&(I=x.clone(),W[H]=I,R.addEventListener("dispose",E)),x=I}if(x.visible=R.visible,x.wireframe=R.wireframe,T===ri?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,U.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let N=n.properties.get(x);N.light=U}return x}function y(A,R,U,T,x){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&x===ri)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let H=e.update(A),W=A.material;if(Array.isArray(W)){let I=H.groups;for(let D=0,V=I.length;D<V;D++){let O=I[D],Q=W[O.materialIndex];if(Q&&Q.visible){let re=b(A,Q,T,x);A.onBeforeShadow(n,A,R,U,H,re,O),n.renderBufferDirect(U,null,H,re,A,O),A.onAfterShadow(n,A,R,U,H,re,O)}}}else if(W.visible){let I=b(A,W,T,x);A.onBeforeShadow(n,A,R,U,H,I,null),n.renderBufferDirect(U,null,H,I,A,null),A.onAfterShadow(n,A,R,U,H,I,null)}}let N=A.children;for(let H=0,W=N.length;H<W;H++)y(N[H],R,U,T,x)}function E(A){A.target.removeEventListener("dispose",E);for(let U in h){let T=h[U],x=A.target.uuid;x in T&&(T[x].dispose(),delete T[x])}}}var ub={[$a]:Za,[Ja]:Qa,[ja]:ec,[lr]:Ka,[Za]:$a,[Qa]:Ja,[ec]:ja,[Ka]:lr};function fb(n,e){function t(){let F=!1,fe=new ft,me=null,Re=new ft(0,0,0,0);return{setMask:function(le){me!==le&&!F&&(n.colorMask(le,le,le,le),me=le)},setLocked:function(le){F=le},setClear:function(le,ee,De,$e,xt){xt===!0&&(le*=$e,ee*=$e,De*=$e),fe.set(le,ee,De,$e),Re.equals(fe)===!1&&(n.clearColor(le,ee,De,$e),Re.copy(fe))},reset:function(){F=!1,me=null,Re.set(-1,0,0,0)}}}function i(){let F=!1,fe=!1,me=null,Re=null,le=null;return{setReversed:function(ee){if(fe!==ee){let De=e.get("EXT_clip_control");ee?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),fe=ee;let $e=le;le=null,this.setClear($e)}},getReversed:function(){return fe},setTest:function(ee){ee?J(n.DEPTH_TEST):te(n.DEPTH_TEST)},setMask:function(ee){me!==ee&&!F&&(n.depthMask(ee),me=ee)},setFunc:function(ee){if(fe&&(ee=ub[ee]),Re!==ee){switch(ee){case $a:n.depthFunc(n.NEVER);break;case Za:n.depthFunc(n.ALWAYS);break;case Ja:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case ja:n.depthFunc(n.EQUAL);break;case Ka:n.depthFunc(n.GEQUAL);break;case Qa:n.depthFunc(n.GREATER);break;case ec:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=ee}},setLocked:function(ee){F=ee},setClear:function(ee){le!==ee&&(fe&&(ee=1-ee),n.clearDepth(ee),le=ee)},reset:function(){F=!1,me=null,Re=null,le=null,fe=!1}}}function r(){let F=!1,fe=null,me=null,Re=null,le=null,ee=null,De=null,$e=null,xt=null;return{setTest:function(ut){F||(ut?J(n.STENCIL_TEST):te(n.STENCIL_TEST))},setMask:function(ut){fe!==ut&&!F&&(n.stencilMask(ut),fe=ut)},setFunc:function(ut,fi,Qn){(me!==ut||Re!==fi||le!==Qn)&&(n.stencilFunc(ut,fi,Qn),me=ut,Re=fi,le=Qn)},setOp:function(ut,fi,Qn){(ee!==ut||De!==fi||$e!==Qn)&&(n.stencilOp(ut,fi,Qn),ee=ut,De=fi,$e=Qn)},setLocked:function(ut){F=ut},setClear:function(ut){xt!==ut&&(n.clearStencil(ut),xt=ut)},reset:function(){F=!1,fe=null,me=null,Re=null,le=null,ee=null,De=null,$e=null,xt=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,h=new WeakMap,l={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,S=null,b=null,y=null,E=null,A=null,R=new Xe(0,0,0),U=0,T=!1,x=null,w=null,N=null,H=null,W=null,I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,V=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=V>=2);let Q=null,re={},_e=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),K=new ft().fromArray(_e),ce=new ft().fromArray(q);function Te(F,fe,me,Re){let le=new Uint8Array(4),ee=n.createTexture();n.bindTexture(F,ee),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<me;De++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(fe+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ee}let X={};X[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(n.DEPTH_TEST),o.setFunc(lr),Ae(!1),pe(Ph),J(n.CULL_FACE),Qe(Ci);function J(F){l[F]!==!0&&(n.enable(F),l[F]=!0)}function te(F){l[F]!==!1&&(n.disable(F),l[F]=!1)}function ye(F,fe){return u[F]!==fe?(n.bindFramebuffer(F,fe),u[F]=fe,F===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=fe),F===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function ie(F,fe){let me=d,Re=!1;if(F){me=f.get(fe),me===void 0&&(me=[],f.set(fe,me));let le=F.textures;if(me.length!==le.length||me[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,De=le.length;ee<De;ee++)me[ee]=n.COLOR_ATTACHMENT0+ee;me.length=le.length,Re=!0}}else me[0]!==n.BACK&&(me[0]=n.BACK,Re=!0);Re&&n.drawBuffers(me)}function xe(F){return g!==F?(n.useProgram(F),g=F,!0):!1}let _t={[Wi]:n.FUNC_ADD,[Nd]:n.FUNC_SUBTRACT,[Fd]:n.FUNC_REVERSE_SUBTRACT};_t[Od]=n.MIN,_t[kd]=n.MAX;let P={[Bd]:n.ZERO,[zd]:n.ONE,[Vd]:n.SRC_COLOR,[ya]:n.SRC_ALPHA,[Yd]:n.SRC_ALPHA_SATURATE,[Xd]:n.DST_COLOR,[Gd]:n.DST_ALPHA,[Hd]:n.ONE_MINUS_SRC_COLOR,[va]:n.ONE_MINUS_SRC_ALPHA,[qd]:n.ONE_MINUS_DST_COLOR,[Wd]:n.ONE_MINUS_DST_ALPHA,[$d]:n.CONSTANT_COLOR,[Zd]:n.ONE_MINUS_CONSTANT_COLOR,[Jd]:n.CONSTANT_ALPHA,[jd]:n.ONE_MINUS_CONSTANT_ALPHA};function Qe(F,fe,me,Re,le,ee,De,$e,xt,ut){if(F===Ci){_===!0&&(te(n.BLEND),_=!1);return}if(_===!1&&(J(n.BLEND),_=!0),F!==Ud){if(F!==m||ut!==T){if((p!==Wi||y!==Wi)&&(n.blendEquation(n.FUNC_ADD),p=Wi,y=Wi),ut)switch(F){case cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFunc(n.ONE,n.ONE);break;case Dh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}S=null,b=null,E=null,A=null,R.set(0,0,0),U=0,m=F,T=ut}return}le=le||fe,ee=ee||me,De=De||Re,(fe!==p||le!==y)&&(n.blendEquationSeparate(_t[fe],_t[le]),p=fe,y=le),(me!==S||Re!==b||ee!==E||De!==A)&&(n.blendFuncSeparate(P[me],P[Re],P[ee],P[De]),S=me,b=Re,E=ee,A=De),($e.equals(R)===!1||xt!==U)&&(n.blendColor($e.r,$e.g,$e.b,xt),R.copy($e),U=xt),m=F,T=!1}function Ce(F,fe){F.side===si?te(n.CULL_FACE):J(n.CULL_FACE);let me=F.side===ln;fe&&(me=!me),Ae(me),F.blending===cr&&F.transparent===!1?Qe(Ci):Qe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let Re=F.stencilWrite;a.setTest(Re),Re&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),we(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?J(n.SAMPLE_ALPHA_TO_COVERAGE):te(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(F){x!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),x=F)}function pe(F){F!==Dd?(J(n.CULL_FACE),F!==w&&(F===Ph?n.cullFace(n.BACK):F===Ld?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):te(n.CULL_FACE),w=F}function ct(F){F!==N&&(D&&n.lineWidth(F),N=F)}function we(F,fe,me){F?(J(n.POLYGON_OFFSET_FILL),(H!==fe||W!==me)&&(n.polygonOffset(fe,me),H=fe,W=me)):te(n.POLYGON_OFFSET_FILL)}function Ye(F){F?J(n.SCISSOR_TEST):te(n.SCISSOR_TEST)}function Ct(F){F===void 0&&(F=n.TEXTURE0+I-1),Q!==F&&(n.activeTexture(F),Q=F)}function Tt(F,fe,me){me===void 0&&(Q===null?me=n.TEXTURE0+I-1:me=Q);let Re=re[me];Re===void 0&&(Re={type:void 0,texture:void 0},re[me]=Re),(Re.type!==F||Re.texture!==fe)&&(Q!==me&&(n.activeTexture(me),Q=me),n.bindTexture(F,fe||X[F]),Re.type=F,Re.texture=fe)}function C(){let F=re[Q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function v(){try{n.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{n.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{n.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function de(){try{n.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{n.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ne(){try{n.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{n.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(F){K.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function He(F){ce.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ce.copy(F))}function Fe(F,fe){let me=h.get(fe);me===void 0&&(me=new WeakMap,h.set(fe,me));let Re=me.get(F);Re===void 0&&(Re=n.getUniformBlockIndex(fe,F.name),me.set(F,Re))}function be(F,fe){let Re=h.get(fe).get(F);c.get(fe)!==Re&&(n.uniformBlockBinding(fe,Re,F.__bindingPointIndex),c.set(fe,Re))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},Q=null,re={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,S=null,b=null,y=null,E=null,A=null,R=new Xe(0,0,0),U=0,T=!1,x=null,w=null,N=null,H=null,W=null,K.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:J,disable:te,bindFramebuffer:ye,drawBuffers:ie,useProgram:xe,setBlending:Qe,setMaterial:Ce,setFlipSided:Ae,setCullFace:pe,setLineWidth:ct,setPolygonOffset:we,setScissorTest:Ye,activeTexture:Ct,bindTexture:Tt,unbindTexture:C,compressedTexImage2D:v,compressedTexImage3D:G,texImage2D:Ne,texImage3D:ue,updateUBOMapping:Fe,uniformBlockBinding:be,texStorage2D:de,texStorage3D:Ue,texSubImage2D:j,texSubImage3D:se,compressedTexSubImage2D:Z,compressedTexSubImage3D:Oe,scissor:Me,viewport:He,reset:Je}}function db(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ke,l=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,v){return d?new OffscreenCanvas(C,v):Ks("canvas")}function _(C,v,G){let j=1,se=Tt(C);if((se.width>G||se.height>G)&&(j=G/Math.max(se.width,se.height)),j<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(j*se.width),Oe=Math.floor(j*se.height);u===void 0&&(u=g(Z,Oe));let de=v?g(Z,Oe):u;return de.width=Z,de.height=Oe,de.getContext("2d").drawImage(C,0,0,Z,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Z+"x"+Oe+")."),de}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,v,G,j,se=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=v;if(v===n.RED&&(G===n.FLOAT&&(Z=n.R32F),G===n.HALF_FLOAT&&(Z=n.R16F),G===n.UNSIGNED_BYTE&&(Z=n.R8)),v===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.R8UI),G===n.UNSIGNED_SHORT&&(Z=n.R16UI),G===n.UNSIGNED_INT&&(Z=n.R32UI),G===n.BYTE&&(Z=n.R8I),G===n.SHORT&&(Z=n.R16I),G===n.INT&&(Z=n.R32I)),v===n.RG&&(G===n.FLOAT&&(Z=n.RG32F),G===n.HALF_FLOAT&&(Z=n.RG16F),G===n.UNSIGNED_BYTE&&(Z=n.RG8)),v===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RG8UI),G===n.UNSIGNED_SHORT&&(Z=n.RG16UI),G===n.UNSIGNED_INT&&(Z=n.RG32UI),G===n.BYTE&&(Z=n.RG8I),G===n.SHORT&&(Z=n.RG16I),G===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),G===n.UNSIGNED_INT&&(Z=n.RGB32UI),G===n.BYTE&&(Z=n.RGB8I),G===n.SHORT&&(Z=n.RGB16I),G===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),G===n.UNSIGNED_INT&&(Z=n.RGBA32UI),G===n.BYTE&&(Z=n.RGBA8I),G===n.SHORT&&(Z=n.RGBA16I),G===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),v===n.RGBA){let Oe=se?Js:at.getTransfer(j);G===n.FLOAT&&(Z=n.RGBA32F),G===n.HALF_FLOAT&&(Z=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Z=Oe===dt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(C,v){let G;return C?v===null||v===Zi||v===us?G=n.DEPTH24_STENCIL8:v===oi?G=n.DEPTH32F_STENCIL8:v===ls&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Zi||v===us?G=n.DEPTH_COMPONENT24:v===oi?G=n.DEPTH_COMPONENT32F:v===ls&&(G=n.DEPTH_COMPONENT16),G}function E(C,v){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==In&&C.minFilter!==Xn?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function A(C){let v=C.target;v.removeEventListener("dispose",A),U(v),v.isVideoTexture&&l.delete(v)}function R(C){let v=C.target;v.removeEventListener("dispose",R),x(v)}function U(C){let v=i.get(C);if(v.__webglInit===void 0)return;let G=C.source,j=f.get(G);if(j){let se=j[v.__cacheKey];se.usedTimes--,se.usedTimes===0&&T(C),Object.keys(j).length===0&&f.delete(G)}i.remove(C)}function T(C){let v=i.get(C);n.deleteTexture(v.__webglTexture);let G=C.source,j=f.get(G);delete j[v.__cacheKey],o.memory.textures--}function x(C){let v=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let se=0;se<v.__webglFramebuffer[j].length;se++)n.deleteFramebuffer(v.__webglFramebuffer[j][se]);else n.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)n.deleteFramebuffer(v.__webglFramebuffer[j]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let G=C.textures;for(let j=0,se=G.length;j<se;j++){let Z=i.get(G[j]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(G[j])}i.remove(C)}let w=0;function N(){w=0}function H(){let C=w;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),w+=1,C}function W(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function I(C,v){let G=i.get(C);if(C.isVideoTexture&&Ye(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let j=C.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,C,v);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+v)}function D(C,v){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){X(G,C,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+v)}function V(C,v){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){X(G,C,v);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+v)}function O(C,v){let G=i.get(C);if(C.version>0&&G.__version!==C.version){J(G,C,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+v)}let Q={[Kr]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[ba]:n.MIRRORED_REPEAT},re={[In]:n.NEAREST,[op]:n.NEAREST_MIPMAP_NEAREST,[yo]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[sc]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},_e={[hp]:n.NEVER,[gp]:n.ALWAYS,[up]:n.LESS,[Gh]:n.LEQUAL,[fp]:n.EQUAL,[mp]:n.GEQUAL,[dp]:n.GREATER,[pp]:n.NOTEQUAL};function q(C,v){if(v.type===oi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Xn||v.magFilter===sc||v.magFilter===yo||v.magFilter===$i||v.minFilter===Xn||v.minFilter===sc||v.minFilter===yo||v.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Q[v.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Q[v.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Q[v.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,re[v.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,re[v.minFilter]),v.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,_e[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===In||v.minFilter!==yo&&v.minFilter!==$i||v.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function K(C,v){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",A));let j=v.source,se=f.get(j);se===void 0&&(se={},f.set(j,se));let Z=W(v);if(Z!==C.__cacheKey){se[Z]===void 0&&(se[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),se[Z].usedTimes++;let Oe=se[C.__cacheKey];Oe!==void 0&&(se[C.__cacheKey].usedTimes--,Oe.usedTimes===0&&T(v)),C.__cacheKey=Z,C.__webglTexture=se[Z].texture}return G}function ce(C,v,G){return Math.floor(Math.floor(C/G)/v)}function Te(C,v,G,j){let Z=C.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,G,j,v.data);else{Z.sort((ue,Me)=>ue.start-Me.start);let Oe=0;for(let ue=1;ue<Z.length;ue++){let Me=Z[Oe],He=Z[ue],Fe=Me.start+Me.count,be=ce(He.start,v.width,4),Je=ce(Me.start,v.width,4);He.start<=Fe+1&&be===Je&&ce(He.start+He.count-1,v.width,4)===be?Me.count=Math.max(Me.count,He.start+He.count-Me.start):(++Oe,Z[Oe]=He)}Z.length=Oe+1;let de=n.getParameter(n.UNPACK_ROW_LENGTH),Ue=n.getParameter(n.UNPACK_SKIP_PIXELS),Ne=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let ue=0,Me=Z.length;ue<Me;ue++){let He=Z[ue],Fe=Math.floor(He.start/4),be=Math.ceil(He.count/4),Je=Fe%v.width,F=Math.floor(Fe/v.width),fe=be,me=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Je),n.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,Je,F,fe,me,G,j,v.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,de),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ue),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ne)}}function X(C,v,G){let j=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=n.TEXTURE_3D);let se=K(C,v),Z=v.source;t.bindTexture(j,C.__webglTexture,n.TEXTURE0+G);let Oe=i.get(Z);if(Z.version!==Oe.__version||se===!0){t.activeTexture(n.TEXTURE0+G);let de=at.getPrimaries(at.workingColorSpace),Ue=v.colorSpace===Pi?null:at.getPrimaries(v.colorSpace),Ne=v.colorSpace===Pi||de===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let ue=_(v.image,!1,r.maxTextureSize);ue=Ct(v,ue);let Me=s.convert(v.format,v.colorSpace),He=s.convert(v.type),Fe=b(v.internalFormat,Me,He,v.colorSpace,v.isVideoTexture);q(j,v);let be,Je=v.mipmaps,F=v.isVideoTexture!==!0,fe=Oe.__version===void 0||se===!0,me=Z.dataReady,Re=E(v,ue);if(v.isDepthTexture)Fe=y(v.format===fs,v.type),fe&&(F?t.texStorage2D(n.TEXTURE_2D,1,Fe,ue.width,ue.height):t.texImage2D(n.TEXTURE_2D,0,Fe,ue.width,ue.height,0,Me,He,null));else if(v.isDataTexture)if(Je.length>0){F&&fe&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,Je[0].width,Je[0].height);for(let le=0,ee=Je.length;le<ee;le++)be=Je[le],F?me&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,be.width,be.height,Me,He,be.data):t.texImage2D(n.TEXTURE_2D,le,Fe,be.width,be.height,0,Me,He,be.data);v.generateMipmaps=!1}else F?(fe&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,ue.width,ue.height),me&&Te(v,ue,Me,He)):t.texImage2D(n.TEXTURE_2D,0,Fe,ue.width,ue.height,0,Me,He,ue.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){F&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Fe,Je[0].width,Je[0].height,ue.depth);for(let le=0,ee=Je.length;le<ee;le++)if(be=Je[le],v.format!==Nn)if(Me!==null)if(F){if(me)if(v.layerUpdates.size>0){let De=Kh(be.width,be.height,v.format,v.type);for(let $e of v.layerUpdates){let xt=be.data.subarray($e*De/be.data.BYTES_PER_ELEMENT,($e+1)*De/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,$e,be.width,be.height,1,Me,xt)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,be.width,be.height,ue.depth,Me,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Fe,be.width,be.height,ue.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,be.width,be.height,ue.depth,Me,He,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Fe,be.width,be.height,ue.depth,0,Me,He,be.data)}else{F&&fe&&t.texStorage2D(n.TEXTURE_2D,Re,Fe,Je[0].width,Je[0].height);for(let le=0,ee=Je.length;le<ee;le++)be=Je[le],v.format!==Nn?Me!==null?F?me&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,be.width,be.height,Me,be.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Fe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?me&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,be.width,be.height,Me,He,be.data):t.texImage2D(n.TEXTURE_2D,le,Fe,be.width,be.height,0,Me,He,be.data)}else if(v.isDataArrayTexture)if(F){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Re,Fe,ue.width,ue.height,ue.depth),me)if(v.layerUpdates.size>0){let le=Kh(ue.width,ue.height,v.format,v.type);for(let ee of v.layerUpdates){let De=ue.data.subarray(ee*le/ue.data.BYTES_PER_ELEMENT,(ee+1)*le/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ue.width,ue.height,1,Me,He,De)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Me,He,ue.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,ue.width,ue.height,ue.depth,0,Me,He,ue.data);else if(v.isData3DTexture)F?(fe&&t.texStorage3D(n.TEXTURE_3D,Re,Fe,ue.width,ue.height,ue.depth),me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Me,He,ue.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,ue.width,ue.height,ue.depth,0,Me,He,ue.data);else if(v.isFramebufferTexture){if(fe)if(F)t.texStorage2D(n.TEXTURE_2D,Re,Fe,ue.width,ue.height);else{let le=ue.width,ee=ue.height;for(let De=0;De<Re;De++)t.texImage2D(n.TEXTURE_2D,De,Fe,le,ee,0,Me,He,null),le>>=1,ee>>=1}}else if(Je.length>0){if(F&&fe){let le=Tt(Je[0]);t.texStorage2D(n.TEXTURE_2D,Re,Fe,le.width,le.height)}for(let le=0,ee=Je.length;le<ee;le++)be=Je[le],F?me&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me,He,be):t.texImage2D(n.TEXTURE_2D,le,Fe,Me,He,be);v.generateMipmaps=!1}else if(F){if(fe){let le=Tt(ue);t.texStorage2D(n.TEXTURE_2D,Re,Fe,le.width,le.height)}me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,He,ue)}else t.texImage2D(n.TEXTURE_2D,0,Fe,Me,He,ue);m(v)&&p(j),Oe.__version=Z.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function J(C,v,G){if(v.image.length!==6)return;let j=K(C,v),se=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let Z=i.get(se);if(se.version!==Z.__version||j===!0){t.activeTexture(n.TEXTURE0+G);let Oe=at.getPrimaries(at.workingColorSpace),de=v.colorSpace===Pi?null:at.getPrimaries(v.colorSpace),Ue=v.colorSpace===Pi||Oe===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Ne=v.isCompressedTexture||v.image[0].isCompressedTexture,ue=v.image[0]&&v.image[0].isDataTexture,Me=[];for(let ee=0;ee<6;ee++)!Ne&&!ue?Me[ee]=_(v.image[ee],!0,r.maxCubemapSize):Me[ee]=ue?v.image[ee].image:v.image[ee],Me[ee]=Ct(v,Me[ee]);let He=Me[0],Fe=s.convert(v.format,v.colorSpace),be=s.convert(v.type),Je=b(v.internalFormat,Fe,be,v.colorSpace),F=v.isVideoTexture!==!0,fe=Z.__version===void 0||j===!0,me=se.dataReady,Re=E(v,He);q(n.TEXTURE_CUBE_MAP,v);let le;if(Ne){F&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Je,He.width,He.height);for(let ee=0;ee<6;ee++){le=Me[ee].mipmaps;for(let De=0;De<le.length;De++){let $e=le[De];v.format!==Nn?Fe!==null?F?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De,0,0,$e.width,$e.height,Fe,$e.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De,Je,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De,0,0,$e.width,$e.height,Fe,be,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De,Je,$e.width,$e.height,0,Fe,be,$e.data)}}}else{if(le=v.mipmaps,F&&fe){le.length>0&&Re++;let ee=Tt(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Je,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ue){F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Me[ee].width,Me[ee].height,Fe,be,Me[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Je,Me[ee].width,Me[ee].height,0,Fe,be,Me[ee].data);for(let De=0;De<le.length;De++){let xt=le[De].image[ee].image;F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De+1,0,0,xt.width,xt.height,Fe,be,xt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De+1,Je,xt.width,xt.height,0,Fe,be,xt.data)}}else{F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Fe,be,Me[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Je,Fe,be,Me[ee]);for(let De=0;De<le.length;De++){let $e=le[De];F?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De+1,0,0,Fe,be,$e.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,De+1,Je,Fe,be,$e.image[ee])}}}m(v)&&p(n.TEXTURE_CUBE_MAP),Z.__version=se.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function te(C,v,G,j,se,Z){let Oe=s.convert(G.format,G.colorSpace),de=s.convert(G.type),Ue=b(G.internalFormat,Oe,de,G.colorSpace),Ne=i.get(v),ue=i.get(G);if(ue.__renderTarget=v,!Ne.__hasExternalTextures){let Me=Math.max(1,v.width>>Z),He=Math.max(1,v.height>>Z);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,Z,Ue,Me,He,v.depth,0,Oe,de,null):t.texImage2D(se,Z,Ue,Me,He,0,Oe,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),we(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,se,ue.__webglTexture,0,ct(v)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,se,ue.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(C,v,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),v.depthBuffer){let j=v.depthTexture,se=j&&j.isDepthTexture?j.type:null,Z=y(v.stencilBuffer,se),Oe=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=ct(v);we(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,Z,v.width,v.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,Z,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Z,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,C)}else{let j=v.textures;for(let se=0;se<j.length;se++){let Z=j[se],Oe=s.convert(Z.format,Z.colorSpace),de=s.convert(Z.type),Ue=b(Z.internalFormat,Oe,de,Z.colorSpace),Ne=ct(v);G&&we(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Ue,v.width,v.height):we(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne,Ue,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Ue,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(C,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(v.depthTexture);j.__renderTarget=v,(!j.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),I(v.depthTexture,0);let se=j.__webglTexture,Z=ct(v);if(v.depthTexture.format===Qr)we(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(v.depthTexture.format===fs)we(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function xe(C){let v=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let j=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let se=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",se)};j.addEventListener("dispose",se),v.__depthDisposeCallback=se}v.__boundDepthTexture=j}if(C.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let j=C.texture.mipmaps;j&&j.length>0?ie(v.__webglFramebuffer[0],C):ie(v.__webglFramebuffer,C)}else if(G){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=n.createRenderbuffer(),ye(v.__webglDepthbuffer[j],C,!1);else{let se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Z)}}else{let j=C.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ye(v.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(C,v,G){let j=i.get(C);v!==void 0&&te(j.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&xe(C)}function P(C){let v=C.texture,G=i.get(C),j=i.get(v);C.addEventListener("dispose",R);let se=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Oe=se.length>1;if(Oe||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=v.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[de]=[];for(let Ue=0;Ue<v.mipmaps.length;Ue++)G.__webglFramebuffer[de][Ue]=n.createFramebuffer()}else G.__webglFramebuffer[de]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let de=0;de<v.mipmaps.length;de++)G.__webglFramebuffer[de]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let de=0,Ue=se.length;de<Ue;de++){let Ne=i.get(se[de]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&we(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let de=0;de<se.length;de++){let Ue=se[de];G.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[de]);let Ne=s.convert(Ue.format,Ue.colorSpace),ue=s.convert(Ue.type),Me=b(Ue.internalFormat,Ne,ue,Ue.colorSpace,C.isXRRenderTarget===!0),He=ct(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Me,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,G.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),q(n.TEXTURE_CUBE_MAP,v);for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ue=0;Ue<v.mipmaps.length;Ue++)te(G.__webglFramebuffer[de][Ue],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ue);else te(G.__webglFramebuffer[de],C,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(v)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let de=0,Ue=se.length;de<Ue;de++){let Ne=se[de],ue=i.get(Ne),Me=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Me=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,ue.__webglTexture),q(Me,Ne),te(G.__webglFramebuffer,C,Ne,n.COLOR_ATTACHMENT0+de,Me,0),m(Ne)&&p(Me)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,j.__webglTexture),q(de,v),v.mipmaps&&v.mipmaps.length>0)for(let Ue=0;Ue<v.mipmaps.length;Ue++)te(G.__webglFramebuffer[Ue],C,v,n.COLOR_ATTACHMENT0,de,Ue);else te(G.__webglFramebuffer,C,v,n.COLOR_ATTACHMENT0,de,0);m(v)&&p(de),t.unbindTexture()}C.depthBuffer&&xe(C)}function Qe(C){let v=C.textures;for(let G=0,j=v.length;G<j;G++){let se=v[G];if(m(se)){let Z=S(C),Oe=i.get(se).__webglTexture;t.bindTexture(Z,Oe),p(Z),t.unbindTexture()}}}let Ce=[],Ae=[];function pe(C){if(C.samples>0){if(we(C)===!1){let v=C.textures,G=C.width,j=C.height,se=n.COLOR_BUFFER_BIT,Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(C),de=v.length>1;if(de)for(let Ne=0;Ne<v.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer);let Ue=C.texture.mipmaps;Ue&&Ue.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ne=0;Ne<v.length;Ne++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);let ue=i.get(v[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ue,0)}n.blitFramebuffer(0,0,G,j,0,0,G,j,se,n.NEAREST),c===!0&&(Ce.length=0,Ae.length=0,Ce.push(n.COLOR_ATTACHMENT0+Ne),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ce.push(Z),Ae.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ae)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Ne=0;Ne<v.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ne]);let ue=i.get(v[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let v=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function ct(C){return Math.min(r.maxSamples,C.samples)}function we(C){let v=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ye(C){let v=o.render.frame;l.get(C)!==v&&(l.set(C,v),C.update())}function Ct(C,v){let G=C.colorSpace,j=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==hr&&G!==Pi&&(at.getTransfer(G)===dt?(j!==Nn||se!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}function Tt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=H,this.resetTextureUnits=N,this.setTexture2D=I,this.setTexture2DArray=D,this.setTexture3D=V,this.setTextureCube=O,this.rebindTextures=_t,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=te,this.useMultisampledRTT=we}function pb(n,e){function t(i,r=Pi){let s,o=at.getTransfer(r);if(i===Jn)return n.UNSIGNED_BYTE;if(i===ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Oh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nh)return n.BYTE;if(i===Fh)return n.SHORT;if(i===ls)return n.UNSIGNED_SHORT;if(i===oc)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===hs)return n.HALF_FLOAT;if(i===Bh)return n.ALPHA;if(i===zh)return n.RGB;if(i===Nn)return n.RGBA;if(i===Qr)return n.DEPTH_COMPONENT;if(i===fs)return n.DEPTH_STENCIL;if(i===Vh)return n.RED;if(i===lc)return n.RED_INTEGER;if(i===Hh)return n.RG;if(i===hc)return n.RG_INTEGER;if(i===uc)return n.RGBA_INTEGER;if(i===vo||i===bo||i===So||i===Mo)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===vo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===vo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===So)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===dc||i===pc||i===mc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===fc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gc||i===_c||i===xc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===gc||i===_c)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yc||i===vc||i===bc||i===Sc||i===Mc||i===Tc||i===Ec||i===Ac||i===wc||i===Cc||i===Rc||i===Pc||i===Ic||i===Dc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===yc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ec)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ac)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ic)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dc)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Lc||i===Uc||i===Nc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Lc)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fc||i===Oc||i===kc||i===Bc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Fc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Oc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gb=`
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

}`,uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new oo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bn({vertexShader:mb,fragmentShader:gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends Ti{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,h=null,l=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new uu,p={},S=t.getContextAttributes(),b=null,y=null,E=[],A=[],R=new ke,U=null,T=new Vt;T.viewport=new ft;let x=new Vt;x.viewport=new ft;let w=[T,x],N=new qa,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=E[X];return J===void 0&&(J=new rs,E[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=E[X];return J===void 0&&(J=new rs,E[X]=J),J.getGripSpace()},this.getHand=function(X){let J=E[X];return J===void 0&&(J=new rs,E[X]=J),J.getHandSpace()};function I(X){let J=A.indexOf(X.inputSource);if(J===-1)return;let te=E[J];te!==void 0&&(te.update(X.inputSource,X.frame,h||o),te.dispatchEvent({type:X.type,data:X.inputSource}))}function D(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",V);for(let X=0;X<E.length;X++){let J=A[X];J!==null&&(A[X]=null,E[X].disconnect(J))}H=null,W=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(b),d=null,f=null,u=null,r=null,y=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",D),r.addEventListener("inputsourceschange",V),S.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ye=null,ie=null;S.depth&&(ie=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=S.stencil?fs:Qr,ye=S.stencil?us:Zi);let xe={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(xe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ei(f.textureWidth,f.textureHeight,{format:Nn,type:Jn,depthTexture:new so(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let te={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ei(d.framebufferWidth,d.framebufferHeight,{format:Nn,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await r.requestReferenceSpace(a),Te.setContext(r),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(X){for(let J=0;J<X.removed.length;J++){let te=X.removed[J],ye=A.indexOf(te);ye>=0&&(A[ye]=null,E[ye].disconnect(te))}for(let J=0;J<X.added.length;J++){let te=X.added[J],ye=A.indexOf(te);if(ye===-1){for(let xe=0;xe<E.length;xe++)if(xe>=A.length){A.push(te),ye=xe;break}else if(A[xe]===null){A[xe]=te,ye=xe;break}if(ye===-1)break}let ie=E[ye];ie&&ie.connect(te)}}let O=new L,Q=new L;function re(X,J,te){O.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(te.matrixWorld);let ye=O.distanceTo(Q),ie=J.projectionMatrix.elements,xe=te.projectionMatrix.elements,_t=ie[14]/(ie[10]-1),P=ie[14]/(ie[10]+1),Qe=(ie[9]+1)/ie[5],Ce=(ie[9]-1)/ie[5],Ae=(ie[8]-1)/ie[0],pe=(xe[8]+1)/xe[0],ct=_t*Ae,we=_t*pe,Ye=ye/(-Ae+pe),Ct=Ye*-Ae;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ct),X.translateZ(Ye),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ie[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let Tt=_t+Ye,C=P+Ye,v=ct-Ct,G=we+(ye-Ct),j=Qe*P/C*Tt,se=Ce*P/C*Tt;X.projectionMatrix.makePerspective(v,G,j,se,Tt,C),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function _e(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let J=X.near,te=X.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(te=m.depthFar)),N.near=x.near=T.near=J,N.far=x.far=T.far=te,(H!==N.near||W!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,W=N.far),N.layers.mask=X.layers.mask|6,T.layers.mask=N.layers.mask&3,x.layers.mask=N.layers.mask&5;let ye=X.parent,ie=N.cameras;_e(N,ye);for(let xe=0;xe<ie.length;xe++)_e(ie[xe],ye);ie.length===2?re(N,T,x):N.projectionMatrix.copy(T.projectionMatrix),q(X,N,ye)};function q(X,J,te){te===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(te.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ur*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(X){return p[X]};let K=null;function ce(X,J){if(l=J.getViewerPose(h||o),g=J,l!==null){let te=l.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ye=!1;te.length!==N.cameras.length&&(N.cameras.length=0,ye=!0);for(let P=0;P<te.length;P++){let Qe=te[P],Ce=null;if(d!==null)Ce=d.getViewport(Qe);else{let pe=u.getViewSubImage(f,Qe);Ce=pe.viewport,P===0&&(e.setRenderTargetTextures(y,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(y))}let Ae=w[P];Ae===void 0&&(Ae=new Vt,Ae.layers.enable(P),Ae.viewport=new ft,w[P]=Ae),Ae.matrix.fromArray(Qe.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Qe.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),P===0&&(N.matrix.copy(Ae.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ye===!0&&N.cameras.push(Ae)}let ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let P=u.getDepthInformation(te[0]);P&&P.isValid&&P.texture&&m.init(P,r.renderState)}if(ie&&ie.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let P=0;P<te.length;P++){let Qe=te[P].camera;if(Qe){let Ce=p[Qe];Ce||(Ce=new oo,p[Qe]=Ce);let Ae=u.getCameraImage(Qe);Ce.sourceTexture=Ae}}}}for(let te=0;te<E.length;te++){let ye=A[te],ie=E[te];ye!==null&&ie!==void 0&&ie.update(ye,J,h||o)}K&&K(X,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}let Te=new Xp;Te.setAnimationLoop(ce),this.setAnimationLoop=function(X){K=X},this.dispose=function(){}}},br=new Dn,_b=new bt;function xb(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,$h(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),l(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,b):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),b=S.envMap,y=S.envMapRotation;b&&(m.envMap.value=b,br.copy(y),br.x*=-1,br.y*=-1,br.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),m.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(br)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function yb(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){let y=b.program;i.uniformBlockBinding(S,y)}function h(S,b){let y=r[S.id];y===void 0&&(g(S),y=l(S),r[S.id]=y,S.addEventListener("dispose",m));let E=b.program;i.updateUBOMapping(S,E);let A=e.render.frame;s[S.id]!==A&&(f(S),s[S.id]=A)}function l(S){let b=u();S.__bindingPointIndex=b;let y=n.createBuffer(),E=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let b=r[S.id],y=S.uniforms,E=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,R=y.length;A<R;A++){let U=Array.isArray(y[A])?y[A]:[y[A]];for(let T=0,x=U.length;T<x;T++){let w=U[T];if(d(w,A,T,E)===!0){let N=w.__offset,H=Array.isArray(w.value)?w.value:[w.value],W=0;for(let I=0;I<H.length;I++){let D=H[I],V=_(D);typeof D=="number"||typeof D=="boolean"?(w.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,N+W,w.__data)):D.isMatrix3?(w.__data[0]=D.elements[0],w.__data[1]=D.elements[1],w.__data[2]=D.elements[2],w.__data[3]=0,w.__data[4]=D.elements[3],w.__data[5]=D.elements[4],w.__data[6]=D.elements[5],w.__data[7]=0,w.__data[8]=D.elements[6],w.__data[9]=D.elements[7],w.__data[10]=D.elements[8],w.__data[11]=0):(D.toArray(w.__data,W),W+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,b,y,E){let A=S.value,R=b+"_"+y;if(E[R]===void 0)return typeof A=="number"||typeof A=="boolean"?E[R]=A:E[R]=A.clone(),!0;{let U=E[R];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return E[R]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(S){let b=S.uniforms,y=0,E=16;for(let R=0,U=b.length;R<U;R++){let T=Array.isArray(b[R])?b[R]:[b[R]];for(let x=0,w=T.length;x<w;x++){let N=T[x],H=Array.isArray(N.value)?N.value:[N.value];for(let W=0,I=H.length;W<I;W++){let D=H[W],V=_(D),O=y%E,Q=O%V.boundary,re=O+Q;y+=Q,re!==0&&E-re<V.storage&&(y+=E-re),N.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=V.storage}}}let A=y%E;return A>0&&(y+=E-A),S.__size=y,S.__cache={},this}function _(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){let b=S.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:c,update:h,dispose:p}}var _s=class{constructor(e={}){let{canvas:t=_p(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,S=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,E=!1;this._outputColorSpace=Lt;let A=0,R=0,U=null,T=-1,x=null,w=new ft,N=new ft,H=null,W=new Xe(0),I=0,D=t.width,V=t.height,O=1,Q=null,re=null,_e=new ft(0,0,D,V),q=new ft(0,0,D,V),K=!1,ce=new ss,Te=!1,X=!1,J=new bt,te=new L,ye=new ft,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function _t(){return U===null?O:1}let P=i;function Qe(M,B){return t.getContext(M,B)}try{let M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",le,!1),P===null){let B="webgl2";if(P=Qe(B,M),P===null)throw Qe(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Ce,Ae,pe,ct,we,Ye,Ct,Tt,C,v,G,j,se,Z,Oe,de,Ue,Ne,ue,Me,He,Fe,be,Je;function F(){Ce=new Oy(P),Ce.init(),Fe=new pb(P,Ce),Ae=new Py(P,Ce,e,Fe),pe=new fb(P,Ce),Ae.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),ct=new zy(P),we=new Qv,Ye=new db(P,Ce,pe,we,Ae,Fe,ct),Ct=new Dy(y),Tt=new Fy(y),C=new qg(P),be=new Cy(P,C),v=new ky(P,C,ct,be),G=new Hy(P,v,C,ct),ue=new Vy(P,Ae,Ye),de=new Iy(we),j=new Kv(y,Ct,Tt,Ce,Ae,be,de),se=new xb(y,we),Z=new tb,Oe=new ab(Ce),Ne=new wy(y,Ct,Tt,pe,G,d,c),Ue=new hb(y,G,Ae),Je=new yb(P,ct,Ae,pe),Me=new Ry(P,Ce,ct),He=new By(P,Ce,ct),ct.programs=j.programs,y.capabilities=Ae,y.extensions=Ce,y.properties=we,y.renderLists=Z,y.shadowMap=Ue,y.state=pe,y.info=ct}F();let fe=new fu(y,P);this.xr=fe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let M=Ce.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Ce.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(M){M!==void 0&&(O=M,this.setSize(D,V,!1))},this.getSize=function(M){return M.set(D,V)},this.setSize=function(M,B,Y=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=M,V=B,t.width=Math.floor(M*O),t.height=Math.floor(B*O),Y===!0&&(t.style.width=M+"px",t.style.height=B+"px"),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set(D*O,V*O).floor()},this.setDrawingBufferSize=function(M,B,Y){D=M,V=B,O=Y,t.width=Math.floor(M*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,M,B)},this.getCurrentViewport=function(M){return M.copy(w)},this.getViewport=function(M){return M.copy(_e)},this.setViewport=function(M,B,Y,$){M.isVector4?_e.set(M.x,M.y,M.z,M.w):_e.set(M,B,Y,$),pe.viewport(w.copy(_e).multiplyScalar(O).round())},this.getScissor=function(M){return M.copy(q)},this.setScissor=function(M,B,Y,$){M.isVector4?q.set(M.x,M.y,M.z,M.w):q.set(M,B,Y,$),pe.scissor(N.copy(q).multiplyScalar(O).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(M){pe.setScissorTest(K=M)},this.setOpaqueSort=function(M){Q=M},this.setTransparentSort=function(M){re=M},this.getClearColor=function(M){return M.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(M=!0,B=!0,Y=!0){let $=0;if(M){let z=!1;if(U!==null){let he=U.texture.format;z=he===uc||he===hc||he===lc}if(z){let he=U.texture.type,Se=he===Jn||he===Zi||he===ls||he===us||he===ac||he===cc,Ie=Ne.getClearColor(),Ee=Ne.getClearAlpha(),Ve=Ie.r,We=Ie.g,Be=Ie.b;Se?(g[0]=Ve,g[1]=We,g[2]=Be,g[3]=Ee,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Ve,_[1]=We,_[2]=Be,_[3]=Ee,P.clearBufferiv(P.COLOR,0,_))}else $|=P.COLOR_BUFFER_BIT}B&&($|=P.DEPTH_BUFFER_BIT),Y&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ne.dispose(),Z.dispose(),Oe.dispose(),we.dispose(),Ct.dispose(),Tt.dispose(),G.dispose(),be.dispose(),Je.dispose(),j.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Qn),fe.removeEventListener("sessionend",Pf),tr.stop()};function me(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let M=ct.autoReset,B=Ue.enabled,Y=Ue.autoUpdate,$=Ue.needsUpdate,z=Ue.type;F(),ct.autoReset=M,Ue.enabled=B,Ue.autoUpdate=Y,Ue.needsUpdate=$,Ue.type=z}function le(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ee(M){let B=M.target;B.removeEventListener("dispose",ee),De(B)}function De(M){$e(M),we.remove(M)}function $e(M){let B=we.get(M).programs;B!==void 0&&(B.forEach(function(Y){j.releaseProgram(Y)}),M.isShaderMaterial&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,Y,$,z,he){B===null&&(B=ie);let Se=z.isMesh&&z.matrixWorld.determinant()<0,Ie=l0(M,B,Y,$,z);pe.setMaterial($,Se);let Ee=Y.index,Ve=1;if($.wireframe===!0){if(Ee=v.getWireframeAttribute(Y),Ee===void 0)return;Ve=2}let We=Y.drawRange,Be=Y.attributes.position,it=We.start*Ve,pt=(We.start+We.count)*Ve;he!==null&&(it=Math.max(it,he.start*Ve),pt=Math.min(pt,(he.start+he.count)*Ve)),Ee!==null?(it=Math.max(it,0),pt=Math.min(pt,Ee.count)):Be!=null&&(it=Math.max(it,0),pt=Math.min(pt,Be.count));let Rt=pt-it;if(Rt<0||Rt===1/0)return;be.setup(z,$,Ie,Y,Ee);let yt,gt=Me;if(Ee!==null&&(yt=C.get(Ee),gt=He,gt.setIndex(yt)),z.isMesh)$.wireframe===!0?(pe.setLineWidth($.wireframeLinewidth*_t()),gt.setMode(P.LINES)):gt.setMode(P.TRIANGLES);else if(z.isLine){let ze=$.linewidth;ze===void 0&&(ze=1),pe.setLineWidth(ze*_t()),z.isLineSegments?gt.setMode(P.LINES):z.isLineLoop?gt.setMode(P.LINE_LOOP):gt.setMode(P.LINE_STRIP)}else z.isPoints?gt.setMode(P.POINTS):z.isSprite&&gt.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))gt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let ze=z._multiDrawStarts,Et=z._multiDrawCounts,lt=z._multiDrawCount,_n=Ee?C.get(Ee).bytesPerElement:1,Nr=we.get($).currentProgram.getUniforms();for(let xn=0;xn<lt;xn++)Nr.setValue(P,"_gl_DrawID",xn),gt.render(ze[xn]/_n,Et[xn])}else if(z.isInstancedMesh)gt.renderInstances(it,Rt,z.count);else if(Y.isInstancedBufferGeometry){let ze=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Et=Math.min(Y.instanceCount,ze);gt.renderInstances(it,Rt,Et)}else gt.render(it,Rt)};function xt(M,B,Y){M.transparent===!0&&M.side===si&&M.forceSinglePass===!1?(M.side=ln,M.needsUpdate=!0,Vo(M,B,Y),M.side=Mi,M.needsUpdate=!0,Vo(M,B,Y),M.side=si):Vo(M,B,Y)}this.compile=function(M,B,Y=null){Y===null&&(Y=M),p=Oe.get(Y),p.init(B),b.push(p),Y.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),M!==Y&&M.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();let $=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let he=z.material;if(he)if(Array.isArray(he))for(let Se=0;Se<he.length;Se++){let Ie=he[Se];xt(Ie,Y,z),$.add(Ie)}else xt(he,Y,z),$.add(he)}),p=b.pop(),$},this.compileAsync=function(M,B,Y=null){let $=this.compile(M,B,Y);return new Promise(z=>{function he(){if($.forEach(function(Se){we.get(Se).currentProgram.isReady()&&$.delete(Se)}),$.size===0){z(M);return}setTimeout(he,10)}Ce.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ut=null;function fi(M){ut&&ut(M)}function Qn(){tr.stop()}function Pf(){tr.start()}let tr=new Xp;tr.setAnimationLoop(fi),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(M){ut=M,fe.setAnimationLoop(M),M===null?tr.stop():tr.start()},fe.addEventListener("sessionstart",Qn),fe.addEventListener("sessionend",Pf),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(B),B=fe.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,B,U),p=Oe.get(M,b.length),p.init(B),b.push(p),J.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),ce.setFromProjectionMatrix(J,Wn,B.reversedDepth),X=this.localClippingEnabled,Te=de.init(this.clippingPlanes,X),m=Z.get(M,S.length),m.init(),S.push(m),fe.enabled===!0&&fe.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&Ll(he,B,-1/0,y.sortObjects)}Ll(M,B,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,re),xe=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,xe&&Ne.addToRenderList(m,M),this.info.render.frame++,Te===!0&&de.beginShadows();let Y=p.state.shadowsArray;Ue.render(Y,M,B),Te===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){let he=B.cameras;if(z.length>0)for(let Se=0,Ie=he.length;Se<Ie;Se++){let Ee=he[Se];Df($,z,M,Ee)}xe&&Ne.render(M);for(let Se=0,Ie=he.length;Se<Ie;Se++){let Ee=he[Se];If(m,M,Ee,Ee.viewport)}}else z.length>0&&Df($,z,M,B),xe&&Ne.render(M),If(m,M,B);U!==null&&R===0&&(Ye.updateMultisampleRenderTarget(U),Ye.updateRenderTargetMipmap(U)),M.isScene===!0&&M.onAfterRender(y,M,B),be.resetDefaultState(),T=-1,x=null,b.pop(),b.length>0?(p=b[b.length-1],Te===!0&&de.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Ll(M,B,Y,$){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ce.intersectsSprite(M)){$&&ye.setFromMatrixPosition(M.matrixWorld).applyMatrix4(J);let Se=G.update(M),Ie=M.material;Ie.visible&&m.push(M,Se,Ie,Y,ye.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ce.intersectsObject(M))){let Se=G.update(M),Ie=M.material;if($&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ye.copy(M.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ye.copy(Se.boundingSphere.center)),ye.applyMatrix4(M.matrixWorld).applyMatrix4(J)),Array.isArray(Ie)){let Ee=Se.groups;for(let Ve=0,We=Ee.length;Ve<We;Ve++){let Be=Ee[Ve],it=Ie[Be.materialIndex];it&&it.visible&&m.push(M,Se,it,Y,ye.z,Be)}}else Ie.visible&&m.push(M,Se,Ie,Y,ye.z,null)}}let he=M.children;for(let Se=0,Ie=he.length;Se<Ie;Se++)Ll(he[Se],B,Y,$)}function If(M,B,Y,$){let z=M.opaque,he=M.transmissive,Se=M.transparent;p.setupLightsView(Y),Te===!0&&de.setGlobalState(y.clippingPlanes,Y),$&&pe.viewport(w.copy($)),z.length>0&&zo(z,B,Y),he.length>0&&zo(he,B,Y),Se.length>0&&zo(Se,B,Y),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Df(M,B,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new ei(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?hs:Jn,minFilter:$i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let he=p.state.transmissionRenderTarget[$.id],Se=$.viewport||w;he.setSize(Se.z*y.transmissionResolutionScale,Se.w*y.transmissionResolutionScale);let Ie=y.getRenderTarget(),Ee=y.getActiveCubeFace(),Ve=y.getActiveMipmapLevel();y.setRenderTarget(he),y.getClearColor(W),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear(),xe&&Ne.render(Y);let We=y.toneMapping;y.toneMapping=Ri;let Be=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),Te===!0&&de.setGlobalState(y.clippingPlanes,$),zo(M,Y,$),Ye.updateMultisampleRenderTarget(he),Ye.updateRenderTargetMipmap(he),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let pt=0,Rt=B.length;pt<Rt;pt++){let yt=B[pt],gt=yt.object,ze=yt.geometry,Et=yt.material,lt=yt.group;if(Et.side===si&&gt.layers.test($.layers)){let _n=Et.side;Et.side=ln,Et.needsUpdate=!0,Lf(gt,Y,$,ze,Et,lt),Et.side=_n,Et.needsUpdate=!0,it=!0}}it===!0&&(Ye.updateMultisampleRenderTarget(he),Ye.updateRenderTargetMipmap(he))}y.setRenderTarget(Ie,Ee,Ve),y.setClearColor(W,I),Be!==void 0&&($.viewport=Be),y.toneMapping=We}function zo(M,B,Y){let $=B.isScene===!0?B.overrideMaterial:null;for(let z=0,he=M.length;z<he;z++){let Se=M[z],Ie=Se.object,Ee=Se.geometry,Ve=Se.group,We=Se.material;We.allowOverride===!0&&$!==null&&(We=$),Ie.layers.test(Y.layers)&&Lf(Ie,B,Y,Ee,We,Ve)}}function Lf(M,B,Y,$,z,he){M.onBeforeRender(y,B,Y,$,z,he),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(y,B,Y,$,M,he),z.transparent===!0&&z.side===si&&z.forceSinglePass===!1?(z.side=ln,z.needsUpdate=!0,y.renderBufferDirect(Y,B,$,z,M,he),z.side=Mi,z.needsUpdate=!0,y.renderBufferDirect(Y,B,$,z,M,he),z.side=si):y.renderBufferDirect(Y,B,$,z,M,he),M.onAfterRender(y,B,Y,$,z,he)}function Vo(M,B,Y){B.isScene!==!0&&(B=ie);let $=we.get(M),z=p.state.lights,he=p.state.shadowsArray,Se=z.state.version,Ie=j.getParameters(M,z.state,he,B,Y),Ee=j.getProgramCacheKey(Ie),Ve=$.programs;$.environment=M.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(M.isMeshStandardMaterial?Tt:Ct).get(M.envMap||$.environment),$.envMapRotation=$.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,Ve===void 0&&(M.addEventListener("dispose",ee),Ve=new Map,$.programs=Ve);let We=Ve.get(Ee);if(We!==void 0){if($.currentProgram===We&&$.lightsStateVersion===Se)return Nf(M,Ie),We}else Ie.uniforms=j.getUniforms(M),M.onBeforeCompile(Ie,y),We=j.acquireProgram(Ie,Ee),Ve.set(Ee,We),$.uniforms=Ie.uniforms;let Be=$.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Be.clippingPlanes=de.uniform),Nf(M,Ie),$.needsLights=u0(M),$.lightsStateVersion=Se,$.needsLights&&(Be.ambientLightColor.value=z.state.ambient,Be.lightProbe.value=z.state.probe,Be.directionalLights.value=z.state.directional,Be.directionalLightShadows.value=z.state.directionalShadow,Be.spotLights.value=z.state.spot,Be.spotLightShadows.value=z.state.spotShadow,Be.rectAreaLights.value=z.state.rectArea,Be.ltc_1.value=z.state.rectAreaLTC1,Be.ltc_2.value=z.state.rectAreaLTC2,Be.pointLights.value=z.state.point,Be.pointLightShadows.value=z.state.pointShadow,Be.hemisphereLights.value=z.state.hemi,Be.directionalShadowMap.value=z.state.directionalShadowMap,Be.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Be.spotShadowMap.value=z.state.spotShadowMap,Be.spotLightMatrix.value=z.state.spotLightMatrix,Be.spotLightMap.value=z.state.spotLightMap,Be.pointShadowMap.value=z.state.pointShadowMap,Be.pointShadowMatrix.value=z.state.pointShadowMatrix),$.currentProgram=We,$.uniformsList=null,We}function Uf(M){if(M.uniformsList===null){let B=M.currentProgram.getUniforms();M.uniformsList=gs.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function Nf(M,B){let Y=we.get(M);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function l0(M,B,Y,$,z){B.isScene!==!0&&(B=ie),Ye.resetTextureUnits();let he=B.fog,Se=$.isMeshStandardMaterial?B.environment:null,Ie=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:hr,Ee=($.isMeshStandardMaterial?Tt:Ct).get($.envMap||Se),Ve=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,We=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Be=!!Y.morphAttributes.position,it=!!Y.morphAttributes.normal,pt=!!Y.morphAttributes.color,Rt=Ri;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Rt=y.toneMapping);let yt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,gt=yt!==void 0?yt.length:0,ze=we.get($),Et=p.state.lights;if(Te===!0&&(X===!0||M!==x)){let nn=M===x&&$.id===T;de.setState($,M,nn)}let lt=!1;$.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Et.state.version||ze.outputColorSpace!==Ie||z.isBatchedMesh&&ze.batching===!1||!z.isBatchedMesh&&ze.batching===!0||z.isBatchedMesh&&ze.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&ze.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&ze.instancing===!1||!z.isInstancedMesh&&ze.instancing===!0||z.isSkinnedMesh&&ze.skinning===!1||!z.isSkinnedMesh&&ze.skinning===!0||z.isInstancedMesh&&ze.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&ze.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&ze.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&ze.instancingMorph===!1&&z.morphTexture!==null||ze.envMap!==Ee||$.fog===!0&&ze.fog!==he||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==de.numPlanes||ze.numIntersection!==de.numIntersection)||ze.vertexAlphas!==Ve||ze.vertexTangents!==We||ze.morphTargets!==Be||ze.morphNormals!==it||ze.morphColors!==pt||ze.toneMapping!==Rt||ze.morphTargetsCount!==gt)&&(lt=!0):(lt=!0,ze.__version=$.version);let _n=ze.currentProgram;lt===!0&&(_n=Vo($,B,z));let Nr=!1,xn=!1,Ps=!1,At=_n.getUniforms(),An=ze.uniforms;if(pe.useProgram(_n.program)&&(Nr=!0,xn=!0,Ps=!0),$.id!==T&&(T=$.id,xn=!0),Nr||x!==M){pe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),At.setValue(P,"projectionMatrix",M.projectionMatrix),At.setValue(P,"viewMatrix",M.matrixWorldInverse);let fn=At.map.cameraPosition;fn!==void 0&&fn.setValue(P,te.setFromMatrixPosition(M.matrixWorld)),Ae.logarithmicDepthBuffer&&At.setValue(P,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&At.setValue(P,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,xn=!0,Ps=!0)}if(z.isSkinnedMesh){At.setOptional(P,z,"bindMatrix"),At.setOptional(P,z,"bindMatrixInverse");let nn=z.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),At.setValue(P,"boneTexture",nn.boneTexture,Ye))}z.isBatchedMesh&&(At.setOptional(P,z,"batchingTexture"),At.setValue(P,"batchingTexture",z._matricesTexture,Ye),At.setOptional(P,z,"batchingIdTexture"),At.setValue(P,"batchingIdTexture",z._indirectTexture,Ye),At.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&At.setValue(P,"batchingColorTexture",z._colorsTexture,Ye));let wn=Y.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&ue.update(z,Y,_n),(xn||ze.receiveShadow!==z.receiveShadow)&&(ze.receiveShadow=z.receiveShadow,At.setValue(P,"receiveShadow",z.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(An.envMap.value=Ee,An.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(An.envMapIntensity.value=B.environmentIntensity),xn&&(At.setValue(P,"toneMappingExposure",y.toneMappingExposure),ze.needsLights&&h0(An,Ps),he&&$.fog===!0&&se.refreshFogUniforms(An,he),se.refreshMaterialUniforms(An,$,O,V,p.state.transmissionRenderTarget[M.id]),gs.upload(P,Uf(ze),An,Ye)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(gs.upload(P,Uf(ze),An,Ye),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&At.setValue(P,"center",z.center),At.setValue(P,"modelViewMatrix",z.modelViewMatrix),At.setValue(P,"normalMatrix",z.normalMatrix),At.setValue(P,"modelMatrix",z.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let nn=$.uniformsGroups;for(let fn=0,Ul=nn.length;fn<Ul;fn++){let nr=nn[fn];Je.update(nr,_n),Je.bind(nr,_n)}}return _n}function h0(M,B){M.ambientLightColor.needsUpdate=B,M.lightProbe.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function u0(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,B,Y){let $=we.get(M);$.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),we.get(M.texture).__webglTexture=B,we.get(M.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,B){let Y=we.get(M);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0};let f0=P.createFramebuffer();this.setRenderTarget=function(M,B=0,Y=0){U=M,A=B,R=Y;let $=!0,z=null,he=!1,Se=!1;if(M){let Ee=we.get(M);if(Ee.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(P.FRAMEBUFFER,null),$=!1;else if(Ee.__webglFramebuffer===void 0)Ye.setupRenderTarget(M);else if(Ee.__hasExternalTextures)Ye.rebindTextures(M,we.get(M.texture).__webglTexture,we.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Be=M.depthTexture;if(Ee.__boundDepthTexture!==Be){if(Be!==null&&we.has(Be)&&(M.width!==Be.image.width||M.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(M)}}let Ve=M.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Se=!0);let We=we.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(We[B])?z=We[B][Y]:z=We[B],he=!0):M.samples>0&&Ye.useMultisampledRTT(M)===!1?z=we.get(M).__webglMultisampledFramebuffer:Array.isArray(We)?z=We[Y]:z=We,w.copy(M.viewport),N.copy(M.scissor),H=M.scissorTest}else w.copy(_e).multiplyScalar(O).floor(),N.copy(q).multiplyScalar(O).floor(),H=K;if(Y!==0&&(z=f0),pe.bindFramebuffer(P.FRAMEBUFFER,z)&&$&&pe.drawBuffers(M,z),pe.viewport(w),pe.scissor(N),pe.setScissorTest(H),he){let Ee=we.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ee.__webglTexture,Y)}else if(Se){let Ee=B;for(let Ve=0;Ve<M.textures.length;Ve++){let We=we.get(M.textures[Ve]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ve,We.__webglTexture,Y,Ee)}}else if(M!==null&&Y!==0){let Ee=we.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ee.__webglTexture,Y)}T=-1},this.readRenderTargetPixels=function(M,B,Y,$,z,he,Se,Ie=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=we.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee){pe.bindFramebuffer(P.FRAMEBUFFER,Ee);try{let Ve=M.textures[Ie],We=Ve.format,Be=Ve.type;if(!Ae.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-$&&Y>=0&&Y<=M.height-z&&(M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ie),P.readPixels(B,Y,$,z,Fe.convert(We),Fe.convert(Be),he))}finally{let Ve=U!==null?we.get(U).__webglFramebuffer:null;pe.bindFramebuffer(P.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(M,B,Y,$,z,he,Se,Ie=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=we.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Se!==void 0&&(Ee=Ee[Se]),Ee)if(B>=0&&B<=M.width-$&&Y>=0&&Y<=M.height-z){pe.bindFramebuffer(P.FRAMEBUFFER,Ee);let Ve=M.textures[Ie],We=Ve.format,Be=Ve.type;if(!Ae.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,it),P.bufferData(P.PIXEL_PACK_BUFFER,he.byteLength,P.STREAM_READ),M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ie),P.readPixels(B,Y,$,z,Fe.convert(We),Fe.convert(Be),0);let pt=U!==null?we.get(U).__webglFramebuffer:null;pe.bindFramebuffer(P.FRAMEBUFFER,pt);let Rt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await xp(P,Rt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,it),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,he),P.deleteBuffer(it),P.deleteSync(Rt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,B=null,Y=0){let $=Math.pow(2,-Y),z=Math.floor(M.image.width*$),he=Math.floor(M.image.height*$),Se=B!==null?B.x:0,Ie=B!==null?B.y:0;Ye.setTexture2D(M,0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,Se,Ie,z,he),pe.unbindTexture()};let d0=P.createFramebuffer(),p0=P.createFramebuffer();this.copyTextureToTexture=function(M,B,Y=null,$=null,z=0,he=null){he===null&&(z!==0?(es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=z,z=0):he=0);let Se,Ie,Ee,Ve,We,Be,it,pt,Rt,yt=M.isCompressedTexture?M.mipmaps[he]:M.image;if(Y!==null)Se=Y.max.x-Y.min.x,Ie=Y.max.y-Y.min.y,Ee=Y.isBox3?Y.max.z-Y.min.z:1,Ve=Y.min.x,We=Y.min.y,Be=Y.isBox3?Y.min.z:0;else{let wn=Math.pow(2,-z);Se=Math.floor(yt.width*wn),Ie=Math.floor(yt.height*wn),M.isDataArrayTexture?Ee=yt.depth:M.isData3DTexture?Ee=Math.floor(yt.depth*wn):Ee=1,Ve=0,We=0,Be=0}$!==null?(it=$.x,pt=$.y,Rt=$.z):(it=0,pt=0,Rt=0);let gt=Fe.convert(B.format),ze=Fe.convert(B.type),Et;B.isData3DTexture?(Ye.setTexture3D(B,0),Et=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ye.setTexture2DArray(B,0),Et=P.TEXTURE_2D_ARRAY):(Ye.setTexture2D(B,0),Et=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let lt=P.getParameter(P.UNPACK_ROW_LENGTH),_n=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Nr=P.getParameter(P.UNPACK_SKIP_PIXELS),xn=P.getParameter(P.UNPACK_SKIP_ROWS),Ps=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,yt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ve),P.pixelStorei(P.UNPACK_SKIP_ROWS,We),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Be);let At=M.isDataArrayTexture||M.isData3DTexture,An=B.isDataArrayTexture||B.isData3DTexture;if(M.isDepthTexture){let wn=we.get(M),nn=we.get(B),fn=we.get(wn.__renderTarget),Ul=we.get(nn.__renderTarget);pe.bindFramebuffer(P.READ_FRAMEBUFFER,fn.__webglFramebuffer),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ul.__webglFramebuffer);for(let nr=0;nr<Ee;nr++)At&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,we.get(M).__webglTexture,z,Be+nr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,we.get(B).__webglTexture,he,Rt+nr)),P.blitFramebuffer(Ve,We,Se,Ie,it,pt,Se,Ie,P.DEPTH_BUFFER_BIT,P.NEAREST);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||we.has(M)){let wn=we.get(M),nn=we.get(B);pe.bindFramebuffer(P.READ_FRAMEBUFFER,d0),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,p0);for(let fn=0;fn<Ee;fn++)At?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,wn.__webglTexture,z,Be+fn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,wn.__webglTexture,z),An?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,nn.__webglTexture,he,Rt+fn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,nn.__webglTexture,he),z!==0?P.blitFramebuffer(Ve,We,Se,Ie,it,pt,Se,Ie,P.COLOR_BUFFER_BIT,P.NEAREST):An?P.copyTexSubImage3D(Et,he,it,pt,Rt+fn,Ve,We,Se,Ie):P.copyTexSubImage2D(Et,he,it,pt,Ve,We,Se,Ie);pe.bindFramebuffer(P.READ_FRAMEBUFFER,null),pe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else An?M.isDataTexture||M.isData3DTexture?P.texSubImage3D(Et,he,it,pt,Rt,Se,Ie,Ee,gt,ze,yt.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Et,he,it,pt,Rt,Se,Ie,Ee,gt,yt.data):P.texSubImage3D(Et,he,it,pt,Rt,Se,Ie,Ee,gt,ze,yt):M.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,he,it,pt,Se,Ie,gt,ze,yt.data):M.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,he,it,pt,yt.width,yt.height,gt,yt.data):P.texSubImage2D(P.TEXTURE_2D,he,it,pt,Se,Ie,gt,ze,yt);P.pixelStorei(P.UNPACK_ROW_LENGTH,lt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_n),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Nr),P.pixelStorei(P.UNPACK_SKIP_ROWS,xn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ps),he===0&&B.generateMipmaps&&P.generateMipmap(Et),pe.unbindTexture()},this.initRenderTarget=function(M){we.get(M).__webglFramebuffer===void 0&&Ye.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ye.setTextureCube(M,0):M.isData3DTexture?Ye.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ye.setTexture2DArray(M,0):Ye.setTexture2D(M,0),pe.unbindTexture()},this.resetState=function(){A=0,R=0,U=null,pe.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};function pu(n){if(!Number.isSafeInteger(n)||n<0)return[];let e=[];for(let t of n<=5?[1]:[100,50,10,5,1])for(;n>=t;)e.push(t),n-=t;return e}function vb(n){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.translate(128,128),t.rotate(-Math.PI/2);let i=n===1?"#693209":n===5?"#194940":"#671f2a",r=t.createLinearGradient(-96,-100,66,122);for(let[c,h]of[[0,"#ffec9c"],[.27,"#daa13c"],[.53,"#fff1a5"],[.73,"#efb447"],[1,"#a25516"]])r.addColorStop(c,h);function s(c,h,l=0,u=0){t.fillStyle=h,t.beginPath(),t.arc(l,u,c,0,Math.PI*2),t.fill()}s(128,r),s(119,"#915116"),s(115,r);for(let c=0;c<28;c++)t.rotate(Math.PI/14),s(5,"#814316",0,-104),s(4,"#fff4ad",-1,-105);s(95,"#92430b"),s(90,n===1?r:i);let o=n<10?156:n<100?119:85;t.font="bold "+o+"px Georgia,serif",t.textAlign="center",t.fillStyle="#fff2a4",t.fillText(n,2,4+o*.34),t.fillStyle=n===1?i:r,t.fillText(n,0,o*.34);let a=new ni(e);return a.colorSpace=Lt,new pr({map:a,specular:7688744,shininess:28})}function bb(){let n=document.createElement("canvas"),e=n.getContext("webgl2",{alpha:!0,antialias:!0});if(!e)return;n.id="money-pieces",n.setAttribute("aria-hidden","true"),document.body.append(n);let t=new _s({context:e,canvas:n,alpha:!0,antialias:!0});t.setClearColor(0,0);let i=new qn,r=new Zn(0,1,1,0,.1,3e3);r.position.z=1600;let s=new wi(16773327,2.05);s.position.set(-2,5,3),i.add(s,new $n(16777215,16759908,1.84));let o=new pr({color:12878373,specular:16771999,shininess:22}),a=new Yn(1,1,.23,60),c=new dr(.966,.039,6,56),h=new pr({color:16767865,shininess:50}),l=new Map,u=new Nt;i.add(u);let f=0,d=0;return{begin(){(innerWidth!==f||innerHeight!==d)&&(f=innerWidth,d=innerHeight,t.setPixelRatio(Math.min(devicePixelRatio,1.65)),t.setSize(f,d,!1),r.right=f,r.top=d,r.updateProjectionMatrix()),u.clear()},add(g,_,m,p,S,b=0){if(!l.has(g)){let A=vb(g);l.set(g,new mt(a,[o,A,A]))}let y=l.get(g).clone(),E=new mt(c,h);E.rotation.x=-Math.PI/2,E.position.y=.117,y.add(E),y.scale.setScalar(p),y.position.set(_,d-m,S),y.rotation.set(1+b,.035*Math.sin(_),0),u.add(y)},end(){t.render(i,r)}}}var qc=n=>{let e=n.getBoundingClientRect();return{x:e.left+e.width/2,y:e.top+e.height/2,w:e.width,h:e.height}};function Jp(){let n,e,t=[],i,r=[],s=!1,o=matchMedia("(prefers-reduced-motion: reduce)"),a=document.createElement("div");a.id="coin-fallback",a.setAttribute("aria-hidden","true"),document.body.append(a);let c={begin(){a.replaceChildren()},add(_,m,p,S,b,y=0){let E=document.createElement("i");E.textContent=_,E.style.cssText="left:"+m+"px;top:"+p+"px;width:"+2*S+"px;height:"+2*S+"px;font-size:"+S*(_>9?.78:1.2)+"px;transform:translate(-50%,-50%) rotateX("+(y+.51)+"rad)",a.append(E)},end(){}},h=()=>document.querySelector(".cash-coins"),l=()=>document.querySelector(".bill-coins");function u(){if(!n){try{n=bb()}catch{}n??=c}r=[];for(let _ of[h(),l()]){if(!_)continue;let{x:m,y:p,w:S,h:b}=qc(_),y=pu(Number(_.dataset.value));if(!S||!b||!y.length)continue;let E=_.closest(".slip")?.getBoundingClientRect();if(E&&(p-b/2<E.top||p+b/2>E.bottom))continue;let A=Math.min(y.length,5),R=Math.min(b*.47,S/(2+1.14*(A-1)),27),U=Math.min(R*1.6,(S-2*R)/Math.max(1,A-1));y.forEach((T,x)=>{let w=Math.min(x,A-1),N=x-w;r.push([T,m+(w-(A-1)/2)*U,p+Math.min(4,y.length/A*1.4)-Math.min(4,N)*2,R,50+x*R*.8])})}f()}function f(){if(cancelAnimationFrame(e),!n)return;let _=performance.now();n.begin();for(let m of r)n.add(...m);t=t.filter(m=>_<m.start+630);for(let{start:m,n:p,from:S,to:b}of t){if(_<m)continue;let y=(_-m)/630,E=1-(1-y)**2,A=S.x+(b.x-S.x)*E,R=Math.sin(y*Math.PI),U=S.y+(b.y-S.y)*E-R*Math.min(92,innerHeight*.11);n.add(p,A,U,14+9*R,420+R*150,Math.PI*2*y)}i?.moved&&i.list.forEach((m,p)=>{let S=p-(i.list.length-1)/2;n.add(m,i.x+S*13,i.y-9-2*p,22,800+p*18)}),n.end(),t.length&&(e=requestAnimationFrame(f))}function d(_,m,p){if(i=null,!h()){t=[],n&&u();return}if(u(),!_||o.matches)return;let S=qc(p||h()),b=m||qc(document.querySelector("aside h2")||document.querySelector("aside"));function y(E,A,R,U=0){for(let[T,x]of pu(E).entries())t.push({n:x,from:A,to:R,start:performance.now()+U+T*82})}y(_.spent,S,b),y(_.income,b,S,_.spent?565:0),t.length&&f()}window.addEventListener("resize",()=>{n&&u()}),document.addEventListener("scroll",()=>{l()&&u()},!0),document.addEventListener("pointerdown",_=>{let m=_.target.closest("[data-transfer]");if(!m||!_.isPrimary||_.button!==0)return;let p=document.querySelector("[data-drop]");if(!p)return;let S=Number(m.dataset.transfer);i={id:_.pointerId,x:_.clientX,y:_.clientY,list:pu(S),target:p},m.setPointerCapture(_.pointerId)}),document.addEventListener("pointermove",_=>{!i||_.pointerId!==i.id||!i.moved&&Math.hypot(_.clientX-i.x,_.clientY-i.y)<7||(i.moved=!0,i.x=_.clientX,i.y=_.clientY,i.target.classList.add("receiving"),f())});function g(_){if(!i||_.pointerId!==i.id)return;let{moved:m,target:p}=i;p.classList.remove("receiving"),i=null,f(),!(!m||_.type==="pointercancel")&&(s=!0,setTimeout(()=>s=!1,0),p.contains(document.elementFromPoint(_.clientX,_.clientY))&&document.querySelector('[data-do="settle"]')?.click())}return document.addEventListener("pointerup",g),document.addEventListener("pointercancel",g),document.addEventListener("click",_=>{s&&_.isTrusted&&_.stopImmediatePropagation()},!0),{refresh:d,point:qc}}var mu=n=>n>0?"+"+n:String(n).replace("-","\u2212"),jp=(n,e)=>'<div class="charge"><span>'+sn(n)+'</span><b class="'+(e>0?"earned":"")+'">'+mu(e)+" \u5143</b></div>",Kp=(n,e)=>'<span class="'+e+'" data-value="'+n+'" aria-hidden="true">'+(n?"":"\u7A7A")+"</span>";function Qp(n,e,t){let i=n.ps[e],{paid:r,rate:s,count:o,total:a}=Cn(n,i),c=i.book?.entries[0],h=c?c.title+" "+mu(c.after-c.before):"\u5F00\u5C40\u8D44\u91D1";return'<button class="cashtray" '+(t?.spent?'data-transfer="'+t.spent+'"':t?.income?"data-drop":"")+' data-do="book:'+e+'" aria-label="\u6211\u7684\u94B1\u76D8\uFF0C\u73B0\u6709 '+i.money+' \u5143\uFF0C\u67E5\u770B\u8D26\u7C3F">'+Kp(i.money,"cash-coins")+'<span class="balance"><small>\u6211\u7684\u94B1\u76D8</small><strong>'+i.money+' <em>\u5143</em></strong></span><span class="lastmoney"><small>\u6700\u8FD1\u4E00\u7B14</small>'+h+'</span><span class="dues"><small>'+(r?"\u5DF2\u6536":o+" \u5BA2 \xD7 "+s+" \u5143")+"</small>"+(r?"\u5230\u8D26 ":"\u5F85\u6536 ")+"<b>"+a+'</b></span><span class="book-spine">\u8D26\u7C3F</span></button>'}function em(n,e,t,i){let r=n.ps[e],s=r.book??{opening:r.money,earned:0,spent:0,entries:[]},o=Cn(n,r);return'<div class="tabs">'+n.ps.map(a=>'<button data-do="book:'+a.id+'" class="'+(a.id===e?"sel":"")+'">'+rt[a.id]+(a.id===t?" \xB7 \u6211":"")+"</button>").join("")+'</div><div class="statement"><h3>\u73B0\u6709 '+r.money+" \u5143\u3000\u6298\u7B97 "+Math.floor(r.money/5)+" \u58F0\u671B</h3><p>\u671F\u521D "+s.opening+" \u5143\u3000\u6536\u5165 +"+s.earned+" \u5143\u3000\u652F\u51FA \u2212"+s.spent+" \u5143</p><p>\u6BCF\u5269 5 \u5143\u5728\u7EC8\u5C40\u5F97 1 \u5206\u3002"+(o.paid?"\u672C\u6B21\u9910\u8D39\u5DF2\u5165\u8D26\u3002":"\u5173\u5E97\u8FD8\u53EF\u6536 "+o.due+" \u5143\u3002")+"</p>"+(e===t?'<button data-do="fast" class="speed">'+(i?"\u5DF2\u5F00\u5FEB\u901F\u7ED3\u7B97 \xB7 \u70B9\u6B64\u6062\u590D\u9010\u7B14\u786E\u8BA4":"\u9010\u7B14\u786E\u8BA4\u6536\u4ED8\u6B3E \xB7 \u70B9\u6B64\u5F00\u542F\u5FEB\u901F\u7ED3\u7B97")+"</button>":"")+"<h3>\u6536\u652F\u6D41\u6C34</h3>"+(r.book?"":"<p>\u65E7\u5B58\u6863\u4ECE\u672C\u6B21\u4F59\u989D\u5F00\u59CB\u8BB0\u8D26\u3002</p>")+(s.entries.length?s.entries.map(a=>"<details><summary>\u7B2C "+a.round+" \u8F6E\u3000"+a.title+"\u3000<strong>"+mu(a.after-a.before)+" \u5143</strong></summary>"+a.lines.map(c=>jp(...c)).join("")+'<div class="charge">\u4F59\u989D\u53D8\u5316<b>'+a.before+" \u2192 "+a.after+" \u5143</b></div></details>").join(""):"<p>\u8FD8\u6CA1\u6709\u6536\u652F\u3002\u5148\u53BB\u5E02\u96C6\u96C7\u4E50\u624B\uFF0C\u6216\u63A5\u5BA2\u540E\u5173\u5E97\u6536\u6B3E\u3002</p>")+"<p>\u4FDD\u7559\u6700\u8FD1 36 \u7B14\u660E\u7EC6\uFF0C\u7D2F\u8BA1\u6536\u652F\u5305\u542B\u66F4\u65E9\u7684\u4EA4\u6613\u3002</p></div>"}function tm(n,e){let t=n.spent>0,i=t?n.spent:n.income,r=i?t?"\u5C06\u94B1\u76D8\u91CC\u7684\u91D1\u5E01\u62D6\u5230\u8FD9\u91CC\uFF0C\u6216\u70B9\u4E0B\u65B9\u4ED8\u6B3E":"\u5C06\u91D1\u5E01\u62D6\u8FDB\u6211\u7684\u94B1\u76D8\uFF0C\u6216\u70B9\u4E0B\u65B9\u6536\u6B3E":"\u672C\u6B21\u6CA1\u6709\u9910\u8D39";return'<div class="bill-top"><h2>'+n.title+'</h2><button data-do="back">\u8FD4\u56DE</button></div><div class="slip" '+(t?"data-drop":"")+'><div class="serial">CASA DE FADO\u3000 \xB7\u3000 \u7B2C '+e+" \u8F6E</div>"+n.lines.map(s=>jp(...s)).join("")+'<div class="charge subtotal">\u94B1\u76D8\u4F59\u989D<b>'+n.before+" \u2192 "+n.after+" \u5143</b></div>"+(i?'<button class="coin-pad" data-do="settle" '+(t?"":'data-transfer="'+i+'"')+">"+Kp(i,"bill-coins")+"<strong>"+i+" \u5143</strong></button>":"")+"<small>"+r+'</small></div><button class="commit" data-do="settle">'+(t?"\u652F\u4ED8 "+i+" \u5143":i?"\u6536\u53D6 "+i+" \u5143":"\u786E\u8BA4\u5173\u5E97")+"</button>"}function nm(n){let e=n.ps[n.actor];if(n.phase==="place"&&e.money<2){let{due:i}=Cn(n,e);return'<div class="tip">'+(i?"\u5173\u5E97\u53EF\u6536 "+i+" \u5143\u3002\u82E5\u5173\u5E97\u683C\u6709\u4EBA\uFF0C\u5148\u628A\u4ED6\u8C03\u8D70\u3002":"\u96C7\u4E50\u624B\u81F3\u5C11\u8981 2 \u5143\u3002\u5148\u4E0A\u8857\u63A5\u5BA2\uFF0C\u5173\u5E97\u6536\u9910\u8D39\u3002")+"</div>"}if(n.phase!=="action"||n.destination>=2)return"";let t=n.market.slice(n.destination,n.destination+2).flat().filter(i=>!e.band[i.type]&&It(i)<6&&dn(i)>e.money&&(!i.id||!e.band.some(r=>r?.id))).sort((i,r)=>dn(i)-dn(r))[0];return t?'<div class="tip">'+t.name+" \u8981 "+dn(t)+" \u5143\uFF0C\u8FD8\u5DEE "+(dn(t)-e.money)+" \u5143\u3002\u5F85\u6536\u9910\u8D39\u8981\u5173\u5E97\u540E\u624D\u80FD\u7528\u3002</div>":""}function im(n,e,t,i){let[r,s]=e;if(t=sn(t),i=sn(i),r==="seat"&&(i=Fr(e.slice(3))+" \u2192 "+i.split(" \u2192 ")[1]),r==="clap"&&(i=Fr(e.slice(2))),r==="place"){let h=Wo(s),l=n.board[s][0],u=l?'<i class="worker owner'+l.owner+'"></i>':"";return'<span class="medal">'+h+"</span><b>"+t+"</b>"+u+"<small>"+i+"</small>"}let o=ks(n,e);if(!o)return"<b>"+t+"</b><small>"+i+"</small>";let a=o.spent||o.income;return"<b>"+(["bar","bonusNote","raise"].includes(r)?t:r==="critic"?t.split(" \xB7 ")[0]:o.title)+"</b><small>"+i+'</small><span class="tag '+(o.spent?"out":"in")+'">'+(a?(o.spent?"\u4ED8 ":"\u6536 ")+a+" \u5143":"0 \u5143")+"</span>"}function sm(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new qt,h=0;for(let l=0;l<n.length;++l){let u=n[l],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,d,l),h+=d}}if(t){let l=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+l);l+=n[f].attributes.position.count}c.setIndex(u)}for(let l in s){let u=rm(s[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,u)}for(let l in o){let u=o[l][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[l].length;++_)d.push(o[l][_][f]);let g=rm(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(g)}}return c}function rm(n){let e,t,i,r=-1,s=0;for(let h=0;h<n.length;++h){let l=n[h];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=l.normalized),i!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=l.gpuType),r!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*t}let o=new e(s),a=new Wt(o,t,i),c=0;for(let h=0;h<n.length;++h){let l=n[h];if(l.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=l.count;f<d;f++)for(let g=0;g<t;g++){let _=l.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(l.array,c);c+=l.count*t}return r!==void 0&&(a.gpuType=r),a}var ci=Math.PI,Le=15314e3,qe=16245949,ht=7812903,ot=1511718,Sb=new Ln,Mb=new lo(1,20,14),Tb=new Yn(1,1,1,20),gu=new Map;function st(n,e=0,t=0,i=0){let r=new Nt;return r.position.set(e,t,i),n.add(r),r}function Tr(n,e,t,i,r,s,o,a,c,h=0){gu.has(t)||gu.set(t,t.isMaterial?t:new ii({color:t,roughness:t===Le?.31:.75,metalness:t===Le?.48:.03}));let l=new mt(e,gu.get(t));return l.position.set(i,r,s),l.scale.set(o,a,c),l.rotation.z=h,l.castShadow=l.receiveShadow=!0,n.add(l),l}var ne=(n,...e)=>Tr(n,Sb,...e),ge=(n,...e)=>Tr(n,Mb,...e),ae=(n,e,t,i,r,s,o)=>Tr(n,Tb,e,t,i,r,s,o,s);function Eo(n,e,t,...i){let r=new cs(i.map(s=>new L(...s)));return Tr(n,new ho(r,20,t,8),e,0,0,0,1,1,1)}function Yc(n,e,t,i,r,s,o){let a=new mo(e,t,i);return a.position.set(r,s,o),n.add(a),a}function Mn(n){let e=new Map;n.updateMatrixWorld(),n.traverse(i=>{i.isMesh&&(e.has(i.material)||e.set(i.material,[]),e.get(i.material).push(i.geometry.clone().applyMatrix4(i.matrixWorld)))});let t=[];n.traverse(i=>{i.isLight&&t.push(i)});for(let i of t)n.attach(i);for(let i of[...n.children])i.isLight||n.remove(i);for(let[i,r]of e){let s=new mt(sm(r),i);s.castShadow=s.receiveShadow=!0,n.add(s),r.forEach(o=>o.dispose())}}function Ii(n=29,e=13){let t=document.createElement("canvas");t.width=t.height=256;let i=t.getContext("2d");i.fillStyle="#ede4cf",i.fillRect(0,0,256,256),i.save(),i.strokeStyle="#144075",i.lineWidth=5,i.strokeRect(4,4,248,248),i.translate(128,128);function r(o,a,c,h){i.fillStyle=h,i.beginPath(),i.ellipse(0,o,a,c,0,0,ci*2),i.fill()}for(let o=0;o<8;o++)i.rotate(ci/4),r(-59,17,46,"#184582"),r(-54,7,25,"#b5d6df"),o%2===0&&(r(-162,38,42,"#164580"),r(-151,19,27,"#6096b9"));r(0,23,23,"#ce8933"),r(0,14,14,"#0b3879"),i.restore();let s=new ni(t);return s.wrapS=s.wrapT=Kr,s.repeat.set(n,e),s.colorSpace=Lt,new ii({map:s})}var om,$c;function am(){if($c)return $c;let n=document.createElement("canvas");n.width=1024,n.height=640;let e=n.getContext("2d");e.fillStyle="#806e5d",e.fillRect(0,0,1024,640);for(let i=-5;i<60;i++)for(let r=-2;r<104;r++){let s=r*10+i%2*4,o=h=>32*Math.sin(h*ci/134),a=i*12,c=Math.sin(i*67+r*7)*1.43;e.beginPath(),e.moveTo(s,a+o(s)),e.lineTo(s+9,a+o(s+9)+c),e.lineTo(s+9,a+11+o(s+9)),e.lineTo(s,a+11+o(s)+c),e.closePath(),e.fillStyle=(i+15)%10<3?c>0?"#232236":"#353444":c>0?"#f4e1b7":"#dfcba8",e.fill()}let t=new ni(n);return t.colorSpace=Lt,t.anisotropy=4,$c=new ii({map:t,roughness:.85}),$c}function Zc(n,e,t,i,r,s=!1){ne(n,qe,e,t,i,r,.054,.29);for(let a of[.07,.314])ne(n,ot,e,t+a,i+.13,r,.033,.028);let o=Math.floor(r/.13);for(let a=0;a<=o;a++)ne(n,ot,e-r/2+a*r/o,t+.19,i+.13,.021,.27,.026);if(s)for(let a of[-1,1]){let c=e+a*r*.32;ne(n,10699817,c,t+.094,i+.15,.232,.105,.131),ge(n,1986865,c,t+.186,i+.156,.163,.088,.094);for(let h=-1;h<=1;h++)ge(n,h?13375801:16757844,c+h*.069,t+.242,i+.223,.044,.048,.036)}}function _u(n,e,t,i,r){let s=[12275756,13657666,10894884,12867624][r%4];for(let o of[-1,1]){let c=ne(n,s,0,t+.18,i*o*.488,e,.11,i*1.12);c.rotation.x=o*.404;for(let h=0;h<e/.15;h++){let l=ne(n,h%3?14909006:12935994,-e/2+.054+h*.15,t+.249,i*o*.488,.058,.052,i*1.13);l.rotation.x=o*.404}for(let h=1;h<5;h++){let l=ne(n,9978668,0,t+.246-h*i*.083,o*i*h*.194,e,.018,.022);l.rotation.x=o*.404}}ne(n,14710854,0,t+.25+i*.21,0,e+.04,.098,.108)}function Jc(n,e,t){om??=Ii(11,10);let i=[2.03,1.94,2.155,2.04,2.16,1.955,2.16,1.99][e],r=[14723400,15779719,12023127,8498585,16376255,9153465,14987675,16044149][e],s=[480329,8332848,2183241,1130069][e%4];ne(n,[1,3,7].includes(e)?om:r,0,i/2,0,2.52,i,1.68),ne(n,qe,0,i-.055,.876,2.58,.12,.157),ne(n,qe,0,.081,.899,2.51,.16,.139);for(let o of[-1,1]){let a=o*.781;ne(n,qe,o*1.195,i/2,.859,.11,i,.082),ne(n,qe,a,.62,.859,.591,.905,.143),ne(n,s,a,.627,.941,.465,.812,.046),ne(n,t,a,.637,.965,.384,.733,.038),ne(n,ht,a,.639,.999,.03,.769,.029),ne(n,ht,a,.774,.999,.393,.041,.029);for(let c of[-1,1])ne(n,s,a+.29*c,.664,.997,.112,.791,.047);e%2===0&&Zc(n,a,.207,1.055,.665,!0)}ne(n,qe,0,.54,.881,.72,1.09,.098),ge(n,qe,0,1.071,.881,.358,.307,.05),ge(n,t,0,1.023,.93,.284,.25,.042),ne(n,s,0,.492,.951,.574,.993,.053);for(let o=-1;o<=1;o++)ne(n,t,o*.145,.737,.981,.109,.36,.037);for(let o of[-1,1])ne(n,ht,o*.121,.311,.986,.185,.334,.026);if(ge(n,Le,.203,.495,1.016,.036,.041,.034),e%2===1||e===4)for(let o=-5;o<=5;o++){let a=ne(n,o%2===0?qe:s,o*.213,1.155,1.037,.215,.065,.48);a.rotation.x=.29,ge(n,o%2===0?qe:s,o*.213,1.066,1.26,.105,.085,.046)}_u(n,2.64,i+.013,.937,e),ne(n,qe,e%3?.78:-.82,i+.39,-.353,.204,.764,.256),ne(n,Eb(e),e%3?.78:-.82,i+.792,-.353,.29,.084,.313)}function Eb(n){return n%2?12608328:12013105}function jc(n,e,t,i,r){ae(n,qe,e,t,i,.193,.045),ae(n,2969997,e,t+.028,i,.168,.016),ae(n,qe,e,t+.04,i,.144,.011),ge(n,11501653,e,t+.065,i,.127,.029,.047),ge(n,16435275,e+.05,t+.069,i+.071,.045,.015,.036),ne(n,12175823,e-.21,t+.012,i,.023,.02,.295);let s=e+(r%2?.23:-.12);ae(n,qe,s,t+.097,i-.197,.018,.146),ge(n,9246512,s,t+.205,i-.197,.072,.08,.072),ae(n,Le,s,t+.25,i-.197,.073,.015)}var xu=[1150125,12794187,2655312,14907424],Kc=[11911114,1644328,10047515,16108144],cm=new Xt({color:16770728});function lm(n){let e=new Map,t=new Ai(1,1),i=new bn({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 pt; void main(){pt=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 pt; void main(){gl_FragColor=vec4(.035,.01,.015,.78*(1.-smoothstep(.12,.5,length(pt))));}"});function r(d,g){let _=new mt(t,i);_.rotation.x=-Math.PI/2,_.position.set(.085,.007,.035),_.scale.set(g,g,1),d.add(_)}function s(d,g,_){if(!e.has(g)){let p=new Nt;_(p),Mn(p),e.set(g,p)}let m=e.get(g).clone();return m.userData.round=!["town","market","guests"].includes(g)&&!g.startsWith("stand")&&!g.startsWith("shop"),m.userData.round&&r(m,g.startsWith("table")?3.1:1.65),d.add(m),m}function o(d,g,_){return s(d,_+g,m=>{let p=_==="worker",S=_==="critic";ae(m,ht,0,.075,0,.49,.15),ae(m,Le,0,.15,0,.48,.07),ae(m,g,0,.2,0,.43,.06);for(let b of[-1,1])ge(m,ot,b*.135,.28,.048,.119,.085,.17),ae(m,ot,b*.125,.42,0,.105,.32),ge(m,g,b*.3,.805,0,.104,.243,.116,b*.24),ge(m,15310440,b*.345,.614,.025,.085,.1,.09);ge(m,g,0,.78,0,.322,.41,.245),ne(m,qe,0,.949,.227,.13,.21,.036);for(let b of[-1,1])ge(m,S?ot:10626345,b*.058,1.004,.251,.069,.046,.024,b*.25);ge(m,16168312,0,1.313,.02,.318,.345,.302),ge(m,3742745,0,1.466,-.039,.334,.248,.316);for(let b of[-1,1])ge(m,ot,.122*b,1.304,.299,.025,.046,.022),ge(m,15241064,.181*b,1.22,.265,.059,.034,.022);(p||S)&&(ae(m,S?ot:g,0,1.617,0,.401,.062),ae(m,S?ot:g,0,1.731,0,.306,S?.33:.2),ae(m,Le,0,1.682,0,.313,.047)),S&&ne(m,qe,.27,.826,.247,.34,.399,.055,.18),p&&ne(m,qe,0,.641,.227,.421,.27,.051)})}function a(d,g){return s(d,"band"+g,_=>{let m=n(_,["joao","vital","marina"][g]);m.root.scale.setScalar(.687),m.root.position.y=.133,ae(_,ht,0,.058,0,.604,.117),ae(_,Le,0,.125,0,.591,.053),ae(_,[2058610,9377334,3629896][g],0,.155,0,.566,.023)})}function c(d,g){return s(d,"table"+g,_=>{ae(_,ht,0,.38,0,.22,.76),ae(_,Le,0,.73,0,1.08,.12),ae(_,9969979,0,.812,0,1.046,.075),ae(_,qe,0,1,0,.071,.32),ge(_,cm,0,1.214,0,.063,.123,.063);for(let m=0;m<g;m++){let p=m*Math.PI*2/g+.16,S=Math.cos(p),b=Math.sin(p);jc(_,S*.722,.87,b*.722,m),ae(_,ht,S*1.31,.237,b*1.31,.292,.471),ae(_,1667171,S*1.31,.488,b*1.31,.28,.084)}})}function h(d,g){return s(d,g,_=>{ne(_,3217941,0,-.276,0,12.5,.4,15.15),ne(_,Le,0,-.089,0,12.27,.08,14.98),ne(_,g==="market"?5579050:1131327,0,-.044,0,12.12,.084,14.81);let m=Ii(18,1);for(let p of[-1,1])ne(_,m,0,.012,7.11*p,12.08,.04,.47),ne(_,Le,0,.033,6.835*p,12.02,.038,.059),ne(_,Le,5.94*p,.024,0,.045,.049,14.21);for(let p of[-2.62,1.98])ne(_,ht,0,.004,p,11.82,.048,.16),ne(_,Le,0,.032,p,11.82,.028,.035);if(g==="town")for(let p of[-3.846,0,3.846])ae(_,Le,p,.045,4.82,1.142,.036),ae(_,1650737,p,.065,4.82,1.106,.041),ae(_,2315857,p,.091,4.82,.979,.032);if(g==="market"){for(let p=0;p<14;p++)ne(_,p%2?8666659:7353373,(p-6.5)*.82,.035,4.385,.807,.081,4.52);for(let p of[-1,1])for(let S=0;S<3;S++)ae(_,S%2?8655404:10821683,p*(5.58+.117*S),1.062,3.929,.155,2.14)}})}function l(d,g){return s(d,"shop"+g,_=>Jc(_,g,cm))}function u(d,g){return s(d,"stand"+g,_=>{ne(_,ht,0,.059,0,g,.121,3.3),ne(_,Le,0,.141,0,g-.071,.047,3.222),ne(_,2445905,0,.177,0,g-.141,.053,3.1)})}function f(d,g){let[_,m,p]=g.action;return["clap","dismiss","raise","post","sign"].includes(_)?a(d,m):_==="bar"||_==="return"?o(d,Kc[_==="bar"?p:3],_==="bar"?"guest":"critic"):["note","bonusNote","compose"].includes(_)?s(d,"music"+m,S=>{let b=[16766827,8249343,8454074,16746947][m];for(let y of[-.3,.3])ge(S,b,y-.15,.32+y*.25,0,.24,.169,.129,.2),ne(S,b,y,.81+y*.25,0,.094,.97,.102);ne(S,b,0,1.27,0,.712,.188,.12,.23)}):s(d,"medal",S=>{for(let b=0;b<4;b++)ae(S,Le,0,.15+b*.18,0,.53,.16);ae(S,qe,0,.783,0,.351,.033)})}return{person:o,artist:a,table:c,room:h,house:l,stand:u,reward:f}}function hm(n){let e=an(n),t=gi(n).map(o=>o.action),i=n.phase==="action"&&n.destination<2?"market":n.phase==="action"&&n.destination<4?"guests":"town",r=[],s=[];if(i==="town"){for(let o=0;o<3;o++){let a=n.board.findIndex(c=>c.some(h=>h?.owner===e.id&&h.role==="worker"&&h.id===o));r.push({key:"w"+o,id:o,from:a,enabled:n.phase==="source"?a>=0:n.phase==="place"&&(e.turns>=3||a<0),label:a<0?"\u5F85\u547D "+(o+1):Gt(a)})}for(let o of[0,1,4,7+e.id,2,3,5,6])s.push({id:o,label:Gt(o)})}else if(i==="market"){for(let o of[n.destination,n.destination+1])n.market[o].forEach((a,c)=>{let h=t.find(l=>l[0]==="hire"&&l[1]===o&&l[2]===c);r.push({key:"m"+o+"-"+c,id:c,type:o,action:h,enabled:!!h,label:a.name,cost:dn(a),fame:It(a),symbol:a.notation,promo:a.id})});rn.forEach((o,a)=>s.push({id:a,label:e.band[a]?.name||o,occupied:!!e.band[a]}))}else{for(let o of[n.destination-2,n.destination-1]){let a=n.street[o];[...a.people,...a.critic?[3]:[]].forEach((h,l)=>{let u=h===3;r.push({key:"g"+o+"-"+l,group:o,id:l,color:h,critic:u,label:u?"\u8BC4\u8BBA\u5BB6":Bn[h]+"\u5BA2",enabled:t.some(f=>f[1]===o&&(u?f[0]==="critic":f[0]==="seat"&&f.slice(3).includes(h)))})})}et.tables.forEach((o,a)=>{let c=e.tables.find(h=>h.table===a)?.people||(e.criticAt===a?[3]:null);s.push({id:a,label:a===2&&e.track<5?"\u5F85\u89E3\u9501":o+" \u4EBA\u684C"+(c?" \xB7 \u6EE1":""),occupied:c})})}return{kind:i,pieces:r,targets:s,p:e,actions:t,g:n}}function Er({kind:n,actions:e,p:t,g:i},r,s){let[o]=r;if(n==="town"){if(i.phase==="source")return e.find(h=>h[0]==="source"&&h[1]===o?.id&&i.destination===s);let c=e.find(h=>h[0]==="place"&&h[1]===s);return c?o?o.enabled?[...c,o.id]:void 0:c:void 0}if(n==="market"&&!o&&t.band[s])return e.find(c=>c[0]==="end");if(!o||r.some(c=>!c.enabled))return;if(n==="market")return o.type===s?o.action:void 0;if(r.some(c=>c.group!==o.group)||new Set(r).size!==r.length)return;if(o.critic)return r.length===1?e.find(c=>c[0]==="critic"&&c[1]===o.group&&c[2]===s):void 0;let a=r.map(c=>c.color).sort().join();return e.find(c=>c[0]==="seat"&&c[1]===o.group&&c[2]===s&&c.slice(3).sort().join()===a)}function yu(n,e,t){return e.includes(t)?e:n.kind!=="guests"||e[0]?.group!==t.group||t.critic||e[0]?.critic?[t]:[...e,t]}function um(n,e){let[t,i,r,...s]=e.action||[],{pieces:o,kind:a}=n;if(a==="town"&&(t==="place"||t==="source")){let c=o.find(h=>h.id===(t==="source"?i:r))||o.find(h=>h.enabled);if(c&&(t==="source"||n.p.turns<3||r!=null))return{pieces:[c],to:t==="source"?n.g.destination:i}}if(a==="market"&&t==="hire")return{pieces:o.filter(c=>c.type===i&&c.id===r),to:i};if(a==="guests"&&(t==="seat"||t==="critic")){let c=o.filter(l=>l.group===i),h=(t==="critic"?[3]:s).map(l=>{let u=c.findIndex(f=>f.color===l);return u>=0?c.splice(u,1)[0]:null});if(h.every(Boolean))return{pieces:h,to:r}}}var ys=.64,pm=Math.sqrt(1-ys*ys),fm=[-2.93,-.026,2.94],dm=(n,e)=>11.54*((n+.5)/e-.5),li=(n,e,t,i=1,r=0)=>(n.position.set(e,r,(t+pm*r)/ys),n.scale.setScalar(i),n);function mm(n,e,t,i,r,s){let o=lm(e),a=new qn,c=new Zn(-6,6,5,-5,.1,100),h=new wi(16767398,2.45);h.position.set(-4,10,4),h.castShadow=!s,Object.assign(h.shadow.camera,{left:-10,right:10,top:10,bottom:-10}),h.shadow.camera.updateProjectionMatrix(),h.shadow.mapSize.set(1024,1024),h.shadow.bias=-38e-5,a.add(h,new $n(16773855,13473427,1.55)),a.background=new Xe(1056297),c.position.set(0,22*ys,22*pm),c.lookAt(0,0,0);let l=st(a),u=document.createElement("div");u.id="table-labels",document.body.append(u);let f=matchMedia("(prefers-reduced-motion: reduce)"),d,g,_,m=[],p,S,b=1,y=1,E=-1;function A(){let{left:q,top:K,width:ce,height:Te}=n.getBoundingClientRect();b=Math.min(ce/12.52,Te/9.78),b&&(y=Math.min(ce/12.52,b*1.6),Object.assign(c,{left:-ce/(2*y),right:ce/(2*y),top:Te/(2*b),bottom:-Te/(2*b)}),c.updateProjectionMatrix(),u.style.setProperty("--spread",y/b),Object.assign(u.style,{left:q+ce/2+"px",top:K+Te/2+"px",fontSize:b+"px"}))}function R(q,K,ce=""){let Te=document.createElement("span");Te.className="engraved "+ce,Te.dataset.key=q.key||"target"+q.id,Te.style.left="calc("+q.x+"em * var(--spread))",Te.style.top=q.d+1.025+"em",Te.innerHTML="<strong>"+K+"</strong>",u.append(Te),q.badge=Te}function U(){if(g){for(let q of g.pieces){let K=m.includes(q);q.badge.classList.toggle("chosen",K),p?.moved||(q.model.rotation.z=0),q.badge.classList.toggle("locked",!q.enabled),p?.moved||li(q.model,q.x,q.d+.464-(K?.18:0),q.scale*(K?1.08:1),K?.28:.082)}for(let q of g.targets){let K=!!Er(g,m,q.id)||!m.length&&g.pieces.some(ce=>ce.enabled&&Er(g,[ce],q.id));q.badge.classList.toggle("ready",K),q.badge.classList.toggle("aim",K&&p?.over===q),q.badge.classList.toggle("locked",!K&&m.length>0),q.ring.visible=K,q.ring.scale.setScalar(p?.over===q?1.12:1)}r()}}function T(q,K){let ce=K*2*Math.PI/(q.id+2)+.16;return{x:q.x+1.208*Math.cos(ce)*b/y,d:q.d+.075+.77*Math.sin(ce)}}function x(q){if(g=q,m=[],p=null,l.clear(),u.replaceChildren(),!g)return;let{kind:K,pieces:ce,targets:Te,g:X,p:J}=g;o.room(l,K);let te=K==="town",ye=K==="market";for(let[ie,xe]of Te.entries()){if(xe.x=dm(ie%4,te?4:3),xe.d=fm[te?Math.floor(ie/4):2],xe.width=te?2.84:3.75,te){li(o.stand(l,2.746),xe.x,xe.d+.217);let Ce=li(o.house(l,Math.min(xe.id,7)),xe.x,xe.d+.269,.706,.202);Ce.rotation.y=(ie%4-1.5)*-.166,Ce.userData.shop=!0;let Ae=X.board[xe.id].filter(Boolean);Ae.forEach((pe,ct)=>{let we=xe.x+(ct-(Ae.length-1)/2)*.53,Ye=li(o.person(l,xu[pe.owner],"worker"),we,xe.d+.721,pe.role==="assistant"?.517:.663,1.48);if(pe.owner===J.id&&pe.role==="worker"){let Ct=ce.find(Tt=>Tt.id===pe.id);Ct.shop={x:we,d:xe.d+.48,obj:Ye}}})}else if(ye)if(xe.occupied)li(o.artist(l,xe.id),xe.x,xe.d+.543,1.01,.13);else{let Ce=st(l,xe.x,0,xe.d/ys);Ce.userData.round=!0,ae(Ce,3413035,0,.119,0,.985,.114),ae(Ce,Le,0,.183,0,.79,.042),ae(Ce,8266032,0,.209,0,.745,.037)}else li(o.table(l,xe.id+2),xe.x,xe.d+.329,.917),xe.occupied?.forEach((Ce,Ae)=>{let pe=o.person(l,Kc[Ce],Ce===3?"critic":"guest");pe.userData.seat={table:xe,index:Ae}});let _t=xe.ring=st(l,xe.x,.247,(xe.d+.32)/ys);for(let Ce of[-1,1]){let Ae=ae(_t,16765803,Ce*(te?1.2:1.48),0,0,.083,.087);Ae.castShadow=!1}let P=te?'<i class="shop-sign">'+Wo(xe.id)+"</i>":"",Qe=ye&&xe.occupied&&X.hired?" \xB7 \u7ED3\u675F":"";R(xe,P+xe.label+Qe,"receiver")}for(let ie of ce){let{id:xe,color:_t,critic:P,type:Qe}=ie,Ce=te?2:ye?Qe-X.destination:ie.group-(X.destination-2),Ae=te?3:ye?X.market[Qe].length:5;ie.x=dm(xe,Ae),ie.d=fm[Ce],ie.width=11.54/Ae;let pe=ie.label;te?(ie.model=o.person(l,xu[J.id],"worker"),ie.scale=1.044,!ie.enabled&&ie.from>=0&&X.phase==="place"&&(pe+=" \xB7 \u5728\u5C97")):ye?(ie.model=o.artist(l,Qe),ie.scale=.985,pe+="<small>"+(ie.promo?"\u2605":di(ie.symbol))+' <i class="mini"></i>'+ie.cost+" \xB7 "+ie.fame+"\u7EA7</small>"):(ie.model=o.person(l,Kc[_t],P?"critic":"guest"),ie.scale=1.04,pe=P?"\u8BC4\u8BBA\u5BB6 \xB7 "+et.critic[J.track]+"\u5143":["\u897F","\u4E2D","\u4E1C"][ie.group]+" \xB7 "+pe),R(ie,pe,ye?"artist":"")}U()}function w(q,K){let ce=um(g,K);if(!ce?.pieces.length){if(g.kind!=="town"||["undo","place","skip","end","source"].includes(K.k))return!1;let J=g.g.benefit?.area??g.g.destination,te=g.targets.find(ie=>ie.id===J);if(!te)return!1;let ye=o.reward(l,K);return te.badge.classList.add("aim"),S={time:performance.now(),target:te,next:q,reward:ye},u.dataset.flying=K.k,r(),!0}let Te=g.targets.find(J=>J.id===ce.to);if(!Te)return!1;let X=d&&d.revision===g.g.seq&&d.to===ce.to;return X&&(ce.pieces=d.items),m=ce.pieces,U(),Te.badge.classList.add("aim"),S={time:performance.now(),next:q,target:Te,items:ce.pieces,origin:X?d.q:null},u.dataset.flying=K.k,r(),!0}function N(){if(!S)return;let{next:q}=S;S=null,delete u.dataset.flying,x(q)}function H(q,K){if(u.hidden=!q,!q){d=S=null,E=-1,delete u.dataset.flying,x(null);return}if(!(E!==q.seq)&&_===K)return;N();let Te=hm(structuredClone(q));_=K;let X=g&&E+1===q.seq&&q.event&&!f.matches;E=q.seq,(!X||!w(Te,q.event))&&x(Te),d=null,A()}function W(q){let K=n.getBoundingClientRect();return{x:(q.clientX-K.left-K.width/2)/y,d:(q.clientY-K.top-K.height/2)/b}}let I=(q,K)=>Math.abs(q.x-K.x)<K.width/2&&Math.abs(q.d-K.d)<1.436,D=q=>g.targets.find(K=>I(q,K)),V=q=>g.pieces.find(K=>I(q,K))||g.pieces.filter(K=>K.shop&&Math.abs(q.x-K.shop.x)<.8&&Math.abs(q.d-K.shop.d)<.84).sort((K,ce)=>Math.abs(q.x-K.shop.x)-Math.abs(q.x-ce.shop.x))[0];function O(q){if(!g)return!1;if(!_||S||!q.isPrimary||q.button!==0)return!0;A();let K=W(q),ce=V(K);return p={id:q.pointerId,q:K,piece:ce,target:D(K),previous:m},n.setPointerCapture(q.pointerId),!0}function Q(q){if(!g)return!1;let K=W(q);return!p||q.pointerId!==p.id?(n.style.cursor=_&&V(K)?.enabled?"grab":_&&D(K)?"pointer":"default",!0):(!p.piece?.enabled||!p.moved&&Math.hypot(K.x-p.q.x,K.d-p.q.d)*b<6||(p.moved=!0,n.style.cursor="grabbing",m=yu(g,p.previous,p.piece),p.over=D(K),m.forEach((ce,Te)=>{ce.shop&&(ce.shop.obj.visible=!1),li(ce.model,K.x+(Te-(m.length-1)/2)*.61,K.d+.21,ce.scale*1.13,3.5),ce.model.rotation.z=-.1}),U()),!0)}function re(q,K=!1){if(!g)return!1;if(!p||p.id!==q.pointerId)return!0;let{piece:ce,moved:Te,previous:X,target:J}=p,te=D(W(q));p=null,n.style.cursor="";for(let ie of g.pieces)ie.model.rotation.z=0,ie.shop&&(ie.shop.obj.visible=!0);let ye;if(K)m=X;else if(Te)te&&(ye=Er(g,m,te.id)),ye&&(d={revision:E,to:te.id,items:m,q:W(q)}),ye||(m=X,te&&i("\u8FD9\u91CC\u4E0D\u80FD\u653E\uFF0C\u8BF7\u9009\u91D1\u8272\u6807\u8BB0\u7684\u4F4D\u7F6E"));else if(ce)if(!ce.enabled)i(g.kind==="market"?"\u6B64\u4E50\u624B\u5DF2\u6EE1\u989D\u6216\u8D39\u7528\u4E0D\u8DB3":"\u8FD9\u679A\u68CB\u5B50\u5F53\u524D\u4E0D\u53EF\u7528");else if(g.g.phase==="source")ye=Er(g,[ce],g.g.destination);else if(X.includes(ce))m=X.filter(ie=>ie!==ce);else{let ie=yu(g,X,ce);g.targets.some(xe=>Er(g,ie,xe.id))?m=ie:i("\u4EBA\u6570\u8D85\u8FC7\u7A7A\u684C\u5BB9\u91CF\uFF0C\u53EF\u70B9\u9009\u68CB\u5B50\u53D6\u6D88")}else te&&te===J?(ye=Er(g,m,te.id),ye||i(m.length?"\u8FD9\u91CC\u4E0D\u80FD\u653E\uFF0C\u8BF7\u9009\u91D1\u8272\u6807\u8BB0\u7684\u4F4D\u7F6E":"\u5148\u9009\u4E0A\u65B9\u7684\u68CB\u5B50")):m=[];return U(),ye&&t(ye,E,{x:q.clientX,y:q.clientY}),!0}function _e(q,K){if(!g)return!1;if(A(),S){let ce=g.kind==="guests",Te=S.origin?ce?470:230:ce?810:700,X=Math.max(0,Math.min(1,(K-S.time)/Te));if(X>=1)N();else if(S.reward){let{reward:J,target:te}=S,ye=Math.sin(X*Math.PI);li(J,te.x,te.d+.38-.75*X,ye*1.11,3.2),J.rotation.y=.56*Math.sin(2*X*Math.PI),r()}else{let{target:J,items:te,origin:ye}=S;te.forEach((ie,xe)=>{let _t=ce?Math.min(1,X/.75):X,P=Math.max(0,(_t-.055*xe)/(1-.055*xe)),Qe=P*P*(3-2*P),Ce=Math.sin(Math.PI*P);ie.shop&&(ie.shop.obj.visible=!1);let Ae=ye||ie.shop||ie,pe=xe-(te.length-1)/2,ct=ce?T(J,xe):{x:J.x,d:J.d+.45},we=(Ae.x+(ye?pe*.61:0))*(1-Qe)+ct.x*Qe,Ye=(Ae.d+.45)*(1-Qe)+ct.d*Qe-(ye?.21:.81)*Ce,Ct=ie.scale*(1-Qe+.19*Ce)+(ce?.528:ie.scale*.82)*Qe;li(ie.model,we,Ye,Ct,ce&&P===1?.49:3.33),ie.model.rotation.z=-.14*Math.sin(P*Math.PI*2)}),r()}}for(let ce of l.children){if(ce.userData.seat){let{table:Te,index:X}=ce.userData.seat,J=T(Te,X);li(ce,J.x,J.d,.528,.49)}ce.userData.shop&&(ce.scale.x=ce.scale.y*Math.sqrt(b/y)),ce.userData.round&&(ce.scale.x=ce.scale.y*b/y)}return q.render(a,c),!0}return{show:H,render:_e,down:O,move:Q,release:re,active:()=>!!g}}var gm=[[40,45,50,55,59,64,69],[52,55,59,62,65,69,72,74]];function _m(n,e){let t;fetch("guitars.mp3").then(s=>s.arrayBuffer()).then(s=>n.decodeAudioData(s)).then(s=>t=s).catch(()=>console.warn("\u5409\u4ED6\u91C7\u6837\u52A0\u8F7D\u5931\u8D25\uFF0C\u4F7F\u7528\u5907\u7528\u97F3\u8272"));let i=new Map;function r(s,o,a,c,h,l){if(!t)return!1;let u=gm[Number(c)],f=u.reduce((S,b)=>Math.abs(b-s)<Math.abs(S-s)?b:S),d=2.5*(u.indexOf(f)+(c?gm[0].length:0)),g=c?"solo":s<=52?"bass":"nylon"+f,_=i.get(g);if(_&&_.time<o-.015)for(let S of _.amps)S.gain.cancelScheduledValues(o),S.gain.setTargetAtTime(0,o,c?.038:.056);let m=[];i.set(g,{time:o,amps:m});let p=a*(.95+.1*Math.random());for(let S=0;S<(c?2:1);S++){let b=n.createBufferSource(),y=n.createGain(),E=n.createStereoPanner();b.buffer=t;let A=o+(S?.006+Math.random()*.005:0),R=2**((s-f+(c?S?.044:-.034:0))/12);if(b.playbackRate.value=R,l&&(b.detune.setValueAtTime(-75,A),b.detune.linearRampToValueAtTime(0,A+.074)),c&&!h)for(let T=0;T<15;T++)b.detune.linearRampToValueAtTime((T%2?1:-1)*Math.min(8,T*2),A+.21+T*.09);let U=Math.min(h?.34:2.1,2.45/R);y.gain.value=p*(c?S?.61:.93:1.25),y.gain.setTargetAtTime(0,A+U*.62,U*.07),E.pan.value=c?S?-.15:-.38:s<=52?.09:.32,b.connect(y).connect(E).connect(e),b.start(A,d),b.stop(A+U),m.push(y)}return!0}return r}function xm(n){let e=n.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=4,e.attack.value=.004,e.release.value=.18,e.connect(n.destination);let t=n.createConvolver(),i=n.createBuffer(2,n.sampleRate*1.38|0,n.sampleRate);for(let I=0;I<2;I++){let D=i.getChannelData(I);for(let V=0;V<D.length;V++)D[V]=(Math.random()*2-1)*Math.exp(-7.4*V/D.length)*(V>n.sampleRate*.016?1:0)}t.buffer=i;let r=n.createGain();r.gain.value=.21,t.connect(r).connect(e);function s(){let I=n.createGain();return I.connect(e),I.connect(t),I}let o=s(),a=s(),c=s(),h=s(),l=s(),u=n.createBuffer(1,n.sampleRate*3,n.sampleRate),f=u.getChannelData(0);for(let I=0;I<f.length;I++)f[I]=Math.random()*2-1;function d(I,D,V=.15){I.gain.setTargetAtTime(D,n.currentTime,V)}function g(I,D,V,O,Q,re,_e=.002){let q=n.createGain(),K=n.createStereoPanner();K.pan.value=Math.min(1,Math.max(-1,re)),q.gain.setValueAtTime(1e-5,V),q.gain.exponentialRampToValueAtTime(Math.max(1e-4,O),V+_e),q.gain.exponentialRampToValueAtTime(1e-5,V+_e+Q),I.connect(q).connect(K).connect(D)}function _(I,D,V,O,Q,re,_e,q){let K=n.createBufferSource(),ce=n.createBiquadFilter();ce.type="bandpass",ce.frequency.value=V,ce.Q.value=O,K.buffer=u,K.loop=!0,K.connect(ce),g(ce,I,D,Q,re,_e,q),K.start(D,Math.random()*2),K.stop(D+re+(q||0)+.03)}function m(I,D,V,O,Q,re,_e=1,q=.002){let K=n.createOscillator();K.frequency.setValueAtTime(V,D),K.frequency.exponentialRampToValueAtTime(V*_e,D+Q),g(K,I,D,O,Q,re,q),K.start(D),K.stop(D+Q+q+.02)}let p=_m(n,o),S=new Map;function b(I,D,V,O=!1,Q=!1,re=!1){if(p(I,D,V,O,Q,re))return;let _e=24e3,q=Math.round(I/3)*3,K=q+":"+O;if(!S.has(K)){let Te=n.createBuffer(1,_e*2,_e),X=Te.getChannelData(0),J=440*2**((q-69)/12);for(let te=1;te<=(O?19:12);te++){let ye=J*te*Math.sqrt(1+te*te*(O?35e-6:16e-6));if(ye>9600)break;let xe=(1+.6*Math.exp(-(((ye-190)/59)**2))+.27*Math.exp(-(((ye-480)/115)**2)))*Math.sin(te*(O?.44:.79))/te**(O?1.09:1.22),_t=Math.exp(-(3.1+te*(O?.63:1.32))/_e),P=2*Math.cos(2*Math.PI*ye/_e)*_t,Qe=_t*_t,Ce=0,Ae=Math.sin(2*Math.PI*ye/_e)*xe;for(let pe=0;pe<X.length;pe++){let ct=P*Ae-Qe*Ce;Ce=Ae,Ae=ct,X[pe]+=ct}}for(let te=0;te<X.length;te++)X[te]=Math.tanh(X[te])*Math.min(1,te/72,(X.length-te)/140);S.set(K,Te)}let ce=O?-.28:.25;for(let Te of O?[-4,4]:[0]){let X=n.createBufferSource();X.buffer=S.get(K),X.playbackRate.value=2**((I-q+Te/100)/12);let J=D+(Te>0?.009:0);g(X,o,J,V*(O?.66:1),Q?.75:3.8,ce),X.start(J)}_(o,D,O?3200:1390,1,V*.12,.064,ce)}function y(I,D,V,O,Q,re,_e){_(I,D,3340,1,O*.77,.067,re),_e.forEach((q,K)=>m(I,D,V*q,O/(1+K*.64),Q/(1+K*.28),re))}function E(I,D){for(let[V,O]of[[0,1],[.105,.62],[.169,.4],[.211,.22],[.243,.13]])y(a,I+V,1670+Math.random()*105,.055*O,.37,D+V,[1,1.59,2.73,3.08,4.17]),m(a,I+V,280,.097*O,.11,D,.52)}function A(I,D,V){y(I,D,1290,.042,1.4,V,[1,2.4,4.33]),y(I,D+.071,1546,.032,1.16,V+.19,[1,2.51,4.14])}function R(I,D,V){y(I,D,685,.029,.26,V,[1,1.36,2.22,3.17]),_(I,D+.08,2340,3,.074,.4,V,.074),y(I,D+.29,2210,.021,.32,V-.12,[1,1.49,2.5]);for(let O=0;O<8;O++)_(I,D+.59+O*.028,500+Math.random()*1700,1,.028,.058,V)}function U(I,D,V){_(I,D,980,.85,.051,1.36,V,.126);for(let O=0;O<26;O++)m(I,D+O*.031,280+13*O+Math.random()*139,.016,.079,V,1.54);A(I,D+1.03,V)}function T(I,D,V){for(let O=0;O<4;O++){let Q=D+O*.262,re=V+O*.12;m(I,Q,175,.047,.131,re,.56),_(I,Q,770,.94,.1,.14,re),_(I,Q+.064,2330,.83,.024,.16,re)}}function x(I,D){for(let V=0;V<2;V++)y(I,D+.42*V,746,.053,1.14,-.65+V*.19,[1,1.51,2.06,2.76,3.81]);for(let V=0;V<17;V++){let O=D+V*.157,Q=V*.11-.88;_(I,O,151,.76,.132,.694,Q,.052),m(I,O,86+V%2*11,.048,.29,Q,.93),_(I,O+.061,896,1.6,.034,.283,Q)}}function w(I,D){for(let V=0;V<64;V++){let O=Math.random()*1.8-.9,Q=D+Math.random()*1.65;_(I,Q,754+Math.random()*520,.88,.111,.185,O),_(I,Q+.006,3150,1,.048,.082,O)}}function N(I,D,V){for(let O=0;O<3;O++){let Q=D+O*.21;for(let re of[390,810,1480])_(I,Q,re*(.74+Math.random()*.52),5,.054,.49,V,.092)}}function H(I,D,V){I==="street"?(T(c,D,V),Math.random()<.43?x(c,D+.15):(N(c,D+.16,V),m(c,D+.5,823,.012,.89,-V,.62,.14))):I==="cafe"?(N(h,D,V),[R,A,U][Math.floor(Math.random()*3)](h,D+.37,-V)):I==="house"&&_(l,D,440,1.8,.036,1.52,V,.56)}function W(I,D){["hire","sign","cash","critic","raise"].includes(I)&&E(D,-.22),I==="close"&&(E(D,.13),E(D+.24,-.22)),(I==="seat"||I==="dine")&&R(a,D,.42),(I==="seat"||I==="bar"||I==="pour")&&U(a,D+.27,-.48),(I==="glass"||I==="renew")&&A(a,D,.09),I==="place"&&T(a,D,-.23),I==="tram"&&x(a,D),["clap","star","post","curtain"].includes(I)&&w(a,D),["compose","note","bonusNote","star"].includes(I)&&(_(a,D,1267,1.3,.091,.38,-.08,.066),[440,554,659].forEach((V,O)=>m(a,D+.12*O,V,.047,.77,.1)))}return{music:o,fx:a,street:c,cafe:h,house:l,gain:d,string:b,cue:W,ambient:H}}var Ab={a:[45,52,57,60,64],d:[38,45,53,57,62],e:[40,47,56,59,62],g:[43,50,55,59,65],c:[36,43,55,60,64],f:[41,48,53,57,60],b:[47,53,57,62,65],A:[45,52,55,61,64]},bm=[["cggccgacAdgcaeaa",.254,[[76,79,79,0,76,74,72,0],[71,74,77,76,74,71,67,0],[67,69,71,0,74,77,74,71],[72,76,79,0,76,0,0,0],[79,81,79,76,72,76,79,0],[74,71,67,0,74,76,77,74],[76,72,69,0,72,0,71,69],[67,72,76,79,84,0,0,0],[81,0,79,76,73,69,73,76],[77,0,76,74,69,74,77,0],[79,77,74,71,67,0,71,74],[76,79,76,72,67,0,0,0],[72,71,69,76,72,69,0,0],[68,71,74,77,76,74,71,68],[69,72,76,0,81,79,76,72],[69,0,0,64,69,0,0,0]]],["aeaaAddeagcfbeaa",.347,[[0,0,76,0,74,72,71,72],[68,71,74,0,76,0,74,71],[72,0,71,69,64,0,67,69],[72,71,69,0,0,0,0,0],[73,0,76,0,79,77,76,73],[74,77,81,0,81,79,77,76],[77,0,76,74,72,74,0,69],[68,0,71,74,76,0,0,0],[76,0,74,72,69,71,72,0],[71,0,74,77,79,0,77,74],[76,0,74,72,67,0,69,71],[72,0,77,76,74,72,71,69],[71,74,77,0,74,71,69,0],[68,0,71,74,76,0,77,76],[76,72,0,71,69,0,64,0],[69,0,0,0,0,0,0,0]]],["addaeeaacgfdbeaa",.292,[[69,72,76,81,0,0,79,76],[77,0,81,0,77,74,69,0],[74,77,76,74,72,69,65,0],[64,69,72,76,0,72,71,69],[68,71,74,76,77,0,74,71],[76,0,71,68,64,68,71,74],[72,76,81,0,83,81,76,0],[72,0,71,69,64,0,0,0],[84,0,79,76,79,0,76,72],[71,74,77,79,83,0,79,77],[81,79,77,76,72,69,65,0],[69,74,77,81,86,0,81,77],[77,74,71,0,74,77,74,71],[76,0,77,76,74,71,68,64],[69,72,76,81,84,0,83,81],[81,0,0,76,81,0,0,0]]]],Tn,St,ym,Ar,ji=0,Di=0,Qc=1,jn="live",el=0,tl=0,vu=!1,hi={music:68,room:62,effects:74};try{let n=JSON.parse(localStorage.getItem("fado.levels"));for(let e of Object.keys(hi))Number.isFinite(n?.[e])&&(hi[e]=Math.max(0,Math.min(100,n[e])))}catch{}function bu(){if(!St)return;let n=["street","district","bill"].includes(jn),e=["theatre","live"].includes(jn);St.gain(St.music,hi.music/86*(n?.68:e?1:.78)),St.gain(St.fx,hi.effects/75,.035);let t=hi.room/64;St.gain(St.street,t*(n?1:jn==="dining"?.12:0)),St.gain(St.cafe,t*(jn==="dining"?1:jn==="district"?.57:.09)*Math.min(1,el*.32)),St.gain(St.house,t*(e?.43:0))}function Sm(n,e){hi[n]=Number(e),bu();try{localStorage.setItem("fado.levels",JSON.stringify(hi))}catch{}}function nl(n,e="live",t=0){Qc!==n&&(ji=0,Di=0,Qc=n);let i=jn!==e;(i||!el&&t)&&(tl=0),jn=e,el=t,bu(),i&&jn==="theatre"&&Li("curtain")}function vs(){return Math.PI/bm[Qc][1]}function vm(){let n=Tn.currentTime;Ar<n&&(Ar=n+.018);let[e,t,i]=bm[Qc];for(;!Fn&&Ar<n+.15;){let r=ji>>3,s=ji%8,o=Ab[e[r]],a=r%4===3,c=r<2&&Di===0,h=a&&s>=5,l=Ar+(s%2?t*.065:0)+(Math.random()-.5)*.012,u=1+.09*Math.sin(ji*.21)-.08*(r%4===3),f=o[0]<40?o[0]+12:o[0];if(s===0||s===4&&!c){let m=s===0?f:o[1];St.string(m,l,.223*u)}else if(!h&&(s===2||s===6)){let m=o.slice(2);s===6&&m.reverse(),m.forEach((p,S)=>St.string(p,l+.016*S,.083*u,!1,s===6))}else!h&&s%2&&(s===3||Di%2)&&!c&&St.string(o[s===3?4:2],l,.064,!1,!0);let d=i[r][s],g=Di%3===1&&r%4===0&&s<4,_=!i[r][s+1]||h;if(d&&!g){let m=d-(Di%3===2&&r<8?12:0);(r+Di)%3===1&&s===2&&St.string(m-1,l-.048,.082,!0,!0),St.string(m,l+.025,(s%2?.141:.191)*u,!0,!_,_&&s!==7&&(r+Di)%2===0),s===4&&(r+Di)%4===1&&St.string(m,l+t*.56,.086,!0,!0)}else!d&&s===6&&a&&r!==15&&(St.string(o[3],l,.111,!0,!0),St.string(o[4],l+t*.57,.126,!0,!0));Ar+=t*(1+.028*Math.sin(ji*.42)+(h?.098:0)+(a&&s===7?.18:0)),ji===127&&Di++,ji=(ji+1)%128}if(n>=tl){let r=Math.random()*1.4-.7;["street","district","bill"].includes(jn)&&St.ambient("street",n+.08,r),el&&["dining","district"].includes(jn)&&St.ambient("cafe",n+.36,-r),["live","theatre"].includes(jn)&&St.ambient("house",n+.1,r),tl=n+3.2+Math.random()*3.1}}function il(n){window.AudioContext&&(Tn||(Tn=new AudioContext,St=xm(Tn),bu(),document.addEventListener("visibilitychange",()=>{vu&&(document.hidden?(Tn.suspend(),Fn?.player.pause()):(Tn.resume(),Fn?.player.play().catch(()=>wr(null))))})),clearInterval(ym),vu=n,n?(Tn.resume(),Fn?.player.play().catch(()=>wr(null)),Ar=Tn.currentTime+.05,tl=0,vm(),ym=setInterval(vm,80)):(Fn?.player.pause(),Tn.suspend()))}function Li(n){Tn&&vu&&St.cue(n,Tn.currentTime+.015)}var Fn=null,rl=()=>Fn?.name;async function wr(n){if(Fn&&(Fn.player.pause(),URL.revokeObjectURL(Fn.player.src),Fn.source.disconnect(),Fn=null),n){let e=new Audio(URL.createObjectURL(n));e.loop=!0;let t=Tn.createMediaElementSource(e);t.connect(St.music),Fn={player:e,source:t,name:n.name};try{await e.play()}catch(i){throw wr(null),i}}else Ar=Tn.currentTime+.05}var Kn=[{name:"\u5723\u5B89\u4E1C\u5C3C\u8282",song:"\u963F\u5C14\u6CD5\u739B\u7684\u6E38\u884C",desc:"\u516D\u6708\u7684\u8001\u8857\u6302\u8D77\u5F69\u65D7\uFF0C\u94DC\u94C3\u4F34\u7740\u5409\u4ED6\uFF0C\u90BB\u5C45\u4EEC\u8D70\u4E0A\u8857\u5934\u3002",color:16746550},{name:"\u6CD5\u6735\u4E4B\u591C",song:"\u6CB3\u5CB8\u7684\u56DE\u58F0",desc:"\u84DD\u706F\u70B9\u4EAE\u8001\u5267\u9662\u3002\u8F7B\u58F0\u7684\u4E09\u91CD\u594F\uFF0C\u732E\u7ED9\u4ECE\u7279\u8339\u6CB3\u51FA\u53D1\u7684\u4EBA\u3002",color:5885951},{name:"\u8DE8\u5E74\u591C",song:"\u5348\u591C\u5341\u4E8C\u54CD",desc:"\u91D1\u8272\u793C\u82B1\u8D8A\u8FC7\u5C4B\u9876\uFF0C\u4E50\u961F\u7528\u5347\u8C03\u548C\u9E23\u8FCE\u63A5\u65B0\u5E74\u3002",color:16768633}],Mm=n=>Math.floor((n-1)/3)%Kn.length;function Tm(n,e,t,i,r){let s=st(e,0,2.1,-5.12);ne(s,7486521,0,-1.3,0,11.5,2.6,3);let o=new Xt({color:16767877}),a=Ii(7,15);for(let _ of[-1,1]){for(let m=0;m<2;m++){let p=_*(3.2+m*1.57),S=2.3+m*.64;ne(s,m?a:_===1?14525778:14125686,p,S/2,0,1.52,S,2.25),_u(st(s,p,0,0),1.59,S,1.17,m+1),Zc(s,p,1.49,1.35,1.33,!0);for(let b=0;b<3;b++)for(let y of[-1,1])ne(s,ht,p+y*.34,.42+b*.706,1.16,.46,.6,.08),ne(s,o,p+y*.34,.42+b*.706,1.23,.36,.51,.08),ne(s,ht,p+y*.34,.42+b*.706,1.29,.043,.51,.05)}for(let m=0;m<5;m++)ne(s,qe,_*(2.1+m*.036),.09+m*.075,1.2-m*.14,.4,.15,.3)}ne(s,13874838,0,1.54,0,4.59,3.1,2.39);for(let _ of[-2,-1.45,1.45,2]){ae(s,qe,_,1.29,1.19,.141,2.55);for(let m of[.19,2.49])ae(s,Le,_,m,1.19,.21,.19)}ne(s,qe,0,2.64,0,4.82,.21,2.82);for(let _=-1;_<=1;_++)ne(s,7346738,_*.785,.876,1.203,.657,1.746,.077);Zc(s,0,1.42,1.34,2.59);for(let _ of[-1,1])ne(s,qe,_*1.13,3.283,1.32,2.58,.207,.196,-.437*_);for(let _=0;_<8;_++)ne(s,_%2?13003327:13268290,0,2.87+_*.12,0,4.82-_*.55,.14,2.62);for(let _=-7;_<=7;_++)ge(s,o,_*.278,2.65,1.43,.067,.066,.07);let c=t(n,0,4.12,-3.69,2.56,.83),h=new mt(new Ln(4.63,2.92,2.26));h.position.set(0,4.2,-5.14),h.updateMatrixWorld(),h.userData.id="theatre",r.push(h);let l=st(n),u=Kn.map((_,m)=>{let p=st(l);for(let S of[-1,1])for(let b=0;b<12;b++){let y=(b*.443+.13)*S,E=4.54+.27*((b-5)/6)**2,A=[_.color,16757264,m===1?2657500:13838146,2725511][b%4];if(ne(p,Le,y,E+.22,.12,.451,.022,.028),m===0){let R=new mt(new as(.202,.41,4),new ii({color:A}));R.position.set(y,E,.12),R.rotation.x=ci,p.add(R)}else m===1?ge(p,new Xt({color:b%2?16767132:_.color}),y,E,.12,.127,.19,.127):ne(p,Le,y,E,.12,.19,.19,.19,.79)}return Mn(p),p}),f=Array.from({length:9},(_,m)=>i(n,0,3.57,[2455945,9581641,qe,12093987][m%4]).f),d=[];for(let _ of[-1,1]){let m=new Float32Array(210),p=new qt;p.setAttribute("position",new Wt(m,3));let S=new ro(p,new os({size:.091,color:_===1?16767605:16748970}));S.frustumCulled=!1,S.position.set(3.96*_,5.93,-5.32),n.add(S),d.push(S)}let g=0;return{set(_){g=_,c("\u5927\u5267\u9662",!0),u.forEach((m,p)=>m.visible=_===p),f.forEach(m=>m.visible=_===0),d.forEach(m=>m.visible=_===2)},animate(_){l.rotation.z=.015*Math.sin(_*1.6),g===0&&f.forEach((m,p)=>{m.position.x=(_*.85+p*1.17)%10.6-5.25,m.rotation.z=.14*Math.sin(_*8+p),m.position.y=.1*Math.abs(Math.sin(_*5+p))}),g===2&&d.forEach((m,p)=>{let S=m.geometry.attributes.position,b=(_*.52+.39+p*.25)%1;for(let y=0;y<S.count;y++){let E=b*2.32*(.55+y%4*.15),A=ci*y*.5729;S.setXYZ(y,Math.cos(A)*E,Math.sin(A)*E-b*b*.84,y%5*.05)}S.needsUpdate=!0,m.material.size=.145*(1-b)})}}}function Em(n,e,t){let i=st(n),r=st(i);ne(r,4001825,0,2,-2,11.6,6,.39),ne(r,ht,0,.1,-.13,11.65,.4,4);let s=new Xt({color:16772530});for(let l=0;l<4;l++)ae(r,l%2?Le:8066358,0,.3+l*.066,-.27,4.02-l*.26,.086);for(let l=-11;l<=11;l++){let u=l*.43;ae(r,l%2?6558261:9442356,u,2.2,-1.56,.312,4.56),ge(r,s,u,4.38-.66*Math.cos(u*.84),-1.17,.082,.082,.082)}for(let l of[-1,1]){for(let u of[0,1,2]){let f=(4.61+.34*u)*l;ae(r,u===1?qe:Le,f,2.57,.51,.166,5.31);for(let d of[.58,4.55])ae(r,Le,f,d,.51,.228,.19)}for(let u=0;u<7;u++)ge(r,10754870,l*(u*.67+.39),4.75+.34*Math.cos(u),.07,.85,.53,.5)}let o=[];for(let l=0;l<2;l++)for(let u=0;u<12-l;u++){let f=(u-5.5+l*.5)*.86,d=2.36+l*.92;ne(r,6886955,f,.1,d,.77,.42,.62);let g=t(i,f,d,[1065310,ht,ot,4548188][u%4]).f;g.rotation.y=ci,g.position.y=.22,g.scale.setScalar(1.23),o.push(g)}Mn(r);let a=["joao","vital","marina"].map((l,u)=>{let f=e(i,l);return f.root.position.set((u-1)*2.26,.54,u===1?.3:-.32),f.root.scale.setScalar(1.16),f}),c=[];for(let l of[-2.28,0,2.28]){let u=new mt(new as(1.34,4.74,26),new Xt({transparent:!0,opacity:.104,blending:_o,depthWrite:!1}));u.position.set(l,2.9,0),i.add(u),c.push(u)}let h=[-1,1].map(l=>{let u=st(i);for(let f=0;f<14;f++)ae(u,f%2?11411e3:7868973,l*(f*.4+.15),2.67,1.31,.29,4.79);return Mn(u),u});return{world:i,update(l,u,f,d){c.forEach(g=>g.material.color.setHex(Kn[d].color))},animate(l,u){let f=Math.min(1,u*1.15);h.forEach((d,g)=>d.position.x=(g?1:-1)*4.22*(1-(1-f)**3)),o.forEach((d,g)=>d.rotation.z=.084*Math.sin(l*2.5+g)),a.forEach((d,g)=>{d.arm.rotation.z=Math.sin(vs()*l)*(g===1?.16:.23),d.body.rotation.z=.049*Math.sin(l*2.5+g),d.head.rotation.y=.14*Math.sin(l*1.5+g),c[g].rotation.z=.18*Math.sin(l+g)})}}}var Ao=[1341577,10955586,3241802,12214560],bs=new Xt({color:16767625}),wb=[9607588,1314841,10177057,16759207];function Cr(n,e,t,i,r,s){let o=document.createElement("canvas");o.width=512,o.height=Math.round(512*s/r);let a=o.getContext("2d"),c=new ni(o);c.colorSpace=Lt;let h=new mt(new Ai(r,s),new Xt({map:c,toneMapped:!1}));h.position.set(e,t,i),n.add(h);let l;return(u,f=!1)=>{let d=u+f;if(l===d)return;l=d,a.fillStyle=f?"#ffcb75":"#14253b",a.fillRect(0,0,o.width,o.height),a.strokeStyle="#d09b50",a.lineWidth=10,a.strokeRect(4,4,o.width-8,o.height-8),a.fillStyle=f?"#471922":"#ffedc8",a.textAlign="center",a.textBaseline="middle";let g=u.split("|"),_=Math.round(o.height/(g.length+.33)*.83);a.font="bold "+_+"px system-ui,sans-serif",g.forEach((m,p)=>a.fillText(m,256,o.height*(p+.5)/g.length,475)),c.needsUpdate=!0}}function sl(n,e,t,i){let r=st(n,e,0,t),s=ge(r,i,0,.26,0,.149,.21,.129);ge(r,14981989,0,.55,0,.145,.153,.14),ge(r,ot,0,.63,-.014,.153,.102,.151);for(let o of[-1,1])ae(r,ot,.07*o,.1,0,.047,.19),ge(r,ot,o*.061,.55,.129,.017,.019,.014);return{f:r,paint(o){s.material.color.getHex()!==o&&(s.userData.own||(s.material=s.material.clone(),s.userData.own=!0),s.material.color.setHex(o))}}}function Su(n){ne(n,3619926,0,-.23,0,11.48,.41,7.38),ne(n,Le,0,-.38,0,11.57,.085,7.46);for(let e=0;e<22;e++)for(let t=0;t<14;t++){let i=[7889755,7233635,9732210][(e+t*2)%3];ne(n,i,(e-10.5)*.52,-.039,(t-6.5)*.522,.5,.081,.503)}}function Cb(){let n=new Nt,e=st(n),t=[],i=[];ne(e,4605020,0,-.23,0,11.48,.38,7.38),ne(e,am(),0,-.024,0,11.48,.049,7.38);for(let o=0;o<8;o++){let a=[0,1,4,7,2,3,5,6][o],c=(o%4-1.5)*2.68,h=o<4?-2.41:.96,l=o<4?1.24:0,u=st(e,c,l,h);if(l&&ne(u,8081729,0,-.63,0,2.67,1.26,2.29),Jc(u,a,bs),a>=5&&a<7&&ne(u,Le,0,1.575,.86,2.28,.76,.17),a===4)for(let _=-4;_<=4;_++)ne(u,_%2?ot:qe,_*.19,2.01,.58,.17,.12,.32);if(a===2||a===3)for(let _ of[-1,1])ae(u,6304027,.83*_,.35,1.45,.062,.72),ge(u,2654301,.83*_,.823,1.45,.26,.381,.26);let f=new mt(new Ln(2.57,2.94,2.25));f.position.set(c,l+1.46,h+.14),f.updateMatrixWorld(),f.userData.id=a,i.push(f);let d=Cr(n,c,l+1.56,h+1.004,2.1,.66),g=Array.from({length:4},(_,m)=>{let p=sl(n,c-.54+m*.36,h+1.43,Ao[0]);return p.f.position.y=l,p});t[a]={label:d,workers:g}}for(let o of[2.91,3.33])ne(e,Le,0,.036,o,11.45,.028,.036);for(let o of[-5.31,5.31])ae(e,ot,o,.89,2.68,.052,1.78),ae(e,Le,o,.22,2.68,.119,.42),ge(e,bs,o,1.86,2.68,.19,.226,.19),ae(e,ot,o,2.09,2.68,.213,.09);let r=Tm(n,e,Cr,sl,i);Mn(e);let s=st(n,0,0,3.12);ne(s,16756491,0,.375,0,1.61,.52,.53),ne(s,qe,0,.66,0,1.68,.39,.58);for(let o=-2;o<=2;o++)ne(s,2111319,o*.308,.678,0,.24,.28,.615);ne(s,4596778,0,.92,0,1.77,.117,.65),ne(s,qe,0,1.002,0,1.368,.104,.55),ne(s,ot,-.356,1.136,0,.923,.026,.029,-.224),ne(s,Le,0,.399,.291,1.61,.061,.051);for(let o of[-1,1]){ge(s,bs,o*.82,.31,0,.049,.087,.08);for(let a of[-.24,.24])ge(s,ot,o*.53,.14,a,.126,.126,.079)}return{world:n,animate(o,a,c,h){r.animate(o),s.position.x=Math.sin(o*.25)*4.16;for(let l of t)for(let{f:u}of l.workers)if(u.visible){let f=h?1:Math.min(1,Math.max(0,(c-(u.userData.enter??0))/500));u.rotation.z=.085*Math.sin(o*2.2+u.position.x),u.position.z=(u.position.y>1?-2.41:.96)+1.43+(1-f)*.77}},update(o,a,c,h){r.set(h),t.forEach(({label:l,workers:u},f)=>{let d=f===7?7+a.id:f;l(f===7?rt[a.id]+"\u9910\u5385":Is[f],c.includes(d)),u.forEach(({f:g,paint:_},m)=>{let p=o.board[d][m];p&&!g.visible&&(g.userData.enter=performance.now()),g.visible=!!p,p&&(_(Ao[p.owner]),g.scale.setScalar(p.role==="assistant"?.63:1))})})},hit(o,a){let c=o.intersectObjects(i,!1)[0]?.object.userData.id;return c===7?7+a.id:c}}}function Rb(){let n=new Nt,e=st(n);Su(e),ne(e,Ii(26,5),0,1,-3.49,11.44,2,.25);for(let i of[-4.5,-1.5,1.5,4.5]){ne(e,ht,i,.86,-3.31,2.76,1.54,.15);for(let r=-3;r<=3;r++){let s=i+r*.35;ae(e,r%2?1590069:8925762,s,1.28,-3.12,.135,.52),ae(e,Le,s,1.61,-3.12,.055,.18),ae(e,qe,s,1.28,-3.12,.138,.17)}}let t=[];for(let i=0;i<4;i++){let r=(i%2?1:-1)*2.63,s=i<2?-1.49:1.92,o=st(e,r,0,s),a=et.tables[i]||2;i<3?(ae(o,ht,0,.37,0,.18,.74),ae(o,Le,0,.72,0,1.16,.12),ae(o,9580612,0,.8,0,1.12,.088),ae(o,qe,0,1,0,.083,.34),ge(o,bs,0,1.24,0,.072,.12,.072)):(ne(o,ht,0,.46,0,3.3,.9,.84),ne(o,Le,0,.92,0,3.4,.084,.93));let c=Array.from({length:a},(u,f)=>{let d=(f/a+.25)*ci*2,g=Math.sin(d),_=Math.cos(d),m=i<3?g*1.37:g*.79,p=i<3?_*1.37:.74;ae(o,ht,m,.22,p,.32,.445),ae(o,2384985,m,.46,p,.32,.05),jc(o,g*.719,i<3?.865:.99,_*.719,f);let S=sl(n,r+m,s+p,ot);return S.f.scale.setScalar(1.65),S.f.position.y=.43,S.f.rotation.y=Math.atan2(-m,-p),S}),h=Cr(n,r,1.69,s,2.77,.61);n.children.at(-1).rotation.x=-.55;let l=i===3?[]:Array.from({length:a},(u,f)=>{let d=st(n,r+(f-(a-1)/2)*.37,.87,s+.38);return Array.from({length:3},(g,_)=>{let m=st(d,0,.074*_,0);return ae(m,11691540,0,0,0,.185,.067),ae(m,16767828,0,.038,0,.183,.026),ae(m,16098337,0,.056,0,.126,.022),ne(m,16772233,0,.073,0,.045,.025,.167),m})});t.push({patrons:c,sign:h,coins:l})}return Mn(e),{world:n,hit(i){let r=i.ray.intersectPlane(new Pn(new L(0,1,0),-.92),new L);if(r&&Math.abs(r.x)<5.2&&Math.abs(r.z)<3.75)return"table:"+((r.z>.2?2:0)+(r.x>0?1:0))},animate(i){for(let{patrons:r}of t)for(let{f:s}of r)s.visible&&(s.rotation.z=.07*Math.sin(2.81*i+s.position.x))},update(i,r){let{paid:s,rate:o}=Cn(i,r);t.forEach(({patrons:a,sign:c,coins:h},l)=>{let u=l===3?r.bar:r.criticAt===l?[3]:r.tables.find(d=>d.table===l)?.people||[],f=l===3||r.criticAt===l?0:u.length*o;h.forEach((d,g)=>d.forEach((_,m)=>_.visible=!!f&&!s&&g<u.length&&m<o)),c((l===3?"\u5427\u53F0":et.tables[l]+"\u4EBA\u684C")+" \xB7 "+(l===2&&r.track<5?"\u5F85\u89E3\u9501":f?(s?"\u5DF2\u6536":"\u5F85\u6536")+f+"\u5143":u.map(d=>Bn[d]||"\u8BC4").join("")||"\u7A7A"),!!u.length),a.forEach(({f:d,paint:g},_)=>{d.visible=_<u.length,d.visible&&g(wb[u[_]])})})}}}function Pb(){let n=new Nt,e=st(n);Su(e);for(let i=-10;i<=10;i++)ae(e,i%2?5838637:9970234,i*.52,2,-3,.36,4.5),ge(e,bs,i*.52,4,-2.64,.105,.102,.1);Mn(e);let t=Ao.map(i=>{let r=st(n);ne(r,i,0,1,0,2.42,2,2.15);for(let c of[.1,2])ne(r,Le,0,c,0,2.49,.117,2.2);let s=Cr(r,0,1.09,1.101,2.29,1.65),o=r.children.at(-1),a=st(n);ae(a,Le,0,.3,0,.105,.6),ae(a,Le,0,.065,0,.39,.13),ge(a,Le,0,.76,0,.42,.421,.42),ae(a,Le,0,.966,0,.455,.094);for(let c of[-1,1]){let h=new mt(new dr(.217,.045,8,20),a.children[0].material);h.position.set(c*.396,.766,0),a.add(h)}return{part:r,label:s,face:o,trophy:a,height:0}});return{world:n,update(i){t.forEach(s=>s.part.visible=s.trophy.visible=!1);let r=Bs(i);r.forEach(({id:s,total:o,win:a},c)=>{let h=t[s],l=([[1,0],[1,0,2],[1,2,0,3]][r.length-2][c]-(r.length-1)/2)*2.68;h.height=a?3.52:3.1-c*.415,h.part.visible=h.trophy.visible=!0,h.part.position.x=h.trophy.position.x=l,h.trophy.scale.setScalar(a?1.12:.78),h.face.scale.y=1.98/h.height,h.label((a?"\u9996\u4F4D ":c+1+" \xB7 ")+rt[s]+"|"+o+" \u5206 \xB7 "+i.ps[s].stars.length+"\u2605",a)})},animate(i,r){for(let s of t)if(s.part.visible){let o=s.height*(1-(1-Math.min(1,r*1.55))**3);s.part.scale.y=o/2,s.trophy.position.y=o+.08,s.trophy.rotation.y=Math.sin(i*1.4)*.34}}}}function Ib(n){let e=new Nt,t=st(e);Su(t);let i=Ao.slice(0,3).map((r,s)=>{let o=(s-1)*3.75,a=st(t,o,0,-.56);ne(a,r,0,3,0,3.56,6,.57);for(let d of[-1,1]){ne(a,Le,d*1.716,3,.32,.104,6,.08);for(let g=.24;g<6;g+=.3)ge(a,bs,1.55*d,g,.41,.075,.075,.062)}for(let d of[.09,4.92,5.93])ne(a,Le,0,d,.39,3.52,.088,.08);let c=Cr(e,o,5.45,-.1,3.05,.79),h=Cr(e,o,1.45,.02,2.96,.6),l=Cr(e,o,.76,.02,3.14,.55),u=n(e,["joao","vital","marina"][s]);u.root.position.set(o,1.83,.48);let f=Ao.map((d,g)=>{let _=[];for(let m=0;m<8;m++)_.push(ne(e,d,o+(g-1.5)*.76,.12+m*.195,1.52,.571,.18,.46));return _});return{who:c,awards:h,name:l,artist:u,chips:f}});return Mn(t),{world:e,update(r){i.forEach(({who:s,awards:o,name:a,artist:c,chips:h},l)=>{let u=r.bill[l];s(rn[l],!!u),a(u?u.name+" \xB7 "+u.fame+"\u7EA7":"\u7B49\u5F85\u767B\u699C"),o(r.awards[l].join(" / ")+" \u5206",!0),c.root.scale.setScalar(u?1:.8),c.root.position.z=u?.55:.3,h.forEach((f,d)=>f.forEach((g,_)=>g.visible=_<r.ads[l][d]))})},animate(r){i.forEach(({artist:s},o)=>{s.root.rotation.y=Math.sin(r+o)*.21,s.arm.rotation.z=Math.sin(r*vs())*.15})}}}function Am(n,e,t){let i={},r={street:Cb,dining:Rb,rank:Pb,bill:()=>Ib(t),theatre:()=>Em(new Nt,t,sl)},s=new qn,o=new wi(16769966,2.25);o.position.set(-5,12,6),o.castShadow=!0,Object.assign(o.shadow.camera,{left:-10,right:10,top:10,bottom:-10}),o.shadow.camera.updateProjectionMatrix(),o.shadow.mapSize.set(1024,1024),o.shadow.bias=-5e-4,s.background=new Xe(726824),s.add(new $n(16768959,9603021,1.65),o);let a=[],c,h,l,u;return n.addEventListener("pointerdown",f=>u=[f.clientX,f.clientY]),n.addEventListener("pointerup",f=>{if(!u||Math.hypot(f.clientX-u[0],f.clientY-u[1])>9)return;let d=n.getBoundingClientRect(),g=f.clientX-d.left,_=d.bottom-f.clientY,m=a.find(S=>g>=S.x&&g<=S.x+S.w&&_>=S.y&&_<=S.y+S.h);if(!m)return;if(m.id==="rank"&&c==="district"){e("rank");return}if(!m.model.hit)return;let p=new go;p.setFromCamera(new ke((g-m.x)*2/m.w-1,(_-m.y)*2/m.h-1),m.camera),e(m.model.hit(p,l))}),{show(f,d,g,_,m){c!==f&&(c=f,a=(c==="district"?["street","dining","rank"]:f?[f]:[]).map(p=>({id:p,model:i[p]??=r[p](),camera:new Zn(-6,6,4,-4,.1,100)})),h=performance.now()),l=g;for(let p of a)p.model.update(d,g,_,m)},render(f,d,g,_,m,p){if(!a.length)return!1;let S=n.clientWidth,b=n.clientHeight,y=Math.round(S*.626),E=Math.round(b*.475);f.setScissorTest(!0);for(let[A,R]of a.entries()){let{id:U,model:T,camera:x}=R,[w,N,H,W]=c!=="district"?[0,0,S,b]:[[0,0,y,b],[y,E,S-y,b-E],[y,0,S-y,E]][A];Object.assign(R,{x:w,y:N,w:H,h:W}),f.setScissor(w,N,H,W),f.setViewport(w,N,H,W);let[I,D,V,O]={street:[.54,3.29,11.56,12.34],dining:[1.02,.6,7.87,11.94],rank:[.34,2.19,7.32,11.82],bill:[.24,2.93,7.35,11.9],theatre:[.255,2.14,6.3,11.7]}[U],Q=H/W,re=_*.52+.061*Math.sin(g*.41),_e=Math.max(V,O/Q)/2*(1+Math.abs(re)*.28);x.left=-_e*Q,x.right=_e*Q,x.top=_e,x.bottom=-_e;let q=18*Math.cos(I);x.position.set(Math.sin(re)*q,D+18*Math.sin(I),Math.cos(re)*q),x.lookAt(0,D,0),x.updateProjectionMatrix(),T.animate?.(g,p?1:Math.max(0,(m-h)/1e3),m,p),s.add(T.world),f.render(s,x),s.remove(T.world)}return f.setScissorTest(!1),f.setViewport(0,0,S,b),!0}}}function Db(n){ne(n,Ii(),0,2.53,-2.3,11.6,5.2,.08);for(let t=0;t<19;t++)ne(n,[10047793,7024926,8930608][t%3],0,-.11,-2.25+t*.335,14,.2,.327);for(let t of[-1,1]){for(let i=0;i<10;i++){let r=ae(n,i%2?8588838:11936308,t*(1.49+.206*i),2.33,-1.62,.24,5.6);r.rotation.z=t*(.031+.017*i)}ae(n,Le,1.78*t,1.4,-1.36,.05,2.8),ne(n,ht,4.35*t,1.25,-.65,2.32,2.52,1.18);for(let i=0;i<4;i++){ne(n,Le,4.3*t,.71*i+.29,.022,2.5,.054,.1);for(let r=0;r<9;r++){let s=st(n,t*(3.4+.219*r),.71*i+.33,.02),o=.2+.125*((i+r)%3)/2;ae(s,[8662309,3039823,3228512][(r+2*i)%3],0,o/2,0,.079,o),ae(s,qe,0,o*.48,0,.082,o*.32),ae(s,4219716,0,o*1.23,0,.03,o*.46),ae(s,Le,0,o*1.46,0,.033,.04)}}}let e=new Xt({color:16770203});for(let t=-4;t<=4;t++){let i=t*1.025,r=3.43+Math.abs(t)*.13;ae(n,ot,i,r+.7,-.4,.015,1.5),Tr(n,new Yn(.062,.203,.231,20),Le,i,r,-.4,1,1,1),ge(n,e,i,r-.112,-.4,.116,.138,.116)}for(let t of[-1,1]){let i=st(n,2.26*t,0,1.36);ae(i,ht,0,.55,0,.09,1.1),ae(i,4396837,0,1.06,0,.78,.08),ae(i,qe,0,1.1,0,.741,.032),ae(i,Le,0,1.112,0,.726,.004),ae(i,7545652,0,1.121,0,.692,.014);for(let s of[-1,1])ae(i,qe,.22*s,1.146,.17*s,.179,.026),ae(i,Le,.22*s,1.17,.17*s,.109,.027),ae(i,ht,.22*s,1.19,.17*s,.079,.018);let r=.36*t;ae(i,Le,r,1.2,-.27,.086,.19),ae(i,qe,r,1.38,-.27,.05,.3),ge(i,e,r,1.59,-.27,.043,.095,.043),Yc(i,16748594,2.5,2,r,1.6,-.27)}for(let t=0;t<3;t++)ae(n,[12878403,7082528,14718790][t],0,.004+t*.012,0,1.49-.07*t,.018);ae(n,9578041,0,.041,0,1.31,.01)}function Mu(n,e){let t=e==="vital",i=e==="marina",r=i?13336665:t?12680536:14785390,s=i?1077877:t?8985908:2571361,o=i?3150869:t?2168863:5386784,a=st(n),c=st(a,0,1.06,0),h=st(c,0,1.08,0);for(let u of[-1,1]){let f=u*.178;ae(a,ot,f,.594,0,.146,.955),ge(a,2103335,f,.15,.076,.165,.107,.257)}i&&Tr(a,new Yn(.264,.5,1.08,28),s,0,.686,0,1,1,.84),ge(c,s,0,.297,0,.401,.576,.301),ae(c,r,0,.77,.014,.131,.27),ne(c,qe,0,.542,.286,.193,.445,.041);for(let u of[-1,1])ge(c,ot,u*.134,.556,.29,.069,.254,.042,-u*.39),ge(h,r,u*.386,-.008,.012,.075,.106,.063),i&&ge(h,Le,u*.396,-.135,.052,.044,.076,.045);if(i)ge(h,o,.015,.218,-.19,.458,.42,.362),ge(h,o,.25,.321,-.276,.253,.266,.257),ge(c,Le,0,.485,.325,.043,.065,.04);else for(let u of[-1,1])ge(c,ot,u*.075,.667,.34,.089,.071,.046,u*.24);ge(h,r,0,.054,0,.405,.46,.374),ge(h,o,0,.25,-.044,.431,.334,.397);for(let u of[-1,1])ge(h,o,u*.34,.16,.06,.071,.166,.158),ge(h,2562073,u*.155,.025,.344,.032,.061,.023),ge(h,qe,u*.148,.047,.364,.009,.011,.009),ge(h,o,u*.165,.142,.334,.093,.022,.027,u*.099);if(ge(h,r,0,-.059,.377,.05,.057,.048),ge(h,6432043,0,-.167,.33,.079,t?.047:.016,.024),!i){for(let u of[-1,1])ge(h,o,.061*u,-.116,.365,.081,.032,.026,-u*.21);t?(ae(h,ot,0,.401,0,.52,.042),ae(h,ot,0,.505,0,.39,.223),ae(h,Le,0,.446,0,.395,.049)):ge(h,o,0,-.266,.108,.307,.142,.215)}let l=st(c,-.325,.524,.005);if(t){Eo(l,s,.105,[0,0,0],[-.26,-.219,.126],[-.47,.049,.29]),ge(l,r,-.48,.124,.321,.09,.135,.092,-.34),Eo(c,s,.108,[.335,.521,.011],[.5,.267,.181],[.187,.461,.42]),ge(c,r,.124,.494,.43,.126,.082,.074,.29),ae(a,ot,0,.912,.657,.022,1.74),ae(a,ot,0,.066,.657,.19,.034),ge(a,Le,0,1.825,.657,.092,.141,.092);for(let u=-2;u<=2;u++)ae(a,ot,0,1.835+u*.026,.657,.091,.01)}else{let u=st(c,-.2,.237,.393);u.rotation.z=.276;for(let[f,d]of[[-.173,.308],[.131,i?.222:.246]])ge(u,6826515,f,0,0,d*1.14,d,.133),ge(u,Le,f,0,.068,d*1.145,d,.101),ge(u,i?13200171:15776611,f,0,.094,d*1.1,d*.946,.089);for(let[f,d,g]of[[.173,.118,ht],[.179,.103,qe],[.182,.092,ot]])ge(u,g,.052,0,f,d,d,.019);ne(u,ot,.578,0,.134,.786,.115,.066);for(let f=0;f<11;f++)ne(u,Le,.244+f*.057,0,.172,.008,.112,.009);ne(u,ht,-.331,0,.172,.061,.18,.041);for(let f=0;f<6;f++)for(let d of i?[0]:[-.003,.003])ne(u,qe,.306,(f-2.5)*.017+d,.204,1.264,.0025,.0035);if(i){ne(u,ht,1.033,0,.144,.235,.139,.052);for(let f=0;f<3;f++)for(let d of[-1,1])ge(u,qe,.953+f*.073,d*.091,.143,.023,.034,.022)}else{ge(u,Le,1.069,0,.144,.148,.122,.035);for(let f=-5.5;f<=5.5;f++)ne(u,qe,1.034,f*.014,.183,.177,.005,.009,f*.115),ge(u,Le,1.169-.016*Math.abs(f),f*.024,.176,.018,.016,.011);ge(u,ht,1.235,.012,.157,.061,.059,.032),ge(u,Le,1.241,.015,.184,.031,.033,.014)}Eo(c,s,.099,[.319,.55,.019],[.551,.138,.142],[.495,.344,.472]),ge(c,r,.475,.391,.54,.092,.109,.089),Eo(l,s,.111,[0,0,0],[-.246,-.109,.266],[-.072,-.35,.647]),ge(l,r,-.011,-.364,.663,.136,.087,.051)}return{root:a,body:c,arm:l,head:h,singer:t}}function wm(n,e,t,i){let r=n.getContext("webgl2",{antialias:!0});if(!r)return null;let s=new _s({canvas:n,context:r,antialias:!0}),o=Am(n,e,Mu),a=new qn,c=new Vt(35,1,.1,50),h=r.getExtension("WEBGL_debug_renderer_info"),l=h&&/SwiftShader|llvmpipe/.test(r.getParameter(h.UNMASKED_RENDERER_WEBGL)),u=l||matchMedia("(prefers-reduced-motion: reduce)").matches;s.toneMapping=nc,s.toneMappingExposure=1.11,s.shadowMap.enabled=!0,s.shadowMap.type=Ya,a.background=new Xe(1511715);let f=st(a);Db(f),Mn(f);let d=new po(16768419,46,12,.52,.41);d.position.set(-1.7,4.86,3.1),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),d.shadow.bias=-3e-4,d.target.position.set(0,1.31,0),a.add(d,d.target,new $n(16766653,12089800,.82)),Yc(a,16746543,13,6,1.35,3,-1.12),Yc(a,7446015,6,6,2.22,2,1);let g=["joao","vital","marina"].map(x=>Mu(a,x)),_=[];for(let x of[-1,1])for(let w=0;w<2;w++){let N=st(a,x*(1.66+w*1.27),0,1.7),H=ge(N,3556704,0,.91,0,.29,.49,.26);ge(N,w?9654586:15248513,0,1.54,0,.267,.31,.25),ge(N,w?3741224:6370857,0,1.624,.08,.29,.27,.235),ae(N,ht,0,.45,0,.265,.85),H.material=H.material.clone(),_.push({guest:N,top:H})}_.forEach(({guest:x})=>x.visible=!1);let m=!0,p=[],S=0,b=null,y=-1e3,E=!1,A=!0,R=mm(n,Mu,t,i,()=>A=!0,l);for(let[x,w]of Object.entries({pointerdown:R.down,pointermove:R.move,pointerup:R.release,pointercancel:N=>R.release(N,!0),lostpointercapture:N=>R.release(N,!0)}))n.addEventListener(x,N=>{R.active()&&(w(N),N.stopImmediatePropagation())},!0);function U(){let x=n.clientWidth||1,w=n.clientHeight||1;s.setPixelRatio(Math.min(devicePixelRatio,1.8,(l?1350:1920)/x)),s.setSize(x,w,!1),c.aspect=x/w,c.updateProjectionMatrix(),A=!0}n.onpointerdown=x=>{b=x.clientX-S*360,n.setPointerCapture(x.pointerId)},n.onpointermove=x=>{b!=null&&(S=qh.clamp((x.clientX-b)/360,-.59,.59),A=!0)},n.onlostpointercapture=()=>b=null,new ResizeObserver(U).observe(n),U();function T(x){if(requestAnimationFrame(T),!A&&(R.active()||u||x-y<32))return;y=x,A=!1;let w=u?0:x/1e3,N=S+.064*Math.sin(w*.42);if(R.render(s,x)||o.render(s,c.aspect,w,S,x,u))return;let H=m&&c.aspect>1.3,W=Math.max(5.85,(H?14.1:9.1)/c.aspect);H?c.setViewOffset(1e3,1e3/c.aspect,-174,0,1e3,1e3/c.aspect):c.clearViewOffset(),c.position.set(Math.sin(N)*W,2.023,Math.cos(N)*W),c.lookAt(0,1.42,0),g.forEach(({root:I,body:D,arm:V,head:O,singer:Q},re)=>{I.position.x=(re-1)*1.56,I.position.z=re===1?.29:0,I.rotation.y=(1-re)*.22;let _e=m||p[re]?1:.89;I.scale.setScalar(_e);let q=E&&(m||p[re])?Math.sin(w*vs()):0;D.rotation.z=.025*Math.sin(2*w)+q*.012,O.rotation.y=Math.sin(w*1.1)*.135,O.rotation.x=.035*Math.sin(w*2.6)+.05*q,V.rotation.z=Q?.08*Math.cos(2*w)+q*.034:q*.21}),s.render(a,c)}return T(0),{show(x,w,N,H,W,I,D){if(R.show(N==="board"?H:null,D),N==="board"){A=!0;return}n.style.cursor="",o.show(N,H,x,W,I),m=!x,p=x?.band||[],E=w;let V=x?[...x.tables.flatMap(O=>O.people),...x.bar,...x.critic?[3]:[]]:[];_.forEach(({guest:O,top:Q},re)=>{O.visible=re<V.length,O.visible&&Q.material.color.setHex([2571361,ot,ht,qe][V[re]])}),A=!0}}}var Tu=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return Lb(e).buffer}};function Lb(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,i),i+=r.byteLength}return t}function wu(n){return new Eu(n).unpack()}function Cu(n){let e=new Au,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Eu=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,r="",s,o;for(;i<e;)s=t[i],s<160?(o=s,i++):(s^192)<32?(o=(s&31)<<6|t[i+1]&63,i+=2):(s^224)<16?(o=(s&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(s&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Au=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,s=Math.floor(r*2**52),o=2**32,a=t<<31|i+1023<<20|s/o&1048575,c=s%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let o=t[s];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Tu,this._textEncoder=new TextEncoder}};var Rm=!0,Pm=!0;function Ss(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function ui(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){wo("Unable to polyfill events");return}let r=n.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(a,c){if(a!==e)return s.apply(this,arguments);let h=l=>{let u=t(l);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,h),s.apply(this,[a,h])};let o=r.removeEventListener;r.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let h=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,h])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function Im(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Rm=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Dm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Pm=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function wo(){if(typeof window=="object"){if(Rm)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Ms(n,e){Pm&&console.warn(n+" is deprecated, please use "+e+" instead.")}function Lm(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){let r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Ss(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Ss(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Ss(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=Ss(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Cm(n){return Object.prototype.toString.call(n)==="[object Object]"}function Pu(n){return Cm(n)?Object.keys(n).reduce(function(e,t){let i=Cm(n[t]),r=i?Pu(n[t]):n[t],s=i&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):n}function Ru(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Ru(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{Ru(n,n.get(r),t)})}))}function Iu(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&Ru(n,a,r)})}),r}var cl={};Ho(cl,{fixNegotiationNeeded:()=>Ou,shimAddTrackRemoveTrack:()=>Fu,shimAddTrackRemoveTrackWithNative:()=>Nm,shimGetSendersWithDtmf:()=>Uu,shimGetUserMedia:()=>ol,shimMediaStream:()=>Du,shimOnTrack:()=>Lu,shimPeerConnection:()=>al,shimSenderReceiverGetStats:()=>Nu});var Um=wo;function ol(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(h=>{if(h==="require"||h==="advanced"||h==="mediaSource")return;let l=typeof a[h]=="object"?a[h]:{ideal:a[h]};l.exact!==void 0&&typeof l.exact=="number"&&(l.min=l.max=l.exact);let u=function(f,d){return f?f+d.charAt(0).toUpperCase()+d.slice(1):d==="deviceId"?"sourceId":d};if(l.ideal!==void 0){c.optional=c.optional||[];let f={};typeof l.ideal=="number"?(f[u("min",h)]=l.ideal,c.optional.push(f),f={},f[u("max",h)]=l.ideal,c.optional.push(f)):(f[u("",h)]=l.ideal,c.optional.push(f))}l.exact!==void 0&&typeof l.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",h)]=l.exact):["min","max"].forEach(f=>{l[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,h)]=l[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},r=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let h=function(l,u,f){u in l&&!(f in l)&&(l[f]=l[u],delete l[u])};a=JSON.parse(JSON.stringify(a)),h(a.audio,"autoGainControl","googAutoGainControl"),h(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let h=a.video.facingMode;h=h&&(typeof h=="object"?h:{ideal:h});let l=e.version<66;if(h&&(h.exact==="user"||h.exact==="environment"||h.ideal==="user"||h.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!l)){delete a.video.facingMode;let u;if(h.exact==="environment"||h.ideal==="environment"?u=["back","rear"]:(h.exact==="user"||h.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(g=>g.kind==="videoinput");let d=f.find(g=>u.some(_=>g.label.toLowerCase().includes(_)));return!d&&f.length&&u.includes("back")&&(d=f[f.length-1]),d&&(a.video.deviceId=h.exact?{exact:d.deviceId}:{ideal:d.deviceId}),a.video=i(a.video),Um("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return Um("chrome: "+JSON.stringify(a)),c(a)},s=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,h){r(a,l=>{t.webkitGetUserMedia(l,c,u=>{h&&h(s(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return r(c,h=>a(h).then(l=>{if(h.audio&&!l.getAudioTracks().length||h.video&&!l.getVideoTracks().length)throw l.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return l},l=>Promise.reject(s(l))))}}}function Du(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Lu(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.track.id):o={track:s.track};let a=new Event("track");a.track=s.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)}),r.stream.getTracks().forEach(s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.id):o={track:s};let a=new Event("track");a.track=s,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else ui(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function Uu(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let h=r.apply(this,arguments);return h||(h=e(this,a),this._senders.push(h)),h};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){s.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],i.apply(this,[s]),s.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Nu(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=r.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Iu(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let s=i.apply(this,[]);return s.forEach(o=>o._pc=this),s}),ui(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(o=>Iu(o,s.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let r=arguments[0],s,o,a;return this.getSenders().forEach(c=>{c.track===r&&(s?a=!0:s=c)}),this.getReceivers().forEach(c=>(c.track===r&&(o?a=!0:o=c),c.track===r)),a||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Nm(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(h=>{if(this.getSenders().find(u=>u.track===h))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(h=>a.indexOf(h)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),r.apply(this,arguments)}}function Fu(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Nm(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let l=t.apply(this);return this._reverseStreams=this._reverseStreams||{},l.map(u=>this._reverseStreams[u.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(l){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},l.getTracks().forEach(u=>{if(this.getSenders().find(d=>d.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[l.id]){let u=new n.MediaStream(l.getTracks());this._streams[l.id]=u,this._reverseStreams[u.id]=l,l=u}i.apply(this,[l])};let r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(l){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[l.id]||l]),delete this._reverseStreams[this._streams[l.id]?this._streams[l.id].id:l.id],delete this._streams[l.id]},n.RTCPeerConnection.prototype.addTrack=function(l,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(_=>_===l))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===l))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[u.id];if(g)g.addTrack(l),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let _=new n.MediaStream([l]);this._streams[u.id]=_,this._reverseStreams[_.id]=u,this.addStream(_)}return this.getSenders().find(_=>_.track===l)};function s(h,l){let u=l.sdp;return Object.keys(h._reverseStreams||[]).forEach(f=>{let d=h._reverseStreams[f],g=h._streams[d.id];u=u.replace(new RegExp(g.id,"g"),d.id)}),new RTCSessionDescription({type:l.type,sdp:u})}function o(h,l){let u=l.sdp;return Object.keys(h._reverseStreams||[]).forEach(f=>{let d=h._reverseStreams[f],g=h._streams[d.id];u=u.replace(new RegExp(d.id,"g"),g.id)}),new RTCSessionDescription({type:l.type,sdp:u})}["createOffer","createAnswer"].forEach(function(h){let l=n.RTCPeerConnection.prototype[h],u={[h](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?l.apply(this,[g=>{let _=s(this,g);f[0].apply(null,[_])},g=>{f[1]&&f[1].apply(null,g)},arguments[2]]):l.apply(this,arguments).then(g=>s(this,g))}};n.RTCPeerConnection.prototype[h]=u[h]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let h=c.get.apply(this);return h.type===""?h:s(this,h)}}),n.RTCPeerConnection.prototype.removeTrack=function(l){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!l._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(l._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(d=>{this._streams[d].getTracks().find(_=>l.track===_)&&(f=this._streams[d])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(l.track),this.dispatchEvent(new Event("negotiationneeded")))}}function al(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function Ou(n,e){e.version>102||ui(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var ul={};Ho(ul,{shimAddTransceiver:()=>Wu,shimCreateAnswer:()=>Yu,shimCreateOffer:()=>qu,shimGetDisplayMedia:()=>Fm,shimGetParameters:()=>Xu,shimGetStats:()=>Bu,shimGetUserMedia:()=>ll,shimOnTrack:()=>ku,shimPeerConnection:()=>hl,shimRTCDataChannel:()=>Gu,shimReceiverGetStats:()=>Vu,shimRemoveStream:()=>Hu,shimSenderGetStats:()=>zu});function ll(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){Ms("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return r(a,"mozAutoGainControl","autoGainControl"),r(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a,"autoGainControl","mozAutoGainControl"),r(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Fm(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function ku(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function hl(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function Bu(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[s,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[s||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(h=>{h.type=t[h.type]||h.type})}catch(h){if(h.name!=="TypeError")throw h;c.forEach((l,u)=>{c.set(u,Object.assign({},l,{type:t[l.type]||l.type}))})}return c}).then(o,a)}}function zu(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Vu(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),ui(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Hu(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Ms("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Gu(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Wu(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(s){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=r,a.sendEncodings=r,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Xu(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function qu(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Yu(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var fl={};Ho(fl,{shimAudioContext:()=>tf,shimCallbacksAPI:()=>Ju,shimConstraints:()=>Om,shimCreateOfferLegacy:()=>ef,shimGetUserMedia:()=>ju,shimLocalStreamsAPI:()=>$u,shimRTCIceServerUrls:()=>Ku,shimRemoteStreamsAPI:()=>Zu,shimTrackEventTransceiver:()=>Qu});function $u(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function Zu(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(s)>=0)return;i._remoteStreams.push(s);let o=new Event("addstream");o.stream=s,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function Ju(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(h,l){let u=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[u]);return l?(f.then(h,l),Promise.resolve()):f},e.createAnswer=function(h,l){let u=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[u]);return l?(f.then(h,l),Promise.resolve()):f};let a=function(c,h,l){let u=r.apply(this,[c]);return l?(u.then(h,l),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,h,l){let u=s.apply(this,[c]);return l?(u.then(h,l),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,h,l){let u=o.apply(this,[c]);return l?(u.then(h,l),Promise.resolve()):u},e.addIceCandidate=a}function ju(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i(Om(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,r,s){e.mediaDevices.getUserMedia(i).then(r,s)}.bind(e))}function Om(n){return n&&n.video!==void 0?Object.assign({},n,{video:Pu(n.video)}):n}function Ku(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){let s=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(Ms("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,s.push(a)):s.push(i.iceServers[o])}i.iceServers=s}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Qu(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function ef(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function tf(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var sf={};Ho(sf,{removeExtmapAllowMixed:()=>ml,shimAddIceCandidateNullOrEmpty:()=>Io,shimConnectionState:()=>pl,shimMaxMessageSize:()=>Ro,shimParameterlessSetLocalDescription:()=>Do,shimRTCIceCandidate:()=>Co,shimRTCIceCandidateRelayProtocol:()=>dl,shimSendThrowTypeError:()=>Po});var Ts=Ff(rf());function Co(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let r=new e(i),s=Ts.default.parseCandidate(i.candidate);for(let o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,ui(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function dl(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||ui(n,"icecandidate",e=>{if(e.candidate){let t=Ts.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Ro(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=Ts.default.splitSections(a.sdp);return c.shift(),c.some(h=>{let l=Ts.default.parseMLine(h);return l&&l.kind==="application"&&l.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let h=parseInt(c[1],10);return h!==h?-1:h},r=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},s=function(a,c){let h=65536;e.browser==="firefox"&&e.version===57&&(h=65535);let l=Ts.default.matchPrefix(a.sdp,"a=max-message-size:");return l.length>0?h=parseInt(l[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(h=2147483637),h},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),h=r(c),l=s(arguments[0],c),u;h===0&&l===0?u=Number.POSITIVE_INFINITY:h===0||l===0?u=Math.max(h,l):u=Math.min(h,l);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return o.apply(this,arguments)}}function Po(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let o=r.send;r.send=function(){let c=arguments[0],h=c.length||c.size||c.byteLength;if(r.readyState==="open"&&s.sctp&&h>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let s=i.apply(this,arguments);return t(s,this),s},ui(n,"datachannel",r=>(t(r.channel,r.target),r))}function pl(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function ml(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function Io(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Do(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var Ub=Ff(rf());function km({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=wo,i=Lm(n),r={browserDetails:i,commonShim:sf,extractVersion:Ss,disableLog:Im,disableWarnings:Dm,sdp:Ub};switch(i.browser){case"chrome":if(!cl||!al||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=cl,Io(n,i),Do(n,i),ol(n,i),Du(n,i),al(n,i),Lu(n,i),Fu(n,i),Uu(n,i),Nu(n,i),Ou(n,i),Co(n,i),dl(n,i),pl(n,i),Ro(n,i),Po(n,i),ml(n,i);break;case"firefox":if(!ul||!hl||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=ul,Io(n,i),Do(n,i),ll(n,i),hl(n,i),Bu(n,i),ku(n,i),Hu(n,i),zu(n,i),Vu(n,i),Gu(n,i),Wu(n,i),Xu(n,i),qu(n,i),Yu(n,i),Co(n,i),pl(n,i),Ro(n,i),Po(n,i);break;case"safari":if(!fl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=fl,Io(n,i),Do(n,i),Ku(n,i),ef(n,i),Ju(n,i),$u(n,i),Zu(n,i),Qu(n,i),ju(n,i),tf(n,i),Co(n,i),dl(n,i),Ro(n,i),Po(n,i),ml(n,i);break;default:t("Unsupported browser!");break}return r}var Nb=km({window:typeof window>"u"?void 0:window}),of=Nb;function Pr(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var _l=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU),s=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),h={__peerData:this._dataCount,n:s,data:c,total:r};t.push(h),o=a,s++}return this._dataCount++,t}}};function Fb(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n)t.set(r,i),i+=r.byteLength;return t}var af=of.default||of,Lo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return af.browserDetails.browser}getVersion(){return af.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=af.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Ob=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),zm=()=>Math.random().toString(36).slice(2),Bm={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},cf=class extends _l{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Bm,this.browser=Lo.getBrowser(),this.browserVersion=Lo.getVersion(),this.pack=Cu,this.unpack=wu,this.supports=(function(){let t={browser:Lo.isBrowserSupported(),webRTC:Lo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Bm),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!Lo.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=Ob,this.randomToken=zm}},Yt=new cf,kb="PeerJS: ";var lf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[kb,...t];for(let r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Pe=new lf,gf={},Bb=Object.prototype.hasOwnProperty,hn="~";function No(){}Object.create&&(No.prototype=Object.create(null),new No().__proto__||(hn=!1));function zb(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Vm(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new zb(t,i||n,r),o=hn?hn+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],s]:n._events[o].push(s):(n._events[o]=s,n._eventsCount++),n}function gl(n,e){--n._eventsCount===0?n._events=new No:delete n._events[e]}function Qt(){this._events=new No,this._eventsCount=0}Qt.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)Bb.call(t,i)&&e.push(hn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Qt.prototype.listeners=function(e){var t=hn?hn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,s=i.length,o=new Array(s);r<s;r++)o[r]=i[r].fn;return o};Qt.prototype.listenerCount=function(e){var t=hn?hn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};Qt.prototype.emit=function(e,t,i,r,s,o){var a=hn?hn+e:e;if(!this._events[a])return!1;var c=this._events[a],h=arguments.length,l,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),h){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,r),!0;case 5:return c.fn.call(c.context,t,i,r,s),!0;case 6:return c.fn.call(c.context,t,i,r,s,o),!0}for(u=1,l=new Array(h-1);u<h;u++)l[u-1]=arguments[u];c.fn.apply(c.context,l)}else{var f=c.length,d;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),h){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,i);break;case 4:c[u].fn.call(c[u].context,t,i,r);break;default:if(!l)for(d=1,l=new Array(h-1);d<h;d++)l[d-1]=arguments[d];c[u].fn.apply(c[u].context,l)}}return!0};Qt.prototype.on=function(e,t,i){return Vm(this,e,t,i,!1)};Qt.prototype.once=function(e,t,i){return Vm(this,e,t,i,!0)};Qt.prototype.removeListener=function(e,t,i,r){var s=hn?hn+e:e;if(!this._events[s])return this;if(!t)return gl(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!i||o.context===i)&&gl(this,s);else{for(var a=0,c=[],h=o.length;a<h;a++)(o[a].fn!==t||r&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[s]=c.length===1?c[0]:c:gl(this,s)}return this};Qt.prototype.removeAllListeners=function(e){var t;return e?(t=hn?hn+e:e,this._events[t]&&gl(this,t)):(this._events=new No,this._eventsCount=0),this};Qt.prototype.off=Qt.prototype.removeListener;Qt.prototype.addListener=Qt.prototype.on;Qt.prefixed=hn;Qt.EventEmitter=Qt;gf=Qt;var Ir={};Pr(Ir,"ConnectionType",()=>Qi);Pr(Ir,"PeerErrorType",()=>Ut);Pr(Ir,"BaseConnectionErrorType",()=>hf);Pr(Ir,"DataConnectionErrorType",()=>_f);Pr(Ir,"SerializationType",()=>Tl);Pr(Ir,"SocketEventType",()=>Ki);Pr(Ir,"ServerMessageType",()=>Kt);var Qi=(function(n){return n.Data="data",n.Media="media",n})({}),Ut=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),hf=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),_f=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),Tl=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Ki=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),Kt=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Hm="1.5.5",uf=class extends gf.EventEmitter{constructor(e,t,i,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+r+"peerjs?key="+s}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Hm),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Pe.log("Server message received:",s)}catch{Pe.log("Invalid server message",r.data);return}this.emit(Ki.Message,s)},this._socket.onclose=r=>{this._disconnected||(Pe.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(Ki.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Pe.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Pe.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:Kt.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Ki.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},xl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Qi.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(i.label,r);i._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Pe.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Pe.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Pe.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:Kt.Candidate,payload:{candidate:o.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Pe.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(hf.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Pe.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(hf.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Pe.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Pe.log("Listening for data channel"),e.ondatachannel=o=>{Pe.log("Received data channel");let a=o.channel;s.getConnection(t,i)._initializeDataChannel(a)},Pe.log("Listening for remote stream"),e.ontrack=o=>{Pe.log("Received remote stream");let a=o.streams[0],c=s.getConnection(t,i);if(c.type===Qi.Media){let h=c;this._addStreamToMediaConnection(a,h)}}}cleanup(){Pe.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Pe.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Pe.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Qi.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:Kt.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Ut.WebRTC,r),Pe.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(Ut.WebRTC,i),Pe.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Pe.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Pe.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:Kt.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(Ut.WebRTC,r),Pe.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(Ut.WebRTC,i),Pe.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,r=this.connection.provider;Pe.log("Setting remote description",t);let s=this;try{await i.setRemoteDescription(t),Pe.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(Ut.WebRTC,o),Pe.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Pe.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Pe.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Ut.WebRTC,t),Pe.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Pe.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Pe.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Pe.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},yl=class extends gf.EventEmitter{emitError(e,t){Pe.error("Error:",t),this.emit("error",new ff(`${e}`,t))}},ff=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},vl=class extends yl{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},bl=class n extends vl{static#e=this.ID_PREFIX="mc_";get type(){return Qi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Yt.randomToken(),this._negotiator=new xl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Pe.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Pe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Pe.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case Kt.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case Kt.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Pe.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Pe.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},df=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:r,path:s,key:o}=this._options,a=new URL(`${t}://${i}:${r}${s}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Hm),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Pe.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Yt.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Yt.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Pe.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},Sl=class n extends vl{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Qi.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+zm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new xl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Pe.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Pe.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Pe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(_f.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case Kt.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Kt.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Pe.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},Fo=class extends Sl{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Sl.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Pe.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Uo=class extends Fo{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new _l,this.serialization=Tl.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=wu(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let r=Fb(i.data);this._handleDataMessage({data:r})}}_send(e,t){let i=Cu(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Pe.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},pf=class extends Fo{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=Tl.None}},mf=class extends Fo{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Yt.chunkedMTU){this.emitError(_f.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=Tl.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var Ml=class n extends yl{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:pf,json:mf,binary:Uo,"binary-utf8":Uo,default:Uo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Yt.CLOUD_HOST,port:Yt.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Yt.randomToken(),config:Yt.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Yt.CLOUD_HOST?this._options.secure=Yt.isSecure():this._options.host==Yt.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Pe.setLogFunction(this._options.logFunction),Pe.logLevel=this._options.debug||0,this._api=new df(t),this._socket=this._createServerConnection(),!Yt.supports.audioVideo&&!Yt.supports.data){this._delayedAbort(Ut.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Yt.validateId(i)){this._delayedAbort(Ut.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(Ut.ServerError,r))}_createServerConnection(){let e=new uf(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Ki.Message,t=>{this._handleMessage(t)}),e.on(Ki.Error,t=>{this._abort(Ut.SocketError,t)}),e.on(Ki.Disconnected,()=>{this.disconnected||(this.emitError(Ut.Network,"Lost connection to server."),this.disconnect())}),e.on(Ki.Close,()=>{this.disconnected||this._abort(Ut.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,r=e.src;switch(t){case Kt.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Kt.Error:this._abort(Ut.ServerError,i.msg);break;case Kt.IdTaken:this._abort(Ut.UnavailableID,`ID "${this.id}" is taken`);break;case Kt.InvalidKey:this._abort(Ut.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Kt.Leave:Pe.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case Kt.Expire:this.emitError(Ut.PeerUnavailable,`Could not connect to peer ${r}`);break;case Kt.Offer:{let s=i.connectionId,o=this.getConnection(r,s);if(o&&(o.close(),Pe.warn(`Offer received for existing Connection ID:${s}`)),i.type===Qi.Media){let c=new bl(r,this,{connectionId:s,_payload:i,metadata:i.metadata});o=c,this._addConnection(r,o),this.emit("call",c)}else if(i.type===Qi.Data){let c=new this._serializers[i.serialization](r,this,{connectionId:s,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(r,o),this.emit("connection",c)}else{Pe.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(s);for(let c of a)o.handleMessage(c);break}default:{if(!i){Pe.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=i.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):Pe.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Pe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Ut.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Pe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Ut.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Pe.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new bl(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Pe.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Pe.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Pe.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Pe.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Pe.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Pe.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Ut.ServerError,t))}};var Gm=["\xCDris","Luz","Tom\xE1s","Nuno"];function El(n,e=0){return String(n??"").replace(/[^\p{L}\p{N}_-]/gu,"").slice(0,8)||"\u5E97\u957F"+(e+1)}function Wm(n,e,t={}){if(!Number.isInteger(e)||e<2||e>4)throw Error("\u65E0\u6548\u4EBA\u6570");return{limit:e,options:t,seats:[{name:El(n),online:!0}],version:0,game:null}}function Xm(n,e,t){if(typeof e!="string"||!/^[a-f0-9]{32}$/.test(e))return-1;let i=n.seats.findIndex(r=>r.token===e);if(i<0){if(n.game||(i=n.seats.findIndex(r=>!r.online),i<0&&(i=n.seats.length),i>=n.limit))return-1;n.seats[i]={token:e,name:El(t,i)}}return n.seats[i].online=!0,i}function qm(n){n.game||(n.seats=Array.from({length:n.limit},(e,t)=>n.seats[t]?.online?n.seats[t]:{name:Gm[t],ai:!0}),n.game=$o(n.limit,n.options),n.version++)}function Ym(n,e){let t=n.seats[e];!n.game||n.game.over||!e||!t||t.online||t.ai||(n.seats[e]={name:Gm[e],ai:!0})}function Al(n,e){let{limit:t,version:i}=n,r=n.game?Vb(n.game,e):null;return{id:e,limit:t,version:i,options:n.options,seats:n.seats.map(s=>({name:s.name,online:!!s.online,ai:!!s.ai})),game:n.game?r:null}}function xf(n,e,t){let i=n.game;return!i||i.over||an(i).id!==e||!n.seats[e]?.online||t?.version!==n.version||!Or(i,t.action)?!1:(n.version++,!0)}function $m(n){let e=n.game;if(!e||e.over||!n.seats[an(e).id].ai)return!1;let t=Zo(e);return Or(e,t)?(n.version++,!0):!1}function Vb(n){let{deck:e,bag:t,...i}=n;return{...i,next:e[0],remaining:e.length,available:t.length}}var yf=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),Ui=()=>location.hash.match(/^#room=([a-f0-9]{32})$/)?.[1];function vf(n,e){try{let t="fado.room.v2."+n;if(e===null)sessionStorage.removeItem(t);else if(e)sessionStorage.setItem(t,JSON.stringify(e));else return JSON.parse(sessionStorage.getItem(t))}catch{}}var Zm=()=>Ui()&&vf(Ui()),Hb=["localhost","127.0.0.1"].includes(location.hostname)&&new URLSearchParams(location.search).get("signal")==="local",Gb={...Yt.defaultConfig,iceServers:Yt.defaultConfig.iceServers.map(n=>Array.isArray(n.urls)?{...n,urls:n.urls.flatMap(e=>e.startsWith("turn:")?[e,e+"?transport=tcp"]:[e])}:n)},Wb=Hb?{host:location.hostname,port:9100,path:"/signal",secure:!1,config:{iceServers:[{urls:"turn:127.0.0.1:3499?transport=tcp",username:"test",credential:"local"}]}}:{config:Gb};function Jm({name:n,limit:e,restore:t,rules:i},r,s){let o=e?yf():Ui(),a="fado2-"+o,c=e?Wm(n,e,i):t?.room,h=t?.token??yf();if(c)for(let x of c.seats.slice(1))x.online=!1;history.replaceState(null,"","#room="+o);let l=()=>vf(o,c?{room:c}:{token:h,name:n});l();let u,f,d=!1,g,_,m,p=0,S=new Map;function b(x,w){x?.open&&x.send(JSON.stringify(w))}function y(x,w){let N=Date.now(),H=setInterval(()=>{d||Date.now()-N>22e3?(clearInterval(H),x.close()):x.open&&x.send("ping")},4500);x.on("close",()=>clearInterval(H)),x.on("data",W=>{if(d||typeof W!="string"||W.length>15e4)return;if(N=Date.now(),W==="ping"){x.open&&x.send("pong");return}if(W==="pong")return;let I;try{I=JSON.parse(W,(D,V)=>{if(typeof V=="string"&&/[<>&"']/.test(V))throw Error("Invalid text");return V})}catch{return}I&&typeof I=="object"&&w(I)})}function E(){if(d)return;l();for(let[w,N]of S)b(N,Al(c,w));r(structuredClone(Al(c,0))),clearTimeout(m);let x=c.game;x&&!x.over&&c.seats[an(x).id].ai&&(m=setTimeout(()=>{$m(c)&&E()},x.phase==="place"?1320:870))}function A(x){let w=-1,N=setTimeout(()=>{w<0&&x.close()},15e3);y(x,W=>{if(W.leave){x.close();return}if(w<0){if(w=Xm(c,W.token,W.name),W.leave){x.close();return}if(w<0){b(x,{rejected:!0}),setTimeout(()=>x.close(),600);return}clearTimeout(N);let I=S.get(w);S.set(w,x),I?.close(),E()}else S.get(w)===x&&(xf(c,w,W)?E():b(x,Al(c,w)))});function H(){clearTimeout(N),!(S.get(w)!==x||d)&&(S.delete(w),c.seats[w].online=!1,u&&E())}x.on("close",H),x.on("error",H)}function R(){clearTimeout(_),clearTimeout(g),clearTimeout(m);let x=u;if(u=f=null,c){for(let w of S.keys())c.seats[w].online=!1;S.clear()}x?.destroy()}function U(){if(!(d||g)){if(clearTimeout(_),p++>=4){s("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u548C\u623F\u4E3B\u9875\u9762\u540E\u91CD\u8BD5\u3002",!0);return}s("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8FDE\u2026"),g=setTimeout(()=>{g=null,T()},2200)}}function T(){if(R(),d)return;let x=u=new Ml(c?a:"dg-guest-"+yf(),Wb);_=setTimeout(U,18e3),x.on("open",()=>{if(d||u!==x)return;if(c){clearTimeout(_),p=0,E();return}let w=f=x.connect(a,{reliable:!0});w.on("open",()=>b(w,{token:h,name:El(n)})),y(w,N=>{if(w===f&&!(N.seats&&!Array.isArray(N.seats))){if(N.rejected){d=!0,R(),s("\u623F\u95F4\u5DF2\u6EE1\u6216\u5BF9\u5C40\u5DF2\u7ECF\u5F00\u59CB\u3002\u8BF7\u8054\u7CFB\u623F\u4E3B\u91CD\u65B0\u9080\u8BF7\u3002",!0);return}clearTimeout(_),p=0,r(N)}}),w.on("close",()=>{f===w&&U()}),w.on("error",()=>{f===w&&U()})}),x.on("connection",w=>{c&&u===x?A(w):w.close()}),x.on("disconnected",()=>{u===x&&!d&&setTimeout(()=>{u===x&&!x.destroyed&&x.disconnected&&x.reconnect()},2500)}),x.on("error",w=>{u!==x||d||c&&(w.type==="webrtc"||w.type==="peer-unavailable")||!c&&f?.open&&w.type==="network"||U()})}return s(c?"\u6B63\u5728\u521B\u5EFA\u623F\u95F4\u2026":"\u6B63\u5728\u8FDE\u63A5\u623F\u4E3B\u2026"),window.addEventListener("pagehide",()=>{b(f,{leave:!0}),d=!0,R()}),window.addEventListener("pageshow",x=>{x.persisted&&location.reload()}),T(),{host:!!c,link:location.href,start(){c&&(qm(c),E())},replace(x){c&&(Ym(c,x),E())},move(x){c?(xf(c,0,x),E()):f?.open?b(f,x):U()},close(){b(f,{leave:!0}),d=!0,clearTimeout(m),R(),c&&vf(o,null)}}}var Pt=n=>document.querySelector(n),e0=Pt("main"),un=Pt("dialog"),t0=Pt("canvas"),Ke=null,Oo=!1,Dr="all",Ht,k,gn,en,nt=0,kn=2,ws=!1,Cs=!1,mn=!0,bf,jm,Rl="",On=[],$t=0,ko=0,Pl=Jp(),Mt=null,Es=!1,Rs=null,n0=0,wl=!1;try{Es=localStorage.getItem("fado.fast")==="yes"}catch{}var Sf="fado.table.v1",Ge=(n,e,t="")=>'<button data-do="'+n+'" class="'+t+'">'+e+"</button>",En=(n,e)=>'<div class="row"><span>'+n+"</span><b>"+e+"</b></div>",Il=Fr,Cl=n=>!en&&n<(k?.humans||1),Lr=n=>rt[n]+" \xB7 "+(gn?n===nt?"\u4F60":gn.seats[n].ai?"AI":gn.seats[n].name:Cl(n)?k.humans?"\u73A9\u5BB6"+(n+1):"\u4F60":"AI"),i0=()=>Ge("mixer",mn?"\u266B \u58F0\u97F3":"\u5DF2\u9759\u97F3","sound");function Mf(){tn("\u963F\u5C14\u6CD5\u739B \xB7 \u58F0\u97F3",'<p>\u5DE6\u4FA7\u662F\u590D\u5F26\u4E3B\u65CB\u5F8B\uFF0C\u53F3\u4FA7\u662F\u5C3C\u9F99\u5F26\u4F34\u594F\u3002\u4E09\u9996\u539F\u521B\u5668\u4E50\u66F2\u4F7F\u7528 <a class="credits" href="MUSIC.md" target="_blank" rel="noopener">CC BY \u5409\u4ED6\u91C7\u6837</a>\u3002</p><div class="playlist">'+Kn.map((n,e)=>Ge("listen:"+e,n.song,!rl()&&(k?Ur():er??1)===e?"sel":"")).join("")+'</div><label class="disc">\u64AD\u653E\u672C\u673A\u5F55\u97F3<input type="file" accept="audio/*" id="disc"></label><small id="track"></small>'+Ge("listen:auto","\u6062\u590D\u8282\u5E86\u914D\u4E50","wide")+Ge("music",mn?"\u5168\u90E8\u9759\u97F3":"\u6253\u5F00\u58F0\u97F3","wide")+[["music","\u4E50\u961F"],["room","\u8857\u9053\u4E0E\u9910\u9986"],["effects","\u52A8\u4F5C\u97F3\u6548"]].map(([n,e])=>'<label class="level">'+e+'<input type="range" min="0" max="100" data-level="'+n+'" value="'+hi[n]+'"><output>'+hi[n]+"</output></label>").join("")+'<h3>\u8BD5\u542C\u97F3\u6548</h3><div class="samples">'+[["tram","\u7535\u8F66\u9A76\u8FC7"],["cash","\u786C\u5E01\u843D\u684C"],["dine","\u9910\u5177\u4E0E\u8FDB\u9910"],["pour","\u5012\u9152"],["glass","\u78B0\u676F"],["clap","\u6EE1\u5802\u638C\u58F0"]].map(([n,e])=>Ge("sample:"+n,e)).join("")+"</div>"),Pt("#track").textContent=rl()||"\u4EC5\u5728\u672C\u673A\u64AD\u653E\uFF0C\u4E0D\u4E0A\u4F20\u5F55\u97F3\u3002"}document.addEventListener("change",async n=>{if(n.target.id!=="disc")return;let e=n.target.files?.[0];if(e){mn||Pt('[data-do="music"]').click();try{await wr(e),Mf()}catch{Pt("#track")&&(Pt("#track").textContent="\u65E0\u6CD5\u64AD\u653E\u8BE5\u5F55\u97F3\uFF0C\u8BF7\u9009\u62E9\u6D4F\u89C8\u5668\u652F\u6301\u7684\u97F3\u9891\u6587\u4EF6\u3002")}}});un.addEventListener("input",n=>{let e=n.target.dataset.level;e&&(Sm(e,n.target.value),n.target.nextElementSibling.value=n.target.value)});function wf(n){Pt("#notice").textContent=n,clearTimeout(jm),jm=setTimeout(()=>Pt("#notice").textContent="",2500)}function tn(n,e){un.innerHTML="<header><h2>"+n+"</h2>"+Ge("cancel","\u5173\u95ED")+"</header><article>"+e+"</article>",un.open||un.showModal()}function Dl(){try{return JSON.parse(localStorage.getItem(Sf))}catch{return null}}function As(){Mt=Rs=null,wl=Oo=!1,Pt("#cash-note").className="",Ke=null,er=null,nl(1),delete document.body.dataset.view,document.body.className="menu",e0.innerHTML='<div class="toolbar"><a href="../">\u2039 \u6E38\u620F\u5927\u5385</a>'+Ge("guide","\u73A9\u6CD5")+i0()+'</div><section class="welcome"><div><div class="kicker">\u2726\u3000LISBOA\u3000 \xB7\u3000 1955\u3000\u2726</div><h1>\u6CD5\u6735\u4E4B\u5BB6</h1><div class="roman">H O U S E\u3000 O F\u3000 F A D O</div><p>\u5728\u91CC\u65AF\u672C\u7684\u591C\u91CC\uFF0C\u628A\u638C\u58F0\u8C31\u6210\u6B4C\u3002</p></div><div class="setup"><div class="counts"><b>\u9910\u5385\u6570</b>'+[2,3,4].map(n=>Ge("count:"+n,n+" \u4EBA",n===kn?"sel":"")).join("")+'</div><div class="switches">'+Ge("special",(ws?"\u25C6":"\u25C7")+" \u7279\u9080\u4E50\u624B",ws?"lit":"")+(kn===2?Ge("duo",(Cs?"\u25C6":"\u25C7")+" \u53CC\u4EBA\u52A9\u624B",Cs?"lit":""):"")+"</div>"+(Dl()?Ge("resume","\u7EE7\u7EED\u4E0A\u6B21\u7ECF\u8425","wide primary"):"")+Ge("local","\u5355\u4EBA\u5BF9\u6218 \xB7 "+(kn-1)+" \u4F4D\u7535\u8111\u3000\u203A","wide "+(Dl()?"":"primary"))+'<div class="pair modes">'+Ge("shared","\u540C\u5C4F\u8F6E\u73A9")+Ge("lesson","\u6559\u5B66\u5C40")+Ge("online","\u8054\u673A\u623F\u95F4")+"</div></div></section>",Pl.refresh(),Ht?.show(null,mn)}function Xb(){tn("\u7ECF\u8425\u6307\u5357",`<h3>\u5728\u68CB\u76D8\u4E0A\u73A9</h3>\u62D6\u52A8\u5458\u5DE5\u8FDB\u5E97\uFF0C\u5E02\u96C6\u91CC\u7684\u4E50\u624B\u62D6\u5230\u821E\u53F0\uFF0C\u8857\u5934\u7684\u5BA2\u4EBA\u62D6\u5230\u9910\u684C\u3002\u53EF\u4EE5\u5148\u70B9\u540C\u4E00\u6392\u7684\u591A\u4F4D\u5BA2\u4EBA\uFF0C\u518D\u62D6\u52A8\u5176\u4E2D\u4E00\u4F4D\u3002\u91D1\u8272\u724C\u5B50\u6307\u793A\u53EF\u653E\u7684\u4F4D\u7F6E\u3002\u4E5F\u53EF\u4EE5\u5148\u70B9\u68CB\u5B50\u518D\u70B9\u843D\u70B9\uFF0C\u843D\u4E0B\u5373\u6309\u6807\u4EF7\u4ED8\u6B3E\u3002\u60F3\u9010\u7B14\u6838\u5BF9\u53EF\u5C55\u5F00\u884C\u52A8\u5217\u8868\u3002<h3>\u8F6E\u6B21\u548C\u56DE\u5408</h3>\u6BCF\u8F6E\u4ECE\u5148\u624B\u987A\u65F6\u9488\uFF0C\u6BCF\u4EBA\u884C\u52A8\u4E00\u6B21\u3002\u9876\u90E8\u663E\u793A\u8F6E\u6B21\u548C\u5F53\u524D\u5EA7\u6B21\uFF0C\u70B9\u5B83\u53EF\u4EE5\u770B\u6574\u8F6E\u8BB0\u5F55\u3002\u6D3E\u5458\u5DE5\u5230\u4E00\u4E2A\u5730\u70B9\uFF0C\u88AB\u6324\u51FA\u8005\u5148\u9886\u5956\uFF0C\u63A5\u7740\u7531\u539F\u73A9\u5BB6\u5B8C\u6210\u5730\u70B9\u884C\u52A8\u3002\u7B2C\u4E09\u9897\u661F\u51FA\u73B0\u540E\uFF0C\u5176\u4ED6\u8FD8\u6CA1\u884C\u52A8\u7684\u73A9\u5BB6\u6253\u5B8C\u672C\u8F6E\u3002<h3>\u4E50\u8C31\u56FE\u4F8B</h3>${Go([0,1,2,3])}\u3000\u5199\u8C31\u65F6\u6309\u56FE\u6848\u548C\u6570\u91CF\u4EA4\u4ED8\u3002\u6BCF\u9996\u66F2\u5B50\u90FD\u8981\u7528\u6389 ${di(0)}\u3002<h3>\u684C\u8FB9\u7684\u94B1\u76D8</h3>\u4F60\u6709 5 \u5143\u8D77\u59CB\u8D44\u91D1\u3002\u666E\u901A\u987E\u5BA2\u5165\u5EA7\u540E\uFF0C\u9910\u8D39\u8981\u7B49\u5173\u5E97\u65F6\u624D\u6536\u8FDB\u94B1\u76D8\u3002\u6BCF\u4EBA\u4ED8 1 \u5143\uFF0C\u540D\u8A89\u5230 3 \u6216 7 \u540E\uFF0C\u6BCF\u4EBA\u4ED8 2 \u6216 3 \u5143\u3002\u88AB\u6324\u51FA\u4E5F\u80FD\u9009\u73B0\u91D1\u5956\u52B1\u3002\u652F\u4ED8\u65F6\u628A\u94B1\u76D8\u91CC\u7684\u91D1\u5E01\u62D6\u5230\u5C0F\u7968\uFF0C\u6536\u6B3E\u65F6\u628A\u5C0F\u7968\u4E0A\u7684\u91D1\u5E01\u62D6\u56DE\u94B1\u76D8\uFF0C\u6216\u76F4\u63A5\u70B9\u786E\u8BA4\u3002\u70B9\u51FB\u94B1\u76D8\u67E5\u770B\u6D41\u6C34\u3001\u5207\u6362\u5FEB\u901F\u7ED3\u7B97\u3002\u6BCF\u5269 5 \u5143\u5728\u7EC8\u5C40\u503C 1 \u5206\u3002
 <h3>\u7B2C\u4E00\u665A\uFF0C\u5148\u8BF7\u4E00\u540D\u4E50\u624B</h3>\u5728\u8857\u533A\u70B9\u5927\u5267\u9662\u770B\u6F14\u51FA\uFF0C\u70B9\u8282\u5E86\u540D\u79F0\u9009\u62E9\u591C\u666F\u3002\u70B9\u9910\u684C\u53EF\u67E5\u770B\u9910\u8D39\u4E0E\u638C\u58F0\uFF0C\u63A5\u5BA2\u65F6\u53EF\u76F4\u63A5\u7B5B\u9009\u7A7A\u684C\u3002\u70B9\u4EAE\u8D77\u7684\u5E97\u9762\uFF0C\u6216\u4F7F\u7528\u884C\u52A8\u6309\u94AE\u3002\u5DE6\u53F3\u62D6\u52A8\u53EF\u65CB\u8F6C\u573A\u666F\u3002\u70B9\u897F\u5E02\u6216\u4E1C\u5E02\uFF0C\u96C7\u4E00\u540D\u5409\u4ED6\u624B\u548C\u4E00\u540D\u6B4C\u624B\u3002\u666E\u901A\u4E50\u624B\u4F1A\u5E26\u6765\u4E00\u4E2A\u97F3\u7B26\u3002\u4E0B\u4E00\u56DE\u5408\u53BB\u8857\u4E0A\u63A5\u5BA2\uFF0C\u4F18\u5148\u9009\u7070\u5BA2\uFF0C\u518D\u5230\u81EA\u5DF1\u9910\u5385\u5173\u5E97\uFF0C\u628A\u638C\u58F0\u5206\u7ED9\u4E50\u624B\u3002
 <h3>\u4E09\u540D\u5458\u5DE5\uFF0C\u8F6E\u6D41\u8C03\u5EA6</h3>\u524D\u4E09\u6B21\u4ECE\u624B\u4E2D\u6D3E\u5458\u5DE5\uFF0C\u6B64\u540E\u4ECE\u539F\u5E97\u94FA\u62D6\u5230\u65B0\u5730\u70B9\uFF0C\u4E5F\u53EF\u5148\u9009\u76EE\u7684\u5730\u518D\u9009\u5458\u5DE5\u3002\u81EA\u5DF1\u6709\u4EBA\u9A7B\u5B88\u7684\u533A\u57DF\uFF08\u542B\u6324\u51FA\u4F4D\uFF09\u4E0D\u53EF\u9009\u3002\u6324\u51FA\u5176\u4ED6\u9910\u5385\u7684\u5458\u5DE5\u65F6\uFF0C\u5BF9\u65B9\u7ACB\u5373\u9009\u7A7A\u4F4D\u62FF\u5956\u52B1\uFF0C\u7136\u540E\u4F60\u7EE7\u7EED\u884C\u52A8\u3002\u6240\u6709\u6709\u6548\u5730\u70B9\u90FD\u88AB\u81EA\u5DF1\u5360\u7528\u65F6\u53EF\u4EE5\u53EA\u8C03\u52A8\u3002
 <h3>\u8857\u5934\u4E0E\u5173\u5E97</h3>\u4ECE\u540C\u4E00\u5BA2\u7FA4\u9009\u5BA2\u4EBA\u5750\u540C\u4E00\u5F20\u7A7A\u684C\u3002\u8BC4\u8BBA\u5BB6\u72EC\u5360\u4E00\u684C\uFF0C\u4E0D\u4ED8\u6B3E\u4E5F\u4E0D\u9F13\u638C\u3002\u5173\u5E97\u5148\u6536\u9910\u8D39\uFF0C\u518D\u7528\u7070\u3001\u68D5\u638C\u58F0\u5347\u5409\u4ED6\u624B\uFF0C\u7528\u7070\u3001\u9ED1\u5347\u6B4C\u624B\u3002\u5347\u81F3 2 \u81F3 6 \u7EA7\u4F9D\u6B21\u9700 1\u30012\u30012\u30013\u30013 \u4EBA\u3002\u5427\u53F0\u53EA\u7ED9\u638C\u58F0\u3002\u89E3\u8058\u53EF\u5F97\u540D\u6C14\u5206\uFF0C\u7EED\u7EA6\u5219\u7559\u4E0B\u4E50\u624B\u3002\u8BC4\u8BBA\u5BB6\u79BB\u573A\u4F7F\u540D\u8A89\u524D\u8FDB\u4E24\u683C\uFF0C\u8FBE\u5230 5 \u89E3\u9501\u56DB\u4EBA\u684C\u3002
 <h3>\u6392\u7EC3\u4E0E\u5BA3\u4F20</h3>\u6392\u7EC3\u5BA4\u53EF\u62FF\u4E00\u4E2A\u97F3\u7B26\u6216\u4EA4\u51FA\u5B8C\u6574\u4E50\u8C31\u9700\u8981\u7684\u97F3\u7B26\u3002\u770B\u677F\u53EF\u5BA3\u4F20\u81F3\u5C11 2 \u7EA7\u4E14\u8D85\u8FC7\u5728\u699C\u8005\u7684\u4E50\u624B\uFF0C\u5F97\u540D\u6C14\u5206\u3001\u63A8\u8FDB\u540D\u8A89\uFF0C\u5E76\u7559\u4E0B\u6392\u540D\u6807\u8BB0\u3002\u4E5F\u53EF\u4ED8\u94B1\u7B7E\u56DE\u672A\u6EE1 6 \u7EA7\u7684\u5728\u699C\u4E50\u624B\u3002
 <h3>\u4E94\u9897\u661F\uFF0C\u7B2C\u4E09\u9897\u89E6\u53D1\u7EC8\u5C40</h3>\u6BCF\u7C7B\u4E50\u624B\u9996\u4F4D\u6EE1 6 \u7EA7\u3001\u9996\u4F4D\u5B8C\u6210\u4E09\u9996\u66F2\u5B50\u3001\u9996\u4F4D\u540D\u8A89\u6EE1 8 \u5404\u83B7\u4E00\u661F\u3002\u7B2C\u4E09\u9897\u51FA\u73B0\u540E\u6253\u5B8C\u672C\u8F6E\u3002\u5408\u8BA1\u5C40\u5185\u5206\u3001\u5728\u573A\u540D\u6C14\u3001\u661F\u7EA7\u3001\u770B\u677F\u6392\u540D\u3001\u4E50\u8C31\u548C\u4F59\u94B1\u3002\u5E73\u5C40\u4F9D\u6B21\u6BD4\u661F\u3001\u66F2\u6570\u548C\u94B1\u3002
 <h3>\u53EF\u9009\u6269\u5C55</h3>\u53CC\u4EBA\u52A9\u624B\u53EF\u7559\u5B88\u79BB\u5F00\u7684\u516C\u5171\u4E3B\u683C\uFF0C\u88AB\u5BF9\u624B\u6324\u51FA\u65F6\u4E5F\u6709\u5956\u52B1\u3002\u7279\u9080\u4E50\u624B\u4E0D\u7ED9\u97F3\u7B26\uFF0C\u6BCF\u5E97\u9650\u4E00\u4F4D\u3002Jo\xE3o \u53EF\u5728\u5BA1\u67E5\u65F6\u591A\u63A8\u8FDB\u4E00\u683C\uFF0CVital \u53EF\u8865\u4E24\u4E2A\u4EFB\u610F\u638C\u58F0\uFF0CMarina \u4ED8\u6E05\u540E\u8FD4\u4E24\u5143\u3002\u6BCF\u6B21\u8058\u671F\u5404\u9650\u4E00\u6B21\u3002
 <h3>\u963F\u5C14\u6CD5\u739B\u7684\u591C\u665A \xB7 1955</h3>\u4ECE\u7279\u8339\u6CB3\u8FB9\u5F80\u5761\u4E0A\u8D70\uFF0C\u53EF\u4EE5\u770B\u89C1\u7EA2\u9676\u74E6\u3001\u82B1\u7816\u5916\u5899\u548C\u7A97\u5916\u7684\u94C1\u827A\u9633\u53F0\u3002\u811A\u4E0B\u7684\u9ED1\u767D\u77F3\u94FA\u5730\u53EB cal\xE7ada portuguesa\uFF0C\u5899\u9762\u5F69\u91C9\u7816\u53EB azulejos\u3002\u6E38\u620F\u628A\u8FD9\u4E9B\u5143\u7D20\u6D53\u7F29\u5728\u4E00\u5EA7\u865A\u6784\u8857\u533A\u3002
 <p>\u4F20\u7EDF\u4E09\u91CD\u594F\u4E2D\uFF0C\u6B4C\u624B\u7AD9\u5728\u4E2D\u95F4\u3002\u5DE6\u8FB9\u7684\u8461\u8404\u7259\u5409\u4ED6\u6709\u516D\u5BF9\u91D1\u5C5E\u5F26\uFF0C\u5E38\u7528\u6E05\u4EAE\u7684\u77ED\u53E5\u5E94\u7B54\u6B4C\u58F0\u3002\u53F3\u8FB9\u7684\u53E4\u5178\u5409\u4ED6\u8D1F\u8D23\u4F4E\u97F3\u4E0E\u548C\u5F26\u3002\u6E38\u620F\u7528\u539F\u521B\u5668\u4E50\u8868\u73B0\u8FD9\u7EC4\u5BF9\u8BDD\u3002\u8FDB\u9910\u65F6\u6709\u676F\u76D8\u548C\u4EBA\u58F0\uFF0C\u8FDB\u5267\u9662\u540E\u4F1A\u5B89\u9759\u4E0B\u6765\u3002</p>
 <p>\u672C\u7248\u6309\u6240\u63D0\u4F9B\u56FE\u6587\u5236\u4F5C\uFF0C\u672A\u5C55\u793A\u7684\u66F2\u76EE\u3001\u53CC\u4EBA\u770B\u677F\u5206\u503C\u548C\u90E8\u5206\u5F00\u5C40\u914D\u7F6E\u4F7F\u7528\u8865\u914D\u6570\u636E\u3002</p>`)}function r0(n){let e=!!Ui();if(n){s0(n.name,n);return}tn(e?"\u5E94\u9080\u5165\u5E2D":"\u521B\u5EFA\u8054\u673A\u623F\u95F4","<p>"+(e?"\u8F93\u5165\u6635\u79F0\u52A0\u5165\u670B\u53CB\u7684\u9910\u5385\u3002":kn+" \u4EBA\u5C40 \xB7 \u5F00\u5C40\u65F6\u7A7A\u4F4D\u7531\u7535\u8111\u8865\u9F50\u3002\u8BF7\u623F\u4E3B\u4FDD\u6301\u9875\u9762\u6253\u5F00\u3002")+'</p><input id="nick" maxlength="8" placeholder="\u5E97\u957F\u6635\u79F0">'+Ge("connect",e?"\u52A0\u5165\u623F\u95F4":"\u521B\u5EFA\u5E76\u9080\u8BF7","wide primary"))}function s0(n,e){en=Jm({name:n,limit:Ui()?null:kn,restore:e,rules:{duo:Cs,special:ws}},t=>{if(Rl="",gn=t,nt=t.id,!t.game){qb();return}!k&&(un.close(),$t=nt,ko=-1),k=t.game,Bt()},(t,i)=>{Rl=t,i?tn("\u672A\u80FD\u8FDE\u63A5","<p>"+sn(t)+"</p>"+Ge("retry","\u91CD\u8BD5")+Ge("leave","\u9000\u51FA\u623F\u95F4")):k?wf(t):tn("\u8054\u673A\u623F\u95F4","<p>"+sn(t)+"</p>"+Ge("leave","\u8FD4\u56DE"))})}function qb(){tn("\u8054\u673A\u623F\u95F4 \xB7 "+gn.limit+" \u4EBA",'<p>\u5C06\u4E0B\u65B9\u94FE\u63A5\u53D1\u7ED9\u670B\u53CB\u3002\u7A7A\u4F4D\u7531\u7535\u8111\u63A5\u624B\uFF0C\u623F\u4E3B\u8BF7\u4FDD\u6301\u5728\u7EBF\u3002</p><input id="url" readonly>'+Ge("copy","\u590D\u5236\u9080\u8BF7\u94FE\u63A5","wide")+Array.from({length:gn.limit},(n,e)=>En(rt[e],gn.seats[e]?.online?gn.seats[e].name:"\u7B49\u5F85\u52A0\u5165")).join("")+"<p>"+(gn.options.special?"\u7279\u9080\u4E50\u624B\u3000":"")+(gn.limit===2&&gn.options.duo?"\u53CC\u4EBA\u52A9\u624B":"")+"</p>"+(nt===0?Ge("begin","\u5F00\u59CB\u8425\u4E1A","wide primary"):"\u7B49\u5F85\u623F\u4E3B\u5F00\u5C40")+Ge("leave","\u9000\u51FA\u623F\u95F4","wide")),Pt("#url").value=en.link}function Km(n){let e=$o(kn,{duo:Cs,special:ws,lesson:n==="lesson"});+n>=2&&+n<=kn&&(e.humans=+n),o0(e)}function o0(n){un.close(),k=n,nt=$t=ko=0,Bt()}function Tf(){clearTimeout(bf),en?.close(),history.replaceState(null,"",location.pathname+location.search),en=gn=k=null,Rl="",ko=nt=$t=0,un.close(),As()}function Yb(){let n=t=>t?En(t.name+"\u3000+"+t.points,Go(t.need)):"",e=k.deck?.[0]||k.next;tn("\u91CC\u65AF\u672C \xB7 \u516C\u5171\u56FE\u677F","<h3>\u661F\u7EA7\u91CC\u7A0B\u7891</h3>"+k.milestones.map((t,i)=>En([...rn,"\u4E09\u9996\u66F2\u5B50","\u540D\u8A89\u6EE1\u683C"][i],t==null?"\u25C7":rt[t]+" \u2605")).join("")+"<h3>\u4E50\u8C31\u4F9B\u5E94</h3>"+k.songs.map(n).join("")+(e?"<h4>\u4E0B\u4E00\u9996 \xB7 \u53EA\u4F5C\u9884\u544A</h4>"+n(e):"")+"<h3>\u8857\u5934</h3>"+k.street.map((t,i)=>En(["\u897F","\u4E2D","\u4E1C"][i]+(t.critic?" \xB7 \u8BC4\u8BBA\u5BB6":""),Il(t.people))).join("")+"<h3>\u4E50\u624B\u5E02\u96C6</h3>"+k.market.map((t,i)=>"<h4>"+rn[i]+"</h4>"+t.map(r=>En(r.name+" \xB7 "+(r.id?"\u7279\u9080":di(r.notation)),It(r)+" \u7EA7 \xB7 "+(It(r)===6?"\u5DF2\u767B\u9876":dn(r)+" \u5143"))).join("")).join("")+"<h3>\u5BA3\u4F20\u770B\u677F \xB7 \u6392\u540D\u5956\u52B1</h3>"+k.bill.map((t,i)=>En(rn[i]+" \xB7 "+(t?t.name+" "+t.fame+"\u7EA7":"\u7A7A"),k.awards[i].join(" / "))+"<small>"+k.ads[i].map((r,s)=>rt[s]+" "+r).join("\u3000")+"</small>").join("")+"<h3>\u5458\u5DE5\u4F4D\u7F6E \xB7 \u4E3B\u683C\u5728\u524D</h3>"+k.board.map((t,i)=>En(i<7?Gt(i):rt[i-7]+"\u5173\u5E97",t.map(r=>r?rt[r.owner]+(r.role==="assistant"?"\u52A9\u624B":""):"\u2014").join("\u3000"))).join(""))}function $b(n){let e="\u540D\u8A89 "+n.track+"/8\u3000\u6BCF\u5BA2 "+et.dinner[n.track]+" \u5143\u3000\u8BC4\u8BBA\u5BB6 "+et.critic[n.track]+" \u5143";return'<div class="band">'+n.band.map((t,i)=>"<div><b>"+(t?t.name+" \xB7 "+t.fame+"\u7EA7":"\u9A7B\u573A \xB7 0\u7EA7")+"</b><small>"+rn[i]+" \xB7 "+Fr(et.fans[i])+"</small></div>").join("")+'</div><div class="cafe">'+Qp(k,nt,Mt?.deal)+'<div class="ledger"><b>'+rt[n.id]+(n.id===nt?" \xB7 \u6211\u7684\u5E97":" \xB7 "+n.money+" \u5143")+"</b><span>"+e+'</span></div><div class="tables">'+et.tables.map((t,i)=>'<button data-do="table:'+i+'">'+t+"\u4EBA\u684C <b>"+(n.criticAt===i?"\u8BC4\u8BBA\u5BB6":i===2&&n.track<5?"\u672A\u5F00\u653E":Il(n.tables.find(r=>r.table===i)?.people||[]).replaceAll(" \xB7 ",""))+"</b></button>").join("")+'<button data-do="table:3">\u5427\u53F0 <b>'+Il(n.bar).replaceAll(" \xB7 ","")+'</b></button></div><div class="ledger resources"><span>'+di(4)+" \xD7 "+n.sheets.length+"</span>"+zn.map((t,i)=>"<b>"+di(i)+" \xD7 "+n.notes[i]+"</b>").join("")+"</div></div>"}function Zb(){let n=an(k);if(k.phase==="place"){if(!n.turns&&!k.special)return"\u70B9\u897F\u5E02\u6216\u4E1C\u5E02\u30025 \u5143\u521A\u597D\u591F\u8BF7\u4E00\u540D\u666E\u901A\u5409\u4ED6\u624B\u548C\u4E00\u540D\u6B4C\u624B\u3002";if(!n.turns)return"\u91D1\u8FB9\u63A8\u8350\u4E00\u540D\u53EF\u7528\u4E50\u624B\u3002\u7279\u9080\u4E50\u624B\u5E26\u6765\u4E00\u6B21\u6027\u6280\u80FD\uFF0C\u6BCF\u5BB6\u9650\u4E00\u4F4D\u3002";if(!n.tables.length&&!n.critic)return"\u53BB\u8857\u4E0A\u63A5\u5BA2\uFF0C\u7070\u5BA2\u80FD\u7ED9\u6240\u6709\u4E50\u624B\u9F13\u638C\u3002\u4E5F\u53EF\u4EE5\u8BF7\u8BC4\u8BBA\u5BB6\u63A8\u8FDB\u540D\u8A89\u3002";if(n.tables.length||n.critic)return"\u5173\u5E97\u6536\u6B3E\u3001\u5347\u7EA7\uFF0C\u7136\u540E\u51B3\u5B9A\u7559\u4E0B\u8C01\u3002\u5173\u5E97\u683C\u6709\u5458\u5DE5\u65F6\uFF0C\u5148\u628A\u4ED6\u8C03\u5230\u522B\u5904\u3002"}return{source:"\u4ECE\u539F\u5C97\u4F4D\u8C03\u8D70\u4E00\u4EBA\u3002\u5EFA\u8BAE\u4F18\u5148\u817E\u51FA\u5173\u5E97\u683C\u3002",decision:"\u4F60\u7684\u4EBA\u88AB\u6324\u51FA\u4E86\uFF0C\u9009\u4E00\u4E2A\u7A7A\u4F4D\u62FF\u5956\u52B1\u3002",applause:"\u540C\u4E00\u4F4D\u5BA2\u4EBA\u53EA\u80FD\u9F13\u638C\u4E00\u6B21\u3002\u5148\u5347\u7EA7\u63A5\u8FD1\u767B\u9876\u7684\u4E50\u624B\u3002",renew:"\u89E3\u8058\u7ACB\u5373\u5F97\u5206\uFF0C\u7EED\u7EA6\u53EF\u4EE5\u7EE7\u7EED\u5347\u7EA7\u3002",reward:"\u6324\u51FA\u5956\u52B1\u5C5E\u4E8E\u4F60\uFF0C\u9886\u53D6\u540E\u539F\u73A9\u5BB6\u7EE7\u7EED\u884C\u52A8\u3002"}[k.phase]||"\u91D1\u8FB9\u6807\u51FA\u4E00\u79CD\u53EF\u884C\u9009\u62E9\u3002\u70B9\u516C\u5171\u56FE\u677F\u53EF\u67E5\u66F2\u8C31\u3001\u770B\u677F\u5956\u52B1\u548C\u5458\u5DE5\u53BB\u5411\u3002"}var Cf=matchMedia("(min-width: 700px) and (min-height: 600px)"),Bo=()=>Cf.matches?"district":"street",er=null,Ur=()=>er??Mm(k.round);function Jb(){let n=Ur(),e=Kn[n],t=k.ps[$t].sheets;tn("\u91CC\u65AF\u672C \xB7 \u6F14\u51FA\u65E5\u5386","<h3>"+e.name+"\u3000\u300A"+e.song+"\u300B</h3><p>"+e.desc+"</p><p>\u6BCF\u4E09\u8F6E\u66F4\u6362\u8857\u666F\u548C\u914D\u4E50\u3002\u53EF\u5728\u672C\u673A\u9884\u89C8\u5176\u4ED6\u8282\u5E86\uFF0C\u4E0D\u6539\u53D8\u5BF9\u5C40\u89C4\u5219\u3002</p>"+Kn.map((i,r)=>Ge("night:"+r,(n===r?"\u25C6 ":"")+i.name+" \xB7 "+i.song,"wide")).join("")+Ge("night:auto",er===null?"\u2713 \u8DDF\u968F\u8F6E\u6B21":"\u6062\u590D\u8DDF\u968F\u8F6E\u6B21","wide")+(t.length?"<h3>\u672C\u5E97\u5DF2\u521B\u4F5C</h3>"+t.map(i=>En(i.name,Go(i.need))).join(""):"")+(Ht?Ge("theatre","\u8FDB\u5165\u5927\u5267\u9662","wide primary"):""))}function a0(n){if(Mt)return;let e=k.ps[$t],t=n===3,i=t?e.bar:e.tables.find(c=>c.table===n)?.people||[],r=n===2&&e.track<5,s=e.criticAt===n;if($t===nt&&k.actor===nt&&!k.over&&gi(k).some(c=>c.action[0]==="seat"&&c.action[2]===n)){Oo=!0,Dr=String(n),Ke==="rank"&&(Ke=Bo()),Bt();return}let a=i.map((c,h)=>En("\u5EA7\u4F4D "+(h+1)+" \xB7 "+Bn[c]+"\u5BA2",c===0?"\u5168\u4F53\u4E50\u624B":c===1?"\u6B4C\u624B":"\u4E24\u79CD\u5409\u4ED6\u624B")).join("");tn(rt[e.id]+" \xB7 "+(t?"\u5427\u53F0":et.tables[n]+"\u4EBA\u684C"),r?"<p>\u540D\u8A89\u8FBE\u5230 5 \u65F6\u5F00\u653E\uFF0C\u8FD8\u9700 "+(5-e.track)+" \u683C\u3002</p>":s?"<p>\u8BC4\u8BBA\u5BB6\u72EC\u5360\u6574\u684C\u3002\u672C\u6B21\u5173\u5E97\u4E0D\u4ED8\u9910\u8D39\u3001\u4E0D\u9F13\u638C\uFF0C\u5BA1\u67E5\u4F7F\u540D\u8A89\u524D\u8FDB\u4E24\u683C\u3002</p>":En("\u5165\u5EA7\u4EBA\u6570",i.length+" / "+(t?2:et.tables[n]))+En(Cn(k,e).paid?"\u5DF2\u6536\u9910\u8D39":"\u5173\u5E97\u5F85\u6536\u9910\u8D39",(t?0:i.length*Cn(k,e).rate)+" \u5143")+"<h3>\u53EF\u9F13\u638C\u7684\u5BF9\u8C61</h3>"+(a||"<p>"+(t?"\u901A\u8FC7\u6324\u51FA\u5956\u52B1\u9080\u8BF7\u5427\u53F0\u5BA2\u4EBA\u3002":"\u524D\u5F80\u8857\u5934\uFF0C\u5728\u540C\u4E00\u5BA2\u7FA4\u4E2D\u9009\u5BA2\u5165\u5EA7\u3002")+"</p>")+(Ht?Ge("inspect","\u67E5\u770B\u9910\u5385\u5168\u666F","wide primary"):""))}Cf.addEventListener("change",()=>{k&&Ht&&["street","district"].includes(Ke)&&(Ke=Bo(),Bt())});function jb(n,e,t){!k||k.over||e!==k.seq||k.actor!==nt||Mt||Ke!=="board"||un.open||(Rs=t,Af(n))}function Kb(){if(Ke!=="board"||k.actor!==nt||Mt)return"";let n=k.phase==="action"&&k.destination<2,e=k.phase==="action"&&k.destination>=2&&k.destination<4,t;return k.phase==="place"&&(t=an(k).turns<3?"\u628A\u5F85\u547D\u5DE5\u4EBA\u62D6\u5230\u4EAE\u8D77\u7684\u5E97\u94FA":"\u4ECE\u5E97\u95E8\u6216\u4E0B\u65B9\u62D6\u52A8\u5728\u5C97\u5DE5\u4EBA\uFF0C\u8C03\u5F80\u65B0\u5730\u70B9"),k.phase==="source"&&(t="\u70B9\u9009\u8981\u8C03\u52A8\u7684\u5DE5\u4EBA\uFF0C\u6216\u62D6\u5230"+Gt(k.destination)),n&&(t="\u62D6\u4E50\u624B\u5230\u5BF9\u5E94\u821E\u53F0\u4F4D\uFF0C\u843D\u4E0B\u5373\u4ED8\u8D39"+(k.hired?"\u3002\u70B9\u5DF2\u5165\u56E2\u7684\u4E50\u624B\u7ED3\u675F\u96C7\u7528":"")),e&&(t="\u70B9\u9009\u540C\u4E00\u6392\u7684\u5BA2\u4EBA\uFF0C\u62D6\u5230\u7A7A\u684C\u3002\u8BC4\u8BBA\u5BB6\u72EC\u5360\u4E00\u684C\uFF0C\u843D\u5EA7\u5373\u4ED8\u8D39"),t?'<div class="board-guide">'+t+"<small>\u4E5F\u53EF\u5148\u70B9\u68CB\u5B50\uFF0C\u518D\u70B9\u843D\u70B9</small></div>":""}function Qb(n){let e=k.phase==="place"?[["\u4E50\u624B\u5E02\u96C6","\u897F\u5E02\u6709\u8461\u8404\u7259\u5409\u4ED6\u624B\uFF0C\u4E1C\u5E02\u6709\u53E4\u5178\u5409\u4ED6\u624B\u3002\u4E24\u8FB9\u90FD\u80FD\u8BF7\u6B4C\u624B\u3002"],["\u8857\u5934","\u5728\u897F\u8857\u6216\u4E1C\u8857\u9009\u540C\u4E00\u7EC4\u5BA2\u4EBA\uFF0C\u5B89\u6392\u5230\u4E00\u5F20\u7A7A\u684C\u3002"],["\u6392\u7EC3\u4E0E\u5BA3\u4F20","\u6392\u7EC3\u5BA4\u53D6\u97F3\u7B26\u6216\u5199\u8C31\u3002\u540D\u6C14\u8FBE\u5230 2 \u5C31\u53EF\u4EE5\u4E0A\u770B\u677F\u3002"],["\u5173\u5E97","\u672C\u6B21\u53EF\u6536 "+Cn(k,n).due+" \u5143\uFF0C\u518D\u7528\u638C\u58F0\u63D0\u5347\u4E50\u624B\u540D\u6C14\u3002"]]:k.destination<2?[["\u5E02\u96C6 \xB7 \u4ECE\u4E0A\u5230\u4E0B",rn.slice(k.destination,k.destination+2).join("\u3001")+"\u3002\u6BCF\u884C\u81F3\u591A\u8BF7\u4E00\u4EBA\u3002"],["\u4E50\u624B\u94ED\u724C","\u56FE\u6848\u4EE3\u8868\u5165\u56E2\u8D60\u9001\u7684\u97F3\u7B26\uFF0C\u91D1\u5E01\u662F\u672C\u6B21\u96C7\u7528\u8D39\u3002\u661F\u6807\u4E3A\u7279\u9080\u4E50\u624B\u3002"]]:k.destination<4?[["\u4E00\u684C\u4E00\u6279","\u70B9\u9009\u540C\u6392\u5BA2\u4EBA\uFF0C\u518D\u70B9\u91D1\u8272\u684C\u724C\u3002\u518D\u6B21\u70B9\u9009\u53EF\u53D6\u6D88\u3002"],["\u638C\u58F0","\u7070\u5BA2\u652F\u6301\u5168\u90E8\u4E50\u624B\uFF0C\u68D5\u5BA2\u652F\u6301\u5409\u4ED6\u624B\uFF0C\u9ED1\u5BA2\u652F\u6301\u6B4C\u624B\u3002\u8BC4\u8BBA\u5BB6\u53EA\u63D0\u5347\u540D\u8A89\u3002"]]:[];return'<div class="scorecard"><h3>\u4ECA\u591C\u7684\u4E09\u91CD\u594F</h3><div class="lineup">'+rn.map((t,i)=>{let r=n.band[i];return"<span>"+t+"<b>"+(r?r.name+" \xB7 "+It(r):"\u865A\u4F4D\u4EE5\u5F85")+"</b></span>"}).join("")+"</div>"+e.map(([t,i])=>"<p><b>"+t+"</b>\u3000"+i+"</p>").join("")+"<h3>\u8857\u533A\u52A8\u6001</h3>"+k.log.slice(0,3).map(t=>"<p>"+sn(t)+"</p>").join("")+"</div>"}function e1(){return Ht?'<div class="views">'+[["board","\u68CB\u76D8"],...Cf.matches?[["district","\u5168\u666F"]]:[],["live","\u821E\u53F0"],["dining","\u9910\u5385"],["street","\u8857\u533A"],["bill","\u770B\u677F"],["theatre","\u5267\u9662"],["rank","\u6392\u540D"]].map(([n,e])=>Ge("view:"+n,e,(Ke||"live")===n?"sel":"")).join("")+Ge("festival","\u2726 "+Kn[Ur()].name,"festival")+"</div>":""}function Ef(){let n=k&&!k.over&&k.actor===nt&&k.phase==="place"?gi(k).map(i=>i.action[1]):[],e=k?Ur():er??1,t=k?.ps[$t];nl(e,Ke||(!Ht&&k?"district":"live"),t?t.tables.reduce((i,r)=>i+r.people.length,t.bar.length):0),Ht?.show(k?.ps[$t],mn,Ke,k,n,e,!Mt&&k?.actor===nt&&$t===nt&&!k?.over)}function t1(n){if(Mt)return;if(n==="theatre"){Ke="theatre",Bt();return}if(n==="rank"){Rf();return}if(typeof n=="string"&&n.startsWith("table:")){a0(Number(n.slice(-1)));return}if(!["street","district"].includes(Ke)||n==null)return;if($t!==nt&&n>=7){$t=nt,Bt();return}let e=On.findIndex(t=>t.action[0]==="place"&&t.action[1]===n);e>=0&&k.phase==="place"&&k.actor===nt&&!k.over?Pt('[data-do="play:'+e+'"]')?.click():wf(Gt(n)+" \xB7 "+(k.phase==="place"?"\u5F53\u524D\u4E0D\u53EF\u6D3E\u9063":"\u8BF7\u5148\u5B8C\u6210\u5F53\u524D\u884C\u52A8"))}function n1(){if(Mt||Ke==="rank"||k.over||k.phase!=="place"||k.actor!==nt)return"";let n=Kn[Ur()];return'<div class="bulletin">'+(Ht?Ge("theatre","<small>TEATRO\u3000\xB7\u3000"+n.name+"</small><b>\u4ECA\u591C\u4E0A\u6F14\u3000\u300A"+n.song+"\u300B</b>","ticket"):"")+'<div class="chronicle"><b>\u8857\u533A\u52A8\u6001</b>'+k.log.slice(0,3).map(e=>"<p>"+sn(e)+"</p>").join("")+"</div></div>"}function i1(){if(Mt)return tm(Mt.deal,k.round);if(Ke==="rank")return"<h2>"+(k.over?"\u7EC8\u573A \xB7 "+k.results.filter(l=>l.win).map(l=>rt[l.id]).join("\u3001")+" \u83B7\u80DC":"\u9884\u8BA1\u58F0\u671B")+'</h2><div class="scores">'+c0()+"</div>"+Ge(k.over?"leave":"view:"+Bo(),k.over?"\u8FD4\u56DE\u83DC\u5355":"\u7EE7\u7EED\u7ECF\u8425","wide primary");let n=k.actor===nt,e=an(k),t={place:"\u6D3E\u5458\u5DE5\u53BB\u54EA\u513F\uFF1F",source:"\u8C03\u52A8\u54EA\u4F4D\u5458\u5DE5\uFF1F",assistant:"\u662F\u5426\u7559\u5B88\uFF1F",decision:"\u9009\u62E9\u6324\u51FA\u4F4D",reward:"\u9886\u53D6\u6324\u51FA\u5956\u52B1",action:Gt(k.destination||0)+" \xB7 "+(k.hired?"\u7EE7\u7EED\u96C7\u7528\uFF1F":"\u9009\u62E9\u884C\u52A8"),applause:"\u5206\u914D\u638C\u58F0",peak:"\u804C\u4E1A\u5DC5\u5CF0",renew:"\u51B3\u5B9A\u53BB\u7559",return:"\u9001\u56DE\u8BC4\u8BBA\u5BB6",over:"\u4ECA\u665A\u7684\u6210\u7EE9"}[k.phase];if(k.over)return"<h2>\u6F14\u51FA\u843D\u5E55</h2><p>"+k.results.filter(l=>l.win).map(l=>Lr(l.id)).join("\u3001")+" \u83B7\u80DC</p>"+Ge("results","\u67E5\u770B\u8BA1\u5206","primary wide")+Ge("leave","\u8FD4\u56DE\u83DC\u5355","wide");if(!n)return"<h2>"+Lr(e.id)+"</h2><p>"+t+'</p><div class="wait"></div><p>'+k.log.slice(0,4).map(sn).join("<br>")+"</p>";On=gi(k).sort((l,u)=>k.phase==="place"?0:u.weight-l.weight);let i=On.filter(l=>l.action[0]==="seat"),r=i.length?'<div class="filters">'+[["all","\u5168\u90E8"],...Array.from(new Set(i.map(l=>l.action[2]))).sort().map(l=>[String(l),et.tables[l]+"\u4EBA\u684C"]),...On.some(l=>l.action[0]==="critic")?[["critic","\u8BC4\u8BBA\u5BB6"]]:[]].map(([l,u])=>Ge("filter:"+l,u,Dr===l?"sel":"")).join("")+"</div>":"";r&&Dr!=="all"&&(On=On.filter(({action:l})=>l[0]==="undo"||(Dr==="critic"?l[0]==="critic":l[0]==="seat"&&l[2]===Number(Dr))));let s=Kb(),o=s&&!k.lesson&&On.some(l=>!["undo","end"].includes(l.action[0])),a=o&&!Oo,c=On.findIndex(l=>l.action[0]==="undo"),h=On.reduce((l,u)=>l.weight>=u.weight?l:u);return'<div class="row"><h2>'+t+"</h2>"+(c>=0?Ge("play:"+c,"\u91CD\u65B0\u6D3E\u9063","undo"):'<b class="actor">'+(k.actor!==k.turn?"\u6324\u51FA \xB7 "+rt[nt]:k.humans?Lr(nt):"\u4F60\u7684\u56DE\u5408")+"</b>")+"</div>"+(k.actor!==k.turn?'<div class="interrupt">'+rt[k.turn]+"\u56DE\u5408\u4E2D\uFF0C"+rt[k.actor]+"\u5148\u5904\u7406\u6324\u51FA\u3002</div>":"")+s+(o?Ge("actions",a?"\u5C55\u5F00\u884C\u52A8\u5217\u8868\u3000\u2304":"\u6536\u8D77\u884C\u52A8\u5217\u8868\u3000\u2303","toggle-actions"):"")+(a?Qb(e):r+(nm(k)||(k.lesson?'<div class="tip">'+Zb()+"</div>":""))+(k.phase==="applause"?'<div class="tip">\u5269\u4F59\u638C\u58F0\u3000'+Il(k.applause)+(k.wild?"\u3000\u4EFB\u610F \xD7 "+k.wild:"")+"</div>":"")+'<div class="options">'+On.map(({label:l,detail:u,action:f},d)=>f[0]==="undo"?"":Ge("play:"+d,im(k,f,l,u),(k.lesson&&On[d]===h?"best ":"")+"opt "+f[0])).join("")+"</div>")}function Bt(){if(clearTimeout(bf),!en)try{k.over?localStorage.removeItem(Sf):localStorage.setItem(Sf,JSON.stringify(k))}catch{}!en&&k.humans&&Cl(k.actor)&&!k.over&&(nt=k.actor);let n=!wl,e=ko!==k.seq,t=e&&wl&&k.event?.receipt;if(wl=!0,e&&(Mt=null),e){if(Dr="all",Ht&&k.event&&!["board","rank","district","theatre"].includes(Ke)&&((k.event.k==="seat"||k.event.k==="critic")&&(Ke="dining"),["hire","sign","clap","close"].includes(k.event.k)&&(Ke=null),k.event.k==="post"&&(Ke="bill")),k.event&&(!k.event.receipt||!k.event.receipt.income&&!k.event.receipt.spent)&&k.event.k!=="close"&&Li(k.over?"star":k.event.k),t&&(t.income||t.spent)){["bar","bonusNote"].includes(k.event.k)&&Li(k.event.k);let o=k.event.k==="close"?"close":"cash";setTimeout(()=>Li(o),matchMedia("(prefers-reduced-motion: reduce)").matches?0:425),t.spent&&t.income&&setTimeout(()=>Li("cash"),990)}ko=k.seq,$t=k.actor===nt||k.over?nt:k.actor}document.body.className="playing",Ht&&!k.over&&n&&(Ke="board"),Ht&&e&&k.phase==="place"&&k.actor===nt&&!["rank","theatre"].includes(Ke)&&(Ke="board"),k.over&&e&&Ht&&(Ke="rank"),document.body.dataset.view=Ke||"live",document.body.classList.toggle("paying",!!Mt),Ef();let{ids:i,position:r}=Jo(k);if(e0.innerHTML="<nav>"+Ge("exit","\u2039 \u83DC\u5355")+rd(k)+i0()+Ge("guide","\u73A9\u6CD5")+'</nav><div class="players">'+i.map(o=>k.ps[o]).map((o,a)=>Ge("focus:"+o.id,'<b><i class="seat-mark seat'+o.id+'">'+(a<r?"\u2713":a+1)+"</i>"+Lr(o.id)+"</b><span>"+o.points+" \u5206\u3000"+o.stars.length+' \u2605 <i class="mini"></i>'+o.money+"</span>",($t===o.id?"viewing ":"")+(!k.over&&k.turn===o.id?"turn-owner ":"")+(!k.over&&k.actor===o.id?"current":""))).join("")+'</div><section class="stage">'+e1()+(Ke==="theatre"?'<div class="playbill">'+Kn[Ur()].name+"\u3000\u300A"+Kn[Ur()].song+"\u300B</div>":"")+'<div class="caption">'+(Rl||sn(k.log[0]))+"</div>"+$b(k.ps[$t])+"</section><aside>"+i1()+n1()+"<footer>"+Ge("market","\u516C\u5171\u56FE\u677F")+Ge("log","\u7ECF\u8425\u8BB0\u5F55")+Ge("results","\u8BA1\u5206")+(en?Ge("players","\u623F\u95F4"):"")+"</footer></aside>",!n&&e&&k.event&&!t&&Ke==="board"&&(k.event.id!==nt||k.humans)){let o=document.createElement("div");o.className="board-move";let a={place:"\u6D3E\u5F80",hire:"\u96C7\u7528 ",critic:"\u9080\u8BF7",clap:"\u638C\u58F0 \xB7 ",post:"\u5BA3\u4F20 ",compose:"\u5199\u8C31 ",source:"\u8C03\u79BB"}[k.event.k]||"";o.innerHTML=rt[k.event.id]+" \xB7 "+a+sn(k.event.text),Pt("aside").append(o),setTimeout(()=>o.remove(),1650)}let s=t&&k.event.id!==nt;if(Pl.refresh(t,Rs,s?Pt('.players [data-do="focus:'+k.event.id+'"] .mini'):null),e&&(Rs=null),t&&(Cl(k.event.id)||k.event.id===nt||!Pt("#cash-note").classList.contains("mine"))){let{title:o,spent:a,income:c,after:h}=t,l=k.event.id,u=document.querySelector("#cash-note");u.textContent=rt[l]+" \xB7 "+o+"\u3000"+(a?"\u2212"+a+" ":"")+(c?"+"+c+" ":"")+"\u4F59 "+h+" \u5143",u.className=l===nt?"mine":"other",clearTimeout(u.hide),u.hide=setTimeout(()=>u.className="",l===nt?2450:1200)}k.over&&e&&!Ht&&Rf(),!en&&!Cl(k.actor)&&!k.over&&(bf=setTimeout(()=>{Or(k,Zo(k)),Bt()},k.phase==="place"?1320:870))}function Qm(n){n0=n,tn(rt[n]+" \xB7 \u8D26\u7C3F",em(k,n,nt,Es))}function Af(n){en?en.move({version:gn.version,action:n}):Or(k,n)&&Bt()}document.addEventListener("keydown",n=>{n.key==="Escape"&&Mt&&!un.open&&(Mt=null,Bt())});function c0(){return Bs(k).map(n=>"<h3>"+Lr(n.id)+"\u3000"+n.total+" \u5206 \xB7 "+k.ps[n.id].stars.length+" \u2605</h3>"+n.parts.map((e,t)=>En(["\u5C40\u5185","\u9A7B\u573A\u540D\u6C14","\u661F\u7EA7","\u770B\u677F\u6392\u540D","\u66F2\u76EE\u6536\u85CF","\u4F59\u6B3E"][t],e)).join("")).join("")}function Rf(){if(Mt=null,Ht){Ke="rank",Bt();return}tn(k.over?"\u7EC8\u573A \xB7 "+k.results.filter(n=>n.win).map(n=>rt[n.id]).join("\u3001")+" \u83B7\u80DC":"\u9884\u8BA1\u58F0\u671B",c0())}document.addEventListener("click",async n=>{let e=n.target.closest("[data-do]");if(!e)return;let[t,i]=e.dataset.do.split(":"),r=Number(i);if(t==="music"){document.body.dataset.audio="1",mn=!mn,e.textContent=mn?"\u5168\u90E8\u9759\u97F3":"\u6253\u5F00\u58F0\u97F3",Pt(".sound").textContent=mn?"\u266B \u58F0\u97F3":"\u5DF2\u9759\u97F3",il(mn),Ef();return}switch(mn&&!document.body.dataset.audio&&(il(!0),document.body.dataset.audio="1"),t){case"listen":wr(null),er=i==="auto"?null:r,mn||(mn=!0,il(!0),Pt(".sound").textContent="\u266B \u58F0\u97F3"),k?Ef():nl(er??1),Mf();break;case"mixer":Mf();break;case"sample":mn||Pt('[data-do="music"]').click(),Li(i);break;case"count":kn=r,As();break;case"special":ws=!ws,As();break;case"duo":Cs=!Cs,As();break;case"guide":Xb();break;case"shared":tn("\u540C\u5C4F\u8F6E\u73A9 \xB7 "+kn+" \u5BB6\u9910\u5385","<p>\u6BCF\u4EBA\u7ECF\u8425\u4E00\u5BB6\u5E97\uFF0C\u6309\u5EA7\u6B21\u8F6E\u6D41\u64CD\u4F5C\u3002\u8F6E\u5230\u53E6\u4E00\u4F4D\u73A9\u5BB6\u6216\u9700\u8981\u5BF9\u65B9\u9886\u5956\u65F6\uFF0C\u94B1\u76D8\u548C\u64CD\u4F5C\u533A\u4F1A\u81EA\u52A8\u5207\u6362\u5230\u5BF9\u65B9\u3002</p>"+Array.from({length:kn-1},(s,o)=>Ge("hot:"+(o+2),o+2+" \u4F4D\u73A9\u5BB6"+(kn>o+2?" \uFF0B "+(kn-o-2)+" \u4F4D\u7535\u8111":""),"wide")).join(""));break;case"hot":case"lesson":case"local":Dl()?tn("\u5F00\u59CB\u65B0\u5C40","<p>\u5F53\u524D\u5355\u4EBA\u5B58\u6863\u5C06\u88AB\u66FF\u6362\u3002</p>"+Ge("new:"+(t==="hot"?i:t),"\u5F00\u59CB\u65B0\u5C40","wide primary")):Km(t==="hot"?i:t);break;case"new":Km(i);break;case"resume":{let s=Dl();s?o0(s):As();break}case"online":r0();break;case"connect":s0(Pt("#nick").value);break;case"retry":location.reload();break;case"copy":try{await navigator.clipboard.writeText(en.link),e.textContent="\u5DF2\u590D\u5236"}catch{Pt("#url")?.select(),e.textContent="\u8BF7\u624B\u52A8\u590D\u5236"}break;case"begin":en.start();break;case"players":tn("\u623F\u95F4\u6210\u5458",gn.seats.map((s,o)=>En(Lr(o),s.ai?"AI":s.online?"\u5728\u7EBF":"\u79BB\u7EBF")+(!nt&&!s.online&&!s.ai?Ge("replace:"+o,"\u8BA9\u7535\u8111\u63A5\u7BA1 "+rt[o]):"")).join("")+'<input readonly id="url">'+Ge("copy","\u590D\u5236\u623F\u95F4\u94FE\u63A5","wide")),Pt("#url").value=en.link;break;case"replace":en.replace(r),un.close();break;case"book":Qm(r);break;case"fast":Es=!Es;try{localStorage.setItem("fado.fast",Es?"yes":"no")}catch{}Qm(n0);break;case"back":Mt=null,Bt();break;case"settle":{if(!Mt||Mt.seq!==k.seq||k.actor!==nt||k.over)break;let{action:s}=Mt;Rs=Pl.point(Pt(".bill-coins")||e),Mt=null,Af(s);break}case"actions":Oo=!Oo,Bt();break;case"filter":Dr=i,Bt();break;case"play":if(!Mt&&k.actor===nt&&!k.over){let s=On[r].action,o=ks(k,s);if(o&&(o.spent||o.income||s[0]==="close")){if(!Es){Mt={action:s,deal:o,seq:k.seq},$t=nt,Bt();return}Rs=Pl.point(e)}if(Ht&&s[0]==="place"&&Ke==="street"){let a=s[1];a>=7||a===2||a===3?Ke="dining":a===5||a===6?Ke="bill":a<2&&(Ke=null)}Ht&&s[0]==="place"&&Ke==="district"&&(s[1]===5||s[1]===6)&&(Ke="bill"),Af(s)}break;case"table":a0(r);break;case"festival":Jb();break;case"night":rl()&&wr(null),er=i==="auto"?null:r,Ke=Bo(),un.close(),Bt(),Li("star");break;case"theatre":un.close(),Li("compose"),Ke="theatre",Bt();break;case"inspect":un.close(),Ke="dining",Bt();break;case"view":i==="board"&&($t=k.actor),Mt=null,Ke=i==="live"?null:i,Bt();break;case"focus":Mt=null,$t=r,Ke==="board"&&r!==k.actor&&(Ke=Bo()),Ke==="rank"&&(Ke=null),Bt();break;case"market":Yb();break;case"log":tn("\u8F6E\u6B21\u4E0E\u7ECF\u8425\u8BB0\u5F55",sd(k,Lr));break;case"results":Rf();break;case"exit":tn("\u79BB\u5F00\u9910\u5385","<p>"+(en?nt?"\u9000\u51FA\u540E\u53EF\u7528\u539F\u94FE\u63A5\u5728\u672C\u6807\u7B7E\u91CD\u8FDE\u3002":"\u623F\u4E3B\u79BB\u5F00\u5C06\u7ED3\u675F\u8054\u673A\u623F\u95F4\u3002":"\u5DF2\u5728\u6B64\u8BBE\u5907\u81EA\u52A8\u4FDD\u5B58\u3002")+"</p>"+Ge("leave","\u8FD4\u56DE\u83DC\u5355","wide primary"));break;case"leave":Tf();break;case"cancel":!k&&Ui()?Tf():un.close();break}});un.oncancel=n=>{!k&&Ui()&&Tf()};As();try{Ht=wm(t0,t1,jb,wf)}catch(n){console.warn("3D unavailable",n)}Ht||(t0.className="fallback");Ui()&&r0(Zm());})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
