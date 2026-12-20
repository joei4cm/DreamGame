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
(()=>{var gt=[{x:14,z:-9,frontX:16,name:"\u5DE5\u4EBA\u6587\u5316\u5BAB",sign:"\u5DE5 \u4EBA \u6587 \u5316 \u5BAB"},{x:-15,z:-9,frontX:-16,name:"\u7EA2\u661F\u5F55\u50CF\u5385",sign:"\u7EA2 \u661F \u5F55 \u50CF \u5385"},{x:-26,z:9,frontX:-24,name:"\u5C0F\u5356\u90E8",sign:"\u53CB \u8C0A \u98DF \u6742 \u5E97"},{x:14,z:31,frontX:16,name:"\u4FEE\u8F66\u94FA",sign:"\u987A \u53D1 \u4FEE \u7406 \u90E8"},{x:26,z:-9,frontX:24,name:"\u6D3E\u51FA\u6240",sign:"\u677E \u5317 \u6D3E \u51FA \u6240"},{x:54,z:-9,frontX:60,name:"\u706B\u8F66\u7AD9",sign:"\u677E \u5317 \u7AD9"},{x:-14,z:31,frontX:-16,name:"\u804C\u5DE5\u533B\u9662",sign:"\u5E02 \u4E8C \u9662 \u95E8 \u8BCA"},{x:-14,z:-49,frontX:-20,name:"\u94F8\u9020\u8F66\u95F4",sign:"\u7B2C \u4E00 \u94F8 \u9020 \u5382"},{x:14,z:9,frontX:16,name:"\u997A\u5B50\u9986",sign:"\u8001 \u738B \u5BB6 \u997A \u5B50"},{x:-14,z:9,frontX:-16,name:"\u7535\u8BDD\u4EAD",sign:"\u516C \u7528 \u7535 \u8BDD"},{x:26,z:9,frontX:24,name:"\u62A5\u520A\u4EAD",sign:"\u665A \u62A5 \u96F6 \u552E"},{x:13,z:-31,frontX:16,name:"\u5BB6\u5C5E\u9662",sign:"\u4E00 \u5382 \u5BB6 \u5C5E \u9662"},{x:-54,z:-8,frontX:-56,name:"\u516C\u4EA4\u603B\u7AD9",sign:"\u4E00 \u8DEF \u7535 \u8F66"},{x:54,z:31,frontX:56,name:"\u8001\u6FA1\u5802",sign:"\u4EBA \u6C11 \u6D74 \u6C60"}],Rm={"20,-20":[0,4,11,-1],"-20,-20":[-1,1,-1,-1],"-20,20":[-1,6,2,9],"20,20":[3,-1,8,10],"-60,-20":[-1,12,-1,-1],"60,20":[13,-1,-1,-1]},kf=[["\u5267\u573A","\u653E\u6620\u5458\u8001\u5468","\u68C0\u67E5\u653E\u6620\u673A","\u7A7A\u5EA7\u4E0A\u642D\u7740\u4E00\u6761\u56F4\u5DFE\uFF0C\u94F6\u5E55\u4E0A\u53C8\u4EAE\u8D77\u4E86\u9ED1\u767D\u7684\u677E\u5317\u3002","\u5E55\u5E03"],["\u5F71\u5385","\u5C0F\u5B5F","\u5012\u5E26\u8BD5\u64AD","\u5F55\u50CF\u5E26\u5494\u54D2\u4E00\u54CD\uFF0C\u96EA\u82B1\u91CC\u4F20\u6765\u6B66\u6253\u7247\u7684\u9523\u9F13\u3002","\u78C1\u5E26"],["\u5546\u5E97","\u5170\u59E8","\u6E05\u70B9\u6C7D\u6C34","\u67DC\u53F0\u5E95\u4E0B\u85CF\u7740\u4E00\u7BB1\u6A58\u5B50\u6C7D\u6C34\uFF0C\u74F6\u76D6\u4E0A\u90FD\u7ED3\u4E86\u971C\u3002","\u6C7D\u6C34"],["\u8F66\u95F4","\u5927\u52C7","\u8BD5\u8F6C\u7535\u673A","\u6362\u8FC7\u8F74\u627F\u7684\u7535\u673A\u8F6C\u8D77\u6765\uFF0C\u4E0D\u518D\u6709\u523A\u8033\u7684\u6742\u97F3\u3002","\u9F7F\u8F6E"],["\u503C\u73ED\u5BA4","\u9648\u6240\u957F","\u7FFB\u9605\u503C\u73ED\u7C3F","\u6700\u540E\u4E00\u680F\u8BB0\u7740\u4E00\u8F86\u501F\u51FA\u7684\u72EC\u8F6E\u8F66\u3002","\u8B66\u5FBD"],["\u5019\u8F66\u5BA4","\u68C0\u7968\u5458\u5C0F\u5218","\u6838\u5BF9\u65F6\u523B","\u5F00\u5F80\u5317\u8FB9\u7684\u5C0F\u6162\u8F66\u4ECA\u665A\u665A\u70B9\uFF0C\u5019\u8F66\u5BA4\u91CC\u6709\u4EBA\u6CE1\u4E0A\u4E86\u9762\u3002","\u8F66\u7968"],["\u8BCA\u5BA4","\u738B\u5927\u592B","\u6574\u7406\u836F\u7BB1","\u642A\u74F7\u7F38\u91CC\u8FD8\u6CE1\u7740\u6E29\u5EA6\u8BA1\uFF0C\u7A97\u53F0\u4E0A\u667E\u7740\u6D17\u597D\u7684\u7EB1\u5E03\u3002","\u836F\u7BB1"],["\u8F66\u95F4","\u9A6C\u5E08\u5085","\u7ED9\u673A\u5E8A\u9001\u7535","\u5382\u91CC\u7684\u7B2C\u4E00\u53F0\u673A\u5E8A\u662F\u5DE5\u4EBA\u4EEC\u7528\u722C\u7281\u62C9\u8FDB\u6765\u7684\u3002","\u94A2\u952D"],["\u996D\u9986","\u738B\u5927\u5A18","\u4E0B\u9505\u716E\u997A\u5B50","\u4E09\u5F00\u6C34\uFF0C\u997A\u5B50\u6D6E\u4E86\u4E0A\u6765\u3002\u5927\u5A18\u5728\u76D8\u8FB9\u591A\u6401\u4E86\u4E00\u74E3\u849C\u3002","\u6C34\u997A"],["\u7535\u8BDD\u5C40","\u8BDD\u52A1\u5458\u5C0F\u4E54","\u63A5\u901A\u957F\u9014","\u7535\u8BDD\u90A3\u5934\u4F20\u6765\u4E00\u53E5\uFF0C\u5988\uFF0C\u5E74\u4E09\u5341\u6211\u51C6\u80FD\u5230\u5BB6\u3002","\u542C\u7B52"],["\u4E66\u5E97","\u62A5\u7AE5\u4EAE\u4EAE","\u7FFB\u770B\u665A\u62A5","\u526F\u520A\u4E0A\u5370\u7740\u5382\u91CC\u7684\u5F81\u6587\uFF0C\u9898\u76EE\u53EB\u300A\u6211\u5BB6\u7A97\u5916\u7684\u70DF\u56F1\u300B\u3002","\u665A\u62A5"],["\u6C11\u5C45","\u5F20\u5927\u7237","\u6253\u5F00\u6536\u97F3\u673A","\u8BC4\u4E66\u521A\u8BB2\u5230\u7D27\u8981\u5904\uFF0C\u5C4B\u91CC\u5C4B\u5916\u7684\u4EBA\u90FD\u5B89\u9759\u4E0B\u6765\u3002","\u6696\u58F6"],["\u5019\u8F66\u5BA4","\u8C03\u5EA6\u5458\u80E1\u59D0","\u62E8\u52A8\u53D1\u8F66\u724C","\u4E00\u5F20\u6708\u7968\uFF0C\u80FD\u5750\u4E00\u6574\u6708\u4ECE\u5BB6\u5C5E\u9662\u5230\u5382\u5B50\u7684\u65E9\u73ED\u8F66\u3002","\u6708\u7968"],["\u6D74\u6C60","\u6413\u6FA1\u5E08\u5085","\u62E7\u5F00\u70ED\u6C34","\u6C60\u5B50\u8FB9\u4E0A\u70ED\u6C14\u817E\u817E\uFF0C\u6728\u724C\u4E0A\u523B\u7740\u4E00\u4E2A\u892A\u4E86\u8272\u7684\u53F7\u7801\u3002","\u624B\u724C"]],Vf=[["\u6C11\u5C45","\u5BB6\u5C5E\u697C","\u5B59\u5976\u5976","\u6253\u5F00\u6536\u97F3\u673A","\u7A97\u53F0\u4E0A\u6401\u7740\u521A\u51BB\u597D\u7684\u68A8\uFF0C\u7089\u53F0\u4E0A\u6E29\u7740\u4E00\u9505\u9178\u83DC\u3002","\u51BB\u68A8"],["\u4E66\u5E97","\u65E7\u4E66\u793E","\u675C\u8001\u5E08","\u7FFB\u5F00\u65E7\u4E66","\u4E66\u9875\u91CC\u5939\u7740\u4E00\u5F20\u6BD5\u4E1A\u7167\uFF0C\u80CC\u9762\u5199\u7740\u5E38\u56DE\u677E\u5317\u770B\u770B\u3002","\u4E66\u7B7E"],["\u996D\u9986","\u9762\u9986","\u4E8E\u5E08\u5085","\u7AEF\u7897\u70ED\u9762","\u7897\u5E95\u5367\u7740\u4E2A\u8377\u5305\u86CB\uFF0C\u5E08\u5085\u8BF4\u4ECA\u5929\u7B97\u4ED6\u8BF7\u3002","\u9762\u7897"],["\u8F66\u95F4","\u949F\u8868\u4FEE\u7406","\u8001\u8D3A","\u7ED9\u5EA7\u949F\u4E0A\u5F26","\u6EF4\u7B54\u58F0\u91CD\u65B0\u54CD\u8D77\uFF0C\u5E97\u91CC\u7684\u949F\u53C8\u8D70\u5230\u4E86\u4E00\u8D77\u3002","\u53D1\u6761"],["\u5546\u5E97","\u4F9B\u9500\u793E","\u7530\u59D0","\u6574\u7406\u5E74\u8D27","\u67DC\u53F0\u4E0A\u6446\u7740\u6210\u6346\u7684\u7EA2\u7EB8\u548C\u521A\u62C6\u5C01\u7684\u5927\u767D\u5154\u7CD6\u3002","\u7CD6\u7EB8"],["\u5F71\u5385","\u5C0F\u653E\u6620\u5BA4","\u5C0F\u59DC","\u653E\u6620\u8001\u80F6\u7247","\u94F6\u5E55\u4E0A\u662F\u8001\u5382\u7B2C\u4E00\u6B21\u5F00\u7089\u7684\u5F71\u50CF\u3002","\u80F6\u7247"],["\u6C11\u5C45","\u804C\u5DE5\u5BBF\u820D","\u8BB8\u5E08\u5085","\u6536\u542C\u591C\u8BDD","\u5BBF\u820D\u5899\u4E0A\u8D34\u7740\u591C\u73ED\u8868\uFF0C\u6696\u6C14\u7247\u70D8\u7740\u68C9\u624B\u5957\u3002","\u624B\u5957"],["\u8BCA\u5BA4","\u536B\u751F\u6240","\u767D\u62A4\u58EB","\u76D8\u70B9\u7EB1\u5E03","\u5C0F\u836F\u7BB1\u91CC\u538B\u7740\u597D\u51E0\u5C01\u624B\u5199\u7684\u611F\u8C22\u4FE1\u3002","\u7EA2\u5341\u5B57"],["\u503C\u73ED\u5BA4","\u5C45\u59D4\u4F1A","\u6797\u4E3B\u4EFB","\u67E5\u770B\u901A\u77E5","\u5E74\u591C\u996D\u51D1\u684C\u7684\u540D\u5355\u4E0A\u53C8\u591A\u4E86\u4E24\u4E2A\u540D\u5B57\u3002","\u7EA2\u7EB8"],["\u7535\u8BDD\u5C40","\u90AE\u7535\u6240","\u674E\u5E08\u5085","\u5206\u62E3\u5BB6\u4E66","\u90AE\u6233\u4ECE\u5929\u5357\u6D77\u5317\u6765\uFF0C\u4FE1\u5C01\u4E0A\u8D34\u7684\u90FD\u662F\u4E00\u679A\u5C0F\u5C0F\u7684\u864E\u3002","\u90AE\u7968"],["\u5546\u5E97","\u526F\u98DF\u5E97","\u6885\u59D0","\u79F0\u534A\u65A4\u74DC\u5B50","\u94C1\u76AE\u6876\u521A\u63ED\u5F00\uFF0C\u7092\u74DC\u5B50\u7684\u9999\u5473\u5C31\u98D8\u5230\u4E86\u8857\u4E0A\u3002","\u79E4\u7823"]],Im=["\u5317\u5C97","\u5DE5\u519C","\u4E1C\u98CE","\u7EA2\u65D7","\u65B0\u5B89","\u5357\u5C97","\u5382\u524D","\u5EFA\u8BBE"],Ot=[];for(let n of[-60,-20,20,60])for(let t of[-60,-20,20,60]){let e=n===-20&&t===-60?7:n===60&&t===-20?5:-1;for(let i=0;i<(e>=0?1:4);i++){let s=e>=0?e:Rm[[n,t]]?.[i]??-1,r=i<2?1:-1,o=Ot.length,a=e>=0?n:n+(i%2?4.18:-4.18),c=t+r*(e>=0?7.96:7.94),[l,u,h,f,d,x]=s<0?Vf[o%Vf.length]:[kf[s][0],gt[s].name,...kf[s].slice(1)],g=Im[(t+60)/20+(r>0?1:0)]+"\u8857 "+(Math.round(a)+70)+" \u53F7",p=s<0?g.slice(0,2)+u:u;Ot.push({key:o,bx:n,bz:t,id:s,face:r,x:a,z:c,big:e>=0,kind:l,name:p,host:h,task:f,line:d,stamp:x,address:g,approach:{x:Math.round(a),z:Math.round(c+r*3),frontX:a,name:p,key:o}})}}var Hf=Ot.length,Pm=[["\u677E\u6797\u5C0F\u533A","\u6C11\u5C45","\u95E8\u536B\u5218\u53D4","\u6536\u542C\u8BC4\u4E66","\u7EA2\u7A97\u82B1\u6620\u5728\u642A\u74F7\u8336\u76D8\u4E0A\u3002","\u7A97\u82B1"],["\u677E\u5317\u5C0F\u5B66","\u5B66\u6821","\u987E\u8001\u5E08","\u7FFB\u5F00\u7EC3\u4E60\u518C","\u6700\u540E\u4E00\u9875\u753B\u7740\u6C5F\u8FB9\u7684\u51B0\u6ED1\u68AF\u3002","\u7C89\u7B14"],["\u7EA2\u65D7\u65E9\u5E02","\u5546\u5E97","\u7530\u5A76","\u6253\u5F00\u679C\u7BB1","\u51BB\u68A8\u5728\u51B7\u6C34\u91CC\u7ED3\u51FA\u4E00\u5C42\u8584\u51B0\u3002","\u51BB\u68A8"],["\u6C7D\u8F66\u884C","\u8F66\u95F4","\u9F50\u5E08\u5085","\u8BD5\u8F66\u5E8A","\u8001\u5E08\u5085\u542C\u53D1\u52A8\u673A\u7684\u58F0\u97F3\u5C31\u77E5\u9053\u8BE5\u6362\u54EA\u6839\u76AE\u5E26\u4E86\u3002","\u8F66\u94A5\u5319"],["\u6C5F\u666F\u82B1\u56ED","\u6C11\u5C45","\u7BA1\u7406\u5458\u4F55\u59D0","\u8C03\u597D\u5E7F\u64AD","\u9694\u7740\u53CC\u5C42\u7A97\u4E5F\u80FD\u542C\u89C1\u6865\u4E0A\u7684\u5217\u8F66\u3002","\u6C5F\u666F"],["\u6C5F\u7554\u51B0\u573A","\u5019\u8F66\u5BA4","\u66F2\u6559\u7EC3","\u770B\u5708\u901F\u8868","\u6728\u724C\u4E0A\u5BC6\u5BC6\u9EBB\u9EBB\u5730\u5199\u6EE1\u4E86\u5B69\u5B50\u4EEC\u7684\u540D\u5B57\u3002","\u51B0\u5200"],["\u6EE8\u6C5F\u5C0F\u94FA","\u5546\u5E97","\u5E97\u5458\u6768\u59D0","\u6574\u7406\u8D27\u67B6","\u67DC\u53F0\u91CC\u7559\u7740\u7B2C\u4E00\u7B14\u751F\u610F\u7684\u624B\u5199\u5C0F\u7968\u3002","\u8D26\u672C"],["\u677E\u82B1\u6C5F","\u5019\u8F66\u5BA4","\u8239\u5DE5\u97E9\u53D4","\u7FFB\u770B\u8F6E\u6E21\u8868","\u5C01\u6C5F\u4E86\uFF0C\u552E\u7968\u5458\u628A\u660E\u5E74\u7B2C\u4E00\u73ED\u8239\u5708\u4E86\u8D77\u6765\u3002","\u8239\u7968"]];for(let[n,[t,e,i,s,r,o]]of Pm.entries()){let a=n%4*40-60,c=n<4?-1:1,l=100+c*7.94,u=Ot.length,h=gt.length,f={x:a,z:100+c*11,frontX:a,name:t,key:u};gt.push({x:a,z:f.z,frontX:a,name:t,sign:h===21?"\u677E \u82B1 \u6C5F \u7801 \u5934":Array.from(t).join(" ")}),Ot.push({key:u,id:h,bx:a,bz:100,x:a,z:l,face:c,kind:e,host:i,task:s,line:r,stamp:o,approach:f,name:t,big:!0,address:(c<0?"\u7EA2\u65D7\u8857 ":"\u6EE8\u6C5F\u8DEF ")+(a+72)+" \u53F7"})}function _i(n){return n.drive||n.inside?null:Ot.find(t=>Math.abs(n.x-t.x)<(t.big?8:4.15)&&(n.z-t.z)*t.face>0&&(n.z-t.z)*t.face<5.61)}function Qa(n,t,e){return n===20&&t===-20&&e===0?-1.126:-9.782}var br={x:-73.67,z:-17.4,angle:0,w:1.31,l:4.78};var kn=[{id:"song",name:"\u6CA1\u6709\u5531\u5B8C\u7684 B \u9762",icon:"tape",start:9,voice:"\u8BDD\u52A1\u5458\u5C0F\u4E54",pitch:"\u516C\u7528\u7535\u8BDD\u65E0\u4EBA\u63A5\u542C\uFF0C\u542C\u7B52\u91CC\u5374\u6709\u4E00\u67B6\u624B\u98CE\u7434\u3002",intro:`\u300C\u4F60\u542C\uFF0C\u66F2\u5B50\u5230\u8FD9\u513F\u5C31\u65AD\u4E86\u3002\u5341\u516B\u5E74\u524D\uFF0C\u4E94\u4E2A\u591C\u73ED\u5DE5\u4EBA\u628A\u6B4C\u5F55\u5728\u4E00\u76D8\u5E26\u5B50\u4E0A\uFF0C\u7EA6\u597D\u6563\u4F19\u90A3\u5929\u8C01\u4E5F\u4E0D\u8BB8\u54ED\u3002\u300D

\u5C0F\u4E54\u7FFB\u8FC7\u78C1\u5E26\u3002\u80CC\u9762\u53EA\u5199\u4E86\u56DB\u4E2A\u5B57\uFF0C\u7559\u7ED9\u540E\u6765\u3002`,paths:[["\u627E\u5C0F\u5B5F\u542C\u65E7\u58F0\u8F68",1,"\u5C0F\u5B5F\u628A\u5F55\u50CF\u673A\u642C\u5230\u7A97\u53E3\u3002\u96EA\u82B1\u5C4F\u91CC\uFF0C\u4E00\u4E2A\u59D1\u5A18\u7AD9\u5728\u53F0\u4FA7\u6BD4\u624B\u52BF\u3002\u6BCF\u6BD4\u4E00\u6B21\uFF0C\u624B\u98CE\u7434\u5C31\u54CD\u4E00\u58F0\u3002\u6700\u540E\u5979\u671D\u955C\u5934\u62DB\u4E86\u62DB\u624B\u3002"],["\u53BB\u5BB6\u5C5E\u9662\u627E\u5439\u7434\u7684\u4EBA",11,"\u5F20\u5927\u7237\u7684\u5C0F\u624B\u6307\u5DF2\u7ECF\u4F38\u4E0D\u76F4\u4E86\u3002\u4ED6\u7528\u52FA\u5B50\u6572\u7740\u642A\u74F7\u7F38\uFF0C\u505C\u5728\u6700\u540E\u4E00\u62CD\u3002\u300C\u8F6E\u5230\u4F60\u63A5\u4E86\u3002\u6211\u95FA\u5973\u4E5F\u662F\u6253\u8FD9\u513F\u5B66\u7684\u3002\u300D"]],task:"tape",ends:[["\u7559\u4E0B\u539F\u58F0\u548C\u4F60\u7684\u5C3E\u594F","\u5408\u594F\u5E26","\u5C0F\u4E54\u6309\u4E0B\u514D\u63D0\u3002\u5F20\u5927\u7237\u8F7B\u8F7B\u63A5\u4E0A\u6700\u540E\u4E00\u62CD\uFF0C\u628A\u7535\u8BDD\u90A3\u5934\u7684\u5973\u513F\u9017\u7B11\u4E86\u3002","\u7535\u8BDD\u4EAD\u6302\u8D77\u542C\u6B4C\u724C\uFF0C\u53EF\u4EE5\u968F\u65F6\u6539\u5F55\u5C3E\u594F\u3002",6,4,"\u5408\u594F\u70B9\u64AD","\u7434\u58F0\u662F\u8001\u5F20\u7684\uFF0C\u6700\u540E\u90A3\u4E00\u5C0F\u6BB5\u662F\u4F60\u5F39\u7684\u5427\uFF1F"],["\u526A\u6210\u65B0\u66F2\uFF0C\u4EA4\u7ED9\u591C\u73ED\u5E7F\u64AD","\u70B9\u6B4C\u5E26","\u4E0B\u4E00\u73ED\u8F66\u8FDB\u7AD9\uFF0C\u53F8\u673A\u8DDF\u7740\u65B0\u66F2\u6572\u4E86\u4E24\u4E0B\u65B9\u5411\u76D8\u3002\u540E\u6765\u6BCF\u8D9F\u591C\u8F66\u5F00\u95E8\uFF0C\u90FD\u4F1A\u5148\u54CD\u8D77\u8FD9\u516B\u4E2A\u97F3\u3002","\u70B9\u6B4C\u53F0\u4E0A\u7EBF\uFF0C\u6536\u5230\u7B2C\u4E00\u7B14\u7A3F\u8D39\u3002",25,1,"\u591C\u73ED\u70B9\u6B4C","\u521A\u624D\u8F66\u4E0A\u90A3\u66F2\u5B50\uFF0C\u5B69\u5B50\u4E00\u8DEF\u54FC\u5230\u4E86\u5BB6\u3002"]]},{id:"lamp",name:"\u5382\u95E8\u53E3\u7684\u5317\u6781\u661F",icon:"star",start:3,voice:"\u673A\u4FEE\u5DE5\u5927\u52C7",pitch:"\u8001\u5382\u7684\u661F\u706F\u62C6\u4E86\u3002\u6709\u4EBA\u8FD8\u9760\u5B83\u8BA4\u56DE\u5BB6\u7684\u8DEF\u3002",intro:`\u5927\u52C7\u62B1\u7740\u4E00\u9897\u94C1\u76AE\u661F\u3002\u706F\u80CC\u540E\u523B\u7740\u4E94\u4E2A\u540D\u5B57\u3002

\u300C\u4EE5\u524D\u6211\u5988\u4E0B\u591C\u73ED\uFF0C\u9694\u7740\u534A\u4E2A\u57CE\u770B\u89C1\u8FD9\u9897\u661F\uFF0C\u5C31\u77E5\u9053\u8FD8\u6709\u8F66\u3002\u5982\u4ECA\u5382\u724C\u8981\u6362\uFF0C\u8F66\u7AD9\u4E5F\u632A\u4E86\u3002\u54B1\u628A\u706F\u6302\u54EA\u513F\uFF1F\u300D`,paths:[["\u53BB\u94F8\u9020\u8F66\u95F4\u627E\u65E7\u706F\u5EA7",7,"\u9A6C\u5E08\u5085\u62FF\u51FA\u4E00\u4E2A\u642A\u74F7\u76D2\u3002\u91CC\u9762\u4E94\u4E2A\u5C0F\u706F\u6CE1\uFF0C\u6BCF\u4E2A\u90FD\u7528\u4E00\u5F20\u65E7\u8C31\u5B50\u5305\u7740\u3002\u4ED6\u628A\u63A5\u7EBF\u56FE\u8D34\u5728\u5DE5\u5177\u7BB1\u4E0A\u3002"],["\u5411\u516C\u4EA4\u603B\u7AD9\u501F\u4E00\u5757\u7535\u74F6",12,"\u80E1\u59D0\u6307\u4E86\u6307\u8F66\u5E93\u91CC\u6700\u540E\u4E00\u8F86\u7535\u8F66\u3002\u300C\u6765\uFF0C\u8BD5\u8BD5\u8FD9\u5757\u7535\u74F6\u3002\u7B2C\u4E00\u8D9F\u591C\u73ED\u5C31\u662F\u5B83\u8DD1\u7684\u3002\u522B\u628A\u6B63\u8D1F\u63A5\u53CD\u55BD\u3002\u300D"]],task:"grid",ends:[["\u8BA9\u5B83\u7167\u7740\u4FEE\u8F66\u94FA\u7684\u591C\u73ED","\u957F\u660E\u706F","\u7B2C\u4E00\u4F4D\u8FDB\u95E8\u7684\u5BA2\u4EBA\u662F\u63A8\u8F66\u7684\u8001\u592A\u592A\u3002\u5927\u52C7\u7ED9\u8F66\u8F74\u70B9\u4E86\u6CB9\uFF0C\u6CA1\u6536\u94B1\u3002\u300C\u6211\u5988\u4EE5\u524D\u4E5F\u8FD9\u4E48\u63A8\u7740\u6211\u8D70\u3002\u300D","\u4FEE\u8F66\u94FA\u901A\u5BB5\u8425\u4E1A\uFF0C\u672C\u89D2\u8272\u68C0\u4FEE\u514D\u8D39\u3002",0,5,"\u901A\u5BB5\u68C0\u4FEE","\u534A\u591C\u65AD\u94FE\u5B50\u4E5F\u4E0D\u6015\u4E86\uFF0C\u770B\u89C1\u661F\u661F\u5C31\u80FD\u4FEE\u8F66\u3002"],["\u7ED9\u603B\u7AD9\u505A\u4E00\u76CF\u7B49\u8F66\u706F","\u5019\u8F66\u706F","\u80E1\u59D0\u628A\u7AD9\u724C\u5F80\u706F\u4E0B\u632A\u4E86\u4E24\u6B65\u3002\u672B\u73ED\u8F66\u5DF2\u7ECF\u5F00\u8D70\uFF0C\u6709\u4EBA\u5374\u5728\u5149\u5E95\u4E0B\u7ED9\u5B69\u5B50\u8BFB\u5B8C\u4E86\u4E00\u6574\u672C\u8FDE\u73AF\u753B\u3002","\u603B\u7AD9\u70B9\u4EAE\u661F\u706F\uFF0C\u9886\u5230\u4E00\u7B14\u5B89\u88C5\u8D39\u3002",22,2,"\u661F\u5149\u5019\u8F66","\u90A3\u9897\u661F\u4E00\u4EAE\uFF0C\u8F66\u7AD9\u770B\u7740\u5C31\u50CF\u4E2A\u5BB6\u3002"]]},{id:"table",name:"\u7B2C\u516D\u628A\u6905\u5B50",icon:"bowl",start:8,voice:"\u738B\u5927\u5A18",pitch:"\u4E94\u4E2A\u4EBA\u6563\u4F19\uFF0C\u4E3A\u4EC0\u4E48\u6BCF\u5E74\u90FD\u6446\u516D\u53CC\u7B77\u5B50\uFF1F",intro:`\u738B\u5927\u5A18\u4ECE\u56F4\u88D9\u91CC\u638F\u51FA\u4E00\u5F20\u8D4A\u8D26\u6761\u3002\u5341\u516B\u5E74\u524D\u7684\u5E74\u591C\u996D\uFF0C\u516D\u76D8\u997A\u5B50\uFF0C\u4E94\u4E2A\u4EBA\u7B7E\u4E86\u540D\u3002\u7B2C\u516D\u884C\u753B\u4E86\u4E2A\u5C0F\u5C0F\u7684\u5341\u5B57\u3002

\u300C\u90A3\u4F4D\u6BCF\u56DE\u90FD\u6765\u4E0D\u53CA\u5403\uFF0C\u5927\u4F19\u513F\u8BF4\uFF0C\u4ECA\u5E74\u548B\u4E5F\u5F97\u628A\u5979\u7559\u4E0B\u3002\u300D`,paths:[["\u62FF\u7740\u8D4A\u8D26\u6761\u53BB\u533B\u9662",6,"\u738B\u5927\u592B\u89E3\u5F00\u68C9\u8884\uFF0C\u9732\u51FA\u767D\u5927\u8902\u3002\u300C\u90A3\u4F1A\u513F\u6709\u4E2A\u5B69\u5B50\u53D1\u9AD8\u70E7\u3002\u6211\u80CC\u4ED6\u8D70\u65F6\uFF0C\u53EA\u542C\u89C1\u90A3\u7FA4\u4EBA\u8FD8\u5728\u5531\u3002\u300D\u5979\u628A\u624B\u4F38\u8FDB\u515C\u91CC\uFF0C\u638F\u51FA\u4E00\u53CC\u6CA1\u62C6\u5C01\u7684\u7B77\u5B50\u3002"],["\u95EE\u5C0F\u5356\u90E8\u8C01\u4E70\u8D70\u4E86\u918B",2,"\u5170\u59E8\u7FFB\u51FA\u90A3\u5E74\u7684\u6D41\u6C34\u8D26\u3002\u300C\u6BCF\u5E74\u8FD9\u4E2A\u70B9\u513F\uFF0C\u533B\u9662\u90FD\u6765\u62FF\u516D\u74F6\u918B\u3002\u7B49\u4E0D\u5230\u5979\uFF0C\u5927\u4F19\u513F\u5C31\u7AEF\u7740\u997A\u5B50\u5F80\u6025\u8BCA\u5BA4\u8DD1\u5457\u3002\u300D"]],ends:[["\u7559\u4E00\u9505\u7ED9\u665A\u5F52\u7684\u4EBA","\u6696\u591C\u996D\u7968","\u738B\u5927\u592B\u5230\u5E97\u5DF2\u7ECF\u8FC7\u4E86\u96F6\u70B9\u3002\u7089\u5B50\u4E0A\u8FD8\u5750\u7740\u4E00\u9505\u6C34\uFF0C\u8001\u670B\u53CB\u4EEC\u8FD8\u5728\u7B49\u5979\u3002\u4ECA\u5E74\uFF0C\u7EC8\u4E8E\u662F\u516D\u53CC\u7B77\u5B50\u4E00\u8D77\u52A8\u4E86\u3002","\u997A\u5B50\u9986\u901A\u5BB5\u7559\u996D\uFF0C\u514D\u8D39\u6062\u590D\u5065\u5EB7\u3002",2,5,"\u591C\u73ED\u7559\u996D","\u6211\u8BF4\u4E0D\u8981\u849C\uFF0C\u5927\u5A18\u8FD8\u8BB0\u5F97\u3002\u5341\u516B\u5E74\u5566\u3002"],["\u548C\u5927\u5A18\u5408\u4F19\u652F\u8D77\u591C\u644A","\u642A\u74F7\u94B1\u5323","\u5927\u5A18\u628A\u7B2C\u516D\u628A\u6905\u5B50\u642C\u5230\u644A\u5916\uFF0C\u7ED9\u503C\u591C\u7684\u4EBA\u6B47\u811A\u3002\u7B2C\u4E00\u7897\u662F\u738B\u5927\u592B\u4E70\u7684\uFF0C\u5979\u638F\u4E86\u94B1\uFF0C\u504F\u8BF4\u4EE5\u540E\u5F97\u7BA1\u5206\u7EA2\u3002","\u997A\u5B50\u9986\u95E8\u524D\u5F00\u644A\uFF0C\u6BCF\u4E2A\u6E38\u620F\u65E5\u53EF\u9886 8 \u5143\u3002",8,2,"\u591C\u5E02\u6C34\u997A","\u4F60\u4EEC\u644A\u513F\u7684\u9178\u83DC\u9985\uFF0C\u6211\u6392\u4E24\u904D\u961F\u90FD\u4E50\u610F\u3002"],["\u628A\u644A\u8F66\u63A5\u5230\u957F\u660E\u706F\u4E0B","\u6D41\u52A8\u7076\u53F0","\u5927\u52C7\u628A\u706F\u7EBF\u5F15\u5230\u8F66\u68DA\u3002\u521A\u51FA\u6025\u8BCA\u7684\u738B\u5927\u592B\u6525\u7740\u70ED\u7897\uFF0C\u624B\u7EC8\u4E8E\u4E0D\u6296\u4E86\u3002\u300C\u4E0B\u56DE\u522B\u7B49\u6211\u4E86\uFF0C\u5E26\u4E0A\u9505\u6765\u627E\u6211\u3002\u300D","\u591C\u644A\u548C\u7559\u996D\u540C\u65F6\u5F00\u653E\u3002",0,6,"\u6D41\u52A8\u997A\u5B50\u94FA","\u73B0\u5728\u4E00\u5230\u4EA4\u73ED\uFF0C\u5927\u5BB6\u4F19\u513F\u90FD\u51FA\u6765\u627E\u90A3\u53E3\u9505\u3002"]],extra:["lamp",0,"\u4FEE\u8F66\u94FA\u7684\u957F\u660E\u706F"]},{id:"print",name:"\u88AB\u88C1\u6389\u7684\u534A\u5F20\u8138",icon:"paper",start:10,voice:"\u62A5\u7AE5\u4EAE\u4EAE",pitch:"\u5408\u5F71\u91CC\u591A\u51FA\u4E00\u53EA\u624B\uFF0C\u7167\u7247\u80CC\u540E\u5C11\u4E86\u4E00\u4E2A\u540D\u5B57\u3002",intro:`\u300C\u53D4\uFF0C\u554A\u4E0D\uFF0C\u540C\u5FD7\uFF0C\u4F60\u770B\u3002\u300D\u4EAE\u4EAE\u4E3E\u8D77\u4E00\u5F20\u53D1\u9EC4\u7684\u5382\u62A5\u3002\u591C\u73ED\u4E50\u961F\u83B7\u5956\u7684\u5408\u5F71\u4E0A\uFF0C\u4E94\u4E2A\u4EBA\uFF0C\u5341\u4E00\u53EA\u624B\u3002

\u7F16\u8F91\u50AC\u4ED6\u5199\u4E00\u7BC7\u6000\u65E7\u7A3F\u3002\u62A5\u7EB8\u660E\u65E9\u5370\uFF0C\u8C01\u6765\u8BB2\u8FD9\u4EF6\u4E8B\uFF1F`,paths:[["\u770B\u6587\u5316\u5BAB\u7559\u4E0B\u7684\u5E95\u7247",0,"\u8001\u5468\u628A\u8D1F\u7247\u5BF9\u51C6\u95E8\u706F\u3002\u8FB9\u4E0A\u6709\u4E2A\u630E\u836F\u7BB1\u7684\u59D1\u5A18\uFF0C\u5979\u53EA\u9732\u4E86\u534A\u5F20\u8138\uFF0C\u5728\u66FF\u4E50\u961F\u6253\u62CD\u5B50\u3002\u300C\u5979\u4E0D\u60F3\u8BA9\u5BB6\u91CC\u4EBA\u770B\u89C1\u5979\u71AC\u591C\uFF0C\u8BA9\u6211\u628A\u5979\u88C1\u4E86\u3002\u300D"],["\u627E\u6D3E\u51FA\u6240\u67E5\u5931\u7269\u767B\u8BB0",4,"\u9648\u6240\u957F\u7FFB\u5230\u4E00\u4E5D\u4E03\u516B\u5E74\u7684\u51AC\u5929\u3002\u300C\u62FE\u5230\u836F\u7BB1\u4E00\u53EA\uFF0C\u5185\u88C5\u4E50\u8C31\u53CA\u9000\u70E7\u9488\u3002\u8BA4\u9886\u4EBA\u8981\u6C42\u4E0D\u8981\u767B\u62A5\u8868\u626C\u3002\u300D\u7EB8\u89D2\u4E0A\u5939\u7740\u4E00\u5F20\u7B7E\u540D\u7167\uFF0C\u53F3\u8FB9\u6298\u8FDB\u53BB\u4E86\u3002"]],ends:[["\u53EA\u767B\u90A3\u53EA\u6253\u62CD\u5B50\u7684\u624B","\u65E0\u540D\u526F\u520A","\u62A5\u7EB8\u5356\u5149\u4E86\u3002\u5F88\u591A\u4EBA\u5199\u4FE1\u6765\uFF0C\u8BF4\u90A3\u53EA\u624B\u50CF\u81EA\u5DF1\u7684\u6BCD\u4EB2\u3002\u4EAE\u4EAE\u628A\u6765\u4FE1\u8D34\u5728\u62A5\u4EAD\u4E0A\uFF0C\u7ED9\u6BCF\u4E00\u5C01\u90FD\u7559\u51FA\u4E86\u4F4D\u7F6E\u3002","\u62A5\u4EAD\u51FA\u73B0\u8857\u574A\u7559\u8A00\uFF0C\u6536\u5230\u7A3F\u8D39\u3002",18,2,"\u65E0\u540D\u526F\u520A","\u62A5\u4E0A\u90A3\u53EA\u624B\uFF0C\u591A\u50CF\u6211\u5988\u7ED9\u6211\u6396\u88AB\u89D2\u7684\u624B\u3002"],["\u64A4\u4E0B\u7A3F\u5B50\uFF0C\u529E\u4E00\u9762\u5F00\u653E\u7167\u5899","\u8857\u574A\u5F71\u96C6","\u7B2C\u4E00\u5F20\u8D34\u4E0A\u53BB\u7684\u662F\u8001\u5468\u81EA\u5DF1\u3002\u540E\u6765\u6709\u4EBA\u8D34\u4E86\u4E00\u5F20\u7A7A\u51F3\u5B50\uFF0C\u5E95\u4E0B\u5199\u7740\u300C\u5728\u5916\u5730\u7684\uFF0C\u4E5F\u7B97\u5408\u5F71\u4E86\u300D\u3002","\u62A5\u4EAD\u53D8\u6210\u9732\u5929\u5F71\u5C55\u3002",0,5,"\u8857\u574A\u5F71\u5C55","\u6211\u4E5F\u53BB\u8D34\u4E86\u4E00\u5F20\u3002\u90A3\u65F6\u6211\u8FD8\u6709\u4E00\u8111\u888B\u5934\u53D1\u3002"],["\u8BF7\u7B2C\u516D\u4F4D\u81EA\u5DF1\u5199\u4E0B\u540D\u5B57","\u7F72\u540D\u7279\u520A","\u738B\u5927\u592B\u63D0\u7B14\u53EA\u5199\u4E86\u4E24\u884C\u3002\u300C\u6211\u53EB\u738B\u7D20\u7434\u3002\u90A3\u5929\u6211\u6CA1\u4E0A\u53F0\uFF0C\u6563\u573A\u540E\u4ED6\u4EEC\u628A\u6574\u9996\u6B4C\u53C8\u7ED9\u6211\u5531\u4E86\u4E00\u904D\u3002\u300D","\u7279\u520A\u53D1\u884C\uFF0C\u738B\u7D20\u7434\u4EB2\u7B14\u7F72\u540D\u3002",16,5,"\u516D\u4EBA\u7279\u520A","\u738B\u5927\u592B\u90A3\u7BC7\u6587\u7AE0\uFF0C\u6211\u526A\u4E0B\u6765\u5939\u75C5\u5386\u672C\u91CC\u4E86\u3002"]],extra:["table",null,"\u7B2C\u516D\u628A\u6905\u5B50\u7684\u7ED3\u5C40"]},{id:"train",name:"\u96F6\u70B9\u96F6\u4E03\u5206",icon:"ticket",start:5,voice:"\u68C0\u7968\u5458\u5C0F\u5218",pitch:"\u6709\u4EBA\u6BCF\u5E74\u5BC4\u6765\u540C\u4E00\u5F20\u7AD9\u53F0\u7968\uFF0C\u4ECE\u6CA1\u4E0B\u8FC7\u8F66\u3002",intro:`\u5C0F\u5218\u9012\u8FC7\u6765\u4E00\u5C01\u4FE1\u3002\u91CC\u9762\u4E00\u5F20\u65E7\u7AD9\u53F0\u7968\uFF0C\u4E00\u628A\u5C0F\u94A5\u5319\u3002

\u300C\u5BC4\u4FE1\u4EBA\u53EB\u71D5\u5B50\uFF0C\u662F\u4E50\u961F\u91CC\u5E74\u7EAA\u6700\u5C0F\u7684\u3002\u5979\u8BF4\u53EA\u8981\u8FD8\u6709\u4EBA\u8BB0\u5F97\u6563\u573A\u7684\u65F6\u95F4\uFF0C\u5C31\u53BB\u5F00\u5BC4\u5B58\u7BB1\u3002\u300D`,paths:[["\u53BB\u8001\u6FA1\u5802\u770B\u5899\u4E0A\u7684\u8001\u949F",13,"\u6413\u6FA1\u5E08\u5085\u8BF4\u90A3\u5929\u6C34\u7BA1\u51BB\u88C2\uFF0C\u949F\u505C\u5728\u4E86\u5348\u591C\u8FC7\u4E03\u5206\u3002\u94A5\u5319\u80CC\u540E\u5199\u7740\u300C\u6309\u4E8C\u5341\u56DB\u5C0F\u65F6\u5236\uFF0C\u65F6\u5206\u5404\u4E24\u4F4D\uFF0C\u7F3A\u4F4D\u8865\u96F6\u300D\u3002"],["\u5411\u516C\u4EA4\u603B\u7AD9\u67E5\u52A0\u73ED\u8F66\u7968\u6839",12,"\u672B\u73ED\u8F66\u7684\u7968\u6839\u4E0A\u6709\u4E2A\u94C5\u7B14\u5370\u3002\u300C\u96F6\u70B9\u6574\u53C8\u7B49\u4E03\u5206\u949F\uFF0C\u7B49\u5F39\u7434\u90A3\u5BB6\u7684\u5C0F\u95FA\u5973\u3002\u300D\u94A5\u5319\u80CC\u540E\u523B\u7740\u300C\u5148\u65F6\u540E\u5206\uFF0C\u5404\u5360\u4E24\u4F4D\u300D\u3002"]],task:"dial",ends:[["\u628A\u7BB1\u91CC\u7684\u8F66\u7968\u5BC4\u7ED9\u71D5\u5B50","\u56DE\u7A0B\u7968","\u71D5\u5B50\u6CA1\u6765\u3002\u7B2C\u4E8C\u5929\u4E00\u65E9\uFF0C\u8F66\u7AD9\u5374\u6536\u5230\u4E00\u5F20\u65B0\u7684\u7968\u6839\u3002\u80CC\u9762\u662F\u4E2A\u5B69\u5B50\u6B6A\u6B6A\u626D\u626D\u7684\u5B57\u3002\u300C\u59E5\u7237\uFF0C\u4E0B\u6B21\u6211\u966A\u5988\u5988\u56DE\u6765\u3002\u300D","\u7AD9\u524D\u6302\u8D77\u5BB6\u4E66\uFF0C\u6536\u83B7\u4E00\u5F20\u56DE\u7A0B\u7968\u3002",4,4,"\u5BB6\u4E66\u4EE3\u5BC4","\u4ECA\u5E74\u6CA1\u7B49\u7740\u4EBA\uFF0C\u5012\u7B49\u6765\u4E86\u5916\u5B59\u5199\u7684\u7B2C\u4E00\u5C01\u4FE1\u3002"],["\u628A\u65E7\u7968\u7559\u4E0B\u529E\u4EA4\u6362\u644A","\u7968\u6839\u518C","\u6362\u7968\u7684\u4EBA\u6392\u5230\u51FA\u7AD9\u53E3\u3002\u4E00\u53CC\u5C0F\u624B\u628A\u521A\u4E0B\u8F66\u7684\u7968\u6839\u9012\u7ED9\u4F60\u3002\u300C\u6211\u5988\u8BF4\uFF0C\u8FD9\u5C31\u7B97\u7B7E\u5230\u4E86\u3002\u300D\u7968\u80CC\u4E0A\u753B\u7740\u4E00\u53EA\u71D5\u5B50\u3002","\u8F66\u7AD9\u5F00\u51FA\u6362\u7968\u644A\uFF0C\u6BCF\u4E2A\u6E38\u620F\u65E5\u53EF\u9886 6 \u5143\u3002",6,3,"\u65E7\u7968\u4EA4\u6362","\u4E00\u5F20\u5C0F\u5C0F\u7684\u8F66\u7968\uFF0C\u628A\u6211\u6362\u56DE\u4E86\u5341\u516B\u5C81\u3002"],["\u7528\u4FEE\u597D\u7684\u78C1\u5E26\u547C\u53EB\u7AD9\u53F0","\u8FD4\u573A\u5F55\u97F3","\u5E7F\u64AD\u91CC\u521A\u54CD\u8D77\u5C3E\u594F\uFF0C\u4E00\u4E2A\u5973\u58F0\u5C31\u63A5\u4E0A\u4E86\u548C\u58F0\u3002\u5F20\u5927\u7237\u4E3E\u8D77\u624B\u91CC\u7684\u642A\u74F7\u7F38\uFF0C\u8FDC\u8FDC\u5730\u671D\u51FA\u7AD9\u53E3\u6572\u4E86\u6700\u540E\u4E00\u4E0B\u3002","\u53EF\u5728\u8F66\u7AD9\u70B9\u64AD\u4F60\u7684\u5F55\u97F3\u3002",10,6,"\u7AD9\u53F0\u70B9\u6B4C","\u5979\u548C\u5979\u7238\u90A3\u4E24\u58F0\u5408\u594F\uFF0C\u542C\u5F97\u6211\u76F4\u8D77\u9E21\u76AE\u7599\u7629\u3002"]],extra:["song",null,"\u8865\u5B8C\u7684\u78C1\u5E26"]}],vi=Object.fromEntries(kn.map(n=>[n.id,n]));function Uh(n){n.night??={pages:{},focus:null,tune:[],show:null}}var Vn=(n,t)=>n.night?.pages[t],yn=(n,t)=>Vn(n,t)?.end,Ye=n=>kn.filter(t=>yn(n,t.id)!=null),Sr=(n,t,e)=>yn(n,t)===e,wr=n=>Sr(n,"table",0)||Sr(n,"table",2),Do=n=>Sr(n,"lamp",0),Mn=n=>!n.heat&&!n.inside&&!["act","chase"].includes(n.duty?.phase);function An(n,t){if(t==="show")return 0;let e=vi[t],i=Vn(n,t);return i?.end!=null?t==="lamp"&&i.end===1?12:e.start:i?e.paths[i.path][1]:e.start}function tc(n,t){if(!t.extra)return!1;let[e,i]=t.extra;return i==null?yn(n,e)!=null:Sr(n,e,i)}function Hn(n,t){let e=gt[An(n,t)];return Mn(n)&&Math.hypot(n.x-e.x,n.z-e.z)<(n.drive?6.7:5.4)}function Gf(n,t,e){let i=vi[t];return!i?.paths[e]||Vn(n,t)||!Hn(n,t)?!1:(n.night.pages[t]={path:e,solved:!i.task},n.night.focus=t,!0)}var Nh=10;function Wf(n,t){return n^[3,7,14,28,24][t]}var Uo=[0,2,3,2];function Xf(n,t,e){let i=Vn(n,t);if(!i||i.solved||!Hn(n,t))return!1;let s=vi[t].task;if(s==="tape"){if(!Array.isArray(e)||e.length!==8||!e.every(r=>Number.isInteger(r)&&r>=0&&r<=4)||!Uo.every((r,o)=>r===e[o]))return!1;n.night.tune=[...e]}else if(s==="grid"){if(e!==31)return!1}else if(s==="dial"){if(e!=="0007")return!1}else return!1;return i.solved=!0,!0}function qf(n,t,e){let i=Vn(n,t),s=vi[t];if(!i?.solved||i.end!=null||!s.ends[e]||!Hn(n,t)||e===2&&!tc(n,s))return!1;i.end=e;let r=s.ends[e];return n.cash+=r[4],n.rep+=r[5],n.night.focus=null,!0}function Fh(n,t){return t==="table"&&[1,2].includes(yn(n,t))?8:t==="train"&&Sr(n,t,1)?6:0}function Yf(n,t){let e=Vn(n,t),i=Math.floor(n.minutes/1440),s=Fh(n,t);return!s||!Hn(n,t)||e.paid===i?0:(e.paid=i,n.cash+=s,s)}function Zf(n,t){return![0,1].includes(t)||Ye(n).length<3||!Hn(n,"show")?!1:(n.night.show=t,n.night.focus=null,!0)}function ec(n){let t=Ye(n).map(i=>i.ends[yn(n,i.id)][1]),e=t.length===5;return[e?"\u7B2C\u516D\u4E2A\u4EBA\u4E5F\u5728\u573A":n.night.show?"\u4E00\u5F20\u96EA\u591C\u5408\u5F71":"\u677E\u5317\u591C\u73ED\u8FD4\u573A",(n.night.show?"\u5FEB\u95E8\u54CD\u4E86\u3002":"\u8001\u5468\u63A8\u8D77\u4E86\u97F3\u91CF\u3002")+(Sr(n,"train",2)?"\u71D5\u5B50\u548C\u7236\u4EB2\u53C8\u5408\u4E86\u4E00\u56DE\u58F0\u3002":t.length+"\u4EF6\u7EAA\u5FF5\u7269\u6392\u5728\u65E7\u7434\u4E0A\u3002"),e?"\u7FFB\u8FC7\u78C1\u5E26\u76D2\uFF0C\u80CC\u9762\u591A\u4E86\u4E00\u884C\u5B57\u3002\u300C\u7B2C\u516D\u4E2A\u4F4D\u7F6E\uFF0C\u4E00\u76F4\u7559\u7ED9\u613F\u610F\u542C\u5B8C\u7684\u4EBA\u3002\u300D":"\u7A7A\u7740\u7684\u8C31\u67B6\u8FD8\u5728\u7B49\u4EBA\u3002\u628A\u5269\u4E0B\u7684\u5F80\u4E8B\u4E5F\u5E26\u6765\u5427\u3002",t.join(" \xB7 ")]}var jf=n=>Math.floor(n.minutes)%1440,fe=n=>jf(n)/60,nc=n=>String(n).padStart(2,"0"),Gn=n=>nc(Math.floor(fe(n)))+":"+nc(jf(n)%60),Er=n=>Math.max(0,Math.min(1,(fe(n)-5.5)/2,(18.5-fe(n))/2)),Oh=n=>["\u591C\u73ED","\u65E9\u5E02","\u767D\u73ED","\u665A\u5E02","\u591C\u73ED"][[5,9,16,21,24].findIndex(t=>fe(n)<t)],Lm={\u5F71\u5385:[12,24],\u5267\u573A:[9,23],\u996D\u9986:[5,23],\u5546\u5E97:[6,22],\u4E66\u5E97:[6,21],\u6D74\u6C60:[10,23],\u8F66\u95F4:[7,21],\u7535\u8BDD\u5C40:[7,21]};function fn(n,t){if(t.id>=14)return t.id===16?{open:fe(n)>=5&&fe(n)<11,start:5,text:"\u65E9\u5E02 05\u201311 \u65F6"}:t.id===15?{open:fe(n)>=8&&fe(n)<17,start:8,text:"\u5B66\u6821 08\u201317 \u65F6"}:{open:!0,text:t.kind==="\u6C11\u5C45"?"\u4F4F\u5BB6":"\u5168\u5929\u5F00\u653E"};if(t.id===3&&Do(n)||t.id===8&&wr(n))return{open:!0,text:"\u5F7B\u591C\u8425\u4E1A"};let e=[4,5,6,7,9,12].includes(t.id)?null:Lm[t.kind];if(!e)return{open:!0,text:t.kind==="\u6C11\u5C45"?"\u4F4F\u5BB6":"\u5168\u5929\u503C\u73ED"};let[i,s]=e,r=fe(n)>=i&&fe(n)<s;return{open:r,start:i,text:(r?"\u8425\u4E1A":"\u6253\u70CA")+" "+nc(i)+"\u2013"+nc(s)+" \u65F6"}}var Jf=Ot.filter(n=>n.kind==="\u6C11\u5C45"),Tr=n=>Ot.find(t=>t.id===n),$f=Ot.filter(n=>n.kind==="\u996D\u9986"),Dm=[5,7,6,5,8,7,8,7,7,9,6,12],Um=[10,7,8,12,7,9,2,6,11,0,7,1].map(Tr),Kf=[12,11,7,5,2,10,9,6,0,4,13,8].map(Tr);function es(n,t){let e=n.id,i=e%12,s=e>=24&&i%2===0,r=s?19:Dm[i]+(e>=12?2:0),o=(fe(t)+24-r-e*7%31/60)%24,a=Jf[e%Jf.length],c=Um[i],l=(h,f)=>({key:h.key,verb:f,indoors:!1}),u=(h,f)=>({key:h.key,verb:f,indoors:!0});if(e>=24){let h=fe(t);if(h>=5&&h<10&&e%3===0)return l(Tr(16),"\u53BB\u65E9\u5E02\u8D76\u96C6");if(h>=8&&h<16&&e%3===1)return l(Tr(15),"\u53BB\u5B66\u6821\u5E2E\u5FD9");if(h>=16&&h<21&&e%3===2)return l(Tr(19),"\u53BB\u6C5F\u8FB9\u6ED1\u51B0")}return o<2?l(c,"\u8D76\u53BB\u4E0A\u73ED"):o<4?l(Kf[i],"\u51FA\u95E8\u529E\u4E8B"):o<5.5?l($f[e%$f.length],"\u53BB\u5403\u996D"):o<7.5&&i%3===1?u(c,"\u5F53\u73ED"):o<9?l(c,"\u8D76\u53BB\u4EA4\u73ED"):o<11?l(Kf[(i+5)%12],"\u4E0B\u73ED\u4E32\u95E8"):o<13&&!s?l(Tr(e%2?0:13),e%2?"\u53BB\u770B\u7535\u5F71":"\u53BB\u6D17\u6FA1"):u(a,"\u56DE\u5BB6\u6B47\u7740")}var Ze=n=>Math.floor(n.minutes/1440),Fe=(n,t)=>!n.heat&&!["act","chase"].includes(n.duty?.phase)&&(n.inside?Ot[n.inside.key].id===t:Math.hypot(n.x-gt[t].x,n.z-gt[t].z)<(n.drive?6:5.4)),Ni=[{name:"\u5DE5\u4F5C\u7528\u8F66",speed:16},{name:"\u67A3\u7EA2\u65C5\u884C\u8F66",speed:18,color:9840678,price:68,load:4},{name:"\u677E\u84DD\u8F7F\u8F66",speed:22,color:2119030,price:112}],Ds={14:54,18:138},ic=["\u6696\u7095\u7EA2","\u677E\u67CF\u7EFF","\u975B\u84DD\u82B1\u5E03"],Ar=["\u51BB\u68A8","\u7CD6\u846B\u82A6","\u70ED\u8C46\u6D46"];function zh(n){n.block??={owned:[],home:14,decor:{},car:0,garage:{},friends:{},shifts:{},shop:null,best:0};for(let t of n.met||[])n.block.friends[t]||(n.block.friends[t]={points:n.sent?.includes(t)?3:1})}var Oe=n=>n.inside&&Ot[n.inside.key].id===n.block?.home,Cr=(n,t)=>Number.isFinite(t)&&t>=0&&n.cash>=t;function Qf(n,t){let e=n.block;return!Fe(n,t)||!Ds[t]||e.owned.includes(t)||!Cr(n,Ds[t])?!1:(n.cash-=Ds[t],e.owned.push(t),e.home=t,!0)}function td(n,t){return!Fe(n,t)||!(t===14||n.block.owned.includes(t))?!1:(n.block.home=t,!0)}function ed(n,t){let e=n.block;return!Oe(n)||!e.owned.includes(e.home)||!ic[t]?!1:(e.decor[e.home]=t,!0)}function Qn(n){return n.block?.car?Ni[n.block.car].name:n.role===0?"\u8B66\u8F66":"\u51FA\u79DF\u8F66"}function sc(n,t,e=!1){let i=n.block,s=Ni[t];if(!s||n.heat||n.inside||["chase","act"].includes(n.duty?.phase)||i.car===t||t!==0&&!Fe(n,17)&&!Fe(n,i.home))return!1;if(t!==0&&i.garage[t]==null){if(!e||!Fe(n,17)||!Cr(n,s.price))return!1;n.cash-=s.price,i.garage[t]=100}return i.garage[i.car]=n.condition,i.car=t,n.condition=i.garage[t]??100,!0}function nd(n,t,e){let i=n.block,s=n.minutes%1440/60,r={16:[5,11,28],15:[8,17,32],21:[0,24,20]}[t];return!r||!Fe(n,t)||s<r[0]||s>=r[1]||!e||i.shifts[t]===Ze(n)?0:(i.shifts[t]=Ze(n),n.cash+=r[2],n.rep++,r[2])}var Rr=n=>n%3;function ns(n,t){return n.block.friends[t]??{points:0}}function Bh(n){return n>=9?"\u77E5\u5DF1":n>=5?"\u597D\u53CB":n>=3?"\u719F\u4EBA":n>=1?"\u70B9\u5934\u4E4B\u4EA4":"\u521D\u89C1"}function Fo(n,t,e){if(!n.block||!Number.isInteger(t)||t<0||t>=36)return;n.met.includes(t)||n.met.push(t);let i=n.block.friends[t]??={points:0};i.points<9&&i.points+e>=9&&(n.kits++,n.rep+=2),i.points+=e}function rc(n,t,e,i){let s=ns(n,t);if(!s.points||n.heat||n.duty?.phase==="chase"||s[e]===Ze(n))return!1;let r=1;if(e==="gift"){if(!Ar[i]||!Cr(n,4))return!1;r=Rr(t)===i?2:1,n.cash-=4,s.present=i}else if(e==="invite"){if(!Oe(n)||s.points<5||n.block.visitDay===Ze(n))return!1;n.block.visitDay=Ze(n),n.inside.guest=t,r=2,n.rep++}else if(e!=="call")return!1;return Fo(n,t,r),s[e]=Ze(n),!0}var Cn=Ar,oc=[4,6,8],Oo=["\u8001\u8857\u679C\u94FA","\u51B0\u7CD6\u5C0F\u5C4B","\u6C5F\u7554\u8C46\u574A"],kh=n=>(Ze(n)+1)%3,ac=n=>Object.values(n.block.friends).filter(t=>t.points>=5).length;function id(n){return!Fe(n,20)||n.block.shop||!Cr(n,38)?!1:(n.cash-=38,n.block.shop={stock:[4,4,4],price:1,receipts:0,total:0,sales:0,cost:0,next:Math.floor(n.minutes/30)+1,brand:0,level:1},!0)}function No(n){return 6+(Ni[n.block.car].load||0)}function sd(n,t){let e=n.block.shop,i=Fe(n,16)&&n.minutes%1440>=300&&n.minutes%1440<660;if(!e||!Cn[t]||!Fe(n,20)&&!i)return!1;let s=No(n)*(i?1:2);return!Cr(n,s)||e.stock[t]+No(n)>24*e.level?!1:(n.cash-=s,e.cost+=s,e.stock[t]+=No(n),!0)}function rd(n){let t=n.block.shop;return!t||!Fe(n,20)||t.level!==1||!Cr(n,55)?!1:(n.cash-=55,t.level=2,!0)}function od(n){let t=n.block.shop;if(!t||!Fe(n,20)||!t.receipts)return 0;let e=t.receipts;return t.receipts=0,n.cash+=e,e}function Vh(n,t){let e=n.block.shop,i=Rr(t);return!e||!n.met.includes(t)||ns(n,t).points<5||e.order||e.orderDay===Ze(n)||e.stock[i]<2?!1:(e.stock[i]-=2,e.order={id:t,item:i},!0)}function ad(n){let t=n.block.shop;if(!t?.order||!Fe(n,20))return!1;let{id:e,item:i}=t.order,s=ns(n,e).points>=9?20:16;return t.total+=s,t.sales+=2,t.receipts+=s,t.last="\u8857\u574A\u9884\u8BA2 \xB7 "+Cn[i]+" \xD7 2\u3000\uFF0B"+s+" \u5143",t.orderDay=Ze(n),delete t.order,Fo(n,e,1),!0}function Hh(n){let t=n.block?.shop;if(!t||n.minutes<t.next*30)return;let e=Math.min(2,ac(n));for(;t.next*30<=n.minutes;){let i=t.next++,s=i%48/2;if(s<6||s>=22)continue;let r=(Math.floor(i/48)+1)%3,o=i%2?r:i/2%3;if((i*7+Math.floor(i/48))%5+e+(o===r?1:0)+(o===t.brand?1:0)<t.price*2)continue;let c=Math.min(t.stock[o],t.level+(t.price===0?1:0)+(e===2?1:0));if(!c)continue;t.stock[o]-=c;let l=oc[t.price]*c;t.total+=l,t.receipts+=l,t.sales+=c,t.last=Cn[o]+" \xD7 "+c+"\u3000\uFF0B"+l+" \u5143"}}var Wn=[[-20,132],[-31,140],[-20,149],[-5,148],[4,140],[-6,132],[-20,132]].map(([n,t],e)=>({x:n,z:t,name:"\u51B0\u65D7 "+(e+1)}));function cd(n){return n.drive||n.inside||!Fe(n,19)||n.block.race?!1:(n.block.race={next:0,time:0},!0)}function ld(n,t){let e=n.block,i=e?.race;if(!i)return;if(n.drive||n.heat||n.inside||n.z<100){delete e.race;return}i.next&&(i.time+=t);let s=Wn[i.next];if(Math.hypot(n.x-s.x,n.z-s.z)>2.4||++i.next<Wn.length)return;let r=Math.round(i.time*10)/10,o=e.shifts[19]!==Ze(n)?r<14?35:24:0;return e.shifts[19]=Ze(n),n.cash+=o,e.best=e.best?Math.min(e.best,r):r,delete e.race,"\u6ED1\u5B8C\u4E00\u5708\uFF01"+r+" \u79D2\u3000\u6700\u4F73 "+e.best+" \u79D2"+(o?"\u3000\u5956\u91D1 "+o+" \u5143":"")}var hd=[["\u9001\u62A5\u5458","\u4ECA\u665A\u7684\u62A5\u7EB8\u5370\u665A\u4E86\u3002\u6211\u5F97\u8D76\u5728\u591C\u73ED\u4E0B\u5DE5\u524D\u8DD1\u5B8C\u8FD9\u6761\u8857\u3002","\u665A\u62A5"],["\u7535\u5DE5","\u5927\u96EA\u538B\u5F2F\u4E86\u7EBF\u3002\u4F60\u770B\uFF0C\u5BB6\u5C5E\u9662\u6700\u4E0A\u5934\u90A3\u6247\u7A97\u7EC8\u4E8E\u4EAE\u4E86\u3002","\u4FDD\u9669\u4E1D"],["\u98DF\u5802\u5E08\u5085","\u591C\u73ED\u7684\u5DE5\u4EBA\u5403\u996D\u665A\uFF0C\u9178\u83DC\u9985\u513F\u5F97\u7B49\u4EBA\u5FEB\u5230\u4E86\u518D\u4E0B\u9505\u3002","\u996D\u76D2"],["\u552E\u7968\u5458","\u6211\u8FD9\u4E00\u515C\u5B50\u786C\u5E01\uFF0C\u8DD1\u4E24\u6B65\u5C31\u8DDF\u6572\u9523\u4F3C\u7684\u3002","\u6708\u7968"],["\u7EBA\u7EC7\u5DE5","\u8FD9\u53CC\u68C9\u624B\u5957\u662F\u6211\u62FF\u5382\u91CC\u5269\u7684\u6BDB\u7EBF\u7EC7\u7684\uFF0C\u6321\u98CE\u3002","\u624B\u5957"],["\u90AE\u9012\u5458","\u5FEB\u8FC7\u5E74\u4E86\uFF0C\u624B\u91CC\u8FD9\u5C01\u4FE1\u7ED5\u4E86\u534A\u4E2A\u4E2D\u56FD\u624D\u5230\u3002","\u5BB6\u4E66"],["\u4FEE\u978B\u5320","\u978B\u8DDF\u6253\u6ED1\u5C31\u6765\u627E\u6211\uFF0C\u9489\u4E24\u5757\u80F6\u76AE\uFF0C\u5F00\u6625\u90FD\u78E8\u4E0D\u574F\u3002","\u978B\u57AB"],["\u836F\u623F\u5B66\u5F92","\u6765\u53D6\u836F\u7684\u5927\u7237\u5FD8\u4E86\u5E26\u773C\u955C\uFF0C\u6211\u628A\u7528\u91CF\u5168\u5199\u6210\u4E86\u5927\u5B57\u3002","\u836F\u5305"],["\u5C0F\u5B66\u8001\u5E08","\u653E\u5047\u524D\u5B69\u5B50\u4EEC\u753B\u4E86\u5EA7\u57CE\uFF0C\u8FDE\u70DF\u56F1\u4E0A\u7684\u767D\u6C7D\u90FD\u753B\u8FDB\u53BB\u4E86\u3002","\u753B\u518C"],["\u7167\u76F8\u5E08\u5085","\u96EA\u8D8A\u5927\uFF0C\u51B2\u51FA\u6765\u7684\u76F8\u7247\u8D8A\u4EAE\u3002\u5C0F\u5FC3\u522B\u628A\u5E95\u7247\u6298\u4E86\u3002","\u76F8\u7247"],["\u9505\u7089\u5DE5","\u6696\u6C14\u7BA1\u5B50\u4E00\u54CD\uFF0C\u6211\u5C31\u77E5\u9053\u8FD9\u4E00\u7089\u7164\u70E7\u900F\u4E86\u3002","\u6273\u624B"],["\u653E\u6620\u5458","\u7535\u5F71\u6563\u573A\u4E86\uFF0C\u6709\u4E2A\u5C0F\u5B69\u8FD8\u5750\u5728\u524D\u6392\u7B49\u7247\u5C3E\u66F2\u3002","\u5F55\u50CF\u5E26"]],Nm="\u9AD8\u5B8B\u59DC\u66F9\u6881\u8C22\u5173\u90B1\u987E\u8D75\u738B\u5B59\u94B1\u5F6D\u53F2\u80E1\u4E8E\u90B5\u66F2\u5468\u674E\u77F3\u90D1\u5F90\u9A6C\u79E6\u7530\u59DA\u7A0B\u82CF\u5510\u6768\u90ED\u6C64\u5434\u97E9",Fm=["\u5E08\u5085","\u59D0","\u53D4","\u54E5"],Se=n=>Nm[n.id]+Fm[n.id%4],is=n=>hd[n.id%hd.length],zo=n=>Ot[(n.id*17+33)%Hf];function Bo(n){if(n.drive||n.inside)return;let t,e=3.45;for(let i of n.people){if(i.hidden)continue;let s=Math.hypot(n.x-i.x,n.z-i.z);if(s<3.45&&(i.hurtUntil>n.minutes||n.meeting?.person===i.id))return i;s<e&&(t=i,e=s)}return t}function Wh(n,t,e){return!t||t.hidden||n.drive||n.inside||Math.hypot(t.x-n.x,t.z-n.z)>3.5?"\u8D70\u8FD1\u4E00\u70B9\u518D\u804A\u5427\u3002":(t.rest=3,t.angle=Math.atan2(n.x-t.x,n.z-t.z),e==="accept"&&n.delivery==null&&!n.sent.includes(t.id)?(n.delivery=t.id,"\u6536\u4E0B"+is(t)[2]+"\uFF0C\u9001\u5230"+zo(t).name+"\u5BA4\u5185\u3002"):e==="greet"&&!n.met.includes(t.id)?(Fo(n,t.id,1),n.rep++,Se(t)+"\u8BB0\u4F4F\u4E86\u4F60\u3002\u4EBA\u7F18 +1"):"\u8DEF\u6ED1\uFF0C\u6162\u70B9\u8D70\uFF01")}function ud(n){return n.delivery==null||n.inside?.key!==zo({id:n.delivery}).key?"\u8BF7\u9001\u5230\u7EA6\u597D\u7684\u5730\u65B9\u3002":(Fo(n,n.delivery,2),n.sent.push(n.delivery),n.delivery=null,n.rep+=2,n.cash+=8,"\u6536\u4EF6\u4EBA\u7B7E\u4E86\u5B57\u3002\u8DD1\u817F\u8D39 +8 \u5143\uFF0C\u4EBA\u7F18 +2")}var He=(n,t=n.angle??0)=>({x:n.x,z:n.z,angle:t,w:1.02,l:2.31}),Je=(n,t=.4)=>({x:n.x,z:n.z,r:t});function Gh(n,t,e){let i=Math.cos(n.angle),s=Math.sin(n.angle);return n.w*Math.abs(t*i-e*s)+n.l*Math.abs(t*s+e*i)}function De(n,t){let e=n.x-t.x,i=n.z-t.z;if(n.r&&t.r)return e*e+i*i<(n.r+t.r)**2;if(n.r||t.r){let s=n.r?t:n,r=Math.cos(s.angle),o=Math.sin(s.angle);return Math.max(0,Math.abs(e*r-i*o)-s.w)**2+Math.max(0,Math.abs(e*o+i*r)-s.l)**2<(n.r||t.r)**2}if(Math.abs(e)>8||Math.abs(i)>8)return!1;for(let s of[n,t]){let r=Math.cos(s.angle),o=Math.sin(s.angle),a=s===n?t:n;if(Math.abs(e*r-i*o)>=s.w+Gh(a,r,o)||Math.abs(e*o+i*r)>=s.l+Gh(a,o,-r))return!1}return!0}var cc=new Map;function fd(n,t){return Math.floor(n/6)*100+Math.floor(t/6)}function Fi(n){let t=fd(n.x,n.z);cc.has(t)||cc.set(t,[]),cc.get(t).push(n)}for(let n of[-60,-20,20,60])for(let t of[-60,-20,20,60])for(let e=0;e<4;e++){let i=e*Math.PI/2,s=Math.cos(i),r=Math.sin(i),o=(a,c)=>({x:n+r*(12+c)+s*a,z:t+s*(12+c)-r*a});Fi({...o(Qa(n,t,e),0),r:.16}),Fi({...o(7,-.48),r:.17}),e%2===0&&Fi({...o(0,0),r:.14}),!e&&!(n===60&&t===-20)&&Fi({...o(1.129,-2.966),angle:-.213,w:1,l:.24})}for(let n of Ot){if(n.id>=14)for(let t of[-1,1])Fi({x:n.x+t*7.3,z:n.z+n.face,r:.1}),n.id===16&&Fi({x:n.x+t*4.7,z:90.6,angle:0,w:2.02,l:.85});if(n.id===0||n.id===5)for(let t of[-1,1])for(let e of[.223,.45])Fi({x:n.x+t*e*(n.big?16:8.097),z:n.z+.656,r:.32});if(n.id===9)for(let t of[-1,1])Fi({x:n.x+t*1.706,z:n.z-.893,angle:0,w:.71,l:.71});n.id===3&&Fi({x:n.x-2.486,z:n.z+1,r:.5})}function Xh(n){if(De(n,br))return!0;let t=fd(n.x,n.z);for(let e=-100;e<=100;e+=100)for(let i=-1;i<=1;i++){let s=cc.get(t+e+i);if(s){for(let r of s)if(De(n,r))return!0}}return!1}function Xn(n,t,e){let i=n.duty?.fugitive;if(i&&e!==i&&De(t,i))return"\u6D89\u6848\u8F66\u8F86";if(Xh(t))return"\u8DEF\u8FB9\u8BBE\u65BD";if(!n.drive&&e!==n.car&&De(t,He(n.car)))return Qn(n);for(let s of n.traffic)if(s!==e&&De(t,s))return"\u6765\u8F66";for(let s of n.people)if(!s.hidden&&s!==e&&De(t,s))return"\u884C\u4EBA";return""}function qh(n){if(n.met??=[],n.sent??=[],n.visited??=[],n.memories??=[],n.people&&n.traffic)return;n.people=[],n.traffic=[];let t=e=>!Xn(n,e)&&!De(n.drive?He(n):Je(n),e);for(let e=0;e<12;e++){let i=e%2===0,s=e%4<2?1:-1,r=(Math.floor(e/4)-1)*40+(i?-3:3)*s;for(let o=0;o<140;o+=6){let a=(e*37+o+7)%144-72,c={...He({x:i?a:r,z:i?r:a},i?s*Math.PI/2:s>0?0:Math.PI),horizontal:i,lane:r,dir:s,speed:4.7+e%4};if(t(c)){n.traffic.push(c);break}}}for(let e=0;e<36;e++){let i=e%2===1,s=e%4<2?1:-1,r=(Math.floor((e+4)%12/4)-1)*40+s*9.82;for(let o=0;o<140;o+=3){let a=(e*31+o+53)%144-72,c={id:e,x:i?a:r,z:i?r:a,r:.4,horizontal:i,dir:s,angle:0,step:0,rest:0,wait:0,lane:r};if(e===0&&!o&&Object.assign(c,{x:n.drive?-2.23:.67,z:n.drive?-1.74:-2.58,angle:n.drive?.87:-.275,rest:14,lane:9.82}),t(c)){n.people.push(c);break}}}}function Us(n,t,e){return!Xn(n,t,e)&&!De(t,n.drive?He(n):Je(n))}function dd(n,t,e,i=!1){for(let s of n.traffic){if(s.crashed>n.time){s.braking=!0;continue}let r=s.horizontal?"x":"z",o=s.horizontal?"z":"x";s.lane??=s[o];let a=s.lane,c=Math.abs(n.car[r]-s[r]);if(!n.drive&&c<18){let d=Gh(He(n.car),s.horizontal?0:1,s.horizontal?1:0)+1.24,x=Math.round(a/40)*40,g=Math.sign(a-x),p=n.car[o]+d*g,m=n.car[o]-d*g;if(Math.abs(n.car[o]-a)<d){let v=Math.abs(p-x)<7.33?p:m;a+=(v-a)*Math.min(1,(18-c)/10)}}let l=Math.max(-t*3,Math.min(t*3,a-s[o])),u={...s,[r]:s[r]+s.dir*t*s.speed,[o]:s[o]+l},h=s.horizontal?77:125;u[r]>h&&(u[r]=-77),u[r]<-77&&(u[r]=h);let f={...u,[r]:u[r]+s.dir*1.62};s.braking=!Us(n,u,s)||!Us(n,f,s),s.braking?l&&Us(n,{...s,[o]:u[o]},s)&&(s[o]=u[o]):(s[r]=u[r],s[o]=u[o])}for(let s of n.people){if(s.moving=!1,s.hurtUntil>n.minutes)continue;if(!s.hidden&&(n.drive&&n.duty?.signal||i&&n.z>70)&&Math.hypot(s.x-n.x,s.z-n.z)<(n.drive?5.4:1.65)){let u=Math.atan2(s.x-n.x,s.z-n.z);for(let h of n.duty?.signal?[0,.81,-.81,1.4,-1.4]:[1.21,-1.21,.81,-.81,0]){let f=u+h,d=Je({x:s.x+Math.sin(f)*t*3.5,z:s.z+Math.cos(f)*t*3.5}),x=g=>Math.abs(g-Math.round(g/40)*40);if(!(Math.min(x(d.x),x(d.z))>11.4||!Us(n,d,s))){Object.assign(s,{x:d.x,z:d.z,moving:!0,angle:f,path:null,step:s.step+t*3.5}),s.rest=.7;break}}if(s.moving)continue}if(s.rest>0){s.rest-=t;continue}if(s.checkAt==null||n.minutes>=s.checkAt){s.checkAt=n.minutes+3;let u=es(s,n);(s.plan?.key!==u.key||s.plan?.indoors!==u.indoors)&&(s.plan=u,s.path=null)}if(s.hidden&&s.at===s.plan.key&&s.plan.indoors||s.hidden&&!Us(n,s,s))continue;s.hidden=!1;let r=Ot[s.plan.key].approach;if(Math.hypot(s.x-r.x,s.z-r.z)<1.45){s.at=s.plan.key,s.hidden=s.plan.indoors,s.rest=1.5,s.angle=Ot[s.at].face>0?Math.PI:0;continue}for(s.at=null,s.path?.length||(s.path=e(s,r));s.path.length&&Math.hypot(s.x-s.path[0].x,s.z-s.path[0].z)<.26;)s.path.shift();let o=s.path[0]??r,a=Math.atan2(o.x-s.x,o.z-s.z),c=t*(1.45+s.id%5*.14),l=s.id%2?1:-1;for(let u of[0,.86*l,-.86*l,1.48*l,-1.48*l]){let h=a+u,f=Je({x:s.x+Math.sin(h)*c,z:s.z+Math.cos(h)*c}),d=x=>Math.abs(x-Math.round(x/40)*40);if(!(Math.min(d(f.x),d(f.z))>11.45||!Us(n,f,s))){s.angle=h,s.x=f.x,s.z=f.z,s.step+=c,s.moving=!0,u?s.wait+=t:s.wait=0;break}}s.moving||(s.wait+=t),s.wait>1.15&&(s.path=e({...s,car:n.drive?null:n.car,people:n.people.filter(u=>u!==s),traffic:n.traffic},r,!0),s.wait=0,s.rest=.45)}}function pd(n){for(let t of n.people)t.hidden=!0;for(let t of n.people){t.plan=es(t,n),t.path=null,t.wait=t.rest=0,t.checkAt=n.minutes+3,t.hidden=!0,t.at=t.plan.indoors?t.plan.key:es(t,{minutes:n.minutes+1440-100}).key;let e=Ot[t.at].approach;if(t.x=e.x,t.z=e.z,!t.plan.indoors){for(let i of[0,1.12,-1.12,2.24,-2.24,3.36,-3.36])if(t.x=e.x+i,Us(n,t,t)){t.hidden=!1;break}}}}var Ir=[{title:"\u5012\u5E26\u5341\u4E8C\u79D2",pin:1,car:"\u677E A\xB76217",color:10497062,brief:"\u7EA2\u661F\u5F55\u50CF\u5385\u7684\u5BC4\u5B58\u67DC\u88AB\u64AC\u3002\u88C5\u7740\u8054\u6B22\u4F1A\u4E49\u6F14\u6B3E\u7684\u94C1\u76D2\u8FD8\u5728\uFF0C\u94B1\u5374\u4E0D\u89C1\u4E86\u3002\u6709\u4EBA\u6B63\u5F80\u8F66\u91CC\u642C\u5F55\u50CF\u673A\u3002",act:"\u6709\u4EBA\u4ECE\u67DC\u53F0\u642C\u8D70\u5F55\u50CF\u673A\uFF01",items:[["tape","\u95E8\u53E3\u76D1\u63A7\u5E26","\u5012\u5E26\u9010\u5E27\u770B","\u753B\u9762\u4E2D\u7684\u96EA\u82B1\u91CD\u590D\u4E86\u4E24\u6B21\uFF0C\u8FDE\u7A97\u5916\u843D\u4E0B\u7684\u62A5\u7EB8\u90FD\u4E00\u6837\u3002\u6709\u4EBA\u5207\u8FDB\u4E86\u5341\u4E8C\u79D2\u7684\u65E7\u753B\u9762\u3002"],["key","\u67DC\u9501","\u5237\u53D6\u9501\u5B54\u7C89\u672B","\u64AC\u75D5\u91CC\u6709\u65E7\u6F06\uFF0C\u9501\u820C\u4E0A\u5374\u6709\u4ECA\u5929\u624D\u62B9\u7684\u9EC4\u6CB9\u3002\u67DC\u95E8\u662F\u7528\u94A5\u5319\u6253\u5F00\u7684\u3002"],["paper","\u94A5\u5319\u9886\u7528\u7C3F","\u4FA7\u5149\u770B\u538B\u75D5","\u6495\u6389\u7684\u4E00\u9875\u538B\u51FA\u4E86\u201C\u4EE3\u9886\u4E8C\u53F7\u94A5\u5319\uFF0C\u9A6C\u5E86\u201D\u3002\u4E8C\u53F7\u94A5\u5319\u5F00\u7684\u662F\u5BC4\u5B58\u67DC\u3002"]],people:[["\u552E\u7968\u5458\u5C0F\u7530","\u9A6C\u5E86\u6563\u573A\u524D\u5C31\u8D70\u4E86\u3002\u4ED6\u8D70\u4EE5\u540E\u6211\u4E00\u76F4\u76EF\u7740\u76D1\u89C6\u5668\u3002","\u8C01\u80FD\u63A7\u5236\u76D1\u89C6\u5668\uFF1F","\u653E\u6620\u5BA4\u91CC\u6709\u5207\u6362\u5F00\u5173\uFF0C\u53EA\u6709\u503C\u73ED\u653E\u6620\u5458\u9A6C\u5E86\u62FF\u7740\u95E8\u94A5\u5319\u3002",0,"\u5BF9\uFF0C\u90A3\u6BB5\u6211\u770B\u4E86\u4E24\u904D\u3002\u753B\u9762\u6062\u590D\u65F6\uFF0C\u653E\u6620\u5BA4\u90A3\u4EF6\u6302\u5728\u95E8\u80CC\u540E\u7684\u519B\u5927\u8863\u4E0D\u89C1\u4E86\u3002\u9A6C\u5E86\u4ECE\u91CC\u5934\u51FA\u6765\uFF0C\u5F80\u6000\u91CC\u585E\u4E86\u6346\u94B1\u3002\u5C01\u6761\u4E0A\u9732\u7740\u4E2A\u300C\u4E49\u300D\u5B57\u3002"],["\u4E49\u6F14\u9886\u961F","\u6211\u548C\u53F8\u673A\u5435\u8FC7\u67B6\uFF0C\u4ED6\u8BF4\u4ECA\u5929\u4E00\u5B9A\u8981\u628A\u4E1C\u897F\u62FF\u56DE\u6765\u3002","\u4ED6\u6307\u7684\u662F\u4EC0\u4E48\uFF1F","\u4ED6\u501F\u7ED9\u6211\u4EEC\u7684\u5F55\u50CF\u673A\u3002\u6B20\u6761\u6211\u8FD8\u7559\u7740\uFF0C\u94C1\u76D2\u91CC\u7684\u94B1\u53EF\u4E0D\u5F52\u4ED6\u3002"]],driver:"\u53F8\u673A\u8001\u8D3A\u51FA\u793A\u4E86\u79DF\u501F\u5355\u3002\u8F66\u91CC\u53EA\u6709\u5199\u7740\u4ED6\u540D\u5B57\u7684\u5F55\u50CF\u673A\uFF0C\u4ED6\u6015\u88AB\u6263\u4E0B\u624D\u8DD1\u3002",suspects:["\u53F8\u673A\u8001\u8D3A \xB7 \u62A2\u8D70\u4E49\u6F14\u6B3E","\u653E\u6620\u5458\u9A6C\u5E86 \xB7 \u8C03\u6362\u753B\u9762\u5F00\u67DC","\u9886\u961F \xB7 \u865A\u62A5\u5931\u7A83"],question:"\u5206\u522B\u627E\u51FA\u5F00\u67DC\u6743\u9650\u548C\u4E49\u6F14\u6B3E\u53BB\u5411\u7684\u4F9D\u636E\u3002",answer:1,proof:[2,3],hint:"\u8C01\u9886\u8FC7\u80FD\u5F00\u67DC\u7684\u94A5\u5319\uFF1F\u8C01\u4EB2\u773C\u770B\u89C1\u4E49\u6F14\u6B3E\u53BB\u4E86\u54EA\u91CC\uFF1F",truth:"\u9A6C\u5E86\u7528\u9884\u5F55\u753B\u9762\u906E\u4F4F\u5F00\u67DC\u7684\u5341\u4E8C\u79D2\u3002\u9886\u7528\u7C3F\u538B\u75D5\u4E0E\u5C0F\u7530\u6539\u53E3\u540E\u7684\u76EE\u51FB\u8BC1\u8BCD\u76F8\u4E92\u5370\u8BC1\u3002\u5F55\u50CF\u673A\u53EA\u662F\u53E6\u4E00\u7B14\u503A\u3002"},{title:"\u6CA1\u6709\u4E0A\u8F66\u7684\u4EBA",pin:5,car:"\u677E A\xB71936",color:2377578,brief:"\u8FD4\u4E61\u5217\u8F66\u521A\u5F00\uFF0C\u7AD9\u53F0\u4E0A\u5374\u51FA\u73B0\u4E24\u4E2A\u76F8\u540C\u7684\u76AE\u7BB1\u3002\u8BA4\u9886\u4EBA\u8BF4\u7BB1\u91CC\u7684\u6551\u547D\u94B1\u88AB\u8C03\u4E86\u5305\u3002\u4E00\u8F86\u84DD\u8F66\u6B63\u5728\u63A5\u4EBA\u3002",act:"\u6709\u4EBA\u628A\u53E6\u4E00\u53EA\u7BB1\u5B50\u62D6\u5411\u84DD\u8F66\uFF01",items:[["case","\u68D5\u8272\u76AE\u7BB1","\u68C0\u67E5\u5939\u5C42","\u7BB1\u5E95\u7F1D\u7740\u201C\u6C88\u5BB6\u94FA\u5B50\u201D\u7684\u5E03\u7B7E\uFF0C\u5E03\u7B7E\u4E0B\u8FD8\u6709\u672A\u53D6\u51FA\u7684\u5B58\u6298\u3002"],["paper","\u6495\u788E\u7684\u7AD9\u53F0\u7968","\u62FC\u5408\u7968\u89D2","\u80CC\u9762\u5199\u7740\u201C\u7A7A\u7BB1\u653E\u957F\u6905\uFF0C\u7167\u76F8\u540E\u5404\u5206\u4E00\u534A\u201D\u3002\u843D\u6B3E\u662F\u8BA4\u9886\u4EBA\u6C88\u5947\u7684\u79C1\u4EBA\u5370\u7AE0\u3002"],["key","\u4E24\u679A\u94DC\u94A5\u5319","\u5BF9\u7167\u9F7F\u53E3","\u4E24\u628A\u94A5\u5319\u90FD\u80FD\u6253\u5F00\u8FD9\u4E2A\u7BB1\u5B50\uFF0C\u7BB1\u9501\u6CA1\u6709\u64AC\u75D5\u3002"]],people:[["\u68C0\u7968\u5458","\u6C88\u5947\u8BF4\u4ED6\u662F\u4ECE\u8F66\u7A97\u770B\u89C1\u7A83\u8D3C\u7684\u3002","\u4ED6\u68C0\u8FC7\u7968\u5417\uFF1F","\u4ED6\u53EA\u4E70\u4E86\u7AD9\u53F0\u7968\uFF0C\u8F66\u5F00\u8D70\u65F6\u4EBA\u8FD8\u5728\u957F\u6905\u65C1\u3002"],["\u7AD9\u524D\u7167\u76F8\u5458","\u7167\u7247\u662F\u6C88\u5947\u6258\u6211\u62CD\u7684\uFF0C\u4ED6\u8BF4\u8981\u7559\u4F5C\u7EAA\u5FF5\u3002","\u4ED6\u8981\u62CD\u4EC0\u4E48\uFF1F","\u8BA9\u6211\u7B49\u642C\u8FD0\u5DE5\u78B0\u5230\u7BB1\u5B50\u518D\u6309\u5FEB\u95E8\u3002",1,"\u8FD9\u7AE0\u6211\u89C1\u8FC7\u3002\u524D\u4E00\u683C\u5E95\u7247\u6211\u6CA1\u526A\uFF0C\u653E\u5927\u770B\uFF0C\u6446\u7A7A\u7BB1\u7684\u4EBA\u548C\u4E0B\u4E00\u683C\u6307\u8BA4\u642C\u8FD0\u5DE5\u7684\u4EBA\uFF0C\u5DE6\u624B\u90FD\u5C11\u4E86\u534A\u622A\u5C0F\u6307\u3002\u6C88\u5947\u521A\u624D\u5C31\u7528\u8FD9\u53EA\u624B\u7ED9\u6211\u76D6\u7684\u7AE0\u3002"]],driver:"\u84DD\u8F66\u4E0A\u662F\u63A5\u7AD9\u7684\u4EB2\u5C5E\u3002\u53E6\u4E00\u53EA\u7BB1\u91CC\u53EA\u6709\u53BB\u533B\u9662\u6362\u6D17\u7684\u68C9\u8863\u3002",suspects:["\u642C\u8FD0\u5DE5 \xB7 \u8D81\u4E71\u8C03\u5305","\u63A5\u7AD9\u53F8\u673A \xB7 \u7A83\u8D70\u73B0\u91D1","\u6C88\u5947 \xB7 \u6446\u62CD\u7D22\u8D54"],question:"\u54EA\u4E24\u4EFD\u6750\u6599\u80FD\u628A\u4E8B\u5148\u7684\u7EA6\u5B9A\u548C\u6446\u7BB1\u7684\u7ECF\u8FC7\u8FDE\u8D77\u6765\uFF1F",answer:2,proof:[1,4],hint:"\u627E\u51FA\u4E8B\u524D\u7EA6\u5B9A\u548C\u5B9E\u9645\u62CD\u6444\u7684\u8BC1\u4EBA\u3002\u6CA1\u6709\u4E58\u8F66\u53EA\u80FD\u63A8\u7FFB\u4E00\u90E8\u5206\u8BF4\u6CD5\u3002",truth:"\u6C88\u5947\u4E8B\u5148\u5728\u7968\u80CC\u5199\u4E0B\u5206\u8D26\u7EA6\u5B9A\uFF0C\u8BA9\u7167\u76F8\u5458\u6293\u62CD\u642C\u8FD0\u5DE5\u3002\u7968\u89D2\u4E0E\u5E95\u7247\u8BF4\u660E\u8FD9\u662F\u4E00\u573A\u63D0\u524D\u5E03\u7F6E\u7684\u5047\u5931\u7A83\u3002"},{title:"\u7B2C\u5341\u4E03\u5757\u624B\u724C",pin:13,brief:"\u8001\u6FA1\u5802\u7684\u84B8\u6C7D\u6563\u5C3D\uFF0C\u5341\u4E03\u53F7\u67DC\u4E2D\u7684\u91D1\u8868\u6CA1\u4E86\u3002\u67DC\u95E8\u6CA1\u574F\uFF0C\u624B\u724C\u8FD8\u62F4\u5728\u5BA2\u4EBA\u8155\u4E0A\u3002",act:"\u6709\u4EBA\u5728\u6C34\u6C9F\u8FB9\u6254\u4E0B\u4E00\u5757\u624B\u724C\uFF01",items:[["key","\u6C34\u6C9F\u91CC\u7684\u624B\u724C","\u64E6\u6389\u8868\u9762\u6C61\u57A2","\u6F06\u4E0B\u662F\u4E03\u53F7\uFF0C\u5916\u9762\u8865\u4E86\u4E00\u7B14\u201C1\u201D\u3002\u8FD9\u5757\u5047\u5341\u4E03\u53F7\u724C\u80CC\u9762\u6709\u4FEE\u8865\u5320\u4E01\u52C7\u7684\u4E09\u89D2\u94A2\u5370\u3002"],["watch","\u8868\u94FE\u65AD\u53E3","\u7528\u653E\u5927\u955C\u6BD4\u5BF9","\u65AD\u53E3\u5361\u7740\u84DD\u8272\u68C9\u7EBF\u3002\u66F4\u8863\u5BA4\u7684\u516C\u7528\u6D74\u5DFE\u4E5F\u662F\u84DD\u8272\u7684\u3002"],["paper","\u4FEE\u8865\u6536\u636E","\u5BF9\u5149\u8BFB\u80CC\u9875","\u5BA2\u4EBA\u4ECA\u5929\u53EA\u4FEE\u4E86\u76AE\u978B\uFF0C\u6CA1\u628A\u624B\u724C\u4EA4\u7ED9\u4EFB\u4F55\u4EBA\u3002"]],people:[["\u66F4\u8863\u5458","\u6211\u8BA4\u724C\u4E0D\u8BA4\u4EBA\u3002\u6234\u5341\u4E03\u53F7\u7684\u8BF4\u94A5\u5319\u4E22\u4E86\uFF0C\u6211\u66FF\u4ED6\u5F00\u7684\u67DC\u3002","\u4ED6\u624B\u91CC\u8FD8\u62FF\u7740\u4EC0\u4E48\uFF1F","\u4E00\u53EA\u9489\u978B\u7528\u7684\u5C0F\u6728\u76D2\u3002",0,"\u662F\u8FD9\u5757\u3002\u67DC\u95E8\u6253\u5F00\u7684\u65F6\u5019\uFF0C\u90A3\u4EBA\u5F80\u9489\u978B\u76D2\u91CC\u653E\u4E86\u5757\u8868\uFF0C\u94FE\u5B50\u8FD8\u5939\u5728\u76D2\u76D6\u5916\u5934\u3002\u6211\u558A\u4E86\u58F0\u300C\u4E01\u5E08\u5085\u300D\uFF0C\u4ED6\u56DE\u4E86\u5934\u3002"],["\u5931\u4E3B","\u8FDB\u95E8\u65F6\u4E01\u52C7\u8BF4\u6211\u978B\u5E95\u8981\u6389\u4E86\uFF0C\u975E\u5F97\u66FF\u6211\u9489\u4E24\u4E0B\u3002","\u4F60\u6458\u8FC7\u624B\u724C\u5417\uFF1F","\u6CA1\u6709\uFF0C\u62AC\u811A\u65F6\u4ED6\u5012\u662F\u95EE\u4E86\u6211\u7684\u67DC\u53F7\u3002"]],suspects:["\u4E01\u52C7 \xB7 \u4F2A\u9020\u624B\u724C\u9A97\u5F00\u67DC\u5B50","\u66F4\u8863\u5458 \xB7 \u62FF\u5907\u7528\u94A5\u5319\u76D7\u8868","\u5931\u4E3B \xB7 \u81EA\u5DF1\u85CF\u8868"],question:"\u8C01\u505A\u4E86\u5047\u724C\uFF0C\u8C01\u53C8\u62FF\u8D70\u4E86\u8868\uFF1F\u8BF7\u5206\u522B\u6307\u51FA\u4F9D\u636E\u3002",answer:0,proof:[0,3],hint:"\u628A\u4F2A\u9020\u7269\u548C\u5B9E\u9645\u53D6\u8D70\u624B\u8868\u7684\u4EBA\u8054\u7CFB\u8D77\u6765\uFF0C\u516C\u7528\u6D74\u5DFE\u4E0D\u5177\u6709\u552F\u4E00\u6027\u3002",truth:"\u5047\u724C\u4E0A\u7684\u94A2\u5370\u6307\u5411\u4E01\u52C7\uFF0C\u66F4\u8863\u5458\u4E5F\u76EE\u51FB\u4E86\u85CF\u8868\u8FC7\u7A0B\u3002\u503C\u73ED\u758F\u5FFD\u4E0E\u76D7\u7A83\u662F\u4E24\u4EF6\u4E8B\u3002"},{title:"\u7184\u7089\u524D\u7684\u6C7D\u7B1B",pin:7,car:"\u677E A\xB75702",color:2709066,brief:"\u94F8\u9020\u5382\u505C\u7089\u540E\u5C11\u4E86\u4E24\u5377\u94DC\u7EBF\u3002\u95E8\u536B\u542C\u89C1\u4E86\u4EA4\u73ED\u6C7D\u7B1B\uFF0C\u53EF\u503C\u73ED\u8868\u4E0A\u6839\u672C\u6CA1\u6709\u8FD9\u6B21\u4EA4\u73ED\u3002",act:"\u6709\u4EBA\u63D0\u7740\u94DC\u7EBF\u8DD1\u5411\u7EFF\u8F66\uFF01",items:[["tape","\u4F20\u8FBE\u5BA4\u5F55\u97F3\u5E26","\u56DE\u653E\u80CC\u666F\u58F0","\u6C7D\u7B1B\u540E\u6709\u590F\u5929\u7684\u8749\u58F0\u3002\u96EA\u591C\u91CC\u653E\u7684\u662F\u65E7\u5F55\u97F3\u3002"],["paper","\u51FA\u95E8\u8BC1","\u770B\u590D\u5199\u5E95\u8054","\u6B63\u8054\u5199\u7740\u201C\u5E9F\u94C1\u4E00\u8F66\uFF0C\u9001\u56DE\u6536\u7AD9\u201D\u3002\u590D\u5199\u5E95\u8054\u591A\u4E86\u4E00\u884C\u201C\u4E2D\u9014\u5378\u5728\u897F\u4E09\u6761\u4E5D\u53F7\u201D\uFF0C\u6539\u5740\u5904\u538B\u7740\u8C03\u5EA6\u5458\u8303\u5E73\u7684\u79C1\u7AE0\u3002"],["wire","\u5730\u78C5\u65C1\u94DC\u5C51","\u6BD4\u5BF9\u7EDD\u7F18\u6F06","\u7EFF\u8272\u7EDD\u7F18\u6F06\u4E0E\u5931\u7A83\u7684\u94DC\u7EBF\u76F8\u540C\uFF0C\u8F66\u66FE\u505C\u5728\u8FD9\u91CC\u3002"]],people:[["\u503C\u73ED\u95E8\u536B","\u542C\u5230\u6C7D\u7B1B\u6211\u5C31\u53BB\u4E86\u4EA4\u73ED\u5BA4\uFF0C\u56DE\u6765\u8F66\u5DF2\u7ECF\u8FC7\u53BB\u4E86\u3002","\u8C01\u50AC\u4F60\u4EA4\u73ED\uFF1F","\u8303\u5E73\u7528\u4F20\u8FBE\u5BA4\u7684\u5587\u53ED\u53EB\u6211\u8FC7\u53BB\u7684\u3002",0,"\u602A\u4E0D\u5F97\u3002\u8303\u5E73\u501F\u8D70\u4E86\u6211\u90A3\u76D8\u590F\u5929\u5382\u5E86\u7684\u5F55\u97F3\uFF0C\u8BF4\u8981\u7ED9\u5B69\u5B50\u5F55\u82F1\u8BED\u3002\u6628\u665A\u8FD8\u56DE\u6765\u65F6\uFF0C\u5E26\u5B50\u5012\u5230\u4E86\u6C7D\u7B1B\u524D\u5934\u3002"],["\u8FC7\u78C5\u5458","\u53F8\u673A\u8BF4\u8FD9\u8D9F\u53EA\u8FD0\u5E9F\u94C1\u3002","\u4ED6\u4E0B\u8F66\u9A8C\u8FC7\u8D27\u5417\uFF1F","\u4ED6\u5230\u7684\u65F6\u5019\u5E06\u5E03\u5DF2\u7ECF\u5C01\u597D\u4E86\uFF0C\u6211\u66FF\u4ED6\u7B7E\u4E86\u8FC7\u78C5\u5355\u3002"]],driver:"\u8F66\u5E95\u641C\u51FA\u4E86\u4E24\u5377\u94DC\u7EBF\u3002\u53F8\u673A\u8BF4\u5C01\u8F66\u540E\u624D\u6536\u5230\u4E00\u5F20\u6761\u5B50\uFF0C\u4E0A\u9762\u53EA\u5199\u7740\u201C\u897F\u4E09\u6761\u4E5D\u53F7\uFF0C\u8303\u5BB6\u5E93\u623F\uFF0C\u522B\u6572\u6B63\u95E8\u201D\u3002",suspects:["\u95E8\u536B \xB7 \u81EA\u5BFC\u81EA\u6F14","\u8303\u5E73 \xB7 \u4F2A\u9020\u4EA4\u73ED\u79C1\u8FD0\u94DC\u7EBF","\u53F8\u673A \xB7 \u79C1\u6362\u6536\u8D27\u5730\u70B9"],question:"\u54EA\u4E24\u5904\u72EC\u7ACB\u8BB0\u5F55\u6307\u5411\u4E86\u540C\u4E00\u4E2A\u5378\u8D27\u5730\u5740\uFF1F",answer:1,proof:[1,5],hint:"\u8C01\u5728\u5E95\u8054\u4E0A\u6539\u4E86\u8D27\u7269\u7684\u53BB\u5411\uFF1F\u62E6\u4E0B\u8F66\u540E\uFF0C\u54EA\u4EFD\u8BB0\u5F55\u80FD\u9A8C\u8BC1\u8FD9\u4E2A\u5730\u5740\uFF1F",truth:"\u8303\u5E73\u7528\u590F\u5929\u7684\u5F55\u97F3\u8C03\u5F00\u95E8\u536B\uFF0C\u4EE5\u5E9F\u94C1\u540D\u4E49\u8D70\u8D27\u3002\u51FA\u95E8\u8BC1\u5E95\u8054\u548C\u53F8\u673A\u7684\u6536\u8D27\u6761\u5199\u7740\u540C\u4E00\u4E2A\u79C1\u4EBA\u5730\u5740\u3002"},{title:"\u4E24\u7897\u4E09\u9C9C",pin:8,brief:"\u997A\u5B50\u9986\u6536\u5230\u4E00\u5F20\u5047\u949E\uFF0C\u4E24\u4E2A\u7A7F\u84DD\u8884\u7684\u987E\u5BA2\u90FD\u8BF4\u81EA\u5DF1\u4ED8\u4E86\u96F6\u94B1\u3002\u67DC\u53F0\u4E0B\u8FD8\u6709\u4E00\u5F20\u5B8C\u5168\u4E00\u6837\u7684\u7968\u5B50\u3002",act:"\u67DC\u53F0\u8FB9\u6709\u4EBA\u5F80\u7089\u5B50\u91CC\u585E\u7EB8\uFF01",items:[["paper","\u534A\u70E7\u7684\u8D26\u9875","\u4FA7\u5149\u8FA8\u5B57","\u201C\u9000\u7968\u4E24\u5F20\uFF0C\u963F\u6606\u6536\u201D\u3002\u80CC\u9762\u6284\u7740\u4E24\u5F20\u5047\u949E\u7684\u540C\u4E00\u4E2A\u6D41\u6C34\u53F7\u3002"],["case","\u627E\u96F6\u94C1\u76D2","\u68C0\u67E5\u6697\u683C","\u76D2\u5E95\u5939\u7740\u4E24\u5F20\u771F\u949E\uFF0C\u8170\u6761\u4E0A\u6709\u5F53\u65E5\u5348\u5E02\u7684\u6233\u8BB0\u3002"],["watch","\u67DC\u53F0\u95F9\u949F","\u6821\u51C6\u949F\u9762","\u95F9\u949F\u6162\u4E86\u5341\u4E94\u5206\u949F\uFF0C\u4E0D\u80FD\u9760\u62A5\u65F6\u533A\u5206\u4E24\u4E2A\u5BA2\u4EBA\u3002"]],people:[["\u7AEF\u76D8\u7684\u5C0F\u9F50","\u4E24\u684C\u90FD\u662F\u6211\u7AEF\u7684\uFF0C\u5BA2\u4EBA\u90FD\u4ED8\u7684\u6563\u94B1\u3002","\u94B1\u4EA4\u7ED9\u4E86\u8C01\uFF1F","\u90FD\u4EA4\u7ED9\u67DC\u53F0\u4E0A\u7684\u963F\u6606\u3002"],["\u5E2E\u53A8\u5B8B\u59E8","\u963F\u6606\u8BF4\u4ED6\u4ECA\u5929\u6CA1\u89C1\u8FC7\u5047\u94B1\u3002","\u5E97\u91CC\u4EE5\u524D\u6536\u8FC7\u5047\u94B1\u5417\uFF1F","\u4E0A\u5468\u5C31\u62E3\u51FA\u4E24\u5F20\uFF0C\u672C\u6765\u8981\u9001\u53BB\u94F6\u884C\u3002",0,"\u8FD9\u534A\u9875\u662F\u4E0A\u5468\u7684\uFF0C\u6211\u8BA4\u5F97\u90A3\u5757\u6CB9\u70B9\u3002\u963F\u6606\u521A\u628A\u90A3\u4E24\u5F20\u9000\u7968\u4ECE\u65E7\u8D26\u672C\u62BD\u51FA\u6765\uFF0C\u5939\u8FDB\u5348\u5E02\u7684\u8D26\u91CC\uFF0C\u8FD8\u8BA9\u6211\u7ED9\u4E24\u684C\u5BA2\u4EBA\u90FD\u7559\u4E2A\u7535\u8BDD\u3002"]],suspects:["\u5348\u5E02\u987E\u5BA2 \xB7 \u4F7F\u7528\u5047\u949E","\u5C0F\u9F50 \xB7 \u8C03\u6362\u9910\u94B1","\u963F\u6606 \xB7 \u5077\u6362\u771F\u949E\u5AC1\u7978\u987E\u5BA2"],question:"\u627E\u51FA\u65E7\u5047\u949E\u7684\u7F16\u53F7\u8BB0\u5F55\uFF0C\u4EE5\u53CA\u5B83\u4EEC\u6DF7\u5165\u5348\u5E02\u8D26\u672C\u7684\u7ECF\u8FC7\u3002",answer:2,proof:[0,4],hint:"\u8981\u8BC1\u660E\u7ECF\u624B\u7684\u662F\u540C\u4E00\u6279\u5047\u949E\uFF0C\u8FD8\u8981\u6709\u8C03\u6362\u884C\u4E3A\u7684\u76F4\u63A5\u76EE\u51FB\u3002",truth:"\u65E7\u8D26\u9875\u4E0A\u7684\u91CD\u590D\u6D41\u6C34\u53F7\u8BC1\u660E\u5047\u949E\u65E9\u5C31\u5728\u5E97\u91CC\u3002\u5B8B\u59E8\u770B\u89C1\u963F\u6606\u628A\u5B83\u4EEC\u8F6C\u8FDB\u5348\u5E02\u8D26\u672C\uFF0C\u6697\u683C\u91CC\u85CF\u7740\u6362\u51FA\u7684\u771F\u949E\u3002"},{title:"\u660E\u5929\u7684\u665A\u62A5",pin:10,car:"\u677E A\xB74028",color:6893396,brief:"\u62A5\u520A\u4EAD\u7684\u73BB\u7483\u88AB\u7838\uFF0C\u6574\u6346\u665A\u62A5\u6D88\u5931\u3002\u5947\u602A\u7684\u662F\uFF0C\u9001\u62A5\u8F66\u4ECA\u665A\u8FD8\u6CA1\u6765\uFF0C\u5730\u4E0A\u5374\u6563\u7740\u660E\u5929\u7684\u62A5\u7EB8\u3002",act:"\u6709\u4EBA\u6B63\u5728\u628A\u62A5\u6346\u585E\u8FDB\u540E\u5907\u53A2\uFF01",items:[["paper","\u5730\u4E0A\u7684\u6837\u62A5","\u6821\u5BF9\u7248\u5FC3","\u65E5\u671F\u5199\u7740\u660E\u5929\uFF0C\u7248\u5FC3\u5374\u4ECD\u662F\u6628\u5929\u7684\u9519\u5B57\u3002\u5B83\u662F\u672A\u53D1\u884C\u7684\u8BD5\u5370\u6837\u3002"],["wire","\u62A5\u6346\u624E\u7EF3","\u62C6\u5F00\u94C5\u5C01","\u7EF3\u7ED3\u91CC\u85CF\u7740\u4E00\u5F20\u5317\u95E8\u4ED3\u5E93\u7684\u591C\u95F4\u901A\u884C\u6761\uFF0C\u53EA\u51C6\u5305\u5DE5\u5934\u9646\u6D77\u9886\u7528\u3002"],["case","\u62A5\u4EAD\u6536\u6B3E\u5323","\u6838\u5BF9\u5939\u5C42","\u73B0\u91D1\u548C\u90AE\u7968\u539F\u5C01\u672A\u52A8\u3002\u88AB\u53D6\u8D70\u7684\u53EA\u6709\u5939\u7740\u539F\u59CB\u6B20\u85AA\u540D\u5355\u7684\u6837\u62A5\u3002"]],people:[["\u5370\u5237\u5DE5","\u665A\u62A5\u538B\u6839\u6CA1\u51FA\u5382\uFF0C\u4EAD\u91CC\u4E0D\u5E94\u8BE5\u6709\u4ECA\u5929\u7684\u65B0\u62A5\u3002","\u8BD5\u5370\u6837\u4EA4\u7ED9\u8C01\u4E86\uFF1F","\u6211\u628A\u5939\u7740\u6B20\u85AA\u540D\u5355\u7684\u90A3\u4EFD\u4EA4\u7ED9\u4E86\u62A5\u4EAD\uFF0C\u7B49\u8BB0\u8005\u6765\u62FF\u3002",0,"\u8FD9\u662F\u6211\u6298\u8FC7\u89D2\u7684\u90A3\u5F20\u3002\u6211\u6CA1\u6562\u8BF4\uFF0C\u7838\u7A97\u7684\u662F\u9646\u6D77\u3002\u4ED6\u628A\u540D\u5355\u5377\u5728\u62A5\u7EB8\u91CC\u9012\u7ED9\u53F8\u673A\uFF0C\u53EA\u4EA4\u4EE3\u4E86\u4E00\u53E5\u300C\u8001\u5730\u65B9\uFF0C\u522B\u7559\u7070\u300D\u3002"],["\u5356\u62A5\u4EBA","\u6211\u5728\u5916\u9762\u626B\u96EA\uFF0C\u53EA\u542C\u89C1\u4E00\u58F0\u54CD\u3002","\u6709\u6CA1\u6709\u5C11\u94B1\uFF1F","\u94B1\u90FD\u5728\uFF0C\u8FD8\u6709\u4EBA\u628A\u4E94\u6BDB\u94B1\u538B\u5728\u67DC\u53F0\u4E0A\u3002"]],driver:"\u8F66\u91CC\u641C\u5230\u4E00\u888B\u5C1A\u672A\u70E7\u6389\u7684\u6B20\u85AA\u540D\u5355\u548C\u9646\u6D77\u7B7E\u5B57\u7684\u9500\u6BC1\u6307\u4EE4\u3002\u53F8\u673A\u627F\u8BA4\u53D7\u4ED6\u6307\u4F7F\u3002",suspects:["\u9646\u6D77 \xB7 \u62A2\u8D70\u540D\u5355\u9500\u6BC1\u6B20\u85AA\u8BB0\u5F55","\u5370\u5237\u5DE5 \xB7 \u5012\u5356\u65B0\u62A5","\u5356\u62A5\u4EBA \xB7 \u79C1\u541E\u62A5\u6B3E"],question:"\u5206\u522B\u6307\u51FA\u7838\u7A97\u7684\u76EE\u51FB\u8BB0\u5F55\u548C\u9500\u6BC1\u540D\u5355\u7684\u4E66\u9762\u6307\u4EE4\u3002",answer:0,proof:[3,5],hint:"\u8C01\u4EB2\u773C\u89C1\u5230\u7838\u7A97\u7684\u4EBA\uFF1F\u8C01\u4FDD\u7559\u4E86\u6307\u4F7F\u9500\u6BC1\u540D\u5355\u7684\u51ED\u636E\uFF1F",truth:"\u8BD5\u5370\u65E5\u671F\u662F\u969C\u773C\u6CD5\u3002\u5370\u5237\u5DE5\u6307\u8BA4\u9646\u6D77\u7838\u7A97\uFF0C\u8F66\u4E0A\u8FD8\u6709\u4ED6\u7684\u9500\u6BC1\u6307\u4EE4\u3002\u6B20\u85AA\u540D\u5355\u4EA4\u56DE\u8BB0\u8005\u548C\u804C\u5DE5\u4EE3\u8868\u3002"}];var ko=13,Yh=1.8,Me=n=>Ir[n.duty?.id],_e=n=>gt[Me(n)?.pin],$e=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),ei=n=>!!n.duty&&!n.duty.closed&&n.role===0,Ue=n=>ei(n)&&n.duty.phase==="chase";function Zh(n){n.role===0&&(n.records??={},n.duty||hc(n,0,!1))}function hc(n,t,e=!0){return n.role!==0||n.heat||!Ir[t]||n.duty?.phase==="act"||Ue(n)?!1:(n.duty&&(n.records[n.duty.id]=n.duty),n.duty=n.records[t]??{id:t,phase:"call",seen:[],asked:[],revised:!1,errors:0,tries:0},delete n.records[t],n.duty.pinned=e,!0)}function ti(n){let t=_e(n);if(!t)return[];let e=Math.sign(t.z-Math.round(t.z/40)*40);return[[-2.6,.5],[0,-1.35],[2.7,.35],[-4.45,-.9],[4.5,-.8]].map(([i,s],r)=>({x:t.x+i,z:t.z+e*s,frontX:t.x+i,name:Jh(n,r),slot:r}))}var Jh=(n,t)=>t<3?Me(n).items[t][1]:t<5?Me(n).people[t-3][0]:"\u8F66\u5185\u7B14\u5F55";function Pr(n,t){let e=n.duty,i=Me(n);if(!e.seen.includes(t))return"";if(t===5)return i.driver;if(t<3)return i.items[t][3];let[,s,,r,o,a]=i.people[t-3];return s+(e.asked.includes(t)?" "+r:"")+(o!=null&&e.revised?`
\u8865\u5145\u7B14\u5F55\u3000`+a:"")}var sn=n=>ei(n)&&!n.heat&&!n.inside&&!n.drive&&$e(_e(n),n)<8.5&&!["call","act","chase"].includes(n.duty.phase);function Vo(n,t,e,i){let s=n.duty;if(!sn(n)||!ti(n)[t]||$e(n,ti(n)[t])>3.25)return"\u8BF7\u4E0B\u8F66\u8D70\u8FD1\u76EE\u6807\u3002";if(e==="collect")return s.seen.includes(t)||s.seen.push(t),Pr(n,t);if(t<3||!s.seen.includes(t))return"\u5148\u4E86\u89E3\u73B0\u573A\u60C5\u51B5\u3002";let r=Me(n).people[t-3];return e==="ask"?(s.asked.includes(t)||s.asked.push(t),r[3]):!s.asked.includes(t)||!s.seen.includes(i)?"\u5148\u8FFD\u95EE\u5E76\u6536\u96C6\u76F8\u5173\u7269\u8BC1\u3002":r[4]!==i?"\u300C\u8FD9\u4E2A\u6211\u89E3\u91CA\u4E0D\u4E86\u3002\u300D\u8FD9\u4EF6\u7269\u8BC1\u548C\u521A\u624D\u7684\u8BDD\u5BF9\u4E0D\u4E0A\uFF0C\u8BF7\u5148\u6838\u5BF9\u8BB0\u5F55\u3002":(s.revised=!0,r[5])}function Ho(n){let t=n.duty;return t.phase==="call"||t.phase==="act"?"\u5148\u5230\u73B0\u573A\u89C2\u5BDF\u6848\u53D1\u7ECF\u8FC7":[0,1,2].every(e=>t.seen.includes(e))?t.asked.length<2?"\u4E24\u540D\u8BC1\u4EBA\u90FD\u8981\u8FFD\u95EE":t.revised?Me(n).car&&!t.seen.includes(5)?"\u8FD8\u9700\u622A\u505C\u8F66\u8F86\uFF0C\u6838\u5B9E\u53F8\u673A\u8BF4\u6CD5":"":"\u5411\u6709\u7591\u70B9\u7684\u8BC1\u4EBA\u51FA\u793A\u76F8\u5173\u7269\u8BC1\uFF0C\u53D6\u5F97\u8865\u5145\u7B14\u5F55":"\u73B0\u573A\u8FD8\u6709\u672A\u68C0\u9A8C\u7684\u7269\u4EF6"}function md(n,t,e,i){if(!ei(n)||n.heat||Ho(n))return!1;let s=n.duty,r=Me(n);return t!==r.answer||e===i||![e,i].every(o=>r.proof.includes(o))?(s.errors++,!1):(s.closed=!0,s.pinned=!1,s.reward=Math.max(16,36-s.errors*4-(s.tries>1?4:0)),n.cash+=s.reward,n.rep+=5,!0)}function Om(n){let t=n.duty,e=_e(n);if(t.elapsed=0,t.phase="act",t.pinned=!0,!Me(n).car)return;let i=Math.round(e.z/40)*40,s=Math.abs(e.x)>40?-1:Math.sign(e.x),r=Math.abs(e.x)>40?40:s*40,o=i===0?t.id%2?40:-40:0,a=[[r,i],[r,o],[0,o],[0,i],[r,i]];for(let c of[6,9,3,0,-3,-6,-9]){let l=He({x:e.x+c*s,z:i},s*Math.PI/2);if(!(Xn(n,l)||De(l,n.drive?He(n):Je(n)))){t.fugitive={...l,path:a,corner:0},t.tries++;return}}t.phase="call"}function xd(n){return!ei(n)||n.heat||n.inside||!n.drive||n.duty.phase!=="lost"||!n.duty.asked.length?!1:(n.duty.phase="call",!0)}function lc(n){let t=n.duty;t.phase="lost",t.route=null,t.fugitive=null,t.follow=!1,t.signal=!1}function gd(n){return!Ue(n)||!n.drive||n.heat?!1:(n.duty.signal=!n.duty.signal,!0)}function _d(n,t,e){if(n.role!==0||n.inside||!n.duty)return;if(!n.heat&&e&&!n.duty.pinned&&(n.duty.phase==="call"||n.duty.closed)){let l=Ir.findIndex((u,h)=>h!==n.duty.id&&!n.records[h]&&$e(gt[u.pin],n)<9);l>=0&&hc(n,l,!1)}if(!ei(n))return;let i=n.duty;if(n.heat){i.fugitive&&lc(n);return}if(i.phase==="call"&&(i.pinned||e)&&$e(_e(n),n)<12){Om(n);return}if(i.phase==="act"){if(i.elapsed+=t,i.elapsed<4.6)return;i.phase=i.fugitive?"chase":"scene",Object.assign(i,{elapsed:0,lock:0,gap:0,follow:!1,signal:!1})}if(!Ue(n))return;i.elapsed+=t;let s=i.fugitive,[r,o]=s.path[s.corner],a=Math.hypot(s.x-r,s.z-o);if(a<.01)s.corner=s.corner===4?1:s.corner+1;else{let l=Math.atan2(r-s.x,o-s.z),u=a<4?5:8.25+Math.sin(i.elapsed*1.19)*1.55,h=Math.min(a,u*t),f=He({x:s.x+Math.sin(l)*h,z:s.z+Math.cos(l)*h},l);!Xn(n,f,s)&&!De(f,n.drive?He(n):Je(n))&&Object.assign(s,f)}let c=$e(n,s);i.gap=c>44?i.gap+t:0,n.drive||(i.signal=i.follow=!1),i.lock=i.signal&&c<=ko&&i.elapsed>1.6?i.lock+t:Math.max(0,i.lock-t*1.5),i.lock>=Yh?(i.phase="scene",i.route=null,i.seen.push(5),i.signal=i.follow=!1,i.fugitive=null):(i.gap>3.6||i.elapsed>38)&&lc(n)}function Lr(n,t,e){n.heat=Math.min(3,n.heat+t),n.crime=n.time;let i=Math.abs(Math.round(n.z/40)*40-n.z),r=Math.abs(Math.round(n.x/40)*40-n.x)>=11.5||i<11.5&&Math.abs(Math.sin(n.angle))>.707,o=r?n.x:n.z,a=r?Math.sin(n.angle):Math.cos(n.angle),c=Math.abs(a)>.4&&Math.abs(o-20*Math.sign(a))<76?-Math.sign(a):o>0?-1:1;n.patrol??={x:n.x+(r?20*c:0),z:n.z+(r?0:20*c),path:[{x:n.x,z:n.z}]};let l=n.patrol;Object.assign(l,{lost:0,reason:e}),l.dispatched||(l.dispatched=!0,l.arrival=n.time+(e==="\u649E\u4F24\u884C\u4EBA"?5:e==="\u4EA4\u901A\u4E8B\u6545"?1.6:0),l.angle=Math.atan2(n.x-l.x,n.z-l.z),l.cruiser=n.drive&&!Xn(n,He(l)))}var $h=n=>24+12*n.heat;function Go(n,t){let e=Math.min($h(n),n.cash);return t&&(n.cash-=e,Object.assign(n,{x:26,z:-6,drive:!1,runup:0})),n.heat=0,n.patrol=null,t?"\u5E26\u56DE\u6D3E\u51FA\u6240\uFF0C\u5B9E\u7F34 "+e+" \u5143\u3002":"\u6446\u8131\u8FFD\u6355\u3002\u8857\u574A\u8FD8\u8BB0\u5F97\u8FD9\u4EF6\u4E8B\u3002"}var Kh=n=>4+n.heat*1.5;function vd(n,t,e){let i=n.patrol;if(n.time<i.arrival)return;let s=n.x-i.x,r=n.z-i.z,o=Math.hypot(s,r);if(o<(n.drive?i.cruiser?4.7:2.65:1.7))return Go(n,!0);let a=o<24+n.heat*2;for(let f=1;a&&f<o;f++)a=e(i.x+s*f/o,i.z+r*f/o);if(a){i.lost=0;let f=i.path.at(-1)||i;Math.hypot(n.x-f.x,n.z-f.z)>.65&&i.path.push({x:n.x,z:n.z}),(o<12||i.path.length>55)&&(i.path=[{x:n.x,z:n.z}])}else if(i.lost=(i.lost||0)+t,i.lost>=Kh(n))return Go(n,!1);i.cruiser&&!n.drive&&o<10&&(i.cruiser=!1);let c=i.path[0];if(!c)return;let l=Math.hypot(c.x-i.x,c.z-i.z),u=(i.cruiser?10.5:5.75)+n.heat*1.05,h=Math.min(1,t*u/Math.max(l,.001));if(i.angle=Math.atan2(c.x-i.x,c.z-i.z),i.cruiser){let f=He({x:i.x+(c.x-i.x)*h,z:i.z+(c.z-i.z)*h},i.angle);(!e(f.x,f.z,!0)||Xn(n,f))&&(i.cruiser=!1)}i.x+=(c.x-i.x)*h,i.z+=(c.z-i.z)*h,h===1&&i.path.shift()}function yd(n,t){if(n.contact==="\u6D89\u6848\u8F66\u8F86"||!n.contact||(n.runup||0)<(n.drive?1.55:1.3)||n.time<n.safeUntil)return;let e=n.contact==="\u884C\u4EBA",i=n.contact==="\u6765\u8F66";if(!n.drive&&!i||!n.drive&&!n.traffic.some(a=>De(t,a)&&a.speed>0))return;let s=n.runup>5;n.hit=n.time,n.safeUntil=n.time+1.1;let r=n.drive?(e?9:i?29:22)+(s?9:0):0,o=n.drive?e?0:s?18:8:24;if(n.condition=Math.max(0,n.condition-r),n.hp=Math.max(0,n.hp-o),e){let a=n.people.find(c=>!c.hidden&&De(c,t));a&&(a.hurtUntil=n.minutes+60,a.moving=!1),n.rep-=5,Lr(n,2,"\u649E\u4F24\u884C\u4EBA")}else if(i&&n.drive){n.rep-=2,Lr(n,1,"\u4EA4\u901A\u4E8B\u6545");let a=n.traffic.find(c=>De(c,t));a&&(a.crashed=n.time+6)}if(!n.hp){let a=n.patrol?Go(n,!0):"";return Object.assign(n,{x:-14,z:29,drive:!1,hp:65,runup:0}),n.cash=Math.max(0,n.cash-8),a+"\u7D27\u6025\u9001\u533B\uFF0C\u4F53\u529B\u6062\u590D\u81F3 65\u3002"}return(e?"\u649E\u4F24\u884C\u4EBA\uFF01\u4E0B\u8F66\u53EF\u65BD\u6551":i?"\u53D1\u751F\u78B0\u649E":"\u649E\u4E0A"+n.contact)+(r?" \xB7 \u8F66\u51B5 \u2212"+r:"")+(o?" \xB7 \u5065\u5EB7 \u2212"+o:"")+(n.heat?" \xB7 \u5DE1\u8B66\u51FA\u52A8":"")}function Md(n,t){if(!(!t||n.drive||t.hidden||!(t.hurtUntil>n.minutes)||Math.hypot(t.x-n.x,t.z-n.z)>3.5))return t.hurtUntil=0,t.rest=4,n.rep+=2,n.patrol?.reason==="\u649E\u4F24\u884C\u4EBA"&&(n.heat=Math.max(1,n.heat-1)),"\u6276\u5230\u8DEF\u65C1\uFF0C\u8054\u7CFB\u6025\u8BCA\u3002\u4EBA\u7F18 +2\uFF0C\u4ECD\u9700\u627F\u62C5\u4E8B\u6545\u8D23\u4EFB\u3002"}var Ns=[["\u6563\u4E86\u4E00\u5730\u7684\u96F6\u94B1","\u4E00\u53EA\u5E03\u888B\u522E\u5728\u81EA\u884C\u8F66\u4E0A\uFF0C\u786C\u5E01\u6EDA\u8FDB\u4E86\u96EA\u91CC\u3002",[["\u6361\u9F50\u8FD8\u7ED9\u5931\u4E3B","\u8857\u574A\u975E\u585E\u7ED9\u4F60\u4E24\u5757\u7CD6\u94B1\u3002",{rep:3,cash:2}],["\u5077\u5077\u7559\u4E0B\u51E0\u679A \xB7 \u89E6\u53D1\u8FFD\u6355","\u65C1\u8FB9\u5356\u7CD6\u846B\u82A6\u7684\u5927\u7237\u770B\u89C1\u4E86\u3002",{rep:-4,cash:9,crime:!0}]]],["\u6253\u6ED1\u7684\u677F\u8F66","\u62C9\u7164\u7684\u677F\u8F66\u5728\u5761\u4E0B\u76F4\u6253\u8F6C\uFF0C\u6709\u4EBA\u62DB\u624B\u558A\u4F60\u642D\u628A\u624B\u3002",[["\u4E00\u8D77\u63A8\u8F66 \xB7 \u5065\u5EB7 \u22128","\u624B\u5FC3\u78E8\u7EA2\u4E86\uFF0C\u8F66\u603B\u7B97\u4E0A\u4E86\u5761\u3002",{hp:-8,cash:8,rep:3}],["\u501F\u7089\u7070\u57AB\u8F66\u8F6E","\u7089\u7070\u94FA\u5F00\uFF0C\u8F66\u8F6E\u7A33\u7A33\u5730\u54AC\u4F4F\u4E86\u5730\u9762\u3002",{rep:2}]]],["\u70EB\u624B\u7684\u70E4\u5730\u74DC","\u70E4\u5730\u74DC\u521A\u51FA\u7089\uFF0C\u70ED\u6C14\u4ECE\u62A5\u7EB8\u7F1D\u91CC\u94BB\u51FA\u6765\u3002",[["\u4E70\u4E00\u4E2A \xB7 2 \u5143","\u4F60\u5728\u638C\u5FC3\u6765\u56DE\u5012\u7740\u5730\u74DC\uFF0C\u4E00\u53E3\u4E0B\u53BB\uFF0C\u624B\u811A\u90FD\u6696\u4E86\u3002",{cash:-2,hp:22}],["\u5305\u4E24\u4EFD\u7ED9\u626B\u96EA\u5DE5 \xB7 4 \u5143","\u8FDC\u5904\u6325\u8FC7\u6765\u4E24\u628A\u5927\u626B\u5E1A\u3002",{cash:-4,rep:4}]]],["\u51BB\u88C2\u7684\u624B\u5957","\u6709\u4EBA\u6B63\u7528\u7259\u6495\u80F6\u5E03\uFF0C\u6307\u5C16\u88AB\u94C1\u4E1D\u5212\u7834\u4E86\u3002",[["\u9001\u4E00\u5377\u7EF7\u5E26","\u4F24\u53E3\u5305\u597D\u4E86\uFF0C\u5BF9\u65B9\u7ED9\u4F60\u62E7\u7D27\u4E86\u8F66\u4E0A\u7684\u677E\u87BA\u4E1D\u3002",{kits:-1,rep:4,condition:20}],["\u5E2E\u5FD9\u53BB\u536B\u751F\u6240\u6302\u53F7","\u62A4\u58EB\u5E26\u4ED6\u8FDB\u5C4B\u6362\u836F\uFF0C\u7ED9\u4F60\u4E00\u5377\u5907\u7528\u7EF7\u5E26\u3002",{kits:1,rep:1}]]],["\u4E00\u5F20\u591A\u4F59\u7684\u7535\u5F71\u7968","\u524D\u6392\u6B63\u4E2D\u95F4\uFF0C\u8FD8\u80FD\u770B\u6E05\u5B57\u5E55\u3002\u4F60\u63A5\u4E0D\u63A5\uFF1F",[["\u8F6C\u9001\u7ED9\u503C\u591C\u73ED\u7684\u5DE5\u4EBA","\u4ED6\u628A\u7968\u5939\u5728\u80F8\u524D\u53E3\u888B\u91CC\uFF0C\u6084\u6084\u54FC\u8D77\u4E3B\u9898\u66F2\u3002",{rep:3}],["\u5E2E\u5FD9\u9000\u7968","\u552E\u7968\u5458\u5BF9\u4E86\u7968\u6839\uFF0C\u9000\u56DE\u516D\u5143\u8DD1\u817F\u8D39\u3002",{cash:6}]],"night"],["\u8DEF\u53E3\u7EC3\u644A","\u65E9\u5E02\u644A\u4E3B\u652F\u4E0D\u8D77\u5E06\u5E03\u68DA\uFF0C\u704C\u8FDB\u6765\u7684\u96EA\u843D\u5728\u8D27\u4E0A\u3002",[["\u7CFB\u7D27\u98CE\u7EF3","\u6709\u4EBA\u585E\u7ED9\u4F60\u4E00\u526F\u68C9\u624B\u5957\u3002",{rep:2,hp:10}],["\u5E2E\u5FD9\u770B\u644A","\u644A\u4E3B\u56DE\u6765\u4E86\uFF0C\u9012\u7ED9\u4F60\u4E00\u6C93\u96F6\u94B1\u3002",{cash:7}]],"day"]],ss=n=>n.people.find(t=>t.id===n.meeting?.person);function bd(n,t=Math.random){if(n.meeting){if(n.meeting.until>n.minutes&&!n.heat)return;n.meeting=null,n.nextMeeting=n.minutes+32}if(n.heat||n.minutes<(n.nextMeeting??=n.minutes+14))return;n.nextMeeting=n.minutes+5;let e=n.people.filter(o=>!o.hidden&&!(o.hurtUntil>n.minutes)&&Math.hypot(o.x-n.x,o.z-n.z)<26&&[o.x,o.z].some(a=>Math.abs(a-Math.round(a/40)*40)>=8)).sort((o,a)=>Math.hypot(o.x-n.x,o.z-n.z)-Math.hypot(a.x-n.x,a.z-n.z))[0];if(!e)return;let i=fe(n)>=6&&fe(n)<18?"day":"night",s=Ns.map((o,a)=>a).filter(o=>o!==n.lastMeeting&&(!Ns[o][3]||Ns[o][3]===i)),r=s[Math.floor(t()*s.length)];n.meeting={id:r,person:e.id,until:n.minutes+70},e.rest=35,n.lastMeeting=r}function Sd(n,t,e){if(!n.meeting||n.heat||n.drive||n.inside||ss(n)!==t||Math.hypot(n.x-t.x,n.z-t.z)>3.5)return;let[,i,s]=Ns[n.meeting.id][2][e];for(let o of["hp","cash","kits"])if(n[o]+(s[o]||0)<(o==="hp"?1:0))return"\u5065\u5EB7\u3001\u96F6\u94B1\u6216\u7EF7\u5E26\u4E0D\u8DB3\uFF0C\u6362\u4E2A\u529E\u6CD5\u5427\u3002";let r=[];for(let[o,a]of Object.entries({hp:"\u5065\u5EB7",cash:"\u73B0\u91D1",kits:"\u7EF7\u5E26",rep:"\u4EBA\u7F18",condition:"\u8F66\u51B5"})){let c=n[o];n[o]=Math.min(o==="hp"||o==="condition"?100:1/0,c+(s[o]||0));let l=n[o]-c;l&&r.push(a+(l>0?" +":" ")+l)}return s.crime&&Lr(n,1,"\u62FE\u94B1\u4E0D\u8FD8"),n.helped=(n.helped||0)+1,n.meeting=null,n.nextMeeting=n.minutes+34,t.rest=2,i+`
`+r.join("\u3000")}var Dr=[{title:"\u505C\u7535\u7684\u697C\u9053",shift:"night",effect:"dark",lead:"\u4E00\u5382\u5BB6\u5C5E\u9662\u7A81\u7136\u505C\u7535\u3002\u697C\u4E0A\u6709\u817F\u811A\u4E0D\u4FBF\u7684\u8001\u4EBA\uFF0C\u697C\u9053\u91CC\u5168\u9760\u624B\u7535\u7167\u7740\u3002",stops:[[11,"\u5FAA\u7740\u624B\u7535\u5149\u627E\u5230\u5F20\u5927\u7237","\u67E5\u914D\u7535\u7BB1"],[7,"\u7194\u65AD\u5668\u70E7\u574F\u4E86\u3002\u5E93\u623F\u8FD8\u6709\u6700\u540E\u4E00\u53EA\u5907\u4EF6\u3002","\u9886\u5907\u7528\u74F7\u82AF"],[11,"\u5C4B\u91CC\u4F20\u6765\u5B69\u5B50\u7EC3\u7434\u7684\u58F0\u97F3\uFF0C\u53EA\u5DEE\u5408\u4E0A\u7535\u95F8\u3002","\u63A8\u95F8\u9001\u7535"]],ending:"\u6574\u6761\u8857\u7684\u7A97\u5B50\u53C8\u4EAE\u4E86\u3002\u5F20\u5927\u7237\u628A\u624B\u7535\u6536\u8FDB\u4E86\u68C9\u8884\u3002"},{title:"\u96EA\u591C\u672B\u73ED\u8F66",shift:"night",effect:"snow",lead:"\u96EA\u8D8A\u4E0B\u8D8A\u5927\uFF0C\u672B\u73ED\u7535\u8F66\u6CA1\u7B49\u5230\u4E00\u5217\u665A\u70B9\u7684\u706B\u8F66\u3002\u8C03\u5EA6\u5BA4\u60F3\u52A0\u5F00\u4E00\u8D9F\u8F66\u3002",stops:[[12,"\u8C03\u5EA6\u5458\u6307\u7740\u7A7A\u7740\u7684\u53D1\u8F66\u683C\u3002","\u63A5\u8FC7\u52A0\u73ED\u8F66\u724C"],[5,"\u68C0\u7968\u5458\u8BF4\u8FD8\u6709\u516D\u4E2A\u4E58\u5BA2\uFF0C\u5176\u4E2D\u4E24\u4EBA\u4F4F\u5382\u533A\u3002","\u6E05\u70B9\u6EDE\u7559\u65C5\u5BA2"],[12,"\u8DE8\u8FC7\u9053\u53E3\uFF0C\u8F66\u7AD9\u7684\u4FE1\u53F7\u706F\u5DF2\u7ECF\u4EAE\u4E86\u3002","\u901A\u77E5\u52A0\u5F00\u4E00\u73ED"]],fork:["\u5F00\u51FA\u79DF\u8F66\u5206\u6279\u9001\u4EBA \xB7 \u9700\u9A7E\u8F66",[11,"\u6700\u540E\u4E24\u4F4D\u4E58\u5BA2\u4F4F\u5728\u5BB6\u5C5E\u9662\u3002","\u9001\u5230\u697C\u4E0B"],"\u4E58\u5BA2\u7ED9\u4E86\u4F60\u8F66\u8D39\uFF0C\u8FD8\u628A\u70ED\u4E4E\u7684\u8336\u53F6\u86CB\u585E\u8FDB\u4E86\u4F60\u624B\u91CC\u3002",26,3,"taxi"],ending:"\u4E00\u58F0\u957F\u94C3\uFF0C\u672B\u73ED\u8F66\u91CD\u65B0\u51FA\u7AD9\u3002\u6700\u540E\u4E24\u4F4D\u4E58\u5BA2\u5750\u5230\u4E86\u6696\u98CE\u53E3\u65C1\u3002"},{title:"\u627E\u56DE\u7684\u58F0\u97F3",shift:"night",lead:"\u6587\u5316\u5BAB\u4E34\u65F6\u52A0\u6620\uFF0C\u7247\u5B50\u6709\u753B\u65E0\u58F0\u3002\u653E\u6620\u5458\u6025\u5F97\u6EE1\u624B\u662F\u6CB9\u3002",stops:[[0,"\u78C1\u5934\u574F\u4E86\uFF0C\u8001\u5468\u8FD8\u8BB0\u5F97\u5F55\u50CF\u5385\u6709\u540C\u6B3E\u673A\u5668\u3002","\u8BB0\u4E0B\u673A\u578B"],[1,"\u5C0F\u5B5F\u7FFB\u51FA\u4E00\u53F0\u8001\u673A\u5668\uFF0C\u78C1\u5934\u8FD8\u80FD\u7528\u3002","\u62C6\u4E0B\u78C1\u5934"],[0,"\u524D\u6392\u7684\u4EBA\u5DF2\u7ECF\u5F00\u59CB\u81EA\u5DF1\u914D\u53F0\u8BCD\u4E86\u3002","\u63A5\u7EBF\u8BD5\u97F3"]],ending:"\u94F6\u5E55\u91CC\u7684\u706B\u8F66\u62C9\u54CD\u6C7D\u7B1B\uFF0C\u7B2C\u4E00\u6392\u7B11\u6210\u4E00\u7247\u3002"},{title:"\u6E05\u6668\u7684\u51BB\u68A8",shift:"day",lead:"\u4E00\u7B50\u51BB\u68A8\u4ECE\u68DA\u8F66\u4E0A\u6EDA\u4E86\u4E0B\u6765\uFF0C\u7EB8\u7B7E\u4E0A\u53EA\u5269\u4E00\u4E2A\u738B\u5B57\u3002",stops:[[5,"\u9EBB\u7EF3\u4E0A\u5939\u7740\u4E00\u5F20\u5C0F\u7968\u3002","\u6361\u8D77\u5C0F\u7968"],[2,"\u5170\u59E8\u8BA4\u51FA\u662F\u738B\u5927\u5A18\u8BA2\u7684\u5E74\u8D27\u3002","\u6838\u5BF9\u8FDB\u8D27\u672C"],[8,"\u738B\u5927\u5A18\u6B63\u4E3E\u7740\u7A7A\u7B50\u627E\u4EBA\u3002","\u7269\u5F52\u539F\u4E3B"]],ending:"\u51BB\u68A8\u6CE1\u5728\u5927\u642A\u74F7\u76C6\u91CC\uFF0C\u738B\u5927\u5A18\u591A\u76DB\u4E86\u7897\u70ED\u6C64\u7ED9\u4F60\u3002",heal:25},{title:"\u88AB\u96EA\u57CB\u4F4F\u7684\u7AD9\u724C",shift:"day",effect:"snow",lead:"\u98CE\u96EA\u5C01\u4F4F\u4E86\u7AD9\u724C\uFF0C\u65E9\u73ED\u5DE5\u4EBA\u6392\u9519\u4E86\u961F\u3002\u6709\u4EBA\u5DEE\u70B9\u6ED1\u5230\u8F66\u9053\u4E0A\u3002",stops:[[12,"\u94C1\u94F2\u90FD\u51BB\u5728\u5899\u6839\u4E86\u3002","\u628A\u4EBA\u9886\u5230\u5019\u8F66\u5BA4"],[3,"\u5927\u52C7\u4ECE\u7089\u5B50\u65C1\u53D6\u4E0B\u4E24\u628A\u94C1\u94F2\u3002","\u501F\u94F2\u5B50\u548C\u6C99\u888B"],[12,"\u5148\u628A\u8E0F\u6B65\u4E0A\u7684\u51B0\u78B4\u94F2\u6389\u3002","\u94FA\u9632\u6ED1\u6C99"]],ending:"\u8DEF\u9762\u9732\u4E86\u51FA\u6765\uFF0C\u6392\u961F\u7684\u4EBA\u8BA9\u51FA\u4E00\u6761\u9053\u7ED9\u8001\u4EBA\u3002"},{title:"\u6CA1\u6709\u7F72\u540D\u7684\u5956\u72B6",shift:"day",lead:"\u5382\u62A5\u8981\u520A\u4E00\u5F20\u4E09\u5341\u5E74\u524D\u7684\u5408\u5F71\uFF0C\u7167\u7247\u91CC\u7684\u5973\u710A\u5DE5\u8FD8\u6CA1\u627E\u5230\u3002",stops:[[10,"\u4EAE\u4EAE\u9012\u6765\u4E00\u5F20\u5E26\u6709\u5382\u5FBD\u7684\u7167\u7247\u3002","\u8FA8\u8BA4\u5382\u5FBD"],[7,"\u8001\u73ED\u957F\u8BA4\u51FA\u4E86\u5F53\u5E74\u7684\u5F92\u5F1F\u3002","\u67E5\u9605\u82B1\u540D\u518C"],[11,"\u95E8\u5F00\u4E86\uFF0C\u7167\u7247\u91CC\u7684\u59D1\u5A18\u5DF2\u7ECF\u5F53\u4E86\u5976\u5976\u3002","\u5F81\u6C42\u520A\u767B\u540C\u610F"]],fork:["\u4FDD\u62A4\u5979\u7684\u9690\u79C1\uFF0C\u6539\u767B\u96C6\u4F53\u7167",[10,"\u8BB0\u8005\u5728\u7B49\u4F60\u786E\u8BA4\u65B0\u7684\u6807\u9898\u3002","\u628A\u540D\u5B57\u7559\u5728\u80CC\u9762"],"\u62A5\u793E\u767B\u4E86\u96C6\u4F53\u7167\u3002\u7167\u7247\u80CC\u9762\uFF0C\u662F\u5168\u73ED\u5DE5\u53CB\u7684\u7B7E\u540D\u3002",12,7],ending:"\u665A\u62A5\u5934\u7248\u4E0A\u7EC8\u4E8E\u5370\u51FA\u4E86\u5979\u7684\u540D\u5B57\u3002"},{title:"\u96EA\u5730\u91CC\u7684\u8F66\u8F99",effect:"crash",lead:"\u4E00\u8F86\u8F66\u5728\u533B\u9662\u9644\u8FD1\u6253\u6ED1\uFF0C\u53F8\u673A\u626D\u4F24\u4E86\u811A\u3002\u6025\u8BCA\u5BA4\u6B63\u5728\u627E\u4EBA\u5E2E\u5FD9\u3002",stops:[[6,"\u5148\u628A\u4F24\u8005\u9001\u8FDB\u6025\u8BCA\u3002","\u534F\u52A9\u5305\u624E"],[4,"\u503C\u73ED\u6C11\u8B66\u94FA\u5F00\u8857\u533A\u56FE\u3002","\u6807\u51FA\u7ED3\u51B0\u8DEF\u53E3"],[3,"\u5927\u52C7\u542C\u8BF4\u4F60\u5E2E\u4E86\u5FD9\uFF0C\u987A\u624B\u68C0\u4FEE\u4E86\u4F60\u7684\u51FA\u79DF\u8F66\u3002","\u5B89\u6392\u62D6\u8F66\u6E05\u969C"]],fork:["\u81EA\u5DF1\u5E26\u5DE5\u5177\u6E05\u969C \xB7 \u9700\u673A\u4FEE\u5DE5",[6,"\u4F24\u8005\u6B63\u62C5\u5FC3\u81EA\u5DF1\u7684\u8F66\u3002","\u5F52\u8FD8\u8F66\u94A5\u5319"],"\u8F66\u4E3B\u6536\u56DE\u94A5\u5319\uFF0C\u7ED9\u4F60\u4ECB\u7ECD\u4E86\u4E00\u7B14\u7EF4\u4FEE\u751F\u610F\u3002",28,5,"mechanic"],ending:"\u4E8B\u6545\u8F66\u62D6\u8D70\u4E86\uFF0C\u51FA\u79DF\u8F66\u7684\u8F66\u51B5\u4E5F\u5DF2\u6062\u590D\u3002",repair:!0},{title:"\u6025\u8BCA\u5BA4\u7684\u7EA2\u56F4\u5DFE",lead:"\u62A4\u58EB\u6361\u5230\u4E00\u6761\u7EA2\u56F4\u5DFE\uFF0C\u5939\u5C42\u91CC\u7F1D\u7740\u534A\u5F20\u957F\u9014\u7535\u8BDD\u5355\u3002",stops:[[6,"\u7535\u8BDD\u5355\u4E0A\u8FD8\u5269\u56DB\u4F4D\u53F7\u7801\u3002","\u6284\u4E0B\u53F7\u7801"],[9,"\u8BDD\u52A1\u5458\u67E5\u5230\u662F\u8F66\u7AD9\u6253\u6765\u7684\u3002","\u8BF7\u8BDD\u52A1\u5458\u8F6C\u63A5"],[5,"\u4E00\u4F4D\u6BCD\u4EB2\u6B63\u5728\u5019\u8F66\u5BA4\u7FFB\u884C\u674E\u3002","\u5F52\u8FD8\u56F4\u5DFE"]],fork:["\u8BF7\u7535\u53F0\u64AD\u5BFB\u4EBA\u542F\u4E8B",[0,"\u6587\u5316\u5BAB\u5E7F\u64AD\u5BA4\u8BA9\u4F60\u7559\u4E0B\u5B69\u5B50\u7684\u59D3\u540D\u3002","\u64AD\u62A5\u5931\u7269"],"\u6563\u573A\u94C3\u54CD\uFF0C\u4E00\u5BB6\u4EBA\u5FAA\u7740\u5E7F\u64AD\u5728\u95E8\u53E3\u56E2\u805A\u3002",10,8],ending:"\u6BCD\u4EB2\u628A\u56F4\u5DFE\u7ED5\u5728\u5B69\u5B50\u8116\u5B50\u4E0A\u3002\u62A4\u58EB\u9001\u4E86\u4F60\u4E00\u5377\u65B0\u7EB1\u5E03\u3002",kit:!0},{title:"\u9505\u7089\u623F\u7684\u767D\u6C7D",effect:"steam",lead:"\u6FA1\u5802\u5916\u767D\u6C7D\u76F4\u5192\uFF0C\u503C\u73ED\u5E08\u5085\u6000\u7591\u662F\u65E7\u7BA1\u9053\u88C2\u4E86\u3002",stops:[[13,"\u6F0F\u6C34\u7684\u58F0\u97F3\u4ECE\u5730\u677F\u4E0B\u4F20\u6765\u3002","\u5173\u6389\u8FDB\u6C34\u9600"],[3,"\u65E7\u578B\u53F7\u7684\u7BA1\u7B8D\u53EA\u5269\u4E24\u53EA\u3002","\u9886\u7BA1\u7B8D"],[13,"\u5E08\u5085\u5DF2\u7ECF\u628A\u88C2\u53E3\u6E05\u7406\u5E72\u51C0\u3002","\u62E7\u7D27\u7BA1\u7B8D\u8BD5\u6C34"]],ending:"\u8001\u6FA1\u5802\u53C8\u5F00\u4E86\u3002\u5E08\u5085\u5F80\u4F60\u7684\u6696\u58F6\u91CC\u704C\u6EE1\u4E86\u70ED\u6C34\u3002",heal:20},{title:"\u4E24\u5F20\u4E0D\u540C\u7684\u6708\u7968",lead:"\u6709\u4EBA\u62FF\u7740\u540C\u53F7\u6708\u7968\u5750\u8F66\uFF0C\u552E\u7968\u5458\u4E0D\u6562\u8BA9\u4E24\u4E2A\u8001\u4EBA\u5192\u96EA\u4E0B\u8F66\u3002",stops:[[12,"\u6708\u7968\u80CC\u9762\u90FD\u6709\u7F16\u53F7\uFF0C\u518D\u4ED4\u7EC6\u770B\u770B\u3002","\u6BD4\u5BF9\u94A2\u5370"],[10,"\u62A5\u520A\u4EAD\u7559\u7740\u53BB\u5E74\u548C\u4ECA\u5E74\u7684\u4E24\u4EFD\u6837\u7968\u3002","\u6838\u5BF9\u5E74\u4EFD"],[12,"\u65E7\u7968\u662F\u8001\u4E24\u53E3\u4FDD\u7559\u7684\u7ED3\u5A5A\u7EAA\u5FF5\u3002","\u89E3\u91CA\u8BEF\u4F1A"]],ending:"\u4E24\u4EBA\u7528\u65B0\u7968\u4E0A\u4E86\u8F66\uFF0C\u65E7\u7968\u53C8\u5939\u56DE\u76F8\u518C\u3002"}],Rn=n=>Dr[n.bulletin.id],Ke=n=>n.bulletin.alternate?Rn(n).fork[1]:Rn(n).stops[n.bulletin.step],wd=n=>Rn(n).effect;function Fs(n,t=Math.random){let e=fe(n)>=6&&fe(n)<18?"day":"night",i=Dr.map((o,a)=>a).filter(o=>(!Dr[o].shift||Dr[o].shift===e)&&o!==n.bulletin?.id),s=i.filter(o=>!n.completed.includes(o)),r=s.length?s:i;n.bulletin={id:r[Math.floor(t()*r.length)],step:0,taken:!1,until:n.minutes+150}}function jh(n){n.patrol&&(n.patrol.reason??="\u987A\u8D70\u96F6\u94B1"),n.minutes??=1230,n.hp??=100,n.condition??=100,n.kits??=1,n.completed??=[],n.clippings??=[],n.bulletin||Fs(n)}function Td(n){let t=n.bulletin,e=Rn(n);return e.lead+`

`+(t.taken?"\u7B2C "+(t.step+1)+" \u7AD9\u3000"+Ke(n)[1]:"\u5C1A\u672A\u63A5\u624B\uFF0C\u7EA6 "+Math.ceil((t.until-n.minutes)/2)+" \u79D2\u540E\u6362\u53F0")+`
`+gt[Ke(n)[0]].name+" \xB7 "+Ke(n)[2]+"\u3000\u62A5\u916C "+(t.alternate?e.fork[3]:18)+" \u5143"}function Ed(n,t,e=!1){let i=n.bulletin;if(n.heat||!i.taken||Ke(n)[0]!==t)return"\u6682\u65F6\u65E0\u6CD5\u5904\u7406\u3002";let s=Rn(n);if(e){if(!s.fork||i.step!==1)return"\u8FD9\u91CC\u6CA1\u6709\u5176\u4ED6\u7EBF\u7D22\u3002";if(s.fork[5]==="taxi"&&!n.drive)return"\u8BF7\u5148\u4E0A\u8F66\uFF0C\u518D\u5B89\u6392\u63A5\u9001\u3002";if(s.fork[5]==="mechanic"&&n.role!==2)return"\u9700\u8981\u673A\u4FEE\u5DE5\u7684\u5DE5\u5177\uFF0C\u8BF7\u9009\u62E9\u6807\u8BB0\u8DEF\u53E3\u3002";i.alternate=!0}if(i.step++,i.step<s.stops.length)return Ke(n)[1]+" \u53BB"+gt[Ke(n)[0]].name;let[r,o,a]=i.alternate?s.fork.slice(2):[s.ending,18,4];return n.cash+=o,n.rep+=a,s.heal&&(n.hp=Math.min(100,n.hp+s.heal)),s.kit&&!i.alternate&&n.kits++,s.repair&&!i.alternate&&(n.condition=100),n.completed.includes(i.id)||n.completed.push(i.id),n.clippings.unshift("\u7B2C"+(Math.floor(n.minutes/1440)+1)+"\u5929 "+Gn(n)+"\u3000"+s.title+`
`+r),n.clippings.length=Math.min(10,n.clippings.length),Fs(n),r+" +"+o+" \u5143\uFF0C\u4EBA\u7F18 +"+a}var nu=["\u6C11\u8B66","\u51FA\u79DF\u8F66\u53F8\u673A","\u673A\u4FEE\u5DE5"],uc=[[[0,"\u96EA\u5730\u91CC\u7684\u5931\u7269","\u6587\u5316\u5BAB\u6563\u573A\uFF0C\u653E\u6620\u5458\u8001\u5468\u8BF4\u88C5\u7740\u5168\u73ED\u5DE5\u94B1\u7684\u84DD\u5E03\u5305\u6CA1\u4E86\u3002\u53F0\u9636\u4E0A\u53EA\u6709\u4E00\u9053\u62D6\u75D5\uFF0C\u901A\u5411\u5F55\u50CF\u5385\u3002","\u767B\u8BB0\u62A5\u6848"],[1,"\u501F\u6765\u7684\u63A8\u8F66","\u8001\u677F\u9012\u6765\u4E00\u672C\u78C1\u5E26\u79DF\u501F\u7C3F\u3002\u516B\u70B9\u5341\u5206\uFF0C\u7A7F\u68C9\u5927\u8863\u7684\u9001\u8D27\u5458\u501F\u8D70\u4E86\u72EC\u8F6E\u8F66\uFF0C\u8BF4\u662F\u8981\u7ED9\u98DF\u6742\u5E97\u9001\u6C7D\u6C34\u3002","\u8BB0\u4E0B\u53E3\u4F9B"],[2,"\u6C7D\u6C34\u7BB1\u5E95","\u6728\u7BB1\u5361\u7740\u4E00\u5757\u84DD\u5E03\uFF0C\u8F66\u628A\u4E0A\u7CFB\u7740\u987A\u53D1\u4FEE\u7406\u90E8\u7684\u724C\u5B50\u3002\u5E97\u4E3B\u8BF4\u9001\u8D27\u5458\u4E00\u8DEF\u90FD\u5728\u627E\u5931\u4E3B\u3002","\u5C01\u5B58\u7269\u8BC1"],[3,"\u84DD\u5E03\u5305\u7684\u53BB\u5411","\u4FEE\u8F66\u5E08\u5085\u6253\u5F00\u5BC4\u5B58\u67DC\u3002\u5305\u91CC\u7684\u94B1\u4E00\u5206\u6CA1\u5C11\uFF0C\u5E03\u89D2\u7834\u53E3\u4E0E\u7BB1\u5E95\u7684\u788E\u5E03\u543B\u5408\u3002\u6709\u4EBA\u62A5\u8FC7\u5931\u7269\u5417\uFF1F","\u6838\u5BF9\u767B\u8BB0"],[4,"\u5199\u4E0B\u7ED3\u6848\u610F\u89C1","\u503C\u73ED\u7C3F\u4E0A\u516B\u70B9\u5341\u4E94\u5206\u6709\u9001\u8D27\u5458\u7684\u62A5\u5931\u7535\u8BDD\u3002\u7ED3\u5408\u73B0\u5728\u7684\u8BC1\u636E\uFF0C\u5E94\u8BE5\u5982\u4F55\u5904\u7406\uFF1F","\u6838\u5B9E\u8EAB\u4EFD\uFF0C\u5F52\u8FD8\u5931\u7269","\u4EE5\u76D7\u7A83\u7F6A\u62D8\u7559\u9001\u8D27\u5458"]],[[5,"\u672B\u73ED\u8F66\u4EE5\u540E","\u5357\u8FB9\u6765\u7684\u65C5\u5BA2\u63D0\u7740\u4E00\u515C\u51BB\u68A8\uFF0C\u60F3\u53BB\u804C\u5DE5\u533B\u9662\u966A\u62A4\u3002\u8DEF\u6ED1\uFF0C\u5E08\u5085\u6162\u70B9\u5F00\u3002","\u8BA9\u4E58\u5BA2\u4E0A\u8F66"],[6,"\u4E00\u7897\u70ED\u6C64","\u5230\u533B\u9662\u4E86\u3002\u62A4\u58EB\u8BF4\u591C\u73ED\u7684\u540C\u4E8B\u90FD\u6CA1\u987E\u4E0A\u5403\u996D\uFF0C\u80FD\u518D\u8DD1\u4E00\u8D9F\u5417\uFF1F","\u63A5\u4E0B\u591C\u73ED\u8BA2\u5355"],[8,"\u97ED\u83DC\u9E21\u86CB\u9985","\u8001\u738B\u628A\u996D\u76D2\u645E\u6210\u4E00\u645E\uFF0C\u7528\u68C9\u88AB\u4ED4\u7EC6\u88F9\u597D\u3002","\u88C5\u8F66\u9001\u5F80\u533B\u9662"],[6,"\u96EA\u591C\u7684\u706F","\u767D\u5927\u8902\u4EEC\u7AD9\u5728\u96EA\u91CC\u7B49\u4F60\u3002\u6709\u4EBA\u638F\u51FA\u4E24\u5F20\u5341\u5757\u94B1\uFF0C\u585E\u8FDB\u4E86\u526F\u9A7E\u9A76\u7684\u624B\u5957\u7BB1\u3002","\u4EA4\u4ED8\u70ED\u996D"]],[[7,"\u8F66\u95F4\u505C\u7535","\u8001\u5E08\u5085\u62CD\u4E86\u62CD\u4E00\u53F0\u8001\u7535\u673A\u3002\u5BB6\u5C5E\u9662\u9505\u7089\u7684\u6C34\u6CF5\u505C\u4E86\uFF0C\u53BB\u987A\u53D1\u9886\u4E00\u5957\u8F74\u627F\u3002","\u63A5\u4E0B\u68C0\u4FEE\u5355"],[3,"\u65E7\u4EF6\u6362\u65B0","\u5E08\u5085\u4ECE\u6CB9\u7EB8\u91CC\u627E\u51FA\u8F74\u627F\uFF0C\u53C8\u501F\u4F60\u4E00\u628A\u6273\u624B\u3002","\u9886\u8D70\u5DE5\u5177"],[11,"\u6696\u6C14\u56DE\u6765\u4E86","\u5730\u4E0B\u5BA4\u7684\u706F\u4EAE\u4E86\uFF0C\u94C1\u7BA1\u91CC\u53C8\u6709\u4E86\u6C34\u58F0\u3002\u5FEB\u56DE\u5382\u62A5\u5E73\u5B89\u3002","\u88C5\u597D\u6C34\u6CF5"],[7,"\u4EA4\u73ED","\u591C\u73ED\u5E08\u5085\u5F80\u4F60\u624B\u91CC\u585E\u4E86\u676F\u70ED\u8336\u3002\u518D\u8FC7\u4E94\u5206\u949F\uFF0C\u4EA4\u73ED\u7684\u6C7D\u7B1B\u5C31\u54CD\u4E86\u3002","\u7B7E\u5B57\u4EA4\u73ED"]]],ni=[[10,12,"\u6700\u540E\u4E00\u6346\u665A\u62A5","\u7ED9\u516C\u4EA4\u603B\u7AD9\u634E\u4E00\u6346\u665A\u62A5\u3002","\u62A5\u7EB8\u5206\u5230\u4E86\u672B\u73ED\u8F66\u53F8\u673A\u624B\u91CC\u3002"],[9,4,"\u7535\u8BDD\u4EAD\u91CC\u7684\u94B1\u5305","\u628A\u9057\u5931\u7684\u94B1\u5305\u9001\u5230\u6D3E\u51FA\u6240\u3002","\u5931\u4E3B\u8D76\u4E86\u56DE\u6765\uFF0C\u8FDE\u58F0\u9053\u8C22\u3002"],[13,8,"\u6FA1\u5802\u5B50\u7684\u996D\u7968","\u66FF\u9000\u4F11\u5DE5\u4EBA\u634E\u56DE\u4E00\u53E0\u996D\u7968\u3002","\u8001\u738B\u7ED9\u5DE5\u53CB\u4EEC\u7559\u4E86\u70ED\u83DC\u3002"]],he=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),rs=(n,t,e)=>Math.max(t,Math.min(e,n));function iu(n){let t={role:n,x:0,z:0,angle:0,cash:18,rep:0,heat:0,step:0,time:0,walk:0,drive:n===1,car:n===1?{x:0,z:0,angle:0}:{x:3.46,z:-1.23,angle:-.94},used:[],jobs:[],job:null,patrol:null,crime:0};return jh(t),zh(t),Uh(t),Zh(t),qh(t),t}var dn=n=>uc[n.role][n.step],os=n=>n.job!==null?ni[n.job][1]:dn(n)?.[0]??ni.find((t,e)=>!n.jobs.includes(e))?.[0];function Fr(n){return n.inside?Ot[n.inside.key].id:gt.findIndex(e=>he(n,e)<5.4)}function Wo(n,t,e=!1){let i=r=>Math.abs(r-Math.round(r/40)*40),s=e?8.48:11.5;return Math.abs(n)>=77||t<=-77||t>=(e?126:155)?!1:t>=120||i(n)<s||i(t)<s}function Ad(n){let t=n.x-Math.round(n.x/40)*40,e=n.z-Math.round(n.z/40)*40,{x:i,z:s}=n;return Math.abs(t)<Math.abs(e)?{x:i-t+rs(t,-8,8),z:s}:{x:i,z:s-e+rs(e,-8,8)}}function Bs(n){if(n.inside)return!1;if(n.runup=0,!n.drive)return he(n,n.car)>4?!1:(Object.assign(n,{x:n.car.x,z:n.car.z,angle:n.car.angle??0,drive:!0}),!0);let t=[];for(let i of[-1,1])for(let s of[0,.92,-.92]){let r=n.x+Math.cos(n.angle)*i*1.76+Math.sin(n.angle)*s,o=n.z-Math.sin(n.angle)*i*1.76+Math.cos(n.angle)*s;if(Wo(r,o)&&!Xn(n,Je({x:r,z:o}))){let a=Math.min(...Ot.map(c=>he(c,{x:r,z:o})))+Math.abs(s)*.31;t.push({x:r,z:o,distance:a})}}let e=t.sort((i,s)=>i.distance-s.distance)[0];return e?(Object.assign(n,{x:e.x,z:e.z,drive:!1}),!0):!1}function Ur(n,t,e,i,s=!1){if(n.inside)return;let r;for(;i>1e-8;){let o=Math.min(i,.025);if(r=zm(n,t,e,o,s),r)return r;i-=o}}function as(n,t){if(!(n.patrol||n.inside))return n.minutes+=(t*60-n.minutes%1440+1440)%1440||1440,!n.bulletin.taken&&n.minutes>=n.bulletin.until&&Fs(n),n.meeting=null,n.nextMeeting=n.minutes+10,n.contact="",Hh(n),pd(n),n.runup=0,"\u8857\u949F\u6307\u5411 "+Gn(n)}function Rd(n){if(!n.patrol)return;let t=Go(n,!0);return zs(n),t}function zm(n,t,e,i,s){n.time+=i,n.minutes+=i*2,Hh(n),!n.bulletin.taken&&n.minutes>=n.bulletin.until&&Fs(n),_d(n,i,!s&&(t!==0||e!==0)),dd(n,i,Os,s),bd(n);let r=Math.hypot(t,e);if(n.contact="",(r<=.01||s)&&(n.runup=0),r>.01){let a=n.x,c=n.z,l=i*(n.drive?n.condition===0?4:n.condition<40?9:n.condition<70?13:Ni[n.block.car].speed:n.hp<40?4:n.hp<70?6:n.z>=128?11.6:7.6),u=Math.atan2(t,e),h=(g,p)=>{if(!Wo(g,p,n.drive))return n.contact="\u8857\u9053\u8FB9\u754C",!1;let m=n.drive?He({x:g,z:p},u):Je({x:g,z:p}),v=Xn(n,m);return v?(n.contact=v,!1):(n.x=g,n.z=p,n.angle=u,!0)},f=a+t*l/r,d=c+e*l/r;!h(f,d)&&t&&e&&!h(f,c)&&h(a,d),n.drive||(n.angle=u);let x=Math.hypot(n.x-a,n.z-c);if(n.walk+=x,!x&&n.contact&&!s){let g=yd(n,n.drive?He({x:f,z:d},u):Je({x:f,z:d}));if(n.runup=0,g)return n.drive||zs(n),g}n.runup=s?0:(n.runup||0)+x}let o=ld(n,i);if(o)return o;if(n.drive&&Object.assign(n.car,{x:n.x,z:n.z,angle:n.angle}),n.patrol){let a=vd(n,i,Wo);if(a)return zs(n),a}}var tu=gt.map((n,t)=>Ot.find(e=>e.id===t));function fc(n,t){if(t<0||!tu[t]||n.heat)return[];let e=[],i=dn(n),s=ni.findIndex(o=>o[0]===t);n.bulletin.taken&&Ke(n)[0]===t&&(e.push(["\u7535\u53F0 \xB7 "+Ke(n)[2],"report"]),n.bulletin.step===1&&Rn(n).fork&&e.push([Rn(n).fork[0],"alternate"])),i&&i[0]===t&&(e.push([i[3],"solve"]),i[4]&&e.push([i[4],"wrong"])),n.job!==null&&ni[n.job][1]===t&&e.push(["\u4EA4\u4ED8 \xB7 "+ni[n.job][2],"deliver"]);let r=fn(n,tu[t]);return r.open?(t===3&&n.condition<100&&he(n.car,gt[t])<7&&e.push([Do(n)?"\u957F\u660E\u706F \xB7 \u514D\u8D39\u68C0\u4FEE":n.role===2?"\u81EA\u5DF1\u4FEE\u8F66 \xB7 \u514D\u8D39":"\u94A3\u91D1\u68C0\u4FEE \xB7 12 \u5143\uFF0C\u53EF\u51CF\u514D","repair"]),t===6&&(n.hp<100||!n.kits)&&e.push(["\u6CBB\u7597\u5E76\u8865\u5145\u7EF7\u5E26 \xB7 6 \u5143\uFF0C\u53EF\u51CF\u514D","heal"]),t===8&&n.hp<100&&(wr(n)||n.cash>=3)&&e.push([wr(n)?"\u591C\u73ED\u7559\u996D \xB7 \u514D\u8D39\uFF0C\u5065\u5EB7 +25":"\u5403\u7897\u70ED\u997A\u5B50 \xB7 3 \u5143\uFF0C\u5065\u5EB7 +25","eat"]),s>=0&&!n.jobs.includes(s)&&n.job===null&&e.push([ni[s][3],"accept"]),!n.inside&&!n.used.includes(t)&&e.push(["\u5E2E\u5FD9\u626B\u96EA \xB7 +3 \u5143","help"],["\u987A\u8D70\u96F6\u94B1 \xB7 +15 \u5143 / \u89E6\u53D1\u8FFD\u6355","steal"]),e):(n.inside||e.push(["\u7B49\u5230 "+r.start+" \u65F6\u5F00\u95E8","wait"]),e)}function su(n,t,e){if(Fr(n)!==t||!fc(n,t).some(i=>i[1]===e))return"\u8BF7\u5728\u5730\u70B9\u65C1\u9009\u62E9\u53EF\u7528\u884C\u52A8";if(e==="report"||e==="alternate")return Ed(n,t,e==="alternate");if(e==="wait")return as(n,fn(n,tu[t]).start);if(e==="repair"){let i=Do(n)||n.role===2?0:Math.min(n.cash,12);return n.cash-=i,n.condition=100,"\u8F66\u4FEE\u597D\u4E86\uFF0C\u5B9E\u4ED8 "+i+" \u5143\u3002"}if(e==="heal"){let i=Math.min(n.cash,6);return n.cash-=i,n.kits=Math.max(1,n.kits),n.hp=100,"\u5065\u5EB7\u6062\u590D\uFF0C\u8865\u597D\u7EF7\u5E26\u3002\u5B9E\u4ED8 "+i+" \u5143\u3002"}if(e==="eat")return n.hp=Math.min(100,n.hp+25),wr(n)||(n.cash-=3),"\u5403\u597D\u4E86\uFF0C\u8EAB\u5B50\u6696\u548C\u4E86\u3002";if(e==="wrong")return n.rep--,"\u8BC1\u636E\u4E0D\u8DB3\u3002\u7BB1\u5E95\u7684\u788E\u5E03\u548C\u62A5\u5931\u65F6\u95F4\u90FD\u652F\u6301\u610F\u5916\uFF0C\u91CD\u65B0\u6838\u5BF9\u6848\u5377\u3002";if(e==="solve")return n.role===1&&!n.drive&&!(n.inside&&he(n.car,gt[t])<6)?"\u5148\u56DE\u5230\u9EC4\u8272\u51FA\u79DF\u8F66\u65C1\u4E0A\u8F66\u3002":n.heat?"\u5148\u5904\u7406\u8FFD\u6355\uFF0C\u518D\u7EE7\u7EED\u4EFB\u52A1\u3002":(n.step++,n.rep+=2,dn(n)?"\u4E0B\u4E00\u7AD9 \xB7 "+gt[dn(n)[0]].name:(n.cash+=n.role===1?30:24,["\u5931\u7269\u5DF2\u5F52\u8FD8\uFF0C\u9001\u8D27\u5458\u6D17\u6E05\u5ACC\u7591\u3002\u6848\u4EF6\u529E\u7ED3\u3002","\u591C\u73ED\u8DD1\u5B8C\u4E86\u3002\u8F66\u91CC\u8FD8\u7559\u7740\u997A\u5B50\u9999\u3002","\u6696\u6C14\u6062\u590D\uFF0C\u5BB6\u5C5E\u9662\u4EAE\u8D77\u4E86\u4E00\u76CF\u76CF\u706F\u3002"][n.role]));if(e==="accept")return n.job=ni.findIndex(i=>i[0]===t),"\u8BF7\u53BB"+gt[os(n)].name;if(e==="deliver"){let i=ni[n.job][4];return n.cash+=9,n.rep+=3,n.jobs.push(n.job),n.job=null,i}return n.used.push(t),e==="steal"?(n.cash+=15,n.rep-=5,Lr(n,1,"\u987A\u8D70\u96F6\u94B1"),"\u6709\u4EBA\u62A5\u4E86\u8B66\uFF0C\u5DE1\u8B66\u6B63\u5728\u8FFD\u4F60\uFF01"):(n.cash+=3,n.rep+=1,"\u95E8\u53E3\u7684\u96EA\u626B\u5E72\u51C0\u4E86\uFF0C\u8857\u574A\u8BB0\u4E0B\u4E86\u4F60\u7684\u4EBA\u60C5\u3002")}var Nr=233,eu=155*Nr,Cd=(n,t)=>(n+77)*Nr+t+77,Qh=n=>({x:Math.floor(n/Nr)-77,z:n%Nr-77}),Bm=[new Int8Array(eu),new Int8Array(eu)];function Os(n,t,e=!1){let i=!!n.drive,s=Bm[+i],r=Cd(rs(Math.round(n.x),-76,76),rs(Math.round(n.z),-76,154)),o=new Int32Array(eu).fill(-1),a=[r];if(o[r]=r,e)for(let d of[...n.people,...n.traffic]){if(d.hidden)continue;let x=(d.r||2.55)+(i?2.58:.68);for(let g=Math.max(-76,Math.ceil(d.x-x));g<=Math.min(76,d.x+x);g++)for(let p=Math.max(-76,Math.ceil(d.z-x));p<=Math.min(154,d.z+x);p++){let m=Cd(g,p);m!==r&&De(Je({x:g,z:p},i?2.58:.68),d)&&(o[m]=-2)}}let c=!i&&n.car?He(n.car):null,l=r,u=he(Qh(r),t);for(let d=0;d<a.length;d++){let x=a[d];if(u<=(i?1:0))break;for(let g of[1,-1,Nr,-Nr]){let p=x+g;if(o[p]!==-1)continue;let m=Qh(p),v=Je(m,i?2.58:.68);if(s[p]||(s[p]=Wo(m.x,m.z,i)&&!Xh(v)?1:-1),s[p]<0||c&&he(m,c)<4&&De(Je(m,.692),c))continue;o[p]=x,a.push(p);let M=he(m,t);M<u&&(l=p,u=M)}}let h=[],f=0;for(let d=l;d!==r;d=o[d])d-o[d]!==f&&h.unshift(Qh(d)),f=d-o[d];return h}function ru(n,t,e,i){for(;t.length&&he(t[0],n)<.39;)t.shift();let s=t[0],r=n.walk;if(t.backUp>0){t.backUp-=i;let c=Ur(n,t.rx,t.rz,i,!0);if(t.backUp<=0){let l=Os(n,e,!0);t.splice(0,t.length,...l.length&&he(l.at(-1),e)<3.65?l:Os(n,e))}return c}let o=Ur(n,s?s.x-n.x:0,s?s.z-n.z:0,i,!0);if(!s||o)return o;n.walk-r>.05&&t.wait===0&&(t.attempts=0);let a=t.wait||0;if(t.wait=n.drive?n.walk-r<.001?a+i:0:Math.max(0,a+(n.walk-r<i*2.8?i:-i)),t.wait>.38){let c=Os(n,e,!0);if(t.wait=0,t.attempts=(t.attempts||0)+1,c.length&&he(c.at(-1),e)<3.65&&t.splice(0,t.length,...c),n.drive&&t.attempts%3===2&&(t.rx=-Math.sin(n.angle),t.rz=-Math.cos(n.angle),t.backUp=.34),t.attempts>12)return t.length=0,"\u524D\u9762\u5835\u4F4F\u4E86\uFF0C\u632A\u5F00\u4E00\u70B9\u518D\u8BD5\u3002"}}function zs(n){function t(e,i,s){let r=(o,a)=>{let c=i?He({x:o,z:a},e.angle??0):Je({x:o,z:a});return Wo(o,a,i)&&!Xn(n,c,s)};if(!r(e.x,e.z))for(let o=.5;o<16;o+=.5)for(let a=0;a<24;a++){let c=e.x+o*Math.cos(a*Math.PI/12),l=e.z+o*Math.sin(a*Math.PI/12);if(r(c,l)){e.x=c,e.z=l;return}}}n.people||(Object.assign(n.car,Ad(n.car)),n.drive&&Object.assign(n,Ad(n))),jh(n),zh(n),Uh(n),Zh(n),qh(n),n.drive?(t(n,!0,n.car),Object.assign(n.car,{x:n.x,z:n.z,angle:n.angle})):(t(n.car,!0,n.car),t(n,!1)),n.contact=""}function Id(n,t){let e=n.duty,i=e?.fugitive;return!n.drive||!i||e.phase!=="chase"?Ur(n,0,0,t):he(n,i)<6.4?Ur(n,0,0,t,!0):((n.time>=e.nextRoute||!e.route?.length)&&(e.nextRoute=n.time+.55,e.route=Os(n,{x:Math.round(i.x),z:Math.round(i.z)},!0),e.route.length||(e.route=[{x:i.x,z:i.z}])),ru(n,e.route,i,t))}var Pd=["\u5DE5\u5382\u5BB6\u5C5E\u697C \xB7 \u5B89\u5BB6","\u5E2E\u5FD9\u4E0A\u8BFE \xB7 32 \u5143","\u8FDB\u8D27\u4E0E\u6446\u644A \xB7 28 \u5143","\u4E70\u8F66\u4E0E\u6362\u8F66","\u4E34\u6C5F\u4F4F\u5B85 \xB7 \u7F6E\u4E1A","\u7ED5\u65D7\u8BA1\u65F6 \xB7 \u6700\u9AD8 35 \u5143","\u5F00\u5E97 \xB7 \u67E5\u8D26","\u7801\u5934\u77ED\u5DE5 \xB7 20 \u5143"],km=[["\u8981\u662F\u80FD\u5750\u4E0A\u65E9\u73ED\u8F66\u53BB\u770B\u6C5F\u9762\u7ED3\u51B0\u5C31\u597D\u4E86\u3002","\u4ECA\u5929\u66FF\u6211\u7559\u4E86\u5EA7\uFF1F\u6211\u7ED9\u4F60\u5E26\u4E86\u4EFD\u70ED\u4E4E\u7684\u665A\u62A5\u3002","\u7B49\u6211\u9000\u4F11\uFF0C\u54B1\u4FE9\u628A\u6C5F\u8FB9\u6BCF\u4E2A\u5B63\u8282\u90FD\u62CD\u4E00\u904D\u3002"],["\u5BB6\u91CC\u6696\u6C14\u4E0D\u592A\u70ED\uFF0C\u591C\u91CC\u5F97\u62B1\u7740\u70ED\u6C34\u888B\u3002","\u4F60\u4E0A\u56DE\u9001\u6765\u7684\u90A3\u70B9\u5FC3\uFF0C\u6211\u8DDF\u540C\u4E8B\u5206\u7740\u5403\u4E86\u3002","\u4F60\u94FA\u5B50\u5FD9\u4E0D\u8FC7\u6765\u5C31\u62DB\u547C\u6211\uFF0C\u81EA\u5BB6\u4EBA\u522B\u5BA2\u6C14\u3002"],["\u98DF\u5802\u8FD9\u4E2A\u6708\u53C8\u6362\u4E86\u83DC\u8C31\uFF0C\u6CA1\u51E0\u4E2A\u4EBA\u5403\u5F97\u60EF\u3002","\u6211\u7ED9\u4F60\u7559\u4E86\u70B9\u9178\u83DC\uFF0C\u7096\u7C89\u6761\u522B\u5FD8\u4E86\u653E\u3002","\u4ECA\u5E74\u5E74\u591C\u996D\u7ED9\u4F60\u7559\u4E2A\u5EA7\u3002\u6765\u665A\u4E86\u4E5F\u7ED9\u4F60\u70ED\u7740\u3002"],["\u6211\u5C0F\u65F6\u5019\u662F\u5728\u6C5F\u9762\u4E0A\u5B66\u4F1A\u6ED1\u51B0\u7684\u3002","\u6539\u5929\u53BB\u6C5F\u8FB9\u770B\u706B\u8F66\uFF1F\u4E0A\u6865\u90A3\u4F1A\u513F\u6700\u6709\u610F\u601D\u3002","\u6211\u8FD8\u7559\u7740\u54B1\u5934\u4E00\u56DE\u89C1\u9762\u7684\u65E5\u5386\u9875\u5462\u3002"]];function Ld(n,{popup:t,stop:e,navigate:i,dialog:s,enterDoor:r,leaveDoor:o,message:a}){let c=n.block,l=(b,D,w,P)=>{e(),t(b,D,w),s.classList.add("living"),P&&s.classList.add(P)},u=()=>"\u7B2C "+(Ze(n)+1)+" \u5929\u3000"+Gn(n)+"\u3000\u3000 \u73B0\u91D1 "+n.cash+" \u5143",h=["\u8FD4\u56DE\u751F\u6D3B\u7C3F",x];function f(b,D=x){l("\u677E\u5317\u751F\u6D3B\u7C3F",b+`

`+u(),[["\u7EE7\u7EED",D],h])}function d(b,D,w,P,F){if(n.cash<D)return f("\u8FD8\u5DEE "+(D-n.cash)+" \u5143\u3002\u7801\u5934\u5168\u5929\u6709\u77ED\u5DE5\uFF0C\u6E05\u6668\u53EF\u4EE5\u53BB\u65E9\u5E02\u6446\u644A\u3002");l(b,w+`

\u4ED8 `+D+" \u5143\u540E\u5269 "+(n.cash-D)+" \u5143\u3002",[["\u786E\u8BA4\u4ED8\u6B3E",()=>P()?F():f("\u4EA4\u6613\u672A\u5B8C\u6210\uFF0C\u94B1\u8FD8\u5728\u4F60\u7684\u53E3\u888B\u91CC\u3002")],["\u518D\u60F3\u60F3",F]])}function x(){if(n.heat||["act","chase"].includes(n.duty?.phase))return a("\u5148\u5904\u7406\u773C\u524D\u7684\u8B66\u60C5\u3002");let b=gt[c.home].name+(c.owned.includes(c.home)?" \xB7 \u81EA\u6709":" \xB7 \u501F\u4F4F"),D=c.shop?"\u8D27\u6B3E "+c.shop.receipts+" \u5143\u5F85\u6536":"\u5F00\u95F4\u81EA\u5DF1\u7684\u5C0F\u94FA",w=[["\u6211\u7684\u5BB6",()=>p(c.home)],["\u901A\u8BAF\u5F55",U],...gt.slice(14).map((F,O)=>[F.name,()=>p(O+14)]),[n.drive?"\u6211\u7684\u5EA7\u9A7E \xB7 "+Qn(n):"\u627E\u8F66 \xB7 "+Qn(n),()=>n.drive?C():g({...n.car,name:Qn(n),frontX:n.car.x})],...c.race?[["\u9000\u51FA\u51B0\u573A\u8BA1\u65F6",()=>{delete c.race,x()}]]:[],...n.inside?[["\u51FA\u95E8",o]]:[]];l("\u677E\u5317\u751F\u6D3B\u7C3F",u(),w,"townbook");let P=[b,n.met.length+" \u4F4D\u8857\u574A \xB7 "+ac(n)+" \u4F4D\u597D\u53CB",...Pd];P[8]=D,[...s.querySelectorAll("div button")].slice(0,10).forEach((F,O)=>{let q=document.createElement("small");q.textContent=P[O],F.append(q)})}function g(b){n.inside&&o(),i(b)}function p(b){if(!Fe(n,b))return g({...gt[b],life:b});v(b)}function m(b){if(n.drive&&!Bs(n))return f("\u8F66\u95E8\u88AB\u6321\uFF0C\u632A\u8F66\u540E\u518D\u8BD5\u3002");if(_i(n)?.id===b)return r();g({...gt[b],life:b,enterHome:!0})}function v(b){if(!Fe(n,b))return a("\u5230\u4E86\u95E8\u53E3\u518D\u8BD5\u8BD5\u3002");let D=gt[b];if(Ds[b])return _(b);if(b===17)return C();if(b===20)return R();if(b===19)return A();if(b===15||b===16||b===21){let w=b===21||(b===15?fe(n)>=8&&fe(n)<17:fe(n)>=5&&fe(n)<11),P=c.shifts[b]===Ze(n),F=b===15?"\u987E\u8001\u5E08\u55D3\u5B50\u54D1\u4E86\uFF0C\u5E2E\u5979\u7ED9\u5B69\u5B50\u4EEC\u8BB2\u4E00\u9053\u5E94\u7528\u9898\u5427\u3002":b===16?"\u7530\u5A76\u6B63\u5FD9\u7740\u62DB\u547C\u4EBA\u3002\u65E9\u5E02\u8FDB\u8D27\u6BD4\u5E97\u5185\u8865\u8D27\u4FBF\u5B9C\u4E00\u534A\u3002":"\u6C5F\u9762\u5C01\u51BB\uFF0C\u97E9\u53D4\u8981\u6362\u4E00\u6279\u7801\u5934\u7684\u7F06\u7EF3\u3002\u6CBF\u6C5F\u5F80\u897F\u5C31\u662F\u51B0\u573A\u3002",O=[];!w&&!n.inside&&O.push(["\u7B49\u5230\u5F00\u95E8",()=>{as(n,b===15?8:5),v(b)}]),w&&!P&&O.push([{15:"\u4EE3\u4E00\u8282\u8BFE \xB7 32 \u5143",16:"\u5E2E\u5FD9\u7B97\u8D26 \xB7 28 \u5143",21:"\u63A5\u7801\u5934\u77ED\u5DE5 \xB7 20 \u5143"}[b],()=>M(b)]),b===16&&c.shop&&w&&O.push(["\u6279\u53D1\u8FDB\u8D27",()=>S(16)]),b===21&&!n.inside&&O.push(["\u53BB\u6C5F\u4E0A\u770B\u5927\u6865",()=>{if(n.drive&&!Bs(n))return a("\u8BF7\u5148\u4E0B\u8F66");g({x:48,z:141,frontX:48,name:"\u677E\u82B1\u6C5F \xB7 \u89C2\u6865",river:!0})}]),n.inside||O.push(["\u8FDB\u5C4B\u770B\u770B",()=>m(b)]),l(D.name,Pd[b-14]+`
`+F+`

`+(w?P?"\u4ECA\u5929\u7684\u5DE5\u94B1\u5DF2\u7ED3\uFF0C\u660E\u5929\u518D\u6765\u3002":u():b===15?"\u4E0A\u8BFE\u65F6\u95F4 08\u201317 \u65F6":"\u65E9\u5E02 05\u201311 \u65F6"),[...O,h])}}function M(b){let D=3+(Ze(n)*3+b)%7,[w,P]=b===15?["\u6BCF\u884C\u7AD9 "+D+" \u540D\u5B66\u751F\uFF0C\u6392\u4E86 4 \u884C\u3002\u4ECA\u5929\u4E24\u540D\u540C\u5B66\u8BF7\u5047\uFF0C\u6765\u4E86\u591A\u5C11\u4EBA\uFF1F",D*4-2]:b===16?["\u6BCF\u888B\u51BB\u68A8 3 \u5143\uFF0C\u5BA2\u4EBA\u4E70\u4E86 "+D+" \u888B\uFF0C\u7ED9\u4E86 50 \u5143\u3002\u627E\u591A\u5C11\u5143\uFF1F",50-D*3]:["\u6BCF\u6BB5\u7F06\u7EF3 "+D+" \u7C73\u3002\u8981\u6362 3 \u6BB5\uFF0C\u6BCF\u6BB5\u8FD8\u8981\u591A\u7559 1 \u7C73\u6253\u7ED3\u3002\u5171\u8981\u51E0\u7C73\uFF1F",(D+1)*3];l(gt[b].name,w,[...[-1,0,1].map((F,O)=>{let q=P+((O+D)%3-1)*2;return[q+[" \u4EBA"," \u5143"," \u7C73"][[15,16,21].indexOf(b)],()=>{if(q!==P)return f("\u518D\u7B97\u4E00\u904D\uFF0C\u522B\u7740\u6025\u3002",()=>M(b));let G=nd(n,b,!0);f(G?"\u5DE5\u94B1\u5230\u8D26 "+G+" \u5143\uFF0C\u4EBA\u7F18 \uFF0B1\u3002":"\u4ECA\u5929\u7684\u6D3B\u513F\u5DF2\u7ECF\u6536\u5DE5\u3002",()=>v(b))}]}),h])}function _(b){let D=gt[b].name,w=c.owned.includes(b),P=[];n.inside||P.push([c.home===b?"\u8FDB\u5BB6\u95E8":"\u770B\u623F",()=>m(b)]),!n.inside&&c.home===b&&Object.keys(c.garage).length&&P.push(["\u8F66\u5E93 \xB7 \u6362\u8F66",C]),w||P.push(["\u4E70\u4E0B\u8FD9\u5957\u623F \xB7 "+Ds[b]+" \u5143",()=>d(D,Ds[b],"\u4E70\u4E0B\u540E\u642C\u8FDB\u65B0\u5BB6\uFF0C\u53EF\u6362\u8F6F\u88C5\u3001\u62DB\u5F85\u670B\u53CB\u3002\u539F\u6709\u623F\u4EA7\u4FDD\u7559\u3002",()=>Qf(n,b),()=>_(b))]),c.home!==b&&(w||b===14)&&P.push(["\u642C\u56DE\u8FD9\u91CC",()=>{td(n,b),_(b)}]),Oe(n)&&(P.push(["\u7761\u5230\u660E\u65E9\u516D\u70B9 \xB7 \u56DE\u6EE1\u5065\u5EB7",()=>{let F=n.inside;n.inside=null,as(n,6),n.hp=100,delete F.guest,n.inside=F,f("\u7089\u706B\u8FD8\u6E29\u7740\u3002\u4ECA\u5929\u5C0F\u94FA\u7684\u70ED\u95E8\u8D27\u662F"+Cn[kh(n)]+"\u3002",()=>_(b))}]),w&&P.push(["\u5E03\u7F6E\u623F\u95F4 \xB7 "+ic[c.decor[b]||0],()=>l("\u6362\u4E00\u5957\u8F6F\u88C5","\u5899\u9762\u548C\u5730\u6BEF\u4E00\u8D77\u6362\uFF0C\u6BCF\u5957\u623F\u5206\u522B\u4FDD\u7559\u3002",[...ic.map((F,O)=>[F,()=>{ed(n,O),a("\u6362\u597D\u4E86 \xB7 "+F)}]),h])]),P.push(["\u9080\u597D\u53CB\u6765\u4E32\u95E8",U]),n.inside.guest!=null&&P.push(["\u4E0E"+Se({id:n.inside.guest})+"\u804A\u5929",()=>T(n.inside.guest)])),l(D+" \xB7 "+(w?"\u81EA\u6709\u4F4F\u623F":b===14?"\u5355\u4F4D\u501F\u4F4F":"\u5F85\u552E"),(b===14?"\u7A97\u53F0\u4E0A\u517B\u7740\u849C\u82D7\uFF0C\u51FA\u95E8\u5C31\u662F\u5C0F\u5B66\u548C\u65E9\u5E02\u3002":"\u5750\u5728\u6C99\u53D1\u4E0A\u4E5F\u80FD\u542C\u89C1\u706B\u8F66\u8FC7\u6865\u3002")+`
`+u()+`
`+(Oe(n)?"\u5728\u5BB6\u53EF\u8FC7\u591C\u3001\u62DB\u5F85\u597D\u53CB\u3002":"\u5F53\u524D\u4F4F\u5740 \xB7 "+gt[c.home].name),[...P,h])}function C(){let b=[];if(!n.inside)for(let[D,w]of Ni.entries()){if(D===c.car)continue;let P=D===0||c.garage[D]!=null,F=D===0?n.role===0?"\u8B66\u8F66":"\u51FA\u79DF\u8F66":w.name,O=()=>sc(n,D,!P)?(!n.drive&&Math.hypot(n.x-n.car.x,n.z-n.car.z)>4&&(Object.assign(n.car,{x:n.x,z:n.z<100?85:115,angle:Math.PI/2}),zs(n)),!0):!1,q=D===1?"\u6BCF\u6B21\u8FDB\u8D27\u591A\u88C5\u56DB\u4EF6":"\u8F66\u901F\u66F4\u5FEB";P?b.push(["\u6362\u56DE"+F+" \xB7 \u8F66\u51B5 "+c.garage[D],()=>{O()?a("\u5DF2\u6362\u8F66 \xB7 "+F):p(17)}]):Fe(n,17)&&b.push(["\u4E70"+F+" \xB7 "+w.price+" \u5143",()=>d(F,w.price,q+"\u3002\u5728\u8F66\u884C\u6216\u5BB6\u95E8\u53E3\u53EF\u5207\u6362\u5DF2\u8D2D\u8F66\u8F86\u3002",O,C)])}Fe(n,17)||b.push(["\u53BB\u6C7D\u8F66\u884C",()=>p(17)]),n.inside&&b.push(["\u51FA\u95E8\u9009\u8F66",o]),!n.drive&&!n.inside&&b.push(["\u627E\u8F66 \xB7 "+Qn(n),()=>g({...n.car,name:Qn(n),frontX:n.car.x})]),l("\u677E\u5317\u6C7D\u8F66\u884C",Qn(n)+"\u3000\u8F66\u51B5 "+n.condition+`
`+u()+`
\u67A3\u7EA2\u65C5\u884C\u8F66\u591A\u88C5 4 \u4EF6\u8D27\uFF0C\u677E\u84DD\u8F7F\u8F66\u901F\u5EA6\u66F4\u5FEB\u3002\u8F66\u8F86\u5404\u81EA\u4FDD\u7559\u8F66\u51B5\u3002`,[...b,h])}function S(b){let D=c.shop;l("\u6279\u53D1\u8FDB\u8D27",u()+`
\u6BCF\u6279 `+No(n)+" \u4EF6\u3000\u5355\u4EF7 "+(b===16?1:2)+" \u5143\u3000\u6BCF\u7C7B\u4E0A\u9650 "+D.level*24,[...Cn.map((w,P)=>[w+" \xB7 \u5E93\u5B58 "+D.stock[P],()=>sd(n,P)?S(b):f("\u73B0\u91D1\u4E0D\u8DB3\u6216\u8D27\u67B6\u653E\u4E0D\u4E0B\u8FD9\u4E00\u6279\u3002",()=>S(b))]),["\u56DE\u5E97\u91CC",()=>p(20)],h])}function R(){let b=c.shop;if(!b)return l("\u6EE8\u6C5F\u5C0F\u94FA \xB7 \u62DB\u79DF",`\u63A5\u624B\u4EF7 38 \u5143\uFF0C\u5E26\u4E09\u6837\u8D27\u5404\u56DB\u4EFD\u3002\u6BCF\u5929 6\u201322 \u65F6\u5E97\u5458\u770B\u5E97\uFF0C\u534A\u5C0F\u65F6\u6765\u4E00\u62E8\u987E\u5BA2\u3002\u4F60\u5B9A\u4E3B\u6253\u3001\u4EF7\u683C\uFF0C\u8865\u8D27\u3001\u7ED3\u8D26\u548C\u6269\u5E97\u3002
`+u(),[["\u63A5\u624B\u5C0F\u94FA \xB7 38 \u5143",()=>d("\u6EE8\u6C5F\u5C0F\u94FA",38,"\u4E70\u4E0B\u7ECF\u8425\u6743\u548C\u9996\u6279\u8D27\u3002\u65E9\u5E02\u53EF\u4EE5\u4F4E\u4EF7\u8865\u8D27\u3002",()=>id(n),R)],h]);let D=[];if(b.order){let{id:w,item:P}=b.order;D.push(["\u4EA4\u8D27\u7ED9"+Se({id:w})+" \xB7 "+Cn[P]+" \xD7 2",()=>{let F=Se({id:w});ad(n)&&f(F+`\u63A5\u8FC7\u7EB8\u5305\u3002
\u300C`+["\u51BB\u68A8\u7528\u51C9\u6C34\u7F13\uFF0C\u51B0\u58F3\u4E00\u6572\u5C31\u6389\u3002\u7ED9\u4F60\u4E5F\u7559\u4E00\u4E2A\u3002","\u6211\u5BB6\u90A3\u4E24\u4E2A\u5C0F\u7684\u653E\u5B66\u4E86\uFF0C\u6B63\u597D\u4E00\u4EBA\u4E00\u4E32\uFF01","\u5F80\u6000\u91CC\u4E00\u63E3\uFF0C\u8D70\u5230\u8F66\u7AD9\u8FD8\u80FD\u559D\u4E0A\u70ED\u4E4E\u7684\u3002"][P]+`\u300D
`+b.last+`
\u4EA4\u60C5 \uFF0B1\u3002\u56DE\u5E97\u94FA\u8D26\u672C\u6536\u6B3E\u3002`,R)}])}else ac(n)&&b.orderDay!==Ze(n)&&D.push(["\u8857\u574A\u7559\u8D27 \xB7 \u9009\u4E00\u4F4D\u719F\u5BA2",()=>l("\u67DC\u53F0\u4E0B\u7684\u7EB8\u5305","\u6BCF\u5929\u53EF\u4EA4\u4E00\u5355\u3002\u7559\u8D27\u65F6\u6263\u4E24\u4EF6\u5E93\u5B58\uFF0C\u9001\u5230\u67DC\u53F0\u4EA4\u8D27\u540E\u6536\u6B3E\u3002\u666E\u901A\u597D\u53CB\u4ED8 16 \u5143\uFF0C\u77E5\u5DF1\u4ED8 20 \u5143\u3002",[...n.met.filter(w=>ns(n,w).points>=5).map(w=>[Se({id:w})+" \xB7 "+Cn[Rr(w)]+" \xD7 2",()=>Vh(n,w)?R():f("\u8FD9\u4EFD\u8D27\u4E0D\u591F\u4E86\uFF0C\u8865\u8D27\u540E\u518D\u8BD5\u3002",R)]),["\u8FD4\u56DE\u5C0F\u94FA",R]])]);b.receipts&&D.push(["\u6536\u6B3E \xB7 "+b.receipts+" \u5143",()=>{od(n),R()}]),D.push(["\u5E97\u5185\u8865\u8D27",()=>S(20)],["\u53BB\u65E9\u5E02\u8FDB\u8D27 \xB7 \u534A\u4EF7",()=>p(16)],["\u5B9A\u4EF7 \xB7 \u6BCF\u4EF6 "+oc[b.price]+" \u5143",()=>l("\u8C03\u6574\u4EF7\u683C","\u8D8A\u4FBF\u5B9C\u8D70\u91CF\u8D8A\u5FEB\u3002\u597D\u53CB\u3001\u4E3B\u6253\u5546\u54C1\u548C\u5F53\u5929\u70ED\u9500\u54C1\u4F1A\u63D0\u9AD8\u6210\u4EA4\u673A\u4F1A\u3002",[...oc.map((w,P)=>["\u6BCF\u4EF6 "+w+" \u5143",()=>{b.price=P,R()}]),h])],["\u6362\u62DB\u724C \xB7 "+Cn[b.brand],()=>l("\u4E3B\u6253\u5546\u54C1","\u4E3B\u6253\u54C1\u4F1A\u5F71\u54CD\u5BA2\u6D41\u548C\u95E8\u53E3\u62DB\u724C\u3002",[...Oo.map((w,P)=>[w,()=>{b.brand=P,R()}]),h])]),b.level===1&&D.push(["\u6269\u5E97 \xB7 55 \u5143",()=>d("\u6269\u5927\u5E97\u9762",55,"\u5E93\u5B58\u4E0A\u9650\u7FFB\u500D\uFF0C\u6BCF\u6B21\u591A\u5356\u4E00\u4EF6\u3002",()=>rd(n),R)]),n.inside||D.push(["\u770B\u5E97\u4E24\u5C0F\u65F6",()=>{let w=(fe(n)+2)%24;as(n,w),R()}]),l(Oo[b.brand]+"\u3000\xB7\u3000"+(b.level===1?"\u5C0F\u5E97":"\u5927\u5E97"),u()+`
\u4ECA\u65E5\u70ED\u9500 \xB7 `+Cn[kh(n)]+`\u3000\u8425\u4E1A 06\u201322 \u65F6
`+Cn.map((w,P)=>w+" "+b.stock[P]).join("\u3000")+`
\u9500\u552E `+b.sales+" \u4EF6 \xB7 \u8425\u4E1A\u989D "+b.total+" \u5143 \xB7 \u8FDB\u8D27 "+b.cost+` \u5143
`+(b.last?"\u6700\u8FD1\u552E\u51FA "+b.last:"\u8FD8\u6CA1\u6709\u6210\u4EA4\uFF0C\u8BD5\u8BD5\u964D\u4F4E\u4EF7\u683C\u3002"),[...D,h])}function U(){l("\u8857\u574A\u901A\u8BAF\u5F55",n.met.length?"\u6BCF\u5929\u53EF\u6253\u4E00\u6B21\u7535\u8BDD\uFF0C\u9001\u4E00\u4EFD\u5C0F\u793C\u7269\u3002\u719F\u4EBA\u4F1A\u900F\u9732\u53E3\u5473\uFF0C5 \u70B9\u6210\u4E3A\u597D\u53CB\u80FD\u767B\u95E8\uFF0C9 \u70B9\u6210\u4E3A\u77E5\u5DF1\u3002":"\u8D70\u5230\u8857\u574A\u8EAB\u8FB9\u6309 Q \u6253\u62DB\u547C\uFF0C\u8BB0\u4E0B\u7B2C\u4E00\u4F4D\u670B\u53CB\u3002",[...n.met.map(b=>[Se({id:b})+"\u3000"+is({id:b})[0]+"\u3000"+Bh(ns(n,b).points)+" "+ns(n,b).points,()=>T(b)]),h])}function T(b){let D=ns(n,b),w=Se({id:b}),P=Ze(n),F=es({id:b},n),O=[];D.call!==P&&O.push(["\u6253\u4E2A\u7535\u8BDD",()=>{rc(n,b,"call"),T(b)}]),D.gift!==P&&O.push(["\u634E\u4E00\u4EFD\u793C\u7269 \xB7 4 \u5143",()=>l("\u7ED9"+w+"\u634E\u70B9\u4EC0\u4E48\uFF1F","\u559C\u6B22\u7684\u4E1C\u897F\u80FD\u591A\u52A0\u4E00\u70B9\u4EA4\u60C5\u3002",[...Ar.map((ct,zt)=>[ct,()=>rc(n,b,"gift",zt)?T(b):f("\u8FD8\u5DEE\u70B9\u94B1\uFF0C\u4E0B\u56DE\u518D\u9001\u5427\u3002",()=>T(b))]),h])]),D.points>=5&&Oe(n)&&c.visitDay!==P&&O.push(["\u8BF7\u5230\u5BB6\u91CC\u5403\u996D",()=>{rc(n,b,"invite")&&a(w+" \u6765\u4E32\u95E8\u4E86\uFF0C\u8D70\u8FD1\u804A\u804A\u5427\u3002")}]);let q=c.shop,G=Rr(b);q&&D.points>=5&&!q.order&&q.orderDay!==P&&q.stock[G]>=2&&O.push(["\u7ED9\u6211\u7559\u4E24\u4EFD"+Cn[G]+" \xB7 \u53BB\u5E97\u91CC\u4EA4\u8D27",()=>{Vh(n,b)&&p(20)}]);let it=(D.gift===P?D.present===G?"\u8FD8\u8BB0\u5F97\u6211\u7231\u5403"+Ar[G]+"\uFF0C\u771F\u6709\u5FC3\uFF01":"\u793C\u7269\u6211\u6536\u5230\u4E86\uFF0C\u4E0B\u6B21\u522B\u7834\u8D39\u4E86\u3002":q?.order?.id===b?"\u90A3\u4E24\u4EFD"+Cn[G]+"\u53EF\u5F97\u5E2E\u6211\u7559\u597D\u3002":"")||km[b%4][D.points>=9?2:D.points>=5?1:0];l(w+" \xB7 "+Bh(D.points)+" "+D.points,"\u300C"+it+`\u300D
`+(n.inside?.guest===b?"\u6B63\u5728\u4F60\u5BB6\u505A\u5BA2":F.verb+" \xB7 "+Ot[F.key].name)+`
`+(D.points>=3?"\u559C\u6B22"+Ar[Rr(b)]+"\u3002":"")+(D.points>=9?"\u77E5\u5DF1\u793C\u5DF2\u6536\u5230\uFF0C\u7EF7\u5E26 \uFF0B1\uFF0C\u4EBA\u7F18 \uFF0B2\u3002":D.points>=5?"\u6BCF\u5929\u5728\u5BB6\u53EF\u4EE5\u62DB\u5F85\u4E00\u4F4D\u597D\u53CB\uFF0C\u597D\u53CB\u4E5F\u4F1A\u5E2E\u5FD9\u62DB\u63FD\u751F\u610F\u3002":"\u4EA4\u60C5\u6EE1 5 \u70B9\u53EF\u4EE5\u9080\u5230\u5BB6\u91CC\u3002"),[...O,["\u901A\u8BAF\u5F55",U],h])}function A(){if(n.inside)return f("\u5148\u51FA\u95E8\uFF0C\u5230\u6C5F\u9762\u4E0A\u8BD5\u8BD5\u3002");l("\u677E\u82B1\u6C5F \xB7 \u51B0\u4E0A\u7ED5\u65D7",`\u4F9D\u6B21\u6ED1\u8FC7\u4E03\u9762\u51B0\u65D7\u3002\u7A7F\u8FC7\u7B2C\u4E00\u9762\u5F00\u59CB\u8BA1\u65F6\uFF0C14 \u79D2\u5185\u5956 35 \u5143\uFF0C\u5B8C\u8D5B\u5956 24 \u5143\uFF0C\u6BCF\u5929\u9886\u4E00\u6B21\u3002\u7528\u6447\u6746\u3001\u65B9\u5411\u952E\u6216\u70B9\u4E0A\u65B9\u63D0\u793A\u9010\u65D7\u6ED1\u884C\u3002
\u4E2A\u4EBA\u7EAA\u5F55\u3000`+(c.best?c.best+" \u79D2":"\u6682\u65E0"),[["\u7A7F\u51B0\u978B \xB7 \u53BB\u8D77\u70B9",()=>{if(n.drive&&!Bs(n))return a("\u9760\u8FB9\u4E0B\u8F66\u518D\u8BD5\u8BD5");cd(n)&&g({...Wn[0],gate:!0})}],h])}return{hub:x,go:p,visit:v,contacts:U,friend:T,garage:C,front:m}}var dc=[["\u677E\u5317\u5F69\u8D1F","saturate(1.25) contrast(1.08) sepia(.17)"],["\u94F6\u76D0\u9ED1\u767D","grayscale(1) contrast(1.24)"],["\u51AC\u65E5\u84DD\u8C03","saturate(.76) contrast(1.14) hue-rotate(12deg)"]];function Dd(n){let t=i=>Math.hypot(i.x-n.x,i.z-n.z),e=gt.reduce((i,s)=>t(i)<t(s)?i:s);return t(e)<10?gt.indexOf(e):-1}function Vm(n){let t=Dd(n);if(!Mn(n)||t<0)return"\u8D70\u5230\u5730\u6807 10 \u7C73\u5185\uFF0C\u53EF\u4E3A\u300A\u677E\u5317\u665A\u62A5\u300B\u6295\u7A3F\u3002";let e=n.night.roll??={},i=Er(n)>.5?1:2,s=e[t]||0,r=gt[t].name+(i===1?" \xB7 \u767D\u663C":" \xB7 \u591C\u8272");if(s&i)return r+" \u5DF2\u520A\u767B\uFF0C\u6362\u4E2A\u65F6\u6BB5\u8BD5\u8BD5\u3002";e[t]=s|i;let o=s?9:3;return n.cash+=o,s&&n.rep++,r+(s?" \u51D1\u9F50\u65E5\u591C\u5BF9\u7167\uFF0C\u4EBA\u7F18 \uFF0B1":" \u5DF2\u520A\u767B")+"\uFF0C\u7A3F\u8D39 "+o+" \u5143\u3002"}function Ud(n,t,{popup:e,dialog:i,stop:s,persist:r}){s();let o=document.createElement("canvas"),a=t.height>t.width,c=Math.min(1,1720/Math.max(t.width,t.height));o.width=Math.round(t.width*c),o.height=Math.round(t.height*c),o.getContext("2d").drawImage(t,0,0,o.width,o.height);let l=gt[Dd(n)]?.name||"\u677E\u5317\u8857\u5934",u="1996\u3000/\u3000\u814A\u6708\u3000"+Gn(n);function h(f,d){let x=Object.values(n.night.roll||{}),g=x.length+" / "+gt.length+" \u4E2A\u5730\u6807\u3000\xB7\u3000"+x.filter(R=>R===3).length+" \u7EC4\u65E5\u591C\u5BF9\u7167";e("\u677E\u5317\u7167\u76F8\u9986",d||g,[["\u5207\u6362\u80F6\u5377\u3000\xB7\u3000"+dc[f][0],()=>h((f+1)%dc.length)],["\u6295\u7A3F\u665A\u62A5",()=>{let R=Vm(n);r(),h(f,R)}],["\u51B2\u5370\u4FDD\u5B58",()=>{let R=document.createElement("a");R.download="\u677E\u5317\u5F80\u4E8B-"+l+"-"+dc[f][0]+".jpg",R.href=p.toDataURL("image/jpeg",.94),R.click(),h(f)}]]),i.classList.add("album","photography");let p=document.createElement("canvas");i.querySelector("h2").after(p);let m=p.getContext("2d"),v=o.width,M=o.height,_=Math.round(v*.025),C=Math.round(v*(a?.12:.08));p.width=v+_*2,p.height=M+_+C,m.fillStyle="#f9ecd1",m.fillRect(0,0,p.width,p.height),m.save(),m.filter=dc[f][1],m.drawImage(o,_,_),m.restore();let S=m.createRadialGradient(p.width/2,M/2,0,p.width/2,M/2,Math.hypot(v,M)*.51);S.addColorStop(.5,"#100b2000"),S.addColorStop(1,f===2?"#0e2c56a6":"#190b1a91"),m.fillStyle=S,m.fillRect(_,_,v,M),m.fillStyle="#722e25",m.font="bold "+Math.floor(C*.42)+"px serif",m.fillText(l,_,_+M+C*.64),m.fillStyle="#574942",m.textAlign="right",m.font=Math.floor(C*.32)+"px monospace",m.fillText(u,_+v,_+M+C*.63)}h(0)}var Or;function yi(n,t=!1){if(!window.AudioContext)return;Or??=new AudioContext,Or.resume().catch(()=>{});function e(s,r,o,a,c="sine"){let l=Or.createOscillator(),u=Or.createGain();l.frequency.value=s,l.type=c,u.gain.setValueAtTime(1e-5,r),u.gain.exponentialRampToValueAtTime(a,r+.014),u.gain.exponentialRampToValueAtTime(1e-5,r+o),l.connect(u).connect(Or.destination),l.start(r),l.stop(r+o+.02)}let i=Or.currentTime+.02;n.forEach((s,r)=>{let o=i+r*(t?.34:.244),a=[392,440,493.88,587.33,659.26][s];e(a,o,1.15,.08),e(a*2.005,o,.48,.016),t&&(e([196,146.83,164.81,130.81][Math.floor(r/2)%4]*(r%2?1.5:1),o,.84,.046,"triangle"),e(a*.5,o+.045,.68,.024))})}function Xo(n,t,e,i,s=!0){let[r,o,a,c]=ec(n),l=n.night.tune.length?n.night.tune:[0,2,3,2,1,0,1,0],u=()=>yi([...l,...l.map((D,w)=>w<5?D:[2,1,0][w-5])],!0),h=n.night.show===1;e(r,o+`
`+a,[["\u4FDD\u5B58\u660E\u4FE1\u7247",()=>{let D=document.createElement("a");D.href=f.toDataURL("image/png"),D.download="\u677E\u5317\u5F80\u4E8B-"+r+".png",D.click(),Xo(n,t,e,i,!1)}],["\u8FD4\u56DE\u78C1\u5E26\u76D2",i]]),t.classList.add("album","postcard");let f=document.createElement("canvas");f.width=1080,f.height=750,f.setAttribute("aria-label","\u96EA\u591C\u660E\u4FE1\u7247\uFF0C\u70B9\u5929\u7A7A\u653E\u70DF\u82B1"),t.querySelector("h2").after(f);let d=f.getContext("2d"),x=(D,w,P,F,O)=>{d.fillStyle=O,d.fillRect(D,w,P,F)},g=(D,w,P,F)=>{d.fillStyle=F,d.beginPath(),d.arc(D,w,P,0,Math.PI*2),d.fill()},p=(D,w,P,F,O)=>{d.fillStyle=O,d.textAlign="center",d.font="bold "+F+'px "Noto Serif CJK SC",serif',d.fillText(D,w,P,960)},m=d.createLinearGradient(0,0,0,570);["#0f1c37","#314369","#cf7963"].forEach((D,w)=>m.addColorStop(w/2,D)),x(0,0,1080,750,m);let v=D=>Math.abs(Math.sin(D*875.438)%1);g(835,105,52,"#ffdfa41d"),g(835,105,41,"#ffe7bd");for(let D=0;D<218;D++)g(v(D)*1080,v(D*8)*386,D%3+1,"#e6f5ff80");for(let D=0;D<23;D++){let w=D*51-24,P=340+v(D+8)*105;x(w,P,54,206,"#36334a"),x(w,P,54,4,"#c5ccdc");for(let F=0;F<4;F++)for(let O=0;O<2;O++)v(D*11+F*4+O)>.4&&x(w+10+O*19,P+15+F*24,9,12,"#ffd79c");if(D%7===2){x(w,243,19,P-243,"#4e3846");for(let F=0;F<3;F++)x(w,247+F*25,19,10,"#b07261");for(let F=0;F<18;F++)g(w+10+F*6,235-F*3,9+F,"#e1ccda0c")}}x(0,504,1080,246,"#acb9d3"),x(0,540,1080,210,"#dae1e9"),x(289,339,502,172,"#992f25");for(let D=0;D<9;D++)x(310+D*54,400,28,93,D%2?"#ffb752":"#c87d43");for(let D=0;D<6;D++){let w=295+D*93;x(w,398,25,111,"#ffebc3"),x(w-6,392,37,14,"#ffd690")}x(277,328,526,13,"#ffedda"),x(267,503,546,13,"#ae6751"),x(245,516,590,16,"#f1ddd1"),p("\u677E \u5317 \u5DE5 \u4EBA \u6587 \u5316 \u5BAB",540,384,38,"#ffedb3"),p("\u2605",540,329,65,"#ffdc78");for(let D of[0,1]){let w=D?952:108;x(w,254,8,313,"#1d2939"),x(w-27,250,62,7,"#192137"),g(w+4,284,32,"#e04129"),x(w-7,313,22,8,"#ffd36c"),x(w,321,7,31,"#be412c");for(let P=0;P<8;P++)g(w+(D?-1:1)*P*48,232+Math.sin(P*.425)*50,6,"#ffda87")}let M=Ye(n).length+(Ye(n).length===5?1:0);for(let D=0;D<M;D++){let w=540+(D-(M-1)*.5)*72,P=538+6*(D%2);if(x(w-15,P+25,12,32,"#28263c"),x(w+5,P+25,12,32,"#28263c"),x(w-24,P-27,50,62,["#315053","#a94726","#443451","#34456b","#834455","#a68043"][D]),x(w-19,P-54,39,31,"#e9ad85"),x(w-22,P-66,45,18,"#262b39"),!h)x(w-23,P-51,46,29,"#332638");else for(let F of[-1,1])g(w+F*8,P-41,2.6,"#202435");x(w-25,P-26,52,9,"#e9ac56")}x(0,620,1080,130,"#fff1d2"),p("\u4E00\u4E5D\u4E5D\u516D    /    "+r,540,677,39,"#9a392e"),p(c,540,720,24,"#363243"),d.lineWidth=8,d.strokeStyle="#ffecc3",d.strokeRect(8,8,1064,734);let _=document.createElement("canvas");_.width=f.width,_.height=f.height,_.getContext("2d").drawImage(f,0,0);let C=performance.now(),S=[],R=matchMedia("(prefers-reduced-motion: reduce)").matches,U=0;function T(D,w,P,F){S.push({x:D,y:w,start:P,color:["#f98760","#ffe596","#91fffa","#ffaece"][F%4]}),S.length>12&&S.shift()}T(270,137,C-530,1),T(686,184,C-300,2),T(460,120,C+240,0);function A(D){if(!(!f.isConnected||!t.open)){d.drawImage(_,0,0),!R&&D-U>1150&&(U=D,T(145+Math.random()*775,85+Math.random()*144,D,Math.floor(D/357))),d.lineCap="round";for(let w of S){let P=R?.6:(D-w.start)/1400;if(!(P<0||P>1)){d.globalAlpha=1-P*P,d.strokeStyle=w.color;for(let F=0;F<56;F++){let O=F*2.4,q=105+40*Math.cos(F*1.3),G=X=>[w.x+Math.sin(O)*q*Math.sqrt(X),w.y+Math.cos(O)*q*Math.sqrt(X)+72*X*X];d.beginPath(),d.lineWidth=3.4,d.moveTo(...G(Math.max(.001,P-.14))),d.lineTo(...G(P)),d.stroke(),g(...G(P),2.8,"#fff8e0")}}}if(d.globalAlpha=1,!R)for(let w=1;w<70;w++)g((v(w)*1050+D*.011)%1080,(v(w+11)*600+D*.05)%600,2+w%3,"#ffffffe0");R||requestAnimationFrame(A)}}f.onclick=D=>{let w=f.getBoundingClientRect(),P=(D.clientX-w.left)*1080/w.width;T(P,Math.min(375,(D.clientY-w.top)*750/w.height),performance.now(),S.length),yi([Math.min(4,Math.floor(P/216))]),R&&A(performance.now())};let b=document.createElement("button");b.className="replay",b.textContent="\u266A\u3000\u91CD\u542C\u8FD4\u573A\u66F2\u3000\xB7\u3000\u70B9\u5929\u7A7A\u653E\u70DF\u82B1",b.onclick=u,f.after(b),s&&u(),A(C)}var Hm={tape:'<rect x="5" y="14" width="54" height="37" rx="4"/><path d="M13 51l4-9h30l4 9M21 28h22"/><circle cx="19" cy="28" r="6"/><circle cx="45" cy="28" r="6"/>',star:'<path d="M32 4l8 18 20 2-15 14 4 20-17-10-17 10 4-20L4 24l20-2Z"/><circle cx="32" cy="32" r="4"/>',bowl:'<path d="M5 30h54Q55 51 32 51T5 30ZM21 55h22M18 20c8-8-6-9 2-15M31 22c9-9-7-8 1-19M44 20c8-8-6-9 2-15M10 37h44"/>',paper:'<path d="M6 13h44v37q0 6 6 6H11q-5 0-5-6zM50 21h8v29q0 6-4 6M14 22h26M14 29h12v13H14zM33 30h9m-9 6h9m-9 6h9M14 48h28"/>',ticket:'<path d="M5 14h54v12a6 6 0 0 0 0 12v12H5V38a6 6 0 0 0 0-12zM42 14v5m0 7v4m0 5v4m0 6v5M14 25h18m-18 8h11m-11 7h18"/>'},Gm=n=>'<svg aria-hidden="true" viewBox="0 0 64 64">'+Hm[n.icon]+"</svg>",Wm=[{song:"\u503C\u73ED\u7C3F\u91CC\u8BB0\u8FC7\u8FD9\u901A\u65E0\u58F0\u7535\u8BDD\u3002",lamp:"\u5DE1\u591C\u65F6\u4F60\u89C1\u8FC7\u603B\u7AD9\u7684\u957F\u961F\u3002",table:"\u4F60\u60F3\u8D77\u4E00\u5F20\u8001\u51FA\u8B66\u5355\uFF0C\u9001\u533B\u4EBA\u6CA1\u7559\u59D3\u540D\u3002",print:"\u9648\u6240\u957F\u4E00\u76F4\u7559\u7740\u5F53\u5E74\u7684\u5931\u7269\u7C3F\u3002",train:"\u94A5\u5319\u4E0A\u7684\u7F16\u53F7\u548C\u706B\u8F66\u7AD9\u5BC4\u5B58\u7BB1\u4E00\u81F4\u3002"},{song:"\u4F60\u7684\u51FA\u79DF\u8F66\u4E0A\u4E5F\u6709\u4E00\u53F0\u53CC\u5361\u5F55\u97F3\u673A\u3002",lamp:"\u4F60\u5E38\u5728\u4FEE\u8F66\u94FA\u6253\u70CA\u540E\u624D\u6536\u8F66\u3002",table:"\u4F60\u9001\u8FC7\u90A3\u4F4D\u6CA1\u8D76\u4E0A\u996D\u7684\u5BA2\u4EBA\uFF0C\u5979\u4ED8\u5B8C\u94B1\u5C31\u5F80\u6025\u8BCA\u8DD1\u3002",print:"\u540E\u5EA7\u7684\u65E7\u62A5\u7EB8\u4E0A\uFF0C\u80FD\u770B\u89C1\u90A3\u53EA\u624B\u7684\u8896\u53E3\u3002",train:"\u80E1\u59D0\u5F00\u8FC7\u90A3\u5E74\u6700\u540E\u4E00\u73ED\u8F66\u3002"},{song:"\u8F74\u8FD8\u8F6C\u5F97\u52A8\uFF0C\u65AD\u6389\u7684\u53EA\u6709\u5F55\u97F3\u3002",lamp:"\u770B\u63A5\u5934\u5C31\u77E5\u9053\uFF0C\u62E8\u4E00\u6B21\u5F00\u5173\uFF0C\u5DE6\u53F3\u4E5F\u4F1A\u8DDF\u7740\u53D8\u3002",table:"\u4F60\u89C1\u8FC7\u90A3\u79CD\u5341\u5B57\uFF0C\u5C31\u523B\u5728\u5382\u91CC\u7684\u6025\u6551\u7BB1\u4E0A\u3002",print:"\u90A3\u53EA\u624B\u6CA1\u6709\u8327\u3002\u5979\u6CA1\u4E0A\u8FC7\u8F66\u5E8A\u3002",train:"\u56DB\u4E2A\u94DC\u8F6E\u90FD\u78E8\u51FA\u4E86\u5370\uFF0C\u524D\u4E24\u4F4D\u78E8\u5F97\u4E00\u6837\u6DF1\u3002"}],pc=["1","2","3","5","6"];function Nd(n,{popup:t,stop:e,navigate:i,dialog:s,persist:r,shoot:o}){let a=n.night;function c(p,m,v,M=""){return e(),t(p,m,v),s.classList.add("album"),M&&s.classList.add(M),[...s.querySelectorAll("div button")]}let l=["\u8FD4\u56DE\u78C1\u5E26\u76D2",()=>f()];function u(){return Mn(n)?!1:(c("\u7A0D\u540E\u518D\u542C",n.inside?"\u5148\u56DE\u5230\u8857\u4E0A\uFF0C\u518D\u53BB\u627E\u6545\u4E8B\u91CC\u7684\u4EBA\u3002":"\u5148\u5904\u7406\u773C\u524D\u7684\u8B66\u60C5\uFF0C\u78C1\u5E26\u4F1A\u66FF\u4F60\u7559\u7740\u3002",[l]),!0)}function h(p){if(!u()){if(a.focus=p,Hn(n,p))return d(p);i({...gt[An(n,p)],nightId:p})}}function f(){let p=Ye(n).length,m=c("\u6700\u540E\u4E00\u76D8\u78C1\u5E26","\u677E \u5317 \u591C \u8BDD\u3000 /\u3000\u73CD\u85CF "+p+" \xB7 5",[...kn.map(v=>[v.name,()=>d(v.id)]),[p>=3?"\u5DE5\u4EBA\u6587\u5316\u5BAB\u3000\xB7\u3000"+(a.show!=null?"\u518D\u6F14\u4E00\u573A":"\u89E3\u9501\u8FD4\u573A"):"\u96C6\u9F50\u4E09\u4EF6\u7EAA\u5FF5\u7269\u3000\xB7\u3000\u89E3\u9501\u8FD4\u573A",()=>d("show")],...o?[["\u8857\u5934\u76F8\u673A\u3000\xB7\u3000\u51B2\u5370\u4E0E\u6295\u7A3F",o]]:[],...a.tune.length?[["\u968F\u8EAB\u542C\u3000\xB7\u3000\u5373\u5174\u5F55\u97F3",()=>g(vi.song,!0)]]:[],...a.show!=null?[["\u6211\u7684\u96EA\u591C\u660E\u4FE1\u7247",()=>Xo(n,s,t,f)]]:[],...a.focus?[["\u53D6\u6D88\u5E26\u8DEF\uFF0C\u4FDD\u7559\u6240\u6709\u8FDB\u5EA6",()=>{a.focus=null}]]:[]],"album-home");kn.forEach((v,M)=>{let _=m[M],C=Vn(n,v.id),S=v.ends[C?.end],R=S?"\u5DF2\u6536\u5F55":a.focus===v.id?"\u5E26\u8DEF\u4E2D":C?"\u5F85\u7EED":"\u672A\u542C";_.innerHTML=Gm(v)+"<span>"+v.name+"<em></em></span><small>"+R+"</small>",_.querySelector("em").textContent=S?S[1]+"\u3000\xB7\u3000"+gt[An(n,v.id)].name:C?gt[An(n,v.id)].name+"\u3000\xB7\u3000"+v.paths[C.path][0]:v.pitch,S&&_.classList.add("recorded")}),m[kn.length].disabled=p<3}function d(p){if(p==="show")return x();let m=vi[p],v=Vn(n,p),M=m.ends[v?.end],_=gt[An(n,p)].name,C=Hn(n,p),S=["\u53BB"+_+"\u3000\u2197",()=>h(p)],R=_+"\u3000\xB7\u3000"+m.voice+`

`+m.intro;if(M){C&&a.focus===p&&(a.focus=null);let b=v.paid===Math.floor(n.minutes/1440),D=Fh(n,p),w=[];C||w.push(S),D&&C&&w.push([b?"\u4ECA\u5929\u5DF2\u7ED3\u8D26":"\u6536\u644A\u7ED3\u8D26\u3000\uFF0B"+D+" \u5143",()=>{Yf(n,p),d(p)}]),C&&(p==="song"||p==="train"&&v.end===2)&&w.push(["\u70B9\u64AD\u3000\xB7\u3000\u6700\u540E\u4E00\u76D8\u78C1\u5E26",()=>{yi(a.tune,!0),d(p)}]),p==="song"&&w.push(["\u6362\u4E00\u6BB5\u81EA\u5DF1\u7684\u65CB\u5F8B",()=>g(m,!0)]);let P=c(M[1],m.name+"\u3000 /\u3000"+M[0]+`

`+M[2]+`

`+M[3],[...w,l]);D&&C&&b&&(P[0].disabled=!0);return}if(!C)return c(m.name,v?m.paths[v.path][0]+`

`+m.pitch+`
\u7EBF\u7D22\u5728`+_+"\uFF0C\u968F\u65F6\u53EF\u4EE5\u56DE\u6765\u7EE7\u7EED\u3002":m.pitch+`

`+_+"\u95E8\u53E3\u3000\xB7\u3000"+m.voice,[S,l]);if(!v)return c(m.name,R+`

`+Wm[n.role][m.id],[...m.paths.map(([b],D)=>[b,()=>{Gf(n,p,D)&&h(p)}]),l]);let U=m.paths[v.path][2];if(!v.solved)return c(_,U,[[{tape:"\u63A5\u4E0A\u65AD\u6389\u7684\u66F2\u5B50",grid:"\u8BD5\u63A5\u65E7\u706F\u677F",dial:"\u8BD5\u5F00\u56DB\u4F4D\u5BC6\u7801\u9501"}[m.task],()=>g(m)],l]);let T=m.extra&&!tc(n,m)&&yn(n,m.extra[0])==null?`

\u8FD8\u6709\u4E00\u79CD\u53EF\u80FD\uFF0C\u9700\u8981\u300C`+m.extra[2]+"\u300D\u3002\u53EF\u4EE5\u5148\u7559\u7740\u3002":"",A={tape:"\u8F6C\u8F74\u6C99\u6C99\u5730\u8F6C\u4E86\u8D77\u6765\u3002\u73B0\u5728\uFF0C\u8C01\u6765\u542C\u8FD9\u9996\u6B4C\uFF1F",grid:"\u706F\u4E1D\u4EAE\u4E86\uFF0C\u4E94\u4E2A\u540D\u5B57\u5728\u96EA\u4E0A\u6295\u51FA\u7EC6\u957F\u7684\u5F71\u5B50\u3002",dial:"\u7BB1\u5B50\u91CC\u662F\u4E00\u53E0\u5BC4\u4E0D\u51FA\u53BB\u7684\u8F66\u7968\u3002\u6700\u4E0A\u5934\u7684\u4E00\u5F20\uFF0C\u65E5\u671F\u662F\u4ECA\u5929\u3002"}[m.task]||U;c(m.name,A+T+`

\u9009\u5B9A\u540E\u5C06\u5199\u8FDB\u8FD9\u4F4D\u89D2\u8272\u7684\u7ED3\u5C40\u3002`,[...m.ends.filter((b,D)=>D!==2||tc(n,m)).map((b,D)=>[b[0]+"\u3000\u2197",()=>{c(b[1],b[3]+`
\u6536\u5165 \uFF0B`+b[4]+" \u5143\u3000\u4EBA\u7F18 \uFF0B"+b[5],[["\u5C31\u8FD9\u4E48\u529E",()=>{if(!qf(n,p,D))return f();yi([0,2,3,4]),c(b[1],b[2]+`

`+b[3],[...Ye(n).length>=3?[["\u53BB\u6587\u5316\u5BAB\u8FD4\u573A",()=>h("show")]]:[],["\u770B\u770B\u8857\u4E0A\u7684\u53D8\u5316",()=>h(p)],l])}],["\u518D\u60F3\u60F3",()=>d(p)],l])}]),l])}function x(){if(Ye(n).length<3)return f();if(!Hn(n,"show"))return c("\u591C\u73ED\u8FD4\u573A",`\u8001\u5468\u628A\u4E09\u89D2\u67B6\u6446\u5728\u6587\u5316\u5BAB\u95E8\u53E3\u3002\u4E09\u4EF6\u7EAA\u5FF5\u7269\uFF0C\u5C31\u662F\u4E00\u5F20\u5165\u573A\u5238\u3002

`+Ye(n).map(m=>m.ends[yn(n,m.id)][1]).join("\u3000\xB7\u3000"),[["\u53BB\u5DE5\u4EBA\u6587\u5316\u5BAB\u3000\u2197",()=>h("show")],l]);function p(m){Zf(n,m)&&Xo(n,s,t,f)}c(ec(n)[0],`\u8001\u5468\u95EE\uFF0C\u4ECA\u665A\u4F60\u60F3\u7559\u4E0B\u4E00\u6BB5\u58F0\u97F3\uFF0C\u8FD8\u662F\u4E00\u5F20\u7167\u7247\uFF1F

`+(Ye(n).length===5?"\u6240\u6709\u4EBA\u90FD\u5230\u4E86\u3002":"\u968F\u65F6\u53EF\u4EE5\u5E26\u66F4\u591A\u7EAA\u5FF5\u7269\u56DE\u6765\u3002"),[["\u5F00\u4E00\u573A\u96EA\u5730\u97F3\u4E50\u4F1A",()=>p(0)],["\u62CD\u4E00\u5F20\u8857\u574A\u5927\u5408\u5F71",()=>p(1)],...a.show!=null?[["\u770B\u660E\u4FE1\u7247",()=>Xo(n,s,t,f)]]:[],l])}function g(p,m=!1){let v=p.task,M={tape:"\u53CC\u5361\u5F55\u97F3\u673A",grid:"\u65E7\u5382\u706F\u677F",dial:"\u5BC4\u5B58\u7BB1 \xB7 \u5148\u65F6\u540E\u5206"},_={tape:m?"\u9009\u516B\u4E2A\u97F3\uFF0C\u5F55\u6210\u81EA\u5DF1\u7684\u78C1\u5E26\u3002":"\u7167\u7740 1 3 5 3 \u5F39\u524D\u56DB\u62CD\uFF0C\u540E\u56DB\u62CD\u4F60\u6765\u5199\u3002",grid:"\u6309\u4E0B\u5F00\u5173\u4F1A\u53CD\u8F6C\u81EA\u5DF1\u548C\u76F8\u90BB\u7684\u706F\u3002\u628A\u4E94\u76CF\u5168\u70B9\u4EAE\u3002",dial:p.paths[Vn(n,p.id).path][2]};c(M[v],_[v],[[m?"\u56DE\u5230\u78C1\u5E26\u76D2":"\u56DE\u5230\u6545\u4E8B",()=>m?f():d(p.id)]]);let C=document.createElement("fieldset");C.className="machine "+v,s.querySelector("p").after(C);let S=(T,A)=>{let b=document.createElement("button");return b.textContent=T,b.onclick=A,C.append(b),b},R=document.createElement("strong");R.setAttribute("aria-live","polite"),C.append(R);function U(T){if(m)a.tune=[...T];else if(!Xf(n,p.id,T))return;r(),s.close(),m?f():d(p.id)}if(v==="grid"){let A=function(){b.forEach((w,P)=>w.setAttribute("aria-pressed",!!(T&1<<P))),R.textContent=b.map((w,P)=>T&1<<P?"\u25CF":"\u25CB").join("   "),D.disabled=T!==31},T=Nh,b=pc.map((w,P)=>S(P+1,()=>{T=Wf(T,P),yi([P]),A()})),D=S("\u5408\u95F8\u9001\u7535",()=>U(T));S("\u590D\u4F4D",()=>{T=Nh,A()}),A()}else if(v==="dial"){let T="",A=()=>R.textContent=T.padEnd(4,"\u2013").split("").join(" ");for(let b=1;b<=10;b++)S(b%10,()=>{yi([b%5]),T.length===4&&(T=""),T+=b%10,A(),T==="0007"?U(T):T.length===4&&(R.textContent=T+" \xB7 \u518D\u8BD5\u4E00\u6B21")});S("\u6E05\u7A7A",()=>{T="",A()}),A()}else{let T=[],A=()=>{R.textContent=Array.from({length:8},(D,w)=>pc[T[w]]||"\xB7").join(" "),b.disabled=T.length!==8};pc.forEach((D,w)=>S(D,()=>{if(!(T.length>=8)){if(!m&&T.length<4&&w!==Uo[T.length]){R.textContent="\u8FD9\u4E00\u62CD\u5E94\u5F53\u5F39 "+pc[Uo[T.length]];return}yi([w]),T.push(w),A()}}));let b=S("\u5F55\u4E0B\u8FD9\u516B\u62CD",()=>{yi(T),U(T)});S("\u9000\u4E00\u62CD",()=>{T.pop(),A()}),S("\u8BD5\u542C",()=>yi(T.length?T:m?a.tune:Uo)),A()}}return{open:f,visit:d,go:h}}var Oi,qo,Fd=!1;function Od(){if(window.AudioContext){if(!Oi){Oi=new AudioContext;let n=Oi.createOscillator(),t=Oi.createOscillator(),e=Oi.createGain();qo=Oi.createGain(),qo.gain.value=0,n.type="triangle",n.frequency.value=698,t.type="sine",t.frequency.value=1.24,e.gain.value=186,t.connect(e).connect(n.frequency),n.connect(qo).connect(Oi.destination),n.start(),t.start()}Oi.resume().catch(()=>{}),mc(!0)}}function mc(n){!qo||Fd===n||(Fd=n,qo.gain.setTargetAtTime(n?.035:0,Oi.currentTime,.047))}var Xm=["\u2460","\u2461","\u2462","\u7532","\u4E59","\u8F66"],qm={tape:'<rect x="8" y="8" width="94" height="56" rx="4"/><rect x="14" y="15" width="82" height="33" rx="2"/><circle cx="33" cy="31" r="12"/><circle cx="76" cy="31" r="12"/><path d="M33 22v18M24 31h18M76 22v18M67 31h18M19 56h71"/>',key:'<circle cx="28" cy="31" r="19"/><circle cx="24" cy="31" r="6"/><path d="M47 26h51v20h-9v-7h-7v9h-8V36H47M58 30h33"/>',wire:'<ellipse cx="46" cy="35" rx="34" ry="22"/><ellipse cx="46" cy="35" rx="28" ry="17"/><ellipse cx="46" cy="35" rx="22" ry="12"/><path d="M46 57h43l13-15M46 23l35-9h18"/>',case:'<rect x="9" y="20" width="91" height="42" rx="4"/><path d="M41 20V10h28v10M9 37h91M24 21v40M85 21v40"/><rect x="48" y="33" width="13" height="12"/>',watch:'<circle cx="55" cy="35" r="29"/><circle cx="55" cy="35" r="24"/><path d="M55 17v18l16 7M55 11v4M31 35h6M75 35h4M55 55v4"/>',paper:'<path d="M18 6h59l14 14v43H18zM77 6v14h14M28 19h35M28 28h51M28 37h32M28 46h30M28 54h20"/><circle cx="74" cy="47" r="11"/><path d="M66 46h16M73 39v16"/>',person:'<circle cx="55" cy="30" r="17"/><path d="M36 22q2-23 19-20q18-1 20 20zM21 66q4-20 24-20l10 11 10-11q19 0 24 20M48 29v2M62 29v2M50 38h10"/>'};function zd(n,{popup:t,stop:e,navigate:i,seat:s,go:r,dialog:o}){let a=n.duty,c=Me(n),l=(v,M,_,C)=>{t(v,M,_),o.classList.add("dossier"),C&&o.querySelector("p").insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 110 70">'+qm[C]+"</svg>")},u=["\u8FD4\u56DE\u6848\u5377",d],h=v=>Xm[v]+"\u3000"+Jh(n,v);function f(){l("\u677E\u5317\u5206\u5C40 \xB7 \u503C\u73ED\u7C3F","\u6362\u6848\u65F6\u4FDD\u7559\u5404\u6848\u7684\u8C03\u67E5\u8FDB\u5EA6\u3002\u5DF2\u7ED3\u6848\u7684\u5377\u5B97\u53EF\u968F\u65F6\u56DE\u770B\u3002",Ir.map((v,M)=>[(M===a.id?"\u5F53\u524D":n.records[M]?.closed?"\u5DF2\u7ED3":n.records[M]?"\u5728\u67E5":v.car?"\u8FFD\u8F66":"\u52D8\u67E5")+"\u30000"+(M+1)+"\u3000"+v.title,()=>{hc(n,M),r()}]))}function d(){e();let v=[];if(a.closed)return l("\u7ED3\u6848 \xB7 "+c.title,c.truth+`

\u5956\u52B1 `+a.reward+" \u5143\uFF0C\u4EBA\u7F18 +5\u3002\u8865\u67E5 "+a.errors+" \u6B21\u3002",[["\u67E5\u770B\u5176\u4ED6\u6848\u4EF6",f],["\u7FFB\u9605\u8BC1\u636E",p]]);let M=Ue(n)||a.phase==="act",_=Ho(n)||"\u8BC1\u636E\u9F50\u5168\uFF0C\u53EF\u4EE5\u63D0\u4EA4\u63A8\u65AD\u3002";!n.heat&&!n.inside?a.phase==="call"?v.push([c.car&&!n.drive?"\u9A7E\u9A76\u8B66\u8F66\u51FA\u8B66":"\u524D\u5F80\u73B0\u573A \xB7 "+_e(n).name,()=>{if(a.pinned=!0,c.car&&!n.drive&&!s())return i({...n.car,name:"\u8B66\u8F66",frontX:n.car.x});i({..._e(n),dispatch:!0})}]):(a.phase==="lost"&&(_="\u8F66\u8F86\u8DDF\u4E22\u4E86\u3002\u8FFD\u95EE\u4E00\u4F4D\u73B0\u573A\u8BC1\u4EBA\u540E\uFF0C\u53EF\u6839\u636E\u8F66\u724C\u91CD\u65B0\u5E03\u63A7\u3002",a.asked.length&&v.push([n.drive?"\u6309\u8F66\u724C\u91CD\u65B0\u5E03\u63A7":$e(n,n.car)<=4?"\u4E0A\u8B66\u8F66\u91CD\u65B0\u5E03\u63A7":"\u627E\u5230\u8B66\u8F66\u518D\u5E03\u63A7",()=>{if(!n.drive&&!s())return i({...n.car,name:"\u8B66\u8F66",frontX:n.car.x});xd(n)&&i({..._e(n),dispatch:!0})}])),Ue(n)&&(_="\u9A7E\u9A76\u8B66\u8F66\u9760\u8FD1\u76EE\u6807\u3002\u70B9\u300C\u9E23\u7B1B\u300D\u5E76\u4FDD\u6301\u5728 13 \u7C73\u5185 1.8 \u79D2\u3002\u53EF\u624B\u52A8\u9A7E\u9A76\u6216\u70B9\u300C\u8DDF\u8F66\u300D\u8F85\u52A9\u8FFD\u8E2A\u3002"),Ue(n)&&v.push(["\u4E2D\u6B62\u8FFD\u8F66\uFF0C\u56DE\u73B0\u573A\u67E5\u7EBF\u7D22",()=>{lc(n),i({..._e(n),field:!0})}]),!M&&n.drive&&$e(n,_e(n))<8.5&&v.push(["\u505C\u8F66\u4E0B\u8F66\u52D8\u67E5",()=>{s()&&d()}]),!M&&!sn(n)&&v.push(["\u8FD4\u56DE\u6848\u53D1\u5730 \xB7 "+_e(n).name,()=>i({..._e(n),field:!0})]),!M&&sn(n)&&v.push(["\u52D8\u67E5\u4E0E\u95EE\u8BE2",x]),!M&&a.phase!=="lost"&&!Ho(n)&&v.push(["\u63D0\u4EA4\u63A8\u65AD",()=>m()])):_=n.heat?"\u5148\u5904\u7406\u81EA\u5DF1\u7684\u8B66\u60C5\u3002":"\u51FA\u95E8\u540E\u53EF\u7EE7\u7EED\u8C03\u67E5\u3002",a.seen.length&&v.push(["\u7FFB\u9605\u8BC1\u636E \xB7 "+a.seen.length,p]),!M&&!n.heat&&v.push(["\u5207\u6362\u6848\u4EF6 \xB7 \u503C\u73ED\u7C3F",f]),l("\u5377\u5B97 0"+(a.id+1)+"\u3000"+c.title,_e(n).name+(c.car?"\u3000"+c.car:"")+`
`+c.brief+`

`+_,v)}function x(){if(!sn(n))return d();let v=ti(n).map((M,_)=>[((_<3?a.seen.includes(_):a.asked.includes(_))?"\u2713 ":"\u3000")+h(_)+" \xB7 "+(_<3?"\u68C0\u9A8C":"\u8BE2\u95EE"),()=>{$e(M,n)>3.25?i(M):g(_)}]);l("\u73B0\u573A \xB7 "+_e(n).name,"\u53EF\u81EA\u7531\u9009\u62E9\u8C03\u67E5\u987A\u5E8F\u3002\u8D70\u8FD1\u8BC1\u4EBA\uFF0C\u8FFD\u95EE\u540E\u8BD5\u7740\u7528\u7269\u8BC1\u6838\u5BF9\u8BF4\u6CD5\u3002",[...v,u])}function g(v){if(!sn(n)||$e(n,ti(n)[v])>3.25)return d();if(v<3){let[C,S,R]=c.items[v],U=a.seen.includes(v)?[]:[[R,()=>{Vo(n,v,"collect"),g(v)}]];return l(h(v),Pr(n,v)||"\u73B0\u573A\u63D0\u53D6 \xB7 "+S+`
\u5C1A\u672A\u68C0\u9A8C\u3002`,[...U,["\u7EE7\u7EED\u52D8\u67E5",x],u],C)}let M=c.people[v-3];Vo(n,v,"collect");let _=[];a.asked.includes(v)?a.revised||_.push(["\u51FA\u793A\u7269\u8BC1",()=>{let C=a.seen.filter(S=>S<3);l("\u6838\u5BF9\u53E3\u4F9B",C.length?Pr(n,v):"\u5148\u68C0\u9A8C\u4E00\u4EF6\u73B0\u573A\u7269\u8BC1\u3002",[...C.map(S=>[h(S),()=>l(M[0]+" \xB7 \u56DE\u5E94",Vo(n,v,"show",S),[["\u7EE7\u7EED\u95EE\u8BE2",()=>g(v)],["\u7EE7\u7EED\u52D8\u67E5",x],u],"person")]),["\u7EE7\u7EED\u52D8\u67E5",x],u])}]):_.push(["\u8FFD\u95EE \xB7 "+M[2],()=>{Vo(n,v,"ask"),g(v)}]),l(h(v),Pr(n,v),[..._,["\u7EE7\u7EED\u52D8\u67E5",x],u],"person")}function p(){l("\u8BC1\u7269\u4E0E\u7B14\u5F55",a.seen.slice().sort().map(v=>h(v)+`
`+Pr(n,v)).join(`

`),[...!a.closed&&!Ho(n)?[["\u63D0\u4EA4\u63A8\u65AD",()=>m()]]:[],u])}function m(v,M){if(v==null)return l("\u8C01\u8BE5\u4E3A\u8FD9\u4EF6\u4E8B\u8D1F\u8D23\uFF1F","\u9009\u5B9A\u63A8\u65AD\u540E\uFF0C\u9700\u6307\u51FA\u4E24\u4EFD\u80FD\u76F8\u4E92\u5370\u8BC1\u7684\u6750\u6599\u3002",[...c.suspects.map((_,C)=>[_,()=>m(C)]),["\u590D\u6838\u6750\u6599",p],u]);l(M==null?"\u9009\u62E9\u7B2C\u4E00\u4EFD\u8BC1\u636E":"\u9009\u62E9\u7B2C\u4E8C\u4EFD\u8BC1\u636E",c.suspects[v]+`
`+c.question+(M!=null?`
\u5DF2\u9009\u3000`+h(M):""),[...a.seen.filter(_=>_!==M).sort().map(_=>[h(_),()=>{if(M==null)return m(v,_);if(md(n,v,M,_))return d();l("\u9000\u56DE\u8865\u67E5",`\u73B0\u6709\u63A8\u65AD\u548C\u6240\u9009\u6750\u6599\u4E0D\u80FD\u5F62\u6210\u5B8C\u6574\u7684\u8BC1\u636E\u94FE\u3002

`+c.hint,[["\u91CD\u8BFB\u8BC1\u636E",p],u])}]),u])}return{board:d,visit:g,survey:x}}var Ym={\u5267\u573A:["\u5E55\u5E03","\u5EA7\u6905","\u5EA7\u6905","\u653E\u6620\u673A"],\u5F71\u5385:["\u5E55\u5E03","\u5EA7\u6905","\u4E66\u67B6","\u653E\u6620\u673A"],\u5546\u5E97:["\u8D27\u67B6","\u8D27\u67B6","\u67DC\u53F0","\u6C7D\u6C34"],\u5B66\u6821:["\u9ED1\u677F","\u4E66\u67B6","\u8BFE\u684C","\u4E66\u5806"],\u4E66\u5E97:["\u4E66\u67B6","\u4E66\u67B6","\u67DC\u53F0","\u4E66\u5806"],\u8F66\u95F4:["\u5DE5\u5177\u5899","\u6CB9\u6876","\u8F6E\u80CE","\u673A\u5E8A"],\u503C\u73ED\u5BA4:["\u6863\u6848\u67DC","\u957F\u6905","\u4E66\u67B6","\u53F0\u706F"],\u5019\u8F66\u5BA4:["\u65F6\u523B\u8868","\u957F\u6905","\u957F\u6905","\u65F6\u949F"],\u8BCA\u5BA4:["\u836F\u67DC","\u75C5\u5E8A","\u957F\u6905","\u836F\u7BB1"],\u996D\u9986:["\u83DC\u724C","\u9910\u684C","\u9910\u684C","\u7076\u53F0"],\u7535\u8BDD\u5C40:["\u6863\u6848\u67DC","\u67DC\u53F0","\u957F\u6905","\u7535\u8BDD"],\u6C11\u5C45:["\u7A97\u6237","\u6C99\u53D1","\u5E8A\u94FA","\u6536\u97F3\u673A"],\u6D74\u6C60:["\u7A97\u6237","\u6D74\u6C60","\u957F\u6905","\u6C34\u7BA1"]},Mi=Ot.map(n=>{let[t,e,i,s]=Ym[n.kind],r=n.key%2?1:-1,o={x:r*1.06,z:-2.29,r:.43},a=(l,u,h,f,d)=>({kind:l,x:u,z:h,w:f,l:d,angle:0}),c=[a(t,0,-3.55,2.85,.45),a(e,-2.84,.78,1.39,1.06),a(i,2.84,.78,1.39,1.06),a(s,-r*2.94,-1.94,1.19,.652),a("\u6696\u7089",r*4.19,-2.983,.54,.561)];return{host:o,objects:c,focus:c[3]}});function Bd(n){let t=_i(n);return!t||n.heat||!fn(n,t).open?!1:(n.inside={key:t.key,x:0,z:2.975,angle:Math.PI,walk:0,clock:0},n.visited.includes(t.key)||n.visited.push(t.key),!0)}function kd(n){n.inside&&(n.angle=Ot[n.inside.key].face===1?0:Math.PI,n.inside=null)}function Vd(n,t,e,i){let s=n.inside,r=Mi[s.key];s.clock+=i;let o=Math.hypot(t,e);if(s.moving=!1,!(o<.01)){s.angle=Math.atan2(t,e);for(let a=i;a>0;a-=.035){let c=3.92*Math.min(.035,a)/o;for(let[l,u]of[["x",t],["z",e]]){if(!u)continue;let h=Je(s);h[l]+=u*c,!(Math.abs(h.x)>4.54||Math.abs(h.z)>3.54||(!Oe(n)||s.guest!=null)&&De(h,r.host)||r.objects.some(f=>De(h,f)))&&(s.walk+=Math.abs(u*c),s.moving=!0,s[l]=h[l])}}}}function zr(n,t,e=2.62){return Math.hypot(n.x-t.x,n.z-t.z)<e}function Hd(n){let t=n.inside;if(!(!t||!zr(t,Mi[t.key].focus)))return n.memories.includes(t.key)||(n.memories.push(t.key),n.rep++),t.active=!t.active,Ot[t.key].line}function Gd(n,t){let e=t.inside,i=Oe(t),s=i&&e.guest!=null?Se({id:e.guest}):Ot[e.key].host,r=Ot[e.key],o=Mi[e.key],a=Math.min((innerWidth-25)/10,(innerHeight-165)/8);n.save(),n.translate(innerWidth/2,innerHeight*.507),n.fillStyle="#c0996d",n.fillRect(-5*a,-4*a,a*10,a*8),n.fillStyle=i?["#853b24","#185858","#224979"][t.block.decor[r.id]||0]:"#853b24",n.fillRect(-1.2*a,-2.9*a,a*2.4,a*6.7),n.font="bold "+Math.min(16,a*.42)+"px sans-serif",n.textAlign="center";for(let c of o.objects)n.fillStyle=c===o.focus?"#852d28":"#453638",n.fillRect((c.x-c.w)*a,(c.z-c.l)*a,c.w*2*a,c.l*2*a),n.fillStyle=c===o.focus?"#ffe488":"#ffeec4",n.fillText(c.kind,c.x*a,(c.z+.149)*a,c.w*1.9*a);for(let c of i&&e.guest==null?[e]:[o.host,e]){n.fillStyle=c===e?"#fff":"#ffc047",n.strokeStyle="#362931",n.lineWidth=2,n.beginPath(),n.arc(c.x*a,c.z*a,a*.397,0,Math.PI*2),n.fill(),n.stroke();let l=c.x*a,u=(c.z-.639)*a;n.strokeText(c===e?"\u4F60":s,l,u),n.fillText(c===e?"\u4F60":s,l,u)}n.restore()}var vp=0,Xu=1,yp=2;var Fa=1,Mp=2,Ai=3,Wi=0,en=1,Ci=2,Zi=0,Xi=1,Oa=2,qu=3,Yu=4,bp=5,xs=100,Sp=101,wp=102,Tp=103,Ep=104,Ap=200,Cp=201,Rp=202,Ip=203,Vc=204,Hc=205,Pp=206,Lp=207,Dp=208,Up=209,Np=210,Fp=211,Op=212,zp=213,Bp=214,gl=0,_l=1,vl=2,Ys=3,yl=4,Ml=5,bl=6,Sl=7,za=0,kp=1,Vp=2,Ji=0,Hp=1,Gp=2,Wp=3,Xp=4,qp=5,Yp=6,Zp=7;var Zu=300,sr=301,rr=302,wl=303,Tl=304,Ba=306,Zs=1e3,ms=1001,Gc=1002,bn=1003,Jp=1004;var ka=1005;var ai=1006,El=1007;var bs=1008;var ui=1009,Ju=1010,$u=1011,uo=1012,Al=1013,Ss=1014,fi=1015,fo=1016,Cl=1017,Rl=1018,po=1020,Ku=35902,ju=35899,Qu=1021,tf=1022,Yn=1023,to=1026,mo=1027,Il=1028,Pl=1029,ef=1030,Ll=1031;var Dl=1033,Va=33776,Ha=33777,Ga=33778,Wa=33779,Ul=35840,Nl=35841,Fl=35842,Ol=35843,zl=36196,Bl=37492,kl=37496,Vl=37808,Hl=37809,Gl=37810,Wl=37811,Xl=37812,ql=37813,Yl=37814,Zl=37815,Jl=37816,$l=37817,Kl=37818,jl=37819,Ql=37820,th=37821,eh=36492,nh=36494,ih=36495,sh=36283,rh=36284,oh=36285,ah=36286;var ra=2300,Wc=2301,kc=2302,Lu=2400,Du=2401,Uu=2402;var $p=3200,Kp=3201;var ch=0,jp=1,$i="",je="srgb",Js="srgb-linear",oa="linear",pe="srgb";var Ws=7680;var Nu=519,Qp=512,t0=513,e0=514,nf=515,n0=516,i0=517,s0=518,r0=519,Fu=35044;var sf="300 es",oi=2e3,aa=2001;var qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wd=1234567,ea=Math.PI/180,eo=180/Math.PI;function or(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function jt(n,t,e){return Math.max(t,Math.min(e,n))}function rf(n,t){return(n%t+t)%t}function Zm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Jm(n,t,e){return n!==t?(e-n)/(t-n):0}function na(n,t,e){return(1-e)*n+e*t}function $m(n,t,e,i){return na(n,t,1-Math.exp(-e*i))}function Km(n,t=1){return t-Math.abs(rf(n,t*2)-t)}function jm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Qm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function tx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ex(n,t){return n+Math.random()*(t-n)}function nx(n){return n*(.5-Math.random())}function ix(n){n!==void 0&&(Wd=n);let t=Wd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sx(n){return n*ea}function rx(n){return n*eo}function ox(n){return(n&n-1)===0&&n!==0}function ax(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function cx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lx(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":n.set(a*u,c*h,c*f,a*l);break;case"YZY":n.set(c*f,a*u,c*h,a*l);break;case"ZXZ":n.set(c*h,c*f,a*u,a*l);break;case"XZX":n.set(a*u,c*x,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*x,a*l);break;case"ZYZ":n.set(c*x,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xo={DEG2RAD:ea,RAD2DEG:eo,generateUUID:or,clamp:jt,euclideanModulo:rf,mapLinear:Zm,inverseLerp:Jm,lerp:na,damp:$m,pingpong:Km,smoothstep:jm,smootherstep:Qm,randInt:tx,randFloat:ex,randFloatSpread:nx,seededRandom:ix,degToRad:sx,radToDeg:rx,isPowerOfTwo:ox,ceilPowerOfTwo:ax,floorPowerOfTwo:cx,setQuaternionFromProperEuler:lx,normalize:pn,denormalize:jr},vt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ci=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=g;return}if(h!==g||c!==f||l!==d||u!==x){let p=1-a,m=c*f+l*d+u*x+h*g,v=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let C=Math.sqrt(M),S=Math.atan2(C,m*v);p=Math.sin(p*S)/C,a=Math.sin(a*S)/C}let _=a*v;if(c=c*p+f*_,l=l*p+d*_,u=u*p+x*_,h=h*p+g*_,p===1-a){let C=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=C,l*=C,u*=C,h*=C}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+u*h+c*d-l*f,t[e+1]=c*x+u*f+l*h-a*d,t[e+2]=l*x+u*d+a*f-c*h,t[e+3]=u*x-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"YZX":this._x=f*u*h+l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h-f*d*x;break;case"XZY":this._x=f*u*h-l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ou.copy(this).projectOnVector(t),this.sub(ou)}reflect(t){return this.sub(ou.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ou=new z,Xd=new ci,Zt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],x=i[8],g=s[0],p=s[3],m=s[6],v=s[1],M=s[4],_=s[7],C=s[2],S=s[5],R=s[8];return r[0]=o*g+a*v+c*C,r[3]=o*p+a*M+c*S,r[6]=o*m+a*_+c*R,r[1]=l*g+u*v+h*C,r[4]=l*p+u*M+h*S,r[7]=l*m+u*_+h*R,r[2]=f*g+d*v+x*C,r[5]=f*p+d*M+x*S,r[8]=f*m+d*_+x*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,x=e*h+i*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=h*g,t[1]=(s*l-u*i)*g,t[2]=(a*i-s*o)*g,t[3]=f*g,t[4]=(u*e-s*c)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(i*c-l*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(au.makeScale(t,e)),this}rotate(t){return this.premultiply(au.makeRotation(-t)),this}translate(t,e){return this.premultiply(au.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},au=new Zt;function of(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function o0(){let n=ca("canvas");return n.style.display="block",n}var qd={};function no(n){n in qd||(qd[n]=!0,console.warn(n))}function a0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Yd=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zd=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hx(){let n={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return no("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return no("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Js]:{primaries:t,whitePoint:i,transfer:oa,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:pe,toXYZ:Yd,fromXYZ:Zd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}var ie=hx();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Br,Xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Br===void 0&&(Br=ca("canvas")),Br.width=t.width,Br.height=t.height;let s=Br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Br}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gi(e[i]/255)*255):e[i]=Gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ux=0,io=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ux++}),this.uuid=or(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(cu(s[o].image)):r.push(cu(s[o]))}else r=cu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function cu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fx=0,lu=new z,mn=class n extends qi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ms,s=ms,r=ai,o=bs,a=Yn,c=ui,l=n.DEFAULT_ANISOTROPY,u=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=or(),this.name="",this.source=new io(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lu).x}get height(){return this.source.getSize(lu).y}get depth(){return this.source.getSize(lu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zs:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case Gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zs:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case Gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Zu;mn.DEFAULT_ANISOTROPY=1;var de=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],x=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(x+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(d+1)/2,C=(m+1)/2,S=(u+f)/4,R=(h+g)/4,U=(x+p)/4;return M>_&&M>C?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=R/i):_>C?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=S/s,r=U/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=R/r,s=U/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-x)*(p-x)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-x)/v,this.y=(h-g)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends qi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new mn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new io(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends qc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},la=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends mn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xc.copy(i.boundingBox)),xc.applyMatrix4(t.matrixWorld),this.union(xc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yo),gc.subVectors(this.max,Yo),kr.subVectors(t.a,Yo),Vr.subVectors(t.b,Yo),Hr.subVectors(t.c,Yo),cs.subVectors(Vr,kr),ls.subVectors(Hr,Vr),ks.subVectors(kr,Hr);let e=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-ks.z,ks.y,cs.z,0,-cs.x,ls.z,0,-ls.x,ks.z,0,-ks.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-ks.y,ks.x,0];return!hu(e,kr,Vr,Hr,gc)||(e=[1,0,0,0,1,0,0,0,1],!hu(e,kr,Vr,Hr,gc))?!1:(_c.crossVectors(cs,ls),e=[_c.x,_c.y,_c.z],hu(e,kr,Vr,Hr,gc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new z,new z,new z,new z,new z,new z,new z,new z],ii=new z,xc=new wi,kr=new z,Vr=new z,Hr=new z,cs=new z,ls=new z,ks=new z,Yo=new z,gc=new z,_c=new z,Vs=new z;function hu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Vs.fromArray(n,r);let a=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),c=t.dot(Vs),l=e.dot(Vs),u=i.dot(Vs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var dx=new wi,Zo=new z,uu=new z,Yi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):dx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zo.subVectors(t,this.center);let e=Zo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zo.copy(t.center).add(uu)),this.expandByPoint(Zo.copy(t.center).sub(uu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bi=new z,fu=new z,vc=new z,hs=new z,du=new z,yc=new z,pu=new z,ha=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){fu.copy(t).add(e).multiplyScalar(.5),vc.copy(e).sub(t).normalize(),hs.copy(this.origin).sub(fu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vc),a=hs.dot(this.direction),c=-hs.dot(vc),l=hs.lengthSq(),u=Math.abs(1-o*o),h,f,d,x;if(u>0)if(h=o*c-a,f=o*a-c,x=r*u,h>=0)if(f>=-x)if(f<=x){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=x?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(fu).addScaledVector(vc,f),d}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,i,s,r){du.subVectors(e,t),yc.subVectors(i,t),pu.crossVectors(du,yc);let o=this.direction.dot(pu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hs.subVectors(this.origin,t);let c=a*this.direction.dot(yc.crossVectors(hs,yc));if(c<0)return null;let l=a*this.direction.dot(du.cross(hs));if(l<0||c+l>o)return null;let u=-a*hs.dot(pu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class n{constructor(t,e,i,s,r,o,a,c,l,u,h,f,d,x,g,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,h,f,d,x,g,p)}set(t,e,i,s,r,o,a,c,l,u,h,f,d,x,g,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=x,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Gr.setFromMatrixColumn(t,0).length(),r=1/Gr.setFromMatrixColumn(t,1).length(),o=1/Gr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,x=a*u,g=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+x*l,e[5]=f-g*l,e[9]=-a*c,e[2]=g-f*l,e[6]=x+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,x=l*u,g=l*h;e[0]=f+g*a,e[4]=x*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-x,e[6]=g+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,x=l*u,g=l*h;e[0]=f-g*a,e[4]=-o*h,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*u,e[9]=g-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,x=a*u,g=a*h;e[0]=c*u,e[4]=x*l-d,e[8]=f*l+g,e[1]=c*h,e[5]=g*l+f,e[9]=d*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,x=a*c,g=a*l;e[0]=c*u,e[4]=g-f*h,e[8]=x*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+x,e[10]=f-g*h}else if(t.order==="XZY"){let f=o*c,d=o*l,x=a*c,g=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+g,e[5]=o*u,e[9]=d*h-x,e[2]=x*h-d,e[6]=a*u,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(px,t,mx)}lookAt(t,e,i){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),us.crossVectors(i,In),us.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),us.crossVectors(i,In)),us.normalize(),Mc.crossVectors(In,us),s[0]=us.x,s[4]=Mc.x,s[8]=In.x,s[1]=us.y,s[5]=Mc.y,s[9]=In.y,s[2]=us.z,s[6]=Mc.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],x=i[2],g=i[6],p=i[10],m=i[14],v=i[3],M=i[7],_=i[11],C=i[15],S=s[0],R=s[4],U=s[8],T=s[12],A=s[1],b=s[5],D=s[9],w=s[13],P=s[2],F=s[6],O=s[10],q=s[14],G=s[3],X=s[7],it=s[11],ct=s[15];return r[0]=o*S+a*A+c*P+l*G,r[4]=o*R+a*b+c*F+l*X,r[8]=o*U+a*D+c*O+l*it,r[12]=o*T+a*w+c*q+l*ct,r[1]=u*S+h*A+f*P+d*G,r[5]=u*R+h*b+f*F+d*X,r[9]=u*U+h*D+f*O+d*it,r[13]=u*T+h*w+f*q+d*ct,r[2]=x*S+g*A+p*P+m*G,r[6]=x*R+g*b+p*F+m*X,r[10]=x*U+g*D+p*O+m*it,r[14]=x*T+g*w+p*q+m*ct,r[3]=v*S+M*A+_*P+C*G,r[7]=v*R+M*b+_*F+C*X,r[11]=v*U+M*D+_*O+C*it,r[15]=v*T+M*w+_*q+C*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],x=t[3],g=t[7],p=t[11],m=t[15];return x*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+g*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+p*(+e*l*h-e*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+m*(-s*a*u-e*c*h+e*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],x=t[12],g=t[13],p=t[14],m=t[15],v=h*p*l-g*f*l+g*c*d-a*p*d-h*c*m+a*f*m,M=x*f*l-u*p*l-x*c*d+o*p*d+u*c*m-o*f*m,_=u*g*l-x*h*l+x*a*d-o*g*d-u*a*m+o*h*m,C=x*h*c-u*g*c-x*a*f+o*g*f+u*a*p-o*h*p,S=e*v+i*M+s*_+r*C;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/S;return t[0]=v*R,t[1]=(g*f*r-h*p*r-g*s*d+i*p*d+h*s*m-i*f*m)*R,t[2]=(a*p*r-g*c*r+g*s*l-i*p*l-a*s*m+i*c*m)*R,t[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*R,t[4]=M*R,t[5]=(u*p*r-x*f*r+x*s*d-e*p*d-u*s*m+e*f*m)*R,t[6]=(x*c*r-o*p*r-x*s*l+e*p*l+o*s*m-e*c*m)*R,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*R,t[8]=_*R,t[9]=(x*h*r-u*g*r-x*i*d+e*g*d+u*i*m-e*h*m)*R,t[10]=(o*g*r-x*a*r+x*i*l-e*g*l-o*i*m+e*a*m)*R,t[11]=(u*a*r-o*h*r-u*i*l+e*h*l+o*i*d-e*a*d)*R,t[12]=C*R,t[13]=(u*g*s-x*h*s+x*i*f-e*g*f-u*i*p+e*h*p)*R,t[14]=(x*a*s-o*g*s-x*i*c+e*g*c+o*i*p-e*a*p)*R,t[15]=(o*h*s-u*a*s+u*i*c-e*h*c-o*i*f+e*a*f)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,x=r*h,g=o*u,p=o*h,m=a*h,v=c*l,M=c*u,_=c*h,C=i.x,S=i.y,R=i.z;return s[0]=(1-(g+m))*C,s[1]=(d+_)*C,s[2]=(x-M)*C,s[3]=0,s[4]=(d-_)*S,s[5]=(1-(f+m))*S,s[6]=(p+v)*S,s[7]=0,s[8]=(x+M)*R,s[9]=(p-v)*R,s[10]=(1-(f+g))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Gr.set(s[0],s[1],s[2]).length(),o=Gr.set(s[4],s[5],s[6]).length(),a=Gr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],si.copy(this);let l=1/r,u=1/o,h=1/a;return si.elements[0]*=l,si.elements[1]*=l,si.elements[2]*=l,si.elements[4]*=u,si.elements[5]*=u,si.elements[6]*=u,si.elements[8]*=h,si.elements[9]*=h,si.elements[10]*=h,e.setFromRotationMatrix(si),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=oi,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===oi)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===aa)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=oi,c=!1){let l=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===oi)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===aa)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Gr=new z,si=new me,px=new z(0,0,0),mx=new z(1,1,1),us=new z,Mc=new z,In=new z,Jd=new me,$d=new ci,Sn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $d.setFromEuler(this),this.setFromQuaternion($d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xx=0,Kd=new z,Wr=new ci,ki=new me,bc=new z,Jo=new z,gx=new z,_x=new ci,jd=new z(1,0,0),Qd=new z(0,1,0),tp=new z(0,0,1),ep={type:"added"},vx={type:"removed"},Xr={type:"childadded",child:null},mu={type:"childremoved",child:null},tn=class n extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Sn,i=new ci,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new Zt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(jd,t)}rotateY(t){return this.rotateOnAxis(Qd,t)}rotateZ(t){return this.rotateOnAxis(tp,t)}translateOnAxis(t,e){return Kd.copy(t).applyQuaternion(this.quaternion),this.position.add(Kd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jd,t)}translateY(t){return this.translateOnAxis(Qd,t)}translateZ(t){return this.translateOnAxis(tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bc.copy(t):bc.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Jo,bc,this.up):ki.lookAt(bc,Jo,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(ki),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ep),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vx),mu.child=t,this.dispatchEvent(mu),mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ep),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,t,gx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,_x,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};tn.DEFAULT_UP=new z(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ri=new z,Vi=new z,xu=new z,Hi=new z,qr=new z,Yr=new z,np=new z,gu=new z,_u=new z,vu=new z,yu=new de,Mu=new de,bu=new de,ps=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ri.subVectors(s,e),Vi.subVectors(i,e),xu.subVectors(t,e);let o=ri.dot(ri),a=ri.dot(Vi),c=ri.dot(xu),l=Vi.dot(Vi),u=Vi.dot(xu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,x=(o*u-a*c)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hi.x),c.addScaledVector(o,Hi.y),c.addScaledVector(a,Hi.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return yu.setScalar(0),Mu.setScalar(0),bu.setScalar(0),yu.fromBufferAttribute(t,e),Mu.fromBufferAttribute(t,i),bu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(yu,r.x),o.addScaledVector(Mu,r.y),o.addScaledVector(bu,r.z),o}static isFrontFacing(t,e,i,s){return ri.subVectors(i,e),Vi.subVectors(t,e),ri.cross(Vi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),ri.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;qr.subVectors(s,i),Yr.subVectors(r,i),gu.subVectors(t,i);let c=qr.dot(gu),l=Yr.dot(gu);if(c<=0&&l<=0)return e.copy(i);_u.subVectors(t,s);let u=qr.dot(_u),h=Yr.dot(_u);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(qr,o);vu.subVectors(t,r);let d=qr.dot(vu),x=Yr.dot(vu);if(x>=0&&d<=x)return e.copy(r);let g=d*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(i).addScaledVector(Yr,a);let p=u*x-d*h;if(p<=0&&h-u>=0&&d-x>=0)return np.subVectors(r,s),a=(h-u)/(h-u+(d-x)),e.copy(s).addScaledVector(np,a);let m=1/(p+g+f);return o=g*m,a=f*m,e.copy(i).addScaledVector(qr,o).addScaledVector(Yr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},c0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Sc={h:0,s:0,l:0};function Su(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=rf(t,1),e=jt(e,0,1),i=jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Su(o,r,t+1/3),this.g=Su(o,r,t),this.b=Su(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=c0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ie.workingToColorSpace(on.copy(this),t),Math.round(jt(on.r*255,0,255))*65536+Math.round(jt(on.g*255,0,255))*256+Math.round(jt(on.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(on.copy(this),e);let i=on.r,s=on.g,r=on.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=je){ie.workingToColorSpace(on.copy(this),t);let e=on.r,i=on.g,s=on.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(fs),this.setHSL(fs.h+t,fs.s+e,fs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(fs),t.getHSL(Sc);let i=na(fs.h,Sc.h,e),s=na(fs.s,Sc.s,e),r=na(fs.l,Sc.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Vt;Vt.NAMES=c0;var yx=0,Ti=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=or(),this.name="",this.type="Material",this.blending=Xi,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Hc,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vc&&(i.blendSrc=this.blendSrc),this.blendDst!==Hc&&(i.blendDst=this.blendDst),this.blendEquation!==xs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ei=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new z,wc=new vt,Mx=0,an=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fu,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wc.fromBufferAttribute(this,e),wc.applyMatrix3(t),this.setXY(e,wc.x,wc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=jr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=pn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=jr(e,this.array)),e}setX(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=jr(e,this.array)),e}setY(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=jr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=jr(e,this.array)),e}setW(t,e){return this.normalized&&(e=pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),i=pn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),i=pn(i,this.array),s=pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=pn(e,this.array),i=pn(i,this.array),s=pn(s,this.array),r=pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fu&&(t.usage=this.usage),t}};var fa=class extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var da=class extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var we=class extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}},bx=0,qn=new me,wu=new tn,Zr=new z,Pn=new wi,$o=new wi,Ge=new z,cn=class n extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(of(t)?da:fa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,i){return qn.makeTranslation(t,e,i),this.applyMatrix4(qn),this}scale(t,e,i){return qn.makeScale(t,e,i),this.applyMatrix4(qn),this}lookAt(t){return wu.lookAt(t),wu.updateMatrix(),this.applyMatrix4(wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new we(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$o.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(Pn.min,$o.min),Pn.expandByPoint(Ge),Ge.addVectors(Pn.max,$o.max),Pn.expandByPoint(Ge)):(Pn.expandByPoint($o.min),Pn.expandByPoint($o.max))}Pn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ge));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ge.fromBufferAttribute(a,l),c&&(Zr.fromBufferAttribute(t,l),Ge.add(Zr)),s=Math.max(s,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<i.count;U++)a[U]=new z,c[U]=new z;let l=new z,u=new z,h=new z,f=new vt,d=new vt,x=new vt,g=new z,p=new z;function m(U,T,A){l.fromBufferAttribute(i,U),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,A),f.fromBufferAttribute(r,U),d.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),u.sub(l),h.sub(l),d.sub(f),x.sub(f);let b=1/(d.x*x.y-x.x*d.y);isFinite(b)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(b),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(b),a[U].add(g),a[T].add(g),a[A].add(g),c[U].add(p),c[T].add(p),c[A].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let U=0,T=v.length;U<T;++U){let A=v[U],b=A.start,D=A.count;for(let w=b,P=b+D;w<P;w+=3)m(t.getX(w+0),t.getX(w+1),t.getX(w+2))}let M=new z,_=new z,C=new z,S=new z;function R(U){C.fromBufferAttribute(s,U),S.copy(C);let T=a[U];M.copy(T),M.sub(C.multiplyScalar(C.dot(T))).normalize(),_.crossVectors(S,T);let b=_.dot(c[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,b)}for(let U=0,T=v.length;U<T;++U){let A=v[U],b=A.start,D=A.count;for(let w=b,P=b+D;w<P;w+=3)R(t.getX(w+0)),R(t.getX(w+1)),R(t.getX(w+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,h=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,x=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let m=0;m<u;m++)f[x++]=l[d++]}return new an(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ip=new me,Hs=new ha,Tc=new Yi,sp=new z,Ec=new z,Ac=new z,Cc=new z,Tu=new z,Rc=new z,rp=new z,Ic=new z,Be=class extends tn{constructor(t=new cn,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Rc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Tu.fromBufferAttribute(h,t),o?Rc.addScaledVector(Tu,u):Rc.addScaledVector(Tu.sub(e),u))}e.add(Rc)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tc.copy(i.boundingSphere),Tc.applyMatrix4(r),Hs.copy(t.ray).recast(t.near),!(Tc.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Tc,sp)===null||Hs.origin.distanceToSquared(sp)>(t.far-t.near)**2))&&(ip.copy(r).invert(),Hs.copy(t.ray).applyMatrix4(ip),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let p=f[x],m=o[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,C=M;_<C;_+=3){let S=a.getX(_),R=a.getX(_+1),U=a.getX(_+2);s=Pc(this,m,t,i,l,u,h,S,R,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=x,m=g;p<m;p+=3){let v=a.getX(p),M=a.getX(p+1),_=a.getX(p+2);s=Pc(this,o,t,i,l,u,h,v,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let p=f[x],m=o[p.materialIndex],v=Math.max(p.start,d.start),M=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,C=M;_<C;_+=3){let S=_,R=_+1,U=_+2;s=Pc(this,m,t,i,l,u,h,S,R,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=x,m=g;p<m;p+=3){let v=p,M=p+1,_=p+2;s=Pc(this,o,t,i,l,u,h,v,M,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Sx(n,t,e,i,s,r,o,a){let c;if(t.side===en?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Wi,a),c===null)return null;Ic.copy(a),Ic.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ic);return l<e.near||l>e.far?null:{distance:l,point:Ic.clone(),object:n}}function Pc(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ec),n.getVertexPosition(c,Ac),n.getVertexPosition(l,Cc);let u=Sx(n,t,e,i,Ec,Ac,Cc,rp);if(u){let h=new z;ps.getBarycoord(rp,Ec,Ac,Cc,h),s&&(u.uv=ps.getInterpolatedAttribute(s,a,c,l,h,new vt)),r&&(u.uv1=ps.getInterpolatedAttribute(r,a,c,l,h,new vt)),o&&(u.normal=ps.getInterpolatedAttribute(o,a,c,l,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};ps.getNormal(Ec,Ac,Cc,f.normal),u.face=f,u.barycoord=h}return u}var li=class n extends cn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new we(l,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(h,2));function x(g,p,m,v,M,_,C,S,R,U,T){let A=_/R,b=C/U,D=_/2,w=C/2,P=S/2,F=R+1,O=U+1,q=0,G=0,X=new z;for(let it=0;it<O;it++){let ct=it*b-w;for(let zt=0;zt<F;zt++){let Kt=zt*A-D;X[g]=Kt*v,X[p]=ct*M,X[m]=P,l.push(X.x,X.y,X.z),X[g]=0,X[p]=0,X[m]=S>0?1:-1,u.push(X.x,X.y,X.z),h.push(zt/R),h.push(1-it/U),q+=1}}for(let it=0;it<U;it++)for(let ct=0;ct<R;ct++){let zt=f+ct+F*it,Kt=f+ct+F*(it+1),te=f+(ct+1)+F*(it+1),ee=f+(ct+1)+F*it;c.push(zt,Kt,ee),c.push(Kt,te,ee),G+=6}a.addGroup(d,G,T),d+=G,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){let t={};for(let e=0;e<n.length;e++){let i=ar(n[e]);for(let s in i)t[s]=i[s]}return t}function wx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function af(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var l0={clone:ar,merge:ln},Tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tx,this.fragmentShader=Ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=wx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},pa=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ds=new z,op=new vt,ap=new vt,Qe=class extends pa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,op,ap),e.subVectors(ap,op)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ea*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Jr=-90,$r=1,Zc=class extends tn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Jr,$r,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Jr,$r,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Jr,$r,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Jr,$r,t,e);a.layers=this.layers,this.add(a);let c=new Qe(Jr,$r,t,e);c.layers=this.layers,this.add(c);let l=new Qe(Jr,$r,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},ma=class extends mn{constructor(t=[],e=sr,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jc=class extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ma(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:Zi});r.uniforms.tEquirect.value=e;let o=new Be(s,r),a=e.minFilter;return e.minFilter===bs&&(e.minFilter=ai),new Zc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Xs=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ax={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,i),m=this._getHandJoint(l,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ax)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Xs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},xa=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $s=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var $c=class extends mn{constructor(t=null,e=1,i=1,s,r,o,a,c,l=bn,u=bn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ga=class extends an{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kr=new me,cp=new me,Lc=[],lp=new wi,Cx=new me,Ko=new Be,jo=new Yi,_a=class extends Be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ga(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Kr),lp.copy(t.boundingBox).applyMatrix4(Kr),this.boundingBox.union(lp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Kr),jo.copy(t.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(jo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ko.geometry=this.geometry,Ko.material=this.material,Ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(i),t.ray.intersectsSphere(jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),cp.multiplyMatrices(i,Kr),Ko.matrixWorld=cp,Ko.raycast(t,Lc);for(let o=0,a=Lc.length;o<a;o++){let c=Lc[o];c.instanceId=r,c.object=this,e.push(c)}Lc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ga(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $c(new Float32Array(s*this.count),s,this.count,Il,fi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Eu=new z,Rx=new z,Ix=new Zt,bi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Eu.subVectors(i,e).cross(Rx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Eu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ix.getNormalMatrix(t),s=this.coplanarPoint(Eu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gs=new Yi,Px=new vt(.5,.5),Dc=new z,ro=class{constructor(t=new bi,e=new bi,i=new bi,s=new bi,r=new bi,o=new bi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=oi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],x=r[8],g=r[9],p=r[10],m=r[11],v=r[12],M=r[13],_=r[14],C=r[15];if(s[0].setComponents(l-o,d-u,m-x,C-v).normalize(),s[1].setComponents(l+o,d+u,m+x,C+v).normalize(),s[2].setComponents(l+a,d+h,m+g,C+M).normalize(),s[3].setComponents(l-a,d-h,m-g,C-M).normalize(),i)s[4].setComponents(c,f,p,_).normalize(),s[5].setComponents(l-c,d-f,m-p,C-_).normalize();else if(s[4].setComponents(l-c,d-f,m-p,C-_).normalize(),e===oi)s[5].setComponents(l+c,d+f,m+p,C+_).normalize();else if(e===aa)s[5].setComponents(c,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(t){Gs.center.set(0,0,0);let e=Px.distanceTo(t.center);return Gs.radius=.7071067811865476+e,Gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Dc.x=s.normal.x>0?t.max.x:t.min.x,Dc.y=s.normal.y>0?t.max.y:t.min.y,Dc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var oo=class extends Ti{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hp=new me,Ou=new ha,Uc=new Yi,Nc=new z,va=class extends tn{constructor(t=new cn,e=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Uc.copy(i.boundingSphere),Uc.applyMatrix4(s),Uc.radius+=r,t.ray.intersectsSphere(Uc)===!1)return;hp.copy(s).invert(),Ou.copy(t.ray).applyMatrix4(hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=f,g=d;x<g;x++){let p=l.getX(x);Nc.fromBufferAttribute(h,p),up(Nc,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=f,g=d;x<g;x++)Nc.fromBufferAttribute(h,x),up(Nc,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function up(n,t,e,i,s,r,o){let a=Ou.distanceSqToPoint(n);if(a<e){let c=new z;Ou.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ks=class extends mn{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ya=class extends mn{constructor(t,e,i=Ss,s,r,o,a=bn,c=bn,l,u=to,h=1){if(u!==to&&u!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new io(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ma=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var js=class n extends cn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],x=0,g=[],p=i/2,m=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new we(h,3)),this.setAttribute("normal",new we(f,3)),this.setAttribute("uv",new we(d,2));function v(){let _=new z,C=new z,S=0,R=(e-t)/i;for(let U=0;U<=r;U++){let T=[],A=U/r,b=A*(e-t)+t;for(let D=0;D<=s;D++){let w=D/s,P=w*c+a,F=Math.sin(P),O=Math.cos(P);C.x=b*F,C.y=-A*i+p,C.z=b*O,h.push(C.x,C.y,C.z),_.set(F,R,O).normalize(),f.push(_.x,_.y,_.z),d.push(w,1-A),T.push(x++)}g.push(T)}for(let U=0;U<s;U++)for(let T=0;T<r;T++){let A=g[T][U],b=g[T+1][U],D=g[T+1][U+1],w=g[T][U+1];(t>0||T!==0)&&(u.push(A,b,w),S+=3),(e>0||T!==r-1)&&(u.push(b,D,w),S+=3)}l.addGroup(m,S,0),m+=S}function M(_){let C=x,S=new vt,R=new z,U=0,T=_===!0?t:e,A=_===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,p*A,0),f.push(0,A,0),d.push(.5,.5),x++;let b=x;for(let D=0;D<=s;D++){let P=D/s*c+a,F=Math.cos(P),O=Math.sin(P);R.x=T*O,R.y=p*A,R.z=T*F,h.push(R.x,R.y,R.z),f.push(0,A,0),S.x=F*.5+.5,S.y=O*.5*A+.5,d.push(S.x,S.y),x++}for(let D=0;D<s;D++){let w=C+D,P=b+D;_===!0?u.push(P,P+1,w):u.push(P+1,P,w),U+=3}l.addGroup(m,U,_===!0?1:2),m+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ba=class n extends js{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Kc=class n extends cn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new z,_=new z,C=new z;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],_),d(e[S+2],C),c(M,_,C,v)}function c(v,M,_,C){let S=C+1,R=[];for(let U=0;U<=S;U++){R[U]=[];let T=v.clone().lerp(_,U/S),A=M.clone().lerp(_,U/S),b=S-U;for(let D=0;D<=b;D++)D===0&&U===S?R[U][D]=T:R[U][D]=T.clone().lerp(A,D/b)}for(let U=0;U<S;U++)for(let T=0;T<2*(S-U)-1;T++){let A=Math.floor(T/2);T%2===0?(f(R[U][A+1]),f(R[U+1][A]),f(R[U][A])):(f(R[U][A+1]),f(R[U+1][A+1]),f(R[U+1][A]))}}function l(v){let M=new z;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function u(){let v=new z;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=p(v)/2/Math.PI+.5,C=m(v)/Math.PI+.5;o.push(_,1-C)}x(),h()}function h(){for(let v=0;v<o.length;v+=6){let M=o[v+0],_=o[v+2],C=o[v+4],S=Math.max(M,_,C),R=Math.min(M,_,C);S>.9&&R<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),C<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function x(){let v=new z,M=new z,_=new z,C=new z,S=new vt,R=new vt,U=new vt;for(let T=0,A=0;T<r.length;T+=9,A+=6){v.set(r[T+0],r[T+1],r[T+2]),M.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),S.set(o[A+0],o[A+1]),R.set(o[A+2],o[A+3]),U.set(o[A+4],o[A+5]),C.copy(v).add(M).add(_).divideScalar(3);let b=p(C);g(S,A+0,v,b),g(R,A+2,M,b),g(U,A+4,_,b)}}function g(v,M,_,C){C<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=C/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Sa=class n extends Kc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new vt:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],o=[],a=new z,c=new me;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ao=class extends Dn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new vt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jc=class extends ao{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cf(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Fc=new z,Au=new cf,Cu=new cf,Ru=new cf,Qc=class extends Dn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Fc.subVectors(s[0],s[1]).add(s[0]),l=Fc);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Fc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),x<1e-4&&(x=g),p<1e-4&&(p=g),Au.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,x,g,p),Cu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,x,g,p),Ru.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,x,g,p)}else this.curveType==="catmullrom"&&(Au.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Cu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ru.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Au.calc(c),Cu.calc(c),Ru.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function Lx(n,t){let e=1-n;return e*e*t}function Dx(n,t){return 2*(1-n)*n*t}function Ux(n,t){return n*n*t}function ia(n,t,e,i){return Lx(n,t)+Dx(n,e)+Ux(n,i)}function Nx(n,t){let e=1-n;return e*e*e*t}function Fx(n,t){let e=1-n;return 3*e*e*n*t}function Ox(n,t){return 3*(1-n)*n*n*t}function zx(n,t){return n*n*n*t}function sa(n,t,e,i,s){return Nx(n,t)+Fx(n,e)+Ox(n,i)+zx(n,s)}var wa=class extends Dn{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(sa(t,s.x,r.x,o.x,a.x),sa(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends Dn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(sa(t,s.x,r.x,o.x,a.x),sa(t,s.y,r.y,o.y,a.y),sa(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ta=class extends Dn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Dn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Dn{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ia(t,s.x,r.x,o.x),ia(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends Dn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ia(t,s.x,r.x,o.x),ia(t,s.y,r.y,o.y),ia(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(fp(a,c.x,l.x,u.x,h.x),fp(a,c.y,l.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},zu=Object.freeze({__proto__:null,ArcCurve:jc,CatmullRomCurve3:Qc,CubicBezierCurve:wa,CubicBezierCurve3:tl,EllipseCurve:ao,LineCurve:Ta,LineCurve3:el,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:nl,SplineCurve:Aa}),il=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new zu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new zu[s.type]().fromJSON(s))}return this}},Ca=class extends il{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ta(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ea(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new wa(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Aa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new ao(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},co=class extends Ca{constructor(t){super(t),this.uuid=or(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ca().fromJSON(s))}return this}};function Bx(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=h0(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Wx(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){let d=n[f],x=n[f+1];d<a&&(a=d),x<c&&(c=x),d>u&&(u=d),x>h&&(h=x)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Ra(r,o,e,a,c,l,0),o}function h0(n,t,e,i,s){let r;if(s===eg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=dp(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=dp(o/i|0,n[o],n[o+1],r);return r&&lo(r,r.next)&&(Pa(r),r=r.next),r}function Qs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(lo(e,e.next)||Ae(e.prev,e,e.next)===0)){if(Pa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ra(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Jx(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Vx(n,i,s,r):kx(n)){t.push(c.i,n.i,l.i),Pa(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Hx(Qs(n),t),Ra(n,t,e,i,s,r,2)):o===2&&Gx(n,t,e,i,s,r):Ra(Qs(n),t,e,i,s,r,1);break}}}function kx(n){let t=n.prev,e=n,i=n.next;if(Ae(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=f&&x.y>=h&&x.y<=d&&ta(s,a,r,c,o,l,x.x,x.y)&&Ae(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Vx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ae(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),x=Math.min(u,h,f),g=Math.max(a,c,l),p=Math.max(u,h,f),m=Bu(d,x,t,e,i),v=Bu(g,p,t,e,i),M=n.prevZ,_=n.nextZ;for(;M&&M.z>=m&&_&&_.z<=v;){if(M.x>=d&&M.x<=g&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&ta(a,u,c,h,l,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=g&&_.y>=x&&_.y<=p&&_!==s&&_!==o&&ta(a,u,c,h,l,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=g&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&ta(a,u,c,h,l,f,M.x,M.y)&&Ae(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=g&&_.y>=x&&_.y<=p&&_!==s&&_!==o&&ta(a,u,c,h,l,f,_.x,_.y)&&Ae(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Hx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!lo(i,s)&&f0(i,e,e.next,s)&&Ia(i,s)&&Ia(s,i)&&(t.push(i.i,e.i,s.i),Pa(e),Pa(e.next),e=n=s),e=e.next}while(e!==n);return Qs(e)}function Gx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jx(o,a)){let c=d0(o,a);o=Qs(o,o.next),c=Qs(c,c.next),Ra(o,t,e,i,s,r,0),Ra(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Wx(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=h0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Kx(l))}s.sort(Xx);for(let r=0;r<s.length;r++)e=qx(s[r],e);return e}function Xx(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function qx(n,t){let e=Yx(n,t);if(!e)return t;let i=d0(e,n);return Qs(i,i.next),Qs(e,e.next)}function Yx(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(lo(n,e))return e;do{if(lo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&u0(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Ia(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Zx(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Zx(n,t){return Ae(n.prev,n,t.prev)<0&&Ae(t.next,n,n.next)<0}function Jx(n,t,e,i){let s=n;do s.z===0&&(s.z=Bu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,$x(s)}function $x(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Bu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Kx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function u0(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ta(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&u0(n,t,e,i,s,r,o,a)}function jx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Qx(n,t)&&(Ia(n,t)&&Ia(t,n)&&tg(n,t)&&(Ae(n.prev,n,t.prev)||Ae(n,t.prev,t))||lo(n,t)&&Ae(n.prev,n,n.next)>0&&Ae(t.prev,t,t.next)>0)}function Ae(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function lo(n,t){return n.x===t.x&&n.y===t.y}function f0(n,t,e,i){let s=zc(Ae(n,t,e)),r=zc(Ae(n,t,i)),o=zc(Ae(e,i,n)),a=zc(Ae(e,i,t));return!!(s!==r&&o!==a||s===0&&Oc(n,e,t)||r===0&&Oc(n,i,t)||o===0&&Oc(e,n,i)||a===0&&Oc(e,t,i))}function Oc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function zc(n){return n>0?1:n<0?-1:0}function Qx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&f0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Ia(n,t){return Ae(n.prev,n,n.next)<0?Ae(n,t,n.next)>=0&&Ae(n,n.prev,t)>=0:Ae(n,t,n.prev)<0||Ae(n,n.next,t)<0}function tg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function d0(n,t){let e=ku(n.i,n.x,n.y),i=ku(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function dp(n,t,e,i){let s=ku(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Pa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ku(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function eg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Vu=class{static triangulate(t,e,i=2){return Bx(t,e,i)}},qs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];pp(t),mp(i,t);let o=t.length;e.forEach(pp);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,mp(i,e[c]);let a=Vu.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function pp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function mp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var La=class n extends cn{constructor(t=new co([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ng,M,_=!1,C,S,R,U;m&&(M=m.getSpacedPoints(u),_=!0,f=!1,C=m.computeFrenetFrames(u,!1),S=new z,R=new z,U=new z),f||(p=0,d=0,x=0,g=0);let T=a.extractPoints(l),A=T.shape,b=T.holes;if(!qs.isClockWise(A)){A=A.reverse();for(let ot=0,et=b.length;ot<et;ot++){let nt=b[ot];qs.isClockWise(nt)&&(b[ot]=nt.reverse())}}function w(ot){let nt=10000000000000001e-36,tt=ot[0];for(let xt=1;xt<=ot.length;xt++){let lt=xt%ot.length,pt=ot[lt],$=pt.x-tt.x,at=pt.y-tt.y,I=$*$+at*at,E=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(tt.x),Math.abs(tt.y)),H=nt*E*E;if(I<=H){ot.splice(lt,1),xt--;continue}tt=pt}}w(A),b.forEach(w);let P=b.length,F=A;for(let ot=0;ot<P;ot++){let et=b[ot];A=A.concat(et)}function O(ot,et,nt){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),ot.clone().addScaledVector(et,nt)}let q=A.length;function G(ot,et,nt){let tt,xt,lt,pt=ot.x-et.x,$=ot.y-et.y,at=nt.x-ot.x,I=nt.y-ot.y,E=pt*pt+$*$,H=pt*I-$*at;if(Math.abs(H)>Number.EPSILON){let Y=Math.sqrt(E),rt=Math.sqrt(at*at+I*I),K=et.x-$/Y,Nt=et.y+pt/Y,mt=nt.x-I/rt,Lt=nt.y+at/rt,Dt=((mt-K)*I-(Lt-Nt)*at)/(pt*I-$*at);tt=K+pt*Dt-ot.x,xt=Nt+$*Dt-ot.y;let ht=tt*tt+xt*xt;if(ht<=2)return new vt(tt,xt);lt=Math.sqrt(ht/2)}else{let Y=!1;pt>Number.EPSILON?at>Number.EPSILON&&(Y=!0):pt<-Number.EPSILON?at<-Number.EPSILON&&(Y=!0):Math.sign($)===Math.sign(I)&&(Y=!0),Y?(tt=-$,xt=pt,lt=Math.sqrt(E)):(tt=pt,xt=$,lt=Math.sqrt(E/2))}return new vt(tt/lt,xt/lt)}let X=[];for(let ot=0,et=F.length,nt=et-1,tt=ot+1;ot<et;ot++,nt++,tt++)nt===et&&(nt=0),tt===et&&(tt=0),X[ot]=G(F[ot],F[nt],F[tt]);let it=[],ct,zt=X.concat();for(let ot=0,et=P;ot<et;ot++){let nt=b[ot];ct=[];for(let tt=0,xt=nt.length,lt=xt-1,pt=tt+1;tt<xt;tt++,lt++,pt++)lt===xt&&(lt=0),pt===xt&&(pt=0),ct[tt]=G(nt[tt],nt[lt],nt[pt]);it.push(ct),zt=zt.concat(ct)}let Kt;if(p===0)Kt=qs.triangulateShape(F,b);else{let ot=[],et=[];for(let nt=0;nt<p;nt++){let tt=nt/p,xt=d*Math.cos(tt*Math.PI/2),lt=x*Math.sin(tt*Math.PI/2)+g;for(let pt=0,$=F.length;pt<$;pt++){let at=O(F[pt],X[pt],lt);Tt(at.x,at.y,-xt),tt===0&&ot.push(at)}for(let pt=0,$=P;pt<$;pt++){let at=b[pt];ct=it[pt];let I=[];for(let E=0,H=at.length;E<H;E++){let Y=O(at[E],ct[E],lt);Tt(Y.x,Y.y,-xt),tt===0&&I.push(Y)}tt===0&&et.push(I)}}Kt=qs.triangulateShape(ot,et)}let te=Kt.length,ee=x+g;for(let ot=0;ot<q;ot++){let et=f?O(A[ot],zt[ot],ee):A[ot];_?(R.copy(C.normals[0]).multiplyScalar(et.x),S.copy(C.binormals[0]).multiplyScalar(et.y),U.copy(M[0]).add(R).add(S),Tt(U.x,U.y,U.z)):Tt(et.x,et.y,0)}for(let ot=1;ot<=u;ot++)for(let et=0;et<q;et++){let nt=f?O(A[et],zt[et],ee):A[et];_?(R.copy(C.normals[ot]).multiplyScalar(nt.x),S.copy(C.binormals[ot]).multiplyScalar(nt.y),U.copy(M[ot]).add(R).add(S),Tt(U.x,U.y,U.z)):Tt(nt.x,nt.y,h/u*ot)}for(let ot=p-1;ot>=0;ot--){let et=ot/p,nt=d*Math.cos(et*Math.PI/2),tt=x*Math.sin(et*Math.PI/2)+g;for(let xt=0,lt=F.length;xt<lt;xt++){let pt=O(F[xt],X[xt],tt);Tt(pt.x,pt.y,h+nt)}for(let xt=0,lt=b.length;xt<lt;xt++){let pt=b[xt];ct=it[xt];for(let $=0,at=pt.length;$<at;$++){let I=O(pt[$],ct[$],tt);_?Tt(I.x,I.y+M[u-1].y,M[u-1].x+nt):Tt(I.x,I.y,h+nt)}}}j(),Q();function j(){let ot=s.length/3;if(f){let et=0,nt=q*et;for(let tt=0;tt<te;tt++){let xt=Kt[tt];Rt(xt[2]+nt,xt[1]+nt,xt[0]+nt)}et=u+p*2,nt=q*et;for(let tt=0;tt<te;tt++){let xt=Kt[tt];Rt(xt[0]+nt,xt[1]+nt,xt[2]+nt)}}else{for(let et=0;et<te;et++){let nt=Kt[et];Rt(nt[2],nt[1],nt[0])}for(let et=0;et<te;et++){let nt=Kt[et];Rt(nt[0]+q*u,nt[1]+q*u,nt[2]+q*u)}}i.addGroup(ot,s.length/3-ot,0)}function Q(){let ot=s.length/3,et=0;wt(F,et),et+=F.length;for(let nt=0,tt=b.length;nt<tt;nt++){let xt=b[nt];wt(xt,et),et+=xt.length}i.addGroup(ot,s.length/3-ot,1)}function wt(ot,et){let nt=ot.length;for(;--nt>=0;){let tt=nt,xt=nt-1;xt<0&&(xt=ot.length-1);for(let lt=0,pt=u+p*2;lt<pt;lt++){let $=q*lt,at=q*(lt+1),I=et+tt+$,E=et+xt+$,H=et+xt+at,Y=et+tt+at;Yt(I,E,H,Y)}}}function Tt(ot,et,nt){c.push(ot),c.push(et),c.push(nt)}function Rt(ot,et,nt){ce(ot),ce(et),ce(nt);let tt=s.length/3,xt=v.generateTopUV(i,s,tt-3,tt-2,tt-1);N(xt[0]),N(xt[1]),N(xt[2])}function Yt(ot,et,nt,tt){ce(ot),ce(et),ce(tt),ce(et),ce(nt),ce(tt);let xt=s.length/3,lt=v.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);N(lt[0]),N(lt[1]),N(lt[3]),N(lt[1]),N(lt[2]),N(lt[3])}function ce(ot){s.push(c[ot*3+0]),s.push(c[ot*3+1]),s.push(c[ot*3+2])}function N(ot){r.push(ot.x),r.push(ot.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ig(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new zu[s.type]().fromJSON(s)),new n(i,t.options)}},ng={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new vt(r,o),new vt(a,c),new vt(l,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[s*3],d=t[s*3+1],x=t[s*3+2],g=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new vt(o,1-c),new vt(l,1-h),new vt(f,1-x),new vt(g,1-m)]:[new vt(a,1-c),new vt(u,1-h),new vt(d,1-x),new vt(p,1-m)]}};function ig(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hi=class n extends cn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],x=[],g=[],p=[];for(let m=0;m<u;m++){let v=m*f-o;for(let M=0;M<l;M++){let _=M*h-r;x.push(_,-v,0),g.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let M=v+l*m,_=v+l*(m+1),C=v+1+l*(m+1),S=v+1+l*m;d.push(M,_,S),d.push(_,C,S)}this.setIndex(d),this.setAttribute("position",new we(x,3)),this.setAttribute("normal",new we(g,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var tr=class n extends cn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new z,f=new z,d=[],x=[],g=[],p=[];for(let m=0;m<=i;m++){let v=[],M=m/i,_=0;m===0&&o===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){let S=C/e;h.x=-t*Math.cos(s+S*r)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(s+S*r)*Math.sin(o+M*a),x.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),p.push(S+_,1-M),v.push(l++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let M=u[m][v+1],_=u[m][v],C=u[m+1][v],S=u[m+1][v+1];(m!==0||o>0)&&d.push(M,_,S),(m!==i-1||c<Math.PI)&&d.push(_,C,S)}this.setIndex(d),this.setAttribute("position",new we(x,3)),this.setAttribute("normal",new we(g,3)),this.setAttribute("uv",new we(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Da=class n extends cn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new z,h=new z,f=new z;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){let g=x/s*r,p=d/i*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(g),h.y=(t+e*Math.cos(p))*Math.sin(g),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){let g=(s+1)*d+x-1,p=(s+1)*(d-1)+x-1,m=(s+1)*(d-1)+x,v=(s+1)*d+x;o.push(g,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(c,3)),this.setAttribute("uv",new we(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ua=class extends Ti{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Vt(16777215),this.specular=new Vt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var gs=class extends Ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sl=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Bc(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function sg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var er=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ol=class extends er{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Du:r=t,a=2*e-i;break;case Uu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Du:o=t,c=2*i-e;break;case Uu:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),g=x*x,p=g*x,m=-f*p+2*f*g-f*x,v=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*x+1,M=(-1-d)*p+(1.5+d)*g+.5*x,_=d*p-d*g;for(let C=0;C!==a;++C)r[C]=m*o[u+C]+v*o[l+C]+M*o[c+C]+_*o[h+C];return r}},al=class extends er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},cl=class extends er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bc(e,this.TimeBufferType),this.values=Bc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Bc(t.times,Array),values:Bc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ol(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ra:e=this.InterpolantFactoryMethodDiscrete;break;case Wc:e=this.InterpolantFactoryMethodLinear;break;case kc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ra;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&sg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let x=0;x!==i;++x){let g=e[h+x];if(g!==e[f+x]||g!==e[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Wc;var _s=class extends Un{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ra;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};ll.prototype.ValueTypeName="color";var hl=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};hl.prototype.ValueTypeName="number";var ul=class extends er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)ci.slerpFlat(r,0,o,l-a,o,l,c);return r}},Na=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Un{constructor(t,e,i){super(t,e,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ra;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Un{constructor(t,e,i,s){super(t,e,i,s)}};fl.prototype.ValueTypeName="vector";var dl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],x=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},p0=new dl,pl=class{constructor(t){this.manager=t!==void 0?t:p0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},nr=class extends ho{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Iu=new me,xp=new z,gp=new z,ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ro,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;xp.setFromMatrixPosition(t.matrixWorld),e.position.copy(xp),gp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gp),e.updateMatrixWorld(),Iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Iu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Iu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _p=new me,Qo=new z,Pu=new z,Hu=class extends ml{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Qo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Qo),Pu.copy(i.position),Pu.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Pu),i.updateMatrixWorld(),s.makeTranslation(-Qo.x,-Qo.y,-Qo.z),_p.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_p,i.coordinateSystem,i.reversedDepth)}},ys=class extends ho{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Hu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ir=class extends pa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gu=class extends ml{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ms=class extends ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Gu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var lf="\\[\\]\\.:\\/",rg=new RegExp("["+lf+"]","g"),hf="[^"+lf+"]",og="[^"+lf.replace("\\.","")+"]",ag=/((?:WC+[\/:])*)/.source.replace("WC",hf),cg=/(WCOD+)?/.source.replace("WCOD",og),lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hf),hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hf),ug=new RegExp("^"+ag+cg+lg+hg+"$"),fg=["material","materials","bones","map"],Wu=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rg,"")}static parseTrackName(t){let e=ug.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Wu;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g2=new Float32Array(1);function uf(n,t,e,i){let s=dg(i);switch(e){case Qu:return n*t;case Il:return n*t/s.components*s.byteLength;case Pl:return n*t/s.components*s.byteLength;case ef:return n*t*2/s.components*s.byteLength;case Ll:return n*t*2/s.components*s.byteLength;case tf:return n*t*3/s.components*s.byteLength;case Yn:return n*t*4/s.components*s.byteLength;case Dl:return n*t*4/s.components*s.byteLength;case Va:case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Ol:return Math.max(n,16)*Math.max(t,8)/4;case Ul:case Fl:return Math.max(n,8)*Math.max(t,8)/2;case zl:case Bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case eh:case nh:case ih:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sh:case rh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case oh:case ah:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dg(n){switch(n){case ui:case Ju:return{byteLength:1,components:1};case uo:case $u:case fo:return{byteLength:2,components:1};case Cl:case Rl:return{byteLength:2,components:4};case Ss:case Al:case fi:return{byteLength:4,components:1};case Ku:case ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function z0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function mg(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],g=h[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let g=h[d];n.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gg=`#ifdef USE_ALPHAHASH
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
#endif`,_g=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bg=`#ifdef USE_AOMAP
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
#endif`,Sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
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
#endif`,Tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ig=`#ifdef USE_BUMPMAP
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
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Og=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bg=`#define PI 3.141592653589793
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
} // validated`,kg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Hg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i1=`#ifdef USE_GRADIENTMAP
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
}`,s1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a1=`uniform bool receiveShadow;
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
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,l1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,u1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d1=`PhysicalMaterial material;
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
#endif`,p1=`struct PhysicalMaterial {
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
}`,m1=`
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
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
#endif`,g1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T1=`#if defined( USE_POINTS_UV )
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
#endif`,E1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`#ifdef USE_MORPHTARGETS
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
#endif`,L1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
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
#endif`,B1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,V1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,t_=`float getShadowMask() {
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
}`,e_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l_=`#ifdef USE_TRANSMISSION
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
#endif`,h_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x_=`uniform sampler2D t2D;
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`#ifdef ENVMAP_TYPE_CUBE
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`#include <common>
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
}`,b_=`#if DEPTH_PACKING == 3200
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
}`,S_=`#define DISTANCE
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
}`,w_=`#define DISTANCE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`uniform float scale;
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
}`,C_=`uniform vec3 diffuse;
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
}`,R_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,P_=`#define LAMBERT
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
}`,L_=`#define LAMBERT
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
}`,D_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,N_=`#define NORMAL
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
}`,F_=`#define NORMAL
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
}`,O_=`#define PHONG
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
}`,z_=`#define PHONG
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
}`,B_=`#define STANDARD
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
}`,k_=`#define STANDARD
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
}`,V_=`#define TOON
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
}`,H_=`#define TOON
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
}`,G_=`uniform float size;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,q_=`uniform vec3 color;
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
}`,Y_=`uniform float rotation;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:xg,alphahash_pars_fragment:gg,alphamap_fragment:_g,alphamap_pars_fragment:vg,alphatest_fragment:yg,alphatest_pars_fragment:Mg,aomap_fragment:bg,aomap_pars_fragment:Sg,batching_pars_vertex:wg,batching_vertex:Tg,begin_vertex:Eg,beginnormal_vertex:Ag,bsdfs:Cg,iridescence_fragment:Rg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Pg,clipping_planes_pars_fragment:Lg,clipping_planes_pars_vertex:Dg,clipping_planes_vertex:Ug,color_fragment:Ng,color_pars_fragment:Fg,color_pars_vertex:Og,color_vertex:zg,common:Bg,cube_uv_reflection_fragment:kg,defaultnormal_vertex:Vg,displacementmap_pars_vertex:Hg,displacementmap_vertex:Gg,emissivemap_fragment:Wg,emissivemap_pars_fragment:Xg,colorspace_fragment:qg,colorspace_pars_fragment:Yg,envmap_fragment:Zg,envmap_common_pars_fragment:Jg,envmap_pars_fragment:$g,envmap_pars_vertex:Kg,envmap_physical_pars_fragment:c1,envmap_vertex:jg,fog_vertex:Qg,fog_pars_vertex:t1,fog_fragment:e1,fog_pars_fragment:n1,gradientmap_pars_fragment:i1,lightmap_pars_fragment:s1,lights_lambert_fragment:r1,lights_lambert_pars_fragment:o1,lights_pars_begin:a1,lights_toon_fragment:l1,lights_toon_pars_fragment:h1,lights_phong_fragment:u1,lights_phong_pars_fragment:f1,lights_physical_fragment:d1,lights_physical_pars_fragment:p1,lights_fragment_begin:m1,lights_fragment_maps:x1,lights_fragment_end:g1,logdepthbuf_fragment:_1,logdepthbuf_pars_fragment:v1,logdepthbuf_pars_vertex:y1,logdepthbuf_vertex:M1,map_fragment:b1,map_pars_fragment:S1,map_particle_fragment:w1,map_particle_pars_fragment:T1,metalnessmap_fragment:E1,metalnessmap_pars_fragment:A1,morphinstance_vertex:C1,morphcolor_vertex:R1,morphnormal_vertex:I1,morphtarget_pars_vertex:P1,morphtarget_vertex:L1,normal_fragment_begin:D1,normal_fragment_maps:U1,normal_pars_fragment:N1,normal_pars_vertex:F1,normal_vertex:O1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:B1,clearcoat_normal_fragment_maps:k1,clearcoat_pars_fragment:V1,iridescence_pars_fragment:H1,opaque_fragment:G1,packing:W1,premultiplied_alpha_fragment:X1,project_vertex:q1,dithering_fragment:Y1,dithering_pars_fragment:Z1,roughnessmap_fragment:J1,roughnessmap_pars_fragment:$1,shadowmap_pars_fragment:K1,shadowmap_pars_vertex:j1,shadowmap_vertex:Q1,shadowmask_pars_fragment:t_,skinbase_vertex:e_,skinning_pars_vertex:n_,skinning_vertex:i_,skinnormal_vertex:s_,specularmap_fragment:r_,specularmap_pars_fragment:o_,tonemapping_fragment:a_,tonemapping_pars_fragment:c_,transmission_fragment:l_,transmission_pars_fragment:h_,uv_pars_fragment:u_,uv_pars_vertex:f_,uv_vertex:d_,worldpos_vertex:p_,background_vert:m_,background_frag:x_,backgroundCube_vert:g_,backgroundCube_frag:__,cube_vert:v_,cube_frag:y_,depth_vert:M_,depth_frag:b_,distanceRGBA_vert:S_,distanceRGBA_frag:w_,equirect_vert:T_,equirect_frag:E_,linedashed_vert:A_,linedashed_frag:C_,meshbasic_vert:R_,meshbasic_frag:I_,meshlambert_vert:P_,meshlambert_frag:L_,meshmatcap_vert:D_,meshmatcap_frag:U_,meshnormal_vert:N_,meshnormal_frag:F_,meshphong_vert:O_,meshphong_frag:z_,meshphysical_vert:B_,meshphysical_frag:k_,meshtoon_vert:V_,meshtoon_frag:H_,points_vert:G_,points_frag:W_,shadow_vert:X_,shadow_frag:q_,sprite_vert:Y_,sprite_frag:Z_},Mt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ri={basic:{uniforms:ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:ln([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:ln([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:ln([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:ln([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:ln([Mt.points,Mt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:ln([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:ln([Mt.common,Mt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:ln([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:ln([Mt.sprite,Mt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:ln([Mt.common,Mt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:ln([Mt.lights,Mt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Ri.physical={uniforms:ln([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var lh={r:0,b:0,g:0},cr=new Sn,J_=new me;function $_(n,t,e,i,s,r,o){let a=new Vt(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function x(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function g(M){let _=!1,C=x(M);C===null?m(a,c):C&&C.isColor&&(m(C,1),_=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(M,_){let C=x(_);C&&(C.isCubeTexture||C.mapping===Ba)?(u===void 0&&(u=new Be(new li(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:ar(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,R,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),cr.copy(_.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(cr)),u.material.toneMapped=ie.getTransfer(C.colorSpace)!==pe,(h!==C||f!==C.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=C,f=C.version,d=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Be(new hi(2,2),new Ln({name:"BackgroundMaterial",uniforms:ar(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ie.getTransfer(C.colorSpace)!==pe,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||f!==C.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=C,f=C.version,d=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,_){M.getRGB(lh,af(n)),i.buffers.color.setClear(lh.r,lh.g,lh.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:g,addToRenderList:p,dispose:v}}function K_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(A,b,D,w,P){let F=!1,O=h(w,D,b);r!==O&&(r=O,l(r.object)),F=d(A,w,D,P),F&&x(A,w,D,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(A,b,D,w),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return n.createVertexArray()}function l(A){return n.bindVertexArray(A)}function u(A){return n.deleteVertexArray(A)}function h(A,b,D){let w=D.wireframe===!0,P=i[A.id];P===void 0&&(P={},i[A.id]=P);let F=P[b.id];F===void 0&&(F={},P[b.id]=F);let O=F[w];return O===void 0&&(O=f(c()),F[w]=O),O}function f(A){let b=[],D=[],w=[];for(let P=0;P<e;P++)b[P]=0,D[P]=0,w[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:D,attributeDivisors:w,object:A,attributes:{},index:null}}function d(A,b,D,w){let P=r.attributes,F=b.attributes,O=0,q=D.getAttributes();for(let G in q)if(q[G].location>=0){let it=P[G],ct=F[G];if(ct===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(ct=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(ct=A.instanceColor)),it===void 0||it.attribute!==ct||ct&&it.data!==ct.data)return!0;O++}return r.attributesNum!==O||r.index!==w}function x(A,b,D,w){let P={},F=b.attributes,O=0,q=D.getAttributes();for(let G in q)if(q[G].location>=0){let it=F[G];it===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(it=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(it=A.instanceColor));let ct={};ct.attribute=it,it&&it.data&&(ct.data=it.data),P[G]=ct,O++}r.attributes=P,r.attributesNum=O,r.index=w}function g(){let A=r.newAttributes;for(let b=0,D=A.length;b<D;b++)A[b]=0}function p(A){m(A,0)}function m(A,b){let D=r.newAttributes,w=r.enabledAttributes,P=r.attributeDivisors;D[A]=1,w[A]===0&&(n.enableVertexAttribArray(A),w[A]=1),P[A]!==b&&(n.vertexAttribDivisor(A,b),P[A]=b)}function v(){let A=r.newAttributes,b=r.enabledAttributes;for(let D=0,w=b.length;D<w;D++)b[D]!==A[D]&&(n.disableVertexAttribArray(D),b[D]=0)}function M(A,b,D,w,P,F,O){O===!0?n.vertexAttribIPointer(A,b,D,P,F):n.vertexAttribPointer(A,b,D,w,P,F)}function _(A,b,D,w){g();let P=w.attributes,F=D.getAttributes(),O=b.defaultAttributeValues;for(let q in F){let G=F[q];if(G.location>=0){let X=P[q];if(X===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(X=A.instanceColor)),X!==void 0){let it=X.normalized,ct=X.itemSize,zt=t.get(X);if(zt===void 0)continue;let Kt=zt.buffer,te=zt.type,ee=zt.bytesPerElement,j=te===n.INT||te===n.UNSIGNED_INT||X.gpuType===Al;if(X.isInterleavedBufferAttribute){let Q=X.data,wt=Q.stride,Tt=X.offset;if(Q.isInstancedInterleavedBuffer){for(let Rt=0;Rt<G.locationSize;Rt++)m(G.location+Rt,Q.meshPerAttribute);A.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Rt=0;Rt<G.locationSize;Rt++)p(G.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,Kt);for(let Rt=0;Rt<G.locationSize;Rt++)M(G.location+Rt,ct/G.locationSize,te,it,wt*ee,(Tt+ct/G.locationSize*Rt)*ee,j)}else{if(X.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q,X.meshPerAttribute);A.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Q=0;Q<G.locationSize;Q++)p(G.location+Q);n.bindBuffer(n.ARRAY_BUFFER,Kt);for(let Q=0;Q<G.locationSize;Q++)M(G.location+Q,ct/G.locationSize,te,it,ct*ee,ct/G.locationSize*Q*ee,j)}}else if(O!==void 0){let it=O[q];if(it!==void 0)switch(it.length){case 2:n.vertexAttrib2fv(G.location,it);break;case 3:n.vertexAttrib3fv(G.location,it);break;case 4:n.vertexAttrib4fv(G.location,it);break;default:n.vertexAttrib1fv(G.location,it)}}}}v()}function C(){U();for(let A in i){let b=i[A];for(let D in b){let w=b[D];for(let P in w)u(w[P].object),delete w[P];delete b[D]}delete i[A]}}function S(A){if(i[A.id]===void 0)return;let b=i[A.id];for(let D in b){let w=b[D];for(let P in w)u(w[P].object),delete w[P];delete b[D]}delete i[A.id]}function R(A){for(let b in i){let D=i[b];if(D[A.id]===void 0)continue;let w=D[A.id];for(let P in w)u(w[P].object),delete w[P];delete D[A.id]}}function U(){T(),o=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:T,dispose:C,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:p,disableUnusedAttributes:v}}function j_(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];e.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let x=0;for(let g=0;g<h;g++)x+=u[g]*f[g];e.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Q_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Yn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let U=R===fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ui&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==fi&&!U)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:C,maxSamples:S}}function tv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new bi,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||x===null||x.length===0||r&&!p)r?u(null):l();else{let v=r?0:i,M=v*4,_=m.clippingState||null;c.value=_,_=u(x,f,M,d);for(let C=0;C!==M;++C)_[C]=e[C];m.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,x){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=c.value,x!==!0||p===null){let m=d+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,_=d;M!==g;++M,_+=4)o.copy(h[M]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function ev(n){let t=new WeakMap;function e(o,a){return a===wl?o.mapping=sr:a===Tl&&(o.mapping=rr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===wl||a===Tl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Jc(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var _o=4,m0=[.125,.215,.35,.446,.526,.582],ur=20,ff=new ir,x0=new Vt,df=null,pf=0,mf=0,xf=!1,hr=(1+Math.sqrt(5))/2,go=1/hr,g0=[new z(-hr,go,0),new z(hr,go,0),new z(-go,0,hr),new z(go,0,hr),new z(0,hr,-go),new z(0,hr,go),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],nv=new z,fh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=nv}=r;df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(df,pf,mf),this._renderer.xr.enabled=xf,t.scissorTest=!1,hh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:fo,format:Yn,colorSpace:Js,depthBuffer:!1},s=_0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_0(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iv(r)),this._blurMaterial=sv(r,t,e)}return s}_compileMaterial(t){let e=new Be(this._lodPlanes[0],t);this._renderer.compile(e,ff)}_sceneToCubeUV(t,e,i,s,r){let c=new Qe(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(x0),h.toneMapping=Ji,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let g=new Ei({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),p=new Be(new li,g),m=!1,v=t.background;v?v.isColor&&(g.color.copy(v),t.background=null,m=!0):(g.color.copy(x0),m=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let C=this._cubeSize;hh(s,_*C,M>2?C:0,C,C),h.setRenderTarget(s),m&&h.render(p,c),h.render(t,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===sr||t.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=v0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;hh(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ff)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=g0[(s-r-1)%g0.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Be(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ur-1),g=r/x,p=isFinite(r)?1+Math.floor(u*g):ur;p>ur&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ur}`);let m=[],v=0;for(let R=0;R<ur;++R){let U=R/g,T=Math.exp(-U*U/2);m.push(T),R===0?v+=T:R<p&&(v+=2*T)}for(let R=0;R<m.length;R++)m[R]=m[R]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=x,f.mipInt.value=M-i;let _=this._sizeLods[s],C=3*_*(s>M-_o?s-M+_o:0),S=4*(this._cubeSize-_);hh(e,C,S,3*_,2*_),c.setRenderTarget(e),c.render(h,ff)}};function iv(n){let t=[],e=[],i=[],s=n,r=n-_o+1+m0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-_o?c=m0[o-n+_o-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,g=3,p=2,m=1,v=new Float32Array(g*x*d),M=new Float32Array(p*x*d),_=new Float32Array(m*x*d);for(let S=0;S<d;S++){let R=S%3*2/3-1,U=S>2?0:-1,T=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];v.set(T,g*x*S),M.set(f,p*x*S);let A=[S,S,S,S,S,S];_.set(A,m*x*S)}let C=new cn;C.setAttribute("position",new an(v,g)),C.setAttribute("uv",new an(M,p)),C.setAttribute("faceIndex",new an(_,m)),t.push(C),s>_o&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _0(n,t,e){let i=new Si(n,t,e);return i.texture.mapping=Ba,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hh(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function sv(n,t,e){let i=new Float32Array(ur),s=new z(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ef(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function v0(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ef(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function y0(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ef(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Ef(){return`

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
	`}function rv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===wl||c===Tl,u=c===sr||c===rr;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new fh(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new fh(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function ov(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&no("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function av(n,t,e,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,x=h.attributes.position,g=0;if(d!==null){let v=d.array;g=d.version;for(let M=0,_=v.length;M<_;M+=3){let C=v[M+0],S=v[M+1],R=v[M+2];f.push(C,S,S,R,R,C)}}else if(x!==void 0){let v=x.array;g=x.version;for(let M=0,_=v.length/3-1;M<_;M+=3){let C=M+0,S=M+1,R=M+2;f.push(C,S,S,R,R,C)}}else return;let p=new(of(f)?da:fa)(f,1);p.version=g;let m=r.get(h);m&&t.remove(m),r.set(h,p)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function cv(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,x){x!==0&&(n.drawElementsInstanced(i,d,r,f*o,x),e.update(d,i,x))}function u(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,x);let p=0;for(let m=0;m<x;m++)p+=d[m];e.update(p,i,1)}function h(f,d,x,g){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,g,0,x);let m=0;for(let v=0;v<x;v++)m+=d[v]*g[v];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function lv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function hv(n,t,e){let i=new WeakMap,s=new de;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let T=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let _=a.attributes.position.count*M,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let S=new Float32Array(_*C*4*h),R=new la(S,_,C,h);R.type=fi,R.needsUpdate=!0;let U=M*4;for(let A=0;A<h;A++){let b=p[A],D=m[A],w=v[A],P=_*C*4*A;for(let F=0;F<b.count;F++){let O=F*U;d===!0&&(s.fromBufferAttribute(b,F),S[P+O+0]=s.x,S[P+O+1]=s.y,S[P+O+2]=s.z,S[P+O+3]=0),x===!0&&(s.fromBufferAttribute(D,F),S[P+O+4]=s.x,S[P+O+5]=s.y,S[P+O+6]=s.z,S[P+O+7]=0),g===!0&&(s.fromBufferAttribute(w,F),S[P+O+8]=s.x,S[P+O+9]=s.y,S[P+O+10]=s.z,S[P+O+11]=w.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new vt(_,C)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function uv(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var B0=new mn,M0=new ya(1,1),k0=new la,V0=new Yc,H0=new ma,b0=[],S0=[],w0=new Float32Array(16),T0=new Float32Array(9),E0=new Float32Array(4);function yo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=b0[s];if(r===void 0&&(r=new Float32Array(s),b0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ph(n,t){let e=S0[t];e===void 0&&(e=new Int32Array(t),S0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function fv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function xv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,i))return;E0.set(i),n.uniformMatrix2fv(this.addr,!1,E0),Ve(e,i)}}function gv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,i))return;T0.set(i),n.uniformMatrix3fv(this.addr,!1,T0),Ve(e,i)}}function _v(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,i))return;w0.set(i),n.uniformMatrix4fv(this.addr,!1,w0),Ve(e,i)}}function vv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function Mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function Sv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function Av(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(M0.compareFunction=nf,r=M0):r=B0,e.setTexture2D(t||r,s)}function Cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||V0,s)}function Rv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||H0,s)}function Iv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||k0,s)}function Pv(n){switch(n){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return xv;case 35675:return gv;case 35676:return _v;case 5124:case 35670:return vv;case 35667:case 35671:return yv;case 35668:case 35672:return Mv;case 35669:case 35673:return bv;case 5125:return Sv;case 36294:return wv;case 36295:return Tv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Lv(n,t){n.uniform1fv(this.addr,t)}function Dv(n,t){let e=yo(t,this.size,2);n.uniform2fv(this.addr,e)}function Uv(n,t){let e=yo(t,this.size,3);n.uniform3fv(this.addr,e)}function Nv(n,t){let e=yo(t,this.size,4);n.uniform4fv(this.addr,e)}function Fv(n,t){let e=yo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ov(n,t){let e=yo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function zv(n,t){let e=yo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Bv(n,t){n.uniform1iv(this.addr,t)}function kv(n,t){n.uniform2iv(this.addr,t)}function Vv(n,t){n.uniform3iv(this.addr,t)}function Hv(n,t){n.uniform4iv(this.addr,t)}function Gv(n,t){n.uniform1uiv(this.addr,t)}function Wv(n,t){n.uniform2uiv(this.addr,t)}function Xv(n,t){n.uniform3uiv(this.addr,t)}function qv(n,t){n.uniform4uiv(this.addr,t)}function Yv(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||B0,r[o])}function Zv(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||V0,r[o])}function Jv(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||H0,r[o])}function $v(n,t,e){let i=this.cache,s=t.length,r=ph(e,s);ke(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||k0,r[o])}function Kv(n){switch(n){case 5126:return Lv;case 35664:return Dv;case 35665:return Uv;case 35666:return Nv;case 35674:return Fv;case 35675:return Ov;case 35676:return zv;case 5124:case 35670:return Bv;case 35667:case 35671:return kv;case 35668:case 35672:return Vv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return $v}}var _f=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Pv(e.type)}},vf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Kv(e.type)}},yf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},gf=/(\w+)(\])?(\[|\.)?/g;function A0(n,t){n.seq.push(t),n.map[t.id]=t}function jv(n,t,e){let i=n.name,s=i.length;for(gf.lastIndex=0;;){let r=gf.exec(i),o=gf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){A0(e,l===void 0?new _f(a,n,t):new vf(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new yf(a),A0(e,h)),e=h}}}var vo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);jv(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function C0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Qv=37297,ty=0;function ey(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var R0=new Zt;function ny(n){ie._getMatrix(R0,ie.workingColorSpace,n);let t=`mat3( ${R0.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case oa:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function I0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ey(n.getShaderSource(t),a)}else return r}function iy(n,t){let e=ny(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sy(n,t){let e;switch(t){case Hp:e="Linear";break;case Gp:e="Reinhard";break;case Wp:e="Cineon";break;case Xp:e="ACESFilmic";break;case Yp:e="AgX";break;case Zp:e="Neutral";break;case qp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uh=new z;function ry(){ie.getLuminanceCoefficients(uh);let n=uh.x.toFixed(4),t=uh.y.toFixed(4),e=uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function oy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xa).join(`
`)}function ay(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Xa(n){return n!==""}function P0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function L0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mf(n){return n.replace(ly,uy)}var hy=new Map;function uy(n,t){let e=$t[t];if(e===void 0){let i=hy.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Mf(e)}var fy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function D0(n){return n.replace(fy,dy)}function dy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function U0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function py(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Fa?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Mp?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function my(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case sr:case rr:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xy(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case rr:t="ENVMAP_MODE_REFRACTION";break}return t}function gy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case za:t="ENVMAP_BLENDING_MULTIPLY";break;case kp:t="ENVMAP_BLENDING_MIX";break;case Vp:t="ENVMAP_BLENDING_ADD";break}return t}function _y(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function vy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=py(e),l=my(e),u=xy(e),h=gy(e),f=_y(e),d=oy(e),x=ay(r),g=s.createProgram(),p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Xa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Xa).join(`
`),m.length>0&&(m+=`
`)):(p=[U0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xa).join(`
`),m=[U0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?$t.tonemapping_pars_fragment:"",e.toneMapping!==Ji?sy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,iy("linearToOutputTexel",e.outputColorSpace),ry(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xa).join(`
`)),o=Mf(o),o=P0(o,e),o=L0(o,e),a=Mf(a),a=P0(a,e),a=L0(a,e),o=D0(o),a=D0(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=v+p+o,_=v+m+a,C=C0(s,s.VERTEX_SHADER,M),S=C0(s,s.FRAGMENT_SHADER,_);s.attachShader(g,C),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function R(b){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",w=s.getShaderInfoLog(C)||"",P=s.getShaderInfoLog(S)||"",F=D.trim(),O=w.trim(),q=P.trim(),G=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,C,S);else{let it=I0(s,C,"vertex"),ct=I0(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+F+`
`+it+`
`+ct)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||q==="")&&(X=!1);X&&(b.diagnostics={runnable:G,programLog:F,vertexShader:{log:O,prefix:p},fragmentShader:{log:q,prefix:m}})}s.deleteShader(C),s.deleteShader(S),U=new vo(s,g),T=cy(s,g)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(g,Qv)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ty++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=S,this}var yy=0,bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Sf(t),e.set(t,i)),i}},Sf=class{constructor(t){this.id=yy++,this.code=t,this.usedTimes=0}};function My(n,t,e,i,s,r,o){let a=new ua,c=new bf,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return l.add(T),T===0?"uv":`uv${T}`}function p(T,A,b,D,w){let P=D.fog,F=w.geometry,O=T.isMeshStandardMaterial?D.environment:null,q=(T.isMeshStandardMaterial?e:t).get(T.envMap||O),G=q&&q.mapping===Ba?q.image.height:null,X=x[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let it=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ct=it!==void 0?it.length:0,zt=0;F.morphAttributes.position!==void 0&&(zt=1),F.morphAttributes.normal!==void 0&&(zt=2),F.morphAttributes.color!==void 0&&(zt=3);let Kt,te,ee,j;if(X){let le=Ri[X];Kt=le.vertexShader,te=le.fragmentShader}else Kt=T.vertexShader,te=T.fragmentShader,c.update(T),ee=c.getVertexShaderID(T),j=c.getFragmentShaderID(T);let Q=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Tt=w.isInstancedMesh===!0,Rt=w.isBatchedMesh===!0,Yt=!!T.map,ce=!!T.matcap,N=!!q,ot=!!T.aoMap,et=!!T.lightMap,nt=!!T.bumpMap,tt=!!T.normalMap,xt=!!T.displacementMap,lt=!!T.emissiveMap,pt=!!T.metalnessMap,$=!!T.roughnessMap,at=T.anisotropy>0,I=T.clearcoat>0,E=T.dispersion>0,H=T.iridescence>0,Y=T.sheen>0,rt=T.transmission>0,K=at&&!!T.anisotropyMap,Nt=I&&!!T.clearcoatMap,mt=I&&!!T.clearcoatNormalMap,Lt=I&&!!T.clearcoatRoughnessMap,Dt=H&&!!T.iridescenceMap,ht=H&&!!T.iridescenceThicknessMap,Et=Y&&!!T.sheenColorMap,Gt=Y&&!!T.sheenRoughnessMap,Ft=!!T.specularMap,bt=!!T.specularColorMap,Jt=!!T.specularIntensityMap,k=rt&&!!T.transmissionMap,dt=rt&&!!T.thicknessMap,_t=!!T.gradientMap,It=!!T.alphaMap,ut=T.alphaTest>0,st=!!T.alphaHash,Ut=!!T.extensions,qt=Ji;T.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(qt=n.toneMapping);let ve={shaderID:X,shaderType:T.type,shaderName:T.name,vertexShader:Kt,fragmentShader:te,defines:T.defines,customVertexShaderID:ee,customFragmentShaderID:j,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Rt,batchingColor:Rt&&w._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&w.instanceColor!==null,instancingMorph:Tt&&w.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Js,alphaToCoverage:!!T.alphaToCoverage,map:Yt,matcap:ce,envMap:N,envMapMode:N&&q.mapping,envMapCubeUVHeight:G,aoMap:ot,lightMap:et,bumpMap:nt,normalMap:tt,displacementMap:f&&xt,emissiveMap:lt,normalMapObjectSpace:tt&&T.normalMapType===jp,normalMapTangentSpace:tt&&T.normalMapType===ch,metalnessMap:pt,roughnessMap:$,anisotropy:at,anisotropyMap:K,clearcoat:I,clearcoatMap:Nt,clearcoatNormalMap:mt,clearcoatRoughnessMap:Lt,dispersion:E,iridescence:H,iridescenceMap:Dt,iridescenceThicknessMap:ht,sheen:Y,sheenColorMap:Et,sheenRoughnessMap:Gt,specularMap:Ft,specularColorMap:bt,specularIntensityMap:Jt,transmission:rt,transmissionMap:k,thicknessMap:dt,gradientMap:_t,opaque:T.transparent===!1&&T.blending===Xi&&T.alphaToCoverage===!1,alphaMap:It,alphaTest:ut,alphaHash:st,combine:T.combine,mapUv:Yt&&g(T.map.channel),aoMapUv:ot&&g(T.aoMap.channel),lightMapUv:et&&g(T.lightMap.channel),bumpMapUv:nt&&g(T.bumpMap.channel),normalMapUv:tt&&g(T.normalMap.channel),displacementMapUv:xt&&g(T.displacementMap.channel),emissiveMapUv:lt&&g(T.emissiveMap.channel),metalnessMapUv:pt&&g(T.metalnessMap.channel),roughnessMapUv:$&&g(T.roughnessMap.channel),anisotropyMapUv:K&&g(T.anisotropyMap.channel),clearcoatMapUv:Nt&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:mt&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&g(T.sheenRoughnessMap.channel),specularMapUv:Ft&&g(T.specularMap.channel),specularColorMapUv:bt&&g(T.specularColorMap.channel),specularIntensityMapUv:Jt&&g(T.specularIntensityMap.channel),transmissionMapUv:k&&g(T.transmissionMap.channel),thicknessMapUv:dt&&g(T.thicknessMap.channel),alphaMapUv:It&&g(T.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(tt||at),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!F.attributes.uv&&(Yt||It),fog:!!P,useFog:T.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:wt,skinning:w.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:zt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:Yt&&T.map.isVideoTexture===!0&&ie.getTransfer(T.map.colorSpace)===pe,decodeVideoTextureEmissive:lt&&T.emissiveMap.isVideoTexture===!0&&ie.getTransfer(T.emissiveMap.colorSpace)===pe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Ci,flipSided:T.side===en,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ut&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&T.extensions.multiDraw===!0||Rt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function m(T){let A=[];if(T.shaderID?A.push(T.shaderID):(A.push(T.customVertexShaderID),A.push(T.customFragmentShaderID)),T.defines!==void 0)for(let b in T.defines)A.push(b),A.push(T.defines[b]);return T.isRawShaderMaterial===!1&&(v(A,T),M(A,T),A.push(n.outputColorSpace)),A.push(T.customProgramCacheKey),A.join()}function v(T,A){T.push(A.precision),T.push(A.outputColorSpace),T.push(A.envMapMode),T.push(A.envMapCubeUVHeight),T.push(A.mapUv),T.push(A.alphaMapUv),T.push(A.lightMapUv),T.push(A.aoMapUv),T.push(A.bumpMapUv),T.push(A.normalMapUv),T.push(A.displacementMapUv),T.push(A.emissiveMapUv),T.push(A.metalnessMapUv),T.push(A.roughnessMapUv),T.push(A.anisotropyMapUv),T.push(A.clearcoatMapUv),T.push(A.clearcoatNormalMapUv),T.push(A.clearcoatRoughnessMapUv),T.push(A.iridescenceMapUv),T.push(A.iridescenceThicknessMapUv),T.push(A.sheenColorMapUv),T.push(A.sheenRoughnessMapUv),T.push(A.specularMapUv),T.push(A.specularColorMapUv),T.push(A.specularIntensityMapUv),T.push(A.transmissionMapUv),T.push(A.thicknessMapUv),T.push(A.combine),T.push(A.fogExp2),T.push(A.sizeAttenuation),T.push(A.morphTargetsCount),T.push(A.morphAttributeCount),T.push(A.numDirLights),T.push(A.numPointLights),T.push(A.numSpotLights),T.push(A.numSpotLightMaps),T.push(A.numHemiLights),T.push(A.numRectAreaLights),T.push(A.numDirLightShadows),T.push(A.numPointLightShadows),T.push(A.numSpotLightShadows),T.push(A.numSpotLightShadowsWithMaps),T.push(A.numLightProbes),T.push(A.shadowMapType),T.push(A.toneMapping),T.push(A.numClippingPlanes),T.push(A.numClipIntersection),T.push(A.depthPacking)}function M(T,A){a.disableAll(),A.supportsVertexTextures&&a.enable(0),A.instancing&&a.enable(1),A.instancingColor&&a.enable(2),A.instancingMorph&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),A.dispersion&&a.enable(20),A.batchingColor&&a.enable(21),A.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),T.push(a.mask)}function _(T){let A=x[T.type],b;if(A){let D=Ri[A];b=l0.clone(D.uniforms)}else b=T.uniforms;return b}function C(T,A){let b;for(let D=0,w=u.length;D<w;D++){let P=u[D];if(P.cacheKey===A){b=P,++b.usedTimes;break}}return b===void 0&&(b=new vy(n,A,T,r),u.push(b)),b}function S(T){if(--T.usedTimes===0){let A=u.indexOf(T);u[A]=u[u.length-1],u.pop(),T.destroy()}}function R(T){c.remove(T)}function U(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:C,releaseProgram:S,releaseShaderCache:R,programs:u,dispose:U}}function by(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Sy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function N0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function F0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,d,x,g,p){let m=n[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:g,group:p},n[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=g,m.group=p),t++,m}function a(h,f,d,x,g,p){let m=o(h,f,d,x,g,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(h,f,d,x,g,p){let m=o(h,f,d,x,g,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,f){e.length>1&&e.sort(h||Sy),i.length>1&&i.sort(f||N0),s.length>1&&s.sort(f||N0)}function u(){for(let h=t,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function wy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new F0,n.set(i,[o])):s>=r.length?(o=new F0,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ty(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Vt};break;case"SpotLight":e={position:new z,direction:new z,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function Ey(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ay=0;function Cy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ry(n){let t=new Ty,e=Ey(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let s=new z,r=new me,o=new me;function a(l){let u=0,h=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,x=0,g=0,p=0,m=0,v=0,M=0,_=0,C=0,S=0,R=0;l.sort(Cy);for(let T=0,A=l.length;T<A;T++){let b=l[T],D=b.color,w=b.intensity,P=b.distance,F=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=D.r*w,h+=D.g*w,f+=D.b*w;else if(b.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(b.sh.coefficients[O],w);R++}else if(b.isDirectionalLight){let O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let q=b.shadow,G=e.get(b);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=b.shadow.matrix,v++}i.directional[d]=O,d++}else if(b.isSpotLight){let O=t.get(b);O.position.setFromMatrixPosition(b.matrixWorld),O.color.copy(D).multiplyScalar(w),O.distance=P,O.coneCos=Math.cos(b.angle),O.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),O.decay=b.decay,i.spot[g]=O;let q=b.shadow;if(b.map&&(i.spotLightMap[C]=b.map,C++,q.updateMatrices(b),b.castShadow&&S++),i.spotLightMatrix[g]=q.matrix,b.castShadow){let G=e.get(b);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,i.spotShadow[g]=G,i.spotShadowMap[g]=F,_++}g++}else if(b.isRectAreaLight){let O=t.get(b);O.color.copy(D).multiplyScalar(w),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),i.rectArea[p]=O,p++}else if(b.isPointLight){let O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),O.distance=b.distance,O.decay=b.decay,b.castShadow){let q=b.shadow,G=e.get(b);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,i.pointShadow[x]=G,i.pointShadowMap[x]=F,i.pointShadowMatrix[x]=b.shadow.matrix,M++}i.point[x]=O,x++}else if(b.isHemisphereLight){let O=t.get(b);O.skyColor.copy(b.color).multiplyScalar(w),O.groundColor.copy(b.groundColor).multiplyScalar(w),i.hemi[m]=O,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Mt.LTC_FLOAT_1,i.rectAreaLTC2=Mt.LTC_FLOAT_2):(i.rectAreaLTC1=Mt.LTC_HALF_1,i.rectAreaLTC2=Mt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let U=i.hash;(U.directionalLength!==d||U.pointLength!==x||U.spotLength!==g||U.rectAreaLength!==p||U.hemiLength!==m||U.numDirectionalShadows!==v||U.numPointShadows!==M||U.numSpotShadows!==_||U.numSpotMaps!==C||U.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=p,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=_+C-S,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,U.directionalLength=d,U.pointLength=x,U.spotLength=g,U.rectAreaLength=p,U.hemiLength=m,U.numDirectionalShadows=v,U.numPointShadows=M,U.numSpotShadows=_,U.numSpotMaps=C,U.numLightProbes=R,i.version=Ay++)}function c(l,u){let h=0,f=0,d=0,x=0,g=0,p=u.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let M=l[m];if(M.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),h++}else if(M.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(M.isRectAreaLight){let _=i.rectArea[x];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let _=i.hemi[g];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function O0(n){let t=new Ry(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Iy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new O0(n),t.set(s,[a])):r>=o.length?(a=new O0(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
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
}`;function Dy(n,t,e){let i=new ro,s=new vt,r=new vt,o=new de,a=new sl({depthPacking:Kp}),c=new rl,l={},u=e.maxTextureSize,h={[Wi]:en,[en]:Wi,[Ci]:Ci},f=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Py,fragmentShader:Ly}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new cn;x.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Be(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let m=this.type;this.render=function(S,R,U){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let T=n.getRenderTarget(),A=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Zi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let w=m!==Ai&&this.type===Ai,P=m===Ai&&this.type!==Ai;for(let F=0,O=S.length;F<O;F++){let q=S[F],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let X=G.getFrameExtents();if(s.multiply(X),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,G.mapSize.y=r.y)),G.map===null||w===!0||P===!0){let ct=this.type!==Ai?{minFilter:bn,magFilter:bn}:{};G.map!==null&&G.map.dispose(),G.map=new Si(s.x,s.y,ct),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let it=G.getViewportCount();for(let ct=0;ct<it;ct++){let zt=G.getViewport(ct);o.set(r.x*zt.x,r.y*zt.y,r.x*zt.z,r.y*zt.w),D.viewport(o),G.updateMatrices(q,ct),i=G.getFrustum(),_(R,U,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===Ai&&v(G,U),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(T,A,b)};function v(S,R){let U=t.update(g);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Si(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(R,null,U,f,g,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(R,null,U,d,g,null)}function M(S,R,U,T){let A=null,b=U.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(b!==void 0)A=b;else if(A=U.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=A.uuid,w=R.uuid,P=l[D];P===void 0&&(P={},l[D]=P);let F=P[w];F===void 0&&(F=A.clone(),P[w]=F,R.addEventListener("dispose",C)),A=F}if(A.visible=R.visible,A.wireframe=R.wireframe,T===Ai?A.side=R.shadowSide!==null?R.shadowSide:R.side:A.side=R.shadowSide!==null?R.shadowSide:h[R.side],A.alphaMap=R.alphaMap,A.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,A.map=R.map,A.clipShadows=R.clipShadows,A.clippingPlanes=R.clippingPlanes,A.clipIntersection=R.clipIntersection,A.displacementMap=R.displacementMap,A.displacementScale=R.displacementScale,A.displacementBias=R.displacementBias,A.wireframeLinewidth=R.wireframeLinewidth,A.linewidth=R.linewidth,U.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=n.properties.get(A);D.light=U}return A}function _(S,R,U,T,A){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Ai)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,S.matrixWorld);let w=t.update(S),P=S.material;if(Array.isArray(P)){let F=w.groups;for(let O=0,q=F.length;O<q;O++){let G=F[O],X=P[G.materialIndex];if(X&&X.visible){let it=M(S,X,T,A);S.onBeforeShadow(n,S,R,U,w,it,G),n.renderBufferDirect(U,null,w,it,S,G),S.onAfterShadow(n,S,R,U,w,it,G)}}}else if(P.visible){let F=M(S,P,T,A);S.onBeforeShadow(n,S,R,U,w,F,null),n.renderBufferDirect(U,null,w,F,S,null),S.onAfterShadow(n,S,R,U,w,F,null)}}let D=S.children;for(let w=0,P=D.length;w<P;w++)_(D[w],R,U,T,A)}function C(S){S.target.removeEventListener("dispose",C);for(let U in l){let T=l[U],A=S.target.uuid;A in T&&(T[A].dispose(),delete T[A])}}}var Uy={[gl]:_l,[vl]:bl,[yl]:Sl,[Ys]:Ml,[_l]:gl,[bl]:vl,[Sl]:yl,[Ml]:Ys};function Ny(n,t){function e(){let k=!1,dt=new de,_t=null,It=new de(0,0,0,0);return{setMask:function(ut){_t!==ut&&!k&&(n.colorMask(ut,ut,ut,ut),_t=ut)},setLocked:function(ut){k=ut},setClear:function(ut,st,Ut,qt,ve){ve===!0&&(ut*=qt,st*=qt,Ut*=qt),dt.set(ut,st,Ut,qt),It.equals(dt)===!1&&(n.clearColor(ut,st,Ut,qt),It.copy(dt))},reset:function(){k=!1,_t=null,It.set(-1,0,0,0)}}}function i(){let k=!1,dt=!1,_t=null,It=null,ut=null;return{setReversed:function(st){if(dt!==st){let Ut=t.get("EXT_clip_control");st?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),dt=st;let qt=ut;ut=null,this.setClear(qt)}},getReversed:function(){return dt},setTest:function(st){st?Q(n.DEPTH_TEST):wt(n.DEPTH_TEST)},setMask:function(st){_t!==st&&!k&&(n.depthMask(st),_t=st)},setFunc:function(st){if(dt&&(st=Uy[st]),It!==st){switch(st){case gl:n.depthFunc(n.NEVER);break;case _l:n.depthFunc(n.ALWAYS);break;case vl:n.depthFunc(n.LESS);break;case Ys:n.depthFunc(n.LEQUAL);break;case yl:n.depthFunc(n.EQUAL);break;case Ml:n.depthFunc(n.GEQUAL);break;case bl:n.depthFunc(n.GREATER);break;case Sl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}It=st}},setLocked:function(st){k=st},setClear:function(st){ut!==st&&(dt&&(st=1-st),n.clearDepth(st),ut=st)},reset:function(){k=!1,_t=null,It=null,ut=null,dt=!1}}}function s(){let k=!1,dt=null,_t=null,It=null,ut=null,st=null,Ut=null,qt=null,ve=null;return{setTest:function(le){k||(le?Q(n.STENCIL_TEST):wt(n.STENCIL_TEST))},setMask:function(le){dt!==le&&!k&&(n.stencilMask(le),dt=le)},setFunc:function(le,Ui,gi){(_t!==le||It!==Ui||ut!==gi)&&(n.stencilFunc(le,Ui,gi),_t=le,It=Ui,ut=gi)},setOp:function(le,Ui,gi){(st!==le||Ut!==Ui||qt!==gi)&&(n.stencilOp(le,Ui,gi),st=le,Ut=Ui,qt=gi)},setLocked:function(le){k=le},setClear:function(le){ve!==le&&(n.clearStencil(le),ve=le)},reset:function(){k=!1,dt=null,_t=null,It=null,ut=null,st=null,Ut=null,qt=null,ve=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],x=null,g=!1,p=null,m=null,v=null,M=null,_=null,C=null,S=null,R=new Vt(0,0,0),U=0,T=!1,A=null,b=null,D=null,w=null,P=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=q>=2);let X=null,it={},ct=n.getParameter(n.SCISSOR_BOX),zt=n.getParameter(n.VIEWPORT),Kt=new de().fromArray(ct),te=new de().fromArray(zt);function ee(k,dt,_t,It){let ut=new Uint8Array(4),st=n.createTexture();n.bindTexture(k,st),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<_t;Ut++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(dt,0,n.RGBA,1,1,It,0,n.RGBA,n.UNSIGNED_BYTE,ut):n.texImage2D(dt+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ut);return st}let j={};j[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Ys),nt(!1),tt(Xu),Q(n.CULL_FACE),ot(Zi);function Q(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function wt(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function Tt(k,dt){return h[k]!==dt?(n.bindFramebuffer(k,dt),h[k]=dt,k===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=dt),k===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=dt),!0):!1}function Rt(k,dt){let _t=d,It=!1;if(k){_t=f.get(dt),_t===void 0&&(_t=[],f.set(dt,_t));let ut=k.textures;if(_t.length!==ut.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let st=0,Ut=ut.length;st<Ut;st++)_t[st]=n.COLOR_ATTACHMENT0+st;_t.length=ut.length,It=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,It=!0);It&&n.drawBuffers(_t)}function Yt(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let ce={[xs]:n.FUNC_ADD,[Sp]:n.FUNC_SUBTRACT,[wp]:n.FUNC_REVERSE_SUBTRACT};ce[Tp]=n.MIN,ce[Ep]=n.MAX;let N={[Ap]:n.ZERO,[Cp]:n.ONE,[Rp]:n.SRC_COLOR,[Vc]:n.SRC_ALPHA,[Np]:n.SRC_ALPHA_SATURATE,[Dp]:n.DST_COLOR,[Pp]:n.DST_ALPHA,[Ip]:n.ONE_MINUS_SRC_COLOR,[Hc]:n.ONE_MINUS_SRC_ALPHA,[Up]:n.ONE_MINUS_DST_COLOR,[Lp]:n.ONE_MINUS_DST_ALPHA,[Fp]:n.CONSTANT_COLOR,[Op]:n.ONE_MINUS_CONSTANT_COLOR,[zp]:n.CONSTANT_ALPHA,[Bp]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(k,dt,_t,It,ut,st,Ut,qt,ve,le){if(k===Zi){g===!0&&(wt(n.BLEND),g=!1);return}if(g===!1&&(Q(n.BLEND),g=!0),k!==bp){if(k!==p||le!==T){if((m!==xs||_!==xs)&&(n.blendEquation(n.FUNC_ADD),m=xs,_=xs),le)switch(k){case Xi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oa:n.blendFunc(n.ONE,n.ONE);break;case qu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,M=null,C=null,S=null,R.set(0,0,0),U=0,p=k,T=le}return}ut=ut||dt,st=st||_t,Ut=Ut||It,(dt!==m||ut!==_)&&(n.blendEquationSeparate(ce[dt],ce[ut]),m=dt,_=ut),(_t!==v||It!==M||st!==C||Ut!==S)&&(n.blendFuncSeparate(N[_t],N[It],N[st],N[Ut]),v=_t,M=It,C=st,S=Ut),(qt.equals(R)===!1||ve!==U)&&(n.blendColor(qt.r,qt.g,qt.b,ve),R.copy(qt),U=ve),p=k,T=!1}function et(k,dt){k.side===Ci?wt(n.CULL_FACE):Q(n.CULL_FACE);let _t=k.side===en;dt&&(_t=!_t),nt(_t),k.blending===Xi&&k.transparent===!1?ot(Zi):ot(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let It=k.stencilWrite;a.setTest(It),It&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),lt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):wt(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(k){A!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),A=k)}function tt(k){k!==vp?(Q(n.CULL_FACE),k!==b&&(k===Xu?n.cullFace(n.BACK):k===yp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):wt(n.CULL_FACE),b=k}function xt(k){k!==D&&(O&&n.lineWidth(k),D=k)}function lt(k,dt,_t){k?(Q(n.POLYGON_OFFSET_FILL),(w!==dt||P!==_t)&&(n.polygonOffset(dt,_t),w=dt,P=_t)):wt(n.POLYGON_OFFSET_FILL)}function pt(k){k?Q(n.SCISSOR_TEST):wt(n.SCISSOR_TEST)}function $(k){k===void 0&&(k=n.TEXTURE0+F-1),X!==k&&(n.activeTexture(k),X=k)}function at(k,dt,_t){_t===void 0&&(X===null?_t=n.TEXTURE0+F-1:_t=X);let It=it[_t];It===void 0&&(It={type:void 0,texture:void 0},it[_t]=It),(It.type!==k||It.texture!==dt)&&(X!==_t&&(n.activeTexture(_t),X=_t),n.bindTexture(k,dt||j[k]),It.type=k,It.texture=dt)}function I(){let k=it[X];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(k){Kt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Kt.copy(k))}function Gt(k){te.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),te.copy(k))}function Ft(k,dt){let _t=l.get(dt);_t===void 0&&(_t=new WeakMap,l.set(dt,_t));let It=_t.get(k);It===void 0&&(It=n.getUniformBlockIndex(dt,k.name),_t.set(k,It))}function bt(k,dt){let It=l.get(dt).get(k);c.get(dt)!==It&&(n.uniformBlockBinding(dt,It,k.__bindingPointIndex),c.set(dt,It))}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},X=null,it={},h={},f=new WeakMap,d=[],x=null,g=!1,p=null,m=null,v=null,M=null,_=null,C=null,S=null,R=new Vt(0,0,0),U=0,T=!1,A=null,b=null,D=null,w=null,P=null,Kt.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:wt,bindFramebuffer:Tt,drawBuffers:Rt,useProgram:Yt,setBlending:ot,setMaterial:et,setFlipSided:nt,setCullFace:tt,setLineWidth:xt,setPolygonOffset:lt,setScissorTest:pt,activeTexture:$,bindTexture:at,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:H,texImage2D:Dt,texImage3D:ht,updateUBOMapping:Ft,uniformBlockBinding:bt,texStorage2D:mt,texStorage3D:Lt,texSubImage2D:Y,texSubImage3D:rt,compressedTexSubImage2D:K,compressedTexSubImage3D:Nt,scissor:Et,viewport:Gt,reset:Jt}}function Fy(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,E){return d?new OffscreenCanvas(I,E):ca("canvas")}function g(I,E,H){let Y=1,rt=at(I);if((rt.width>H||rt.height>H)&&(Y=H/Math.max(rt.width,rt.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(Y*rt.width),Nt=Math.floor(Y*rt.height);h===void 0&&(h=x(K,Nt));let mt=E?x(K,Nt):h;return mt.width=K,mt.height=Nt,mt.getContext("2d").drawImage(I,0,0,K,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+K+"x"+Nt+")."),mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){n.generateMipmap(I)}function v(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(I,E,H,Y,rt=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=E;if(E===n.RED&&(H===n.FLOAT&&(K=n.R32F),H===n.HALF_FLOAT&&(K=n.R16F),H===n.UNSIGNED_BYTE&&(K=n.R8)),E===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.R8UI),H===n.UNSIGNED_SHORT&&(K=n.R16UI),H===n.UNSIGNED_INT&&(K=n.R32UI),H===n.BYTE&&(K=n.R8I),H===n.SHORT&&(K=n.R16I),H===n.INT&&(K=n.R32I)),E===n.RG&&(H===n.FLOAT&&(K=n.RG32F),H===n.HALF_FLOAT&&(K=n.RG16F),H===n.UNSIGNED_BYTE&&(K=n.RG8)),E===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RG8UI),H===n.UNSIGNED_SHORT&&(K=n.RG16UI),H===n.UNSIGNED_INT&&(K=n.RG32UI),H===n.BYTE&&(K=n.RG8I),H===n.SHORT&&(K=n.RG16I),H===n.INT&&(K=n.RG32I)),E===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGB8UI),H===n.UNSIGNED_SHORT&&(K=n.RGB16UI),H===n.UNSIGNED_INT&&(K=n.RGB32UI),H===n.BYTE&&(K=n.RGB8I),H===n.SHORT&&(K=n.RGB16I),H===n.INT&&(K=n.RGB32I)),E===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),H===n.UNSIGNED_INT&&(K=n.RGBA32UI),H===n.BYTE&&(K=n.RGBA8I),H===n.SHORT&&(K=n.RGBA16I),H===n.INT&&(K=n.RGBA32I)),E===n.RGB&&(H===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),E===n.RGBA){let Nt=rt?oa:ie.getTransfer(Y);H===n.FLOAT&&(K=n.RGBA32F),H===n.HALF_FLOAT&&(K=n.RGBA16F),H===n.UNSIGNED_BYTE&&(K=Nt===pe?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function _(I,E){let H;return I?E===null||E===Ss||E===po?H=n.DEPTH24_STENCIL8:E===fi?H=n.DEPTH32F_STENCIL8:E===uo&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ss||E===po?H=n.DEPTH_COMPONENT24:E===fi?H=n.DEPTH_COMPONENT32F:E===uo&&(H=n.DEPTH_COMPONENT16),H}function C(I,E){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==bn&&I.minFilter!==ai?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){let E=I.target;E.removeEventListener("dispose",S),U(E),E.isVideoTexture&&u.delete(E)}function R(I){let E=I.target;E.removeEventListener("dispose",R),A(E)}function U(I){let E=i.get(I);if(E.__webglInit===void 0)return;let H=I.source,Y=f.get(H);if(Y){let rt=Y[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&T(I),Object.keys(Y).length===0&&f.delete(H)}i.remove(I)}function T(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let H=I.source,Y=f.get(H);delete Y[E.__cacheKey],o.memory.textures--}function A(I){let E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(E.__webglFramebuffer[Y]))for(let rt=0;rt<E.__webglFramebuffer[Y].length;rt++)n.deleteFramebuffer(E.__webglFramebuffer[Y][rt]);else n.deleteFramebuffer(E.__webglFramebuffer[Y]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Y])}else{if(Array.isArray(E.__webglFramebuffer))for(let Y=0;Y<E.__webglFramebuffer.length;Y++)n.deleteFramebuffer(E.__webglFramebuffer[Y]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Y=0;Y<E.__webglColorRenderbuffer.length;Y++)E.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Y]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let H=I.textures;for(let Y=0,rt=H.length;Y<rt;Y++){let K=i.get(H[Y]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(H[Y])}i.remove(I)}let b=0;function D(){b=0}function w(){let I=b;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),b+=1,I}function P(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function F(I,E){let H=i.get(I);if(I.isVideoTexture&&pt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,I,E);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+E)}function O(I,E){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){j(H,I,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+E)}function q(I,E){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){j(H,I,E);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+E)}function G(I,E){let H=i.get(I);if(I.version>0&&H.__version!==I.version){Q(H,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+E)}let X={[Zs]:n.REPEAT,[ms]:n.CLAMP_TO_EDGE,[Gc]:n.MIRRORED_REPEAT},it={[bn]:n.NEAREST,[Jp]:n.NEAREST_MIPMAP_NEAREST,[ka]:n.NEAREST_MIPMAP_LINEAR,[ai]:n.LINEAR,[El]:n.LINEAR_MIPMAP_NEAREST,[bs]:n.LINEAR_MIPMAP_LINEAR},ct={[Qp]:n.NEVER,[r0]:n.ALWAYS,[t0]:n.LESS,[nf]:n.LEQUAL,[e0]:n.EQUAL,[s0]:n.GEQUAL,[n0]:n.GREATER,[i0]:n.NOTEQUAL};function zt(I,E){if(E.type===fi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ai||E.magFilter===El||E.magFilter===ka||E.magFilter===bs||E.minFilter===ai||E.minFilter===El||E.minFilter===ka||E.minFilter===bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,X[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,X[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,X[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,it[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,it[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ct[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===bn||E.minFilter!==ka&&E.minFilter!==bs||E.type===fi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Kt(I,E){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",S));let Y=E.source,rt=f.get(Y);rt===void 0&&(rt={},f.set(Y,rt));let K=P(E);if(K!==I.__cacheKey){rt[K]===void 0&&(rt[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,H=!0),rt[K].usedTimes++;let Nt=rt[I.__cacheKey];Nt!==void 0&&(rt[I.__cacheKey].usedTimes--,Nt.usedTimes===0&&T(E)),I.__cacheKey=K,I.__webglTexture=rt[K].texture}return H}function te(I,E,H){return Math.floor(Math.floor(I/H)/E)}function ee(I,E,H,Y){let K=I.updateRanges;if(K.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,H,Y,E.data);else{K.sort((ht,Et)=>ht.start-Et.start);let Nt=0;for(let ht=1;ht<K.length;ht++){let Et=K[Nt],Gt=K[ht],Ft=Et.start+Et.count,bt=te(Gt.start,E.width,4),Jt=te(Et.start,E.width,4);Gt.start<=Ft+1&&bt===Jt&&te(Gt.start+Gt.count-1,E.width,4)===bt?Et.count=Math.max(Et.count,Gt.start+Gt.count-Et.start):(++Nt,K[Nt]=Gt)}K.length=Nt+1;let mt=n.getParameter(n.UNPACK_ROW_LENGTH),Lt=n.getParameter(n.UNPACK_SKIP_PIXELS),Dt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ht=0,Et=K.length;ht<Et;ht++){let Gt=K[ht],Ft=Math.floor(Gt.start/4),bt=Math.ceil(Gt.count/4),Jt=Ft%E.width,k=Math.floor(Ft/E.width),dt=bt,_t=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Jt),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),e.texSubImage2D(n.TEXTURE_2D,0,Jt,k,dt,_t,H,Y,E.data)}I.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,mt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function j(I,E,H){let Y=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Y=n.TEXTURE_3D);let rt=Kt(I,E),K=E.source;e.bindTexture(Y,I.__webglTexture,n.TEXTURE0+H);let Nt=i.get(K);if(K.version!==Nt.__version||rt===!0){e.activeTexture(n.TEXTURE0+H);let mt=ie.getPrimaries(ie.workingColorSpace),Lt=E.colorSpace===$i?null:ie.getPrimaries(E.colorSpace),Dt=E.colorSpace===$i||mt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let ht=g(E.image,!1,s.maxTextureSize);ht=$(E,ht);let Et=r.convert(E.format,E.colorSpace),Gt=r.convert(E.type),Ft=M(E.internalFormat,Et,Gt,E.colorSpace,E.isVideoTexture);zt(Y,E);let bt,Jt=E.mipmaps,k=E.isVideoTexture!==!0,dt=Nt.__version===void 0||rt===!0,_t=K.dataReady,It=C(E,ht);if(E.isDepthTexture)Ft=_(E.format===mo,E.type),dt&&(k?e.texStorage2D(n.TEXTURE_2D,1,Ft,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,Ft,ht.width,ht.height,0,Et,Gt,null));else if(E.isDataTexture)if(Jt.length>0){k&&dt&&e.texStorage2D(n.TEXTURE_2D,It,Ft,Jt[0].width,Jt[0].height);for(let ut=0,st=Jt.length;ut<st;ut++)bt=Jt[ut],k?_t&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,bt.width,bt.height,Et,Gt,bt.data):e.texImage2D(n.TEXTURE_2D,ut,Ft,bt.width,bt.height,0,Et,Gt,bt.data);E.generateMipmaps=!1}else k?(dt&&e.texStorage2D(n.TEXTURE_2D,It,Ft,ht.width,ht.height),_t&&ee(E,ht,Et,Gt)):e.texImage2D(n.TEXTURE_2D,0,Ft,ht.width,ht.height,0,Et,Gt,ht.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Ft,Jt[0].width,Jt[0].height,ht.depth);for(let ut=0,st=Jt.length;ut<st;ut++)if(bt=Jt[ut],E.format!==Yn)if(Et!==null)if(k){if(_t)if(E.layerUpdates.size>0){let Ut=uf(bt.width,bt.height,E.format,E.type);for(let qt of E.layerUpdates){let ve=bt.data.subarray(qt*Ut/bt.data.BYTES_PER_ELEMENT,(qt+1)*Ut/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,qt,bt.width,bt.height,1,Et,ve)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,bt.width,bt.height,ht.depth,Et,bt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,Ft,bt.width,bt.height,ht.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?_t&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,bt.width,bt.height,ht.depth,Et,Gt,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,Ft,bt.width,bt.height,ht.depth,0,Et,Gt,bt.data)}else{k&&dt&&e.texStorage2D(n.TEXTURE_2D,It,Ft,Jt[0].width,Jt[0].height);for(let ut=0,st=Jt.length;ut<st;ut++)bt=Jt[ut],E.format!==Yn?Et!==null?k?_t&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,bt.width,bt.height,Et,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,Ft,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?_t&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,bt.width,bt.height,Et,Gt,bt.data):e.texImage2D(n.TEXTURE_2D,ut,Ft,bt.width,bt.height,0,Et,Gt,bt.data)}else if(E.isDataArrayTexture)if(k){if(dt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,It,Ft,ht.width,ht.height,ht.depth),_t)if(E.layerUpdates.size>0){let ut=uf(ht.width,ht.height,E.format,E.type);for(let st of E.layerUpdates){let Ut=ht.data.subarray(st*ut/ht.data.BYTES_PER_ELEMENT,(st+1)*ut/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,ht.width,ht.height,1,Et,Gt,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Et,Gt,ht.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ft,ht.width,ht.height,ht.depth,0,Et,Gt,ht.data);else if(E.isData3DTexture)k?(dt&&e.texStorage3D(n.TEXTURE_3D,It,Ft,ht.width,ht.height,ht.depth),_t&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Et,Gt,ht.data)):e.texImage3D(n.TEXTURE_3D,0,Ft,ht.width,ht.height,ht.depth,0,Et,Gt,ht.data);else if(E.isFramebufferTexture){if(dt)if(k)e.texStorage2D(n.TEXTURE_2D,It,Ft,ht.width,ht.height);else{let ut=ht.width,st=ht.height;for(let Ut=0;Ut<It;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,Ft,ut,st,0,Et,Gt,null),ut>>=1,st>>=1}}else if(Jt.length>0){if(k&&dt){let ut=at(Jt[0]);e.texStorage2D(n.TEXTURE_2D,It,Ft,ut.width,ut.height)}for(let ut=0,st=Jt.length;ut<st;ut++)bt=Jt[ut],k?_t&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,Et,Gt,bt):e.texImage2D(n.TEXTURE_2D,ut,Ft,Et,Gt,bt);E.generateMipmaps=!1}else if(k){if(dt){let ut=at(ht);e.texStorage2D(n.TEXTURE_2D,It,Ft,ut.width,ut.height)}_t&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Gt,ht)}else e.texImage2D(n.TEXTURE_2D,0,Ft,Et,Gt,ht);p(E)&&m(Y),Nt.__version=K.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Q(I,E,H){if(E.image.length!==6)return;let Y=Kt(I,E),rt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+H);let K=i.get(rt);if(rt.version!==K.__version||Y===!0){e.activeTexture(n.TEXTURE0+H);let Nt=ie.getPrimaries(ie.workingColorSpace),mt=E.colorSpace===$i?null:ie.getPrimaries(E.colorSpace),Lt=E.colorSpace===$i||Nt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Dt=E.isCompressedTexture||E.image[0].isCompressedTexture,ht=E.image[0]&&E.image[0].isDataTexture,Et=[];for(let st=0;st<6;st++)!Dt&&!ht?Et[st]=g(E.image[st],!0,s.maxCubemapSize):Et[st]=ht?E.image[st].image:E.image[st],Et[st]=$(E,Et[st]);let Gt=Et[0],Ft=r.convert(E.format,E.colorSpace),bt=r.convert(E.type),Jt=M(E.internalFormat,Ft,bt,E.colorSpace),k=E.isVideoTexture!==!0,dt=K.__version===void 0||Y===!0,_t=rt.dataReady,It=C(E,Gt);zt(n.TEXTURE_CUBE_MAP,E);let ut;if(Dt){k&&dt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Jt,Gt.width,Gt.height);for(let st=0;st<6;st++){ut=Et[st].mipmaps;for(let Ut=0;Ut<ut.length;Ut++){let qt=ut[Ut];E.format!==Yn?Ft!==null?k?_t&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut,0,0,qt.width,qt.height,Ft,qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut,Jt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut,0,0,qt.width,qt.height,Ft,bt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut,Jt,qt.width,qt.height,0,Ft,bt,qt.data)}}}else{if(ut=E.mipmaps,k&&dt){ut.length>0&&It++;let st=at(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,It,Jt,st.width,st.height)}for(let st=0;st<6;st++)if(ht){k?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Et[st].width,Et[st].height,Ft,bt,Et[st].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Jt,Et[st].width,Et[st].height,0,Ft,bt,Et[st].data);for(let Ut=0;Ut<ut.length;Ut++){let ve=ut[Ut].image[st].image;k?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut+1,0,0,ve.width,ve.height,Ft,bt,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut+1,Jt,ve.width,ve.height,0,Ft,bt,ve.data)}}else{k?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ft,bt,Et[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Jt,Ft,bt,Et[st]);for(let Ut=0;Ut<ut.length;Ut++){let qt=ut[Ut];k?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut+1,0,0,Ft,bt,qt.image[st]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+st,Ut+1,Jt,Ft,bt,qt.image[st])}}}p(E)&&m(n.TEXTURE_CUBE_MAP),K.__version=rt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function wt(I,E,H,Y,rt,K){let Nt=r.convert(H.format,H.colorSpace),mt=r.convert(H.type),Lt=M(H.internalFormat,Nt,mt,H.colorSpace),Dt=i.get(E),ht=i.get(H);if(ht.__renderTarget=E,!Dt.__hasExternalTextures){let Et=Math.max(1,E.width>>K),Gt=Math.max(1,E.height>>K);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,K,Lt,Et,Gt,E.depth,0,Nt,mt,null):e.texImage2D(rt,K,Lt,Et,Gt,0,Nt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),lt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,rt,ht.__webglTexture,0,xt(E)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,rt,ht.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Tt(I,E,H){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let Y=E.depthTexture,rt=Y&&Y.isDepthTexture?Y.type:null,K=_(E.stencilBuffer,rt),Nt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=xt(E);lt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,K,E.width,E.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,K,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,K,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,I)}else{let Y=E.textures;for(let rt=0;rt<Y.length;rt++){let K=Y[rt],Nt=r.convert(K.format,K.colorSpace),mt=r.convert(K.type),Lt=M(K.internalFormat,Nt,mt,K.colorSpace),Dt=xt(E);H&&lt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt,Lt,E.width,E.height):lt(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt,Lt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(E.depthTexture);Y.__renderTarget=E,(!Y.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);let rt=Y.__webglTexture,K=xt(E);if(E.depthTexture.format===to)lt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(E.depthTexture.format===mo)lt(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Yt(I){let E=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Y){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Y.removeEventListener("dispose",rt)};Y.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=Y}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Y=I.texture.mipmaps;Y&&Y.length>0?Rt(E.__webglFramebuffer[0],I):Rt(E.__webglFramebuffer,I)}else if(H){E.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Y]),E.__webglDepthbuffer[Y]===void 0)E.__webglDepthbuffer[Y]=n.createRenderbuffer(),Tt(E.__webglDepthbuffer[Y],I,!1);else{let rt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,K)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),Tt(E.__webglDepthbuffer,I,!1);else{let rt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,K)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(I,E,H){let Y=i.get(I);E!==void 0&&wt(Y.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Yt(I)}function N(I){let E=I.texture,H=i.get(I),Y=i.get(E);I.addEventListener("dispose",R);let rt=I.textures,K=I.isWebGLCubeRenderTarget===!0,Nt=rt.length>1;if(Nt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=E.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[mt]=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)H.__webglFramebuffer[mt][Lt]=n.createFramebuffer()}else H.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)H.__webglFramebuffer[mt]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let mt=0,Lt=rt.length;mt<Lt;mt++){let Dt=i.get(rt[mt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&lt(I)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let mt=0;mt<rt.length;mt++){let Lt=rt[mt];H.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[mt]);let Dt=r.convert(Lt.format,Lt.colorSpace),ht=r.convert(Lt.type),Et=M(Lt.internalFormat,Dt,ht,Lt.colorSpace,I.isXRRenderTarget===!0),Gt=xt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,Et,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,H.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),Tt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),zt(n.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)wt(H.__webglFramebuffer[mt][Lt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Lt);else wt(H.__webglFramebuffer[mt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);p(E)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let mt=0,Lt=rt.length;mt<Lt;mt++){let Dt=rt[mt],ht=i.get(Dt),Et=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Et=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,ht.__webglTexture),zt(Et,Dt),wt(H.__webglFramebuffer,I,Dt,n.COLOR_ATTACHMENT0+mt,Et,0),p(Dt)&&m(Et)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,Y.__webglTexture),zt(mt,E),E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)wt(H.__webglFramebuffer[Lt],I,E,n.COLOR_ATTACHMENT0,mt,Lt);else wt(H.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,mt,0);p(E)&&m(mt),e.unbindTexture()}I.depthBuffer&&Yt(I)}function ot(I){let E=I.textures;for(let H=0,Y=E.length;H<Y;H++){let rt=E[H];if(p(rt)){let K=v(I),Nt=i.get(rt).__webglTexture;e.bindTexture(K,Nt),m(K),e.unbindTexture()}}}let et=[],nt=[];function tt(I){if(I.samples>0){if(lt(I)===!1){let E=I.textures,H=I.width,Y=I.height,rt=n.COLOR_BUFFER_BIT,K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(I),mt=E.length>1;if(mt)for(let Dt=0;Dt<E.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Lt=I.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Dt=0;Dt<E.length;Dt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let ht=i.get(E[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,H,Y,0,0,H,Y,rt,n.NEAREST),c===!0&&(et.length=0,nt.length=0,et.push(n.COLOR_ATTACHMENT0+Dt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(et.push(K),nt.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,nt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Dt=0;Dt<E.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let ht=i.get(E[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,ht,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function xt(I){return Math.min(s.maxSamples,I.samples)}function lt(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pt(I){let E=o.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function $(I,E){let H=I.colorSpace,Y=I.format,rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Js&&H!==$i&&(ie.getTransfer(H)===pe?(Y!==Yn||rt!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function at(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=w,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=ce,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=lt}function Oy(n,t){function e(i,s=$i){let r,o=ie.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ku)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ju)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ju)return n.BYTE;if(i===$u)return n.SHORT;if(i===uo)return n.UNSIGNED_SHORT;if(i===Al)return n.INT;if(i===Ss)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===fo)return n.HALF_FLOAT;if(i===Qu)return n.ALPHA;if(i===tf)return n.RGB;if(i===Yn)return n.RGBA;if(i===to)return n.DEPTH_COMPONENT;if(i===mo)return n.DEPTH_STENCIL;if(i===Il)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===ef)return n.RG;if(i===Ll)return n.RG_INTEGER;if(i===Dl)return n.RGBA_INTEGER;if(i===Va||i===Ha||i===Ga||i===Wa)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ul||i===Nl||i===Fl||i===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===Bl||i===kl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zl||i===Bl)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vl||i===Hl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===$l||i===Kl||i===jl||i===Ql||i===th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ql)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$l)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ql)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eh||i===nh||i===ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===eh)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===rh||i===oh||i===ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===po?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,By=`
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

}`,wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ma(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ln({vertexShader:zy,fragmentShader:By,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tf=class extends qi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,x=null,g=typeof XRWebGLBinding<"u",p=new wf,m={},v=e.getContextAttributes(),M=null,_=null,C=[],S=[],R=new vt,U=null,T=new Qe;T.viewport=new de;let A=new Qe;A.viewport=new de;let b=[T,A],D=new xl,w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Q=C[j];return Q===void 0&&(Q=new so,C[j]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(j){let Q=C[j];return Q===void 0&&(Q=new so,C[j]=Q),Q.getGripSpace()},this.getHand=function(j){let Q=C[j];return Q===void 0&&(Q=new so,C[j]=Q),Q.getHandSpace()};function F(j){let Q=S.indexOf(j.inputSource);if(Q===-1)return;let wt=C[Q];wt!==void 0&&(wt.update(j.inputSource,j.frame,l||o),wt.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let j=0;j<C.length;j++){let Q=S[j];Q!==null&&(S[j]=null,C[j].disconnect(Q))}w=null,P=null,p.reset();for(let j in m)delete m[j];t.setRenderTarget(M),d=null,f=null,h=null,s=null,_=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(U),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(R),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Tt=null,Rt=null;v.depth&&(Rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=v.stencil?mo:to,Tt=v.stencil?po:Ss);let Yt={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Si(f.textureWidth,f.textureHeight,{format:Yn,type:ui,depthTexture:new ya(f.textureWidth,f.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Si(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ee.setContext(s),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function q(j){for(let Q=0;Q<j.removed.length;Q++){let wt=j.removed[Q],Tt=S.indexOf(wt);Tt>=0&&(S[Tt]=null,C[Tt].disconnect(wt))}for(let Q=0;Q<j.added.length;Q++){let wt=j.added[Q],Tt=S.indexOf(wt);if(Tt===-1){for(let Yt=0;Yt<C.length;Yt++)if(Yt>=S.length){S.push(wt),Tt=Yt;break}else if(S[Yt]===null){S[Yt]=wt,Tt=Yt;break}if(Tt===-1)break}let Rt=C[Tt];Rt&&Rt.connect(wt)}}let G=new z,X=new z;function it(j,Q,wt){G.setFromMatrixPosition(Q.matrixWorld),X.setFromMatrixPosition(wt.matrixWorld);let Tt=G.distanceTo(X),Rt=Q.projectionMatrix.elements,Yt=wt.projectionMatrix.elements,ce=Rt[14]/(Rt[10]-1),N=Rt[14]/(Rt[10]+1),ot=(Rt[9]+1)/Rt[5],et=(Rt[9]-1)/Rt[5],nt=(Rt[8]-1)/Rt[0],tt=(Yt[8]+1)/Yt[0],xt=ce*nt,lt=ce*tt,pt=Tt/(-nt+tt),$=pt*-nt;if(Q.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX($),j.translateZ(pt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Rt[10]===-1)j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let at=ce+pt,I=N+pt,E=xt-$,H=lt+(Tt-$),Y=ot*N/I*at,rt=et*N/I*at;j.projectionMatrix.makePerspective(E,H,Y,rt,at,I),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ct(j,Q){Q===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Q.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let Q=j.near,wt=j.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),D.near=A.near=T.near=Q,D.far=A.far=T.far=wt,(w!==D.near||P!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),w=D.near,P=D.far),D.layers.mask=j.layers.mask|6,T.layers.mask=D.layers.mask&3,A.layers.mask=D.layers.mask&5;let Tt=j.parent,Rt=D.cameras;ct(D,Tt);for(let Yt=0;Yt<Rt.length;Yt++)ct(Rt[Yt],Tt);Rt.length===2?it(D,T,A):D.projectionMatrix.copy(T.projectionMatrix),zt(j,D,Tt)};function zt(j,Q,wt){wt===null?j.matrix.copy(Q.matrixWorld):(j.matrix.copy(wt.matrixWorld),j.matrix.invert(),j.matrix.multiply(Q.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=eo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(j){return m[j]};let Kt=null;function te(j,Q){if(u=Q.getViewerPose(l||o),x=Q,u!==null){let wt=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Tt=!1;wt.length!==D.cameras.length&&(D.cameras.length=0,Tt=!0);for(let N=0;N<wt.length;N++){let ot=wt[N],et=null;if(d!==null)et=d.getViewport(ot);else{let tt=h.getViewSubImage(f,ot);et=tt.viewport,N===0&&(t.setRenderTargetTextures(_,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(_))}let nt=b[N];nt===void 0&&(nt=new Qe,nt.layers.enable(N),nt.viewport=new de,b[N]=nt),nt.matrix.fromArray(ot.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ot.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(et.x,et.y,et.width,et.height),N===0&&(D.matrix.copy(nt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Tt===!0&&D.cameras.push(nt)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let N=h.getDepthInformation(wt[0]);N&&N.isValid&&N.texture&&p.init(N,s.renderState)}if(Rt&&Rt.includes("camera-access")&&g){t.state.unbindTexture(),h=i.getBinding();for(let N=0;N<wt.length;N++){let ot=wt[N].camera;if(ot){let et=m[ot];et||(et=new Ma,m[ot]=et);let nt=h.getCameraImage(ot);et.sourceTexture=nt}}}}for(let wt=0;wt<C.length;wt++){let Tt=S[wt],Rt=C[wt];Tt!==null&&Rt!==void 0&&Rt.update(Tt,Q,l||o)}Kt&&Kt(j,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),x=null}let ee=new z0;ee.setAnimationLoop(te),this.setAnimationLoop=function(j){Kt=j},this.dispose=function(){}}},lr=new Sn,ky=new me;function Vy(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,af(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,M,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===en&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===en&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),M=v.envMap,_=v.envMapRotation;M&&(p.envMap.value=M,lr.copy(_),lr.x*=-1,lr.y*=-1,lr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(lr.y*=-1,lr.z*=-1),p.envMapRotation.value.setFromMatrix4(ky.makeRotationFromEuler(lr)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hy(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,M){let _=M.program;i.uniformBlockBinding(v,_)}function l(v,M){let _=s[v.id];_===void 0&&(x(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",p));let C=M.program;i.updateUBOMapping(v,C);let S=t.render.frame;r[v.id]!==S&&(f(v),r[v.id]=S)}function u(v){let M=h();v.__bindingPointIndex=M;let _=n.createBuffer(),C=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let M=s[v.id],_=v.uniforms,C=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,R=_.length;S<R;S++){let U=Array.isArray(_[S])?_[S]:[_[S]];for(let T=0,A=U.length;T<A;T++){let b=U[T];if(d(b,S,T,C)===!0){let D=b.__offset,w=Array.isArray(b.value)?b.value:[b.value],P=0;for(let F=0;F<w.length;F++){let O=w[F],q=g(O);typeof O=="number"||typeof O=="boolean"?(b.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,D+P,b.__data)):O.isMatrix3?(b.__data[0]=O.elements[0],b.__data[1]=O.elements[1],b.__data[2]=O.elements[2],b.__data[3]=0,b.__data[4]=O.elements[3],b.__data[5]=O.elements[4],b.__data[6]=O.elements[5],b.__data[7]=0,b.__data[8]=O.elements[6],b.__data[9]=O.elements[7],b.__data[10]=O.elements[8],b.__data[11]=0):(O.toArray(b.__data,P),P+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,M,_,C){let S=v.value,R=M+"_"+_;if(C[R]===void 0)return typeof S=="number"||typeof S=="boolean"?C[R]=S:C[R]=S.clone(),!0;{let U=C[R];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return C[R]=S,!0}else if(U.equals(S)===!1)return U.copy(S),!0}return!1}function x(v){let M=v.uniforms,_=0,C=16;for(let R=0,U=M.length;R<U;R++){let T=Array.isArray(M[R])?M[R]:[M[R]];for(let A=0,b=T.length;A<b;A++){let D=T[A],w=Array.isArray(D.value)?D.value:[D.value];for(let P=0,F=w.length;P<F;P++){let O=w[P],q=g(O),G=_%C,X=G%q.boundary,it=G+X;_+=X,it!==0&&C-it<q.storage&&(_+=C-it),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=q.storage}}}let S=_%C;return S>0&&(_+=C-S),v.__size=_,v.__cache={},this}function g(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),M}function p(v){let M=v.target;M.removeEventListener("dispose",p);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var dh=class{constructor(t={}){let{canvas:e=o0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),g=new Int32Array(4),p=null,m=null,v=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,C=!1;this._outputColorSpace=je;let S=0,R=0,U=null,T=-1,A=null,b=new de,D=new de,w=null,P=new Vt(0),F=0,O=e.width,q=e.height,G=1,X=null,it=null,ct=new de(0,0,O,q),zt=new de(0,0,O,q),Kt=!1,te=new ro,ee=!1,j=!1,Q=new me,wt=new z,Tt=new de,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function ce(){return U===null?G:1}let N=i;function ot(L,V){return e.getContext(L,V)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",It,!1),e.addEventListener("webglcontextcreationerror",ut,!1),N===null){let V="webgl2";if(N=ot(V,L),N===null)throw ot(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let et,nt,tt,xt,lt,pt,$,at,I,E,H,Y,rt,K,Nt,mt,Lt,Dt,ht,Et,Gt,Ft,bt,Jt;function k(){et=new ov(N),et.init(),Ft=new Oy(N,et),nt=new Q_(N,et,t,Ft),tt=new Ny(N,et),nt.reversedDepthBuffer&&f&&tt.buffers.depth.setReversed(!0),xt=new lv(N),lt=new by,pt=new Fy(N,et,tt,lt,nt,Ft,xt),$=new ev(_),at=new rv(_),I=new mg(N),bt=new K_(N,I),E=new av(N,I,xt,bt),H=new uv(N,E,I,xt),ht=new hv(N,nt,pt),mt=new tv(lt),Y=new My(_,$,at,et,nt,bt,mt),rt=new Vy(_,lt),K=new wy,Nt=new Iy(et),Dt=new $_(_,$,at,tt,H,d,c),Lt=new Dy(_,H,nt),Jt=new Hy(N,xt,nt,tt),Et=new j_(N,et,xt),Gt=new cv(N,et,xt),xt.programs=Y.programs,_.capabilities=nt,_.extensions=et,_.properties=lt,_.renderLists=K,_.shadowMap=Lt,_.state=tt,_.info=xt}k();let dt=new Tf(_,N);this.xr=dt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let L=et.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=et.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(L){L!==void 0&&(G=L,this.setSize(O,q,!1))},this.getSize=function(L){return L.set(O,q)},this.setSize=function(L,V,Z=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=L,q=V,e.width=Math.floor(L*G),e.height=Math.floor(V*G),Z===!0&&(e.style.width=L+"px",e.style.height=V+"px"),this.setViewport(0,0,L,V)},this.getDrawingBufferSize=function(L){return L.set(O*G,q*G).floor()},this.setDrawingBufferSize=function(L,V,Z){O=L,q=V,G=Z,e.width=Math.floor(L*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,L,V)},this.getCurrentViewport=function(L){return L.copy(b)},this.getViewport=function(L){return L.copy(ct)},this.setViewport=function(L,V,Z,J){L.isVector4?ct.set(L.x,L.y,L.z,L.w):ct.set(L,V,Z,J),tt.viewport(b.copy(ct).multiplyScalar(G).round())},this.getScissor=function(L){return L.copy(zt)},this.setScissor=function(L,V,Z,J){L.isVector4?zt.set(L.x,L.y,L.z,L.w):zt.set(L,V,Z,J),tt.scissor(D.copy(zt).multiplyScalar(G).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(L){tt.setScissorTest(Kt=L)},this.setOpaqueSort=function(L){X=L},this.setTransparentSort=function(L){it=L},this.getClearColor=function(L){return L.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(L=!0,V=!0,Z=!0){let J=0;if(L){let W=!1;if(U!==null){let ft=U.texture.format;W=ft===Dl||ft===Ll||ft===Pl}if(W){let ft=U.texture.type,St=ft===ui||ft===Ss||ft===uo||ft===po||ft===Cl||ft===Rl,Pt=Dt.getClearColor(),At=Dt.getClearAlpha(),Ht=Pt.r,Wt=Pt.g,Bt=Pt.b;St?(x[0]=Ht,x[1]=Wt,x[2]=Bt,x[3]=At,N.clearBufferuiv(N.COLOR,0,x)):(g[0]=Ht,g[1]=Wt,g[2]=Bt,g[3]=At,N.clearBufferiv(N.COLOR,0,g))}else J|=N.COLOR_BUFFER_BIT}V&&(J|=N.DEPTH_BUFFER_BIT),Z&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",It,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Dt.dispose(),K.dispose(),Nt.dispose(),lt.dispose(),$.dispose(),at.dispose(),H.dispose(),bt.dispose(),Jt.dispose(),Y.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",gi),dt.removeEventListener("sessionend",Uf),Ps.stop()};function _t(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let L=xt.autoReset,V=Lt.enabled,Z=Lt.autoUpdate,J=Lt.needsUpdate,W=Lt.type;k(),xt.autoReset=L,Lt.enabled=V,Lt.autoUpdate=Z,Lt.needsUpdate=J,Lt.type=W}function ut(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function st(L){let V=L.target;V.removeEventListener("dispose",st),Ut(V)}function Ut(L){qt(L),lt.remove(L)}function qt(L){let V=lt.get(L).programs;V!==void 0&&(V.forEach(function(Z){Y.releaseProgram(Z)}),L.isShaderMaterial&&Y.releaseShaderCache(L))}this.renderBufferDirect=function(L,V,Z,J,W,ft){V===null&&(V=Rt);let St=W.isMesh&&W.matrixWorld.determinant()<0,Pt=Sm(L,V,Z,J,W);tt.setMaterial(J,St);let At=Z.index,Ht=1;if(J.wireframe===!0){if(At=E.getWireframeAttribute(Z),At===void 0)return;Ht=2}let Wt=Z.drawRange,Bt=Z.attributes.position,ne=Wt.start*Ht,xe=(Wt.start+Wt.count)*Ht;ft!==null&&(ne=Math.max(ne,ft.start*Ht),xe=Math.min(xe,(ft.start+ft.count)*Ht)),At!==null?(ne=Math.max(ne,0),xe=Math.min(xe,At.count)):Bt!=null&&(ne=Math.max(ne,0),xe=Math.min(xe,Bt.count));let Pe=xe-ne;if(Pe<0||Pe===1/0)return;bt.setup(W,J,Pt,Z,At);let ye,ge=Et;if(At!==null&&(ye=I.get(At),ge=Gt,ge.setIndex(ye)),W.isMesh)J.wireframe===!0?(tt.setLineWidth(J.wireframeLinewidth*ce()),ge.setMode(N.LINES)):ge.setMode(N.TRIANGLES);else if(W.isLine){let kt=J.linewidth;kt===void 0&&(kt=1),tt.setLineWidth(kt*ce()),W.isLineSegments?ge.setMode(N.LINES):W.isLineLoop?ge.setMode(N.LINE_LOOP):ge.setMode(N.LINE_STRIP)}else W.isPoints?ge.setMode(N.POINTS):W.isSprite&&ge.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)no("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ge.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let kt=W._multiDrawStarts,Te=W._multiDrawCounts,oe=W._multiDrawCount,Tn=At?I.get(At).bytesPerElement:1,Mr=lt.get(J).currentProgram.getUniforms();for(let En=0;En<oe;En++)Mr.setValue(N,"_gl_DrawID",En),ge.render(kt[En]/Tn,Te[En])}else if(W.isInstancedMesh)ge.renderInstances(ne,Pe,W.count);else if(Z.isInstancedBufferGeometry){let kt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Te=Math.min(Z.instanceCount,kt);ge.renderInstances(ne,Pe,Te)}else ge.render(ne,Pe)};function ve(L,V,Z){L.transparent===!0&&L.side===Ci&&L.forceSinglePass===!1?(L.side=en,L.needsUpdate=!0,ja(L,V,Z),L.side=Wi,L.needsUpdate=!0,ja(L,V,Z),L.side=Ci):ja(L,V,Z)}this.compile=function(L,V,Z=null){Z===null&&(Z=L),m=Nt.get(Z),m.init(V),M.push(m),Z.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),L!==Z&&L.traverseVisible(function(W){W.isLight&&W.layers.test(V.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let J=new Set;return L.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ft=W.material;if(ft)if(Array.isArray(ft))for(let St=0;St<ft.length;St++){let Pt=ft[St];ve(Pt,Z,W),J.add(Pt)}else ve(ft,Z,W),J.add(ft)}),m=M.pop(),J},this.compileAsync=function(L,V,Z=null){let J=this.compile(L,V,Z);return new Promise(W=>{function ft(){if(J.forEach(function(St){lt.get(St).currentProgram.isReady()&&J.delete(St)}),J.size===0){W(L);return}setTimeout(ft,10)}et.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let le=null;function Ui(L){le&&le(L)}function gi(){Ps.stop()}function Uf(){Ps.start()}let Ps=new z0;Ps.setAnimationLoop(Ui),typeof self<"u"&&Ps.setContext(self),this.setAnimationLoop=function(L){le=L,dt.setAnimationLoop(L),L===null?Ps.stop():Ps.start()},dt.addEventListener("sessionstart",gi),dt.addEventListener("sessionend",Uf),this.render=function(L,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(V),V=dt.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,V,U),m=Nt.get(L,M.length),m.init(V),M.push(m),Q.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),te.setFromProjectionMatrix(Q,oi,V.reversedDepth),j=this.localClippingEnabled,ee=mt.init(this.clippingPlanes,j),p=K.get(L,v.length),p.init(),v.push(p),dt.enabled===!0&&dt.isPresenting===!0){let ft=_.xr.getDepthSensingMesh();ft!==null&&Lh(ft,V,-1/0,_.sortObjects)}Lh(L,V,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(X,it),Yt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Yt&&Dt.addToRenderList(p,L),this.info.render.frame++,ee===!0&&mt.beginShadows();let Z=m.state.shadowsArray;Lt.render(Z,L,V),ee===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=p.opaque,W=p.transmissive;if(m.setupLights(),V.isArrayCamera){let ft=V.cameras;if(W.length>0)for(let St=0,Pt=ft.length;St<Pt;St++){let At=ft[St];Ff(J,W,L,At)}Yt&&Dt.render(L);for(let St=0,Pt=ft.length;St<Pt;St++){let At=ft[St];Nf(p,L,At,At.viewport)}}else W.length>0&&Ff(J,W,L,V),Yt&&Dt.render(L),Nf(p,L,V);U!==null&&R===0&&(pt.updateMultisampleRenderTarget(U),pt.updateRenderTargetMipmap(U)),L.isScene===!0&&L.onAfterRender(_,L,V),bt.resetDefaultState(),T=-1,A=null,M.pop(),M.length>0?(m=M[M.length-1],ee===!0&&mt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Lh(L,V,Z,J){if(L.visible===!1)return;if(L.layers.test(V.layers)){if(L.isGroup)Z=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(V);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||te.intersectsSprite(L)){J&&Tt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Q);let St=H.update(L),Pt=L.material;Pt.visible&&p.push(L,St,Pt,Z,Tt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||te.intersectsObject(L))){let St=H.update(L),Pt=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Tt.copy(L.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Tt.copy(St.boundingSphere.center)),Tt.applyMatrix4(L.matrixWorld).applyMatrix4(Q)),Array.isArray(Pt)){let At=St.groups;for(let Ht=0,Wt=At.length;Ht<Wt;Ht++){let Bt=At[Ht],ne=Pt[Bt.materialIndex];ne&&ne.visible&&p.push(L,St,ne,Z,Tt.z,Bt)}}else Pt.visible&&p.push(L,St,Pt,Z,Tt.z,null)}}let ft=L.children;for(let St=0,Pt=ft.length;St<Pt;St++)Lh(ft[St],V,Z,J)}function Nf(L,V,Z,J){let W=L.opaque,ft=L.transmissive,St=L.transparent;m.setupLightsView(Z),ee===!0&&mt.setGlobalState(_.clippingPlanes,Z),J&&tt.viewport(b.copy(J)),W.length>0&&Ka(W,V,Z),ft.length>0&&Ka(ft,V,Z),St.length>0&&Ka(St,V,Z),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Ff(L,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Si(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?fo:ui,minFilter:bs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ft=m.state.transmissionRenderTarget[J.id],St=J.viewport||b;ft.setSize(St.z*_.transmissionResolutionScale,St.w*_.transmissionResolutionScale);let Pt=_.getRenderTarget(),At=_.getActiveCubeFace(),Ht=_.getActiveMipmapLevel();_.setRenderTarget(ft),_.getClearColor(P),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),Yt&&Dt.render(Z);let Wt=_.toneMapping;_.toneMapping=Ji;let Bt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),ee===!0&&mt.setGlobalState(_.clippingPlanes,J),Ka(L,Z,J),pt.updateMultisampleRenderTarget(ft),pt.updateRenderTargetMipmap(ft),et.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let xe=0,Pe=V.length;xe<Pe;xe++){let ye=V[xe],ge=ye.object,kt=ye.geometry,Te=ye.material,oe=ye.group;if(Te.side===Ci&&ge.layers.test(J.layers)){let Tn=Te.side;Te.side=en,Te.needsUpdate=!0,Of(ge,Z,J,kt,Te,oe),Te.side=Tn,Te.needsUpdate=!0,ne=!0}}ne===!0&&(pt.updateMultisampleRenderTarget(ft),pt.updateRenderTargetMipmap(ft))}_.setRenderTarget(Pt,At,Ht),_.setClearColor(P,F),Bt!==void 0&&(J.viewport=Bt),_.toneMapping=Wt}function Ka(L,V,Z){let J=V.isScene===!0?V.overrideMaterial:null;for(let W=0,ft=L.length;W<ft;W++){let St=L[W],Pt=St.object,At=St.geometry,Ht=St.group,Wt=St.material;Wt.allowOverride===!0&&J!==null&&(Wt=J),Pt.layers.test(Z.layers)&&Of(Pt,V,Z,At,Wt,Ht)}}function Of(L,V,Z,J,W,ft){L.onBeforeRender(_,V,Z,J,W,ft),L.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),W.onBeforeRender(_,V,Z,J,L,ft),W.transparent===!0&&W.side===Ci&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,_.renderBufferDirect(Z,V,J,W,L,ft),W.side=Wi,W.needsUpdate=!0,_.renderBufferDirect(Z,V,J,W,L,ft),W.side=Ci):_.renderBufferDirect(Z,V,J,W,L,ft),L.onAfterRender(_,V,Z,J,W,ft)}function ja(L,V,Z){V.isScene!==!0&&(V=Rt);let J=lt.get(L),W=m.state.lights,ft=m.state.shadowsArray,St=W.state.version,Pt=Y.getParameters(L,W.state,ft,V,Z),At=Y.getProgramCacheKey(Pt),Ht=J.programs;J.environment=L.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(L.isMeshStandardMaterial?at:$).get(L.envMap||J.environment),J.envMapRotation=J.environment!==null&&L.envMap===null?V.environmentRotation:L.envMapRotation,Ht===void 0&&(L.addEventListener("dispose",st),Ht=new Map,J.programs=Ht);let Wt=Ht.get(At);if(Wt!==void 0){if(J.currentProgram===Wt&&J.lightsStateVersion===St)return Bf(L,Pt),Wt}else Pt.uniforms=Y.getUniforms(L),L.onBeforeCompile(Pt,_),Wt=Y.acquireProgram(Pt,At),Ht.set(At,Wt),J.uniforms=Pt.uniforms;let Bt=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Bt.clippingPlanes=mt.uniform),Bf(L,Pt),J.needsLights=Tm(L),J.lightsStateVersion=St,J.needsLights&&(Bt.ambientLightColor.value=W.state.ambient,Bt.lightProbe.value=W.state.probe,Bt.directionalLights.value=W.state.directional,Bt.directionalLightShadows.value=W.state.directionalShadow,Bt.spotLights.value=W.state.spot,Bt.spotLightShadows.value=W.state.spotShadow,Bt.rectAreaLights.value=W.state.rectArea,Bt.ltc_1.value=W.state.rectAreaLTC1,Bt.ltc_2.value=W.state.rectAreaLTC2,Bt.pointLights.value=W.state.point,Bt.pointLightShadows.value=W.state.pointShadow,Bt.hemisphereLights.value=W.state.hemi,Bt.directionalShadowMap.value=W.state.directionalShadowMap,Bt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Bt.spotShadowMap.value=W.state.spotShadowMap,Bt.spotLightMatrix.value=W.state.spotLightMatrix,Bt.spotLightMap.value=W.state.spotLightMap,Bt.pointShadowMap.value=W.state.pointShadowMap,Bt.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Wt,J.uniformsList=null,Wt}function zf(L){if(L.uniformsList===null){let V=L.currentProgram.getUniforms();L.uniformsList=vo.seqWithValue(V.seq,L.uniforms)}return L.uniformsList}function Bf(L,V){let Z=lt.get(L);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function Sm(L,V,Z,J,W){V.isScene!==!0&&(V=Rt),pt.resetTextureUnits();let ft=V.fog,St=J.isMeshStandardMaterial?V.environment:null,Pt=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Js,At=(J.isMeshStandardMaterial?at:$).get(J.envMap||St),Ht=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Wt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Bt=!!Z.morphAttributes.position,ne=!!Z.morphAttributes.normal,xe=!!Z.morphAttributes.color,Pe=Ji;J.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Pe=_.toneMapping);let ye=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ge=ye!==void 0?ye.length:0,kt=lt.get(J),Te=m.state.lights;if(ee===!0&&(j===!0||L!==A)){let un=L===A&&J.id===T;mt.setState(J,L,un)}let oe=!1;J.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Te.state.version||kt.outputColorSpace!==Pt||W.isBatchedMesh&&kt.batching===!1||!W.isBatchedMesh&&kt.batching===!0||W.isBatchedMesh&&kt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&kt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&kt.instancing===!1||!W.isInstancedMesh&&kt.instancing===!0||W.isSkinnedMesh&&kt.skinning===!1||!W.isSkinnedMesh&&kt.skinning===!0||W.isInstancedMesh&&kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&kt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&kt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&kt.instancingMorph===!1&&W.morphTexture!==null||kt.envMap!==At||J.fog===!0&&kt.fog!==ft||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==mt.numPlanes||kt.numIntersection!==mt.numIntersection)||kt.vertexAlphas!==Ht||kt.vertexTangents!==Wt||kt.morphTargets!==Bt||kt.morphNormals!==ne||kt.morphColors!==xe||kt.toneMapping!==Pe||kt.morphTargetsCount!==ge)&&(oe=!0):(oe=!0,kt.__version=J.version);let Tn=kt.currentProgram;oe===!0&&(Tn=ja(J,V,W));let Mr=!1,En=!1,Lo=!1,Ee=Tn.getUniforms(),zn=kt.uniforms;if(tt.useProgram(Tn.program)&&(Mr=!0,En=!0,Lo=!0),J.id!==T&&(T=J.id,En=!0),Mr||A!==L){tt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ee.setValue(N,"projectionMatrix",L.projectionMatrix),Ee.setValue(N,"viewMatrix",L.matrixWorldInverse);let vn=Ee.map.cameraPosition;vn!==void 0&&vn.setValue(N,wt.setFromMatrixPosition(L.matrixWorld)),nt.logarithmicDepthBuffer&&Ee.setValue(N,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ee.setValue(N,"isOrthographic",L.isOrthographicCamera===!0),A!==L&&(A=L,En=!0,Lo=!0)}if(W.isSkinnedMesh){Ee.setOptional(N,W,"bindMatrix"),Ee.setOptional(N,W,"bindMatrixInverse");let un=W.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ee.setValue(N,"boneTexture",un.boneTexture,pt))}W.isBatchedMesh&&(Ee.setOptional(N,W,"batchingTexture"),Ee.setValue(N,"batchingTexture",W._matricesTexture,pt),Ee.setOptional(N,W,"batchingIdTexture"),Ee.setValue(N,"batchingIdTexture",W._indirectTexture,pt),Ee.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&Ee.setValue(N,"batchingColorTexture",W._colorsTexture,pt));let Bn=Z.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&ht.update(W,Z,Tn),(En||kt.receiveShadow!==W.receiveShadow)&&(kt.receiveShadow=W.receiveShadow,Ee.setValue(N,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(zn.envMap.value=At,zn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(zn.envMapIntensity.value=V.environmentIntensity),En&&(Ee.setValue(N,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&wm(zn,Lo),ft&&J.fog===!0&&rt.refreshFogUniforms(zn,ft),rt.refreshMaterialUniforms(zn,J,G,q,m.state.transmissionRenderTarget[L.id]),vo.upload(N,zf(kt),zn,pt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(vo.upload(N,zf(kt),zn,pt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ee.setValue(N,"center",W.center),Ee.setValue(N,"modelViewMatrix",W.modelViewMatrix),Ee.setValue(N,"normalMatrix",W.normalMatrix),Ee.setValue(N,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let un=J.uniformsGroups;for(let vn=0,Dh=un.length;vn<Dh;vn++){let Ls=un[vn];Jt.update(Ls,Tn),Jt.bind(Ls,Tn)}}return Tn}function wm(L,V){L.ambientLightColor.needsUpdate=V,L.lightProbe.needsUpdate=V,L.directionalLights.needsUpdate=V,L.directionalLightShadows.needsUpdate=V,L.pointLights.needsUpdate=V,L.pointLightShadows.needsUpdate=V,L.spotLights.needsUpdate=V,L.spotLightShadows.needsUpdate=V,L.rectAreaLights.needsUpdate=V,L.hemisphereLights.needsUpdate=V}function Tm(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(L,V,Z){let J=lt.get(L);J.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),lt.get(L.texture).__webglTexture=V,lt.get(L.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,V){let Z=lt.get(L);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let Em=N.createFramebuffer();this.setRenderTarget=function(L,V=0,Z=0){U=L,S=V,R=Z;let J=!0,W=null,ft=!1,St=!1;if(L){let At=lt.get(L);if(At.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(At.__webglFramebuffer===void 0)pt.setupRenderTarget(L);else if(At.__hasExternalTextures)pt.rebindTextures(L,lt.get(L.texture).__webglTexture,lt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Bt=L.depthTexture;if(At.__boundDepthTexture!==Bt){if(Bt!==null&&lt.has(Bt)&&(L.width!==Bt.image.width||L.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(L)}}let Ht=L.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(St=!0);let Wt=lt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Wt[V])?W=Wt[V][Z]:W=Wt[V],ft=!0):L.samples>0&&pt.useMultisampledRTT(L)===!1?W=lt.get(L).__webglMultisampledFramebuffer:Array.isArray(Wt)?W=Wt[Z]:W=Wt,b.copy(L.viewport),D.copy(L.scissor),w=L.scissorTest}else b.copy(ct).multiplyScalar(G).floor(),D.copy(zt).multiplyScalar(G).floor(),w=Kt;if(Z!==0&&(W=Em),tt.bindFramebuffer(N.FRAMEBUFFER,W)&&J&&tt.drawBuffers(L,W),tt.viewport(b),tt.scissor(D),tt.setScissorTest(w),ft){let At=lt.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,At.__webglTexture,Z)}else if(St){let At=V;for(let Ht=0;Ht<L.textures.length;Ht++){let Wt=lt.get(L.textures[Ht]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,Z,At)}}else if(L!==null&&Z!==0){let At=lt.get(L.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,At.__webglTexture,Z)}T=-1},this.readRenderTargetPixels=function(L,V,Z,J,W,ft,St,Pt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=lt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At){tt.bindFramebuffer(N.FRAMEBUFFER,At);try{let Ht=L.textures[Pt],Wt=Ht.format,Bt=Ht.type;if(!nt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=L.width-J&&Z>=0&&Z<=L.height-W&&(L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pt),N.readPixels(V,Z,J,W,Ft.convert(Wt),Ft.convert(Bt),ft))}finally{let Ht=U!==null?lt.get(U).__webglFramebuffer:null;tt.bindFramebuffer(N.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(L,V,Z,J,W,ft,St,Pt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=lt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&St!==void 0&&(At=At[St]),At)if(V>=0&&V<=L.width-J&&Z>=0&&Z<=L.height-W){tt.bindFramebuffer(N.FRAMEBUFFER,At);let Ht=L.textures[Pt],Wt=Ht.format,Bt=Ht.type;if(!nt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ne),N.bufferData(N.PIXEL_PACK_BUFFER,ft.byteLength,N.STREAM_READ),L.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Pt),N.readPixels(V,Z,J,W,Ft.convert(Wt),Ft.convert(Bt),0);let xe=U!==null?lt.get(U).__webglFramebuffer:null;tt.bindFramebuffer(N.FRAMEBUFFER,xe);let Pe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await a0(N,Pe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ne),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ft),N.deleteBuffer(ne),N.deleteSync(Pe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,V=null,Z=0){let J=Math.pow(2,-Z),W=Math.floor(L.image.width*J),ft=Math.floor(L.image.height*J),St=V!==null?V.x:0,Pt=V!==null?V.y:0;pt.setTexture2D(L,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,St,Pt,W,ft),tt.unbindTexture()};let Am=N.createFramebuffer(),Cm=N.createFramebuffer();this.copyTextureToTexture=function(L,V,Z=null,J=null,W=0,ft=null){ft===null&&(W!==0?(no("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=W,W=0):ft=0);let St,Pt,At,Ht,Wt,Bt,ne,xe,Pe,ye=L.isCompressedTexture?L.mipmaps[ft]:L.image;if(Z!==null)St=Z.max.x-Z.min.x,Pt=Z.max.y-Z.min.y,At=Z.isBox3?Z.max.z-Z.min.z:1,Ht=Z.min.x,Wt=Z.min.y,Bt=Z.isBox3?Z.min.z:0;else{let Bn=Math.pow(2,-W);St=Math.floor(ye.width*Bn),Pt=Math.floor(ye.height*Bn),L.isDataArrayTexture?At=ye.depth:L.isData3DTexture?At=Math.floor(ye.depth*Bn):At=1,Ht=0,Wt=0,Bt=0}J!==null?(ne=J.x,xe=J.y,Pe=J.z):(ne=0,xe=0,Pe=0);let ge=Ft.convert(V.format),kt=Ft.convert(V.type),Te;V.isData3DTexture?(pt.setTexture3D(V,0),Te=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(pt.setTexture2DArray(V,0),Te=N.TEXTURE_2D_ARRAY):(pt.setTexture2D(V,0),Te=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);let oe=N.getParameter(N.UNPACK_ROW_LENGTH),Tn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Mr=N.getParameter(N.UNPACK_SKIP_PIXELS),En=N.getParameter(N.UNPACK_SKIP_ROWS),Lo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ye.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ye.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ht),N.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Bt);let Ee=L.isDataArrayTexture||L.isData3DTexture,zn=V.isDataArrayTexture||V.isData3DTexture;if(L.isDepthTexture){let Bn=lt.get(L),un=lt.get(V),vn=lt.get(Bn.__renderTarget),Dh=lt.get(un.__renderTarget);tt.bindFramebuffer(N.READ_FRAMEBUFFER,vn.__webglFramebuffer),tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Dh.__webglFramebuffer);for(let Ls=0;Ls<At;Ls++)Ee&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,lt.get(L).__webglTexture,W,Bt+Ls),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,lt.get(V).__webglTexture,ft,Pe+Ls)),N.blitFramebuffer(Ht,Wt,St,Pt,ne,xe,St,Pt,N.DEPTH_BUFFER_BIT,N.NEAREST);tt.bindFramebuffer(N.READ_FRAMEBUFFER,null),tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||L.isRenderTargetTexture||lt.has(L)){let Bn=lt.get(L),un=lt.get(V);tt.bindFramebuffer(N.READ_FRAMEBUFFER,Am),tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Cm);for(let vn=0;vn<At;vn++)Ee?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Bn.__webglTexture,W,Bt+vn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Bn.__webglTexture,W),zn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,un.__webglTexture,ft,Pe+vn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,un.__webglTexture,ft),W!==0?N.blitFramebuffer(Ht,Wt,St,Pt,ne,xe,St,Pt,N.COLOR_BUFFER_BIT,N.NEAREST):zn?N.copyTexSubImage3D(Te,ft,ne,xe,Pe+vn,Ht,Wt,St,Pt):N.copyTexSubImage2D(Te,ft,ne,xe,Ht,Wt,St,Pt);tt.bindFramebuffer(N.READ_FRAMEBUFFER,null),tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else zn?L.isDataTexture||L.isData3DTexture?N.texSubImage3D(Te,ft,ne,xe,Pe,St,Pt,At,ge,kt,ye.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(Te,ft,ne,xe,Pe,St,Pt,At,ge,ye.data):N.texSubImage3D(Te,ft,ne,xe,Pe,St,Pt,At,ge,kt,ye):L.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ft,ne,xe,St,Pt,ge,kt,ye.data):L.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ft,ne,xe,ye.width,ye.height,ge,ye.data):N.texSubImage2D(N.TEXTURE_2D,ft,ne,xe,St,Pt,ge,kt,ye);N.pixelStorei(N.UNPACK_ROW_LENGTH,oe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Tn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Mr),N.pixelStorei(N.UNPACK_SKIP_ROWS,En),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Lo),ft===0&&V.generateMipmaps&&N.generateMipmap(Te),tt.unbindTexture()},this.initRenderTarget=function(L){lt.get(L).__webglFramebuffer===void 0&&pt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?pt.setTextureCube(L,0):L.isData3DTexture?pt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?pt.setTexture2DArray(L,0):pt.setTexture2D(L,0),tt.unbindTexture()},this.resetState=function(){S=0,R=0,U=null,tt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Ya=new z;function Zn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ya.copy(t),Ya[i]=0,Ya.normalize();let l=.5*o/(o+a),u=1-Ya.angleTo(n)/c;return Math.sign(Ya[e])===1?u*l:a/(o+a)+l+l*(1-u)}var mh=class n extends li{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,u=new z(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=h.length/6,g=new z,p=.5/o;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),h[m+0]=u.x*Math.sign(c.x)+l.x*r,h[m+1]=u.y*Math.sign(c.y)+l.y*r,h[m+2]=u.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/x)){case 0:g.set(1,0,0),d[v+0]=Zn(g,l,"z","y",r,i),d[v+1]=1-Zn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[v+0]=1-Zn(g,l,"z","y",r,i),d[v+1]=1-Zn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[v+0]=1-Zn(g,l,"x","z",r,t),d[v+1]=Zn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),d[v+0]=1-Zn(g,l,"x","z",r,t),d[v+1]=1-Zn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),d[v+0]=1-Zn(g,l,"x","y",r,t),d[v+1]=1-Zn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[v+0]=Zn(g,l,"x","y",r,t),d[v+1]=1-Zn(g,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Ki(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}function se(n,t,e,i=0){let s=Math.cos(i),r=Math.sin(i);return(o,a,c,l,u,h,f,d,x=0,g=0,p=0)=>n(o,t+s*a+r*l,c,e+s*l-r*a,u,h,f,d,i+x,g,p)}function Gy(){let n=new li,t=n.attributes.position;for(let e=0;e<t.count;e++)t.getY(e)>0&&(t.setX(e,t.getX(e)*.84),t.setZ(e,t.getZ(e)*.62-.04));return n.computeVertexNormals(),n}var Af=new co;for(let n=0;n<10;n++){let t=n%2?.21:.5,e=Math.PI*n/5;Af[n?"lineTo":"moveTo"](Math.sin(e)*t,Math.cos(e)*t)}Af.closePath();var G0=new li,Wy={box:G0,glow:G0,star:new La(Af,{depth:1,bevelEnabled:!1}),cab:Gy(),round:new mh(1,1,1,1,.19),ball:new tr(.5,12,9),rock:new Sa(.5),pole:new js(.5,.5,1,10),tyre:new js(.5,.5,1,24),tip:new ba(.5,1,9),wheel:new Da(.45,.05,6,22),pane:new hi},Xy=new gs,qy=new Ei;function ji(n,t,e=!1){let i=new Map,s=new me,r=new ci,o=new Sn,a=new z,c=new z,l=new Vt;function u(f,d,x,g,p,m,v,M,_=0,C=0,S=0){let R=i.get(f);R||(R={matrices:[],colors:[],count:0},i.set(f,R)),s.compose(a.set(d,x,g),r.setFromEuler(o.set(S,_,C,"YXZ")),c.set(p,m,v)),s.toArray(R.matrices,R.count*16),l.set(M).toArray(R.colors,R.count*3),R.count++}function h(){for(let[f,d]of i){let x=d.mesh;if(!x||x.instanceMatrix.count<d.count){x&&(n.remove(x),x.dispose());let[g,p]=t[f]||[f,f==="glow"||f==="star"?qy:Xy],m=e?2**Math.ceil(Math.log2(Math.max(d.count,16))):d.count;x=d.mesh=new _a(Wy[g],p,m),p.isMeshLambertMaterial&&(x.castShadow=["brick","box","round","pole"].includes(f),x.receiveShadow=!0),x.setColorAt(0,l),x.frustumCulled=!e,n.add(x)}x.count=d.count,d.count&&(x.instanceMatrix.array.set(d.matrices),x.instanceColor.array.set(d.colors),x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0,e||x.computeBoundingSphere(),d.count=d.matrices.length=d.colors.length=0)}}return{put:u,flush:h,show(f){for(let{mesh:d}of i.values())d.visible=f}}}var Ne=1645094,Cf=1381671,Ii=4730412,W0=16756857,ws=16760386,di=12306391,X0=[[4285011,2570567,2371635,10038822],[11361586,4733252,5386023,11871001],[4351385,2767966,1586260,15177002],[12991527,3616067,15188118,15975538],[2384743,2696766,6960165,13595974],[6504540,2629944,10177857,14459256],[3225156,2695474,2235693,9840945]];function xn(n,t,e,i,s,r,o,a=!0,c=1,l=!1,u=0){let h=se(n,t,e,i),f=u?.926+u%6*.024:1,d=u?.9+u%5*.057:1,x=(U,T,A,b,D,w,P,...F)=>h(U,T*d,A*f,b*d,D*d,w*f,P*d,...F),[,g,p,m]=X0[s],v=u&&u%3!==0?[3627369,9260075,6960435,7104595,3428413,5457008,2318195][u%7]:X0[s][0];l&&(c*=.62+.32*Math.sin(r),x("box",0,1.56,.165,.39,.067,.102,16772047),x("box",.145,1.57,.219,.068,.037,.008,11223348));let M=Math.sin(r)*.29*c,_=Math.abs(M)*.21+.011*Math.sin(o*3),C=(U,T,A,b,D,w,P,F,O=0,q=0,G=0)=>x(U,T,A+_,b,D,w,P,F,O,q,G),S=(...U)=>C(a?"round":"box",...U),R=(...U)=>C(a?"ball":"rock",...U);x("shade",0,.026,0,1.53,1.12,1,1183523,0,0,-Math.PI/2);for(let U of[-1,1]){let P=function(F,O,q,G,X){x("round",U*.134,(F+q)/2,(O+G)/2,X,Math.hypot(q-F,G-O)+.095,X,g,0,0,Math.atan2(G-O,q-F))},T=U*M,A=Math.max(0,-U*Math.cos(r))*.177*c,b=T+.055;x("round",U*.134,.105+A,b,.211,.194,.35,Ne),x("box",U*.134,.04+A,b,.218,.061,.353,Cf);let D=.45+A*.58,w=T*.55+A*.69;P(.15+A,T,D,w,.204),P(D,w,.87+_,0,.236),S(U*.333,1.157,T*.44,.215,.397,.282,v,0,U*.14,-T*1.65),S(U*.367,.923+Math.abs(T)*.18,T+.061,.196,.32,.241,v,0,-U*.08,-T*1.7-.3),R(U*.356,.756+Math.abs(T)*.41,T*1.31+.132,.173,.205,.185,Ii),a&&(S(U*.364,.85+Math.abs(T)*.247,T*1.13+.096,.202,.061,.237,g,0,0,-T*1.7-.3),S(U*.2,1.32,0,.19,.033,.24,s===0?2375726:v),s||S(U*.212,1.344,0,.11,.018,.044,ws))}if(S(0,1.045,0,.591,.645,.399,v),S(0,.889,0,.6,.087,.418,s===2?1648965:Ii),S(0,.89,.219,.124,.081,.03,s===0?ws:di),R(0,1.356,0,.625,.195,.491,m),R(0,1.419,0,.55,.151,.45,m),a){S(.153,1.234,-.219,.154,.397,.06,m,0,.29),S(0,1.133,.194,.03,.36,.025,g);for(let U of[-1,1]){S(U*.151,1.117,.208,.164,.161,.041,v),S(U*.151,1.163,.236,.179,.043,.024,g);for(let T=0;T<3;T++)R(U*.051,1.002+T*.11,.215,.026,.026,.022,s===0?ws:di)}if(s===2){S(-.18,.854,-.248,.278,.266,.139,Ii),S(-.176,1.038,-.245,.062,.303,.058,di,0,.219);for(let U of[-1,1])S(-.218+.062*U,1.182,-.245,.054,.11,.057,di,0,.218-U*.31)}else s===0&&(S(.234,.951,-.221,.135,.287,.118,Ne),S(.258,1.154,-.236,.019,.18,.019,Cf),S(0,1.134,-.211,.606,.084,.035,Ii,0,.58))}if(s===1){S(-.147,1.191,.215,.169,.425,.065,m,0,-.245),S(-.18,1.053,.252,.163,.029,.035,16760163,0,-.245);for(let U of[-1,1])S(U*.238,1.568,.132,.044,.17,.084,p)}if(s===2){for(let U of[-1,1])S(U*.181,1.176,.222,.061,.335,.046,g);S(0,1.042,.236,.389,.252,.057,g),S(.075,1.081,.276,.031,.146,.027,di)}if(a){S(0,.818,0,.625,.137,.429,v),S(0,1.244,-.197,.529,.168,.056,v);for(let U of[-1,1])S(U*.22,.832,.21,.154,.092,.046,v,0,U*.19),S(U*.216,.853,.238,.127,.018,.012,g,0,U*.19),S(U*.114,1.31,.198,.192,.121,.084,g,0,U*.46);if(s===0){S(-.18,1.09,-.237,.14,.17,.071,2502954),S(0,1.258,-.235,.195,.049,.034,14794104),S(.161,1.23,.231,.138,.062,.033,15062683);for(let U of[-1,1])S(U*.42,1.176,0,.038,.137,.14,2833480),R(U*.445,1.189,0,.019,.074,.079,ws),S(U*.224,.882,-.198,.124,.13,.123,3484459);S(-.193,.953,-.26,.14,.203,.054,Ii),S(-.194,.989,-.29,.132,.021,.01,ws)}else if(u%3===1){S(0,1.063,-.285,.521,.499,.214,Ii),S(0,1.225,-.392,.531,.184,.049,9986363);for(let U of[-1,1])S(U*.144,1.106,-.423,.05,.18,.023,13809549);S(0,1.136,.223,.611,.064,.043,Ii,0,-.66)}else u%3===2&&(S(.38,.6,.149,.32,.251,.215,10846804),S(.38,.611,.149,.045,.257,.22,16768939),S(.38,.621,.149,.33,.04,.224,16768939))}S(0,1.622,.018,.474,.471,.456,W0),R(0,1.668,-.091,.534,.539,.398,Ne),R(0,1.566,.249,.086,.085,.072,15631954),S(0,1.484,.247,.094,.018,.013,8011060);for(let U of[-1,1])R(.105*U,1.621,.246,.042,.072,.026,Ne),a&&(R(.113*U,1.636,.261,.014,.019,.009,16775143),R(.226*U,1.56,.061,.079,.139,.098,W0),u%4===2&&(C("wheel",U*.105,1.62,.272,.147,.132,.102,5454893),S(0,1.625,.269,.07,.012,.023,Ne)),S(.105*U,1.686,.248,.099,.026,.019,Ii,0,.091*U),R(.15*U,1.548,.242,.086,.042,.019,15959653)),S(U*.251,1.627,-.016,.094,.249,.292,p);if(R(0,1.817,0,.646,.396,.622,p),S(0,1.808,.167,.562,.193,.275,p),s===1&&S(0,1.848,.304,.497,.129,.021,9331273),s===0)S(0,1.741,.26,.498,.047,.24,Ne),C("pole",0,1.848,.018,.639,.221,.639,3230786),C("pole",0,1.772,.027,.63,.052,.63,2107180),C("pole",0,1.951,.013,.668,.036,.668,6848877),S(0,1.79,.326,.376,.021,.041,ws),R(0,1.851,.31,.119,.138,.032,ws),R(0,1.854,.323,.082,.098,.031,14361365);else if(s===2)S(0,1.775,.303,.485,.041,.225,p);else if(s===6)S(0,1.501,.215,.46,.163,.123,3418932);else if(s>2&&(u%2?R(0,2.016,0,.171,.18,.17,m):S(0,1.852,.281,.523,.18,.092,p),u%5===1&&S(0,1.511,.253,.169,.051,.033,Ii),a))for(let U of[-1,1])S(U*.262,1.578,.045,.115,.175,.189,p)}function q0(n,t,e,i,s){for(let[r,o,a,c]of[[0,1,.22,Cf],[.11,.66,.052,di],[.14,.51,.024,3683656],[.16,.32,.029,di]])n("tyre",e*(i+r),s,t,s*2*o,a,s*2*o,c,0,Math.PI/2)}function Mo(n,t,e,i,s,r,o=!1,a=!1,c=100){let l=se(n,e,i,s),u=(...h)=>l("box",...h);l("shade",0,.022,0,3.65,7,1,526105,0,0,-Math.PI/2),l("shade",0,.023,0,2.75,5.44,1,460058,0,0,-Math.PI/2),l("round",0,.584,0,1.806,.583,4.48,r),u(0,.466,0,1.8,.296,4.29,r),u(0,.855,-.019,1.791,.101,4.124,r),l("glass",0,1.172,-.219,1.72,.562,2.722,16777215),l("round",0,1.46,-.324,1.48,.105,1.756,r),l("round",0,1.507,-.341,1.39,.034,1.58,13096685);for(let h of[-1,1]){for(let f of[-1,1])q0(l,1.425*f,h,.846,.344),l("box",h*.791,1.17,-.246+f*1.104,f>0?.076:.149,.753,f>0?.091:.22,r,0,h*.236,f>0?-.796:.696),u(h*.904,.667,f*.046,.013,.384,.021,Ii),u(h*.914,.766,f*.59-.47,.029,.046,.158,Ne);if(u(h*.799,1.16,-.127,.068,.55,.113,Ne,0,h*.24),u(h*.751,1.368,-.31,.031,.038,1.72,5399681),u(h*.909,.521,0,.028,.089,2.193,Ne),u(h*.91,.875,-.104,.03,.044,2.855,di),u(h*.93,.946,.781,.264,.055,.076,Ne),l("round",h*1.03,.993,.786,.224,.154,.117,Ne),u(h*1.03,.994,.725,.181,.106,.024,di),u(0,.391,h*2.199,1.851,.169,.189,Ne),u(0,.43,h*2.285,1.802,.029,.019,di),u(h*.583,.68,2.229,.533,.243,.038,Ne),(c>=70||h===1)&&l("glow",h*.557,.68,2.258,.39,.163,.027,16775875),l("glow",h*.794,.68,2.253,.079,.162,.028,16745756),l("glow",h*.599,.678,-2.237,.456,.185,.041,a?16728627:13179158),a&&(l("halo",h*.599,.676,-2.309,1.335,1.087,1,16721174,Math.PI),l("pool",h*.573,.036,-2.461,1.84,2.594,1,16131598,0,0,-Math.PI/2)),l("glow",h*.41,.68,-2.26,.078,.137,.023,16757331),(c>=70||h===1)&&l("halo",h*.57,.67,2.303,1.36,1.16,1,16756549),l("pool",h*.68,.018,4.43,2.459,6.62,1,16756296,-h*.065,0,-Math.PI/2),l("pool",h*.66,.017,-2.65,1.4,2.7,1,12395041,0,0,-Math.PI/2),o){u(h*.917,.628,-.1,.018,.107,2.135,Ne);for(let f=0;f<16;f++)u(h*.929,.628+(f%2-.5)*.055,f*.133-1.101,.012,.052,.11,16777215);t(l,"\u51FA\u79DF",h*.926,.756,.359,.432,.169,"#186052","#fff3be",h*Math.PI/2),t(l,"TAXI",0,1.666,-.264+h*.143,.578,.219,"#ffdf5b","#251c18",h===1?0:Math.PI),t(l,"\u677E A\xB71966",0,.487,h*2.301,.492,.156,"#19457c","#fcf9df",h===1?0:Math.PI)}}u(0,.68,2.245,.647,.218,.031,Ne);for(let h=0;h<3;h++)u(0,.609+.07*h,2.265,.574,.016,.017,di);for(let h of[-1,1])u(h*.341,.925,1.146,.547,.027,.042,Ne,-.157),u(h*.472,.916,1.575,.026,.019,.163,Ne);if(c<100){for(let h=0;h<5;h++)u(-.6+h*.055,.912,1.8,.025,.012,.38-h*.047,5128515,.7);for(let h of[-1,1])for(let f=0;f<3;f++)u(h*.93,.76+f*.031,-1.51,.021,.022,.49-f*.103,5719096,0,0,.14);c<70&&u(-.45,.974,1.676,.85,.094,1.12,r,.04,.092,-.15),c<40&&u(-.18,.28,2.36,1.89,.15,.13,Ne,.18,.13)}o&&u(0,1.639,-.264,.59,.249,.266,16758808)}function Y0(n,t,e,i,s){let r=se(n,e,i,s);r("shade",0,.019,0,4.8,12,1,789542,0,0,-Math.PI/2),r("round",0,1.66,0,2.53,2.692,9.45,16772541),r("box",0,.914,0,2.558,1.091,9.286,1544070),r("box",0,1.27,0,2.57,.089,9.295,14261320),r("round",0,2.974,0,2.399,.144,8.971,15069183),r("box",0,.462,4.673,2.431,.189,.192,Ne);for(let o of[-1,1]){for(let a of[-1,1])r("box",o*.57,2.007,a*4.697,1.074,.975,.066,2241869),q0(r,a*2.99,o,1.216,.491);for(let a=0;a<7;a++)r("box",1.272*o,2.054,-3.7+a*1.225,.034,.964,1.102,2307927),r("box",1.291*o,2.319,-3.7+a*1.225,.028,.23,1.066,5466249);r("glow",o*.912,.911,4.68,.281,.232,.103,16776357),r("pool",o*.984,.025,6.1,3,6,1,16758108,0,0,-Math.PI/2),t(r,"\u677E \u5317 \u516C \u4EA4",o*1.297,.929,0,2.37,.466,"#146761","#fff8cb",o*Math.PI/2)}t(r,"1 \u8DEF\u3000\u706B\u8F66\u7AD9",0,2.728,4.709,1.703,.346,"#ffefbe","#9d2819")}function Rf(n,t,e,i,s=!0,r=100,o=!1){let{x:a,z:c,angle:l}=e;Mo(n,t,a,c,l,15922164,!1,o||e.path?.length===0,r);let u=se(n,a,c,l);u("pole",-.58,1.46,-1.742,.023,1.091,.023,Ne,0,0,-.23),u("box",0,.932,1.695,.77,.044,.723,2246792),u("star",0,.961,1.725,.336,.336,.032,ws,0,0,-Math.PI/2),t(u,"\u677E \u5317 \u516C \u5B89",0,.971,-1.915,.864,.243,"#154678","#ffffff",Math.PI),u("box",0,1.59,-.24,1.34,.12,.32,Ne);for(let h of[-1,1]){u("box",h*.915,.57,0,.022,.25,2.02,1594258),t(u,"\u516C \u5B89",h*.94,.661,.23,.72,.32,"#eff2f3","#15437a",h*Math.PI/2),t(u,"\u677E A\xB70196",0,.479,2.312*h,.56,.168,"#eeeeea","#262439",h>0?0:Math.PI),u("box",h*.919,.457,0,.021,.039,2.16,15648851),u("box",h*.55,.73,-2.284,.47,.092,.036,13903399);let f=s&&Math.sin(i*7)*h>0,d=h>0?16721952:2717695;if(u("glow",h*.37,1.73,-.24,.61,.18,.29,f?d:h>0?9184043:2444685),f){for(let x of[0,Math.PI])u("halo",h*.37,1.78,-.24,3.5,3.5,1,d,x);u("pool",h*1.7,.047,0,5,7,1,d,0,0,-Math.PI/2)}}}var bo=3031370,Za=16187391,Ts=16763751,Z0=14890275,wn=Math.PI;function Yy(n,t){let e=document.createElement("canvas");e.width=2048,e.height=768;let i=e.getContext("2d");i.scale(10,10),i.translate(100,-128);let s=i.createLinearGradient(0,128,0,170);for(let[a,c]of[[0,"#ecf9ff"],[.08,"#8db8c1"],[.35,"#76a5ba"],[.66,"#376c89"],[.74,"#22445d"],[1,"#1a3648"]])s.addColorStop(a,c);i.fillStyle=s,i.fillRect(-100,128,205,80);for(let a=0;a<4500;a++){let c=200*t()-100,l=128+t()*55;i.fillStyle=t()>.33?"#d3f9ff28":"#195e7018",i.fillRect(c,l,t()*(l>156?7:2.5),.03+t()*.14)}for(let a=0;a<400;a++){let c=200*t()-100,l=129+t()*27;i.beginPath(),i.strokeStyle=a%4?"#fff5":"#25456059",i.lineWidth=.064,i.moveTo(c,l);for(let u=1;u<6;u++)i.lineTo(c+u*.67,l+u*Math.sin(a)*.7+t()*.42);i.stroke()}for(let a=0;a<85;a++){i.strokeStyle=a<2?"#eefaff":"#fcffff42",i.lineWidth=a<2?.22:.055,i.beginPath();let c=a<2?a*4:t()*6-1;i.ellipse(-13.5,140,20-c,12-c,0,a<2?0:t()*wn,a<2?wn*2:wn+t()*wn),i.stroke()}i.textAlign="center",i.fillStyle="#e4f9ffe0",i.font="bold 3px serif",i.translate(-13.5,140),i.rotate(wn),i.fillText("\u677E \u5317  \xB7  1 9 9 6",0,1,19);let r=new Ks(e);r.colorSpace=je,r.anisotropy=4;let o=new Be(new hi(204.8,76.8),new Ua({map:r,specular:7181736,shininess:36}));return o.rotation.x=-wn/2,o.position.set(2.4,.012,166.4),n.add(o),o}function J0(n,t){let e=Ki(1212),i=Yy(n,e),s=ji(n,t.materials),{put:r}=s;for(let o=-96;o<100;o+=16){r("box",o,2.92,165,2.7,5.9,5.2,7630442),r("box",o,5.6,165,3.25,.64,6,11973537),r("box",o+8,6,165,16,.62,4.9,bo),r("box",o+8,6.35,165,16,.1,5,Za);for(let a of[-1,1]){let c=165+a*2.24;r("box",o+8,11.4,c,16,.41,.38,bo),r("box",o+8,11.64,c,16,.12,.39,Za);for(let l=0;l<4;l++){let u=o+l*4;r("box",u,8.75,c,.24,5.5,.28,bo),r("box",u+2,8.84,c,6.53,.26,.31,6963251,0,(l%2?1:-1)*.907),r("box",u,11.4,165,.27,.28,4.6,bo),a<0&&(r("glow",u,6.31,c-.3,.26,.25,.16,Ts),r("halo",u,6.31,c-.4,2,2,1,16742949,wn))}}r("pool",o,.026,160,2,11,1,Ts,0,0,-wn/2),r("rock",o+8,-1,187,31,9,20,Za);for(let a=0;a<5;a++){let c=1.4+e()*3;r("rock",o+a*3.2,.18,178+e()*3,5,c,6,8689837),r("rock",o+a*3.2,.48,178.8,5,c,5,Za)}}for(let o=0;o<96;o++){let a=e()*200-100,c=184+e()*8,l=3+e()*8;r("tip",a,2+l/2,c,l*.56,l,l*.56,1655358),r("tip",a,2+l*.68,c,l*.43,l*.78,l*.43,Za),o%4===0&&r("box",a,l,197,8,l*2,9,4547196)}for(let o=0;o<6;o++){let{x:a,z:c}=Wn[o];r("pole",a,1.32,c,.06,2.67,.06,bo),r("pole",a,.16,c,.58,.31,.58,Z0),r("glow",a,2.68,c,.16,.16,.16,Ts),r("shade",a,.024,c,1.6,1.6,1,1381683,0,0,-wn/2)}return s.flush(),o=>{i.visible=o,s.show(o)}}function Zy(n,t,e){let i=(t*7+116)%290-97;for(let s=0;s<8;s++){let r=i-s*11;if(!(Math.abs(r-e)>70||Math.abs(r)>105)){n("round",r,8.12,165,10.65,2.64,3.17,s?1591095:8856857),n("box",r,8.02,163.39,10.42,.19,.04,Ts),n("round",r,9.46,165,10.56,.42,3.1,12768476);for(let o=-4;o<=4;o++)n("glow",r+o*1.08,8.68,163.38,.8,.8,.04,(s+o)%4?16764797:8677461);for(let o of[-3.7,3.7])n("box",r+o,6.64,165,2.4,.51,2.7,1381924);s||n("halo",r+4.86,8.64,163.22,4,4,1,Ts,wn)}}}function Jy(n,t,e,i){for(let s of[-1,1]){let r=se(n,20+s*4.7,92,wn);r("box",0,.46,1.8,4,.9,.89,9720111),r("box",0,.94,1.8,4.1,.11,.96,14199915);for(let o of[-1,1])r("pole",o*1.94,1.27,1.83,.075,2.52,.075,bo);for(let o=0;o<12;o++){let a=(o-5.5)*.36,c=o%2?16769442:s<0?Z0:1673346;r("box",a,2.71,1.47,.37,.115,2.23,c,0,0,.17),r("box",a,2.39,2.54,.37,.32,.067,c)}if(!i){r("box",0,1.61,1.8,3.9,1.4,.94,5924701);continue}t(r,s<0?"\u51BB\u68A8 \xB7 \u4E09\u5143\u4E00\u888B":"\u51B0 \u7CD6 \u846B \u82A6",0,.52,2.27,2.5,.58,"#962312","#fff8dc"),xn(r,.78,.67,0,s<0?3:4,0,e,!0,0);for(let o=0;o<13;o++){let a=(o-6)*.275;s>0&&r("pole",a,1.46,1.79,.03,1,.03,Ts);for(let c=0;c<4;c++)s>0?r("ball",a,1.4+c*.15,1.79,.17,.17,.17,c%2?11866115:16532768):r("rock",a,1.13+(c===3?.21:0),c===3?1.77:1.54+c*.25,.31,.29,.31,o%3?4991265:11360797)}}}function $0(n,t,e,i){if(n.z>74){Zy(t,n.block.arrival!=null&&i>0?i-n.block.arrival+2:i,n.x);for(let r=0;r<6;r++){let{x:o,z:a}=Wn[r],c=n.block.race?.next,l=c!=null&&c%6===r,u=.14*Math.sin(i*4+r);t("glow",o+.53,2.18,a,1.1,.65,.04,l?16768064:13837852,u),l&&(t("tip",o,3.56+.25*Math.sin(i*5),a,.98,1.13,.98,Ts,0,0,wn),t("pool",o,.031,a,6,6,1,Ts,0,0,-wn/2))}if(n.x<28&&fe(n)>=6&&fe(n)<22)for(let r=0;r<5;r++){let o=i*(.4+r*.041)+r*1.24,a=-13.5+12*Math.sin(o),c=140+5*Math.cos(o);xn(t,a,c,Math.atan2(12*Math.cos(o),-5*Math.sin(o)),r+1,i*4+r,i,!0,.62),t("shade",a,.024,c,2,2,1,1450800,0,0,-wn/2)}}Math.abs(n.x-20)<30&&n.z<105&&Jy(t,e,i,fe(n)>=5&&fe(n)<11);let s=n.block.shop;if(s&&Math.abs(n.x-20)<38&&n.z>90){e(t,Oo[s.brand],20,3.69,108.42,7.48,1.1,"#134137","#ffe187");for(let r of[-1,1])for(let o=0;o<10;o++)t("box",20+r*4.92+(o-4.5)*.43,2.7,109,.44,.11,2,o%2?16770993:[13186583,14120728,3901322][s.brand],0,0,.19)}}var Es=16761691,$y=10825246,Nn=2499638,If=[16758091,6682074,16732482,16770476];function K0(n,t,e,i,s,r,o){let a=Math.ceil(s/.47);for(let c=0;c<a;c++){let l=(c+.5)/a,u=(l-.5)*s,h=e-2.6*l*(1-l),f=o?If[(c+Math.floor(r*2))%4]:Es;n("box",t+u,h,i,s/a+.02,.023,.027,Nn,0,Math.atan(2.6*(2*l-1)/s)),n("glow",t+u,h-.062,i,.087,.114,.09,f),c%2===0&&n("halo",t+u,h-.073,i,.66,.66,1,f)}}function j0(n,t,e,i,s){let r=.1*Math.sin(s*1.8+t);n("pole",t,e+.55,i,.029,.62,.029,Nn),n("pole",t,e+.27,i,.29,.1,.29,Es),n("ball",t,e,i,.51,.55,.51,16463909,0,r);for(let o=-1;o<=1;o++)n("wheel",t,e,i,.53,.546,.25,16746021,o*1.1,r);n("pole",t,e-.266,i,.27,.09,.27,Es),n("pole",t+.16*r,e-.462,i,.076,.33,.077,14959904,0,r),n("halo",t,e,i+.26,1.43,1.43,1,16531985)}function Ky(n,t,e){if(t===0||t===5){let s=.45+.1*Math.sin(4.62*e);n("box",0,1.107,.35,s,.396,.29,Nn);for(let r=-4;r<=4;r++)n("box",r*s*.109,1.107,.36,.018,.37,.301,16756330);for(let r of[-1,1])n("round",r*(s*.5+.078),1.107,.35,.167,.47,.331,9845022);for(let r=0;r<8;r++)n("box",s*.5+.072,.939+r*.047,.522,.13,.04,.024,16776168)}else if(t===2){n("pole",0,.799,.55,.618,.435,.618,9845022);for(let s of[.597,1.008])n("pole",0,s,.55,.63,.046,.63,15323300);for(let s of[-1,1])n("pole",s*.19,1.19,.44,.029,.518,.029,Es,0,s*.44,1.34+s*.49*Math.cos(e*7))}else n("pole",0,.789,.415,.042,1.58,.042,Nn),n("pole",0,.08,.415,.408,.044,.408,Nn),n("pole",0,1.491,.415,.098,.31,.098,Nn,0,0,1.22),n("ball",0,1.54,.293,.152,.152,.164,13555677)}function jy(n,t,e,i,s){let r=i==="table"?$y:i==="print"?4544852:2115699;n("box",0,1.55,0,2.18,1.21,.1,Nn);for(let a=-1;a<=1;a++){n("box",a*.64,1.56,.072,.58,.94,.044,16772025,0,a*.07);for(let c=0;c<4;c++)n("box",a*.64,1.53-c*.1,.116,.41,.029,.035,Nn);n("box",a*.64,1.863,.103,.39,.17,.031,o(a))}function o(a){return[10175784,2971745,6441048][a+1]}for(let a of[-1,1])n("pole",a*1.13,1.24,0,.07,2.48,.07,Nn);if(n("box",0,2.49,.04,2.53,.124,.8,r),n("box",0,2.57,.062,2.56,.069,.792,13293798),t(n,e,0,2.242,.144,2.17,.474,i==="table"?"#a92d1d":"#173552","#ffdd92"),n("pool",0,.05,.48,4,2.4,1,16745278,0,0,-Math.PI/2),i==="lamp")n("star",0,1.54,.18,1.07,1.07,.08,Es),n("halo",0,1.55,.21,2.45,2.45,1,Es);else if(i==="table"){n("box",0,.534,.12,2.3,.85,.688,r),n("box",0,.989,.099,2.424,.09,.85,12877631);for(let a of[-1,1]){n("wheel",a*.745,.295,.5,.572,.572,.66,Nn),n("pole",a*.48,1.169,.19,.71,.289,.71,13999705),n("pole",a*.48,1.312,.19,.65,.017,.65,14927765);for(let c=0;c<5;c++){let l=c*1.257,u=(s*.56+c*.2)%1;n("ball",a*.48+.2*Math.sin(l),1.34,.19+.17*Math.cos(l),.199,.127,.156,16772292,l),n("mist",a*.48+Math.sin(s+l)*.14,1.372+u,.3,.12+.37*u,.22+.46*u,1,11783387)}}}else if(i==="song"){n("round",0,1.42,.16,1.92,.79,.27,Nn);for(let a of[-1,1])n("wheel",a*.584,1.45,.31,.517,.517,.398,11715787),n("pole",a*.584,1.45,.31,.33,.075,.33,4539731,0,0,1.57);for(let a=-3;a<=3;a++)n("glow",.077*a,1.454,.322,.051,.218+.172*Math.sin(s*6+a),.03,Es)}}function Q0(n,t,e,i,s,r){let o=u=>Math.hypot(u.x-n.x,u.z-n.z)<39;if(!s)for(let u of kn){let h=gt[An(n,u.id)],f=yn(n,u.id);if(!o(h))continue;let d=h.z===9||h.z===-31?Math.PI:0,x=se(t,h.frontX,h.z,d);if(f==null)n.duty?.phase!=="chase"&&(j0(x,2.38,2.32,-1.46,i),x("box",2.38,3.136,-2.14,.075,.09,1.47,Nn),e(x,"\u591C \u8BDD",2.38,1.56,-1.45,.86,.339,"#80251f","#ffdf8b"));else{let g=se(x,-2.66,-2.2);jy(g,e,u.ends[f][6],u.id,i),K0(x,0,3.73,-.76,7.81,i,!1)}}let a=s?0:Ye(n).length;if(!s&&!o(gt[0]))return;let c=se(t,16,-9),l=!s&&n.night?.show!=null;if(!(!s&&a===0)){K0(c,0,5.1,.43,16,i,l);for(let u of[-1,1]){c("pole",u*8,2.65,.43,.078,5.3,.078,Nn);for(let h=0;h<3;h++)j0(c,u*(7.94-h*1.16),4.11-h*.166,.43,i)}if(a>=3){e(c,l?n.night.show?"\u8857 \u574A \u5408 \u5F71":"\u591C \u73ED \u8FD4 \u573A":"\u7B49 \u4F60 \u8FD4 \u573A",0,3.12,.47,3.33,.55,"#8c2625","#ffefa3");for(let u=0;u<a;u++)c("star",(u-(a-1)*.5)*.491,2.612,.46,.31,.31,.049,Es)}if(l){for(let u=0;u<a+(a===5?1:0);u++){let h=(u%2===0?-1:1)*(2.36+Math.floor(u/2)*1.23),f=n.night.show?0:-Math.sign(h)*.37;xn(c,h,-.62,f,3+u%3,i*5+u,i,!0,n.night.show?0:.18,!1,u+3),n.night.show||Ky(se(c,h,-.62,f),u,i),c("pool",h,.063,-.62,2,2.4,1,If[u%4],0,0,-Math.PI/2)}if(!(r>.7))for(let u=0;u<3;u++){let h=(i*.46+u*.33)%1,f=If[(u+Math.floor(i*.46))%4];for(let d=0;d<26;d++){let x=d*2.4,g=(1.2+d%3*.5)*Math.sqrt(h),p=.098*(1-h);c("glow",(u-1)*4.1+Math.cos(x)*g,6.34+Math.sin(x)*g-1.6*h*h,.77,p,p*1.6,p,f,0,x)}}}}}var Qi=15184480,Pi=2106931,So=16772033;function Pf(n,t,e=0){let i=e?(s,r,o,...a)=>n(s,r,o+e,...a):n;if(e||i("shade",0,.024,0,.98,.64,1,1578528,0,0,-Math.PI/2),t==="tape"){i("box",0,.07,0,.66,.107,.39,Pi),i("box",0,.129,.124,.53,.009,.056,So);for(let s of[-1,1])i("pole",s*.152,.133,-.027,.18,.019,.18,6911362),i("pole",s*.152,.149,-.027,.092,.012,.092,So),i("pole",s*.152,.156,-.027,.043,.012,.043,Pi)}else if(t==="case"){i("round",0,.198,0,.83,.37,.5,6895911),i("box",0,.21,0,.84,.027,.51,Qi);for(let s of[-1,1])i("box",s*.25,.2,0,.059,.38,.518,Pi),i("box",s*.25,.225,.266,.081,.075,.04,Qi);i("round",0,.207,.293,.234,.043,.065,Qi)}else if(t==="wire"){for(let s=0;s<6;s++)i("wheel",0,.046+s*.052,0,.48,.48,.83,s%2?12020801:14455887,0,0,Math.PI/2);i("box",.29,.055,.21,.36,.05,.055,12020801)}else if(t==="key"){i("wheel",-.16,.073,0,.25,.25,1.3,Qi,0,0,Math.PI/2),i("box",.123,.073,0,.39,.044,.066,Qi);for(let s=0;s<3;s++)i("box",.16+s*.069,.073,.06,.043,.043,.105,Qi)}else if(t==="watch"){i("pole",0,.09,0,.44,.12,.44,Qi),i("pole",0,.16,0,.365,.028,.365,So),i("box",.038,.18,-.05,.02,.013,.16,Pi,-.6),i("box",0,.182,.062,.019,.014,.124,Pi);for(let s of[-1,1])i("box",0,.068,.32*s,.18,.047,.28,7029809)}else{i("box",0,.055,0,.48,.039,.651,So);for(let s=0;s<6;s++)i("box",0,.08,s*.055-.19,.36-s*.016,.009,.017,Pi);i("pole",.092,.08,.202,.12,.015,.12,11744807)}}function tm(n,t,e,i){if(!ei(n))return;let s=n.duty,r=_e(n),o=Me(n);if(s.phase==="call")return;let a=s.fugitive;if(a){Mo(t,e,a.x,a.z,a.angle,o.color,!1,s.phase==="act");let h=se(t,a.x,a.z,a.angle);e(h,o.car,0,.497,-2.306,.67,.181,"#14477c","#f6faff",Math.PI),h("box",0,1.55,-.39,1.21,.05,1.42,Pi);for(let f of[-1,1])h("box",f*.52,1.626,-.39,.052,.095,1.42,11713731);h("pool",0,.052,0,4.4,6,1,16401176,0,0,-Math.PI/2)}if($e(n,r)>38)return;let c=Math.sign(r.z-Math.round(r.z/40)*40);if(s.phase==="act"){let h=Math.max(0,(s.elapsed-1.46)/3.14),f=r.x+(a?a.x-r.x:8)*h,d=r.z+(a?a.z-r.z:0)*h*.88,x=h?Math.atan2(a?a.x-r.x:8,a?a.z-r.z:0):c>0?0:Math.PI;xn(t,f,d,x,6,i*13,i,!0,h?1:.14);let g=se(t,f,d,x);if(a){let p=.79+.24*Math.sin(Math.min(1,s.elapsed/1.46)*Math.PI);if(s.id===0){g("round",.34,p,.317,.58,.246,.38,Pi),g("box",.34,p+.05,.51,.36,.042,.02,7829640);for(let m=0;m<3;m++)g("glow",.25+m*.08,p-.042,.513,.051,.028,.034,m?9096338:16660248)}else if(s.id===1)Pf(se(g,.34,.3),"case",p-.294);else if(s.id===3)Pf(se(g,.34,.3),"wire",p-.176);else{for(let m=0;m<5;m++)g("box",.34,p+m*.048,.3,.521,.042,.42,m%2?So:14669756);g("box",.34,p+.09,.3,.036,.249,.43,10777913)}}else if(s.elapsed<1.5){let p=s.elapsed/1.5;t("box",f+p*1.5,1-p*p*.93,d+p*.49,.249,.049,.209,s.id===2?Qi:So,i*6,i*4)}}let l=ti(n);for(let h of l){let f=h.slot;if(f>2){xn(t,h.x,h.z,Math.atan2(n.x-h.x,n.z-h.z),f===3?4:5,0,i,!0,0,!1,f+s.id*3);continue}let d=se(t,h.x,h.z,c===-1?-.2:Math.PI+.25);if(Pf(d,o.items[f][0]),s.phase!=="act"){let x=s.seen.includes(f)?3578769:16759848;for(let g of[-1,1])d("box",-.57,.181,.076*g,.34,.365,.027,x,0,0,g*.43);e(d,""+(f+1),-.57,.193,.132,.214,.234,s.seen.includes(f)?"#328c7a":"#ffb629","#17222e"),d("pool",0,.03,0,1.8,1.6,1,x,0,0,-Math.PI/2)}}if(s.phase==="act")return;let u=se(t,r.x,r.z+c*1.85,c>0?Math.PI:0);for(let h of[-1,1])u("box",3.75*h,.071,0,.49,.128,.49,Pi),u("pole",3.75*h,.52,0,.084,.99,.084,12667431),u("ball",3.75*h,1.05,0,.14,.14,.14,Qi);for(let h=0;h<2;h++){let f=.94-h*.32;u("box",0,f,0,7.5,.115,.015,16760368);for(let d=0;d<24;d++)u("box",-3.53+d*.307,f,0,.112,.147,.026,Pi,0,-.59)}}function As(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Ks(i);return s.colorSpace=je,s.anisotropy=4,s}function xh(n,t,...e){let i=n.createLinearGradient(0,0,0,t);return e.forEach((s,r)=>i.addColorStop(r/(e.length-1),s)),i}function Qt(n,t,...e){n.fillStyle=t,n.fillRect(...e)}function fr(n,t,e,i,s,r,o){n.fillStyle=r,n.font="900 "+s+'px "Noto Serif CJK SC",serif',n.textAlign="center",n.textBaseline="middle",n.fillText(t,e,i,o)}function em(n){let t=Ki(12),e=As(2048,2048,(s,r,o)=>{Qt(s,"#35425b",0,0,r,o);for(let a=0;a<11500;a++)Qt(s,t()<.5?"#17172f26":"#a1bfd315",t()*r,t()*o,t()*60,t()*12);s.translate(r/2,o/2),s.scale(r/40,o/40);for(let a=0;a<4;a++){s.rotate(Math.PI/2),Qt(s,"#ce9759",-.065,11,.13,10);for(let c=0;c<9;c++)Qt(s,"#abb8c5",-6+c*1.4,8,.69,1.95);Qt(s,"#a9b4c4",-6.8,10.65,13.6,.11),Qt(s,"#93a7bc",7.04,7,.12,14);for(let c of[2.55,4.04,5.46,6.98]){Qt(s,"#0d18323b",c,0,.34,20);for(let l=0;l<1800;l++)Qt(s,t()<.7?"#20264126":"#c6edf224",c+t()*.61-.14,t()*20,.04,.22)}for(let c=0;c<6e3;c++)Qt(s,"#bfdbed28",7.6-Math.pow(t(),3)*1.42,7.4+t()*13,t()*.28,.07);for(let c=0;c<4900;c++)Qt(s,"#17162728",t()*20,t()*20,t()*.3,.05);for(let c=0;c<14;c++){let l=t()*7,u=t()*18;s.beginPath(),s.moveTo(l,u);for(let h=0;h<9;h++)s.lineTo(l+=t()*.45-.15,u+=t()*.32);s.lineWidth=.026,s.strokeStyle="#161f3577",s.stroke()}Qt(s,xh(s,19,"#8ea1bf","#dae4ed"),7.48,7.48,13,13);for(let c=0;c<2e3;c++)Qt(s,"#646a8730",7.5+t()*12.5,7.5+t()*12.5,t()*.31,.055)}});e.wrapS=e.wrapT=Zs,e.repeat.set(5,7);let i=new Be(new hi(200,280),new gs({map:e}));return i.position.z=40,i.receiveShadow=!0,i.rotation.x=-Math.PI/2,n.add(i),i.material}function nm(){let n={},t=Ki(121),e=(a,c={})=>["pane",new Ei({map:a,...c})],i=As(256,128,(a,c,l)=>{Qt(a,xh(a,l,"#7592ae","#3b5876","#1d304b","#162032"),0,0,c,l);for(let u of[0,118,143,161,229])a.beginPath(),a.moveTo(u,0),a.lineTo(u+76,128),a.lineTo(u+112,128),a.lineTo(u+24,0),a.fillStyle="#adddff18",a.fill();for(let u=0;u<6;u++)Qt(a,"#ffd38546",u*44,39+t()*25,t()*7,t()*8)});n.glass=["cab",new Ei({map:i})];let s=As(512,512,(a,c,l)=>{Qt(a,"#aa9b98",0,0,c,l);for(let u=0;u<32;u++)for(let h=-1;h<8;h++){let f=h*64+u%2*32,d=u*16,x=Math.floor(t()*52+188);Qt(a,"rgb("+x+","+(x-7)+","+(x-9)+")",f,d,62,14),Qt(a,"#653d372e",f,d,62,2)}for(let u=0;u<9e3;u++)Qt(a,"#42281b16",t()*512,t()*512,t()*7,t()*4)});s.wrapS=s.wrapT=Zs;let r=new gs({map:s});r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    vMapUv=vec2(p.x+p.z,p.y)/4.;`)},n.brick=["box",r];for(let a of[!1,!0])n[a?"warm":"cold"]=e(As(192,224,(c,l,u)=>{if(Qt(c,xh(c,u,...a?["#ffd17b","#ffeaac","#d17943","#87392c"]:["#7796bc","#303f5c","#152238"]),0,0,l,u),a){for(let h=0;h<15;h++)Qt(c,"#92392024",t()*l,0,t()*20,224);for(let h=0;h<12;h++)Qt(c,"#4120357a",t()*l,150+t()*60,t()*22,96);Qt(c,"#fffbda",56,64,80,9)}else c.fillStyle="#d3f5ff19",c.beginPath(),c.moveTo(0,185),c.lineTo(120,0),c.lineTo(163,0),c.lineTo(10,224),c.fill();for(let h of[0,91,183])Qt(c,"#282635",h,0,9,u);for(let h of[0,49,215])Qt(c,"#2b2937",0,h,l,9);Qt(c,"#130d2359",0,0,l,22)}));for(let[a,c,l]of[["shade",.84,!1],["pool",.76,!0],["halo",.68,!0],["mist",.32,!1]])n[a]=e(As(128,128,(u,h,f)=>{let d=u.createRadialGradient(64,64,0,64,64,64);for(let[x,g]of[[0,1],[.23,a==="halo"?.4:.84],[.6,.22],[1,0]])d.addColorStop(x,"rgba(255,255,255,"+g*c+")");Qt(u,d,0,0,h,f)}),{transparent:!0,depthWrite:!1,blending:l?Oa:Xi});function o(a,c,l,u,h,f,d,x="#932833",g="#ffe6a2",p=0){let m=c+x+g;if(!n[m]){let v=d>f*1.4,M=v?128:Math.round(144*f/d),_=v?Math.round(128*d/f):144;n[m]=e(As(M,_,(C,S,R)=>{Qt(C,x,0,0,S,R),Qt(C,xh(C,R,"#ffffff24","#00000000","#14091646"),0,0,S,R),C.strokeStyle=g,C.lineWidth=3,C.strokeRect(6,6,S-12,R-12),C.shadowColor="#21121a",C.shadowOffsetY=5,C.shadowBlur=6,v?Array.from(c).forEach((U,T)=>fr(C,U,S/2,(T+.53)*R/c.length,94,g,S*.83)):fr(C,c,S/2,R*.53,100,g,S*.9)}))}a(m,l,u,h,f,d,1,16777215,p)}for(let a of[!1,!0])n[a?"movie":"poster"]=e(As(256,384,(c,l,u)=>{if(Qt(c,"#e7cd98",0,0,l,u),Qt(c,a?"#153955":"#ad2820",9,9,l-18,u-18),c.fillStyle=a?"#d56b33":"#ffce64",c.beginPath(),c.arc(128,154,96,0,2*Math.PI),c.fill(),fr(c,a?"\u591C \u73ED":"1996",128,48,43,"#fff3bb",214),a){for(let h=0;h<13;h++){let f=106+t()*108;Qt(c,"#121c37",9+h*18,f,18,271-f);for(let d=0;d<4;d++)Qt(c,"#ffc678",12+h*18,f+7+d*12,6,5)}fr(c,"\u4ECA \u665A \u653E \u6620",128,295,37,"#ffe5bd",212)}else c.save(),c.translate(128,153),c.rotate(-.785),Qt(c,"#d42e1d",-74,-74,148,148),c.restore(),fr(c,"\u798F",128,154,125,"#ffdfa0",153),fr(c,"\u65B0 \u6625 \u8054 \u6B22",128,295,41,"#ffe3ae",205);fr(c,a?"20 : 15":"\u677E\u5317\u5DE5\u4EBA\u6587\u5316\u5BAB",128,341,27,"#ffdb87",221)}));return n.clock=e(As(256,256,a=>{Qt(a,"#312332",0,0,256,256),a.translate(128,128),a.beginPath(),a.arc(0,0,121,0,Math.PI*2),a.fillStyle="#ffe4a3",a.fill();for(let c=0;c<12;c++)a.rotate(Math.PI/6),Qt(a,"#452d29",-5,-113,10,22);a.rotate(Math.PI/3),Qt(a,"#321e28",-5,-85,10,90),a.rotate(-Math.PI),Qt(a,"#321e28",-8,-67,16,74)})),{materials:n,sign:o}}var Ce=15857151,pi=10392978,re=2369336,Jn=16768158,dr=11416353,gh=2380394,Re=Math.PI;function im(n,{materials:t,sign:e}){let i=Ki(1996),s=[],r=[];function o(u,h,f,d,x,g,p,m=2){let v=se(u,h,f,d),M=(...w)=>v("box",...w),_=(w,P,F,O,q,G)=>M(w,P,F,O,q,.105,G),C=(w,P,F,O,q,G,X,it)=>{_(P,F,O,q+.13,G+.13,re),e(v,w,P,F,O+.057,q,G,X,it)},S=(w,P,F,O,q)=>{M(0,w,O,P,.317,F,q),M(0,w+.197,O,P+.1,.139,F+.124,Ce);for(let G=0;G<P*2;G++){let X=i();v("tip",i()*(P-.15)-P/2+.06,w-.14,O+F/2,.089,.15+.49*X,.087,12969727,0,0,Re)}},R=(w,P,F)=>{M(w,P+.458,F,.033,.58,.033,re),v("ball",w,P,F,.758,.735,.758,11995915);for(let O=0;O<10;O++){let q=O*Re/5;v("ball",w+.173*Math.sin(q),P,F+.173*Math.cos(q),.469,.669,.469,16723988)}for(let O of[-1,1])v("pole",w,P+.346*O,F,.342,.106,.342,16755483);v("pole",w,P-.528,F,.112,.283,.112,dr),v("halo",w,P,F+.421,2.451,2.451,1,16729358),v("pool",w,.011,F,4,5,1,15813139,0,0,-Re/2)},U=(w,P,F,O,q=i()<.53,G=.09)=>{_(w,P,G-.056,F+.217,O+.227,4272698),v(q?"warm":"cold",w,P,G+.005,F,O,1,Ce),M(w,P-O/2-.07,G,F+.367,.123,.328,pi),M(w,P-O/2+.012,G+.143,F+.31,.062,.155,Ce),q&&P<4&&v("pool",w,.013,1,F*2.4,6.9,1,16751161,0,0,-Re/2)},T=(w,P=.026)=>{_(w,1.343,P,1.761,2.694,re);for(let F of[-1,1])_(w+F*.402,1.306,P+.073,.778,2.517,7815466),v("warm",w+F*.407,1.71,P+.134,.634,1.466,1,Ce),M(w+F*.115,1.09,P+.193,.044,.415,.077,Jn);M(w,.096,P+.184,2,.182,.538,pi),v("pool",w,.012,P+1.018,4.135,5.801,1,15961901,0,0,-Re/2)},A=p===0||p===5,b=m*3.24+1.293,D=[13396299,10041392,9853766,8027779,15256732,13870963,14147522,9782581,10766128,12941393,12816487,9261382,10126432,12280130,11358530,13732193,13406035,9743293,8894132,4097700,15182454,7506322][p]??(i()>.4?12081724:12095091);v("brick",0,b/2,-g/2,x,b,g,D),M(0,.379,-g/2,x+.052,.758,g+.052,5327192),S(b,x+.482,g+.487,-g/2,A?Jn:re),m>1&&M(0,4.041,-g/2,x+.171,.205,g+.167,A?Jn:pi);for(let w of[-1,1]){let P=w===-1&&p===0||w===1&&(p===1||p===7),F=se(v,w*x/2,-g/2,w*Re/2);for(let O=0;O<m;O++)if(!(P&&O===0))for(let q=1;q<=Math.floor(g/2.35);q++){let G=g*(q/(1+Math.floor(g/2.35))-.5),X=O*3.24+2.043;F(i()<.38?"warm":"cold",G,X,.04,1.285,1.793,1,Ce),F("box",G,X-.942,.102,1.548,.151,.245,Ce)}v("pole",w*(x/2-.19),b/2,.12,.135,b,.135,6502193);for(let O=0;O<m;O++)M(w*(x/2-.19),.991+3.24*O,.129,.205,.072,.159,re)}if(m>2&&p!==7){let w=x*.27;v("pole",w,b+1.91,-3,.047,3.37,.047,re);for(let P=0;P<4;P++)M(w,b+3.36-P*.285,-3,1.97-P*.26,.034,.044,re,.46);for(let P=4.1;P<b-2;P+=3.24){let F=Math.round(P)%2===0?1:-1,O=F*x*.259;M(O,P,.57,2.52,.176,1.23,pi),M(O,P+.109,.639,2.49,.081,1.18,Ce),M(O,P+.59,1.127,2.397,.85,.068,p===6?4744306:7620151);for(let q=-4;q<=4;q++)M(O+q*.271,P+.62,1.176,.039,.94,.044,re);M(O,P+1.098,1.144,2.47,.093,.124,Ce);for(let q of[-1,1])M(O+q*1.16,P+.629,.62,.073,.893,.985,re);F===1&&M(O+.44,P+.824,1.202,.582,.659,.061,9778726)}}if([2,8,13,1,4,14,18,20].includes(p)){for(let w of[-1,1])C(w===1?"\u745E \u96EA \u5146 \u4E30 \u5E74":"\u5E73 \u5B89 \u8FCE \u65B0 \u6625",w*1.166,1.596,.214,.251,2.081,"#a21e14","#ffce6b"),M(w*3.75,1.12,.247,.098,2.13,.094,re);if(p===4){C("\u503C \u73ED",-2.54,1.87,.29,1.12,.48,"#234062","#fffbe7");for(let w=0;w<12;w++)v("glow",-3.13+w*.569,3.034,.46,.085,.085,.117,w%2?8175087:16757117)}if(p===1){for(let w=0;w<15;w++)v("ball",-3.2+w*.457,2.637,1.37,.095,.112,.088,Jn);for(let w=0;w<2;w++){let P=w?2.48:-2.48;C(w?"\u4ECA\u65E5\u52A0\u6620":"\u5348\u591C\u4E13\u573A",P,2.027,.27,1.55,.481,"#542627","#ffc679"),C(w?"\u96EA\u591C\u8FFD\u8E2A":"\u5317\u98CE\u65E7\u4E8B",P,1.423,.27,1.55,.591,"#1c3544","#fbe6ba")}}}if(m<=2&&p!==0&&p!==5){M(-x*.284,b+.72,-1.42,1.62,1.042,1.392,6570807),M(-x*.284,b+1.31,-1.42,1.81,.217,1.578,Ce);for(let w=0;w<4;w++)M(-x*.284,b+.591+.129*w,-.708,1.24,.049,.078,re)}if(m>2){v("brick",-1.207,b+1.113,-g*.59,3.317,1.906,2.981,10113599),M(-1.207,b+2.117,-g*.59,3.532,.198,3.259,Ce);for(let w=0;w<3;w++)v("pole",1.427+w*.541,b+.828,-g*.692,.336,1.559,.336,pi),v("pole",1.427+w*.541,b+1.531,-g*.692,.471,.157,.471,re)}if(p===0||p===1||p===7){let w=se(v,(p===0?-1:1)*(x/2+.091),-g*.487,p===0?-Re/2:Re/2);e(w,p===7?"\u5B89 \u5168 \u751F \u4EA7\u3000\u4EBA \u4EBA \u6709 \u8D23":p===0?"\u6B22\u3000\u5EA6\u3000\u6625\u3000\u8282":"\u5F55\u3000\u50CF\u3000\u653E\u3000\u6620",0,3.647,0,p===7?11:6.377,.83,"#9a3022","#ffcc88");for(let F of[-1,1])w("box",F*1.387,1.697,.135,1.27,1.931,.134,re),w(F<0?"poster":"movie",F*1.387,1.697,.21,1.103,1.752,1,Ce)}if(p!==7)for(let w=1;w<m;w++){let P=Math.floor(x/2.41);for(let F=0;F<P;F++){let O=(F-(P-1)/2)*x/P,q=2.363+w*3.24;if(U(O,q,1.46,1.971),(p===11||p===-1)&&F%3===0){M(O,q-.916,.481,2.058,.279,1.052,pi);for(let G=-4;G<=4;G++)M(O+G*.22,q-.481,.963,.043,.8,.043,re);M(O,q-.068,.963,2.09,.093,.137,Ce)}}}if(A){for(let w of[-1,1]){U(w*x*.345,1.793,1.695,2.193,!0),p===5&&T(w*3.04);for(let P of[.223,.45]){let F=x*P*w;v("pole",F,3.811,.656,.546,7.223,.546,Jn);for(let O of[.371,7.35])M(F,O,.656,.747,.465,.741,14398856)}R(w*(x*.333),3.192,1.13)}for(let w=0;w<3;w++)M(0,.081+w*.147,.916-w*.28,x-.199,.16,2.25-w*.54,9993073);T(0,.234),S(7.732,x+.428,2.107,.776,Jn);for(let w=0;w<18;w++)M(0,8+w*.105,.682,x*(1-w/18),.111,1.549,dr);for(let w of[-1,1]){let P=Math.atan2(1.975,x/2);M(w*x/4,8.973,.713,Math.hypot(x/2,1.975)+.393,.245,1.993,Ce,0,-w*P)}p===0?(v("star",0,8.688,1.494,1.26,1.26,.177,16764749),v("halo",0,8.62,1.61,3,3,1,16746533)):(M(0,9.301,-.62,2.855,4.62,3.774,11688246),M(0,11.656,-.62,3.233,.239,4.033,Ce),v("clock",0,10.063,1.583,2.571,2.571,1,Ce)),C(gt[p].sign,0,4.083,1.21,Math.min(8,x-.202),1.287);for(let w=-8;w<=8;w++)v("glow",w*.421,3.359,1.209,.086,.089,.103,16767610)}else if(p===7){for(let w=-2;w<=2;w++)U(w*3.13,6.335,2.289,3.179,!0);for(let w of[-1,1]){M(w*1.724,2.107,.107,3.415,4.211,.187,gh);for(let P=0;P<6;P++)M(w*(.333+.55*P),2.107,.228,.074,4.151,.06,re);U(w*6.15,2.1,2.986,2.613,!0)}C(gt[p].sign,0,8.834,.167,9,1.45);for(let w=0;w<4;w++){let P=-6+w*4;M(P,b+.79,-g/2,4.29,.235,g+.386,Ce,0,.394),_(P+.529,b+.598,-.032,2.992,1.124,9586745)}}else if(p===9||p===10||p===12)if(U(0,2.094,x-1.473,1.71,!0),S(3.07,x+.612,1.849,.513,dr),C(gt[p].sign,0,3.735,.358,5,.915,p===10?"#1d6463":"#ae241c"),p===9)for(let w of[-1.706,1.706])M(w,1.371,.893,1.387,2.729,1.377,dr),v("cold",w,1.325,1.589,1.14,2.069,1,Ce),C("\u7535 \u8BDD",w,2.537,1.611,1.31,.374,"#fff1bb","#b11914"),M(w,2.771,.893,1.477,.11,1.457,Ce),M(w+.452,1.307,1.66,.077,.508,.083,a);else{M(0,.913,.303,x-.549,1.511,.697,p===12?gh:1531474);for(let w=-3;w<=3;w++){C(p===10?["\u8BFB\u8005","\u665A\u62A5","\u753B\u520A"][Math.abs(w)%3]:w+"\u8DEF",w*.92,1.404,.71,.836,.404,w%2?"#eee1b3":"#ccd8d3",w%2?"#c63d29":"#184476");for(let P=0;P<4;P++)_(w*.92,1.16-.073*P,.706,.802,.067,P%2?11643284:Ce)}}else if(p===3){_(0,1.523,.114,5.442,3.044,re);for(let w=0;w<15;w++)M(0,.178+w*.19,.231,5.201,.17,.171,5792363);C(gt[p].sign,0,3.654,.264,6.736,1.018,"#cfbc8b","#8a190d");for(let w=0;w<4;w++)v("tyre",-2.486,.169+w*.291,1,.953,.287,.953,c)}else{T(0,.078);for(let w of[-1,1])U(w*x*.316,1.832,x*.235,1.939,p>=0||i()>.42);if(p>=0){let w=[4,6,11,13,14,17,18,19,21].includes(p);if(C(gt[p].sign,0,3.69,.389,p>=14?7.4:x-.62,1.048,w?"#135067":"#ab2018",w?"#eeffc9":"#ffdf7e"),p===6)for(let P=0;P<2;P++)v("glow",0,b+.829,0,P?.52:1.792,P?1.792:.52,.374,16721957);if([8,1,2].includes(p)){for(let P=0;P<18;P++){let F=x*((P+.5)/18-.5);M(F,3.052,.657,x/18,.105,1.434,P%2?dr:Jn,0,0,.236),_(F,2.789,1.326,x/18,.235,P%2?dr:Jn)}for(let P of[-1,1])R(P*3.353,2.175,1.401)}if(p===1||p===8||p===13){let P=p===1?"\u5F55\u50CF\u5385":p===8?"\u6C34\u997A":"\u6D74\u6C60";M(x/2-.477,5.472,1.02,.282,3.94,1.411,re);for(let F of[-1,1])e(v,P,x/2-.477+F*.149,5.472,1.02,1.365,3.85,"#c72a21","#ffeda3",F*Re/2)}}}}let a=13819621,c=2170923;function l(u,h,f,d){let x=se(u,h,f);x("pole",0,d/2,0,2.156,d,2.156,8402985);for(let g=0;g<3;g++)x("pole",0,d-1-g*2.292,0,2.195,1.073,2.195,15257008);for(let g=0;g<d;g+=1.87)x("pole",0,g,0,2.233,.113,2.233,re);x("pole",0,d,0,2.314,.342,2.314,re),s.push({x:h,z:f,h:d})}for(let u of[-60,-20,20,60])for(let h of[-60,-20,20,60]){let f=ji(n,t),d=f.put;r.push({x:u,z:h,block:f}),d("shade",u,.008,h,32,32,1,1642798,0,0,-Re/2);for(let x of Ot.filter(g=>g.bx===u&&g.bz===h)){let{id:g}=x,p=x.big?g===7?3:2:[1,2,3,9,10,12].includes(g)?1:[0,4,8,13].includes(g)?2:[6,11].includes(g)?4:2+Math.floor(i()*4),m=x.face===1?0:Re;if(o(d,x.x,x.z,m,x.big?16:8.097,x.big?16:7.94,g,p),g<0){let v=se(d,x.x,x.z,m);if(v("box",0,3.414,.22,4.841,.928,.29,re),x.kind==="\u5546\u5E97"||x.kind==="\u996D\u9986"||x.kind==="\u4E66\u5E97")for(let M=0;M<12;M++){let _=M%2?15980959:x.kind==="\u996D\u9986"?10629414:2383956;v("box",-2.75+M*.5,2.76,.819,.51,.127,1.56,_,0,0,.179),v("box",-2.75+M*.5,2.566,1.561,.51,.221,.101,_),v("box",-2.75+M*.5,2.859,.77,.509,.078,1.49,Ce,0,0,.179)}if(x.kind==="\u6C11\u5C45"){v("box",0,2.88,.6,2.55,.187,1.48,pi),v("box",0,3.002,.6,2.63,.125,1.51,Ce);for(let M of[-1,1])v("box",M*1.102,2.491,.642,.081,.085,1.264,re,0,0,-.61)}e(v,x.name,0,3.414,.375,4.721,.799,x.key%2?"#285859":"#893428","#ffe6a2"),e(v,x.address,1.177,1.977,.11,.623,.294,"#153a64","#fcffff"),v("glow",0,2.802,.291,.648,.073,.231,16767891)}g===7&&(l(d,u-6,h-4,23),l(d,u+3,h-4,27))}Math.abs(u)===60&&h===-60&&l(d,u,h,24),u===-60&&h===-20&&Y0(d,e,br.x,br.z,br.angle),Qy(d,u,h,i),f.flush()}for(let u of Ot.filter(h=>h.id>=14)){let h=ji(n,t);r.push({x:u.x,z:u.z,block:h});let f=u.face===1?0:Re,d=se(h.put,u.x,u.z,f);d("shade",0,.008,-4,30,18,1,2168370,0,0,-Re/2),o(h.put,u.x,u.z,f,16,7.94,u.id,[5,3,1,2,6,1,1,1][u.id-14]);for(let x of[-1,1])(u.id===14||u.id===18||u.id===20)&&(d("ball",x*2.35,2.5,.65,.74,.78,.74,14819597),d("pole",x*2.35,2.58,.65,.24,1.14,.24,Jn),d("halo",x*2.35,2.5,1.04,2.2,2.2,1,16728588)),u.id===15&&e(d,x===1?"\u5929\u5929\u5411\u4E0A":"\u597D\u597D\u5B66\u4E60",x*5.8,3.68,.4,3,.85,"#902419","#ffdea0"),d("pole",x*7.3,2.5,1,.1,5,.1,re),d("glow",x*7.3,5,1,.44,.39,.44,16767878),d("halo",x*7.3,5,1,4,4,1,16754262),d("pool",x*7.3,.019,1,7,9,1,16759656,0,0,-Re/2);if(u.id===15){d("pole",0,12,-.7,.09,5,.09,re),d("box",1.05,13.72,-.7,2.1,1.36,.1,dr),d("star",.42,13.98,-.63,.46,.46,.04,Jn);for(let x=0;x<4;x++)d("star",.72+.12*Math.sin(x*Re/3),14.25-x*.17,-.63,.135,.135,.04,Jn)}h.flush()}return{vents:s,blocks:r}}function Qy(n,t,e,i){for(let s=0;s<4;s++){let r=s*Re/2,o=Math.sin(r),a=Math.cos(r),c=se(n,t+o*12,e+a*12,r);for(let h=-5;h<=5;h++)c("box",h*2.1,.046,.408,2.073,.109,.268,pi),h%3===0&&c("rock",h*2.1,.083,.18,1.6+i(),.49,.775,Ce);let l=Qa(t,e,s);c("pole",l,3.156,0,.159,6.375,.159,re),c("pole",l,.558,0,.281,1.21,.281,re),c("pole",l,6.203,.863,.101,2.044,.101,re,0,0,1.295),c("box",l,6.421,1.932,.489,.214,.946,re),c("glow",l,6.302,1.932,.437,.112,.857,16772267);for(let h of[0,Re/2,Re,Re*1.5])c("halo",l,6.225,1.932,4.28,4.28,1,16754501,h);if(c("pool",l,.009,1.4,10.3,12.1,1,16225072,0,0,-Re/2),s%2===0){c("pole",0,4.105,0,.227,8.309,.227,6374971),c("box",0,7.45,0,.153,.162,2.705,re);for(let h of[-1,1]){c("pole",0,7.629,h,.128,.334,.128,Jn);for(let f=0;f<12;f++){let d=g=>7.74-.039*g*(12-g),x=d(f+1)-d(f);c("pole",(f+.5)*40/12,(d(f)+d(f+1))/2,h,.037,Math.hypot(40/12,x)+.034,.037,re,0,-Math.atan2(40/12,x))}}}c("shade",7,.016,-.48,3.61,2.629,1,1513783,0,0,-Re/2),c("pole",7,1.831,-.48,.236,3.681,.236,3483437);for(let h=0;h<7;h++){let f=h*2.4,d=se(c,7,-.48,f),x=2.548+h*.34;d("pole",.571,x,0,.108,2.298,.108,4730937,0,-.536),d("pole",1.518,x+.943,0,.059,1.662,.059,4730937,0,-.983),d("pole",1.237,x+1.539,0,.069,1.547,.069,4730937,0,-.196),d("rock",1.533,x+1.068,0,.88,.143,.196,Ce,0,.562)}if(s!==0||t===60&&e===-20)continue;let u=se(c,1.129,-2.966,-.213);for(let h of[-1,1]){u("wheel",h*.581,.352,0,.704,.704,.683,re),u("wheel",h*.581,.352,0,.641,.641,.272,pi);for(let f=0;f<6;f++)u("box",h*.581,.352,0,.61,.012,.012,pi,0,f*Re/6);u("pole",h*.332,.583,0,.053,.663,.055,re,0,h*.791),u("pole",h*.154,.543,0,.048,.59,.048,gh,0,-h*.598)}u("box",-.069,.803,0,.914,.048,.043,gh),u("box",.518,.698,0,.056,.808,.051,re,0,.201),u("box",.428,1.077,0,.081,.043,.53,re),u("round",-.268,.921,0,.291,.124,.214,5582110),u("box",-.613,.756,0,.468,.041,.216,pi),u("shade",0,.018,0,2.794,.664,1,1445410,0,0,-Re/2)}}var $n=2433323,gn=8469795,Rs=14850885,pr=16769192,Li=16774095,Cs=11281950,wo=8885402,mr=2122076,_h=[Cs,Rs,wo,Li,mr,14374438],To=Math.PI;function tM(n,t,e,i,s,r){let o=se(n,e.x,e.z),a=(...g)=>o("box",...g),c=(...g)=>o("round",...g),l=(...g)=>o("pole",...g),u=(g,p,m,v,M,_,C="#88301c")=>t(o,g,p,m,v,M,_,C,"#fff4bc"),h=e.kind;o("shade",0,.028,0,e.w*3.07,e.l*3.16,1,2627110,0,0,-To/2);function f(g=2.21,p=1.13){for(let m of[-1,1])for(let v of[-1,1])a((g/2-.14)*m,.468,(p/2-.125)*v,.116,.94,.116,gn);a(0,.936,0,g,.128,p,11627321),a(0,.838,0,g-.061,.09,p-.067,gn)}function d(g,p,m){for(let v=0;v<4;v++){let M=(s*.61+v*.25)%1;o("mist",g+.119*Math.sin(s+M*4),p+.938*M,m,.47+M*.45,.62,1,Li)}}function x(g,p,m,v){l(g,p+.212,m,.156,.414,.156,v),l(g,p+.458,m,.078,.144,.078,v),l(g,p+.265,m,.161,.138,.161,pr),l(g,p+.541,m,.086,.035,.086,Cs)}switch(h){case"\u5E55\u5E03":if(a(0,1.997,0,5.28,2.775,.248,$n),o("glow",0,2,.137,4.494,2.404,.025,r?16770467:7703457),r){o("glow",1.21,2.521,.171,.5,.5,.047,16742456,0,To/4);for(let g=-7;g<=7;g++){let p=.25+.224*(1+Math.cos(g*3));a(g*.287,1.392+p*.5,.171,.288,p,.038,5464697),g%3===0&&a(g*.287,1.82,.176,.105,.97,.034,5464697)}a(0,1.003,.182,4.407,.22,.032,5783862);for(let g=0;g<7;g++){let p=(s*.759+g*.612)%4.284-2.142;a(p,1.278,.213,.576,.357,.041,$n);for(let m=-1;m<=1;m++)o("glow",p+m*.168,1.317,.24,.098,.088,.015,16764793);for(let m of[-1,1])a(p+m*.167,1.088,.231,.119,.121,.039,$n,0,s*2.842)}u("\u677E \u5317 \u8BB0 \u5FC6",-.34,2.631,.225,2.075,.542,"#292939")}else u("\u4ECA \u665A \u653E \u6620",0,2.006,.204,1.844,.413,"#332a30");for(let g of[-1,1])for(let p=0;p<(r?2:5);p++)l(g*(2.76-p*.263),1.87,.272,.341,3.521,.346,p%2?Cs:8657176);a(0,.226,.134,5.635,.452,.62,gn);break;case"\u957F\u6905":case"\u6C99\u53D1":case"\u5EA7\u6905":for(let g=0;g<(h==="\u5EA7\u6905"?2:1);g++){let p=g*1.06-.478,m=h==="\u957F\u6905"?11954738:h==="\u6C99\u53D1"?mr:Cs;for(let v=-1;v<=1;v++)a(v*.871,.258,p,.625,.488,.579,$n),c(v*.871,.539,p,.836,.243,.812,m),c(v*.871,.931,p+(h==="\u5EA7\u6905"?.322:-.322),.856,.848,.213,m),a(v*.871+.407,.673,p,.076,.177,.722,gn)}break;case"\u7A97\u6237":case"\u9ED1\u677F":case"\u83DC\u724C":case"\u65F6\u523B\u8868":if(h==="\u7A97\u6237"){for(let g of[-1.166,1.166])o("cold",g,2,.067,2.316,2.36,1,Li);for(let g of[-2.389,2.389])for(let p=0;p<3;p++)l(g+p*.224,1.889,.19,.306,3.2,.275,Cs)}else a(0,2,0,5.22,2.57,.22,gn),(h==="\u9ED1\u677F"?["\u4E00 \u4E5D \u4E5D \u516D\u3000\u51AC","\u597D\u597D\u5B66\u4E60\u3000\u5929\u5929\u5411\u4E0A","\u503C\u65E5\u751F\u3000\u5C0F\u6797\u3000\u5C0F\u71D5"]:h==="\u83DC\u724C"?["\u4ECA \u65E5 \u4F9B \u5E94","\u9178\u83DC\u9985\u997A\u5B50\u3000 3 \u5143","\u624B\u64C0\u9762\u3000\u3000\u30002 \u5143"]:["\u677E \u5317\u3000\u53D1 \u8F66 \u8868","\u5317\u5C97  20:10\u3000\u5DE5\u519C  20:40","\u5357\u7AD9  21:20\u3000\u672B\u73ED  22:00"]).forEach((p,m)=>u(p,0,2.736-.745*m,.149,4.965,.682,"#173d36"));break;case"\u75C5\u5E8A":case"\u5E8A\u94FA":a(0,.398,0,2.625,.733,1.609,h==="\u75C5\u5E8A"?wo:gn),c(0,.817,0,2.592,.267,1.602,Li),c(.44,1.003,0,1.69,.243,1.622,h==="\u75C5\u5E8A"?7719374:4284807),c(-.883,.987,0,.625,.278,1.31,pr);for(let g of[-1,1])a(1.29*g,.699,0,.091,1.274,1.69,wo);break;case"\u4E66\u67B6":case"\u836F\u67DC":case"\u8D27\u67B6":case"\u6863\u6848\u67DC":case"\u5DE5\u5177\u5899":{let g=e.w*1.92,p=e.w>2?3.12:1.944,m=Math.floor(g/.331),v=p>2?4:2;a(0,p/2,-.23,g,p,.291,5779489);for(let M of[-1,1])a(g/2*M,p/2,0,.083,p,.811,gn);for(let M=0;M<=v;M++){let _=.242+M*(p-.23)/v;if(a(0,_,0,g,.085,.826,11826754),M===v)break;for(let C=0;C<m;C++){let S=g*((C+.5)/m-.5),R=_h[(C*5+M+i.key)%6];h==="\u836F\u67DC"||h==="\u6863\u6848\u67DC"?(a(S,_+.349,0,.31,.579,.547,h==="\u836F\u67DC"?10052416:mr),a(S,_+.361,.299,.176,.085,.06,Li)):h==="\u8D27\u67B6"?x(S,_+.043,.173,R):h==="\u5DE5\u5177\u5899"?(a(S,_+.371,.133,.085,.519,.114,wo),a(S,_+.556,.133,.25,.091,.142,$n)):(a(S,_+.295,.097,.296,.48+C%3*.081,.519,R),a(S,_+.184,.362,.209,.055,.026,pr))}}break}case"\u67DC\u53F0":case"\u8BFE\u684C":case"\u9910\u684C":if(f(2.467,1.407),h==="\u8BFE\u684C")for(let g of[-1,1])a(.59*g,1.028,.13,.66,.058,.71,Li),a(.59*g,1.086,.16,.54,.043,.047,Cs,.23),a(.59*g,.43,.89,.71,.86,.32,gn);else if(h==="\u67DC\u53F0"){a(0,.476,0,2.26,.846,1.266,mr);for(let g=0;g<6;g++)x(-.879+.304*g,1,0,_h[g])}else{for(let g of[-1,1]){l(.607*g,1.095,0,.527,.197,.527,Li),l(.607*g,1.185,0,.462,.041,.462,9847590);for(let p=0;p<2;p++)a(.607*g+.083*p,1.23,0,.034,.034,.697,gn,.491);for(let p of[-1,1])l(g*.737,.312,p*.872,.507,.623,.507,Cs)}d(.57,1.194,0)}break;case"\u6696\u7089":l(0,1.85,-.289,.194,3.67,.194,$n),l(0,.583,0,.784,1.166,.784,$n);for(let g of[.097,1.182])l(0,g,0,.941,.114,.941,wo);o("glow",0,.496,.38,.415,.337,.045,16739097),o("halo",0,.476,.443,1.834,1.437,1,16742173),l(.059,1.403,0,.468,.329,.468,pr),d(.059,1.559,.07);break;case"\u6D74\u6C60":a(0,.361,0,2.65,.722,1.965,pr),a(0,.748,0,2.393,.059,1.721,5093058);for(let g of[-.675,.621])d(g,.756,0);break;case"\u8F6E\u80CE":case"\u6CB9\u6876":for(let g of[-.65,.51])for(let p=0;p<4;p++)l(g,.172+p*.341,0,1.067,.31,1.067,h==="\u8F6E\u80CE"?$n:mr);break;default:if(f(),h==="\u673A\u5E8A"||h==="\u653E\u6620\u673A"){a(0,1.346,0,1.342,.705,.684,h==="\u673A\u5E8A"?mr:$n);for(let g of[-.427,.427]){o("wheel",g,1.884,.068,.776,.776,.751,Rs);for(let p=0;p<3;p++)o("box",g,1.884,.071,.691,.054,.09,Rs,0,p*To/3+(r?s*3:0))}o("glow",0,1.331,.365,.264,.202,.05,r?16774292:5133129),r&&o("halo",0,1.34,.493,2,2,1,pr)}else if(h==="\u7076\u53F0"||h==="\u6C34\u7BA1")l(0,1.199,0,.901,.423,.901,$n),l(0,1.41,0,.826,.067,.826,wo),r&&d(0,1.421,0);else if(h==="\u6C7D\u6C34"||h==="\u4E66\u5806")for(let g=0;g<6;g++)h==="\u6C7D\u6C34"?x(-.831+g*.298,1,0,_h[g]):a(0,1.071+g*.133,0,.832,.123,.671,_h[g],g*.114);else if(h==="\u53F0\u706F")l(0,1.372,0,.067,.821,.067,Rs),o("tip",0,1.854,0,.859,.64,.824,mr),r&&o("halo",0,1.552,.241,2.39,2.39,1,pr);else{if(c(0,1.397,0,1.32,.804,.651,h==="\u836F\u7BB1"?Li:gn),h==="\u65F6\u949F"&&o("clock",0,1.421,.346,.745,.745,1,Li),h==="\u7535\u8BDD"&&c(0,1.854,0,1.412,.263,.498,$n),h==="\u836F\u7BB1")for(let g of[.172,.54])a(0,1.382,.343,g,.712-g,.072,Cs);if(["\u7535\u8BDD","\u6536\u97F3\u673A"].includes(h)){for(let g=0;g<7;g++)a(-.485+g*.087,1.401,.334,.048,.512,.066,$n);o("glow",.313,1.441,.334,.314,.172,.087,r?16765767:5718836)}}o("glow",0,2.558+Math.sin(s*2)*.094,0,.224,.224,.224,r?7207628:16765793,0,To/4)}}function sm(n){let t=new $s,e=new ir,{put:i,flush:s}=ji(t,n.materials,!0);t.background=new Vt("#152433");let r=new Ms("#ffe3b3",2.37);r.position.set(-3,8,5);let o=new ys(16755781,11,7);return t.add(r,new nr(16770249,12028573,1.683),o),e.position.set(0,12,14),e.lookAt(0,1.392,0),(a,c,l)=>{let u=innerWidth/innerHeight,h=Math.max(innerHeight<490?14:12.19,11.74/u);Object.assign(e,{left:-h*u/2,right:h*u/2,top:h/2,bottom:-h/2}),e.updateProjectionMatrix();let f=c.inside,d=Ot[f.key],{host:x,objects:g}=Mi[d.key],p=Oe(c),m=p&&c.block.decor[d.id]||0,v=p?[14791034,8429196,10005452][m]:[13211998,11646356,14591865,14072451][d.key%4],M=(...S)=>i("box",...S),_=(S,R,U,T,A,b)=>n.sign(i,S,R,U,T,A,b);M(0,-.264,0,10.4,.483,8.371,4138277);for(let S=0;S<24;S++)M(0,-.052,-4+(S+.5)/3,10,.102,.327,[11762513,11104330,12090447][(S+d.key)%3]);M(0,1.991,-4.058,10.34,4,.223,v),M(0,4.009,-4.057,10.564,.178,.344,gn),M(0,1.112,-3.89,10,.091,.156,gn);let C=p?[10302498,1595480,2247033][m]:d.key%2?9053467:2118222;M(0,.012,.24,2.413,.021,6.74,C);for(let S of[-1,1])M(S*5.013,1.117,0,.18,2.235,8.15,v),M(S*5.013,2.273,0,.241,.132,8.22,gn),M(S*5.013,3,-3.025,.18,1.899,2.018,v),M(S*1.096,.027,.24,.038,.013,6.65,Rs),i(S===1?"movie":"poster",(S===Math.sign(x.x)?3.58:4.015)*S,2.573,-3.914,1.02,1.559,1,Li),i("pole",3.047*S,3.398,-3.468,.627,.355,.627,Rs),i("glow",3.047*S,3.182,-3.468,.361,.171,.361,16772520),i("halo",3.047*S,3.021,-3.281,3.55,3.55,1,16756550),i("pool",S*2.941,.029,-2.234,5.028,5.055,1,15173429,0,0,-To/2);for(let S=0;S<9;S++)M(0,.028,3.331-S*.717,.397,.011,.397,Rs,To/4);if(p){_(c.block.owned.includes(d.id)?"\u798F":"\u6625",-2.541,2.2,-3.834,.826,.832);for(let S=0;S<4;S++)i("pole",-3.15+S*.21,1.28,1,.161,.165,.161,9647652),i("ball",-3.15+S*.21,1.4,1,.21,.22,.21,4949062);f.guest!=null&&_(Se({id:f.guest})+" \u6765\u4E32\u95E8",x.x,2.34,x.z,1.9,.418)}_(p?"\u6211\u7684\u5BB6 \xB7 "+d.name:d.name,0,3.652,-3.459,4.463,.746);for(let S of[-1,1])for(let R=0;R<4;R++){let U=S*(1.44+R*.921);M(U,.033,3.55,.735,.04,.683,gn),M(U,.067,3.55,.533,.032,.485,Rs),M(U,.089,3.55,.461,.022,.41,gn)}for(let S of g)tM(i,n.sign,S,d,l,f.active);o.position.set(x.x>0?3.624:-3.624,1.35,-2.24),(!p||f.guest!=null)&&xn(i,x.x,x.z,Math.atan2(f.x-x.x,f.z-x.z),p?3+f.guest%3:d.id===4?0:3+d.key%3,0,l,!0,0,!1,p?f.guest+1:0),xn(i,f.x,f.z,f.angle,c.role,f.walk*3.16,l,!0,f.moving?1:0),s(),a.render(t,e)}}function rm(n){let t=new $s,e=new Qe(48,1,.065,145),i=new dh({canvas:n,antialias:!0,preserveDrawingBuffer:!0}),s=i.getContext(),r=s.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));i.setPixelRatio(o?1:Math.min(devicePixelRatio,1.65));let a=new Be(new tr(119,32,16),new Ln({uniforms:{day:{value:0},sunset:{value:0}},side:en,depthWrite:!1,vertexShader:`varying float elevation;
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
    }`}));a.renderOrder=-1,t.add(a),t.fog=new xa("#62779c",.021);let c=new Ms("#ffd1a7",2.09),l=new Ms("#a7d9ff",1.75);c.position.set(-38,39,28),l.position.set(39,24,-38),t.add(c,l,new nr("#b3ccff","#9e8492",1.48));let u=new ys(16734002,0,13,1.6),h=new ys(16752469,0,11,1.65);if(t.add(u,h,c.target),!o){i.shadowMap.enabled=!0,i.shadowMap.type=Fa,c.castShadow=!0;let X=innerWidth<650?512:1024;c.shadow.mapSize.set(X,X),Object.assign(c.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:1,far:125}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.038,c.shadow.bias=-3e-4}let f=nm(),d=sm(f),x=em(t),g=new Vt("#62779c"),p=new Vt("#d3e4f4"),m=new Vt("#eda07f"),v=new Vt("#ffd1a7"),M=new Vt("#fff6e3"),_=J0(t,f),{vents:C,blocks:S}=im(t,f),{put:R,flush:U}=ji(t,f.materials,!0),T=Ki(955),A=new cn,b=new Float32Array(4200),D=b.map(()=>T());A.setAttribute("position",new an(b,3));let w=new va(A,new oo({map:f.materials.halo[1].map,color:16252159,size:.136,transparent:!0,opacity:.74,depthWrite:!1}));w.frustumCulled=!1,t.add(w);let P=0,F=0,O=[];function q(X,it,ct,zt,Kt,te,ee){if(!it&&X.inside)return d(i,X,ct===0?0:X.inside.clock);let j=it?0:X.x,Q=it?0:X.z,wt=e.aspect<.86,Tt=it?0:Er(X),Rt=4*Tt*(1-Tt),Yt=it?"":wd(X);a.material.uniforms.day.value=Tt,a.material.uniforms.sunset.value=Rt,t.fog.color.copy(g).lerp(p,Tt).lerp(m,Rt*.68),t.fog.density=Yt==="snow"?.033:.021-Tt*.006,Q>120&&(t.fog.density*=.63),c.target.position.set(Math.round(j),0,Math.round(Q)),c.position.set((it?-38:Math.sin((X.minutes%1440-720)*Math.PI/720)*51)+c.target.position.x,39,28+c.target.position.z);let ce=Ot.reduce(($,at)=>Math.hypot(at.x-j,at.z-Q)<Math.hypot($.x-j,$.z-Q)?at:$);if(h.position.set(ce.x,3.1,ce.z+ce.face*1.86),h.intensity=(1-Tt)*(fn(X,ce).open?12:1),c.color.copy(v).lerp(M,Tt).lerp(m,Rt*.65),c.intensity=1.58+Tt*1.16,l.intensity=1.23+.58*Tt,x.color.setScalar(.48+Tt*.28),f.materials.pool[1].opacity=.94-.87*Tt,f.materials.halo[1].opacity=1-.83*Tt,f.materials.warm[1].color.setScalar(Yt==="dark"?.13:1-Tt*.45),w.material.opacity=Yt==="snow"?.98:.72-Tt*.37,w.material.size=Yt==="snow"?.21:.136,it)e.up.set(0,1,0),e.position.set(-1.5,1.83,wt?8.54:5.85),e.lookAt(wt?1.03:.393,wt?.53:1.85,0);else{let $=Math.sin(zt),at=Math.cos(zt),I=(Kt?10:X.drive?wt?13.5:10:wt?9.62:7.63)*te,E=(Kt?21:X.drive?5.9:sn(X)?6.2:3.84)*te,H=Kt||X.block.race?0:xo.smoothstep(Q,125,132);H&&(I=xo.lerp(I,10.2*te,H),E=xo.lerp(E,2.55*te,H));for(let Y=.3;Y<I;Y+=.25){let rt=K=>Math.abs(K-Math.round(K/40)*40);if(Q+Y*at<128&&rt(j+Y*$)>11.28&&rt(Q+Y*at)>11.28){E+=Math.sqrt(I*I-Y*Y),I=Math.max(.1,Y-.3);break}}e.position.set(j+$*I,E,Q+at*I),e.up.set(0,1,0),e.lookAt(j,Kt?.3:xo.lerp(Math.min(2.23,te*2.22)*(wt?.937:1),3.05*te,H),Q)}for(let $ of S)$.block.show(Math.hypot(j-$.x,Q-$.z)<(o?71:93));for(let $ of C)for(let at=0;at<9;at++){let I=(ct*.991+at)%9,E=3+I*.722;R("mist",$.x+I*.763,$.h+I,$.z,E*1.87,E,1,10589351,it?-.48:zt)}let N=it?{x:3.15,z:-1.272,angle:-1.112}:X.car;if(!it){for(let I of Ot){if(Math.hypot(j-I.x,Q-I.z)>32||fn(X,I).open)continue;let E=I.face>0?0:Math.PI,H=I.z+I.face*.51;R("box",I.x,1.36,H,1.96,2.73,.09,4740194);for(let Y=0;Y<12;Y++)R("box",I.x,.15+Y*.218,H,1.97,.023,.115,1975348);f.sign(R,"\u4F11 \u606F",I.x,1.58,H+I.face*.075,1.27,.57,"#793426","#fff3c4",E)}let $=gt[Ke(X)[0]],at=.5+.5*Math.sin(ct*3);if(R("pool",$.x,.045,$.z,4+at,4+at,1,3537359,0,0,-Math.PI/2),Yt==="steam")for(let I=0;I<10;I++){let E=(ct*.7+I*.1)%1;R("mist",gt[13].x+E,.25+E*3,gt[13].z,.6+2*E,.6+2*E,1,16579839,zt)}}for(let $ of X.people){if($.hidden)continue;let at=Math.hypot($.x-j,$.z-Q);if(!(at>33||it&&at<6)&&(xn(R,$.x,$.z,$.angle,3+$.id%3,$.step*2.69,ct,at<15,$.moving?1:0,$.hurtUntil>X.minutes,$.id+1),$.hurtUntil>X.minutes))for(let I of[0,1])R("glow",$.x,2.35+.07*Math.sin(ct*3),$.z,.13+.35*I,.48-.35*I,.07,16737862,zt)}for(let[$,at]of X.traffic.entries()){let I=Math.hypot(at.x-j,at.z-Q);I>43||it&&I<10||Mo(R,f.sign,at.x,at.z,at.angle,[9776929,2180167,4801620,16574655][$%4],!1,at.braking,at.crashed>X.time?45:100)}if(!it&&X.patrol){let $=X.patrol,at=$.path[0]||X,I=Math.atan2(at.x-$.x,at.z-$.z),E=Math.sin(9*ct)>0?3770879:16656153;$.cruiser?Rf(R,f.sign,$,ct):xn(R,$.x,$.z,I,0,ct*9,ct,!0,$.path.length?1:0),R("pool",$.x,.04,$.z,5.4,5.4,1,E,0,0,-Math.PI/2),R("halo",$.x,1.57,$.z,2,2,1,E,zt)}let ot=it?ee:X.role,et=it?-.388:X.angle;if(it||X.drive||Math.abs(X.walk-P)>2.03)O=[],F=0;else if(P!==X.walk){if(F=1,Math.floor(X.walk/1.2)!==Math.floor(P/1.2)){let $=Math.floor(X.walk/1.2)%2?.131:-.131;O.push({x:j+$*Math.cos(et),z:Q-$*Math.sin(et),heading:et,time:ct})}}else F*=.63;let nt=X.walk*(Q>=128?.48:2.62);if(!X.drive||it){O=O.filter($=>ct-$.time<5).slice(-15);for(let $ of O){let at=1-(ct-$.time)/5;R("shade",$.x,.019,$.z,($.z>=128?.067:.307)*at,($.z>=128?1.4:.53)*at,1,3159364,$.heading,0,-Math.PI/2)}if(xn(R,j,Q,et,ot,nt,ct,!0,F,!it&&X.hp<70),ct>0)for(let $=0;$<3;$++){let at=(ct*.61-$*.068+1)%1;if(at>.69)continue;let I=Math.sin(at*4.54)*.373;R("mist",j+Math.sin(et)*(.348+at),1.496+at*.69,Q+Math.cos(et)*(.348+at),I*1.6,I,1,16777215,it?-.284:zt)}}P=X.walk;let tt=(it?ee:X.role)===0,xt=!it&&tt&&(Ue(X)?X.duty.signal:X.duty?.phase==="act");_(!it&&Q>48),!it&&Q>48&&$0(X,R,f.sign,ct),Q0(X,R,f.sign,ct,it,Tt),it||tm(X,R,f.sign,ct);let lt=xt?N:!it&&X.patrol?.cruiser?X.patrol:null;u.intensity=lt?24:0,lt&&(u.position.set(lt.x,2.06,lt.z),u.color.setHex(Math.sin(7*ct)>0?16722201:2256127));let pt=!it&&Ni[X.block.car].color;if(tt&&!pt?Rf(R,f.sign,N,ct,xt,it?100:X.condition,!it&&X.drive&&!!X.contact):Mo(R,f.sign,N.x,N.z,N.angle??0,pt||16758297,!pt,!it&&X.drive&&!!X.contact,it?100:X.condition),!it&&X.block.car===1){let $=se(R,N.x,N.z,N.angle);for(let at of[-1,1])$("box",at*.58,1.56,0,.07,.1,2.25,2237230);for(let at of[-1,1])$("box",0,1.61,.82*at,1.39,.066,.096,2237230);$("round",0,1.87,0,1.09,.57,1.36,10445368);for(let at of[-1,1])$("box",0,1.89,at*.42,1.11,.6,.057,4335402)}if(!it&&X.condition<70)for(let $=0;$<8;$++){let at=(ct*.72+$*.125)%1,I=.3+at*1.6;R("mist",N.x+Math.sin(N.angle)*1.69+at*.86,1+at*2,N.z+Math.cos(N.angle)*1.69,I,I,1,X.condition<40?3223094:11251634,zt)}if(!it&&X.drive&&ct-X.hit>=0&&ct-X.hit<.48){let $=ct-X.hit;for(let at=0;at<17;at++){let I=N.angle+at*2.39;R("glow",N.x+Math.sin(N.angle)*2.15+Math.cos(I)*$*4,.49+$*(1+at%6)-$*$*9,N.z+Math.cos(N.angle)*2.15+Math.sin(I)*$*4,.05,.13,.04,at%2?16762722:16740905,0,I)}}U();for(let $=0;$<b.length;$+=3)b[$]=j+(D[$]*42+ct*.479)%42-21+Math.sin(ct+$)*.21,b[$+1]=19-(D[$+1]*19+ct*1.57)%19,b[$+2]=Q+D[$+2]*42-21;A.attributes.position.needsUpdate=!0,a.position.copy(e.position),i.render(t,e)}function G(X,it=1.7){let ct=new z(X.x,it,X.z).project(e);return[(ct.x+1)*innerWidth/2,(1-ct.y)*innerHeight/2,ct.z]}return{draw:q,project:G,software:o,resize(){e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight)}}}var yt=n=>document.querySelector(n),cm="songbei.1996.v1",xi=yt("#hud"),B=xi.getContext("2d"),hn=yt("dialog"),We,xr=[],Lf=[];try{We=rm(yt("#street"))}catch(n){console.warn("3D \u4E0D\u53EF\u7528\uFF0C\u542F\u7528\u8857\u533A\u5730\u56FE",n.message)}var Xe=[],Ct=null,ae=-1,y=iu(0),ue=!We,nn=!0,bh={},Is=new Set,Eo=[0,0],om,am=0;try{bh=JSON.parse(localStorage.getItem(cm))||{}}catch{}function Ie(){if(!(ae<0)){bh[ae]=y;try{localStorage.setItem(cm,JSON.stringify(bh))}catch{}}}function lm(){We?.resize(),xi.width=innerWidth*2,xi.height=innerHeight*2,xi.style.width=innerWidth+"px",xi.style.height=innerHeight+"px",B.setTransform(2,0,0,2,0,0),xr=[],nn=!0}window.onresize=lm;lm();var Xt=n=>{clearTimeout(om),yt("output").textContent=n,om=setTimeout(()=>yt("output").textContent="",3600)};function Ah(){ue=!ue||!We,document.body.classList.toggle("flat",ue),yt("#street").hidden=ue,Ch(),nn=!0}We||Ah();yt("#view").onclick=Ah;var hm=0,Kn=-.56,mi=!1,On=null,Di=1,jn=null,Mh=!1;function um(){ue||!We||y.inside||(mi=!mi,yt("#camera").textContent=mi?"\u8857\u666F":"\u4FEF\u89C6",nn=!0)}yt("#camera").onclick=um;xi.onpointerdown=n=>{ue||y.inside||ae<0||On||(xi.setPointerCapture(n.pointerId),On={x:n.clientX,y:n.clientY,id:n.pointerId,yaw:Kn,zoom:Di})};xi.onpointermove=n=>{On?.id!==n.pointerId||ue||(jn=null,Kn=On.yaw+(On.x-n.clientX)*5/innerWidth,Di=rs(On.zoom+(n.clientY-On.y)*1.6/innerHeight,.63,1.57),nn=!0)};xi.onlostpointercapture=()=>{On=null};xi.onwheel=n=>{ue||ae<0||y.inside||(Mh=!1,Di=rs(Di+n.deltaY*.001,.63,1.57),nn=!0)};function fm(n,t=!1){Ie(),Xe=[],Ct=null,Kn=innerWidth<innerHeight?-.814:-.56,jn=null,Di=1,ae=n,wh=[],y=!t&&bh[n]||iu(n),zs(y),Ch(),Eh=-10,yt("main").hidden=!1,yt("section").hidden=!0,Is.clear(),nn=!0,Xt(y.inside?Oe(y)?"\u5230\u5BB6\u4E86 \xB7 \u70B9\u751F\u6D3B\u7C3F\u5B89\u6392\u4ECA\u5929":"\u8D70\u8FD1\u5C4B\u4E3B\u6216\u67E5\u770B\u91D1\u8272\u6807\u8BB0":n===0?"\u70B9\u300C\u8B66\u60C5\u300D\u51FA\u8B66 \xB7 P \u952E\u6253\u5F00\u503C\u73ED\u7C3F":"\u65B0\u8857\u533A\u5F00\u653E \xB7 \u70B9\u300C\u751F\u6D3B\u300D\u6216\u6309 G \u53BB\u6C5F\u8FB9"),Ie()}for(let n of document.querySelectorAll("[data-role]"))n.onfocus=n.onpointerenter=()=>{hm=+n.dataset.role,nn=!0},n.onclick=()=>fm(+n.dataset.role);yt("#menu").onclick=()=>{Ie(),ae=-1,document.body.classList.remove("indoors"),yt("main").hidden=!0,yt("section").hidden=!1,yt("b").textContent="",nn=!0};function Le(n,t,e){hn.className="",hn.querySelectorAll("fieldset,canvas,.replay").forEach(s=>s.remove()),Is.clear(),Ph(),yt("#close").textContent=y.inside?"\u56DE\u5230\u5C4B\u91CC":"\u8FD4\u56DE\u8857\u5934",yt("dialog h2").textContent=n,yt("dialog p").textContent=t;let i=yt("dialog div");i.replaceChildren();for(let[s,r]of e){let o=document.createElement("button");o.textContent=s,o.onclick=()=>{hn.close(),r(),Ie(),nn=!0},i.appendChild(o)}hn.showModal(),hn.scrollTop=0}yt("#close").onclick=()=>hn.close();function qe(){Xe=[],Ct=null,jn=null,Is.clear(),Ph()}function Ch(){document.body.classList.toggle("indoors",ae>=0&&!!y.inside),yt("#view").textContent=We?ue?y.inside?"3D \u623F\u95F4":"3D \u8857\u666F":y.inside?"2D \u5E73\u9762":"2D \u5730\u56FE":"2D",nn=!0}var Fn=()=>y.delivery==null?null:zo({id:y.delivery});function dm(){if(!Mn(y))return Xt("\u56DE\u5230\u5E73\u9759\u7684\u8857\u5934\u518D\u62CD\u7167\u3002");if(!We)return Xt("\u62CD\u7167\u9700\u8981\u652F\u6301 WebGL 2 \u7684 3D \u8857\u666F\u3002");ue&&(Ah(),Df()),Ud(y,yt("#street"),{popup:Le,dialog:hn,stop:qe,persist:Ie})}function ts(){return Ld(y,{popup:Le,stop:qe,navigate:_n,dialog:hn,enterDoor:Ro,leaveDoor:mm,message:Xt})}yt("#living").onclick=()=>ts().hub();function Co(){return Nd(y,{popup:Le,stop:qe,navigate:_n,dialog:hn,persist:Ie,shoot:We?dm:null})}function gr(){return Mn(y)?y.night?.focus:null}function Rh(){if(!Mn(y))return Xt(y.inside?"\u51FA\u95E8\u540E\u518D\u53BB\u542C\u8857\u574A\u7684\u6545\u4E8B\u3002":"\u8BF7\u5148\u5904\u7406\u773C\u524D\u7684\u8B66\u60C5\u3002");Co().open()}yt("#night").onclick=Rh;var Ih=()=>gr()?gt[An(y,gr())]:y.bulletin.taken?gt[Ke(y)[0]]:Fn()?.approach??gt[os(y)],eM=gt.map((n,t)=>Ot.find(e=>e.id===t));function nM(n){let t=fn(y,n);qe(),Le(n.name+" \xB7 \u5DF2\u6253\u70CA",t.text+"\u3002\u53EF\u5728\u95E8\u53E3\u7B49\u5F00\u95E8\uFF0C\u5DF2\u63A5\u7684\u4EFB\u52A1\u4F1A\u4FDD\u7559\u3002",[["\u7B49\u5230 "+t.start+" \u65F6\u8FDB\u5C4B",()=>{as(y,t.start),Ro()}]])}function yr(){if(Ue(y)&&!y.heat)return _r();if(qe(),y.patrol){Le("\u5DE1\u8B66\u901A\u62A5 \xB7 "+"\u2605".repeat(y.heat),y.patrol.reason+"\u3002\u62C9\u5F00\u8DDD\u79BB\u6216\u7ED5\u8FC7\u697C\u89D2\u8EB2\u5F00\u89C6\u7EBF\uFF0C\u7B49\u641C\u5BFB\u7ED3\u675F\u3002\u8FFD\u6355\u671F\u95F4\u65E0\u6CD5\u8FDB\u5C4B\u6216\u81EA\u52A8\u5E26\u8DEF\u3002",[["\u4E3B\u52A8\u63A5\u53D7\u5904\u7406 \xB7 \u7F5A\u6B3E\u81F3\u591A "+$h(y)+" \u5143",()=>Xt(Rd(y))]]);return}let n=Rn(y),t=y.bulletin,e=[];if(!y.inside){if(y.meeting){let s=ss(y);e.push(["\u8857\u5934 \xB7 "+Ns[y.meeting.id][0]+" \xB7 \u627E"+Se(s),()=>_n({...s,name:Se(s),frontX:s.x,person:!0})])}e.push([t.taken?"\u5E26\u8DEF \xB7 "+gt[Ke(y)[0]].name:"\u63A5\u4E0B\u6C42\u52A9\u5E76\u5E26\u8DEF",()=>{t.taken=!0,_n(Ih())}]),e.push([t.taken?"\u4EA4\u56DE\u503C\u73ED\u5BA4\uFF0C\u6362\u6761\u6D88\u606F":"\u6536\u542C\u4E0B\u4E00\u6761",()=>{Fs(y),yr()}])}y.hp<100&&y.kits&&e.push(["\u7528\u7EF7\u5E26 \xB7 \u5065\u5EB7 +35\uFF08\u5269 "+y.kits+"\uFF09",()=>{y.kits--,y.hp=Math.min(100,y.hp+35),Xt("\u5305\u624E\u597D\u4E86 \xB7 \u5065\u5EB7 "+y.hp)}]),y.inside||((y.hp<100||!y.kits)&&e.push(["\u53BB\u804C\u5DE5\u533B\u9662 \xB7 \u6CBB\u7597\u8865\u7ED9",()=>vr(6)]),y.drive||e.push(["\u627E"+$a(),()=>_n({...y.car,name:$a(),frontX:y.car.x})]),y.condition<100&&e.push(["\u53BB\u4FEE\u8F66\u94FA \xB7 \u9700\u628A\u8F66\u5F00\u5230\u95E8\u53E3",()=>vr(3)]),e.push(["\u7B49\u5230\u5176\u4ED6\u65F6\u6BB5",()=>Le("\u677E\u5317\u8857\u949F \xB7 "+Gn(y),"\u7B49\u5019\u4F1A\u6539\u53D8\u4EBA\u6D41\u548C\u5E97\u94FA\u8425\u4E1A\u72B6\u6001\u3002\u5DF2\u63A5\u7684\u4EFB\u52A1\u4F1A\u4FDD\u7559\u3002",[6,12,19,1].map((s,r)=>[["\u6E05\u6668 06:00 \xB7 \u8D76\u65E9\u5E02","\u4E2D\u5348 12:00 \xB7 \u5348\u4F11","\u508D\u665A 19:00 \xB7 \u770B\u591C\u573A","\u51CC\u6668 01:00 \xB7 \u591C\u73ED"][r],()=>{Xt(as(y,s)),Ie()}]))])),y.clippings.length&&e.push(["\u7FFB\u770B\u526A\u62A5 \xB7 "+y.completed.length+"/"+Dr.length,()=>Le("\u677E\u5317\u665A\u62A5",y.clippings.join(`

`),[])]);let i="\u7B2C "+(Math.floor(y.minutes/1440)+1)+" \u5929\u3000"+Gn(y)+" \xB7 "+Oh(y)+"\u3000\u8857\u4E0A "+y.people.filter(s=>!s.hidden).length+" \u4EBA";Le("\u677E\u5317\u7535\u53F0 \xB7 "+n.title,i+`
\u5065\u5EB7 `+y.hp+"\u3000\u8F66\u51B5 "+y.condition+"\u3000\u7EF7\u5E26 "+y.kits+`

`+Td(y)+(y.inside?`
\u51FA\u95E8\u540E\u53EF\u63A5\u542C\u548C\u5E26\u8DEF\u3002`:""),e)}yt("#radio").onclick=yr;function pm(n){let t=fn(y,eM[n]),e=[t.text];return y.bulletin.taken&&Ke(y)[0]===n&&e.push("\u3010"+Rn(y).title+"\u3011"+Ke(y)[1]),dn(y)?.[0]===n&&e.push(dn(y)[2]),t.open||e.push("\u4EC5\u9650\u5DF2\u7EA6\u597D\u7684\u4EFB\u52A1\u5728\u95E8\u53E3\u4EA4\u63A5\u3002"),n===3&&he(y.car,gt[n])>=7&&e.push("\u4FEE\u8F66\u8BF7\u5148\u628A\u8F66\u5F00\u5230\u95E8\u53E3\u3002"),e.join(`
`)}function Ro(){if(Ue(y))return Xt("\u5ACC\u7591\u8F66\u8FD8\u5728\u9003\u79BB\uFF0C\u5148\u7ED3\u675F\u8FFD\u8E2A\u3002");if(y.drive)return Xt("\u8BF7\u5148\u9760\u8FB9\u505C\u8F66\u4E0B\u8F66\u3002");if(y.heat)return Xt("\u5148\u5904\u7406\u8FFD\u6355\uFF0C\u518D\u8FDB\u5C4B\u3002");let n=_i(y);if(n&&!fn(y,n).open)return nM(n);if(!Bd(y))return Xt("\u8D70\u8FD1\u95E8\u53E3\u518D\u8FDB\u5C4B\u3002");qe(),Ch(),Ie(),Xt(Oe(y)?"\u5230\u5BB6\u4E86 \xB7 \u70B9\u300C\u751F\u6D3B\u300D\u4F11\u606F\u3001\u5E03\u7F6E\u6216\u8BF7\u5BA2":"\u8D70\u8FD1\u5C4B\u4E3B\u4EA4\u8C08 \xB7 \u9760\u8FD1"+Mi[y.inside.key].focus.kind+"\u6536\u96C6\u5370\u8BB0")}function mm(){kd(y),qe(),Ch(),Ie(),Xt("\u56DE\u5230\u8857\u4E0A")}function Sh(){if(sn(y)){let u=ti(y).find(h=>h.slot>=3&&he(y,h)<3.2);if(u)return Po().visit(u.slot)}let n=Bo(y);if(!n)return Xt("\u8D70\u8FD1\u8857\u574A\u518D\u6253\u62DB\u547C\u3002");qe(),n.angle=Math.atan2(y.x-n.x,y.z-n.z),y.angle=Math.atan2(n.x-y.x,n.z-y.z),ss(y)!==n&&(n.rest=3),nn=!0;let t=zo(n),[e,i,s]=is(n),r=[];if(n.hurtUntil>y.minutes)return Le(Se(n)+" \xB7 \u626D\u4F24","\u4ED6\u6276\u7740\u819D\u76D6\uFF0C\u6B63\u5728\u7B49\u4EBA\u5E2E\u5FD9\u3002",[["\u6276\u5230\u8DEF\u65C1\u5E76\u547C\u53EB\u6025\u8BCA",()=>Xt(Md(y,n))]]);if(y.heat)return yr();if(ss(y)===n){let[u,h,f]=Ns[y.meeting.id];return Le(u+" \xB7 "+Se(n),h,f.map(([d],x)=>[d,()=>Xt(Sd(y,n,x))]))}y.met.includes(n.id)&&r.push(["\u804A\u804A\u8FD1\u51B5 \xB7 \u9001\u793C",()=>ts().friend(n.id)]);let o=Ye(y);if(o.length){let u=o[n.id%o.length];r.push(["\u804A\u804A\u6700\u8FD1\u7684\u677E\u5317",()=>Le(Se(n),u.ends[yn(y,u.id)][7],[["\u6253\u5F00\u591C\u8BDD",Rh]])])}let a=es(n,y);y.met.includes(n.id)||r.push(["\u6253\u4E2A\u62DB\u547C \xB7 \u4EBA\u7F18 +1",()=>Xt(Wh(y,n,"greet"))]),!y.sent.includes(n.id)&&!Fn()&&r.push(["\u5E2E\u9001"+s+" \xB7 \u62A5\u916C 8 \u5143",()=>Xt(Wh(y,n,"accept"))]);let c=gt[os(y)];c&&r.push(["\u95EE\u8DEF \xB7 "+c.name,()=>vr(os(y))]);let l=y.sent.includes(n.id)?"\u4E0A\u56DE\u90A3\u8D9F\uFF0C\u591A\u4E8F\u4F60\u5E2E\u5FD9\uFF01":Fn()?"\u5927\u96EA\u5929\u53EF\u522B\u6025\uFF0C\u4E1C\u897F\u9001\u5230\u5C31\u597D\u3002":"\u80FD\u628A\u8FD9\u4EFD"+s+"\u634E\u7ED9"+t.name+"\u7684"+t.host+"\u5417\uFF1F\u5C31\u5728"+t.address+"\u3002";Le(Se(n)+" \xB7 "+e,(y.met.includes(n.id)?"\u53C8\u89C1\u9762\u5566\uFF01":"")+i+`
`+a.verb+" \xB7 "+Ot[a.key].name+`

`+l,r)}function xm(){let n=y.inside,t=Ot[n.key],e=Mi[n.key];if(!zr(n,e.host))return zr(n,e.focus)?gm():Xt("\u6CBF\u5730\u6BEF\u8D70\u8FD1"+(n.guest!=null?Se({id:n.guest}):t.host)+"\uFF0C\u518D\u6309\u4E92\u52A8\u3002");if(Oe(y))return n.guest!=null?ts().friend(n.guest):ts().visit(t.id);let i=[];if(t.id>=14&&i.push(["\u751F\u6D3B \xB7 "+t.name,()=>ts().visit(t.id)]),Fn()===t&&i.push(["\u4EA4\u4ED8"+is({id:y.delivery})[2]+" \xB7 +8 \u5143",()=>Xt(ud(y))]),t.id>=0)for(let[s,r]of fc(y,t.id))i.push([s,()=>Xt(su(y,t.id,r))]);i.push(["\u804A\u804A\u8FD9\u95F4\u5C4B\u5B50",()=>Le(t.host,t.line+`

\u8D70\u5230`+e.focus.kind+"\u65C1\u8FB9\u8BD5\u8BD5\u3002",[])]),Le(t.name+" \xB7 "+t.host,t.id>=0&&(dn(y)?.[0]===t.id||y.bulletin.taken&&Ke(y)[0]===t.id)?pm(t.id):Fn()===t?"\u6709\u634E\u7ED9\u6211\u7684\u4E1C\u897F\uFF1F\u8F9B\u82E6\u4F60\u8DD1\u4E00\u8D9F\uFF01":"\u5916\u8FB9\u51B7\uFF0C\u8FDB\u6765\u6696\u548C\u6696\u548C\u3002",i)}function gm(){let n=y.inside,t=Ot[n.key],e=!y.memories.includes(n.key),i=Hd(y);if(!i)return Xt("\u8D70\u8FD1\u91D1\u8272\u83F1\u5F62\u6807\u51FA\u7684\u7269\u4EF6\u3002");e?Le("\u677E\u5317\u5370\u8BB0 \xB7 "+t.stamp,i+`

`+t.address+"\u3000"+y.memories.length+" / "+Ot.length+"\u3000\u4EBA\u7F18 +1",[]):Xt(n.active?i:"\u5DF2\u590D\u539F"),Ie()}function iM(){let n=[...Ot].sort((t,e)=>he(t.approach,y)-he(e.approach,y));Le("\u677E\u5317\u8857\u533A\u3000"+y.visited.length+" / "+Ot.length,"\u6309\u8DDD\u79BB\u6392\u5217\uFF0C\u70B9\u9009\u95E8\u724C\u5E26\u8DEF\u3002\u2713 \u5DF2\u8FDB\u5C4B\u3000\u2605 \u5DF2\u6536\u96C6\u5370\u8BB0",n.map(t=>[(y.memories.includes(t.key)?"\u2605 ":y.visited.includes(t.key)?"\u2713 ":"")+t.name+" \xB7 "+t.address+"\u3000"+Math.round(he(t.approach,y))+" \u7C73 \xB7 "+fn(y,t).text,()=>_n(t.approach)])),hn.classList.add("directory"),yt("dialog div").scrollTop=0}yt("#places").onclick=iM;yt("#talk").onclick=Sh;yt("#enter").onclick=()=>y.inside?gm():Ro();var $a=()=>Qn(y);function Po(){return zd(y,{popup:Le,stop:qe,navigate:n=>{n.dispatch&&y.drive&&y.block.car&&sc(y,0),_n(n)},seat:()=>{let n=Bs(y);return n||Xt(y.drive?"\u8F66\u95E8\u88AB\u6321\u4F4F\u4E86\uFF0C\u8BF7\u632A\u8F66\u3002":"\u9760\u8FD1\u8B66\u8F66\u540E\u518D\u6B21\u51FA\u8B66\u3002"),n},go:_r,dialog:hn})}function _r(){if(ae===0){if(y.heat)return yr();Po().board()}}yt("#duty").onclick=_r;var wh=[];yt("#tail").onclick=()=>{!Ue(y)||!y.drive||(qe(),y.duty.follow=!y.duty.follow,y.duty.nextRoute=0,Ie(),Xt(y.duty.follow?"\u6B63\u5728\u8DDF\u8F66 \xB7 \u8BF7\u6309\u9E23\u7B1B\u793A\u610F\u505C\u8F66":"\u624B\u52A8\u9A7E\u9A76"))};function _m(){if(Ue(y)&&y.drive&&!y.heat)return gd(y),y.duty.signal&&Od(),Ie(),Xt(y.duty.signal?"\u8B66\u7B1B\u5DF2\u5F00 \xB7 \u8BF7\u8DDF\u7D27\u76EE\u6807":"\u8B66\u7B1B\u5DF2\u5173");if(y.heat)return Bo(y)?.hurtUntil>y.minutes?Sh():yr();if(y.inside)return Oe(y)&&y.inside.guest==null?ts().visit(y.block.home):xm();if(_i(y)&&Fr(y)<0)return Ro();if(Bo(y)&&Fr(y)<0)return Sh();Xe=[],Ct=null;let n=Fr(y);if(n<0)return Xt("\u9760\u8FD1\u8857\u8FB9\u7684\u5730\u70B9\u6807\u8BB0\uFF0C\u518D\u6309\u4E92\u52A8\u3002M \u53EF\u5207\u6362\u8857\u533A\u5730\u56FE\u3002");let t=fc(y,n);Le(gt[n].name,pm(n),[...n>=14?[["\u751F\u6D3B \xB7 "+gt[n].name,()=>ts().visit(n)]]:[],...t.map(([e,i])=>[e,()=>Xt(su(y,n,i))]),...kn.filter(e=>An(y,e.id)===n&&Mn(y)).map(e=>["\u591C\u8BDD \xB7 "+e.name,()=>Co().visit(e.id)]),...Mn(y)&&n===0&&Ye(y).length>=3?[["\u591C\u8BDD \xB7 \u6587\u5316\u5BAB\u8FD4\u573A",()=>Co().visit("show")]]:[],...sn(y)&&n===Me(y).pin?[["\u52D8\u67E5\u4E0E\u95EE\u8BE2",()=>Po().survey()]]:[],..._i(y)?[["\u8FDB\u5C4B\u770B\u770B",Ro]]:[]])}yt("#act").onclick=_m;yt("#book").onclick=()=>{let n=uc[ae].slice(0,y.step).map(t=>"\u2713 "+t[1]+"\u3000"+t[2]);Le(nu[ae]+"\u624B\u8BB0 \xB7 "+y.step+"/"+uc[ae].length,[`\u8FDB\u5C4B ${y.visited.length}/${Ot.length}\u3000\u5370\u8BB0 ${y.memories.length}/${Ot.length}\u3000\u8BA4\u8BC6\u8857\u574A ${y.met.length} \u4EBA\u3000\u9001\u4EF6 ${y.sent.length} \u6B21`,...Fn()?["\u9001"+is({id:y.delivery})[2]+"\u5230"+Fn().name+"\uFF0C\u8FDB\u5C4B\u4EA4\u7ED9"+Fn().host+"\u3002"]:[],...n,dn(y)?"\u4E0B\u4E00\u6B65\u3000"+gt[dn(y)[0]].name+" \xB7 "+dn(y)[1]:"\u4E3B\u7EBF\u5DF2\u5B8C\u6210\uFF0C\u53EF\u7EE7\u7EED\u81EA\u7531\u63A2\u7D22\u3002",y.job!==null?"\u987A\u8DEF\u59D4\u6258\u3000"+ni[y.job][2]+" \u2192 "+gt[os(y)].name:"\u8857\u574A\u59D4\u6258\u3000"+y.jobs.length+"/3\u3000\u53BB\u62A5\u520A\u4EAD\u3001\u7535\u8BDD\u4EAD\u3001\u6FA1\u5802\u770B\u770B\u3002","\u70B9\u7535\u53F0\u6216\u6309 T \u63A5\u542C\u6C42\u52A9\u3001\u7B49\u5019\u3001\u7528\u7EF7\u5E26\u6216\u627E\u8F66\u3002\u5F00\u8F66\u649E\u5230\u884C\u4EBA\u6216\u6765\u8F66\u4F1A\u88AB\u8FFD\u6355\u3002\u91CD\u4F24\u4F1A\u9001\u533B\uFF0C\u8F66\u51B5\u8D8A\u4F4E\u8F66\u8D8A\u6162\u3002\u5230\u4FEE\u8F66\u94FA\u3001\u533B\u9662\u3001\u997A\u5B50\u9986\u6309 E \u53EF\u6062\u590D\u3002","\u6447\u6746\u6216 WASD \u79FB\u52A8\uFF0CE \u4E92\u52A8\uFF0CR \u8FDB\u5C4B\u6216\u67E5\u770B\u7269\u4EF6\uFF0CQ \u4EA4\u8C08\uFF0CF \u4E0A\u4E0B\u8F66\u6216\u51FA\u95E8\uFF0CM \u5207\u6362\u5730\u56FE\uFF0CC \u5207\u6362\u4FEF\u89C6\u3002\u6A2A\u62D6\u8F6C\u52A8\u955C\u5934\uFF0C\u7AD6\u62D6\u6216\u6EDA\u8F6E\u7F29\u653E\u3002\u70B9\u4EFB\u52A1\u680F\u6216 2D \u5730\u56FE\u4E0A\u7684\u5730\u70B9\u81EA\u52A8\u5BFB\u8DEF\u3002\u9EC4\u8272\u4E3A\u76EE\u6807\uFF0C\u84DD\u8272\u4E3A\u672C\u89D2\u8272\u8F66\u8F86\u3002\u5207\u6362\u89D2\u8272\u5404\u81EA\u5B58\u6863\u3002"].join(`

`),[["\u677E\u5317\u7535\u53F0 \xB7 "+Rn(y).title,yr],["\u751F\u6D3B\u7C3F \xB7 \u56DE\u5BB6\u3001\u5DE5\u4F5C\u4E0E\u751F\u610F",yt("#living").onclick],["\u591C\u8BDD \xB7 \u6700\u540E\u4E00\u76D8\u78C1\u5E26\u3000"+Ye(y).length+"/5",Rh],...!y.inside&&Fn()?[["\u9001\u4EF6\u5E26\u8DEF \xB7 "+Fn().name,()=>_n(Fn().approach)]]:[],...!y.inside&&y.job!==null?[["\u59D4\u6258\u5E26\u8DEF \xB7 "+gt[os(y)].name,()=>vr(os(y))]]:[],...!y.inside&&dn(y)?[["\u4E3B\u7EBF\u5E26\u8DEF \xB7 "+gt[dn(y)[0]].name,()=>vr(dn(y)[0])]]:[],...y.memories.length?[["\u7FFB\u770B\u677E\u5317\u5370\u8BB0",()=>{Le("\u677E\u5317\u5370\u8BB0",y.memories.map(t=>{let e=Ot[t];return"\u3010"+e.stamp+"\u3011 "+e.name+" \xB7 "+e.address+`
`+e.line}).join(`

`),[]),hn.scrollTop=0}]]:[],["\u91CD\u65B0\u5F00\u59CB\u672C\u89D2\u8272",()=>Le("\u91CD\u5F00\u8FD9\u4E2A\u96EA\u591C\uFF1F","\u672C\u89D2\u8272\u7684\u4EFB\u52A1\u4E0E\u91D1\u989D\u5C06\u91CD\u7F6E\u3002",[["\u786E\u8BA4\u91CD\u5F00",()=>fm(ae,!0)]])]])};yt("#car").onclick=()=>{if(y.inside)return mm();if(!Bs(y))return Xt(y.drive?"\u8F66\u65C1\u6CA1\u6709\u7A7A\u4F4D\uFF0C\u5F80\u8DEF\u8FB9\u632A\u4E00\u70B9\u518D\u4E0B\u8F66\u3002":"\u8BF7\u9760\u8FD1"+$a()+"\u518D\u4E0A\u8F66\u3002\u84DD\u70B9\u6807\u7740\u505C\u8F66\u7684\u4F4D\u7F6E\u3002");Xe=[],Ct=null,sn(y)&&!ue&&!On&&(jn=Math.atan2(y.x-_e(y).x,y.z-_e(y).z)),y.drive&&ae===2&&!y.block.car&&(y.rep--,Xt("\u79C1\u81EA\u5F00\u8D70\u522B\u4EBA\u7684\u8F66\uFF0C\u8857\u574A\u597D\u611F\u4E0B\u964D\u3002")),Ie(),nn=!0};function Ph(){Eo=[0,0],yt("#pad i").style.transform=""}var Io=yt("#pad");function vm(n){let t=Io.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.hypot(e,i);Eo=s<5?[0,0]:[e/s,i/s],yt("#pad i").style.transform="translate("+Eo[0]*29+"px,"+Eo[1]*29+"px)"}Io.onpointerdown=n=>{Io.setPointerCapture(n.pointerId),vm(n)};Io.onpointermove=n=>{Io.hasPointerCapture(n.pointerId)&&vm(n)};Io.onlostpointercapture=Ph;window.onkeydown=n=>{if(ae<0||hn.open)return;let t=n.key.toLowerCase();Is.add(t),n.repeat||{g:yt("#living").onclick,b:Rh,h:dm,p:_r,l:yt("#tail").onclick,t:yr,r:yt("#enter").onclick,q:y.inside?xm:Sh,c:um,e:_m,m:Ah,f:yt("#car").onclick,j:yt("#book").onclick}[t]?.()};window.onkeyup=n=>Is.delete(n.key.toLowerCase());window.onblur=()=>{Is.clear(),Ph(),Ie()};window.onpagehide=Ie;document.addEventListener("visibilitychange",()=>{document.hidden&&mc(!1)});var vh=(n,t)=>+(Is.has(n)||Is.has(t));function Ja(n,t,e,i=!1){B.font=ym(),B.textAlign="center";let s=B.measureText(e).width+14;B.fillStyle=i?"#ffca61":"#132532d9",B.beginPath(),B.roundRect(n-s/2,t-18,s,24,5),B.fill(),B.fillStyle=i?"#322111":"#fce7ba",B.fillText(e,n,t-2)}var Ao=matchMedia("(prefers-reduced-motion: reduce)"),ym=()=>ue&&(innerWidth<440||innerHeight<480)?"bold 11px sans-serif":"bold 12px sans-serif";function Th(){let n=innerWidth,t=innerHeight,e=Math.min((n-16)/157,(t-132)/234),i=Math.min((n-16)/157,Math.max(e,Math.min(3.1,n/240))),s=t*.5+(t>500?8:10);return{X:r=>n/2+r*i,Y:r=>s+(r-36)*e,k:e,sx:i}}function sM(n,t){B.font=ym();let e=new Map;for(let[i,s]of gt.entries()){let r=Math.round(s.z/10);e.has(r)||e.set(r,[]);let o=n(s.x),a=t(s.z);e.get(r).push({i,x:o,y:a,w:B.measureText(s.name).width+14,b:rs(a+(s.z===89||s.z<0?-1:1)*Math.min(18,innerHeight*.029),70,innerHeight-20)})}for(let i of e.values()){i.sort((r,o)=>r.x-o.x);let s=3;for(let r of i)r.a=Math.max(r.x,s+r.w/2),s=r.a+r.w/2+3;s=innerWidth-3;for(let r of i.reverse())r.a=Math.min(r.a,s-r.w/2),s=r.a-r.w/2-3}return[...e.values()].flat()}function vr(n){if(!(ae<0||n==null)){if(n>=14)return ts().go(n);_n(gt[n])}}function _n(n){if(!(!n||y.inside)){if(y.heat)return Xt("\u8FFD\u6355\u4E2D\uFF0C\u8BF7\u624B\u52A8\u79FB\u52A8\u3002");Ue(y)&&(y.duty.follow=!1),n.nightId||(y.night.focus=null),n.gate?y.block.race.next||(jn=Math.PI):delete y.block.race,Ct=n,Xe=Os(y,Ct),nn=!0,Xe.length&&(yt("#enter").hidden=!0,yt("article").textContent=Ct.name+" \xB7 \u884C\u8FDB\u4E2D"),Xt("\u524D\u5F80"+Ct.name+" \xB7 \u79FB\u52A8\u53EF\u53D6\u6D88")}}yt("article").onclick=()=>{if(Ue(y)||Mm())return _r();if(y.block.race)return _n({...Wn[y.block.race.next],gate:!0});if(gr())return Co().go(gr());if(sn(y))return Po().survey();_n(Ih())};xi.onclick=n=>{if(ae===0&&!ue&&sn(y)&&!Ue(y)){let o=wh.find(a=>Math.abs(a.x-n.clientX)<a.w&&Math.abs(a.y-n.clientY)<20);if(o){qe(),he(o.pt,y)<3.25?Po().visit(o.pt.slot):_n(o.pt);return}}if(!ue||ae<0||y.inside)return;let t=n.clientX,e=n.clientY;if(Mn(y)){let{X:o,Y:a}=Th(),c=kn.find(l=>{let u=gt[An(y,l.id)];return yn(y,l.id)!=null&&l.id!==gr()?!1:Math.hypot(t-(o(u.x)-8),e-a(u.z))<8});if(c)return Co().visit(c.id)}if(y.meeting){let o=ss(y),{X:a,Y:c}=Th();if(Math.hypot(t-a(o.x),e-c(o.z))<12)return _n({...o,name:Se(o),frontX:o.x,person:!0})}let i=xr.find(o=>Math.abs(o.a-t)<o.w/2+1&&Math.abs(o.b-e)<=13);if(i)return vr(i.i);let s=xr.map(o=>({i:o.i,d:Math.hypot(o.x-t,o.y-e)})).sort((o,a)=>o.d-a.d)[0],r=Lf.find(o=>Math.hypot(o.mx-t,o.my-e)<9);if(r)return _n(r.approach);s?.d<30&&vr(s.i)};function Mm(){return ei(y)&&y.drive&&!Ct&&!y.heat&&["scene","lost"].includes(y.duty.phase)&&$e(_e(y),y)<8.5}function rM(){let n=innerWidth,t=innerHeight,e=Ao.matches?0:performance.now()/1e3,{X:i,Y:s,k:r,sx:o}=Th(),a=Er(y)>.45;B.fillStyle=a?"#5e8194":"#233542",B.fillRect(0,0,n,t);for(let h of[-80,-40,0,40,80])for(let f of[-80,-40,0,40,80,120])B.fillStyle=a?"#849eac":"#49606c",B.fillRect(i(h-7),0,14*o,t),B.fillRect(0,s(f-7),n,14*r);for(let h=-60;h<=60;h+=40)for(let f=-60;f<=100;f+=40){B.fillStyle="#162832",B.fillRect(i(h-10),s(f-10),o*20,r*20);for(let d of[-1,1])for(let x of[-1,1])B.fillStyle="#997867",B.fillRect(i(h+5*d-4),s(f+x*5-4),o*8,r*8),B.fillStyle="#d0d6d6",B.fillRect(i(h+5*d-4),s(f+x*5-4),o*8,r*6)}B.save(),B.strokeStyle="#f3f2d950",B.lineWidth=1,B.setLineDash([5,5]);for(let h of[-40,0,40])B.beginPath(),B.moveTo(0,s(h)),B.lineTo(n,s(h)),B.moveTo(i(h),0),B.lineTo(i(h),t),B.stroke();B.restore();let c=B.createLinearGradient(0,s(127),0,s(179));c.addColorStop(0,a?"#7dcbdc":"#286795"),c.addColorStop(1,"#122e49"),B.fillStyle=c,B.fillRect(0,s(127),n,t),B.fillStyle="#aedce9",B.fillRect(0,s(127),n,2),B.fillStyle="#d9f8ff90",B.font="bold 12px serif",B.textAlign="center",B.fillText("\u677E\u3000\u82B1\u3000\u6C5F",i(30),s(147));for(let h=0;h<52;h++)B.fillRect(i(h*37%156-78),s(130+h*19%41),10+h%13,.7);B.strokeStyle="#c7e8fa",B.lineWidth=1.4,B.beginPath(),B.ellipse(i(-14),s(140),20*o,10*r,0,0,2*Math.PI),B.stroke();for(let[h,f]of Wn.entries()){let d=y.block.race?.next===h;h===6&&!d||(B.fillStyle=d?"#ffe543":"#fc8b72",B.beginPath(),B.arc(i(f.x),s(f.z),d?7:2.7,0,Math.PI*2),B.fill())}if(Xe.length){B.save(),B.strokeStyle="#15212a",B.lineWidth=7,B.lineJoin="round",B.beginPath(),B.moveTo(i(y.x),s(y.z));for(let h of Xe)B.lineTo(i(h.x),s(h.z));B.stroke(),B.strokeStyle="#ffb440",B.lineWidth=4,B.stroke(),B.setLineDash([4,12]),B.lineDashOffset=-e*32,B.strokeStyle="#fff7ce",B.lineWidth=2,B.stroke(),B.restore()}Lf=[];for(let h of Ot){let f=i(h.approach.x),d=s(h.approach.z);Lf.push({mx:i(h.x),my:s(h.z-h.face*3.9),approach:h.approach}),B.fillStyle=h.approach===Ct||h===Fn()?"#ffd267":fn(y,h).open?y.visited.includes(h.key)?"#8de0bd":"#f1dec0":"#543e44",B.fillRect(f-2.4,d-2.4,4.8,4.8)}if(ae>=0){for(let h of y.people)h.hidden||(B.fillStyle=h.hurtUntil>y.minutes?"#ff8063":"#8de8bf",B.beginPath(),B.arc(i(h.x),s(h.z),2.14,0,Math.PI*2),B.fill());for(let h of y.traffic){B.fillStyle=h.braking?"#e56940":"#9eabbd";let f=h.horizontal?8:4,d=h.horizontal?4:8;B.fillRect(i(h.x)-f/2,s(h.z)-d/2,f,d)}}xr.length||(xr=sM(i,s));let l=Ue(y),u=y.block.race||l?null:Ct?.dispatch||Ct?.field||sn(y)&&!Ct?_e(y):Ct?.life!=null?gt[Ct.life]:Ct??Ih();for(let{i:h,x:f,y:d,a:x,b:g}of xr){let p=gt[h]===u;B.strokeStyle=p?"#ffbb4d":"#d3edfbad",B.lineWidth=1.5,B.beginPath(),B.moveTo(f,d),B.lineTo(x,g),B.stroke(),B.beginPath(),B.arc(f,d,p?5:3.5,0,2*Math.PI),B.fillStyle=p?"#ffd57c":"#fff",B.fill(),p&&(B.beginPath(),B.arc(f,d,9+3*Math.sin(e*4),0,2*Math.PI),B.stroke())}for(let{i:h,a:f,b:d}of xr)Ja(f,d+6,gt[h].name,gt[h]===u||Ot[u?.key]?.id===h);if(u?.key!=null&&(B.strokeStyle="#ffab3a",B.lineWidth=3,B.beginPath(),B.arc(i(u.x),s(u.z),8,0,2*Math.PI),B.stroke()),l&&y.drive){let h=y.duty.fugitive;B.save(),B.translate(i(y.x),s(y.z)),B.beginPath(),B.arc(0,0,r*ko,0,Math.PI*2),B.fillStyle="#71bfff20",B.fill(),B.setLineDash([4,3]),B.strokeStyle=$e(y,h)<=ko?"#61f6bc":"#acdfff",B.stroke(),B.setLineDash([]),B.rotate(-Math.atan2(h.x-y.x,h.z-y.z)),B.fillStyle="#fff",B.beginPath(),B.moveTo(-4,10),B.lineTo(4,10),B.lineTo(0,16),B.fill(),B.restore()}if(B.fillStyle="#59cbfc",B.fillRect(i(y.car.x)-6,s(y.car.z)-6,12,12),B.fillStyle="#fff",B.strokeStyle=l&&y.drive?y.duty.signal&&e%.6>.3?"#ff5757":"#278dff":"#ff802e",B.lineWidth=3,B.beginPath(),B.arc(i(y.x),s(y.z),6,0,Math.PI*2),B.fill(),B.stroke(),ei(y)){let h=_e(y);if(B.strokeStyle="#ffe8ae",B.lineWidth=2,B.beginPath(),l||B.arc(i(h.x),s(h.z),9,0,Math.PI*2),B.stroke(),!l&&y.duty.phase!=="call")for(let d of ti(y))B.fillStyle=y.duty.seen.includes(d.slot)?"#91e6dc":"#ffb84b",B.fillRect(i(d.x)-2.2,s(d.z)-2.2,4.4,4.4);let f=y.duty.fugitive;f&&(B.save(),B.translate(i(f.x),s(f.z)),B.rotate(-f.angle),B.fillStyle="#fe602e",B.fillRect(-4,-7,8,14),B.strokeStyle="#ff744d",B.beginPath(),B.arc(0,0,11+Math.sin(e*5)*2,0,Math.PI*2),B.stroke(),B.restore())}if(!l&&ae>=0&&Mn(y))for(let h of kn){let f=gt[An(y,h.id)];!f||yn(y,h.id)!=null&&h.id!==gr()||(B.save(),B.translate(i(f.x)-8,s(f.z)),B.fillStyle=Vn(y,h.id)?"#ffbf57":"#f05a39",B.strokeStyle="#fbd692",B.lineWidth=1,B.beginPath(),B.roundRect(-4,-5,8,10,3),B.fill(),B.stroke(),B.fillRect(-1,5,2,4),B.restore())}y.patrol&&(B.fillStyle=e%1>.5?"#67baff":"#ff4642",B.strokeStyle=B.fillStyle,B.beginPath(),B.arc(i(y.patrol.x),s(y.patrol.z),10+3*Math.sin(e*4),0,Math.PI*2),B.stroke(),B.fillRect(i(y.patrol.x)-5,s(y.patrol.z)-5,10,10))}function Df(){if(B.clearRect(0,0,innerWidth,innerHeight),ue&&y.inside&&ae>=0?Gd(B,y):ue?rM():We.draw(y,ae<0,Ao.matches?0:ae<0?performance.now()/1e3:y.time,Kn,mi,Di,hm),ae<0)return;let n=yt("#duty");n.hidden=ae!==0;let t=Ue(y)&&!y.heat;if(yt("#tail").hidden=!t||!y.drive,ae===0){let _=y.duty,C=_.closed?"\u5DF2\u7ED3 \xB7 \u5207\u6362\u6848\u4EF6":_.phase==="call"?"\u8B66\u60C5 \xB7 "+Me(y).title:_.phase==="lost"?"\u8DDF\u4E22 \xB7 \u56DE\u67E5\u7EBF\u7D22":_.phase==="act"?"\u6848\u53D1 \xB7 \u6CE8\u610F\u73B0\u573A":t?"\u8FFD\u7F09 \xB7 "+Me(y).car:"\u52D8\u67E5 \xB7 "+Me(y).title;n.textContent!==C&&(n.textContent=C),n.classList.toggle("urgent",t||_.phase==="act"),yt("#tail").textContent=_.follow?"\u53D6\u6D88\u8DDF\u8F66":"\u8DDF\u8F66"}let e=yt("#radio"),i=y.time-y.hit;if(i>=0&&i<.55&&!Ao.matches){let _=B.createRadialGradient(innerWidth/2,innerHeight/2,innerWidth*.12,innerWidth/2,innerHeight/2,Math.hypot(innerWidth,innerHeight)*.55);_.addColorStop(0,"transparent"),_.addColorStop(1,"rgba(255,63,16,"+(.65-i)+")"),B.fillStyle=_,B.fillRect(0,0,innerWidth,innerHeight)}e.classList.toggle("alert",!!y.heat),yt("#vitals").textContent=Gn(y)+" \xB7 "+Oh(y)+"\u3000\u5065\u5EB7 "+y.hp+"\u3000\u8F66\u51B5 "+y.condition,yt("#vitals").classList.toggle("low",y.hp<70||y.condition<70);let r=y.patrol?(y.patrol.arrival>y.time?"\u51FA\u8B66\u4E2D \xB7 "+Math.ceil(y.patrol.arrival-y.time)+" \u79D2":y.patrol.lost>0?"\u641C\u5BFB\u5269 "+Math.ceil(Kh(y)-y.patrol.lost)+" \u79D2":"\u8FFD\u6355 \xB7 "+Math.round(he(y.patrol,y))+" \u7C73")+"\u3000\u5904\u7406 \u2197":(y.meeting?"\u8857\u5934 !\u3000":"")+"\u7535\u53F0 \xB7 "+Rn(y).title+" \u2197";yt("#dispatch").textContent!==r&&(yt("#dispatch").textContent=r);let o=gr(),a=yt("#night");a.hidden=!Mn(y),a.classList.toggle("current",!!o);let c=sn(y)&&!t&&!Ct&&!o;wh=[];let l=y.block.race?Wn[y.block.race.next]:t?{...y.duty.fugitive,name:Me(y).car}:c?_e(y):Ih();if(!ue&&!y.inside){if(y.patrol){let[C,S,R]=We.project(y.patrol,2.7);R>0&&R<1&&S>105&&S<innerHeight-90&&Ja(C,S,y.patrol.lost?"\u641C\u5BFB\u4E2D":y.patrol.cruiser?"\u8B66\u8F66":"\u5DE1\u8B66")}if(ae===0&&!y.duty.closed&&y.duty.phase!=="call"&&!t&&he(y,_e(y))<20)for(let C of ti(y)){let[S,R,U]=We.project(C,C.slot<3?.7:2.42),T=C.slot<3?16:44,[A,b]=We.project(y,y.drive?1.6:1.9),D=Math.abs(S-A)<45&&Math.abs(R-b)<54?b-48:R;U>0&&U<1&&S>T&&S<innerWidth-T&&D>98&&D<innerHeight-95&&!(S<250&&D<200)&&(wh.push({x:S,y:D,pt:C,w:T}),Ja(S,D,C.slot<3?String(C.slot+1):C.name,!y.duty.seen.includes(C.slot)))}let _=t?l:Ct||l;for(let C of _&&!gt.includes(_)?[_,...gt]:gt){if(c||t&&C!==_)continue;let S=C===_;if(he(C,y)<2||!S&&he(C,y)>16)continue;let[R,U,T]=We.project(C,1.15);if(T>0&&T<=1&&R>18&&R<innerWidth-18&&U>100&&U<innerHeight-70){B.save(),B.translate(R,U),B.rotate(Math.PI/4),B.lineWidth=2,B.strokeStyle="#1d2536",B.fillStyle=S?"#ffbc47":"#fff3c5";let b=S?14:8;B.fillRect(-b/2,-b/2,b,b),B.strokeRect(-b/2,-b/2,b,b),B.restore(),mi&&Ja(R,U-16,C.name,S)}else{if(!S)continue;let b=C.x-y.x,D=C.z-y.z,w=Math.atan2(b,D)-Kn,P=Math.sin(w),F=Math.cos(w),O=1/Math.max(Math.abs(P)/(innerWidth*.5-28),Math.abs(F)/Math.max(32,innerHeight*.5-136));B.save(),B.translate(innerWidth*.5+O*P,innerHeight*.5+O*F),B.rotate(-w),B.fillStyle="#ffbe45",B.strokeStyle="#443126",B.lineWidth=2,B.beginPath(),B.moveTo(0,13),B.lineTo(-9,-8),B.lineTo(0,-4),B.lineTo(9,-8),B.closePath(),B.stroke(),B.fill(),B.restore()}}}let u=y.inside,h=u?Ot[u.key]:_i(y),f=Bo(y);if(y.meeting&&!y.heat){let _=ss(y),{X:C,Y:S}=Th(),[R,U,T]=ue?[C(_.x),S(_.z),.5]:We.project(_,2.7);T>0&&T<1&&U>80&&(ue||he(y,_)<26)&&(B.fillStyle="#fcce6a",B.beginPath(),B.arc(R,U,ue?7:10,0,Math.PI*2),B.fill(),B.fillStyle="#341e09",B.font="bold 13px sans-serif",B.textAlign="center",B.fillText("!",R,U+4))}let d=nu[ae]+"\u3000\xA5"+y.cash+"\u3000\u4EBA\u7F18 "+y.rep+(y.heat?"\u3000"+"\u2605".repeat(y.heat):"");yt("b").textContent!==d&&(yt("b").textContent=d);let x=yt("#talk"),g=yt("#enter");if(x.hidden=!f||y.heat>0&&!(f.hurtUntil>y.minutes),f&&(x.textContent=(f.hurtUntil>y.minutes?"\u65BD\u6551 \xB7 ":ss(y)===f?"\u6C42\u52A9 \xB7 ":"\u4EA4\u8C08 \xB7 ")+Se(f),!ue&&!x.hidden)){let[_,C,S]=We.project(f,2.29);S>0&&S<1&&_>32&&_<innerWidth-32&&C>135&&C<innerHeight-111&&Ja(_,C,Se(f))}if(u){let _=Mi[u.key],C=(!Oe(y)||u.guest!=null)&&zr(u,_.host),S=zr(u,_.focus);g.hidden=!S,g.textContent=h.task;let R=u.guest!=null?Se({id:u.guest}):h.host,U=C?"\u4EA4\u8C08 \xB7 "+R:S?h.task:Oe(y)?"\u6211\u7684\u5BB6 \xB7 G \u751F\u6D3B\u7C3F":"\u6CBF\u5730\u6BEF\u8D70\u8FD1"+R;yt("article").textContent=h.name+"\u3000"+U,yt("#act").textContent=Oe(y)&&u.guest==null?"\u5BB6\u91CC":C?"\u4EA4\u8C08":S?"\u67E5\u770B":"\u4E92\u52A8",yt("#car").textContent="\u51FA\u95E8";return}g.hidden=!!y.heat||!h||Xe.length>0,h&&(g.textContent=(fn(y,h).open?"\u8FDB\u5C4B \xB7 ":"\u6253\u70CA \xB7 ")+h.name);let p=c?"\u73B0\u573A \xB7 "+Me(y).title:Ct&&Ct!==l?"\u8857\u533A\u5BFB\u8DEF":y.bulletin.taken?"\u7535\u53F0 "+(y.bulletin.step+1)+"/3":Fn()?"\u634E\u5E26"+is({id:y.delivery})[2]:y.job!==null?ni[y.job][2]:dn(y)?.[1]||"\u81EA\u7531\u6D3B\u52A8",m=Ct||l,v="<strong>"+(o&&(!Ct||Ct.nightId)?"\u591C\u8BDD \xB7 "+(o==="show"?"\u8FD4\u573A":vi[o].name):p)+"</strong>\u3000"+(m?m.name+" \xB7 "+Math.round(he(m,y))+" \u7C73 \xB7 "+(Xe.length?"\u884C\u8FDB\u4E2D":"\u5E26\u8DEF \u2197"):"\u8857\u574A\u59D4\u6258\u5168\u90E8\u5B8C\u6210");yt("article").innerHTML!==v&&(yt("article").innerHTML=v);let M=Fr(y);if(yt("#act").classList.toggle("near",M>=0),yt("#act").textContent=y.heat?f?.hurtUntil>y.minutes?"\u65BD\u6551":"\u5904\u7406\u8FFD\u6355":M===-1?"\u4E92\u52A8":gt[M].name,yt("#car").textContent=y.drive?"\u4E0B\u8F66":ae===0&&!y.block.car?"\u4E0A\u8B66\u8F66":"\u4E0A\u8F66",t){let _=y.duty,C=Math.ceil($e(y,_.fugitive)),S=_.gap>0?"\u5931\u8054 "+Math.ceil(3.6-_.gap)+" \u79D2":y.drive?_.signal?C>ko?"\u9760\u8FD1\u81F3 13 \u7C73":"\u903C\u505C "+Math.floor(_.lock/Yh*100)+"%":"\u8BF7\u9E23\u7B1B":"\u4E0A\u8B66\u8F66";yt("article").textContent="\u8FFD\u7F09 "+C+" \u7C73 \xB7 "+S+" \xB7 "+Math.ceil(38-_.elapsed)+" \u79D2",y.drive&&(yt("#act").textContent=_.signal?"\u5173\u8B66\u7B1B":"\u9E23\u7B1B"),x.hidden=g.hidden=!0}else ei(y)&&y.duty.phase==="act"?yt("article").textContent=Me(y).act:Mm()?yt("article").textContent="\u73B0\u573A \xB7 "+Me(y).title+"\u3000\u4E0B\u8F66\u52D8\u67E5 \u2197":c&&(yt("article").textContent="\u73B0\u573A \xB7 "+Me(y).title+"\u3000\u7269\u8BC1 "+y.duty.seen.filter(_=>_<3).length+"/3\u3000\u8FFD\u95EE "+y.duty.asked.length+"/2");if(o&&Hn(y,o)&&!Ct&&(yt("article").textContent="\u591C\u8BDD \xB7 "+(o==="show"?"\u6587\u5316\u5BAB\u8FD4\u573A":vi[o].name)+"\u3000\u7EE7\u7EED \u2197"),y.block.race){let _=y.block.race;yt("article").textContent="\u6ED1\u51B0 \xB7 \u7B2C "+(_.next+1)+"/7 \u65D7\u3000"+_.time.toFixed(1)+" \u79D2 \xB7 \u5E26\u8DEF \u2197"}y.contact&&!Xe.length&&y.time-Eh>2&&(Eh=y.time,Xt(y.drive?"\u5239\u8F66 \xB7 "+y.contact:"\u524D\u9762\u6709"+y.contact+"\uFF0C\u7ED5\u4E00\u4E0B"))}var Eh=-10,yh=0;function bm(n){if(requestAnimationFrame(bm),mc(ae===0&&!document.hidden&&!hn.open&&!!y.duty?.signal),hn.open&&nn&&!document.hidden&&(Df(),nn=!1),hn.open||document.hidden){yh=n;return}if(!nn&&(ae<0&&(ue||Ao.matches||We.software)||n-yh<(ue?20:We.software?240:ae<0?50:32)))return;let t=Math.min(Ct?.56:.26,(n-yh)/1e3);if(yh=n,ae>=0){let e=Eo[0]+vh("d","arrowright")-vh("a","arrowleft"),i=Eo[1]+vh("s","arrowdown")-vh("w","arrowup");if((e||i)&&(jn=null,Ue(y)&&(y.duty.follow=!1)),!ue&&jn!==null){Mh&&(Di+=(1.23-Di)*(Ao.matches?1:1-Math.exp(-6*t)));let o=jn-Kn;Kn+=Math.atan2(Math.sin(o),Math.cos(o))*(Ao.matches?1:1-Math.exp(-6*t))}let s=ue?1:Math.cos(Kn),r=ue?0:Math.sin(Kn);for(y.inside&&Vd(y,e,i,t);!y.inside&&t>1e-8;){let o=Math.min(.025,t);(e||i)&&(Xe=[],Ct=null);let a=y.block.race?.next,c=y.duty?.phase,l=Ue(y)&&y.drive&&y.duty.follow?Id(y,o):Ct?ru(y,Xe,Ct,o):Ur(y,s*e+r*i,s*i-r*e,o);if(y.duty&&c!==y.duty.phase){let u=y.duty;if(u.phase==="act"&&(Ct?.dispatch&&y.drive&&(Xe=[],Ct=null),!ue&&!On&&(jn=Math.atan2(y.x-_e(y).x,y.z-_e(y).z)),Xt(Me(y).act)),u.phase==="chase"&&(y.duty.nextRoute=0,!ue&&!On&&y.drive&&(mi=!0),yt("#camera").textContent=mi?"\u8857\u666F":"\u4FEF\u89C6",Xt(y.drive?"\u70B9\u8DDF\u8F66\u6216\u624B\u52A8\u8FFD\u8E2A\uFF0C13 \u7C73\u5185\u9E23\u7B1B":"\u4E0A\u8B66\u8F66\u8FFD\u8E2A\uFF0C\u8DDF\u4E22\u540E\u53EF\u95EE\u8BC1\u4EBA")),u.phase==="lost"&&(mi=!1,yt("#camera").textContent="\u4FEF\u89C6",Xt("\u76EE\u6807\u6D88\u5931 \xB7 \u70B9\u6848\u5377\u56DE\u73B0\u573A\u8BE2\u95EE\u8BC1\u4EBA")),u.phase==="scene"&&c==="chase"){qe(),mi=!1,yt("#camera").textContent="\u4FEF\u89C6",Ie(),Le("\u6D89\u6848\u8F66\u5DF2\u505C \xB7 "+Me(y).car,Me(y).driver+`

\u53F8\u673A\u7B14\u5F55\u5DF2\u5F52\u6863\u3002`,[["\u8FD4\u56DE\u73B0\u573A\u52D8\u67E5",()=>_n({..._e(y),field:!0})],["\u67E5\u770B\u6848\u5377",_r]]);break}u.phase==="scene"&&c==="act"&&Xt((y.drive?"\u4E0B\u8F66\u540E":"")+"\u70B9\u300C\u52D8\u67E5\u300D\u67E5\u770B\u73B0\u573A"),Ie()}if(l&&(Eh=y.time+1,Ie(),Xt(l),Xe=[]),Ct?.gate&&a!==y.block.race?.next){if(qe(),y.block.race){let u=Wn[y.block.race.next];jn=Math.atan2(y.x-u.x,y.z-u.z),Mh=!1,Xt("")}Ie();break}if(Ct?.life!=null&&Fe(y,Ct.life)&&he(y,Ct)<(y.drive?3.65:2.27)){let{life:u,enterHome:h}=Ct;qe(),Xt(""),Kn=gt[u].z===89?Math.PI:0,u===21&&(Kn=Math.PI),h&&_i(y)?.id===u?Ro():ts().visit(u),Ie();break}if(Ct?.river&&he(y,Ct)<2){qe(),y.block.arrival=y.time,Kn=Math.PI,mi=!1,Di=1,yt("#camera").textContent="\u4FEF\u89C6",Xt("\u677E\u82B1\u6C5F \xB7 \u5217\u8F66\u6B63\u6CBF\u6C5F\u6865\u9A76\u6765");break}if(Ct?.nightId&&Hn(y,Ct.nightId)){let u=Ct.nightId;qe(),Xt(""),Co().visit(u),Ie();break}if(Ct?.person&&y.meeting?.person!==Ct.id&&(qe(),Xt("\u8857\u574A\u5DF2\u7ECF\u79BB\u5F00\u4E86\u3002")),Ct?.person&&he(Ct,y)<(y.drive?4.5:2.95)&&(Xe=[]),Ct?.field&&he(y,Ct)<(y.drive?6.45:3.25)&&(!ue&&!On&&(jn=Math.atan2(y.x-Ct.x,y.z-Ct.z)),Xe=[],Ct=null,Xt(y.drive?"\u4E0B\u8F66\u540E\u70B9\u300C\u52D8\u67E5\u300D\u67E5\u770B\u73B0\u573A":"\u70B9\u300C\u52D8\u67E5\u300D\u67E5\u770B\u73B0\u573A")),Ct?.slot!=null&&!y.drive&&$e(y,Ct)<2.24){let u=Ct.slot;qe(),Po().visit(u),Ie();break}if(Ct&&!Xe.length){if(!l&&he(Ct,y)<4.9){if(Xt("\u5DF2\u5230\u8FBE"+Ct.name+(Ct.name===$a()?"\uFF0C\u6309\u4E0A\u8F66":y.drive?"\uFF0C\u53EF\u4E92\u52A8\u6216\u4E0B\u8F66":"\uFF0C\u53EF\u4EE5\u4E92\u52A8\u4E86")),!ue&&!On&&!mi&&!Ct.person&&Ct.name!==$a()){let u=Ct.key!=null?Ot[Ct.key].face===-1:Ct.z===9||Ct.z===-31,h=Ct.frontX??Ct.x;Mh=innerWidth<innerHeight&&Di===1,jn=(u?Math.PI:0)+Math.atan2((u?1:-1)*(h-y.x),3.7)}}else l||Xt("\u524D\u9762\u6CA1\u6709\u901A\u8DEF\uFF0C\u6362\u4E2A\u65B9\u5411\u518D\u8BD5\u3002");Ct=null}t-=o}n-am>1800&&(am=n,Ie())}Df(),nn=!1}requestAnimationFrame(bm);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
