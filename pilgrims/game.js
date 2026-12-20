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

Copyright (c) 2015 Michelle Bu and Eric Zhang, http://peerjs.com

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
 */
(()=>{var v0=Object.create;var Nl=Object.defineProperty;var M0=Object.getOwnPropertyDescriptor;var b0=Object.getOwnPropertyNames;var S0=Object.getPrototypeOf,T0=Object.prototype.hasOwnProperty;var E0=(n,e)=>()=>(e||n((e={exports:{}}).exports,e),e.exports),Wo=(n,e)=>{for(var t in e)Nl(n,t,{get:e[t],enumerable:!0})},A0=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of b0(e))!T0.call(n,s)&&s!==t&&Nl(n,s,{get:()=>e[s],enumerable:!(i=M0(e,s))||i.enumerable});return n};var Wf=(n,e,t)=>(t=n!=null?v0(S0(n)):{},A0(e||!n||!n.__esModule?Nl(t,"default",{value:n,enumerable:!0}):t,n));var hf=E0((p3,lf)=>{"use strict";var le={};le.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};le.localCName=le.generateIdentifier();le.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};le.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};le.getDescription=function(n){let e=le.splitSections(n);return e&&e[0]};le.getMediaSections=function(n){let e=le.splitSections(n);return e.shift(),e};le.matchPrefix=function(n,e){return le.splitLines(n).filter(t=>t.indexOf(e)===0)};le.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};le.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};le.parseIceOptions=function(n){return n.substring(14).split(" ")};le.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};le.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};le.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};le.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};le.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};le.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};le.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};le.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};le.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};le.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};le.getMid=function(n){let e=le.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};le.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};le.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:le.matchPrefix(n+e,"a=fingerprint:").map(le.parseFingerprint)}};le.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};le.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};le.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?le.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};le.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};le.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};le.getCryptoParameters=function(n,e){return le.matchPrefix(n+e,"a=crypto:").map(le.parseCryptoLine)};le.getIceParameters=function(n,e){let t=le.matchPrefix(n+e,"a=ice-ufrag:")[0],i=le.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};le.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};le.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=le.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let o=i[r],a=le.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let c=le.parseRtpMap(a),h=le.matchPrefix(n,"a=fmtp:"+o+" ");switch(c.parameters=h.length?le.parseFmtp(h[0]):{},c.rtcpFeedback=le.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(le.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}le.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(le.parseExtmap(r))});let s=le.matchPrefix(n,"a=rtcp-fb:* ").map(le.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(o=>{r.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||r.rtcpFeedback.push(o)})}),e};le.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=le.writeRtpMap(s),t+=le.writeFmtp(s),t+=le.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=le.writeExtmap(s)}),t};le.parseRtpEncodingParameters=function(n){let e=[],t=le.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=le.matchPrefix(n,"a=ssrc:").map(l=>le.parseSsrcMedia(l)).filter(l=>l.attribute==="cname"),o=r.length>0&&r[0].ssrc,a,c=le.matchPrefix(n,"a=ssrc-group:FID").map(l=>l.substring(17).split(" ").map(d=>parseInt(d,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(l=>{if(l.name.toUpperCase()==="RTX"&&l.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(l.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),i&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:s?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let h=le.matchPrefix(n,"b=");return h.length&&(h[0].indexOf("b=TIAS:")===0?h=parseInt(h[0].substring(7),10):h[0].indexOf("b=AS:")===0?h=parseInt(h[0].substring(5),10)*1e3*.95-2e3*8:h=void 0,e.forEach(l=>{l.maxBitrate=h})),e};le.parseRtcpParameters=function(n){let e={},t=le.matchPrefix(n,"a=ssrc:").map(r=>le.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=le.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=le.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};le.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};le.parseMsid=function(n){let e,t=le.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=le.matchPrefix(n,"a=ssrc:").map(s=>le.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};le.parseSctpDescription=function(n){let e=le.parseMLine(n),t=le.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=le.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=le.matchPrefix(n,"a=sctpmap:");if(r.length>0){let o=r[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};le.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};le.generateSessionId=function(){return Math.random().toString().substr(2,22)};le.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=le.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};le.getDirection=function(n,e){let t=le.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?le.getDirection(e):"sendrecv"};le.getKind=function(n){return le.splitLines(n)[0].split(" ")[0].substring(2)};le.isRejected=function(n){return n.split(" ",2)[1]==="0"};le.parseMLine=function(n){let t=le.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};le.parseOLine=function(n){let t=le.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};le.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=le.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof lf=="object"&&(lf.exports=le)});var Zf="https://standardebooks.org/ebooks/john-bunyan/the-pilgrims-progress/text/part-1",ws=[["\u79BB\u5F00\u5C06\u4EA1\u57CE","What shall I do?","\u4E00\u4E2A\u8863\u886B\u8934\u891B\u7684\u4EBA\u80CC\u7740\u91CD\u62C5\uFF0C\u6367\u4E66\u6D41\u6CEA\u3002\u4F20\u9053\u8005\u95EE\u4ED6\u80FD\u5426\u671B\u89C1\u8FDC\u5904\u7684\u7A84\u95E8\u3002\u4ED6\u53EA\u770B\u89C1\u4E00\u70B9\u5FAE\u5149\u3002\u4F20\u9053\u8005\u53EB\u4ED6\u76EF\u7740\u90A3\u5149\u8D70\u3002","scroll","#e8a163"],["\u7070\u5FC3\u6CBC","Give me thy hand","\u540C\u4F34\u56DE\u5934\u4E86\uFF0C\u57FA\u7763\u5F92\u4ECD\u5728\u6DE4\u6CE5\u91CC\u671D\u7740\u79BB\u5BB6\u66F4\u8FDC\u7684\u90A3\u4E00\u5CB8\u6323\u624E\u3002\u4E00\u4E2A\u540D\u53EB\u5E2E\u52A9\u7684\u4EBA\u95EE\u4ED6\u4E3A\u4EC0\u4E48\u6CA1\u6709\u8E29\u7740\u77F3\u9636\u8FC7\u6765\uFF0C\u968F\u540E\u4F38\u624B\u628A\u4ED6\u62C9\u4E0A\u575A\u5730\u3002","stones","#839f9b"],["\u7A84\u95E8","Knock, and it shall be opened unto you.","\u95E8\u4E0A\u5199\u7740\u53E9\u95E8\u5C31\u7ED9\u5F00\u95E8\u3002\u57FA\u7763\u5F92\u53E9\u4E86\u53C8\u53E9\u3002\u5B88\u95E8\u7684\u5584\u610F\u628A\u4ED6\u4E00\u628A\u62C9\u8FDB\u95E8\u91CC\uFF0C\u539F\u6765\u9644\u8FD1\u57CE\u5821\u91CC\u7684\u5F13\u7BAD\u624B\u6B63\u76EF\u7740\u95E8\u53E3\u3002","gate","#eab86d"],["\u89E3\u8BF4\u8005\u4E4B\u5BB6","Bring hither the water, and sprinkle the room","\u4E00\u95F4\u4ECE\u672A\u6253\u626B\u7684\u5C4B\u5B50\uFF0C\u8D8A\u626B\u8D8A\u545B\u4EBA\u3002\u4E00\u4F4D\u59D1\u5A18\u6D12\u4E86\u6C34\uFF0C\u7070\u5C18\u624D\u5B89\u9759\u4E0B\u6765\u3002\u89E3\u8BF4\u8005\u8BF4\uFF0C\u5C4B\u5B50\u50CF\u4EBA\u7684\u5FC3\uFF0C\u6D12\u4E0B\u7684\u6C34\u6240\u6307\u7684\u662F\u798F\u97F3\u3002","water","#8cbfb6"],["\u5341\u5B57\u67B6\u4E0B","his burden loosed from off his shoulders","\u5761\u4E0A\u7ACB\u7740\u5341\u5B57\u67B6\uFF0C\u5761\u4E0B\u6709\u4E00\u5EA7\u575F\u5893\u3002\u57FA\u7763\u5F92\u8D70\u5230\u5341\u5B57\u67B6\u8DDF\u524D\uFF0C\u80A9\u4E0A\u7684\u91CD\u62C5\u81EA\u884C\u677E\u8131\uFF0C\u6EDA\u5165\u5893\u53E3\u3002\u4ED6\u7AD9\u5728\u539F\u5730\uFF0C\u671B\u4E86\u53C8\u671B\u3002","cross","#e59874"],["\u8270\u96BE\u5C71","The lions were chained, but he saw not the chains","\u5728\u534A\u5C71\u7684\u51C9\u4EAD\u91CC\uFF0C\u4ED6\u56E0\u8D2A\u7761\u9057\u843D\u4E86\u4E66\u5377\uFF0C\u53EA\u597D\u6298\u8FD4\u3002\u4E34\u8FD1\u7F8E\u5BAB\u65F6\uFF0C\u4E24\u5934\u72EE\u5B50\u6321\u5728\u8DEF\u65C1\u3002\u5B88\u95E8\u4EBA\u6307\u7ED9\u4ED6\u770B\uFF0C\u4ECE\u8DEF\u4E2D\u592E\u8D70\u5C31\u80FD\u5E73\u5B89\u7ECF\u8FC7\u3002","roll","#d3ad7a"],["\u5C48\u8FB1\u8C37","when I fall, I shall arise","\u4E9A\u73BB\u4F26\u628A\u57FA\u7763\u5F92\u6454\u5012\u5728\u5730\uFF0C\u5251\u4E5F\u98DE\u4E86\u51FA\u53BB\u3002\u6700\u540E\u4E00\u51FB\u843D\u4E0B\u4E4B\u524D\uFF0C\u4ED6\u91CD\u65B0\u6293\u4F4F\u4E86\u5251\u3002\u6218\u6597\u7ED3\u675F\uFF0C\u6709\u4EBA\u9012\u6765\u751F\u547D\u6811\u7684\u53F6\u5B50\uFF0C\u4ED6\u628A\u53F6\u5B50\u6577\u5728\u4F24\u5904\u3002","sword","#bf7870"],["\u6D6E\u534E\u5E02\u96C6","We buy the truth.","\u6709\u4EBA\u5632\u5F04\u5730\u95EE\u57FA\u7763\u5F92\u548C\u5FE0\u4FE1\u8981\u4E70\u4EC0\u4E48\u3002\u4E24\u4EBA\u7B54\u9053\uFF0C\u6211\u4EEC\u4E70\u771F\u7406\u3002\u5FE0\u4FE1\u5728\u8FD9\u91CC\u6B89\u9053\u3002\u770B\u89C1\u4E24\u4EBA\u8A00\u884C\u7684\u76FC\u671B\uFF0C\u540E\u6765\u4E0E\u57FA\u7763\u5F92\u7ED3\u4F34\u4E0A\u8DEF\u3002","stall","#d79172"],["\u7591\u60D1\u5821","I have a key in my bosom, called Promise","\u4E3A\u907F\u5F00\u784C\u811A\u7684\u8DEF\uFF0C\u4E24\u4EBA\u8BEF\u5165\u65C1\u8DEF\u8349\u5730\uFF0C\u88AB\u7EDD\u671B\u5DE8\u4EBA\u56DA\u7981\u3002\u7977\u544A\u4E86\u4E00\u591C\uFF0C\u5929\u5C06\u4EAE\u65F6\uFF0C\u57FA\u7763\u5F92\u5FFD\u7136\u60F3\u8D77\uFF0C\u81EA\u5DF1\u6000\u91CC\u5C31\u6709\u4E00\u628A\u540D\u53EB\u5E94\u8BB8\u7684\u94A5\u5319\u3002","key","#8692a4"],["\u4F73\u7F8E\u5C71","the gates of the Celestial City","\u7267\u4EBA\u9886\u4E24\u4EBA\u767B\u4E0A\u6E05\u660E\u5C71\uFF0C\u501F\u7ED9\u4ED6\u4EEC\u4E00\u652F\u671B\u8FDC\u955C\u3002\u4ED6\u4EEC\u7684\u624B\u8FD8\u5728\u53D1\u6296\u3002\u955C\u4E2D\u4F3C\u4E4E\u51FA\u73B0\u4E86\u57CE\u95E8\uFF0C\u8FD8\u95EA\u7740\u4E00\u70B9\u8363\u8000\u7684\u5149\u3002","glass","#98b985"],["\u6E21\u6CB3","Be of good cheer, my brother, I feel the bottom, and it is good.","\u5929\u57CE\u524D\u6A2A\u7740\u4E00\u6761\u6CA1\u6709\u6865\u7684\u6CB3\u3002\u57FA\u7763\u5F92\u89C9\u5F97\u81EA\u5DF1\u5C31\u8981\u6C89\u4E0B\u53BB\u3002\u76FC\u671B\u6258\u4F4F\u5F1F\u5144\u7684\u5934\uFF0C\u544A\u8BC9\u4ED6\uFF0C\u632F\u4F5C\u8D77\u6765\uFF0C\u6211\u5DF2\u7ECF\u8E29\u5230\u6CB3\u5E95\uFF0C\u5730\u5F88\u7ED3\u5B9E\u3002","river","#77b6c6"],["\u5929\u57CE","the City shone like the sun","\u4E24\u4E2A\u65C5\u4EBA\u628A\u51ED\u636E\u4EA4\u7ED9\u5B88\u95E8\u4EBA\u3002\u95E8\u4E3A\u4ED6\u4EEC\u5F00\u542F\u65F6\uFF0C\u505A\u68A6\u7684\u4EBA\u4E5F\u4ECE\u540E\u9762\u671B\u4E86\u8FDB\u53BB\u3002\u4ED6\u770B\u89C1\u53D1\u5149\u7684\u57CE\u3001\u94FA\u91D1\u7684\u8857\u3001\u4EBA\u624B\u91CC\u7684\u68D5\u679D\u548C\u91D1\u7434\u3002","city","#f4c261"]],Xo=n=>n?Math.max(0,Math.min(11,(n.round-1)*3+n.step-1)):0,C0={scroll:"M-37 -48H33Q51 -48 45 -33H29V40H-40Q-29 25 -29 -30Q-48 -30 -37 -48ZM-27 -30H31M-18 -14H18M-18 -3H11M-18 8H19M-18 19H5M-40 40Q-27 22 31 29Q47 38 31 44Z",stones:"M-74 37L-64 17L-25 16L-14 35L-45 42ZM-5 8L3 -7L31 -7L39 6L13 11ZM37 -17L43 -28L68 -29L74 -21L62 -16ZM-70 7L-62 -18L-50 4L-53 -29L-46 -37L-46 -8L-34 -36L-29 -33L-34 -5L-18 -19L-13 -15L-33 8Z",gate:"M-47 50V-15A47 47 0 0 1 47 -15V50ZM-33 50V-14A33 33 0 0 1 33 -14V50M-20 50V-40M-6 50V-46M7 50V-46M20 50V-40M30 -15H6L10 -9H30M30 35H6L10 28H30M-25 11a7 7 0 1 0 14 0a7 7 0 1 0 -14 0",water:"M-24 -44Q-2 -30 28 -44Q15 -15 33 2C63 49 1 58 -34 39Q-60 21 -32 -4Q-10 -17 -24 -44ZM26 -24C64 -46 65 18 34 17L32 8C52 8 53 -29 25 -16ZM-38 5H32M-43 23H37M-32 7L-23 21L-13 7L0 21L14 7L25 21L31 10",cross:"M-6 56V-20H-39V-32H-6V-63H6V-32H39V-20H6V56ZM-64 56Q-4 40 66 56Z",roll:"M-46 -23L-31 -44L37 -6Q50 5 31 29L-41 -9Z M-26 -39Q-43 -28 -41 -9M-17 -36Q-35 -24 -32 -4M28 -10Q18 -10 12 18M-2 -26L-16 5L-26 37L-11 27L-6 43L3 7L9 -20ZM-18 1A12 12 0 1 0 6 1A12 12 0 1 0 -18 1",sword:"M-49 45L-21 17L-42 -4L-35 -11L-18 3L31 -48L55 -55L48 -32L-4 16L10 34L2 42L-16 24L-41 53ZM-15 9L44 -43M-28 25L-22 31M-34 32L-28 38M-41 39L-35 45",stall:"M-47 43V-12H-59L-42 -44H42L59 -12H47V43H38V-12H-38V43ZM-59 -12H59M-23 -44L-34 -12M0 -44V-12M23 -44L34 -12M-54 10H54V46H-54ZM-52 19H52M-41 23V43M-30 23V43M-19 23V43M-8 23V43M4 23V43M15 23V43M26 23V43M37 23V43",key:"M-20 -2C-50 -4 -58 -32 -38 -48C-13 -67 17 -47 7 -22L54 25L34 47L24 36L30 28L22 21L14 28L4 18L14 10L-5 -9ZM-33 -38A13 13 0 1 0 -15 -20A13 13 0 1 0 -33 -38Z",glass:"M-61 32L-25 6L-27 1L8 -22L5 -27L46 -54L65 -21L22 1L19 -4L-16 16L-14 20L-53 42ZM39 -48L57 -18M33 -44L52 -14M-25 6L-16 16M8 -22L19 -4M-54 28L-47 38M-5 9L-27 52H-20L0 17L20 52H27L5 6",river:"M-77 -8Q-46 -34 -14 -8T48 -8L66 -20Q50 10 22 6Q0 1 -17 -5T-77 -8ZM-65 24Q-43 -3 -9 20T65 15Q28 51 -14 25Q-29 15 -65 24ZM21 -34A10 10 0 1 0 1 -34A10 10 0 1 0 21 -34",city:"M-65 49V-12H-72L-50 -46L-29 -12H-37V3H-22V-30H-28L0 -66L28 -30H22V3H37V-12H29L50 -46L72 -12H65V49ZM-13 49V25A13 13 0 0 1 13 25V49M-70 -12H-32M-25 -30H25M29 -12H71M-54 5V-3H-46V5ZM46 5V-3H54V5ZM-4 -11V-21H4V-11Z"},Xf=(n,e)=>Array.from({length:n},(t,i)=>e(i)).join("");function Qf(n){let[,,,e,t]=ws[n],i=document.createElement("div");return i.className="vignette",i.setAttribute("aria-hidden","true"),i.innerHTML=`<svg viewBox="0 0 620 212">
 <defs>
 <pattern id="hatch" width="7" height="9" patternUnits="userSpaceOnUse"><path d="M0 9L7 1M-1 3L4 -2" stroke="#392722" opacity=".28"/></pattern>
 <linearGradient id="dusk" x2="0" y2="1"><stop stop-color="${t}"/><stop offset="1" stop-color="#fff1c6"/></linearGradient>
 <path id="ridge" d="M0 144L87 77L105 90L151 60L240 131L375 142L466 53L504 91L555 56L620 105V215H0Z"/>
 <path id="fir" d="M0 0L-10 24L-5 21L-17 43L-8 41L-22 62L-3 60V74H3V60L22 62L9 40L17 43L6 21L11 24Z"/>
 </defs>
 <rect width="620" height="212" fill="url(#dusk)"/>
 <g transform="translate(310 106)" stroke="#fff7bc">${Xf(70,s=>`<path transform="rotate(${s*360/70})" d="M0 70V${90+s*257%77}" opacity=".55" stroke-width="${s%3+1}"/>`)}</g>
 <g class="cloud"><path d="M4 55q7 -14 44 -10q18 -26 40 -9q35 -5 42 14ZM437 35q17 -12 39 -10q16 -19 44 -7q17 -2 32 11Z" fill="#fff7d3" opacity=".65"/></g>
 <use href="#ridge" fill="#706358"/><use href="#ridge" fill="url(#hatch)"/>
 <path d="M0 108Q138 128 264 176Q437 113 620 126V212H0Z" fill="#4c6351"/>
 <path d="M0 159Q163 101 375 180Q465 184 620 121V212H0Z" fill="#304038"/>
 ${Xf(33,s=>`<use href="#fir" transform="translate(${s%2?620-s*77%184:s*39%181} ${80+s*47%95}) scale(${.49+s%6*.17})" fill="${s%3?"#26342e":"#3b5145"}" stroke="#27211f" stroke-width="2"/>`)}
 <path d="M0 179Q132 153 288 199Q468 129 620 164V212H0Z" fill="#26322f"/>
 <rect width="620" height="212" fill="url(#hatch)" opacity=".52"/>
 <g transform="translate(310 106)" stroke="#493124">
 <circle r="94" fill="#ffe0a0" stroke-width="3"/><circle r="88" fill="#ffedc2" stroke-width="5" stroke-dasharray="1 5"/>
 <circle r="82" fill="url(#hatch)" opacity=".55"/>
 <path d="${C0[e]}" fill="${t}" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>
 </g>
 <rect x="7" y="7" width="606" height="198" rx="7" fill="none" stroke="#ffdb98" stroke-width="2"/></svg>`,i}var xn=[1,3,10,14,21,23],li=[{id:"cart",name:"\u9A6C\u8F66",desc:"\u6CBF\u6A2A\u7AD6\u65B9\u5411\u76F4\u884C 1 \u6216 2 \u683C"},{id:"horse",name:"\u9A91\u9A6C",desc:"\u76F4\u884C 2 \u683C\u540E\u5782\u76F4\u8F6C\u5411 1 \u683C"},{id:"bird",name:"\u98DE\u9E1F",desc:"\u6CBF\u5BF9\u89D2\u7EBF\u98DE\u884C 1 \u6216 2 \u683C"},{id:"walk",name:"\u6B65\u884C",desc:"\u5411\u5468\u56F4\u516B\u4E2A\u65B9\u5411\u8D70 1 \u683C"}],Fl=["red","blue","green","gold"],Ol=["sword","notes","compass","star"],kl=["wanderer","noble","beast","rogue"],nn={red:"\u529B\u91CF",blue:"\u4EA4\u8C08",green:"\u8352\u91CE",gold:"\u4E07\u80FD",sword:"\u6B66\u5668",notes:"\u4E50\u5668",compass:"\u884C\u56CA",star:"\u9B54\u6CD5",wanderer:"\u65C5\u4EBA",noble:"\u5584\u5FC3\u4EBA",beast:"\u91CE\u517D",rogue:"\u6363\u86CB\u9B3C",any:"\u4EFB\u610F\u540C\u4F34"},w0="\u957F\u5251 \u6218\u9F13 \u6728\u6756 \u626B\u5E1A \u9152\u74F6 \u624B\u98CE\u7434 \u793C\u5E3D \u96CF\u83CA \u957F\u97AD \u9C81\u7279\u7434 \u5730\u56FE \u7802\u9505 \u7EA2\u5B9D\u77F3 \u84DD\u5B9D\u77F3 \u9EC4\u5B9D\u77F3 \u7EFF\u5B9D\u77F3".split(" "),qf=Array.from({length:64},(n,e)=>{let t=e%16,i=Fl[t>>2],s=Ol[t%4];return{id:"i"+e,kind:"item",art:t,color:i,symbol:s,name:w0[t],desc:nn[i]+" \xB7 "+nn[s]}}),ki={step:"\u6A2A\u7AD6\u8D70 1 \u683C",diag:"\u659C\u884C 1 \u683C",far:"\u6A2A\u7AD6\u8D70 2 \u6216 3 \u683C",hop:"\u6A2A\u7AD6\u8D70 2 \u683C",jump:"\u659C\u884C 2 \u683C",leap:"\u6A2A\u7AD6\u8D70 2 \u683C\u6216\u8D70\u9A6C\u6B65",ride:"\u8D70\u9A6C\u6B65",stride:"\u5411\u5468\u56F4\u8D70 1 \u683C",passMove:"\u76F4\u884C 2 \u683C\u5E76\u62FF\u9014\u4E2D\u7269\u54C1",reserve:"\u9884\u7559\u5192\u9669",draw:"\u62BD 1 \u4EF6\u7269\u54C1",pick:"\u7269\u54C1\u62BD\u4E8C\u9009\u4E00",recruit:"\u540C\u4F34\u62BD\u4E8C\u9009\u4E00",clover:"\u5F97 1 \u5E78\u8FD0\u8349",again:"\u518D\u6FC0\u6D3B\u53E6\u4E00\u540D\u89D2\u8272",paidAgain:"\u82B1 1 \u5E78\u8FD0\u8349\u518D\u6FC0\u6D3B\u53E6\u4E00\u540D\u89D2\u8272",paidDraw:"\u82B1 1 \u5E78\u8FD0\u8349\u62BD 1 \u4EF6\u7269\u54C1",nearRed:"\u62FF\u76F8\u90BB\u7EA2\u8272\u7269\u54C1",nearBlue:"\u62FF\u76F8\u90BB\u84DD\u8272\u7269\u54C1",nearGreen:"\u62FF\u76F8\u90BB\u7EFF\u8272\u7269\u54C1",takeRed:"\u4EFB\u9009\u7EA2\u8272\u7269\u54C1",takeBlue:"\u4EFB\u9009\u84DD\u8272\u7269\u54C1",takeGreen:"\u4EFB\u9009\u7EFF\u8272\u7269\u54C1",swap:"\u51FA\u53D1\u524D\u53EF\u4EA4\u6362\u76F8\u90BB\u4E24\u4EF6\u7269\u54C1",pass:"\u62FF\u9014\u4E2D\u4E00\u4EF6\u7269\u54C1",extend:"\u53EF\u591A\u8D70 1 \u683C",party:"\u540C\u4F34\u4E0A\u9650 +1",shelf:"\u9884\u7559\u4E0A\u9650 +1",red:"\u5C11\u4ED8 1 \u4EF6\u7EA2\u8272\u7269\u54C1",blue:"\u5C11\u4ED8 1 \u4EF6\u84DD\u8272\u7269\u54C1",green:"\u5C11\u4ED8 1 \u4EF6\u7EFF\u8272\u7269\u54C1",gold:"\u5C11\u4ED8\u4EFB\u610F 1 \u4EF6\u7269\u54C1"};function Yf(n,e,t,i,s,r){let o=r?"leader":"companion",a=s.split(" ");return{id:(r?"l"+r:"c")+n,kind:o,name:e,art:n,types:[...t].map(c=>kl[c]),symbols:[...i].map(c=>Ol[c]),effects:a,held:null,desc:a.map(c=>ki[c]).join("\uFF0C")}}var L0=["\u4E66\u751F","\u6E38\u4FA0","\u8001\u59AA","\u5973\u5B69"],Zo=Object.fromEntries(["A","B"].map(n=>[n,L0.map((e,t)=>Yf(t,e,"",["23","01","30","12"][t],(n==="A"?"step":["diag","hop","ride","jump"][t])+" reserve",n))])),$f=[["\u6A35\u592B","1","0","jump"],["\u9886\u4E3B","3","0","nearBlue nearBlue"],["\u5486\u54EE\u602A","2","2","nearGreen clover"],["\u6C34\u9B3C","2","3","draw paidAgain"],["\u516C\u4E3B","1","12","hop"],["\u5C0F\u4E11","0","1","jump clover"],["\u7267\u7F8A\u4EBA","10","2","step"],["\u94C1\u5320","0","021","pick"],["\u7070\u72FC","2","3","ride"],["\u5973\u5DEB","3","3","far"],["\u76D7\u8D3C","30","0","diag"],["\u541F\u6E38\u8BD7\u4EBA","0","1","step clover"],["\u72D0\u72F8","2","2","passMove"],["\u78E8\u574A\u4E3B","1","20","takeGreen"],["\u4F20\u4EE4\u5B98","0","1","stride"],["\u8611\u83C7\u7CBE","2","3","recruit"],["\u7EC7\u5973","1","12","draw"],["\u730E\u6237","0","0","leap"],["\u9A91\u58EB","1","0","ride clover"],["\u9E7F","2","2","far"],["\u5C71\u7F8A","2","1","nearRed clover"],["\u6D77\u76D7","3","0","takeRed"],["\u718A","2","0","nearRed clover"],["\u5C0F\u6076\u9B54","3","3","again"],["\u50E7\u4FA3","1","3","reserve clover"],["\u9C7C\u8D29","0","1","takeBlue"],["\u5973\u738B","1","1","recruit"],["\u9E45","23","1","diag clover"],["\u9F39\u9F20","2","2","hop paidDraw"],["\u82B1\u5320","01","2","pick clover"],["\u7BA1\u5BB6","3","02","step paidDraw"],["\u6C5F\u6E56\u672F\u58EB","3","3","draw reserve"]].map(([n,e,t,i],s)=>Yf(s,n,e,t,i)),R0={cart:"\u4E58\u8F66",horse:"\u9A91\u9A6C",walk:"\u6B65\u884C",bird:"\u98DE\u884C",other:"\u9014\u7ECF\u6216\u5230\u8FBE\u5176\u4ED6\u68CB\u5B50",corner:"\u5230\u8FBE\u89D2\u843D",complete:"\u5B8C\u6210\u5176\u4ED6\u5192\u9669",...Object.fromEntries([...Fl,...Ol].map(n=>[n,"\u7528"+nn[n]+"\u7269\u54C1\u6FC0\u6D3B"]))},Bl=[["\u8D70\u5931\u7684\u7F8A","?","ggg",0,2,0,"walk clover extend"],["\u8857\u5934\u5356\u827A","??","bbb",1,3,0,"horse takeGreen"],["\u7EDD\u7F8E\u98CE\u666F","?","ggb",0,2,2,"always party"],["\u6751\u5E84\u821E\u4F1A","???","bbbg",1,3,0,"always red"],["\u529B\u91CF\u836F\u6C34","??","gggb",1,2,1,"always red"],["\u8352\u91CE\u7BDD\u706B","?","rrbg",0,4,1,"horse clover swap"],["\u6C34\u8F66\u5947\u9047","?","ggb",0,2,0,"cart extend clover"],["\u7A7A\u4E2D\u6765\u5BA2","?","rrrr",0,3,0,"bird clover extend"],["\u5854\u697C\u949F\u58F0","1","bbr",0,3,0,"corner draw"],["\u591C\u6E21","?","bbg",0,2,1,"other clover"],["\u8FF7\u96FE\u706F\u5854","0","grr",0,3,0,"always shelf"],["\u5C0F\u9547\u96C6\u5E02","?","bbrg",0,3,0,"cart pass"],["\u7089\u8FB9\u4F20\u8BF4","??","bbr",0,2,1,"always blue"],["\u5BC6\u6797\u86DB\u7F51","2","ggr",0,3,0,"bird pass"],["\u8461\u8404\u9152\u8282","?","bbr",0,2,0,"blue clover"],["\u5931\u843D\u7684\u5E3D\u5B50","?","grb",0,2,1,"walk extend"],["\u6797\u95F4\u8336\u8BDD","1?","gbb",1,3,1,"always party"],["\u7CBE\u7075\u5C0F\u5F84","?","ggg",0,2,0,"corner pick"],["\u8FFD\u9010\u6D41\u661F","3","rrb",0,3,0,"bird swap"],["\u8D85\u7EA7\u751C\u83DC","???","rrrb",1,3,0,"always green"],["\u9EC4\u91D1\u9C7C","1","ggggb",0,5,1,"complete clover"],["\u51AC\u65E5\u50A8\u5907","2","bbbrg",1,7,1],["\u6700\u9AD8\u7684\u5C71","0","gggrr",1,4,1,"compass draw"],["\u6DF1\u6E0A\u63A2\u9669","3??","ggggb",1,6,0,"star draw"],["\u9B54\u6CD5\u4E4B\u82B1","0?","rrrgg",0,5,0,"green clover"],["\u53E4\u5821\u7981\u66F2","1?","bbbrr",1,5,0,"notes draw"],["\u9F99\u7A74\u5927\u76D7","3?","rrrgg",1,5,0,"sword draw"],["\u7A7A\u4E2D\u82B1\u56ED","1","gggb",0,4,1,"always gold"],["\u5251\u4E0E\u738B\u51A0","1?","rrrbb",1,6,0,"red clover"],["\u68EE\u6797\u5951\u7EA6","2?","gggb",0,4,1,"always green"],["\u8239\u957F\u7684\u9057\u613F","0?","bbgg",1,4,0,"horse pass"],["\u8FF7\u5BAB\u5C3D\u5934","??","rrrbb",0,5,1,"other pick"],["\u7834\u6653\u51B3\u6597","3","rrrr",1,5,0,"always red"],["\u5DE8\u4EBA\u4E4B\u95E8","02","rrrbg",2,8,1],["\u56DE\u4E61\u4E4B\u8DEF","0??","ggbb",1,5,0,"always blue"],["\u96EA\u539F\u72FC\u7FA4","22","gggrr",1,7,2],["\u6708\u6842\u52A0\u5195","1??","bbbgr",2,8,0]].map(([n,e,t,i,s,r,o=""],a)=>{let[c,...h]=o.split(" "),l=(c&&c!=="always"?R0[c]+"\u65F6\uFF0C":"")+h.map(p=>ki[p]).join("\uFF0C"),u=[...e].map(p=>kl[p]||"any"),d=[...t].map(p=>Fl["rbg".indexOf(p)]);return{id:"a"+a,kind:"adventure",art:a,name:n,level:a<20?1:2,needs:u,retire:i,vp:s,clovers:r,cost:d,trigger:c,effects:h,improvement:l,desc:[s+" \u5206",r?"\u5E78\u8FD0\u8349 +"+r:"",l].filter(Boolean).join(" \xB7 ")}}),Jf=[...kl,"star","sword","notes","compass","reward","transport","high","discount"].map((n,e)=>{let t="ABC"[Math.floor(e/4)],i=t==="A"?nn[n]+"\u540C\u4F34":t==="B"?nn[n]+"\u5370\u8BB0":["\u5E78\u8FD0\u8349\u5956\u52B1","\u51FA\u884C\u6539\u8FDB","\u4E8C\u7EA7\u5192\u9669","\u6298\u6263\u6539\u8FDB"][e-8],s=t==="C"?"\u7EDF\u8BA1\u6709"+i+"\u6807\u8BB0\u7684\u5DF2\u5B8C\u6210\u5192\u9669\uFF0C\u62A5\u540D\u5F97 1 \u5E78\u8FD0\u8349":"\u7EDF\u8BA1\u5728\u961F\u53CA\u9000\u4F11\u7684"+(t==="A"?i:"\u62E5\u6709"+i+"\u7684\u540C\u4F34");return{id:"q"+e,kind:"quest",letter:t,art:e,name:i,desc:s,goal:n,cost:[],signers:[]}}),jf=[["\u8461\u8404\u56ED\u5C0F\u9053",1,5,15],["\u73AF\u6751\u6F2B\u6B65",12,15,21],["\u987A\u6D41\u800C\u4E0B",4,13,22,"draw"],["\u6E21\u6CB3",5,12,19,"draw"],["\u96EA\u5CAD\u9A7F\u9053",0,2,9,"clover"],["\u665A\u949F\u4E4B\u8DEF",7,14,23],["\u5DE8\u77F3\u9635",6,12,18],["\u661F\u5149\u591C\u5E02",1,13,20,"draw"],["\u5C0F\u9EA6\u6EAA\u8C37",9,11,18,"clover"],["\u98CE\u8F66\u6545\u4E61",8,12,16],["\u9E6D\u9E36\u6CBC\u6CFD",0,7,20,"draw"],["\u7425\u73C0\u5927\u9053",3,10,21],["\u5F52\u96C1\u6C99\u6D32",5,14,17,"clover"],["\u51AC\u9752\u7267\u573A",6,17,24],["\u65E7\u77FF\u573A",2,10,22,"draw"],["\u9ED1\u677E\u6797",4,11,23],["\u6668\u66E6\u6CB3\u5CB8",3,8,16,"clover"],["\u73AB\u7470\u82B1\u5F84",7,15,19]].map(([n,e,t,i,s],r)=>({id:"j"+r,kind:"journey",art:r,name:n,spots:[e,t,i],vp:s?2:3,clovers:s==="clover"?1:0,draw:s==="draw"?1:0,desc:s?"2 \u5206 \xB7 "+ki[s]:"3 \u5206"})),Kf=[["\u6797\u9E2E",1,"",[1,0],[-1,0]],["\u5C71\u98CE",1,"",[0,1],[0,-1]],["\u6668\u96FE",-1,"",[1,-1],[-1,-1],[0,1]],["\u897F\u884C",1,"",[-2,0],[2,0]],["\u96EA\u677E",-1,"clover",[0,-2],[0,2]],["\u7267\u91CE",1,"",[-1,0],[1,0]],["\u5357\u7FD4",-1,"clover",[-1,1],[1,1],[0,-1]],["\u5317\u5F52",-1,"",[1,-1],[-1,-1],[0,1]],["\u76D8\u65CB",1,"",[2,0],[-2,0]],["\u6708\u5F71",-1,"draw",[0,2],[0,-2]],["\u63A0\u6C34",1,"draw",[-1,1],[-1,-1],[1,0]],["\u957F\u7A7A",-1,"clover",[2,0],[-2,0]]].map(([n,e,t,...i],s)=>({id:"s"+s,kind:"solo",art:s,name:n,letter:"ABCD"[Math.floor(s/3)],arrow:e,reward:t,offsets:i,desc:(ki[t]||"\u65E0\u989D\u5916\u5956\u52B1")+" \xB7 "+(e>0?"\u4ECE\u5DE6\u5230\u53F3":"\u4ECE\u53F3\u5230\u5DE6")}));var id=[0,4,20,24],zl={easy:"AB",medium:"BC",hard:"AD",hardcore:"CD"},Qo=n=>n.reduce((e,t)=>e+t,0),zi=n=>n.players[n.turn],fi=n=>n.leader?[n.leader,...n.party]:[],Wl=n=>[...fi(n).map(e=>e.held).filter(Boolean),...n.hand],Xl=(n,e)=>n.done.filter(t=>t.trigger==="always"&&t.effects.includes(e)).length,di=(n,...e)=>n.done.filter(t=>e.includes(t.trigger)).flatMap(t=>t.effects),hi=(n,e,t)=>{let i=n%5+e,s=Math.floor(n/5)+t;return i>=0&&i<5&&s>=0&&s<5?i+5*s:-1},Bi=[[0,-1],[1,0],[0,1],[-1,0]],qo=[[1,1],[1,-1],[-1,1],[-1,-1]],ed=Bi.concat(qo),Pn=n=>"ABCDE"[n%5]+(1+Math.floor(n/5)),Zl=(n,e)=>n.players.some(t=>t.pos===e||t.bird===e),Jo=(n,e)=>[...e.reserve,...n.display.filter(Boolean),...n.quests.filter(t=>e.quills&&t.signers.length<3&&!t.signers.includes(e.id))];function Yo(n,e){for(let t=e.length-1;t>0;t--){n.rng=Math.imul(1664525,n.rng)+1013904223>>>0;let i=Math.floor(n.rng/4294967296*(t+1));[e[i],e[t]]=[e[t],e[i]]}return e}function Ls(n){return n.items.length||(n.items=Yo(n,n.discard.splice(0))),n.items.shift()??null}function Rs(n,e){let t=Ls(n);return t&&e.hand.push(t),t}function Vi(n,e,t){if(e.clovers+=t,e.role===4)for(;e.clovers>=2&&Rs(n,e);)e.clovers-=2}function Vl(n){for(let e=0;e<25;e++)!n.board[e]&&!Zl(n,e)&&(n.board[e]=xn.includes(e)?n.companions.shift()??null:Ls(n));for(let e=0;e<5;e++)if(!n.display[e]){let t=e<(n.round<=2?3:2)?1:2;n.display[e]=n.decks[t].shift()??n.decks[3-t].shift()??null}}function $o(n,e){n.log.push(e),n.log.length>140&&n.log.shift()}function Pt(n,e,t){n.event.text=e,t&&(n.event.card=t,t.kind==="item"&&n.event.kind!=="corner"&&(n.event.private=!0)),$o(n,zi(n).name+" \xB7 "+e)}function sd(n){n.activated=[],zi(n).role===4?n.jobs=[{phase:"falcon",part:"bird"},{phase:"falcon",part:"hunter"},{phase:"falcon",part:"resolve"}]:n.jobs=[{phase:"move"},{phase:"activate"},{phase:"adventure"}]}function P0(n){if(Vl(n),n.turn=(n.turn+1)%n.players.length,!n.turn&&++n.step>3){n.step=1;for(let e of n.players)e.used=[];if(n.round===4){n.step=3,n.over=!0,n.phase="end";let e=Er(n),t=Math.max(...e.map(r=>r.total)),i=n.players.filter(r=>e[r.id].total===t),s=Math.max(...i.map(r=>r.hand.length));n.winners=i.filter(r=>r.hand.length===s).map(r=>r.id),n.prompt=n.winners.map(r=>n.players[r].name).join("\u3001")+"\u83B7\u80DC \xB7 "+t+" \u5206",$o(n,n.prompt);return}++n.round===3&&n.display[2]?.level===1&&(n.decks[1].push(n.display[2]),n.display[2]=null,Vl(n)),n.solo&&(n.soloDeck=Yo(n,n.soloDiscard.splice(0))),$o(n,"\u7B2C "+n.round+" \u5929 \xB7 \u6240\u6709\u79FB\u52A8\u6807\u8BB0\u5DF2\u6536\u56DE")}sd(n)}function Hl(n,e=!1){let t=n.journeys.splice(0,2);t.length&&n.jobs.unshift({phase:"journey",options:t,isSetup:e})}function jo({count:n=2,solo:e=!1,difficulty:t="medium",advanced:i=!1,side:s="A",seed:r=Math.floor(Math.random()*4294967296),roles:o=[0,1,2,3]}={}){if(e=!!e||n===1,e&&(n=2),!Number.isInteger(n)||n<2||n>4)throw RangeError("\u4EBA\u6570\u5E94\u4E3A 1\u20134");if(typeof t=="number"&&(t=Object.keys(zl)[t]),!Object.hasOwn(zl,t)||!["A","B"].includes(s))throw RangeError("\u96BE\u5EA6\u6216\u89D2\u8272\u9762\u65E0\u6548");let a={turn:e?0:n-1,step:1,round:1,solo:e,advanced:i,side:s,difficulty:t,rng:r>>>0,seq:0,event:null,log:[],winners:[],over:!1,board:Array(25).fill(null),display:Array(5).fill(null),players:[],jobs:[{phase:"corner"}],discard:[],soloDiscard:[],falconCard:null},c=l=>Yo(a,structuredClone(l));a.items=c(qf),a.companions=c($f),a.decks={1:c(Bl.slice(0,20)),2:c(Bl.slice(20))},a.quests=Yo(a,["A","B","C"].map(l=>c(Jf.filter(u=>u.letter===l))[0])),a.quests.forEach((l,u)=>l.cost=Array(3).fill(["red","blue","green"][u])),a.journeys=i?c(jf):[],a.soloDeck=e?c(Kf.filter(l=>zl[t].includes(l.letter))):[],Vl(a);let h=[0,1,2,3];for(let l=0;l<n;l++){let u=e&&l===1,d=u?4:h.splice(Math.max(0,h.indexOf(o[l])),1)[0],p=u?null:structuredClone(Zo[s][d]),g={id:l,role:d,name:p?.name??"\u9A6F\u9E70\u4EBA",leader:p,pos:u?12:-1,bird:u?12:-1,party:[],retired:[],used:[],hand:[],reserve:[],done:[],quills:2,clovers:u?0:1,journey:null,visited:[],trips:[]};u&&(g.hand.push(a.board[12]),a.board[12]=null),Rs(a,g),a.players.push(g)}return $o(a,"\u542F\u7A0B \xB7 \u4ECE\u672B\u5E2D\u8D77\u9006\u5E8F\u9009\u62E9\u89D2\u843D"),ud(a),a}function I0(n,e,t=[]){let i=Wl(n),s=e.cost.slice();if(n.role!==4){for(let l of n.done)if(l.trigger==="always"){let u=s.indexOf(l.effects[0]);u>=0&&s.splice(u,1)}}let r=n.role===4?0:Xl(n,"gold"),o=Math.max(0,s.length-r);if(o>i.length||t.length>o)return null;let a=t.map(l=>i.find(u=>u.id===l)),c=l=>{let u=s.indexOf(l.color);return u<0?!1:(s.splice(u,1),!0)},h=0;for(let l of a)l.color!=="gold"&&!c(l)&&h++;for(let l of["match","wild","convert"])for(let u of i){if(a.length===o)break;a.includes(u)||l==="match"&&!c(u)||l==="wild"&&u.color!=="gold"||(l==="convert"&&h++,a.push(u))}return{items:a,convert:h}}function ui(n,e,t=[],i=[]){let s=I0(n,e,t);if(!s)return null;if(n.role===4)return s.convert?null:{...s,retired:[],cost:0};let r=e.needs??[],o=e.retire??0;if(r.length>n.party.length||o<i.length||s.convert>n.clovers)return null;let a=null;function c(h,l){if(l>n.clovers||a&&l>=a.cost)return;if(h.length===r.length){let p=function(g){return i.includes(g.id)?5:!g.held||s.items.includes(g.held)?1:0};if(!i.every(g=>h.some(_=>_.id===g)))return;let d=h.slice().sort((g,_)=>p(_)-p(g)).slice(0,o);a={...s,cost:l,retired:d};return}let u=r[h.length];for(let d of n.party)h.includes(d)||c([...h,d],l+(u==="any"||d.types.includes(u)?0:2))}return c([],s.convert),a}function rd(n,e,t){t.held&&(n.discard.push(t.held),t.held=null),e.party.splice(e.party.indexOf(t),1),e.retired.push(t)}function Ql(n,e,t=[]){e.length&&n.jobs.unshift({phase:"ability",effects:e,path:t})}function td(n,e,t,i){e.clovers-=i.cost;for(let s of i.items){let r=fi(e).find(o=>o.held===s);r?r.held=null:e.hand.splice(e.hand.indexOf(s),1),n.discard.push(s)}for(let s of i.retired)rd(n,e,s);t.kind==="quest"?(e.quills--,t.signers.push(e.id),t.letter==="C"&&Vi(n,e,1),Pt(n,"\u7B7E\u4E0B\u300C"+t.name+"\u300D \xB7 \u7FBD\u6BDB\u7B14 +"+(3-t.signers.length)+" \u5206",t)):(e.role!==4&&Ql(n,di(e,"complete")),e.reserve.includes(t)?e.reserve.splice(e.reserve.indexOf(t),1):n.display[n.display.indexOf(t)]=null,e.done.push(t),Vi(n,e,t.clovers),Pt(n,"\u5B8C\u6210\u300C"+t.name+"\u300D \xB7 +"+t.vp+" \u5206"+(i.retired.length?" \xB7 \u544A\u522B"+i.retired.map(s=>s.name).join("\u3001"):""),t))}function od(n,e){let t=e.items.map(i=>{let s=fi(n).find(r=>r.held===i);return(s?s.name:"\u624B\u4E2D")+"\u7684"+i.name});return e.retired.length&&t.push("\u544A\u522B"+e.retired.map(i=>i.name).join("\u3001")),e.cost&&t.push("\u82B1\u8D39 "+e.cost+" \u5E78\u8FD0\u8349"),t.join("\u3001")||"\u65E0\u9700\u652F\u4ED8"}var xt=(n,e,t={})=>({kind:n,label:e,...t});function D0(n,e,t){let{chosen:i,leaving:s}=t,r=Jo(n,e).find(c=>c.id===t.target),o=ui(e,r,i,s),a=[xt("pay",r.kind==="quest"?"\u786E\u8BA4\u62A5\u540D":"\u786E\u8BA4\u5192\u9669",{card:r,desc:od(e,o),cost:o.cost,confirm:!0})];if(i.length<o.items.length)for(let c of Wl(e)){if(i.includes(c.id)||!ui(e,r,[...i,c.id],s))continue;let h=fi(e).find(l=>l.held===c);a.push(xt("pay","\u6307\u5B9A "+c.name+" \xB7 "+(h?.name||"\u624B\u724C "+(e.hand.indexOf(c)+1)),{card:c,desc:c.desc+" \xB7 \u4FDD\u7559\u5176\u4ED6\u9009\u62E9\u5E76\u66F4\u65B0\u63A8\u8350"}))}if(s.length<o.retired.length)for(let c of e.party)!s.includes(c.id)&&ui(e,r,i,[...s,c.id])&&a.push(xt("pay","\u6307\u5B9A\u544A\u522B "+c.name,{card:c,desc:c.held?"\u672A\u7528\u4E8E\u652F\u4ED8\u7684"+c.held.name+"\u4E5F\u5C06\u5F03\u7F6E":"\u8BE5\u540C\u4F34\u53C2\u4E0E\u540E\u9000\u4F11"}));return a.push(xt("cancel","\u53D6\u6D88\u652F\u4ED8",{desc:"\u8FD4\u56DE\u5192\u9669\u9009\u62E9\uFF0C\u4E0D\u6263\u724C"})),a}function U0(n,e,t){let i=[];function s(r,o){for(let[a,c]of r){let h=[];for(let l=1;l<=Math.max(...o);l++){let u=hi(n,a*l,c*l);if(u<0)break;h.push(u),o.includes(l)&&i.push(h.slice())}}}if(e==="cart"&&s(Bi,[1,2]),e==="bird"&&s(qo,[1,2]),(e==="walk"||e==="stride")&&s(ed,[1]),e==="step"&&s(Bi,[1]),e==="diag"&&s(qo,[1]),e==="jump"&&s(qo,[2]),["hop","leap","passMove"].includes(e)&&s(Bi,[2]),e==="far"&&s(Bi,[2,3]),["horse","ride","leap"].includes(e))for(let[r,o]of Bi){let a=hi(n,r*2,o*2);if(!(a<0))for(let c of[-1,1]){let h=hi(a,c*o,c*r);h>=0&&i.push([hi(n,r,o),a,h])}}for(let r=0;r<t;r++)for(let o of i.slice())for(let[a,c]of ed){let h=hi(o.at(-1),a,c);h>=0&&h!==n&&!o.includes(h)&&i.push([...o,h])}return i}function ad(n,e,t,i){let s=i?di(e,t):[],r=li.find(a=>a.id===t)?.name??"\u518D\u8D70",o=new Map;for(let a of U0(e.pos,t,s.filter(c=>c==="extend").length)){let c=a.at(-1),h=n.board[c],l=a.slice(0,-1),d=l.filter(g=>!xn.includes(g)&&!!n.board[g]).length*Number(s.includes("pass"))+Number(a.some(g=>Zl(n,g)))*di(e,"other").length;if(o.has(c)&&o.get(c).weight>=d)continue;let p=(h?.name??(xn.includes(c)?"\u76F2\u62BD\u540C\u4F34":"\u76F2\u62BD\u7269\u54C1"))+(l.length?" \xB7 \u9014\u7ECF "+l.map(Pn).join("\u3001"):"");o.set(c,xt("move",r+" \xB7 "+Pn(c),{pos:c,mode:t,path:a,card:h,desc:p,weight:d}))}return[...o.values()]}function cd(n,e,t){t&&(t.kind==="item"?e.hand.push(t):e.role===4?(e.party.push(t),Vi(n,e,1)):e.party.length<3+Xl(e,"party")?e.party.push(t):n.jobs.unshift({phase:"retire",incoming:t}))}function Gl(n,e,t){let{pos:i,mode:s,path:r,bird:o}=t,a=o?"bird":"pos",c=n.board[i],h=c??(xn.includes(i)?n.companions.shift():Ls(n));n.board[i]=null;let l=e[a];Object.assign(n.event,{from:l,pos:i,bird:!!o});let u=r.some(p=>n.players.some(g=>g!==e&&(g.pos===p||g.bird===p)));e[a]=i;let d=(o?"\u730E\u9E70\u98DE\u5F80":"\u6765\u5230")+" "+Pn(i)+(c?" \xB7 \u83B7\u5F97"+h.name:h?" \xB7 \u4ECE\u724C\u5806\u62BD\u53D6"+(h.kind==="item"?"\u7269\u54C1":"\u540C\u4F34"):" \xB7 \u724C\u5806\u5DF2\u7A7A");if(e.role!==4){let p=di(e,s,u?"other":null,id.includes(i)?"corner":null).filter(g=>g!=="swap"&&g!=="extend");if(s==="passMove"&&p.push("pass"),Ql(n,p,r.slice(0,-1)),e.journey?.spots.includes(i)&&!e.visited.includes(i))if(e.visited.push(i),e.visited.length===3){let g=e.journey;e.trips.push(g),e.journey=null,e.visited=[],d+=" \xB7 \u5B8C\u6210"+g.name+" +"+g.vp+" \u5206",Vi(n,e,g.clovers),g.draw&&Rs(n,e),Hl(n)}else d+=" \xB7 \u65C5\u7A0B "+e.visited.length+"/3"}cd(n,e,h),Pt(n,d,h),c&&delete n.event.private}function ld(n,e){let t=[];for(let i of fi(e)){if(n.activated.includes(i.id))continue;let s=new Set;for(let r of e.hand){if(s.has(r.art))continue;s.add(r.art);let o=i.symbols.includes(r.symbol);if(!(!o&&!e.clovers))for(let a of o?[r.symbol]:i.symbols){let c=o?0:1,h=i.held?" \xB7 \u5F03\u6389"+i.held.name:"";t.push(xt("activate",r.name+" \u2192 "+i.name+(c?"\uFF08\u6539\u4F5C"+nn[a]+"\uFF09":""),{card:r,target:i.id,symbol:a,cost:c,desc:i.desc+h}))}}}return t}function nd(n){let e=[];for(let[t,i]of n.board.entries())if(i?.kind==="item")for(let[s,r]of[[1,0],[0,1]]){let o=hi(t,s,r);n.board[o]?.kind==="item"&&e.push([t,o])}return e}function hd(n,e,t){let i=[],s=(o,a,c)=>i.push(xt(o,a,{...c,effect:r})),r;for(r of new Set(t.effects))if(["step","diag","far","hop","jump","leap","ride","stride","passMove"].includes(r))for(let o of ad(n,e,r,!1))s("move",o.label,o);else if(r==="reserve"){let o=e.reserve.length>=1+Xl(e,"shelf")?e.reserve:[null];for(let a of o){let c=a?" \xB7 \u66FF\u6362"+a.name:"";for(let h of n.display.filter(Boolean))s("reserve","\u9884\u7559 "+h.name+c,{card:h,target:a?.id,desc:h.desc});for(let h of[1,2])n.decks[h].length&&s("reserve","\u76F2\u62BD "+h+" \u7EA7\u5192\u9669"+c,{level:h,target:a?.id})}}else if(r.startsWith("near")||r.startsWith("take")||r==="pass"){let o=r==="pass"?t.path:r.startsWith("near")?Bi.map(([a,c])=>hi(e.pos,a,c)):n.board.map((a,c)=>c);for(let a of o){let c=n.board[a];a<0||xn.includes(a)||(r==="pass"?!c&&!Zl(n,a):c?.color!==r.slice(4).toLowerCase())||s("take","\u62FF\u53D6 "+(c?.name??"\u76F2\u62BD\u7269\u54C1")+" \xB7 "+Pn(a),{pos:a,card:c,desc:ki[r]})}}else{let o=r.startsWith("paid")?1:0;if(e.clovers<o||r==="recruit"&&!n.companions.length||["pick","draw","paidDraw"].includes(r)&&!n.items.length&&!n.discard.length||["again","paidAgain"].includes(r)&&!ld(n,e).some(a=>a.cost+o<=e.clovers))continue;s("ability",ki[r],{cost:o})}return i}function N0(n,e,t,i){if(i.effects.splice(i.effects.indexOf(t.effect),1),i.effects.length||n.jobs.shift(),e.clovers-=t.cost||0,t.kind==="move"){Gl(n,e,t);return}if(t.kind==="take"){let s=n.board[t.pos]??Ls(n);s&&e.hand.push(s),n.board[t.pos]=null}else if(t.kind==="reserve"){if(t.target){let[r]=e.reserve.splice(e.reserve.findIndex(o=>o.id===t.target),1);n.decks[r.level].push(r)}let s=t.card??n.decks[t.level].shift();t.card&&(n.display[n.display.indexOf(s)]=null),e.reserve.push(s),Pt(n,"\u9884\u7559\u300C"+s.name+"\u300D",s);return}else if(t.effect==="clover")Vi(n,e,1);else if(["pick","recruit"].includes(t.effect)){let s=t.effect==="pick"?[Ls(n),Ls(n)].filter(Boolean):n.companions.splice(0,2);n.jobs.unshift({phase:"ability",options:s})}else["again","paidAgain"].includes(t.effect)?n.jobs.unshift({phase:"activate",extra:!0}):Rs(n,e);Pt(n,t.label,t.card)}function F0(n,e,t){if(t.part==="resolve"){let o=Jo(n,e),a=h=>(n.falconCard.arrow===1?h:h.reverse()).find(l=>ui(e,l)),c=a(o.filter(h=>h.kind==="adventure"))??a(o.filter(h=>h.kind==="quest"));return[xt("falcon",c?"\u9009\u4E2D"+c.name:"\u6CA1\u6709\u53EF\u5B8C\u6210\u7684\u76EE\u6807",{card:c,desc:n.falconCard.desc})]}let i=t.part==="bird",s=n.soloDeck[0],r=s.offsets.map(([o,a])=>hi(i?e.bird:e.pos,o,a)).find(o=>o>=0);return[xt("falcon",(i?"\u730E\u9E70":"\u9A6F\u9E70\u4EBA")+"\u524D\u5F80 "+Pn(r),{bird:i,pos:r,card:s,desc:s.desc})]}function O0(n,e,t){switch(t.phase){case"corner":return id.filter(i=>n.board[i]).map(i=>xt("corner","\u4ECE "+Pn(i)+" \u51FA\u53D1",{pos:i,card:n.board[i],desc:n.board[i].name}));case"journey":return t.options.map(i=>xt("journey",i.name,{card:i,desc:i.spots.map(Pn).join(" \xB7 ")+"\u3000"+i.desc}));case"retire":return e.party.map(i=>xt("retire","\u544A\u522B "+i.name,{card:i,desc:i.held?"\u540C\u65F6\u5F03\u6389"+i.held.name:i.desc}));case"move":{if(t.swap)return[...nd(n).map(([s,r])=>xt("ability",Pn(s)+" \u2194 "+Pn(r),{pos:s,to:r,desc:n.board[s].name+"\u4E0E"+n.board[r].name+"\u4EA4\u6362"})),xt("cancel","\u53D6\u6D88\u4EA4\u6362")];let i=[];for(let s of li)e.used.includes(s.id)||t.lock&&t.lock!==s.id||(i.push(...ad(n,e,s.id,!0)),!t.lock&&di(e,s.id).includes("swap")&&nd(n).length&&i.push(xt("ability",s.name+"\u524D\u4EA4\u6362\u7269\u54C1",{mode:s.id})));return i}case"activate":return[...ld(n,e),t.extra?xt("skip","\u653E\u5F03\u989D\u5916\u6FC0\u6D3B"):xt("clover","\u9886\u53D6 1 \u5E78\u8FD0\u8349",{desc:"\u8DF3\u8FC7\u89D2\u8272\u6FC0\u6D3B\uFF0C\u8FDB\u5165\u5192\u9669"})];case"ability":{if(t.bank)return[xt("skip","\u7ED3\u675F\u56DE\u5408",{desc:"\u4FDD\u7559\u5E78\u8FD0\u8349\uFF0C\u8865\u9F50\u5730\u56FE\u4E0E\u5192\u9669\u724C"})];if(t.options)return t.options.map(s=>xt("take","\u7559\u4E0B "+s.name,{card:s,desc:s.desc}));let i=hd(n,e,t);return i.length&&i.every(s=>s.cost)&&i.push(xt("skip","\u4FDD\u7559\u5E78\u8FD0\u8349")),i}case"adventure":{let i=[];for(let s of Jo(n,e)){let r=ui(e,s);r&&i.push(xt(s.kind,(s.kind==="quest"?"\u62A5\u540D ":"\u5B8C\u6210 ")+s.name,{card:s,cost:r.cost,desc:od(e,r)}))}return i.push(xt("skip","\u7ED3\u675F\u56DE\u5408",{desc:"\u8865\u9F50\u5730\u56FE\u4E0E\u5192\u9669\u724C"})),i}case"pay":return D0(n,e,t);case"falcon":return F0(n,e,t)}}function Hi(n){if(n.over)return[];let e=zi(n),t=n.jobs[0],i=O0(n,e,t);return["move","activate","ability","adventure","retire"].includes(t.phase)&&!t.options&&e.clovers>=2&&(n.items.length||n.discard.length)&&i.push(xt("draw","\u62BD 1 \u4EF6\u7269\u54C1",{cost:2,desc:"\u82B1\u8D39 2 \u5E78\u8FD0\u8349\uFF0C\u4E0D\u7ED3\u675F\u5F53\u524D\u9636\u6BB5"})),i}function ud(n){for(;!n.over;){if(!n.jobs.length){P0(n);continue}let e=n.jobs[0];if(e.phase==="ability"&&!e.options&&!(e.bank?zi(n).clovers>=2&&(n.items.length||n.discard.length):hd(n,zi(n),e).length)){n.jobs.shift();continue}n.phase=e.phase,n.prompt={corner:"\u9009\u62E9\u4E00\u5904\u89D2\u843D\uFF0C\u5E26\u8D70\u8FD9\u91CC\u7684\u7269\u54C1",journey:"\u6311\u9009\u4E00\u6761\u65C5\u7A0B\uFF0C\u524D\u5F80\u4E09\u4E2A\u6807\u8BB0\u5730\u70B9",move:e.swap?"\u4EA4\u6362\u76F8\u90BB\u4E24\u4EF6\u7269\u54C1":"\u9009\u62E9\u79FB\u52A8\u65B9\u5F0F\u548C\u76EE\u7684\u5730",activate:e.extra?"\u6FC0\u6D3B\u53E6\u4E00\u540D\u89D2\u8272":"\u4F7F\u7528\u7269\u54C1\u6FC0\u6D3B\u89D2\u8272\uFF0C\u6216\u9886\u53D6\u5E78\u8FD0\u8349",ability:e.bank?"\u56DE\u5408\u7ED3\u675F\u524D\uFF0C\u53EF\u7528\u5E78\u8FD0\u8349\u62BD\u53D6\u7269\u54C1":e.options?"\u9009\u62E9\u4E00\u5F20\u724C\uFF0C\u53E6\u4E00\u5F20\u653E\u56DE\u724C\u5806\u5E95":"\u4F7F\u7528\u80FD\u529B\uFF0C\u53EF\u81EA\u884C\u51B3\u5B9A\u987A\u5E8F",retire:"\u9080\u8BF7"+e.incoming?.name+"\u524D\uFF0C\u5148\u4E0E\u4E00\u4F4D\u8001\u53CB\u544A\u522B",adventure:"\u5B8C\u6210\u4E00\u9879\u5192\u9669\u3001\u62A5\u540D\u516C\u5171\u4EFB\u52A1\u6216\u7ED3\u675F\u56DE\u5408",pay:"\u786E\u8BA4\u63A8\u8350\u652F\u4ED8\uFF0C\u6216\u6307\u5B9A\u7269\u54C1\u548C\u544A\u522B\u540C\u4F34",falcon:e.part==="bird"?"\u730E\u9E70\u63A2\u8DEF":e.part==="hunter"?"\u9A6F\u9E70\u4EBA\u51FA\u53D1":"\u9A6F\u9E70\u4EBA\u68C0\u67E5\u5192\u9669\u4E0E\u4EFB\u52A1"}[e.phase];return}}function Tr(n,e){if(!Number.isInteger(e)||n.over)return!1;let t=Hi(n)[e];if(!t)return!1;let i=zi(n),s=n.jobs[0];if(n.seq++,n.event={kind:t.kind,seat:n.turn,text:""},t.kind==="draw")i.clovers-=2,Pt(n,"\u82B1 2 \u5E78\u8FD0\u8349\u62BD\u53D6 1 \u4EF6\u7269\u54C1",Rs(n,i));else switch(s.phase){case"corner":{i.pos=t.pos,i.hand.push(t.card),n.board[t.pos]=null,n.event.pos=t.pos,Pt(n,"\u4ECE "+Pn(t.pos)+" \u51FA\u53D1 \xB7 "+t.card.name,t.card),n.turn?n.turn--:(sd(n),n.advanced&&Hl(n,!0));break}case"journey":{n.jobs.shift(),i.journey=t.card,n.journeys.push(...s.options.filter(r=>r!==t.card)),Pt(n,"\u8E0F\u4E0A\u65C5\u7A0B\u300C"+t.card.name+"\u300D",t.card),s.isSetup&&!n.solo&&(n.turn=(n.turn+1)%n.players.length,n.turn&&Hl(n,!0));break}case"move":{if(t.kind==="cancel"){delete s.swap;break}if(t.kind==="ability"){if(s.swap){let r=n.board[t.pos];n.board[t.pos]=n.board[t.to],n.board[t.to]=r,s.lock=s.swap,delete s.swap,Pt(n,"\u4EA4\u6362 "+t.label+" \u7684\u7269\u54C1")}else s.swap=t.mode;break}n.jobs.shift(),i.used.push(t.mode),Gl(n,i,t);break}case"retire":n.jobs.shift(),rd(n,i,t.card),i.party.push(s.incoming),Pt(n,"\u544A\u522B"+t.card.name+"\uFF0C\u9080\u8BF7"+s.incoming.name,s.incoming);break;case"activate":{if(n.jobs.shift(),t.kind==="clover"){Vi(n,i,1),Pt(n,t.label);break}if(t.kind==="skip"){Pt(n,t.label);break}let r=fi(i).find(o=>o.id===t.target);i.clovers-=t.cost,n.activated.push(r.id),r.held&&n.discard.push(r.held),r.held=t.card,i.hand.splice(i.hand.indexOf(t.card),1),Ql(n,[...r.effects,...di(i,t.card.color,t.symbol)]),Pt(n,t.label,r);break}case"ability":if(t.kind==="skip")n.jobs.shift(),Pt(n,t.label);else if(s.options){n.jobs.shift();let r=t.card.kind==="companion";(r?n.companions:n.items).push(...s.options.filter(o=>o!==t.card)),cd(n,i,t.card),Pt(n,r?"\u9009\u62E9\u4E86"+t.card.name:"\u9009\u53D6 1 \u4EF6\u7269\u54C1",t.card)}else N0(n,i,t,s);break;case"adventure":t.kind==="skip"?(n.jobs.shift(),Pt(n,"\u4F11\u6574\uFF0C\u7ED3\u675F\u56DE\u5408")):n.jobs.unshift({phase:"pay",target:t.card.id,chosen:[],leaving:[]});break;case"pay":t.kind==="cancel"?n.jobs.shift():t.confirm?(n.jobs.splice(0,2),n.jobs.unshift({phase:"ability",bank:!0}),n.event.kind=t.card.kind,td(n,i,t.card,ui(i,t.card,s.chosen,s.leaving))):(t.card.kind==="item"?s.chosen:s.leaving).push(t.card.id);break;case"falcon":if(n.jobs.shift(),s.part==="resolve")t.card?td(n,i,t.card,ui(i,t.card)):Pt(n,t.label);else{let r=n.soloDeck.shift();n.falconCard=r,n.soloDiscard.push(r),r.reward==="draw"&&Rs(n,i),r.reward==="clover"&&Vi(n,i,1),Gl(n,i,{...t,path:[t.pos]})}break}return ud(n),!0}function fd(n,e){let t=n.party.concat(n.retired);return e.letter==="A"?t.filter(i=>i.types.includes(e.goal)).length:e.letter==="B"?t.filter(i=>i.symbols.includes(e.goal)).length:n.done.filter(i=>e.goal==="reward"?i.clovers>0:e.goal==="high"?i.level===2:e.goal==="transport"?li.some(s=>s.id===i.trigger):i.trigger==="always"&&["red","blue","green","gold"].includes(i.effects[0])).length}var dd=n=>[0,1,2,4,6][Math.min(n,4)];function Er(n){return n.players.map(e=>{let t=e.role===4,i=Qo(e.done.map(c=>c.vp)),s=t?0:Math.floor(e.clovers/3),r=t?e.hand.length:0,o=t?n.advanced?5:0:Qo(e.trips.map(c=>c.vp))+e.visited.length,a=Qo(n.quests.filter(c=>c.signers.includes(e.id)).map(c=>2-c.signers.indexOf(e.id)+dd(fd(e,c))));return{adventures:i,clovers:s,items:r,journeys:o,quests:a,total:i+s+r+o+a}})}function Ko(n){let e=Hi(n);if(!e.length)return-1;if(e.length===1||n.phase==="pay"||n.phase==="falcon")return 0;let t=zi(n),i=(4-n.round)*3+3-n.step,s=Jo(n,t),r=Wl(t),o=n.quests.filter(g=>g.signers.includes(t.id)),a=s.filter(g=>g.kind==="adventure").sort((g,_)=>c(_)-c(g))[0];function c(g){return g.vp+(t.reserve.includes(g)?1:0)-Math.max(0,g.cost.length-r.length)-2*Math.max(0,g.needs.length-t.party.length)}function h(g){if(g.color==="gold")return 4;let _=a?.cost.filter(f=>f===g.color).length??0;return 2+ +(r.filter(f=>f.color===g.color).length<_)+Number(fi(t).some(f=>f.symbols.includes(g.symbol)))*.35}function l(g){return(g.effects.some(f=>["draw","pick","recruit","stride","step","ride","passMove","again"].includes(f))?.7:0)+o.filter(f=>g.types.includes(f.goal)||g.symbols.includes(f.goal)).length+Number(a?.needs.some(f=>g.types.includes(f)))*1.2+Number(t.hand.some(f=>g.symbols.includes(f.symbol)))*.5}function u(g){let _=g.card;switch(g.kind){case"corner":return h(_);case"journey":return _.vp+_.spots.filter(f=>f!==t.pos).length+_.spots.filter(f=>xn.includes(f)).length*.2;case"move":{let f=t.journey?.spots.includes(g.pos)&&!t.visited.includes(g.pos);return(xn.includes(g.pos)?(t.party.length<1?5:t.party.length<2?2.7:t.party.length<3?1:0)+(_?l(_):.25):_?h(_):2.1)+(f?3.6:0)+di(t,g.mode).length*.75+g.weight*.4}case"activate":{let f=fi(t).find(M=>M.id===g.target);return Qo(f.effects.map(M=>M==="reserve"?.4:M==="clover"?1:M==="paidAgain"?0:M.startsWith("near")?.45:2))+di(t,_.color,g.symbol).length*1.6-g.cost*1.15-(f.held?1.75:0)-(h(_)-2)*.09}case"clover":return 1.1;case"retire":return-l(_)-(_.held?4:0);case"take":return _?_.kind==="item"?h(_):l(_):1.3;case"ability":return g.mode?-1:2-(g.cost||0)*.75;case"reserve":{if(!_)return-3;let f=ui(t,_);return c(_)+(f?2:0)-(t.reserve.find(m=>m.id===g.target)?.vp??0)}case"quest":{let f=fd(t,_);return 2-_.signers.length+dd(f)+(i>3&&f<3?1:0)+(_.letter==="C"?.5:0)-g.cost*.45}case"adventure":return _.vp+.4*_.clovers+(i&&_.improvement?1:0)-g.cost*.38-(i>1?_.retire*.46:0);case"draw":return n.jobs[0].bank?!i&&t.clovers%3===2?1:-1:n.phase==="adventure"&&!e.some(f=>f.card)&&r.length<5&&t.clovers>=2&&(i||t.clovers%3===2)?.6:-30;case"skip":return 0;default:return-20}}let d=0,p=-1/0;for(let[g,_]of e.entries()){let f=u(_);f>p&&(d=g,p=f)}return d}var In=n=>globalThis.dreamLanguage?.t(n)??n,pd=n=>e=>(globalThis.dreamLanguage?.protect(e?.seats),n(e));var B="#352422",nt="#88412b",xe="#fff2d2",ke="#ffca44",Ar=["#eeb338","#639557","#c75041","#3596ae","#85629e"],Gi={red:"#d84f50",blue:"#4faec7",green:"#71ad49",gold:"#e5b132"};function Cr(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function vn(n,e=n){let t=document.createElement("canvas");return t.width=n,t.height=e,t}function Qn(n){let e=n.getContext("2d");e.lineJoin=e.lineCap="round";let t=(l,u,d,p)=>{u&&(e.fillStyle=u,e.fill(l)),d&&p&&(e.strokeStyle=d,e.lineWidth=p,e.stroke(l))};function i(l,u,d=B,p=3){t(new Path2D(l),u,d,p)}function s(l,u,d,p,g,_=B,f=3,m=0){let M=new Path2D;M.ellipse(l,u,d,p,m,0,2*Math.PI),t(M,g,_,f)}function r(l,u,d,p,g,_,f=B,m=3){let M=new Path2D;M.roundRect(l,u,d,p,g),t(M,_,f,m)}function o(l,u,d,p,g=0,_=d){e.save(),e.translate(l,u),e.rotate(g),e.scale(d,_),p(),e.restore()}function a(l,u,d,p,g=B,_=320){l&&(e.textBaseline="middle",e.textAlign="center",e.font="bold "+p+'px Georgia,"Songti SC","STSong","Noto Serif CJK SC","Microsoft YaHei",serif',e.fillStyle=g,e.fillText(In(l),u,d,_))}function c(l,u,d,...p){let g=e.createRadialGradient(l,u,0,l,u,d);return p.forEach((_,f)=>g.addColorStop(f/(p.length-1),_)),g}function h(l,u,d,p,g,_,f=B,m=3,M=-Math.PI/2){let v="";for(let x=0;x<2*d;x++){let C=M+x*Math.PI/d,A=x%2?g:p;v+=(x?"L":"M")+(l+Math.cos(C)*A)+" "+(u+Math.sin(C)*A)}i(v+"Z",_,f,m)}return{c:e,line:i,oval:s,box:r,at:o,text:a,wash:c,star:h}}var ea;function ql(n){if(!ea){ea=vn(360,500);let e=ea.getContext("2d"),t=Cr(732),i=vn(360,500),s=i.getContext("2d");for(let[r,o]of[[1,.75],[3,.41],[12,.31],[37,.32]]){let a=Math.ceil(360/r),c=Math.ceil(500/r),h=s.createImageData(a,c);for(let l=0;l<h.data.length;l+=4){let u=t()+t()+t()-1.5;h.data[l]=u<0?72:255,h.data[l+1]=u<0?39:252,h.data[l+2]=u<0?13:233,h.data[l+3]=Math.abs(u)*o*49}s.putImageData(h,0,0),e.drawImage(i,0,0,a,c,0,0,360,500)}for(let r=0;r<3100;r++){let o=t()*360,a=t()*500;e.strokeStyle=t()<.4?"#1910111c":"#fff6d932",e.lineWidth=t()*.9,e.beginPath(),e.moveTo(o,a),e.lineTo(o+2+t()*9,a-4+t()*7),e.stroke()}}n.save(),n.globalCompositeOperation="source-atop",n.drawImage(ea,0,0,n.canvas.width,n.canvas.height),n.restore()}function ta(n,e){let t=n.getContext("2d",{willReadFrequently:!0}),{width:i,height:s}=n,r=t.getImageData(0,0,i,s),o=r.data.slice(),a=r.data,c=Cr(21873+e*981),h=new Uint8Array(i*s);for(let p=0,g=0;p<h.length;p++,g+=4)h[p]=o[g+3]<96?245:o[g]*3+o[g+1]*4+o[g+2]>>3;let l=Float32Array.from({length:i},(p,g)=>Math.sin(g*.125)+Math.sin(g*.25)*.3),u=Float32Array.from({length:s},(p,g)=>Math.sin(g*.159)+Math.sin(g*.439)*.5),d=e%18;for(let p=5;p<s-5;p++)for(let g=5;g<i-5;g++){let _=p*i+g,f=_*4;if(!o[f+3]&&!o[f+7]&&!o[f-1])continue;let m=c()-.5,M=_+Math.round(.68*u[p]+m*.6)+i*Math.round(.59*l[g]+m),v=h[M],x=Math.min(h[M-2*i],h[M+2],h[M+2*i],h[M-2]),C=Math.min(h[M+4*i],h[M+3*i+3],h[M+3]),A=l[g]*.57+u[p]*.53+m*.62,w=(p+g*.64+A+d)%4.7<1,U=(g-p*.63-A+400)%5.6<1,T=v-x>59,b=v-C>49,R=o[M*4+3],P=1+m*.16;w&&(b||v<184)&&(P*=b?.47:.74),U&&(b||v<105)&&(P*=.68),b&&(P*=.91),T&&m<.3&&(P*=.68),(g+p+d)%6===0&&v<70&&m<-.05&&(P*=1.9),a[f]=o[M*4]*P,a[f+1]=o[M*4+1]*P,a[f+2]=o[M*4+2]*P,a[f+3]=R}t.putImageData(r,0,0)}function Yl(n,e){let{c:t,line:i,oval:s,wash:r,at:o}=n,a=Cr(937+e*349);t.save(),t.beginPath(),t.roundRect(12,12,336,476,13),t.clip();for(let c=0;c<23;c++){let h=a()*360,l=a()*500,u=a()*91+19;s(h,l,u,u,r(h,l,u,a()>.5?"#a35c181c":"#efdfc027","#ab793300"),null)}for(let c of[-1,1])o(c<0?29:331,5,c<0?1:-1,()=>{for(let h=0;h<21;h++){let l=a()*485;i("M-26 "+l+"q12 -15 "+(25+a()*28)+" -17",null,"#77452325",.7+a()*1.5),s(a()*53-20,l,a()*2+.5,a()*1.8+.6,"#75432161",null)}},0,1);t.restore()}var $l=new Map;function Ps(n){if($l.has(n))return $l.get(n);let e=vn(128),t=Qn(e);return t.at(64,64,1.24,()=>k0(t,n)),$l.set(n,e),e}function k0({line:n,oval:e,box:t,at:i,star:s,text:r},o){let a=Gi[o];switch(o){case"red":case"fist":n("M-23 27Q-23 18-35 8L-39-15Q-37-28-24-23Q-18-38-6-31Q5-44 13-31Q29-34 30-16Q47-13 34 8L22 21L23 31Q0 40-22 34Z",a||Gi.red,B,5),n("M-24-24L-22-4L-11-5L-8-10M-7-31L-6-11L7-13L10-17L11-31M30-17Q5-21-4-5Q-3 3 14 1Q-1 5 2 20M-22 23L20 20",null,B,4);break;case"blue":case"talk":n("M-21 21C-54 1-29-36 6-34C49-33 54 9 16 21L-4 24L-31 39Z",a||Gi.blue,B,5),n("M-21-7Q-11-24 8-21",null,xe,4);break;case"green":case"leaf":n("M-37-12Q-19-41 6-29Q23-23 25 1L42 18Q16 36-9 26Q-33 18-32 0L-43-6Z",a||Gi.green,B,5),n("M-42-20Q-16 0 15 12M-5 4L-9-15M-2 6L-18 10",null,B,4);break;case"gold":case"coin":e(0,0,39,38,ke,B,5),e(0,0,31,31,"#f9d452","#b9772c",3),n("M-16 14L-22-10L-7-3L0-19L8-4L24-11L17 14Z",ke,B,5);break;case"notes":n("M-30 10L-30-24L32-36L34 16C30 40-6 35 2 15Q9 4 23 6L22-15L-18-6L-17 24C-22 45-51 39-42 18Q-38 12-30 10Z",B);break;case"sword":n("M-26 16L-4-9L21-38L42-43L37-21L-13 24Z",xe,B,5),n("M37-36L-17 17L-11 22L36-22Z",B),n("M-39 2L-31-3L5 30L-4 38L-18 26L-33 43L-42 35L-25 19Z",B);break;case"star":s(0,3,5,44,21,B),e(0,2,9,9,ke,null);break;case"compass":e(0,0,36,37,xe,B,6),e(0,0,26,26,null,nt,2),n("M21-23L9 9L-19 23L-9-9Z",B),n("M15-16L5 5L-5-5Z",xe,null);break;case"wanderer":n("M-8-22Q-30-49-14-44L-6-37L3-43L1-27L39 23L33 30L-4-16C12 3 13 42-20 36Q-55 23-27-9Z",nt,nt,4),n("M-22 1Q-34 11-30 17",null,xe,4);break;case"noble":n("M0 38C-78-12-22-50 0-22C23-52 72-8 0 38Z",nt,nt),n("M-25-11Q-24-20-16-21",null,xe,5);break;case"beast":for(let c of[-31,-11,10,31])e(c,Math.abs(c)-36,8,13,nt,null,0,c*.015);n("M-4-3C6-6 30 12 31 25Q31 43 9 35Q0 29-13 35C-59 45-23-1-4-3Z",nt,null);break;case"rogue":n("M-43-24L0-15L44-26Q41 15 23 24L0 13L-22 24Q-39 19-43-24Z",nt,nt);for(let c of[-20,20])e(c,0,11,6,xe,null,0,-c*.02);break;case"any":r("?",0,2,86,nt);break;case"clover":n("M-25 42Q-5 31 2 0",null,B,9);for(let c=0;c<4;c++)i(0,-4,1,()=>{n("M0 1C-43-18-17-48 0-31C18-48 39-17 0 1Z",c%2?"#67b33b":"#93cc3e",B,4),n("M0-7L0-21",null,"#448039",3)},c*Math.PI/2+.25);break;case"fire":n("M0-45Q21-31 18-8L31-21Q49 20 21 32Q1 42-21 34Q-48 20-25-23L-19-6Q-2-20 0-45Z","#ec5831",B,4),n("M5-16Q25 21 8 28Q-28 29-11 2L-6 9Z",ke,null),n("M-38 41L31 28M33 41L-32 28",null,B,6);break;case"sun":case"vp":s(0,0,o==="sun"?12:8,46,o==="sun"?26:30,"#ed9c25",B,3),e(0,0,28,27,"#ffe560",nt,3),o==="sun"&&n("M-16 4Q0 22 16 4M-10-8V-4M9-9V-4",null,B,4);break;case"map":case"journey":n("M-41-23L-14-37L13-25L39-38L42 28L13 36L-13 26L-42 37Z","#fad699",B,4),n("M-14-35L-12 24M13-25L14 34",null,nt,3),n("M-33 11L-27 10M-18 6L-13 1M-6-5L2-8M22-15L35-2M34-15L22-1",null,"#ae4125",5);break;case"hat":case"companion":case"leader":e(0,16,43,14,ke,B,5,-.12),n("M-27 15L-26-14Q-25-26-13-22Q-2-20 8-28Q19-31 22-21L29 8Q7 22-27 15Z","#c18444",B,4),n("M-24 4Q-4 6 25-5",null,B,8);break;case"quill":case"quest":n("M-26 21Q-29-22 37-41L25-10L13-7L22-3Q8 22-26 21Z","#d16c33",B,4),n("M-37 38L17-22",null,B,5);break;case"item":n("M0-39L35-20L32 20L0 40L-35 19L-36-19Z","#c37b3d",B,4),n("M-34-19L0 0L33-20L0-39Z",ke,B,4),n("M0 0V40",null,B,4);break;case"adventure":case"reserve":n("M-30-24Q-36-39-19-39H35L26 25Q23 39 14 39H-37L-31 22H-24L-20-24Z",xe,B,4),n("M22-24H38Q42-42 29-38L24-32ZM-23 22H10L14 38H-28Q-43 38-36 22Z","#deac67"),s(3,-3,5,17,8,nt,nt);break;case"walk":case"boot":case"foot":n("M-27-35L9-31L3 3Q10 11 30 10Q43 11 38 26Q17 39-32 31L-32 7Z","#ae6841",B,5),n("M-31-35L12-32L11-18L-32-21Z","#f6cea6"),n("M-30 21Q14 31 37 20M-5-8H4M-7 2H2",null,B,5);break;case"cart":case"wheel":case"wagon":case"carriage":e(0,0,37,37,"#bb7039",B,5),e(0,0,29,29,xe,B,4);for(let c=0;c<4;c++)i(0,0,1,()=>n("M0-30V30",null,nt,5),c*.785);e(0,0,9,9,ke);break;case"horse":case"ride":n("M9 37L42 23L33 13L41 13L22-19L14-41L4-30L-18-43L-17-22L-40 11Q-44 29-25 30L3 15Z","#ac6941",B,4),n("M-17-25Q0-32 17-20L39-11L27-9L42 7L28 6L34 22L16 31Q23-8-17-25Z",B),e(-11,-6,6,6,xe),e(-12,-5,3,4,B,null),e(-32,13,3,3,B,null);break;case"bird":case"fly":n("M-42-14L-18-9Q-25-29-13-38L-1-14Q4-14 15-32L37-38L24-19L43-23Q38-8 18-1L1 7L-8 24L-28 30L-18 14L-36 11L-24 2L-47-7Z","#b67a45",B,4),e(-8,-6,3,3,xe,null);break;case"boat":case"sail":case"ship":case"raft":n("M-42 10Q-3 24 43 9L26 33H-28Z","#c27837",B,4),n("M0 18V-39L34 2L0 4M-5 3H-31L-5-30Z",xe,B,4);break;default:s(0,0,8,39,18,ke,nt,4),e(0,0,10,10,nt)}}var sn="#b3733b",pn="#743e29",B0="#c3ccd0",na="#386582",Wi="#bb4030",Jl=[];function Is(n,e){if(!Jl[e]){let t=vn(320),i=Qn(t);i.at(160,160,1,()=>z0(i,e)),ta(t,e+12),Jl[e]=t}n.c.save(),n.c.shadowColor="#32171d5c",n.c.shadowOffsetY=4,n.c.shadowOffsetX=3,n.c.shadowBlur=2,n.c.drawImage(Jl[e],-160,-160),n.c.restore()}function z0(n,e){let{line:t,oval:i,at:s,box:r,wash:o,star:a}=n;function c(){switch(e){case 0:t("M0-132L17-99L13 48H-14L-17-102Z",B0,B,5),t("M0-121L0 39L-12 39L-13-97Z","#fffbdf",null),t("M0-90L0 40L8 41L12-88Z","#829299",null),t("M-14-60L-3-73M4-36L13-45M-14 19L0 6M-14 29L-6 21M0-113L0 26",null,B,1.2),r(-10,46,20,69,7,pn,B,4);for(let l=0;l<5;l++)t("M-9 "+(61+l*9)+"l18 -7",null,"#fbcd74",3);t("M-41 35Q-5 45 42 31L51 45Q18 59 0 51Q-18 61-52 49Z",ke,B,4),i(0,45,13,13,na),i(-3,40,4,4,xe,null),i(0,116,15,14,ke,B,4),i(1,116,7,7,na);break;case 1:t("M-92-16L-85 66C-71 106 70 105 85 65L92-16Z",Wi,B,5);for(let l=-3;l<=3;l++){let u=l*26,d=86-l*l*2;t("M"+u+" "+d+"l-13 -64l26 0Z",l%2?"#792223":"#933526",ke,3)}t("M-86 51C-42 89 42 88 86 50L85 66C45 108-56 102-86 65Z",sn),i(0,-10,94,45,sn,B,4),i(0,-20,94,44,xe,B,5),i(0,-19,85,37,null,nt,2);for(let l of[-1,1])s(l*28,-11+9*l,1,()=>{r(-6,-106,12,110,7,sn),i(0,3,13,14,pn),t("M-3-90V-18",null,ke,2)},l*.49);break;case 2:t("M-12 123L-8 19L-15-46L-4-80Q-35-86-21-109Q2-131 32-109Q53-88 18-75L8-38L17-19L6 9L2 119Z",sn,B,5),t("M-5 91L1-11L-8-44L6-82Q36-100 12-106Q-2-108-6-99Q-9-88 10-91",null,pn,4),t("M-12-50L16-56L12-37L-12-34Z",ke),t("M-7-27Q-74-14-39 24L-28-12L-21 20L0-22Z",Wi),i(-1,-30,10,10,"#4aafa4");break;case 3:t("M-9 36Q-21 12-6-29Q-8-70-5-111L1-129L9-122L10-91L6-65Q15-22 4-7L12 40Z",sn,B,4),t("M-3-107L2-112M1-48Q5-16-5 8",null,pn,2),t("M-18 22Q-19 66-57 102L-39 96L-42 108L-16 105L-24 118L2 113L11 123L25 108L44 112L41 100L59 101Q21 67 18 24Z","#dba446",B,4);for(let l=-4;l<5;l++)t("M"+l*3+" 37 q"+l+" 40 "+l*6+" "+(69-2*Math.abs(l)),null,l%2?nt:xe,3);r(-23,25,46,17,5,Wi,B,4),t("M-20 29L21 37M-18 37L20 28",null,B,2);break;case 4:r(-18,-121,36,43,4,sn),t("M-21-90H20L18-39Q24-23 45-15L55 1L53 107Q16 125-51 107L-52-1Q-50-16-27-30Q-14-37-21-90Z","#80c3ad",B,5),r(-27,-100,54,20,7,"#b3dcc4",B,4),t("M-46 6Q0 -3 47 5V102Q5 119-47 101Z","#9f5b25",B,2),r(-49,28,97,53,4,xe),a(0,54,6,24,12,Wi,nt,2),t("M-34 18V-4L-23-15M-9-66L-9-49M-36 39V62",null,"#ffffffaa",8);break;case 5:t("M-85-64Q-10-47 87-82L95 80Q-8 41-87 74Z",xe,B,5);for(let l=-4;l<=4;l++){let u=l*13,d=50+l*l*1.2;t("M"+u+" "+-d+"l7 -6v"+2*d+"l-7 5Z",l%2?pn:Wi)}for(let l of[-83,83])r(l-22,-75,44,150,9,sn,B,5);for(let l=-4;l<=4;l++)r(-98,l*14-6,29,14,2,xe,B,2),l%3&&r(-99,l*14,18,8,0,B),i(78+11*(l%2),l*14,4,4,xe,B,2);break;case 6:i(0,46,110,37,sn,B,5),t("M-77 42Q-65 17-67-42Q-66-84-31-84Q3-82 26-95Q71-95 67-56L75 35Q18 68-77 42Z",sn,B,5),t("M-62-44Q-64-82-29-75Q20-74 45-86Q-12-52-62-44Z","#e5aa66",null),t("M-71 14Q-18 31 70 4L75 33Q-12 65-76 42Z",na),r(17,14,35,31,3,na,ke,6),t("M35 26Q83-18 63-68Q103-54 101-36L94-39Q91-6 51 5Z",Wi),t("M35 25L83-43",null,B,3);break;case 7:t("M-18 120Q-34 51 7-35",null,B,12),t("M-18 120Q-34 51 7-35",null,"#6e8f46",7),t("M-14 71Q10 20 72 49Q46 93-14 71ZM-14 60Q-72 63-90 5Q-27-2-14 60Z","#769c34"),t("M-13 72Q10 57 52 53M-12 61L-70 18",null,B,2),s(5,-43,1,()=>{for(let l=0;l<10;l++)s(0,0,1,()=>{t("M-13-8C-44-76 27-107 18-57L14-9Z",l%2?"#e8dbba":"#fffde3"),t("M-7-17Q-18-46-2-62M1-15L8-45",null,"#9a7c59",1.8)},l*.628);i(0,0,25,23,ke);for(let l=0;l<25;l++)i(Math.cos(l*2.4)*l*.8,Math.sin(l*2.4)*l*.8,2,2,B,null)});break;case 8:t("M-37 109C-45 61 102 65 90-30C78-148-90-107-85-18C-82 57 56 46 58-23C58-97-61-75-57-13C-54 27 25 23 31-12Q29-56-22-26L-33-16",null,B,14),t("M-37 109C-45 61 102 65 90-30C78-148-90-107-85-18C-82 57 56 46 58-23C58-97-61-75-57-13C-54 27 25 23 31-12Q29-56-22-26L-33-16",null,pn,8),s(-14,84,1,()=>{r(-13,-50,26,96,8,sn);for(let l=-4;l<5;l++)t("M-12 "+l*9+"l24 -9",null,B,2);r(-16,-49,32,13,3,ke)},.84);break;case 9:t("M-47 23Q-86 46-76 86Q-57 123 2 120Q84 118 82 70Q82 39 47 26Q77-13 34-32Q-15-49-50-27Q-77-3-47 23Z",sn,B,5),t("M-43 27Q-58-29-24-24Q24-38 44-14Q53-1 39 26C113 128-109 123-43 27Z","#e9b153",nt,2),r(-12,-94,24,120,2,pn),r(-21,-122,42,40,8,sn);for(let l of[-1,1])for(let u=0;u<3;u++)i(l*26,u*13-115,6,5,ke);i(0,33,26,26,pn),i(0,33,20,20,B),r(-32,78,64,10,3,pn);for(let l of[-2,-1,0,1,2])t("M"+l*4+" -112V82",null,xe,1.6);break;case 10:t("M-101-62L-35-89L36-63L99-91L106 66L31 90L-32 61L-102 89Z","#ecc27f",B,5),t("M-35-88L-32 61L31 88L35-64Z","#d1995f",nt,3),t("M-88 57C-79-4-61 50-37-14Q-9-41 14 5T70 26",null,nt,5),t("M-90-15L-75-50L-68-41L-59-55L-46-28M-4 48L14 25L25 52",null,pn,3),t("M46 30L77 1M45 1L79 31",null,Wi,9),a(63,-41,8,21,6,B);break;case 11:for(let l of[-1,1])i(l*85,9,25,16,null,B,11);t("M-87-17L-74 15Q-114 110 2 104Q111 110 75 15L88-17Z",sn,B,6),t("M-75 16Q6 55 76 15M-85 47Q4 86 83 47M-83 58Q4 96 81 58",null,pn,5),i(2,-13,94,37,"#c18445",B,5),i(2,-16,89,26,B),t("M-70-30Q-48-48-9-52L65-95L76-84L3-30Z","#a5794d"),t("M-80-31L58-71Q77-50 48-32Q12-23-80-31Z","#cc965a"),i(-16,-77,23,14,pn);break;default:{let l=["#ee756a","#68afe2","#ffdf6b","#68bd78"],u=l.slice(e-12).concat(l.slice(0,e-12));t("M0-113L76 5L0 116L-76 5Z",u[0],B,6),t("M0-110L-47 15L-73 4Z",u[2]),t("M1-108L46 14L73 4Z",u[3]),t("M-74 4L-45 15L0 113Z",u[1]),t("M45 14L0 115L74 4Z",u[2]),t("M-46 16Q0 24 45 14L0 113Z",u[3]),t("M-39 8L-7-81L-16-11Z",xe,null),t("M0-112L45 14L-45 16Z",null,B,2),a(43,-54,4,26,6,xe,nt,1),a(-57,26,4,17,5,xe,nt,1)}}}let h=[.52,-.13,.3,.5,.22,-.2,-.15,.13,.14,.46,-.17,-.04][e]||0;s(5,4,.94,c,h)}var Et="#bd452e",jl="#497a89",qn="#688042",Tt="#81442d",Dn="#83999d",ia="#75537b",Xi="#3d516b",ra="#c77b3e",V0=[qn,jl,"#5c772b","#437574",Et,jl,"#527c9b",Tt,Dn,Xi,qn,"#a13e38",Et,xe,Et,Et,ia,qn,Dn,Tt,xe,Tt,Tt,Et,Tt,jl,ia,xe,Dn,qn,Xi,ia,...Ar],md={8:"#75838d",12:"#cb582c",19:ra,20:"#d5c5ac",22:"#965530",27:xe,28:"#514845"};function eh({line:n,oval:e}){for(let t of[-34,-14,14,30])n("M"+t+" 10v36h6",null,B,6);n("M-36 17Q-57 9-42-3Q-60-24-35-28Q-32-51-14-37Q4-57 17-38Q40-49 41-25Q60-21 47-4Q54 12 39 13Q37 37 14 25Q-5 38-16 23Q-36 37-36 17Z",xe),n("M22-19Q8-12 0-25Q17-37 33-27Q62-53 60-16Q99 11 58 14Q23 17 22-19Z","#819292");for(let t of[36,53])e(t,-19,10,11,xe),e(t+2,-18,4,6,B,null);e(66,0,4,4,B)}function H0(n,e){let{line:t,oval:i,at:s}=n,r=md[e];if(e===27){t("M-21 56L-11 103L19 108L-23 105L-43 46M-8 63L14 95L38 98L18 90L7 44",ke),t("M-82-7Q-28 16-15 11Q36 18 22-53Q22-92 53-87Q85-84 73-63Q70-50 50-46Q84 86-28 72Q-92 55-82-7Z",xe,B,5),t("M-32 22L-57 24L-40 34L-49 39L-24 43L-30 54Q19 58 23 25Q29 10 10 13Z","#e6d8bb"),t("M67-66L103-45L62-54Z",ke),i(54,-71,9,11,xe),i(57,-70,5,6,B,null);return}let o=e===12,a=e===8,c=e===22,h=e===19,l=e===28;if((o||a)&&(t("M-27 38Q-125 59-95-35L-87-30L-73-59L-69-45Q-42-14-47-1Q-39 14-20 12Z",r),t("M-95-35L-86-31L-74-60L-60-27L-74-29L-72-14L-88-10L-86 0Z",xe)),h?t("M12-65Q-31-74-39-117M-24-87Q-52-80-62-102M0-73L-9-117M41-72Q91-95 72-118M59-83Q78-78 97-102M53-82L51-118",null,B,8):e===20&&t("M9-55Q-51-137-59-51Q-33-89 1-28ZM37-64Q82-135 97-67Q70-100 50-34Z","#cb975f"),c&&i(-23,18,65,59,r,B,4),!l)for(let u of[-50,-29,8,31])t("M"+u+" 32l-4 28 12 43h17l-11-9 0-51Z",u===8||u===-50?r:Tt);if(t("M-63 33C-63-33-17 0-4-21L14-54L55-27Q73 63 14 63L-30 65L-45 77Q-70 66-63 33Z",r,B,4),l){i(-6,50,36,34,"#b49584");for(let u of[-39,40])s(u,57,1,()=>t("M-18 0Q-17-22 7-18L25 1L14 0L17 9L6 6L8 19L-4 12L-9 18Z","#dfa183"));t("M-104 121L-89 95L-45 85L5 90L47 80L93 105L106 121Z","#895235")}else t("M14-15Q73-6 45 40L30 55L24 42L14 46L-2 32Z",c?"#dfb689":xe);if(h)for(let[u,d]of[[-48,22],[-31,27],[-28,10],[-15,19]])i(u,d,4,5,xe,null);e===20&&t("M18 3L34 33L50 3Z",xe),o||a?t("M-8-42Q-27-59-23-100L19-76L51-96L59-59Z",r):l||(i(-7,-58,18,17,r),i(52,-57,17,16,r),i(-6,-58,9,9,Tt,null),i(52,-57,9,8,Tt,null)),t("M-8-13Q-27-62 10-73Q58-84 65-42L96-37Q103-14 63-7Q8 24-8-13Z",r,B,4),(o||a)&&t("M-10-24Q21-38 38-15Q67-27 87-24Q68-3 35 4L22 9L26 2L-2-4Z",xe,null),i(83,-28,22,16,l?"#e6a0a0":xe),i(96,-34,11,10,l?"#b34c4c":B);for(let u of[24,51])i(u,-46,13,15,xe),i(u+5,-42,6,8,B,null);t("M-48 9l-5 10M-39 5l-6 10M-29 2l-5 9M37-9Q53-4 63-15",null,B,2)}function G0(n,e){let{line:t,oval:i,at:s,box:r,star:o}=n;switch(e){case 0:case 7:r(-6,-78,12,155,5,Tt),e===0?t("M-14-77L21-77L58-99L49-26L13-50L-14-48Z",Dn):r(-24,-79,53,35,3,Dn),t("M-7-70H17",null,xe,4);break;case 5:case 11:case 9:case 16:case 18:case 29:case 31:case 14:case 25:case 13:s(4,-6,.68,()=>Is(n,{5:1,11:9,9:3,16:8,18:0,29:7,31:2,14:5,25:4,13:11}[e]),-.41);break;case 6:case 17:case 33:t("M0 86L-4-94C-2-135 45-124 21-90",null,B,10),t("M0 86L-4-94C-2-135 45-124 21-90",null,ra,5);break;case 23:case 4:case 26:t("M0 63L-2-89",null,B,8),e===23?t("M-23-99V-62H23V-100M0-60V-114",null,Et,7):o(0,-78,6,24,14,ke);break;case 32:case 24:t("M-58-30L-10-22L25-43L34 12L2 33L-47 26Z",qn),t("M-58-31L-56-39L-14-30L18-50L24-43L-10-22L0 33",xe),t("M-50-18L-19-13M-48-8L-17-4M-45 4L-20 7",null,B,2);break;case 36:t("M-2 26L-5-41L-37-80L-7-72L-13-93L31-66Q54-79 41-47Q2-5 36 36Z","#474338"),i(31,-65,7,8,ke),t("M40-66L59-54L40-55Z",ke);break;default:t("M-12-21Q4-63 21-16L36 18Q0 48-39 18Z",ra),t("M-24-25L-4-51L12-42L23-51L22-26Z",sa),t("M-20-19L22-22M-29 1H27M-33 10H30M-17-15L-7 25M-3-18L5 24M9-16L20 20",null,B,2)}}var sa="#b6814b",Kl=[];function wr(n,e){if(!Kl[e]){let t=vn(320),i=Qn(t);i.at(160,160,1.14,()=>W0(i,e)),ta(t,100+e),Kl[e]=t}n.c.drawImage(Kl[e],-140,-140,280,280)}function W0(n,e){let{line:t,oval:i,box:s,at:r,star:o}=n;i(0,110,87,11,"#926c443a",null);for(let v=0;v<12;v++){let x=-70+v*12;t("M"+x+" "+(110+v*7%9)+"q3 -3 26 -4",null,"#5e3b287c",1.3)}if(md[e]){H0(n,e);return}let a=V0[e],c=[4,9,16,24,26,34,35].includes(e),h=[2,3,15,23].includes(e),l=h?{2:"#809554",3:"#6da091",15:xe,23:"#de7154"}[e]:["#eab484","#ebac6d","#cb8d5a","#f4c292"][e%4],u=[1,7,13,18,24,30].includes(e),d={4:"#e4ac45",6:sa,9:Dn,14:sa,16:Tt,26:"#deaa53",29:Tt,34:Dn,35:ra,36:"#a8a293"}[e]||"#4a3029",p=[9,13,21,30,34,36].includes(e),g=[1,7,13,24,30].includes(e),_=[5,11,14,23].includes(e),f=[0,3,6,9,10,17,21,25,33,34].includes(e),m=f?4:p?-2:-14;(e===4||e===26)&&(t("M-37-86Q-84-78-67 0L-78 58Q-35 72-24 48L-4-67Z",d),t("M-48-67Q-63-38-53-6T-56 43M-38-47Q-47-27-43 0",null,Tt,2)),e===23&&t("M-22 56Q-99 98-110 41L-119 52L-113 18L-89 42L-103 39Q-88 83-34 44Z",Et),e===2&&(o(-23,-15,21,83,56,"#4d632e"),t("M-60 6Q-100 22-90 52L-98 69L-81 74L-68 48L-76 46L-58 38Z","#42602c"),t("M-90 64L-103 82M-84 64L-94 82M-78 64L-85 82",null,B,3));for(let v of[-1,1]){let x=_?v>0?-.62:.66:u?v*-.14:f?v<0?.5:-.32:v*-.19;r(-12+v*(g?20:14),35,g?1.13:.92,()=>{if(t("M-9-4Q-14 7-9 21L-13 32L-7 60L7 59L5 34L10 21L14-6Z",_&&v<0?Et:e===32?qn:u?Tt:Xi),t("M-10 19L5 22M-11 24L1 25M-8 31L1 33M-5 36L-2 53",null,"#181516",1.6),t("M-12 49L11 47L10 58Q31 64 26 51Q40 55 31 69L-8 70L-9 65Z",h?"#3a4428":"#543325"),t("M-8 64Q17 68 32 62M-6 54L3 56M-7 57L3 59",null,"#dfad65",1.8),e===5||e===14)for(let C=0;C<3;C++)t("M-8 "+(27+C*6)+"l14 4",null,ke,2)},x,_?.98:1.07)}[0,6,10,17,32,33,35,36].includes(e)&&r(m-42,-3,1,()=>{t("M-23-40Q-57-18-36 27L-29 38L-4 40L20-30Z",e===32?qn:Tt),s(-47,-38,47,19,8,Xi),i(-43,-28,8,9,Dn),t("M-44-31Q-34-32-43-25M-37-14L-9-16L-14-2L-34 2ZM-28-36L-28-19",null,B,2.6),t("M-29 12L-6 9M-32 21L-11 18M-24 30L-8 26",null,"#f9be76",1.3)},-.03),r(m,-40,g?1.08:h?.95:.82,()=>{(e===1||e===26||e===18)&&t("M-24 0Q-53 0-68 63L-93 110L-52 99L-3 15Z",Et),c?(t("M-25-5L24 1Q19 28 31 56L56 126Q13 137-72 125Q-42 68-39 15Z",a),t("M-22 55Q-16 83-51 118M-8 79L-19 118M3 65L11 122M16 91L34 119M-63 116Q13 132 48 116",null,B,2),t("M-62 122Q12 138 51 121",null,ke,2),(e===4||e===16||e===26||e===34)&&t("M-25 55L23 55Q27 89 33 104L-7 112L-55 103Z",e===26?ia:xe,B,2)):(t("M-34-2Q-7-14 27-5L40 31L26 48L40 73L3 80L-7 65L-16 82L-60 74L-44 24Z",a),t("M-36 7L-11 19L-3 38L-26 21L-12 42L-43 62L-26 5Z","#3221244d",null),t("M-50 67L-21 72M4 69L27 65M-10 26L-24 46M10 13L21 28",null,B,1.5)),X0(n,e,a),t("M-37-1L-41 4Q-50 3-68 39Q-44 62-20 41L-32 29L-43 30L-23 16",a),t("M-59 27L-47 34L-55 37M-50 31L-46 19M-37 27L-28 39",null,B,2),t("M-37 30L-28 25L-22 29L-16 22L-8 26L-14 39L-29 43Z",l),t("M-25 32L-18 37M-20 30L-14 34",null,B,1.8),t("M24-2L46 20L77 9L78 21L37 37L21 23",a),t("M31 10L40 31M47 19L53 26M67 13L71 23",null,B,1.7);let v=[13,14,16].includes(e)?.63:g?.81:e===0?.89:.95;[2,3,15].includes(e)||r(79,22,v,()=>G0(n,e),e===6?-.11:f?.03:.2,[13,14,16].includes(e)?.81:1.03),t("M70 19Q66 7 76 3L78 8L93 7L95 21L87 26Z",l),t("M81 12L93 12M82 17L93 17",null,B,2)},f?.15:p?.06:-.05,1.03),e===6&&r(84,84,-.65,()=>eh(n),0,.63);let M=h?.72:g?.67:e===35?.72:.62;r(m+(f?7:1),-70,M,()=>{if(e===2&&o(-12,9,19,80,53,"#526228"),e===3&&t("M-51 5L-69-23L-42-16L-24-54L-5-37L17-65L22-30L58-31L41 0Z","#48716a"),c||[5,6,11,32].includes(e))for(let x=0;x<11;x++)i(-18+Math.cos(1+x*.39)*36,5+Math.sin(1+x*.39)*39,15,17,d);e===23&&t("M-42-7Q-68-21-49-55L-26-21L22-17L49-54L42-4Z",xe),g||h?i(-3,1,46,44,l,B,4):t("M-44-6Q-41-46-7-41Q41-41 40-8Q37 3 47 15L39 21Q39 41 18 44Q-25 49-37 20Z",l,B,4),t("M-43 6Q-58-36-20-38L25-35L-9-18L-4-23Q-17-7-28-12L-32 6Z",d),i(-42,13,11,13,l),t("M-47 7L-39 12L-42 16",null,Tt,2);let v=[1,2,7,9,10,17,18,21,26,30,34,36].includes(e);for(let x of[0,28])i(x,0,p?12:13.5,p?13:15,xe),i(x+(e%3===0?-4:4),(v?0:2)+e%3,4.4,6.5,B,null),v&&t("M"+(x-12)+" -17l22 "+(x?"-6":"5"),null,B,3.8),i(x+(e%3===0?-3:5),-1,2,2,xe,null);if((e===32||e===30||e===1)&&t("M-36 1L-13-1M13 0H16M41-1L46 0",null,B,4),t(e%4===1?"M-10-22L8-18M19-15L37-22":"M-11-19Q-4-23 8-18M20-19Q29-26 38-22",null,B,4),e===10&&t("M-34-16Q8-6 42-19L43 10L35 11L35-7L24-9L18-4L17 10L10 11L10-7L0-10L-10-7L-10 13L-34 5Z",B),(e===2||e===3)&&(t("M-27 16Q-2 40 33 21Q6 66-27 16Z",B),t("M-10 25L0 38L4 29L17 37L19 27Z",xe,B,1)),e===21&&t("M-24-17L-11-5Q-16 17 3 14Q24 10 14-11L43-23Z",B),[0,1,6,7,13,17,21,24,25,30,33,36].includes(e)&&(t("M-36 13Q-19 28-3 22Q12 14 20 23L38 19L31 41L22 39L9 53L3 47L-8 54Q-36 49-36 13Z",d),t("M-26 25L-17 39M-18 31L-6 44M-8 35L1 43",null,sa,2)),[5,11,14,23,35].includes(e)?t("M-7 24Q11 29 26 26Q5 49-7 24Z",xe,B,2):e!==2&&e!==3&&(v?t("M1 34Q11 26 26 32M21 34L28 31",null,B,3):e===6||e===15||e===29?i(13,31,6,5,B):t("M-2 26Q12 37 24 28",null,B,3)),(e===21||e===25||e===33)&&t("M13 16Q-13 20-21 13Q-19 35 16 25Q49 29 50 11Q40 23 13 16Z",d),e===32||e===30){for(let x of[0,28])i(x,0,15,16,"#759ea633",B,3);t("M-35 0H-15M14 0H16",null,B,3)}if(p&&t("M-22 12L-14 7M-18 14L-12 11M28 17L38 19M-24-12L-10-11M-11 16L-18 27",null,B,1.6),e===9||e===34?t("M13 8Q58 0 57 39Q48 17 17 21",l):[0,3,6,10,17,33,36].includes(e)?t("M16 1L52 13Q57 25 15 19","#d08459"):i(18,15,12+e%4,8,h?"#5d6237":"#d9865b"),i(-18,15,8,5,"#cd4f3766",null),e===33||e===17||e===0)for(let x of[-27,-19,-12,-5,3,11,19])t("M"+x+" 36q3 2 5 8",null,"#c98d4f",1.6);(e===34||e===35)&&(t("M-28 28Q-55 63-32 73Q-8 64-28 28Z",d),t("M-35 39l14 9l-18 4l16 7l-10 4",null,"#fff0d2",2)),Z0(n,e,a)},(e%8-3)*.038+(f?.11:-.04),M*1.17)}function X0({line:n,oval:e,box:t},i,s){if([1,4,26,30].includes(i)){n("M-33-5L7 9L26-5L26 9L8 23L-28 12Z",xe);for(let r=-21;r<20;r+=7)n("M"+r+" 2l3 13",null,B,1.3);n("M-29 12Q0 45 25 12",null,ke,3),e(3,27,6,7,ke)}else if(i===7||i===13||i===16)n("M-12-3L-18 28L-32 32L-40 73L-7 81L29 70L28 25L18 25L10-4Z",i===7?"#604334":xe),n("M-24 46L14 44L12 60L-21 63Z",null,B,1.5);else if(i===5||i===14){n("M-19-3L9 6L16-4L27 31L18 70L-8 63Z",Et);for(let r=0;r<4;r++)n("M-1 "+(8+r*17)+"l7 -7l9 8l-9 8Z",ke,B,1.4)}else if(i===18)n("M-29 3L9 11L29 1L24 39L4 54L-26 41Z",Dn),n("M-26 19L24 24M3 8L-1 48",null,Et,5);else if(i===10||i===21||i===33||i===0)n("M-39 2L-19-8Q-8 4 28-2L29 8Q11 9-1 25L-14 12L-60 19Z",i===21?Xi:Et),n("M-27 6L-21 17L19 7M-20 2L-5 9",null,xe,1.5),n("M-28 2L20 56",null,Tt,9);else if(i===24||i===9||i===31)n("M-35-9L21-4L39 10L-4 32L-49 18Z",i===9?Et:Tt),n("M-20 7L1 16L22 6M-32 13L1 24L17 14",null,B,2);else{n("M-27-3L5 10L26-4L21 22L5 11L-10 22Z",xe);for(let r=0;r<3;r++)e(1,18+r*10,2.6,2.6,ke);i===32&&n("M-13-5L12 8L22 27L8 32L0 10L-28 5Z",qn),i===35&&n("M-11 1Q-12 30 12 18L21 23L31 10L16 4Z",Et)}n("M-39 43Q-3 52 28 42L31 54Q5 63-42 55Z",Tt),t(-8,46,17,12,1,ke,B,2),n("M-3 51H11",null,B,2)}function Z0({line:n,oval:e,at:t},i,s){if([2,3,23,24].includes(i))return;if(i===33){n("M-66-27L-39-51L-12-47L48-68L31-35L60-32L-14-16L-74-17Z",qn),n("M-47-31Q-11-26 27-47",null,Tt,7),n("M20-45Q26-83 48-90L38-65Z",Et);return}if(i===29){e(-3,-23,72,11,ke),n("M-39-26Q-36-61-5-62Q25-64 31-25Z",ke),n("M-40-26L30-29",null,Tt,7);for(let o=0;o<10;o++)n("M"+(-35+o*7)+" -28l5 -12",null,Tt,1.5);return}if(i===4||i===26||i===1){n("M-40-27L-51-59L-22-43L-6-75L10-47L40-65L32-30Q0-14-40-27Z",ke),e(-7,-38,7,8,Et);return}if(i===5){n("M-53-18Q-58-42-78-32Q-66-83-12-41Q34-96 55-36L31-25Q-19-29-53-18Z",Et),n("M-34-28Q-37-91 14-66Q-4-60-5-26Z",Xi);for(let[o,a]of[[-79,-32],[54,-33],[15,-66]])e(o,a,7,7,ke);return}if(i===15){n("M-68-17Q-50-84 4-76Q53-62 65-24Q13-9-68-17Z",Et,B,5),e(-28,-41,12,10,xe),e(10,-59,8,7,xe),e(39,-35,9,8,xe);return}if(i===34||i===16||i===25){n("M-47 11Q-70-55-16-65Q31-76 46-23Q22-31 10-42Q-25-12-47 11Z",s),n("M-37 31L1 44L42 26Q34 66 5 55L-33 70L-15 49Z",s),n("M-44-5Q-13-24 11-50",null,xe,3);return}if(i===18){n("M-52 2Q-61-63-5-67Q45-60 47-18L-22-15L-19 24L-50 29Z",Dn),n("M-5-68Q-15-91-65-63L-31-68L-42-49Z",Et),n("M-43-12V12M-33-13V10",null,B,4);return}if(i===21){n("M-64-17L-82-52L-46-43Q-18-86 25-47L59-59L42-22Z",Xi),e(-8,-44,10,10,xe),n("M-20-23L3-38M-21-37L4-24",null,xe,4);return}if([7,10,13,30].includes(i)){n("M-49-17Q-46-77 26-52L43-25Q-15-31-49-17Z",s),n("M-46-23Q-17-38 41-31",null,B,6);return}let r=i===9||i===31;t(-6,-26,1,()=>{e(0,0,65,11,s),n(r?"M-42-2L-23-39L24-64L52-57L18-49L28 1Z":"M-43-3L-27-37Q-8-26 19-38L36-2Q-5 6-43-3Z",s),n("M-36-13Q-2-5 31-14",null,B,7),n("M-29-28Q-23-20 4-24",null,xe,2),[0,11,14,17,33,36].includes(i)&&(n("M-25-7Q-62-3-75-52Q-35-48-25-7Z",Et),n("M-19-3L-61-41",null,B,2)),e(-21,-11,5,5,ke)},-.09)}var nh="#b64639",gd="#346279",Us="#894738",Ds="#56844d",_d="#e8bd83";function yd({line:n,box:e},t=!1){e(-32,-67,64,67,2,_d,B),e(21,-67,11,67,1,"#9c7254",null),n(t?"M-42-64L0-123L42-64Z":"M-44-63L-20-91L21-91L44-63Z",nh),n("M-34-59V0H32V-58M-10 0V-18Q0-33 10-18V0",Us);for(let i of[-22,-3,15])e(i,-53,10,16,2,ke);n("M-36-68L37-68M-30-73L30-73M-22-80H22M-9-90H10",null,nt,2)}function th({line:n}){n("M-4 2L-2-50L6 1Z",Us),n("M0-92L21-47L14-49L28-28L17-31L34-8L0-13L-30-8L-19-26L-26-24L-13-50L-18-44Z",Ds,"#223a33",2),n("M0-82L0-9M0-24L16-36M1-38L-9-45M0-51L9-59",null,"#31402d",2)}function ih(n,e,t){let{c:i,at:s,oval:r,line:o,box:a,wash:c,star:h}=n,l=Cr(t+85),u=e===2,d=e===1;if(i.save(),e>3?i.globalAlpha=.37:a(0,0,360,350,0,c(240,84,275,...u?["#548698","#172c53"]:d?["#fff0bc","#9ecaa5"]:["#fff2c7","#7bb7ce"]),null),r(245,101,32,32,u?xe:"#ffcf61",null),u)for(let p=0;p<40;p++)h(l()*360,l()*190,4,l()*4,1,xe,null);for(let p=0;p<9;p++){let g=360*l(),_=40+l()*126;s(g,_,.4+l()*.82,()=>o("M-49 0Q-53-9-23-9Q-9-33 11-12Q39-19 36-5L61 0Z","#fff1cc99","#fff4dc99",1))}for(let p=-1;p<6;p++)s(60*p+10,229,.75+l()*.55,()=>{o("M-84 0L-21-82L0-100L12-86L26-76L89 0Z",u?"#365576":"#729289","#3c5d5d",1.5),o("M-36-64L-21-82L0-100L26-76L17-67L11-76L1-62L-11-73L-24-68L-18-80Z",u?"#babab9":"#ffe7c6",null),o("M-1-64L-16 0H70L26-76L17-67L11-76Z","#0528433b",null)});o("M0 215Q130 166 245 211L360 176V380H0Z",u?"#1d4151":d?"#86a65e":"#9faa63","#37493b",2);for(let p=0;p<26;p++){let g=l()*390-15,_=194+l()*63;s(g,_,.18+l()*.39,()=>{l()<.2?yd(n):th(n)})}o("M0 253Q100 217 201 254Q264 241 360 230V370H0Z",u?"#38533f":d?"#749248":"#b5ba71","#38402e",2),o("M230 221Q14 266 172 268Q337 278 78 364L255 365Q393 266 182 257Q67 254 230 221Z",u?"#91a5a3":"#ffe4ad","#855233",2);for(let p=0;p<190;p++){let g=l()*360,_=245+l()*102;s(g,_,.36+l(),()=>o("M-4-5L0 0L2-6",null,p%2?"#22362377":"#fff2c28a",1.2))}for(let p of[5,355])s(p,290,1.25,()=>th(n));if(e===5){o("M-10 216Q155 200 360 228V373H-10Z",gd);for(let p=0;p<70;p++)s(350*l(),223+l()*118,1,()=>o("M-10 0Q-2 6 24 0",null,xe,2))}if(e===6)for(let p=0;p<14;p++)s(l()<.5?l()*73:288+l()*72,250+l()*104,.8+l(),()=>th(n));if(e===7)for(let p=0;p<40;p++)h(l()*360,l()*360,4,8+l()*16,4,xe,nt,1);i.restore()}function xd(n,e,t){let{at:i,line:s,oval:r,box:o,star:a,c}=n,h=[5,9,10,12,18,23,25,26,31].includes(e);ih(n,h?2:t===2?1:0,e);let l=(f,m,M,v=1,x=!1)=>i(m,M,x?-v:v,()=>wr(n,f),0,v),u=(f,m,M,v=1,x=0)=>i(m,M,v,()=>Is(n,f),x),d=(f,m,M,v)=>c.drawImage(Ps(f),m-v,M-v,v*2,v*2),p=(f,m,M=1,v=!1)=>i(f,m,M,()=>yd(n,v)),g=()=>{s("M0 258Q70 238 116 253Q180 262 256 245L360 240V345H0Z",gd);for(let f=0;f<17;f++)i(45*f%380,256+f*37%79,1,()=>s("M-21 0Q-11 6 22 0",null,"#ffeeca99",2))},_=()=>{for(let f=0;f<3;f++)p(148+f*61,270,f===1?1.48:.98,!0);p(210,303,1.13)};switch([0,22,24].includes(e)&&(s("M55 354Q94 266 145 229Q202 188 256 221L355 356Z","#b39e89",B,4),s("M140 266L165 247L156 280L108 329M181 262L196 247L251 242L271 284L258 266M234 288L261 314M233 296L247 317",null,"#665443",3)),e){case 0:i(184,169,1.24,()=>eh(n)),l(6,89,286,.35);break;case 1:l(11,172,194,.99),l(27,291,252,.48,!0),d("notes",283,125,32);break;case 2:l(17,107,198,.9),i(224,161,1,()=>{for(let f=0;f<4;f++)o(-72+f*38,-7-f*5,44,14+f*10,3,f%2?Us:ke);r(88,0,8,24,"#8ccee5")},-.3);break;case 3:l(5,122,211,.82),l(16,245,207,.8,!0),d("notes",193,104,25);break;case 4:l(31,100,208,.7),u(4,231,203,.78,-.55),a(260,90,5,21,8,ke);break;case 5:l(6,93,219,.64),l(34,278,216,.73,!0),d("fire",183,242,71);break;case 6:g(),p(206,262,1.66),d("wheel",124,205,83),l(13,306,250,.44,!0);break;case 7:d("bird",192,148,80),l(36,92,243,.53),l(28,290,268,.37,!0);break;case 8:p(201,322,1.89,!0),s("M180 151Q184 122 207 142L227 194L239 204H157L172 189Z",ke),r(197,209,8,7,Us),d("notes",285,149,25);break;case 9:case 30:g(),d("boat",212,188,112),l(e===9?35:21,113,253,.56),e===30&&u(4,280,289,.25,-1.6);break;case 10:g(),s("M135 300L167 127H218L244 305Z",xe),s("M165 137H222L229 183H156ZM152 215H231L235 248H146Z",nh),o(161,96,62,40,6,ke),s("M145 95L193 66L242 95Z",Us),s("M207 115L358 83V144Z","#fff4b17f",null);break;case 11:p(114,259,1.1),p(194,263,1.41),p(276,269,1.18),l(25,230,224,.69,!0),l(29,117,252,.54);break;case 12:d("fire",217,219,108),l(24,102,217,.77);break;case 13:for(let f=0;f<9;f++)i(195,187,1,()=>s("M0-176V0",null,xe,2),f*.698);for(let f=0;f<5;f++)a(195,187,9,30+30*f,23+24*f,null,xe,2);s("M160 177L144 152L118 174M162 201L129 197L112 224M214 188L239 160L257 168M220 202L250 200L261 219",null,B,6),r(189,195,40,33,B);for(let f of[178,207])r(f,195,12,14,xe),r(f-3,194,5,7,B);break;case 14:u(4,186,198,.85);for(let f=0;f<13;f++)r(220+f*34%68,195+f*19%92,13,13,"#804581");break;case 15:l(32,91,223,.6),u(6,217,141,.76,.5);break;case 16:l(15,106,204,.78),l(34,275,211,.71,!0),u(11,184,251,.5);break;case 17:l(15,225,191,.91,!0),l(3,77,258,.42);for(let f=0;f<7;f++)a(112+f*32,136+Math.sin(f)*34,4,12,3,ke);break;case 18:s("M95 206L307 65L137 187Z","#fff2ba",ke),a(142,176,6,56,23,ke),l(35,280,235,.58,!0);break;case 19:s("M175 174Q141 98 89 96Q118 155 175 174Q257 168 276 91Q215 98 184 156Q213 86 172 77Z",Ds),s("M184 308Q172 268 137 254C22 194 152 139 182 167C250 138 333 200 222 255Z","#c44153"),s("M118 209Q109 186 143 184M149 239L209 247M158 219L184 226",null,"#f3ab8d",4),l(28,265,269,.39,!0);break;case 20:g(),s("M140 196Q235 114 284 135L251 186L289 215L153 201Z",ke),r(182,188,70,52,"#f2aa2e",B,4,-.19),r(145,182,14,15,xe),r(140,181,6,7,B),s("M123 207Q145 225 157 208M167 153Q192 199 161 225M184 166Q207 172 189 184M195 191Q215 200 204 209",null,B,3);break;case 21:l(22,133,211,.91),u(11,240,241,.64);break;case 22:l(6,166,146,.63);break;case 23:case 33:s("M65 331L104 127L154 84L238 80L303 138L338 331Z","#725851"),s("M113 329L132 157Q165 89 237 127L275 182L291 326Z",B);for(let f=0;f<5;f++)o(137+f*28,128-[0,23,30,25,6][f],24,34,5,_d);l(e===33?18:10,166,238,.66),e===23?d("fire",253,182,38):(r(230,163,19,12,ke),r(230,163,4,11,B));break;case 24:u(7,198,155,.72);for(let f=0;f<6;f++)a(102+f*39,122+56*Math.sin(f*2),4,15,5,ke);break;case 25:_(),l(11,104,238,.61),d("notes",270,114,30);break;case 26:l(10,107,215,.74),s("M197 216L155 155L192 161Q233 91 261 129L284 91L282 181Q344 247 278 315L216 310Q299 263 234 200L209 213Z",Ds),r(210,154,13,14,ke),r(205,153,6,7,B);for(let f=0;f<13;f++)r(158+f*17%100,266+f*7%42,11,7,ke);break;case 27:s("M76 217L171 309L260 241L304 191L125 183Z",Us),r(187,197,115,32,Ds),p(180,202,1.23);for(let f=0;f<6;f++)u(7,110+f*31,196,.27);break;case 28:u(0,198,189,.89),s("M102 248L87 185L138 216L158 168L188 214L225 174L214 248Z",ke),r(161,223,9,10,nh);break;case 29:l(19,125,218,.75),l(33,258,199,.8,!0),d("green",178,101,25);break;case 31:for(let f=0;f<6;f++)o(78+f*18,80+f*20,226-f*36,229-f*32,14,null,Ds,12);l(28,209,241,.67),d("star",119,126,25);break;case 32:l(18,102,201,.75),l(21,279,208,.81,!0),u(0,229,195,.62,-.94),a(201,133,6,28,9,ke);break;case 34:p(236,223,1.5),l(33,124,221,.85);break;case 35:s("M0 233L330 266V350H0Z",xe,null),l(8,240,204,.85,!0),l(8,116,229,.61);for(let f=0;f<100;f++)r(f*103%350,f*73%326,2,2,xe,null);break;case 36:l(26,186,193,1);for(let f of[-1,1])for(let m=0;m<10;m++)r(178+f*(32+86*Math.sin(m*.27)),303-21*m,12,23,Ds,B,2,f*(m%2?.66:-.31))}}var Zi=new Map;globalThis.addEventListener?.("dream-language",()=>Zi.clear());function rn(n,e,t,i,s,r){r==="square"?n.box(t-s,i-s,s*2,s*2,6,xe,B,4):r&&n.oval(t,i,s,s,xe,B,3),n.c.drawImage(Ps(e),t-s,i-s,s*2,s*2)}function vd(n=0){let e="role"+n;if(Zi.has(e))return Zi.get(e);let t=vn(224),i=Qn(t),{c:s,oval:r}=i;return s.save(),s.beginPath(),s.arc(112,112,109,0,Math.PI*2),s.clip(),r(112,112,110,110,i.wash(112,70,145,xe,Ar[n]),null),i.at(119,260,2.33,()=>wr(i,32+n)),s.restore(),r(112,112,107,107,null,B,5),r(112,112,101,101,null,xe,5),ql(s),Zi.set(e,t),t}function Md(n,e,t,i=300){n.text(e,180,t,36,B,i);let s=Math.min(134,e?.length*18+20||0);for(let r of[180-s,180+s])n.star(r,t,4,8,3,nt,null)}function sh(n,e){let t=In(n);if(t!==n&&t.includes(" ")){let a=Math.floor(t.length/2),h=[...t.matchAll(/ /g)].map(l=>l.index).sort((l,u)=>Math.abs(l-a)-Math.abs(u-a))[0];return[t.slice(0,h),t.slice(h+1)]}let i=t.replaceAll("\u3002","").replaceAll(" ","");if(i.length<=e)return[i];let s=Math.ceil(i.length/2),r=i.indexOf("\uFF0C"),o=r>1&&r<=e&&i.length-r<=e+1?r:s;return[i.slice(0,o),i.slice(o).replace(/^，/,"")]}function Q0(n,e){let t=e.kind==="leader",i=t?Ar[e.art]:nt;n.box(11,11,338,478,15,n.wash(150,240,295,"#fffaf0","#f7ecd5","#dac698"),i,4),n.line("M14 71Q166 78 346 70M14 396Q180 391 346 396",null,i,3),Yl(n,e.art);let s=t?["hat"]:e.types;s.forEach((l,u)=>rn(n,l,46+u*54,43,28)),n.text(e.name,185+s.length*24,45,35,t?B:i,288-s.length*55);let r=!t&&[1,3,6,9,12,14,17,21,23,27,29,31].includes(e.art);n.at(180,239,r?-1.23:1.23,()=>wr(n,e.art+(t?32:0)),0,1.23);let o=e.symbols||[];o.forEach((l,u)=>rn(n,l,49+u*63,441,29,"square"));let a=27+o.length*64;n.line("M"+a+" 406l0 65",null,i,2);let c=e.desc||"",h=sh(c,9);h.slice(0,2).forEach((l,u)=>n.text(l,(335+a)/2,h.length>1?424+34*u:440,26,B,327-a))}function q0(n,e){let t=Gi[e.color];n.box(12,12,336,476,14,n.wash(175,245,310,xe,t,["#833f4b","#215a7b","#406a37","#93611e"][Math.floor(e.art/4)]),B,3);let{c:i}=n;i.save(),i.beginPath(),i.roundRect(14,14,332,472,14),i.clip(),n.at(0,39,1,()=>ih(n,4+Math.floor(e.art/4),e.art*7+5),0,1.32),J0(n,e.color),i.restore(),n.box(21,21,318,458,11,null,"#fff2cb9a",2),n.oval(180,242,160,190,n.wash(180,242,169,"#ffefbac9","#fef2bc00"),null),n.at(184,247,1.2,()=>Is(n,e.art)),Yl(n,e.art+27),rn(n,e.color,60,61,39,"round"),rn(n,e.symbol,56,144,31,"square");let s=Math.min(153,Math.max(68,In(e.name).length*(In(e.name)===e.name?19:13)+9));n.box(180-s,414,s*2,52,14,xe,nt,3),n.text(e.name,180,442,34,B,s*2-10)}function bd(n,e){let t=Math.min(24,121/e.length),i=207-e.length*t;n.box(i-6,14,12+e.length*t*2,54,12,xe,B,2),e.forEach((s,r)=>rn(n,s,i+t+r*t*2,41,t))}function Y0(n,e){let t=e.level===1?"#548399":"#6e883f";n.box(12,12,336,476,15,e.level===1?"#bbdce2":"#c3d792",t,4),n.c.save(),n.c.beginPath(),n.c.roundRect(12,12,336,324,13),n.c.clip(),xd(n,e.art,e.level),n.c.restore(),n.box(12,336,336,61,1,xe,t,3),Md(n,e.name,369),bd(n,e.cost);let i=e.needs.length;if(i+e.retire>0){n.box(16,14,53,10+51*i+35*e.retire,9,xe,B,3),e.needs.forEach((s,r)=>rn(n,s,42,45+r*51,24));for(let s=0;s<e.retire;s++)n.text("\xD7",42,40+i*51+s*35,44,nt)}if(n.text(e.level===1?"I":"II",324,315,26,xe),e.improvement){let s=sh(e.improvement,9);s?.slice(0,2).forEach((r,o)=>n.text(r,111,s.length>1?426+o*31:441,24,B,183))}n.star(291,441,8,49,33,ke,B,3),n.text(e.vp+"",291,445,43);for(let s=0;s<e.clovers;s++)rn(n,"clover",233,418+38*s,18,!0)}function $0(n,e){if(n.box(14,14,332,472,13,n.wash(180,240,290,xe,"#edd4a1","#d19869"),nt,3),Md(n,e.name,110),e.cost?.length&&bd(n,e.cost),e.spots)for(let t=0;t<25;t++){let i=73+t%5*53,s=171+Math.floor(t/5)*53;n.box(i-26,s-26,52,52,6,"#6e381627",nt,2),e.spots.includes(t)&&rn(n,"sun",i,s,24)}else e.offsets?(rn(n,"bird",180,219,34),e.offsets.forEach(([t,i],s)=>{n.box(159+t*46,198+i*46,42,42,8,"#784d78"),n.text(String(s+1),180+t*46,222+i*46,35,xe)}),n.text(e.arrow>0?"\u2192":"\u2190",180,351,51,nt),n.text(e.desc,180,406,29,B,285)):(rn(n,{reward:"clover",discount:"gold",transport:"horse",high:"adventure"}[e.goal]||e.goal||"quill",180,206,67),(e.desc&&(In(e.desc)===e.desc?e.desc.match(/.{1,10}/gu):sh(e.desc,12)))?.slice(0,4).forEach((i,s)=>n.text(i,180,300+s*33,25,B,300)));e.vp&&(rn(n,"vp",185,446,39),n.text(String(e.vp),185,448,34));for(let t=0;t<e.clovers;t++)rn(n,"clover",243+50*t,441,24);e.draw&&rn(n,"item",243,445,28),e.letter&&n.text(e.letter,313,450,37,nt)}function rh(n){let e=n||{kind:"back",art:0},t=e.kind==="item"?"i"+e.art:e.kind+(e.id??e.art)+":"+(e.symbols||[]).join()+":"+(e.cost||[]).join();if(Zi.has(t))return Zi.get(t);let i=vn(360,500),s=Qn(i);return s.box(2,2,356,496,22,xe,"#5f3727",4),e.kind==="item"?q0(s,e):e.kind==="leader"||e.kind==="companion"?Q0(s,e):e.kind==="adventure"?Y0(s,e):$0(s,e),ql(s.c),Zi.set(t,i),i}function J0({at:n,oval:e,line:t,star:i,c:s},r){let o={red:"#682a32",green:"#223b22",blue:"#172d42",gold:"#634320"}[r];if(s.globalAlpha=.5,r==="green")for(let a of[-1,1])n(a<0?31:326,451,-a,()=>{for(let c=0;c<4;c++){let h=24+c*11;t("M4 12q"+(c-1)*20+" -135 "+h+" -241q-26 144 3 256",null,o,1.9);for(let l=0;l<6;l++)t("M"+h*.75+" "+(-18-l*37)+"q-15 -3 -28 -27q10 3 28 27",null,o,1.4)}},0,1);else if(r==="blue")for(let a=0;a<14;a++)n(a%2?53:304,64+(a/2|0)*59,.58+a%4*.07,()=>{for(let c=0;c<8;c++)e(Math.cos(c*.785)*18,Math.sin(c*.785)*18,12,5,null,o,1.4,c*.785);e(0,0,6,6,null,o,2)},a*.6);else if(r==="red"){for(let a=0;a<11;a++){let c=a%2?212:16,h=25+(a/2|0)*22;n(c,h,1,()=>t("M0 4q6-8 16-4q22-16 49-6q30-12 70 6q-42-3-67 2q-50 6-68 2M26 1q7-5 17-3",null,o,1.4))}for(let a of[28,104,254,334])n(a,372,1,()=>{t("M-90 0Q-48-29 0-90L27-53L72 0M-9-76L12-58L0-61L11-30L-3-45L2-23",null,o,1.6);for(let c=0;c<9;c++)t("M"+c*3+" "+(-74+c*7)+"l24 28",null,o,1)})}else{for(let a=0;a<19;a++)n(180,252,1,()=>t("M0-154L-8-235L13-244L0-154M5-194L6-236",null,o,1),a*.331);for(let a=0;a<10;a++)i(a%2?53:304,54+(a/2|0)*85,7,21,9,null,o,1.3)}}var Zd=0,Xh=1,Qd=2;var fo=1,qd=2,kn=3,ti=0,Wt=1,Bn=2,ri=0,es=1,Zh=2,Qh=3,qh=4,Yd=5,bi=100,$d=101,Jd=102,jd=103,Kd=104,ep=200,tp=201,np=202,ip=203,wa=204,La=205,sp=206,rp=207,op=208,ap=209,cp=210,lp=211,hp=212,up=213,fp=214,sc=0,rc=1,oc=2,ts=3,ac=4,cc=5,lc=6,hc=7,po=0,dp=1,pp=2,oi=0,mp=1,gp=2,_p=3,yp=4,xp=5,vp=6,Mp=7;var Yh=300,cs=301,ls=302,uc=303,fc=304,mo=306,Ra=1e3,Mi=1001,Pa=1002,gn=1003,bp=1004;var go=1005;var En=1006,dc=1007;var wi=1008;var wn=1009,$h=1010,Jh=1011,nr=1012,pc=1013,Li=1014,zn=1015,ir=1016,mc=1017,gc=1018,sr=1020,jh=35902,Kh=35899,eu=1021,tu=1022,yn=1023,qs=1026,rr=1027,nu=1028,_c=1029,iu=1030,yc=1031;var xc=1033,_o=33776,yo=33777,xo=33778,vo=33779,vc=35840,Mc=35841,bc=35842,Sc=35843,Tc=36196,Ec=37492,Ac=37496,Cc=37808,wc=37809,Lc=37810,Rc=37811,Pc=37812,Ic=37813,Dc=37814,Uc=37815,Nc=37816,Fc=37817,Oc=37818,kc=37819,Bc=37820,zc=37821,Vc=36492,Hc=36494,Gc=36495,Wc=36283,Xc=36284,Zc=36285,Qc=36286;var Or=2300,Ia=2301,Ca=2302,Dh=2400,Uh=2401,Nh=2402;var Sp=3200,Tp=3201;var qc=0,Ep=1,ai="",Ht="srgb",ns="srgb-linear",kr="linear",ht="srgb";var Ji=7680;var Fh=519,Ap=512,Cp=513,wp=514,su=515,Lp=516,Rp=517,Pp=518,Ip=519,Oh=35044;var ru="300 es",Tn=2e3,Br=2001;var ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oh=Math.PI/180,Da=180/Math.PI;function or(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function j0(n,e){return(n%e+e)%e}function ah(n,e,t){return(1-t)*n+t*e}function Lr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Jt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var be=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let c=i[s+0],h=i[s+1],l=i[s+2],u=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||h!==p||l!==g){let f=1-a,m=c*d+h*p+l*g+u*_,M=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let C=Math.sqrt(v),A=Math.atan2(C,m*M);f=Math.sin(f*A)/C,a=Math.sin(a*A)/C}let x=a*M;if(c=c*f+d*x,h=h*f+p*x,l=l*f+g*x,u=u*f+_*x,f===1-a){let C=1/Math.sqrt(c*c+h*h+l*l+u*u);c*=C,h*=C,l*=C,u*=C}}e[t]=c,e[t+1]=h,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],c=i[s+1],h=i[s+2],l=i[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+l*u+c*p-h*d,e[t+1]=c*g+l*d+h*u-a*p,e[t+2]=h*g+l*p+a*d-c*u,e[t+3]=l*g-a*u-c*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(i/2),l=a(s/2),u=a(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*l*u+h*p*g,this._y=h*p*u-d*l*g,this._z=h*l*g+d*p*u,this._w=h*l*u-d*p*g;break;case"YXZ":this._x=d*l*u+h*p*g,this._y=h*p*u-d*l*g,this._z=h*l*g-d*p*u,this._w=h*l*u+d*p*g;break;case"ZXY":this._x=d*l*u-h*p*g,this._y=h*p*u+d*l*g,this._z=h*l*g+d*p*u,this._w=h*l*u-d*p*g;break;case"ZYX":this._x=d*l*u-h*p*g,this._y=h*p*u+d*l*g,this._z=h*l*g-d*p*u,this._w=h*l*u+d*p*g;break;case"YZX":this._x=d*l*u+h*p*g,this._y=h*p*u+d*l*g,this._z=h*l*g-d*p*u,this._w=h*l*u-d*p*g;break;case"XZY":this._x=d*l*u-h*p*g,this._y=h*p*u-d*l*g,this._z=h*l*g+d*p*u,this._w=h*l*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],l=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(l-c)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(l-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+l)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(c+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,l=t._w;return this._x=i*l+o*a+s*h-r*c,this._y=s*l+o*c+r*a-i*h,this._z=r*l+o*h+i*c-s*a,this._w=o*l-i*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+i*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),l=Math.atan2(h,a),u=Math.sin((1-t)*l)/h,d=Math.sin(t*l)/h;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*i),l=2*(a*t-r*s),u=2*(r*i-o*t);return this.x=t+c*h+o*u-a*l,this.y=i+c*l+a*h-r*u,this.z=s+c*u+r*l-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ch.copy(this).projectOnVector(e),this.sub(ch)}reflect(e){return this.sub(ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new z,Sd=new ii,je=class n{constructor(e,t,i,s,r,o,a,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h)}set(e,t,i,s,r,o,a,c,h){let l=this.elements;return l[0]=e,l[1]=s,l[2]=a,l[3]=t,l[4]=r,l[5]=c,l[6]=i,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],h=i[1],l=i[4],u=i[7],d=i[2],p=i[5],g=i[8],_=s[0],f=s[3],m=s[6],M=s[1],v=s[4],x=s[7],C=s[2],A=s[5],w=s[8];return r[0]=o*_+a*M+c*C,r[3]=o*f+a*v+c*A,r[6]=o*m+a*x+c*w,r[1]=h*_+l*M+u*C,r[4]=h*f+l*v+u*A,r[7]=h*m+l*x+u*w,r[2]=d*_+p*M+g*C,r[5]=d*f+p*v+g*A,r[8]=d*m+p*x+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8];return t*o*l-t*a*h-i*r*l+i*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],u=l*o-a*h,d=a*c-l*r,p=h*r-o*c,g=t*u+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*h-l*i)*_,e[2]=(a*i-s*o)*_,e[3]=d*_,e[4]=(l*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(i*c-h*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lh.makeScale(e,t)),this}rotate(e){return this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lh=new je;function ou(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function zr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dp(){let n=zr("canvas");return n.style.display="block",n}var Td={};function Ys(n){n in Td||(Td[n]=!0,console.warn(n))}function Up(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ed=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function K0(){let n={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ht&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ns]:{primaries:e,whitePoint:i,transfer:kr,toXYZ:Ed,fromXYZ:Ad,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:Ed,fromXYZ:Ad,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),n}var ot=K0();function ei(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ns,Ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ns===void 0&&(Ns=zr("canvas")),Ns.width=e.width,Ns.height=e.height;let s=Ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ns}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ei(t[i]/255)*255):t[i]=ei(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},eg=0,$s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(hh(s[o].image)):r.push(hh(s[o]))}else r=hh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ua.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tg=0,uh=new z,Kt=class n extends ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mi,s=Mi,r=En,o=wi,a=yn,c=wn,h=n.DEFAULT_ANISOTROPY,l=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=or(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ra:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ra:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Yh;Kt.DEFAULT_ANISOTROPY=1;var Mt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,h=c[0],l=c[4],u=c[8],d=c[1],p=c[5],g=c[9],_=c[2],f=c[6],m=c[10];if(Math.abs(l-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+f)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(h+1)/2,x=(p+1)/2,C=(m+1)/2,A=(l+d)/4,w=(u+_)/4,U=(g+f)/4;return v>x&&v>C?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=w/i):x>C?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=A/s,r=U/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=w/r,s=U/r),this.set(i,s,r,t),this}let M=Math.sqrt((f-g)*(f-g)+(u-_)*(u-_)+(d-l)*(d-l));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(u-_)/M,this.z=(d-l)/M,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends ni{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new Kt(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Na{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Vr=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Rr),aa.subVectors(this.max,Rr),Fs.subVectors(e.a,Rr),Os.subVectors(e.b,Rr),ks.subVectors(e.c,Rr),pi.subVectors(Os,Fs),mi.subVectors(ks,Os),Qi.subVectors(Fs,ks);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Qi.z,Qi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Qi.z,0,-Qi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Qi.y,Qi.x,0];return!fh(t,Fs,Os,ks,aa)||(t=[1,0,0,0,1,0,0,0,1],!fh(t,Fs,Os,ks,aa))?!1:(ca.crossVectors(pi,mi),t=[ca.x,ca.y,ca.z],fh(t,Fs,Os,ks,aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yn=[new z,new z,new z,new z,new z,new z,new z,new z],Mn=new z,oa=new Si,Fs=new z,Os=new z,ks=new z,pi=new z,mi=new z,Qi=new z,Rr=new z,aa=new z,ca=new z,qi=new z;function fh(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){qi.fromArray(n,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=e.dot(qi),h=t.dot(qi),l=i.dot(qi);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}var ng=new Si,Pr=new z,dh=new z,Js=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ng.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);let t=Pr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Pr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(dh)),this.expandByPoint(Pr.copy(e.center).sub(dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$n=new z,ph=new z,la=new z,gi=new z,mh=new z,ha=new z,gh=new z,Oa=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ph.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),gi.copy(this.origin).sub(ph);let r=e.distanceTo(t)*.5,o=-this.direction.dot(la),a=gi.dot(this.direction),c=-gi.dot(la),h=gi.lengthSq(),l=Math.abs(1-o*o),u,d,p,g;if(l>0)if(u=o*c-a,d=o*a-c,g=r*l,u>=0)if(d>=-g)if(d<=g){let _=1/l;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+h}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+h;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+h;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+h):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+h);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ph).addScaledVector(la,d),p}intersectSphere(e,t){$n.subVectors(e.center,this.origin);let i=$n.dot(this.direction),s=$n.dot($n)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,c,h=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,s=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,s=(e.min.x-d.x)*h),l>=0?(r=(e.min.y-d.y)*l,o=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,o=(e.min.y-d.y)*l),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,i,s,r){mh.subVectors(t,e),ha.subVectors(i,e),gh.crossVectors(mh,ha);let o=this.direction.dot(gh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,e);let c=a*this.direction.dot(ha.crossVectors(gi,ha));if(c<0)return null;let h=a*this.direction.dot(mh.cross(gi));if(h<0||c+h>o)return null;let l=-a*gi.dot(gh);return l<0?null:this.at(l/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class n{constructor(e,t,i,s,r,o,a,c,h,l,u,d,p,g,_,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,c,h,l,u,d,p,g,_,f)}set(e,t,i,s,r,o,a,c,h,l,u,d,p,g,_,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=l,m[10]=u,m[14]=d,m[3]=p,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),h=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*l,p=o*u,g=a*l,_=a*u;t[0]=c*l,t[4]=-c*u,t[8]=h,t[1]=p+g*h,t[5]=d-_*h,t[9]=-a*c,t[2]=_-d*h,t[6]=g+p*h,t[10]=o*c}else if(e.order==="YXZ"){let d=c*l,p=c*u,g=h*l,_=h*u;t[0]=d+_*a,t[4]=g*a-p,t[8]=o*h,t[1]=o*u,t[5]=o*l,t[9]=-a,t[2]=p*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*l,p=c*u,g=h*l,_=h*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*l,t[9]=_-d*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*l,p=o*u,g=a*l,_=a*u;t[0]=c*l,t[4]=g*h-p,t[8]=d*h+_,t[1]=c*u,t[5]=_*h+d,t[9]=p*h-g,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*h,g=a*c,_=a*h;t[0]=c*l,t[4]=_-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*l,t[9]=-a*l,t[2]=-h*l,t[6]=p*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,p=o*h,g=a*c,_=a*h;t[0]=c*l,t[4]=-u,t[8]=h*l,t[1]=d*u+_,t[5]=o*l,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*l,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ig,e,sg)}lookAt(e,t,i){let s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),_i.crossVectors(i,on),_i.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),_i.crossVectors(i,on)),_i.normalize(),ua.crossVectors(on,_i),s[0]=_i.x,s[4]=ua.x,s[8]=on.x,s[1]=_i.y,s[5]=ua.y,s[9]=on.y,s[2]=_i.z,s[6]=ua.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],h=i[12],l=i[1],u=i[5],d=i[9],p=i[13],g=i[2],_=i[6],f=i[10],m=i[14],M=i[3],v=i[7],x=i[11],C=i[15],A=s[0],w=s[4],U=s[8],T=s[12],b=s[1],R=s[5],P=s[9],F=s[13],G=s[2],W=s[6],H=s[10],te=s[14],Q=s[3],_e=s[7],Se=s[11],Ee=s[15];return r[0]=o*A+a*b+c*G+h*Q,r[4]=o*w+a*R+c*W+h*_e,r[8]=o*U+a*P+c*H+h*Se,r[12]=o*T+a*F+c*te+h*Ee,r[1]=l*A+u*b+d*G+p*Q,r[5]=l*w+u*R+d*W+p*_e,r[9]=l*U+u*P+d*H+p*Se,r[13]=l*T+u*F+d*te+p*Ee,r[2]=g*A+_*b+f*G+m*Q,r[6]=g*w+_*R+f*W+m*_e,r[10]=g*U+_*P+f*H+m*Se,r[14]=g*T+_*F+f*te+m*Ee,r[3]=M*A+v*b+x*G+C*Q,r[7]=M*w+v*R+x*W+C*_e,r[11]=M*U+v*P+x*H+C*Se,r[15]=M*T+v*F+x*te+C*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],l=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],f=e[11],m=e[15];return g*(+r*c*u-s*h*u-r*a*d+i*h*d+s*a*p-i*c*p)+_*(+t*c*p-t*h*d+r*o*d-s*o*p+s*h*l-r*c*l)+f*(+t*h*u-t*a*p-r*o*u+i*o*p+r*a*l-i*h*l)+m*(-s*a*l-t*c*u+t*a*d+s*o*u-i*o*d+i*c*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],l=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],f=e[14],m=e[15],M=u*f*h-_*d*h+_*c*p-a*f*p-u*c*m+a*d*m,v=g*d*h-l*f*h-g*c*p+o*f*p+l*c*m-o*d*m,x=l*_*h-g*u*h+g*a*p-o*_*p-l*a*m+o*u*m,C=g*u*c-l*_*c-g*a*d+o*_*d+l*a*f-o*u*f,A=t*M+i*v+s*x+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/A;return e[0]=M*w,e[1]=(_*d*r-u*f*r-_*s*p+i*f*p+u*s*m-i*d*m)*w,e[2]=(a*f*r-_*c*r+_*s*h-i*f*h-a*s*m+i*c*m)*w,e[3]=(u*c*r-a*d*r-u*s*h+i*d*h+a*s*p-i*c*p)*w,e[4]=v*w,e[5]=(l*f*r-g*d*r+g*s*p-t*f*p-l*s*m+t*d*m)*w,e[6]=(g*c*r-o*f*r-g*s*h+t*f*h+o*s*m-t*c*m)*w,e[7]=(o*d*r-l*c*r+l*s*h-t*d*h-o*s*p+t*c*p)*w,e[8]=x*w,e[9]=(g*u*r-l*_*r-g*i*p+t*_*p+l*i*m-t*u*m)*w,e[10]=(o*_*r-g*a*r+g*i*h-t*_*h-o*i*m+t*a*m)*w,e[11]=(l*a*r-o*u*r-l*i*h+t*u*h+o*i*p-t*a*p)*w,e[12]=C*w,e[13]=(l*_*s-g*u*s+g*i*d-t*_*d-l*i*f+t*u*f)*w,e[14]=(g*a*s-o*_*s-g*i*c+t*_*c+o*i*f-t*a*f)*w,e[15]=(o*u*s-l*a*s+l*i*c-t*u*c-o*i*d+t*a*d)*w,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,h=r*o,l=r*a;return this.set(h*o+i,h*a-s*c,h*c+s*a,0,h*a+s*c,l*a+i,l*c-s*o,0,h*c-s*a,l*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,l=o+o,u=a+a,d=r*h,p=r*l,g=r*u,_=o*l,f=o*u,m=a*u,M=c*h,v=c*l,x=c*u,C=i.x,A=i.y,w=i.z;return s[0]=(1-(_+m))*C,s[1]=(p+x)*C,s[2]=(g-v)*C,s[3]=0,s[4]=(p-x)*A,s[5]=(1-(d+m))*A,s[6]=(f+M)*A,s[7]=0,s[8]=(g+v)*w,s[9]=(f-M)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],bn.copy(this);let h=1/r,l=1/o,u=1/a;return bn.elements[0]*=h,bn.elements[1]*=h,bn.elements[2]*=h,bn.elements[4]*=l,bn.elements[5]*=l,bn.elements[6]*=l,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,t.setFromRotationMatrix(bn),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Tn,c=!1){let h=this.elements,l=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),p=(i+s)/(i-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Tn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Br)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Tn,c=!1){let h=this.elements,l=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),p=-(i+s)/(i-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Tn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Br)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=l,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bs=new z,bn=new St,ig=new z(0,0,0),sg=new z(1,1,1),_i=new z,ua=new z,on=new z,Cd=new St,wd=new ii,_n=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],l=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-it(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wd.setFromEuler(this),this.setFromQuaternion(wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rg=0,Ld=new z,zs=new ii,Jn=new St,fa=new z,Ir=new z,og=new z,ag=new ii,Rd=new z(1,0,0),Pd=new z(0,1,0),Id=new z(0,0,1),Dd={type:"added"},cg={type:"removed"},Vs={type:"childadded",child:null},_h={type:"childremoved",child:null},Ot=class n extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new z,t=new _n,i=new ii,s=new z(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new je}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Rd,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Ld.copy(e).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rd,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fa.copy(e):fa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Ir,fa,this.up):Jn.lookAt(fa,Ir,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Jn),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cg),_h.child=e,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,og),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,ag,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){let u=c[h];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),l=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let h in a){let l=a[h];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ot.DEFAULT_UP=new z(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Sn=new z,jn=new z,yh=new z,Kn=new z,Hs=new z,Gs=new z,Ud=new z,xh=new z,vh=new z,Mh=new z,bh=new Mt,Sh=new Mt,Th=new Mt,vi=class n{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Sn.subVectors(e,t),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Sn.subVectors(s,t),jn.subVectors(i,t),yh.subVectors(e,t);let o=Sn.dot(Sn),a=Sn.dot(jn),c=Sn.dot(yh),h=jn.dot(jn),l=jn.dot(yh),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(h*c-a*l)*d,g=(o*l-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,i,s,r,o,a,c){return this.getBarycoord(e,t,i,s,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(e,t,i,s,r,o){return bh.setScalar(0),Sh.setScalar(0),Th.setScalar(0),bh.fromBufferAttribute(e,t),Sh.fromBufferAttribute(e,i),Th.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(bh,r.x),o.addScaledVector(Sh,r.y),o.addScaledVector(Th,r.z),o}static isFrontFacing(e,t,i,s){return Sn.subVectors(i,t),jn.subVectors(e,t),Sn.cross(jn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Sn.cross(jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,i),Gs.subVectors(r,i),xh.subVectors(e,i);let c=Hs.dot(xh),h=Gs.dot(xh);if(c<=0&&h<=0)return t.copy(i);vh.subVectors(e,s);let l=Hs.dot(vh),u=Gs.dot(vh);if(l>=0&&u<=l)return t.copy(s);let d=c*u-l*h;if(d<=0&&c>=0&&l<=0)return o=c/(c-l),t.copy(i).addScaledVector(Hs,o);Mh.subVectors(e,r);let p=Hs.dot(Mh),g=Gs.dot(Mh);if(g>=0&&p<=g)return t.copy(r);let _=p*h-c*g;if(_<=0&&h>=0&&g<=0)return a=h/(h-g),t.copy(i).addScaledVector(Gs,a);let f=l*g-p*u;if(f<=0&&u-l>=0&&p-g>=0)return Ud.subVectors(r,s),a=(u-l)/(u-l+(p-g)),t.copy(s).addScaledVector(Ud,a);let m=1/(f+_+d);return o=_*m,a=d*m,t.copy(i).addScaledVector(Hs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},da={h:0,s:0,l:0};function Eh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ot.workingColorSpace){if(e=j0(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Eh(o,r,e+1/3),this.g=Eh(o,r,e),this.b=Eh(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){let i=Np[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return ot.workingToColorSpace(Ft.copy(this),e),Math.round(it(Ft.r*255,0,255))*65536+Math.round(it(Ft.g*255,0,255))*256+Math.round(it(Ft.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Ft.copy(this),t);let i=Ft.r,s=Ft.g,r=Ft.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,h,l=(a+o)/2;if(a===o)c=0,h=0;else{let u=o-a;switch(h=l<=.5?u/(o+a):u/(2-o-a),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=h,e.l=l,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Ht){ot.workingToColorSpace(Ft.copy(this),e);let t=Ft.r,i=Ft.g,s=Ft.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(da);let i=ah(yi.h,da.h,t),s=ah(yi.s,da.s,t),r=ah(yi.l,da.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new $e;$e.NAMES=Np;var lg=0,Fn=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=or(),this.name="",this.type="Material",this.blending=es,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=La,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ji,this.stencilZFail=Ji,this.stencilZPass=Ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==es&&(i.blending=this.blending),this.side!==ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wa&&(i.blendSrc=this.blendSrc),this.blendDst!==La&&(i.blendDst=this.blendDst),this.blendEquation!==bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ji&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ji&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ji&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},is=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new z,pa=new be,hg=0,cn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oh,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pa.fromBufferAttribute(this,t),pa.applyMatrix3(e),this.setXY(t,pa.x,pa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Lr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Jt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array),s=Jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=Jt(t,this.array),i=Jt(i,this.array),s=Jt(s,this.array),r=Jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oh&&(e.usage=this.usage),e}};var Gr=class extends cn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Wr=class extends cn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Gt=class extends cn{constructor(e,t,i){super(new Float32Array(e),t,i)}},ug=0,mn=new St,Ah=new Ot,Ws=new z,an=new Si,Dr=new Si,Rt=new z,On=class n extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ug++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ou(e)?Wr:Gr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,i){return mn.makeTranslation(e,t,i),this.applyMatrix4(mn),this}scale(e,t,i){return mn.makeScale(e,t,i),this.applyMatrix4(mn),this}lookAt(e){return Ah.lookAt(e),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Js);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Dr.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(an.min,Dr.min),an.expandByPoint(Rt),Rt.addVectors(an.max,Dr.max),an.expandByPoint(Rt)):(an.expandByPoint(Dr.min),an.expandByPoint(Dr.max))}an.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Rt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)Rt.fromBufferAttribute(a,h),c&&(Ws.fromBufferAttribute(e,h),Rt.add(Ws)),s=Math.max(s,i.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new z,c[U]=new z;let h=new z,l=new z,u=new z,d=new be,p=new be,g=new be,_=new z,f=new z;function m(U,T,b){h.fromBufferAttribute(i,U),l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,b),l.sub(h),u.sub(h),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(l).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),f.copy(u).multiplyScalar(p.x).addScaledVector(l,-g.x).multiplyScalar(R),a[U].add(_),a[T].add(_),a[b].add(_),c[U].add(f),c[T].add(f),c[b].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,T=M.length;U<T;++U){let b=M[U],R=b.start,P=b.count;for(let F=R,G=R+P;F<G;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new z,x=new z,C=new z,A=new z;function w(U){C.fromBufferAttribute(s,U),A.copy(C);let T=a[U];v.copy(T),v.sub(C.multiplyScalar(C.dot(T))).normalize(),x.crossVectors(A,T);let R=x.dot(c[U])<0?-1:1;o.setXYZW(U,v.x,v.y,v.z,R)}for(let U=0,T=M.length;U<T;++U){let b=M[U],R=b.start,P=b.count;for(let F=R,G=R+P;F<G;F+=3)w(e.getX(F+0)),w(e.getX(F+1)),w(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,h=new z,l=new z,u=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,f),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,f),a.add(l),c.add(l),h.add(l),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),l.subVectors(o,r),u.subVectors(s,r),l.cross(u),i.setXYZ(d+0,l.x,l.y,l.z),i.setXYZ(d+1,l.x,l.y,l.z),i.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(a,c){let h=a.array,l=a.itemSize,u=a.normalized,d=new h.constructor(c.length*l),p=0,g=0;for(let _=0,f=c.length;_<f;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*l;for(let m=0;m<l;m++)d[g++]=h[p++]}return new cn(d,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,i);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let l=0,u=h.length;l<u;l++){let d=h[l],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],l=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];l.push(p.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let l=s[h];this.setAttribute(h,l.clone(t))}let r=e.morphAttributes;for(let h in r){let l=[],u=r[h];for(let d=0,p=u.length;d<p;d++)l.push(u[d].clone(t));this.morphAttributes[h]=l}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,l=o.length;h<l;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nd=new St,Yi=new Oa,ma=new Js,Fd=new z,ga=new z,_a=new z,ya=new z,Ch=new z,xa=new z,Od=new z,va=new z,It=class extends Ot{constructor(e=new On,t=new is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){xa.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let l=a[c],u=r[c];l!==0&&(Ch.fromBufferAttribute(u,e),o?xa.addScaledVector(Ch,l):xa.addScaledVector(Ch.sub(t),l))}t.add(xa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(r),Yi.copy(e.ray).recast(e.near),!(ma.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(ma,Fd)===null||Yi.origin.distanceToSquared(Fd)>(e.far-e.near)**2))&&(Nd.copy(r).invert(),Yi.copy(e.ray).applyMatrix4(Nd),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yi)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let f=d[g],m=o[f.materialIndex],M=Math.max(f.start,p.start),v=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let x=M,C=v;x<C;x+=3){let A=a.getX(x),w=a.getX(x+1),U=a.getX(x+2);s=Ma(this,m,e,i,h,l,u,A,w,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){let M=a.getX(f),v=a.getX(f+1),x=a.getX(f+2);s=Ma(this,o,e,i,h,l,u,M,v,x),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let f=d[g],m=o[f.materialIndex],M=Math.max(f.start,p.start),v=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let x=M,C=v;x<C;x+=3){let A=x,w=x+1,U=x+2;s=Ma(this,m,e,i,h,l,u,A,w,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){let M=f,v=f+1,x=f+2;s=Ma(this,o,e,i,h,l,u,M,v,x),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function fg(n,e,t,i,s,r,o,a){let c;if(e.side===Wt?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,e.side===ti,a),c===null)return null;va.copy(a),va.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(va);return h<t.near||h>t.far?null:{distance:h,point:va.clone(),object:n}}function Ma(n,e,t,i,s,r,o,a,c,h){n.getVertexPosition(a,ga),n.getVertexPosition(c,_a),n.getVertexPosition(h,ya);let l=fg(n,e,t,i,ga,_a,ya,Od);if(l){let u=new z;vi.getBarycoord(Od,ga,_a,ya,u),s&&(l.uv=vi.getInterpolatedAttribute(s,a,c,h,u,new be)),r&&(l.uv1=vi.getInterpolatedAttribute(r,a,c,h,u,new be)),o&&(l.normal=vi.getInterpolatedAttribute(o,a,c,h,u,new z),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:c,c:h,normal:new z,materialIndex:0};vi.getNormal(ga,_a,ya,d.normal),l.face=d,l.barycoord=u}return l}var Ti=class n extends On{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],l=[],u=[],d=0,p=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Gt(h,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(u,2));function g(_,f,m,M,v,x,C,A,w,U,T){let b=x/w,R=C/U,P=x/2,F=C/2,G=A/2,W=w+1,H=U+1,te=0,Q=0,_e=new z;for(let Se=0;Se<H;Se++){let Ee=Se*R-F;for(let Ve=0;Ve<W;Ve++){let tt=Ve*b-P;_e[_]=tt*M,_e[f]=Ee*v,_e[m]=G,h.push(_e.x,_e.y,_e.z),_e[_]=0,_e[f]=0,_e[m]=A>0?1:-1,l.push(_e.x,_e.y,_e.z),u.push(Ve/w),u.push(1-Se/U),te+=1}}for(let Se=0;Se<U;Se++)for(let Ee=0;Ee<w;Ee++){let Ve=d+Ee+W*Se,tt=d+Ee+W*(Se+1),rt=d+(Ee+1)+W*(Se+1),Je=d+(Ee+1)+W*Se;c.push(Ve,tt,Je),c.push(tt,rt,Je),Q+=6}a.addGroup(p,Q,T),p+=Q,d+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function kt(n){let e={};for(let t=0;t<n.length;t++){let i=hs(n[t]);for(let s in i)e[s]=i[s]}return e}function dg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function au(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Fp={clone:hs,merge:kt},pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,An=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pg,this.fragmentShader=mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=dg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Xr=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new z,kd=new be,Bd=new be,jt=class extends Xr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,kd,Bd),t.subVectors(Bd,kd)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*i/h,s*=o.width/c,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xs=-90,Zs=1,ka=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(Xs,Zs,e,t);s.layers=this.layers,this.add(s);let r=new jt(Xs,Zs,e,t);r.layers=this.layers,this.add(r);let o=new jt(Xs,Zs,e,t);o.layers=this.layers,this.add(o);let a=new jt(Xs,Zs,e,t);a.layers=this.layers,this.add(a);let c=new jt(Xs,Zs,e,t);c.layers=this.layers,this.add(c);let h=new jt(Xs,Zs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,h),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,l),e.setRenderTarget(u,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Zr=class extends Kt{constructor(e=[],t=cs,i,s,r,o,a,c,h,l){super(e,t,i,s,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ba=class extends Nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new An({name:"CubemapFromEquirect",uniforms:hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:ri});r.uniforms.tEquirect.value=t;let o=new It(s,r),a=t.minFilter;return t.minFilter===wi&&(t.minFilter=En),new ka(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},ji=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,i),m=this._getHandJoint(h,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let l=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=l.position.distanceTo(u.position),p=.02,g=.005;h.inputState.pinching&&d>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ji;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Qr=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var wh=new z,_g=new z,yg=new je,Un=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=wh.subVectors(i,t).cross(_g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(wh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||yg.getNormalMatrix(e),s=this.coplanarPoint(wh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},$i=new Js,xg=new be(.5,.5),ba=new z,Ks=class{constructor(e=new Un,t=new Un,i=new Un,s=new Un,r=new Un,o=new Un){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Tn,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],h=r[3],l=r[4],u=r[5],d=r[6],p=r[7],g=r[8],_=r[9],f=r[10],m=r[11],M=r[12],v=r[13],x=r[14],C=r[15];if(s[0].setComponents(h-o,p-l,m-g,C-M).normalize(),s[1].setComponents(h+o,p+l,m+g,C+M).normalize(),s[2].setComponents(h+a,p+u,m+_,C+v).normalize(),s[3].setComponents(h-a,p-u,m-_,C-v).normalize(),i)s[4].setComponents(c,d,f,x).normalize(),s[5].setComponents(h-c,p-d,m-f,C-x).normalize();else if(s[4].setComponents(h-c,p-d,m-f,C-x).normalize(),t===Tn)s[5].setComponents(h+c,p+d,m+f,C+x).normalize();else if(t===Br)s[5].setComponents(c,d,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=xg.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ba.x=s.normal.x>0?e.max.x:e.min.x,ba.y=s.normal.y>0?e.max.y:e.min.y,ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qr=class extends Kt{constructor(e,t,i,s,r,o,a,c,h){super(e,t,i,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yr=class extends Kt{constructor(e,t,i=Li,s,r,o,a=gn,c=gn,h,l=qs,u=1){if(l!==qs&&l!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,l,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$r=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let l=i[s],d=i[s+1]-l,p=(o-l)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new be:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new z,s=[],r=[],o=[],a=new z,c=new St;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let h=Number.MAX_VALUE,l=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);l<=h&&(h=l,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(it(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(it(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},er=class extends ln{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=h-this.aY;c=d*l-p*u+this.aX,h=d*u+p*l+this.aY}return i.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},za=class extends er{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cu(){let n=0,e=0,t=0,i=0;function s(r,o,a,c){n=r,e=a,t=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,l,u){let d=(o-r)/h-(a-r)/(h+l)+(a-o)/l,p=(a-o)/l-(c-o)/(l+u)+(c-a)/u;d*=l,p*=l,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Sa=new z,Lh=new cu,Rh=new cu,Ph=new cu,Va=class extends ln{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new z){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,l;this.closed||a>0?h=s[(a-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),h=Sa);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?l=s[(a+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),Lh.initNonuniformCatmullRom(h.x,u.x,d.x,l.x,g,_,f),Rh.initNonuniformCatmullRom(h.y,u.y,d.y,l.y,g,_,f),Ph.initNonuniformCatmullRom(h.z,u.z,d.z,l.z,g,_,f)}else this.curveType==="catmullrom"&&(Lh.initCatmullRom(h.x,u.x,d.x,l.x,this.tension),Rh.initCatmullRom(h.y,u.y,d.y,l.y,this.tension),Ph.initCatmullRom(h.z,u.z,d.z,l.z,this.tension));return i.set(Lh.calc(c),Rh.calc(c),Ph.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zd(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,c=n*a;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*a+r*n+t}function vg(n,e){let t=1-n;return t*t*e}function Mg(n,e){return 2*(1-n)*n*e}function bg(n,e){return n*n*e}function Nr(n,e,t,i){return vg(n,e)+Mg(n,t)+bg(n,i)}function Sg(n,e){let t=1-n;return t*t*t*e}function Tg(n,e){let t=1-n;return 3*t*t*n*e}function Eg(n,e){return 3*(1-n)*n*n*e}function Ag(n,e){return n*n*n*e}function Fr(n,e,t,i,s){return Sg(n,e)+Tg(n,t)+Eg(n,i)+Ag(n,s)}var Jr=class extends ln{constructor(e=new be,t=new be,i=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fr(e,s.x,r.x,o.x,a.x),Fr(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ha=class extends ln{constructor(e=new z,t=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Fr(e,s.x,r.x,o.x,a.x),Fr(e,s.y,r.y,o.y,a.y),Fr(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jr=class extends ln{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ga=class extends ln{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends ln{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends ln{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y),Nr(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],l=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(zd(a,c.x,h.x,l.x,u.x),zd(a,c.y,h.y,l.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},kh=Object.freeze({__proto__:null,ArcCurve:za,CatmullRomCurve3:Va,CubicBezierCurve:Jr,CubicBezierCurve3:Ha,EllipseCurve:er,LineCurve:jr,LineCurve3:Ga,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:Wa,SplineCurve:eo}),Xa=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let h=0;h<c.length;h++){let l=c[h];i&&i.equals(l)||(t.push(l),i=l)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new kh[s.type]().fromJSON(s))}return this}},to=class extends Xa{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new jr(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Kr(this.currentPoint.clone(),new be(e,t),new be(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Jr(this.currentPoint.clone(),new be(e,t),new be(i,s),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new eo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,c){let h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+h,t+l,i,s,r,o,a,c),this}absellipse(e,t,i,s,r,o,a,c){let h=new er(e,t,i,s,r,o,a,c);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ei=class extends to{constructor(e){super(e),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new to().fromJSON(s))}return this}};function Cg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Op(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,h;if(i&&(r=Ig(n,e,r,t)),n.length>80*t){a=1/0,c=1/0;let l=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let p=n[d],g=n[d+1];p<a&&(a=p),g<c&&(c=g),p>l&&(l=p),g>u&&(u=g)}h=Math.max(l-a,u-c),h=h!==0?32767/h:0}return no(r,o,t,a,c,h,0),o}function Op(n,e,t,i,s){let r;if(s===Gg(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=Vd(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=Vd(o/i|0,n[o],n[o+1],r);return r&&tr(r,r.next)&&(so(r),r=r.next),r}function ss(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(tr(t,t.next)||vt(t.prev,t,t.next)===0)){if(so(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function no(n,e,t,i,s,r,o){if(!n)return;!o&&r&&Og(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,h=n.next;if(r?Lg(n,i,s,r):wg(n)){e.push(c.i,n.i,h.i),so(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=Rg(ss(n),e),no(n,e,t,i,s,r,2)):o===2&&Pg(n,e,t,i,s,r):no(ss(n),e,t,i,s,r,1);break}}}function wg(n){let e=n.prev,t=n,i=n.next;if(vt(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,c=t.y,h=i.y,l=Math.min(s,r,o),u=Math.min(a,c,h),d=Math.max(s,r,o),p=Math.max(a,c,h),g=i.next;for(;g!==e;){if(g.x>=l&&g.x<=d&&g.y>=u&&g.y<=p&&Ur(s,a,r,c,o,h,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lg(n,e,t,i){let s=n.prev,r=n,o=n.next;if(vt(s,r,o)>=0)return!1;let a=s.x,c=r.x,h=o.x,l=s.y,u=r.y,d=o.y,p=Math.min(a,c,h),g=Math.min(l,u,d),_=Math.max(a,c,h),f=Math.max(l,u,d),m=Bh(p,g,e,t,i),M=Bh(_,f,e,t,i),v=n.prevZ,x=n.nextZ;for(;v&&v.z>=m&&x&&x.z<=M;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=f&&v!==s&&v!==o&&Ur(a,l,c,u,h,d,v.x,v.y)&&vt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=f&&x!==s&&x!==o&&Ur(a,l,c,u,h,d,x.x,x.y)&&vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=f&&v!==s&&v!==o&&Ur(a,l,c,u,h,d,v.x,v.y)&&vt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=f&&x!==s&&x!==o&&Ur(a,l,c,u,h,d,x.x,x.y)&&vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Rg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!tr(i,s)&&Bp(i,t,t.next,s)&&io(i,s)&&io(s,i)&&(e.push(i.i,t.i,s.i),so(t),so(t.next),t=n=s),t=t.next}while(t!==n);return ss(t)}function Pg(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zg(o,a)){let c=zp(o,a);o=ss(o,o.next),c=ss(c,c.next),no(o,e,t,i,s,r,0),no(c,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Ig(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,c=r<o-1?e[r+1]*i:n.length,h=Op(n,a,c,i,!1);h===h.next&&(h.steiner=!0),s.push(Bg(h))}s.sort(Dg);for(let r=0;r<s.length;r++)t=Ug(s[r],t);return t}function Dg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Ug(n,e){let t=Ng(n,e);if(!t)return e;let i=zp(t,n);return ss(i,i.next),ss(t,t.next)}function Ng(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(tr(n,t))return t;do{if(tr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,h=o.y,l=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&kp(s<h?i:r,s,c,h,s<h?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);io(t,n)&&(u<l||u===l&&(t.x>o.x||t.x===o.x&&Fg(o,t)))&&(o=t,l=u)}t=t.next}while(t!==a);return o}function Fg(n,e){return vt(n.prev,n,e.prev)<0&&vt(e.next,n,n.next)<0}function Og(n,e,t,i){let s=n;do s.z===0&&(s.z=Bh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,kg(s)}function kg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let h=0;h<t&&(a++,o=o.nextZ,!!o);h++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Bh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Bg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function kp(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ur(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&kp(n,e,t,i,s,r,o,a)}function zg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Vg(n,e)&&(io(n,e)&&io(e,n)&&Hg(n,e)&&(vt(n.prev,n,e.prev)||vt(n,e.prev,e))||tr(n,e)&&vt(n.prev,n,n.next)>0&&vt(e.prev,e,e.next)>0)}function vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function tr(n,e){return n.x===e.x&&n.y===e.y}function Bp(n,e,t,i){let s=Ea(vt(n,e,t)),r=Ea(vt(n,e,i)),o=Ea(vt(t,i,n)),a=Ea(vt(t,i,e));return!!(s!==r&&o!==a||s===0&&Ta(n,t,e)||r===0&&Ta(n,i,e)||o===0&&Ta(t,n,i)||a===0&&Ta(t,e,i))}function Ta(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ea(n){return n>0?1:n<0?-1:0}function Vg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Bp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function io(n,e){return vt(n.prev,n,n.next)<0?vt(n,e,n.next)>=0&&vt(n,n.prev,e)>=0:vt(n,e,n.prev)<0||vt(n,n.next,e)<0}function Hg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function zp(n,e){let t=zh(n.i,n.x,n.y),i=zh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Vd(n,e,t,i){let s=zh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function so(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function zh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gg(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Vh=class{static triangulate(e,t,i=2){return Cg(e,t,i)}},Ki=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Hd(e),Gd(i,e);let o=e.length;t.forEach(Hd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Gd(i,t[c]);let a=Vh.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Hd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Gd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var rs=class n extends On{constructor(e=new Ei([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let h=e[a];o(h)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function o(a){let c=[],h=t.curveSegments!==void 0?t.curveSegments:12,l=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Wg,v,x=!1,C,A,w,U;m&&(v=m.getSpacedPoints(l),x=!0,d=!1,C=m.computeFrenetFrames(l,!1),A=new z,w=new z,U=new z),d||(f=0,p=0,g=0,_=0);let T=a.extractPoints(h),b=T.shape,R=T.holes;if(!Ki.isClockWise(b)){b=b.reverse();for(let se=0,K=R.length;se<K;se++){let j=R[se];Ki.isClockWise(j)&&(R[se]=j.reverse())}}function F(se){let j=10000000000000001e-36,J=se[0];for(let Me=1;Me<=se.length;Me++){let ce=Me%se.length,ye=se[ce],Qe=ye.x-J.x,We=ye.y-J.y,E=Qe*Qe+We*We,y=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(J.x),Math.abs(J.y)),D=j*y*y;if(E<=D){se.splice(ce,1),Me--;continue}J=ye}}F(b),R.forEach(F);let G=R.length,W=b;for(let se=0;se<G;se++){let K=R[se];b=b.concat(K)}function H(se,K,j){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(K,j)}let te=b.length;function Q(se,K,j){let J,Me,ce,ye=se.x-K.x,Qe=se.y-K.y,We=j.x-se.x,E=j.y-se.y,y=ye*ye+Qe*Qe,D=ye*E-Qe*We;if(Math.abs(D)>Number.EPSILON){let N=Math.sqrt(y),q=Math.sqrt(We*We+E*E),V=K.x-Qe/N,re=K.y+ye/N,$=j.x-E/q,oe=j.y+We/q,de=(($-V)*E-(oe-re)*We)/(ye*E-Qe*We);J=V+ye*de-se.x,Me=re+Qe*de-se.y;let ne=J*J+Me*Me;if(ne<=2)return new be(J,Me);ce=Math.sqrt(ne/2)}else{let N=!1;ye>Number.EPSILON?We>Number.EPSILON&&(N=!0):ye<-Number.EPSILON?We<-Number.EPSILON&&(N=!0):Math.sign(Qe)===Math.sign(E)&&(N=!0),N?(J=-Qe,Me=ye,ce=Math.sqrt(y)):(J=ye,Me=Qe,ce=Math.sqrt(y/2))}return new be(J/ce,Me/ce)}let _e=[];for(let se=0,K=W.length,j=K-1,J=se+1;se<K;se++,j++,J++)j===K&&(j=0),J===K&&(J=0),_e[se]=Q(W[se],W[j],W[J]);let Se=[],Ee,Ve=_e.concat();for(let se=0,K=G;se<K;se++){let j=R[se];Ee=[];for(let J=0,Me=j.length,ce=Me-1,ye=J+1;J<Me;J++,ce++,ye++)ce===Me&&(ce=0),ye===Me&&(ye=0),Ee[J]=Q(j[J],j[ce],j[ye]);Se.push(Ee),Ve=Ve.concat(Ee)}let tt;if(f===0)tt=Ki.triangulateShape(W,R);else{let se=[],K=[];for(let j=0;j<f;j++){let J=j/f,Me=p*Math.cos(J*Math.PI/2),ce=g*Math.sin(J*Math.PI/2)+_;for(let ye=0,Qe=W.length;ye<Qe;ye++){let We=H(W[ye],_e[ye],ce);Pe(We.x,We.y,-Me),J===0&&se.push(We)}for(let ye=0,Qe=G;ye<Qe;ye++){let We=R[ye];Ee=Se[ye];let E=[];for(let y=0,D=We.length;y<D;y++){let N=H(We[y],Ee[y],ce);Pe(N.x,N.y,-Me),J===0&&E.push(N)}J===0&&K.push(E)}}tt=Ki.triangulateShape(se,K)}let rt=tt.length,Je=g+_;for(let se=0;se<te;se++){let K=d?H(b[se],Ve[se],Je):b[se];x?(w.copy(C.normals[0]).multiplyScalar(K.x),A.copy(C.binormals[0]).multiplyScalar(K.y),U.copy(v[0]).add(w).add(A),Pe(U.x,U.y,U.z)):Pe(K.x,K.y,0)}for(let se=1;se<=l;se++)for(let K=0;K<te;K++){let j=d?H(b[K],Ve[K],Je):b[K];x?(w.copy(C.normals[se]).multiplyScalar(j.x),A.copy(C.binormals[se]).multiplyScalar(j.y),U.copy(v[se]).add(w).add(A),Pe(U.x,U.y,U.z)):Pe(j.x,j.y,u/l*se)}for(let se=f-1;se>=0;se--){let K=se/f,j=p*Math.cos(K*Math.PI/2),J=g*Math.sin(K*Math.PI/2)+_;for(let Me=0,ce=W.length;Me<ce;Me++){let ye=H(W[Me],_e[Me],J);Pe(ye.x,ye.y,u+j)}for(let Me=0,ce=R.length;Me<ce;Me++){let ye=R[Me];Ee=Se[Me];for(let Qe=0,We=ye.length;Qe<We;Qe++){let E=H(ye[Qe],Ee[Qe],J);x?Pe(E.x,E.y+v[l-1].y,v[l-1].x+j):Pe(E.x,E.y,u+j)}}}Y(),ie();function Y(){let se=s.length/3;if(d){let K=0,j=te*K;for(let J=0;J<rt;J++){let Me=tt[J];Le(Me[2]+j,Me[1]+j,Me[0]+j)}K=l+f*2,j=te*K;for(let J=0;J<rt;J++){let Me=tt[J];Le(Me[0]+j,Me[1]+j,Me[2]+j)}}else{for(let K=0;K<rt;K++){let j=tt[K];Le(j[2],j[1],j[0])}for(let K=0;K<rt;K++){let j=tt[K];Le(j[0]+te*l,j[1]+te*l,j[2]+te*l)}}i.addGroup(se,s.length/3-se,0)}function ie(){let se=s.length/3,K=0;we(W,K),K+=W.length;for(let j=0,J=R.length;j<J;j++){let Me=R[j];we(Me,K),K+=Me.length}i.addGroup(se,s.length/3-se,1)}function we(se,K){let j=se.length;for(;--j>=0;){let J=j,Me=j-1;Me<0&&(Me=se.length-1);for(let ce=0,ye=l+f*2;ce<ye;ce++){let Qe=te*ce,We=te*(ce+1),E=K+J+Qe,y=K+Me+Qe,D=K+Me+We,N=K+J+We;qe(E,y,D,N)}}}function Pe(se,K,j){c.push(se),c.push(K),c.push(j)}function Le(se,K,j){ut(se),ut(K),ut(j);let J=s.length/3,Me=M.generateTopUV(i,s,J-3,J-2,J-1);L(Me[0]),L(Me[1]),L(Me[2])}function qe(se,K,j,J){ut(se),ut(K),ut(J),ut(K),ut(j),ut(J);let Me=s.length/3,ce=M.generateSideWallUV(i,s,Me-6,Me-3,Me-2,Me-1);L(ce[0]),L(ce[1]),L(ce[3]),L(ce[1]),L(ce[2]),L(ce[3])}function ut(se){s.push(c[se*3+0]),s.push(c[se*3+1]),s.push(c[se*3+2])}function L(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Xg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new kh[s.type]().fromJSON(s)),new n(i,e.options)}},Wg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],h=e[s*3],l=e[s*3+1];return[new be(r,o),new be(a,c),new be(h,l)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],h=e[i*3],l=e[i*3+1],u=e[i*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(a-l)<Math.abs(o-h)?[new be(o,1-c),new be(h,1-u),new be(d,1-g),new be(_,1-m)]:[new be(a,1-c),new be(l,1-u),new be(p,1-g),new be(f,1-m)]}};function Xg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var si=class n extends On{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(s),h=a+1,l=c+1,u=e/a,d=t/c,p=[],g=[],_=[],f=[];for(let m=0;m<l;m++){let M=m*d-o;for(let v=0;v<h;v++){let x=v*u-r;g.push(x,-M,0),_.push(0,0,1),f.push(v/a),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let v=M+h*m,x=M+h*(m+1),C=M+1+h*(m+1),A=M+1+h*m;p.push(v,x,A),p.push(x,C,A)}this.setIndex(p),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ro=class n extends On{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),h=0,l=[],u=new z,d=new z,p=[],g=[],_=[],f=[];for(let m=0;m<=i;m++){let M=[],v=m/i,x=0;m===0&&o===0?x=.5/t:m===i&&c===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){let A=C/t;u.x=-e*Math.cos(s+A*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(s+A*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),f.push(A+x,1-v),M.push(h++)}l.push(M)}for(let m=0;m<i;m++)for(let M=0;M<t;M++){let v=l[m][M+1],x=l[m][M],C=l[m+1][M],A=l[m+1][M+1];(m!==0||o>0)&&p.push(v,x,A),(m!==i-1||c<Math.PI)&&p.push(x,C,A)}this.setIndex(p),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var oo=class extends Fn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new $e(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};var ao=class extends Fn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new $e(16777215),this.specular=new $e(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Cn=class extends Fn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qc,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=po,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Za=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Aa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var os=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},qa=class extends os{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:r=e,a=2*t-i;break;case Nh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Uh:o=e,c=2*i-t;break;case Nh:o=1,c=i+s[1]-s[0];break;default:o=e-1,c=t}let h=(i-t)*.5,l=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-i),this._offsetPrev=r*l,this._offsetNext=o*l}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),_=g*g,f=_*g,m=-d*f+2*d*_-d*g,M=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-p)*f+(1.5+p)*_+.5*g,x=p*f-p*_;for(let C=0;C!==a;++C)r[C]=m*o[l+C]+M*o[h+C]+v*o[c+C]+x*o[u+C];return r}},Ya=class extends os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,l=(i-t)/(s-t),u=1-l;for(let d=0;d!==a;++d)r[d]=o[h+d]*u+o[c+d]*l;return r}},$a=class extends os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Aa(t,this.TimeBufferType),this.values=Aa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Aa(e.times,Array),values:Aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Or:t=this.InterpolantFactoryMethodDiscrete;break;case Ia:t=this.InterpolantFactoryMethodLinear;break;case Ca:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return Ia;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Zg(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ca,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],l=e[a+1];if(h!==l&&(a!==1||h!==e[0]))if(s)c=!0;else{let u=a*i,d=u-i,p=u+i;for(let g=0;g!==i;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,h=0;h!==i;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Ia;var Ai=class extends hn{constructor(e,t,i){super(e,t,i)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Or;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends hn{constructor(e,t,i,s){super(e,t,i,s)}};Ja.prototype.ValueTypeName="color";var ja=class extends hn{constructor(e,t,i,s){super(e,t,i,s)}};ja.prototype.ValueTypeName="number";var Ka=class extends os{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(s-t),h=e*a;for(let l=h+a;h!==l;h+=4)ii.slerpFlat(r,0,o,h-a,o,h,c);return r}},co=class extends hn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends hn{constructor(e,t,i){super(e,t,i)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Or;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends hn{constructor(e,t,i,s){super(e,t,i,s)}};ec.prototype.ValueTypeName="vector";var tc=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(l){a++,r===!1&&s.onStart!==void 0&&s.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,s.onProgress!==void 0&&s.onProgress(l,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,u){return h.push(l,u),this},this.removeHandler=function(l){let u=h.indexOf(l);return u!==-1&&h.splice(u,2),this},this.getHandler=function(l){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],g=h[u+1];if(p.global&&(p.lastIndex=0),p.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vp=new tc,nc=class{constructor(e){this.manager=e!==void 0?e:Vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var lo=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ho=class extends lo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ih=new St,Wd=new z,Xd=new z,Hh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wd),Xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xd),t.updateMatrixWorld(),Ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ih,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var as=class extends Xr{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Gh=class extends Hh{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uo=class extends lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Gh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ic=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var lu="\\[\\]\\.:\\/",Qg=new RegExp("["+lu+"]","g"),hu="[^"+lu+"]",qg="[^"+lu.replace("\\.","")+"]",Yg=/((?:WC+[\/:])*)/.source.replace("WC",hu),$g=/(WCOD+)?/.source.replace("WCOD",qg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),Kg=new RegExp("^"+Yg+$g+Jg+jg+"$"),e1=["material","materials","bones","map"],Wh=class{constructor(e,t,i){let s=i||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(e){let t=Kg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);e1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let l=0;l<e.length;l++)if(e[l].name===h){h=l;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Wh;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B2=new Float32Array(1);function uu(n,e,t,i){let s=t1(i);switch(t){case eu:return n*e;case nu:return n*e/s.components*s.byteLength;case _c:return n*e/s.components*s.byteLength;case iu:return n*e*2/s.components*s.byteLength;case yc:return n*e*2/s.components*s.byteLength;case tu:return n*e*3/s.components*s.byteLength;case yn:return n*e*4/s.components*s.byteLength;case xc:return n*e*4/s.components*s.byteLength;case _o:case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xo:case vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mc:case Sc:return Math.max(n,16)*Math.max(e,8)/4;case vc:case bc:return Math.max(n,8)*Math.max(e,8)/2;case Tc:case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vc:case Hc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Zc:case Qc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t1(n){switch(n){case wn:case $h:return{byteLength:1,components:1};case nr:case Jh:case ir:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Li:case pc:case zn:return{byteLength:4,components:1};case jh:case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function um(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function i1(n){let e=new WeakMap;function t(a,c){let h=a.array,l=a.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,l),a.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,h){let l=c.array,u=c.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,l);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];n.bufferSubData(h,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=e.get(a);(!l||l.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var s1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r1=`#ifdef USE_ALPHAHASH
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
#endif`,o1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h1=`#ifdef USE_AOMAP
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
#endif`,u1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f1=`#ifdef USE_BATCHING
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
#endif`,d1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_1=`#ifdef USE_IRIDESCENCE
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
#endif`,y1=`#ifdef USE_BUMPMAP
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
#endif`,x1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,T1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,E1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,A1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,C1=`#define PI 3.141592653589793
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
} // validated`,w1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L1=`vec3 transformedNormal = objectNormal;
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
#endif`,R1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U1="gl_FragColor = linearToOutputTexel( gl_FragColor );",N1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,k1=`#ifdef USE_ENVMAP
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
#endif`,B1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,V1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X1=`#ifdef USE_GRADIENTMAP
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
}`,Z1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y1=`uniform bool receiveShadow;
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
#endif`,$1=`#ifdef USE_ENVMAP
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
#endif`,J1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t_=`PhysicalMaterial material;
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
#endif`,n_=`struct PhysicalMaterial {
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
}`,i_=`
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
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
#endif`,r_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d_=`#if defined( USE_POINTS_UV )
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
#endif`,p_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,__=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,y_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`#ifdef USE_MORPHTARGETS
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
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A_=`#ifdef USE_NORMALMAP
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
#endif`,C_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,U_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H_=`float getShadowMask() {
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
}`,G_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W_=`#ifdef USE_SKINNING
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
#endif`,X_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Z_=`#ifdef USE_SKINNING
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
#endif`,Q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sy=`uniform sampler2D t2D;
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`#include <common>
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
}`,hy=`#if DEPTH_PACKING == 3200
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
}`,uy=`#define DISTANCE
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
}`,fy=`#define DISTANCE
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`uniform float scale;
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
}`,gy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,yy=`uniform vec3 diffuse;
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
}`,xy=`#define LAMBERT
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
}`,vy=`#define LAMBERT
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
}`,My=`#define MATCAP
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
}`,by=`#define MATCAP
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
}`,Sy=`#define NORMAL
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
}`,Ty=`#define NORMAL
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
}`,Ey=`#define PHONG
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
}`,Ay=`#define PHONG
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
}`,Cy=`#define STANDARD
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
}`,wy=`#define STANDARD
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
}`,Ly=`#define TOON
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
}`,Ry=`#define TOON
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
}`,Py=`uniform float size;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Uy=`uniform vec3 color;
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
}`,Ny=`uniform float rotation;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:s1,alphahash_pars_fragment:r1,alphamap_fragment:o1,alphamap_pars_fragment:a1,alphatest_fragment:c1,alphatest_pars_fragment:l1,aomap_fragment:h1,aomap_pars_fragment:u1,batching_pars_vertex:f1,batching_vertex:d1,begin_vertex:p1,beginnormal_vertex:m1,bsdfs:g1,iridescence_fragment:_1,bumpmap_pars_fragment:y1,clipping_planes_fragment:x1,clipping_planes_pars_fragment:v1,clipping_planes_pars_vertex:M1,clipping_planes_vertex:b1,color_fragment:S1,color_pars_fragment:T1,color_pars_vertex:E1,color_vertex:A1,common:C1,cube_uv_reflection_fragment:w1,defaultnormal_vertex:L1,displacementmap_pars_vertex:R1,displacementmap_vertex:P1,emissivemap_fragment:I1,emissivemap_pars_fragment:D1,colorspace_fragment:U1,colorspace_pars_fragment:N1,envmap_fragment:F1,envmap_common_pars_fragment:O1,envmap_pars_fragment:k1,envmap_pars_vertex:B1,envmap_physical_pars_fragment:$1,envmap_vertex:z1,fog_vertex:V1,fog_pars_vertex:H1,fog_fragment:G1,fog_pars_fragment:W1,gradientmap_pars_fragment:X1,lightmap_pars_fragment:Z1,lights_lambert_fragment:Q1,lights_lambert_pars_fragment:q1,lights_pars_begin:Y1,lights_toon_fragment:J1,lights_toon_pars_fragment:j1,lights_phong_fragment:K1,lights_phong_pars_fragment:e_,lights_physical_fragment:t_,lights_physical_pars_fragment:n_,lights_fragment_begin:i_,lights_fragment_maps:s_,lights_fragment_end:r_,logdepthbuf_fragment:o_,logdepthbuf_pars_fragment:a_,logdepthbuf_pars_vertex:c_,logdepthbuf_vertex:l_,map_fragment:h_,map_pars_fragment:u_,map_particle_fragment:f_,map_particle_pars_fragment:d_,metalnessmap_fragment:p_,metalnessmap_pars_fragment:m_,morphinstance_vertex:g_,morphcolor_vertex:__,morphnormal_vertex:y_,morphtarget_pars_vertex:x_,morphtarget_vertex:v_,normal_fragment_begin:M_,normal_fragment_maps:b_,normal_pars_fragment:S_,normal_pars_vertex:T_,normal_vertex:E_,normalmap_pars_fragment:A_,clearcoat_normal_fragment_begin:C_,clearcoat_normal_fragment_maps:w_,clearcoat_pars_fragment:L_,iridescence_pars_fragment:R_,opaque_fragment:P_,packing:I_,premultiplied_alpha_fragment:D_,project_vertex:U_,dithering_fragment:N_,dithering_pars_fragment:F_,roughnessmap_fragment:O_,roughnessmap_pars_fragment:k_,shadowmap_pars_fragment:B_,shadowmap_pars_vertex:z_,shadowmap_vertex:V_,shadowmask_pars_fragment:H_,skinbase_vertex:G_,skinning_pars_vertex:W_,skinning_vertex:X_,skinnormal_vertex:Z_,specularmap_fragment:Q_,specularmap_pars_fragment:q_,tonemapping_fragment:Y_,tonemapping_pars_fragment:$_,transmission_fragment:J_,transmission_pars_fragment:j_,uv_pars_fragment:K_,uv_pars_vertex:ey,uv_vertex:ty,worldpos_vertex:ny,background_vert:iy,background_frag:sy,backgroundCube_vert:ry,backgroundCube_frag:oy,cube_vert:ay,cube_frag:cy,depth_vert:ly,depth_frag:hy,distanceRGBA_vert:uy,distanceRGBA_frag:fy,equirect_vert:dy,equirect_frag:py,linedashed_vert:my,linedashed_frag:gy,meshbasic_vert:_y,meshbasic_frag:yy,meshlambert_vert:xy,meshlambert_frag:vy,meshmatcap_vert:My,meshmatcap_frag:by,meshnormal_vert:Sy,meshnormal_frag:Ty,meshphong_vert:Ey,meshphong_frag:Ay,meshphysical_vert:Cy,meshphysical_frag:wy,meshtoon_vert:Ly,meshtoon_frag:Ry,points_vert:Py,points_frag:Iy,shadow_vert:Dy,shadow_frag:Uy,sprite_vert:Ny,sprite_frag:Fy},Te={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Vn={basic:{uniforms:kt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:kt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:kt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:kt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:kt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:kt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:kt([Te.points,Te.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:kt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:kt([Te.common,Te.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:kt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:kt([Te.sprite,Te.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:kt([Te.common,Te.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:kt([Te.lights,Te.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Vn.physical={uniforms:kt([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Yc={r:0,b:0,g:0},us=new _n,Oy=new St;function ky(n,e,t,i,s,r,o){let a=new $e(0),c=r===!0?0:1,h,l,u=null,d=0,p=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1,C=g(v);C===null?m(a,c):C&&C.isColor&&(m(C,1),x=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(v,x){let C=g(x);C&&(C.isCubeTexture||C.mapping===mo)?(l===void 0&&(l=new It(new Ti(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:hs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,w,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),us.copy(x.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),l.material.uniforms.envMap.value=C,l.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(us)),l.material.toneMapped=ot.getTransfer(C.colorSpace)!==ht,(u!==C||d!==C.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new It(new si(2,2),new An({name:"BackgroundMaterial",uniforms:hs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=ot.getTransfer(C.colorSpace)!==ht,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function m(v,x){v.getRGB(Yc,au(n)),i.buffers.color.setClear(Yc.r,Yc.g,Yc.b,x,o)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,x=1){a.set(v),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:_,addToRenderList:f,dispose:M}}function By(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(b,R,P,F,G){let W=!1,H=u(F,P,R);r!==H&&(r=H,h(r.object)),W=p(b,F,P,G),W&&g(b,F,P,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,x(b,R,P,F),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return n.createVertexArray()}function h(b){return n.bindVertexArray(b)}function l(b){return n.deleteVertexArray(b)}function u(b,R,P){let F=P.wireframe===!0,G=i[b.id];G===void 0&&(G={},i[b.id]=G);let W=G[R.id];W===void 0&&(W={},G[R.id]=W);let H=W[F];return H===void 0&&(H=d(c()),W[F]=H),H}function d(b){let R=[],P=[],F=[];for(let G=0;G<t;G++)R[G]=0,P[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:F,object:b,attributes:{},index:null}}function p(b,R,P,F){let G=r.attributes,W=R.attributes,H=0,te=P.getAttributes();for(let Q in te)if(te[Q].location>=0){let Se=G[Q],Ee=W[Q];if(Ee===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(Ee=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(Ee=b.instanceColor)),Se===void 0||Se.attribute!==Ee||Ee&&Se.data!==Ee.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function g(b,R,P,F){let G={},W=R.attributes,H=0,te=P.getAttributes();for(let Q in te)if(te[Q].location>=0){let Se=W[Q];Se===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(Se=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(Se=b.instanceColor));let Ee={};Ee.attribute=Se,Se&&Se.data&&(Ee.data=Se.data),G[Q]=Ee,H++}r.attributes=G,r.attributesNum=H,r.index=F}function _(){let b=r.newAttributes;for(let R=0,P=b.length;R<P;R++)b[R]=0}function f(b){m(b,0)}function m(b,R){let P=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;P[b]=1,F[b]===0&&(n.enableVertexAttribArray(b),F[b]=1),G[b]!==R&&(n.vertexAttribDivisor(b,R),G[b]=R)}function M(){let b=r.newAttributes,R=r.enabledAttributes;for(let P=0,F=R.length;P<F;P++)R[P]!==b[P]&&(n.disableVertexAttribArray(P),R[P]=0)}function v(b,R,P,F,G,W,H){H===!0?n.vertexAttribIPointer(b,R,P,G,W):n.vertexAttribPointer(b,R,P,F,G,W)}function x(b,R,P,F){_();let G=F.attributes,W=P.getAttributes(),H=R.defaultAttributeValues;for(let te in W){let Q=W[te];if(Q.location>=0){let _e=G[te];if(_e===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor)),_e!==void 0){let Se=_e.normalized,Ee=_e.itemSize,Ve=e.get(_e);if(Ve===void 0)continue;let tt=Ve.buffer,rt=Ve.type,Je=Ve.bytesPerElement,Y=rt===n.INT||rt===n.UNSIGNED_INT||_e.gpuType===pc;if(_e.isInterleavedBufferAttribute){let ie=_e.data,we=ie.stride,Pe=_e.offset;if(ie.isInstancedInterleavedBuffer){for(let Le=0;Le<Q.locationSize;Le++)m(Q.location+Le,ie.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Le=0;Le<Q.locationSize;Le++)f(Q.location+Le);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Le=0;Le<Q.locationSize;Le++)v(Q.location+Le,Ee/Q.locationSize,rt,Se,we*Je,(Pe+Ee/Q.locationSize*Le)*Je,Y)}else{if(_e.isInstancedBufferAttribute){for(let ie=0;ie<Q.locationSize;ie++)m(Q.location+ie,_e.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ie=0;ie<Q.locationSize;ie++)f(Q.location+ie);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let ie=0;ie<Q.locationSize;ie++)v(Q.location+ie,Ee/Q.locationSize,rt,Se,Ee*Je,Ee/Q.locationSize*ie*Je,Y)}}else if(H!==void 0){let Se=H[te];if(Se!==void 0)switch(Se.length){case 2:n.vertexAttrib2fv(Q.location,Se);break;case 3:n.vertexAttrib3fv(Q.location,Se);break;case 4:n.vertexAttrib4fv(Q.location,Se);break;default:n.vertexAttrib1fv(Q.location,Se)}}}}M()}function C(){U();for(let b in i){let R=i[b];for(let P in R){let F=R[P];for(let G in F)l(F[G].object),delete F[G];delete R[P]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;let R=i[b.id];for(let P in R){let F=R[P];for(let G in F)l(F[G].object),delete F[G];delete R[P]}delete i[b.id]}function w(b){for(let R in i){let P=i[R];if(P[b.id]===void 0)continue;let F=P[b.id];for(let G in F)l(F[G].object),delete F[G];delete P[b.id]}}function U(){T(),o=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:f,disableUnusedAttributes:M}}function zy(n,e,t){let i;function s(h){i=h}function r(h,l){n.drawArrays(i,h,l),t.update(l,i,1)}function o(h,l,u){u!==0&&(n.drawArraysInstanced(i,h,l,u),t.update(l,i,u))}function a(h,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,l,0,u);let p=0;for(let g=0;g<u;g++)p+=l[g];t.update(p,i,1)}function c(h,l,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)o(h[g],l[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,h,0,l,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=l[_]*d[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Vy(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==yn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let U=w===ir&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==wn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==zn&&!U)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:C,maxSamples:A}}function Hy(n){let e=this,t=null,i=0,s=!1,r=!1,o=new Un,a=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=l(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,f=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!f)r?l(null):h();else{let M=r?0:i,v=M*4,x=m.clippingState||null;c.value=x,x=l(g,d,v,p);for(let C=0;C!==v;++C)x[C]=t[C];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function l(u,d,p,g){let _=u!==null?u.length:0,f=null;if(_!==0){if(f=c.value,g!==!0||f===null){let m=p+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(f===null||f.length<m)&&(f=new Float32Array(m));for(let v=0,x=p;v!==_;++v,x+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(f,x),f[x+3]=o.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}function Gy(n){let e=new WeakMap;function t(o,a){return a===uc?o.mapping=cs:a===fc&&(o.mapping=ls),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===uc||a===fc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Ba(c.height);return h.fromEquirectangularTexture(n,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var cr=4,Hp=[.125,.215,.35,.446,.526,.582],ps=20,fu=new as,Gp=new $e,du=null,pu=0,mu=0,gu=!1,ds=(1+Math.sqrt(5))/2,ar=1/ds,Wp=[new z(-ds,ar,0),new z(ds,ar,0),new z(-ar,0,ds),new z(ar,0,ds),new z(0,ds,-ar),new z(0,ds,ar),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Wy=new z,jc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=Wy}=r;du=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(du,pu,mu),this._renderer.xr.enabled=gu,e.scissorTest=!1,$c(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cs||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),du=this._renderer.getRenderTarget(),pu=this._renderer.getActiveCubeFace(),mu=this._renderer.getActiveMipmapLevel(),gu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:ir,format:yn,colorSpace:ns,depthBuffer:!1},s=Xp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xy(r)),this._blurMaterial=Zy(r,e,t)}return s}_compileMaterial(e){let t=new It(this._lodPlanes[0],e);this._renderer.compile(t,fu)}_sceneToCubeUV(e,t,i,s,r){let c=new jt(90,1,t,i),h=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Gp),u.toneMapping=oi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new is({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),f=new It(new Ti,_),m=!1,M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,m=!0):(_.color.copy(Gp),m=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(c.up.set(0,h[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+l[v],r.y,r.z)):x===1?(c.up.set(0,0,h[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+l[v],r.z)):(c.up.set(0,h[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+l[v]));let C=this._cubeSize;$c(s,x*C,v>2?C:0,C,C),u.setRenderTarget(s),m&&u.render(f,c),u.render(e,c)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===cs||e.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new It(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;$c(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,fu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wp[(s-r-1)%Wp.length];this._blur(e,r-1,r,o,a)}t.autoClear=i}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new It(this._lodPlanes[s],h),d=h.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ps-1),_=r/g,f=isFinite(r)?1+Math.floor(l*_):ps;f>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ps}`);let m=[],M=0;for(let w=0;w<ps;++w){let U=w/_,T=Math.exp(-U*U/2);m.push(T),w===0?M+=T:w<f&&(M+=2*T)}for(let w=0;w<m.length;w++)m[w]=m[w]/M;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let x=this._sizeLods[s],C=3*x*(s>v-cr?s-v+cr:0),A=4*(this._cubeSize-x);$c(t,C,A,3*x,2*x),c.setRenderTarget(t),c.render(u,fu)}};function Xy(n){let e=[],t=[],i=[],s=n,r=n-cr+1+Hp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>n-cr?c=Hp[o-n+cr-1]:o===0&&(c=0),i.push(c);let h=1/(a-2),l=-h,u=1+h,d=[l,l,u,l,u,u,l,l,u,u,l,u],p=6,g=6,_=3,f=2,m=1,M=new Float32Array(_*g*p),v=new Float32Array(f*g*p),x=new Float32Array(m*g*p);for(let A=0;A<p;A++){let w=A%3*2/3-1,U=A>2?0:-1,T=[w,U,0,w+2/3,U,0,w+2/3,U+1,0,w,U,0,w+2/3,U+1,0,w,U+1,0];M.set(T,_*g*A),v.set(d,f*g*A);let b=[A,A,A,A,A,A];x.set(b,m*g*A)}let C=new On;C.setAttribute("position",new cn(M,_)),C.setAttribute("uv",new cn(v,f)),C.setAttribute("faceIndex",new cn(x,m)),e.push(C),s>cr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Xp(n,e,t){let i=new Nn(n,e,t);return i.texture.mapping=mo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $c(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Zy(n,e,t){let i=new Float32Array(ps),s=new z(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Au(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Zp(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Au(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Qp(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Au(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Au(){return`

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
	`}function Qy(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,h=c===uc||c===fc,l=c===cs||c===ls;if(h||l){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new jc(n)),u=h?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return h&&p&&p.height>0||l&&p&&s(p)?(t===null&&(t=new jc(n)),u=h?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function qy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ys("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Yy(n,e,t,i){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function h(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let M=p.array;_=p.version;for(let v=0,x=M.length;v<x;v+=3){let C=M[v+0],A=M[v+1],w=M[v+2];d.push(C,A,A,w,w,C)}}else if(g!==void 0){let M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){let C=v+0,A=v+1,w=v+2;d.push(C,A,A,w,w,C)}}else return;let f=new(ou(d)?Wr:Gr)(d,1);f.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,f)}function l(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function $y(n,e,t){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*o),t.update(p,i,1)}function h(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),t.update(p,i,g))}function l(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let f=0;for(let m=0;m<g;m++)f+=p[m];t.update(f,i,1)}function u(d,p,g,_){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<d.length;m++)h(d[m]/o,p[m],_[m]);else{f.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,_,0,g);let m=0;for(let M=0;M<g;M++)m+=p[M]*_[M];t.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function Jy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jy(n,e,t){let i=new WeakMap,s=new Mt;function r(o,a,c){let h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0,d=i.get(a);if(d===void 0||d.count!==u){let T=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=a.attributes.position.count*v,C=1;x>e.maxTextureSize&&(C=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*C*4*u),w=new Vr(A,x,C,u);w.type=zn,w.needsUpdate=!0;let U=v*4;for(let b=0;b<u;b++){let R=f[b],P=m[b],F=M[b],G=x*C*4*b;for(let W=0;W<R.count;W++){let H=W*U;p===!0&&(s.fromBufferAttribute(R,W),A[G+H+0]=s.x,A[G+H+1]=s.y,A[G+H+2]=s.z,A[G+H+3]=0),g===!0&&(s.fromBufferAttribute(P,W),A[G+H+4]=s.x,A[G+H+5]=s.y,A[G+H+6]=s.z,A[G+H+7]=0),_===!0&&(s.fromBufferAttribute(F,W),A[G+H+8]=s.x,A[G+H+9]=s.y,A[G+H+10]=s.z,A[G+H+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new be(x,C)},i.set(a,d),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Ky(n,e,t,i){let s=new WeakMap;function r(c){let h=i.render.frame,l=c.geometry,u=e.get(c,l);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var fm=new Kt,qp=new Yr(1,1),dm=new Vr,pm=new Fa,mm=new Zr,Yp=[],$p=[],Jp=new Float32Array(16),jp=new Float32Array(9),Kp=new Float32Array(4);function hr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Yp[s];if(r===void 0&&(r=new Float32Array(s),Yp[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function wt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function el(n,e){let t=$p[e];t===void 0&&(t=new Int32Array(e),$p[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ex(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function sx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(wt(t,i))return;Kp.set(i),n.uniformMatrix2fv(this.addr,!1,Kp),Lt(t,i)}}function rx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(wt(t,i))return;jp.set(i),n.uniformMatrix3fv(this.addr,!1,jp),Lt(t,i)}}function ox(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(wt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(wt(t,i))return;Jp.set(i),n.uniformMatrix4fv(this.addr,!1,Jp),Lt(t,i)}}function ax(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function hx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function ux(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function mx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(qp.compareFunction=su,r=qp):r=fm,t.setTexture2D(e||r,s)}function gx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||pm,s)}function _x(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||mm,s)}function yx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||dm,s)}function xx(n){switch(n){case 5126:return ex;case 35664:return tx;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ox;case 5124:case 35670:return ax;case 35667:case 35671:return cx;case 35668:case 35672:return lx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return fx;case 36295:return dx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return yx}}function vx(n,e){n.uniform1fv(this.addr,e)}function Mx(n,e){let t=hr(e,this.size,2);n.uniform2fv(this.addr,t)}function bx(n,e){let t=hr(e,this.size,3);n.uniform3fv(this.addr,t)}function Sx(n,e){let t=hr(e,this.size,4);n.uniform4fv(this.addr,t)}function Tx(n,e){let t=hr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ex(n,e){let t=hr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ax(n,e){let t=hr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Cx(n,e){n.uniform1iv(this.addr,e)}function wx(n,e){n.uniform2iv(this.addr,e)}function Lx(n,e){n.uniform3iv(this.addr,e)}function Rx(n,e){n.uniform4iv(this.addr,e)}function Px(n,e){n.uniform1uiv(this.addr,e)}function Ix(n,e){n.uniform2uiv(this.addr,e)}function Dx(n,e){n.uniform3uiv(this.addr,e)}function Ux(n,e){n.uniform4uiv(this.addr,e)}function Nx(n,e,t){let i=this.cache,s=e.length,r=el(t,s);wt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||fm,r[o])}function Fx(n,e,t){let i=this.cache,s=e.length,r=el(t,s);wt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||pm,r[o])}function Ox(n,e,t){let i=this.cache,s=e.length,r=el(t,s);wt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||mm,r[o])}function kx(n,e,t){let i=this.cache,s=e.length,r=el(t,s);wt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dm,r[o])}function Bx(n){switch(n){case 5126:return vx;case 35664:return Mx;case 35665:return bx;case 35666:return Sx;case 35674:return Tx;case 35675:return Ex;case 35676:return Ax;case 5124:case 35670:return Cx;case 35667:case 35671:return wx;case 35668:case 35672:return Lx;case 35669:case 35673:return Rx;case 5125:return Px;case 36294:return Ix;case 36295:return Dx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return kx}}var yu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=xx(t.type)}},xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bx(t.type)}},vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},_u=/(\w+)(\])?(\[|\.)?/g;function em(n,e){n.seq.push(e),n.map[e.id]=e}function zx(n,e,t){let i=n.name,s=i.length;for(_u.lastIndex=0;;){let r=_u.exec(i),o=_u.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){em(t,h===void 0?new yu(a,n,e):new xu(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new vu(a),em(t,u)),t=u}}}var lr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);zx(r,o,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function tm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Vx=37297,Hx=0;function Gx(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var nm=new je;function Wx(n){ot._getMatrix(nm,ot.workingColorSpace,n);let e=`mat3( ${nm.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(n)){case kr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function im(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Gx(n.getShaderSource(e),a)}else return r}function Xx(n,e){let t=Wx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zx(n,e){let t;switch(e){case mp:t="Linear";break;case gp:t="Reinhard";break;case _p:t="Cineon";break;case yp:t="ACESFilmic";break;case vp:t="AgX";break;case Mp:t="Neutral";break;case xp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jc=new z;function Qx(){ot.getLuminanceCoefficients(Jc);let n=Jc.x.toFixed(4),e=Jc.y.toFixed(4),t=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function Yx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $x(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Mo(n){return n!==""}function sm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(n){return n.replace(Jx,Kx)}var jx=new Map;function Kx(n,e){let t=Ke[e];if(t===void 0){let i=jx.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Mu(t)}var ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function om(n){return n.replace(ev,tv)}function tv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function am(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function nv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===fo?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===qd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function iv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cs:case ls:e="ENVMAP_TYPE_CUBE";break;case mo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sv(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ls:e="ENVMAP_MODE_REFRACTION";break}return e}function rv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case po:e="ENVMAP_BLENDING_MULTIPLY";break;case dp:e="ENVMAP_BLENDING_MIX";break;case pp:e="ENVMAP_BLENDING_ADD";break}return e}function ov(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function av(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=nv(t),h=iv(t),l=sv(t),u=rv(t),d=ov(t),p=qx(t),g=Yx(r),_=s.createProgram(),f,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mo).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mo).join(`
`),m.length>0&&(m+=`
`)):(f=[am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),m=[am(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?Ke.tonemapping_pars_fragment:"",t.toneMapping!==oi?Zx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Xx("linearToOutputTexel",t.outputColorSpace),Qx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),o=Mu(o),o=sm(o,t),o=rm(o,t),a=Mu(a),a=sm(a,t),a=rm(a,t),o=om(o),a=om(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=M+f+o,x=M+m+a,C=tm(s,s.VERTEX_SHADER,v),A=tm(s,s.FRAGMENT_SHADER,x);s.attachShader(_,C),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(R){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",F=s.getShaderInfoLog(C)||"",G=s.getShaderInfoLog(A)||"",W=P.trim(),H=F.trim(),te=G.trim(),Q=!0,_e=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,C,A);else{let Se=im(s,C,"vertex"),Ee=im(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+Se+`
`+Ee)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(H===""||te==="")&&(_e=!1);_e&&(R.diagnostics={runnable:Q,programLog:W,vertexShader:{log:H,prefix:f},fragmentShader:{log:te,prefix:m}})}s.deleteShader(C),s.deleteShader(A),U=new lr(s,_),T=$x(s,_)}let U;this.getUniforms=function(){return U===void 0&&w(this),U};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Vx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=A,this}var cv=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Su(e),t.set(e,i)),i}},Su=class{constructor(e){this.id=cv++,this.code=e,this.usedTimes=0}};function lv(n,e,t,i,s,r,o){let a=new Hr,c=new bu,h=new Set,l=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return h.add(T),T===0?"uv":`uv${T}`}function f(T,b,R,P,F){let G=P.fog,W=F.geometry,H=T.isMeshStandardMaterial?P.environment:null,te=(T.isMeshStandardMaterial?t:e).get(T.envMap||H),Q=te&&te.mapping===mo?te.image.height:null,_e=g[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));let Se=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ee=Se!==void 0?Se.length:0,Ve=0;W.morphAttributes.position!==void 0&&(Ve=1),W.morphAttributes.normal!==void 0&&(Ve=2),W.morphAttributes.color!==void 0&&(Ve=3);let tt,rt,Je,Y;if(_e){let lt=Vn[_e];tt=lt.vertexShader,rt=lt.fragmentShader}else tt=T.vertexShader,rt=T.fragmentShader,c.update(T),Je=c.getVertexShaderID(T),Y=c.getFragmentShaderID(T);let ie=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Pe=F.isInstancedMesh===!0,Le=F.isBatchedMesh===!0,qe=!!T.map,ut=!!T.matcap,L=!!te,se=!!T.aoMap,K=!!T.lightMap,j=!!T.bumpMap,J=!!T.normalMap,Me=!!T.displacementMap,ce=!!T.emissiveMap,ye=!!T.metalnessMap,Qe=!!T.roughnessMap,We=T.anisotropy>0,E=T.clearcoat>0,y=T.dispersion>0,D=T.iridescence>0,N=T.sheen>0,q=T.transmission>0,V=We&&!!T.anisotropyMap,re=E&&!!T.clearcoatMap,$=E&&!!T.clearcoatNormalMap,oe=E&&!!T.clearcoatRoughnessMap,de=D&&!!T.iridescenceMap,ne=D&&!!T.iridescenceThicknessMap,fe=N&&!!T.sheenColorMap,Ce=N&&!!T.sheenRoughnessMap,ge=!!T.specularMap,ae=!!T.specularColorMap,Oe=!!T.specularIntensityMap,I=q&&!!T.transmissionMap,he=q&&!!T.thicknessMap,ve=!!T.gradientMap,Ie=!!T.alphaMap,pe=T.alphaTest>0,ee=!!T.alphaHash,Fe=!!T.extensions,Ye=oi;T.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ye=n.toneMapping);let pt={shaderID:_e,shaderType:T.type,shaderName:T.name,vertexShader:tt,fragmentShader:rt,defines:T.defines,customVertexShaderID:Je,customFragmentShaderID:Y,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Le,batchingColor:Le&&F._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&F.instanceColor!==null,instancingMorph:Pe&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?n.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ns,alphaToCoverage:!!T.alphaToCoverage,map:qe,matcap:ut,envMap:L,envMapMode:L&&te.mapping,envMapCubeUVHeight:Q,aoMap:se,lightMap:K,bumpMap:j,normalMap:J,displacementMap:d&&Me,emissiveMap:ce,normalMapObjectSpace:J&&T.normalMapType===Ep,normalMapTangentSpace:J&&T.normalMapType===qc,metalnessMap:ye,roughnessMap:Qe,anisotropy:We,anisotropyMap:V,clearcoat:E,clearcoatMap:re,clearcoatNormalMap:$,clearcoatRoughnessMap:oe,dispersion:y,iridescence:D,iridescenceMap:de,iridescenceThicknessMap:ne,sheen:N,sheenColorMap:fe,sheenRoughnessMap:Ce,specularMap:ge,specularColorMap:ae,specularIntensityMap:Oe,transmission:q,transmissionMap:I,thicknessMap:he,gradientMap:ve,opaque:T.transparent===!1&&T.blending===es&&T.alphaToCoverage===!1,alphaMap:Ie,alphaTest:pe,alphaHash:ee,combine:T.combine,mapUv:qe&&_(T.map.channel),aoMapUv:se&&_(T.aoMap.channel),lightMapUv:K&&_(T.lightMap.channel),bumpMapUv:j&&_(T.bumpMap.channel),normalMapUv:J&&_(T.normalMap.channel),displacementMapUv:Me&&_(T.displacementMap.channel),emissiveMapUv:ce&&_(T.emissiveMap.channel),metalnessMapUv:ye&&_(T.metalnessMap.channel),roughnessMapUv:Qe&&_(T.roughnessMap.channel),anisotropyMapUv:V&&_(T.anisotropyMap.channel),clearcoatMapUv:re&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:$&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&_(T.sheenRoughnessMap.channel),specularMapUv:ge&&_(T.specularMap.channel),specularColorMapUv:ae&&_(T.specularColorMap.channel),specularIntensityMapUv:Oe&&_(T.specularIntensityMap.channel),transmissionMapUv:I&&_(T.transmissionMap.channel),thicknessMapUv:he&&_(T.thicknessMap.channel),alphaMapUv:Ie&&_(T.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(J||We),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!W.attributes.uv&&(qe||Ie),fog:!!G,useFog:T.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:F.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ve,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:qe&&T.map.isVideoTexture===!0&&ot.getTransfer(T.map.colorSpace)===ht,decodeVideoTextureEmissive:ce&&T.emissiveMap.isVideoTexture===!0&&ot.getTransfer(T.emissiveMap.colorSpace)===ht,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Bn,flipSided:T.side===Wt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Fe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&T.extensions.multiDraw===!0||Le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return pt.vertexUv1s=h.has(1),pt.vertexUv2s=h.has(2),pt.vertexUv3s=h.has(3),h.clear(),pt}function m(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)b.push(R),b.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(M(b,T),v(b,T),b.push(n.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function M(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function v(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function x(T){let b=g[T.type],R;if(b){let P=Vn[b];R=Fp.clone(P.uniforms)}else R=T.uniforms;return R}function C(T,b){let R;for(let P=0,F=l.length;P<F;P++){let G=l[P];if(G.cacheKey===b){R=G,++R.usedTimes;break}}return R===void 0&&(R=new av(n,b,T,r),l.push(R)),R}function A(T){if(--T.usedTimes===0){let b=l.indexOf(T);l[b]=l[l.length-1],l.pop(),T.destroy()}}function w(T){c.remove(T)}function U(){c.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:x,acquireProgram:C,releaseProgram:A,releaseShaderCache:w,programs:l,dispose:U}}function hv(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function uv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function cm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(u,d,p,g,_,f){let m=n[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:f},n[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=f),e++,m}function a(u,d,p,g,_,f){let m=o(u,d,p,g,_,f);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):t.push(m)}function c(u,d,p,g,_,f){let m=o(u,d,p,g,_,f);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function h(u,d){t.length>1&&t.sort(u||uv),i.length>1&&i.sort(d||cm),s.length>1&&s.sort(d||cm)}function l(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:l,sort:h}}function fv(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new lm,n.set(i,[o])):s>=r.length?(o=new lm,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function dv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new $e};break;case"SpotLight":t={position:new z,direction:new z,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function pv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var mv=0;function gv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _v(n){let e=new dv,t=pv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new z);let s=new z,r=new St,o=new St;function a(h){let l=0,u=0,d=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let p=0,g=0,_=0,f=0,m=0,M=0,v=0,x=0,C=0,A=0,w=0;h.sort(gv);for(let T=0,b=h.length;T<b;T++){let R=h[T],P=R.color,F=R.intensity,G=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=P.r*F,u+=P.g*F,d+=P.b*F;else if(R.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(R.sh.coefficients[H],F);w++}else if(R.isDirectionalLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,Q=t.get(R);Q.shadowIntensity=te.intensity,Q.shadowBias=te.bias,Q.shadowNormalBias=te.normalBias,Q.shadowRadius=te.radius,Q.shadowMapSize=te.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=R.shadow.matrix,M++}i.directional[p]=H,p++}else if(R.isSpotLight){let H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(P).multiplyScalar(F),H.distance=G,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[_]=H;let te=R.shadow;if(R.map&&(i.spotLightMap[C]=R.map,C++,te.updateMatrices(R),R.castShadow&&A++),i.spotLightMatrix[_]=te.matrix,R.castShadow){let Q=t.get(R);Q.shadowIntensity=te.intensity,Q.shadowBias=te.bias,Q.shadowNormalBias=te.normalBias,Q.shadowRadius=te.radius,Q.shadowMapSize=te.mapSize,i.spotShadow[_]=Q,i.spotShadowMap[_]=W,x++}_++}else if(R.isRectAreaLight){let H=e.get(R);H.color.copy(P).multiplyScalar(F),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[f]=H,f++}else if(R.isPointLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let te=R.shadow,Q=t.get(R);Q.shadowIntensity=te.intensity,Q.shadowBias=te.bias,Q.shadowNormalBias=te.normalBias,Q.shadowRadius=te.radius,Q.shadowMapSize=te.mapSize,Q.shadowCameraNear=te.camera.near,Q.shadowCameraFar=te.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=R.shadow.matrix,v++}i.point[g]=H,g++}else if(R.isHemisphereLight){let H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(F),H.groundColor.copy(R.groundColor).multiplyScalar(F),i.hemi[m]=H,m++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=u,i.ambient[2]=d;let U=i.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==f||U.hemiLength!==m||U.numDirectionalShadows!==M||U.numPointShadows!==v||U.numSpotShadows!==x||U.numSpotMaps!==C||U.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=_,i.rectArea.length=f,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=x+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,U.directionalLength=p,U.pointLength=g,U.spotLength=_,U.rectAreaLength=f,U.hemiLength=m,U.numDirectionalShadows=M,U.numPointShadows=v,U.numSpotShadows=x,U.numSpotMaps=C,U.numLightProbes=w,i.version=mv++)}function c(h,l){let u=0,d=0,p=0,g=0,_=0,f=l.matrixWorldInverse;for(let m=0,M=h.length;m<M;m++){let v=h[m];if(v.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(f),u++}else if(v.isSpotLight){let x=i.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(f),p++}else if(v.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),o.identity(),r.copy(v.matrixWorld),r.premultiply(f),o.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(f),d++}else if(v.isHemisphereLight){let x=i.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(f),_++}}}return{setup:a,setupView:c,state:i}}function hm(n){let e=new _v(n),t=[],i=[];function s(l){h.camera=l,t.length=0,i.length=0}function r(l){t.push(l)}function o(l){i.push(l)}function a(){e.setup(t)}function c(l){e.setupView(t,l)}let h={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function yv(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new hm(n),e.set(s,[a])):r>=o.length?(a=new hm(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`;function Mv(n,e,t){let i=new Ks,s=new be,r=new be,o=new Mt,a=new Za({depthPacking:Tp}),c=new Qa,h={},l=t.maxTextureSize,u={[ti]:Wt,[Wt]:ti,[Bn]:Bn},d=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:xv,fragmentShader:vv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new On;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new It(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fo;let m=this.type;this.render=function(A,w,U){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let T=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),P=n.state;P.setBlending(ri),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let F=m!==kn&&this.type===kn,G=m===kn&&this.type!==kn;for(let W=0,H=A.length;W<H;W++){let te=A[W],Q=te.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let _e=Q.getFrameExtents();if(s.multiply(_e),r.copy(Q.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/_e.x),s.x=r.x*_e.x,Q.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/_e.y),s.y=r.y*_e.y,Q.mapSize.y=r.y)),Q.map===null||F===!0||G===!0){let Ee=this.type!==kn?{minFilter:gn,magFilter:gn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Nn(s.x,s.y,Ee),Q.map.texture.name=te.name+".shadowMap",Q.camera.updateProjectionMatrix()}n.setRenderTarget(Q.map),n.clear();let Se=Q.getViewportCount();for(let Ee=0;Ee<Se;Ee++){let Ve=Q.getViewport(Ee);o.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),P.viewport(o),Q.updateMatrices(te,Ee),i=Q.getFrustum(),x(w,U,Q.camera,te,this.type)}Q.isPointLightShadow!==!0&&this.type===kn&&M(Q,U),Q.needsUpdate=!1}m=this.type,f.needsUpdate=!1,n.setRenderTarget(T,b,R)};function M(A,w){let U=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Nn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(w,null,U,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(w,null,U,p,_,null)}function v(A,w,U,T){let b=null,R=U.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)b=R;else if(b=U.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=b.uuid,F=w.uuid,G=h[P];G===void 0&&(G={},h[P]=G);let W=G[F];W===void 0&&(W=b.clone(),G[F]=W,w.addEventListener("dispose",C)),b=W}if(b.visible=w.visible,b.wireframe=w.wireframe,T===kn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:u[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=n.properties.get(b);P.light=U}return b}function x(A,w,U,T,b){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===kn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld);let F=e.update(A),G=A.material;if(Array.isArray(G)){let W=F.groups;for(let H=0,te=W.length;H<te;H++){let Q=W[H],_e=G[Q.materialIndex];if(_e&&_e.visible){let Se=v(A,_e,T,b);A.onBeforeShadow(n,A,w,U,F,Se,Q),n.renderBufferDirect(U,null,F,Se,A,Q),A.onAfterShadow(n,A,w,U,F,Se,Q)}}}else if(G.visible){let W=v(A,G,T,b);A.onBeforeShadow(n,A,w,U,F,W,null),n.renderBufferDirect(U,null,F,W,A,null),A.onAfterShadow(n,A,w,U,F,W,null)}}let P=A.children;for(let F=0,G=P.length;F<G;F++)x(P[F],w,U,T,b)}function C(A){A.target.removeEventListener("dispose",C);for(let U in h){let T=h[U],b=A.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}var bv={[sc]:rc,[oc]:lc,[ac]:hc,[ts]:cc,[rc]:sc,[lc]:oc,[hc]:ac,[cc]:ts};function Sv(n,e){function t(){let I=!1,he=new Mt,ve=null,Ie=new Mt(0,0,0,0);return{setMask:function(pe){ve!==pe&&!I&&(n.colorMask(pe,pe,pe,pe),ve=pe)},setLocked:function(pe){I=pe},setClear:function(pe,ee,Fe,Ye,pt){pt===!0&&(pe*=Ye,ee*=Ye,Fe*=Ye),he.set(pe,ee,Fe,Ye),Ie.equals(he)===!1&&(n.clearColor(pe,ee,Fe,Ye),Ie.copy(he))},reset:function(){I=!1,ve=null,Ie.set(-1,0,0,0)}}}function i(){let I=!1,he=!1,ve=null,Ie=null,pe=null;return{setReversed:function(ee){if(he!==ee){let Fe=e.get("EXT_clip_control");ee?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),he=ee;let Ye=pe;pe=null,this.setClear(Ye)}},getReversed:function(){return he},setTest:function(ee){ee?ie(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(ee){ve!==ee&&!I&&(n.depthMask(ee),ve=ee)},setFunc:function(ee){if(he&&(ee=bv[ee]),Ie!==ee){switch(ee){case sc:n.depthFunc(n.NEVER);break;case rc:n.depthFunc(n.ALWAYS);break;case oc:n.depthFunc(n.LESS);break;case ts:n.depthFunc(n.LEQUAL);break;case ac:n.depthFunc(n.EQUAL);break;case cc:n.depthFunc(n.GEQUAL);break;case lc:n.depthFunc(n.GREATER);break;case hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ie=ee}},setLocked:function(ee){I=ee},setClear:function(ee){pe!==ee&&(he&&(ee=1-ee),n.clearDepth(ee),pe=ee)},reset:function(){I=!1,ve=null,Ie=null,pe=null,he=!1}}}function s(){let I=!1,he=null,ve=null,Ie=null,pe=null,ee=null,Fe=null,Ye=null,pt=null;return{setTest:function(lt){I||(lt?ie(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(lt){he!==lt&&!I&&(n.stencilMask(lt),he=lt)},setFunc:function(lt,Zn,Rn){(ve!==lt||Ie!==Zn||pe!==Rn)&&(n.stencilFunc(lt,Zn,Rn),ve=lt,Ie=Zn,pe=Rn)},setOp:function(lt,Zn,Rn){(ee!==lt||Fe!==Zn||Ye!==Rn)&&(n.stencilOp(lt,Zn,Rn),ee=lt,Fe=Zn,Ye=Rn)},setLocked:function(lt){I=lt},setClear:function(lt){pt!==lt&&(n.clearStencil(lt),pt=lt)},reset:function(){I=!1,he=null,ve=null,Ie=null,pe=null,ee=null,Fe=null,Ye=null,pt=null}}}let r=new t,o=new i,a=new s,c=new WeakMap,h=new WeakMap,l={},u={},d=new WeakMap,p=[],g=null,_=!1,f=null,m=null,M=null,v=null,x=null,C=null,A=null,w=new $e(0,0,0),U=0,T=!1,b=null,R=null,P=null,F=null,G=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(Q)[1]),H=te>=1):Q.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),H=te>=2);let _e=null,Se={},Ee=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),tt=new Mt().fromArray(Ee),rt=new Mt().fromArray(Ve);function Je(I,he,ve,Ie){let pe=new Uint8Array(4),ee=n.createTexture();n.bindTexture(I,ee),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<ve;Fe++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Ie,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(he+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return ee}let Y={};Y[n.TEXTURE_2D]=Je(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Je(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Je(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Je(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(n.DEPTH_TEST),o.setFunc(ts),j(!1),J(Xh),ie(n.CULL_FACE),se(ri);function ie(I){l[I]!==!0&&(n.enable(I),l[I]=!0)}function we(I){l[I]!==!1&&(n.disable(I),l[I]=!1)}function Pe(I,he){return u[I]!==he?(n.bindFramebuffer(I,he),u[I]=he,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=he),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Le(I,he){let ve=p,Ie=!1;if(I){ve=d.get(he),ve===void 0&&(ve=[],d.set(he,ve));let pe=I.textures;if(ve.length!==pe.length||ve[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,Fe=pe.length;ee<Fe;ee++)ve[ee]=n.COLOR_ATTACHMENT0+ee;ve.length=pe.length,Ie=!0}}else ve[0]!==n.BACK&&(ve[0]=n.BACK,Ie=!0);Ie&&n.drawBuffers(ve)}function qe(I){return g!==I?(n.useProgram(I),g=I,!0):!1}let ut={[bi]:n.FUNC_ADD,[$d]:n.FUNC_SUBTRACT,[Jd]:n.FUNC_REVERSE_SUBTRACT};ut[jd]=n.MIN,ut[Kd]=n.MAX;let L={[ep]:n.ZERO,[tp]:n.ONE,[np]:n.SRC_COLOR,[wa]:n.SRC_ALPHA,[cp]:n.SRC_ALPHA_SATURATE,[op]:n.DST_COLOR,[sp]:n.DST_ALPHA,[ip]:n.ONE_MINUS_SRC_COLOR,[La]:n.ONE_MINUS_SRC_ALPHA,[ap]:n.ONE_MINUS_DST_COLOR,[rp]:n.ONE_MINUS_DST_ALPHA,[lp]:n.CONSTANT_COLOR,[hp]:n.ONE_MINUS_CONSTANT_COLOR,[up]:n.CONSTANT_ALPHA,[fp]:n.ONE_MINUS_CONSTANT_ALPHA};function se(I,he,ve,Ie,pe,ee,Fe,Ye,pt,lt){if(I===ri){_===!0&&(we(n.BLEND),_=!1);return}if(_===!1&&(ie(n.BLEND),_=!0),I!==Yd){if(I!==f||lt!==T){if((m!==bi||x!==bi)&&(n.blendEquation(n.FUNC_ADD),m=bi,x=bi),lt)switch(I){case es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zh:n.blendFunc(n.ONE,n.ONE);break;case Qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,v=null,C=null,A=null,w.set(0,0,0),U=0,f=I,T=lt}return}pe=pe||he,ee=ee||ve,Fe=Fe||Ie,(he!==m||pe!==x)&&(n.blendEquationSeparate(ut[he],ut[pe]),m=he,x=pe),(ve!==M||Ie!==v||ee!==C||Fe!==A)&&(n.blendFuncSeparate(L[ve],L[Ie],L[ee],L[Fe]),M=ve,v=Ie,C=ee,A=Fe),(Ye.equals(w)===!1||pt!==U)&&(n.blendColor(Ye.r,Ye.g,Ye.b,pt),w.copy(Ye),U=pt),f=I,T=!1}function K(I,he){I.side===Bn?we(n.CULL_FACE):ie(n.CULL_FACE);let ve=I.side===Wt;he&&(ve=!ve),j(ve),I.blending===es&&I.transparent===!1?se(ri):se(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);let Ie=I.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ce(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ie(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(I){b!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),b=I)}function J(I){I!==Zd?(ie(n.CULL_FACE),I!==R&&(I===Xh?n.cullFace(n.BACK):I===Qd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),R=I}function Me(I){I!==P&&(H&&n.lineWidth(I),P=I)}function ce(I,he,ve){I?(ie(n.POLYGON_OFFSET_FILL),(F!==he||G!==ve)&&(n.polygonOffset(he,ve),F=he,G=ve)):we(n.POLYGON_OFFSET_FILL)}function ye(I){I?ie(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function Qe(I){I===void 0&&(I=n.TEXTURE0+W-1),_e!==I&&(n.activeTexture(I),_e=I)}function We(I,he,ve){ve===void 0&&(_e===null?ve=n.TEXTURE0+W-1:ve=_e);let Ie=Se[ve];Ie===void 0&&(Ie={type:void 0,texture:void 0},Se[ve]=Ie),(Ie.type!==I||Ie.texture!==he)&&(_e!==ve&&(n.activeTexture(ve),_e=ve),n.bindTexture(I,he||Y[I]),Ie.type=I,Ie.texture=he)}function E(){let I=Se[_e];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function y(){try{n.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function D(){try{n.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function N(){try{n.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{n.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function V(){try{n.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function re(){try{n.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{n.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{n.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function de(){try{n.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{n.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function fe(I){tt.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),tt.copy(I))}function Ce(I){rt.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),rt.copy(I))}function ge(I,he){let ve=h.get(he);ve===void 0&&(ve=new WeakMap,h.set(he,ve));let Ie=ve.get(I);Ie===void 0&&(Ie=n.getUniformBlockIndex(he,I.name),ve.set(I,Ie))}function ae(I,he){let Ie=h.get(he).get(I);c.get(he)!==Ie&&(n.uniformBlockBinding(he,Ie,I.__bindingPointIndex),c.set(he,Ie))}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},_e=null,Se={},u={},d=new WeakMap,p=[],g=null,_=!1,f=null,m=null,M=null,v=null,x=null,C=null,A=null,w=new $e(0,0,0),U=0,T=!1,b=null,R=null,P=null,F=null,G=null,tt.set(0,0,n.canvas.width,n.canvas.height),rt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:we,bindFramebuffer:Pe,drawBuffers:Le,useProgram:qe,setBlending:se,setMaterial:K,setFlipSided:j,setCullFace:J,setLineWidth:Me,setPolygonOffset:ce,setScissorTest:ye,activeTexture:Qe,bindTexture:We,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:D,texImage2D:de,texImage3D:ne,updateUBOMapping:ge,uniformBlockBinding:ae,texStorage2D:$,texStorage3D:oe,texSubImage2D:N,texSubImage3D:q,compressedTexSubImage2D:V,compressedTexSubImage3D:re,scissor:fe,viewport:Ce,reset:Oe}}function Tv(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new be,l=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return p?new OffscreenCanvas(E,y):zr("canvas")}function _(E,y,D){let N=1,q=We(E);if((q.width>D||q.height>D)&&(N=D/Math.max(q.width,q.height)),N<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let V=Math.floor(N*q.width),re=Math.floor(N*q.height);u===void 0&&(u=g(V,re));let $=y?g(V,re):u;return $.width=V,$.height=re,$.getContext("2d").drawImage(E,0,0,V,re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+V+"x"+re+")."),$}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),E;return E}function f(E){return E.generateMipmaps}function m(E){n.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(E,y,D,N,q=!1){if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let V=y;if(y===n.RED&&(D===n.FLOAT&&(V=n.R32F),D===n.HALF_FLOAT&&(V=n.R16F),D===n.UNSIGNED_BYTE&&(V=n.R8)),y===n.RED_INTEGER&&(D===n.UNSIGNED_BYTE&&(V=n.R8UI),D===n.UNSIGNED_SHORT&&(V=n.R16UI),D===n.UNSIGNED_INT&&(V=n.R32UI),D===n.BYTE&&(V=n.R8I),D===n.SHORT&&(V=n.R16I),D===n.INT&&(V=n.R32I)),y===n.RG&&(D===n.FLOAT&&(V=n.RG32F),D===n.HALF_FLOAT&&(V=n.RG16F),D===n.UNSIGNED_BYTE&&(V=n.RG8)),y===n.RG_INTEGER&&(D===n.UNSIGNED_BYTE&&(V=n.RG8UI),D===n.UNSIGNED_SHORT&&(V=n.RG16UI),D===n.UNSIGNED_INT&&(V=n.RG32UI),D===n.BYTE&&(V=n.RG8I),D===n.SHORT&&(V=n.RG16I),D===n.INT&&(V=n.RG32I)),y===n.RGB_INTEGER&&(D===n.UNSIGNED_BYTE&&(V=n.RGB8UI),D===n.UNSIGNED_SHORT&&(V=n.RGB16UI),D===n.UNSIGNED_INT&&(V=n.RGB32UI),D===n.BYTE&&(V=n.RGB8I),D===n.SHORT&&(V=n.RGB16I),D===n.INT&&(V=n.RGB32I)),y===n.RGBA_INTEGER&&(D===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),D===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),D===n.UNSIGNED_INT&&(V=n.RGBA32UI),D===n.BYTE&&(V=n.RGBA8I),D===n.SHORT&&(V=n.RGBA16I),D===n.INT&&(V=n.RGBA32I)),y===n.RGB&&(D===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),D===n.UNSIGNED_INT_10F_11F_11F_REV&&(V=n.R11F_G11F_B10F)),y===n.RGBA){let re=q?kr:ot.getTransfer(N);D===n.FLOAT&&(V=n.RGBA32F),D===n.HALF_FLOAT&&(V=n.RGBA16F),D===n.UNSIGNED_BYTE&&(V=re===ht?n.SRGB8_ALPHA8:n.RGBA8),D===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),D===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function x(E,y){let D;return E?y===null||y===Li||y===sr?D=n.DEPTH24_STENCIL8:y===zn?D=n.DEPTH32F_STENCIL8:y===nr&&(D=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Li||y===sr?D=n.DEPTH_COMPONENT24:y===zn?D=n.DEPTH_COMPONENT32F:y===nr&&(D=n.DEPTH_COMPONENT16),D}function C(E,y){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==gn&&E.minFilter!==En?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function A(E){let y=E.target;y.removeEventListener("dispose",A),U(y),y.isVideoTexture&&l.delete(y)}function w(E){let y=E.target;y.removeEventListener("dispose",w),b(y)}function U(E){let y=i.get(E);if(y.__webglInit===void 0)return;let D=E.source,N=d.get(D);if(N){let q=N[y.__cacheKey];q.usedTimes--,q.usedTimes===0&&T(E),Object.keys(N).length===0&&d.delete(D)}i.remove(E)}function T(E){let y=i.get(E);n.deleteTexture(y.__webglTexture);let D=E.source,N=d.get(D);delete N[y.__cacheKey],o.memory.textures--}function b(E){let y=i.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),i.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(y.__webglFramebuffer[N]))for(let q=0;q<y.__webglFramebuffer[N].length;q++)n.deleteFramebuffer(y.__webglFramebuffer[N][q]);else n.deleteFramebuffer(y.__webglFramebuffer[N]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[N])}else{if(Array.isArray(y.__webglFramebuffer))for(let N=0;N<y.__webglFramebuffer.length;N++)n.deleteFramebuffer(y.__webglFramebuffer[N]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let N=0;N<y.__webglColorRenderbuffer.length;N++)y.__webglColorRenderbuffer[N]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[N]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let D=E.textures;for(let N=0,q=D.length;N<q;N++){let V=i.get(D[N]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),o.memory.textures--),i.remove(D[N])}i.remove(E)}let R=0;function P(){R=0}function F(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function G(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function W(E,y){let D=i.get(E);if(E.isVideoTexture&&ye(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&D.__version!==E.version){let N=E.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(D,E,y);return}}else E.isExternalTexture&&(D.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,D.__webglTexture,n.TEXTURE0+y)}function H(E,y){let D=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&D.__version!==E.version){Y(D,E,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,D.__webglTexture,n.TEXTURE0+y)}function te(E,y){let D=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&D.__version!==E.version){Y(D,E,y);return}t.bindTexture(n.TEXTURE_3D,D.__webglTexture,n.TEXTURE0+y)}function Q(E,y){let D=i.get(E);if(E.version>0&&D.__version!==E.version){ie(D,E,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+y)}let _e={[Ra]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[Pa]:n.MIRRORED_REPEAT},Se={[gn]:n.NEAREST,[bp]:n.NEAREST_MIPMAP_NEAREST,[go]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[dc]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},Ee={[Ap]:n.NEVER,[Ip]:n.ALWAYS,[Cp]:n.LESS,[su]:n.LEQUAL,[wp]:n.EQUAL,[Pp]:n.GEQUAL,[Lp]:n.GREATER,[Rp]:n.NOTEQUAL};function Ve(E,y){if(y.type===zn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===En||y.magFilter===dc||y.magFilter===go||y.magFilter===wi||y.minFilter===En||y.minFilter===dc||y.minFilter===go||y.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(E,n.TEXTURE_WRAP_S,_e[y.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,_e[y.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,_e[y.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Se[y.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Se[y.minFilter]),y.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ee[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===gn||y.minFilter!==go&&y.minFilter!==wi||y.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");n.texParameterf(E,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function tt(E,y){let D=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",A));let N=y.source,q=d.get(N);q===void 0&&(q={},d.set(N,q));let V=G(y);if(V!==E.__cacheKey){q[V]===void 0&&(q[V]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,D=!0),q[V].usedTimes++;let re=q[E.__cacheKey];re!==void 0&&(q[E.__cacheKey].usedTimes--,re.usedTimes===0&&T(y)),E.__cacheKey=V,E.__webglTexture=q[V].texture}return D}function rt(E,y,D){return Math.floor(Math.floor(E/D)/y)}function Je(E,y,D,N){let V=E.updateRanges;if(V.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,D,N,y.data);else{V.sort((ne,fe)=>ne.start-fe.start);let re=0;for(let ne=1;ne<V.length;ne++){let fe=V[re],Ce=V[ne],ge=fe.start+fe.count,ae=rt(Ce.start,y.width,4),Oe=rt(fe.start,y.width,4);Ce.start<=ge+1&&ae===Oe&&rt(Ce.start+Ce.count-1,y.width,4)===ae?fe.count=Math.max(fe.count,Ce.start+Ce.count-fe.start):(++re,V[re]=Ce)}V.length=re+1;let $=n.getParameter(n.UNPACK_ROW_LENGTH),oe=n.getParameter(n.UNPACK_SKIP_PIXELS),de=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ne=0,fe=V.length;ne<fe;ne++){let Ce=V[ne],ge=Math.floor(Ce.start/4),ae=Math.ceil(Ce.count/4),Oe=ge%y.width,I=Math.floor(ge/y.width),he=ae,ve=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Oe),n.pixelStorei(n.UNPACK_SKIP_ROWS,I),t.texSubImage2D(n.TEXTURE_2D,0,Oe,I,he,ve,D,N,y.data)}E.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,$),n.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),n.pixelStorei(n.UNPACK_SKIP_ROWS,de)}}function Y(E,y,D){let N=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(N=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(N=n.TEXTURE_3D);let q=tt(E,y),V=y.source;t.bindTexture(N,E.__webglTexture,n.TEXTURE0+D);let re=i.get(V);if(V.version!==re.__version||q===!0){t.activeTexture(n.TEXTURE0+D);let $=ot.getPrimaries(ot.workingColorSpace),oe=y.colorSpace===ai?null:ot.getPrimaries(y.colorSpace),de=y.colorSpace===ai||$===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let ne=_(y.image,!1,s.maxTextureSize);ne=Qe(y,ne);let fe=r.convert(y.format,y.colorSpace),Ce=r.convert(y.type),ge=v(y.internalFormat,fe,Ce,y.colorSpace,y.isVideoTexture);Ve(N,y);let ae,Oe=y.mipmaps,I=y.isVideoTexture!==!0,he=re.__version===void 0||q===!0,ve=V.dataReady,Ie=C(y,ne);if(y.isDepthTexture)ge=x(y.format===rr,y.type),he&&(I?t.texStorage2D(n.TEXTURE_2D,1,ge,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,ge,ne.width,ne.height,0,fe,Ce,null));else if(y.isDataTexture)if(Oe.length>0){I&&he&&t.texStorage2D(n.TEXTURE_2D,Ie,ge,Oe[0].width,Oe[0].height);for(let pe=0,ee=Oe.length;pe<ee;pe++)ae=Oe[pe],I?ve&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ae.width,ae.height,fe,Ce,ae.data):t.texImage2D(n.TEXTURE_2D,pe,ge,ae.width,ae.height,0,fe,Ce,ae.data);y.generateMipmaps=!1}else I?(he&&t.texStorage2D(n.TEXTURE_2D,Ie,ge,ne.width,ne.height),ve&&Je(y,ne,fe,Ce)):t.texImage2D(n.TEXTURE_2D,0,ge,ne.width,ne.height,0,fe,Ce,ne.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){I&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,ge,Oe[0].width,Oe[0].height,ne.depth);for(let pe=0,ee=Oe.length;pe<ee;pe++)if(ae=Oe[pe],y.format!==yn)if(fe!==null)if(I){if(ve)if(y.layerUpdates.size>0){let Fe=uu(ae.width,ae.height,y.format,y.type);for(let Ye of y.layerUpdates){let pt=ae.data.subarray(Ye*Fe/ae.data.BYTES_PER_ELEMENT,(Ye+1)*Fe/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Ye,ae.width,ae.height,1,fe,pt)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ae.width,ae.height,ne.depth,fe,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,ge,ae.width,ae.height,ne.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ae.width,ae.height,ne.depth,fe,Ce,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,ge,ae.width,ae.height,ne.depth,0,fe,Ce,ae.data)}else{I&&he&&t.texStorage2D(n.TEXTURE_2D,Ie,ge,Oe[0].width,Oe[0].height);for(let pe=0,ee=Oe.length;pe<ee;pe++)ae=Oe[pe],y.format!==yn?fe!==null?I?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,ae.width,ae.height,fe,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,ge,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?ve&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ae.width,ae.height,fe,Ce,ae.data):t.texImage2D(n.TEXTURE_2D,pe,ge,ae.width,ae.height,0,fe,Ce,ae.data)}else if(y.isDataArrayTexture)if(I){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ie,ge,ne.width,ne.height,ne.depth),ve)if(y.layerUpdates.size>0){let pe=uu(ne.width,ne.height,y.format,y.type);for(let ee of y.layerUpdates){let Fe=ne.data.subarray(ee*pe/ne.data.BYTES_PER_ELEMENT,(ee+1)*pe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,ne.width,ne.height,1,fe,Ce,Fe)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,fe,Ce,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ge,ne.width,ne.height,ne.depth,0,fe,Ce,ne.data);else if(y.isData3DTexture)I?(he&&t.texStorage3D(n.TEXTURE_3D,Ie,ge,ne.width,ne.height,ne.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,fe,Ce,ne.data)):t.texImage3D(n.TEXTURE_3D,0,ge,ne.width,ne.height,ne.depth,0,fe,Ce,ne.data);else if(y.isFramebufferTexture){if(he)if(I)t.texStorage2D(n.TEXTURE_2D,Ie,ge,ne.width,ne.height);else{let pe=ne.width,ee=ne.height;for(let Fe=0;Fe<Ie;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,ge,pe,ee,0,fe,Ce,null),pe>>=1,ee>>=1}}else if(Oe.length>0){if(I&&he){let pe=We(Oe[0]);t.texStorage2D(n.TEXTURE_2D,Ie,ge,pe.width,pe.height)}for(let pe=0,ee=Oe.length;pe<ee;pe++)ae=Oe[pe],I?ve&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,fe,Ce,ae):t.texImage2D(n.TEXTURE_2D,pe,ge,fe,Ce,ae);y.generateMipmaps=!1}else if(I){if(he){let pe=We(ne);t.texStorage2D(n.TEXTURE_2D,Ie,ge,pe.width,pe.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Ce,ne)}else t.texImage2D(n.TEXTURE_2D,0,ge,fe,Ce,ne);f(y)&&m(N),re.__version=V.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ie(E,y,D){if(y.image.length!==6)return;let N=tt(E,y),q=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+D);let V=i.get(q);if(q.version!==V.__version||N===!0){t.activeTexture(n.TEXTURE0+D);let re=ot.getPrimaries(ot.workingColorSpace),$=y.colorSpace===ai?null:ot.getPrimaries(y.colorSpace),oe=y.colorSpace===ai||re===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let de=y.isCompressedTexture||y.image[0].isCompressedTexture,ne=y.image[0]&&y.image[0].isDataTexture,fe=[];for(let ee=0;ee<6;ee++)!de&&!ne?fe[ee]=_(y.image[ee],!0,s.maxCubemapSize):fe[ee]=ne?y.image[ee].image:y.image[ee],fe[ee]=Qe(y,fe[ee]);let Ce=fe[0],ge=r.convert(y.format,y.colorSpace),ae=r.convert(y.type),Oe=v(y.internalFormat,ge,ae,y.colorSpace),I=y.isVideoTexture!==!0,he=V.__version===void 0||N===!0,ve=q.dataReady,Ie=C(y,Ce);Ve(n.TEXTURE_CUBE_MAP,y);let pe;if(de){I&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Oe,Ce.width,Ce.height);for(let ee=0;ee<6;ee++){pe=fe[ee].mipmaps;for(let Fe=0;Fe<pe.length;Fe++){let Ye=pe[Fe];y.format!==yn?ge!==null?I?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,0,0,Ye.width,Ye.height,ge,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,Oe,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,0,0,Ye.width,Ye.height,ge,ae,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe,Oe,Ye.width,Ye.height,0,ge,ae,Ye.data)}}}else{if(pe=y.mipmaps,I&&he){pe.length>0&&Ie++;let ee=We(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,Oe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(ne){I?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,fe[ee].width,fe[ee].height,ge,ae,fe[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Oe,fe[ee].width,fe[ee].height,0,ge,ae,fe[ee].data);for(let Fe=0;Fe<pe.length;Fe++){let pt=pe[Fe].image[ee].image;I?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,0,0,pt.width,pt.height,ge,ae,pt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,Oe,pt.width,pt.height,0,ge,ae,pt.data)}}else{I?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ge,ae,fe[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Oe,ge,ae,fe[ee]);for(let Fe=0;Fe<pe.length;Fe++){let Ye=pe[Fe];I?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,0,0,ge,ae,Ye.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Fe+1,Oe,ge,ae,Ye.image[ee])}}}f(y)&&m(n.TEXTURE_CUBE_MAP),V.__version=q.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function we(E,y,D,N,q,V){let re=r.convert(D.format,D.colorSpace),$=r.convert(D.type),oe=v(D.internalFormat,re,$,D.colorSpace),de=i.get(y),ne=i.get(D);if(ne.__renderTarget=y,!de.__hasExternalTextures){let fe=Math.max(1,y.width>>V),Ce=Math.max(1,y.height>>V);q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?t.texImage3D(q,V,oe,fe,Ce,y.depth,0,re,$,null):t.texImage2D(q,V,oe,fe,Ce,0,re,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),ce(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,N,q,ne.__webglTexture,0,Me(y)):(q===n.TEXTURE_2D||q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,N,q,ne.__webglTexture,V),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(E,y,D){if(n.bindRenderbuffer(n.RENDERBUFFER,E),y.depthBuffer){let N=y.depthTexture,q=N&&N.isDepthTexture?N.type:null,V=x(y.stencilBuffer,q),re=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=Me(y);ce(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$,V,y.width,y.height):D?n.renderbufferStorageMultisample(n.RENDERBUFFER,$,V,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,V,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,E)}else{let N=y.textures;for(let q=0;q<N.length;q++){let V=N[q],re=r.convert(V.format,V.colorSpace),$=r.convert(V.type),oe=v(V.internalFormat,re,$,V.colorSpace),de=Me(y);D&&ce(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,oe,y.width,y.height):ce(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,oe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,oe,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=i.get(y.depthTexture);N.__renderTarget=y,(!N.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);let q=N.__webglTexture,V=Me(y);if(y.depthTexture.format===qs)ce(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,q,0);else if(y.depthTexture.format===rr)ce(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function qe(E){let y=i.get(E),D=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let N=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),N){let q=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,N.removeEventListener("dispose",q)};N.addEventListener("dispose",q),y.__depthDisposeCallback=q}y.__boundDepthTexture=N}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");let N=E.texture.mipmaps;N&&N.length>0?Le(y.__webglFramebuffer[0],E):Le(y.__webglFramebuffer,E)}else if(D){y.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[N]),y.__webglDepthbuffer[N]===void 0)y.__webglDepthbuffer[N]=n.createRenderbuffer(),Pe(y.__webglDepthbuffer[N],E,!1);else{let q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=y.__webglDepthbuffer[N];n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,V)}}else{let N=E.texture.mipmaps;if(N&&N.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Pe(y.__webglDepthbuffer,E,!1);else{let q=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,V)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(E,y,D){let N=i.get(E);y!==void 0&&we(N.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),D!==void 0&&qe(E)}function L(E){let y=E.texture,D=i.get(E),N=i.get(y);E.addEventListener("dispose",w);let q=E.textures,V=E.isWebGLCubeRenderTarget===!0,re=q.length>1;if(re||(N.__webglTexture===void 0&&(N.__webglTexture=n.createTexture()),N.__version=y.version,o.memory.textures++),V){D.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer[$]=[];for(let oe=0;oe<y.mipmaps.length;oe++)D.__webglFramebuffer[$][oe]=n.createFramebuffer()}else D.__webglFramebuffer[$]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)D.__webglFramebuffer[$]=n.createFramebuffer()}else D.__webglFramebuffer=n.createFramebuffer();if(re)for(let $=0,oe=q.length;$<oe;$++){let de=i.get(q[$]);de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&ce(E)===!1){D.__webglMultisampledFramebuffer=n.createFramebuffer(),D.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let $=0;$<q.length;$++){let oe=q[$];D.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,D.__webglColorRenderbuffer[$]);let de=r.convert(oe.format,oe.colorSpace),ne=r.convert(oe.type),fe=v(oe.internalFormat,de,ne,oe.colorSpace,E.isXRRenderTarget===!0),Ce=Me(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,fe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,D.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(D.__webglDepthRenderbuffer=n.createRenderbuffer(),Pe(D.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(V){t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture),Ve(n.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps&&y.mipmaps.length>0)for(let oe=0;oe<y.mipmaps.length;oe++)we(D.__webglFramebuffer[$][oe],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,oe);else we(D.__webglFramebuffer[$],E,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);f(y)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){for(let $=0,oe=q.length;$<oe;$++){let de=q[$],ne=i.get(de),fe=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(fe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ne.__webglTexture),Ve(fe,de),we(D.__webglFramebuffer,E,de,n.COLOR_ATTACHMENT0+$,fe,0),f(de)&&m(fe)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,N.__webglTexture),Ve($,y),y.mipmaps&&y.mipmaps.length>0)for(let oe=0;oe<y.mipmaps.length;oe++)we(D.__webglFramebuffer[oe],E,y,n.COLOR_ATTACHMENT0,$,oe);else we(D.__webglFramebuffer,E,y,n.COLOR_ATTACHMENT0,$,0);f(y)&&m($),t.unbindTexture()}E.depthBuffer&&qe(E)}function se(E){let y=E.textures;for(let D=0,N=y.length;D<N;D++){let q=y[D];if(f(q)){let V=M(E),re=i.get(q).__webglTexture;t.bindTexture(V,re),m(V),t.unbindTexture()}}}let K=[],j=[];function J(E){if(E.samples>0){if(ce(E)===!1){let y=E.textures,D=E.width,N=E.height,q=n.COLOR_BUFFER_BIT,V=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,re=i.get(E),$=y.length>1;if($)for(let de=0;de<y.length;de++)t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer);let oe=E.texture.mipmaps;oe&&oe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let de=0;de<y.length;de++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(q|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(q|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,re.__webglColorRenderbuffer[de]);let ne=i.get(y[de]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,D,N,0,0,D,N,q,n.NEAREST),c===!0&&(K.length=0,j.length=0,K.push(n.COLOR_ATTACHMENT0+de),E.depthBuffer&&E.resolveDepthBuffer===!1&&(K.push(V),j.push(V),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,j)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let de=0;de<y.length;de++){t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,re.__webglColorRenderbuffer[de]);let ne=i.get(y[de]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let y=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Me(E){return Math.min(s.maxSamples,E.samples)}function ce(E){let y=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ye(E){let y=o.render.frame;l.get(E)!==y&&(l.set(E,y),E.update())}function Qe(E,y){let D=E.colorSpace,N=E.format,q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||D!==ns&&D!==ai&&(ot.getTransfer(D)===ht?(N!==yn||q!==wn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),y}function We(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=te,this.setTextureCube=Q,this.rebindTextures=ut,this.setupRenderTarget=L,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ce}function Ev(n,e){function t(i,s=ai){let r,o=ot.getTransfer(s);if(i===wn)return n.UNSIGNED_BYTE;if(i===mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$h)return n.BYTE;if(i===Jh)return n.SHORT;if(i===nr)return n.UNSIGNED_SHORT;if(i===pc)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===ir)return n.HALF_FLOAT;if(i===eu)return n.ALPHA;if(i===tu)return n.RGB;if(i===yn)return n.RGBA;if(i===qs)return n.DEPTH_COMPONENT;if(i===rr)return n.DEPTH_STENCIL;if(i===nu)return n.RED;if(i===_c)return n.RED_INTEGER;if(i===iu)return n.RG;if(i===yc)return n.RG_INTEGER;if(i===xc)return n.RGBA_INTEGER;if(i===_o||i===yo||i===xo||i===vo)if(o===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===Mc||i===bc||i===Sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tc||i===Ec||i===Ac)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tc||i===Ec)return o===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ac)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Cc||i===wc||i===Lc||i===Rc||i===Pc||i===Ic||i===Dc||i===Uc||i===Nc||i===Fc||i===Oc||i===kc||i===Bc||i===zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Rc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ic)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return o===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vc||i===Hc||i===Gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vc)return o===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wc||i===Xc||i===Zc||i===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new An({vertexShader:Av,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends ni{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,u=null,d=null,p=null,g=null,_=typeof XRWebGLBinding<"u",f=new Tu,m={},M=t.getContextAttributes(),v=null,x=null,C=[],A=[],w=new be,U=null,T=new jt;T.viewport=new Mt;let b=new jt;b.viewport=new Mt;let R=[T,b],P=new ic,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ie=C[Y];return ie===void 0&&(ie=new js,C[Y]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Y){let ie=C[Y];return ie===void 0&&(ie=new js,C[Y]=ie),ie.getGripSpace()},this.getHand=function(Y){let ie=C[Y];return ie===void 0&&(ie=new js,C[Y]=ie),ie.getHandSpace()};function W(Y){let ie=A.indexOf(Y.inputSource);if(ie===-1)return;let we=C[ie];we!==void 0&&(we.update(Y.inputSource,Y.frame,h||o),we.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",te);for(let Y=0;Y<C.length;Y++){let ie=A[Y];ie!==null&&(A[Y]=null,C[Y].disconnect(ie))}F=null,G=null,f.reset();for(let Y in m)delete m[Y];e.setRenderTarget(v),p=null,d=null,u=null,s=null,x=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",H),s.addEventListener("inputsourceschange",te),M.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Pe=null,Le=null;M.depth&&(Le=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=M.stencil?rr:qs,Pe=M.stencil?sr:Li);let qe={colorFormat:t.RGBA8,depthFormat:Le,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Nn(d.textureWidth,d.textureHeight,{format:yn,type:wn,depthTexture:new Yr(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Nn(p.framebufferWidth,p.framebufferHeight,{format:yn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function te(Y){for(let ie=0;ie<Y.removed.length;ie++){let we=Y.removed[ie],Pe=A.indexOf(we);Pe>=0&&(A[Pe]=null,C[Pe].disconnect(we))}for(let ie=0;ie<Y.added.length;ie++){let we=Y.added[ie],Pe=A.indexOf(we);if(Pe===-1){for(let qe=0;qe<C.length;qe++)if(qe>=A.length){A.push(we),Pe=qe;break}else if(A[qe]===null){A[qe]=we,Pe=qe;break}if(Pe===-1)break}let Le=C[Pe];Le&&Le.connect(we)}}let Q=new z,_e=new z;function Se(Y,ie,we){Q.setFromMatrixPosition(ie.matrixWorld),_e.setFromMatrixPosition(we.matrixWorld);let Pe=Q.distanceTo(_e),Le=ie.projectionMatrix.elements,qe=we.projectionMatrix.elements,ut=Le[14]/(Le[10]-1),L=Le[14]/(Le[10]+1),se=(Le[9]+1)/Le[5],K=(Le[9]-1)/Le[5],j=(Le[8]-1)/Le[0],J=(qe[8]+1)/qe[0],Me=ut*j,ce=ut*J,ye=Pe/(-j+J),Qe=ye*-j;if(ie.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Qe),Y.translateZ(ye),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Le[10]===-1)Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let We=ut+ye,E=L+ye,y=Me-Qe,D=ce+(Pe-Qe),N=se*L/E*We,q=K*L/E*We;Y.projectionMatrix.makePerspective(y,D,N,q,We,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Ee(Y,ie){ie===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ie.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ie=Y.near,we=Y.far;f.texture!==null&&(f.depthNear>0&&(ie=f.depthNear),f.depthFar>0&&(we=f.depthFar)),P.near=b.near=T.near=ie,P.far=b.far=T.far=we,(F!==P.near||G!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,G=P.far),P.layers.mask=Y.layers.mask|6,T.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let Pe=Y.parent,Le=P.cameras;Ee(P,Pe);for(let qe=0;qe<Le.length;qe++)Ee(Le[qe],Pe);Le.length===2?Se(P,T,b):P.projectionMatrix.copy(T.projectionMatrix),Ve(Y,P,Pe)};function Ve(Y,ie,we){we===null?Y.matrix.copy(ie.matrixWorld):(Y.matrix.copy(we.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ie.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Da*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(P)},this.getCameraTexture=function(Y){return m[Y]};let tt=null;function rt(Y,ie){if(l=ie.getViewerPose(h||o),g=ie,l!==null){let we=l.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Pe=!1;we.length!==P.cameras.length&&(P.cameras.length=0,Pe=!0);for(let L=0;L<we.length;L++){let se=we[L],K=null;if(p!==null)K=p.getViewport(se);else{let J=u.getViewSubImage(d,se);K=J.viewport,L===0&&(e.setRenderTargetTextures(x,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(x))}let j=R[L];j===void 0&&(j=new jt,j.layers.enable(L),j.viewport=new Mt,R[L]=j),j.matrix.fromArray(se.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(se.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(K.x,K.y,K.width,K.height),L===0&&(P.matrix.copy(j.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Pe===!0&&P.cameras.push(j)}let Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let L=u.getDepthInformation(we[0]);L&&L.isValid&&L.texture&&f.init(L,s.renderState)}if(Le&&Le.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let L=0;L<we.length;L++){let se=we[L].camera;if(se){let K=m[se];K||(K=new $r,m[se]=K);let j=u.getCameraImage(se);K.sourceTexture=j}}}}for(let we=0;we<C.length;we++){let Pe=A[we],Le=C[we];Pe!==null&&Le!==void 0&&Le.update(Pe,ie,h||o)}tt&&tt(Y,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}let Je=new um;Je.setAnimationLoop(rt),this.setAnimationLoop=function(Y){tt=Y},this.dispose=function(){}}},fs=new _n,wv=new St;function Lv(n,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,au(n)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,M,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(f,m):m.isMeshToonMaterial?(r(f,m),u(f,m)):m.isMeshPhongMaterial?(r(f,m),l(f,m)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&p(f,m,x)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?c(f,m,M,v):m.isSpriteMaterial?h(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===Wt&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===Wt&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let M=e.get(m),v=M.envMap,x=M.envMapRotation;v&&(f.envMap.value=v,fs.copy(x),fs.x*=-1,fs.y*=-1,fs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),f.envMapRotation.value.setFromMatrix4(wv.makeRotationFromEuler(fs)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,M,v){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*M,f.scale.value=v*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function u(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,M){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let M=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Rv(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let x=v.program;i.uniformBlockBinding(M,x)}function h(M,v){let x=s[M.id];x===void 0&&(g(M),x=l(M),s[M.id]=x,M.addEventListener("dispose",f));let C=v.program;i.updateUBOMapping(M,C);let A=e.render.frame;r[M.id]!==A&&(d(M),r[M.id]=A)}function l(M){let v=u();M.__bindingPointIndex=v;let x=n.createBuffer(),C=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,x),x}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=s[M.id],x=M.uniforms,C=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,w=x.length;A<w;A++){let U=Array.isArray(x[A])?x[A]:[x[A]];for(let T=0,b=U.length;T<b;T++){let R=U[T];if(p(R,A,T,C)===!0){let P=R.__offset,F=Array.isArray(R.value)?R.value:[R.value],G=0;for(let W=0;W<F.length;W++){let H=F[W],te=_(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,P+G,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,G),G+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,v,x,C){let A=M.value,w=v+"_"+x;if(C[w]===void 0)return typeof A=="number"||typeof A=="boolean"?C[w]=A:C[w]=A.clone(),!0;{let U=C[w];if(typeof A=="number"||typeof A=="boolean"){if(U!==A)return C[w]=A,!0}else if(U.equals(A)===!1)return U.copy(A),!0}return!1}function g(M){let v=M.uniforms,x=0,C=16;for(let w=0,U=v.length;w<U;w++){let T=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,R=T.length;b<R;b++){let P=T[b],F=Array.isArray(P.value)?P.value:[P.value];for(let G=0,W=F.length;G<W;G++){let H=F[G],te=_(H),Q=x%C,_e=Q%te.boundary,Se=Q+_e;x+=_e,Se!==0&&C-Se<te.storage&&(x+=C-Se),P.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=x,x+=te.storage}}}let A=x%C;return A>0&&(x+=C-A),M.__size=x,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function f(M){let v=M.target;v.removeEventListener("dispose",f);let x=o.indexOf(v.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}var Kc=class{constructor(e={}){let{canvas:t=Dp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),f=null,m=null,M=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,C=!1;this._outputColorSpace=Ht;let A=0,w=0,U=null,T=-1,b=null,R=new Mt,P=new Mt,F=null,G=new $e(0),W=0,H=t.width,te=t.height,Q=1,_e=null,Se=null,Ee=new Mt(0,0,H,te),Ve=new Mt(0,0,H,te),tt=!1,rt=new Ks,Je=!1,Y=!1,ie=new St,we=new z,Pe=new Mt,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function ut(){return U===null?Q:1}let L=i;function se(S,O){return t.getContext(S,O)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",pe,!1),L===null){let O="webgl2";if(L=se(O,S),L===null)throw se(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let K,j,J,Me,ce,ye,Qe,We,E,y,D,N,q,V,re,$,oe,de,ne,fe,Ce,ge,ae,Oe;function I(){K=new qy(L),K.init(),ge=new Ev(L,K),j=new Vy(L,K,e,ge),J=new Sv(L,K),j.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),Me=new Jy(L),ce=new hv,ye=new Tv(L,K,J,ce,j,ge,Me),Qe=new Gy(x),We=new Qy(x),E=new i1(L),ae=new By(L,E),y=new Yy(L,E,Me,ae),D=new Ky(L,y,E,Me),ne=new jy(L,j,ye),$=new Hy(ce),N=new lv(x,Qe,We,K,j,ae,$),q=new Lv(x,ce),V=new fv,re=new yv(K),de=new ky(x,Qe,We,J,D,p,c),oe=new Mv(x,D,j),Oe=new Rv(L,Me,j,J),fe=new zy(L,K,Me),Ce=new $y(L,K,Me),Me.programs=N.programs,x.capabilities=j,x.extensions=K,x.properties=ce,x.renderLists=V,x.shadowMap=oe,x.state=J,x.info=Me}I();let he=new Eu(x,L);this.xr=he,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=K.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=K.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(S){S!==void 0&&(Q=S,this.setSize(H,te,!1))},this.getSize=function(S){return S.set(H,te)},this.setSize=function(S,O,X=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,te=O,t.width=Math.floor(S*Q),t.height=Math.floor(O*Q),X===!0&&(t.style.width=S+"px",t.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(H*Q,te*Q).floor()},this.setDrawingBufferSize=function(S,O,X){H=S,te=O,Q=X,t.width=Math.floor(S*X),t.height=Math.floor(O*X),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(Ee)},this.setViewport=function(S,O,X,Z){S.isVector4?Ee.set(S.x,S.y,S.z,S.w):Ee.set(S,O,X,Z),J.viewport(R.copy(Ee).multiplyScalar(Q).round())},this.getScissor=function(S){return S.copy(Ve)},this.setScissor=function(S,O,X,Z){S.isVector4?Ve.set(S.x,S.y,S.z,S.w):Ve.set(S,O,X,Z),J.scissor(P.copy(Ve).multiplyScalar(Q).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(S){J.setScissorTest(tt=S)},this.setOpaqueSort=function(S){_e=S},this.setTransparentSort=function(S){Se=S},this.getClearColor=function(S){return S.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,X=!0){let Z=0;if(S){let k=!1;if(U!==null){let me=U.texture.format;k=me===xc||me===yc||me===_c}if(k){let me=U.texture.type,Ae=me===wn||me===Li||me===nr||me===sr||me===mc||me===gc,Ue=de.getClearColor(),Re=de.getClearAlpha(),He=Ue.r,Xe=Ue.g,Be=Ue.b;Ae?(g[0]=He,g[1]=Xe,g[2]=Be,g[3]=Re,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=He,_[1]=Xe,_[2]=Be,_[3]=Re,L.clearBufferiv(L.COLOR,0,_))}else Z|=L.COLOR_BUFFER_BIT}O&&(Z|=L.DEPTH_BUFFER_BIT),X&&(Z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),de.dispose(),V.dispose(),re.dispose(),ce.dispose(),Qe.dispose(),We.dispose(),D.dispose(),ae.dispose(),Oe.dispose(),N.dispose(),he.dispose(),he.removeEventListener("sessionstart",Rn),he.removeEventListener("sessionend",kf),Fi.stop()};function ve(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let S=Me.autoReset,O=oe.enabled,X=oe.autoUpdate,Z=oe.needsUpdate,k=oe.type;I(),Me.autoReset=S,oe.enabled=O,oe.autoUpdate=X,oe.needsUpdate=Z,oe.type=k}function pe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ee(S){let O=S.target;O.removeEventListener("dispose",ee),Fe(O)}function Fe(S){Ye(S),ce.remove(S)}function Ye(S){let O=ce.get(S).programs;O!==void 0&&(O.forEach(function(X){N.releaseProgram(X)}),S.isShaderMaterial&&N.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,X,Z,k,me){O===null&&(O=Le);let Ae=k.isMesh&&k.matrixWorld.determinant()<0,Ue=p0(S,O,X,Z,k);J.setMaterial(Z,Ae);let Re=X.index,He=1;if(Z.wireframe===!0){if(Re=y.getWireframeAttribute(X),Re===void 0)return;He=2}let Xe=X.drawRange,Be=X.attributes.position,st=Xe.start*He,ft=(Xe.start+Xe.count)*He;me!==null&&(st=Math.max(st,me.start*He),ft=Math.min(ft,(me.start+me.count)*He)),Re!==null?(st=Math.max(st,0),ft=Math.min(ft,Re.count)):Be!=null&&(st=Math.max(st,0),ft=Math.min(ft,Be.count));let bt=ft-st;if(bt<0||bt===1/0)return;ae.setup(k,Z,Ue,X,Re);let mt,dt=fe;if(Re!==null&&(mt=E.get(Re),dt=Ce,dt.setIndex(mt)),k.isMesh)Z.wireframe===!0?(J.setLineWidth(Z.wireframeLinewidth*ut()),dt.setMode(L.LINES)):dt.setMode(L.TRIANGLES);else if(k.isLine){let ze=Z.linewidth;ze===void 0&&(ze=1),J.setLineWidth(ze*ut()),k.isLineSegments?dt.setMode(L.LINES):k.isLineLoop?dt.setMode(L.LINE_LOOP):dt.setMode(L.LINE_STRIP)}else k.isPoints?dt.setMode(L.POINTS):k.isSprite&&dt.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))dt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let ze=k._multiDrawStarts,_t=k._multiDrawCounts,ct=k._multiDrawCount,en=Re?E.get(Re).bytesPerElement:1,Cs=ce.get(Z).currentProgram.getUniforms();for(let tn=0;tn<ct;tn++)Cs.setValue(L,"_gl_DrawID",tn),dt.render(ze[tn]/en,_t[tn])}else if(k.isInstancedMesh)dt.renderInstances(st,bt,k.count);else if(X.isInstancedBufferGeometry){let ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,_t=Math.min(X.instanceCount,ze);dt.renderInstances(st,bt,_t)}else dt.render(st,bt)};function pt(S,O,X){S.transparent===!0&&S.side===Bn&&S.forceSinglePass===!1?(S.side=Wt,S.needsUpdate=!0,Go(S,O,X),S.side=ti,S.needsUpdate=!0,Go(S,O,X),S.side=Bn):Go(S,O,X)}this.compile=function(S,O,X=null){X===null&&(X=S),m=re.get(X),m.init(O),v.push(m),X.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),S!==X&&S.traverseVisible(function(k){k.isLight&&k.layers.test(O.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let Z=new Set;return S.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let me=k.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){let Ue=me[Ae];pt(Ue,X,k),Z.add(Ue)}else pt(me,X,k),Z.add(me)}),m=v.pop(),Z},this.compileAsync=function(S,O,X=null){let Z=this.compile(S,O,X);return new Promise(k=>{function me(){if(Z.forEach(function(Ae){ce.get(Ae).currentProgram.isReady()&&Z.delete(Ae)}),Z.size===0){k(S);return}setTimeout(me,10)}K.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let lt=null;function Zn(S){lt&&lt(S)}function Rn(){Fi.stop()}function kf(){Fi.start()}let Fi=new um;Fi.setAnimationLoop(Zn),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(S){lt=S,he.setAnimationLoop(S),S===null?Fi.stop():Fi.start()},he.addEventListener("sessionstart",Rn),he.addEventListener("sessionend",kf),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,O,U),m=re.get(S,v.length),m.init(O),v.push(m),ie.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),rt.setFromProjectionMatrix(ie,Tn,O.reversedDepth),Y=this.localClippingEnabled,Je=$.init(this.clippingPlanes,Y),f=V.get(S,M.length),f.init(),M.push(f),he.enabled===!0&&he.isPresenting===!0){let me=x.xr.getDepthSensingMesh();me!==null&&Dl(me,O,-1/0,x.sortObjects)}Dl(S,O,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(_e,Se),qe=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,qe&&de.addToRenderList(f,S),this.info.render.frame++,Je===!0&&$.beginShadows();let X=m.state.shadowsArray;oe.render(X,S,O),Je===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=f.opaque,k=f.transmissive;if(m.setupLights(),O.isArrayCamera){let me=O.cameras;if(k.length>0)for(let Ae=0,Ue=me.length;Ae<Ue;Ae++){let Re=me[Ae];zf(Z,k,S,Re)}qe&&de.render(S);for(let Ae=0,Ue=me.length;Ae<Ue;Ae++){let Re=me[Ae];Bf(f,S,Re,Re.viewport)}}else k.length>0&&zf(Z,k,S,O),qe&&de.render(S),Bf(f,S,O);U!==null&&w===0&&(ye.updateMultisampleRenderTarget(U),ye.updateRenderTargetMipmap(U)),S.isScene===!0&&S.onAfterRender(x,S,O),ae.resetDefaultState(),T=-1,b=null,v.pop(),v.length>0?(m=v[v.length-1],Je===!0&&$.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?f=M[M.length-1]:f=null};function Dl(S,O,X,Z){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||rt.intersectsSprite(S)){Z&&Pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(ie);let Ae=D.update(S),Ue=S.material;Ue.visible&&f.push(S,Ae,Ue,X,Pe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||rt.intersectsObject(S))){let Ae=D.update(S),Ue=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pe.copy(S.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Pe.copy(Ae.boundingSphere.center)),Pe.applyMatrix4(S.matrixWorld).applyMatrix4(ie)),Array.isArray(Ue)){let Re=Ae.groups;for(let He=0,Xe=Re.length;He<Xe;He++){let Be=Re[He],st=Ue[Be.materialIndex];st&&st.visible&&f.push(S,Ae,st,X,Pe.z,Be)}}else Ue.visible&&f.push(S,Ae,Ue,X,Pe.z,null)}}let me=S.children;for(let Ae=0,Ue=me.length;Ae<Ue;Ae++)Dl(me[Ae],O,X,Z)}function Bf(S,O,X,Z){let k=S.opaque,me=S.transmissive,Ae=S.transparent;m.setupLightsView(X),Je===!0&&$.setGlobalState(x.clippingPlanes,X),Z&&J.viewport(R.copy(Z)),k.length>0&&Ho(k,O,X),me.length>0&&Ho(me,O,X),Ae.length>0&&Ho(Ae,O,X),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function zf(S,O,X,Z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new Nn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?ir:wn,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let me=m.state.transmissionRenderTarget[Z.id],Ae=Z.viewport||R;me.setSize(Ae.z*x.transmissionResolutionScale,Ae.w*x.transmissionResolutionScale);let Ue=x.getRenderTarget(),Re=x.getActiveCubeFace(),He=x.getActiveMipmapLevel();x.setRenderTarget(me),x.getClearColor(G),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),qe&&de.render(X);let Xe=x.toneMapping;x.toneMapping=oi;let Be=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),Je===!0&&$.setGlobalState(x.clippingPlanes,Z),Ho(S,X,Z),ye.updateMultisampleRenderTarget(me),ye.updateRenderTargetMipmap(me),K.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let ft=0,bt=O.length;ft<bt;ft++){let mt=O[ft],dt=mt.object,ze=mt.geometry,_t=mt.material,ct=mt.group;if(_t.side===Bn&&dt.layers.test(Z.layers)){let en=_t.side;_t.side=Wt,_t.needsUpdate=!0,Vf(dt,X,Z,ze,_t,ct),_t.side=en,_t.needsUpdate=!0,st=!0}}st===!0&&(ye.updateMultisampleRenderTarget(me),ye.updateRenderTargetMipmap(me))}x.setRenderTarget(Ue,Re,He),x.setClearColor(G,W),Be!==void 0&&(Z.viewport=Be),x.toneMapping=Xe}function Ho(S,O,X){let Z=O.isScene===!0?O.overrideMaterial:null;for(let k=0,me=S.length;k<me;k++){let Ae=S[k],Ue=Ae.object,Re=Ae.geometry,He=Ae.group,Xe=Ae.material;Xe.allowOverride===!0&&Z!==null&&(Xe=Z),Ue.layers.test(X.layers)&&Vf(Ue,O,X,Re,Xe,He)}}function Vf(S,O,X,Z,k,me){S.onBeforeRender(x,O,X,Z,k,me),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(x,O,X,Z,S,me),k.transparent===!0&&k.side===Bn&&k.forceSinglePass===!1?(k.side=Wt,k.needsUpdate=!0,x.renderBufferDirect(X,O,Z,k,S,me),k.side=ti,k.needsUpdate=!0,x.renderBufferDirect(X,O,Z,k,S,me),k.side=Bn):x.renderBufferDirect(X,O,Z,k,S,me),S.onAfterRender(x,O,X,Z,k,me)}function Go(S,O,X){O.isScene!==!0&&(O=Le);let Z=ce.get(S),k=m.state.lights,me=m.state.shadowsArray,Ae=k.state.version,Ue=N.getParameters(S,k.state,me,O,X),Re=N.getProgramCacheKey(Ue),He=Z.programs;Z.environment=S.isMeshStandardMaterial?O.environment:null,Z.fog=O.fog,Z.envMap=(S.isMeshStandardMaterial?We:Qe).get(S.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,He===void 0&&(S.addEventListener("dispose",ee),He=new Map,Z.programs=He);let Xe=He.get(Re);if(Xe!==void 0){if(Z.currentProgram===Xe&&Z.lightsStateVersion===Ae)return Gf(S,Ue),Xe}else Ue.uniforms=N.getUniforms(S),S.onBeforeCompile(Ue,x),Xe=N.acquireProgram(Ue,Re),He.set(Re,Xe),Z.uniforms=Ue.uniforms;let Be=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Be.clippingPlanes=$.uniform),Gf(S,Ue),Z.needsLights=g0(S),Z.lightsStateVersion=Ae,Z.needsLights&&(Be.ambientLightColor.value=k.state.ambient,Be.lightProbe.value=k.state.probe,Be.directionalLights.value=k.state.directional,Be.directionalLightShadows.value=k.state.directionalShadow,Be.spotLights.value=k.state.spot,Be.spotLightShadows.value=k.state.spotShadow,Be.rectAreaLights.value=k.state.rectArea,Be.ltc_1.value=k.state.rectAreaLTC1,Be.ltc_2.value=k.state.rectAreaLTC2,Be.pointLights.value=k.state.point,Be.pointLightShadows.value=k.state.pointShadow,Be.hemisphereLights.value=k.state.hemi,Be.directionalShadowMap.value=k.state.directionalShadowMap,Be.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Be.spotShadowMap.value=k.state.spotShadowMap,Be.spotLightMatrix.value=k.state.spotLightMatrix,Be.spotLightMap.value=k.state.spotLightMap,Be.pointShadowMap.value=k.state.pointShadowMap,Be.pointShadowMatrix.value=k.state.pointShadowMatrix),Z.currentProgram=Xe,Z.uniformsList=null,Xe}function Hf(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=lr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Gf(S,O){let X=ce.get(S);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function p0(S,O,X,Z,k){O.isScene!==!0&&(O=Le),ye.resetTextureUnits();let me=O.fog,Ae=Z.isMeshStandardMaterial?O.environment:null,Ue=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:ns,Re=(Z.isMeshStandardMaterial?We:Qe).get(Z.envMap||Ae),He=Z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Xe=!!X.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Be=!!X.morphAttributes.position,st=!!X.morphAttributes.normal,ft=!!X.morphAttributes.color,bt=oi;Z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(bt=x.toneMapping);let mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,dt=mt!==void 0?mt.length:0,ze=ce.get(Z),_t=m.state.lights;if(Je===!0&&(Y===!0||S!==b)){let Vt=S===b&&Z.id===T;$.setState(Z,S,Vt)}let ct=!1;Z.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==_t.state.version||ze.outputColorSpace!==Ue||k.isBatchedMesh&&ze.batching===!1||!k.isBatchedMesh&&ze.batching===!0||k.isBatchedMesh&&ze.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ze.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ze.instancing===!1||!k.isInstancedMesh&&ze.instancing===!0||k.isSkinnedMesh&&ze.skinning===!1||!k.isSkinnedMesh&&ze.skinning===!0||k.isInstancedMesh&&ze.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ze.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ze.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ze.instancingMorph===!1&&k.morphTexture!==null||ze.envMap!==Re||Z.fog===!0&&ze.fog!==me||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==$.numPlanes||ze.numIntersection!==$.numIntersection)||ze.vertexAlphas!==He||ze.vertexTangents!==Xe||ze.morphTargets!==Be||ze.morphNormals!==st||ze.morphColors!==ft||ze.toneMapping!==bt||ze.morphTargetsCount!==dt)&&(ct=!0):(ct=!0,ze.__version=Z.version);let en=ze.currentProgram;ct===!0&&(en=Go(Z,O,k));let Cs=!1,tn=!1,Sr=!1,yt=en.getUniforms(),fn=ze.uniforms;if(J.useProgram(en.program)&&(Cs=!0,tn=!0,Sr=!0),Z.id!==T&&(T=Z.id,tn=!0),Cs||b!==S){J.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),yt.setValue(L,"projectionMatrix",S.projectionMatrix),yt.setValue(L,"viewMatrix",S.matrixWorldInverse);let $t=yt.map.cameraPosition;$t!==void 0&&$t.setValue(L,we.setFromMatrixPosition(S.matrixWorld)),j.logarithmicDepthBuffer&&yt.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&yt.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,tn=!0,Sr=!0)}if(k.isSkinnedMesh){yt.setOptional(L,k,"bindMatrix"),yt.setOptional(L,k,"bindMatrixInverse");let Vt=k.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),yt.setValue(L,"boneTexture",Vt.boneTexture,ye))}k.isBatchedMesh&&(yt.setOptional(L,k,"batchingTexture"),yt.setValue(L,"batchingTexture",k._matricesTexture,ye),yt.setOptional(L,k,"batchingIdTexture"),yt.setValue(L,"batchingIdTexture",k._indirectTexture,ye),yt.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&yt.setValue(L,"batchingColorTexture",k._colorsTexture,ye));let dn=X.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&ne.update(k,X,en),(tn||ze.receiveShadow!==k.receiveShadow)&&(ze.receiveShadow=k.receiveShadow,yt.setValue(L,"receiveShadow",k.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(fn.envMap.value=Re,fn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&O.environment!==null&&(fn.envMapIntensity.value=O.environmentIntensity),tn&&(yt.setValue(L,"toneMappingExposure",x.toneMappingExposure),ze.needsLights&&m0(fn,Sr),me&&Z.fog===!0&&q.refreshFogUniforms(fn,me),q.refreshMaterialUniforms(fn,Z,Q,te,m.state.transmissionRenderTarget[S.id]),lr.upload(L,Hf(ze),fn,ye)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(lr.upload(L,Hf(ze),fn,ye),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&yt.setValue(L,"center",k.center),yt.setValue(L,"modelViewMatrix",k.modelViewMatrix),yt.setValue(L,"normalMatrix",k.normalMatrix),yt.setValue(L,"modelMatrix",k.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Vt=Z.uniformsGroups;for(let $t=0,Ul=Vt.length;$t<Ul;$t++){let Oi=Vt[$t];Oe.update(Oi,en),Oe.bind(Oi,en)}}return en}function m0(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function g0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(S,O,X){let Z=ce.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ce.get(S.texture).__webglTexture=O,ce.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:X,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let X=ce.get(S);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0};let _0=L.createFramebuffer();this.setRenderTarget=function(S,O=0,X=0){U=S,A=O,w=X;let Z=!0,k=null,me=!1,Ae=!1;if(S){let Re=ce.get(S);if(Re.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(L.FRAMEBUFFER,null),Z=!1;else if(Re.__webglFramebuffer===void 0)ye.setupRenderTarget(S);else if(Re.__hasExternalTextures)ye.rebindTextures(S,ce.get(S.texture).__webglTexture,ce.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Be=S.depthTexture;if(Re.__boundDepthTexture!==Be){if(Be!==null&&ce.has(Be)&&(S.width!==Be.image.width||S.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(S)}}let He=S.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ae=!0);let Xe=ce.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xe[O])?k=Xe[O][X]:k=Xe[O],me=!0):S.samples>0&&ye.useMultisampledRTT(S)===!1?k=ce.get(S).__webglMultisampledFramebuffer:Array.isArray(Xe)?k=Xe[X]:k=Xe,R.copy(S.viewport),P.copy(S.scissor),F=S.scissorTest}else R.copy(Ee).multiplyScalar(Q).floor(),P.copy(Ve).multiplyScalar(Q).floor(),F=tt;if(X!==0&&(k=_0),J.bindFramebuffer(L.FRAMEBUFFER,k)&&Z&&J.drawBuffers(S,k),J.viewport(R),J.scissor(P),J.setScissorTest(F),me){let Re=ce.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Re.__webglTexture,X)}else if(Ae){let Re=O;for(let He=0;He<S.textures.length;He++){let Xe=ce.get(S.textures[He]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+He,Xe.__webglTexture,X,Re)}}else if(S!==null&&X!==0){let Re=ce.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Re.__webglTexture,X)}T=-1},this.readRenderTargetPixels=function(S,O,X,Z,k,me,Ae,Ue=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ae!==void 0&&(Re=Re[Ae]),Re){J.bindFramebuffer(L.FRAMEBUFFER,Re);try{let He=S.textures[Ue],Xe=He.format,Be=He.type;if(!j.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-Z&&X>=0&&X<=S.height-k&&(S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ue),L.readPixels(O,X,Z,k,ge.convert(Xe),ge.convert(Be),me))}finally{let He=U!==null?ce.get(U).__webglFramebuffer:null;J.bindFramebuffer(L.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(S,O,X,Z,k,me,Ae,Ue=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=ce.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ae!==void 0&&(Re=Re[Ae]),Re)if(O>=0&&O<=S.width-Z&&X>=0&&X<=S.height-k){J.bindFramebuffer(L.FRAMEBUFFER,Re);let He=S.textures[Ue],Xe=He.format,Be=He.type;if(!j.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.bufferData(L.PIXEL_PACK_BUFFER,me.byteLength,L.STREAM_READ),S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ue),L.readPixels(O,X,Z,k,ge.convert(Xe),ge.convert(Be),0);let ft=U!==null?ce.get(U).__webglFramebuffer:null;J.bindFramebuffer(L.FRAMEBUFFER,ft);let bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Up(L,bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,st),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,me),L.deleteBuffer(st),L.deleteSync(bt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,X=0){let Z=Math.pow(2,-X),k=Math.floor(S.image.width*Z),me=Math.floor(S.image.height*Z),Ae=O!==null?O.x:0,Ue=O!==null?O.y:0;ye.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Ae,Ue,k,me),J.unbindTexture()};let y0=L.createFramebuffer(),x0=L.createFramebuffer();this.copyTextureToTexture=function(S,O,X=null,Z=null,k=0,me=null){me===null&&(k!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=k,k=0):me=0);let Ae,Ue,Re,He,Xe,Be,st,ft,bt,mt=S.isCompressedTexture?S.mipmaps[me]:S.image;if(X!==null)Ae=X.max.x-X.min.x,Ue=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,He=X.min.x,Xe=X.min.y,Be=X.isBox3?X.min.z:0;else{let dn=Math.pow(2,-k);Ae=Math.floor(mt.width*dn),Ue=Math.floor(mt.height*dn),S.isDataArrayTexture?Re=mt.depth:S.isData3DTexture?Re=Math.floor(mt.depth*dn):Re=1,He=0,Xe=0,Be=0}Z!==null?(st=Z.x,ft=Z.y,bt=Z.z):(st=0,ft=0,bt=0);let dt=ge.convert(O.format),ze=ge.convert(O.type),_t;O.isData3DTexture?(ye.setTexture3D(O,0),_t=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ye.setTexture2DArray(O,0),_t=L.TEXTURE_2D_ARRAY):(ye.setTexture2D(O,0),_t=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let ct=L.getParameter(L.UNPACK_ROW_LENGTH),en=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Cs=L.getParameter(L.UNPACK_SKIP_PIXELS),tn=L.getParameter(L.UNPACK_SKIP_ROWS),Sr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,mt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,He),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Be);let yt=S.isDataArrayTexture||S.isData3DTexture,fn=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let dn=ce.get(S),Vt=ce.get(O),$t=ce.get(dn.__renderTarget),Ul=ce.get(Vt.__renderTarget);J.bindFramebuffer(L.READ_FRAMEBUFFER,$t.__webglFramebuffer),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ul.__webglFramebuffer);for(let Oi=0;Oi<Re;Oi++)yt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(S).__webglTexture,k,Be+Oi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ce.get(O).__webglTexture,me,bt+Oi)),L.blitFramebuffer(He,Xe,Ae,Ue,st,ft,Ae,Ue,L.DEPTH_BUFFER_BIT,L.NEAREST);J.bindFramebuffer(L.READ_FRAMEBUFFER,null),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||S.isRenderTargetTexture||ce.has(S)){let dn=ce.get(S),Vt=ce.get(O);J.bindFramebuffer(L.READ_FRAMEBUFFER,y0),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,x0);for(let $t=0;$t<Re;$t++)yt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,dn.__webglTexture,k,Be+$t):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dn.__webglTexture,k),fn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Vt.__webglTexture,me,bt+$t):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Vt.__webglTexture,me),k!==0?L.blitFramebuffer(He,Xe,Ae,Ue,st,ft,Ae,Ue,L.COLOR_BUFFER_BIT,L.NEAREST):fn?L.copyTexSubImage3D(_t,me,st,ft,bt+$t,He,Xe,Ae,Ue):L.copyTexSubImage2D(_t,me,st,ft,He,Xe,Ae,Ue);J.bindFramebuffer(L.READ_FRAMEBUFFER,null),J.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else fn?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(_t,me,st,ft,bt,Ae,Ue,Re,dt,ze,mt.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(_t,me,st,ft,bt,Ae,Ue,Re,dt,mt.data):L.texSubImage3D(_t,me,st,ft,bt,Ae,Ue,Re,dt,ze,mt):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,me,st,ft,Ae,Ue,dt,ze,mt.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,me,st,ft,mt.width,mt.height,dt,mt.data):L.texSubImage2D(L.TEXTURE_2D,me,st,ft,Ae,Ue,dt,ze,mt);L.pixelStorei(L.UNPACK_ROW_LENGTH,ct),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,en),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Cs),L.pixelStorei(L.UNPACK_SKIP_ROWS,tn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Sr),me===0&&O.generateMipmaps&&L.generateMipmap(_t),J.unbindTexture()},this.initRenderTarget=function(S){ce.get(S).__webglFramebuffer===void 0&&ye.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ye.setTextureCube(S,0):S.isData3DTexture?ye.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ye.setTexture2DArray(S,0):ye.setTexture2D(S,0),J.unbindTexture()},this.resetState=function(){A=0,w=0,U=null,J.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Xt=n=>Number.isInteger(n)&&n>=0&&n<25,ur=n=>[n%5-2,(Math.floor(n/5)-2)*1.3];function Ri(n,e){let t=document.createElement("canvas");return t.width=n,t.height=e,t.getContext("2d")}function tl(n){return()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296}function _m(n,e,t){let{width:i,height:s}=n.canvas,r=n.getImageData(0,0,i,s);for(let o=0;o<r.data.length;o+=4){let a=(e()-.5)*t;r.data[o]+=a,r.data[o+1]+=a,r.data[o+2]+=a}n.putImageData(r,0,0)}function ym(){let n=Ri(1024,1024),e=tl(391),t=1024;n.fillStyle="#4e3027",n.fillRect(0,0,t,t);let i=["#ffe4ad","#240d0b","#240d0b","#af643b","#f7b378"];for(let s=-60;s<1080;s+=e()+.3){let r=e()*4+1,o=e()*4;n.globalAlpha=e()*.12,n.strokeStyle=i[e()*5|0],n.lineWidth=e()*2+.4,n.beginPath();for(let a=-10;a<1040;a+=9){let c=Math.sin(a/107+s*.014)*r+Math.cos(a/59)*o+Math.sin(a/320+s*.02)*8,h=18*Math.exp(-(((a-465)/140)**2+((s-540)/52)**2))*Math.sin((s-540)/23);n.lineTo(a,s+c+h+e())}n.stroke()}for(let s=84;s<t;s+=203)n.globalAlpha=.42,n.fillStyle="#210d07",n.fillRect(0,s,t,3),n.fillStyle="#ffc488",n.globalAlpha=.17,n.fillRect(0,s+3,t,1);return _m(n,e,14),n.canvas}function xm(n){let e=Ri(1200,1560),t=tl(945),i="#553b27";e.scale(2.4,2.4),e.lineJoin=e.lineCap="round";function s(f,m=i,M=.7,v=null){let x=new Path2D(f);v&&(e.fillStyle=v,e.fill(x)),M&&(e.strokeStyle=m,e.lineWidth=M,e.stroke(x))}function r(f,m,M,v){e.save(),e.translate(f,m),e.scale(M,M),v(),e.restore()}function o(f,m,M,v){let x=e.createRadialGradient(f,m,0,f,m,M);x.addColorStop(0,v),x.addColorStop(1,v+"00"),e.fillStyle=x,e.fillRect(f-M,m-M,2*M,2*M)}e.fillStyle="#d9bc87",e.fillRect(0,0,500,650),o(38,30,210,"#b1b6a8"),o(448,105,245,"#a68862"),o(151,500,240,"#deb879"),o(455,524,205,"#919567");for(let f=0;f<430;f++)e.globalAlpha=.15+t()*.14,o(t()*500,t()*650,t()*63+14,["#766749","#fbe5ae","#9a8559","#f2d9aa"][f%4]);e.globalAlpha=1;let a="M -4 134 Q24 143 48 113 T118 77 T140 -6";s(a,i,1,"#8da6a1"),s(a,"#f8e7b6",3),s(a,i,.85);for(let f=0;f<146;f++){let m=t()*142,M=t()*139;m+M>139||m>76&&M>68||r(m,M,.5+t(),()=>s("M-4 1Q-2 1 0 0T4 1",f%3?"#ece1bb":"#5c7469",.65))}let c=["M-2 221 Q66 238 62 171T110 114T158 65T247 153T355 69T502 177","M-4 335Q92 326 133 359T240 331T319 256T426 325T510 363","M-5 532 Q87 483 113 560T168 581Q267 529 324 553T438 570T508 515","M217 -10 Q184 105 246 143T266 268T262 390T216 539T187 670","M100 91 Q144 169 157 212T131 349T80 414T128 556","M321 -3 Q306 186 389 157T437 293T386 455T366 596T413 659"];for(let f of c)s(f,"#8f683d",5),s(f,"#f7dda5",4),e.setLineDash([1.8,3]),s(f,"#946c41",.8),e.setLineDash([]);let h="M427 -6C398 57 464 105 399 131S305 197 320 244 S302 324 351 373 S298 427 282 471 S234 527 301 558 S285 620 328 660",l="M513 493 C478 438 441 469 392 432 S361 395 351 373";for(let[f,m]of[[h,11],[l,6]])s(f,"#886844",m+3),s(f,"#f0dab0",m+1),s(f,"#769690",m),e.setLineDash([10,14,6,11]),s(f,"#d7dbc3",1),e.setLineDash([]);function u(f,m,M){r(f,m,.95,()=>{e.rotate(M),s("M-13 -5 Q-1 -8 13 -5 L13 5 Q0 8 -13 5Z",i,.9,"#ba8c52");for(let v=-11;v<=11;v+=2.5)s("M"+v+" -5v10",i,.5);s("M-13 -4 Q0 -7 13 -4","#fce8b1",1.3)})}u(410,125,.84),u(322,256,.1),u(352,402,.43),u(281,545,-.4),u(302,615,-.1);function d(){s("M0 0l5 1 6 -2 -6 -2Z","#604d33",0,"#67562e58"),s("M0 -15Q0 -11 -4 -6L-2 -7L-6 -3Q-3 -1 0 -2T6 -3L2 -7L4 -6Q1 -10 0 -15Z",i,.75,t()<.6?"#81805b":"#6e7752"),s("M0 1V-12 M-1 -6L-3 -4M1 -8L4 -4",i,.56),s("M-1 -11l-2 4","#d5d08c",1)}function p(){let f=29+t()*21;s("M-29 1 Q-18 -8 -12 -19 L-9 -18 L0 -"+f+" L7 -24 L11 -23 Q15 -10 30 0",i,.85,"#baa078"),s("M0 -"+(f-1)+" L-5 -18 L-9 -13L-7 -11L-15 -4L-7 -12L-2 -7L0 -11L6 -4L4 -15L10 -10L5 -21Z",i,.4,"#e7ce99");for(let m=0;m<11;m++){let M=m*1.95,v=Math.max(-f+4,-f+2.7*M+2);v<=-5&&s("M"+M+" "+v+"l-1.5 6 3 4 -1 3",i,.44)}}function g(){s("M-7 -4L0 3L16 -1L7 -6",i,0,"#6e593e77"),s("M-7 -7L-7 0L0 2L7 0V-7Z",i,.7,"#e4c99b"),s("M-9 -7L-4 -14L5 -14L10 -7L0 -6L-5 -12L-8 -6Z",i,.9,t()<.5?"#9e522f":"#786046"),s("M0 -6V1 M-5 0V-5H-3V0M3 -3V-4H5V-3Z",i,.8,"#563223"),s("M-3 -13L1 -8M0 -13L4 -8M3 -13L7 -8","#e7b078",.56)}for(let f=0;f<2550;f++){let m=t()*500,M=t()*650;m+M<167||r(m,M,.35+t()*.75,()=>s(f%3?"M-1 0h3":"M-2 -1L0 0L1 -3M1 0L3 -2","#6147308f",.6))}function _(f,m,M,v,x,C,A){let w=[];for(let U=0;U<x;U++){let T=t()*6.283,b=Math.sqrt(t());w.push([f+Math.cos(T)*b*M,m+Math.sin(T)*b*v])}w.sort((U,T)=>U[1]-T[1]).forEach(([U,T])=>r(U,T,A*(.67+t()*.6),C))}for(let[f,m,M,v,x]of[[208,39,87,30,12],[326,96,68,52,12],[461,169,46,77,8],[60,379,42,43,6],[186,618,71,55,7],[37,617,61,50,7]])_(f,m,M,v,x,p,.98);for(let[f,m,M,v,x]of[[119,196,35,61,42],[27,178,32,24,21],[255,206,32,61,42],[375,210,18,45,25],[470,363,40,62,61],[25,280,20,56,24],[174,359,35,35,29],[446,589,49,61,100],[31,475,46,31,38],[355,503,27,38,30],[238,559,23,33,25],[273,95,34,25,24],[105,274,33,17,15]])_(f,m,M,v,x,d,.95);for(let[f,m]of[[80,147],[173,125],[439,57],[207,248],[85,330],[278,320],[416,306],[374,406],[167,455],[84,559],[196,502],[276,612],[394,631]])_(f,m,27,17,6,g,1);r(30,59,1,()=>{s("M-9 1L0 -2L10 1L3 6H-6Z",i,1,"#8d462c"),s("M-1 0V-22L13 -5H0M-3 -16L-9 -4H-3Z",i,.96,"#fff3c6")}),r(70,109,1,()=>{s("M-7 0L-3 -26H3L7 0Z",i,1,"#ead4a8"),s("M-5 -29L0 -35L5 -29ZM-4 -28H4V-23H-4Z",i,1,"#91462d"),s("M-5 -27H5","#ffc863",2),s("M-3 -8L4 -10M-2 -16L3 -18",i,2)}),r(250,325,1.35,()=>{s("M-22 10L-3 17L24 9L19 -4L-18 -4Z",i,.8,"#957748");for(let[f,m]of[[0,-12],[-12,-4],[13,-6],[0,1]])r(f,m,1,()=>{s("M-5 6L-5 -9H5V6Z",i,.7,"#f1d29f"),s("M-7 -9L0 -23L7 -9Z",i,.85,"#844431"),s("M-1 -6V-2M2 -6V-2M0 -23V-28L8 -27L0 -25",i,1,"#943b2a")});s("M-19 6V-3L-14 -3V1L-9 0V-4H-6V0H5V-4H9V0H14V-4H19V6L0 12Z",i,1,"#deb681"),s("M-3 11V6Q0 2 3 6V11",i,.8,i)}),r(95,453,1.15,()=>{s("M-9 4L-5 -19L5 -19L9 4Z",i,1,"#dbbc83"),s("M-7 -19L0 -27L7 -19Z",i,1,"#9d5c48"),e.translate(0,-15),e.rotate(.43);for(let f=0;f<4;f++)e.rotate(Math.PI/2),s("M0 0V-21H4V-6H0M0 -11H4M0 -16H4",i,1,"#f6dfb2")});for(let f of n){if(!Xt(f))continue;let[m,M]=ur(f);r(m*100+250,M*100+325,1,()=>{o(0,0,37,"#facf72"),e.strokeStyle="#fff4cc",e.lineWidth=2,e.beginPath(),e.arc(0,0,23,0,2*Math.PI),e.stroke();let v="M-10 8Q-20 2 -12 -9L-8 -3Q-9 -10 0 -21Q1 -13 8 -7L10 -13Q18 -1 10 8Z M-15 9L12 16L14 12L-13 6Z M-14 12L13 6L15 10L-12 16Z";s(v,"#fceab8",4,"#91391d"),s(v,i,1),s("M-4 7Q-8 1 0 -6L1 1L5 -1Q7 5 4 7Z","#fbd56c",0,"#ffce6c")})}for(let f=1;f<5;f++)s("M"+100*f+" 0v650M0 "+130*f+"h500","#513819b0",1.5),s("M"+(100*f+.6)+" 0v650M0 "+(130*f+.6)+"h500","#fff0cd",.6);return e.strokeStyle="#664327",e.lineWidth=3,e.strokeRect(0,0,500,650),e.lineWidth=.7,e.strokeRect(3,3,494,644),_m(e,t,28),e.canvas}var Pv=[[16,96,15,83,10,70,12,52,22,41,18,29,9,22,14,15,26,14,35,3,63,2,71,13,90,17,92,26,78,32,73,42,83,52,89,71,80,80,81,96,64,99,49,97,39,99],[9,96,13,86,7,60,13,48,18,46,14,23,6,17,13,6,30,10,55,4,65,10,81,12,79,23,67,27,76,36,67,42,71,48,86,43,94,49,89,61,77,65,75,77,82,94,74,99,51,98,34,99],[6,95,10,86,5,75,12,51,20,45,13,34,17,20,34,6,53,3,72,8,82,25,75,42,83,51,92,75,90,96,60,98,41,97,22,99],[8,96,11,84,4,69,6,50,13,45,12,30,5,26,7,17,19,13,26,4,53,3,68,12,80,11,88,21,76,29,78,40,88,52,95,69,84,81,80,96,68,99,43,98,24,99],[7,96,13,81,10,62,16,45,20,38,9,32,7,24,23,19,35,4,60,4,67,11,84,3,82,19,93,24,85,33,72,38,71,51,86,66,85,78,73,85,81,97,59,99,46,97,24,99],[3,18,14,21,25,34,42,41,46,27,57,23,65,31,61,40,78,31,91,17,99,17,95,42,86,57,69,62,57,67,64,81,53,92,31,85,39,67,32,61,15,58,3,42]],Iv="#261817",Dv=[["M14 21Q28 30 78 23Q94 21 78 19Q67 18 63 9Q48 6 39 10Q34 16 14 21 M32 16Q51 21 68 16 M35 13Q43 18 57 15 M25 23Q20 37 36 43L44 40 M74 24Q73 34 67 38 M36 27Q32 38 47 43Q61 49 66 30 M45 43L39 49L48 53L55 46L61 51L65 45","M28 46Q19 51 20 69L34 75L59 76L75 71Q84 53 67 48 M24 58L35 64 M70 55L77 60 M29 75L28 86L23 91Q26 95 44 91L45 77 M54 75L58 91Q77 95 75 90L68 84L67 74 M29 83L43 83 M57 83L67 81","M31 52L49 57L66 49L69 68L50 74L33 68Z M49 57L50 74M34 58L46 61M35 62L46 65M54 60L64 56M54 65L64 61 M21 65L30 61L35 66L30 70M69 59L77 63L75 68L69 65"],["M13 14L28 19L37 11L56 9L72 16L59 22Q28 30 13 14 M25 20L28 36L34 31L36 40L43 38L50 45L62 39 Q67 38 61 32L69 31L57 23 M37 25Q35 33 46 36L53 36L62 33 M56 28L65 31 M32 40L27 47L43 52L53 46L61 52L65 45","M30 47Q16 50 15 69L25 77L33 68L28 65L30 58M65 48L77 56L88 48L84 56L72 61L62 59 M35 47L25 79L68 79L61 48 M33 66L67 64L67 69L31 71Z M34 79L32 86L24 92H43L45 80M55 80L62 91L75 92L67 85L66 77","M21 73L17 91 M43 66h8v5h-8Z M43 52L55 62L54 52 M35 48L65 74M63 49L53 58M57 30L65 32"],["M22 37Q16 19 44 10Q70 5 76 27L66 47L59 49Q55 45 41 44Z M27 35Q43 29 55 16L66 32Q59 48 39 40L31 43L30 37 M45 25L35 19 M33 31L28 25 M56 39Q64 40 67 34","M34 44Q26 51 23 60L16 80Q47 90 83 81L68 49M29 82L24 93H42L43 85 M55 85L57 93H78L68 83 M59 48Q79 63 69 66L57 63 M21 55L54 51L50 74L26 75Z M22 58Q36 34 53 55 M28 55Q35 45 49 54","M22 61L52 58M24 66L51 63M25 70L50 68M27 55L33 73M35 55L39 74M43 53L45 73 M69 36L64 54L68 49L76 56L70 41 M58 69L61 79"],["M11 22Q38 28 80 20L58 17L52 10H29L26 18Z M22 19Q37 23 62 18 M25 25Q10 30 25 42Q18 42 17 51Q24 56 30 49 M61 24Q72 32 63 40L72 45 M25 35L33 26L47 29L52 26L63 33 M32 30Q30 52 59 42L62 33 M36 43L32 50L40 54L48 46L53 51","M28 48Q10 54 14 72L26 76L33 69 M21 57L32 64 M32 54L32 77L51 76 M31 76L30 87L22 92L40 93L43 77 M47 79L49 92L67 91L59 85L60 76 M48 65Q48 77 66 78Q83 78 87 63Q85 48 73 48L59 50Q52 54 48 65 M58 50L47 46L47 60L52 58 M78 49Q90 44 90 60L84 57","M57 60l3 2M76 60l-3 2 M64 65L69 65L66 68Z M66 68Q61 73 58 68M66 68Q70 73 75 68M24 32L27 36 M38 56L39 70"],["M13 28Q50 35 86 26L65 23L57 10L36 11L28 24Z M29 21Q40 22 62 18M55 24Q61 13 78 10Q73 24 55 24 M58 22L72 15 M27 31L21 40L28 41Q44 58 65 37L66 30 M35 31Q42 44 61 35 M28 43L24 50L42 55L53 49L64 51","M25 50L17 77L26 72L29 79L35 73L62 78L70 72L63 51 M30 77L32 85L22 92H43L47 76 M53 78L57 92H73L65 85L64 77 M26 52Q18 67 47 66L55 61L50 55L44 59L30 57 M66 58L77 69L66 74 M34 48L61 72","M24 36L33 40L37 37L43 45L49 39L55 42L64 38 M51 60L57 49L61 63 M32 68L60 67L61 71H32Z M29 63L37 63 M56 33L64 36"],["M8 25Q20 45 40 44Q42 58 33 57Q17 53 13 46L29 49Q9 42 9 35L21 39L8 25 M91 24Q82 40 59 45Q58 57 69 56Q91 46 92 38L78 46L90 35L76 41Z M43 45L48 32L55 29L61 33L55 40L58 58L51 67L59 82L38 82L46 67L40 55Z","M44 50L49 55L54 49 M45 58L49 62L54 58 M48 70L46 81M51 69L53 82 M58 35L63 36 M46 40L54 42 M48 35L52 36"]],Uv=["M25 24Q21 38 35 43L44 41L35 36L40 33L35 30L42 25ZM60 25L65 30L65 38Q76 38 74 24ZM28 84L21 91Q32 96 44 91V85ZM57 84L57 92Q70 94 76 91L66 83ZM32 19Q52 24 70 17L68 15Q50 19 34 16Z","M22 21L26 35L34 30L35 39L42 38L39 32L41 24ZM37 35Q51 43 63 34L58 40L49 46L44 38ZM27 68L69 65V69L31 72ZM32 85L21 92H43L44 86ZM59 86L62 92H77L67 85Z","M28 35Q29 22 44 18L52 19Q40 33 28 35ZM30 85L22 93H44L44 87ZM54 86L56 93H79L68 83ZM35 41Q55 49 64 36Q58 53 46 50Z","M23 24Q12 28 22 40Q14 43 19 51L26 48L31 38L32 31L39 25L57 30L60 38L68 42Q73 31 62 23ZM31 86L21 92L40 93L42 87ZM48 86L49 93L68 91L59 85ZM65 64H70L67 68Z","M22 29Q32 31 37 41L31 42L20 39ZM34 35L40 45L46 41L51 46L56 40L62 42L64 36Q51 40 34 35ZM32 85L21 92H43L44 85ZM54 85L56 92H74L65 84ZM35 18Q50 21 62 15L64 20Q49 25 32 22Z","M8 25Q20 44 45 44L40 56Q22 59 13 46L29 49Q9 42 9 35L21 39ZM91 24Q77 42 55 45L60 57Q86 50 92 38L78 46L90 35L76 41ZM47 65L38 82H59L51 65Z"],Nv=["M19 22L32 21M36 16L41 10M42 16L46 10M50 16L53 12M64 80L67 76M59 81L63 77M39 81L43 77M34 81L38 76M26 51L31 56M70 51L67 56","M42 15L36 19M48 13L42 19M52 14L46 20M59 14L52 20M34 73L31 77M40 73L37 77M63 73L60 77M79 54L84 46L86 47M82 53L89 50","M24 32Q21 19 38 14M57 12L70 25M66 15L72 25M26 77L24 80M32 77L30 81M38 77L36 82M44 77L42 82M50 76L48 82M68 70L70 79M41 35Q45 38 47 35","M31 13L29 18M37 13L35 18M43 13L42 18M53 15L50 19M43 60H46M43 65H46M56 66L46 65M56 68L45 71M78 65L87 62M78 67L88 69","M25 64L20 73M28 68L26 71M31 69L29 73M39 13L38 17M44 12L43 16M49 13L49 15M70 19L73 14","M45 46L51 49L55 45M46 42L51 45L55 43M51 34L54 33"],Cu=["#ffcf44","#98ca51","#f07559","#5bc1ea","#bd94e2","#b497eb"];function vm(n){let e=Pv[n],t=[];for(let s=0;s<e.length;s+=2)t.push([e[s],e[s+1]]);let i=(s,r)=>{let o=Math.hypot(s[0]-r[0],s[1]-r[1]),a=Math.min(.26,2.8/o);return[s[0]+a*(r[0]-s[0]),s[1]+a*(r[1]-s[1])]};return t.flatMap((s,r)=>[i(s,t[(r+t.length-1)%t.length]),i(s,t[(r+1)%t.length])])}function Mm(n,e=Cu[n]){let t=Ri(300,300),i=tl(66);t.scale(3,3);let s=vm(n);t.beginPath();for(let[o,a]of s)t.lineTo(o,a);t.closePath(),t.fillStyle=e,t.fill(),t.clip();let r=t.createLinearGradient(20,4,72,100);r.addColorStop(0,"#fff0b857"),r.addColorStop(.52,"#fff7a210"),r.addColorStop(.9,"#8d3a0d22"),t.fillStyle=r,t.fillRect(0,0,100,100);for(let o=0;o<130;o++){let a=i()*100;t.strokeStyle=o%3?"#fff5ba1b":"#6e301515",t.lineWidth=i()*.7,t.beginPath(),t.moveTo(0,a),t.bezierCurveTo(40,a-5,65,a+3,100,a-6),t.stroke()}t.lineCap=t.lineJoin="round",t.strokeStyle=t.fillStyle=Iv;for(let[o,a]of Dv[n].entries())t.lineWidth=o===2?1.55:2.26,t.stroke(new Path2D(a));if(t.fill(new Path2D(Uv[n])),t.lineWidth=1.15,t.stroke(new Path2D(Nv[n])),t.lineWidth=1.8,n!==5){let[o,a]=[[44,33],[44,27],[49,32],[42,33],[45,33]][n];t.beginPath(),t.ellipse(o,a,1.48,2.31,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(o+10,a-1,1.32,2.14,0,0,Math.PI*2),t.fill(),t.stroke(new Path2D("M"+(o+3)+" "+(a+5)+" q3 2 6 -1"))}return t.canvas}function bo(n){let e=new qr(n);return e.colorSpace=Ht,e.anisotropy=4,e}function bm(n,e,t){let i=new Ei(vm(n).map(([u,d])=>new be(u/100-.5,1-d/100))),s=new rs(i,{depth:.22,bevelEnabled:!0,bevelThickness:.019,bevelSize:.01,bevelSegments:2});s.translate(0,0,-.085);let r=s.attributes.position,o=s.attributes.uv;for(let u=0;u<o.count;u++)o.setXY(u,r.getX(u)+.5,r.getY(u));let a=Ri(300,300);a.fillStyle=e||Cu[n],a.fillRect(0,0,300,300),a.drawImage(t,0,0);let c=new Cn({map:bo(a.canvas)}),h=new Cn({color:new $e(e||Cu[n]).multiplyScalar(.66)}),l=new It(s,[c,h]);return l.castShadow=!0,l}var un=(n,e,t)=>Math.min(t,Math.max(e,n)),wu=n=>n*n*(3-2*n);function Sm(n,e,t,i,s,r,o,a,c){if(n.save(),n.translate(e,t),n.scale(1,s/i),n.beginPath(),n.roundRect(-i*.48,-i*.48,i*.96,i*.96,.068*i),n.strokeStyle="#462d18",n.lineWidth=Math.max(3,i*.06),(o||a)&&(n.shadowColor=r,n.shadowBlur=15,n.fillStyle="#fff4bf23",n.fill()),n.stroke(),n.shadowBlur=0,n.lineWidth=Math.max(1.8,i*(o?.05:.033)),n.strokeStyle=r,n.stroke(),o||!a){n.translate(.361*i,-.255*i);let h=Math.max(5,i*.1)*(1+.06*c);n.beginPath(),n.arc(0,0,h,0,Math.PI*2),n.fillStyle="#342315",n.fill(),n.lineWidth=Math.max(1,i*.017),n.stroke(),n.beginPath(),n.lineCap="round",o?(n.moveTo(-h*.45,0),n.lineTo(0,h*.35),n.lineTo(h*.5,-h*.43)):(n.moveTo(-h*.22,h*.38),n.lineTo(h*.21,-h*.1),n.lineTo(-h*.22,-h*.49)),n.stroke()}n.restore()}function Tm(n,e,t,i,s){if(!e||!t)return;n.save();let r=t.x-e.x,o=t.y-e.y,a=Math.hypot(r,o);a>.65*i&&(n.translate(e.x,e.y),n.rotate(Math.atan2(o,r)),n.lineCap="round",n.setLineDash([.05*i,.07*i]),n.lineDashOffset=-s*.12*i,n.beginPath(),n.moveTo(.345*i,0),n.quadraticCurveTo(a*.5,-.24*i,a-.32*i,0),n.strokeStyle="#2e1a0ddd",n.lineWidth=.065*i,n.stroke(),n.strokeStyle="#ffffc2",n.lineWidth=.03*i,n.stroke()),n.restore()}function Em(n,e,t,i,s,r){n.save(),n.translate(e,t-s*.24);for(let o=0;o<17;o++){let a=o*2.4,c=o%5*.11+.42;n.save(),n.translate(i*c*Math.cos(a)*r,s*(c*Math.sin(a)*r-.4*r+.34*r*r)),n.rotate(a+r*3);let h=Math.max(3,i*.065)*(1-r*r);n.scale(h,h),n.fillStyle=o%3?"#ffdf73":"#fffad8",n.shadowColor="#953b06",n.shadowBlur=2,n.fill(new Path2D("M-1 0Q0 0 0 -1Q0 0 1 0Q0 0 0 1Q0 0 -1 0")),n.restore()}n.restore()}function Am(n,{pick:e,pan:t,scale:i,hover:s,at:r,canDrag:o,canDrop:a}){let c=new Map,h=!1,l=!1,u=0,d=0,p=0,g=f=>{let m=n.getBoundingClientRect();return[f.clientX-m.left,f.clientY-m.top]},_=()=>{let[f,m]=[...c.values()];return Math.max(1,Math.hypot(f[0]-m[0],f[1]-m[1]))};n.addEventListener("wheel",f=>{f.preventDefault(),i(Math.exp(-un(f.deltaY,-160,160)*.0025),...g(f))},{passive:!1}),n.addEventListener("touchstart",f=>{f.cancelable&&f.preventDefault()},{passive:!1}),n.onpointerdown=f=>{if(f.button!==0)return;let m=g(f);c.set(f.pointerId,m),n.setPointerCapture(f.pointerId),c.size===1?([d,p]=m,l=o(r(...m)),h=!1):(l=!1,h=!0,u=_())},n.onpointermove=f=>{let[m,M]=g(f),v=c.get(f.pointerId);if(!v)return s(r(m,M));if(c.set(f.pointerId,[m,M]),c.size===2){let x=_(),[C,A]=c.values();i(x/u,(C[0]+A[0])/2,(C[1]+A[1])/2),u=x}else c.size===1&&(h||=Math.hypot(m-d,M-p)>7,l?s(r(m,M)):h&&t(m-v[0],M-v[1]))},n.onpointerup=f=>{if(!c.has(f.pointerId))return;c.delete(f.pointerId);let m=r(...g(f));s(null),!c.size&&Xt(m)&&(!h||l&&a(m))&&e(m)},n.onpointerleave=()=>s(null),n.onpointercancel=n.onlostpointercapture=f=>{c.delete(f.pointerId)&&(h=!0,l=!1,s(null))}}function Cm(n,e,t,i){let s=un(t*.112,9,18);n.save(),n.textAlign="center",n.textBaseline="middle",n.font="bold "+s+"px Georgia, serif",n.lineWidth=Math.max(2,s*.18),n.lineJoin="round",n.fillStyle="#f7dda3",n.strokeStyle="#361f12";function r(o,a){let c=Math.round(o.x),h=Math.round(o.y)+s*.07;n.strokeText(In(a),c,h),n.fillText(In(a),c,h)}if(t>=58){n.save(),n.lineJoin="round",n.strokeStyle="#bc8642",n.fillStyle="#efc879",n.lineWidth=un(t*.008,.65,1.2);for(let o of[-1,1])for(let a=-1.5;a<=1.5;a++)for(let c of[!1,!0]){let h=c?e(o*2.573,a*i):e(a,o*(i*2.5+.093)-.015);n.save(),n.translate(h.x,h.y),c&&n.rotate(Math.PI/2),n.scale(t/100,t/100),n.beginPath(),n.moveTo(-31,0),n.lineTo(-6,0),n.lineTo(0,-2.7),n.lineTo(6,0),n.lineTo(31,0),n.moveTo(-6,0),n.lineTo(0,2.7),n.lineTo(6,0),n.stroke(),n.fill(new Path2D("M-2 0L0 -1.8L2 0L0 1.8Z")),n.restore()}n.restore()}for(let o=0;o<5;o++)for(let a of[-1,1])r(e(o-2,a*(i*2.5+.093)-.015),"ABCDE"[o]),r(e(a*2.573,(o-2)*i),String(o+1));n.restore()}function wm(n,e,t,i){n.save();let s=un(t*.011,.61,1.94);n.translate(e.x+.309*t,e.y+.242*i),n.scale(s,s),n.lineWidth=2.4,n.lineJoin="round",n.lineCap="round",n.strokeStyle="#482017",n.fillStyle="#fbe9ac",n.beginPath(),n.ellipse(0,0,5,2.5,0,0,Math.PI*2),n.fill(),n.stroke(),n.stroke(new Path2D("M0 0L0 -23"));let r=new Path2D("M0 -22Q6 -24 16 -21L11 -16L16 -12Q7 -14 0 -11Z");n.fillStyle="#b33525",n.fill(r),n.stroke(),n.fillStyle="#fff1ae",n.fill(new Path2D("M5 -20L8 -17L5 -14L2 -17Z")),n.restore()}var Fv=[1,3,10,14,21,23],Pi=5.32,Ii=1.3*5+.4,Ov=["#ffd344","#99d85c","#fc6958","#54bff5","#b298e2"];function kv(n){let e;try{e=new Kc({alpha:!0,antialias:!0,canvas:n,powerPreference:"low-power"})}catch{return{}}let t=e.getContext(),i=t.getExtension("WEBGL_debug_renderer_info"),s=/swiftshader|llvmpipe/i.test(t.getParameter(i?.UNMASKED_RENDERER_WEBGL||t.RENDERER)),r=new Qr,o=new as(-1,1,1,-1,.1,48),a=new uo("#fff5db",2.11);a.position.set(-2,8,4),s||(e.shadowMap.enabled=!0,e.shadowMap.type=fo,a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.normalBias=.006,a.shadow.bias=-2e-4,Object.assign(a.shadow.camera,{left:-5,right:5,top:5,bottom:-5,far:20}),a.shadow.camera.updateProjectionMatrix()),r.add(a,new ho("#fffffa","#c0b2a7",1.46));function c(w,U,T=0){let b=new It(w,U);return b.position.y=T,b.receiveShadow=!0,r.add(b),b}let h=c(new si(42,42),new oo({opacity:.42}),-.18);h.rotation.x=-Math.PI/2;function l(w,U,T,b,R){let P=c(new Ti(w,T,U),new Cn({color:R}),b);return P.castShadow=!0,P}l(Pi,Ii,.145,-.092,"#482b1b"),l(Pi-.022,Ii-.022,.026,-.028,"#cf9342"),l(Pi-.053,Ii-.053,.016,-.011,"#3f2519");let u=c(new si(5,1.3*5),new Cn);u.rotation.x=-Math.PI/2;let d=new ro(.034,8,6),p=new ao({color:"#edb560",shininess:12});for(let w of[-1,1])for(let U of[-1,1])c(d,p).position.set(w*2.566,0,U*(2.5*1.3+.09));let g=new Ei,_=.481,f=.483*1.3,m=.043;g.moveTo(-_+m,-f),g.lineTo(_-m,-f),g.quadraticCurveTo(_,-f,_,-f+m),g.lineTo(_,f-m),g.quadraticCurveTo(_,f,_-m,f),g.lineTo(-_+m,f),g.quadraticCurveTo(-_,f,-_,f-m),g.lineTo(-_,-f+m),g.quadraticCurveTo(-_,-f,-_+m,-f);let M=new rs(g,{depth:.033,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:1,curveSegments:4}),v=M.attributes.position,x=M.attributes.uv;for(let w=0;w<v.count;w++)x.setXY(w,v.getX(w)/(_*2)+.5,v.getY(w)/(f*2)+.5);let C=new Cn({color:"#dfc490"}),A=Array.from({length:25},(w,U)=>{let[T,b]=ur(U),R=1-.007*(T+1)**2-.005*(b-.65)**2,P=c(M,[new Cn({color:new $e(R,R,R),alphaTest:.36}),C]);return P.position.set(T,.01,b),P.rotation.order="YXZ",P.rotation.x=-Math.PI/2,P.rotation.y=.009*Math.cos(U*17),P.castShadow=!0,P.visible=!1,P});return{scene:r,camera:o,renderer:e,slow:s,cards:A,page:u}}function Lm(n,e){let t=document.createElement("canvas"),i=Ri(1,1),s=i.canvas;Object.assign(n.style,{overflow:"hidden",touchAction:"none",userSelect:"none"});let r=o();function o(){return"radial-gradient(ellipse at 44% 40%, transparent 18%, #12080175 79%, #0d05039c),url("+ym().toDataURL("image/jpeg",.86)+") center / cover"}n.style.background=r,n.replaceChildren(t,s);for(let y of[t,s])Object.assign(y.style,{position:"absolute",inset:0,width:"100%",height:"100%",touchAction:"none"});let{scene:a,camera:c,renderer:h,slow:l,cards:u,page:d}=kv(t),p=Ri(128,128),g=p.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,"#25100ba8"),g.addColorStop(.44,"#32190e72"),g.addColorStop(1,"#32190e00"),p.fillStyle=g,p.fillRect(0,0,128,128);let _=h?new is({map:bo(p.canvas),transparent:!0,depthWrite:!1}):null,f=h?new si(1,1):null;h||(t.hidden=!0);let m=matchMedia("(prefers-reduced-motion: reduce)"),M,v,x,C=null,A=0,w=0,U=1,T=1,b=0,R=0,P=1,F=0,G=1,W=0,H=0,te=0,Q=!0,_e=0,Se=!0,Ee=new Map,Ve=new Map,tt=0,rt=null,Je=[],Y=[];function ie(){W=un(W,-Math.max(0,Pe()*2.61-A*.45),Math.max(0,Pe()*2.61-A*.45)),H=un(H,-Math.max(0,Pe()*T*3.45-w*.45),Math.max(0,Pe()*T*3.45-w*.45))}function we(){A=n.clientWidth,w=n.clientHeight,!(!A||!w)&&(U=Math.min(devicePixelRatio||1,2),s.width=Math.round(A*U),s.height=Math.round(w*U),i.setTransform(U,0,0,U,0,0),h&&(h.setPixelRatio(l?1:U),h.setSize(A,w,!1)),R=F===1?.11:F===2?.96:un(Math.acos(un(.78*w/A,.718,.943)),.34,.8),T=Math.cos(R),b=Math.sin(R),P=Math.min((A-6)/Pi,(w-6)/(Ii*T+.25*b)),ie(),ye())}let Pe=()=>P*G;function Le(y,D,N=0){let q=Pe();return{x:A/2+W+y*q,y:w/2+H+(D*T-N*b)*q}}let qe=y=>Le(...ur(y),.046);function ut(y){let D=qe(y),N=s.getBoundingClientRect();return{x:D.x+N.left,y:D.y+N.top}}function L(y,D){let N=(y-A/2-W)/Pe(),q=((D-w/2-H)/Pe()+.046*b)/T,V=Math.floor(N+2.5),re=Math.floor(q/1.3+2.5);return V<0||V>=5||re<0||re>=5?null:V+re*5}function se(y,D=A/2,N=w/2){let q=un(G*y,1,3.4);W=(D-A/2)*(1-q/G)+W*q/G,H=(N-w/2)*(1-q/G)+H*q/G,G=q,G===1&&(W=H=0),ie(),ye()}function K(){W=H=0,G=1,ye()}Am(s,{pick:y=>M&&e(y),scale:se,pan:(y,D)=>{G>1&&(W+=y,H+=D,ie(),ye())},hover:y=>{C!==y&&(C=y,s.style.cursor=M?.legal?.includes(y)?"pointer":G>1?"grab":Xt(y)?"help":"default",ce())},at:L,canDrop:y=>M.legal?.includes(y),canDrag:y=>Xt(y)&&M?.players[M?.turn]?.pos===y&&M?.legal?.length});function j(y,D,N,q){let V=[];if(!N&&!m.matches&&Je.forEach((re,$)=>{re&&re!==y[$]&&V.push({i:$,image:q?.to===$?null:re,time:D})}),V.length&&V.length<=3?Y.push(...V):N&&(Y=[]),u){for(let[re,$]of Ve)y.includes(re)||(Ve.delete(re),$.dispose());u.forEach((re,$)=>{let oe=y[$];if(re.visible=!!oe,Je[$]===oe)return;let de=re.material[0];oe&&!Ve.has(oe)&&Ve.set(oe,bo(oe)),de.map=Ve.get(oe)??null,de.needsUpdate=!0})}Je=y.slice()}function J(y,D,N){let q=Array.from({length:25},()=>[]),V=new Set(Ee.keys());y.players.forEach((re,$)=>{for(let oe of[!1,!0]){let de=oe?re.bird:re.pos;if(!Xt(de))continue;let ne=oe?5:re.role,fe=re.color||Ov[re.role],Ce=$+"-"+ne+"-"+fe;V.delete(Ce);let ge=Ee.get(Ce);if(!ge){let ae=Mm(ne,fe),Oe=h?bm(ne,fe,ae):null,I;Oe&&(I=new It(f,_),I.rotation.x=-Math.PI/2,a.add(Oe,I)),ge={image:ae,role:ne,player:$,bird:oe,color:fe,model:Oe,shade:I},Ee.set(Ce,ge)}q[de].push(ge)}});for(let re of V){let $=Ee.get(re).model;if($){a.remove($,Ee.get(re).shade),$.geometry.dispose(),$.material[0].map.dispose();for(let oe of $.material)oe.dispose()}Ee.delete(re)}q.forEach((re,$)=>re.forEach((oe,de)=>{let[ne,fe]=ur($),Ce=[0,.91,.57,.49,.46][re.length]||.44,ge=ne+(re.length===1||re.length===3&&de===2?0:de%2?.23:-.23),ae=fe+(re.length===1?.435:re.length===2?.29:de>1?.515:-.07);($!==oe.n||oe.x!==ge||oe.z!==ae||N)&&(oe.from=N?[ge,ae]:[oe.x??ge,oe.z??ae],oe.time=D,oe.jump=N||m.matches?0:oe.n===$?180:465,oe.x=ge,oe.z=ae,oe.n=$,oe.size=Ce)}))}function Me(y){let D=performance.now(),N=y.camps??Fv,q=N.join()!==x;q&&(v=xm(N),x=N.join(),d&&(d.material.map?.dispose(),d.material.map=bo(v),d.material.needsUpdate=!0));let V=!M||M.players.length!==y.players.length||M.players.some(de=>de.role!==4&&Xt(de.pos))&&y.players.every(de=>de.role===4||!Xt(de.pos)),re=V||Je.some((de,ne)=>de!==y.tiles[ne]),$=V||y.players.some((de,ne)=>{let fe=M.players[ne];return fe.pos!==de.pos||fe.bird!==de.bird||fe.color!==de.color||fe.role!==de.role}),oe=q||re||$||y.turn!==M.turn;re&&j(y.tiles,D,V,y.last),$&&J(y,D,V),M={...y,players:y.players.map(de=>({...de})),camps:N},V&&K(),(!A||!w)&&we(),oe?ye():ce()}function ce(){te||(te=requestAnimationFrame(E))}function ye(){Q=!0,ce()}function Qe(y){let D=Le(0,0);i.save(),i.translate(D.x,D.y),i.scale(y,y*T),i.fillStyle="#37200e",i.fillRect(-Pi/2,-Ii/2,Pi,Ii+.12),i.strokeStyle="#c99c59",i.lineWidth=.03,i.strokeRect(-Pi/2+.03,-Ii/2+.03,Pi-.06,Ii-.06),i.drawImage(v,-2.5,-2.5*1.3,5,5*1.3);for(let N=0;N<25;N++){if(!Je[N])continue;let[q,V]=ur(N);i.fillStyle="#3822128a",i.beginPath(),i.roundRect(q-.47,V-.64,.97,1.27,.042),i.fill(),i.drawImage(Je[N],q-.484,V-.64-.045*b/T,.968,1.26)}i.restore()}function We(y,D,N){let q=y.jump?un((D-y.time)/y.jump,0,1):1,V=Math.sin(q*Math.PI),re=wu(q),$=y.from[0]*(1-re)+y.x*re,oe=y.from[1]*(1-re)+y.z*re,de=.058+V*(y.bird?.78:.42),ne=y.player===M.turn,fe=y.size*(ne?1:.96)*Math.min(1,T/.81),Ce=fe*(y.bird?1.1:.87),ge=.58*R-.76,ae=fe*Math.sin(R-ge);if(h){let I=y.model,he=Math.sign(y.x-y.from[0])||1,ve=y.bird?-.32:.13;I.rotation.set(ge,-.175+V*.31*he,-V*ve*he,"YXZ"),I.scale.set(Ce,fe,.82*fe),y.shade.scale.set(Ce*(1.63-V*.72),fe*(.93-.4*V),1),y.shade.position.set($+Ce*.1,.052,oe-.087),I.position.set($,de,oe)}let Oe=Le($,oe,de);if(!h){let I=Le($,oe,.05);i.drawImage(p.canvas,I.x-N*Ce*.56,I.y-N*fe*.34,N*Ce*1.28,N*fe*.54),i.save(),i.translate(Oe.x,Oe.y),i.shadowColor="#140704aa",i.shadowBlur=Ce*N*.09,i.shadowOffsetX=N*.035,i.shadowOffsetY=N*.035,i.rotate(-V*(y.bird?-.32:.13)*(Math.sign(y.x-y.from[0])||1)),i.drawImage(y.image,-.48*Ce*N,-ae*N,Ce*N,ae*N),i.restore()}return ne&&!y.bird&&(i.save(),i.translate(Oe.x,Oe.y+.012*N),i.beginPath(),i.ellipse(0,0,N*Ce*.29,N*Ce*.09,0,.12,Math.PI-.12),i.lineWidth=Math.max(3,N*.049),i.strokeStyle="#562610",i.stroke(),i.lineWidth=Math.max(2,N*.03),i.strokeStyle="#fff0a9",i.stroke(),i.restore()),q<1}function E(y){if(te=0,!M||!A||!w||document.hidden)return;let D=Pe(),N=D*T*1.3;if(!Q&&y-_e<(l?59:25)){ce();return}_e=y,i.clearRect(0,0,A,w),h||Qe(D),Cm(i,Le,D,1.3);let{selected:q,legal:V=[],players:re,turn:$}=M,oe=Xt(q)?q:V.includes(C)?C:null;oe!==rt&&(rt=oe,tt=y);let de=m.matches||l?1:un((y-tt)/1050,0,1),ne=Math.sin(de*Math.PI);Xt(oe)&&Xt(re[$]?.pos)&&Tm(i,qe(re[$].pos),qe(oe),D,wu(de));let fe=new Set([...V,q,C]);for(let ge of fe){if(!Xt(ge))continue;let ae=qe(ge),Oe=ge===q;Sm(i,ae.x,ae.y,D,N,Oe?"#fffccd":V.includes(ge)?"#ffd257":"#fff4c798",Oe,C===ge,ne)}for(let ge of M.waypoints||[])Xt(ge)&&wm(i,qe(ge),D,N);let Ce=!1;for(let ge of Ee.values())Ce=We(ge,y,D)||Ce;if(h&&(Q||Ce||Se)){let ge=-W/D,ae=-H/(T*D);c.position.set(ge,T*18,ae+b*18),c.lookAt(ge,0,ae),Object.assign(c,{left:-A/(2*D),right:A/(2*D),top:w/(2*D),bottom:-w/(2*D)}),c.updateProjectionMatrix(),h.render(a,c)}Se=Ce,Q=!1,Y=Y.filter(ge=>{let ae=un((y-ge.time)/560,0,1);if(ae===1)return!1;let{x:Oe,y:I}=qe(ge.i);if(ge.image){i.save(),i.translate(Oe,I-ae*N*.65),i.rotate(.27*ae),i.globalAlpha=1-ae*ae;let he=D*(1+.1*Math.sin(Math.PI*ae))*(1-ae*ae);i.shadowBlur=15,i.shadowColor="#100600a0";let ve=(1-.38*Math.sin(Math.PI*ae))*N*he/D;i.drawImage(ge.image,-.49*he,-.48*ve,.98*he,.96*ve),i.restore()}return Em(i,Oe,I,D,N,ae),!0}),(Ce||Y.length||Xt(oe)&&de<1)&&ce()}return new ResizeObserver(we).observe(n),document.addEventListener("visibilitychange",()=>{document.hidden||ye()}),we(),{update:Me,fit:K,point:ut,zoom:y=>se(y),tilt(){F=(F+1)%3,G=1,W=H=0,we()}}}var Ru=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return Bv(e).buffer}};function Bv(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function Du(n){return new Pu(n).unpack()}function Uu(n){let e=new Iu,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Pu=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,o;for(;i<e;)r=t[i],r<160?(o=r,i++):(r^192)<32?(o=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(o=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Iu=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|i+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let o=t[r];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Ru,this._textEncoder=new TextEncoder}};var Pm=!0,Im=!0;function fr(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Hn(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){So("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);let h=l=>{let u=t(l);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,h),r.apply(this,[a,h])};let o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let h=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,h])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function Dm(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Pm=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function Um(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(Im=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function So(){if(typeof window=="object"){if(Pm)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function dr(n,e){Im&&console.warn(n+" is deprecated, please use "+e+" instead.")}function Nm(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(fr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(fr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(fr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=fr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Rm(n){return Object.prototype.toString.call(n)==="[object Object]"}function Fu(n){return Rm(n)?Object.keys(n).reduce(function(e,t){let i=Rm(n[t]),s=i?Fu(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function Nu(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Nu(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{Nu(n,n.get(s),t)})}))}function Ou(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&Nu(n,a,s)})}),s}var sl={};Wo(sl,{fixNegotiationNeeded:()=>Gu,shimAddTrackRemoveTrack:()=>Hu,shimAddTrackRemoveTrackWithNative:()=>Om,shimGetSendersWithDtmf:()=>zu,shimGetUserMedia:()=>nl,shimMediaStream:()=>ku,shimOnTrack:()=>Bu,shimPeerConnection:()=>il,shimSenderReceiverGetStats:()=>Vu});var Fm=So;function nl(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(h=>{if(h==="require"||h==="advanced"||h==="mediaSource")return;let l=typeof a[h]=="object"?a[h]:{ideal:a[h]};l.exact!==void 0&&typeof l.exact=="number"&&(l.min=l.max=l.exact);let u=function(d,p){return d?d+p.charAt(0).toUpperCase()+p.slice(1):p==="deviceId"?"sourceId":p};if(l.ideal!==void 0){c.optional=c.optional||[];let d={};typeof l.ideal=="number"?(d[u("min",h)]=l.ideal,c.optional.push(d),d={},d[u("max",h)]=l.ideal,c.optional.push(d)):(d[u("",h)]=l.ideal,c.optional.push(d))}l.exact!==void 0&&typeof l.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",h)]=l.exact):["min","max"].forEach(d=>{l[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,h)]=l[d])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let h=function(l,u,d){u in l&&!(d in l)&&(l[d]=l[u],delete l[u])};a=JSON.parse(JSON.stringify(a)),h(a.audio,"autoGainControl","googAutoGainControl"),h(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let h=a.video.facingMode;h=h&&(typeof h=="object"?h:{ideal:h});let l=e.version<66;if(h&&(h.exact==="user"||h.exact==="environment"||h.ideal==="user"||h.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!l)){delete a.video.facingMode;let u;if(h.exact==="environment"||h.ideal==="environment"?u=["back","rear"]:(h.exact==="user"||h.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let p=d.find(g=>u.some(_=>g.label.toLowerCase().includes(_)));return!p&&d.length&&u.includes("back")&&(p=d[d.length-1]),p&&(a.video.deviceId=h.exact?{exact:p.deviceId}:{ideal:p.deviceId}),a.video=i(a.video),Fm("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return Fm("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,h){s(a,l=>{t.webkitGetUserMedia(l,c,u=>{h&&h(r(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,h=>a(h).then(l=>{if(h.audio&&!l.getAudioTracks().length||h.video&&!l.getVideoTracks().length)throw l.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return l},l=>Promise.reject(r(l))))}}}function ku(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Bu(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};let a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};let a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Hn(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function zu(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let h=s.apply(this,arguments);return h||(h=e(this,a),this._senders.push(h)),h};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Vu(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=s.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Ou(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Hn(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(o=>Ou(o,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Om(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(h=>{if(this.getSenders().find(u=>u.track===h))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(h=>a.indexOf(h)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Hu(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Om(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let l=t.apply(this);return this._reverseStreams=this._reverseStreams||{},l.map(u=>this._reverseStreams[u.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(l){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},l.getTracks().forEach(u=>{if(this.getSenders().find(p=>p.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[l.id]){let u=new n.MediaStream(l.getTracks());this._streams[l.id]=u,this._reverseStreams[u.id]=l,l=u}i.apply(this,[l])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(l){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[l.id]||l]),delete this._reverseStreams[this._streams[l.id]?this._streams[l.id].id:l.id],delete this._streams[l.id]},n.RTCPeerConnection.prototype.addTrack=function(l,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(_=>_===l))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===l))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let g=this._streams[u.id];if(g)g.addTrack(l),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let _=new n.MediaStream([l]);this._streams[u.id]=_,this._reverseStreams[_.id]=u,this.addStream(_)}return this.getSenders().find(_=>_.track===l)};function r(h,l){let u=l.sdp;return Object.keys(h._reverseStreams||[]).forEach(d=>{let p=h._reverseStreams[d],g=h._streams[p.id];u=u.replace(new RegExp(g.id,"g"),p.id)}),new RTCSessionDescription({type:l.type,sdp:u})}function o(h,l){let u=l.sdp;return Object.keys(h._reverseStreams||[]).forEach(d=>{let p=h._reverseStreams[d],g=h._streams[p.id];u=u.replace(new RegExp(p.id,"g"),g.id)}),new RTCSessionDescription({type:l.type,sdp:u})}["createOffer","createAnswer"].forEach(function(h){let l=n.RTCPeerConnection.prototype[h],u={[h](){let d=arguments;return arguments.length&&typeof arguments[0]=="function"?l.apply(this,[g=>{let _=r(this,g);d[0].apply(null,[_])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):l.apply(this,arguments).then(g=>r(this,g))}};n.RTCPeerConnection.prototype[h]=u[h]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let h=c.get.apply(this);return h.type===""?h:r(this,h)}}),n.RTCPeerConnection.prototype.removeTrack=function(l){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!l._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(l._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(p=>{this._streams[p].getTracks().find(_=>l.track===_)&&(d=this._streams[p])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(l.track),this.dispatchEvent(new Event("negotiationneeded")))}}function il(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function Gu(n,e){e.version>102||Hn(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var al={};Wo(al,{shimAddTransceiver:()=>$u,shimCreateAnswer:()=>Ku,shimCreateOffer:()=>ju,shimGetDisplayMedia:()=>km,shimGetParameters:()=>Ju,shimGetStats:()=>Xu,shimGetUserMedia:()=>rl,shimOnTrack:()=>Wu,shimPeerConnection:()=>ol,shimRTCDataChannel:()=>Yu,shimReceiverGetStats:()=>Qu,shimRemoveStream:()=>qu,shimSenderGetStats:()=>Zu});function rl(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){dr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function km(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Wu(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function ol(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function Xu(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(h=>{h.type=t[h.type]||h.type})}catch(h){if(h.name!=="TypeError")throw h;c.forEach((l,u)=>{c.set(u,Object.assign({},l,{type:t[l.type]||l.type}))})}return c}).then(o,a)}}function Zu(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Qu(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Hn(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function qu(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){dr("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Yu(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function $u(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(r){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Ju(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function ju(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Ku(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var cl={};Wo(cl,{shimAudioContext:()=>cf,shimCallbacksAPI:()=>nf,shimConstraints:()=>Bm,shimCreateOfferLegacy:()=>af,shimGetUserMedia:()=>sf,shimLocalStreamsAPI:()=>ef,shimRTCIceServerUrls:()=>rf,shimRemoteStreamsAPI:()=>tf,shimTrackEventTransceiver:()=>of});function ef(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function tf(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let o=new Event("addstream");o.stream=r,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function nf(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(h,l){let u=arguments.length>=2?arguments[2]:arguments[0],d=t.apply(this,[u]);return l?(d.then(h,l),Promise.resolve()):d},e.createAnswer=function(h,l){let u=arguments.length>=2?arguments[2]:arguments[0],d=i.apply(this,[u]);return l?(d.then(h,l),Promise.resolve()):d};let a=function(c,h,l){let u=s.apply(this,[c]);return l?(u.then(h,l),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,h,l){let u=r.apply(this,[c]);return l?(u.then(h,l),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,h,l){let u=o.apply(this,[c]);return l?(u.then(h,l),Promise.resolve()):u},e.addIceCandidate=a}function sf(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(Bm(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function Bm(n){return n&&n.video!==void 0?Object.assign({},n,{video:Fu(n.video)}):n}function rf(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(dr("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(i.iceServers[o])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function of(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function af(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function cf(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var uf={};Wo(uf,{removeExtmapAllowMixed:()=>ul,shimAddIceCandidateNullOrEmpty:()=>Co,shimConnectionState:()=>hl,shimMaxMessageSize:()=>Eo,shimParameterlessSetLocalDescription:()=>wo,shimRTCIceCandidate:()=>To,shimRTCIceCandidateRelayProtocol:()=>ll,shimSendThrowTypeError:()=>Ao});var pr=Wf(hf());function To(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=pr.default.parseCandidate(i.candidate);for(let o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Hn(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function ll(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Hn(n,"icecandidate",e=>{if(e.candidate){let t=pr.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function Eo(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=pr.default.splitSections(a.sdp);return c.shift(),c.some(h=>{let l=pr.default.parseMLine(h);return l&&l.kind==="application"&&l.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let h=parseInt(c[1],10);return h!==h?-1:h},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let h=65536;e.browser==="firefox"&&e.version===57&&(h=65535);let l=pr.default.matchPrefix(a.sdp,"a=max-message-size:");return l.length>0?h=parseInt(l[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(h=2147483637),h},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),h=s(c),l=r(arguments[0],c),u;h===0&&l===0?u=Number.POSITIVE_INFINITY:h===0||l===0?u=Math.max(h,l):u=Math.min(h,l);let d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return o.apply(this,arguments)}}function Ao(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let o=s.send;s.send=function(){let c=arguments[0],h=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&h>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},Hn(n,"datachannel",s=>(t(s.channel,s.target),s))}function hl(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function ul(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Co(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function wo(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var zv=Wf(hf());function zm({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=So,i=Nm(n),s={browserDetails:i,commonShim:uf,extractVersion:fr,disableLog:Dm,disableWarnings:Um,sdp:zv};switch(i.browser){case"chrome":if(!sl||!il||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=sl,Co(n,i),wo(n,i),nl(n,i),ku(n,i),il(n,i),Bu(n,i),Hu(n,i),zu(n,i),Vu(n,i),Gu(n,i),To(n,i),ll(n,i),hl(n,i),Eo(n,i),Ao(n,i),ul(n,i);break;case"firefox":if(!al||!ol||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=al,Co(n,i),wo(n,i),rl(n,i),ol(n,i),Xu(n,i),Wu(n,i),qu(n,i),Zu(n,i),Qu(n,i),Yu(n,i),$u(n,i),Ju(n,i),ju(n,i),Ku(n,i),To(n,i),hl(n,i),Eo(n,i),Ao(n,i);break;case"safari":if(!cl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=cl,Co(n,i),wo(n,i),rf(n,i),af(n,i),nf(n,i),ef(n,i),tf(n,i),of(n,i),sf(n,i),cf(n,i),To(n,i),ll(n,i),Eo(n,i),Ao(n,i),ul(n,i);break;default:t("Unsupported browser!");break}return s}var Vv=zm({window:typeof window>"u"?void 0:window}),ff=Vv;function gs(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var dl=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),h={__peerData:this._dataCount,n:r,data:c,total:s};t.push(h),o=a,r++}return this._dataCount++,t}}};function Hv(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var df=ff.default||ff,Lo=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return df.browserDetails.browser}getVersion(){return df.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=df.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Gv=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Hm=()=>Math.random().toString(36).slice(2),Vm={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},pf=class extends dl{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Vm,this.browser=Lo.getBrowser(),this.browserVersion=Lo.getVersion(),this.pack=Uu,this.unpack=Du,this.supports=(function(){let t={browser:Lo.isBrowserSupported(),webRTC:Lo.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Vm),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Lo.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=Gv,this.randomToken=Hm}},Dt=new pf,Wv="PeerJS: ";var mf=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[Wv,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},De=new mf,bf={},Xv=Object.prototype.hasOwnProperty,Zt="~";function Po(){}Object.create&&(Po.prototype=Object.create(null),new Po().__proto__||(Zt=!1));function Zv(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Gm(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new Zv(t,i||n,s),o=Zt?Zt+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],r]:n._events[o].push(r):(n._events[o]=r,n._eventsCount++),n}function fl(n,e){--n._eventsCount===0?n._events=new Po:delete n._events[e]}function zt(){this._events=new Po,this._eventsCount=0}zt.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)Xv.call(t,i)&&e.push(Zt?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};zt.prototype.listeners=function(e){var t=Zt?Zt+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,o=new Array(r);s<r;s++)o[s]=i[s].fn;return o};zt.prototype.listenerCount=function(e){var t=Zt?Zt+e:e,i=this._events[t];return i?i.fn?1:i.length:0};zt.prototype.emit=function(e,t,i,s,r,o){var a=Zt?Zt+e:e;if(!this._events[a])return!1;var c=this._events[a],h=arguments.length,l,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),h){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,o),!0}for(u=1,l=new Array(h-1);u<h;u++)l[u-1]=arguments[u];c.fn.apply(c.context,l)}else{var d=c.length,p;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),h){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,i);break;case 4:c[u].fn.call(c[u].context,t,i,s);break;default:if(!l)for(p=1,l=new Array(h-1);p<h;p++)l[p-1]=arguments[p];c[u].fn.apply(c[u].context,l)}}return!0};zt.prototype.on=function(e,t,i){return Gm(this,e,t,i,!1)};zt.prototype.once=function(e,t,i){return Gm(this,e,t,i,!0)};zt.prototype.removeListener=function(e,t,i,s){var r=Zt?Zt+e:e;if(!this._events[r])return this;if(!t)return fl(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!i||o.context===i)&&fl(this,r);else{for(var a=0,c=[],h=o.length;a<h;a++)(o[a].fn!==t||s&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:fl(this,r)}return this};zt.prototype.removeAllListeners=function(e){var t;return e?(t=Zt?Zt+e:e,this._events[t]&&fl(this,t)):(this._events=new Po,this._eventsCount=0),this};zt.prototype.off=zt.prototype.removeListener;zt.prototype.addListener=zt.prototype.on;zt.prefixed=Zt;zt.EventEmitter=zt;bf=zt;var _s={};gs(_s,"ConnectionType",()=>Ui);gs(_s,"PeerErrorType",()=>Ct);gs(_s,"BaseConnectionErrorType",()=>gf);gs(_s,"DataConnectionErrorType",()=>Sf);gs(_s,"SerializationType",()=>vl);gs(_s,"SocketEventType",()=>Di);gs(_s,"ServerMessageType",()=>Bt);var Ui=(function(n){return n.Data="data",n.Media="media",n})({}),Ct=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),gf=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),Sf=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),vl=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),Di=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),Bt=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Wm="1.5.5",_f=class extends bf.EventEmitter{constructor(e,t,i,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Wm),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),De.log("Server message received:",r)}catch{De.log("Invalid server message",s.data);return}this.emit(Di.Message,r)},this._socket.onclose=s=>{this._disconnected||(De.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Di.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),De.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){De.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:Bt.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Di.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},pl=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Ui.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){De.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;De.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(De.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:Bt.Candidate,payload:{candidate:o.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":De.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(gf.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":De.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(gf.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":De.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},De.log("Listening for data channel"),e.ondatachannel=o=>{De.log("Received data channel");let a=o.channel;r.getConnection(t,i)._initializeDataChannel(a)},De.log("Listening for remote stream"),e.ontrack=o=>{De.log("Received remote stream");let a=o.streams[0],c=r.getConnection(t,i);if(c.type===Ui.Media){let h=c;this._addStreamToMediaConnection(a,h)}}}cleanup(){De.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);De.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),De.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Ui.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:Bt.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Ct.WebRTC,s),De.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Ct.WebRTC,i),De.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();De.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),De.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:Bt.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Ct.WebRTC,s),De.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Ct.WebRTC,i),De.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;De.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),De.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Ct.WebRTC,o),De.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){De.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),De.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Ct.WebRTC,t),De.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(De.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return De.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){De.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},ml=class extends bf.EventEmitter{emitError(e,t){De.error("Error:",t),this.emit("error",new yf(`${e}`,t))}},yf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},gl=class extends ml{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},_l=class n extends gl{static#e=this.ID_PREFIX="mc_";get type(){return Ui.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Dt.randomToken(),this._negotiator=new pl(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{De.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{De.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){De.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case Bt.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case Bt.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:De.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){De.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},xf=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${i}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Wm),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){De.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Dt.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Dt.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw De.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},yl=class n extends gl{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Ui.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+Hm(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new pl(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{De.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{De.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{De.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(Sf.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case Bt.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Bt.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:De.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},Io=class extends yl{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>yl.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return De.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Ro=class extends Io{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new dl,this.serialization=vl.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Du(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=Hv(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=Uu(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);De.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},vf=class extends Io{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=vl.None}},Mf=class extends Io{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Dt.chunkedMTU){this.emitError(Sf.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=vl.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var xl=class n extends ml{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:vf,json:Mf,binary:Ro,"binary-utf8":Ro,default:Ro},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Dt.CLOUD_HOST,port:Dt.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Dt.randomToken(),config:Dt.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Dt.CLOUD_HOST?this._options.secure=Dt.isSecure():this._options.host==Dt.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&De.setLogFunction(this._options.logFunction),De.logLevel=this._options.debug||0,this._api=new xf(t),this._socket=this._createServerConnection(),!Dt.supports.audioVideo&&!Dt.supports.data){this._delayedAbort(Ct.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Dt.validateId(i)){this._delayedAbort(Ct.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Ct.ServerError,s))}_createServerConnection(){let e=new _f(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Di.Message,t=>{this._handleMessage(t)}),e.on(Di.Error,t=>{this._abort(Ct.SocketError,t)}),e.on(Di.Disconnected,()=>{this.disconnected||(this.emitError(Ct.Network,"Lost connection to server."),this.disconnect())}),e.on(Di.Close,()=>{this.disconnected||this._abort(Ct.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case Bt.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Bt.Error:this._abort(Ct.ServerError,i.msg);break;case Bt.IdTaken:this._abort(Ct.UnavailableID,`ID "${this.id}" is taken`);break;case Bt.InvalidKey:this._abort(Ct.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Bt.Leave:De.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case Bt.Expire:this.emitError(Ct.PeerUnavailable,`Could not connect to peer ${s}`);break;case Bt.Offer:{let r=i.connectionId,o=this.getConnection(s,r);if(o&&(o.close(),De.warn(`Offer received for existing Connection ID:${r}`)),i.type===Ui.Media){let c=new _l(s,this,{connectionId:r,_payload:i,metadata:i.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(i.type===Ui.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{De.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(r);for(let c of a)o.handleMessage(c);break}default:{if(!i){De.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):De.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){De.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Ct.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){De.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Ct.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){De.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new _l(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){De.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){De.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(De.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;De.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)De.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)De.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Ct.ServerError,t))}};var Xm=["\u5965\u5229\u7EF4","\u963F\u9EDB\u5C14","\u96E8\u679C","\u897F\u8499","\u57C3\u8389\u8BFA"];function mr(n,e=0){return Array.from(String(n??"").replace(/[^\p{L}\p{N}_-]/gu,"")).slice(0,8).join("")||"\u65C5\u4EBA"+(e+1)}function Zm(n,e,t={}){if(!Number.isInteger(e)||e<2||e>4)throw RangeError("\u9700\u8981 2 \u81F3 4 \u5E2D");return{limit:e,settings:t,seats:[{name:mr(n),online:!0}],revision:0,game:null}}function Qm(n,e,t){if(typeof e!="string"||!/^[a-f0-9]{32}$/.test(e))return-1;let i=n.seats.findIndex(s=>s.token===e);if(i<0){if(n.game||(i=n.seats.findIndex(s=>!s.online),i===-1&&(i=n.seats.length),i>=n.limit))return-1;n.seats[i]={token:e,name:mr(t,i)}}return n.seats[i].online=!0,i}function qm(n){return n.game&&!n.game.over?!1:(n.seats=Array.from({length:n.limit},(e,t)=>n.seats[t]?.online?n.seats[t]:{name:Xm[t],ai:!0}),n.game=jo({...n.settings,count:n.limit,solo:!1}),n.revision++,!0)}function Ym(n,e){let t=n.seats[e];return!n.game||n.game.over||!t||!e||t.online||t.ai?!1:(n.seats[e]={name:Xm[e],ai:!0},!0)}function Ml(n,e){let{limit:t,revision:i,seats:s,game:r,settings:o}=n,a={limit:t,revision:i,settings:o,seat:e,seats:s.map(({name:U,online:T,ai:b})=>({name:U,online:!!T,ai:!!b})),game:null,choices:[]};if(!r)return a;let{turn:c,round:h,step:l,phase:u,over:d,advanced:p,side:g,board:_,display:f,quests:m,log:M,prompt:v,seq:x,winners:C}=r,A=r.event&&{kind:r.event.kind,seat:r.event.seat,from:r.event.from,pos:r.event.pos,bird:r.event.bird,text:r.event.text,card:r.event.private&&e!==r.event.seat?null:r.event.card},w=r.players.map(({id:U,role:T,name:b,pos:R,bird:P,leader:F,party:G,hand:W,retired:H,used:te,reserve:Q,done:_e,clovers:Se,journey:Ee,visited:Ve,trips:tt,quills:rt},Je)=>({id:U,role:T,name:b,pos:R,bird:P,leader:F,party:G,hand:Je===e||d?W:Array(W.length).fill(null),retired:H,used:te,reserve:Q,done:_e,clovers:Se,journey:Ee,visited:Ve,trips:tt,quills:rt}));return a.game={turn:c,round:h,step:l,phase:u,over:d,advanced:p,side:g,board:_,display:f,quests:m,log:M.slice(-80),event:A,prompt:e===c?v:"\u6B63\u5728\u601D\u8003\u4E0B\u4E00\u6B65",seq:x,winners:C,players:w,totals:Er(r)},!d&&c===e&&(a.choices=Hi(r)),a}function Tf(n,e,t){let i=n.game;return!i||i.over||e!==i.turn||!n.seats[e]?.online||t?.revision!==n.revision||!Number.isInteger(t.action)||t.action<0||t.action>=Hi(i).length||!Tr(i,t.action)?!1:(n.revision++,!0)}function $m(n){let e=n.game;return!e||e.over||!n.seats[e.turn].ai||!Tr(e,Ko(e))?!1:(n.revision++,!0)}var Ef=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),ys=()=>location.hash.match(/^#room=([a-f0-9]{32})$/)?.[1];function Af(n,e){try{let t="pil.grange.1."+n;if(e===null)sessionStorage.removeItem(t);else if(e)sessionStorage.setItem(t,JSON.stringify(e));else return JSON.parse(sessionStorage.getItem(t))}catch{}}var bl=()=>ys()&&Af(ys()),Qv=["localhost","127.0.0.1"].includes(location.hostname)&&new URLSearchParams(location.search).get("signal")==="local",qv={...Dt.defaultConfig,iceServers:Dt.defaultConfig.iceServers.map(n=>Array.isArray(n.urls)?{...n,urls:n.urls.flatMap(e=>e.startsWith("turn:")?[e,e+"?transport=tcp"]:[e])}:n)},Yv=Qv?{host:location.hostname,port:9100,path:"/signal",secure:!1,config:{iceServers:[{urls:"turn:127.0.0.1:3499?transport=tcp",username:"test",credential:"local"}]}}:{config:qv};function Jm({name:n,limit:e,restore:t,settings:i={}},s,r){let o=pd(s),a=e?Ef():ys(),c=new AbortController,h="pil-camp-1-"+a,l=e?Zm(n,e,i):t?.room,u=t?.token??Ef();if(l)for(let P of l.seats.slice(1))P.online=!1;history.replaceState(null,"","#room="+a);let d=()=>Af(a,l?{room:l}:{token:u,name:n});d();let p,g,_=!1,f,m,M,v=0,x=new Map;function C(P,F){P?.open&&P.send(JSON.stringify(F))}function A(P,F){let G=Date.now(),W=setInterval(()=>{_||Date.now()-G>22e3?(clearInterval(W),P.close()):P.open&&P.send("ping")},4500);P.on("close",()=>clearInterval(W)),P.on("data",H=>{if(_||typeof H!="string"||H.length>75e4)return;if(G=Date.now(),H==="ping"){P.open&&P.send("pong");return}if(H==="pong")return;let te;try{te=JSON.parse(H,(Q,_e)=>{if(typeof _e=="string"&&/[<>&"']/.test(_e))throw Error("Invalid text");return _e})}catch{return}te&&typeof te=="object"&&F(te)})}function w(){if(_)return;d();for(let[F,G]of x)C(G,Ml(l,F));o(structuredClone(Ml(l,0))),clearTimeout(M);let P=l.game;P&&!P.over&&l.seats[P.turn].ai&&(M=setTimeout(()=>{$m(l)&&w()},P.event?.pos!=null?970:670))}function U(P){let F=-1,G=setTimeout(()=>{F<0&&P.close()},15e3);A(P,H=>{if(H.leave){P.close();return}if(F<0){if(F=Qm(l,H.token,H.name),F<0){C(P,{rejected:!0}),setTimeout(()=>P.close(),600);return}clearTimeout(G);let te=x.get(F);x.set(F,P),te?.close(),w()}else x.get(F)===P&&(Tf(l,F,H)?w():C(P,Ml(l,F)))});function W(){clearTimeout(G),!(x.get(F)!==P||_)&&(x.delete(F),l.seats[F].online=!1,p&&w())}P.on("close",W),P.on("error",W)}function T(){clearTimeout(m),clearTimeout(f),clearTimeout(M);let P=p;if(p=g=null,l){for(let F of x.keys())l.seats[F].online=!1;x.clear()}P?.destroy()}function b(){if(!(_||f)){if(clearTimeout(m),v++>=4){r("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u548C\u623F\u4E3B\u9875\u9762\u540E\u91CD\u8BD5\u3002",!0);return}r("\u8FDE\u63A5\u4E2D\u65AD\uFF0C\u6B63\u5728\u91CD\u8FDE\u2026"),f=setTimeout(()=>{f=null,R()},2200)}}function R(){if(T(),_)return;let P=p=new xl(l?h:"dg-guest-"+Ef(),Yv);m=setTimeout(b,18e3),P.on("open",()=>{if(_||p!==P)return;if(l){clearTimeout(m),v=0,w();return}let F=g=P.connect(h,{reliable:!0});F.on("open",()=>C(F,{token:u,name:mr(n)})),A(F,G=>{if(F===g){if(G.ended){_=!0,T(),r("\u623F\u4E3B\u5DF2\u5173\u95ED\u623F\u95F4\u3002",!0);return}if(!(!G.rejected&&(!Array.isArray(G.seats)||!Array.isArray(G.choices)))){if(G.rejected){_=!0,T(),r("\u623F\u95F4\u5DF2\u6EE1\u6216\u5BF9\u5C40\u5DF2\u7ECF\u5F00\u59CB\u3002\u8BF7\u8054\u7CFB\u623F\u4E3B\u91CD\u65B0\u9080\u8BF7\u3002",!0);return}clearTimeout(m),v=0,o(G)}}}),F.on("close",()=>{g===F&&b()}),F.on("error",()=>{g===F&&b()})}),P.on("connection",F=>{l&&p===P?U(F):F.close()}),P.on("disconnected",()=>{p===P&&!_&&setTimeout(()=>{p===P&&!P.destroyed&&P.disconnected&&P.reconnect()},2500)}),P.on("error",F=>{if(!(p!==P||_)){if(!l&&F.type==="peer-unavailable"&&v>=2){T(),r("\u6CA1\u6709\u627E\u5230\u623F\u95F4\u3002\u8BF7\u786E\u8BA4\u623F\u4E3B\u4ECD\u5728\u7EBF\u3002",!0);return}l&&(F.type==="webrtc"||F.type==="peer-unavailable")||!l&&g?.open&&F.type==="network"||b()}})}return r(l?"\u6B63\u5728\u521B\u5EFA\u623F\u95F4\u2026":"\u6B63\u5728\u8FDE\u63A5\u623F\u4E3B\u2026"),window.addEventListener("pagehide",()=>{C(g,{leave:!0}),_=!0,T()},{signal:c.signal}),window.addEventListener("pageshow",P=>{P.persisted&&location.reload()},{signal:c.signal}),R(),{host:!!l,link:location.href,start(){l&&(qm(l),w())},replace(P){l&&(Ym(l,P),w())},move(P){l?(Tf(l,0,P),w()):g?.open?C(g,P):b()},close(){c.abort();for(let P of x.values())C(P,{ended:!0});C(g,{leave:!0}),_=!0,clearTimeout(M),Af(a,null),setTimeout(T,120)}}}var $v={harp:[0,[68.92,47.96,71.89,61.87,75.89,54.91]],pizz:[6,[57.04,36.02,49.96,43]],clarinet:[10,[70.03,82.05,62.02,74.03]],flute:[14,[68.98,81,63.97,75.98,88.01]],short:[19,[68.92,61.87,75.97]],glock:[22,[79.08]],bassoon:[23,[45.01,48.05,60.01,64.03,55]],click:[28,[60]]},Jv={G:[43,55,59,62],D:[38,54,57,62],C:[36,55,60,64],B:[47,54,59,63],F:[41,53,57,60],A:[45,52,57,61],E:[40,52,56,59],Bb:[46,53,58,62],em:[40,55,59,64],dm:[38,53,57,62],am:[45,52,57,60],gm:[43,55,58,62]},jm=[{pulse:.264,lead:"clarinet",answer:"reed",bars:[["G",67,71,74,0,71,69,67,-1],["D",66,69,72,0,69,66,62,-1],["D",62,66,69,72,74,72,69,66],["G",67,0,71,0,74,0,-1,62],["G",67,71,74,0,79,0,78,74],["C",76,72,67,0,64,0,67,-1],["D",66,67,69,72,71,69,66,62],["G",67,0,-1,71,67,0,0,-1],["C",72,0,76,0,79,76,72,-1],["G",71,0,74,0,79,74,71,-1],["D",69,72,74,78,81,0,78,74],["G",79,0,0,74,71,0,-1,67],["C",64,0,67,72,76,74,72,67],["G",71,74,71,-1,67,0,62,0],["D",66,69,74,0,72,69,66,-1],["G",67,0,62,0,67,0,0,-1]]},{pulse:.317,lead:"reed",answer:"flute",bars:[["am",69,0,72,71,69,64],["E",68,0,71,0,76,0],["E",74,0,71,68,64,68],["am",69,0,0,0,-1,64],["dm",65,0,69,72,74,0],["am",72,0,69,0,64,0],["E",68,0,71,0,74,71],["am",69,0,0,0,-1,-1],["C",76,0,79,76,72,67],["G",74,0,0,71,67,0],["F",69,72,77,76,72,0],["C",67,0,0,64,67,0],["dm",65,0,69,0,74,72],["am",69,0,72,76,81,0],["E",80,0,76,74,71,68],["am",69,0,0,0,0,-1]]},{pulse:.228,lead:"short",answer:"clarinet",bars:[["dm",62,65,69,65,74,0],["A",73,0,69,0,64,-1],["gm",67,70,74,79,77,74],["dm",69,0,65,62,0,-1],["Bb",70,0,65,0,62,65],["C",67,0,72,0,76,0],["A",73,74,76,81,76,73],["dm",74,0,-1,69,0,-1],["F",77,0,72,0,69,0],["C",72,0,67,0,64,0],["gm",67,69,70,74,79,0],["dm",77,76,74,69,0,-1],["Bb",70,0,74,0,77,74],["gm",79,0,74,0,70,67],["A",69,73,76,73,69,0],["dm",62,0,65,74,0,-1]]},{pulse:.254,lead:"flute",answer:"reed",bars:[["G",74,71,67,74,0,71],["C",72,76,79,76,0,72],["D",69,74,78,81,78,74],["G",79,0,0,74,0,-1],["em",76,71,67,76,74,71],["B",75,0,71,66,0,63],["B",59,63,66,71,75,78],["em",76,0,0,71,0,-1],["C",72,76,79,84,0,79],["G",83,0,79,74,71,67],["am",69,72,76,81,79,76],["D",78,0,74,69,0,62],["G",67,71,74,71,69,67],["C",72,0,64,67,0,72],["D",69,72,74,78,81,78],["G",79,0,74,67,0,-1]]}],jv=n=>440*2**((n-69)/12),Kv=(n,e,t)=>Math.max(e,Math.min(t,n));function e2(n){let e=Float32Array.from([0,1,.52,.77,.48,.23,.12,.16,.17,.093,.062,.05,.024,.018]),t=n.createPeriodicWave(new Float32Array(e.length),e);return(i,s,r,o,a,c,h)=>{let l=n.createGain(),u=n.createStereoPanner(),d=r+o,p=Math.min(.056,o*.23);l.gain.setValueAtTime(0,r),l.gain.linearRampToValueAtTime(a*(h?.28:.48),r+p),l.gain.linearRampToValueAtTime(a*(h?.19:.26),d-p),l.gain.linearRampToValueAtTime(0,d),u.pan.value=c,l.connect(u).connect(i);for(let g of h?[-6,7]:[0]){let _=n.createOscillator();h?_.setPeriodicWave(t):_.type="triangle",_.detune.setValueAtTime(g-11,r),_.detune.linearRampToValueAtTime(g,r+p),_.detune.linearRampToValueAtTime(g-3,d),_.frequency.value=jv(s),_.connect(l),_.start(r),_.stop(d+.002)}}}function t2(n){let e=e2(n),t;return fetch("ensemble.mp3").then(i=>{if(!i.ok)throw new Error("sample bank unavailable");return i.arrayBuffer()}).then(i=>n.decodeAudioData(i)).then(i=>{t=i}).catch(()=>{}),(i,s,r,o,a,c,h=0,l=0)=>{if(s==="reed"||!t)return e(i,r,o,s==="reed"?a:Math.min(.57,a),c,h,s==="reed");let[u,d]=$v[s],p=0;for(let w=1;w<d.length;w++)Math.abs(d[w]-r)<Math.abs(d[p]-r)&&(p=w);let g=u+p,_=g>=23,f=_?23*2.25+(g-23)*.75:g*2.25,m=n.createBufferSource(),M=n.createGain(),v=n.createStereoPanner();m.buffer=t;let x=2**((r-d[p])/12),C=o+Math.min((_?.68:2.14)/x,a),A=Math.min(.105,(C-o)*.31);m.playbackRate.setValueAtTime(x*2**(l/12),o),l&&m.playbackRate.exponentialRampToValueAtTime(x,o+Math.min(.067,A)),v.pan.value=h,M.gain.setValueAtTime(0,o),M.gain.linearRampToValueAtTime(c,o+.004),M.gain.setValueAtTime(c,C-A),M.gain.linearRampToValueAtTime(0,C),m.connect(M).connect(v).connect(i),m.start(o,f+.017),m.stop(C+.004)}}function n2(n){let e=new Map;return(t,i,s,r,o,a=1)=>{if(!e.has(i)){let d={leaves:4.2,fire:3.28,paper:.39,boot:.22,knock:.145}[i],p=n.createBuffer(1,Math.floor(16e3*d),16e3),g=p.getChannelData(0),_=0,f=0,m=0;for(let M=0;M<g.length;M++){let v=M/16e3,x=v/d,C=Math.random()*2-1;_+=.033*(C-_),f+=.24*(C-f);let A=Math.sin(x*Math.PI);i==="leaves"&&(g[M]=(_+.15*f)*A*A*(.62+.16*Math.cos(7*v)+.14*Math.sin(v*12))),i==="fire"&&(Math.random()<7e-4&&(m=.37+Math.random()*.33),m*=.991,g[M]=(.41*_+.064*f+m*C)*A),i==="boot"&&(g[M]=(.38*f+.74*_+.36*Math.sin(2*Math.PI*117*v))*Math.exp(-26*v)),i==="paper"&&(g[M]=f*A*(.57+.4*Math.sin(v*35))),i==="knock"&&(g[M]=(.31*C+.48*Math.sin(2*Math.PI*518*v)+.23*Math.sin(2*Math.PI*1061*v))*Math.exp(-56*v)),g[M]*=Math.min(1,M/8,(g.length-M)/86)}e.set(i,p)}let c=n.createBufferSource(),h=n.createGain(),l=n.createStereoPanner();c.buffer=e.get(i),c.playbackRate.value=a,h.gain.value=r,l.pan.value=o,c.connect(h).connect(l).connect(t),c.start(s)}}function Km(n,e,t,i,s){for(let[r,o]of[[0,1640],[.176,2160],[.43,1880]]){let a=n.createOscillator(),c=n.createGain(),h=n.createStereoPanner(),l=t+r;a.frequency.setValueAtTime(o,l),a.frequency.exponentialRampToValueAtTime(o*1.48,l+.063),a.frequency.exponentialRampToValueAtTime(o*.87,l+.159),c.gain.setValueAtTime(0,l),c.gain.linearRampToValueAtTime(i,l+.034),c.gain.exponentialRampToValueAtTime(1e-5,l+.16),h.pan.value=s,a.connect(c).connect(h).connect(e),a.start(l),a.stop(l+.165)}}var Sl=class{constructor(){this.on=!1,this.day=1,this.solo=!1}set(e){if(this.on=!!e,!this.ctx&&this.on){let t=globalThis.AudioContext||globalThis.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}let i=this.ctx;this.sample=t2(i),this.noise=n2(i);let s=i.createGain(),r=i.createDynamicsCompressor();s.gain.value=.69,r.threshold.value=-12,r.knee.value=14,s.connect(r).connect(i.destination),this.out=s,this.visibility=()=>this.transport(),document.addEventListener("visibilitychange",this.visibility),this.reset()}this.transport()}scene({day:e=1,solo:t=!1}={}){let i=Kv(Math.floor(Number(e))||1,1,4);this.solo=!!t,i!==this.day&&(this.day=i,this.ctx&&this.reset())}reset(){let e=this.ctx,t=e.currentTime;this.score&&this.score.gain.setTargetAtTime(0,t,.061),this.score=e.createGain(),this.score.gain.value=0,this.score.gain.setTargetAtTime(.87,t,.157),this.score.connect(this.out);let i=e.createGain(),s=e.createDelay(),r=e.createBiquadFilter();r.frequency.value=2400,i.gain.value=.146,s.delayTime.value=jm[this.day-1].pulse*.68,this.score.connect(r).connect(s).connect(i).connect(this.out),this.next=t+.114,this.step=0,this.pump()}transport(){let e=this.ctx;if(e){if(!this.on||document.hidden){clearInterval(this.timer),this.timer=null,e.suspend().catch(()=>{});return}e.state!=="running"&&e.resume().catch(()=>{}),!this.timer&&(this.pump(),this.timer=setInterval(()=>this.pump(),180))}}pump(){if(!this.on||document.hidden)return;let e=this.ctx.currentTime;for(this.next<e-.025&&(this.next=e+.045);this.next<e+.79;)this.next+=this.pulse(this.step++,this.next)}pulse(e,t){let{pulse:i,bars:s,lead:r,answer:o}=jm[this.day-1],a=s[0].length-1,c=Math.floor(e/a),h=c%s.length,l=e%a,[u,...d]=s[h],[p,g,_,f]=Jv[u],m=Math.floor(c/s.length)%3,M=this.solo,v=this.day===3||M&&this.day===2,x=(b,R,P,F,G,W=0,H=0)=>this.sample(this.score,b,R,t+W,P,F,G,H);l===0&&((h%2===0||v)&&this.noise(this.score,v?"fire":"leaves",t,v?.165:.225,h%4?.48:-.48),h===7&&!v&&Km(this.ctx,this.score,t+.72,.014,.57));let C=this.day===4||this.day===3&&h%4>=2,A=C?3:2,w=l%A===0;if((l===0||this.day===1&&l===4||C&&l===3)&&(x("pizz",p+(l===0?0:7),.76,.415,-.25),!M&&h%4===2&&x("bassoon",p+12,.38,.24,.27,.014)),!w&&(!C||l%A===2)){let b=this.day===2?.17:.137;x("reed",g,i*.81,b,-.43),x("reed",f,i*.78,b,-.41,.013),!M&&this.day>=3&&x("short",_+12,.3,.126,.4)}this.day===2&&w&&l!==0&&x("harp",_,.96,.24,-.29),(this.day===1&&l===2||this.day===3&&l===4||this.day===4&&l===1)&&x("harp",f,.84,.238,.24,.023),l===0&&h%8===7&&x("glock",f+12,1.16,.173,.55);let T=d[l];if(T>0){let b=d.slice(l+1).findIndex(H=>H!==0),R=(b<0?a-l:b+1)*i,F=(m===1?h<8:h>=8)?o:r,G=d[l+1]===-1,W=F==="flute"&&T<64?12:0;x(F,T+W,R*(G?.69:.91)+.037,F==="reed"?.245:.281,.14,.016,l===0&&h%4===0?-.86:0),!M&&m===2&&w&&x("short",T-12,.32,.194,-.28,.032),M&&l===0&&x("harp",T,.88,.139,-.32,.054)}else T===-1&&h%2===1&&x("bassoon",p+12,.34,.251,-.15);return i}hit(e="tap"){if(!this.on||!this.ctx||document.hidden)return;let t=this.ctx,i=t.currentTime+.01,s=(a,c,h,l,u,d=0,p=0)=>this.sample(this.out,a,c,i+h,l,u,d,p),r=(a,c,h,l=0,u=1)=>this.noise(this.out,a,i+c,h,l,u),o=(a,c,h,l)=>c.forEach((u,d)=>s(a,u,d*h,.69,l,(d/c.length-.5)*.66));switch(e){case"start":o("harp",[55,62,67,71,74],.083,.39),s("clarinet",79,.34,.61,.24,.28,-.82);break;case"move":r("boot",0,.45,-.34,.87),r("boot",.156,.33,.08,1.04),r("boot",.31,.41,.39,.96),s("click",51,.318,.178,.43,.4);break;case"draw":r("paper",0,.32,-.27,1.38),r("knock",.228,.31,.18,.83);break;case"recruit":s("bassoon",52,0,.33,.54,-.18),s("bassoon",55,.165,.36,.42,.12),s("clarinet",72,.319,.394,.29,.34,-1.73);break;case"clover":o("glock",[76,81,88],.095,.34);break;case"activate":r("knock",0,.37),s("short",67,.028,.239,.38),s("short",74,.154,.34,.33,.29);break;case"quest":o("harp",[50,57,62,66,69,74],.071,.355),s("flute",74,.35,.56,.251);break;case"day":r("paper",0,.243),s("glock",67,.07,1.21,.284,-.24),s("glock",74,.33,1.18,.253,.24);break;case"bird":Km(t,this.out,i,.047,.34);break;case"win":o("harp",[43,50,55,59,62,67,71,74,79],.076,.398),s("reed",67,.61,.72,.294,-.32),s("reed",71,.64,.74,.24,-.18),s("clarinet",74,.67,.76,.26,.23),s("glock",79,.72,1.51,.32,.42);break;default:r("knock",0,.36,0,.96+Math.random()*.13),s("click",56,.022,.103,.21)}}};var Ze=n=>document.querySelector(n),Ni=new Sl,Ln=Ze("dialog"),s0=["#ffc758","#98d857","#ff7056","#54c6ec","#d196ff"],i2=!matchMedia("(prefers-reduced-motion: reduce)").matches,r0="pilgrims.trail.v1",ue,Xn,at,qt,Rf=[],El,e0,vr=!1,bs=!1,Wn=!1,Gn="",xs=!0,vs,Qt=ys()?"online":"solo",Ss=2,Al="medium",Do=!1,gr="A",Fo=0,Cl=1,_r=!1,Oo="";try{vs=JSON.parse(localStorage.getItem(r0)),Oo=localStorage.getItem("pil.name")||"",xs=localStorage.getItem("pil.sound")!=="off",_r=localStorage.getItem("pil.fast")==="1"}catch{}function et(n,e,...t){let i=document.createElement(n);return i.className=e,i.append(...t.filter(s=>s!=null&&s!==!1)),i}var Ne=(n,...e)=>et("div",n,...e);function Ge(n,e,t="",i){let s=et("button",t,...Array.isArray(n)?n:[n]);return i&&(s.id=i),e?s.onclick=e:s.disabled=!0,s}var Cf=new WeakMap;function Pf(n,e,t=""){Cf.has(n)||Cf.set(n,n.toDataURL("image/png"));let i=et("img",e);return i.src=Cf.get(n),i.alt=t,i.draggable=!1,i}var Ut=n=>Pf(Ps(n),"icon",nn[n]||""),ko=n=>Pf(vd(n),"avatar"),Pl=n=>Pf(rh(n),"face",n.name);function Yt(n,...e){Ze("#modal").replaceChildren(et("h2","",n),...e.filter(Boolean)),Ze("#modal").scrollTop=0,Ln.open||Ln.showModal(),Ln.scrollTop=0}function As(){Ln.close()}Ze("#close").onclick=As;function o0(n){let e=Ln.getBoundingClientRect();return n.target===Ln&&(n.clientX<e.left||n.clientX>e.right||n.clientY<e.top||n.clientY>e.bottom)}var wl=!1;Ln.onpointerdown=n=>{wl=o0(n)};Ln.onclick=n=>{wl&&o0(n)&&As(),wl=!1};Ln.onclose=()=>{wl=!1};function Vo(n){let e=Ze("output");clearTimeout(e0),e.textContent=n,e.hidden=!n,e0=setTimeout(()=>e.hidden=!0,2e3)}function Il(n,e){try{localStorage.setItem(n,e)}catch{}}function If(){Ni.set(xs),Ze("#sound").textContent=xs?"\u266B \u58F0\u97F3":"\u9759\u97F3"}Ze("#sound").textContent=xs?"\u266B \u58F0\u97F3":"\u9759\u97F3";Ze("#sound").onclick=()=>{xs=!xs,If(),Il("pil.sound",xs?"on":"off"),Ni.hit("tap")};function yr(n=Xo(ue)){let[e,t,i]=ws[n],s=et("a","source","\u82F1\u6587\u539F\u6587 \u2197");s.href=Zf,s.target="_blank",s.rel="noopener noreferrer";let r=Ge("\u4E0A\u4E00\u9875",n>0?()=>yr(n-1):null),o=Ge("\u4E0B\u4E00\u9875",n+1<ws.length?()=>yr(n+1):null);Yt("\u5929\u8DEF\u5386\u7A0B \xB7 "+e,Ne("leaf",Qf(n),et("p","rubric","\u7EA6\u7FF0\xB7\u73ED\u626C\u3000\u7B2C\u4E00\u90E8\u3000\xB7\u3000\u7B2C "+(n+1)+" / 12 \u9875"),et("blockquote","","\u201C"+t+"\u201D"),et("p","excerpt",i),Ne("turn-leaf",r,ue?Ge("\u5F53\u524D\u4E66\u7B7E",()=>yr(Xo(ue))):s,o),Ne("fine","\u539F\u8457\u9009\u8BFB \xB7 \u82F1\u6587\u6458\u53E5\u4E0E\u4E2D\u6587\u6897\u6982\u3002\u56DB\u5929\u5341\u4E8C\u8F6E\u5404\u5BF9\u5E94\u4E00\u9875\uFF0C\u72EC\u7ACB\u4E8E\u684C\u6E38\u89D2\u8272\u3001\u4EFB\u52A1\u4E0E\u8BA1\u5206\u3002",ue&&s)),ue?.over&&Ge("\u8FD4\u56DE\u8BA1\u5206\u518C",xr,"wide")),Ni.hit("draw")}Ze("#reading").onclick=()=>yr();Ze("#help").onclick=()=>Yt("\u6797\u95F4\u65C5\u884C\u624B\u8BB0",Ge("\u73ED\u626C\u300A\u5929\u8DEF\u5386\u7A0B\u300B \xB7 \u539F\u8457\u4F34\u8BFB",()=>yr(),"wide"),Ne("intro","\u56DB\u5929\u65C5\u7A0B\uFF0C\u6BCF\u5929\u6BCF\u4EBA\u884C\u52A8\u4E09\u6B21\u3002\u5B8C\u6210\u5192\u9669\u548C\u516C\u5171\u4EFB\u52A1\uFF0C\u8D62\u5F97\u6700\u591A\u661F\u661F\u3002"),...[["map","\u542F\u7A0B","\u4ECE\u89D2\u843D\u62FF\u4E00\u4EF6\u7269\u54C1\u3002\u70B9\u5730\u56FE\u4E0A\u7684\u4EAE\u724C\u67E5\u770B\u76EE\u7684\u5730\u548C\u53EF\u7528\u8D70\u6CD5\uFF0C\u6216\u5148\u70B9\u4EA4\u901A\u5DE5\u5177\u7B5B\u9009\u3002\u624B\u6307\u62D6\u52A8\u68CB\u76D8\u3001\u53CC\u6307\u7F29\u653E\uFF0C\u70B9\u300C\u5168\u666F\u300D\u91CD\u7F6E\u3002"],...li.map(n=>[n.id,n.name,n.desc]),["fire","\u6BCF\u5929\u9009\u56DB\u79CD\u8D70\u6CD5\u4E2D\u7684\u4E09\u79CD","\u6BCF\u79CD\u5F53\u5929\u53EA\u80FD\u7528\u4E00\u6B21\u3002\u62B5\u8FBE\u8425\u706B\u62DB\u52DF\u540C\u4F34\uFF0C\u5176\u4F59\u683C\u5B50\u62FE\u53D6\u7269\u54C1\u3002\u540C\u683C\u6CA1\u6709\u724C\u5C31\u4ECE\u5BF9\u5E94\u724C\u5806\u8865\u62BD\u3002"],["companion","\u6FC0\u6D3B\u4F19\u4F34","\u624B\u724C\u7684\u65B9\u5F62\u6807\u8BB0\u4E0E\u89D2\u8272\u5339\u914D\u65F6\uFF0C\u53EF\u51FA\u724C\u53D1\u52A8\u80FD\u529B\uFF0C\u4E5F\u53EF\u4EE5\u62FF\u4E00\u679A\u5E78\u8FD0\u8349\u3002\u9886\u961F\u53EF\u518D\u6B21\u79FB\u52A8\u548C\u9884\u7559\u5192\u9669\u3002\u6BCF\u4F4D\u89D2\u8272\u53EA\u4FDD\u7559\u4E00\u4EF6\u7269\u54C1\u3002"],["adventure","\u5B8C\u6210\u4E00\u4EF6\u5192\u9669","\u68C0\u67E5\u540C\u4F34\u7C7B\u578B\u548C\u7269\u54C1\u989C\u8272\u3002\u529B\u91CF\u4E3A\u7EA2\uFF0C\u4EA4\u8C08\u4E3A\u84DD\uFF0C\u8352\u91CE\u4E3A\u7EFF\uFF0C\u91D1\u8272\u4E07\u80FD\u3002\u624B\u4E2D\u4E0E\u89D2\u8272\u6301\u6709\u7684\u7269\u54C1\u90FD\u80FD\u652F\u4ED8\u3002\u6309\u8981\u6C42\u8BA9\u53C2\u4E0E\u7684\u540C\u4F34\u9000\u4F11\u3002\u4E5F\u53EF\u4EE5\u8DF3\u8FC7\u3002"],["quill","\u6216\u62A5\u540D\u516C\u5171\u4EFB\u52A1","\u4EA4\u4E09\u4EF6\u5BF9\u5E94\u7269\u54C1\uFF0C\u6BCF\u4EBA\u6709\u4E24\u652F\u7FBD\u6BDB\u7B14\u3002\u6BCF\u4E2A\u4EFB\u52A1\u7684\u524D\u4E09\u5E2D\u989D\u5916\u5F97 2\u30011\u30010 \u5206\u3002\u6536\u96C6 1\u30012\u30013\u30014 \u5F20\u5339\u914D\u5361\u5206\u522B\u5F97 1\u30012\u30014\u30016 \u5206\uFF0C\u9000\u4F11\u540C\u4F34\u4E5F\u7B97\u3002"],["clover","\u5E78\u8FD0\u8349","\u4E00\u679A\u53EF\u6539\u53D8\u4E00\u6B21\u7269\u54C1\u989C\u8272\u6216\u6FC0\u6D3B\u7B26\u53F7\u3002\u4E24\u679A\u53EF\u6539\u4E00\u6B21\u540C\u4F34\u7C7B\u578B\uFF0C\u4E5F\u80FD\u76F4\u63A5\u62BD\u4E00\u5F20\u7269\u54C1\u3002\u7EC8\u5C40\u6BCF\u4E09\u679A\u5F97\u4E00\u5206\u3002"],["journey","\u8FDB\u9636\u65C5\u7A0B","\u8D70\u8BBF\u8DEF\u6807\u540E\u7FFB\u5F00\u65B0\u8DEF\u7EBF\u3002\u672A\u5B8C\u6210\u7684\u65C5\u7A0B\u6BCF\u4E2A\u5DF2\u8BBF\u5730\u70B9\u5F97\u4E00\u5206\u3002\u603B\u5206\u76F8\u540C\u5148\u6BD4\u8F83\u624B\u724C\u6570\u91CF\uFF0C\u518D\u5E73\u624B\u5219\u5171\u4EAB\u80DC\u5229\u3002"],["sun","\u5355\u4EBA\u6311\u6218","\u7D2B\u8272\u9A6F\u9E70\u4EBA\u6BCF\u56DE\u5408\u7FFB\u4E24\u5F20\u6307\u4EE4\uFF0C\u5148\u98DE\u9E70\u3001\u518D\u730E\u4EBA\u3002\u4ED6\u5FFD\u7565\u540C\u4F34\u8981\u6C42\uFF0C\u4F59\u724C\u6BCF\u5F20\u4E00\u5206\uFF0C\u5F00\u542F\u65C5\u7A0B\u65F6\u989D\u5916\u52A0\u4E94\u5206\u3002"]].map(([n,e,t])=>Ne("entry",Ut(n),Ne("",et("strong","",e),et("p","",t)))),et("p","fine","\u4F9D\u636E\u7528\u6237\u63D0\u4F9B\u7684 Pilgrims V17 \u5236\u4F5C\u3002\u539F\u4F5C\u8BBE\u8BA1 Radim Jurda\u3002\u672A\u5728\u8BF4\u660E\u4E66\u51FA\u73B0\u7684\u5355\u5361\u91C7\u7528\u672C\u4F5C\u914D\u7F6E\u3002"));for(let n=0;n<22;n++){let e=et("i","");e.style.cssText="left:"+Math.random()*100+"%;top:"+Math.random()*100+"%;animation-delay:-"+Math.random()*13+"s;animation-duration:"+(6+Math.random()*7)+"s",Ze("#motes").append(e)}function Tl(n,e,t,i,s=""){return Ne("setting "+s,n&&et("small","",n),Ne("segments",...e.map(([r,o])=>Ge(o,()=>{i(r),Bo()},r===t?"picked":""))))}function t0(){let n=et("input","name");return n.maxLength=8,n.placeholder="\u8F93\u5165\u65C5\u4EBA\u6635\u79F0",n.value=Oo,n.oninput=()=>{Oo=n.value},n}function Bo(){let n=!!ys(),e=Qt==="solo",t=Ze("#config");if(t.replaceChildren(),n){t.append(Ne("desc",bl()?"\u65C5\u4F34\u8FD8\u5728\u7B49\u4F60":"\u670B\u53CB\u9080\u8BF7\u4F60\u540C\u884C"),t0(),Ge(bl()?"\u91CD\u8FDE\u623F\u95F4":"\u52A0\u5165\u623F\u95F4",n0,"primary","start"),Ge("\u8FD4\u56DE\u4E3B\u753B\u9762",Ts,"wide"));return}t.append(Tl("",[["solo","\u9A6F\u9E70\u4EBA"],["ai","\u4EBA\u673A"],["pass","\u540C\u673A"],["online","\u8054\u673A"]],Qt,i=>Qt=i,"tabs")),t.append(Ne("desc",{solo:"\u72EC\u81EA\u4E0A\u8DEF\uFF0C\u4E0E\u730E\u4EBA\u548C\u4ED6\u7684\u9E70\u4E00\u51B3\u9AD8\u4E0B\u3002",ai:"\u4E00\u4EBA\u5E26\u961F\uFF0C\u4E0E\u7535\u8111\u65C5\u56E2\u6BD4\u62FC\u56DB\u5929\u7684\u6536\u83B7\u3002",pass:"\u8F6E\u6D41\u4F20\u9012\u8BBE\u5907\uFF0C\u4EA4\u63A5\u65F6\u81EA\u52A8\u6536\u8D77\u624B\u724C\u3002",online:"\u5206\u4EAB\u94FE\u63A5\u9080\u8BF7\u670B\u53CB\uFF0C\u7535\u8111\u8865\u8DB3\u7A7A\u4F4D\u3002"}[Qt])),Qt==="online"&&t.append(t0()),e?t.append(Tl("\u96BE\u5EA6",[["easy","\u8F7B\u677E"],["medium","\u666E\u901A"],["hard","\u56F0\u96BE"],["hardcore","\u6781\u9650"]],Al,i=>Al=i)):t.append(Tl("\u4EBA\u6570",[2,3,4].map(i=>[i,i+" \u4EBA"]),Ss,i=>Ss=i)),t.append(Tl("\u9886\u961F",Zo[gr].map((i,s)=>[s,[ko(s),i.name]]),Fo,i=>Fo=i,"roles")),t.append(Ne("checks",Ge("\u8FDB\u9636\u65C5\u7A0B",()=>{Do=!Do,Bo()},Do?"enabled":""),Ge("\u9886\u961F B \u9762",()=>{gr=gr==="A"?"B":"A",Bo()},gr==="B"?"enabled":""))),t.append(Ge(Qt==="online"?"\u521B\u5EFA\u8425\u5730":"\u8E0F\u4E0A\u65C5\u7A0B\u3000\u2192",n0,"primary","start")),vs&&t.append(Ge("\u7EE7\u7EED\u4E0A\u6B21\u3000\xB7\u3000\u7B2C "+vs.g.round+" \u5929",()=>Ll(vs),"wide","resume"))}function a0(){return{count:Ss,advanced:Do,side:gr,roles:[Fo,...[0,1,2,3].filter(n=>n!==Fo)]}}function n0(){if(Qt==="online"){If(),Il("pil.name",Oo);let n=bl();Ze("#config").replaceChildren(Ne("desc","\u6B63\u5728\u70B9\u4EAE\u8425\u706B\u2026"),Ge("\u9000\u51FA",Ts)),at=Jm({name:n?.name||mr(Oo),limit:ys()?void 0:Ss,settings:a0(),restore:n},o2,s2)}else vs?Yt("\u5F00\u59CB\u65B0\u65C5\u7A0B\uFF1F",Ne("intro","\u672C\u5730\u53EA\u4FDD\u7559\u4E00\u5C40\uFF0C\u5F00\u59CB\u540E\u4F1A\u8986\u76D6\u4E0A\u4E00\u6B21\u8FDB\u5EA6\u3002"),Ge("\u51FA\u53D1",()=>Ll(),"primary")):Ll()}async function Ll(n){if(As(),If(),!Xn){let e=Ne("dealing","\u6B63\u5728\u94FA\u5F00\u5730\u56FE\uFF0C\u5206\u53D1\u65C5\u9014\u5361\u724C\u2026");e.setAttribute("role","status"),document.body.append(e),document.querySelector("header").inert=!0,Ze("#home").inert=!0,await new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t))),e.remove(),document.querySelector("header").inert=!1,Ze("#home").inert=!1}n?(ue=n.g,Cl=n.human,Qt=n.mode,Ss=n.count,Do=ue.advanced,gr=ue.side,Fo=ue.players[0].role,Al=ue.difficulty||"medium"):(Cl=Qt==="pass"?Ss:1,ue=jo({...a0(),difficulty:Al,solo:Qt==="solo"})),c0(),Uf(null,!0)}function c0(){Ze("#home").hidden=!0,Ze("main").hidden=Ze("#menu").hidden=!1,document.body.classList.add("playing"),Xn||(Xn=Lm(Ze("#world"),c2)),Ni.hit("start")}function Df(){clearTimeout(El),As(),ue=null,vr=Wn=bs=!1,Gn="",Ze("main").hidden=Ze("#menu").hidden=Ze("#veil").hidden=!0,Ze("#home").hidden=!1,Ze("#clock").replaceChildren(),Ze("#reading").textContent="\u4F34\u8BFB",document.body.classList.remove("playing"),Vo(""),Ze("#flight").replaceChildren(),Bo()}function Ts(){at?.close(),at=qt=null,history.replaceState(null,"",location.pathname+location.search),Df()}function s2(n,e=!1){bs=!0,ue?(Vo(n),br()):Ze("#config").replaceChildren(Ne("desc",n),Ge("\u9000\u51FA",Ts,"wide")),e&&Yt("\u8FDE\u63A5\u4E2D\u65AD",Ne("intro",n),Ge("\u91CD\u65B0\u8FDE\u63A5",()=>location.reload()),Ge("\u8FD4\u56DE\u4E3B\u753B\u9762",Ts))}function r2(){let n=qt.seats.filter(i=>i.online).length+" / "+qt.limit+" \u4F4D\u65C5\u4EBA",e=et("input","name");e.value=at.link,e.readOnly=!0,e.onclick=()=>e.select();let t=Ge("\u590D\u5236\u9080\u8BF7\u94FE\u63A5",async()=>{try{await navigator.clipboard.writeText(at.link),t.textContent="\u5DF2\u590D\u5236"}catch{e.select(),t.textContent="\u8BF7\u624B\u52A8\u590D\u5236"}},"wide");Ze("#config").replaceChildren(Ne("desc",n+"\u3000\xB7\u3000\u623F\u4E3B\u8BF7\u4FDD\u6301\u5728\u7EBF"),Ne("guests",...qt.seats.map((i,s)=>Ne("",i.name,s===qt.seat?" \xB7 \u4F60":"",i.online?"":" \xB7 \u5DF2\u79BB\u7EBF"))),e,t,at.host?Ge("\u5168\u5458\u51FA\u53D1\u3000\u2192",()=>at.start(),"primary","begin"):Ne("desc","\u7B49\u5F85\u623F\u4E3B\u51FA\u53D1"),Ge("\u9000\u51FA\u623F\u95F4",Ts,"wide"))}function o2(n){if(!at)return;let e=ue,t=qt?.revision!==n.revision;if(qt=n,bs=vr=!1,!n.game)return r2();ue=n.game,e||c0(),t?Uf(e?.turn,!e):br()}var zo=()=>at?qt.seat===ue.turn:ue.turn<Cl,Mr=()=>at?qt.seat:Qt==="pass"?ue.turn:0,l0=()=>at?ue.totals:Er(ue);function Es(n){let e=ue.players[n];return at?qt.seats[n].name+(n===qt.seat?" \xB7 \u4F60":""):e.role===4?"\u9A6F\u9E70\u4EBA":(Qt==="pass"?"\u73A9\u5BB6"+(n+1):n?"\u7535\u8111":"\u4F60")+" \xB7 "+e.leader.name}function Uf(n,e=!1){if(As(),Gn="",vr=!1,clearTimeout(El),at||(vs=ue.over?null:{g:ue,human:Cl,mode:Qt,count:Ss},Il(r0,JSON.stringify(vs))),Rf=ue.over?[]:at?qt.choices:Hi(ue),Wn=!at&&Qt==="pass"&&!ue.over&&(e||n!==ue.turn),Ni.scene({day:ue.round,solo:ue.solo}),br(),ue.over)return Ni.hit("win"),xr();if(Wn){Ze("#flight").replaceChildren(),Vo("");let t=Ze("#veil");t.hidden=!1,t.replaceChildren(ko(ue.players[ue.turn].role),et("h2","",Es(ue.turn)),Ne("","\u8BF7\u628A\u8BBE\u5907\u4EA4\u7ED9\u8FD9\u4F4D\u65C5\u4EBA"),Ge("\u67E5\u770B\u6211\u7684\u884C\u56CA",()=>{Wn=!1,t.hidden=!0,br()},"primary","reveal"))}if(e||l2(),!at&&!zo()){let t=()=>{if(!(!ue||ue.over||at||zo())){if(Ln.open){El=setTimeout(t,300);return}h0(Ko(ue),!0)}};El=setTimeout(t,_r?150:ue.event?.pos!=null?1150:790)}}function h0(n,e=!1){if(!ue||ue.over||Wn||vr||bs||!e&&!zo()||!Rf[n])return;As();let t=ue.turn;if(at){vr=!0,at.move({action:n,revision:qt.revision});return}Tr(ue,n)?Uf(t):Vo("\u6B64\u884C\u52A8\u5DF2\u4E0D\u53EF\u7528")}Bo();var Nf=n=>"ABCDE"[n%5]+(Math.floor(n/5)+1);function Ff(){return!zo()||vr||bs||Wn?[]:Rf.map((n,e)=>({...n,i:e}))}function u0(n){return Ff().filter(e=>e.card?.id===n.id||e.target===n.id)}function a2(n){if(!n)return"";let e=[];return n.level&&e.push("\u7B2C "+n.level+" \u7EA7"),n.types?.length&&e.push(n.types.map(t=>nn[t]).join(" / ")),n.symbols&&e.push(n.symbols.map(t=>nn[t]).join(" / ")+" \u6FC0\u6D3B"),n.needs?.length&&e.push("\u9700\u8981 "+n.needs.map(t=>nn[t]).join("\u3001")),n.retire&&e.push("\u544A\u522B "+n.retire+" \u540D"),n.cost&&e.push("\u652F\u4ED8 "+n.cost.map(t=>nn[t]).join("\u3001")),n.held&&e.push("\u6301\u6709 "+n.held.name),n.spots&&e.push("\u8DEF\u6807 "+n.spots.map(Nf).join(" \xB7 ")),e.join("\u3000")}function Ms(n,e="",t=!0){if(!n)return Ne("card empty");let i=Ge(Pl(n),t?()=>Rl(n):void 0,"card "+e+(u0(n).length?" available":""));return i.title=n.name+"\u3000"+n.desc,n.held&&i.append(et("small","badge",n.held.name)),n.signers?.length&&i.append(et("small","badge",n.signers.length+"/3")),i}function Uo(n){let e=n.desc||"",t=Ge([n.card&&Pl(n.card),Ne("text",et("strong","",n.label),e&&et("small","",e))],()=>h0(n.i),"choice "+n.kind+(n.confirm?" confirm":""));return t.dataset.action=n.i,t}function f0(n){return n?Ne("details",Pl(n),Ne("",et("h3","",n.name),et("p","",a2(n)),Ne("benefit",n.desc),n.signers?.length?et("p","","\u5DF2\u62A5\u540D\u3000"+n.signers.map(Es).join("\u3001")):null,n.held&&Ge("\u67E5\u770B "+n.held.name,()=>Rl(n.held)))):Ne("intro","\u6B64\u5904\u6CA1\u6709\u660E\u724C\uFF0C\u62B5\u8FBE\u540E\u4ECE\u5BF9\u5E94\u724C\u5806\u62BD\u724C\u3002")}function Rl(n){let e=u0(n);Yt(n.name,f0(n),...e.map(Uo),!e.length&&ue.phase==="adventure"&&["quest","adventure"].includes(n.kind)&&Ne("intro","\u5F53\u524D\u65E0\u6CD5\u5B8C\u6210\uFF0C\u8BF7\u67E5\u770B\u8D39\u7528\u3001\u540C\u4F34\u4E0E\u7FBD\u6BDB\u7B14\u4F59\u91CF\u3002"))}function c2(n){if(!ue||Wn||Ln.open)return;Ni.hit("tap");let e=ue.board[n],t=No().filter(i=>i.pos===n);Yt(Nf(n)+"\u3000"+(xn.includes(n)?"\u7BDD\u706B\u8425\u5730":"\u6797\u95F4\u5C0F\u5F84"),f0(e),...t.map(Uo),!t.length&&Ne("intro",Gn?"\u5DF2\u7B5B\u9009\u8D70\u6CD5\uFF0C\u6362\u4E00\u79CD\u8D70\u6CD5\u518D\u8BD5\u3002":"\u8BE5\u4F4D\u7F6E\u5F53\u524D\u4EC5\u53EF\u67E5\u770B\u3002"))}function No(){return Ff().filter(n=>Number.isInteger(n.pos)&&(!Gn||!n.mode||n.mode===Gn))}function i0(){return Ne("library",et("h3","",Ut("adventure"),"\u5192\u9669\u59D4\u6258"),Ne("shelf",...ue.display.map(n=>Ms(n))),et("h3","",Ut("quill"),"\u516C\u5171\u4EFB\u52A1"),Ne("shelf",...ue.quests.map(n=>Ms(n))),Ne("fine","\u6BCF\u4EBA\u4E24\u652F\u7FBD\u6BDB\u7B14\u3002\u5148\u62A5\u540D\u989D\u5916\u5F97\u5206\u3002"))}function d0(n){let e=[n.leader,...n.party].filter(Boolean);return Ne("company",Ne("shelf",...e.map(t=>Ms(t)),...n.reserve.map(t=>Ms(t)),n.journey&&Ms(n.journey)))}function wf(n){let e=ue.players[n],t=(i,s)=>s.length&&Ne("collection",et("h3","",i),Ne("shelf",...s.map(r=>Ms(r))));Yt(Es(n),Ne("intro","\u884C\u56CA "+e.hand.length+"\u3000\u5E78\u8FD0\u8349 "+e.clovers+"\u3000\u7FBD\u6BDB\u7B14 "+e.quills),e.journey&&Ne("benefit","\u65C5\u7A0B\u3000"+e.journey.name+"\u3000"+e.journey.spots.map(i=>Nf(i)+(e.visited.includes(i)?" \u2713":"")).join("\u3000")),d0(e),(n===Mr()||ue.over)&&t("\u884C\u56CA",e.hand),t("\u5DF2\u5B8C\u6210\u5192\u9669",e.done),t("\u9000\u4F11\u540C\u4F34",e.retired),t("\u8D70\u8FC7\u7684\u65C5\u7A0B",e.trips))}function xr(){let n=l0();Yt(ue.over?"\u8425\u706B\u591C\u8BDD \xB7 \u65C5\u7A0B\u7EC8\u7AE0":"\u65C5\u884C\u8BA1\u5206\u518C",ue.over&&Ne("victory",ue.winners.map(Es).join("\u3001")+(ue.winners.length>1?" \u5171\u4EAB\u80DC\u5229":" \u83B7\u80DC")),...n.map((e,t)=>Ge([ko(ue.players[t].role),Ne("text",et("strong","",Es(t)),et("small","","\u5192\u9669 "+e.adventures+"  \xB7  \u4EFB\u52A1 "+e.quests+"  \xB7  \u65C5\u7A0B "+e.journeys+"  \xB7  \u5E78\u8FD0\u8349 "+e.clovers+(ue.players[t].role===4?"  \xB7  \u7269\u54C1 "+e.items:""))),et("b","",e.total+" \u2605")],()=>wf(t),"score")),Ne("fine","\u540C\u5206\u5148\u6BD4\u8F83\u884C\u56CA\u4E2D\u7684\u5269\u4F59\u624B\u724C\u3002\u70B9\u540D\u5B57\u67E5\u770B\u65C5\u7A0B\u548C\u4F19\u4F34\u3002"),ue.over&&Ge("\u7FFB\u5F00\u7EC8\u9875 \xB7 \u5929\u57CE",()=>yr(11),"wide"),ue.over&&(!at||at.host)&&Ge("\u518D\u8D70\u4E00\u7A0B",()=>{at?at.start():Ll()},"primary"),ue.over&&Ge("\u56DE\u4E3B\u753B\u9762",at?Ts:Df,"wide"))}function Lf(){Yt("\u6CBF\u9014\u89C1\u95FB",...ue.log.slice().reverse().map(n=>Ne("line",n)))}function Of(){Yt("\u6797\u95F4\u8425\u5730",Ne("intro",at?"\u672C\u684C\u91C7\u7528\u597D\u53CB\u8054\u673A\u3002\u623F\u4E3B\u987B\u4FDD\u6301\u9875\u9762\u5728\u7EBF\u3002":"\u6BCF\u6B21\u884C\u52A8\u90FD\u4F1A\u81EA\u52A8\u4FDD\u5B58\u3002"),...at?qt.seats.map((n,e)=>Ne("line",n.name+"\u3000"+(n.ai?"\u7535\u8111":e===0?"\u623F\u4E3B":n.online?"\u5728\u7EBF":"\u79BB\u7EBF"),!n.online&&!n.ai&&at.host&&!ue.over&&Ge("\u7535\u8111\u63A5\u7BA1",()=>Yt("\u63A5\u7BA1\u540E\u672C\u5C40\u4E0D\u80FD\u518D\u56DE\u5EA7",Ge("\u786E\u8BA4\u63A5\u7BA1",()=>{at.replace(e),As()},"primary"))))):[],!at&&Qt!=="pass"&&Ge(_r?"\u7535\u8111\u901F\u5EA6 \xB7 \u5FEB":"\u7535\u8111\u901F\u5EA6 \xB7 \u6B63\u5E38",()=>{_r=!_r,Il("pil.fast",_r?"1":"0"),Of()},"wide"),Ge("\u6CBF\u9014\u89C1\u95FB",Lf,"wide"),Ge("\u8BA1\u5206\u518C",xr,"wide"),Ge(at?"\u79BB\u5F00\u623F\u95F4":"\u8FD4\u56DE\u4E3B\u753B\u9762",at?()=>Yt("\u786E\u8BA4\u79BB\u5F00\uFF1F",Ne("intro",at.host?"\u79BB\u5F00\u540E\u5C06\u7ED3\u675F\u6574\u4E2A\u623F\u95F4\u3002":"\u79BB\u5F00\u5C06\u91CA\u653E\u4F60\u7684\u56DE\u5EA7\u51ED\u636E\u3002"),Ge("\u79BB\u5F00\u623F\u95F4",Ts,"primary")):Df,"wide"))}Ze("#menu").onclick=Of;Ze("#fit").onclick=()=>Xn.fit();Ze("#tilt").onclick=()=>Xn.tilt();Ze("#plus").onclick=()=>Xn.zoom(1.25);Ze("#minus").onclick=()=>Xn.zoom(.8);function l2(){let n=ue.event;if(!n)return;let e={corner:"move",take:"draw",activate:"activate",quest:"quest",adventure:"quest",falcon:"bird",retire:"recruit",move:"move",clover:"clover",journey:"quest",draw:"draw"}[n.kind],t=n.pos,i=n.card,s=ue.players[n.seat];if(Ni.hit(n.bird?"bird":i?.kind==="companion"?"recruit":e||"tap"),Wn)return;let r=ue.log.at(-1);if(n.text&&r&&Vo(r),n.private&&n.seat!==Mr()||!i2||!s||!Number.isInteger(t)||t<0||!i||!Xn.point)return;let o=Xn.point(t);if(!o)return;let a=Ze("#players").children[n.seat].getBoundingClientRect(),c=Pl(i);Ze("#flight").replaceChildren(c);let h=c.animate([{left:o.x+"px",top:o.y+"px",transform:"translate(-50%,-50%) rotate(-9deg) scale(.5)"},{offset:.5,left:"50%",top:"42%",transform:"translate(-50%,-50%) rotate(4deg) scale(1)"},{left:a.x+a.width/2+"px",top:a.y+"px",transform:"translate(-50%,-50%) scale(.22)",opacity:0}],{duration:850,easing:"ease-in-out"});h.onfinish=()=>c.remove()}function h2(){let n=ue.event;Xn.update({tiles:ue.board.map(e=>e?rh(e):null),players:ue.players.map(e=>({pos:e.pos,bird:e.bird<0?null:e.bird,role:e.role,color:s0[e.role]})),turn:ue.turn,legal:[...new Set(No().map(e=>e.pos))],selected:null,camps:xn,waypoints:ue.players[Mr()].journey?.spots.filter(e=>!ue.players[Mr()].visited.includes(e))||[],last:n&&n.pos>=0?{from:n.from,to:n.pos,player:n.seat,bird:n.bird}:null})}var u2={corner:"\u9009\u8D77\u70B9",move:"\u51FA\u884C",retire:"\u9053\u522B",ability:"\u80FD\u529B",activate:"\u6FC0\u6D3B",journey:"\u65C5\u7A0B",adventure:"\u5192\u9669",pay:"\u652F\u4ED8",falcon:"\u653E\u9E70",end:"\u7EC8\u7AE0"};function br(){let n=ue.players[Mr()],e=ue.players[ue.turn],t=u2[ue.phase]||"\u65C5\u884C",i=zo()&&!Wn&&!ue.over&&!bs,s=Ff(),r=l0(),o=Xo(ue),a=Ze("#reading");(a.dataset.page!==String(o)||a.textContent==="\u4F34\u8BFB")&&(a.dataset.page=o,a.replaceChildren("\u4F34\u8BFB",et("span","leaf-title"," \xB7 "+ws[o][0])),a.title=ws[o][0]),Ze("#clock").replaceChildren(Ut("sun"),et("b","","\u7B2C "+Math.min(4,ue.round)+" \u5929"),Ne("pips",...[1,2,3,4].map(u=>et("i",u<=ue.round?"lit":""))),et("span","",ue.over?"\u7EC8\u7AE0":ue.step+" / 3")),Ze("#players").replaceChildren(...ue.players.map((u,d)=>{let p=Ge([ko(u.role),Ne("stats",et("b","",Es(d)),Ne("tokens",Ut("clover"),u.clovers,Ut("item"),u.hand.length)),et("strong","",r[d].total+"\u2605")],()=>wf(d),"player"+(d===ue.turn&&!ue.over?" active":""));return p.style.setProperty("--player",s0[u.role]),p})),Ze("#market").replaceChildren(i0(),...n.journey?[Ge([Ut("journey"),n.journey.name+"\u3000"+n.visited.length+"/3"],()=>Rl(n.journey),"wide")]:[],Ge("\u8BA1\u5206\u518C",xr,"wide"),Ge("\u6CBF\u9014\u89C1\u95FB",Lf,"wide"),Ne("history",...ue.log.slice(-3).reverse().map(u=>Ne("",u)))),Ze("#team").replaceChildren(Ne("heading",Ut("hat"),"\u540C\u884C\u65C5\u4F34",et("span","",Ut("quill"),n.quills)),d0(n)),Ze("#shortcuts").replaceChildren(Ge([Ut("companion"),"\u961F\u4F0D"],()=>wf(Mr())),Ge([Ut("adventure"),"\u5192\u9669"],()=>Yt("\u60AC\u8D4F\u680F",i0())),Ge([Ut("vp"),"\u8BA1\u5206"],xr),Ge([Ut("map"),"\u89C1\u95FB"],Lf)),Ze("#hand").replaceChildren(Ne("bag",Ut("item"),"\u884C\u56CA",n.hand.length),Ne("cards",...!Wn&&n.hand.length?n.hand.map(u=>Ms(u)):[Ne("fine","\u6682\u65E0\u7269\u54C1")]));let c=Ze("#prompt"),h=ue.over?"\u65C5\u7A0B\u7ED3\u675F":bs?"\u6B63\u5728\u91CD\u8FDE\u2026":i?ue.prompt:Es(ue.turn)+" \u6B63\u5728\u884C\u52A8";c.replaceChildren(Ne("stageName",t),et("strong","",h));let l=Ze("#options");if(l.replaceChildren(),ue.over)l.append(Ge("\u67E5\u770B\u7EC8\u5C40",xr,"primary"));else if(i){ue.phase==="move"&&s.some(p=>p.mode)&&l.append(Ne("transport",...li.map(p=>{let g=s.some(f=>f.mode===p.id),_=Ge([Ut(p.id),Ne("",et("b","",p.name),et("small","",n.used.includes(p.id)?"\u4ECA\u65E5\u5DF2\u7528":p.desc))],g?()=>{Gn=Gn===p.id?"":p.id,br()}:null,Gn===p.id?"current":"");return _.dataset.mode=p.id,_}))),No().length&&l.append(Ge([Ut("map"),Gn?li.find(p=>p.id===Gn).desc:"\u70B9\u4EAE\u724C\u67E5\u770B\u53BB\u5411",et("b","",No().length+" \u203A")],()=>Yt("\u53EF\u9009\u5730\u70B9",...No().map(Uo)),"routes"));let u=s.filter(p=>p.pos==null),d=p=>p.confirm?0:["clover","skip","cancel"].includes(p.kind)?1:p.kind==="draw"?3:2;u.sort((p,g)=>d(p)-d(g));for(let p of u)l.append(Uo(p));["move","corner"].includes(ue.phase)&&l.append(Ne("tip",Ut("fire"),ue.phase==="corner"?"\u5148\u4ECE\u91D1\u8272\u89D2\u843D\u9009\u4E00\u5F20\u724C\u3002\u51FA\u53D1\u540E\uFF0C\u8425\u706B\u683C\u5E26\u6765\u65B0\u4F19\u4F34\uFF0C\u5176\u4ED6\u5730\u70B9\u53EF\u4EE5\u6536\u96C6\u7269\u54C1\u3002":"\u540C\u4E00\u5929\u53EA\u80FD\u7528\u4E00\u6B21\u76F8\u540C\u8D70\u6CD5\u3002\u9009\u4E2D\u540E\u518D\u70B9\u4E00\u6B21\u5373\u53EF\u53D6\u6D88\u7B5B\u9009\u3002")),s.length>1&&s.some(p=>p.pos==null)&&l.append(Ge("\u5168\u90E8\u884C\u52A8\u3000"+s.length,()=>Yt("\u5168\u90E8\u884C\u52A8",...s.map(Uo)),"more"))}else l.append(Ne("waiting",ko(e.role),Ne("text",ue.log.at(-1)||"\u5728\u6797\u95F4\u5BFB\u627E\u65B9\u5411\u2026"))),ue.falconCard&&l.append(Ge("\u67E5\u770B\u6307\u4EE4 \xB7 "+ue.falconCard.name,()=>Rl(ue.falconCard)));at&&qt.seats.some(u=>!u.ai&&!u.online)&&l.prepend(Ge("\u6709\u4EBA\u6389\u7EBF \xB7 \u67E5\u770B\u623F\u95F4",Of,"wide warn")),l.scrollTop=0,h2()}window.addEventListener("dream-language",()=>{ue&&br()});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
