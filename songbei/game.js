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
(()=>{var qt=[{x:14,z:-9,frontX:16,name:"\u5DE5\u4EBA\u6587\u5316\u5BAB",sign:"\u5DE5 \u4EBA \u6587 \u5316 \u5BAB"},{x:-15,z:-9,frontX:-16,name:"\u7EA2\u661F\u5F55\u50CF\u5385",sign:"\u7EA2 \u661F \u5F55 \u50CF \u5385"},{x:-26,z:9,frontX:-24,name:"\u5C0F\u5356\u90E8",sign:"\u53CB \u8C0A \u98DF \u6742 \u5E97"},{x:14,z:31,frontX:16,name:"\u4FEE\u8F66\u94FA",sign:"\u987A \u53D1 \u4FEE \u7406 \u90E8"},{x:26,z:-9,frontX:24,name:"\u6D3E\u51FA\u6240",sign:"\u677E \u5317 \u6D3E \u51FA \u6240"},{x:54,z:-9,frontX:60,name:"\u706B\u8F66\u7AD9",sign:"\u677E \u5317 \u7AD9"},{x:-14,z:31,frontX:-16,name:"\u804C\u5DE5\u533B\u9662",sign:"\u5E02 \u4E8C \u9662 \u95E8 \u8BCA"},{x:-14,z:-49,frontX:-20,name:"\u94F8\u9020\u8F66\u95F4",sign:"\u7B2C \u4E00 \u94F8 \u9020 \u5382"},{x:14,z:9,frontX:16,name:"\u997A\u5B50\u9986",sign:"\u8001 \u738B \u5BB6 \u997A \u5B50"},{x:-14,z:9,frontX:-16,name:"\u7535\u8BDD\u4EAD",sign:"\u516C \u7528 \u7535 \u8BDD"},{x:26,z:9,frontX:24,name:"\u62A5\u520A\u4EAD",sign:"\u665A \u62A5 \u96F6 \u552E"},{x:13,z:-31,frontX:16,name:"\u5BB6\u5C5E\u9662",sign:"\u4E00 \u5382 \u5BB6 \u5C5E \u9662"},{x:-54,z:-8,frontX:-56,name:"\u516C\u4EA4\u603B\u7AD9",sign:"\u4E00 \u8DEF \u7535 \u8F66"},{x:54,z:31,frontX:56,name:"\u8001\u6FA1\u5802",sign:"\u4EBA \u6C11 \u6D74 \u6C60"}],np={"20,-20":[0,4,11,-1],"-20,-20":[-1,1,-1,-1],"-20,20":[-1,6,2,9],"20,20":[3,-1,8,10],"-60,-20":[-1,12,-1,-1],"60,20":[13,-1,-1,-1]},jh=[["\u5267\u573A","\u653E\u6620\u5458\u8001\u5468","\u68C0\u67E5\u653E\u6620\u673A","\u7A7A\u5EA7\u4E0A\u642D\u7740\u4E00\u6761\u56F4\u5DFE\uFF0C\u94F6\u5E55\u4E0A\u53C8\u4EAE\u8D77\u4E86\u9ED1\u767D\u7684\u677E\u5317\u3002","\u5E55\u5E03"],["\u5F71\u5385","\u5C0F\u5B5F","\u5012\u5E26\u8BD5\u64AD","\u5F55\u50CF\u5E26\u5494\u54D2\u4E00\u54CD\uFF0C\u96EA\u82B1\u91CC\u4F20\u6765\u6B66\u6253\u7247\u7684\u9523\u9F13\u3002","\u78C1\u5E26"],["\u5546\u5E97","\u5170\u59E8","\u6E05\u70B9\u6C7D\u6C34","\u67DC\u53F0\u5E95\u4E0B\u85CF\u7740\u4E00\u7BB1\u6A58\u5B50\u6C7D\u6C34\uFF0C\u74F6\u76D6\u4E0A\u90FD\u7ED3\u4E86\u971C\u3002","\u6C7D\u6C34"],["\u8F66\u95F4","\u5927\u52C7","\u8BD5\u8F6C\u7535\u673A","\u6362\u8FC7\u8F74\u627F\u7684\u7535\u673A\u8F6C\u8D77\u6765\uFF0C\u4E0D\u518D\u6709\u523A\u8033\u7684\u6742\u97F3\u3002","\u9F7F\u8F6E"],["\u503C\u73ED\u5BA4","\u9648\u6240\u957F","\u7FFB\u9605\u503C\u73ED\u7C3F","\u6700\u540E\u4E00\u680F\u8BB0\u7740\u4E00\u8F86\u501F\u51FA\u7684\u72EC\u8F6E\u8F66\u3002","\u8B66\u5FBD"],["\u5019\u8F66\u5BA4","\u68C0\u7968\u5458\u5C0F\u5218","\u6838\u5BF9\u65F6\u523B","\u5F00\u5F80\u5317\u8FB9\u7684\u5C0F\u6162\u8F66\u4ECA\u665A\u665A\u70B9\uFF0C\u5019\u8F66\u5BA4\u91CC\u6709\u4EBA\u6CE1\u4E0A\u4E86\u9762\u3002","\u8F66\u7968"],["\u8BCA\u5BA4","\u738B\u5927\u592B","\u6574\u7406\u836F\u7BB1","\u642A\u74F7\u7F38\u91CC\u8FD8\u6CE1\u7740\u6E29\u5EA6\u8BA1\uFF0C\u7A97\u53F0\u4E0A\u667E\u7740\u6D17\u597D\u7684\u7EB1\u5E03\u3002","\u836F\u7BB1"],["\u8F66\u95F4","\u9A6C\u5E08\u5085","\u7ED9\u673A\u5E8A\u9001\u7535","\u5382\u91CC\u7684\u7B2C\u4E00\u53F0\u673A\u5E8A\u662F\u5DE5\u4EBA\u4EEC\u7528\u722C\u7281\u62C9\u8FDB\u6765\u7684\u3002","\u94A2\u952D"],["\u996D\u9986","\u738B\u5927\u5A18","\u4E0B\u9505\u716E\u997A\u5B50","\u4E09\u5F00\u6C34\uFF0C\u997A\u5B50\u6D6E\u4E86\u4E0A\u6765\u3002\u5927\u5A18\u5728\u76D8\u8FB9\u591A\u6401\u4E86\u4E00\u74E3\u849C\u3002","\u6C34\u997A"],["\u7535\u8BDD\u5C40","\u8BDD\u52A1\u5458\u5C0F\u4E54","\u63A5\u901A\u957F\u9014","\u7535\u8BDD\u90A3\u5934\u4F20\u6765\u4E00\u53E5\uFF0C\u5988\uFF0C\u5E74\u4E09\u5341\u6211\u51C6\u80FD\u5230\u5BB6\u3002","\u542C\u7B52"],["\u4E66\u5E97","\u62A5\u7AE5\u4EAE\u4EAE","\u7FFB\u770B\u665A\u62A5","\u526F\u520A\u4E0A\u5370\u7740\u5382\u91CC\u7684\u5F81\u6587\uFF0C\u9898\u76EE\u53EB\u300A\u6211\u5BB6\u7A97\u5916\u7684\u70DF\u56F1\u300B\u3002","\u665A\u62A5"],["\u6C11\u5C45","\u5F20\u5927\u7237","\u6253\u5F00\u6536\u97F3\u673A","\u8BC4\u4E66\u521A\u8BB2\u5230\u7D27\u8981\u5904\uFF0C\u5C4B\u91CC\u5C4B\u5916\u7684\u4EBA\u90FD\u5B89\u9759\u4E0B\u6765\u3002","\u6696\u58F6"],["\u5019\u8F66\u5BA4","\u8C03\u5EA6\u5458\u80E1\u59D0","\u62E8\u52A8\u53D1\u8F66\u724C","\u4E00\u5F20\u6708\u7968\uFF0C\u80FD\u5750\u4E00\u6574\u6708\u4ECE\u5BB6\u5C5E\u9662\u5230\u5382\u5B50\u7684\u65E9\u73ED\u8F66\u3002","\u6708\u7968"],["\u6D74\u6C60","\u6413\u6FA1\u5E08\u5085","\u62E7\u5F00\u70ED\u6C34","\u6C60\u5B50\u8FB9\u4E0A\u70ED\u6C14\u817E\u817E\uFF0C\u6728\u724C\u4E0A\u523B\u7740\u4E00\u4E2A\u892A\u4E86\u8272\u7684\u53F7\u7801\u3002","\u624B\u724C"]],Qh=[["\u6C11\u5C45","\u5BB6\u5C5E\u697C","\u5B59\u5976\u5976","\u6253\u5F00\u6536\u97F3\u673A","\u7A97\u53F0\u4E0A\u6401\u7740\u521A\u51BB\u597D\u7684\u68A8\uFF0C\u7089\u53F0\u4E0A\u6E29\u7740\u4E00\u9505\u9178\u83DC\u3002","\u51BB\u68A8"],["\u4E66\u5E97","\u65E7\u4E66\u793E","\u675C\u8001\u5E08","\u7FFB\u5F00\u65E7\u4E66","\u4E66\u9875\u91CC\u5939\u7740\u4E00\u5F20\u6BD5\u4E1A\u7167\uFF0C\u80CC\u9762\u5199\u7740\u5E38\u56DE\u677E\u5317\u770B\u770B\u3002","\u4E66\u7B7E"],["\u996D\u9986","\u9762\u9986","\u4E8E\u5E08\u5085","\u7AEF\u7897\u70ED\u9762","\u7897\u5E95\u5367\u7740\u4E2A\u8377\u5305\u86CB\uFF0C\u5E08\u5085\u8BF4\u4ECA\u5929\u7B97\u4ED6\u8BF7\u3002","\u9762\u7897"],["\u8F66\u95F4","\u949F\u8868\u4FEE\u7406","\u8001\u8D3A","\u7ED9\u5EA7\u949F\u4E0A\u5F26","\u6EF4\u7B54\u58F0\u91CD\u65B0\u54CD\u8D77\uFF0C\u5E97\u91CC\u7684\u949F\u53C8\u8D70\u5230\u4E86\u4E00\u8D77\u3002","\u53D1\u6761"],["\u5546\u5E97","\u4F9B\u9500\u793E","\u7530\u59D0","\u6574\u7406\u5E74\u8D27","\u67DC\u53F0\u4E0A\u6446\u7740\u6210\u6346\u7684\u7EA2\u7EB8\u548C\u521A\u62C6\u5C01\u7684\u5927\u767D\u5154\u7CD6\u3002","\u7CD6\u7EB8"],["\u5F71\u5385","\u5C0F\u653E\u6620\u5BA4","\u5C0F\u59DC","\u653E\u6620\u8001\u80F6\u7247","\u94F6\u5E55\u4E0A\u662F\u8001\u5382\u7B2C\u4E00\u6B21\u5F00\u7089\u7684\u5F71\u50CF\u3002","\u80F6\u7247"],["\u6C11\u5C45","\u804C\u5DE5\u5BBF\u820D","\u8BB8\u5E08\u5085","\u6536\u542C\u591C\u8BDD","\u5BBF\u820D\u5899\u4E0A\u8D34\u7740\u591C\u73ED\u8868\uFF0C\u6696\u6C14\u7247\u70D8\u7740\u68C9\u624B\u5957\u3002","\u624B\u5957"],["\u8BCA\u5BA4","\u536B\u751F\u6240","\u767D\u62A4\u58EB","\u76D8\u70B9\u7EB1\u5E03","\u5C0F\u836F\u7BB1\u91CC\u538B\u7740\u597D\u51E0\u5C01\u624B\u5199\u7684\u611F\u8C22\u4FE1\u3002","\u7EA2\u5341\u5B57"],["\u503C\u73ED\u5BA4","\u5C45\u59D4\u4F1A","\u6797\u4E3B\u4EFB","\u67E5\u770B\u901A\u77E5","\u5E74\u591C\u996D\u51D1\u684C\u7684\u540D\u5355\u4E0A\u53C8\u591A\u4E86\u4E24\u4E2A\u540D\u5B57\u3002","\u7EA2\u7EB8"],["\u7535\u8BDD\u5C40","\u90AE\u7535\u6240","\u674E\u5E08\u5085","\u5206\u62E3\u5BB6\u4E66","\u90AE\u6233\u4ECE\u5929\u5357\u6D77\u5317\u6765\uFF0C\u4FE1\u5C01\u4E0A\u8D34\u7684\u90FD\u662F\u4E00\u679A\u5C0F\u5C0F\u7684\u864E\u3002","\u90AE\u7968"],["\u5546\u5E97","\u526F\u98DF\u5E97","\u6885\u59D0","\u79F0\u534A\u65A4\u74DC\u5B50","\u94C1\u76AE\u6876\u521A\u63ED\u5F00\uFF0C\u7092\u74DC\u5B50\u7684\u9999\u5473\u5C31\u98D8\u5230\u4E86\u8857\u4E0A\u3002","\u79E4\u7823"]],ip=["\u5317\u5C97","\u5DE5\u519C","\u4E1C\u98CE","\u7EA2\u65D7","\u65B0\u5B89","\u5357\u5C97","\u5382\u524D","\u5EFA\u8BBE"],Vt=[];for(let n of[-60,-20,20,60])for(let t of[-60,-20,20,60]){let e=n===-20&&t===-60?7:n===60&&t===-20?5:-1;for(let i=0;i<(e>=0?1:4);i++){let s=e>=0?e:np[[n,t]]?.[i]??-1,r=i<2?1:-1,o=Vt.length,a=e>=0?n:n+(i%2?4.18:-4.18),l=t+r*(e>=0?7.96:7.94),[c,u,h,f,d,x]=s<0?Qh[o%Qh.length]:[jh[s][0],qt[s].name,...jh[s].slice(1)],g=ip[(t+60)/20+(r>0?1:0)]+"\u8857 "+(Math.round(a)+70)+" \u53F7",m=s<0?g.slice(0,2)+u:u;Vt.push({key:o,bx:n,bz:t,id:s,face:r,x:a,z:l,big:e>=0,kind:c,name:m,host:h,task:f,line:d,stamp:x,address:g,approach:{x:Math.round(a),z:Math.round(l+r*3),frontX:a,name:m,key:o}})}}function ki(n){return n.drive||n.inside?null:Vt.find(t=>Math.abs(n.x-t.x)<(t.big?8:4.15)&&(n.z-t.z)*t.face>0&&(n.z-t.z)*t.face<5.61)}function Po(n,t,e){return n===20&&t===-20&&e===0?-1.126:-9.782}var ws={x:-73.67,z:-17.4,angle:0,w:1.31,l:4.78};var iu=n=>Math.floor(n.minutes)%1440,rn=n=>iu(n)/60,Lo=n=>String(n).padStart(2,"0"),mi=n=>Lo(Math.floor(rn(n)))+":"+Lo(iu(n)%60),Do=n=>Math.max(0,Math.min(1,(rn(n)-5.5)/2,(18.5-rn(n))/2)),sc=n=>["\u591C\u73ED","\u65E9\u5E02","\u767D\u73ED","\u665A\u5E02","\u591C\u73ED"][[5,9,16,21,24].findIndex(t=>rn(n)<t)],sp={\u5F71\u5385:[12,24],\u5267\u573A:[9,23],\u996D\u9986:[5,23],\u5546\u5E97:[6,22],\u4E66\u5E97:[6,21],\u6D74\u6C60:[10,23],\u8F66\u95F4:[7,21],\u7535\u8BDD\u5C40:[7,21]};function Ke(n,t){let e=[4,5,6,7,9,12].includes(t.id)?null:sp[t.kind];if(!e)return{open:!0,text:t.kind==="\u6C11\u5C45"?"\u4F4F\u5BB6":"\u5168\u5929\u503C\u73ED"};let[i,s]=e,r=rn(n)>=i&&rn(n)<s;return{open:r,start:i,text:(r?"\u8425\u4E1A":"\u6253\u70CA")+" "+Lo(i)+"\u2013"+Lo(s)+" \u65F6"}}var tu=Vt.filter(n=>n.kind==="\u6C11\u5C45"),rc=n=>Vt.find(t=>t.id===n),eu=Vt.filter(n=>n.kind==="\u996D\u9986"),rp=[5,7,6,5,8,7,8,7,7,9,6,12],op=[10,7,8,12,7,9,2,6,11,0,7,1].map(rc),nu=[12,11,7,5,2,10,9,6,0,4,13,8].map(rc);function Es(n,t){let e=n.id,i=e%12,s=e>=24&&i%2===0,r=s?19:rp[i]+(e>=12?2:0),o=(rn(t)+24-r-e*7%31/60)%24,a=tu[e%tu.length],l=op[i],c=(h,f)=>({key:h.key,verb:f,indoors:!1}),u=(h,f)=>({key:h.key,verb:f,indoors:!0});return o<2?c(l,"\u8D76\u53BB\u4E0A\u73ED"):o<4?c(nu[i],"\u51FA\u95E8\u529E\u4E8B"):o<5.5?c(eu[e%eu.length],"\u53BB\u5403\u996D"):o<7.5&&i%3===1?u(l,"\u5F53\u73ED"):o<9?c(l,"\u8D76\u53BB\u4EA4\u73ED"):o<11?c(nu[(i+5)%12],"\u4E0B\u73ED\u4E32\u95E8"):o<13&&!s?c(rc(e%2?0:13),e%2?"\u53BB\u770B\u7535\u5F71":"\u53BB\u6D17\u6FA1"):u(a,"\u56DE\u5BB6\u6B47\u7740")}var su=[["\u9001\u62A5\u5458","\u4ECA\u665A\u7684\u62A5\u7EB8\u5370\u665A\u4E86\u3002\u6211\u5F97\u8D76\u5728\u591C\u73ED\u4E0B\u5DE5\u524D\u8DD1\u5B8C\u8FD9\u6761\u8857\u3002","\u665A\u62A5"],["\u7535\u5DE5","\u5927\u96EA\u538B\u5F2F\u4E86\u7EBF\u3002\u4F60\u770B\uFF0C\u5BB6\u5C5E\u9662\u6700\u4E0A\u5934\u90A3\u6247\u7A97\u7EC8\u4E8E\u4EAE\u4E86\u3002","\u4FDD\u9669\u4E1D"],["\u98DF\u5802\u5E08\u5085","\u591C\u73ED\u7684\u5DE5\u4EBA\u5403\u996D\u665A\uFF0C\u9178\u83DC\u9985\u513F\u5F97\u7B49\u4EBA\u5FEB\u5230\u4E86\u518D\u4E0B\u9505\u3002","\u996D\u76D2"],["\u552E\u7968\u5458","\u6211\u8FD9\u4E00\u515C\u5B50\u786C\u5E01\uFF0C\u8DD1\u4E24\u6B65\u5C31\u8DDF\u6572\u9523\u4F3C\u7684\u3002","\u6708\u7968"],["\u7EBA\u7EC7\u5DE5","\u8FD9\u53CC\u68C9\u624B\u5957\u662F\u6211\u62FF\u5382\u91CC\u5269\u7684\u6BDB\u7EBF\u7EC7\u7684\uFF0C\u6321\u98CE\u3002","\u624B\u5957"],["\u90AE\u9012\u5458","\u5FEB\u8FC7\u5E74\u4E86\uFF0C\u624B\u91CC\u8FD9\u5C01\u4FE1\u7ED5\u4E86\u534A\u4E2A\u4E2D\u56FD\u624D\u5230\u3002","\u5BB6\u4E66"],["\u4FEE\u978B\u5320","\u978B\u8DDF\u6253\u6ED1\u5C31\u6765\u627E\u6211\uFF0C\u9489\u4E24\u5757\u80F6\u76AE\uFF0C\u5F00\u6625\u90FD\u78E8\u4E0D\u574F\u3002","\u978B\u57AB"],["\u836F\u623F\u5B66\u5F92","\u6765\u53D6\u836F\u7684\u5927\u7237\u5FD8\u4E86\u5E26\u773C\u955C\uFF0C\u6211\u628A\u7528\u91CF\u5168\u5199\u6210\u4E86\u5927\u5B57\u3002","\u836F\u5305"],["\u5C0F\u5B66\u8001\u5E08","\u653E\u5047\u524D\u5B69\u5B50\u4EEC\u753B\u4E86\u5EA7\u57CE\uFF0C\u8FDE\u70DF\u56F1\u4E0A\u7684\u767D\u6C7D\u90FD\u753B\u8FDB\u53BB\u4E86\u3002","\u753B\u518C"],["\u7167\u76F8\u5E08\u5085","\u96EA\u8D8A\u5927\uFF0C\u51B2\u51FA\u6765\u7684\u76F8\u7247\u8D8A\u4EAE\u3002\u5C0F\u5FC3\u522B\u628A\u5E95\u7247\u6298\u4E86\u3002","\u76F8\u7247"],["\u9505\u7089\u5DE5","\u6696\u6C14\u7BA1\u5B50\u4E00\u54CD\uFF0C\u6211\u5C31\u77E5\u9053\u8FD9\u4E00\u7089\u7164\u70E7\u900F\u4E86\u3002","\u6273\u624B"],["\u653E\u6620\u5458","\u7535\u5F71\u6563\u573A\u4E86\uFF0C\u6709\u4E2A\u5C0F\u5B69\u8FD8\u5750\u5728\u524D\u6392\u7B49\u7247\u5C3E\u66F2\u3002","\u5F55\u50CF\u5E26"]],ap="\u9AD8\u5B8B\u59DC\u66F9\u6881\u8C22\u5173\u90B1\u987E\u8D75\u738B\u5B59\u94B1\u5F6D\u53F2\u80E1\u4E8E\u90B5\u66F2\u5468\u674E\u77F3\u90D1\u5F90\u9A6C\u79E6\u7530\u59DA\u7A0B\u82CF\u5510\u6768\u90ED\u6C64\u5434\u97E9",lp=["\u5E08\u5085","\u59D0","\u53D4","\u54E5"],On=n=>ap[n.id]+lp[n.id%4],Cs=n=>su[n.id%su.length],wr=n=>Vt[(n.id*17+33)%Vt.length];function Er(n){if(n.drive||n.inside)return;let t,e=3.45;for(let i of n.people){if(i.hidden)continue;let s=Math.hypot(n.x-i.x,n.z-i.z);if(s<3.45&&(i.hurtUntil>n.minutes||n.meeting?.person===i.id))return i;s<e&&(t=i,e=s)}return t}function ac(n,t,e){return!t||t.hidden||n.drive||n.inside||Math.hypot(t.x-n.x,t.z-n.z)>3.5?"\u8D70\u8FD1\u4E00\u70B9\u518D\u804A\u5427\u3002":(t.rest=3,t.angle=Math.atan2(n.x-t.x,n.z-t.z),e==="accept"&&n.delivery==null&&!n.sent.includes(t.id)?(n.delivery=t.id,"\u6536\u4E0B"+Cs(t)[2]+"\uFF0C\u9001\u5230"+wr(t).name+"\u5BA4\u5185\u3002"):e==="greet"&&!n.met.includes(t.id)?(n.met.push(t.id),n.rep++,On(t)+"\u8BB0\u4F4F\u4E86\u4F60\u3002\u4EBA\u7F18 +1"):"\u8DEF\u6ED1\uFF0C\u6162\u70B9\u8D70\uFF01")}function ru(n){return n.delivery==null||n.inside?.key!==wr({id:n.delivery}).key?"\u8BF7\u9001\u5230\u7EA6\u597D\u7684\u5730\u65B9\u3002":(n.sent.push(n.delivery),n.delivery=null,n.rep+=2,n.cash+=8,"\u6536\u4EF6\u4EBA\u7B7E\u4E86\u5B57\u3002\u8DD1\u817F\u8D39 +8 \u5143\uFF0C\u4EBA\u7F18 +2")}var on=(n,t=n.angle??0)=>({x:n.x,z:n.z,angle:t,w:1.02,l:2.31}),an=(n,t=.4)=>({x:n.x,z:n.z,r:t});function oc(n,t,e){let i=Math.cos(n.angle),s=Math.sin(n.angle);return n.w*Math.abs(t*i-e*s)+n.l*Math.abs(t*s+e*i)}function Le(n,t){let e=n.x-t.x,i=n.z-t.z;if(n.r&&t.r)return e*e+i*i<(n.r+t.r)**2;if(n.r||t.r){let s=n.r?t:n,r=Math.cos(s.angle),o=Math.sin(s.angle);return Math.max(0,Math.abs(e*r-i*o)-s.w)**2+Math.max(0,Math.abs(e*o+i*r)-s.l)**2<(n.r||t.r)**2}if(Math.abs(e)>8||Math.abs(i)>8)return!1;for(let s of[n,t]){let r=Math.cos(s.angle),o=Math.sin(s.angle),a=s===n?t:n;if(Math.abs(e*r-i*o)>=s.w+oc(a,r,o)||Math.abs(e*o+i*r)>=s.l+oc(a,o,-r))return!1}return!0}var Uo=new Map;function ou(n,t){return Math.floor(n/6)*100+Math.floor(t/6)}function Vi(n){let t=ou(n.x,n.z);Uo.has(t)||Uo.set(t,[]),Uo.get(t).push(n)}for(let n of[-60,-20,20,60])for(let t of[-60,-20,20,60])for(let e=0;e<4;e++){let i=e*Math.PI/2,s=Math.cos(i),r=Math.sin(i),o=(a,l)=>({x:n+r*(12+l)+s*a,z:t+s*(12+l)-r*a});Vi({...o(Po(n,t,e),0),r:.16}),Vi({...o(7,-.48),r:.17}),e%2===0&&Vi({...o(0,0),r:.14}),!e&&!(n===60&&t===-20)&&Vi({...o(1.129,-2.966),angle:-.213,w:1,l:.24})}for(let n of Vt){if(n.id===0||n.id===5)for(let t of[-1,1])for(let e of[.223,.45])Vi({x:n.x+t*e*(n.big?16:8.097),z:n.z+.656,r:.32});if(n.id===9)for(let t of[-1,1])Vi({x:n.x+t*1.706,z:n.z-.893,angle:0,w:.71,l:.71});n.id===3&&Vi({x:n.x-2.486,z:n.z+1,r:.5})}function lc(n){if(Le(n,ws))return!0;let t=ou(n.x,n.z);for(let e=-100;e<=100;e+=100)for(let i=-1;i<=1;i++){let s=Uo.get(t+e+i);if(s){for(let r of s)if(Le(n,r))return!0}}return!1}function Yn(n,t,e){if(lc(t))return"\u8DEF\u8FB9\u8BBE\u65BD";if(!n.drive&&e!==n.car&&Le(t,on(n.car)))return"\u51FA\u79DF\u8F66";for(let i of n.traffic)if(i!==e&&Le(t,i))return"\u6765\u8F66";for(let i of n.people)if(!i.hidden&&i!==e&&Le(t,i))return"\u884C\u4EBA";return""}function cc(n){if(n.met??=[],n.sent??=[],n.visited??=[],n.memories??=[],n.people&&n.traffic)return;n.people=[],n.traffic=[];let t=e=>!Yn(n,e)&&!Le(n.drive?on(n):an(n),e);for(let e=0;e<12;e++){let i=e%2===0,s=e%4<2?1:-1,r=(Math.floor(e/4)-1)*40+(i?-3:3)*s;for(let o=0;o<140;o+=6){let a=(e*37+o+7)%144-72,l={...on({x:i?a:r,z:i?r:a},i?s*Math.PI/2:s>0?0:Math.PI),horizontal:i,lane:r,dir:s,speed:4.7+e%4};if(t(l)){n.traffic.push(l);break}}}for(let e=0;e<36;e++){let i=e%2===1,s=e%4<2?1:-1,r=(Math.floor((e+4)%12/4)-1)*40+s*9.82;for(let o=0;o<140;o+=3){let a=(e*31+o+53)%144-72,l={id:e,x:i?a:r,z:i?r:a,r:.4,horizontal:i,dir:s,angle:0,step:0,rest:0,wait:0,lane:r};if(e===0&&!o&&Object.assign(l,{x:n.drive?-2.23:.67,z:n.drive?-1.74:-2.58,angle:n.drive?.87:-.275,rest:14,lane:9.82}),t(l)){n.people.push(l);break}}}}function As(n,t,e){return!Yn(n,t,e)&&!Le(t,n.drive?on(n):an(n))}function au(n,t,e){for(let i of n.traffic){if(i.crashed>n.time){i.braking=!0;continue}let s=i.horizontal?"x":"z",r=i.horizontal?"z":"x";i.lane??=i[r];let o=i.lane,a=Math.abs(n.car[s]-i[s]);if(!n.drive&&a<18){let h=oc(on(n.car),i.horizontal?0:1,i.horizontal?1:0)+1.24,f=Math.round(o/40)*40,d=Math.sign(o-f),x=n.car[r]+h*d,g=n.car[r]-h*d;if(Math.abs(n.car[r]-o)<h){let m=Math.abs(x-f)<7.33?x:g;o+=(m-o)*Math.min(1,(18-a)/10)}}let l=Math.max(-t*3,Math.min(t*3,o-i[r])),c={...i,[s]:i[s]+i.dir*t*i.speed,[r]:i[r]+l};Math.abs(c[s])>77&&(c[s]=-77*i.dir);let u={...c,[s]:c[s]+i.dir*1.62};i.braking=!As(n,c,i)||!As(n,u,i),i.braking?l&&As(n,{...i,[r]:c[r]},i)&&(i[r]=c[r]):(i[s]=c[s],i[r]=c[r])}for(let i of n.people){if(i.moving=!1,i.hurtUntil>n.minutes)continue;if(i.rest>0){i.rest-=t;continue}if(i.checkAt==null||n.minutes>=i.checkAt){i.checkAt=n.minutes+3;let c=Es(i,n);(i.plan?.key!==c.key||i.plan?.indoors!==c.indoors)&&(i.plan=c,i.path=null)}if(i.hidden&&i.at===i.plan.key&&i.plan.indoors||i.hidden&&!As(n,i,i))continue;i.hidden=!1;let s=Vt[i.plan.key].approach;if(Math.hypot(i.x-s.x,i.z-s.z)<1.45){i.at=i.plan.key,i.hidden=i.plan.indoors,i.rest=1.5,i.angle=Vt[i.at].face>0?Math.PI:0;continue}for(i.at=null,i.path?.length||(i.path=e(i,s));i.path.length&&Math.hypot(i.x-i.path[0].x,i.z-i.path[0].z)<.26;)i.path.shift();let r=i.path[0]??s,o=Math.atan2(r.x-i.x,r.z-i.z),a=t*(1.45+i.id%5*.14),l=i.id%2?1:-1;for(let c of[0,.86*l,-.86*l,1.48*l,-1.48*l]){let u=o+c,h=an({x:i.x+Math.sin(u)*a,z:i.z+Math.cos(u)*a}),f=d=>Math.abs(d-Math.round(d/40)*40);if(!(Math.min(f(h.x),f(h.z))>11.45||!As(n,h,i))){i.angle=u,i.x=h.x,i.z=h.z,i.step+=a,i.moving=!0,c?i.wait+=t:i.wait=0;break}}i.moving||(i.wait+=t),i.wait>1.15&&(i.path=e({...i,car:n.drive?null:n.car,people:n.people.filter(c=>c!==i),traffic:n.traffic},s,!0),i.wait=0,i.rest=.45)}}function lu(n){for(let t of n.people)t.hidden=!0;for(let t of n.people){t.plan=Es(t,n),t.path=null,t.wait=t.rest=0,t.checkAt=n.minutes+3,t.hidden=!0,t.at=t.plan.indoors?t.plan.key:Es(t,{minutes:n.minutes+1440-100}).key;let e=Vt[t.at].approach;if(t.x=e.x,t.z=e.z,!t.plan.indoors){for(let i of[0,1.12,-1.12,2.24,-2.24,3.36,-3.36])if(t.x=e.x+i,As(n,t,t)){t.hidden=!1;break}}}}function Rs(n,t,e){n.heat=Math.min(3,n.heat+t),n.crime=n.time;let i=Math.abs(Math.round(n.z/40)*40-n.z),r=Math.abs(Math.round(n.x/40)*40-n.x)>=11.5||i<11.5&&Math.abs(Math.sin(n.angle))>.707,o=r?n.x:n.z,a=r?Math.sin(n.angle):Math.cos(n.angle),l=Math.abs(a)>.4&&Math.abs(o-20*Math.sign(a))<76?-Math.sign(a):o>0?-1:1;n.patrol??={x:n.x+(r?20*l:0),z:n.z+(r?0:20*l),path:[{x:n.x,z:n.z}]};let c=n.patrol;Object.assign(c,{lost:0,reason:e}),c.dispatched||(c.dispatched=!0,c.arrival=n.time+(e==="\u649E\u4F24\u884C\u4EBA"?5:e==="\u4EA4\u901A\u4E8B\u6545"?1.6:0),c.angle=Math.atan2(n.x-c.x,n.z-c.z),c.cruiser=n.drive&&!Yn(n,on(c)))}var hc=n=>24+12*n.heat;function Ar(n,t){let e=Math.min(hc(n),n.cash);return t&&(n.cash-=e,Object.assign(n,{x:26,z:-6,drive:!1,runup:0})),n.heat=0,n.patrol=null,t?"\u5E26\u56DE\u6D3E\u51FA\u6240\uFF0C\u5B9E\u7F34 "+e+" \u5143\u3002":"\u6446\u8131\u8FFD\u6355\u3002\u8857\u574A\u8FD8\u8BB0\u5F97\u8FD9\u4EF6\u4E8B\u3002"}var uc=n=>4+n.heat*1.5;function cu(n,t,e){let i=n.patrol;if(n.time<i.arrival)return;let s=n.x-i.x,r=n.z-i.z,o=Math.hypot(s,r);if(o<(n.drive?i.cruiser?4.7:2.65:1.7))return Ar(n,!0);let a=o<24+n.heat*2;for(let f=1;a&&f<o;f++)a=e(i.x+s*f/o,i.z+r*f/o);if(a){i.lost=0;let f=i.path.at(-1)||i;Math.hypot(n.x-f.x,n.z-f.z)>.65&&i.path.push({x:n.x,z:n.z}),(o<12||i.path.length>55)&&(i.path=[{x:n.x,z:n.z}])}else if(i.lost=(i.lost||0)+t,i.lost>=uc(n))return Ar(n,!1);i.cruiser&&!n.drive&&o<10&&(i.cruiser=!1);let l=i.path[0];if(!l)return;let c=Math.hypot(l.x-i.x,l.z-i.z),u=(i.cruiser?10.5:5.75)+n.heat*1.05,h=Math.min(1,t*u/Math.max(c,.001));if(i.angle=Math.atan2(l.x-i.x,l.z-i.z),i.cruiser){let f=on({x:i.x+(l.x-i.x)*h,z:i.z+(l.z-i.z)*h},i.angle);(!e(f.x,f.z,!0)||Yn(n,f))&&(i.cruiser=!1)}i.x+=(l.x-i.x)*h,i.z+=(l.z-i.z)*h,h===1&&i.path.shift()}function hu(n,t){if(!n.contact||(n.runup||0)<(n.drive?1.55:1.3)||n.time<n.safeUntil)return;let e=n.contact==="\u884C\u4EBA",i=n.contact==="\u6765\u8F66";if(!n.drive&&!i||!n.drive&&!n.traffic.some(a=>Le(t,a)&&a.speed>0))return;let s=n.runup>5;n.hit=n.time,n.safeUntil=n.time+1.1;let r=n.drive?(e?9:i?29:22)+(s?9:0):0,o=n.drive?e?0:s?18:8:24;if(n.condition=Math.max(0,n.condition-r),n.hp=Math.max(0,n.hp-o),e){let a=n.people.find(l=>!l.hidden&&Le(l,t));a&&(a.hurtUntil=n.minutes+60,a.moving=!1),n.rep-=5,Rs(n,2,"\u649E\u4F24\u884C\u4EBA")}else if(i&&n.drive){n.rep-=2,Rs(n,1,"\u4EA4\u901A\u4E8B\u6545");let a=n.traffic.find(l=>Le(l,t));a&&(a.crashed=n.time+6)}if(!n.hp){let a=n.patrol?Ar(n,!0):"";return Object.assign(n,{x:-14,z:29,drive:!1,hp:65,runup:0}),n.cash=Math.max(0,n.cash-8),a+"\u7D27\u6025\u9001\u533B\uFF0C\u4F53\u529B\u6062\u590D\u81F3 65\u3002"}return(e?"\u649E\u4F24\u884C\u4EBA\uFF01\u4E0B\u8F66\u53EF\u65BD\u6551":i?"\u53D1\u751F\u78B0\u649E":"\u649E\u4E0A"+n.contact)+(r?" \xB7 \u8F66\u51B5 \u2212"+r:"")+(o?" \xB7 \u5065\u5EB7 \u2212"+o:"")+(n.heat?" \xB7 \u5DE1\u8B66\u51FA\u52A8":"")}function uu(n,t){if(!(!t||n.drive||t.hidden||!(t.hurtUntil>n.minutes)||Math.hypot(t.x-n.x,t.z-n.z)>3.5))return t.hurtUntil=0,t.rest=4,n.rep+=2,n.patrol?.reason==="\u649E\u4F24\u884C\u4EBA"&&(n.heat=Math.max(1,n.heat-1)),"\u6276\u5230\u8DEF\u65C1\uFF0C\u8054\u7CFB\u6025\u8BCA\u3002\u4EBA\u7F18 +2\uFF0C\u4ECD\u9700\u627F\u62C5\u4E8B\u6545\u8D23\u4EFB\u3002"}var Hi=[["\u6563\u4E86\u4E00\u5730\u7684\u96F6\u94B1","\u4E00\u53EA\u5E03\u888B\u522E\u5728\u81EA\u884C\u8F66\u4E0A\uFF0C\u786C\u5E01\u6EDA\u8FDB\u4E86\u96EA\u91CC\u3002",[["\u6361\u9F50\u8FD8\u7ED9\u5931\u4E3B","\u8857\u574A\u975E\u585E\u7ED9\u4F60\u4E24\u5757\u7CD6\u94B1\u3002",{rep:3,cash:2}],["\u5077\u5077\u7559\u4E0B\u51E0\u679A \xB7 \u89E6\u53D1\u8FFD\u6355","\u65C1\u8FB9\u5356\u7CD6\u846B\u82A6\u7684\u5927\u7237\u770B\u89C1\u4E86\u3002",{rep:-4,cash:9,crime:!0}]]],["\u6253\u6ED1\u7684\u677F\u8F66","\u62C9\u7164\u7684\u677F\u8F66\u5728\u5761\u4E0B\u76F4\u6253\u8F6C\uFF0C\u6709\u4EBA\u62DB\u624B\u558A\u4F60\u642D\u628A\u624B\u3002",[["\u4E00\u8D77\u63A8\u8F66 \xB7 \u5065\u5EB7 \u22128","\u624B\u5FC3\u78E8\u7EA2\u4E86\uFF0C\u8F66\u603B\u7B97\u4E0A\u4E86\u5761\u3002",{hp:-8,cash:8,rep:3}],["\u501F\u7089\u7070\u57AB\u8F66\u8F6E","\u7089\u7070\u94FA\u5F00\uFF0C\u8F66\u8F6E\u7A33\u7A33\u5730\u54AC\u4F4F\u4E86\u5730\u9762\u3002",{rep:2}]]],["\u70EB\u624B\u7684\u70E4\u5730\u74DC","\u70E4\u5730\u74DC\u521A\u51FA\u7089\uFF0C\u70ED\u6C14\u4ECE\u62A5\u7EB8\u7F1D\u91CC\u94BB\u51FA\u6765\u3002",[["\u4E70\u4E00\u4E2A \xB7 2 \u5143","\u4F60\u5728\u638C\u5FC3\u6765\u56DE\u5012\u7740\u5730\u74DC\uFF0C\u4E00\u53E3\u4E0B\u53BB\uFF0C\u624B\u811A\u90FD\u6696\u4E86\u3002",{cash:-2,hp:22}],["\u5305\u4E24\u4EFD\u7ED9\u626B\u96EA\u5DE5 \xB7 4 \u5143","\u8FDC\u5904\u6325\u8FC7\u6765\u4E24\u628A\u5927\u626B\u5E1A\u3002",{cash:-4,rep:4}]]],["\u51BB\u88C2\u7684\u624B\u5957","\u6709\u4EBA\u6B63\u7528\u7259\u6495\u80F6\u5E03\uFF0C\u6307\u5C16\u88AB\u94C1\u4E1D\u5212\u7834\u4E86\u3002",[["\u9001\u4E00\u5377\u7EF7\u5E26","\u4F24\u53E3\u5305\u597D\u4E86\uFF0C\u5BF9\u65B9\u7ED9\u4F60\u62E7\u7D27\u4E86\u8F66\u4E0A\u7684\u677E\u87BA\u4E1D\u3002",{kits:-1,rep:4,condition:20}],["\u5E2E\u5FD9\u53BB\u536B\u751F\u6240\u6302\u53F7","\u62A4\u58EB\u5E26\u4ED6\u8FDB\u5C4B\u6362\u836F\uFF0C\u7ED9\u4F60\u4E00\u5377\u5907\u7528\u7EF7\u5E26\u3002",{kits:1,rep:1}]]],["\u4E00\u5F20\u591A\u4F59\u7684\u7535\u5F71\u7968","\u524D\u6392\u6B63\u4E2D\u95F4\uFF0C\u8FD8\u80FD\u770B\u6E05\u5B57\u5E55\u3002\u4F60\u63A5\u4E0D\u63A5\uFF1F",[["\u8F6C\u9001\u7ED9\u503C\u591C\u73ED\u7684\u5DE5\u4EBA","\u4ED6\u628A\u7968\u5939\u5728\u80F8\u524D\u53E3\u888B\u91CC\uFF0C\u6084\u6084\u54FC\u8D77\u4E3B\u9898\u66F2\u3002",{rep:3}],["\u5E2E\u5FD9\u9000\u7968","\u552E\u7968\u5458\u5BF9\u4E86\u7968\u6839\uFF0C\u9000\u56DE\u516D\u5143\u8DD1\u817F\u8D39\u3002",{cash:6}]],"night"],["\u8DEF\u53E3\u7EC3\u644A","\u65E9\u5E02\u644A\u4E3B\u652F\u4E0D\u8D77\u5E06\u5E03\u68DA\uFF0C\u704C\u8FDB\u6765\u7684\u96EA\u843D\u5728\u8D27\u4E0A\u3002",[["\u7CFB\u7D27\u98CE\u7EF3","\u6709\u4EBA\u585E\u7ED9\u4F60\u4E00\u526F\u68C9\u624B\u5957\u3002",{rep:2,hp:10}],["\u5E2E\u5FD9\u770B\u644A","\u644A\u4E3B\u56DE\u6765\u4E86\uFF0C\u9012\u7ED9\u4F60\u4E00\u6C93\u96F6\u94B1\u3002",{cash:7}]],"day"]],gi=n=>n.people.find(t=>t.id===n.meeting?.person);function fu(n,t=Math.random){if(n.meeting){if(n.meeting.until>n.minutes&&!n.heat)return;n.meeting=null,n.nextMeeting=n.minutes+32}if(n.heat||n.minutes<(n.nextMeeting??=n.minutes+14))return;n.nextMeeting=n.minutes+5;let e=n.people.filter(o=>!o.hidden&&!(o.hurtUntil>n.minutes)&&Math.hypot(o.x-n.x,o.z-n.z)<26&&[o.x,o.z].some(a=>Math.abs(a-Math.round(a/40)*40)>=8)).sort((o,a)=>Math.hypot(o.x-n.x,o.z-n.z)-Math.hypot(a.x-n.x,a.z-n.z))[0];if(!e)return;let i=rn(n)>=6&&rn(n)<18?"day":"night",s=Hi.map((o,a)=>a).filter(o=>o!==n.lastMeeting&&(!Hi[o][3]||Hi[o][3]===i)),r=s[Math.floor(t()*s.length)];n.meeting={id:r,person:e.id,until:n.minutes+70},e.rest=35,n.lastMeeting=r}function du(n,t,e){if(!n.meeting||n.heat||n.drive||n.inside||gi(n)!==t||Math.hypot(n.x-t.x,n.z-t.z)>3.5)return;let[,i,s]=Hi[n.meeting.id][2][e];for(let o of["hp","cash","kits"])if(n[o]+(s[o]||0)<(o==="hp"?1:0))return"\u5065\u5EB7\u3001\u96F6\u94B1\u6216\u7EF7\u5E26\u4E0D\u8DB3\uFF0C\u6362\u4E2A\u529E\u6CD5\u5427\u3002";let r=[];for(let[o,a]of Object.entries({hp:"\u5065\u5EB7",cash:"\u73B0\u91D1",kits:"\u7EF7\u5E26",rep:"\u4EBA\u7F18",condition:"\u8F66\u51B5"})){let l=n[o];n[o]=Math.min(o==="hp"||o==="condition"?100:1/0,l+(s[o]||0));let c=n[o]-l;c&&r.push(a+(c>0?" +":" ")+c)}return s.crime&&Rs(n,1,"\u62FE\u94B1\u4E0D\u8FD8"),n.helped=(n.helped||0)+1,n.meeting=null,n.nextMeeting=n.minutes+34,t.rest=2,i+`
`+r.join("\u3000")}var Is=[{title:"\u505C\u7535\u7684\u697C\u9053",shift:"night",effect:"dark",lead:"\u4E00\u5382\u5BB6\u5C5E\u9662\u7A81\u7136\u505C\u7535\u3002\u697C\u4E0A\u6709\u817F\u811A\u4E0D\u4FBF\u7684\u8001\u4EBA\uFF0C\u697C\u9053\u91CC\u5168\u9760\u624B\u7535\u7167\u7740\u3002",stops:[[11,"\u5FAA\u7740\u624B\u7535\u5149\u627E\u5230\u5F20\u5927\u7237","\u67E5\u914D\u7535\u7BB1"],[7,"\u7194\u65AD\u5668\u70E7\u574F\u4E86\u3002\u5E93\u623F\u8FD8\u6709\u6700\u540E\u4E00\u53EA\u5907\u4EF6\u3002","\u9886\u5907\u7528\u74F7\u82AF"],[11,"\u5C4B\u91CC\u4F20\u6765\u5B69\u5B50\u7EC3\u7434\u7684\u58F0\u97F3\uFF0C\u53EA\u5DEE\u5408\u4E0A\u7535\u95F8\u3002","\u63A8\u95F8\u9001\u7535"]],ending:"\u6574\u6761\u8857\u7684\u7A97\u5B50\u53C8\u4EAE\u4E86\u3002\u5F20\u5927\u7237\u628A\u624B\u7535\u6536\u8FDB\u4E86\u68C9\u8884\u3002"},{title:"\u96EA\u591C\u672B\u73ED\u8F66",shift:"night",effect:"snow",lead:"\u96EA\u8D8A\u4E0B\u8D8A\u5927\uFF0C\u672B\u73ED\u7535\u8F66\u6CA1\u7B49\u5230\u4E00\u5217\u665A\u70B9\u7684\u706B\u8F66\u3002\u8C03\u5EA6\u5BA4\u60F3\u52A0\u5F00\u4E00\u8D9F\u8F66\u3002",stops:[[12,"\u8C03\u5EA6\u5458\u6307\u7740\u7A7A\u7740\u7684\u53D1\u8F66\u683C\u3002","\u63A5\u8FC7\u52A0\u73ED\u8F66\u724C"],[5,"\u68C0\u7968\u5458\u8BF4\u8FD8\u6709\u516D\u4E2A\u4E58\u5BA2\uFF0C\u5176\u4E2D\u4E24\u4EBA\u4F4F\u5382\u533A\u3002","\u6E05\u70B9\u6EDE\u7559\u65C5\u5BA2"],[12,"\u8DE8\u8FC7\u9053\u53E3\uFF0C\u8F66\u7AD9\u7684\u4FE1\u53F7\u706F\u5DF2\u7ECF\u4EAE\u4E86\u3002","\u901A\u77E5\u52A0\u5F00\u4E00\u73ED"]],fork:["\u5F00\u51FA\u79DF\u8F66\u5206\u6279\u9001\u4EBA \xB7 \u9700\u9A7E\u8F66",[11,"\u6700\u540E\u4E24\u4F4D\u4E58\u5BA2\u4F4F\u5728\u5BB6\u5C5E\u9662\u3002","\u9001\u5230\u697C\u4E0B"],"\u4E58\u5BA2\u7ED9\u4E86\u4F60\u8F66\u8D39\uFF0C\u8FD8\u628A\u70ED\u4E4E\u7684\u8336\u53F6\u86CB\u585E\u8FDB\u4E86\u4F60\u624B\u91CC\u3002",26,3,"taxi"],ending:"\u4E00\u58F0\u957F\u94C3\uFF0C\u672B\u73ED\u8F66\u91CD\u65B0\u51FA\u7AD9\u3002\u6700\u540E\u4E24\u4F4D\u4E58\u5BA2\u5750\u5230\u4E86\u6696\u98CE\u53E3\u65C1\u3002"},{title:"\u627E\u56DE\u7684\u58F0\u97F3",shift:"night",lead:"\u6587\u5316\u5BAB\u4E34\u65F6\u52A0\u6620\uFF0C\u7247\u5B50\u6709\u753B\u65E0\u58F0\u3002\u653E\u6620\u5458\u6025\u5F97\u6EE1\u624B\u662F\u6CB9\u3002",stops:[[0,"\u78C1\u5934\u574F\u4E86\uFF0C\u8001\u5468\u8FD8\u8BB0\u5F97\u5F55\u50CF\u5385\u6709\u540C\u6B3E\u673A\u5668\u3002","\u8BB0\u4E0B\u673A\u578B"],[1,"\u5C0F\u5B5F\u7FFB\u51FA\u4E00\u53F0\u8001\u673A\u5668\uFF0C\u78C1\u5934\u8FD8\u80FD\u7528\u3002","\u62C6\u4E0B\u78C1\u5934"],[0,"\u524D\u6392\u7684\u4EBA\u5DF2\u7ECF\u5F00\u59CB\u81EA\u5DF1\u914D\u53F0\u8BCD\u4E86\u3002","\u63A5\u7EBF\u8BD5\u97F3"]],ending:"\u94F6\u5E55\u91CC\u7684\u706B\u8F66\u62C9\u54CD\u6C7D\u7B1B\uFF0C\u7B2C\u4E00\u6392\u7B11\u6210\u4E00\u7247\u3002"},{title:"\u6E05\u6668\u7684\u51BB\u68A8",shift:"day",lead:"\u4E00\u7B50\u51BB\u68A8\u4ECE\u68DA\u8F66\u4E0A\u6EDA\u4E86\u4E0B\u6765\uFF0C\u7EB8\u7B7E\u4E0A\u53EA\u5269\u4E00\u4E2A\u738B\u5B57\u3002",stops:[[5,"\u9EBB\u7EF3\u4E0A\u5939\u7740\u4E00\u5F20\u5C0F\u7968\u3002","\u6361\u8D77\u5C0F\u7968"],[2,"\u5170\u59E8\u8BA4\u51FA\u662F\u738B\u5927\u5A18\u8BA2\u7684\u5E74\u8D27\u3002","\u6838\u5BF9\u8FDB\u8D27\u672C"],[8,"\u738B\u5927\u5A18\u6B63\u4E3E\u7740\u7A7A\u7B50\u627E\u4EBA\u3002","\u7269\u5F52\u539F\u4E3B"]],ending:"\u51BB\u68A8\u6CE1\u5728\u5927\u642A\u74F7\u76C6\u91CC\uFF0C\u738B\u5927\u5A18\u591A\u76DB\u4E86\u7897\u70ED\u6C64\u7ED9\u4F60\u3002",heal:25},{title:"\u88AB\u96EA\u57CB\u4F4F\u7684\u7AD9\u724C",shift:"day",effect:"snow",lead:"\u98CE\u96EA\u5C01\u4F4F\u4E86\u7AD9\u724C\uFF0C\u65E9\u73ED\u5DE5\u4EBA\u6392\u9519\u4E86\u961F\u3002\u6709\u4EBA\u5DEE\u70B9\u6ED1\u5230\u8F66\u9053\u4E0A\u3002",stops:[[12,"\u94C1\u94F2\u90FD\u51BB\u5728\u5899\u6839\u4E86\u3002","\u628A\u4EBA\u9886\u5230\u5019\u8F66\u5BA4"],[3,"\u5927\u52C7\u4ECE\u7089\u5B50\u65C1\u53D6\u4E0B\u4E24\u628A\u94C1\u94F2\u3002","\u501F\u94F2\u5B50\u548C\u6C99\u888B"],[12,"\u5148\u628A\u8E0F\u6B65\u4E0A\u7684\u51B0\u78B4\u94F2\u6389\u3002","\u94FA\u9632\u6ED1\u6C99"]],ending:"\u8DEF\u9762\u9732\u4E86\u51FA\u6765\uFF0C\u6392\u961F\u7684\u4EBA\u8BA9\u51FA\u4E00\u6761\u9053\u7ED9\u8001\u4EBA\u3002"},{title:"\u6CA1\u6709\u7F72\u540D\u7684\u5956\u72B6",shift:"day",lead:"\u5382\u62A5\u8981\u520A\u4E00\u5F20\u4E09\u5341\u5E74\u524D\u7684\u5408\u5F71\uFF0C\u7167\u7247\u91CC\u7684\u5973\u710A\u5DE5\u8FD8\u6CA1\u627E\u5230\u3002",stops:[[10,"\u4EAE\u4EAE\u9012\u6765\u4E00\u5F20\u5E26\u6709\u5382\u5FBD\u7684\u7167\u7247\u3002","\u8FA8\u8BA4\u5382\u5FBD"],[7,"\u8001\u73ED\u957F\u8BA4\u51FA\u4E86\u5F53\u5E74\u7684\u5F92\u5F1F\u3002","\u67E5\u9605\u82B1\u540D\u518C"],[11,"\u95E8\u5F00\u4E86\uFF0C\u7167\u7247\u91CC\u7684\u59D1\u5A18\u5DF2\u7ECF\u5F53\u4E86\u5976\u5976\u3002","\u5F81\u6C42\u520A\u767B\u540C\u610F"]],fork:["\u4FDD\u62A4\u5979\u7684\u9690\u79C1\uFF0C\u6539\u767B\u96C6\u4F53\u7167",[10,"\u8BB0\u8005\u5728\u7B49\u4F60\u786E\u8BA4\u65B0\u7684\u6807\u9898\u3002","\u628A\u540D\u5B57\u7559\u5728\u80CC\u9762"],"\u62A5\u793E\u767B\u4E86\u96C6\u4F53\u7167\u3002\u7167\u7247\u80CC\u9762\uFF0C\u662F\u5168\u73ED\u5DE5\u53CB\u7684\u7B7E\u540D\u3002",12,7],ending:"\u665A\u62A5\u5934\u7248\u4E0A\u7EC8\u4E8E\u5370\u51FA\u4E86\u5979\u7684\u540D\u5B57\u3002"},{title:"\u96EA\u5730\u91CC\u7684\u8F66\u8F99",effect:"crash",lead:"\u4E00\u8F86\u8F66\u5728\u533B\u9662\u9644\u8FD1\u6253\u6ED1\uFF0C\u53F8\u673A\u626D\u4F24\u4E86\u811A\u3002\u6025\u8BCA\u5BA4\u6B63\u5728\u627E\u4EBA\u5E2E\u5FD9\u3002",stops:[[6,"\u5148\u628A\u4F24\u8005\u9001\u8FDB\u6025\u8BCA\u3002","\u534F\u52A9\u5305\u624E"],[4,"\u503C\u73ED\u6C11\u8B66\u94FA\u5F00\u8857\u533A\u56FE\u3002","\u6807\u51FA\u7ED3\u51B0\u8DEF\u53E3"],[3,"\u5927\u52C7\u542C\u8BF4\u4F60\u5E2E\u4E86\u5FD9\uFF0C\u987A\u624B\u68C0\u4FEE\u4E86\u4F60\u7684\u51FA\u79DF\u8F66\u3002","\u5B89\u6392\u62D6\u8F66\u6E05\u969C"]],fork:["\u81EA\u5DF1\u5E26\u5DE5\u5177\u6E05\u969C \xB7 \u9700\u673A\u4FEE\u5DE5",[6,"\u4F24\u8005\u6B63\u62C5\u5FC3\u81EA\u5DF1\u7684\u8F66\u3002","\u5F52\u8FD8\u8F66\u94A5\u5319"],"\u8F66\u4E3B\u6536\u56DE\u94A5\u5319\uFF0C\u7ED9\u4F60\u4ECB\u7ECD\u4E86\u4E00\u7B14\u7EF4\u4FEE\u751F\u610F\u3002",28,5,"mechanic"],ending:"\u4E8B\u6545\u8F66\u62D6\u8D70\u4E86\uFF0C\u51FA\u79DF\u8F66\u7684\u8F66\u51B5\u4E5F\u5DF2\u6062\u590D\u3002",repair:!0},{title:"\u6025\u8BCA\u5BA4\u7684\u7EA2\u56F4\u5DFE",lead:"\u62A4\u58EB\u6361\u5230\u4E00\u6761\u7EA2\u56F4\u5DFE\uFF0C\u5939\u5C42\u91CC\u7F1D\u7740\u534A\u5F20\u957F\u9014\u7535\u8BDD\u5355\u3002",stops:[[6,"\u7535\u8BDD\u5355\u4E0A\u8FD8\u5269\u56DB\u4F4D\u53F7\u7801\u3002","\u6284\u4E0B\u53F7\u7801"],[9,"\u8BDD\u52A1\u5458\u67E5\u5230\u662F\u8F66\u7AD9\u6253\u6765\u7684\u3002","\u8BF7\u8BDD\u52A1\u5458\u8F6C\u63A5"],[5,"\u4E00\u4F4D\u6BCD\u4EB2\u6B63\u5728\u5019\u8F66\u5BA4\u7FFB\u884C\u674E\u3002","\u5F52\u8FD8\u56F4\u5DFE"]],fork:["\u8BF7\u7535\u53F0\u64AD\u5BFB\u4EBA\u542F\u4E8B",[0,"\u6587\u5316\u5BAB\u5E7F\u64AD\u5BA4\u8BA9\u4F60\u7559\u4E0B\u5B69\u5B50\u7684\u59D3\u540D\u3002","\u64AD\u62A5\u5931\u7269"],"\u6563\u573A\u94C3\u54CD\uFF0C\u4E00\u5BB6\u4EBA\u5FAA\u7740\u5E7F\u64AD\u5728\u95E8\u53E3\u56E2\u805A\u3002",10,8],ending:"\u6BCD\u4EB2\u628A\u56F4\u5DFE\u7ED5\u5728\u5B69\u5B50\u8116\u5B50\u4E0A\u3002\u62A4\u58EB\u9001\u4E86\u4F60\u4E00\u5377\u65B0\u7EB1\u5E03\u3002",kit:!0},{title:"\u9505\u7089\u623F\u7684\u767D\u6C7D",effect:"steam",lead:"\u6FA1\u5802\u5916\u767D\u6C7D\u76F4\u5192\uFF0C\u503C\u73ED\u5E08\u5085\u6000\u7591\u662F\u65E7\u7BA1\u9053\u88C2\u4E86\u3002",stops:[[13,"\u6F0F\u6C34\u7684\u58F0\u97F3\u4ECE\u5730\u677F\u4E0B\u4F20\u6765\u3002","\u5173\u6389\u8FDB\u6C34\u9600"],[3,"\u65E7\u578B\u53F7\u7684\u7BA1\u7B8D\u53EA\u5269\u4E24\u53EA\u3002","\u9886\u7BA1\u7B8D"],[13,"\u5E08\u5085\u5DF2\u7ECF\u628A\u88C2\u53E3\u6E05\u7406\u5E72\u51C0\u3002","\u62E7\u7D27\u7BA1\u7B8D\u8BD5\u6C34"]],ending:"\u8001\u6FA1\u5802\u53C8\u5F00\u4E86\u3002\u5E08\u5085\u5F80\u4F60\u7684\u6696\u58F6\u91CC\u704C\u6EE1\u4E86\u70ED\u6C34\u3002",heal:20},{title:"\u4E24\u5F20\u4E0D\u540C\u7684\u6708\u7968",lead:"\u6709\u4EBA\u62FF\u7740\u540C\u53F7\u6708\u7968\u5750\u8F66\uFF0C\u552E\u7968\u5458\u4E0D\u6562\u8BA9\u4E24\u4E2A\u8001\u4EBA\u5192\u96EA\u4E0B\u8F66\u3002",stops:[[12,"\u6708\u7968\u80CC\u9762\u90FD\u6709\u7F16\u53F7\uFF0C\u518D\u4ED4\u7EC6\u770B\u770B\u3002","\u6BD4\u5BF9\u94A2\u5370"],[10,"\u62A5\u520A\u4EAD\u7559\u7740\u53BB\u5E74\u548C\u4ECA\u5E74\u7684\u4E24\u4EFD\u6837\u7968\u3002","\u6838\u5BF9\u5E74\u4EFD"],[12,"\u65E7\u7968\u662F\u8001\u4E24\u53E3\u4FDD\u7559\u7684\u7ED3\u5A5A\u7EAA\u5FF5\u3002","\u89E3\u91CA\u8BEF\u4F1A"]],ending:"\u4E24\u4EBA\u7528\u65B0\u7968\u4E0A\u4E86\u8F66\uFF0C\u65E7\u7968\u53C8\u5939\u56DE\u76F8\u518C\u3002"}],ln=n=>Is[n.bulletin.id],De=n=>n.bulletin.alternate?ln(n).fork[1]:ln(n).stops[n.bulletin.step],pu=n=>ln(n).effect;function Gi(n,t=Math.random){let e=rn(n)>=6&&rn(n)<18?"day":"night",i=Is.map((o,a)=>a).filter(o=>(!Is[o].shift||Is[o].shift===e)&&o!==n.bulletin?.id),s=i.filter(o=>!n.completed.includes(o)),r=s.length?s:i;n.bulletin={id:r[Math.floor(t()*r.length)],step:0,taken:!1,until:n.minutes+150}}function fc(n){n.patrol&&(n.patrol.reason??="\u987A\u8D70\u96F6\u94B1"),n.minutes??=1230,n.hp??=100,n.condition??=100,n.kits??=1,n.completed??=[],n.clippings??=[],n.bulletin||Gi(n)}function mu(n){let t=n.bulletin,e=ln(n);return e.lead+`

`+(t.taken?"\u7B2C "+(t.step+1)+" \u7AD9\u3000"+De(n)[1]:"\u5C1A\u672A\u63A5\u624B\uFF0C\u7EA6 "+Math.ceil((t.until-n.minutes)/2)+" \u79D2\u540E\u6362\u53F0")+`
`+qt[De(n)[0]].name+" \xB7 "+De(n)[2]+"\u3000\u62A5\u916C "+(t.alternate?e.fork[3]:18)+" \u5143"}function gu(n,t,e=!1){let i=n.bulletin;if(n.heat||!i.taken||De(n)[0]!==t)return"\u6682\u65F6\u65E0\u6CD5\u5904\u7406\u3002";let s=ln(n);if(e){if(!s.fork||i.step!==1)return"\u8FD9\u91CC\u6CA1\u6709\u5176\u4ED6\u7EBF\u7D22\u3002";if(s.fork[5]==="taxi"&&!n.drive)return"\u8BF7\u5148\u4E0A\u8F66\uFF0C\u518D\u5B89\u6392\u63A5\u9001\u3002";if(s.fork[5]==="mechanic"&&n.role!==2)return"\u9700\u8981\u673A\u4FEE\u5DE5\u7684\u5DE5\u5177\uFF0C\u8BF7\u9009\u62E9\u6807\u8BB0\u8DEF\u53E3\u3002";i.alternate=!0}if(i.step++,i.step<s.stops.length)return De(n)[1]+" \u53BB"+qt[De(n)[0]].name;let[r,o,a]=i.alternate?s.fork.slice(2):[s.ending,18,4];return n.cash+=o,n.rep+=a,s.heal&&(n.hp=Math.min(100,n.hp+s.heal)),s.kit&&!i.alternate&&n.kits++,s.repair&&!i.alternate&&(n.condition=100),n.completed.includes(i.id)||n.completed.push(i.id),n.clippings.unshift("\u7B2C"+(Math.floor(n.minutes/1440)+1)+"\u5929 "+mi(n)+"\u3000"+s.title+`
`+r),n.clippings.length=Math.min(10,n.clippings.length),Gi(n),r+" +"+o+" \u5143\uFF0C\u4EBA\u7F18 +"+a}var cp={\u5267\u573A:["\u5E55\u5E03","\u5EA7\u6905","\u5EA7\u6905","\u653E\u6620\u673A"],\u5F71\u5385:["\u5E55\u5E03","\u5EA7\u6905","\u4E66\u67B6","\u653E\u6620\u673A"],\u5546\u5E97:["\u8D27\u67B6","\u8D27\u67B6","\u67DC\u53F0","\u6C7D\u6C34"],\u4E66\u5E97:["\u4E66\u67B6","\u4E66\u67B6","\u67DC\u53F0","\u4E66\u5806"],\u8F66\u95F4:["\u5DE5\u5177\u5899","\u6CB9\u6876","\u8F6E\u80CE","\u673A\u5E8A"],\u503C\u73ED\u5BA4:["\u6863\u6848\u67DC","\u957F\u6905","\u4E66\u67B6","\u53F0\u706F"],\u5019\u8F66\u5BA4:["\u65F6\u523B\u8868","\u957F\u6905","\u957F\u6905","\u65F6\u949F"],\u8BCA\u5BA4:["\u836F\u67DC","\u75C5\u5E8A","\u957F\u6905","\u836F\u7BB1"],\u996D\u9986:["\u83DC\u724C","\u9910\u684C","\u9910\u684C","\u7076\u53F0"],\u7535\u8BDD\u5C40:["\u6863\u6848\u67DC","\u67DC\u53F0","\u957F\u6905","\u7535\u8BDD"],\u6C11\u5C45:["\u7A97\u6237","\u6C99\u53D1","\u5E8A\u94FA","\u6536\u97F3\u673A"],\u6D74\u6C60:["\u7A97\u6237","\u6D74\u6C60","\u957F\u6905","\u6C34\u7BA1"]},Bn=Vt.map(n=>{let[t,e,i,s]=cp[n.kind],r=n.key%2?1:-1,o={x:r*1.06,z:-2.29,r:.43},a=(c,u,h,f,d)=>({kind:c,x:u,z:h,w:f,l:d,angle:0}),l=[a(t,0,-3.55,2.85,.45),a(e,-2.84,.78,1.39,1.06),a(i,2.84,.78,1.39,1.06),a(s,-r*2.94,-1.94,1.19,.652),a("\u6696\u7089",r*4.19,-2.983,.54,.561)];return{host:o,objects:l,focus:l[3]}});function xu(n){let t=ki(n);return!t||n.heat||!Ke(n,t).open?!1:(n.inside={key:t.key,x:0,z:2.975,angle:Math.PI,walk:0,clock:0},n.visited.includes(t.key)||n.visited.push(t.key),!0)}function _u(n){n.inside&&(n.angle=Vt[n.inside.key].face===1?0:Math.PI,n.inside=null)}function vu(n,t,e,i){let s=n.inside,r=Bn[s.key];s.clock+=i;let o=Math.hypot(t,e);if(s.moving=!1,!(o<.01)){s.angle=Math.atan2(t,e);for(let a=i;a>0;a-=.035){let l=3.92*Math.min(.035,a)/o;for(let[c,u]of[["x",t],["z",e]]){if(!u)continue;let h=an(s);h[c]+=u*l,!(Math.abs(h.x)>4.54||Math.abs(h.z)>3.54||Le(h,r.host)||r.objects.some(f=>Le(h,f)))&&(s.walk+=Math.abs(u*l),s.moving=!0,s[c]=h[c])}}}}function Ps(n,t,e=2.62){return Math.hypot(n.x-t.x,n.z-t.z)<e}function yu(n){let t=n.inside;if(!(!t||!Ps(t,Bn[t.key].focus)))return n.memories.includes(t.key)||(n.memories.push(t.key),n.rep++),t.active=!t.active,Vt[t.key].line}function Mu(n,t){let e=Vt[t.key],i=Bn[t.key],s=Math.min((innerWidth-25)/10,(innerHeight-165)/8);n.save(),n.translate(innerWidth/2,innerHeight*.507),n.fillStyle="#c0996d",n.fillRect(-5*s,-4*s,s*10,s*8),n.fillStyle="#853b24",n.fillRect(-1.2*s,-2.9*s,s*2.4,s*6.7),n.font="bold "+Math.min(16,s*.42)+"px sans-serif",n.textAlign="center";for(let r of i.objects)n.fillStyle=r===i.focus?"#852d28":"#453638",n.fillRect((r.x-r.w)*s,(r.z-r.l)*s,r.w*2*s,r.l*2*s),n.fillStyle=r===i.focus?"#ffe488":"#ffeec4",n.fillText(r.kind,r.x*s,(r.z+.149)*s,r.w*1.9*s);for(let r of[i.host,t]){n.fillStyle=r===t?"#fff":"#ffc047",n.strokeStyle="#362931",n.lineWidth=2,n.beginPath(),n.arc(r.x*s,r.z*s,s*.397,0,Math.PI*2),n.fill(),n.stroke();let o=r.x*s,a=(r.z-.639)*s;n.strokeText(r===t?"\u4F60":e.host,o,a),n.fillText(r===t?"\u4F60":e.host,o,a)}n.restore()}var $u=0,th=1,Ku=2;var eh=1,ju=2,Hn=3,ti=0,Fe=1,Gn=2,oi=0,ei=1,_o=2,nh=3,ih=4,Qu=5,wi=100,tf=101,ef=102,nf=103,sf=104,rf=200,of=201,af=202,lf=203,oa=204,aa=205,cf=206,hf=207,uf=208,ff=209,df=210,pf=211,mf=212,gf=213,xf=214,Oa=0,Ba=1,za=2,Ki=3,ka=4,Va=5,Ha=6,Ga=7,Wa=0,_f=1,vf=2,ai=0,yf=1,Mf=2,Sf=3,bf=4,Tf=5,wf=6,Ef=7;var sh=300,ls=301,cs=302,Xa=303,qa=304,vo=306,ji=1e3,Ti=1001,la=1002,Qe=1003,Af=1004;var yo=1005;var An=1006,Ya=1007;var Ri=1008;var Pn=1009,rh=1010,oh=1011,nr=1012,Za=1013,Ii=1014,Ln=1015,ir=1016,Ja=1017,$a=1018,sr=1020,ah=35902,lh=35899,ch=1021,hh=1022,yn=1023,qs=1026,rr=1027,Ka=1028,ja=1029,uh=1030,Qa=1031;var tl=1033,Mo=33776,So=33777,bo=33778,To=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,ol=37492,al=37496,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,_l=37818,vl=37819,yl=37820,Ml=37821,Sl=36492,bl=36494,Tl=36495,wl=36283,El=36284,Al=36285,Cl=36286;var zr=2300,ca=2301,ra=2302,Vc=2400,Hc=2401,Gc=2402;var Cf=3200,Rf=3201;var fh=0,If=1,li="",Ye="srgb",Qi="srgb-linear",kr="linear",ae="srgb";var Zi=7680;var Wc=519,Pf=512,Lf=513,Df=514,dh=515,Uf=516,Nf=517,Ff=518,Of=519,Xc=35044;var ph="300 es",En=2e3,Vr=2001;var ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dc=Math.PI/180,ha=180/Math.PI;function or(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[i&255]+Be[i>>8&255]+Be[i>>16&255]+Be[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function hp(n,t){return(n%t+t)%t}function pc(n,t,e){return(1-e)*n+e*t}function Cr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=g;return}if(h!==g||l!==f||c!==d||u!==x){let m=1-a,p=l*f+c*d+u*x+h*g,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let E=Math.sqrt(y),A=Math.atan2(E,p*v);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let _=a*v;if(l=l*m+f*_,c=c*m+d*_,u=u*m+x*_,h=h*m+g*_,m===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+u*h+l*d-c*f,t[e+1]=l*x+u*f+c*h-a*d,t[e+2]=c*x+u*d+a*f-l*h,t[e+3]=u*x-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"YZX":this._x=f*u*h+c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h-f*d*x;break;case"XZY":this._x=f*u*h-c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new U,Su=new Cn,Yt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],x=i[8],g=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],E=s[2],A=s[5],P=s[8];return r[0]=o*g+a*v+l*E,r[3]=o*m+a*y+l*A,r[6]=o*p+a*_+l*P,r[1]=c*g+u*v+h*E,r[4]=c*m+u*y+h*A,r[7]=c*p+u*_+h*P,r[2]=f*g+d*v+x*E,r[5]=f*m+d*y+x*A,r[8]=f*p+d*_+x*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,x=e*h+i*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=h*g,t[1]=(s*c-u*i)*g,t[2]=(a*i-s*o)*g,t[3]=f*g,t[4]=(u*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gc.makeScale(t,e)),this}rotate(t){return this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gc=new Yt;function mh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bf(){let n=Hr("canvas");return n.style.display="block",n}var bu={};function Ys(n){n in bu||(bu[n]=!0,console.warn(n))}function zf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Tu=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function up(){let n={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qi]:{primaries:t,whitePoint:i,transfer:kr,toXYZ:Tu,fromXYZ:wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:i,transfer:ae,toXYZ:Tu,fromXYZ:wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),n}var ne=up();function Qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ls,ua=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ls===void 0&&(Ls=Hr("canvas")),Ls.width=t.width,Ls.height=t.height;let s=Ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qn(e[i]/255)*255):e[i]=Qn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fp=0,Zs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xc(s[o].image)):r.push(xc(s[o]))}else r=xc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ua.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dp=0,_c=new U,Ze=class n extends ni{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ti,s=Ti,r=An,o=Ri,a=yn,l=Pn,c=n.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=or(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_c).x}get height(){return this.source.getSize(_c).y}get depth(){return this.source.getSize(_c).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=sh;Ze.DEFAULT_ANISOTROPY=1;var oe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,E=(p+1)/2,A=(u+f)/4,P=(h+g)/4,D=(x+m)/4;return y>_&&y>E?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=P/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=D/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=P/r,s=D/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-x)*(m-x)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(h-g)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends ni{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Ze(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends fa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Gr=class extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var da=class extends Ze{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),No.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),No.copy(i.boundingBox)),No.applyMatrix4(t.matrixWorld),this.union(No)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),Fo.subVectors(this.max,Rr),Ds.subVectors(t.a,Rr),Us.subVectors(t.b,Rr),Ns.subVectors(t.c,Rr),xi.subVectors(Us,Ds),_i.subVectors(Ns,Us),Wi.subVectors(Ds,Ns);let e=[0,-xi.z,xi.y,0,-_i.z,_i.y,0,-Wi.z,Wi.y,xi.z,0,-xi.x,_i.z,0,-_i.x,Wi.z,0,-Wi.x,-xi.y,xi.x,0,-_i.y,_i.x,0,-Wi.y,Wi.x,0];return!vc(e,Ds,Us,Ns,Fo)||(e=[1,0,0,0,1,0,0,0,1],!vc(e,Ds,Us,Ns,Fo))?!1:(Oo.crossVectors(xi,_i),e=[Oo.x,Oo.y,Oo.z],vc(e,Ds,Us,Ns,Fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zn=[new U,new U,new U,new U,new U,new U,new U,new U],bn=new U,No=new Vn,Ds=new U,Us=new U,Ns=new U,xi=new U,_i=new U,Wi=new U,Rr=new U,Fo=new U,Oo=new U,Xi=new U;function vc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Xi.fromArray(n,r);let a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),u=i.dot(Xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var pp=new Vn,Ir=new U,yc=new U,ii=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):pp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ir.subVectors(t,this.center);let e=Ir.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ir,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ir.copy(t.center).add(yc)),this.expandByPoint(Ir.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jn=new U,Mc=new U,Bo=new U,vi=new U,Sc=new U,zo=new U,bc=new U,Wr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mc.copy(t).add(e).multiplyScalar(.5),Bo.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(Mc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bo),a=vi.dot(this.direction),l=-vi.dot(Bo),c=vi.lengthSq(),u=Math.abs(1-o*o),h,f,d,x;if(u>0)if(h=o*l-a,f=o*a-l,x=r*u,h>=0)if(f>=-x)if(f<=x){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Mc).addScaledVector(Bo,f),d}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);let i=Jn.dot(this.direction),s=Jn.dot(Jn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,i,s,r){Sc.subVectors(e,t),zo.subVectors(i,t),bc.crossVectors(Sc,zo);let o=this.direction.dot(bc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vi.subVectors(this.origin,t);let l=a*this.direction.dot(zo.crossVectors(vi,zo));if(l<0)return null;let c=a*this.direction.dot(Sc.cross(vi));if(c<0||l+c>o)return null;let u=-a*vi.dot(bc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class n{constructor(t,e,i,s,r,o,a,l,c,u,h,f,d,x,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,d,x,g,m)}set(t,e,i,s,r,o,a,l,c,u,h,f,d,x,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,x=a*u,g=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+x*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=x+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,x=c*u,g=c*h;e[0]=f+g*a,e[4]=x*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-x,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,x=c*u,g=c*h;e[0]=f-g*a,e[4]=-o*h,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*u,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,x=a*u,g=a*h;e[0]=l*u,e[4]=x*c-d,e[8]=f*c+g,e[1]=l*h,e[5]=g*c+f,e[9]=d*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,x=a*l,g=a*c;e[0]=l*u,e[4]=g-f*h,e[8]=x*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+x,e[10]=f-g*h}else if(t.order==="XZY"){let f=o*l,d=o*c,x=a*l,g=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+g,e[5]=o*u,e[9]=d*h-x,e[2]=x*h-d,e[6]=a*u,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mp,t,gp)}lookAt(t,e,i){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),yi.crossVectors(i,cn),yi.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),yi.crossVectors(i,cn)),yi.normalize(),ko.crossVectors(cn,yi),s[0]=yi.x,s[4]=ko.x,s[8]=cn.x,s[1]=yi.y,s[5]=ko.y,s[9]=cn.y,s[2]=yi.z,s[6]=ko.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],x=i[2],g=i[6],m=i[10],p=i[14],v=i[3],y=i[7],_=i[11],E=i[15],A=s[0],P=s[4],D=s[8],b=s[12],S=s[1],L=s[5],V=s[9],I=s[13],F=s[2],z=s[6],N=s[10],q=s[14],B=s[3],st=s[7],mt=s[11],St=s[15];return r[0]=o*A+a*S+l*F+c*B,r[4]=o*P+a*L+l*z+c*st,r[8]=o*D+a*V+l*N+c*mt,r[12]=o*b+a*I+l*q+c*St,r[1]=u*A+h*S+f*F+d*B,r[5]=u*P+h*L+f*z+d*st,r[9]=u*D+h*V+f*N+d*mt,r[13]=u*b+h*I+f*q+d*St,r[2]=x*A+g*S+m*F+p*B,r[6]=x*P+g*L+m*z+p*st,r[10]=x*D+g*V+m*N+p*mt,r[14]=x*b+g*I+m*q+p*St,r[3]=v*A+y*S+_*F+E*B,r[7]=v*P+y*L+_*z+E*st,r[11]=v*D+y*V+_*N+E*mt,r[15]=v*b+y*I+_*q+E*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*d-i*l*d)+g*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+e*c*h-e*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+p*(-s*a*u-e*l*h+e*a*f+s*o*h-i*o*f+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],x=t[12],g=t[13],m=t[14],p=t[15],v=h*m*c-g*f*c+g*l*d-a*m*d-h*l*p+a*f*p,y=x*f*c-u*m*c-x*l*d+o*m*d+u*l*p-o*f*p,_=u*g*c-x*h*c+x*a*d-o*g*d-u*a*p+o*h*p,E=x*h*l-u*g*l-x*a*f+o*g*f+u*a*m-o*h*m,A=e*v+i*y+s*_+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return t[0]=v*P,t[1]=(g*f*r-h*m*r-g*s*d+i*m*d+h*s*p-i*f*p)*P,t[2]=(a*m*r-g*l*r+g*s*c-i*m*c-a*s*p+i*l*p)*P,t[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*d-i*l*d)*P,t[4]=y*P,t[5]=(u*m*r-x*f*r+x*s*d-e*m*d-u*s*p+e*f*p)*P,t[6]=(x*l*r-o*m*r-x*s*c+e*m*c+o*s*p-e*l*p)*P,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*P,t[8]=_*P,t[9]=(x*h*r-u*g*r-x*i*d+e*g*d+u*i*p-e*h*p)*P,t[10]=(o*g*r-x*a*r+x*i*c-e*g*c-o*i*p+e*a*p)*P,t[11]=(u*a*r-o*h*r-u*i*c+e*h*c+o*i*d-e*a*d)*P,t[12]=E*P,t[13]=(u*g*s-x*h*s+x*i*f-e*g*f-u*i*m+e*h*m)*P,t[14]=(x*a*s-o*g*s-x*i*l+e*g*l+o*i*m-e*a*m)*P,t[15]=(o*h*s-u*a*s+u*i*l-e*h*l-o*i*f+e*a*f)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,x=r*h,g=o*u,m=o*h,p=a*h,v=l*c,y=l*u,_=l*h,E=i.x,A=i.y,P=i.z;return s[0]=(1-(g+p))*E,s[1]=(d+_)*E,s[2]=(x-y)*E,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(f+p))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(x+y)*P,s[9]=(m-v)*P,s[10]=(1-(f+g))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);let c=1/r,u=1/o,h=1/a;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=u,Tn.elements[5]*=u,Tn.elements[6]*=u,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,e.setFromRotationMatrix(Tn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=En,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===En)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Vr)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=En,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===En)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===Vr)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Fs=new U,Tn=new le,mp=new U(0,0,0),gp=new U(1,1,1),yi=new U,ko=new U,cn=new U,Eu=new le,Au=new Cn,un=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,Cu=new U,Os=new Cn,$n=new le,Vo=new U,Pr=new U,_p=new U,vp=new Cn,Ru=new U(1,0,0),Iu=new U(0,1,0),Pu=new U(0,0,1),Lu={type:"added"},yp={type:"removed"},Bs={type:"childadded",child:null},Tc={type:"childremoved",child:null},Ne=class n extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new un,i=new Cn,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Yt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(Ru,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Pu,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ru,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Vo.copy(t):Vo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Pr,Vo,this.up):$n.lookAt(Vo,Pr,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),Os.setFromRotationMatrix($n),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,_p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ne.DEFAULT_UP=new U(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new U,Kn=new U,wc=new U,jn=new U,zs=new U,ks=new U,Du=new U,Ec=new U,Ac=new U,Cc=new U,Rc=new oe,Ic=new oe,Pc=new oe,bi=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){wn.subVectors(s,e),Kn.subVectors(i,e),wc.subVectors(t,e);let o=wn.dot(wn),a=wn.dot(Kn),l=wn.dot(wc),c=Kn.dot(Kn),u=Kn.dot(wc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,x=(o*u-a*l)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(o,jn.y),l.addScaledVector(a,jn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Rc.setScalar(0),Ic.setScalar(0),Pc.setScalar(0),Rc.fromBufferAttribute(t,e),Ic.fromBufferAttribute(t,i),Pc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rc,r.x),o.addScaledVector(Ic,r.y),o.addScaledVector(Pc,r.z),o}static isFrontFacing(t,e,i,s){return wn.subVectors(i,e),Kn.subVectors(t,e),wn.cross(Kn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),wn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;zs.subVectors(s,i),ks.subVectors(r,i),Ec.subVectors(t,i);let l=zs.dot(Ec),c=ks.dot(Ec);if(l<=0&&c<=0)return e.copy(i);Ac.subVectors(t,s);let u=zs.dot(Ac),h=ks.dot(Ac);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(zs,o);Cc.subVectors(t,r);let d=zs.dot(Cc),x=ks.dot(Cc);if(x>=0&&d<=x)return e.copy(r);let g=d*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(ks,a);let m=u*x-d*h;if(m<=0&&h-u>=0&&d-x>=0)return Du.subVectors(r,s),a=(h-u)/(h-u+(d-x)),e.copy(s).addScaledVector(Du,a);let p=1/(m+g+f);return o=g*p,a=f*p,e.copy(i).addScaledVector(zs,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function Lc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=hp(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Lc(o,r,t+1/3),this.g=Lc(o,r,t),this.b=Lc(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let i=kf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ne.workingToColorSpace(ze.copy(this),t),Math.round(jt(ze.r*255,0,255))*65536+Math.round(jt(ze.g*255,0,255))*256+Math.round(jt(ze.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(ze.copy(this),e);let i=ze.r,s=ze.g,r=ze.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=Ye){ne.workingToColorSpace(ze.copy(this),t);let e=ze.r,i=ze.g,s=ze.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(Ho);let i=pc(Mi.h,Ho.h,e),s=pc(Mi.s,Ho.s,e),r=pc(Mi.l,Ho.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Bt;Bt.NAMES=kf;var Mp=0,si=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=or(),this.name="",this.type="Material",this.blending=ei,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=aa,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ei&&(i.blending=this.blending),this.side!==ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oa&&(i.blendSrc=this.blendSrc),this.blendDst!==aa&&(i.blendDst=this.blendDst),this.blendEquation!==wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ki&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rn=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new U,Go=new pt,Sp=0,ke=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Xc,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Cr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cr(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cr(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cr(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),i=je(i,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}};var qr=class extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Yr=class extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var me=class extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},bp=0,vn=new le,Dc=new Ne,Vs=new U,hn=new Vn,Lr=new Vn,Re=new U,Ve=class n extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mh(t)?Yr:qr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,i){return vn.makeTranslation(t,e,i),this.applyMatrix4(vn),this}scale(t,e,i){return vn.makeScale(t,e,i),this.applyMatrix4(vn),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(hn.min,Lr.min),hn.expandByPoint(Re),Re.addVectors(hn.max,Lr.max),hn.expandByPoint(Re)):(hn.expandByPoint(Lr.min),hn.expandByPoint(Lr.max))}hn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Re.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(t,c),Re.add(Vs)),s=Math.max(s,i.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new U,l[D]=new U;let c=new U,u=new U,h=new U,f=new pt,d=new pt,x=new pt,g=new U,m=new U;function p(D,b,S){c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,b),x.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(f),x.sub(f);let L=1/(d.x*x.y-x.x*d.y);isFinite(L)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(L),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(L),a[D].add(g),a[b].add(g),a[S].add(g),l[D].add(m),l[b].add(m),l[S].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let D=0,b=v.length;D<b;++D){let S=v[D],L=S.start,V=S.count;for(let I=L,F=L+V;I<F;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new U,_=new U,E=new U,A=new U;function P(D){E.fromBufferAttribute(s,D),A.copy(E);let b=a[D];y.copy(b),y.sub(E.multiplyScalar(E.dot(b))).normalize(),_.crossVectors(A,b);let L=_.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,L)}for(let D=0,b=v.length;D<b;++D){let S=v[D],L=S.start,V=S.count;for(let I=L,F=L+V;I<F;I+=3)P(t.getX(I+0)),P(t.getX(I+1)),P(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*u;for(let p=0;p<u;p++)f[x++]=c[d++]}return new ke(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uu=new le,qi=new Wr,Wo=new ii,Nu=new U,Xo=new U,qo=new U,Yo=new U,Uc=new U,Zo=new U,Fu=new U,Jo=new U,Ie=class extends Ne{constructor(t=new Ve,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Uc.fromBufferAttribute(h,t),o?Zo.addScaledVector(Uc,u):Zo.addScaledVector(Uc.sub(e),u))}e.add(Zo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(Wo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Wo,Nu)===null||qi.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Uu.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Uu),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,E=y;_<E;_+=3){let A=a.getX(_),P=a.getX(_+1),D=a.getX(_+2);s=$o(this,p,t,i,c,u,h,A,P,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=$o(this,o,t,i,c,u,h,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,E=y;_<E;_+=3){let A=_,P=_+1,D=_+2;s=$o(this,p,t,i,c,u,h,A,P,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let v=m,y=m+1,_=m+2;s=$o(this,o,t,i,c,u,h,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Tp(n,t,e,i,s,r,o,a){let l;if(t.side===Fe?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ti,a),l===null)return null;Jo.copy(a),Jo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Jo);return c<e.near||c>e.far?null:{distance:c,point:Jo.clone(),object:n}}function $o(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Xo),n.getVertexPosition(l,qo),n.getVertexPosition(c,Yo);let u=Tp(n,t,e,i,Xo,qo,Yo,Fu);if(u){let h=new U;bi.getBarycoord(Fu,Xo,qo,Yo,h),s&&(u.uv=bi.getInterpolatedAttribute(s,a,l,c,h,new pt)),r&&(u.uv1=bi.getInterpolatedAttribute(r,a,l,c,h,new pt)),o&&(u.normal=bi.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};bi.getNormal(Xo,qo,Yo,f.normal),u.face=f,u.barycoord=h}return u}var In=class n extends Ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(h,2));function x(g,m,p,v,y,_,E,A,P,D,b){let S=_/P,L=E/D,V=_/2,I=E/2,F=A/2,z=P+1,N=D+1,q=0,B=0,st=new U;for(let mt=0;mt<N;mt++){let St=mt*L-I;for(let Ht=0;Ht<z;Ht++){let zt=Ht*S-V;st[g]=zt*v,st[m]=St*y,st[p]=F,c.push(st.x,st.y,st.z),st[g]=0,st[m]=0,st[p]=A>0?1:-1,u.push(st.x,st.y,st.z),h.push(Ht/P),h.push(1-mt/D),q+=1}}for(let mt=0;mt<D;mt++)for(let St=0;St<P;St++){let Ht=f+St+z*mt,zt=f+St+z*(mt+1),Zt=f+(St+1)+z*(mt+1),$t=f+(St+1)+z*mt;l.push(Ht,zt,$t),l.push(zt,Zt,$t),B+=6}a.addGroup(d,B,b),d+=B,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function hs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function He(n){let t={};for(let e=0;e<n.length;e++){let i=hs(n[e]);for(let s in i)t[s]=i[s]}return t}function wp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function gh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Vf={clone:hs,merge:He},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hs(t.uniforms),this.uniformsGroups=wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Zr=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new U,Ou=new pt,Bu=new pt,Ue=class extends Zr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Ou,Bu),e.subVectors(Bu,Ou)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hs=-90,Gs=1,pa=class extends Ne{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(Hs,Gs,t,e);s.layers=this.layers,this.add(s);let r=new Ue(Hs,Gs,t,e);r.layers=this.layers,this.add(r);let o=new Ue(Hs,Gs,t,e);o.layers=this.layers,this.add(o);let a=new Ue(Hs,Gs,t,e);a.layers=this.layers,this.add(a);let l=new Ue(Hs,Gs,t,e);l.layers=this.layers,this.add(l);let c=new Ue(Hs,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===En)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Jr=class extends Ze{constructor(t=[],e=ls,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ma=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Jr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fe,blending:oi});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===Ri&&(e.minFilter=An),new pa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ji=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ji,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ji,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ji,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ji;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},$r=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Bt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ts=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ga=class extends Ze{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Qe,u=Qe,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ws=new le,zu=new le,Ko=[],ku=new Vn,Rp=new le,Dr=new Ie,Ur=new ii,jr=class extends Ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Rp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ws),ku.copy(t.boundingBox).applyMatrix4(Ws),this.boundingBox.union(ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ws),Ur.copy(t.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Ur)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ur.copy(this.boundingSphere),Ur.applyMatrix4(i),t.ray.intersectsSphere(Ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),zu.multiplyMatrices(i,Ws),Dr.matrixWorld=zu,Dr.raycast(t,Ko);for(let o=0,a=Ko.length;o<a;o++){let l=Ko[o];l.instanceId=r,l.object=this,e.push(l)}Ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ga(new Float32Array(s*this.count),s,this.count,Ka,Ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nc=new U,Ip=new U,Pp=new Yt,zn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nc.subVectors(i,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Nc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Pp.getNormalMatrix(t),s=this.coplanarPoint(Nc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new ii,Lp=new pt(.5,.5),jo=new U,$s=class{constructor(t=new zn,e=new zn,i=new zn,s=new zn,r=new zn,o=new zn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=En,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],x=r[8],g=r[9],m=r[10],p=r[11],v=r[12],y=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-o,d-u,p-x,E-v).normalize(),s[1].setComponents(c+o,d+u,p+x,E+v).normalize(),s[2].setComponents(c+a,d+h,p+g,E+y).normalize(),s[3].setComponents(c-a,d-h,p-g,E-y).normalize(),i)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,p-m,E-_).normalize();else if(s[4].setComponents(c-l,d-f,p-m,E-_).normalize(),e===En)s[5].setComponents(c+l,d+f,p+m,E+_).normalize();else if(e===Vr)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=Lp.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(jo.x=s.normal.x>0?t.max.x:t.min.x,jo.y=s.normal.y>0?t.max.y:t.min.y,jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ks=class extends si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vu=new le,qc=new Wr,Qo=new ii,ta=new U,Qr=class extends Ne{constructor(t=new Ve,e=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;Vu.copy(s).invert(),qc.copy(t.ray).applyMatrix4(Vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=f,g=d;x<g;x++){let m=c.getX(x);ta.fromBufferAttribute(h,m),Hu(ta,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=f,g=d;x<g;x++)ta.fromBufferAttribute(h,x),Hu(ta,x,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hu(n,t,e,i,s,r,o){let a=qc.distanceSqToPoint(n);if(a<e){let l=new U;qc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var to=class extends Ze{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},eo=class extends Ze{constructor(t,e,i=Ii,s,r,o,a=Qe,l=Qe,c,u=qs,h=1){if(u!==qs&&u!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},no=class extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var es=class n extends Ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],x=0,g=[],m=i/2,p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function v(){let _=new U,E=new U,A=0,P=(e-t)/i;for(let D=0;D<=r;D++){let b=[],S=D/r,L=S*(e-t)+t;for(let V=0;V<=s;V++){let I=V/s,F=I*l+a,z=Math.sin(F),N=Math.cos(F);E.x=L*z,E.y=-S*i+m,E.z=L*N,h.push(E.x,E.y,E.z),_.set(z,P,N).normalize(),f.push(_.x,_.y,_.z),d.push(I,1-S),b.push(x++)}g.push(b)}for(let D=0;D<s;D++)for(let b=0;b<r;b++){let S=g[b][D],L=g[b+1][D],V=g[b+1][D+1],I=g[b][D+1];(t>0||b!==0)&&(u.push(S,L,I),A+=3),(e>0||b!==r-1)&&(u.push(L,V,I),A+=3)}c.addGroup(p,A,0),p+=A}function y(_){let E=x,A=new pt,P=new U,D=0,b=_===!0?t:e,S=_===!0?1:-1;for(let V=1;V<=s;V++)h.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),x++;let L=x;for(let V=0;V<=s;V++){let F=V/s*l+a,z=Math.cos(F),N=Math.sin(F);P.x=b*N,P.y=m*S,P.z=b*z,h.push(P.x,P.y,P.z),f.push(0,S,0),A.x=z*.5+.5,A.y=N*.5*S+.5,d.push(A.x,A.y),x++}for(let V=0;V<s;V++){let I=E+V,F=L+V;_===!0?u.push(F,F+1,I):u.push(F+1,F,I),D+=3}c.addGroup(p,D,_===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},io=class n extends es{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xa=class n extends Ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new U,_=new U,E=new U;for(let A=0;A<e.length;A+=3)d(e[A+0],y),d(e[A+1],_),d(e[A+2],E),l(y,_,E,v)}function l(v,y,_,E){let A=E+1,P=[];for(let D=0;D<=A;D++){P[D]=[];let b=v.clone().lerp(_,D/A),S=y.clone().lerp(_,D/A),L=A-D;for(let V=0;V<=L;V++)V===0&&D===A?P[D][V]=b:P[D][V]=b.clone().lerp(S,V/L)}for(let D=0;D<A;D++)for(let b=0;b<2*(A-D)-1;b++){let S=Math.floor(b/2);b%2===0?(f(P[D][S+1]),f(P[D+1][S]),f(P[D][S])):(f(P[D][S+1]),f(P[D+1][S+1]),f(P[D+1][S]))}}function c(v){let y=new U;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let v=new U;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;o.push(_,1-E)}x(),h()}function h(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],E=o[v+4],A=Math.max(y,_,E),P=Math.min(y,_,E);A>.9&&P<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function x(){let v=new U,y=new U,_=new U,E=new U,A=new pt,P=new pt,D=new pt;for(let b=0,S=0;b<r.length;b+=9,S+=6){v.set(r[b+0],r[b+1],r[b+2]),y.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),A.set(o[S+0],o[S+1]),P.set(o[S+2],o[S+3]),D.set(o[S+4],o[S+5]),E.copy(v).add(y).add(_).divideScalar(3);let L=m(E);g(A,S+0,v,L),g(P,S+2,y,L),g(D,S+4,_,L)}}function g(v,y,_,E){E<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},so=class n extends xa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new pt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,s=[],r=[],o=[],a=new U,l=new le;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},js=class extends dn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_a=class extends js{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ea=new U,Fc=new xh,Oc=new xh,Bc=new xh,va=class extends dn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ea.subVectors(s[0],s[1]).add(s[0]),c=ea);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ea),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Fc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,x,g,m),Oc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,x,g,m),Bc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,x,g,m)}else this.curveType==="catmullrom"&&(Fc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Oc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Bc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Fc.calc(l),Oc.calc(l),Bc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Dp(n,t){let e=1-n;return e*e*t}function Up(n,t){return 2*(1-n)*n*t}function Np(n,t){return n*n*t}function Or(n,t,e,i){return Dp(n,t)+Up(n,e)+Np(n,i)}function Fp(n,t){let e=1-n;return e*e*e*t}function Op(n,t){let e=1-n;return 3*e*e*n*t}function Bp(n,t){return 3*(1-n)*n*n*t}function zp(n,t){return n*n*n*t}function Br(n,t,e,i,s){return Fp(n,t)+Op(n,e)+Bp(n,i)+zp(n,s)}var ro=class extends dn{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ya=class extends dn{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y),Br(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oo=class extends dn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends dn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ao=class extends dn{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends dn{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y),Or(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lo=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Gu(a,l.x,c.x,u.x,h.x),Gu(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Yc=Object.freeze({__proto__:null,ArcCurve:_a,CatmullRomCurve3:va,CubicBezierCurve:ro,CubicBezierCurve3:ya,EllipseCurve:js,LineCurve:oo,LineCurve3:Ma,QuadraticBezierCurve:ao,QuadraticBezierCurve3:Sa,SplineCurve:lo}),ba=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Yc[s.type]().fromJSON(s))}return this}},co=class extends ba{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new oo(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ao(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ro(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new lo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new js(t,e,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qs=class extends co{constructor(t){super(t),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new co().fromJSON(s))}return this}};function kp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Hf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Xp(n,t,r,e)),n.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){let d=n[f],x=n[f+1];d<a&&(a=d),x<l&&(l=x),d>u&&(u=d),x>h&&(h=x)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ho(r,o,e,a,l,c,0),o}function Hf(n,t,e,i,s){let r;if(s===nm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Wu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Wu(o/i|0,n[o],n[o+1],r);return r&&tr(r,r.next)&&(fo(r),r=r.next),r}function ns(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(tr(e,e.next)||Me(e.prev,e,e.next)===0)){if(fo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ho(n,t,e,i,s,r,o){if(!n)return;!o&&r&&$p(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Hp(n,i,s,r):Vp(n)){t.push(l.i,n.i,c.i),fo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Gp(ns(n),t),ho(n,t,e,i,s,r,2)):o===2&&Wp(n,t,e,i,s,r):ho(ns(n),t,e,i,s,r,1);break}}}function Vp(n){let t=n.prev,e=n,i=n.next;if(Me(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=f&&x.y>=h&&x.y<=d&&Fr(s,a,r,l,o,c,x.x,x.y)&&Me(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Hp(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Me(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),x=Math.min(u,h,f),g=Math.max(a,l,c),m=Math.max(u,h,f),p=Zc(d,x,t,e,i),v=Zc(g,m,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=g&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Fr(a,u,l,h,c,f,y.x,y.y)&&Me(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Fr(a,u,l,h,c,f,_.x,_.y)&&Me(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=g&&y.y>=x&&y.y<=m&&y!==s&&y!==o&&Fr(a,u,l,h,c,f,y.x,y.y)&&Me(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=g&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Fr(a,u,l,h,c,f,_.x,_.y)&&Me(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Gp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!tr(i,s)&&Wf(i,e,e.next,s)&&uo(i,s)&&uo(s,i)&&(t.push(i.i,e.i,s.i),fo(e),fo(e.next),e=n=s),e=e.next}while(e!==n);return ns(e)}function Wp(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qp(o,a)){let l=Xf(o,a);o=ns(o,o.next),l=ns(l,l.next),ho(o,t,e,i,s,r,0),ho(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Xp(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Hf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(jp(c))}s.sort(qp);for(let r=0;r<s.length;r++)e=Yp(s[r],e);return e}function qp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Yp(n,t){let e=Zp(n,t);if(!e)return t;let i=Xf(e,n);return ns(i,i.next),ns(e,e.next)}function Zp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(tr(n,e))return e;do{if(tr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Gf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);uo(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Jp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Jp(n,t){return Me(n.prev,n,t.prev)<0&&Me(t.next,n,n.next)<0}function $p(n,t,e,i){let s=n;do s.z===0&&(s.z=Zc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Kp(s)}function Kp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Zc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function jp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Gf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Fr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Gf(n,t,e,i,s,r,o,a)}function Qp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!tm(n,t)&&(uo(n,t)&&uo(t,n)&&em(n,t)&&(Me(n.prev,n,t.prev)||Me(n,t.prev,t))||tr(n,t)&&Me(n.prev,n,n.next)>0&&Me(t.prev,t,t.next)>0)}function Me(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function tr(n,t){return n.x===t.x&&n.y===t.y}function Wf(n,t,e,i){let s=ia(Me(n,t,e)),r=ia(Me(n,t,i)),o=ia(Me(e,i,n)),a=ia(Me(e,i,t));return!!(s!==r&&o!==a||s===0&&na(n,e,t)||r===0&&na(n,i,t)||o===0&&na(e,n,i)||a===0&&na(e,t,i))}function na(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ia(n){return n>0?1:n<0?-1:0}function tm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Wf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function uo(n,t){return Me(n.prev,n,n.next)<0?Me(n,t,n.next)>=0&&Me(n,n.prev,t)>=0:Me(n,t,n.prev)<0||Me(n,n.next,t)<0}function em(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xf(n,t){let e=Jc(n.i,n.x,n.y),i=Jc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Wu(n,t,e,i){let s=Jc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var $c=class{static triangulate(t,e,i=2){return kp(t,e,i)}},$i=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Xu(t),qu(i,t);let o=t.length;e.forEach(Xu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,qu(i,e[l]);let a=$c.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Xu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function qu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var po=class n extends Ve{constructor(t=new Qs([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new me(s,3)),this.setAttribute("uv",new me(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:im,y,_=!1,E,A,P,D;p&&(y=p.getSpacedPoints(u),_=!0,f=!1,E=p.computeFrenetFrames(u,!1),A=new U,P=new U,D=new U),f||(m=0,d=0,x=0,g=0);let b=a.extractPoints(c),S=b.shape,L=b.holes;if(!$i.isClockWise(S)){S=S.reverse();for(let X=0,W=L.length;X<W;X++){let K=L[X];$i.isClockWise(K)&&(L[X]=K.reverse())}}function I(X){let K=10000000000000001e-36,tt=X[0];for(let ht=1;ht<=X.length;ht++){let rt=ht%X.length,ft=X[rt],Wt=ft.x-tt.x,kt=ft.y-tt.y,C=Wt*Wt+kt*kt,M=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(tt.x),Math.abs(tt.y)),G=K*M*M;if(C<=G){X.splice(rt,1),ht--;continue}tt=ft}}I(S),L.forEach(I);let F=L.length,z=S;for(let X=0;X<F;X++){let W=L[X];S=S.concat(W)}function N(X,W,K){return W||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(W,K)}let q=S.length;function B(X,W,K){let tt,ht,rt,ft=X.x-W.x,Wt=X.y-W.y,kt=K.x-X.x,C=K.y-X.y,M=ft*ft+Wt*Wt,G=ft*C-Wt*kt;if(Math.abs(G)>Number.EPSILON){let J=Math.sqrt(M),it=Math.sqrt(kt*kt+C*C),Q=W.x-Wt/J,It=W.y+ft/J,ut=K.x-C/it,At=K.y+kt/it,Ct=((ut-Q)*C-(At-It)*kt)/(ft*C-Wt*kt);tt=Q+ft*Ct-X.x,ht=It+Wt*Ct-X.y;let ot=tt*tt+ht*ht;if(ot<=2)return new pt(tt,ht);rt=Math.sqrt(ot/2)}else{let J=!1;ft>Number.EPSILON?kt>Number.EPSILON&&(J=!0):ft<-Number.EPSILON?kt<-Number.EPSILON&&(J=!0):Math.sign(Wt)===Math.sign(C)&&(J=!0),J?(tt=-Wt,ht=ft,rt=Math.sqrt(M)):(tt=ft,ht=Wt,rt=Math.sqrt(M/2))}return new pt(tt/rt,ht/rt)}let st=[];for(let X=0,W=z.length,K=W-1,tt=X+1;X<W;X++,K++,tt++)K===W&&(K=0),tt===W&&(tt=0),st[X]=B(z[X],z[K],z[tt]);let mt=[],St,Ht=st.concat();for(let X=0,W=F;X<W;X++){let K=L[X];St=[];for(let tt=0,ht=K.length,rt=ht-1,ft=tt+1;tt<ht;tt++,rt++,ft++)rt===ht&&(rt=0),ft===ht&&(ft=0),St[tt]=B(K[tt],K[rt],K[ft]);mt.push(St),Ht=Ht.concat(St)}let zt;if(m===0)zt=$i.triangulateShape(z,L);else{let X=[],W=[];for(let K=0;K<m;K++){let tt=K/m,ht=d*Math.cos(tt*Math.PI/2),rt=x*Math.sin(tt*Math.PI/2)+g;for(let ft=0,Wt=z.length;ft<Wt;ft++){let kt=N(z[ft],st[ft],rt);Mt(kt.x,kt.y,-ht),tt===0&&X.push(kt)}for(let ft=0,Wt=F;ft<Wt;ft++){let kt=L[ft];St=mt[ft];let C=[];for(let M=0,G=kt.length;M<G;M++){let J=N(kt[M],St[M],rt);Mt(J.x,J.y,-ht),tt===0&&C.push(J)}tt===0&&W.push(C)}}zt=$i.triangulateShape(X,W)}let Zt=zt.length,$t=x+g;for(let X=0;X<q;X++){let W=f?N(S[X],Ht[X],$t):S[X];_?(P.copy(E.normals[0]).multiplyScalar(W.x),A.copy(E.binormals[0]).multiplyScalar(W.y),D.copy(y[0]).add(P).add(A),Mt(D.x,D.y,D.z)):Mt(W.x,W.y,0)}for(let X=1;X<=u;X++)for(let W=0;W<q;W++){let K=f?N(S[W],Ht[W],$t):S[W];_?(P.copy(E.normals[X]).multiplyScalar(K.x),A.copy(E.binormals[X]).multiplyScalar(K.y),D.copy(y[X]).add(P).add(A),Mt(D.x,D.y,D.z)):Mt(K.x,K.y,h/u*X)}for(let X=m-1;X>=0;X--){let W=X/m,K=d*Math.cos(W*Math.PI/2),tt=x*Math.sin(W*Math.PI/2)+g;for(let ht=0,rt=z.length;ht<rt;ht++){let ft=N(z[ht],st[ht],tt);Mt(ft.x,ft.y,h+K)}for(let ht=0,rt=L.length;ht<rt;ht++){let ft=L[ht];St=mt[ht];for(let Wt=0,kt=ft.length;Wt<kt;Wt++){let C=N(ft[Wt],St[Wt],tt);_?Mt(C.x,C.y+y[u-1].y,y[u-1].x+K):Mt(C.x,C.y,h+K)}}}j(),nt();function j(){let X=s.length/3;if(f){let W=0,K=q*W;for(let tt=0;tt<Zt;tt++){let ht=zt[tt];wt(ht[2]+K,ht[1]+K,ht[0]+K)}W=u+m*2,K=q*W;for(let tt=0;tt<Zt;tt++){let ht=zt[tt];wt(ht[0]+K,ht[1]+K,ht[2]+K)}}else{for(let W=0;W<Zt;W++){let K=zt[W];wt(K[2],K[1],K[0])}for(let W=0;W<Zt;W++){let K=zt[W];wt(K[0]+q*u,K[1]+q*u,K[2]+q*u)}}i.addGroup(X,s.length/3-X,0)}function nt(){let X=s.length/3,W=0;yt(z,W),W+=z.length;for(let K=0,tt=L.length;K<tt;K++){let ht=L[K];yt(ht,W),W+=ht.length}i.addGroup(X,s.length/3-X,1)}function yt(X,W){let K=X.length;for(;--K>=0;){let tt=K,ht=K-1;ht<0&&(ht=X.length-1);for(let rt=0,ft=u+m*2;rt<ft;rt++){let Wt=q*rt,kt=q*(rt+1),C=W+tt+Wt,M=W+ht+Wt,G=W+ht+kt,J=W+tt+kt;Gt(C,M,G,J)}}}function Mt(X,W,K){l.push(X),l.push(W),l.push(K)}function wt(X,W,K){ce(X),ce(W),ce(K);let tt=s.length/3,ht=v.generateTopUV(i,s,tt-3,tt-2,tt-1);w(ht[0]),w(ht[1]),w(ht[2])}function Gt(X,W,K,tt){ce(X),ce(W),ce(tt),ce(W),ce(K),ce(tt);let ht=s.length/3,rt=v.generateSideWallUV(i,s,ht-6,ht-3,ht-2,ht-1);w(rt[0]),w(rt[1]),w(rt[3]),w(rt[1]),w(rt[2]),w(rt[3])}function ce(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function w(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return sm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yc[s.type]().fromJSON(s)),new n(i,t.options)}},im={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[s*3],d=t[s*3+1],x=t[s*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new pt(o,1-l),new pt(c,1-h),new pt(f,1-x),new pt(g,1-p)]:[new pt(a,1-l),new pt(u,1-h),new pt(d,1-x),new pt(m,1-p)]}};function sm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ri=class n extends Ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],x=[],g=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let y=0;y<c;y++){let _=y*h-r;x.push(_,-v,0),g.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,_=v+c*(p+1),E=v+1+c*(p+1),A=v+1+c*p;d.push(y,_,A),d.push(_,E,A)}this.setIndex(d),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(g,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var is=class n extends Ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new U,f=new U,d=[],x=[],g=[],m=[];for(let p=0;p<=i;p++){let v=[],y=p/i,_=0;p===0&&o===0?_=.5/e:p===i&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let A=E/e;h.x=-t*Math.cos(s+A*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+A*r)*Math.sin(o+y*a),x.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),m.push(A+_,1-y),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let y=u[p][v+1],_=u[p][v],E=u[p+1][v],A=u[p+1][v+1];(p!==0||o>0)&&d.push(y,_,A),(p!==i-1||l<Math.PI)&&d.push(_,E,A)}this.setIndex(d),this.setAttribute("position",new me(x,3)),this.setAttribute("normal",new me(g,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mo=class n extends Ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new U,h=new U,f=new U;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){let g=x/s*r,m=d/i*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(g),h.y=(t+e*Math.cos(m))*Math.sin(g),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(x/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){let g=(s+1)*d+x-1,m=(s+1)*(d-1)+x-1,p=(s+1)*(d-1)+x,v=(s+1)*d+x;o.push(g,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ss=class extends si{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ta=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wa=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function rm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var rs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ea=class extends rs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:r=t,a=2*e-i;break;case Gc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:o=t,l=2*i-e;break;case Gc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),g=x*x,m=g*x,p=-f*m+2*f*g-f*x,v=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*x+1,y=(-1-d)*m+(1.5+d)*g+.5*x,_=d*m-d*g;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+v*o[c+E]+y*o[l+E]+_*o[h+E];return r}},Aa=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Ca=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sa(e,this.TimeBufferType),this.values=sa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:sa(t.times,Array),values:sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ea(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case ca:e=this.InterpolantFactoryMethodLinear;break;case ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return ca;case this.InterpolantFactoryMethodSmooth:return ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&rm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let x=0;x!==i;++x){let g=e[h+x];if(g!==e[f+x]||g!==e[d+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=ca;var Ei=class extends pn{constructor(t,e,i){super(t,e,i)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=zr;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends pn{constructor(t,e,i,s){super(t,e,i,s)}};Ra.prototype.ValueTypeName="color";var Ia=class extends pn{constructor(t,e,i,s){super(t,e,i,s)}};Ia.prototype.ValueTypeName="number";var Pa=class extends rs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Cn.slerpFlat(r,0,o,c-a,o,c,l);return r}},go=class extends pn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Pa(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends pn{constructor(t,e,i){super(t,e,i)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=zr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends pn{constructor(t,e,i,s){super(t,e,i,s)}};La.prototype.ValueTypeName="vector";var Da=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],x=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qf=new Da,Ua=class{constructor(t){this.manager=t!==void 0?t:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},os=class extends er{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zc=new le,Yu=new U,Zu=new U,Na=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yu),Zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zu),e.updateMatrixWorld(),zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ju=new le,Nr=new U,kc=new U,Kc=class extends Na{constructor(){super(new Ue(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new oe(2,1,1,1),new oe(0,1,1,1),new oe(3,1,1,1),new oe(1,1,1,1),new oe(3,0,1,1),new oe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Nr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Nr),kc.copy(i.position),kc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(kc),i.updateMatrixWorld(),s.makeTranslation(-Nr.x,-Nr.y,-Nr.z),Ju.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ju,i.coordinateSystem,i.reversedDepth)}},xo=class extends er{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},as=class extends Zr{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jc=class extends Na{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ci=class extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new jc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fa=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var _h="\\[\\]\\.:\\/",om=new RegExp("["+_h+"]","g"),vh="[^"+_h+"]",am="[^"+_h.replace("\\.","")+"]",lm=/((?:WC+[\/:])*)/.source.replace("WC",vh),cm=/(WCOD+)?/.source.replace("WCOD",am),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),fm=new RegExp("^"+lm+cm+hm+um+"$"),dm=["material","materials","bones","map"],Qc=class{constructor(t,e,i){let s=i||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(om,"")}static parseTrackName(t){let e=fm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Qc;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Av=new Float32Array(1);function yh(n,t,e,i){let s=pm(i);switch(e){case ch:return n*t;case Ka:return n*t/s.components*s.byteLength;case ja:return n*t/s.components*s.byteLength;case uh:return n*t*2/s.components*s.byteLength;case Qa:return n*t*2/s.components*s.byteLength;case hh:return n*t*3/s.components*s.byteLength;case yn:return n*t*4/s.components*s.byteLength;case tl:return n*t*4/s.components*s.byteLength;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bo:case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(n,16)*Math.max(t,8)/4;case el:case il:return Math.max(n,8)*Math.max(t,8)/2;case rl:case ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Sl:case bl:case Tl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case wl:case El:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Al:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pm(n){switch(n){case Pn:case rh:return{byteLength:1,components:1};case nr:case oh:case ir:return{byteLength:2,components:1};case Ja:case $a:return{byteLength:2,components:4};case Ii:case Za:case Ln:return{byteLength:4,components:1};case ah:case lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function gd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function gm(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],g=h[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let g=h[d];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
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
#endif`,Tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Im=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Vm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hm=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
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
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l0=`uniform bool receiveShadow;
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
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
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
#endif`,m0=`struct PhysicalMaterial {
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
}`,g0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E0=`#if defined( USE_POINTS_UV )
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
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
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
#endif`,D0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,Tg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Ug=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,zg=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Vg=`#define STANDARD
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
}`,Hg=`#define TOON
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
}`,Gg=`#define TOON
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
}`,Wg=`uniform float size;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 color;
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
}`,Zg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:xm,alphahash_pars_fragment:_m,alphamap_fragment:vm,alphamap_pars_fragment:ym,alphatest_fragment:Mm,alphatest_pars_fragment:Sm,aomap_fragment:bm,aomap_pars_fragment:Tm,batching_pars_vertex:wm,batching_vertex:Em,begin_vertex:Am,beginnormal_vertex:Cm,bsdfs:Rm,iridescence_fragment:Im,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Nm,color_fragment:Fm,color_pars_fragment:Om,color_pars_vertex:Bm,color_vertex:zm,common:km,cube_uv_reflection_fragment:Vm,defaultnormal_vertex:Hm,displacementmap_pars_vertex:Gm,displacementmap_vertex:Wm,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:Zm,envmap_fragment:Jm,envmap_common_pars_fragment:$m,envmap_pars_fragment:Km,envmap_pars_vertex:jm,envmap_physical_pars_fragment:c0,envmap_vertex:Qm,fog_vertex:t0,fog_pars_vertex:e0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:a0,lights_pars_begin:l0,lights_toon_fragment:h0,lights_toon_pars_fragment:u0,lights_phong_fragment:f0,lights_phong_pars_fragment:d0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:x0,lights_fragment_end:_0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:S0,map_fragment:b0,map_pars_fragment:T0,map_particle_fragment:w0,map_particle_pars_fragment:E0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:C0,morphinstance_vertex:R0,morphcolor_vertex:I0,morphnormal_vertex:P0,morphtarget_pars_vertex:L0,morphtarget_vertex:D0,normal_fragment_begin:U0,normal_fragment_maps:N0,normal_pars_fragment:F0,normal_pars_vertex:O0,normal_vertex:B0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:H0,iridescence_pars_fragment:G0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:Z0,dithering_pars_fragment:J0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:j0,shadowmap_pars_vertex:Q0,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:lg,tonemapping_pars_fragment:cg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:fg,uv_pars_vertex:dg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:xg,backgroundCube_vert:_g,backgroundCube_frag:vg,cube_vert:yg,cube_frag:Mg,depth_vert:Sg,depth_frag:bg,distanceRGBA_vert:Tg,distanceRGBA_frag:wg,equirect_vert:Eg,equirect_frag:Ag,linedashed_vert:Cg,linedashed_frag:Rg,meshbasic_vert:Ig,meshbasic_frag:Pg,meshlambert_vert:Lg,meshlambert_frag:Dg,meshmatcap_vert:Ug,meshmatcap_frag:Ng,meshnormal_vert:Fg,meshnormal_frag:Og,meshphong_vert:Bg,meshphong_frag:zg,meshphysical_vert:kg,meshphysical_frag:Vg,meshtoon_vert:Hg,meshtoon_frag:Gg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:Zg,sprite_frag:Jg},gt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Wn={basic:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:He([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:He([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:He([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:He([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:He([gt.points,gt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:He([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:He([gt.common,gt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:He([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:He([gt.sprite,gt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:He([gt.common,gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:He([gt.lights,gt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Wn.physical={uniforms:He([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var Rl={r:0,b:0,g:0},us=new un,$g=new le;function Kg(n,t,e,i,s,r,o){let a=new Bt(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function x(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function g(y){let _=!1,E=x(y);E===null?p(a,l):E&&E.isColor&&(p(E,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,_){let E=x(_);E&&(E.isCubeTexture||E.mapping===vo)?(u===void 0&&(u=new Ie(new In(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:hs(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),us.copy(_.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(us)),u.material.toneMapped=ne.getTransfer(E.colorSpace)!==ae,(h!==E||f!==E.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ie(new ri(2,2),new fn({name:"BackgroundMaterial",uniforms:hs(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ne.getTransfer(E.colorSpace)!==ae,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Rl,gh(n)),i.buffers.color.setClear(Rl.r,Rl.g,Rl.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:g,addToRenderList:m,dispose:v}}function jg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,L,V,I,F){let z=!1,N=h(I,V,L);r!==N&&(r=N,c(r.object)),z=d(S,I,V,F),z&&x(S,I,V,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(S,L,V,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,L,V){let I=V.wireframe===!0,F=i[S.id];F===void 0&&(F={},i[S.id]=F);let z=F[L.id];z===void 0&&(z={},F[L.id]=z);let N=z[I];return N===void 0&&(N=f(l()),z[I]=N),N}function f(S){let L=[],V=[],I=[];for(let F=0;F<e;F++)L[F]=0,V[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:I,object:S,attributes:{},index:null}}function d(S,L,V,I){let F=r.attributes,z=L.attributes,N=0,q=V.getAttributes();for(let B in q)if(q[B].location>=0){let mt=F[B],St=z[B];if(St===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(St=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(St=S.instanceColor)),mt===void 0||mt.attribute!==St||St&&mt.data!==St.data)return!0;N++}return r.attributesNum!==N||r.index!==I}function x(S,L,V,I){let F={},z=L.attributes,N=0,q=V.getAttributes();for(let B in q)if(q[B].location>=0){let mt=z[B];mt===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(mt=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(mt=S.instanceColor));let St={};St.attribute=mt,mt&&mt.data&&(St.data=mt.data),F[B]=St,N++}r.attributes=F,r.attributesNum=N,r.index=I}function g(){let S=r.newAttributes;for(let L=0,V=S.length;L<V;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){let V=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;V[S]=1,I[S]===0&&(n.enableVertexAttribArray(S),I[S]=1),F[S]!==L&&(n.vertexAttribDivisor(S,L),F[S]=L)}function v(){let S=r.newAttributes,L=r.enabledAttributes;for(let V=0,I=L.length;V<I;V++)L[V]!==S[V]&&(n.disableVertexAttribArray(V),L[V]=0)}function y(S,L,V,I,F,z,N){N===!0?n.vertexAttribIPointer(S,L,V,F,z):n.vertexAttribPointer(S,L,V,I,F,z)}function _(S,L,V,I){g();let F=I.attributes,z=V.getAttributes(),N=L.defaultAttributeValues;for(let q in z){let B=z[q];if(B.location>=0){let st=F[q];if(st===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(st=S.instanceColor)),st!==void 0){let mt=st.normalized,St=st.itemSize,Ht=t.get(st);if(Ht===void 0)continue;let zt=Ht.buffer,Zt=Ht.type,$t=Ht.bytesPerElement,j=Zt===n.INT||Zt===n.UNSIGNED_INT||st.gpuType===Za;if(st.isInterleavedBufferAttribute){let nt=st.data,yt=nt.stride,Mt=st.offset;if(nt.isInstancedInterleavedBuffer){for(let wt=0;wt<B.locationSize;wt++)p(B.location+wt,nt.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let wt=0;wt<B.locationSize;wt++)m(B.location+wt);n.bindBuffer(n.ARRAY_BUFFER,zt);for(let wt=0;wt<B.locationSize;wt++)y(B.location+wt,St/B.locationSize,Zt,mt,yt*$t,(Mt+St/B.locationSize*wt)*$t,j)}else{if(st.isInstancedBufferAttribute){for(let nt=0;nt<B.locationSize;nt++)p(B.location+nt,st.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let nt=0;nt<B.locationSize;nt++)m(B.location+nt);n.bindBuffer(n.ARRAY_BUFFER,zt);for(let nt=0;nt<B.locationSize;nt++)y(B.location+nt,St/B.locationSize,Zt,mt,St*$t,St/B.locationSize*nt*$t,j)}}else if(N!==void 0){let mt=N[q];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(B.location,mt);break;case 3:n.vertexAttrib3fv(B.location,mt);break;case 4:n.vertexAttrib4fv(B.location,mt);break;default:n.vertexAttrib1fv(B.location,mt)}}}}v()}function E(){D();for(let S in i){let L=i[S];for(let V in L){let I=L[V];for(let F in I)u(I[F].object),delete I[F];delete L[V]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let V in L){let I=L[V];for(let F in I)u(I[F].object),delete I[F];delete L[V]}delete i[S.id]}function P(S){for(let L in i){let V=i[L];if(V[S.id]===void 0)continue;let I=V[S.id];for(let F in I)u(I[F].object),delete I[F];delete V[S.id]}}function D(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Qg(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];e.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let x=0;for(let g=0;g<h;g++)x+=u[g]*f[g];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function tx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==yn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let D=P===ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Pn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ln&&!D)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:E,maxSamples:A}}function ex(n){let t=this,e=null,i=0,s=!1,r=!1,o=new zn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=n.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let v=r?0:i,y=v*4,_=p.clippingState||null;l.value=_,_=u(x,f,y,d);for(let E=0;E!==y;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,x){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=d+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==g;++y,_+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function nx(n){let t=new WeakMap;function e(o,a){return a===Xa?o.mapping=ls:a===qa&&(o.mapping=cs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xa||a===qa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ma(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var lr=4,Yf=[.125,.215,.35,.446,.526,.582],ps=20,Mh=new as,Zf=new Bt,Sh=null,bh=0,Th=0,wh=!1,ds=(1+Math.sqrt(5))/2,ar=1/ds,Jf=[new U(-ds,ar,0),new U(ds,ar,0),new U(-ar,0,ds),new U(ar,0,ds),new U(0,ds,-ar),new U(0,ds,ar),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],ix=new U,Ll=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=ix}=r;Sh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sh,bh,Th),this._renderer.xr.enabled=wh,t.scissorTest=!1,Il(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:An,minFilter:An,generateMipmaps:!1,type:ir,format:yn,colorSpace:Qi,depthBuffer:!1},s=$f(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$f(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sx(r)),this._blurMaterial=rx(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,Mh)}_sceneToCubeUV(t,e,i,s,r){let l=new Ue(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Zf),h.toneMapping=ai,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let g=new Rn({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),m=new Ie(new In,g),p=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,p=!0):(g.color.copy(Zf),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let E=this._cubeSize;Il(s,_*E,y>2?E:0,E,E),h.setRenderTarget(s),p&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ls||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Il(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Mh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jf[(s-r-1)%Jf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ie(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ps-1),g=r/x,m=isFinite(r)?1+Math.floor(u*g):ps;m>ps&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ps}`);let p=[],v=0;for(let P=0;P<ps;++P){let D=P/g,b=Math.exp(-D*D/2);p.push(b),P===0?v+=b:P<m&&(v+=2*b)}for(let P=0;P<p.length;P++)p[P]=p[P]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=x,f.mipInt.value=y-i;let _=this._sizeLods[s],E=3*_*(s>y-lr?s-y+lr:0),A=4*(this._cubeSize-_);Il(e,E,A,3*_,2*_),l.setRenderTarget(e),l.render(h,Mh)}};function sx(n){let t=[],e=[],i=[],s=n,r=n-lr+1+Yf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-lr?l=Yf[o-n+lr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,g=3,m=2,p=1,v=new Float32Array(g*x*d),y=new Float32Array(m*x*d),_=new Float32Array(p*x*d);for(let A=0;A<d;A++){let P=A%3*2/3-1,D=A>2?0:-1,b=[P,D,0,P+2/3,D,0,P+2/3,D+1,0,P,D,0,P+2/3,D+1,0,P,D+1,0];v.set(b,g*x*A),y.set(f,m*x*A);let S=[A,A,A,A,A,A];_.set(S,p*x*A)}let E=new Ve;E.setAttribute("position",new ke(v,g)),E.setAttribute("uv",new ke(y,m)),E.setAttribute("faceIndex",new ke(_,p)),t.push(E),s>lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function $f(n,t,e){let i=new kn(n,t,e);return i.texture.mapping=vo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Il(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function rx(n,t,e){let i=new Float32Array(ps),s=new U(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:ps,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Kf(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nh(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function jf(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Nh(){return`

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
	`}function ox(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Xa||l===qa,u=l===ls||l===cs;if(c||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Ll(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Ll(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function ax(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ys("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function lx(n,t,e,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,x=h.attributes.position,g=0;if(d!==null){let v=d.array;g=d.version;for(let y=0,_=v.length;y<_;y+=3){let E=v[y+0],A=v[y+1],P=v[y+2];f.push(E,A,A,P,P,E)}}else if(x!==void 0){let v=x.array;g=x.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let E=y+0,A=y+1,P=y+2;f.push(E,A,A,P,P,E)}}else return;let m=new(mh(f)?Yr:qr)(f,1);m.version=g;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function cx(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,f*o,x),e.update(d,i,x))}function u(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];e.update(m,i,1)}function h(f,d,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,g,0,x);let p=0;for(let v=0;v<x;v++)p+=d[v]*g[v];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function hx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ux(n,t,e){let i=new WeakMap,s=new oe;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let b=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let _=a.attributes.position.count*y,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*E*4*h),P=new Gr(A,_,E,h);P.type=Ln,P.needsUpdate=!0;let D=y*4;for(let S=0;S<h;S++){let L=m[S],V=p[S],I=v[S],F=_*E*4*S;for(let z=0;z<L.count;z++){let N=z*D;d===!0&&(s.fromBufferAttribute(L,z),A[F+N+0]=s.x,A[F+N+1]=s.y,A[F+N+2]=s.z,A[F+N+3]=0),x===!0&&(s.fromBufferAttribute(V,z),A[F+N+4]=s.x,A[F+N+5]=s.y,A[F+N+6]=s.z,A[F+N+7]=0),g===!0&&(s.fromBufferAttribute(I,z),A[F+N+8]=s.x,A[F+N+9]=s.y,A[F+N+10]=s.z,A[F+N+11]=I.itemSize===4?s.w:1)}}f={count:h,texture:P,size:new pt(_,E)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function fx(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var xd=new Ze,Qf=new eo(1,1),_d=new Gr,vd=new da,yd=new Jr,td=[],ed=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function hr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function we(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ee(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ul(n,t){let e=ed[t];e===void 0&&(e=new Int32Array(t),ed[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function dx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2fv(this.addr,t),Ee(e,t)}}function mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;n.uniform3fv(this.addr,t),Ee(e,t)}}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4fv(this.addr,t),Ee(e,t)}}function xx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,i))return;sd.set(i),n.uniformMatrix2fv(this.addr,!1,sd),Ee(e,i)}}function _x(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,i))return;id.set(i),n.uniformMatrix3fv(this.addr,!1,id),Ee(e,i)}}function vx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,i))return;nd.set(i),n.uniformMatrix4fv(this.addr,!1,nd),Ee(e,i)}}function yx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2iv(this.addr,t),Ee(e,t)}}function Sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3iv(this.addr,t),Ee(e,t)}}function bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4iv(this.addr,t),Ee(e,t)}}function Tx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;n.uniform2uiv(this.addr,t),Ee(e,t)}}function Ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;n.uniform3uiv(this.addr,t),Ee(e,t)}}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;n.uniform4uiv(this.addr,t),Ee(e,t)}}function Cx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Qf.compareFunction=dh,r=Qf):r=xd,e.setTexture2D(t||r,s)}function Rx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||vd,s)}function Ix(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||yd,s)}function Px(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_d,s)}function Lx(n){switch(n){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return _x;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return Sx;case 35669:case 35673:return bx;case 5125:return Tx;case 36294:return wx;case 36295:return Ex;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Px}}function Dx(n,t){n.uniform1fv(this.addr,t)}function Ux(n,t){let e=hr(t,this.size,2);n.uniform2fv(this.addr,e)}function Nx(n,t){let e=hr(t,this.size,3);n.uniform3fv(this.addr,e)}function Fx(n,t){let e=hr(t,this.size,4);n.uniform4fv(this.addr,e)}function Ox(n,t){let e=hr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Bx(n,t){let e=hr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function zx(n,t){let e=hr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function kx(n,t){n.uniform1iv(this.addr,t)}function Vx(n,t){n.uniform2iv(this.addr,t)}function Hx(n,t){n.uniform3iv(this.addr,t)}function Gx(n,t){n.uniform4iv(this.addr,t)}function Wx(n,t){n.uniform1uiv(this.addr,t)}function Xx(n,t){n.uniform2uiv(this.addr,t)}function qx(n,t){n.uniform3uiv(this.addr,t)}function Yx(n,t){n.uniform4uiv(this.addr,t)}function Zx(n,t,e){let i=this.cache,s=t.length,r=Ul(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xd,r[o])}function Jx(n,t,e){let i=this.cache,s=t.length,r=Ul(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vd,r[o])}function $x(n,t,e){let i=this.cache,s=t.length,r=Ul(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||yd,r[o])}function Kx(n,t,e){let i=this.cache,s=t.length,r=Ul(e,s);we(i,r)||(n.uniform1iv(this.addr,r),Ee(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_d,r[o])}function jx(n){switch(n){case 5126:return Dx;case 35664:return Ux;case 35665:return Nx;case 35666:return Fx;case 35674:return Ox;case 35675:return Bx;case 35676:return zx;case 5124:case 35670:return kx;case 35667:case 35671:return Vx;case 35668:case 35672:return Hx;case 35669:case 35673:return Gx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return Jx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Kx}}var Ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Lx(e.type)}},Ch=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jx(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function rd(n,t){n.seq.push(t),n.map[t.id]=t}function Qx(n,t,e){let i=n.name,s=i.length;for(Eh.lastIndex=0;;){let r=Eh.exec(i),o=Eh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rd(e,c===void 0?new Ah(a,n,t):new Ch(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Rh(a),rd(e,h)),e=h}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Qx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function od(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var t_=37297,e_=0;function n_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ad=new Yt;function i_(n){ne._getMatrix(ad,ne.workingColorSpace,n);let t=`mat3( ${ad.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case kr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ld(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+n_(n.getShaderSource(t),a)}else return r}function s_(n,t){let e=i_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function r_(n,t){let e;switch(t){case yf:e="Linear";break;case Mf:e="Reinhard";break;case Sf:e="Cineon";break;case bf:e="ACESFilmic";break;case wf:e="AgX";break;case Ef:e="Neutral";break;case Tf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new U;function o_(){ne.getLuminanceCoefficients(Pl);let n=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wo).join(`
`)}function l_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function c_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function wo(n){return n!==""}function cd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(n){return n.replace(h_,f_)}var u_=new Map;function f_(n,t){let e=Kt[t];if(e===void 0){let i=u_.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ih(e)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(n){return n.replace(d_,p_)}function p_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function m_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===ju?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function g_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case vo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function __(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wa:t="ENVMAP_BLENDING_MULTIPLY";break;case _f:t="ENVMAP_BLENDING_MIX";break;case vf:t="ENVMAP_BLENDING_ADD";break}return t}function v_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function y_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=m_(e),c=g_(e),u=x_(e),h=__(e),f=v_(e),d=a_(e),x=l_(r),g=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(wo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(wo).join(`
`),p.length>0&&(p+=`
`)):(m=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wo).join(`
`),p=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Kt.tonemapping_pars_fragment:"",e.toneMapping!==ai?r_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),o_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wo).join(`
`)),o=Ih(o),o=cd(o,e),o=hd(o,e),a=Ih(a),a=cd(a,e),a=hd(a,e),o=ud(o),a=ud(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,E=od(s,s.VERTEX_SHADER,y),A=od(s,s.FRAGMENT_SHADER,_);s.attachShader(g,E),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(L){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(E)||"",F=s.getShaderInfoLog(A)||"",z=V.trim(),N=I.trim(),q=F.trim(),B=!0,st=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,E,A);else{let mt=ld(s,E,"vertex"),St=ld(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+mt+`
`+St)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(N===""||q==="")&&(st=!1);st&&(L.diagnostics={runnable:B,programLog:z,vertexShader:{log:N,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(E),s.deleteShader(A),D=new cr(s,g),b=c_(s,g)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,t_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=A,this}var M_=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Lh(t),e.set(t,i)),i}},Lh=class{constructor(t){this.id=M_++,this.code=t,this.usedTimes=0}};function S_(n,t,e,i,s,r,o){let a=new Xr,l=new Ph,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,L,V,I){let F=V.fog,z=I.geometry,N=b.isMeshStandardMaterial?V.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),B=q&&q.mapping===vo?q.image.height:null,st=x[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let mt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,St=mt!==void 0?mt.length:0,Ht=0;z.morphAttributes.position!==void 0&&(Ht=1),z.morphAttributes.normal!==void 0&&(Ht=2),z.morphAttributes.color!==void 0&&(Ht=3);let zt,Zt,$t,j;if(st){let se=Wn[st];zt=se.vertexShader,Zt=se.fragmentShader}else zt=b.vertexShader,Zt=b.fragmentShader,l.update(b),$t=l.getVertexShaderID(b),j=l.getFragmentShaderID(b);let nt=n.getRenderTarget(),yt=n.state.buffers.depth.getReversed(),Mt=I.isInstancedMesh===!0,wt=I.isBatchedMesh===!0,Gt=!!b.map,ce=!!b.matcap,w=!!q,X=!!b.aoMap,W=!!b.lightMap,K=!!b.bumpMap,tt=!!b.normalMap,ht=!!b.displacementMap,rt=!!b.emissiveMap,ft=!!b.metalnessMap,Wt=!!b.roughnessMap,kt=b.anisotropy>0,C=b.clearcoat>0,M=b.dispersion>0,G=b.iridescence>0,J=b.sheen>0,it=b.transmission>0,Q=kt&&!!b.anisotropyMap,It=C&&!!b.clearcoatMap,ut=C&&!!b.clearcoatNormalMap,At=C&&!!b.clearcoatRoughnessMap,Ct=G&&!!b.iridescenceMap,ot=G&&!!b.iridescenceThicknessMap,vt=J&&!!b.sheenColorMap,Ft=J&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,xt=!!b.specularColorMap,Jt=!!b.specularIntensityMap,O=it&&!!b.transmissionMap,ct=it&&!!b.thicknessMap,dt=!!b.gradientMap,Tt=!!b.alphaMap,at=b.alphaTest>0,et=!!b.alphaHash,Rt=!!b.extensions,Xt=ai;b.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Xt=n.toneMapping);let fe={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:zt,fragmentShader:Zt,defines:b.defines,customVertexShaderID:$t,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:wt,batchingColor:wt&&I._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&I.instanceColor!==null,instancingMorph:Mt&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Qi,alphaToCoverage:!!b.alphaToCoverage,map:Gt,matcap:ce,envMap:w,envMapMode:w&&q.mapping,envMapCubeUVHeight:B,aoMap:X,lightMap:W,bumpMap:K,normalMap:tt,displacementMap:f&&ht,emissiveMap:rt,normalMapObjectSpace:tt&&b.normalMapType===If,normalMapTangentSpace:tt&&b.normalMapType===fh,metalnessMap:ft,roughnessMap:Wt,anisotropy:kt,anisotropyMap:Q,clearcoat:C,clearcoatMap:It,clearcoatNormalMap:ut,clearcoatRoughnessMap:At,dispersion:M,iridescence:G,iridescenceMap:Ct,iridescenceThicknessMap:ot,sheen:J,sheenColorMap:vt,sheenRoughnessMap:Ft,specularMap:Pt,specularColorMap:xt,specularIntensityMap:Jt,transmission:it,transmissionMap:O,thicknessMap:ct,gradientMap:dt,opaque:b.transparent===!1&&b.blending===ei&&b.alphaToCoverage===!1,alphaMap:Tt,alphaTest:at,alphaHash:et,combine:b.combine,mapUv:Gt&&g(b.map.channel),aoMapUv:X&&g(b.aoMap.channel),lightMapUv:W&&g(b.lightMap.channel),bumpMapUv:K&&g(b.bumpMap.channel),normalMapUv:tt&&g(b.normalMap.channel),displacementMapUv:ht&&g(b.displacementMap.channel),emissiveMapUv:rt&&g(b.emissiveMap.channel),metalnessMapUv:ft&&g(b.metalnessMap.channel),roughnessMapUv:Wt&&g(b.roughnessMap.channel),anisotropyMapUv:Q&&g(b.anisotropyMap.channel),clearcoatMapUv:It&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:ut&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&g(b.sheenRoughnessMap.channel),specularMapUv:Pt&&g(b.specularMap.channel),specularColorMapUv:xt&&g(b.specularColorMap.channel),specularIntensityMapUv:Jt&&g(b.specularIntensityMap.channel),transmissionMapUv:O&&g(b.transmissionMap.channel),thicknessMapUv:ct&&g(b.thicknessMap.channel),alphaMapUv:Tt&&g(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(tt||kt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(Gt||Tt),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:yt,skinning:I.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Ht,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Gt&&b.map.isVideoTexture===!0&&ne.getTransfer(b.map.colorSpace)===ae,decodeVideoTextureEmissive:rt&&b.emissiveMap.isVideoTexture===!0&&ne.getTransfer(b.emissiveMap.colorSpace)===ae,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gn,flipSided:b.side===Fe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Rt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&b.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(v(S,b),y(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function y(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){let S=x[b.type],L;if(S){let V=Wn[S];L=Vf.clone(V.uniforms)}else L=b.uniforms;return L}function E(b,S){let L;for(let V=0,I=u.length;V<I;V++){let F=u[V];if(F.cacheKey===S){L=F,++L.usedTimes;break}}return L===void 0&&(L=new y_(n,S,b,r),u.push(L)),L}function A(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function P(b){l.remove(b)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:A,releaseShaderCache:P,programs:u,dispose:D}}function b_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function T_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function dd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function pd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,d,x,g,m){let p=n[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},n[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=g,p.group=m),t++,p}function a(h,f,d,x,g,m){let p=o(h,f,d,x,g,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,x,g,m){let p=o(h,f,d,x,g,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||T_),i.length>1&&i.sort(f||dd),s.length>1&&s.sort(f||dd)}function u(){for(let h=t,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function w_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new pd,n.set(i,[o])):s>=r.length?(o=new pd,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function E_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Bt};break;case"SpotLight":e={position:new U,direction:new U,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function A_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var C_=0;function R_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function I_(n){let t=new E_,e=A_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new le,o=new le;function a(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,x=0,g=0,m=0,p=0,v=0,y=0,_=0,E=0,A=0,P=0;c.sort(R_);for(let b=0,S=c.length;b<S;b++){let L=c[b],V=L.color,I=L.intensity,F=L.distance,z=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=V.r*I,h+=V.g*I,f+=V.b*I;else if(L.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(L.sh.coefficients[N],I);P++}else if(L.isDirectionalLight){let N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,B=e.get(L);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=z,i.directionalShadowMatrix[d]=L.shadow.matrix,v++}i.directional[d]=N,d++}else if(L.isSpotLight){let N=t.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(V).multiplyScalar(I),N.distance=F,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,i.spot[g]=N;let q=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,q.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[g]=q.matrix,L.castShadow){let B=e.get(L);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=z,_++}g++}else if(L.isRectAreaLight){let N=t.get(L);N.color.copy(V).multiplyScalar(I),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=N,m++}else if(L.isPointLight){let N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){let q=L.shadow,B=e.get(L);B.shadowIntensity=q.intensity,B.shadowBias=q.bias,B.shadowNormalBias=q.normalBias,B.shadowRadius=q.radius,B.shadowMapSize=q.mapSize,B.shadowCameraNear=q.camera.near,B.shadowCameraFar=q.camera.far,i.pointShadow[x]=B,i.pointShadowMap[x]=z,i.pointShadowMatrix[x]=L.shadow.matrix,y++}i.point[x]=N,x++}else if(L.isHemisphereLight){let N=t.get(L);N.skyColor.copy(L.color).multiplyScalar(I),N.groundColor.copy(L.groundColor).multiplyScalar(I),i.hemi[p]=N,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let D=i.hash;(D.directionalLength!==d||D.pointLength!==x||D.spotLength!==g||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==v||D.numPointShadows!==y||D.numSpotShadows!==_||D.numSpotMaps!==E||D.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+E-A,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,D.directionalLength=d,D.pointLength=x,D.spotLength=g,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=v,D.numPointShadows=y,D.numSpotShadows=_,D.numSpotMaps=E,D.numLightProbes=P,i.version=C_++)}function l(c,u){let h=0,f=0,d=0,x=0,g=0,m=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(y.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function md(n){let t=new I_(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function P_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new md(n),t.set(s,[a])):r>=o.length?(a=new md(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`;function U_(n,t,e){let i=new $s,s=new pt,r=new pt,o=new oe,a=new Ta({depthPacking:Rf}),l=new wa,c={},u=e.maxTextureSize,h={[ti]:Fe,[Fe]:ti,[Gn]:Gn},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:L_,fragmentShader:D_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new Ve;x.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ie(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eh;let p=this.type;this.render=function(A,P,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),V=n.state;V.setBlending(oi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let I=p!==Hn&&this.type===Hn,F=p===Hn&&this.type!==Hn;for(let z=0,N=A.length;z<N;z++){let q=A[z],B=q.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let st=B.getFrameExtents();if(s.multiply(st),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/st.x),s.x=r.x*st.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/st.y),s.y=r.y*st.y,B.mapSize.y=r.y)),B.map===null||I===!0||F===!0){let St=this.type!==Hn?{minFilter:Qe,magFilter:Qe}:{};B.map!==null&&B.map.dispose(),B.map=new kn(s.x,s.y,St),B.map.texture.name=q.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let mt=B.getViewportCount();for(let St=0;St<mt;St++){let Ht=B.getViewport(St);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),V.viewport(o),B.updateMatrices(q,St),i=B.getFrustum(),_(P,D,B.camera,q,this.type)}B.isPointLightShadow!==!0&&this.type===Hn&&v(B,D),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,S,L)};function v(A,P){let D=t.update(g);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new kn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,D,f,g,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,D,d,g,null)}function y(A,P,D,b){let S=null,L=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=D.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let V=S.uuid,I=P.uuid,F=c[V];F===void 0&&(F={},c[V]=F);let z=F[I];z===void 0&&(z=S.clone(),F[I]=z,P.addEventListener("dispose",E)),S=z}if(S.visible=P.visible,S.wireframe=P.wireframe,b===Hn?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:h[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let V=n.properties.get(S);V.light=D}return S}function _(A,P,D,b,S){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Hn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let I=t.update(A),F=A.material;if(Array.isArray(F)){let z=I.groups;for(let N=0,q=z.length;N<q;N++){let B=z[N],st=F[B.materialIndex];if(st&&st.visible){let mt=y(A,st,b,S);A.onBeforeShadow(n,A,P,D,I,mt,B),n.renderBufferDirect(D,null,I,mt,A,B),A.onAfterShadow(n,A,P,D,I,mt,B)}}}else if(F.visible){let z=y(A,F,b,S);A.onBeforeShadow(n,A,P,D,I,z,null),n.renderBufferDirect(D,null,I,z,A,null),A.onAfterShadow(n,A,P,D,I,z,null)}}let V=A.children;for(let I=0,F=V.length;I<F;I++)_(V[I],P,D,b,S)}function E(A){A.target.removeEventListener("dispose",E);for(let D in c){let b=c[D],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var N_={[Oa]:Ba,[za]:Ha,[ka]:Ga,[Ki]:Va,[Ba]:Oa,[Ha]:za,[Ga]:ka,[Va]:Ki};function F_(n,t){function e(){let O=!1,ct=new oe,dt=null,Tt=new oe(0,0,0,0);return{setMask:function(at){dt!==at&&!O&&(n.colorMask(at,at,at,at),dt=at)},setLocked:function(at){O=at},setClear:function(at,et,Rt,Xt,fe){fe===!0&&(at*=Xt,et*=Xt,Rt*=Xt),ct.set(at,et,Rt,Xt),Tt.equals(ct)===!1&&(n.clearColor(at,et,Rt,Xt),Tt.copy(ct))},reset:function(){O=!1,dt=null,Tt.set(-1,0,0,0)}}}function i(){let O=!1,ct=!1,dt=null,Tt=null,at=null;return{setReversed:function(et){if(ct!==et){let Rt=t.get("EXT_clip_control");et?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),ct=et;let Xt=at;at=null,this.setClear(Xt)}},getReversed:function(){return ct},setTest:function(et){et?nt(n.DEPTH_TEST):yt(n.DEPTH_TEST)},setMask:function(et){dt!==et&&!O&&(n.depthMask(et),dt=et)},setFunc:function(et){if(ct&&(et=N_[et]),Tt!==et){switch(et){case Oa:n.depthFunc(n.NEVER);break;case Ba:n.depthFunc(n.ALWAYS);break;case za:n.depthFunc(n.LESS);break;case Ki:n.depthFunc(n.LEQUAL);break;case ka:n.depthFunc(n.EQUAL);break;case Va:n.depthFunc(n.GEQUAL);break;case Ha:n.depthFunc(n.GREATER);break;case Ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=et}},setLocked:function(et){O=et},setClear:function(et){at!==et&&(ct&&(et=1-et),n.clearDepth(et),at=et)},reset:function(){O=!1,dt=null,Tt=null,at=null,ct=!1}}}function s(){let O=!1,ct=null,dt=null,Tt=null,at=null,et=null,Rt=null,Xt=null,fe=null;return{setTest:function(se){O||(se?nt(n.STENCIL_TEST):yt(n.STENCIL_TEST))},setMask:function(se){ct!==se&&!O&&(n.stencilMask(se),ct=se)},setFunc:function(se,qn,Fn){(dt!==se||Tt!==qn||at!==Fn)&&(n.stencilFunc(se,qn,Fn),dt=se,Tt=qn,at=Fn)},setOp:function(se,qn,Fn){(et!==se||Rt!==qn||Xt!==Fn)&&(n.stencilOp(se,qn,Fn),et=se,Rt=qn,Xt=Fn)},setLocked:function(se){O=se},setClear:function(se){fe!==se&&(n.clearStencil(se),fe=se)},reset:function(){O=!1,ct=null,dt=null,Tt=null,at=null,et=null,Rt=null,Xt=null,fe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],x=null,g=!1,m=null,p=null,v=null,y=null,_=null,E=null,A=null,P=new Bt(0,0,0),D=0,b=!1,S=null,L=null,V=null,I=null,F=null,z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=q>=2);let st=null,mt={},St=n.getParameter(n.SCISSOR_BOX),Ht=n.getParameter(n.VIEWPORT),zt=new oe().fromArray(St),Zt=new oe().fromArray(Ht);function $t(O,ct,dt,Tt){let at=new Uint8Array(4),et=n.createTexture();n.bindTexture(O,et),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Rt=0;Rt<dt;Rt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ct,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,at):n.texImage2D(ct+Rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,at);return et}let j={};j[n.TEXTURE_2D]=$t(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=$t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=$t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=$t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(n.DEPTH_TEST),o.setFunc(Ki),K(!1),tt(th),nt(n.CULL_FACE),X(oi);function nt(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function yt(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function Mt(O,ct){return h[O]!==ct?(n.bindFramebuffer(O,ct),h[O]=ct,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ct),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ct),!0):!1}function wt(O,ct){let dt=d,Tt=!1;if(O){dt=f.get(ct),dt===void 0&&(dt=[],f.set(ct,dt));let at=O.textures;if(dt.length!==at.length||dt[0]!==n.COLOR_ATTACHMENT0){for(let et=0,Rt=at.length;et<Rt;et++)dt[et]=n.COLOR_ATTACHMENT0+et;dt.length=at.length,Tt=!0}}else dt[0]!==n.BACK&&(dt[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(dt)}function Gt(O){return x!==O?(n.useProgram(O),x=O,!0):!1}let ce={[wi]:n.FUNC_ADD,[tf]:n.FUNC_SUBTRACT,[ef]:n.FUNC_REVERSE_SUBTRACT};ce[nf]=n.MIN,ce[sf]=n.MAX;let w={[rf]:n.ZERO,[of]:n.ONE,[af]:n.SRC_COLOR,[oa]:n.SRC_ALPHA,[df]:n.SRC_ALPHA_SATURATE,[uf]:n.DST_COLOR,[cf]:n.DST_ALPHA,[lf]:n.ONE_MINUS_SRC_COLOR,[aa]:n.ONE_MINUS_SRC_ALPHA,[ff]:n.ONE_MINUS_DST_COLOR,[hf]:n.ONE_MINUS_DST_ALPHA,[pf]:n.CONSTANT_COLOR,[mf]:n.ONE_MINUS_CONSTANT_COLOR,[gf]:n.CONSTANT_ALPHA,[xf]:n.ONE_MINUS_CONSTANT_ALPHA};function X(O,ct,dt,Tt,at,et,Rt,Xt,fe,se){if(O===oi){g===!0&&(yt(n.BLEND),g=!1);return}if(g===!1&&(nt(n.BLEND),g=!0),O!==Qu){if(O!==m||se!==b){if((p!==wi||_!==wi)&&(n.blendEquation(n.FUNC_ADD),p=wi,_=wi),se)switch(O){case ei:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFunc(n.ONE,n.ONE);break;case nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ih:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ei:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,y=null,E=null,A=null,P.set(0,0,0),D=0,m=O,b=se}return}at=at||ct,et=et||dt,Rt=Rt||Tt,(ct!==p||at!==_)&&(n.blendEquationSeparate(ce[ct],ce[at]),p=ct,_=at),(dt!==v||Tt!==y||et!==E||Rt!==A)&&(n.blendFuncSeparate(w[dt],w[Tt],w[et],w[Rt]),v=dt,y=Tt,E=et,A=Rt),(Xt.equals(P)===!1||fe!==D)&&(n.blendColor(Xt.r,Xt.g,Xt.b,fe),P.copy(Xt),D=fe),m=O,b=!1}function W(O,ct){O.side===Gn?yt(n.CULL_FACE):nt(n.CULL_FACE);let dt=O.side===Fe;ct&&(dt=!dt),K(dt),O.blending===ei&&O.transparent===!1?X(oi):X(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let Tt=O.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),rt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(O){S!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),S=O)}function tt(O){O!==$u?(nt(n.CULL_FACE),O!==L&&(O===th?n.cullFace(n.BACK):O===Ku?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):yt(n.CULL_FACE),L=O}function ht(O){O!==V&&(N&&n.lineWidth(O),V=O)}function rt(O,ct,dt){O?(nt(n.POLYGON_OFFSET_FILL),(I!==ct||F!==dt)&&(n.polygonOffset(ct,dt),I=ct,F=dt)):yt(n.POLYGON_OFFSET_FILL)}function ft(O){O?nt(n.SCISSOR_TEST):yt(n.SCISSOR_TEST)}function Wt(O){O===void 0&&(O=n.TEXTURE0+z-1),st!==O&&(n.activeTexture(O),st=O)}function kt(O,ct,dt){dt===void 0&&(st===null?dt=n.TEXTURE0+z-1:dt=st);let Tt=mt[dt];Tt===void 0&&(Tt={type:void 0,texture:void 0},mt[dt]=Tt),(Tt.type!==O||Tt.texture!==ct)&&(st!==dt&&(n.activeTexture(dt),st=dt),n.bindTexture(O,ct||j[O]),Tt.type=O,Tt.texture=ct)}function C(){let O=mt[st];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{n.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{n.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{n.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(){try{n.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{n.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{n.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(O){zt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),zt.copy(O))}function Ft(O){Zt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Zt.copy(O))}function Pt(O,ct){let dt=c.get(ct);dt===void 0&&(dt=new WeakMap,c.set(ct,dt));let Tt=dt.get(O);Tt===void 0&&(Tt=n.getUniformBlockIndex(ct,O.name),dt.set(O,Tt))}function xt(O,ct){let Tt=c.get(ct).get(O);l.get(ct)!==Tt&&(n.uniformBlockBinding(ct,Tt,O.__bindingPointIndex),l.set(ct,Tt))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},st=null,mt={},h={},f=new WeakMap,d=[],x=null,g=!1,m=null,p=null,v=null,y=null,_=null,E=null,A=null,P=new Bt(0,0,0),D=0,b=!1,S=null,L=null,V=null,I=null,F=null,zt.set(0,0,n.canvas.width,n.canvas.height),Zt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:yt,bindFramebuffer:Mt,drawBuffers:wt,useProgram:Gt,setBlending:X,setMaterial:W,setFlipSided:K,setCullFace:tt,setLineWidth:ht,setPolygonOffset:rt,setScissorTest:ft,activeTexture:Wt,bindTexture:kt,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:G,texImage2D:Ct,texImage3D:ot,updateUBOMapping:Pt,uniformBlockBinding:xt,texStorage2D:ut,texStorage3D:At,texSubImage2D:J,texSubImage3D:it,compressedTexSubImage2D:Q,compressedTexSubImage3D:It,scissor:vt,viewport:Ft,reset:Jt}}function O_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,M){return d?new OffscreenCanvas(C,M):Hr("canvas")}function g(C,M,G){let J=1,it=kt(C);if((it.width>G||it.height>G)&&(J=G/Math.max(it.width,it.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Q=Math.floor(J*it.width),It=Math.floor(J*it.height);h===void 0&&(h=x(Q,It));let ut=M?x(Q,It):h;return ut.width=Q,ut.height=It,ut.getContext("2d").drawImage(C,0,0,Q,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+It+")."),ut}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(C,M,G,J,it=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Q=M;if(M===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),M===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),M===n.RGBA){let It=it?kr:ne.getTransfer(J);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=It===ae?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(C,M){let G;return C?M===null||M===Ii||M===sr?G=n.DEPTH24_STENCIL8:M===Ln?G=n.DEPTH32F_STENCIL8:M===nr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ii||M===sr?G=n.DEPTH_COMPONENT24:M===Ln?G=n.DEPTH_COMPONENT32F:M===nr&&(G=n.DEPTH_COMPONENT16),G}function E(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qe&&C.minFilter!==An?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function A(C){let M=C.target;M.removeEventListener("dispose",A),D(M),M.isVideoTexture&&u.delete(M)}function P(C){let M=C.target;M.removeEventListener("dispose",P),S(M)}function D(C){let M=i.get(C);if(M.__webglInit===void 0)return;let G=C.source,J=f.get(G);if(J){let it=J[M.__cacheKey];it.usedTimes--,it.usedTimes===0&&b(C),Object.keys(J).length===0&&f.delete(G)}i.remove(C)}function b(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let G=C.source,J=f.get(G);delete J[M.__cacheKey],o.memory.textures--}function S(C){let M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let it=0;it<M.__webglFramebuffer[J].length;it++)n.deleteFramebuffer(M.__webglFramebuffer[J][it]);else n.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)n.deleteFramebuffer(M.__webglFramebuffer[J]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=C.textures;for(let J=0,it=G.length;J<it;J++){let Q=i.get(G[J]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(G[J])}i.remove(C)}let L=0;function V(){L=0}function I(){let C=L;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),L+=1,C}function F(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function z(C,M){let G=i.get(C);if(C.isVideoTexture&&ft(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,C,M);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function N(C,M){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){j(G,C,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function q(C,M){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){j(G,C,M);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function B(C,M){let G=i.get(C);if(C.version>0&&G.__version!==C.version){nt(G,C,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let st={[ji]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[la]:n.MIRRORED_REPEAT},mt={[Qe]:n.NEAREST,[Af]:n.NEAREST_MIPMAP_NEAREST,[yo]:n.NEAREST_MIPMAP_LINEAR,[An]:n.LINEAR,[Ya]:n.LINEAR_MIPMAP_NEAREST,[Ri]:n.LINEAR_MIPMAP_LINEAR},St={[Pf]:n.NEVER,[Of]:n.ALWAYS,[Lf]:n.LESS,[dh]:n.LEQUAL,[Df]:n.EQUAL,[Ff]:n.GEQUAL,[Uf]:n.GREATER,[Nf]:n.NOTEQUAL};function Ht(C,M){if(M.type===Ln&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===An||M.magFilter===Ya||M.magFilter===yo||M.magFilter===Ri||M.minFilter===An||M.minFilter===Ya||M.minFilter===yo||M.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,st[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,st[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,st[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,mt[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,mt[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,St[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qe||M.minFilter!==yo&&M.minFilter!==Ri||M.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function zt(C,M){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",A));let J=M.source,it=f.get(J);it===void 0&&(it={},f.set(J,it));let Q=F(M);if(Q!==C.__cacheKey){it[Q]===void 0&&(it[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),it[Q].usedTimes++;let It=it[C.__cacheKey];It!==void 0&&(it[C.__cacheKey].usedTimes--,It.usedTimes===0&&b(M)),C.__cacheKey=Q,C.__webglTexture=it[Q].texture}return G}function Zt(C,M,G){return Math.floor(Math.floor(C/G)/M)}function $t(C,M,G,J){let Q=C.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,J,M.data);else{Q.sort((ot,vt)=>ot.start-vt.start);let It=0;for(let ot=1;ot<Q.length;ot++){let vt=Q[It],Ft=Q[ot],Pt=vt.start+vt.count,xt=Zt(Ft.start,M.width,4),Jt=Zt(vt.start,M.width,4);Ft.start<=Pt+1&&xt===Jt&&Zt(Ft.start+Ft.count-1,M.width,4)===xt?vt.count=Math.max(vt.count,Ft.start+Ft.count-vt.start):(++It,Q[It]=Ft)}Q.length=It+1;let ut=n.getParameter(n.UNPACK_ROW_LENGTH),At=n.getParameter(n.UNPACK_SKIP_PIXELS),Ct=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let ot=0,vt=Q.length;ot<vt;ot++){let Ft=Q[ot],Pt=Math.floor(Ft.start/4),xt=Math.ceil(Ft.count/4),Jt=Pt%M.width,O=Math.floor(Pt/M.width),ct=xt,dt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,O),e.texSubImage2D(n.TEXTURE_2D,0,Jt,O,ct,dt,G,J,M.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ut),n.pixelStorei(n.UNPACK_SKIP_PIXELS,At),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ct)}}function j(C,M,G){let J=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=n.TEXTURE_3D);let it=zt(C,M),Q=M.source;e.bindTexture(J,C.__webglTexture,n.TEXTURE0+G);let It=i.get(Q);if(Q.version!==It.__version||it===!0){e.activeTexture(n.TEXTURE0+G);let ut=ne.getPrimaries(ne.workingColorSpace),At=M.colorSpace===li?null:ne.getPrimaries(M.colorSpace),Ct=M.colorSpace===li||ut===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ot=g(M.image,!1,s.maxTextureSize);ot=Wt(M,ot);let vt=r.convert(M.format,M.colorSpace),Ft=r.convert(M.type),Pt=y(M.internalFormat,vt,Ft,M.colorSpace,M.isVideoTexture);Ht(J,M);let xt,Jt=M.mipmaps,O=M.isVideoTexture!==!0,ct=It.__version===void 0||it===!0,dt=Q.dataReady,Tt=E(M,ot);if(M.isDepthTexture)Pt=_(M.format===rr,M.type),ct&&(O?e.texStorage2D(n.TEXTURE_2D,1,Pt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,Pt,ot.width,ot.height,0,vt,Ft,null));else if(M.isDataTexture)if(Jt.length>0){O&&ct&&e.texStorage2D(n.TEXTURE_2D,Tt,Pt,Jt[0].width,Jt[0].height);for(let at=0,et=Jt.length;at<et;at++)xt=Jt[at],O?dt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,xt.width,xt.height,vt,Ft,xt.data):e.texImage2D(n.TEXTURE_2D,at,Pt,xt.width,xt.height,0,vt,Ft,xt.data);M.generateMipmaps=!1}else O?(ct&&e.texStorage2D(n.TEXTURE_2D,Tt,Pt,ot.width,ot.height),dt&&$t(M,ot,vt,Ft)):e.texImage2D(n.TEXTURE_2D,0,Pt,ot.width,ot.height,0,vt,Ft,ot.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Pt,Jt[0].width,Jt[0].height,ot.depth);for(let at=0,et=Jt.length;at<et;at++)if(xt=Jt[at],M.format!==yn)if(vt!==null)if(O){if(dt)if(M.layerUpdates.size>0){let Rt=yh(xt.width,xt.height,M.format,M.type);for(let Xt of M.layerUpdates){let fe=xt.data.subarray(Xt*Rt/xt.data.BYTES_PER_ELEMENT,(Xt+1)*Rt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,Xt,xt.width,xt.height,1,vt,fe)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,xt.width,xt.height,ot.depth,vt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,Pt,xt.width,xt.height,ot.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,xt.width,xt.height,ot.depth,vt,Ft,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,Pt,xt.width,xt.height,ot.depth,0,vt,Ft,xt.data)}else{O&&ct&&e.texStorage2D(n.TEXTURE_2D,Tt,Pt,Jt[0].width,Jt[0].height);for(let at=0,et=Jt.length;at<et;at++)xt=Jt[at],M.format!==yn?vt!==null?O?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,xt.width,xt.height,vt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,at,Pt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?dt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,xt.width,xt.height,vt,Ft,xt.data):e.texImage2D(n.TEXTURE_2D,at,Pt,xt.width,xt.height,0,vt,Ft,xt.data)}else if(M.isDataArrayTexture)if(O){if(ct&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,Pt,ot.width,ot.height,ot.depth),dt)if(M.layerUpdates.size>0){let at=yh(ot.width,ot.height,M.format,M.type);for(let et of M.layerUpdates){let Rt=ot.data.subarray(et*at/ot.data.BYTES_PER_ELEMENT,(et+1)*at/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,ot.width,ot.height,1,vt,Ft,Rt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,vt,Ft,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,ot.width,ot.height,ot.depth,0,vt,Ft,ot.data);else if(M.isData3DTexture)O?(ct&&e.texStorage3D(n.TEXTURE_3D,Tt,Pt,ot.width,ot.height,ot.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,vt,Ft,ot.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,ot.width,ot.height,ot.depth,0,vt,Ft,ot.data);else if(M.isFramebufferTexture){if(ct)if(O)e.texStorage2D(n.TEXTURE_2D,Tt,Pt,ot.width,ot.height);else{let at=ot.width,et=ot.height;for(let Rt=0;Rt<Tt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,Pt,at,et,0,vt,Ft,null),at>>=1,et>>=1}}else if(Jt.length>0){if(O&&ct){let at=kt(Jt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,Pt,at.width,at.height)}for(let at=0,et=Jt.length;at<et;at++)xt=Jt[at],O?dt&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,vt,Ft,xt):e.texImage2D(n.TEXTURE_2D,at,Pt,vt,Ft,xt);M.generateMipmaps=!1}else if(O){if(ct){let at=kt(ot);e.texStorage2D(n.TEXTURE_2D,Tt,Pt,at.width,at.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,vt,Ft,ot)}else e.texImage2D(n.TEXTURE_2D,0,Pt,vt,Ft,ot);m(M)&&p(J),It.__version=Q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function nt(C,M,G){if(M.image.length!==6)return;let J=zt(C,M),it=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let Q=i.get(it);if(it.version!==Q.__version||J===!0){e.activeTexture(n.TEXTURE0+G);let It=ne.getPrimaries(ne.workingColorSpace),ut=M.colorSpace===li?null:ne.getPrimaries(M.colorSpace),At=M.colorSpace===li||It===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Ct=M.isCompressedTexture||M.image[0].isCompressedTexture,ot=M.image[0]&&M.image[0].isDataTexture,vt=[];for(let et=0;et<6;et++)!Ct&&!ot?vt[et]=g(M.image[et],!0,s.maxCubemapSize):vt[et]=ot?M.image[et].image:M.image[et],vt[et]=Wt(M,vt[et]);let Ft=vt[0],Pt=r.convert(M.format,M.colorSpace),xt=r.convert(M.type),Jt=y(M.internalFormat,Pt,xt,M.colorSpace),O=M.isVideoTexture!==!0,ct=Q.__version===void 0||J===!0,dt=it.dataReady,Tt=E(M,Ft);Ht(n.TEXTURE_CUBE_MAP,M);let at;if(Ct){O&&ct&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Jt,Ft.width,Ft.height);for(let et=0;et<6;et++){at=vt[et].mipmaps;for(let Rt=0;Rt<at.length;Rt++){let Xt=at[Rt];M.format!==yn?Pt!==null?O?dt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,0,0,Xt.width,Xt.height,Pt,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,Jt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,0,0,Xt.width,Xt.height,Pt,xt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt,Jt,Xt.width,Xt.height,0,Pt,xt,Xt.data)}}}else{if(at=M.mipmaps,O&&ct){at.length>0&&Tt++;let et=kt(vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Jt,et.width,et.height)}for(let et=0;et<6;et++)if(ot){O?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,vt[et].width,vt[et].height,Pt,xt,vt[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,vt[et].width,vt[et].height,0,Pt,xt,vt[et].data);for(let Rt=0;Rt<at.length;Rt++){let fe=at[Rt].image[et].image;O?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,0,0,fe.width,fe.height,Pt,xt,fe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,Jt,fe.width,fe.height,0,Pt,xt,fe.data)}}else{O?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Pt,xt,vt[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Jt,Pt,xt,vt[et]);for(let Rt=0;Rt<at.length;Rt++){let Xt=at[Rt];O?dt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,0,0,Pt,xt,Xt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,Rt+1,Jt,Pt,xt,Xt.image[et])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),Q.__version=it.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function yt(C,M,G,J,it,Q){let It=r.convert(G.format,G.colorSpace),ut=r.convert(G.type),At=y(G.internalFormat,It,ut,G.colorSpace),Ct=i.get(M),ot=i.get(G);if(ot.__renderTarget=M,!Ct.__hasExternalTextures){let vt=Math.max(1,M.width>>Q),Ft=Math.max(1,M.height>>Q);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,At,vt,Ft,M.depth,0,It,ut,null):e.texImage2D(it,Q,At,vt,Ft,0,It,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),rt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,it,ot.__webglTexture,0,ht(M)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,it,ot.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(C,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let J=M.depthTexture,it=J&&J.isDepthTexture?J.type:null,Q=_(M.stencilBuffer,it),It=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=ht(M);rt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut,Q,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut,Q,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Q,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,C)}else{let J=M.textures;for(let it=0;it<J.length;it++){let Q=J[it],It=r.convert(Q.format,Q.colorSpace),ut=r.convert(Q.type),At=y(Q.internalFormat,It,ut,Q.colorSpace),Ct=ht(M);G&&rt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,At,M.width,M.height):rt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct,At,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,At,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),z(M.depthTexture,0);let it=J.__webglTexture,Q=ht(M);if(M.depthTexture.format===qs)rt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(M.depthTexture.format===rr)rt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Gt(C){let M=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let it=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",it)};J.addEventListener("dispose",it),M.__depthDisposeCallback=it}M.__boundDepthTexture=J}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let J=C.texture.mipmaps;J&&J.length>0?wt(M.__webglFramebuffer[0],C):wt(M.__webglFramebuffer,C)}else if(G){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=n.createRenderbuffer(),Mt(M.__webglDepthbuffer[J],C,!1);else{let it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Q)}}else{let J=C.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Mt(M.__webglDepthbuffer,C,!1);else{let it=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(C,M,G){let J=i.get(C);M!==void 0&&yt(J.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Gt(C)}function w(C){let M=C.texture,G=i.get(C),J=i.get(M);C.addEventListener("dispose",P);let it=C.textures,Q=C.isWebGLCubeRenderTarget===!0,It=it.length>1;if(It||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=M.version,o.memory.textures++),Q){G.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[ut]=[];for(let At=0;At<M.mipmaps.length;At++)G.__webglFramebuffer[ut][At]=n.createFramebuffer()}else G.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let ut=0;ut<M.mipmaps.length;ut++)G.__webglFramebuffer[ut]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(It)for(let ut=0,At=it.length;ut<At;ut++){let Ct=i.get(it[ut]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&rt(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ut=0;ut<it.length;ut++){let At=it[ut];G.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ut]);let Ct=r.convert(At.format,At.colorSpace),ot=r.convert(At.type),vt=y(At.internalFormat,Ct,ot,At.colorSpace,C.isXRRenderTarget===!0),Ft=ht(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ft,vt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,G.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Ht(n.TEXTURE_CUBE_MAP,M);for(let ut=0;ut<6;ut++)if(M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)yt(G.__webglFramebuffer[ut][At],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,At);else yt(G.__webglFramebuffer[ut],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let ut=0,At=it.length;ut<At;ut++){let Ct=it[ut],ot=i.get(Ct),vt=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,ot.__webglTexture),Ht(vt,Ct),yt(G.__webglFramebuffer,C,Ct,n.COLOR_ATTACHMENT0+ut,vt,0),m(Ct)&&p(vt)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),Ht(ut,M),M.mipmaps&&M.mipmaps.length>0)for(let At=0;At<M.mipmaps.length;At++)yt(G.__webglFramebuffer[At],C,M,n.COLOR_ATTACHMENT0,ut,At);else yt(G.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,ut,0);m(M)&&p(ut),e.unbindTexture()}C.depthBuffer&&Gt(C)}function X(C){let M=C.textures;for(let G=0,J=M.length;G<J;G++){let it=M[G];if(m(it)){let Q=v(C),It=i.get(it).__webglTexture;e.bindTexture(Q,It),p(Q),e.unbindTexture()}}}let W=[],K=[];function tt(C){if(C.samples>0){if(rt(C)===!1){let M=C.textures,G=C.width,J=C.height,it=n.COLOR_BUFFER_BIT,Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(C),ut=M.length>1;if(ut)for(let Ct=0;Ct<M.length;Ct++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let At=C.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ct=0;Ct<M.length;Ct++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let ot=i.get(M[Ct]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,G,J,0,0,G,J,it,n.NEAREST),l===!0&&(W.length=0,K.length=0,W.push(n.COLOR_ATTACHMENT0+Ct),C.depthBuffer&&C.resolveDepthBuffer===!1&&(W.push(Q),K.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,W))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let Ct=0;Ct<M.length;Ct++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let ot=i.get(M[Ct]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ct,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function ht(C){return Math.min(s.maxSamples,C.samples)}function rt(C){let M=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ft(C){let M=o.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function Wt(C,M){let G=C.colorSpace,J=C.format,it=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Qi&&G!==li&&(ne.getTransfer(G)===ae?(J!==yn||it!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function kt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=V,this.setTexture2D=z,this.setTexture2DArray=N,this.setTexture3D=q,this.setTextureCube=B,this.rebindTextures=ce,this.setupRenderTarget=w,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=rt}function B_(n,t){function e(i,s=li){let r,o=ne.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===Ja)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$a)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ah)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===lh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rh)return n.BYTE;if(i===oh)return n.SHORT;if(i===nr)return n.UNSIGNED_SHORT;if(i===Za)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===ir)return n.HALF_FLOAT;if(i===ch)return n.ALPHA;if(i===hh)return n.RGB;if(i===yn)return n.RGBA;if(i===qs)return n.DEPTH_COMPONENT;if(i===rr)return n.DEPTH_STENCIL;if(i===Ka)return n.RED;if(i===ja)return n.RED_INTEGER;if(i===uh)return n.RG;if(i===Qa)return n.RG_INTEGER;if(i===tl)return n.RGBA_INTEGER;if(i===Mo||i===So||i===bo||i===To)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===nl||i===il||i===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rl||i===ol||i===al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rl||i===ol)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===al)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ll||i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===_l||i===vl||i===yl||i===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ll)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_l)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ml)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sl||i===bl||i===Tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Sl)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===El||i===Al||i===Cl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new no(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fn({vertexShader:z_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends ni{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,x=null,g=typeof XRWebGLBinding<"u",m=new Dh,p={},v=e.getContextAttributes(),y=null,_=null,E=[],A=[],P=new pt,D=null,b=new Ue;b.viewport=new oe;let S=new Ue;S.viewport=new oe;let L=[b,S],V=new Fa,I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let nt=E[j];return nt===void 0&&(nt=new Js,E[j]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(j){let nt=E[j];return nt===void 0&&(nt=new Js,E[j]=nt),nt.getGripSpace()},this.getHand=function(j){let nt=E[j];return nt===void 0&&(nt=new Js,E[j]=nt),nt.getHandSpace()};function z(j){let nt=A.indexOf(j.inputSource);if(nt===-1)return;let yt=E[nt];yt!==void 0&&(yt.update(j.inputSource,j.frame,c||o),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function N(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",q);for(let j=0;j<E.length;j++){let nt=A[j];nt!==null&&(A[j]=null,E[j].disconnect(nt))}I=null,F=null,m.reset();for(let j in p)delete p[j];t.setRenderTarget(y),d=null,f=null,h=null,s=null,_=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",N),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Mt=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?rr:qs,Mt=v.stencil?sr:Ii);let Gt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new kn(f.textureWidth,f.textureHeight,{format:yn,type:Pn,depthTexture:new eo(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new kn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(j){for(let nt=0;nt<j.removed.length;nt++){let yt=j.removed[nt],Mt=A.indexOf(yt);Mt>=0&&(A[Mt]=null,E[Mt].disconnect(yt))}for(let nt=0;nt<j.added.length;nt++){let yt=j.added[nt],Mt=A.indexOf(yt);if(Mt===-1){for(let Gt=0;Gt<E.length;Gt++)if(Gt>=A.length){A.push(yt),Mt=Gt;break}else if(A[Gt]===null){A[Gt]=yt,Mt=Gt;break}if(Mt===-1)break}let wt=E[Mt];wt&&wt.connect(yt)}}let B=new U,st=new U;function mt(j,nt,yt){B.setFromMatrixPosition(nt.matrixWorld),st.setFromMatrixPosition(yt.matrixWorld);let Mt=B.distanceTo(st),wt=nt.projectionMatrix.elements,Gt=yt.projectionMatrix.elements,ce=wt[14]/(wt[10]-1),w=wt[14]/(wt[10]+1),X=(wt[9]+1)/wt[5],W=(wt[9]-1)/wt[5],K=(wt[8]-1)/wt[0],tt=(Gt[8]+1)/Gt[0],ht=ce*K,rt=ce*tt,ft=Mt/(-K+tt),Wt=ft*-K;if(nt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Wt),j.translateZ(ft),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),wt[10]===-1)j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let kt=ce+ft,C=w+ft,M=ht-Wt,G=rt+(Mt-Wt),J=X*w/C*kt,it=W*w/C*kt;j.projectionMatrix.makePerspective(M,G,J,it,kt,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function St(j,nt){nt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(nt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let nt=j.near,yt=j.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),V.near=S.near=b.near=nt,V.far=S.far=b.far=yt,(I!==V.near||F!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),I=V.near,F=V.far),V.layers.mask=j.layers.mask|6,b.layers.mask=V.layers.mask&3,S.layers.mask=V.layers.mask&5;let Mt=j.parent,wt=V.cameras;St(V,Mt);for(let Gt=0;Gt<wt.length;Gt++)St(wt[Gt],Mt);wt.length===2?mt(V,b,S):V.projectionMatrix.copy(b.projectionMatrix),Ht(j,V,Mt)};function Ht(j,nt,yt){yt===null?j.matrix.copy(nt.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(nt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ha*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(j){return p[j]};let zt=null;function Zt(j,nt){if(u=nt.getViewerPose(c||o),x=nt,u!==null){let yt=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Mt=!1;yt.length!==V.cameras.length&&(V.cameras.length=0,Mt=!0);for(let w=0;w<yt.length;w++){let X=yt[w],W=null;if(d!==null)W=d.getViewport(X);else{let tt=h.getViewSubImage(f,X);W=tt.viewport,w===0&&(t.setRenderTargetTextures(_,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(_))}let K=L[w];K===void 0&&(K=new Ue,K.layers.enable(w),K.viewport=new oe,L[w]=K),K.matrix.fromArray(X.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(X.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(W.x,W.y,W.width,W.height),w===0&&(V.matrix.copy(K.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Mt===!0&&V.cameras.push(K)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let w=h.getDepthInformation(yt[0]);w&&w.isValid&&w.texture&&m.init(w,s.renderState)}if(wt&&wt.includes("camera-access")&&g){t.state.unbindTexture(),h=i.getBinding();for(let w=0;w<yt.length;w++){let X=yt[w].camera;if(X){let W=p[X];W||(W=new no,p[X]=W);let K=h.getCameraImage(X);W.sourceTexture=K}}}}for(let yt=0;yt<E.length;yt++){let Mt=A[yt],wt=E[yt];Mt!==null&&wt!==void 0&&wt.update(Mt,nt,c||o)}zt&&zt(j,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),x=null}let $t=new gd;$t.setAnimationLoop(Zt),this.setAnimationLoop=function(j){zt=j},this.dispose=function(){}}},fs=new un,V_=new le;function H_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,gh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,fs.copy(_),fs.x*=-1,fs.y*=-1,fs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(fs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function G_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(x(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",m));let E=y.program;i.updateUBOMapping(v,E);let A=t.render.frame;r[v.id]!==A&&(f(v),r[v.id]=A)}function u(v){let y=h();v.__bindingPointIndex=y;let _=n.createBuffer(),E=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,E,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,P=_.length;A<P;A++){let D=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,S=D.length;b<S;b++){let L=D[b];if(d(L,A,b,E)===!0){let V=L.__offset,I=Array.isArray(L.value)?L.value:[L.value],F=0;for(let z=0;z<I.length;z++){let N=I[z],q=g(N);typeof N=="number"||typeof N=="boolean"?(L.__data[0]=N,n.bufferSubData(n.UNIFORM_BUFFER,V+F,L.__data)):N.isMatrix3?(L.__data[0]=N.elements[0],L.__data[1]=N.elements[1],L.__data[2]=N.elements[2],L.__data[3]=0,L.__data[4]=N.elements[3],L.__data[5]=N.elements[4],L.__data[6]=N.elements[5],L.__data[7]=0,L.__data[8]=N.elements[6],L.__data[9]=N.elements[7],L.__data[10]=N.elements[8],L.__data[11]=0):(N.toArray(L.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,y,_,E){let A=v.value,P=y+"_"+_;if(E[P]===void 0)return typeof A=="number"||typeof A=="boolean"?E[P]=A:E[P]=A.clone(),!0;{let D=E[P];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return E[P]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function x(v){let y=v.uniforms,_=0,E=16;for(let P=0,D=y.length;P<D;P++){let b=Array.isArray(y[P])?y[P]:[y[P]];for(let S=0,L=b.length;S<L;S++){let V=b[S],I=Array.isArray(V.value)?V.value:[V.value];for(let F=0,z=I.length;F<z;F++){let N=I[F],q=g(N),B=_%E,st=B%q.boundary,mt=B+st;_+=st,mt!==0&&E-mt<q.storage&&(_+=E-mt),V.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=q.storage}}}let A=_%E;return A>0&&(_+=E-A),v.__size=_,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Dl=class{constructor(t={}){let{canvas:e=Bf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Ye;let A=0,P=0,D=null,b=-1,S=null,L=new oe,V=new oe,I=null,F=new Bt(0),z=0,N=e.width,q=e.height,B=1,st=null,mt=null,St=new oe(0,0,N,q),Ht=new oe(0,0,N,q),zt=!1,Zt=new $s,$t=!1,j=!1,nt=new le,yt=new U,Mt=new oe,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function ce(){return D===null?B:1}let w=i;function X(T,k){return e.getContext(T,k)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",at,!1),w===null){let k="webgl2";if(w=X(k,T),w===null)throw X(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let W,K,tt,ht,rt,ft,Wt,kt,C,M,G,J,it,Q,It,ut,At,Ct,ot,vt,Ft,Pt,xt,Jt;function O(){W=new ax(w),W.init(),Pt=new B_(w,W),K=new tx(w,W,t,Pt),tt=new F_(w,W),K.reversedDepthBuffer&&f&&tt.buffers.depth.setReversed(!0),ht=new hx(w),rt=new b_,ft=new O_(w,W,tt,rt,K,Pt,ht),Wt=new nx(_),kt=new ox(_),C=new gm(w),xt=new jg(w,C),M=new lx(w,C,ht,xt),G=new fx(w,M,C,ht),ot=new ux(w,K,ft),ut=new ex(rt),J=new S_(_,Wt,kt,W,K,xt,ut),it=new H_(_,rt),Q=new w_,It=new P_(W),Ct=new Kg(_,Wt,kt,tt,G,d,l),At=new U_(_,G,K),Jt=new G_(w,ht,K,tt),vt=new Qg(w,W,ht),Ft=new cx(w,W,ht),ht.programs=J.programs,_.capabilities=K,_.extensions=W,_.properties=rt,_.renderLists=Q,_.shadowMap=At,_.state=tt,_.info=ht}O();let ct=new Uh(_,w);this.xr=ct,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let T=W.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=W.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(T){T!==void 0&&(B=T,this.setSize(N,q,!1))},this.getSize=function(T){return T.set(N,q)},this.setSize=function(T,k,Y=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=T,q=k,e.width=Math.floor(T*B),e.height=Math.floor(k*B),Y===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(N*B,q*B).floor()},this.setDrawingBufferSize=function(T,k,Y){N=T,q=k,B=Y,e.width=Math.floor(T*Y),e.height=Math.floor(k*Y),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(St)},this.setViewport=function(T,k,Y,Z){T.isVector4?St.set(T.x,T.y,T.z,T.w):St.set(T,k,Y,Z),tt.viewport(L.copy(St).multiplyScalar(B).round())},this.getScissor=function(T){return T.copy(Ht)},this.setScissor=function(T,k,Y,Z){T.isVector4?Ht.set(T.x,T.y,T.z,T.w):Ht.set(T,k,Y,Z),tt.scissor(V.copy(Ht).multiplyScalar(B).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(T){tt.setScissorTest(zt=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){mt=T},this.getClearColor=function(T){return T.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Y=!0){let Z=0;if(T){let H=!1;if(D!==null){let lt=D.texture.format;H=lt===tl||lt===Qa||lt===ja}if(H){let lt=D.texture.type,_t=lt===Pn||lt===Ii||lt===nr||lt===sr||lt===Ja||lt===$a,Et=Ct.getClearColor(),bt=Ct.getClearAlpha(),Nt=Et.r,Ot=Et.g,Dt=Et.b;_t?(x[0]=Nt,x[1]=Ot,x[2]=Dt,x[3]=bt,w.clearBufferuiv(w.COLOR,0,x)):(g[0]=Nt,g[1]=Ot,g[2]=Dt,g[3]=bt,w.clearBufferiv(w.COLOR,0,g))}else Z|=w.COLOR_BUFFER_BIT}k&&(Z|=w.DEPTH_BUFFER_BIT),Y&&(Z|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Ct.dispose(),Q.dispose(),It.dispose(),rt.dispose(),Wt.dispose(),kt.dispose(),G.dispose(),xt.dispose(),Jt.dispose(),J.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Fn),ct.removeEventListener("sessionend",qh),Bi.stop()};function dt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=ht.autoReset,k=At.enabled,Y=At.autoUpdate,Z=At.needsUpdate,H=At.type;O(),ht.autoReset=T,At.enabled=k,At.autoUpdate=Y,At.needsUpdate=Z,At.type=H}function at(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function et(T){let k=T.target;k.removeEventListener("dispose",et),Rt(k)}function Rt(T){Xt(T),rt.remove(T)}function Xt(T){let k=rt.get(T).programs;k!==void 0&&(k.forEach(function(Y){J.releaseProgram(Y)}),T.isShaderMaterial&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Y,Z,H,lt){k===null&&(k=wt);let _t=H.isMesh&&H.matrixWorld.determinant()<0,Et=$d(T,k,Y,Z,H);tt.setMaterial(Z,_t);let bt=Y.index,Nt=1;if(Z.wireframe===!0){if(bt=M.getWireframeAttribute(Y),bt===void 0)return;Nt=2}let Ot=Y.drawRange,Dt=Y.attributes.position,te=Ot.start*Nt,he=(Ot.start+Ot.count)*Nt;lt!==null&&(te=Math.max(te,lt.start*Nt),he=Math.min(he,(lt.start+lt.count)*Nt)),bt!==null?(te=Math.max(te,0),he=Math.min(he,bt.count)):Dt!=null&&(te=Math.max(te,0),he=Math.min(he,Dt.count));let be=he-te;if(be<0||be===1/0)return;xt.setup(H,Z,Et,Y,bt);let de,ue=vt;if(bt!==null&&(de=C.get(bt),ue=Ft,ue.setIndex(de)),H.isMesh)Z.wireframe===!0?(tt.setLineWidth(Z.wireframeLinewidth*ce()),ue.setMode(w.LINES)):ue.setMode(w.TRIANGLES);else if(H.isLine){let Ut=Z.linewidth;Ut===void 0&&(Ut=1),tt.setLineWidth(Ut*ce()),H.isLineSegments?ue.setMode(w.LINES):H.isLineLoop?ue.setMode(w.LINE_LOOP):ue.setMode(w.LINE_STRIP)}else H.isPoints?ue.setMode(w.POINTS):H.isSprite&&ue.setMode(w.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))ue.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ut=H._multiDrawStarts,ve=H._multiDrawCounts,ie=H._multiDrawCount,nn=bt?C.get(bt).bytesPerElement:1,Ts=rt.get(Z).currentProgram.getUniforms();for(let sn=0;sn<ie;sn++)Ts.setValue(w,"_gl_DrawID",sn),ue.render(Ut[sn]/nn,ve[sn])}else if(H.isInstancedMesh)ue.renderInstances(te,be,H.count);else if(Y.isInstancedBufferGeometry){let Ut=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ve=Math.min(Y.instanceCount,Ut);ue.renderInstances(te,be,ve)}else ue.render(te,be)};function fe(T,k,Y){T.transparent===!0&&T.side===Gn&&T.forceSinglePass===!1?(T.side=Fe,T.needsUpdate=!0,Io(T,k,Y),T.side=ti,T.needsUpdate=!0,Io(T,k,Y),T.side=Gn):Io(T,k,Y)}this.compile=function(T,k,Y=null){Y===null&&(Y=T),p=It.get(Y),p.init(k),y.push(p),Y.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),T!==Y&&T.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let Z=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let lt=H.material;if(lt)if(Array.isArray(lt))for(let _t=0;_t<lt.length;_t++){let Et=lt[_t];fe(Et,Y,H),Z.add(Et)}else fe(lt,Y,H),Z.add(lt)}),p=y.pop(),Z},this.compileAsync=function(T,k,Y=null){let Z=this.compile(T,k,Y);return new Promise(H=>{function lt(){if(Z.forEach(function(_t){rt.get(_t).currentProgram.isReady()&&Z.delete(_t)}),Z.size===0){H(T);return}setTimeout(lt,10)}W.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let se=null;function qn(T){se&&se(T)}function Fn(){Bi.stop()}function qh(){Bi.start()}let Bi=new gd;Bi.setAnimationLoop(qn),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(T){se=T,ct.setAnimationLoop(T),T===null?Bi.stop():Bi.start()},ct.addEventListener("sessionstart",Fn),ct.addEventListener("sessionend",qh),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,k,D),p=It.get(T,y.length),p.init(k),y.push(p),nt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Zt.setFromProjectionMatrix(nt,En,k.reversedDepth),j=this.localClippingEnabled,$t=ut.init(this.clippingPlanes,j),m=Q.get(T,v.length),m.init(),v.push(m),ct.enabled===!0&&ct.isPresenting===!0){let lt=_.xr.getDepthSensingMesh();lt!==null&&nc(lt,k,-1/0,_.sortObjects)}nc(T,k,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(st,mt),Gt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Gt&&Ct.addToRenderList(m,T),this.info.render.frame++,$t===!0&&ut.beginShadows();let Y=p.state.shadowsArray;At.render(Y,T,k),$t===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,H=m.transmissive;if(p.setupLights(),k.isArrayCamera){let lt=k.cameras;if(H.length>0)for(let _t=0,Et=lt.length;_t<Et;_t++){let bt=lt[_t];Zh(Z,H,T,bt)}Gt&&Ct.render(T);for(let _t=0,Et=lt.length;_t<Et;_t++){let bt=lt[_t];Yh(m,T,bt,bt.viewport)}}else H.length>0&&Zh(Z,H,T,k),Gt&&Ct.render(T),Yh(m,T,k);D!==null&&P===0&&(ft.updateMultisampleRenderTarget(D),ft.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(_,T,k),xt.resetDefaultState(),b=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],$t===!0&&ut.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function nc(T,k,Y,Z){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Zt.intersectsSprite(T)){Z&&Mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(nt);let _t=G.update(T),Et=T.material;Et.visible&&m.push(T,_t,Et,Y,Mt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Zt.intersectsObject(T))){let _t=G.update(T),Et=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Mt.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Mt.copy(_t.boundingSphere.center)),Mt.applyMatrix4(T.matrixWorld).applyMatrix4(nt)),Array.isArray(Et)){let bt=_t.groups;for(let Nt=0,Ot=bt.length;Nt<Ot;Nt++){let Dt=bt[Nt],te=Et[Dt.materialIndex];te&&te.visible&&m.push(T,_t,te,Y,Mt.z,Dt)}}else Et.visible&&m.push(T,_t,Et,Y,Mt.z,null)}}let lt=T.children;for(let _t=0,Et=lt.length;_t<Et;_t++)nc(lt[_t],k,Y,Z)}function Yh(T,k,Y,Z){let H=T.opaque,lt=T.transmissive,_t=T.transparent;p.setupLightsView(Y),$t===!0&&ut.setGlobalState(_.clippingPlanes,Y),Z&&tt.viewport(L.copy(Z)),H.length>0&&Ro(H,k,Y),lt.length>0&&Ro(lt,k,Y),_t.length>0&&Ro(_t,k,Y),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Zh(T,k,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new kn(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?ir:Pn,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let lt=p.state.transmissionRenderTarget[Z.id],_t=Z.viewport||L;lt.setSize(_t.z*_.transmissionResolutionScale,_t.w*_.transmissionResolutionScale);let Et=_.getRenderTarget(),bt=_.getActiveCubeFace(),Nt=_.getActiveMipmapLevel();_.setRenderTarget(lt),_.getClearColor(F),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),Gt&&Ct.render(Y);let Ot=_.toneMapping;_.toneMapping=ai;let Dt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),$t===!0&&ut.setGlobalState(_.clippingPlanes,Z),Ro(T,Y,Z),ft.updateMultisampleRenderTarget(lt),ft.updateRenderTargetMipmap(lt),W.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let he=0,be=k.length;he<be;he++){let de=k[he],ue=de.object,Ut=de.geometry,ve=de.material,ie=de.group;if(ve.side===Gn&&ue.layers.test(Z.layers)){let nn=ve.side;ve.side=Fe,ve.needsUpdate=!0,Jh(ue,Y,Z,Ut,ve,ie),ve.side=nn,ve.needsUpdate=!0,te=!0}}te===!0&&(ft.updateMultisampleRenderTarget(lt),ft.updateRenderTargetMipmap(lt))}_.setRenderTarget(Et,bt,Nt),_.setClearColor(F,z),Dt!==void 0&&(Z.viewport=Dt),_.toneMapping=Ot}function Ro(T,k,Y){let Z=k.isScene===!0?k.overrideMaterial:null;for(let H=0,lt=T.length;H<lt;H++){let _t=T[H],Et=_t.object,bt=_t.geometry,Nt=_t.group,Ot=_t.material;Ot.allowOverride===!0&&Z!==null&&(Ot=Z),Et.layers.test(Y.layers)&&Jh(Et,k,Y,bt,Ot,Nt)}}function Jh(T,k,Y,Z,H,lt){T.onBeforeRender(_,k,Y,Z,H,lt),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(_,k,Y,Z,T,lt),H.transparent===!0&&H.side===Gn&&H.forceSinglePass===!1?(H.side=Fe,H.needsUpdate=!0,_.renderBufferDirect(Y,k,Z,H,T,lt),H.side=ti,H.needsUpdate=!0,_.renderBufferDirect(Y,k,Z,H,T,lt),H.side=Gn):_.renderBufferDirect(Y,k,Z,H,T,lt),T.onAfterRender(_,k,Y,Z,H,lt)}function Io(T,k,Y){k.isScene!==!0&&(k=wt);let Z=rt.get(T),H=p.state.lights,lt=p.state.shadowsArray,_t=H.state.version,Et=J.getParameters(T,H.state,lt,k,Y),bt=J.getProgramCacheKey(Et),Nt=Z.programs;Z.environment=T.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(T.isMeshStandardMaterial?kt:Wt).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Nt===void 0&&(T.addEventListener("dispose",et),Nt=new Map,Z.programs=Nt);let Ot=Nt.get(bt);if(Ot!==void 0){if(Z.currentProgram===Ot&&Z.lightsStateVersion===_t)return Kh(T,Et),Ot}else Et.uniforms=J.getUniforms(T),T.onBeforeCompile(Et,_),Ot=J.acquireProgram(Et,bt),Nt.set(bt,Ot),Z.uniforms=Et.uniforms;let Dt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=ut.uniform),Kh(T,Et),Z.needsLights=jd(T),Z.lightsStateVersion=_t,Z.needsLights&&(Dt.ambientLightColor.value=H.state.ambient,Dt.lightProbe.value=H.state.probe,Dt.directionalLights.value=H.state.directional,Dt.directionalLightShadows.value=H.state.directionalShadow,Dt.spotLights.value=H.state.spot,Dt.spotLightShadows.value=H.state.spotShadow,Dt.rectAreaLights.value=H.state.rectArea,Dt.ltc_1.value=H.state.rectAreaLTC1,Dt.ltc_2.value=H.state.rectAreaLTC2,Dt.pointLights.value=H.state.point,Dt.pointLightShadows.value=H.state.pointShadow,Dt.hemisphereLights.value=H.state.hemi,Dt.directionalShadowMap.value=H.state.directionalShadowMap,Dt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Dt.spotShadowMap.value=H.state.spotShadowMap,Dt.spotLightMatrix.value=H.state.spotLightMatrix,Dt.spotLightMap.value=H.state.spotLightMap,Dt.pointShadowMap.value=H.state.pointShadowMap,Dt.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.currentProgram=Ot,Z.uniformsList=null,Ot}function $h(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=cr.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Kh(T,k){let Y=rt.get(T);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function $d(T,k,Y,Z,H){k.isScene!==!0&&(k=wt),ft.resetTextureUnits();let lt=k.fog,_t=Z.isMeshStandardMaterial?k.environment:null,Et=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Qi,bt=(Z.isMeshStandardMaterial?kt:Wt).get(Z.envMap||_t),Nt=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ot=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Dt=!!Y.morphAttributes.position,te=!!Y.morphAttributes.normal,he=!!Y.morphAttributes.color,be=ai;Z.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(be=_.toneMapping);let de=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ue=de!==void 0?de.length:0,Ut=rt.get(Z),ve=p.state.lights;if($t===!0&&(j===!0||T!==S)){let qe=T===S&&Z.id===b;ut.setState(Z,T,qe)}let ie=!1;Z.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==ve.state.version||Ut.outputColorSpace!==Et||H.isBatchedMesh&&Ut.batching===!1||!H.isBatchedMesh&&Ut.batching===!0||H.isBatchedMesh&&Ut.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ut.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ut.instancing===!1||!H.isInstancedMesh&&Ut.instancing===!0||H.isSkinnedMesh&&Ut.skinning===!1||!H.isSkinnedMesh&&Ut.skinning===!0||H.isInstancedMesh&&Ut.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ut.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ut.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ut.instancingMorph===!1&&H.morphTexture!==null||Ut.envMap!==bt||Z.fog===!0&&Ut.fog!==lt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ut.numPlanes||Ut.numIntersection!==ut.numIntersection)||Ut.vertexAlphas!==Nt||Ut.vertexTangents!==Ot||Ut.morphTargets!==Dt||Ut.morphNormals!==te||Ut.morphColors!==he||Ut.toneMapping!==be||Ut.morphTargetsCount!==ue)&&(ie=!0):(ie=!0,Ut.__version=Z.version);let nn=Ut.currentProgram;ie===!0&&(nn=Io(Z,k,H));let Ts=!1,sn=!1,Tr=!1,ye=nn.getUniforms(),xn=Ut.uniforms;if(tt.useProgram(nn.program)&&(Ts=!0,sn=!0,Tr=!0),Z.id!==b&&(b=Z.id,sn=!0),Ts||S!==T){tt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ye.setValue(w,"projectionMatrix",T.projectionMatrix),ye.setValue(w,"viewMatrix",T.matrixWorldInverse);let $e=ye.map.cameraPosition;$e!==void 0&&$e.setValue(w,yt.setFromMatrixPosition(T.matrixWorld)),K.logarithmicDepthBuffer&&ye.setValue(w,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ye.setValue(w,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,sn=!0,Tr=!0)}if(H.isSkinnedMesh){ye.setOptional(w,H,"bindMatrix"),ye.setOptional(w,H,"bindMatrixInverse");let qe=H.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),ye.setValue(w,"boneTexture",qe.boneTexture,ft))}H.isBatchedMesh&&(ye.setOptional(w,H,"batchingTexture"),ye.setValue(w,"batchingTexture",H._matricesTexture,ft),ye.setOptional(w,H,"batchingIdTexture"),ye.setValue(w,"batchingIdTexture",H._indirectTexture,ft),ye.setOptional(w,H,"batchingColorTexture"),H._colorsTexture!==null&&ye.setValue(w,"batchingColorTexture",H._colorsTexture,ft));let _n=Y.morphAttributes;if((_n.position!==void 0||_n.normal!==void 0||_n.color!==void 0)&&ot.update(H,Y,nn),(sn||Ut.receiveShadow!==H.receiveShadow)&&(Ut.receiveShadow=H.receiveShadow,ye.setValue(w,"receiveShadow",H.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(xn.envMap.value=bt,xn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(xn.envMapIntensity.value=k.environmentIntensity),sn&&(ye.setValue(w,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&Kd(xn,Tr),lt&&Z.fog===!0&&it.refreshFogUniforms(xn,lt),it.refreshMaterialUniforms(xn,Z,B,q,p.state.transmissionRenderTarget[T.id]),cr.upload(w,$h(Ut),xn,ft)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(cr.upload(w,$h(Ut),xn,ft),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ye.setValue(w,"center",H.center),ye.setValue(w,"modelViewMatrix",H.modelViewMatrix),ye.setValue(w,"normalMatrix",H.normalMatrix),ye.setValue(w,"modelMatrix",H.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let qe=Z.uniformsGroups;for(let $e=0,ic=qe.length;$e<ic;$e++){let zi=qe[$e];Jt.update(zi,nn),Jt.bind(zi,nn)}}return nn}function Kd(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function jd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,k,Y){let Z=rt.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),rt.get(T.texture).__webglTexture=k,rt.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let Y=rt.get(T);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};let Qd=w.createFramebuffer();this.setRenderTarget=function(T,k=0,Y=0){D=T,A=k,P=Y;let Z=!0,H=null,lt=!1,_t=!1;if(T){let bt=rt.get(T);if(bt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(w.FRAMEBUFFER,null),Z=!1;else if(bt.__webglFramebuffer===void 0)ft.setupRenderTarget(T);else if(bt.__hasExternalTextures)ft.rebindTextures(T,rt.get(T.texture).__webglTexture,rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Dt=T.depthTexture;if(bt.__boundDepthTexture!==Dt){if(Dt!==null&&rt.has(Dt)&&(T.width!==Dt.image.width||T.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(T)}}let Nt=T.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(_t=!0);let Ot=rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[k])?H=Ot[k][Y]:H=Ot[k],lt=!0):T.samples>0&&ft.useMultisampledRTT(T)===!1?H=rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?H=Ot[Y]:H=Ot,L.copy(T.viewport),V.copy(T.scissor),I=T.scissorTest}else L.copy(St).multiplyScalar(B).floor(),V.copy(Ht).multiplyScalar(B).floor(),I=zt;if(Y!==0&&(H=Qd),tt.bindFramebuffer(w.FRAMEBUFFER,H)&&Z&&tt.drawBuffers(T,H),tt.viewport(L),tt.scissor(V),tt.setScissorTest(I),lt){let bt=rt.get(T.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+k,bt.__webglTexture,Y)}else if(_t){let bt=k;for(let Nt=0;Nt<T.textures.length;Nt++){let Ot=rt.get(T.textures[Nt]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Nt,Ot.__webglTexture,Y,bt)}}else if(T!==null&&Y!==0){let bt=rt.get(T.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,bt.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(T,k,Y,Z,H,lt,_t,Et=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt){tt.bindFramebuffer(w.FRAMEBUFFER,bt);try{let Nt=T.textures[Et],Ot=Nt.format,Dt=Nt.type;if(!K.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Z&&Y>=0&&Y<=T.height-H&&(T.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Et),w.readPixels(k,Y,Z,H,Pt.convert(Ot),Pt.convert(Dt),lt))}finally{let Nt=D!==null?rt.get(D).__webglFramebuffer:null;tt.bindFramebuffer(w.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(T,k,Y,Z,H,lt,_t,Et=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(bt=bt[_t]),bt)if(k>=0&&k<=T.width-Z&&Y>=0&&Y<=T.height-H){tt.bindFramebuffer(w.FRAMEBUFFER,bt);let Nt=T.textures[Et],Ot=Nt.format,Dt=Nt.type;if(!K.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,te),w.bufferData(w.PIXEL_PACK_BUFFER,lt.byteLength,w.STREAM_READ),T.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Et),w.readPixels(k,Y,Z,H,Pt.convert(Ot),Pt.convert(Dt),0);let he=D!==null?rt.get(D).__webglFramebuffer:null;tt.bindFramebuffer(w.FRAMEBUFFER,he);let be=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await zf(w,be,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,te),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,lt),w.deleteBuffer(te),w.deleteSync(be),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,Y=0){let Z=Math.pow(2,-Y),H=Math.floor(T.image.width*Z),lt=Math.floor(T.image.height*Z),_t=k!==null?k.x:0,Et=k!==null?k.y:0;ft.setTexture2D(T,0),w.copyTexSubImage2D(w.TEXTURE_2D,Y,0,0,_t,Et,H,lt),tt.unbindTexture()};let tp=w.createFramebuffer(),ep=w.createFramebuffer();this.copyTextureToTexture=function(T,k,Y=null,Z=null,H=0,lt=null){lt===null&&(H!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=H,H=0):lt=0);let _t,Et,bt,Nt,Ot,Dt,te,he,be,de=T.isCompressedTexture?T.mipmaps[lt]:T.image;if(Y!==null)_t=Y.max.x-Y.min.x,Et=Y.max.y-Y.min.y,bt=Y.isBox3?Y.max.z-Y.min.z:1,Nt=Y.min.x,Ot=Y.min.y,Dt=Y.isBox3?Y.min.z:0;else{let _n=Math.pow(2,-H);_t=Math.floor(de.width*_n),Et=Math.floor(de.height*_n),T.isDataArrayTexture?bt=de.depth:T.isData3DTexture?bt=Math.floor(de.depth*_n):bt=1,Nt=0,Ot=0,Dt=0}Z!==null?(te=Z.x,he=Z.y,be=Z.z):(te=0,he=0,be=0);let ue=Pt.convert(k.format),Ut=Pt.convert(k.type),ve;k.isData3DTexture?(ft.setTexture3D(k,0),ve=w.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ft.setTexture2DArray(k,0),ve=w.TEXTURE_2D_ARRAY):(ft.setTexture2D(k,0),ve=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,k.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,k.unpackAlignment);let ie=w.getParameter(w.UNPACK_ROW_LENGTH),nn=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Ts=w.getParameter(w.UNPACK_SKIP_PIXELS),sn=w.getParameter(w.UNPACK_SKIP_ROWS),Tr=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,de.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,de.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Nt),w.pixelStorei(w.UNPACK_SKIP_ROWS,Ot),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Dt);let ye=T.isDataArrayTexture||T.isData3DTexture,xn=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let _n=rt.get(T),qe=rt.get(k),$e=rt.get(_n.__renderTarget),ic=rt.get(qe.__renderTarget);tt.bindFramebuffer(w.READ_FRAMEBUFFER,$e.__webglFramebuffer),tt.bindFramebuffer(w.DRAW_FRAMEBUFFER,ic.__webglFramebuffer);for(let zi=0;zi<bt;zi++)ye&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,rt.get(T).__webglTexture,H,Dt+zi),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,rt.get(k).__webglTexture,lt,be+zi)),w.blitFramebuffer(Nt,Ot,_t,Et,te,he,_t,Et,w.DEPTH_BUFFER_BIT,w.NEAREST);tt.bindFramebuffer(w.READ_FRAMEBUFFER,null),tt.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(H!==0||T.isRenderTargetTexture||rt.has(T)){let _n=rt.get(T),qe=rt.get(k);tt.bindFramebuffer(w.READ_FRAMEBUFFER,tp),tt.bindFramebuffer(w.DRAW_FRAMEBUFFER,ep);for(let $e=0;$e<bt;$e++)ye?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,_n.__webglTexture,H,Dt+$e):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,_n.__webglTexture,H),xn?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,qe.__webglTexture,lt,be+$e):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,qe.__webglTexture,lt),H!==0?w.blitFramebuffer(Nt,Ot,_t,Et,te,he,_t,Et,w.COLOR_BUFFER_BIT,w.NEAREST):xn?w.copyTexSubImage3D(ve,lt,te,he,be+$e,Nt,Ot,_t,Et):w.copyTexSubImage2D(ve,lt,te,he,Nt,Ot,_t,Et);tt.bindFramebuffer(w.READ_FRAMEBUFFER,null),tt.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else xn?T.isDataTexture||T.isData3DTexture?w.texSubImage3D(ve,lt,te,he,be,_t,Et,bt,ue,Ut,de.data):k.isCompressedArrayTexture?w.compressedTexSubImage3D(ve,lt,te,he,be,_t,Et,bt,ue,de.data):w.texSubImage3D(ve,lt,te,he,be,_t,Et,bt,ue,Ut,de):T.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,lt,te,he,_t,Et,ue,Ut,de.data):T.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,lt,te,he,de.width,de.height,ue,de.data):w.texSubImage2D(w.TEXTURE_2D,lt,te,he,_t,Et,ue,Ut,de);w.pixelStorei(w.UNPACK_ROW_LENGTH,ie),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,nn),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ts),w.pixelStorei(w.UNPACK_SKIP_ROWS,sn),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Tr),lt===0&&k.generateMipmaps&&w.generateMipmap(ve),tt.unbindTexture()},this.initRenderTarget=function(T){rt.get(T).__webglFramebuffer===void 0&&ft.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ft.setTextureCube(T,0):T.isData3DTexture?ft.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ft.setTexture2DArray(T,0):ft.setTexture2D(T,0),tt.unbindTexture()},this.resetState=function(){A=0,P=0,D=null,tt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Eo=new U;function Mn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Eo.copy(t),Eo[i]=0,Eo.normalize();let c=.5*o/(o+a),u=1-Eo.angleTo(n)/l;return Math.sign(Eo[e])===1?u*c:a/(o+a)+c+c*(1-u)}var Fl=class n extends In{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,u=new U(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=h.length/6,g=new U,m=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/x)){case 0:g.set(1,0,0),d[v+0]=Mn(g,c,"z","y",r,i),d[v+1]=1-Mn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),d[v+0]=1-Mn(g,c,"z","y",r,i),d[v+1]=1-Mn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),d[v+0]=1-Mn(g,c,"x","z",r,t),d[v+1]=Mn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),d[v+0]=1-Mn(g,c,"x","z",r,t),d[v+1]=1-Mn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),d[v+0]=1-Mn(g,c,"x","y",r,t),d[v+1]=1-Mn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),d[v+0]=Mn(g,c,"x","y",r,t),d[v+1]=1-Mn(g,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function ms(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}function Ge(n,t,e,i=0){let s=Math.cos(i),r=Math.sin(i);return(o,a,l,c,u,h,f,d,x=0,g=0,m=0)=>n(o,t+s*a+r*c,l,e+s*c-r*a,u,h,f,d,i+x,g,m)}function W_(){let n=new In,t=n.attributes.position;for(let e=0;e<t.count;e++)t.getY(e)>0&&(t.setX(e,t.getX(e)*.84),t.setZ(e,t.getZ(e)*.62-.04));return n.computeVertexNormals(),n}var Fh=new Qs;for(let n=0;n<10;n++){let t=n%2?.21:.5,e=Math.PI*n/5;Fh[n?"lineTo":"moveTo"](Math.sin(e)*t,Math.cos(e)*t)}Fh.closePath();var Md=new In,X_={box:Md,glow:Md,star:new po(Fh,{depth:1,bevelEnabled:!1}),cab:W_(),round:new Fl(1,1,1,1,.19),ball:new is(.5,12,9),rock:new so(.5),pole:new es(.5,.5,1,10),tyre:new es(.5,.5,1,24),tip:new io(.5,1,9),wheel:new mo(.45,.05,6,22),pane:new ri},q_=new ss,Y_=new Rn;function ur(n,t,e=!1){let i=new Map,s=new le,r=new Cn,o=new un,a=new U,l=new U,c=new Bt;function u(f,d,x,g,m,p,v,y,_=0,E=0,A=0){let P=i.get(f);P||(P={matrices:[],colors:[],count:0},i.set(f,P)),s.compose(a.set(d,x,g),r.setFromEuler(o.set(A,_,E,"YXZ")),l.set(m,p,v)),s.toArray(P.matrices,P.count*16),c.set(y).toArray(P.colors,P.count*3),P.count++}function h(){for(let[f,d]of i){let x=d.mesh;if(!x||x.instanceMatrix.count<d.count){x&&(n.remove(x),x.dispose());let[g,m]=t[f]||[f,f==="glow"||f==="star"?Y_:q_],p=e?2**Math.ceil(Math.log2(Math.max(d.count,16))):d.count;x=d.mesh=new jr(X_[g],m,p),x.setColorAt(0,c),x.frustumCulled=!e,n.add(x)}x.count=d.count,d.count&&(x.instanceMatrix.array.set(d.matrices),x.instanceColor.array.set(d.colors),x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0,e||x.computeBoundingSphere(),d.count=d.matrices.length=d.colors.length=0)}}return{put:u,flush:h,show(f){for(let{mesh:d}of i.values())d.visible=f}}}function Pi(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new to(i);return s.colorSpace=Ye,s.anisotropy=4,s}function Ol(n,t,...e){let i=n.createLinearGradient(0,0,0,t);return e.forEach((s,r)=>i.addColorStop(r/(e.length-1),s)),i}function Qt(n,t,...e){n.fillStyle=t,n.fillRect(...e)}function gs(n,t,e,i,s,r,o){n.fillStyle=r,n.font="900 "+s+'px "Noto Serif CJK SC",serif',n.textAlign="center",n.textBaseline="middle",n.fillText(t,e,i,o)}function Sd(n){let t=ms(12),e=Pi(2048,2048,(s,r,o)=>{Qt(s,"#35425b",0,0,r,o);for(let a=0;a<11500;a++)Qt(s,t()<.5?"#17172f26":"#a1bfd315",t()*r,t()*o,t()*60,t()*12);s.translate(r/2,o/2),s.scale(r/40,o/40);for(let a=0;a<4;a++){s.rotate(Math.PI/2),Qt(s,"#ce9759",-.065,11,.13,10);for(let l=0;l<9;l++)Qt(s,"#abb8c5",-6+l*1.4,8,.69,1.95);Qt(s,"#a9b4c4",-6.8,10.65,13.6,.11),Qt(s,"#93a7bc",7.04,7,.12,14);for(let l of[2.55,4.04,5.46,6.98]){Qt(s,"#0d18323b",l,0,.34,20);for(let c=0;c<1800;c++)Qt(s,t()<.7?"#20264126":"#c6edf224",l+t()*.61-.14,t()*20,.04,.22)}for(let l=0;l<6e3;l++)Qt(s,"#bfdbed28",7.6-Math.pow(t(),3)*1.42,7.4+t()*13,t()*.28,.07);for(let l=0;l<4900;l++)Qt(s,"#17162728",t()*20,t()*20,t()*.3,.05);for(let l=0;l<14;l++){let c=t()*7,u=t()*18;s.beginPath(),s.moveTo(c,u);for(let h=0;h<9;h++)s.lineTo(c+=t()*.45-.15,u+=t()*.32);s.lineWidth=.026,s.strokeStyle="#161f3577",s.stroke()}Qt(s,Ol(s,19,"#8ea1bf","#dae4ed"),7.48,7.48,13,13);for(let l=0;l<2e3;l++)Qt(s,"#646a8730",7.5+t()*12.5,7.5+t()*12.5,t()*.31,.055)}});e.wrapS=e.wrapT=ji,e.repeat.set(5,5);let i=new Ie(new ri(200,200),new Rn({map:e}));return i.rotation.x=-Math.PI/2,n.add(i),i.material}function bd(){let n={},t=ms(121),e=(a,l={})=>["pane",new Rn({map:a,...l})],i=Pi(256,128,(a,l,c)=>{Qt(a,Ol(a,c,"#7592ae","#3b5876","#1d304b","#162032"),0,0,l,c);for(let u of[0,118,143,161,229])a.beginPath(),a.moveTo(u,0),a.lineTo(u+76,128),a.lineTo(u+112,128),a.lineTo(u+24,0),a.fillStyle="#adddff18",a.fill();for(let u=0;u<6;u++)Qt(a,"#ffd38546",u*44,39+t()*25,t()*7,t()*8)});n.glass=["cab",new Rn({map:i})];let s=Pi(512,512,(a,l,c)=>{Qt(a,"#aa9b98",0,0,l,c);for(let u=0;u<32;u++)for(let h=-1;h<8;h++){let f=h*64+u%2*32,d=u*16,x=Math.floor(t()*52+188);Qt(a,"rgb("+x+","+(x-7)+","+(x-9)+")",f,d,62,14),Qt(a,"#653d372e",f,d,62,2)}for(let u=0;u<9e3;u++)Qt(a,"#42281b16",t()*512,t()*512,t()*7,t()*4)});s.wrapS=s.wrapT=ji;let r=new ss({map:s});r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    vMapUv=vec2(p.x+p.z,p.y)/4.;`)},n.brick=["box",r];for(let a of[!1,!0])n[a?"warm":"cold"]=e(Pi(192,224,(l,c,u)=>{if(Qt(l,Ol(l,u,...a?["#ffd17b","#ffeaac","#d17943","#87392c"]:["#7796bc","#303f5c","#152238"]),0,0,c,u),a){for(let h=0;h<15;h++)Qt(l,"#92392024",t()*c,0,t()*20,224);for(let h=0;h<12;h++)Qt(l,"#4120357a",t()*c,150+t()*60,t()*22,96);Qt(l,"#fffbda",56,64,80,9)}else l.fillStyle="#d3f5ff19",l.beginPath(),l.moveTo(0,185),l.lineTo(120,0),l.lineTo(163,0),l.lineTo(10,224),l.fill();for(let h of[0,91,183])Qt(l,"#282635",h,0,9,u);for(let h of[0,49,215])Qt(l,"#2b2937",0,h,c,9);Qt(l,"#130d2359",0,0,c,22)}));for(let[a,l,c]of[["shade",.84,!1],["pool",.76,!0],["halo",.68,!0],["mist",.32,!1]])n[a]=e(Pi(128,128,(u,h,f)=>{let d=u.createRadialGradient(64,64,0,64,64,64);for(let[x,g]of[[0,1],[.23,a==="halo"?.4:.84],[.6,.22],[1,0]])d.addColorStop(x,"rgba(255,255,255,"+g*l+")");Qt(u,d,0,0,h,f)}),{transparent:!0,depthWrite:!1,blending:c?_o:ei});function o(a,l,c,u,h,f,d,x="#932833",g="#ffe6a2",m=0){let p=l+x+g;if(!n[p]){let v=d>f*1.4,y=v?128:Math.round(144*f/d),_=v?Math.round(128*d/f):144;n[p]=e(Pi(y,_,(E,A,P)=>{Qt(E,x,0,0,A,P),Qt(E,Ol(E,P,"#ffffff24","#00000000","#14091646"),0,0,A,P),E.strokeStyle=g,E.lineWidth=3,E.strokeRect(6,6,A-12,P-12),E.shadowColor="#21121a",E.shadowOffsetY=5,E.shadowBlur=6,v?Array.from(l).forEach((D,b)=>gs(E,D,A/2,(b+.53)*P/l.length,94,g,A*.83)):gs(E,l,A/2,P*.53,100,g,A*.9)}))}a(p,c,u,h,f,d,1,16777215,m)}for(let a of[!1,!0])n[a?"movie":"poster"]=e(Pi(256,384,(l,c,u)=>{if(Qt(l,"#e7cd98",0,0,c,u),Qt(l,a?"#153955":"#ad2820",9,9,c-18,u-18),l.fillStyle=a?"#d56b33":"#ffce64",l.beginPath(),l.arc(128,154,96,0,2*Math.PI),l.fill(),gs(l,a?"\u591C \u73ED":"1996",128,48,43,"#fff3bb",214),a){for(let h=0;h<13;h++){let f=106+t()*108;Qt(l,"#121c37",9+h*18,f,18,271-f);for(let d=0;d<4;d++)Qt(l,"#ffc678",12+h*18,f+7+d*12,6,5)}gs(l,"\u4ECA \u665A \u653E \u6620",128,295,37,"#ffe5bd",212)}else l.save(),l.translate(128,153),l.rotate(-.785),Qt(l,"#d42e1d",-74,-74,148,148),l.restore(),gs(l,"\u798F",128,154,125,"#ffdfa0",153),gs(l,"\u65B0 \u6625 \u8054 \u6B22",128,295,41,"#ffe3ae",205);gs(l,a?"20 : 15":"\u677E\u5317\u5DE5\u4EBA\u6587\u5316\u5BAB",128,341,27,"#ffdb87",221)}));return n.clock=e(Pi(256,256,a=>{Qt(a,"#312332",0,0,256,256),a.translate(128,128),a.beginPath(),a.arc(0,0,121,0,Math.PI*2),a.fillStyle="#ffe4a3",a.fill();for(let l=0;l<12;l++)a.rotate(Math.PI/6),Qt(a,"#452d29",-5,-113,10,22);a.rotate(Math.PI/3),Qt(a,"#321e28",-5,-85,10,90),a.rotate(-Math.PI),Qt(a,"#321e28",-8,-67,16,74)})),{materials:n,sign:o}}var Ae=1645094,Oh=1381671,fr=4730412,Z_=16756857,Bl=16760386,Dn=12306391,J_=[[4285011,2570567,2371635,10038822],[11361586,4733252,5386023,11871001],[4351385,2767966,1586260,15177002],[12991527,3616067,15188118,15975538],[2384743,2696766,6960165,13595974],[6504540,2629944,10177857,14459256]];function xs(n,t,e,i,s,r,o,a=!0,l=1,c=!1){let u=Ge(n,t,e,i),[h,f,d,x]=J_[s];c&&(l*=.62+.32*Math.sin(r),u("box",0,1.56,.165,.39,.067,.102,16772047),u("box",.145,1.57,.219,.068,.037,.008,11223348));let g=Math.sin(r)*.29*l,m=Math.abs(g)*.21+.011*Math.sin(o*3),p=(_,E,A,P,D,b,S,L,V=0,I=0,F=0)=>u(_,E,A+m,P,D,b,S,L,V,I,F),v=(..._)=>p(a?"round":"box",..._),y=(..._)=>p(a?"ball":"rock",..._);u("shade",0,.026,0,1.53,1.12,1,1183523,0,0,-Math.PI/2);for(let _ of[-1,1]){let S=function(L,V,I,F,z){u("round",_*.134,(L+I)/2,(V+F)/2,z,Math.hypot(I-L,F-V)+.095,z,f,0,0,Math.atan2(F-V,I-L))},E=_*g,A=Math.max(0,-_*Math.cos(r))*.177*l,P=E+.055;u("round",_*.134,.105+A,P,.211,.194,.35,Ae),u("box",_*.134,.04+A,P,.218,.061,.353,Oh);let D=.45+A*.58,b=E*.55+A*.69;S(.15+A,E,D,b,.204),S(D,b,.87+m,0,.236),v(_*.333,1.157,E*.44,.215,.397,.282,h,0,_*.14,-E*1.65),v(_*.367,.923+Math.abs(E)*.18,E+.061,.196,.32,.241,h,0,-_*.08,-E*1.7-.3),y(_*.356,.756+Math.abs(E)*.41,E*1.31+.132,.173,.205,.185,fr),a&&(v(_*.364,.85+Math.abs(E)*.247,E*1.13+.096,.202,.061,.237,f,0,0,-E*1.7-.3),v(_*.2,1.32,0,.19,.033,.24,s===0?2375726:h),s||v(_*.212,1.344,0,.11,.018,.044,Bl))}if(v(0,1.045,0,.591,.645,.399,h),v(0,.889,0,.6,.087,.418,s===2?1648965:fr),v(0,.89,.219,.124,.081,.03,s===0?Bl:Dn),y(0,1.356,0,.625,.195,.491,x),y(0,1.419,0,.55,.151,.45,x),a){v(.153,1.234,-.219,.154,.397,.06,x,0,.29),v(0,1.133,.194,.03,.36,.025,f);for(let _ of[-1,1]){v(_*.151,1.117,.208,.164,.161,.041,h),v(_*.151,1.163,.236,.179,.043,.024,f);for(let E=0;E<3;E++)y(_*.051,1.002+E*.11,.215,.026,.026,.022,s===0?Bl:Dn)}if(s===2){v(-.18,.854,-.248,.278,.266,.139,fr),v(-.176,1.038,-.245,.062,.303,.058,Dn,0,.219);for(let _ of[-1,1])v(-.218+.062*_,1.182,-.245,.054,.11,.057,Dn,0,.218-_*.31)}else s===0&&(v(.234,.951,-.221,.135,.287,.118,Ae),v(.258,1.154,-.236,.019,.18,.019,Oh),v(0,1.134,-.211,.606,.084,.035,fr,0,.58))}if(s===1){v(-.147,1.191,.215,.169,.425,.065,x,0,-.245),v(-.18,1.053,.252,.163,.029,.035,16760163,0,-.245);for(let _ of[-1,1])v(_*.238,1.568,.132,.044,.17,.084,d)}if(s===2){for(let _ of[-1,1])v(_*.181,1.176,.222,.061,.335,.046,f);v(0,1.042,.236,.389,.252,.057,f),v(.075,1.081,.276,.031,.146,.027,Dn)}v(0,1.622,.018,.474,.471,.456,Z_),y(0,1.668,-.091,.534,.539,.398,Ae),y(0,1.566,.249,.086,.085,.072,15631954),v(0,1.484,.247,.094,.018,.013,8011060);for(let _ of[-1,1])y(.105*_,1.621,.246,.042,.072,.026,Ae),a&&(v(.105*_,1.686,.248,.099,.026,.019,fr,0,.091*_),y(.15*_,1.548,.242,.086,.042,.019,15959653)),v(_*.251,1.627,-.016,.094,.249,.292,d);y(0,1.817,0,.646,.396,.622,d),v(0,1.808,.167,.562,.193,.275,d),s===1&&v(0,1.848,.304,.497,.129,.021,9331273),s===0?(v(0,1.741,.26,.498,.047,.24,Ae),y(0,1.851,.31,.119,.138,.032,Bl),y(0,1.854,.323,.082,.098,.031,14361365)):s===2?v(0,1.775,.303,.485,.041,.225,d):s>2&&y(0,2.016,0,.171,.18,.17,x)}function Td(n,t,e,i,s){for(let[r,o,a,l]of[[0,1,.22,Oh],[.11,.66,.052,Dn],[.14,.51,.024,3683656],[.16,.32,.029,Dn]])n("tyre",e*(i+r),s,t,s*2*o,a,s*2*o,l,0,Math.PI/2)}function zl(n,t,e,i,s,r,o=!1,a=!1,l=100){let c=Ge(n,e,i,s),u=(...h)=>c("box",...h);c("shade",0,.022,0,3.65,7,1,526105,0,0,-Math.PI/2),c("shade",0,.023,0,2.75,5.44,1,460058,0,0,-Math.PI/2),c("round",0,.584,0,1.806,.583,4.48,r),u(0,.466,0,1.8,.296,4.29,r),u(0,.855,-.019,1.791,.101,4.124,r),c("glass",0,1.172,-.219,1.72,.562,2.722,16777215),c("round",0,1.46,-.324,1.48,.105,1.756,r),c("round",0,1.507,-.341,1.39,.034,1.58,13096685);for(let h of[-1,1]){for(let f of[-1,1])Td(c,1.425*f,h,.846,.344),c("box",h*.791,1.17,-.246+f*1.104,f>0?.076:.149,.753,f>0?.091:.22,r,0,h*.236,f>0?-.796:.696),u(h*.904,.667,f*.046,.013,.384,.021,fr),u(h*.914,.766,f*.59-.47,.029,.046,.158,Ae);if(u(h*.799,1.16,-.127,.068,.55,.113,Ae,0,h*.24),u(h*.751,1.368,-.31,.031,.038,1.72,5399681),u(h*.909,.521,0,.028,.089,2.193,Ae),u(h*.91,.875,-.104,.03,.044,2.855,Dn),u(h*.93,.946,.781,.264,.055,.076,Ae),c("round",h*1.03,.993,.786,.224,.154,.117,Ae),u(h*1.03,.994,.725,.181,.106,.024,Dn),u(0,.391,h*2.199,1.851,.169,.189,Ae),u(0,.43,h*2.285,1.802,.029,.019,Dn),u(h*.583,.68,2.229,.533,.243,.038,Ae),(l>=70||h===1)&&c("glow",h*.557,.68,2.258,.39,.163,.027,16775875),c("glow",h*.794,.68,2.253,.079,.162,.028,16745756),c("glow",h*.599,.678,-2.237,.456,.185,.041,a?16728627:13179158),a&&(c("halo",h*.599,.676,-2.309,1.335,1.087,1,16721174,Math.PI),c("pool",h*.573,.036,-2.461,1.84,2.594,1,16131598,0,0,-Math.PI/2)),c("glow",h*.41,.68,-2.26,.078,.137,.023,16757331),(l>=70||h===1)&&c("halo",h*.57,.67,2.303,1.36,1.16,1,16756549),c("pool",h*.68,.018,4.43,2.459,6.62,1,16756296,-h*.065,0,-Math.PI/2),c("pool",h*.66,.017,-2.65,1.4,2.7,1,12395041,0,0,-Math.PI/2),o){u(h*.917,.628,-.1,.018,.107,2.135,Ae);for(let f=0;f<16;f++)u(h*.929,.628+(f%2-.5)*.055,f*.133-1.101,.012,.052,.11,16777215);t(c,"\u51FA\u79DF",h*.926,.756,.359,.432,.169,"#186052","#fff3be",h*Math.PI/2),t(c,"TAXI",0,1.666,-.264+h*.143,.578,.219,"#ffdf5b","#251c18",h===1?0:Math.PI),t(c,"\u677E A\xB71966",0,.487,h*2.301,.492,.156,"#19457c","#fcf9df",h===1?0:Math.PI)}}u(0,.68,2.245,.647,.218,.031,Ae);for(let h=0;h<3;h++)u(0,.609+.07*h,2.265,.574,.016,.017,Dn);for(let h of[-1,1])u(h*.341,.925,1.146,.547,.027,.042,Ae,-.157),u(h*.472,.916,1.575,.026,.019,.163,Ae);if(l<100){for(let h=0;h<5;h++)u(-.6+h*.055,.912,1.8,.025,.012,.38-h*.047,5128515,.7);for(let h of[-1,1])for(let f=0;f<3;f++)u(h*.93,.76+f*.031,-1.51,.021,.022,.49-f*.103,5719096,0,0,.14);l<70&&u(-.45,.974,1.676,.85,.094,1.12,r,.04,.092,-.15),l<40&&u(-.18,.28,2.36,1.89,.15,.13,Ae,.18,.13)}o&&u(0,1.639,-.264,.59,.249,.266,16758808)}function wd(n,t,e,i,s){let r=Ge(n,e,i,s);r("shade",0,.019,0,4.8,12,1,789542,0,0,-Math.PI/2),r("round",0,1.66,0,2.53,2.692,9.45,16772541),r("box",0,.914,0,2.558,1.091,9.286,1544070),r("box",0,1.27,0,2.57,.089,9.295,14261320),r("round",0,2.974,0,2.399,.144,8.971,15069183),r("box",0,.462,4.673,2.431,.189,.192,Ae);for(let o of[-1,1]){for(let a of[-1,1])r("box",o*.57,2.007,a*4.697,1.074,.975,.066,2241869),Td(r,a*2.99,o,1.216,.491);for(let a=0;a<7;a++)r("box",1.272*o,2.054,-3.7+a*1.225,.034,.964,1.102,2307927),r("box",1.291*o,2.319,-3.7+a*1.225,.028,.23,1.066,5466249);r("glow",o*.912,.911,4.68,.281,.232,.103,16776357),r("pool",o*.984,.025,6.1,3,6,1,16758108,0,0,-Math.PI/2),t(r,"\u677E \u5317 \u516C \u4EA4",o*1.297,.929,0,2.37,.466,"#146761","#fff8cb",o*Math.PI/2)}t(r,"1 \u8DEF\u3000\u706B\u8F66\u7AD9",0,2.728,4.709,1.703,.346,"#ffefbe","#9d2819")}function Ed(n,t,e,i){let{x:s,z:r,angle:o}=e;zl(n,t,s,r,o,15922164,!1,!e.path.length);let a=Ge(n,s,r,o);a("box",0,1.59,-.24,1.34,.12,.32,Ae);for(let l of[-1,1]){a("box",l*.915,.57,0,.022,.25,2.02,1594258),t(a,"\u516C \u5B89",l*.94,.661,.23,.72,.32,"#eff2f3","#15437a",l*Math.PI/2);let c=Math.sin(i*9)*l>0,u=l>0?16721952:2717695;if(a("glow",l*.37,1.73,-.24,.61,.18,.29,c?u:3289665),c){for(let h of[0,Math.PI])a("halo",l*.37,1.78,-.24,3.5,3.5,1,u,h);a("pool",l*1.7,.047,0,5,7,1,u,0,0,-Math.PI/2)}}}var Pe=15857151,ci=10392978,ge=2369336,Li=16768158,dr=11416353,kl=2380394,Ce=Math.PI;function Ad(n,{materials:t,sign:e}){let i=ms(1996),s=[],r=[];function o(u,h,f,d,x,g,m,p=2){let v=Ge(u,h,f,d),y=(...I)=>v("box",...I),_=(I,F,z,N,q,B)=>y(I,F,z,N,q,.105,B),E=(I,F,z,N,q,B,st,mt)=>{_(F,z,N,q+.13,B+.13,ge),e(v,I,F,z,N+.057,q,B,st,mt)},A=(I,F,z,N,q)=>{y(0,I,N,F,.317,z,q),y(0,I+.197,N,F+.1,.139,z+.124,Pe);for(let B=0;B<F*2;B++){let st=i();v("tip",i()*(F-.15)-F/2+.06,I-.14,N+z/2,.089,.15+.49*st,.087,12969727,0,0,Ce)}},P=(I,F,z)=>{y(I,F+.458,z,.033,.58,.033,ge),v("ball",I,F,z,.758,.735,.758,11995915);for(let N=0;N<10;N++){let q=N*Ce/5;v("ball",I+.173*Math.sin(q),F,z+.173*Math.cos(q),.469,.669,.469,16723988)}for(let N of[-1,1])v("pole",I,F+.346*N,z,.342,.106,.342,16755483);v("pole",I,F-.528,z,.112,.283,.112,dr),v("halo",I,F,z+.421,2.451,2.451,1,16729358),v("pool",I,.011,z,4,5,1,15813139,0,0,-Ce/2)},D=(I,F,z,N,q=i()<.53,B=.09)=>{_(I,F,B-.056,z+.217,N+.227,4272698),v(q?"warm":"cold",I,F,B+.005,z,N,1,Pe),y(I,F-N/2-.07,B,z+.367,.123,.328,ci),y(I,F-N/2+.012,B+.143,z+.31,.062,.155,Pe),q&&F<4&&v("pool",I,.013,1,z*2.4,6.9,1,16751161,0,0,-Ce/2)},b=(I,F=.026)=>{_(I,1.343,F,1.761,2.694,ge);for(let z of[-1,1])_(I+z*.402,1.306,F+.073,.778,2.517,7815466),v("warm",I+z*.407,1.71,F+.134,.634,1.466,1,Pe),y(I+z*.115,1.09,F+.193,.044,.415,.077,Li);y(I,.096,F+.184,2,.182,.538,ci),v("pool",I,.012,F+1.018,4.135,5.801,1,15961901,0,0,-Ce/2)},S=m===0||m===5,L=p*3.24+1.293,V=[13396299,10041392,9853766,8027779,15256732,13870963,14147522,9782581,10766128,12941393,12816487,9261382,10126432,12280130][m]??(i()>.4?12081724:12095091);v("brick",0,L/2,-g/2,x,L,g,V),y(0,.379,-g/2,x+.052,.758,g+.052,5327192),A(L,x+.482,g+.487,-g/2,S?Li:ge),p>1&&y(0,4.041,-g/2,x+.171,.205,g+.167,S?Li:ci);for(let I of[-1,1]){let F=I===-1&&m===0||I===1&&(m===1||m===7),z=Ge(v,I*x/2,-g/2,I*Ce/2);for(let N=0;N<p;N++)if(!(F&&N===0))for(let q=1;q<=Math.floor(g/2.35);q++){let B=g*(q/(1+Math.floor(g/2.35))-.5),st=N*3.24+2.043;z(i()<.38?"warm":"cold",B,st,.04,1.285,1.793,1,Pe),z("box",B,st-.942,.102,1.548,.151,.245,Pe)}v("pole",I*(x/2-.19),L/2,.12,.135,L,.135,6502193);for(let N=0;N<p;N++)y(I*(x/2-.19),.991+3.24*N,.129,.205,.072,.159,ge)}if(p>2){v("brick",-1.207,L+1.113,-g*.59,3.317,1.906,2.981,10113599),y(-1.207,L+2.117,-g*.59,3.532,.198,3.259,Pe);for(let I=0;I<3;I++)v("pole",1.427+I*.541,L+.828,-g*.692,.336,1.559,.336,ci),v("pole",1.427+I*.541,L+1.531,-g*.692,.471,.157,.471,ge)}if(m===0||m===1||m===7){let I=Ge(v,(m===0?-1:1)*(x/2+.091),-g*.487,m===0?-Ce/2:Ce/2);e(I,m===7?"\u5B89 \u5168 \u751F \u4EA7\u3000\u4EBA \u4EBA \u6709 \u8D23":m===0?"\u6B22\u3000\u5EA6\u3000\u6625\u3000\u8282":"\u5F55\u3000\u50CF\u3000\u653E\u3000\u6620",0,3.647,0,m===7?11:6.377,.83,"#9a3022","#ffcc88");for(let z of[-1,1])I("box",z*1.387,1.697,.135,1.27,1.931,.134,ge),I(z<0?"poster":"movie",z*1.387,1.697,.21,1.103,1.752,1,Pe)}if(m!==7)for(let I=1;I<p;I++){let F=Math.floor(x/2.41);for(let z=0;z<F;z++){let N=(z-(F-1)/2)*x/F,q=2.363+I*3.24;if(D(N,q,1.46,1.971),(m===11||m===-1)&&z%3===0){y(N,q-.916,.481,2.058,.279,1.052,ci);for(let B=-4;B<=4;B++)y(N+B*.22,q-.481,.963,.043,.8,.043,ge);y(N,q-.068,.963,2.09,.093,.137,Pe)}}}if(S){for(let I of[-1,1]){D(I*x*.345,1.793,1.695,2.193,!0),m===5&&b(I*3.04);for(let F of[.223,.45]){let z=x*F*I;v("pole",z,3.811,.656,.546,7.223,.546,Li);for(let N of[.371,7.35])y(z,N,.656,.747,.465,.741,14398856)}P(I*(x*.333),3.192,1.13)}for(let I=0;I<3;I++)y(0,.081+I*.147,.916-I*.28,x-.199,.16,2.25-I*.54,9993073);b(0,.234),A(7.732,x+.428,2.107,.776,Li);for(let I=0;I<18;I++)y(0,8+I*.105,.682,x*(1-I/18),.111,1.549,dr);for(let I of[-1,1]){let F=Math.atan2(1.975,x/2);y(I*x/4,8.973,.713,Math.hypot(x/2,1.975)+.393,.245,1.993,Pe,0,-I*F)}m===0?(v("star",0,8.688,1.494,1.26,1.26,.177,16764749),v("halo",0,8.62,1.61,3,3,1,16746533)):(y(0,9.301,-.62,2.855,4.62,3.774,11688246),y(0,11.656,-.62,3.233,.239,4.033,Pe),v("clock",0,10.063,1.583,2.571,2.571,1,Pe)),E(qt[m].sign,0,4.083,1.21,Math.min(8,x-.202),1.287);for(let I=-8;I<=8;I++)v("glow",I*.421,3.359,1.209,.086,.089,.103,16767610)}else if(m===7){for(let I=-2;I<=2;I++)D(I*3.13,6.335,2.289,3.179,!0);for(let I of[-1,1]){y(I*1.724,2.107,.107,3.415,4.211,.187,kl);for(let F=0;F<6;F++)y(I*(.333+.55*F),2.107,.228,.074,4.151,.06,ge);D(I*6.15,2.1,2.986,2.613,!0)}E(qt[m].sign,0,8.834,.167,9,1.45);for(let I=0;I<4;I++){let F=-6+I*4;y(F,L+.79,-g/2,4.29,.235,g+.386,Pe,0,.394),_(F+.529,L+.598,-.032,2.992,1.124,9586745)}}else if(m===9||m===10||m===12)if(D(0,2.094,x-1.473,1.71,!0),A(3.07,x+.612,1.849,.513,dr),E(qt[m].sign,0,3.735,.358,5,.915,m===10?"#1d6463":"#ae241c"),m===9)for(let I of[-1.706,1.706])y(I,1.371,.893,1.387,2.729,1.377,dr),v("cold",I,1.325,1.589,1.14,2.069,1,Pe),E("\u7535 \u8BDD",I,2.537,1.611,1.31,.374,"#fff1bb","#b11914"),y(I,2.771,.893,1.477,.11,1.457,Pe),y(I+.452,1.307,1.66,.077,.508,.083,a);else{y(0,.913,.303,x-.549,1.511,.697,m===12?kl:1531474);for(let I=-3;I<=3;I++){E(m===10?["\u8BFB\u8005","\u665A\u62A5","\u753B\u520A"][Math.abs(I)%3]:I+"\u8DEF",I*.92,1.404,.71,.836,.404,I%2?"#eee1b3":"#ccd8d3",I%2?"#c63d29":"#184476");for(let F=0;F<4;F++)_(I*.92,1.16-.073*F,.706,.802,.067,F%2?11643284:Pe)}}else if(m===3){_(0,1.523,.114,5.442,3.044,ge);for(let I=0;I<15;I++)y(0,.178+I*.19,.231,5.201,.17,.171,5792363);E(qt[m].sign,0,3.654,.264,6.736,1.018,"#cfbc8b","#8a190d");for(let I=0;I<4;I++)v("tyre",-2.486,.169+I*.291,1,.953,.287,.953,l)}else{b(0,.078);for(let I of[-1,1])D(I*x*.316,1.832,x*.235,1.939,m>=0||i()>.42);if(m>=0){let I=[4,6,11,13].includes(m);if(E(qt[m].sign,0,3.69,.389,x-.62,1.048,I?"#135067":"#ab2018",I?"#eeffc9":"#ffdf7e"),m===6)for(let F=0;F<2;F++)v("glow",0,L+.829,0,F?.52:1.792,F?1.792:.52,.374,16721957);if([8,1,2].includes(m)){for(let F=0;F<18;F++){let z=x*((F+.5)/18-.5);y(z,3.052,.657,x/18,.105,1.434,F%2?dr:Li,0,0,.236),_(z,2.789,1.326,x/18,.235,F%2?dr:Li)}for(let F of[-1,1])P(F*3.353,2.175,1.401)}if(m===1||m===8||m===13){let F=m===1?"\u5F55\u50CF\u5385":m===8?"\u6C34\u997A":"\u6D74\u6C60";y(x/2-.477,5.472,1.02,.282,3.94,1.411,ge);for(let z of[-1,1])e(v,F,x/2-.477+z*.149,5.472,1.02,1.365,3.85,"#c72a21","#ffeda3",z*Ce/2)}}}}let a=13819621,l=2170923;function c(u,h,f,d){let x=Ge(u,h,f);x("pole",0,d/2,0,2.156,d,2.156,8402985);for(let g=0;g<3;g++)x("pole",0,d-1-g*2.292,0,2.195,1.073,2.195,15257008);for(let g=0;g<d;g+=1.87)x("pole",0,g,0,2.233,.113,2.233,ge);x("pole",0,d,0,2.314,.342,2.314,ge),s.push({x:h,z:f,h:d})}for(let u of[-60,-20,20,60])for(let h of[-60,-20,20,60]){let f=ur(n,t),d=f.put;r.push({x:u,z:h,block:f}),d("shade",u,.008,h,32,32,1,1642798,0,0,-Ce/2);for(let x of Vt.filter(g=>g.bx===u&&g.bz===h)){let{id:g}=x,m=x.big?g===7?3:2:[1,2,3,9,10,12].includes(g)?1:[0,4,8,13].includes(g)?2:[6,11].includes(g)?4:2+Math.floor(i()*4),p=x.face===1?0:Ce;if(o(d,x.x,x.z,p,x.big?16:8.097,x.big?16:7.94,g,m),g<0){let v=Ge(d,x.x,x.z,p);v("box",0,3.414,.22,4.841,.928,.29,ge),e(v,x.name,0,3.414,.375,4.721,.799,x.key%2?"#285859":"#893428","#ffe6a2"),e(v,x.address,1.177,1.977,.11,.623,.294,"#153a64","#fcffff"),v("glow",0,2.802,.291,.648,.073,.231,16767891)}g===7&&(c(d,u-6,h-4,23),c(d,u+3,h-4,27))}Math.abs(u)===60&&h===-60&&c(d,u,h,24),u===-60&&h===-20&&wd(d,e,ws.x,ws.z,ws.angle),$_(d,u,h,i),f.flush()}return{vents:s,blocks:r}}function $_(n,t,e,i){for(let s=0;s<4;s++){let r=s*Ce/2,o=Math.sin(r),a=Math.cos(r),l=Ge(n,t+o*12,e+a*12,r);for(let h=-5;h<=5;h++)l("box",h*2.1,.046,.408,2.073,.109,.268,ci),h%3===0&&l("rock",h*2.1,.083,.18,1.6+i(),.49,.775,Pe);let c=Po(t,e,s);l("pole",c,3.156,0,.159,6.375,.159,ge),l("pole",c,.558,0,.281,1.21,.281,ge),l("pole",c,6.203,.863,.101,2.044,.101,ge,0,0,1.295),l("box",c,6.421,1.932,.489,.214,.946,ge),l("glow",c,6.302,1.932,.437,.112,.857,16772267);for(let h of[0,Ce/2,Ce,Ce*1.5])l("halo",c,6.225,1.932,4.28,4.28,1,16754501,h);if(l("pool",c,.009,1.4,10.3,12.1,1,16225072,0,0,-Ce/2),s%2===0){l("pole",0,4.105,0,.227,8.309,.227,6374971),l("box",0,7.45,0,.153,.162,2.705,ge);for(let h of[-1,1]){l("pole",0,7.629,h,.128,.334,.128,Li);for(let f=0;f<12;f++){let d=g=>7.74-.039*g*(12-g),x=d(f+1)-d(f);l("pole",(f+.5)*40/12,(d(f)+d(f+1))/2,h,.037,Math.hypot(40/12,x)+.034,.037,ge,0,-Math.atan2(40/12,x))}}}l("shade",7,.016,-.48,3.61,2.629,1,1513783,0,0,-Ce/2),l("pole",7,1.831,-.48,.236,3.681,.236,3483437);for(let h=0;h<7;h++){let f=h*2.4,d=Ge(l,7,-.48,f),x=2.548+h*.34;d("pole",.571,x,0,.108,2.298,.108,4730937,0,-.536),d("pole",1.518,x+.943,0,.059,1.662,.059,4730937,0,-.983),d("pole",1.237,x+1.539,0,.069,1.547,.069,4730937,0,-.196),d("rock",1.533,x+1.068,0,.88,.143,.196,Pe,0,.562)}if(s!==0||t===60&&e===-20)continue;let u=Ge(l,1.129,-2.966,-.213);for(let h of[-1,1]){u("wheel",h*.581,.352,0,.704,.704,.683,ge),u("wheel",h*.581,.352,0,.641,.641,.272,ci);for(let f=0;f<6;f++)u("box",h*.581,.352,0,.61,.012,.012,ci,0,f*Ce/6);u("pole",h*.332,.583,0,.053,.663,.055,ge,0,h*.791),u("pole",h*.154,.543,0,.048,.59,.048,kl,0,-h*.598)}u("box",-.069,.803,0,.914,.048,.043,kl),u("box",.518,.698,0,.056,.808,.051,ge,0,.201),u("box",.428,1.077,0,.081,.043,.53,ge),u("round",-.268,.921,0,.291,.124,.214,5582110),u("box",-.613,.756,0,.468,.041,.216,ci),u("shade",0,.018,0,2.794,.664,1,1445410,0,0,-Ce/2)}}var Sn=2433323,tn=8469795,Di=14850885,_s=16769192,hi=16774095,vs=11281950,pr=8885402,ys=2122076,Vl=[vs,Di,pr,hi,ys,14374438],mr=Math.PI;function K_(n,t,e,i,s,r){let o=Ge(n,e.x,e.z),a=(...g)=>o("box",...g),l=(...g)=>o("round",...g),c=(...g)=>o("pole",...g),u=(g,m,p,v,y,_,E="#88301c")=>t(o,g,m,p,v,y,_,E,"#fff4bc"),h=e.kind;o("shade",0,.028,0,e.w*3.07,e.l*3.16,1,2627110,0,0,-mr/2);function f(g=2.21,m=1.13){for(let p of[-1,1])for(let v of[-1,1])a((g/2-.14)*p,.468,(m/2-.125)*v,.116,.94,.116,tn);a(0,.936,0,g,.128,m,11627321),a(0,.838,0,g-.061,.09,m-.067,tn)}function d(g,m,p){for(let v=0;v<4;v++){let y=(s*.61+v*.25)%1;o("mist",g+.119*Math.sin(s+y*4),m+.938*y,p,.47+y*.45,.62,1,hi)}}function x(g,m,p,v){c(g,m+.212,p,.156,.414,.156,v),c(g,m+.458,p,.078,.144,.078,v),c(g,m+.265,p,.161,.138,.161,_s),c(g,m+.541,p,.086,.035,.086,vs)}switch(h){case"\u5E55\u5E03":if(a(0,1.997,0,5.28,2.775,.248,Sn),o("glow",0,2,.137,4.494,2.404,.025,r?16770467:7703457),r){o("glow",1.21,2.521,.171,.5,.5,.047,16742456,0,mr/4);for(let g=-7;g<=7;g++){let m=.25+.224*(1+Math.cos(g*3));a(g*.287,1.392+m*.5,.171,.288,m,.038,5464697),g%3===0&&a(g*.287,1.82,.176,.105,.97,.034,5464697)}a(0,1.003,.182,4.407,.22,.032,5783862);for(let g=0;g<7;g++){let m=(s*.759+g*.612)%4.284-2.142;a(m,1.278,.213,.576,.357,.041,Sn);for(let p=-1;p<=1;p++)o("glow",m+p*.168,1.317,.24,.098,.088,.015,16764793);for(let p of[-1,1])a(m+p*.167,1.088,.231,.119,.121,.039,Sn,0,s*2.842)}u("\u677E \u5317 \u8BB0 \u5FC6",-.34,2.631,.225,2.075,.542,"#292939")}else u("\u4ECA \u665A \u653E \u6620",0,2.006,.204,1.844,.413,"#332a30");for(let g of[-1,1])for(let m=0;m<(r?2:5);m++)c(g*(2.76-m*.263),1.87,.272,.341,3.521,.346,m%2?vs:8657176);a(0,.226,.134,5.635,.452,.62,tn);break;case"\u957F\u6905":case"\u6C99\u53D1":case"\u5EA7\u6905":for(let g=0;g<(h==="\u5EA7\u6905"?2:1);g++){let m=g*1.06-.478,p=h==="\u957F\u6905"?11954738:h==="\u6C99\u53D1"?ys:vs;for(let v=-1;v<=1;v++)a(v*.871,.258,m,.625,.488,.579,Sn),l(v*.871,.539,m,.836,.243,.812,p),l(v*.871,.931,m+(h==="\u5EA7\u6905"?.322:-.322),.856,.848,.213,p),a(v*.871+.407,.673,m,.076,.177,.722,tn)}break;case"\u7A97\u6237":case"\u83DC\u724C":case"\u65F6\u523B\u8868":if(h==="\u7A97\u6237"){for(let g of[-1.166,1.166])o("cold",g,2,.067,2.316,2.36,1,hi);for(let g of[-2.389,2.389])for(let m=0;m<3;m++)c(g+m*.224,1.889,.19,.306,3.2,.275,vs)}else a(0,2,0,5.22,2.57,.22,tn),(h==="\u83DC\u724C"?["\u4ECA \u65E5 \u4F9B \u5E94","\u9178\u83DC\u9985\u997A\u5B50\u3000 3 \u5143","\u624B\u64C0\u9762\u3000\u3000\u30002 \u5143"]:["\u677E \u5317\u3000\u53D1 \u8F66 \u8868","\u5317\u5C97  20:10\u3000\u5DE5\u519C  20:40","\u5357\u7AD9  21:20\u3000\u672B\u73ED  22:00"]).forEach((m,p)=>u(m,0,2.736-.745*p,.149,4.965,.682,"#173d36"));break;case"\u75C5\u5E8A":case"\u5E8A\u94FA":a(0,.398,0,2.625,.733,1.609,h==="\u75C5\u5E8A"?pr:tn),l(0,.817,0,2.592,.267,1.602,hi),l(.44,1.003,0,1.69,.243,1.622,h==="\u75C5\u5E8A"?7719374:4284807),l(-.883,.987,0,.625,.278,1.31,_s);for(let g of[-1,1])a(1.29*g,.699,0,.091,1.274,1.69,pr);break;case"\u4E66\u67B6":case"\u836F\u67DC":case"\u8D27\u67B6":case"\u6863\u6848\u67DC":case"\u5DE5\u5177\u5899":{let g=e.w*1.92,m=e.w>2?3.12:1.944,p=Math.floor(g/.331),v=m>2?4:2;a(0,m/2,-.23,g,m,.291,5779489);for(let y of[-1,1])a(g/2*y,m/2,0,.083,m,.811,tn);for(let y=0;y<=v;y++){let _=.242+y*(m-.23)/v;if(a(0,_,0,g,.085,.826,11826754),y===v)break;for(let E=0;E<p;E++){let A=g*((E+.5)/p-.5),P=Vl[(E*5+y+i.key)%6];h==="\u836F\u67DC"||h==="\u6863\u6848\u67DC"?(a(A,_+.349,0,.31,.579,.547,h==="\u836F\u67DC"?10052416:ys),a(A,_+.361,.299,.176,.085,.06,hi)):h==="\u8D27\u67B6"?x(A,_+.043,.173,P):h==="\u5DE5\u5177\u5899"?(a(A,_+.371,.133,.085,.519,.114,pr),a(A,_+.556,.133,.25,.091,.142,Sn)):(a(A,_+.295,.097,.296,.48+E%3*.081,.519,P),a(A,_+.184,.362,.209,.055,.026,_s))}}break}case"\u67DC\u53F0":case"\u9910\u684C":if(f(2.467,1.407),h==="\u67DC\u53F0"){a(0,.476,0,2.26,.846,1.266,ys);for(let g=0;g<6;g++)x(-.879+.304*g,1,0,Vl[g])}else{for(let g of[-1,1]){c(.607*g,1.095,0,.527,.197,.527,hi),c(.607*g,1.185,0,.462,.041,.462,9847590);for(let m=0;m<2;m++)a(.607*g+.083*m,1.23,0,.034,.034,.697,tn,.491);for(let m of[-1,1])c(g*.737,.312,m*.872,.507,.623,.507,vs)}d(.57,1.194,0)}break;case"\u6696\u7089":c(0,1.85,-.289,.194,3.67,.194,Sn),c(0,.583,0,.784,1.166,.784,Sn);for(let g of[.097,1.182])c(0,g,0,.941,.114,.941,pr);o("glow",0,.496,.38,.415,.337,.045,16739097),o("halo",0,.476,.443,1.834,1.437,1,16742173),c(.059,1.403,0,.468,.329,.468,_s),d(.059,1.559,.07);break;case"\u6D74\u6C60":a(0,.361,0,2.65,.722,1.965,_s),a(0,.748,0,2.393,.059,1.721,5093058);for(let g of[-.675,.621])d(g,.756,0);break;case"\u8F6E\u80CE":case"\u6CB9\u6876":for(let g of[-.65,.51])for(let m=0;m<4;m++)c(g,.172+m*.341,0,1.067,.31,1.067,h==="\u8F6E\u80CE"?Sn:ys);break;default:if(f(),h==="\u673A\u5E8A"||h==="\u653E\u6620\u673A"){a(0,1.346,0,1.342,.705,.684,h==="\u673A\u5E8A"?ys:Sn);for(let g of[-.427,.427]){o("wheel",g,1.884,.068,.776,.776,.751,Di);for(let m=0;m<3;m++)o("box",g,1.884,.071,.691,.054,.09,Di,0,m*mr/3+(r?s*3:0))}o("glow",0,1.331,.365,.264,.202,.05,r?16774292:5133129),r&&o("halo",0,1.34,.493,2,2,1,_s)}else if(h==="\u7076\u53F0"||h==="\u6C34\u7BA1")c(0,1.199,0,.901,.423,.901,Sn),c(0,1.41,0,.826,.067,.826,pr),r&&d(0,1.421,0);else if(h==="\u6C7D\u6C34"||h==="\u4E66\u5806")for(let g=0;g<6;g++)h==="\u6C7D\u6C34"?x(-.831+g*.298,1,0,Vl[g]):a(0,1.071+g*.133,0,.832,.123,.671,Vl[g],g*.114);else if(h==="\u53F0\u706F")c(0,1.372,0,.067,.821,.067,Di),o("tip",0,1.854,0,.859,.64,.824,ys),r&&o("halo",0,1.552,.241,2.39,2.39,1,_s);else{if(l(0,1.397,0,1.32,.804,.651,h==="\u836F\u7BB1"?hi:tn),h==="\u65F6\u949F"&&o("clock",0,1.421,.346,.745,.745,1,hi),h==="\u7535\u8BDD"&&l(0,1.854,0,1.412,.263,.498,Sn),h==="\u836F\u7BB1")for(let g of[.172,.54])a(0,1.382,.343,g,.712-g,.072,vs);if(["\u7535\u8BDD","\u6536\u97F3\u673A"].includes(h)){for(let g=0;g<7;g++)a(-.485+g*.087,1.401,.334,.048,.512,.066,Sn);o("glow",.313,1.441,.334,.314,.172,.087,r?16765767:5718836)}}o("glow",0,2.558+Math.sin(s*2)*.094,0,.224,.224,.224,r?7207628:16765793,0,mr/4)}}function Cd(n){let t=new ts,e=new as,{put:i,flush:s}=ur(t,n.materials,!0);t.background=new Bt("#152433");let r=new Ci("#ffe3b3",2.37);r.position.set(-3,8,5);let o=new xo(16755781,11,7);return t.add(r,new os(16770249,12028573,1.683),o),e.position.set(0,12,14),e.lookAt(0,1.392,0),(a,l,c)=>{let u=innerWidth/innerHeight,h=Math.max(innerHeight<490?14:12.19,11.74/u);Object.assign(e,{left:-h*u/2,right:h*u/2,top:h/2,bottom:-h/2}),e.updateProjectionMatrix();let f=l.inside,d=Vt[f.key],{host:x,objects:g}=Bn[d.key],m=[13211998,11646356,14591865,14072451][d.key%4],p=(..._)=>i("box",..._),v=(_,E,A,P,D,b)=>n.sign(i,_,E,A,P,D,b);p(0,-.264,0,10.4,.483,8.371,4138277);for(let _=0;_<24;_++)p(0,-.052,-4+(_+.5)/3,10,.102,.327,[11762513,11104330,12090447][(_+d.key)%3]);p(0,1.991,-4.058,10.34,4,.223,m),p(0,4.009,-4.057,10.564,.178,.344,tn),p(0,1.112,-3.89,10,.091,.156,tn);let y=d.key%2?9053467:2118222;p(0,.012,.24,2.413,.021,6.74,y);for(let _ of[-1,1])p(_*5.013,1.117,0,.18,2.235,8.15,m),p(_*5.013,2.273,0,.241,.132,8.22,tn),p(_*5.013,3,-3.025,.18,1.899,2.018,m),p(_*1.096,.027,.24,.038,.013,6.65,Di),i(_===1?"movie":"poster",(_===Math.sign(x.x)?3.58:4.015)*_,2.573,-3.914,1.02,1.559,1,hi),i("pole",3.047*_,3.398,-3.468,.627,.355,.627,Di),i("glow",3.047*_,3.182,-3.468,.361,.171,.361,16772520),i("halo",3.047*_,3.021,-3.281,3.55,3.55,1,16756550),i("pool",_*2.941,.029,-2.234,5.028,5.055,1,15173429,0,0,-mr/2);for(let _=0;_<9;_++)p(0,.028,3.331-_*.717,.397,.011,.397,Di,mr/4);v(d.name,0,3.652,-3.459,4.463,.746);for(let _ of[-1,1])for(let E=0;E<4;E++){let A=_*(1.44+E*.921);p(A,.033,3.55,.735,.04,.683,tn),p(A,.067,3.55,.533,.032,.485,Di),p(A,.089,3.55,.461,.022,.41,tn)}for(let _ of g)K_(i,n.sign,_,d,c,f.active);o.position.set(x.x>0?3.624:-3.624,1.35,-2.24),xs(i,x.x,x.z,Math.atan2(f.x-x.x,f.z-x.z),d.id===4?0:3+d.key%3,0,c),xs(i,f.x,f.z,f.angle,l.role,f.walk*3.16,c,!0,f.moving?1:0),s(),a.render(t,e)}}function Rd(n){let t=new ts,e=new Ue(48,1,.065,145),i=new Dl({canvas:n,antialias:!0,preserveDrawingBuffer:!0}),s=i.getContext(),r=s.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));i.setPixelRatio(o?1:Math.min(devicePixelRatio,1.65));let a=new Ie(new is(119,32,16),new fn({uniforms:{day:{value:0},sunset:{value:0}},side:Fe,depthWrite:!1,vertexShader:`varying float elevation;
    void main(){
      elevation=position.y/119.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying float elevation;
    uniform float day;
    uniform float sunset;
    void main(){
      vec3 sky=mix(vec3(.122,.184,.332),vec3(.016,.035,.11),smoothstep(.0,.52,elevation));
      sky=mix(sky,mix(vec3(.90,.92,.95),vec3(.13,.43,.84),smoothstep(.0,.56,elevation)),day);
      sky=mix(sky,vec3(1.,.42,.19),sunset*(1.-smoothstep(-.1,.28,elevation)));
      gl_FragColor=vec4(sky,1.);
      #include <colorspace_fragment>
    }`}));a.renderOrder=-1,t.add(a),t.fog=new $r("#62779c",.021);let l=new Ci("#ffd1a7",2.09),c=new Ci("#a7d9ff",1.75);l.position.set(-38,39,28),c.position.set(39,24,-38),t.add(l,c,new os("#b3ccff","#9e8492",1.48));let u=bd(),h=Cd(u),f=Sd(t),d=new Bt("#62779c"),x=new Bt("#d3e4f4"),g=new Bt("#eda07f"),m=new Bt("#ffd1a7"),p=new Bt("#fff6e3"),{vents:v,blocks:y}=Ad(t,u),{put:_,flush:E}=ur(t,u.materials,!0),A=ms(955),P=new Ve,D=new Float32Array(4200),b=D.map(()=>A());P.setAttribute("position",new ke(D,3));let S=new Qr(P,new Ks({map:u.materials.halo[1].map,color:16252159,size:.136,transparent:!0,opacity:.74,depthWrite:!1}));S.frustumCulled=!1,t.add(S);let L=0,V=0,I=[];function F(N,q,B,st,mt,St,Ht){if(!q&&N.inside)return h(i,N,B===0?0:N.inside.clock);let zt=q?0:N.x,Zt=q?0:N.z,$t=e.aspect<.86,j=q?0:Do(N),nt=4*j*(1-j),yt=q?"":pu(N);if(a.material.uniforms.day.value=j,a.material.uniforms.sunset.value=nt,t.fog.color.copy(d).lerp(x,j).lerp(g,nt*.68),t.fog.density=yt==="snow"?.033:.021-j*.006,l.position.x=q?-38:Math.sin((N.minutes%1440-720)*Math.PI/720)*51,l.color.copy(m).lerp(p,j).lerp(g,nt*.65),l.intensity=1.58+j*1.16,c.intensity=1.23+.58*j,f.color.setScalar(.68+j*.69),u.materials.pool[1].opacity=.94-.87*j,u.materials.halo[1].opacity=1-.83*j,u.materials.warm[1].color.setScalar(yt==="dark"?.13:1-j*.45),S.material.opacity=yt==="snow"?.98:.72-j*.37,S.material.size=yt==="snow"?.21:.136,q)e.up.set(0,1,0),e.position.set(-1.5,1.83,$t?8.54:5.85),e.lookAt($t?1.03:.393,$t?.53:1.85,0);else{let w=Math.sin(st),X=Math.cos(st),W=(mt?10:N.drive?$t?13.5:10:$t?9.62:7.63)*St,K=(mt?21:N.drive?5.9:3.84)*St;for(let tt=.3;tt<W;tt+=.25){let ht=rt=>Math.abs(rt-Math.round(rt/40)*40);if(ht(zt+tt*w)>11.28&&ht(Zt+tt*X)>11.28){K+=Math.sqrt(W*W-tt*tt),W=Math.max(.1,tt-.3);break}}e.position.set(zt+w*W,K,Zt+X*W),e.up.set(-w,0,-X),e.lookAt(zt,mt?.3:Math.min(2.23,St*2.22)*($t?.937:1),Zt)}for(let w of y)w.block.show(Math.hypot(zt-w.x,Zt-w.z)<(o?71:93));for(let w of v)for(let X=0;X<9;X++){let W=(B*.991+X)%9,K=3+W*.722;_("mist",w.x+W*.763,w.h+W,w.z,K*1.87,K,1,10589351,q?-.48:st)}let Mt=q?{x:3.15,z:-1.272,angle:-1.112}:N.car;if(!q){for(let W of Vt){if(Math.hypot(zt-W.x,Zt-W.z)>32||Ke(N,W).open)continue;let K=W.face>0?0:Math.PI,tt=W.z+W.face*.51;_("box",W.x,1.36,tt,1.96,2.73,.09,4740194);for(let ht=0;ht<12;ht++)_("box",W.x,.15+ht*.218,tt,1.97,.023,.115,1975348);u.sign(_,"\u4F11 \u606F",W.x,1.58,tt+W.face*.075,1.27,.57,"#793426","#fff3c4",K)}let w=qt[De(N)[0]],X=.5+.5*Math.sin(B*3);if(_("pool",w.x,.045,w.z,4+X,4+X,1,3537359,0,0,-Math.PI/2),yt==="steam")for(let W=0;W<10;W++){let K=(B*.7+W*.1)%1;_("mist",qt[13].x+K,.25+K*3,qt[13].z,.6+2*K,.6+2*K,1,16579839,st)}}for(let w of N.people){if(w.hidden)continue;let X=Math.hypot(w.x-zt,w.z-Zt);if(!(X>33||q&&X<6)&&(xs(_,w.x,w.z,w.angle,3+w.id%3,w.step*2.69,B,X<15,w.moving?1:0,w.hurtUntil>N.minutes),w.hurtUntil>N.minutes))for(let W of[0,1])_("glow",w.x,2.35+.07*Math.sin(B*3),w.z,.13+.35*W,.48-.35*W,.07,16737862,st)}for(let[w,X]of N.traffic.entries()){let W=Math.hypot(X.x-zt,X.z-Zt);W>43||q&&W<10||zl(_,u.sign,X.x,X.z,X.angle,[9776929,2180167,4801620,16574655][w%4],!1,X.braking,X.crashed>N.time?45:100)}if(!q&&N.patrol){let w=N.patrol,X=w.path[0]||N,W=Math.atan2(X.x-w.x,X.z-w.z),K=Math.sin(9*B)>0?3770879:16656153;w.cruiser?Ed(_,u.sign,w,B):xs(_,w.x,w.z,W,0,B*9,B,!0,w.path.length?1:0),_("pool",w.x,.04,w.z,5.4,5.4,1,K,0,0,-Math.PI/2),_("halo",w.x,1.57,w.z,2,2,1,K,st)}let wt=q?Ht:N.role,Gt=q?-.388:N.angle;if(q||N.drive||Math.abs(N.walk-L)>2.03)I=[],V=0;else if(L!==N.walk){if(V=1,Math.floor(N.walk/1.2)!==Math.floor(L/1.2)){let w=Math.floor(N.walk/1.2)%2?.131:-.131;I.push({x:zt+w*Math.cos(Gt),z:Zt-w*Math.sin(Gt),heading:Gt,time:B})}}else V*=.63;let ce=N.walk*2.62;if(!N.drive||q){I=I.filter(w=>B-w.time<5).slice(-15);for(let w of I){let X=1-(B-w.time)/5;_("shade",w.x,.019,w.z,.307*X,.53*X,1,3159364,w.heading,0,-Math.PI/2)}if(xs(_,zt,Zt,Gt,wt,ce,B,!0,V,!q&&N.hp<70),B>0)for(let w=0;w<3;w++){let X=(B*.61-w*.068+1)%1;if(X>.69)continue;let W=Math.sin(X*4.54)*.373;_("mist",zt+Math.sin(Gt)*(.348+X),1.496+X*.69,Zt+Math.cos(Gt)*(.348+X),W*1.6,W,1,16777215,q?-.284:st)}}if(L=N.walk,zl(_,u.sign,Mt.x,Mt.z,Mt.angle??0,16758297,!0,!q&&N.drive&&!!N.contact,q?100:N.condition),!q&&N.condition<70)for(let w=0;w<8;w++){let X=(B*.72+w*.125)%1,W=.3+X*1.6;_("mist",Mt.x+Math.sin(Mt.angle)*1.69+X*.86,1+X*2,Mt.z+Math.cos(Mt.angle)*1.69,W,W,1,N.condition<40?3223094:11251634,st)}if(!q&&N.drive&&B-N.hit>=0&&B-N.hit<.48){let w=B-N.hit;for(let X=0;X<17;X++){let W=Mt.angle+X*2.39;_("glow",Mt.x+Math.sin(Mt.angle)*2.15+Math.cos(W)*w*4,.49+w*(1+X%6)-w*w*9,Mt.z+Math.cos(Mt.angle)*2.15+Math.sin(W)*w*4,.05,.13,.04,X%2?16762722:16740905,0,W)}}E();for(let w=0;w<D.length;w+=3)D[w]=zt+(b[w]*42+B*.479)%42-21+Math.sin(B+w)*.21,D[w+1]=19-(b[w+1]*19+B*1.57)%19,D[w+2]=Zt+b[w+2]*42-21;P.attributes.position.needsUpdate=!0,a.position.copy(e.position),i.render(t,e)}function z(N,q=1.7){let B=new U(N.x,q,N.z).project(e);return[(B.x+1)*innerWidth/2,(1-B.y)*innerHeight/2,B.z]}return{draw:F,project:z,software:o,resize(){e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight)}}}var kh=["\u6C11\u8B66","\u51FA\u79DF\u8F66\u53F8\u673A","\u673A\u4FEE\u5DE5"],Gl=[[[0,"\u96EA\u5730\u91CC\u7684\u5931\u7269","\u6587\u5316\u5BAB\u6563\u573A\uFF0C\u653E\u6620\u5458\u8001\u5468\u8BF4\u88C5\u7740\u5168\u73ED\u5DE5\u94B1\u7684\u84DD\u5E03\u5305\u6CA1\u4E86\u3002\u53F0\u9636\u4E0A\u53EA\u6709\u4E00\u9053\u62D6\u75D5\uFF0C\u901A\u5411\u5F55\u50CF\u5385\u3002","\u767B\u8BB0\u62A5\u6848"],[1,"\u501F\u6765\u7684\u63A8\u8F66","\u8001\u677F\u9012\u6765\u4E00\u672C\u78C1\u5E26\u79DF\u501F\u7C3F\u3002\u516B\u70B9\u5341\u5206\uFF0C\u7A7F\u68C9\u5927\u8863\u7684\u9001\u8D27\u5458\u501F\u8D70\u4E86\u72EC\u8F6E\u8F66\uFF0C\u8BF4\u662F\u8981\u7ED9\u98DF\u6742\u5E97\u9001\u6C7D\u6C34\u3002","\u8BB0\u4E0B\u53E3\u4F9B"],[2,"\u6C7D\u6C34\u7BB1\u5E95","\u6728\u7BB1\u5361\u7740\u4E00\u5757\u84DD\u5E03\uFF0C\u8F66\u628A\u4E0A\u7CFB\u7740\u987A\u53D1\u4FEE\u7406\u90E8\u7684\u724C\u5B50\u3002\u5E97\u4E3B\u8BF4\u9001\u8D27\u5458\u4E00\u8DEF\u90FD\u5728\u627E\u5931\u4E3B\u3002","\u5C01\u5B58\u7269\u8BC1"],[3,"\u84DD\u5E03\u5305\u7684\u53BB\u5411","\u4FEE\u8F66\u5E08\u5085\u6253\u5F00\u5BC4\u5B58\u67DC\u3002\u5305\u91CC\u7684\u94B1\u4E00\u5206\u6CA1\u5C11\uFF0C\u5E03\u89D2\u7834\u53E3\u4E0E\u7BB1\u5E95\u7684\u788E\u5E03\u543B\u5408\u3002\u6709\u4EBA\u62A5\u8FC7\u5931\u7269\u5417\uFF1F","\u6838\u5BF9\u767B\u8BB0"],[4,"\u5199\u4E0B\u7ED3\u6848\u610F\u89C1","\u503C\u73ED\u7C3F\u4E0A\u516B\u70B9\u5341\u4E94\u5206\u6709\u9001\u8D27\u5458\u7684\u62A5\u5931\u7535\u8BDD\u3002\u7ED3\u5408\u73B0\u5728\u7684\u8BC1\u636E\uFF0C\u5E94\u8BE5\u5982\u4F55\u5904\u7406\uFF1F","\u6838\u5B9E\u8EAB\u4EFD\uFF0C\u5F52\u8FD8\u5931\u7269","\u4EE5\u76D7\u7A83\u7F6A\u62D8\u7559\u9001\u8D27\u5458"]],[[5,"\u672B\u73ED\u8F66\u4EE5\u540E","\u5357\u8FB9\u6765\u7684\u65C5\u5BA2\u63D0\u7740\u4E00\u515C\u51BB\u68A8\uFF0C\u60F3\u53BB\u804C\u5DE5\u533B\u9662\u966A\u62A4\u3002\u8DEF\u6ED1\uFF0C\u5E08\u5085\u6162\u70B9\u5F00\u3002","\u8BA9\u4E58\u5BA2\u4E0A\u8F66"],[6,"\u4E00\u7897\u70ED\u6C64","\u5230\u533B\u9662\u4E86\u3002\u62A4\u58EB\u8BF4\u591C\u73ED\u7684\u540C\u4E8B\u90FD\u6CA1\u987E\u4E0A\u5403\u996D\uFF0C\u80FD\u518D\u8DD1\u4E00\u8D9F\u5417\uFF1F","\u63A5\u4E0B\u591C\u73ED\u8BA2\u5355"],[8,"\u97ED\u83DC\u9E21\u86CB\u9985","\u8001\u738B\u628A\u996D\u76D2\u645E\u6210\u4E00\u645E\uFF0C\u7528\u68C9\u88AB\u4ED4\u7EC6\u88F9\u597D\u3002","\u88C5\u8F66\u9001\u5F80\u533B\u9662"],[6,"\u96EA\u591C\u7684\u706F","\u767D\u5927\u8902\u4EEC\u7AD9\u5728\u96EA\u91CC\u7B49\u4F60\u3002\u6709\u4EBA\u638F\u51FA\u4E24\u5F20\u5341\u5757\u94B1\uFF0C\u585E\u8FDB\u4E86\u526F\u9A7E\u9A76\u7684\u624B\u5957\u7BB1\u3002","\u4EA4\u4ED8\u70ED\u996D"]],[[7,"\u8F66\u95F4\u505C\u7535","\u8001\u5E08\u5085\u62CD\u4E86\u62CD\u4E00\u53F0\u8001\u7535\u673A\u3002\u5BB6\u5C5E\u9662\u9505\u7089\u7684\u6C34\u6CF5\u505C\u4E86\uFF0C\u53BB\u987A\u53D1\u9886\u4E00\u5957\u8F74\u627F\u3002","\u63A5\u4E0B\u68C0\u4FEE\u5355"],[3,"\u65E7\u4EF6\u6362\u65B0","\u5E08\u5085\u4ECE\u6CB9\u7EB8\u91CC\u627E\u51FA\u8F74\u627F\uFF0C\u53C8\u501F\u4F60\u4E00\u628A\u6273\u624B\u3002","\u9886\u8D70\u5DE5\u5177"],[11,"\u6696\u6C14\u56DE\u6765\u4E86","\u5730\u4E0B\u5BA4\u7684\u706F\u4EAE\u4E86\uFF0C\u94C1\u7BA1\u91CC\u53C8\u6709\u4E86\u6C34\u58F0\u3002\u5FEB\u56DE\u5382\u62A5\u5E73\u5B89\u3002","\u88C5\u597D\u6C34\u6CF5"],[7,"\u4EA4\u73ED","\u591C\u73ED\u5E08\u5085\u5F80\u4F60\u624B\u91CC\u585E\u4E86\u676F\u70ED\u8336\u3002\u518D\u8FC7\u4E94\u5206\u949F\uFF0C\u4EA4\u73ED\u7684\u6C7D\u7B1B\u5C31\u54CD\u4E86\u3002","\u7B7E\u5B57\u4EA4\u73ED"]]],Un=[[10,12,"\u6700\u540E\u4E00\u6346\u665A\u62A5","\u7ED9\u516C\u4EA4\u603B\u7AD9\u634E\u4E00\u6346\u665A\u62A5\u3002","\u62A5\u7EB8\u5206\u5230\u4E86\u672B\u73ED\u8F66\u53F8\u673A\u624B\u91CC\u3002"],[9,4,"\u7535\u8BDD\u4EAD\u91CC\u7684\u94B1\u5305","\u628A\u9057\u5931\u7684\u94B1\u5305\u9001\u5230\u6D3E\u51FA\u6240\u3002","\u5931\u4E3B\u8D76\u4E86\u56DE\u6765\uFF0C\u8FDE\u58F0\u9053\u8C22\u3002"],[13,8,"\u6FA1\u5802\u5B50\u7684\u996D\u7968","\u66FF\u9000\u4F11\u5DE5\u4EBA\u634E\u56DE\u4E00\u53E0\u996D\u7968\u3002","\u8001\u738B\u7ED9\u5DE5\u53CB\u4EEC\u7559\u4E86\u70ED\u83DC\u3002"]],Se=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),Ni=(n,t,e)=>Math.max(t,Math.min(e,n));function Vh(n){let t={role:n,x:0,z:0,angle:0,cash:18,rep:0,heat:0,step:0,time:0,walk:0,drive:n===1,car:n===1?{x:0,z:0,angle:0}:{x:3.46,z:-1.23,angle:-.94},used:[],jobs:[],job:null,patrol:null,crime:0};return fc(t),cc(t),t}var Je=n=>Gl[n.role][n.step],Fi=n=>n.job!==null?Un[n.job][1]:Je(n)?.[0]??Un.find((t,e)=>!n.jobs.includes(e))?.[0];function xr(n){return n.inside?Vt[n.inside.key].id:qt.findIndex(e=>Se(n,e)<5.4)}function Ao(n,t,e=!1){let i=r=>Math.abs(r-Math.round(r/40)*40),s=e?8.48:11.5;return Math.abs(n)<77&&Math.abs(t)<77&&(i(n)<s||i(t)<s)}function Id(n){let t=n.x-Math.round(n.x/40)*40,e=n.z-Math.round(n.z/40)*40,{x:i,z:s}=n;return Math.abs(t)<Math.abs(e)?{x:i-t+Ni(t,-8,8),z:s}:{x:i,z:s-e+Ni(e,-8,8)}}function Ld(n){if(n.inside)return!1;if(n.runup=0,!n.drive)return Se(n,n.car)>4?!1:(Object.assign(n,{x:n.car.x,z:n.car.z,angle:n.car.angle??0,drive:!0}),!0);let t=[];for(let i of[-1,1])for(let s of[0,.92,-.92]){let r=n.x+Math.cos(n.angle)*i*1.76+Math.sin(n.angle)*s,o=n.z-Math.sin(n.angle)*i*1.76+Math.cos(n.angle)*s;if(Ao(r,o)&&!Yn(n,an({x:r,z:o}))){let a=Math.min(...Vt.map(l=>Se(l,{x:r,z:o})))+Math.abs(s)*.31;t.push({x:r,z:o,distance:a})}}let e=t.sort((i,s)=>i.distance-s.distance)[0];return e?(Object.assign(n,{x:e.x,z:e.z,drive:!1}),!0):!1}function Hl(n,t,e,i,s=!1){if(n.inside)return;let r;for(;i>1e-8;){let o=Math.min(i,.025);if(r=j_(n,t,e,o,s),r)return r;i-=o}}function Wl(n,t){if(!(n.patrol||n.inside))return n.minutes+=(t*60-n.minutes%1440+1440)%1440||1440,!n.bulletin.taken&&n.minutes>=n.bulletin.until&&Gi(n),n.meeting=null,n.nextMeeting=n.minutes+10,n.contact="",lu(n),n.runup=0,"\u8857\u949F\u6307\u5411 "+mi(n)}function Dd(n){if(!n.patrol)return;let t=Ar(n,!0);return Co(n),t}function j_(n,t,e,i,s){n.time+=i,n.minutes+=i*2,!n.bulletin.taken&&n.minutes>=n.bulletin.until&&Gi(n),au(n,i,gr),fu(n);let r=Math.hypot(t,e);if(n.contact="",(r<=.01||s)&&(n.runup=0),r>.01){let o=n.x,a=n.z,l=i*(n.drive?n.condition===0?4:n.condition<40?9:n.condition<70?13:16:n.hp<40?4:n.hp<70?6:7.6),c=Math.atan2(t,e),u=(x,g)=>{if(!Ao(x,g,n.drive))return n.contact="\u8857\u9053\u8FB9\u754C",!1;let m=n.drive?on({x,z:g},c):an({x,z:g}),p=Yn(n,m);return p?(n.contact=p,!1):(n.x=x,n.z=g,n.angle=c,!0)},h=o+t*l/r,f=a+e*l/r;!u(h,f)&&t&&e&&!u(h,a)&&u(o,f),n.drive||(n.angle=c);let d=Math.hypot(n.x-o,n.z-a);if(n.walk+=d,!d&&n.contact&&!s){let x=hu(n,n.drive?on({x:h,z:f},c):an({x:h,z:f}));if(n.runup=0,x)return n.drive||Co(n),x}n.runup=s?0:(n.runup||0)+d}if(n.drive&&Object.assign(n.car,{x:n.x,z:n.z,angle:n.angle}),n.patrol){let o=cu(n,i,Ao);if(o)return Co(n),o}}var zh=qt.map((n,t)=>Vt.find(e=>e.id===t));function Xl(n,t){if(t<0||!zh[t]||n.heat)return[];let e=[],i=Je(n),s=Un.findIndex(o=>o[0]===t);n.bulletin.taken&&De(n)[0]===t&&(e.push(["\u7535\u53F0 \xB7 "+De(n)[2],"report"]),n.bulletin.step===1&&ln(n).fork&&e.push([ln(n).fork[0],"alternate"])),i&&i[0]===t&&(e.push([i[3],"solve"]),i[4]&&e.push([i[4],"wrong"])),n.job!==null&&Un[n.job][1]===t&&e.push(["\u4EA4\u4ED8 \xB7 "+Un[n.job][2],"deliver"]);let r=Ke(n,zh[t]);return r.open?(t===3&&n.condition<100&&Se(n.car,qt[t])<7&&e.push([n.role===2?"\u81EA\u5DF1\u4FEE\u8F66 \xB7 \u514D\u8D39":"\u94A3\u91D1\u68C0\u4FEE \xB7 12 \u5143\uFF0C\u53EF\u51CF\u514D","repair"]),t===6&&(n.hp<100||!n.kits)&&e.push(["\u6CBB\u7597\u5E76\u8865\u5145\u7EF7\u5E26 \xB7 6 \u5143\uFF0C\u53EF\u51CF\u514D","heal"]),t===8&&n.hp<100&&n.cash>=3&&e.push(["\u5403\u7897\u70ED\u997A\u5B50 \xB7 3 \u5143\uFF0C\u5065\u5EB7 +25","eat"]),s>=0&&!n.jobs.includes(s)&&n.job===null&&e.push([Un[s][3],"accept"]),!n.inside&&!n.used.includes(t)&&e.push(["\u5E2E\u5FD9\u626B\u96EA \xB7 +3 \u5143","help"],["\u987A\u8D70\u96F6\u94B1 \xB7 +15 \u5143 / \u89E6\u53D1\u8FFD\u6355","steal"]),e):(n.inside||e.push(["\u7B49\u5230 "+r.start+" \u65F6\u5F00\u95E8","wait"]),e)}function Hh(n,t,e){if(xr(n)!==t||!Xl(n,t).some(i=>i[1]===e))return"\u8BF7\u5728\u5730\u70B9\u65C1\u9009\u62E9\u53EF\u7528\u884C\u52A8";if(e==="report"||e==="alternate")return gu(n,t,e==="alternate");if(e==="wait")return Wl(n,Ke(n,zh[t]).start);if(e==="repair"){let i=n.role===2?0:Math.min(n.cash,12);return n.cash-=i,n.condition=100,"\u8F66\u4FEE\u597D\u4E86\uFF0C\u5B9E\u4ED8 "+i+" \u5143\u3002"}if(e==="heal"){let i=Math.min(n.cash,6);return n.cash-=i,n.kits=Math.max(1,n.kits),n.hp=100,"\u5065\u5EB7\u6062\u590D\uFF0C\u8865\u597D\u7EF7\u5E26\u3002\u5B9E\u4ED8 "+i+" \u5143\u3002"}if(e==="eat")return n.hp=Math.min(100,n.hp+25),n.cash-=3,"\u5403\u597D\u4E86\uFF0C\u8EAB\u5B50\u6696\u548C\u4E86\u3002";if(e==="wrong")return n.rep--,"\u8BC1\u636E\u4E0D\u8DB3\u3002\u7BB1\u5E95\u7684\u788E\u5E03\u548C\u62A5\u5931\u65F6\u95F4\u90FD\u652F\u6301\u610F\u5916\uFF0C\u91CD\u65B0\u6838\u5BF9\u6848\u5377\u3002";if(e==="solve")return n.role===1&&!n.drive&&!(n.inside&&Se(n.car,qt[t])<6)?"\u5148\u56DE\u5230\u9EC4\u8272\u51FA\u79DF\u8F66\u65C1\u4E0A\u8F66\u3002":n.heat?"\u5148\u5904\u7406\u8FFD\u6355\uFF0C\u518D\u7EE7\u7EED\u4EFB\u52A1\u3002":(n.step++,n.rep+=2,Je(n)?"\u4E0B\u4E00\u7AD9 \xB7 "+qt[Je(n)[0]].name:(n.cash+=n.role===1?30:24,["\u5931\u7269\u5DF2\u5F52\u8FD8\uFF0C\u9001\u8D27\u5458\u6D17\u6E05\u5ACC\u7591\u3002\u6848\u4EF6\u529E\u7ED3\u3002","\u591C\u73ED\u8DD1\u5B8C\u4E86\u3002\u8F66\u91CC\u8FD8\u7559\u7740\u997A\u5B50\u9999\u3002","\u6696\u6C14\u6062\u590D\uFF0C\u5BB6\u5C5E\u9662\u4EAE\u8D77\u4E86\u4E00\u76CF\u76CF\u706F\u3002"][n.role]));if(e==="accept")return n.job=Un.findIndex(i=>i[0]===t),"\u8BF7\u53BB"+qt[Fi(n)].name;if(e==="deliver"){let i=Un[n.job][4];return n.cash+=9,n.rep+=3,n.jobs.push(n.job),n.job=null,i}return n.used.push(t),e==="steal"?(n.cash+=15,n.rep-=5,Rs(n,1,"\u987A\u8D70\u96F6\u94B1"),"\u6709\u4EBA\u62A5\u4E86\u8B66\uFF0C\u5DE1\u8B66\u6B63\u5728\u8FFD\u4F60\uFF01"):(n.cash+=3,n.rep+=1,"\u95E8\u53E3\u7684\u96EA\u626B\u5E72\u51C0\u4E86\uFF0C\u8857\u574A\u8BB0\u4E0B\u4E86\u4F60\u7684\u4EBA\u60C5\u3002")}var Ui=155,Pd=(n,t)=>(n+77)*Ui+t+77,Bh=n=>({x:Math.floor(n/Ui)-77,z:n%Ui-77}),Q_=[new Int8Array(Ui**2),new Int8Array(Ui**2)];function gr(n,t,e=!1){let i=!!n.drive,s=Q_[+i],r=Pd(Ni(Math.round(n.x),-76,76),Ni(Math.round(n.z),-76,76)),o=new Int32Array(Ui**2).fill(-1),a=[r];if(o[r]=r,e)for(let d of[...n.people,...n.traffic]){if(d.hidden)continue;let x=(d.r||2.55)+(i?2.58:.68);for(let g=Math.max(-76,Math.ceil(d.x-x));g<=Math.min(76,d.x+x);g++)for(let m=Math.max(-76,Math.ceil(d.z-x));m<=Math.min(76,d.z+x);m++){let p=Pd(g,m);p!==r&&Le(an({x:g,z:m},i?2.58:.68),d)&&(o[p]=-2)}}let l=!i&&n.car?on(n.car):null,c=r,u=Se(Bh(r),t);for(let d=0;d<a.length;d++){let x=a[d];if(u<=(i?1:0))break;for(let g of[1,-1,Ui,-Ui]){let m=x+g;if(o[m]!==-1)continue;let p=Bh(m),v=an(p,i?2.58:.68);if(s[m]||(s[m]=Ao(p.x,p.z,i)&&!lc(v)?1:-1),s[m]<0||l&&Se(p,l)<4&&Le(an(p,.692),l))continue;o[m]=x,a.push(m);let y=Se(p,t);y<u&&(c=m,u=y)}}let h=[],f=0;for(let d=c;d!==r;d=o[d])d-o[d]!==f&&h.unshift(Bh(d)),f=d-o[d];return h}function Ud(n,t,e,i){for(;t.length&&Se(t[0],n)<.39;)t.shift();let s=t[0],r=n.walk;if(t.backUp>0){t.backUp-=i;let l=Hl(n,t.rx,t.rz,i,!0);if(t.backUp<=0){let c=gr(n,e,!0);t.splice(0,t.length,...c.length&&Se(c.at(-1),e)<3.65?c:gr(n,e))}return l}let o=Hl(n,s?s.x-n.x:0,s?s.z-n.z:0,i,!0);if(!s||o)return o;n.walk-r>.05&&t.wait===0&&(t.attempts=0);let a=t.wait||0;if(t.wait=n.drive?n.walk-r<.001?a+i:0:Math.max(0,a+(n.walk-r<i*2.8?i:-i)),t.wait>.38){let l=gr(n,e,!0);if(t.wait=0,t.attempts=(t.attempts||0)+1,l.length&&Se(l.at(-1),e)<3.65&&t.splice(0,t.length,...l),n.drive&&t.attempts%3===2&&(t.rx=-Math.sin(n.angle),t.rz=-Math.cos(n.angle),t.backUp=.34),t.attempts>12)return t.length=0,"\u524D\u9762\u5835\u4F4F\u4E86\uFF0C\u632A\u5F00\u4E00\u70B9\u518D\u8BD5\u3002"}}function Co(n){function t(e,i,s){let r=(o,a)=>{let l=i?on({x:o,z:a},e.angle??0):an({x:o,z:a});return Ao(o,a,i)&&!Yn(n,l,s)};if(!r(e.x,e.z))for(let o=.5;o<16;o+=.5)for(let a=0;a<24;a++){let l=e.x+o*Math.cos(a*Math.PI/12),c=e.z+o*Math.sin(a*Math.PI/12);if(r(l,c)){e.x=l,e.z=c;return}}}n.people||(Object.assign(n.car,Id(n.car)),n.drive&&Object.assign(n,Id(n))),fc(n),cc(n),n.drive?(t(n,!0,n.car),Object.assign(n.car,{x:n.x,z:n.z,angle:n.angle})):(t(n.car,!0,n.car),t(n,!1)),n.contact=""}var Lt=n=>document.querySelector(n),Bd="songbei.1996.v1",Nn=Lt("#hud"),$=Nn.getContext("2d"),Xn=Lt("dialog"),en,Ms=[],Gh=[];try{en=Rd(Lt("#street"))}catch(n){console.warn("3D \u4E0D\u53EF\u7528\uFF0C\u542F\u7528\u8857\u533A\u5730\u56FE",n.message)}var We=[],ee=null,_e=-1,R=Vh(0),xe=!en,Oe=!0,Jl={},Oi=new Set,_r=[0,0],Nd,Fd=0;try{Jl=JSON.parse(localStorage.getItem(Bd))||{}}catch{}function gn(){if(!(_e<0)){Jl[_e]=R;try{localStorage.setItem(Bd,JSON.stringify(Jl))}catch{}}}function zd(){en?.resize(),Nn.width=innerWidth*2,Nn.height=innerHeight*2,Nn.style.width=innerWidth+"px",Nn.style.height=innerHeight+"px",$.setTransform(2,0,0,2,0,0),Ms=[],Oe=!0}window.onresize=zd;zd();var re=n=>{clearTimeout(Nd),Lt("output").textContent=n,Nd=setTimeout(()=>Lt("output").textContent="",3600)};function Xh(){xe=!xe||!en,document.body.classList.toggle("flat",xe),Lt("#street").hidden=xe,Ql(),Oe=!0}en||Xh();Lt("#view").onclick=Xh;var kd=0,fi=-.56,vr=!1,ui=null,di=1,Ss=null,Wh=!1;function Vd(){xe||!en||R.inside||(vr=!vr,Lt("#camera").textContent=vr?"\u8857\u666F":"\u4FEF\u89C6",Oe=!0)}Lt("#camera").onclick=Vd;Nn.onpointerdown=n=>{xe||R.inside||_e<0||ui||(Nn.setPointerCapture(n.pointerId),ui={x:n.clientX,y:n.clientY,id:n.pointerId,yaw:fi,zoom:di})};Nn.onpointermove=n=>{ui?.id!==n.pointerId||xe||(Ss=null,fi=ui.yaw+(ui.x-n.clientX)*5/innerWidth,di=Ni(ui.zoom+(n.clientY-ui.y)*1.6/innerHeight,.63,1.57),Oe=!0)};Nn.onlostpointercapture=()=>{ui=null};Nn.onwheel=n=>{xe||_e<0||R.inside||(Wh=!1,di=Ni(di+n.deltaY*.001,.63,1.57),Oe=!0)};function Hd(n,t=!1){gn(),We=[],ee=null,fi=innerWidth<innerHeight?-.814:-.56,Ss=null,di=1,_e=n,R=!t&&Jl[n]||Vh(n),Co(R),Ql(),jl=-10,Lt("main").hidden=!1,Lt("section").hidden=!0,Oi.clear(),Oe=!0,re(R.inside?"\u8D70\u8FD1\u5C4B\u4E3B\u6216\u67E5\u770B\u91D1\u8272\u6807\u8BB0":"\u70B9\u7535\u53F0\u63A5\u542C\u6C42\u52A9\u3001\u7B49\u5230\u767D\u5929\u6216\u67E5\u770B\u4F24\u52BF"),gn()}for(let n of document.querySelectorAll("[data-role]"))n.onfocus=n.onpointerenter=()=>{kd=+n.dataset.role,Oe=!0},n.onclick=()=>Hd(+n.dataset.role);Lt("#menu").onclick=()=>{gn(),_e=-1,document.body.classList.remove("indoors"),Lt("main").hidden=!0,Lt("section").hidden=!1,Lt("b").textContent="",Oe=!0};function Xe(n,t,e){Xn.classList.remove("directory"),Oi.clear(),ec(),Lt("#close").textContent=R.inside?"\u56DE\u5230\u5C4B\u91CC":"\u8FD4\u56DE\u8857\u5934",Lt("dialog h2").textContent=n,Lt("dialog p").textContent=t;let i=Lt("dialog div");i.replaceChildren();for(let[s,r]of e){let o=document.createElement("button");o.textContent=s,o.onclick=()=>{Xn.close(),r(),gn(),Oe=!0},i.appendChild(o)}Xn.showModal(),Xn.scrollTop=0}Lt("#close").onclick=()=>Xn.close();function Sr(){We=[],ee=null,Ss=null,Oi.clear(),ec()}function Ql(){document.body.classList.toggle("indoors",_e>=0&&!!R.inside),Lt("#view").textContent=en?xe?R.inside?"3D \u623F\u95F4":"3D \u8857\u666F":R.inside?"2D \u5E73\u9762":"2D \u5730\u56FE":"2D",Oe=!0}var mn=()=>R.delivery==null?null:wr({id:R.delivery}),tc=()=>R.bulletin.taken?qt[De(R)[0]]:mn()?.approach??qt[Fi(R)],tv=qt.map((n,t)=>Vt.find(e=>e.id===t));function ev(n){let t=Ke(R,n);Sr(),Xe(n.name+" \xB7 \u5DF2\u6253\u70CA",t.text+"\u3002\u53EF\u5728\u95E8\u53E3\u7B49\u5F00\u95E8\uFF0C\u5DF2\u63A5\u7684\u4EFB\u52A1\u4F1A\u4FDD\u7559\u3002",[["\u7B49\u5230 "+t.start+" \u65F6\u8FDB\u5C4B",()=>{Wl(R,t.start),$l()}]])}function br(){if(Sr(),R.patrol){Xe("\u5DE1\u8B66\u901A\u62A5 \xB7 "+"\u2605".repeat(R.heat),R.patrol.reason+"\u3002\u62C9\u5F00\u8DDD\u79BB\u6216\u7ED5\u8FC7\u697C\u89D2\u8EB2\u5F00\u89C6\u7EBF\uFF0C\u7B49\u641C\u5BFB\u7ED3\u675F\u3002\u8FFD\u6355\u671F\u95F4\u65E0\u6CD5\u8FDB\u5C4B\u6216\u81EA\u52A8\u5E26\u8DEF\u3002",[["\u4E3B\u52A8\u63A5\u53D7\u5904\u7406 \xB7 \u7F5A\u6B3E\u81F3\u591A "+hc(R)+" \u5143",()=>re(Dd(R))]]);return}let n=ln(R),t=R.bulletin,e=[];if(!R.inside){if(R.meeting){let s=gi(R);e.push(["\u8857\u5934 \xB7 "+Hi[R.meeting.id][0]+" \xB7 \u627E"+On(s),()=>pi({...s,name:On(s),frontX:s.x,person:!0})])}e.push([t.taken?"\u5E26\u8DEF \xB7 "+qt[De(R)[0]].name:"\u63A5\u4E0B\u6C42\u52A9\u5E76\u5E26\u8DEF",()=>{t.taken=!0,pi(tc())}]),e.push([t.taken?"\u4EA4\u56DE\u503C\u73ED\u5BA4\uFF0C\u6362\u6761\u6D88\u606F":"\u6536\u542C\u4E0B\u4E00\u6761",()=>{Gi(R),br()}])}R.hp<100&&R.kits&&e.push(["\u7528\u7EF7\u5E26 \xB7 \u5065\u5EB7 +35\uFF08\u5269 "+R.kits+"\uFF09",()=>{R.kits--,R.hp=Math.min(100,R.hp+35),re("\u5305\u624E\u597D\u4E86 \xB7 \u5065\u5EB7 "+R.hp)}]),R.inside||((R.hp<100||!R.kits)&&e.push(["\u53BB\u804C\u5DE5\u533B\u9662 \xB7 \u6CBB\u7597\u8865\u7ED9",()=>bs(6)]),R.drive||e.push(["\u627E\u51FA\u79DF\u8F66",()=>pi({...R.car,name:"\u51FA\u79DF\u8F66",frontX:R.car.x})]),R.condition<100&&e.push(["\u53BB\u4FEE\u8F66\u94FA \xB7 \u9700\u628A\u8F66\u5F00\u5230\u95E8\u53E3",()=>bs(3)]),e.push(["\u7B49\u5230\u5176\u4ED6\u65F6\u6BB5",()=>Xe("\u677E\u5317\u8857\u949F \xB7 "+mi(R),"\u7B49\u5019\u4F1A\u6539\u53D8\u4EBA\u6D41\u548C\u5E97\u94FA\u8425\u4E1A\u72B6\u6001\u3002\u5DF2\u63A5\u7684\u4EFB\u52A1\u4F1A\u4FDD\u7559\u3002",[6,12,19,1].map((s,r)=>[["\u6E05\u6668 06:00 \xB7 \u8D76\u65E9\u5E02","\u4E2D\u5348 12:00 \xB7 \u5348\u4F11","\u508D\u665A 19:00 \xB7 \u770B\u591C\u573A","\u51CC\u6668 01:00 \xB7 \u591C\u73ED"][r],()=>{re(Wl(R,s)),gn()}]))])),R.clippings.length&&e.push(["\u7FFB\u770B\u526A\u62A5 \xB7 "+R.completed.length+"/"+Is.length,()=>Xe("\u677E\u5317\u665A\u62A5",R.clippings.join(`

`),[])]);let i="\u7B2C "+(Math.floor(R.minutes/1440)+1)+" \u5929\u3000"+mi(R)+" \xB7 "+sc(R)+"\u3000\u8857\u4E0A "+R.people.filter(s=>!s.hidden).length+" \u4EBA";Xe("\u677E\u5317\u7535\u53F0 \xB7 "+n.title,i+`
\u5065\u5EB7 `+R.hp+"\u3000\u8F66\u51B5 "+R.condition+"\u3000\u7EF7\u5E26 "+R.kits+`

`+mu(R)+(R.inside?`
\u51FA\u95E8\u540E\u53EF\u63A5\u542C\u548C\u5E26\u8DEF\u3002`:""),e)}Lt("#radio").onclick=br;function Gd(n){let t=Ke(R,tv[n]),e=[t.text];return R.bulletin.taken&&De(R)[0]===n&&e.push("\u3010"+ln(R).title+"\u3011"+De(R)[1]),Je(R)?.[0]===n&&e.push(Je(R)[2]),t.open||e.push("\u4EC5\u9650\u5DF2\u7EA6\u597D\u7684\u4EFB\u52A1\u5728\u95E8\u53E3\u4EA4\u63A5\u3002"),n===3&&Se(R.car,qt[n])>=7&&e.push("\u4FEE\u8F66\u8BF7\u5148\u628A\u8F66\u5F00\u5230\u95E8\u53E3\u3002"),e.join(`
`)}function $l(){if(R.drive)return re("\u8BF7\u5148\u9760\u8FB9\u505C\u8F66\u4E0B\u8F66\u3002");if(R.heat)return re("\u5148\u5904\u7406\u8FFD\u6355\uFF0C\u518D\u8FDB\u5C4B\u3002");let n=ki(R);if(n&&!Ke(R,n).open)return ev(n);if(!xu(R))return re("\u8D70\u8FD1\u95E8\u53E3\u518D\u8FDB\u5C4B\u3002");Sr(),Ql(),gn(),re("\u8D70\u8FD1\u5C4B\u4E3B\u4EA4\u8C08 \xB7 \u9760\u8FD1"+Bn[R.inside.key].focus.kind+"\u6536\u96C6\u5370\u8BB0")}function nv(){_u(R),Sr(),Ql(),gn(),re("\u56DE\u5230\u8857\u4E0A")}function Kl(){let n=Er(R);if(!n)return re("\u8D70\u8FD1\u8857\u574A\u518D\u6253\u62DB\u547C\u3002");Sr(),n.angle=Math.atan2(R.x-n.x,R.z-n.z),R.angle=Math.atan2(n.x-R.x,n.z-R.z),gi(R)!==n&&(n.rest=3),Oe=!0;let t=wr(n),[e,i,s]=Cs(n),r=[];if(n.hurtUntil>R.minutes)return Xe(On(n)+" \xB7 \u626D\u4F24","\u4ED6\u6276\u7740\u819D\u76D6\uFF0C\u6B63\u5728\u7B49\u4EBA\u5E2E\u5FD9\u3002",[["\u6276\u5230\u8DEF\u65C1\u5E76\u547C\u53EB\u6025\u8BCA",()=>re(uu(R,n))]]);if(R.heat)return br();if(gi(R)===n){let[c,u,h]=Hi[R.meeting.id];return Xe(c+" \xB7 "+On(n),u,h.map(([f],d)=>[f,()=>re(du(R,n,d))]))}let o=Es(n,R);R.met.includes(n.id)||r.push(["\u6253\u4E2A\u62DB\u547C \xB7 \u4EBA\u7F18 +1",()=>re(ac(R,n,"greet"))]),!R.sent.includes(n.id)&&!mn()&&r.push(["\u5E2E\u9001"+s+" \xB7 \u62A5\u916C 8 \u5143",()=>re(ac(R,n,"accept"))]);let a=qt[Fi(R)];a&&r.push(["\u95EE\u8DEF \xB7 "+a.name,()=>bs(Fi(R))]);let l=R.sent.includes(n.id)?"\u4E0A\u56DE\u90A3\u8D9F\uFF0C\u591A\u4E8F\u4F60\u5E2E\u5FD9\uFF01":mn()?"\u5927\u96EA\u5929\u53EF\u522B\u6025\uFF0C\u4E1C\u897F\u9001\u5230\u5C31\u597D\u3002":"\u80FD\u628A\u8FD9\u4EFD"+s+"\u634E\u7ED9"+t.name+"\u7684"+t.host+"\u5417\uFF1F\u5C31\u5728"+t.address+"\u3002";Xe(On(n)+" \xB7 "+e,(R.met.includes(n.id)?"\u53C8\u89C1\u9762\u5566\uFF01":"")+i+`
`+o.verb+" \xB7 "+Vt[o.key].name+`

`+l,r)}function Wd(){let n=R.inside,t=Vt[n.key],e=Bn[n.key];if(!Ps(n,e.host))return Ps(n,e.focus)?Xd():re("\u6CBF\u5730\u6BEF\u8D70\u8FD1"+t.host+"\uFF0C\u518D\u6309\u4E92\u52A8\u3002");let i=[];if(mn()===t&&i.push(["\u4EA4\u4ED8"+Cs({id:R.delivery})[2]+" \xB7 +8 \u5143",()=>re(ru(R))]),t.id>=0)for(let[s,r]of Xl(R,t.id))i.push([s,()=>re(Hh(R,t.id,r))]);i.push(["\u804A\u804A\u8FD9\u95F4\u5C4B\u5B50",()=>Xe(t.host,t.line+`

\u8D70\u5230`+e.focus.kind+"\u65C1\u8FB9\u8BD5\u8BD5\u3002",[])]),Xe(t.name+" \xB7 "+t.host,t.id>=0&&(Je(R)?.[0]===t.id||R.bulletin.taken&&De(R)[0]===t.id)?Gd(t.id):mn()===t?"\u6709\u634E\u7ED9\u6211\u7684\u4E1C\u897F\uFF1F\u8F9B\u82E6\u4F60\u8DD1\u4E00\u8D9F\uFF01":"\u5916\u8FB9\u51B7\uFF0C\u8FDB\u6765\u6696\u548C\u6696\u548C\u3002",i)}function Xd(){let n=R.inside,t=Vt[n.key],e=!R.memories.includes(n.key),i=yu(R);if(!i)return re("\u8D70\u8FD1\u91D1\u8272\u83F1\u5F62\u6807\u51FA\u7684\u7269\u4EF6\u3002");e?Xe("\u677E\u5317\u5370\u8BB0 \xB7 "+t.stamp,i+`

`+t.address+"\u3000"+R.memories.length+" / "+Vt.length+"\u3000\u4EBA\u7F18 +1",[]):re(n.active?i:"\u5DF2\u590D\u539F"),gn()}function iv(){let n=[...Vt].sort((t,e)=>Se(t.approach,R)-Se(e.approach,R));Xe("\u677E\u5317\u8857\u533A\u3000"+R.visited.length+" / "+Vt.length,"\u6309\u8DDD\u79BB\u6392\u5217\uFF0C\u70B9\u9009\u95E8\u724C\u5E26\u8DEF\u3002\u2713 \u5DF2\u8FDB\u5C4B\u3000\u2605 \u5DF2\u6536\u96C6\u5370\u8BB0",n.map(t=>[(R.memories.includes(t.key)?"\u2605 ":R.visited.includes(t.key)?"\u2713 ":"")+t.name+" \xB7 "+t.address+"\u3000"+Math.round(Se(t.approach,R))+" \u7C73 \xB7 "+Ke(R,t).text,()=>pi(t.approach)])),Xn.classList.add("directory"),Lt("dialog div").scrollTop=0}Lt("#places").onclick=iv;Lt("#talk").onclick=Kl;Lt("#enter").onclick=()=>R.inside?Xd():$l();function qd(){if(R.heat)return Er(R)?.hurtUntil>R.minutes?Kl():br();if(R.inside)return Wd();if(ki(R)&&xr(R)<0)return $l();if(Er(R)&&xr(R)<0)return Kl();We=[],ee=null;let n=xr(R);if(n<0)return re("\u9760\u8FD1\u8857\u8FB9\u7684\u5730\u70B9\u6807\u8BB0\uFF0C\u518D\u6309\u4E92\u52A8\u3002M \u53EF\u5207\u6362\u8857\u533A\u5730\u56FE\u3002");let t=Xl(R,n);Xe(qt[n].name,Gd(n),[...t.map(([e,i])=>[e,()=>re(Hh(R,n,i))]),...ki(R)?[["\u8FDB\u5C4B\u770B\u770B",$l]]:[]])}Lt("#act").onclick=qd;Lt("#book").onclick=()=>{let n=Gl[_e].slice(0,R.step).map(t=>"\u2713 "+t[1]+"\u3000"+t[2]);Xe(kh[_e]+"\u624B\u8BB0 \xB7 "+R.step+"/"+Gl[_e].length,[`\u8FDB\u5C4B ${R.visited.length}/${Vt.length}\u3000\u5370\u8BB0 ${R.memories.length}/${Vt.length}\u3000\u8BA4\u8BC6\u8857\u574A ${R.met.length} \u4EBA\u3000\u9001\u4EF6 ${R.sent.length} \u6B21`,...mn()?["\u9001"+Cs({id:R.delivery})[2]+"\u5230"+mn().name+"\uFF0C\u8FDB\u5C4B\u4EA4\u7ED9"+mn().host+"\u3002"]:[],...n,Je(R)?"\u4E0B\u4E00\u6B65\u3000"+qt[Je(R)[0]].name+" \xB7 "+Je(R)[1]:"\u4E3B\u7EBF\u5DF2\u5B8C\u6210\uFF0C\u53EF\u7EE7\u7EED\u81EA\u7531\u63A2\u7D22\u3002",R.job!==null?"\u987A\u8DEF\u59D4\u6258\u3000"+Un[R.job][2]+" \u2192 "+qt[Fi(R)].name:"\u8857\u574A\u59D4\u6258\u3000"+R.jobs.length+"/3\u3000\u53BB\u62A5\u520A\u4EAD\u3001\u7535\u8BDD\u4EAD\u3001\u6FA1\u5802\u770B\u770B\u3002","\u70B9\u7535\u53F0\u6216\u6309 T \u63A5\u542C\u6C42\u52A9\u3001\u7B49\u5019\u3001\u7528\u7EF7\u5E26\u6216\u627E\u8F66\u3002\u5F00\u8F66\u649E\u5230\u884C\u4EBA\u6216\u6765\u8F66\u4F1A\u88AB\u8FFD\u6355\u3002\u91CD\u4F24\u4F1A\u9001\u533B\uFF0C\u8F66\u51B5\u8D8A\u4F4E\u8F66\u8D8A\u6162\u3002\u5230\u4FEE\u8F66\u94FA\u3001\u533B\u9662\u3001\u997A\u5B50\u9986\u6309 E \u53EF\u6062\u590D\u3002","\u6447\u6746\u6216 WASD \u79FB\u52A8\uFF0CE \u4E92\u52A8\uFF0CR \u8FDB\u5C4B\u6216\u67E5\u770B\u7269\u4EF6\uFF0CQ \u4EA4\u8C08\uFF0CF \u4E0A\u4E0B\u8F66\u6216\u51FA\u95E8\uFF0CM \u5207\u6362\u5730\u56FE\uFF0CC \u5207\u6362\u4FEF\u89C6\u3002\u6A2A\u62D6\u8F6C\u52A8\u955C\u5934\uFF0C\u7AD6\u62D6\u6216\u6EDA\u8F6E\u7F29\u653E\u3002\u70B9\u4EFB\u52A1\u680F\u6216 2D \u5730\u56FE\u4E0A\u7684\u5730\u70B9\u81EA\u52A8\u5BFB\u8DEF\u3002\u9EC4\u8272\u4E3A\u76EE\u6807\uFF0C\u84DD\u8272\u4E3A\u51FA\u79DF\u8F66\u3002\u5207\u6362\u89D2\u8272\u5404\u81EA\u5B58\u6863\u3002"].join(`

`),[["\u677E\u5317\u7535\u53F0 \xB7 "+ln(R).title,br],...!R.inside&&mn()?[["\u9001\u4EF6\u5E26\u8DEF \xB7 "+mn().name,()=>pi(mn().approach)]]:[],...!R.inside&&R.job!==null?[["\u59D4\u6258\u5E26\u8DEF \xB7 "+qt[Fi(R)].name,()=>bs(Fi(R))]]:[],...!R.inside&&Je(R)?[["\u4E3B\u7EBF\u5E26\u8DEF \xB7 "+qt[Je(R)[0]].name,()=>bs(Je(R)[0])]]:[],...R.memories.length?[["\u7FFB\u770B\u677E\u5317\u5370\u8BB0",()=>{Xe("\u677E\u5317\u5370\u8BB0",R.memories.map(t=>{let e=Vt[t];return"\u3010"+e.stamp+"\u3011 "+e.name+" \xB7 "+e.address+`
`+e.line}).join(`

`),[]),Xn.scrollTop=0}]]:[],["\u91CD\u65B0\u5F00\u59CB\u672C\u89D2\u8272",()=>Xe("\u91CD\u5F00\u8FD9\u4E2A\u96EA\u591C\uFF1F","\u672C\u89D2\u8272\u7684\u4EFB\u52A1\u4E0E\u91D1\u989D\u5C06\u91CD\u7F6E\u3002",[["\u786E\u8BA4\u91CD\u5F00",()=>Hd(_e,!0)]])]])};Lt("#car").onclick=()=>{if(R.inside)return nv();if(!Ld(R))return re(R.drive?"\u8F66\u65C1\u6CA1\u6709\u7A7A\u4F4D\uFF0C\u5F80\u8DEF\u8FB9\u632A\u4E00\u70B9\u518D\u4E0B\u8F66\u3002":"\u9760\u8FD1\u9EC4\u8272\u51FA\u79DF\u8F66\u518D\u4E0A\u8F66\u3002\u5730\u56FE\u84DD\u70B9\u6807\u7740\u505C\u8F66\u7684\u4F4D\u7F6E\u3002");We=[],ee=null,R.drive&&_e!==1&&(R.rep--,re("\u79C1\u81EA\u5F00\u8D70\u522B\u4EBA\u7684\u8F66\uFF0C\u8857\u574A\u597D\u611F\u4E0B\u964D\u3002")),gn(),Oe=!0};function ec(){_r=[0,0],Lt("#pad i").style.transform=""}var Mr=Lt("#pad");function Yd(n){let t=Mr.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.hypot(e,i);_r=s<5?[0,0]:[e/s,i/s],Lt("#pad i").style.transform="translate("+_r[0]*29+"px,"+_r[1]*29+"px)"}Mr.onpointerdown=n=>{Mr.setPointerCapture(n.pointerId),Yd(n)};Mr.onpointermove=n=>{Mr.hasPointerCapture(n.pointerId)&&Yd(n)};Mr.onlostpointercapture=ec;window.onkeydown=n=>{if(_e<0||Xn.open)return;let t=n.key.toLowerCase();Oi.add(t),n.repeat||{t:br,r:Lt("#enter").onclick,q:R.inside?Wd:Kl,c:Vd,e:qd,m:Xh,f:Lt("#car").onclick,j:Lt("#book").onclick}[t]?.()};window.onkeyup=n=>Oi.delete(n.key.toLowerCase());window.onblur=()=>{Oi.clear(),ec(),gn()};window.onpagehide=gn;var ql=(n,t)=>+(Oi.has(n)||Oi.has(t));function Zl(n,t,e,i=!1){$.font=Zd(),$.textAlign="center";let s=$.measureText(e).width+14;$.fillStyle=i?"#ffca61":"#132532d9",$.beginPath(),$.roundRect(n-s/2,t-18,s,24,5),$.fill(),$.fillStyle=i?"#322111":"#fce7ba",$.fillText(e,n,t-2)}var yr=matchMedia("(prefers-reduced-motion: reduce)"),Zd=()=>xe&&(innerWidth<440||innerHeight<480)?"bold 11px sans-serif":"bold 12px sans-serif";function sv(n,t){$.font=Zd();let e=new Map;for(let[i,s]of qt.entries()){let r=Math.round(s.z/10);e.has(r)||e.set(r,[]);let o=n(s.x),a=t(s.z);e.get(r).push({i,x:o,y:a,w:$.measureText(s.name).width+14,b:Ni(a+(s.z<0?-20:20),76,innerHeight-20)})}for(let i of e.values()){i.sort((r,o)=>r.x-o.x);let s=3;for(let r of i)r.a=Math.max(r.x,s+r.w/2),s=r.a+r.w/2+3;s=innerWidth-3;for(let r of i.reverse())r.a=Math.min(r.a,s-r.w/2),s=r.a-r.w/2-3}return[...e.values()].flat()}function bs(n){_e<0||n==null||pi(qt[n])}function pi(n){if(!(!n||R.inside)){if(R.heat)return re("\u8FFD\u6355\u4E2D\uFF0C\u8BF7\u624B\u52A8\u79FB\u52A8\u3002");ee=n,We=gr(R,ee),Oe=!0,We.length&&(Lt("#enter").hidden=!0,Lt("article").textContent=ee.name+" \xB7 \u884C\u8FDB\u4E2D"),re("\u524D\u5F80"+ee.name+" \xB7 \u79FB\u52A8\u53EF\u53D6\u6D88")}}Lt("article").onclick=()=>pi(tc());Nn.onclick=n=>{if(!xe||_e<0||R.inside)return;let t=n.clientX,e=n.clientY;if(R.meeting){let o=gi(R),a=Math.min((innerWidth-14)/157,(innerHeight-102)/157);if(Math.hypot(t-innerWidth/2-o.x*a,e-innerHeight*.54-o.z*a)<12)return pi({...o,name:On(o),frontX:o.x,person:!0})}let i=Ms.find(o=>Math.abs(o.a-t)<o.w/2+1&&Math.abs(o.b-e)<=13);if(i)return bs(i.i);let s=Ms.map(o=>({i:o.i,d:Math.hypot(o.x-t,o.y-e)})).sort((o,a)=>o.d-a.d)[0],r=Gh.find(o=>Math.hypot(o.mx-t,o.my-e)<9);if(r)return pi(r.approach);s?.d<30&&bs(s.i)};function rv(){let n=innerWidth,t=innerHeight,e=yr.matches?0:performance.now()/1e3,i=Math.min((n-14)/157,(t-102)/157),s=l=>n/2+i*l,r=l=>t*.54+l*i,o=Do(R)>.45;$.fillStyle=o?"#5e8194":"#233542",$.fillRect(0,0,n,t);for(let l of[-80,-40,0,40,80])for(let c of[-80,-40,0,40,80])$.fillStyle=o?"#849eac":"#49606c",$.fillRect(s(l-7),0,14*i,t),$.fillRect(0,r(c-7),n,14*i);for(let l=-60;l<=60;l+=40)for(let c=-60;c<=60;c+=40){$.fillStyle="#162832",$.fillRect(s(l-10),r(c-10),i*20,i*20);for(let u of[-1,1])for(let h of[-1,1])$.fillStyle="#997867",$.fillRect(s(l+5*u-4),r(c+h*5-4),i*8,i*8),$.fillStyle="#d0d6d6",$.fillRect(s(l+5*u-4),r(c+h*5-4),i*8,i*6)}$.save(),$.strokeStyle="#f3f2d950",$.lineWidth=1,$.setLineDash([5,5]);for(let l of[-40,0,40])$.beginPath(),$.moveTo(0,r(l)),$.lineTo(n,r(l)),$.moveTo(s(l),0),$.lineTo(s(l),t),$.stroke();if($.restore(),We.length){$.save(),$.strokeStyle="#15212a",$.lineWidth=7,$.lineJoin="round",$.beginPath(),$.moveTo(s(R.x),r(R.z));for(let l of We)$.lineTo(s(l.x),r(l.z));$.stroke(),$.strokeStyle="#ffb440",$.lineWidth=4,$.stroke(),$.setLineDash([4,12]),$.lineDashOffset=-e*32,$.strokeStyle="#fff7ce",$.lineWidth=2,$.stroke(),$.restore()}Gh=[];for(let l of Vt){let c=s(l.approach.x),u=r(l.approach.z);Gh.push({mx:s(l.x),my:r(l.z-l.face*3.9),approach:l.approach}),$.fillStyle=l.approach===ee||l===mn()?"#ffd267":Ke(R,l).open?R.visited.includes(l.key)?"#8de0bd":"#f1dec0":"#543e44",$.fillRect(c-2.4,u-2.4,4.8,4.8)}if(_e>=0){for(let l of R.people)l.hidden||($.fillStyle=l.hurtUntil>R.minutes?"#ff8063":"#8de8bf",$.beginPath(),$.arc(s(l.x),r(l.z),2.14,0,Math.PI*2),$.fill());for(let l of R.traffic){$.fillStyle=l.braking?"#e56940":"#9eabbd";let c=l.horizontal?8:4,u=l.horizontal?4:8;$.fillRect(s(l.x)-c/2,r(l.z)-u/2,c,u)}}Ms.length||(Ms=sv(s,r));let a=ee??tc();for(let{i:l,x:c,y:u,a:h,b:f}of Ms){let d=qt[l]===a;$.strokeStyle=d?"#ffbb4d":"#d3edfbad",$.lineWidth=1.5,$.beginPath(),$.moveTo(c,u),$.lineTo(h,f),$.stroke(),$.beginPath(),$.arc(c,u,d?5:3.5,0,2*Math.PI),$.fillStyle=d?"#ffd57c":"#fff",$.fill(),d&&($.beginPath(),$.arc(c,u,9+3*Math.sin(e*4),0,2*Math.PI),$.stroke())}for(let{i:l,a:c,b:u}of Ms)Zl(c,u+6,qt[l].name,qt[l]===a||Vt[a?.key]?.id===l);a?.key!=null&&($.strokeStyle="#ffab3a",$.lineWidth=3,$.beginPath(),$.arc(s(a.x),r(a.z),8,0,2*Math.PI),$.stroke()),$.fillStyle="#59cbfc",$.fillRect(s(R.car.x)-6,r(R.car.z)-6,12,12),$.fillStyle="#fff",$.strokeStyle="#ff802e",$.lineWidth=3,$.beginPath(),$.arc(s(R.x),r(R.z),6,0,Math.PI*2),$.fill(),$.stroke(),R.patrol&&($.fillStyle=e%1>.5?"#67baff":"#ff4642",$.strokeStyle=$.fillStyle,$.beginPath(),$.arc(s(R.patrol.x),r(R.patrol.z),10+3*Math.sin(e*4),0,Math.PI*2),$.stroke(),$.fillRect(s(R.patrol.x)-5,r(R.patrol.z)-5,10,10))}function Od(){if($.clearRect(0,0,innerWidth,innerHeight),xe&&R.inside&&_e>=0?Mu($,R.inside):xe?rv():en.draw(R,_e<0,yr.matches?0:_e<0?performance.now()/1e3:R.time,fi,vr,di,kd),_e<0)return;let n=Lt("#radio"),t=R.time-R.hit;if(t>=0&&t<.55&&!yr.matches){let g=$.createRadialGradient(innerWidth/2,innerHeight/2,innerWidth*.12,innerWidth/2,innerHeight/2,Math.hypot(innerWidth,innerHeight)*.55);g.addColorStop(0,"transparent"),g.addColorStop(1,"rgba(255,63,16,"+(.65-t)+")"),$.fillStyle=g,$.fillRect(0,0,innerWidth,innerHeight)}n.classList.toggle("alert",!!R.heat),Lt("#vitals").textContent=mi(R)+" \xB7 "+sc(R)+"\u3000\u5065\u5EB7 "+R.hp+"\u3000\u8F66\u51B5 "+R.condition,Lt("#vitals").classList.toggle("low",R.hp<70||R.condition<70);let i=R.patrol?(R.patrol.arrival>R.time?"\u51FA\u8B66\u4E2D \xB7 "+Math.ceil(R.patrol.arrival-R.time)+" \u79D2":R.patrol.lost>0?"\u641C\u5BFB\u5269 "+Math.ceil(uc(R)-R.patrol.lost)+" \u79D2":"\u8FFD\u6355 \xB7 "+Math.round(Se(R.patrol,R))+" \u7C73")+"\u3000\u5904\u7406 \u2197":(R.meeting?"\u8857\u5934 !\u3000":"")+"\u7535\u53F0 \xB7 "+ln(R).title+" \u2197";Lt("#dispatch").textContent!==i&&(Lt("#dispatch").textContent=i);let s=tc();if(!xe&&!R.inside){if(R.patrol){let[m,p,v]=en.project(R.patrol,2.7);v>0&&v<1&&p>105&&p<innerHeight-90&&Zl(m,p,R.patrol.lost?"\u641C\u5BFB\u4E2D":R.patrol.cruiser?"\u8B66\u8F66":"\u5DE1\u8B66")}let g=ee||s;for(let m of g&&!qt.includes(g)?[g,...qt]:qt){let p=m===g;if(Se(m,R)<2||!p&&Se(m,R)>16)continue;let[v,y,_]=en.project(m,1.15);if(_>0&&_<=1&&v>18&&v<innerWidth-18&&y>100&&y<innerHeight-70){$.save(),$.translate(v,y),$.rotate(Math.PI/4),$.lineWidth=2,$.strokeStyle="#1d2536",$.fillStyle=p?"#ffbc47":"#fff3c5";let A=p?14:8;$.fillRect(-A/2,-A/2,A,A),$.strokeRect(-A/2,-A/2,A,A),$.restore(),vr&&Zl(v,y-16,m.name,p)}else{if(!p)continue;let A=m.x-R.x,P=m.z-R.z,D=Math.atan2(A,P)-fi,b=Math.sin(D),S=Math.cos(D),L=1/Math.max(Math.abs(b)/(innerWidth*.5-28),Math.abs(S)/Math.max(32,innerHeight*.5-136));$.save(),$.translate(innerWidth*.5+L*b,innerHeight*.5+L*S),$.rotate(-D),$.fillStyle="#ffbe45",$.strokeStyle="#443126",$.lineWidth=2,$.beginPath(),$.moveTo(0,13),$.lineTo(-9,-8),$.lineTo(0,-4),$.lineTo(9,-8),$.closePath(),$.stroke(),$.fill(),$.restore()}}}let r=R.inside,o=r?Vt[r.key]:ki(R),a=Er(R);if(R.meeting&&!R.heat){let g=gi(R),m=Math.min((innerWidth-14)/157,(innerHeight-102)/157),[p,v,y]=xe?[innerWidth/2+g.x*m,innerHeight*.54+g.z*m,.5]:en.project(g,2.7);y>0&&y<1&&v>80&&(xe||Se(R,g)<26)&&($.fillStyle="#fcce6a",$.beginPath(),$.arc(p,v,xe?7:10,0,Math.PI*2),$.fill(),$.fillStyle="#341e09",$.font="bold 13px sans-serif",$.textAlign="center",$.fillText("!",p,v+4))}let l=kh[_e]+"\u3000\xA5"+R.cash+"\u3000\u4EBA\u7F18 "+R.rep+(R.heat?"\u3000"+"\u2605".repeat(R.heat):"");Lt("b").textContent!==l&&(Lt("b").textContent=l);let c=Lt("#talk"),u=Lt("#enter");if(c.hidden=!a||R.heat>0&&!(a.hurtUntil>R.minutes),a&&(c.textContent=(a.hurtUntil>R.minutes?"\u65BD\u6551 \xB7 ":gi(R)===a?"\u6C42\u52A9 \xB7 ":"\u4EA4\u8C08 \xB7 ")+On(a),!xe&&!c.hidden)){let[g,m,p]=en.project(a,2.29);p>0&&p<1&&g>32&&g<innerWidth-32&&m>135&&m<innerHeight-111&&Zl(g,m,On(a))}if(r){let g=Bn[r.key],m=Ps(r,g.host),p=Ps(r,g.focus);u.hidden=!p,u.textContent=o.task;let v=m?"\u4EA4\u8C08 \xB7 "+o.host:p?o.task:"\u6CBF\u5730\u6BEF\u8D70\u8FD1"+o.host;Lt("article").textContent=o.name+"\u3000"+v,Lt("#act").textContent=m?"\u4EA4\u8C08":p?"\u67E5\u770B":"\u4E92\u52A8",Lt("#car").textContent="\u51FA\u95E8";return}u.hidden=!!R.heat||!o||We.length>0,o&&(u.textContent=(Ke(R,o).open?"\u8FDB\u5C4B \xB7 ":"\u6253\u70CA \xB7 ")+o.name);let h=ee&&ee!==s?"\u8857\u533A\u5BFB\u8DEF":R.bulletin.taken?"\u7535\u53F0 "+(R.bulletin.step+1)+"/3":mn()?"\u634E\u5E26"+Cs({id:R.delivery})[2]:R.job!==null?Un[R.job][2]:Je(R)?.[1]||"\u81EA\u7531\u6D3B\u52A8",f=ee||s,d="<strong>"+h+"</strong>\u3000"+(f?f.name+" \xB7 "+Math.round(Se(f,R))+" \u7C73 \xB7 "+(We.length?"\u884C\u8FDB\u4E2D":"\u5E26\u8DEF \u2197"):"\u8857\u574A\u59D4\u6258\u5168\u90E8\u5B8C\u6210");Lt("article").innerHTML!==d&&(Lt("article").innerHTML=d);let x=xr(R);Lt("#act").classList.toggle("near",x>=0),Lt("#act").textContent=R.heat?a?.hurtUntil>R.minutes?"\u65BD\u6551":"\u5904\u7406\u8FFD\u6355":x===-1?"\u4E92\u52A8":qt[x].name,Lt("#car").textContent=R.drive?"\u4E0B\u8F66":"\u4E0A\u8F66",R.contact&&!We.length&&R.time-jl>2&&(jl=R.time,re(R.drive?"\u5239\u8F66 \xB7 "+R.contact:"\u524D\u9762\u6709"+R.contact+"\uFF0C\u7ED5\u4E00\u4E0B"))}var jl=-10,Yl=0;function Jd(n){if(requestAnimationFrame(Jd),Xn.open&&Oe&&!document.hidden&&(Od(),Oe=!1),Xn.open||document.hidden){Yl=n;return}if(!Oe&&(_e<0&&(xe||yr.matches||en.software)||n-Yl<(xe?20:en.software?240:_e<0?50:32)))return;let t=Math.min(ee?.56:.26,(n-Yl)/1e3);if(Yl=n,_e>=0){let e=_r[0]+ql("d","arrowright")-ql("a","arrowleft"),i=_r[1]+ql("s","arrowdown")-ql("w","arrowup");if((e||i)&&(Ss=null),!xe&&Ss!==null){Wh&&(di+=(1.23-di)*(yr.matches?1:1-Math.exp(-6*t)));let o=Ss-fi;fi+=Math.atan2(Math.sin(o),Math.cos(o))*(yr.matches?1:1-Math.exp(-6*t))}let s=xe?1:Math.cos(fi),r=xe?0:Math.sin(fi);for(R.inside&&vu(R,e,i,t);!R.inside&&t>1e-8;){let o=Math.min(.025,t);(e||i)&&(We=[],ee=null);let a=ee?Ud(R,We,ee,o):Hl(R,s*e+r*i,s*i-r*e,o);if(a&&(jl=R.time+1,gn(),re(a),We=[]),ee?.person&&R.meeting?.person!==ee.id&&(Sr(),re("\u8857\u574A\u5DF2\u7ECF\u79BB\u5F00\u4E86\u3002")),ee?.person&&Se(ee,R)<(R.drive?4.5:2.95)&&(We=[]),ee&&!We.length){if(!a&&Se(ee,R)<4.9){if(re("\u5DF2\u5230\u8FBE"+ee.name+(ee.name==="\u51FA\u79DF\u8F66"?"\uFF0C\u6309\u4E0A\u8F66":R.drive?"\uFF0C\u53EF\u4E92\u52A8\u6216\u4E0B\u8F66":"\uFF0C\u53EF\u4EE5\u4E92\u52A8\u4E86")),!xe&&!ui&&!vr&&!ee.person&&ee.name!=="\u51FA\u79DF\u8F66"){let l=ee.key!=null?Vt[ee.key].face===-1:ee.z===9||ee.z===-31,c=ee.frontX??ee.x;Wh=innerWidth<innerHeight&&di===1,Ss=(l?Math.PI:0)+Math.atan2((l?1:-1)*(c-R.x),3.7)}}else a||re("\u524D\u9762\u6CA1\u6709\u901A\u8DEF\uFF0C\u6362\u4E2A\u65B9\u5411\u518D\u8BD5\u3002");ee=null}t-=o}n-Fd>1800&&(Fd=n,gn())}Od(),Oe=!1}requestAnimationFrame(Jd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
