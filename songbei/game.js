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
(()=>{var Et=[{x:14,z:-9,frontX:16,name:"\u5DE5\u4EBA\u6587\u5316\u5BAB",sign:"\u5DE5 \u4EBA \u6587 \u5316 \u5BAB"},{x:-15,z:-9,frontX:-16,name:"\u7EA2\u661F\u5F55\u50CF\u5385",sign:"\u7EA2 \u661F \u5F55 \u50CF \u5385"},{x:-26,z:9,frontX:-24,name:"\u5C0F\u5356\u90E8",sign:"\u53CB \u8C0A \u98DF \u6742 \u5E97"},{x:14,z:31,frontX:16,name:"\u4FEE\u8F66\u94FA",sign:"\u987A \u53D1 \u4FEE \u7406 \u90E8"},{x:26,z:-9,frontX:24,name:"\u6D3E\u51FA\u6240",sign:"\u677E \u5317 \u6D3E \u51FA \u6240"},{x:54,z:-9,frontX:60,name:"\u706B\u8F66\u7AD9",sign:"\u677E \u5317 \u7AD9"},{x:-14,z:31,frontX:-16,name:"\u804C\u5DE5\u533B\u9662",sign:"\u5E02 \u4E8C \u9662 \u95E8 \u8BCA"},{x:-14,z:-49,frontX:-20,name:"\u94F8\u9020\u8F66\u95F4",sign:"\u7B2C \u4E00 \u94F8 \u9020 \u5382"},{x:14,z:9,frontX:16,name:"\u997A\u5B50\u9986",sign:"\u8001 \u738B \u5BB6 \u997A \u5B50"},{x:-14,z:9,frontX:-16,name:"\u7535\u8BDD\u4EAD",sign:"\u516C \u7528 \u7535 \u8BDD"},{x:26,z:9,frontX:24,name:"\u62A5\u520A\u4EAD",sign:"\u665A \u62A5 \u96F6 \u552E"},{x:13,z:-31,frontX:16,name:"\u5BB6\u5C5E\u9662",sign:"\u4E00 \u5382 \u5BB6 \u5C5E \u9662"},{x:-54,z:-8,frontX:-56,name:"\u516C\u4EA4\u603B\u7AD9",sign:"\u4E00 \u8DEF \u7535 \u8F66"},{x:54,z:31,frontX:56,name:"\u8001\u6FA1\u5802",sign:"\u4EBA \u6C11 \u6D74 \u6C60"}],R0={"20,-20":[0,4,11,-1],"-20,-20":[-1,1,-1,-1],"-20,20":[-1,6,2,9],"20,20":[3,-1,8,10],"-60,-20":[-1,12,-1,-1],"60,20":[13,-1,-1,-1]},rf=[["\u5267\u573A","\u653E\u6620\u5458\u8001\u5468","\u68C0\u67E5\u653E\u6620\u673A","\u7A7A\u5EA7\u4E0A\u642D\u7740\u4E00\u6761\u56F4\u5DFE\uFF0C\u94F6\u5E55\u4E0A\u53C8\u4EAE\u8D77\u4E86\u9ED1\u767D\u7684\u677E\u5317\u3002","\u5E55\u5E03"],["\u5F71\u5385","\u5C0F\u5B5F","\u5012\u5E26\u8BD5\u64AD","\u5F55\u50CF\u5E26\u5494\u54D2\u4E00\u54CD\uFF0C\u96EA\u82B1\u91CC\u4F20\u6765\u6B66\u6253\u7247\u7684\u9523\u9F13\u3002","\u78C1\u5E26"],["\u5546\u5E97","\u5170\u59E8","\u6E05\u70B9\u6C7D\u6C34","\u67DC\u53F0\u5E95\u4E0B\u85CF\u7740\u4E00\u7BB1\u6A58\u5B50\u6C7D\u6C34\uFF0C\u74F6\u76D6\u4E0A\u90FD\u7ED3\u4E86\u971C\u3002","\u6C7D\u6C34"],["\u8F66\u95F4","\u5927\u52C7","\u8BD5\u8F6C\u7535\u673A","\u6362\u8FC7\u8F74\u627F\u7684\u7535\u673A\u8F6C\u8D77\u6765\uFF0C\u4E0D\u518D\u6709\u523A\u8033\u7684\u6742\u97F3\u3002","\u9F7F\u8F6E"],["\u503C\u73ED\u5BA4","\u9648\u6240\u957F","\u7FFB\u9605\u503C\u73ED\u7C3F","\u6700\u540E\u4E00\u680F\u8BB0\u7740\u4E00\u8F86\u501F\u51FA\u7684\u72EC\u8F6E\u8F66\u3002","\u8B66\u5FBD"],["\u5019\u8F66\u5BA4","\u68C0\u7968\u5458\u5C0F\u5218","\u6838\u5BF9\u65F6\u523B","\u5F00\u5F80\u5317\u8FB9\u7684\u5C0F\u6162\u8F66\u4ECA\u665A\u665A\u70B9\uFF0C\u5019\u8F66\u5BA4\u91CC\u6709\u4EBA\u6CE1\u4E0A\u4E86\u9762\u3002","\u8F66\u7968"],["\u8BCA\u5BA4","\u738B\u5927\u592B","\u6574\u7406\u836F\u7BB1","\u642A\u74F7\u7F38\u91CC\u8FD8\u6CE1\u7740\u6E29\u5EA6\u8BA1\uFF0C\u7A97\u53F0\u4E0A\u667E\u7740\u6D17\u597D\u7684\u7EB1\u5E03\u3002","\u836F\u7BB1"],["\u8F66\u95F4","\u9A6C\u5E08\u5085","\u7ED9\u673A\u5E8A\u9001\u7535","\u5382\u91CC\u7684\u7B2C\u4E00\u53F0\u673A\u5E8A\u662F\u5DE5\u4EBA\u4EEC\u7528\u722C\u7281\u62C9\u8FDB\u6765\u7684\u3002","\u94A2\u952D"],["\u996D\u9986","\u738B\u5927\u5A18","\u4E0B\u9505\u716E\u997A\u5B50","\u4E09\u5F00\u6C34\uFF0C\u997A\u5B50\u6D6E\u4E86\u4E0A\u6765\u3002\u5927\u5A18\u5728\u76D8\u8FB9\u591A\u6401\u4E86\u4E00\u74E3\u849C\u3002","\u6C34\u997A"],["\u7535\u8BDD\u5C40","\u8BDD\u52A1\u5458\u5C0F\u4E54","\u63A5\u901A\u957F\u9014","\u7535\u8BDD\u90A3\u5934\u4F20\u6765\u4E00\u53E5\uFF0C\u5988\uFF0C\u5E74\u4E09\u5341\u6211\u51C6\u80FD\u5230\u5BB6\u3002","\u542C\u7B52"],["\u4E66\u5E97","\u62A5\u7AE5\u4EAE\u4EAE","\u7FFB\u770B\u665A\u62A5","\u526F\u520A\u4E0A\u5370\u7740\u5382\u91CC\u7684\u5F81\u6587\uFF0C\u9898\u76EE\u53EB\u300A\u6211\u5BB6\u7A97\u5916\u7684\u70DF\u56F1\u300B\u3002","\u665A\u62A5"],["\u6C11\u5C45","\u5F20\u5927\u7237","\u6253\u5F00\u6536\u97F3\u673A","\u8BC4\u4E66\u521A\u8BB2\u5230\u7D27\u8981\u5904\uFF0C\u5C4B\u91CC\u5C4B\u5916\u7684\u4EBA\u90FD\u5B89\u9759\u4E0B\u6765\u3002","\u6696\u58F6"],["\u5019\u8F66\u5BA4","\u8C03\u5EA6\u5458\u80E1\u59D0","\u62E8\u52A8\u53D1\u8F66\u724C","\u4E00\u5F20\u6708\u7968\uFF0C\u80FD\u5750\u4E00\u6574\u6708\u4ECE\u5BB6\u5C5E\u9662\u5230\u5382\u5B50\u7684\u65E9\u73ED\u8F66\u3002","\u6708\u7968"],["\u6D74\u6C60","\u6413\u6FA1\u5E08\u5085","\u62E7\u5F00\u70ED\u6C34","\u6C60\u5B50\u8FB9\u4E0A\u70ED\u6C14\u817E\u817E\uFF0C\u6728\u724C\u4E0A\u523B\u7740\u4E00\u4E2A\u892A\u4E86\u8272\u7684\u53F7\u7801\u3002","\u624B\u724C"]],of=[["\u6C11\u5C45","\u5BB6\u5C5E\u697C","\u5B59\u5976\u5976","\u6253\u5F00\u6536\u97F3\u673A","\u7A97\u53F0\u4E0A\u6401\u7740\u521A\u51BB\u597D\u7684\u68A8\uFF0C\u7089\u53F0\u4E0A\u6E29\u7740\u4E00\u9505\u9178\u83DC\u3002","\u51BB\u68A8"],["\u4E66\u5E97","\u65E7\u4E66\u793E","\u675C\u8001\u5E08","\u7FFB\u5F00\u65E7\u4E66","\u4E66\u9875\u91CC\u5939\u7740\u4E00\u5F20\u6BD5\u4E1A\u7167\uFF0C\u80CC\u9762\u5199\u7740\u5E38\u56DE\u677E\u5317\u770B\u770B\u3002","\u4E66\u7B7E"],["\u996D\u9986","\u9762\u9986","\u4E8E\u5E08\u5085","\u7AEF\u7897\u70ED\u9762","\u7897\u5E95\u5367\u7740\u4E2A\u8377\u5305\u86CB\uFF0C\u5E08\u5085\u8BF4\u4ECA\u5929\u7B97\u4ED6\u8BF7\u3002","\u9762\u7897"],["\u8F66\u95F4","\u949F\u8868\u4FEE\u7406","\u8001\u8D3A","\u7ED9\u5EA7\u949F\u4E0A\u5F26","\u6EF4\u7B54\u58F0\u91CD\u65B0\u54CD\u8D77\uFF0C\u5E97\u91CC\u7684\u949F\u53C8\u8D70\u5230\u4E86\u4E00\u8D77\u3002","\u53D1\u6761"],["\u5546\u5E97","\u4F9B\u9500\u793E","\u7530\u59D0","\u6574\u7406\u5E74\u8D27","\u67DC\u53F0\u4E0A\u6446\u7740\u6210\u6346\u7684\u7EA2\u7EB8\u548C\u521A\u62C6\u5C01\u7684\u5927\u767D\u5154\u7CD6\u3002","\u7CD6\u7EB8"],["\u5F71\u5385","\u5C0F\u653E\u6620\u5BA4","\u5C0F\u59DC","\u653E\u6620\u8001\u80F6\u7247","\u94F6\u5E55\u4E0A\u662F\u8001\u5382\u7B2C\u4E00\u6B21\u5F00\u7089\u7684\u5F71\u50CF\u3002","\u80F6\u7247"],["\u6C11\u5C45","\u804C\u5DE5\u5BBF\u820D","\u8BB8\u5E08\u5085","\u6536\u542C\u591C\u8BDD","\u5BBF\u820D\u5899\u4E0A\u8D34\u7740\u591C\u73ED\u8868\uFF0C\u6696\u6C14\u7247\u70D8\u7740\u68C9\u624B\u5957\u3002","\u624B\u5957"],["\u8BCA\u5BA4","\u536B\u751F\u6240","\u767D\u62A4\u58EB","\u76D8\u70B9\u7EB1\u5E03","\u5C0F\u836F\u7BB1\u91CC\u538B\u7740\u597D\u51E0\u5C01\u624B\u5199\u7684\u611F\u8C22\u4FE1\u3002","\u7EA2\u5341\u5B57"],["\u503C\u73ED\u5BA4","\u5C45\u59D4\u4F1A","\u6797\u4E3B\u4EFB","\u67E5\u770B\u901A\u77E5","\u5E74\u591C\u996D\u51D1\u684C\u7684\u540D\u5355\u4E0A\u53C8\u591A\u4E86\u4E24\u4E2A\u540D\u5B57\u3002","\u7EA2\u7EB8"],["\u7535\u8BDD\u5C40","\u90AE\u7535\u6240","\u674E\u5E08\u5085","\u5206\u62E3\u5BB6\u4E66","\u90AE\u6233\u4ECE\u5929\u5357\u6D77\u5317\u6765\uFF0C\u4FE1\u5C01\u4E0A\u8D34\u7684\u90FD\u662F\u4E00\u679A\u5C0F\u5C0F\u7684\u864E\u3002","\u90AE\u7968"],["\u5546\u5E97","\u526F\u98DF\u5E97","\u6885\u59D0","\u79F0\u534A\u65A4\u74DC\u5B50","\u94C1\u76AE\u6876\u521A\u63ED\u5F00\uFF0C\u7092\u74DC\u5B50\u7684\u9999\u5473\u5C31\u98D8\u5230\u4E86\u8857\u4E0A\u3002","\u79E4\u7823"]],I0=["\u5317\u5C97","\u5DE5\u519C","\u4E1C\u98CE","\u7EA2\u65D7","\u65B0\u5B89","\u5357\u5C97","\u5382\u524D","\u5EFA\u8BBE"],Xt=[];for(let n of[-60,-20,20,60])for(let t of[-60,-20,20,60]){let e=n===-20&&t===-60?7:n===60&&t===-20?5:-1;for(let i=0;i<(e>=0?1:4);i++){let s=e>=0?e:R0[[n,t]]?.[i]??-1,r=i<2?1:-1,o=Xt.length,a=e>=0?n:n+(i%2?4.18:-4.18),c=t+r*(e>=0?7.96:7.94),[l,u,h,f,d,g]=s<0?of[o%of.length]:[rf[s][0],Et[s].name,...rf[s].slice(1)],x=I0[(t+60)/20+(r>0?1:0)]+"\u8857 "+(Math.round(a)+70)+" \u53F7",p=s<0?x.slice(0,2)+u:u;Xt.push({key:o,bx:n,bz:t,id:s,face:r,x:a,z:c,big:e>=0,kind:l,name:p,host:h,task:f,line:d,stamp:g,address:x,approach:{x:Math.round(a),z:Math.round(c+r*3),frontX:a,name:p,key:o}})}}function ms(n){return n.drive||n.inside?null:Xt.find(t=>Math.abs(n.x-t.x)<(t.big?8:4.15)&&(n.z-t.z)*t.face>0&&(n.z-t.z)*t.face<5.61)}function ba(n,t,e){return n===20&&t===-20&&e===0?-1.126:-9.782}var nr={x:-73.67,z:-17.4,angle:0,w:1.31,l:4.78};var Dn=[{id:"song",name:"\u6CA1\u6709\u5531\u5B8C\u7684 B \u9762",icon:"tape",start:9,voice:"\u8BDD\u52A1\u5458\u5C0F\u4E54",pitch:"\u516C\u7528\u7535\u8BDD\u65E0\u4EBA\u63A5\u542C\uFF0C\u542C\u7B52\u91CC\u5374\u6709\u4E00\u67B6\u624B\u98CE\u7434\u3002",intro:`\u300C\u4F60\u542C\uFF0C\u66F2\u5B50\u5230\u8FD9\u513F\u5C31\u65AD\u4E86\u3002\u5341\u516B\u5E74\u524D\uFF0C\u4E94\u4E2A\u591C\u73ED\u5DE5\u4EBA\u628A\u6B4C\u5F55\u5728\u4E00\u76D8\u5E26\u5B50\u4E0A\uFF0C\u7EA6\u597D\u6563\u4F19\u90A3\u5929\u8C01\u4E5F\u4E0D\u8BB8\u54ED\u3002\u300D

\u5C0F\u4E54\u7FFB\u8FC7\u78C1\u5E26\u3002\u80CC\u9762\u53EA\u5199\u4E86\u56DB\u4E2A\u5B57\uFF0C\u7559\u7ED9\u540E\u6765\u3002`,paths:[["\u627E\u5C0F\u5B5F\u542C\u65E7\u58F0\u8F68",1,"\u5C0F\u5B5F\u628A\u5F55\u50CF\u673A\u642C\u5230\u7A97\u53E3\u3002\u96EA\u82B1\u5C4F\u91CC\uFF0C\u4E00\u4E2A\u59D1\u5A18\u7AD9\u5728\u53F0\u4FA7\u6BD4\u624B\u52BF\u3002\u6BCF\u6BD4\u4E00\u6B21\uFF0C\u624B\u98CE\u7434\u5C31\u54CD\u4E00\u58F0\u3002\u6700\u540E\u5979\u671D\u955C\u5934\u62DB\u4E86\u62DB\u624B\u3002"],["\u53BB\u5BB6\u5C5E\u9662\u627E\u5439\u7434\u7684\u4EBA",11,"\u5F20\u5927\u7237\u7684\u5C0F\u624B\u6307\u5DF2\u7ECF\u4F38\u4E0D\u76F4\u4E86\u3002\u4ED6\u7528\u52FA\u5B50\u6572\u7740\u642A\u74F7\u7F38\uFF0C\u505C\u5728\u6700\u540E\u4E00\u62CD\u3002\u300C\u8F6E\u5230\u4F60\u63A5\u4E86\u3002\u6211\u95FA\u5973\u4E5F\u662F\u6253\u8FD9\u513F\u5B66\u7684\u3002\u300D"]],task:"tape",ends:[["\u7559\u4E0B\u539F\u58F0\u548C\u4F60\u7684\u5C3E\u594F","\u5408\u594F\u5E26","\u5C0F\u4E54\u6309\u4E0B\u514D\u63D0\u3002\u5F20\u5927\u7237\u8F7B\u8F7B\u63A5\u4E0A\u6700\u540E\u4E00\u62CD\uFF0C\u628A\u7535\u8BDD\u90A3\u5934\u7684\u5973\u513F\u9017\u7B11\u4E86\u3002","\u7535\u8BDD\u4EAD\u6302\u8D77\u542C\u6B4C\u724C\uFF0C\u53EF\u4EE5\u968F\u65F6\u6539\u5F55\u5C3E\u594F\u3002",6,4,"\u5408\u594F\u70B9\u64AD","\u7434\u58F0\u662F\u8001\u5F20\u7684\uFF0C\u6700\u540E\u90A3\u4E00\u5C0F\u6BB5\u662F\u4F60\u5F39\u7684\u5427\uFF1F"],["\u526A\u6210\u65B0\u66F2\uFF0C\u4EA4\u7ED9\u591C\u73ED\u5E7F\u64AD","\u70B9\u6B4C\u5E26","\u4E0B\u4E00\u73ED\u8F66\u8FDB\u7AD9\uFF0C\u53F8\u673A\u8DDF\u7740\u65B0\u66F2\u6572\u4E86\u4E24\u4E0B\u65B9\u5411\u76D8\u3002\u540E\u6765\u6BCF\u8D9F\u591C\u8F66\u5F00\u95E8\uFF0C\u90FD\u4F1A\u5148\u54CD\u8D77\u8FD9\u516B\u4E2A\u97F3\u3002","\u70B9\u6B4C\u53F0\u4E0A\u7EBF\uFF0C\u6536\u5230\u7B2C\u4E00\u7B14\u7A3F\u8D39\u3002",25,1,"\u591C\u73ED\u70B9\u6B4C","\u521A\u624D\u8F66\u4E0A\u90A3\u66F2\u5B50\uFF0C\u5B69\u5B50\u4E00\u8DEF\u54FC\u5230\u4E86\u5BB6\u3002"]]},{id:"lamp",name:"\u5382\u95E8\u53E3\u7684\u5317\u6781\u661F",icon:"star",start:3,voice:"\u673A\u4FEE\u5DE5\u5927\u52C7",pitch:"\u8001\u5382\u7684\u661F\u706F\u62C6\u4E86\u3002\u6709\u4EBA\u8FD8\u9760\u5B83\u8BA4\u56DE\u5BB6\u7684\u8DEF\u3002",intro:`\u5927\u52C7\u62B1\u7740\u4E00\u9897\u94C1\u76AE\u661F\u3002\u706F\u80CC\u540E\u523B\u7740\u4E94\u4E2A\u540D\u5B57\u3002

\u300C\u4EE5\u524D\u6211\u5988\u4E0B\u591C\u73ED\uFF0C\u9694\u7740\u534A\u4E2A\u57CE\u770B\u89C1\u8FD9\u9897\u661F\uFF0C\u5C31\u77E5\u9053\u8FD8\u6709\u8F66\u3002\u5982\u4ECA\u5382\u724C\u8981\u6362\uFF0C\u8F66\u7AD9\u4E5F\u632A\u4E86\u3002\u54B1\u628A\u706F\u6302\u54EA\u513F\uFF1F\u300D`,paths:[["\u53BB\u94F8\u9020\u8F66\u95F4\u627E\u65E7\u706F\u5EA7",7,"\u9A6C\u5E08\u5085\u62FF\u51FA\u4E00\u4E2A\u642A\u74F7\u76D2\u3002\u91CC\u9762\u4E94\u4E2A\u5C0F\u706F\u6CE1\uFF0C\u6BCF\u4E2A\u90FD\u7528\u4E00\u5F20\u65E7\u8C31\u5B50\u5305\u7740\u3002\u4ED6\u628A\u63A5\u7EBF\u56FE\u8D34\u5728\u5DE5\u5177\u7BB1\u4E0A\u3002"],["\u5411\u516C\u4EA4\u603B\u7AD9\u501F\u4E00\u5757\u7535\u74F6",12,"\u80E1\u59D0\u6307\u4E86\u6307\u8F66\u5E93\u91CC\u6700\u540E\u4E00\u8F86\u7535\u8F66\u3002\u300C\u6765\uFF0C\u8BD5\u8BD5\u8FD9\u5757\u7535\u74F6\u3002\u7B2C\u4E00\u8D9F\u591C\u73ED\u5C31\u662F\u5B83\u8DD1\u7684\u3002\u522B\u628A\u6B63\u8D1F\u63A5\u53CD\u55BD\u3002\u300D"]],task:"grid",ends:[["\u8BA9\u5B83\u7167\u7740\u4FEE\u8F66\u94FA\u7684\u591C\u73ED","\u957F\u660E\u706F","\u7B2C\u4E00\u4F4D\u8FDB\u95E8\u7684\u5BA2\u4EBA\u662F\u63A8\u8F66\u7684\u8001\u592A\u592A\u3002\u5927\u52C7\u7ED9\u8F66\u8F74\u70B9\u4E86\u6CB9\uFF0C\u6CA1\u6536\u94B1\u3002\u300C\u6211\u5988\u4EE5\u524D\u4E5F\u8FD9\u4E48\u63A8\u7740\u6211\u8D70\u3002\u300D","\u4FEE\u8F66\u94FA\u901A\u5BB5\u8425\u4E1A\uFF0C\u672C\u89D2\u8272\u68C0\u4FEE\u514D\u8D39\u3002",0,5,"\u901A\u5BB5\u68C0\u4FEE","\u534A\u591C\u65AD\u94FE\u5B50\u4E5F\u4E0D\u6015\u4E86\uFF0C\u770B\u89C1\u661F\u661F\u5C31\u80FD\u4FEE\u8F66\u3002"],["\u7ED9\u603B\u7AD9\u505A\u4E00\u76CF\u7B49\u8F66\u706F","\u5019\u8F66\u706F","\u80E1\u59D0\u628A\u7AD9\u724C\u5F80\u706F\u4E0B\u632A\u4E86\u4E24\u6B65\u3002\u672B\u73ED\u8F66\u5DF2\u7ECF\u5F00\u8D70\uFF0C\u6709\u4EBA\u5374\u5728\u5149\u5E95\u4E0B\u7ED9\u5B69\u5B50\u8BFB\u5B8C\u4E86\u4E00\u6574\u672C\u8FDE\u73AF\u753B\u3002","\u603B\u7AD9\u70B9\u4EAE\u661F\u706F\uFF0C\u9886\u5230\u4E00\u7B14\u5B89\u88C5\u8D39\u3002",22,2,"\u661F\u5149\u5019\u8F66","\u90A3\u9897\u661F\u4E00\u4EAE\uFF0C\u8F66\u7AD9\u770B\u7740\u5C31\u50CF\u4E2A\u5BB6\u3002"]]},{id:"table",name:"\u7B2C\u516D\u628A\u6905\u5B50",icon:"bowl",start:8,voice:"\u738B\u5927\u5A18",pitch:"\u4E94\u4E2A\u4EBA\u6563\u4F19\uFF0C\u4E3A\u4EC0\u4E48\u6BCF\u5E74\u90FD\u6446\u516D\u53CC\u7B77\u5B50\uFF1F",intro:`\u738B\u5927\u5A18\u4ECE\u56F4\u88D9\u91CC\u638F\u51FA\u4E00\u5F20\u8D4A\u8D26\u6761\u3002\u5341\u516B\u5E74\u524D\u7684\u5E74\u591C\u996D\uFF0C\u516D\u76D8\u997A\u5B50\uFF0C\u4E94\u4E2A\u4EBA\u7B7E\u4E86\u540D\u3002\u7B2C\u516D\u884C\u753B\u4E86\u4E2A\u5C0F\u5C0F\u7684\u5341\u5B57\u3002

\u300C\u90A3\u4F4D\u6BCF\u56DE\u90FD\u6765\u4E0D\u53CA\u5403\uFF0C\u5927\u4F19\u513F\u8BF4\uFF0C\u4ECA\u5E74\u548B\u4E5F\u5F97\u628A\u5979\u7559\u4E0B\u3002\u300D`,paths:[["\u62FF\u7740\u8D4A\u8D26\u6761\u53BB\u533B\u9662",6,"\u738B\u5927\u592B\u89E3\u5F00\u68C9\u8884\uFF0C\u9732\u51FA\u767D\u5927\u8902\u3002\u300C\u90A3\u4F1A\u513F\u6709\u4E2A\u5B69\u5B50\u53D1\u9AD8\u70E7\u3002\u6211\u80CC\u4ED6\u8D70\u65F6\uFF0C\u53EA\u542C\u89C1\u90A3\u7FA4\u4EBA\u8FD8\u5728\u5531\u3002\u300D\u5979\u628A\u624B\u4F38\u8FDB\u515C\u91CC\uFF0C\u638F\u51FA\u4E00\u53CC\u6CA1\u62C6\u5C01\u7684\u7B77\u5B50\u3002"],["\u95EE\u5C0F\u5356\u90E8\u8C01\u4E70\u8D70\u4E86\u918B",2,"\u5170\u59E8\u7FFB\u51FA\u90A3\u5E74\u7684\u6D41\u6C34\u8D26\u3002\u300C\u6BCF\u5E74\u8FD9\u4E2A\u70B9\u513F\uFF0C\u533B\u9662\u90FD\u6765\u62FF\u516D\u74F6\u918B\u3002\u7B49\u4E0D\u5230\u5979\uFF0C\u5927\u4F19\u513F\u5C31\u7AEF\u7740\u997A\u5B50\u5F80\u6025\u8BCA\u5BA4\u8DD1\u5457\u3002\u300D"]],ends:[["\u7559\u4E00\u9505\u7ED9\u665A\u5F52\u7684\u4EBA","\u6696\u591C\u996D\u7968","\u738B\u5927\u592B\u5230\u5E97\u5DF2\u7ECF\u8FC7\u4E86\u96F6\u70B9\u3002\u7089\u5B50\u4E0A\u8FD8\u5750\u7740\u4E00\u9505\u6C34\uFF0C\u8001\u670B\u53CB\u4EEC\u8FD8\u5728\u7B49\u5979\u3002\u4ECA\u5E74\uFF0C\u7EC8\u4E8E\u662F\u516D\u53CC\u7B77\u5B50\u4E00\u8D77\u52A8\u4E86\u3002","\u997A\u5B50\u9986\u901A\u5BB5\u7559\u996D\uFF0C\u514D\u8D39\u6062\u590D\u5065\u5EB7\u3002",2,5,"\u591C\u73ED\u7559\u996D","\u6211\u8BF4\u4E0D\u8981\u849C\uFF0C\u5927\u5A18\u8FD8\u8BB0\u5F97\u3002\u5341\u516B\u5E74\u5566\u3002"],["\u548C\u5927\u5A18\u5408\u4F19\u652F\u8D77\u591C\u644A","\u642A\u74F7\u94B1\u5323","\u5927\u5A18\u628A\u7B2C\u516D\u628A\u6905\u5B50\u642C\u5230\u644A\u5916\uFF0C\u7ED9\u503C\u591C\u7684\u4EBA\u6B47\u811A\u3002\u7B2C\u4E00\u7897\u662F\u738B\u5927\u592B\u4E70\u7684\uFF0C\u5979\u638F\u4E86\u94B1\uFF0C\u504F\u8BF4\u4EE5\u540E\u5F97\u7BA1\u5206\u7EA2\u3002","\u997A\u5B50\u9986\u95E8\u524D\u5F00\u644A\uFF0C\u6BCF\u4E2A\u6E38\u620F\u65E5\u53EF\u9886 8 \u5143\u3002",8,2,"\u591C\u5E02\u6C34\u997A","\u4F60\u4EEC\u644A\u513F\u7684\u9178\u83DC\u9985\uFF0C\u6211\u6392\u4E24\u904D\u961F\u90FD\u4E50\u610F\u3002"],["\u628A\u644A\u8F66\u63A5\u5230\u957F\u660E\u706F\u4E0B","\u6D41\u52A8\u7076\u53F0","\u5927\u52C7\u628A\u706F\u7EBF\u5F15\u5230\u8F66\u68DA\u3002\u521A\u51FA\u6025\u8BCA\u7684\u738B\u5927\u592B\u6525\u7740\u70ED\u7897\uFF0C\u624B\u7EC8\u4E8E\u4E0D\u6296\u4E86\u3002\u300C\u4E0B\u56DE\u522B\u7B49\u6211\u4E86\uFF0C\u5E26\u4E0A\u9505\u6765\u627E\u6211\u3002\u300D","\u591C\u644A\u548C\u7559\u996D\u540C\u65F6\u5F00\u653E\u3002",0,6,"\u6D41\u52A8\u997A\u5B50\u94FA","\u73B0\u5728\u4E00\u5230\u4EA4\u73ED\uFF0C\u5927\u5BB6\u4F19\u513F\u90FD\u51FA\u6765\u627E\u90A3\u53E3\u9505\u3002"]],extra:["lamp",0,"\u4FEE\u8F66\u94FA\u7684\u957F\u660E\u706F"]},{id:"print",name:"\u88AB\u88C1\u6389\u7684\u534A\u5F20\u8138",icon:"paper",start:10,voice:"\u62A5\u7AE5\u4EAE\u4EAE",pitch:"\u5408\u5F71\u91CC\u591A\u51FA\u4E00\u53EA\u624B\uFF0C\u7167\u7247\u80CC\u540E\u5C11\u4E86\u4E00\u4E2A\u540D\u5B57\u3002",intro:`\u300C\u53D4\uFF0C\u554A\u4E0D\uFF0C\u540C\u5FD7\uFF0C\u4F60\u770B\u3002\u300D\u4EAE\u4EAE\u4E3E\u8D77\u4E00\u5F20\u53D1\u9EC4\u7684\u5382\u62A5\u3002\u591C\u73ED\u4E50\u961F\u83B7\u5956\u7684\u5408\u5F71\u4E0A\uFF0C\u4E94\u4E2A\u4EBA\uFF0C\u5341\u4E00\u53EA\u624B\u3002

\u7F16\u8F91\u50AC\u4ED6\u5199\u4E00\u7BC7\u6000\u65E7\u7A3F\u3002\u62A5\u7EB8\u660E\u65E9\u5370\uFF0C\u8C01\u6765\u8BB2\u8FD9\u4EF6\u4E8B\uFF1F`,paths:[["\u770B\u6587\u5316\u5BAB\u7559\u4E0B\u7684\u5E95\u7247",0,"\u8001\u5468\u628A\u8D1F\u7247\u5BF9\u51C6\u95E8\u706F\u3002\u8FB9\u4E0A\u6709\u4E2A\u630E\u836F\u7BB1\u7684\u59D1\u5A18\uFF0C\u5979\u53EA\u9732\u4E86\u534A\u5F20\u8138\uFF0C\u5728\u66FF\u4E50\u961F\u6253\u62CD\u5B50\u3002\u300C\u5979\u4E0D\u60F3\u8BA9\u5BB6\u91CC\u4EBA\u770B\u89C1\u5979\u71AC\u591C\uFF0C\u8BA9\u6211\u628A\u5979\u88C1\u4E86\u3002\u300D"],["\u627E\u6D3E\u51FA\u6240\u67E5\u5931\u7269\u767B\u8BB0",4,"\u9648\u6240\u957F\u7FFB\u5230\u4E00\u4E5D\u4E03\u516B\u5E74\u7684\u51AC\u5929\u3002\u300C\u62FE\u5230\u836F\u7BB1\u4E00\u53EA\uFF0C\u5185\u88C5\u4E50\u8C31\u53CA\u9000\u70E7\u9488\u3002\u8BA4\u9886\u4EBA\u8981\u6C42\u4E0D\u8981\u767B\u62A5\u8868\u626C\u3002\u300D\u7EB8\u89D2\u4E0A\u5939\u7740\u4E00\u5F20\u7B7E\u540D\u7167\uFF0C\u53F3\u8FB9\u6298\u8FDB\u53BB\u4E86\u3002"]],ends:[["\u53EA\u767B\u90A3\u53EA\u6253\u62CD\u5B50\u7684\u624B","\u65E0\u540D\u526F\u520A","\u62A5\u7EB8\u5356\u5149\u4E86\u3002\u5F88\u591A\u4EBA\u5199\u4FE1\u6765\uFF0C\u8BF4\u90A3\u53EA\u624B\u50CF\u81EA\u5DF1\u7684\u6BCD\u4EB2\u3002\u4EAE\u4EAE\u628A\u6765\u4FE1\u8D34\u5728\u62A5\u4EAD\u4E0A\uFF0C\u7ED9\u6BCF\u4E00\u5C01\u90FD\u7559\u51FA\u4E86\u4F4D\u7F6E\u3002","\u62A5\u4EAD\u51FA\u73B0\u8857\u574A\u7559\u8A00\uFF0C\u6536\u5230\u7A3F\u8D39\u3002",18,2,"\u65E0\u540D\u526F\u520A","\u62A5\u4E0A\u90A3\u53EA\u624B\uFF0C\u591A\u50CF\u6211\u5988\u7ED9\u6211\u6396\u88AB\u89D2\u7684\u624B\u3002"],["\u64A4\u4E0B\u7A3F\u5B50\uFF0C\u529E\u4E00\u9762\u5F00\u653E\u7167\u5899","\u8857\u574A\u5F71\u96C6","\u7B2C\u4E00\u5F20\u8D34\u4E0A\u53BB\u7684\u662F\u8001\u5468\u81EA\u5DF1\u3002\u540E\u6765\u6709\u4EBA\u8D34\u4E86\u4E00\u5F20\u7A7A\u51F3\u5B50\uFF0C\u5E95\u4E0B\u5199\u7740\u300C\u5728\u5916\u5730\u7684\uFF0C\u4E5F\u7B97\u5408\u5F71\u4E86\u300D\u3002","\u62A5\u4EAD\u53D8\u6210\u9732\u5929\u5F71\u5C55\u3002",0,5,"\u8857\u574A\u5F71\u5C55","\u6211\u4E5F\u53BB\u8D34\u4E86\u4E00\u5F20\u3002\u90A3\u65F6\u6211\u8FD8\u6709\u4E00\u8111\u888B\u5934\u53D1\u3002"],["\u8BF7\u7B2C\u516D\u4F4D\u81EA\u5DF1\u5199\u4E0B\u540D\u5B57","\u7F72\u540D\u7279\u520A","\u738B\u5927\u592B\u63D0\u7B14\u53EA\u5199\u4E86\u4E24\u884C\u3002\u300C\u6211\u53EB\u738B\u7D20\u7434\u3002\u90A3\u5929\u6211\u6CA1\u4E0A\u53F0\uFF0C\u6563\u573A\u540E\u4ED6\u4EEC\u628A\u6574\u9996\u6B4C\u53C8\u7ED9\u6211\u5531\u4E86\u4E00\u904D\u3002\u300D","\u7279\u520A\u53D1\u884C\uFF0C\u738B\u7D20\u7434\u4EB2\u7B14\u7F72\u540D\u3002",16,5,"\u516D\u4EBA\u7279\u520A","\u738B\u5927\u592B\u90A3\u7BC7\u6587\u7AE0\uFF0C\u6211\u526A\u4E0B\u6765\u5939\u75C5\u5386\u672C\u91CC\u4E86\u3002"]],extra:["table",null,"\u7B2C\u516D\u628A\u6905\u5B50\u7684\u7ED3\u5C40"]},{id:"train",name:"\u96F6\u70B9\u96F6\u4E03\u5206",icon:"ticket",start:5,voice:"\u68C0\u7968\u5458\u5C0F\u5218",pitch:"\u6709\u4EBA\u6BCF\u5E74\u5BC4\u6765\u540C\u4E00\u5F20\u7AD9\u53F0\u7968\uFF0C\u4ECE\u6CA1\u4E0B\u8FC7\u8F66\u3002",intro:`\u5C0F\u5218\u9012\u8FC7\u6765\u4E00\u5C01\u4FE1\u3002\u91CC\u9762\u4E00\u5F20\u65E7\u7AD9\u53F0\u7968\uFF0C\u4E00\u628A\u5C0F\u94A5\u5319\u3002

\u300C\u5BC4\u4FE1\u4EBA\u53EB\u71D5\u5B50\uFF0C\u662F\u4E50\u961F\u91CC\u5E74\u7EAA\u6700\u5C0F\u7684\u3002\u5979\u8BF4\u53EA\u8981\u8FD8\u6709\u4EBA\u8BB0\u5F97\u6563\u573A\u7684\u65F6\u95F4\uFF0C\u5C31\u53BB\u5F00\u5BC4\u5B58\u7BB1\u3002\u300D`,paths:[["\u53BB\u8001\u6FA1\u5802\u770B\u5899\u4E0A\u7684\u8001\u949F",13,"\u6413\u6FA1\u5E08\u5085\u8BF4\u90A3\u5929\u6C34\u7BA1\u51BB\u88C2\uFF0C\u949F\u505C\u5728\u4E86\u5348\u591C\u8FC7\u4E03\u5206\u3002\u94A5\u5319\u80CC\u540E\u5199\u7740\u300C\u6309\u4E8C\u5341\u56DB\u5C0F\u65F6\u5236\uFF0C\u65F6\u5206\u5404\u4E24\u4F4D\uFF0C\u7F3A\u4F4D\u8865\u96F6\u300D\u3002"],["\u5411\u516C\u4EA4\u603B\u7AD9\u67E5\u52A0\u73ED\u8F66\u7968\u6839",12,"\u672B\u73ED\u8F66\u7684\u7968\u6839\u4E0A\u6709\u4E2A\u94C5\u7B14\u5370\u3002\u300C\u96F6\u70B9\u6574\u53C8\u7B49\u4E03\u5206\u949F\uFF0C\u7B49\u5F39\u7434\u90A3\u5BB6\u7684\u5C0F\u95FA\u5973\u3002\u300D\u94A5\u5319\u80CC\u540E\u523B\u7740\u300C\u5148\u65F6\u540E\u5206\uFF0C\u5404\u5360\u4E24\u4F4D\u300D\u3002"]],task:"dial",ends:[["\u628A\u7BB1\u91CC\u7684\u8F66\u7968\u5BC4\u7ED9\u71D5\u5B50","\u56DE\u7A0B\u7968","\u71D5\u5B50\u6CA1\u6765\u3002\u7B2C\u4E8C\u5929\u4E00\u65E9\uFF0C\u8F66\u7AD9\u5374\u6536\u5230\u4E00\u5F20\u65B0\u7684\u7968\u6839\u3002\u80CC\u9762\u662F\u4E2A\u5B69\u5B50\u6B6A\u6B6A\u626D\u626D\u7684\u5B57\u3002\u300C\u59E5\u7237\uFF0C\u4E0B\u6B21\u6211\u966A\u5988\u5988\u56DE\u6765\u3002\u300D","\u7AD9\u524D\u6302\u8D77\u5BB6\u4E66\uFF0C\u6536\u83B7\u4E00\u5F20\u56DE\u7A0B\u7968\u3002",4,4,"\u5BB6\u4E66\u4EE3\u5BC4","\u4ECA\u5E74\u6CA1\u7B49\u7740\u4EBA\uFF0C\u5012\u7B49\u6765\u4E86\u5916\u5B59\u5199\u7684\u7B2C\u4E00\u5C01\u4FE1\u3002"],["\u628A\u65E7\u7968\u7559\u4E0B\u529E\u4EA4\u6362\u644A","\u7968\u6839\u518C","\u6362\u7968\u7684\u4EBA\u6392\u5230\u51FA\u7AD9\u53E3\u3002\u4E00\u53CC\u5C0F\u624B\u628A\u521A\u4E0B\u8F66\u7684\u7968\u6839\u9012\u7ED9\u4F60\u3002\u300C\u6211\u5988\u8BF4\uFF0C\u8FD9\u5C31\u7B97\u7B7E\u5230\u4E86\u3002\u300D\u7968\u80CC\u4E0A\u753B\u7740\u4E00\u53EA\u71D5\u5B50\u3002","\u8F66\u7AD9\u5F00\u51FA\u6362\u7968\u644A\uFF0C\u6BCF\u4E2A\u6E38\u620F\u65E5\u53EF\u9886 6 \u5143\u3002",6,3,"\u65E7\u7968\u4EA4\u6362","\u4E00\u5F20\u5C0F\u5C0F\u7684\u8F66\u7968\uFF0C\u628A\u6211\u6362\u56DE\u4E86\u5341\u516B\u5C81\u3002"],["\u7528\u4FEE\u597D\u7684\u78C1\u5E26\u547C\u53EB\u7AD9\u53F0","\u8FD4\u573A\u5F55\u97F3","\u5E7F\u64AD\u91CC\u521A\u54CD\u8D77\u5C3E\u594F\uFF0C\u4E00\u4E2A\u5973\u58F0\u5C31\u63A5\u4E0A\u4E86\u548C\u58F0\u3002\u5F20\u5927\u7237\u4E3E\u8D77\u624B\u91CC\u7684\u642A\u74F7\u7F38\uFF0C\u8FDC\u8FDC\u5730\u671D\u51FA\u7AD9\u53E3\u6572\u4E86\u6700\u540E\u4E00\u4E0B\u3002","\u53EF\u5728\u8F66\u7AD9\u70B9\u64AD\u4F60\u7684\u5F55\u97F3\u3002",10,6,"\u7AD9\u53F0\u70B9\u6B4C","\u5979\u548C\u5979\u7238\u90A3\u4E24\u58F0\u5408\u594F\uFF0C\u542C\u5F97\u6211\u76F4\u8D77\u9E21\u76AE\u7599\u7629\u3002"]],extra:["song",null,"\u8865\u5B8C\u7684\u78C1\u5E26"]}],ri=Object.fromEntries(Dn.map(n=>[n.id,n]));function th(n){n.night??={pages:{},focus:null,tune:[],show:null}}var Un=(n,t)=>n.night?.pages[t],hn=(n,t)=>Un(n,t)?.end,He=n=>Dn.filter(t=>hn(n,t.id)!=null),ir=(n,t,e)=>hn(n,t)===e,sr=n=>ir(n,"table",0)||ir(n,"table",2),ao=n=>ir(n,"lamp",0),un=n=>!n.heat&&!n.inside&&!["act","chase"].includes(n.duty?.phase);function _n(n,t){if(t==="show")return 0;let e=ri[t],i=Un(n,t);return i?.end!=null?t==="lamp"&&i.end===1?12:e.start:i?e.paths[i.path][1]:e.start}function Sa(n,t){if(!t.extra)return!1;let[e,i]=t.extra;return i==null?hn(n,e)!=null:ir(n,e,i)}function Nn(n,t){let e=Et[_n(n,t)];return un(n)&&Math.hypot(n.x-e.x,n.z-e.z)<(n.drive?6.7:5.4)}function af(n,t,e){let i=ri[t];return!i?.paths[e]||Un(n,t)||!Nn(n,t)?!1:(n.night.pages[t]={path:e,solved:!i.task},n.night.focus=t,!0)}var eh=10;function lf(n,t){return n^[3,7,14,28,24][t]}var lo=[0,2,3,2];function cf(n,t,e){let i=Un(n,t);if(!i||i.solved||!Nn(n,t))return!1;let s=ri[t].task;if(s==="tape"){if(!Array.isArray(e)||e.length!==8||!e.every(r=>Number.isInteger(r)&&r>=0&&r<=4)||!lo.every((r,o)=>r===e[o]))return!1;n.night.tune=[...e]}else if(s==="grid"){if(e!==31)return!1}else if(s==="dial"){if(e!=="0007")return!1}else return!1;return i.solved=!0,!0}function hf(n,t,e){let i=Un(n,t),s=ri[t];if(!i?.solved||i.end!=null||!s.ends[e]||!Nn(n,t)||e===2&&!Sa(n,s))return!1;i.end=e;let r=s.ends[e];return n.cash+=r[4],n.rep+=r[5],n.night.focus=null,!0}function nh(n,t){return t==="table"&&[1,2].includes(hn(n,t))?8:t==="train"&&ir(n,t,1)?6:0}function uf(n,t){let e=Un(n,t),i=Math.floor(n.minutes/1440),s=nh(n,t);return!s||!Nn(n,t)||e.paid===i?0:(e.paid=i,n.cash+=s,s)}function ff(n,t){return![0,1].includes(t)||He(n).length<3||!Nn(n,"show")?!1:(n.night.show=t,n.night.focus=null,!0)}function wa(n){let t=He(n).map(i=>i.ends[hn(n,i.id)][1]),e=t.length===5;return[e?"\u7B2C\u516D\u4E2A\u4EBA\u4E5F\u5728\u573A":n.night.show?"\u4E00\u5F20\u96EA\u591C\u5408\u5F71":"\u677E\u5317\u591C\u73ED\u8FD4\u573A",(n.night.show?"\u5FEB\u95E8\u54CD\u4E86\u3002":"\u8001\u5468\u63A8\u8D77\u4E86\u97F3\u91CF\u3002")+(ir(n,"train",2)?"\u71D5\u5B50\u548C\u7236\u4EB2\u53C8\u5408\u4E86\u4E00\u56DE\u58F0\u3002":t.length+"\u4EF6\u7EAA\u5FF5\u7269\u6392\u5728\u65E7\u7434\u4E0A\u3002"),e?"\u7FFB\u8FC7\u78C1\u5E26\u76D2\uFF0C\u80CC\u9762\u591A\u4E86\u4E00\u884C\u5B57\u3002\u300C\u7B2C\u516D\u4E2A\u4F4D\u7F6E\uFF0C\u4E00\u76F4\u7559\u7ED9\u613F\u610F\u542C\u5B8C\u7684\u4EBA\u3002\u300D":"\u7A7A\u7740\u7684\u8C31\u67B6\u8FD8\u5728\u7B49\u4EBA\u3002\u628A\u5269\u4E0B\u7684\u5F80\u4E8B\u4E5F\u5E26\u6765\u5427\u3002",t.join(" \xB7 ")]}var gf=n=>Math.floor(n.minutes)%1440,vn=n=>gf(n)/60,Ta=n=>String(n).padStart(2,"0"),oi=n=>Ta(Math.floor(vn(n)))+":"+Ta(gf(n)%60),rr=n=>Math.max(0,Math.min(1,(vn(n)-5.5)/2,(18.5-vn(n))/2)),ih=n=>["\u591C\u73ED","\u65E9\u5E02","\u767D\u73ED","\u665A\u5E02","\u591C\u73ED"][[5,9,16,21,24].findIndex(t=>vn(n)<t)],P0={\u5F71\u5385:[12,24],\u5267\u573A:[9,23],\u996D\u9986:[5,23],\u5546\u5E97:[6,22],\u4E66\u5E97:[6,21],\u6D74\u6C60:[10,23],\u8F66\u95F4:[7,21],\u7535\u8BDD\u5C40:[7,21]};function sn(n,t){if(t.id===3&&ao(n)||t.id===8&&sr(n))return{open:!0,text:"\u5F7B\u591C\u8425\u4E1A"};let e=[4,5,6,7,9,12].includes(t.id)?null:P0[t.kind];if(!e)return{open:!0,text:t.kind==="\u6C11\u5C45"?"\u4F4F\u5BB6":"\u5168\u5929\u503C\u73ED"};let[i,s]=e,r=vn(n)>=i&&vn(n)<s;return{open:r,start:i,text:(r?"\u8425\u4E1A":"\u6253\u70CA")+" "+Ta(i)+"\u2013"+Ta(s)+" \u65F6"}}var df=Xt.filter(n=>n.kind==="\u6C11\u5C45"),sh=n=>Xt.find(t=>t.id===n),pf=Xt.filter(n=>n.kind==="\u996D\u9986"),L0=[5,7,6,5,8,7,8,7,7,9,6,12],D0=[10,7,8,12,7,9,2,6,11,0,7,1].map(sh),mf=[12,11,7,5,2,10,9,6,0,4,13,8].map(sh);function or(n,t){let e=n.id,i=e%12,s=e>=24&&i%2===0,r=s?19:L0[i]+(e>=12?2:0),o=(vn(t)+24-r-e*7%31/60)%24,a=df[e%df.length],c=D0[i],l=(h,f)=>({key:h.key,verb:f,indoors:!1}),u=(h,f)=>({key:h.key,verb:f,indoors:!0});return o<2?l(c,"\u8D76\u53BB\u4E0A\u73ED"):o<4?l(mf[i],"\u51FA\u95E8\u529E\u4E8B"):o<5.5?l(pf[e%pf.length],"\u53BB\u5403\u996D"):o<7.5&&i%3===1?u(c,"\u5F53\u73ED"):o<9?l(c,"\u8D76\u53BB\u4EA4\u73ED"):o<11?l(mf[(i+5)%12],"\u4E0B\u73ED\u4E32\u95E8"):o<13&&!s?l(sh(e%2?0:13),e%2?"\u53BB\u770B\u7535\u5F71":"\u53BB\u6D17\u6FA1"):u(a,"\u56DE\u5BB6\u6B47\u7740")}var Ea=[["\u677E\u5317\u5F69\u8D1F","saturate(1.25) contrast(1.08) sepia(.17)"],["\u94F6\u76D0\u9ED1\u767D","grayscale(1) contrast(1.24)"],["\u51AC\u65E5\u84DD\u8C03","saturate(.76) contrast(1.14) hue-rotate(12deg)"]];function xf(n){let t=i=>Math.hypot(i.x-n.x,i.z-n.z),e=Et.reduce((i,s)=>t(i)<t(s)?i:s);return t(e)<10?Et.indexOf(e):-1}function U0(n){let t=xf(n);if(!un(n)||t<0)return"\u8D70\u5230\u5730\u6807 10 \u7C73\u5185\uFF0C\u53EF\u4E3A\u300A\u677E\u5317\u665A\u62A5\u300B\u6295\u7A3F\u3002";let e=n.night.roll??={},i=rr(n)>.5?1:2,s=e[t]||0,r=Et[t].name+(i===1?" \xB7 \u767D\u663C":" \xB7 \u591C\u8272");if(s&i)return r+" \u5DF2\u520A\u767B\uFF0C\u6362\u4E2A\u65F6\u6BB5\u8BD5\u8BD5\u3002";e[t]=s|i;let o=s?9:3;return n.cash+=o,s&&n.rep++,r+(s?" \u51D1\u9F50\u65E5\u591C\u5BF9\u7167\uFF0C\u4EBA\u7F18 \uFF0B1":" \u5DF2\u520A\u767B")+"\uFF0C\u7A3F\u8D39 "+o+" \u5143\u3002"}function _f(n,t,{popup:e,dialog:i,stop:s,persist:r}){s();let o=document.createElement("canvas"),a=t.height>t.width,c=Math.min(1,1720/Math.max(t.width,t.height));o.width=Math.round(t.width*c),o.height=Math.round(t.height*c),o.getContext("2d").drawImage(t,0,0,o.width,o.height);let l=Et[xf(n)]?.name||"\u677E\u5317\u8857\u5934",u="1996\u3000/\u3000\u814A\u6708\u3000"+oi(n);function h(f,d){let g=Object.values(n.night.roll||{}),x=g.length+" / "+Et.length+" \u4E2A\u5730\u6807\u3000\xB7\u3000"+g.filter(R=>R===3).length+" \u7EC4\u65E5\u591C\u5BF9\u7167";e("\u677E\u5317\u7167\u76F8\u9986",d||x,[["\u5207\u6362\u80F6\u5377\u3000\xB7\u3000"+Ea[f][0],()=>h((f+1)%Ea.length)],["\u6295\u7A3F\u665A\u62A5",()=>{let R=U0(n);r(),h(f,R)}],["\u51B2\u5370\u4FDD\u5B58",()=>{let R=document.createElement("a");R.download="\u677E\u5317\u5F80\u4E8B-"+l+"-"+Ea[f][0]+".jpg",R.href=p.toDataURL("image/jpeg",.94),R.click(),h(f)}]]),i.classList.add("album","photography");let p=document.createElement("canvas");i.querySelector("h2").after(p);let m=p.getContext("2d"),v=o.width,y=o.height,_=Math.round(v*.025),A=Math.round(v*(a?.12:.08));p.width=v+_*2,p.height=y+_+A,m.fillStyle="#f9ecd1",m.fillRect(0,0,p.width,p.height),m.save(),m.filter=Ea[f][1],m.drawImage(o,_,_),m.restore();let b=m.createRadialGradient(p.width/2,y/2,0,p.width/2,y/2,Math.hypot(v,y)*.51);b.addColorStop(.5,"#100b2000"),b.addColorStop(1,f===2?"#0e2c56a6":"#190b1a91"),m.fillStyle=b,m.fillRect(_,_,v,y),m.fillStyle="#722e25",m.font="bold "+Math.floor(A*.42)+"px serif",m.fillText(l,_,_+y+A*.64),m.fillStyle="#574942",m.textAlign="right",m.font=Math.floor(A*.32)+"px monospace",m.fillText(u,_+v,_+y+A*.63)}h(0)}var ar;function ai(n,t=!1){if(!window.AudioContext)return;ar??=new AudioContext,ar.resume().catch(()=>{});function e(s,r,o,a,c="sine"){let l=ar.createOscillator(),u=ar.createGain();l.frequency.value=s,l.type=c,u.gain.setValueAtTime(1e-5,r),u.gain.exponentialRampToValueAtTime(a,r+.014),u.gain.exponentialRampToValueAtTime(1e-5,r+o),l.connect(u).connect(ar.destination),l.start(r),l.stop(r+o+.02)}let i=ar.currentTime+.02;n.forEach((s,r)=>{let o=i+r*(t?.34:.244),a=[392,440,493.88,587.33,659.26][s];e(a,o,1.15,.08),e(a*2.005,o,.48,.016),t&&(e([196,146.83,164.81,130.81][Math.floor(r/2)%4]*(r%2?1.5:1),o,.84,.046,"triangle"),e(a*.5,o+.045,.68,.024))})}function co(n,t,e,i,s=!0){let[r,o,a,c]=wa(n),l=n.night.tune.length?n.night.tune:[0,2,3,2,1,0,1,0],u=()=>ai([...l,...l.map((U,E)=>E<5?U:[2,1,0][E-5])],!0),h=n.night.show===1;e(r,o+`
`+a,[["\u4FDD\u5B58\u660E\u4FE1\u7247",()=>{let U=document.createElement("a");U.href=f.toDataURL("image/png"),U.download="\u677E\u5317\u5F80\u4E8B-"+r+".png",U.click(),co(n,t,e,i,!1)}],["\u8FD4\u56DE\u78C1\u5E26\u76D2",i]]),t.classList.add("album","postcard");let f=document.createElement("canvas");f.width=1080,f.height=750,f.setAttribute("aria-label","\u96EA\u591C\u660E\u4FE1\u7247\uFF0C\u70B9\u5929\u7A7A\u653E\u70DF\u82B1"),t.querySelector("h2").after(f);let d=f.getContext("2d"),g=(U,E,D,F,z)=>{d.fillStyle=z,d.fillRect(U,E,D,F)},x=(U,E,D,F)=>{d.fillStyle=F,d.beginPath(),d.arc(U,E,D,0,Math.PI*2),d.fill()},p=(U,E,D,F,z)=>{d.fillStyle=z,d.textAlign="center",d.font="bold "+F+'px "Noto Serif CJK SC",serif',d.fillText(U,E,D,960)},m=d.createLinearGradient(0,0,0,570);["#0f1c37","#314369","#cf7963"].forEach((U,E)=>m.addColorStop(E/2,U)),g(0,0,1080,750,m);let v=U=>Math.abs(Math.sin(U*875.438)%1);x(835,105,52,"#ffdfa41d"),x(835,105,41,"#ffe7bd");for(let U=0;U<218;U++)x(v(U)*1080,v(U*8)*386,U%3+1,"#e6f5ff80");for(let U=0;U<23;U++){let E=U*51-24,D=340+v(U+8)*105;g(E,D,54,206,"#36334a"),g(E,D,54,4,"#c5ccdc");for(let F=0;F<4;F++)for(let z=0;z<2;z++)v(U*11+F*4+z)>.4&&g(E+10+z*19,D+15+F*24,9,12,"#ffd79c");if(U%7===2){g(E,243,19,D-243,"#4e3846");for(let F=0;F<3;F++)g(E,247+F*25,19,10,"#b07261");for(let F=0;F<18;F++)x(E+10+F*6,235-F*3,9+F,"#e1ccda0c")}}g(0,504,1080,246,"#acb9d3"),g(0,540,1080,210,"#dae1e9"),g(289,339,502,172,"#992f25");for(let U=0;U<9;U++)g(310+U*54,400,28,93,U%2?"#ffb752":"#c87d43");for(let U=0;U<6;U++){let E=295+U*93;g(E,398,25,111,"#ffebc3"),g(E-6,392,37,14,"#ffd690")}g(277,328,526,13,"#ffedda"),g(267,503,546,13,"#ae6751"),g(245,516,590,16,"#f1ddd1"),p("\u677E \u5317 \u5DE5 \u4EBA \u6587 \u5316 \u5BAB",540,384,38,"#ffedb3"),p("\u2605",540,329,65,"#ffdc78");for(let U of[0,1]){let E=U?952:108;g(E,254,8,313,"#1d2939"),g(E-27,250,62,7,"#192137"),x(E+4,284,32,"#e04129"),g(E-7,313,22,8,"#ffd36c"),g(E,321,7,31,"#be412c");for(let D=0;D<8;D++)x(E+(U?-1:1)*D*48,232+Math.sin(D*.425)*50,6,"#ffda87")}let y=He(n).length+(He(n).length===5?1:0);for(let U=0;U<y;U++){let E=540+(U-(y-1)*.5)*72,D=538+6*(U%2);if(g(E-15,D+25,12,32,"#28263c"),g(E+5,D+25,12,32,"#28263c"),g(E-24,D-27,50,62,["#315053","#a94726","#443451","#34456b","#834455","#a68043"][U]),g(E-19,D-54,39,31,"#e9ad85"),g(E-22,D-66,45,18,"#262b39"),!h)g(E-23,D-51,46,29,"#332638");else for(let F of[-1,1])x(E+F*8,D-41,2.6,"#202435");g(E-25,D-26,52,9,"#e9ac56")}g(0,620,1080,130,"#fff1d2"),p("\u4E00\u4E5D\u4E5D\u516D    /    "+r,540,677,39,"#9a392e"),p(c,540,720,24,"#363243"),d.lineWidth=8,d.strokeStyle="#ffecc3",d.strokeRect(8,8,1064,734);let _=document.createElement("canvas");_.width=f.width,_.height=f.height,_.getContext("2d").drawImage(f,0,0);let A=performance.now(),b=[],R=matchMedia("(prefers-reduced-motion: reduce)").matches,L=0;function S(U,E,D,F){b.push({x:U,y:E,start:D,color:["#f98760","#ffe596","#91fffa","#ffaece"][F%4]}),b.length>12&&b.shift()}S(270,137,A-530,1),S(686,184,A-300,2),S(460,120,A+240,0);function T(U){if(!(!f.isConnected||!t.open)){d.drawImage(_,0,0),!R&&U-L>1150&&(L=U,S(145+Math.random()*775,85+Math.random()*144,U,Math.floor(U/357))),d.lineCap="round";for(let E of b){let D=R?.6:(U-E.start)/1400;if(!(D<0||D>1)){d.globalAlpha=1-D*D,d.strokeStyle=E.color;for(let F=0;F<56;F++){let z=F*2.4,Z=105+40*Math.cos(F*1.3),O=j=>[E.x+Math.sin(z)*Z*Math.sqrt(j),E.y+Math.cos(z)*Z*Math.sqrt(j)+72*j*j];d.beginPath(),d.lineWidth=3.4,d.moveTo(...O(Math.max(.001,D-.14))),d.lineTo(...O(D)),d.stroke(),x(...O(D),2.8,"#fff8e0")}}}if(d.globalAlpha=1,!R)for(let E=1;E<70;E++)x((v(E)*1050+U*.011)%1080,(v(E+11)*600+U*.05)%600,2+E%3,"#ffffffe0");R||requestAnimationFrame(T)}}f.onclick=U=>{let E=f.getBoundingClientRect(),D=(U.clientX-E.left)*1080/E.width;S(D,Math.min(375,(U.clientY-E.top)*750/E.height),performance.now(),b.length),ai([Math.min(4,Math.floor(D/216))]),R&&T(performance.now())};let I=document.createElement("button");I.className="replay",I.textContent="\u266A\u3000\u91CD\u542C\u8FD4\u573A\u66F2\u3000\xB7\u3000\u70B9\u5929\u7A7A\u653E\u70DF\u82B1",I.onclick=u,f.after(I),s&&u(),T(A)}var N0={tape:'<rect x="5" y="14" width="54" height="37" rx="4"/><path d="M13 51l4-9h30l4 9M21 28h22"/><circle cx="19" cy="28" r="6"/><circle cx="45" cy="28" r="6"/>',star:'<path d="M32 4l8 18 20 2-15 14 4 20-17-10-17 10 4-20L4 24l20-2Z"/><circle cx="32" cy="32" r="4"/>',bowl:'<path d="M5 30h54Q55 51 32 51T5 30ZM21 55h22M18 20c8-8-6-9 2-15M31 22c9-9-7-8 1-19M44 20c8-8-6-9 2-15M10 37h44"/>',paper:'<path d="M6 13h44v37q0 6 6 6H11q-5 0-5-6zM50 21h8v29q0 6-4 6M14 22h26M14 29h12v13H14zM33 30h9m-9 6h9m-9 6h9M14 48h28"/>',ticket:'<path d="M5 14h54v12a6 6 0 0 0 0 12v12H5V38a6 6 0 0 0 0-12zM42 14v5m0 7v4m0 5v4m0 6v5M14 25h18m-18 8h11m-11 7h18"/>'},F0=n=>'<svg aria-hidden="true" viewBox="0 0 64 64">'+N0[n.icon]+"</svg>",O0=[{song:"\u503C\u73ED\u7C3F\u91CC\u8BB0\u8FC7\u8FD9\u901A\u65E0\u58F0\u7535\u8BDD\u3002",lamp:"\u5DE1\u591C\u65F6\u4F60\u89C1\u8FC7\u603B\u7AD9\u7684\u957F\u961F\u3002",table:"\u4F60\u60F3\u8D77\u4E00\u5F20\u8001\u51FA\u8B66\u5355\uFF0C\u9001\u533B\u4EBA\u6CA1\u7559\u59D3\u540D\u3002",print:"\u9648\u6240\u957F\u4E00\u76F4\u7559\u7740\u5F53\u5E74\u7684\u5931\u7269\u7C3F\u3002",train:"\u94A5\u5319\u4E0A\u7684\u7F16\u53F7\u548C\u706B\u8F66\u7AD9\u5BC4\u5B58\u7BB1\u4E00\u81F4\u3002"},{song:"\u4F60\u7684\u51FA\u79DF\u8F66\u4E0A\u4E5F\u6709\u4E00\u53F0\u53CC\u5361\u5F55\u97F3\u673A\u3002",lamp:"\u4F60\u5E38\u5728\u4FEE\u8F66\u94FA\u6253\u70CA\u540E\u624D\u6536\u8F66\u3002",table:"\u4F60\u9001\u8FC7\u90A3\u4F4D\u6CA1\u8D76\u4E0A\u996D\u7684\u5BA2\u4EBA\uFF0C\u5979\u4ED8\u5B8C\u94B1\u5C31\u5F80\u6025\u8BCA\u8DD1\u3002",print:"\u540E\u5EA7\u7684\u65E7\u62A5\u7EB8\u4E0A\uFF0C\u80FD\u770B\u89C1\u90A3\u53EA\u624B\u7684\u8896\u53E3\u3002",train:"\u80E1\u59D0\u5F00\u8FC7\u90A3\u5E74\u6700\u540E\u4E00\u73ED\u8F66\u3002"},{song:"\u8F74\u8FD8\u8F6C\u5F97\u52A8\uFF0C\u65AD\u6389\u7684\u53EA\u6709\u5F55\u97F3\u3002",lamp:"\u770B\u63A5\u5934\u5C31\u77E5\u9053\uFF0C\u62E8\u4E00\u6B21\u5F00\u5173\uFF0C\u5DE6\u53F3\u4E5F\u4F1A\u8DDF\u7740\u53D8\u3002",table:"\u4F60\u89C1\u8FC7\u90A3\u79CD\u5341\u5B57\uFF0C\u5C31\u523B\u5728\u5382\u91CC\u7684\u6025\u6551\u7BB1\u4E0A\u3002",print:"\u90A3\u53EA\u624B\u6CA1\u6709\u8327\u3002\u5979\u6CA1\u4E0A\u8FC7\u8F66\u5E8A\u3002",train:"\u56DB\u4E2A\u94DC\u8F6E\u90FD\u78E8\u51FA\u4E86\u5370\uFF0C\u524D\u4E24\u4F4D\u78E8\u5F97\u4E00\u6837\u6DF1\u3002"}],Aa=["1","2","3","5","6"];function vf(n,{popup:t,stop:e,navigate:i,dialog:s,persist:r,shoot:o}){let a=n.night;function c(p,m,v,y=""){return e(),t(p,m,v),s.classList.add("album"),y&&s.classList.add(y),[...s.querySelectorAll("div button")]}let l=["\u8FD4\u56DE\u78C1\u5E26\u76D2",()=>f()];function u(){return un(n)?!1:(c("\u7A0D\u540E\u518D\u542C",n.inside?"\u5148\u56DE\u5230\u8857\u4E0A\uFF0C\u518D\u53BB\u627E\u6545\u4E8B\u91CC\u7684\u4EBA\u3002":"\u5148\u5904\u7406\u773C\u524D\u7684\u8B66\u60C5\uFF0C\u78C1\u5E26\u4F1A\u66FF\u4F60\u7559\u7740\u3002",[l]),!0)}function h(p){if(!u()){if(a.focus=p,Nn(n,p))return d(p);i({...Et[_n(n,p)],nightId:p})}}function f(){let p=He(n).length,m=c("\u6700\u540E\u4E00\u76D8\u78C1\u5E26","\u677E \u5317 \u591C \u8BDD\u3000 /\u3000\u73CD\u85CF "+p+" \xB7 5",[...Dn.map(v=>[v.name,()=>d(v.id)]),[p>=3?"\u5DE5\u4EBA\u6587\u5316\u5BAB\u3000\xB7\u3000"+(a.show!=null?"\u518D\u6F14\u4E00\u573A":"\u89E3\u9501\u8FD4\u573A"):"\u96C6\u9F50\u4E09\u4EF6\u7EAA\u5FF5\u7269\u3000\xB7\u3000\u89E3\u9501\u8FD4\u573A",()=>d("show")],...o?[["\u8857\u5934\u76F8\u673A\u3000\xB7\u3000\u51B2\u5370\u4E0E\u6295\u7A3F",o]]:[],...a.tune.length?[["\u968F\u8EAB\u542C\u3000\xB7\u3000\u5373\u5174\u5F55\u97F3",()=>x(ri.song,!0)]]:[],...a.show!=null?[["\u6211\u7684\u96EA\u591C\u660E\u4FE1\u7247",()=>co(n,s,t,f)]]:[],...a.focus?[["\u53D6\u6D88\u5E26\u8DEF\uFF0C\u4FDD\u7559\u6240\u6709\u8FDB\u5EA6",()=>{a.focus=null}]]:[]],"album-home");Dn.forEach((v,y)=>{let _=m[y],A=Un(n,v.id),b=v.ends[A?.end],R=b?"\u5DF2\u6536\u5F55":a.focus===v.id?"\u5E26\u8DEF\u4E2D":A?"\u5F85\u7EED":"\u672A\u542C";_.innerHTML=F0(v)+"<span>"+v.name+"<em></em></span><small>"+R+"</small>",_.querySelector("em").textContent=b?b[1]+"\u3000\xB7\u3000"+Et[_n(n,v.id)].name:A?Et[_n(n,v.id)].name+"\u3000\xB7\u3000"+v.paths[A.path][0]:v.pitch,b&&_.classList.add("recorded")}),m[Dn.length].disabled=p<3}function d(p){if(p==="show")return g();let m=ri[p],v=Un(n,p),y=m.ends[v?.end],_=Et[_n(n,p)].name,A=Nn(n,p),b=["\u53BB"+_+"\u3000\u2197",()=>h(p)],R=_+"\u3000\xB7\u3000"+m.voice+`

`+m.intro;if(y){A&&a.focus===p&&(a.focus=null);let I=v.paid===Math.floor(n.minutes/1440),U=nh(n,p),E=[];A||E.push(b),U&&A&&E.push([I?"\u4ECA\u5929\u5DF2\u7ED3\u8D26":"\u6536\u644A\u7ED3\u8D26\u3000\uFF0B"+U+" \u5143",()=>{uf(n,p),d(p)}]),A&&(p==="song"||p==="train"&&v.end===2)&&E.push(["\u70B9\u64AD\u3000\xB7\u3000\u6700\u540E\u4E00\u76D8\u78C1\u5E26",()=>{ai(a.tune,!0),d(p)}]),p==="song"&&E.push(["\u6362\u4E00\u6BB5\u81EA\u5DF1\u7684\u65CB\u5F8B",()=>x(m,!0)]);let D=c(y[1],m.name+"\u3000 /\u3000"+y[0]+`

`+y[2]+`

`+y[3],[...E,l]);U&&A&&I&&(D[0].disabled=!0);return}if(!A)return c(m.name,v?m.paths[v.path][0]+`

`+m.pitch+`
\u7EBF\u7D22\u5728`+_+"\uFF0C\u968F\u65F6\u53EF\u4EE5\u56DE\u6765\u7EE7\u7EED\u3002":m.pitch+`

`+_+"\u95E8\u53E3\u3000\xB7\u3000"+m.voice,[b,l]);if(!v)return c(m.name,R+`

`+O0[n.role][m.id],[...m.paths.map(([I],U)=>[I,()=>{af(n,p,U)&&h(p)}]),l]);let L=m.paths[v.path][2];if(!v.solved)return c(_,L,[[{tape:"\u63A5\u4E0A\u65AD\u6389\u7684\u66F2\u5B50",grid:"\u8BD5\u63A5\u65E7\u706F\u677F",dial:"\u8BD5\u5F00\u56DB\u4F4D\u5BC6\u7801\u9501"}[m.task],()=>x(m)],l]);let S=m.extra&&!Sa(n,m)&&hn(n,m.extra[0])==null?`

\u8FD8\u6709\u4E00\u79CD\u53EF\u80FD\uFF0C\u9700\u8981\u300C`+m.extra[2]+"\u300D\u3002\u53EF\u4EE5\u5148\u7559\u7740\u3002":"",T={tape:"\u8F6C\u8F74\u6C99\u6C99\u5730\u8F6C\u4E86\u8D77\u6765\u3002\u73B0\u5728\uFF0C\u8C01\u6765\u542C\u8FD9\u9996\u6B4C\uFF1F",grid:"\u706F\u4E1D\u4EAE\u4E86\uFF0C\u4E94\u4E2A\u540D\u5B57\u5728\u96EA\u4E0A\u6295\u51FA\u7EC6\u957F\u7684\u5F71\u5B50\u3002",dial:"\u7BB1\u5B50\u91CC\u662F\u4E00\u53E0\u5BC4\u4E0D\u51FA\u53BB\u7684\u8F66\u7968\u3002\u6700\u4E0A\u5934\u7684\u4E00\u5F20\uFF0C\u65E5\u671F\u662F\u4ECA\u5929\u3002"}[m.task]||L;c(m.name,T+S+`

\u9009\u5B9A\u540E\u5C06\u5199\u8FDB\u8FD9\u4F4D\u89D2\u8272\u7684\u7ED3\u5C40\u3002`,[...m.ends.filter((I,U)=>U!==2||Sa(n,m)).map((I,U)=>[I[0]+"\u3000\u2197",()=>{c(I[1],I[3]+`
\u6536\u5165 \uFF0B`+I[4]+" \u5143\u3000\u4EBA\u7F18 \uFF0B"+I[5],[["\u5C31\u8FD9\u4E48\u529E",()=>{if(!hf(n,p,U))return f();ai([0,2,3,4]),c(I[1],I[2]+`

`+I[3],[...He(n).length>=3?[["\u53BB\u6587\u5316\u5BAB\u8FD4\u573A",()=>h("show")]]:[],["\u770B\u770B\u8857\u4E0A\u7684\u53D8\u5316",()=>h(p)],l])}],["\u518D\u60F3\u60F3",()=>d(p)],l])}]),l])}function g(){if(He(n).length<3)return f();if(!Nn(n,"show"))return c("\u591C\u73ED\u8FD4\u573A",`\u8001\u5468\u628A\u4E09\u89D2\u67B6\u6446\u5728\u6587\u5316\u5BAB\u95E8\u53E3\u3002\u4E09\u4EF6\u7EAA\u5FF5\u7269\uFF0C\u5C31\u662F\u4E00\u5F20\u5165\u573A\u5238\u3002

`+He(n).map(m=>m.ends[hn(n,m.id)][1]).join("\u3000\xB7\u3000"),[["\u53BB\u5DE5\u4EBA\u6587\u5316\u5BAB\u3000\u2197",()=>h("show")],l]);function p(m){ff(n,m)&&co(n,s,t,f)}c(wa(n)[0],`\u8001\u5468\u95EE\uFF0C\u4ECA\u665A\u4F60\u60F3\u7559\u4E0B\u4E00\u6BB5\u58F0\u97F3\uFF0C\u8FD8\u662F\u4E00\u5F20\u7167\u7247\uFF1F

`+(He(n).length===5?"\u6240\u6709\u4EBA\u90FD\u5230\u4E86\u3002":"\u968F\u65F6\u53EF\u4EE5\u5E26\u66F4\u591A\u7EAA\u5FF5\u7269\u56DE\u6765\u3002"),[["\u5F00\u4E00\u573A\u96EA\u5730\u97F3\u4E50\u4F1A",()=>p(0)],["\u62CD\u4E00\u5F20\u8857\u574A\u5927\u5408\u5F71",()=>p(1)],...a.show!=null?[["\u770B\u660E\u4FE1\u7247",()=>co(n,s,t,f)]]:[],l])}function x(p,m=!1){let v=p.task,y={tape:"\u53CC\u5361\u5F55\u97F3\u673A",grid:"\u65E7\u5382\u706F\u677F",dial:"\u5BC4\u5B58\u7BB1 \xB7 \u5148\u65F6\u540E\u5206"},_={tape:m?"\u9009\u516B\u4E2A\u97F3\uFF0C\u5F55\u6210\u81EA\u5DF1\u7684\u78C1\u5E26\u3002":"\u7167\u7740 1 3 5 3 \u5F39\u524D\u56DB\u62CD\uFF0C\u540E\u56DB\u62CD\u4F60\u6765\u5199\u3002",grid:"\u6309\u4E0B\u5F00\u5173\u4F1A\u53CD\u8F6C\u81EA\u5DF1\u548C\u76F8\u90BB\u7684\u706F\u3002\u628A\u4E94\u76CF\u5168\u70B9\u4EAE\u3002",dial:p.paths[Un(n,p.id).path][2]};c(y[v],_[v],[[m?"\u56DE\u5230\u78C1\u5E26\u76D2":"\u56DE\u5230\u6545\u4E8B",()=>m?f():d(p.id)]]);let A=document.createElement("fieldset");A.className="machine "+v,s.querySelector("p").after(A);let b=(S,T)=>{let I=document.createElement("button");return I.textContent=S,I.onclick=T,A.append(I),I},R=document.createElement("strong");R.setAttribute("aria-live","polite"),A.append(R);function L(S){if(m)a.tune=[...S];else if(!cf(n,p.id,S))return;r(),s.close(),m?f():d(p.id)}if(v==="grid"){let T=function(){I.forEach((E,D)=>E.setAttribute("aria-pressed",!!(S&1<<D))),R.textContent=I.map((E,D)=>S&1<<D?"\u25CF":"\u25CB").join("   "),U.disabled=S!==31},S=eh,I=Aa.map((E,D)=>b(D+1,()=>{S=lf(S,D),ai([D]),T()})),U=b("\u5408\u95F8\u9001\u7535",()=>L(S));b("\u590D\u4F4D",()=>{S=eh,T()}),T()}else if(v==="dial"){let S="",T=()=>R.textContent=S.padEnd(4,"\u2013").split("").join(" ");for(let I=1;I<=10;I++)b(I%10,()=>{ai([I%5]),S.length===4&&(S=""),S+=I%10,T(),S==="0007"?L(S):S.length===4&&(R.textContent=S+" \xB7 \u518D\u8BD5\u4E00\u6B21")});b("\u6E05\u7A7A",()=>{S="",T()}),T()}else{let S=[],T=()=>{R.textContent=Array.from({length:8},(U,E)=>Aa[S[E]]||"\xB7").join(" "),I.disabled=S.length!==8};Aa.forEach((U,E)=>b(U,()=>{if(!(S.length>=8)){if(!m&&S.length<4&&E!==lo[S.length]){R.textContent="\u8FD9\u4E00\u62CD\u5E94\u5F53\u5F39 "+Aa[lo[S.length]];return}ai([E]),S.push(E),T()}}));let I=b("\u5F55\u4E0B\u8FD9\u516B\u62CD",()=>{ai(S),L(S)});b("\u9000\u4E00\u62CD",()=>{S.pop(),T()}),b("\u8BD5\u542C",()=>ai(S.length?S:m?a.tune:lo)),T()}}return{open:f,visit:d,go:h}}var Mi,ho,yf=!1;function Mf(){if(window.AudioContext){if(!Mi){Mi=new AudioContext;let n=Mi.createOscillator(),t=Mi.createOscillator(),e=Mi.createGain();ho=Mi.createGain(),ho.gain.value=0,n.type="triangle",n.frequency.value=698,t.type="sine",t.frequency.value=1.24,e.gain.value=186,t.connect(e).connect(n.frequency),n.connect(ho).connect(Mi.destination),n.start(),t.start()}Mi.resume().catch(()=>{}),Ca(!0)}}function Ca(n){!ho||yf===n||(yf=n,ho.gain.setTargetAtTime(n?.035:0,Mi.currentTime,.047))}var lr=[{title:"\u5012\u5E26\u5341\u4E8C\u79D2",pin:1,car:"\u677E A\xB76217",color:10497062,brief:"\u7EA2\u661F\u5F55\u50CF\u5385\u7684\u5BC4\u5B58\u67DC\u88AB\u64AC\u3002\u88C5\u7740\u8054\u6B22\u4F1A\u4E49\u6F14\u6B3E\u7684\u94C1\u76D2\u8FD8\u5728\uFF0C\u94B1\u5374\u4E0D\u89C1\u4E86\u3002\u6709\u4EBA\u6B63\u5F80\u8F66\u91CC\u642C\u5F55\u50CF\u673A\u3002",act:"\u6709\u4EBA\u4ECE\u67DC\u53F0\u642C\u8D70\u5F55\u50CF\u673A\uFF01",items:[["tape","\u95E8\u53E3\u76D1\u63A7\u5E26","\u5012\u5E26\u9010\u5E27\u770B","\u753B\u9762\u4E2D\u7684\u96EA\u82B1\u91CD\u590D\u4E86\u4E24\u6B21\uFF0C\u8FDE\u7A97\u5916\u843D\u4E0B\u7684\u62A5\u7EB8\u90FD\u4E00\u6837\u3002\u6709\u4EBA\u5207\u8FDB\u4E86\u5341\u4E8C\u79D2\u7684\u65E7\u753B\u9762\u3002"],["key","\u67DC\u9501","\u5237\u53D6\u9501\u5B54\u7C89\u672B","\u64AC\u75D5\u91CC\u6709\u65E7\u6F06\uFF0C\u9501\u820C\u4E0A\u5374\u6709\u4ECA\u5929\u624D\u62B9\u7684\u9EC4\u6CB9\u3002\u67DC\u95E8\u662F\u7528\u94A5\u5319\u6253\u5F00\u7684\u3002"],["paper","\u94A5\u5319\u9886\u7528\u7C3F","\u4FA7\u5149\u770B\u538B\u75D5","\u6495\u6389\u7684\u4E00\u9875\u538B\u51FA\u4E86\u201C\u4EE3\u9886\u4E8C\u53F7\u94A5\u5319\uFF0C\u9A6C\u5E86\u201D\u3002\u4E8C\u53F7\u94A5\u5319\u5F00\u7684\u662F\u5BC4\u5B58\u67DC\u3002"]],people:[["\u552E\u7968\u5458\u5C0F\u7530","\u9A6C\u5E86\u6563\u573A\u524D\u5C31\u8D70\u4E86\u3002\u4ED6\u8D70\u4EE5\u540E\u6211\u4E00\u76F4\u76EF\u7740\u76D1\u89C6\u5668\u3002","\u8C01\u80FD\u63A7\u5236\u76D1\u89C6\u5668\uFF1F","\u653E\u6620\u5BA4\u91CC\u6709\u5207\u6362\u5F00\u5173\uFF0C\u53EA\u6709\u503C\u73ED\u653E\u6620\u5458\u9A6C\u5E86\u62FF\u7740\u95E8\u94A5\u5319\u3002",0,"\u5BF9\uFF0C\u90A3\u6BB5\u6211\u770B\u4E86\u4E24\u904D\u3002\u753B\u9762\u6062\u590D\u65F6\uFF0C\u653E\u6620\u5BA4\u90A3\u4EF6\u6302\u5728\u95E8\u80CC\u540E\u7684\u519B\u5927\u8863\u4E0D\u89C1\u4E86\u3002\u9A6C\u5E86\u4ECE\u91CC\u5934\u51FA\u6765\uFF0C\u5F80\u6000\u91CC\u585E\u4E86\u6346\u94B1\u3002\u5C01\u6761\u4E0A\u9732\u7740\u4E2A\u300C\u4E49\u300D\u5B57\u3002"],["\u4E49\u6F14\u9886\u961F","\u6211\u548C\u53F8\u673A\u5435\u8FC7\u67B6\uFF0C\u4ED6\u8BF4\u4ECA\u5929\u4E00\u5B9A\u8981\u628A\u4E1C\u897F\u62FF\u56DE\u6765\u3002","\u4ED6\u6307\u7684\u662F\u4EC0\u4E48\uFF1F","\u4ED6\u501F\u7ED9\u6211\u4EEC\u7684\u5F55\u50CF\u673A\u3002\u6B20\u6761\u6211\u8FD8\u7559\u7740\uFF0C\u94C1\u76D2\u91CC\u7684\u94B1\u53EF\u4E0D\u5F52\u4ED6\u3002"]],driver:"\u53F8\u673A\u8001\u8D3A\u51FA\u793A\u4E86\u79DF\u501F\u5355\u3002\u8F66\u91CC\u53EA\u6709\u5199\u7740\u4ED6\u540D\u5B57\u7684\u5F55\u50CF\u673A\uFF0C\u4ED6\u6015\u88AB\u6263\u4E0B\u624D\u8DD1\u3002",suspects:["\u53F8\u673A\u8001\u8D3A \xB7 \u62A2\u8D70\u4E49\u6F14\u6B3E","\u653E\u6620\u5458\u9A6C\u5E86 \xB7 \u8C03\u6362\u753B\u9762\u5F00\u67DC","\u9886\u961F \xB7 \u865A\u62A5\u5931\u7A83"],question:"\u5206\u522B\u627E\u51FA\u5F00\u67DC\u6743\u9650\u548C\u4E49\u6F14\u6B3E\u53BB\u5411\u7684\u4F9D\u636E\u3002",answer:1,proof:[2,3],hint:"\u8C01\u9886\u8FC7\u80FD\u5F00\u67DC\u7684\u94A5\u5319\uFF1F\u8C01\u4EB2\u773C\u770B\u89C1\u4E49\u6F14\u6B3E\u53BB\u4E86\u54EA\u91CC\uFF1F",truth:"\u9A6C\u5E86\u7528\u9884\u5F55\u753B\u9762\u906E\u4F4F\u5F00\u67DC\u7684\u5341\u4E8C\u79D2\u3002\u9886\u7528\u7C3F\u538B\u75D5\u4E0E\u5C0F\u7530\u6539\u53E3\u540E\u7684\u76EE\u51FB\u8BC1\u8BCD\u76F8\u4E92\u5370\u8BC1\u3002\u5F55\u50CF\u673A\u53EA\u662F\u53E6\u4E00\u7B14\u503A\u3002"},{title:"\u6CA1\u6709\u4E0A\u8F66\u7684\u4EBA",pin:5,car:"\u677E A\xB71936",color:2377578,brief:"\u8FD4\u4E61\u5217\u8F66\u521A\u5F00\uFF0C\u7AD9\u53F0\u4E0A\u5374\u51FA\u73B0\u4E24\u4E2A\u76F8\u540C\u7684\u76AE\u7BB1\u3002\u8BA4\u9886\u4EBA\u8BF4\u7BB1\u91CC\u7684\u6551\u547D\u94B1\u88AB\u8C03\u4E86\u5305\u3002\u4E00\u8F86\u84DD\u8F66\u6B63\u5728\u63A5\u4EBA\u3002",act:"\u6709\u4EBA\u628A\u53E6\u4E00\u53EA\u7BB1\u5B50\u62D6\u5411\u84DD\u8F66\uFF01",items:[["case","\u68D5\u8272\u76AE\u7BB1","\u68C0\u67E5\u5939\u5C42","\u7BB1\u5E95\u7F1D\u7740\u201C\u6C88\u5BB6\u94FA\u5B50\u201D\u7684\u5E03\u7B7E\uFF0C\u5E03\u7B7E\u4E0B\u8FD8\u6709\u672A\u53D6\u51FA\u7684\u5B58\u6298\u3002"],["paper","\u6495\u788E\u7684\u7AD9\u53F0\u7968","\u62FC\u5408\u7968\u89D2","\u80CC\u9762\u5199\u7740\u201C\u7A7A\u7BB1\u653E\u957F\u6905\uFF0C\u7167\u76F8\u540E\u5404\u5206\u4E00\u534A\u201D\u3002\u843D\u6B3E\u662F\u8BA4\u9886\u4EBA\u6C88\u5947\u7684\u79C1\u4EBA\u5370\u7AE0\u3002"],["key","\u4E24\u679A\u94DC\u94A5\u5319","\u5BF9\u7167\u9F7F\u53E3","\u4E24\u628A\u94A5\u5319\u90FD\u80FD\u6253\u5F00\u8FD9\u4E2A\u7BB1\u5B50\uFF0C\u7BB1\u9501\u6CA1\u6709\u64AC\u75D5\u3002"]],people:[["\u68C0\u7968\u5458","\u6C88\u5947\u8BF4\u4ED6\u662F\u4ECE\u8F66\u7A97\u770B\u89C1\u7A83\u8D3C\u7684\u3002","\u4ED6\u68C0\u8FC7\u7968\u5417\uFF1F","\u4ED6\u53EA\u4E70\u4E86\u7AD9\u53F0\u7968\uFF0C\u8F66\u5F00\u8D70\u65F6\u4EBA\u8FD8\u5728\u957F\u6905\u65C1\u3002"],["\u7AD9\u524D\u7167\u76F8\u5458","\u7167\u7247\u662F\u6C88\u5947\u6258\u6211\u62CD\u7684\uFF0C\u4ED6\u8BF4\u8981\u7559\u4F5C\u7EAA\u5FF5\u3002","\u4ED6\u8981\u62CD\u4EC0\u4E48\uFF1F","\u8BA9\u6211\u7B49\u642C\u8FD0\u5DE5\u78B0\u5230\u7BB1\u5B50\u518D\u6309\u5FEB\u95E8\u3002",1,"\u8FD9\u7AE0\u6211\u89C1\u8FC7\u3002\u524D\u4E00\u683C\u5E95\u7247\u6211\u6CA1\u526A\uFF0C\u653E\u5927\u770B\uFF0C\u6446\u7A7A\u7BB1\u7684\u4EBA\u548C\u4E0B\u4E00\u683C\u6307\u8BA4\u642C\u8FD0\u5DE5\u7684\u4EBA\uFF0C\u5DE6\u624B\u90FD\u5C11\u4E86\u534A\u622A\u5C0F\u6307\u3002\u6C88\u5947\u521A\u624D\u5C31\u7528\u8FD9\u53EA\u624B\u7ED9\u6211\u76D6\u7684\u7AE0\u3002"]],driver:"\u84DD\u8F66\u4E0A\u662F\u63A5\u7AD9\u7684\u4EB2\u5C5E\u3002\u53E6\u4E00\u53EA\u7BB1\u91CC\u53EA\u6709\u53BB\u533B\u9662\u6362\u6D17\u7684\u68C9\u8863\u3002",suspects:["\u642C\u8FD0\u5DE5 \xB7 \u8D81\u4E71\u8C03\u5305","\u63A5\u7AD9\u53F8\u673A \xB7 \u7A83\u8D70\u73B0\u91D1","\u6C88\u5947 \xB7 \u6446\u62CD\u7D22\u8D54"],question:"\u54EA\u4E24\u4EFD\u6750\u6599\u80FD\u628A\u4E8B\u5148\u7684\u7EA6\u5B9A\u548C\u6446\u7BB1\u7684\u7ECF\u8FC7\u8FDE\u8D77\u6765\uFF1F",answer:2,proof:[1,4],hint:"\u627E\u51FA\u4E8B\u524D\u7EA6\u5B9A\u548C\u5B9E\u9645\u62CD\u6444\u7684\u8BC1\u4EBA\u3002\u6CA1\u6709\u4E58\u8F66\u53EA\u80FD\u63A8\u7FFB\u4E00\u90E8\u5206\u8BF4\u6CD5\u3002",truth:"\u6C88\u5947\u4E8B\u5148\u5728\u7968\u80CC\u5199\u4E0B\u5206\u8D26\u7EA6\u5B9A\uFF0C\u8BA9\u7167\u76F8\u5458\u6293\u62CD\u642C\u8FD0\u5DE5\u3002\u7968\u89D2\u4E0E\u5E95\u7247\u8BF4\u660E\u8FD9\u662F\u4E00\u573A\u63D0\u524D\u5E03\u7F6E\u7684\u5047\u5931\u7A83\u3002"},{title:"\u7B2C\u5341\u4E03\u5757\u624B\u724C",pin:13,brief:"\u8001\u6FA1\u5802\u7684\u84B8\u6C7D\u6563\u5C3D\uFF0C\u5341\u4E03\u53F7\u67DC\u4E2D\u7684\u91D1\u8868\u6CA1\u4E86\u3002\u67DC\u95E8\u6CA1\u574F\uFF0C\u624B\u724C\u8FD8\u62F4\u5728\u5BA2\u4EBA\u8155\u4E0A\u3002",act:"\u6709\u4EBA\u5728\u6C34\u6C9F\u8FB9\u6254\u4E0B\u4E00\u5757\u624B\u724C\uFF01",items:[["key","\u6C34\u6C9F\u91CC\u7684\u624B\u724C","\u64E6\u6389\u8868\u9762\u6C61\u57A2","\u6F06\u4E0B\u662F\u4E03\u53F7\uFF0C\u5916\u9762\u8865\u4E86\u4E00\u7B14\u201C1\u201D\u3002\u8FD9\u5757\u5047\u5341\u4E03\u53F7\u724C\u80CC\u9762\u6709\u4FEE\u8865\u5320\u4E01\u52C7\u7684\u4E09\u89D2\u94A2\u5370\u3002"],["watch","\u8868\u94FE\u65AD\u53E3","\u7528\u653E\u5927\u955C\u6BD4\u5BF9","\u65AD\u53E3\u5361\u7740\u84DD\u8272\u68C9\u7EBF\u3002\u66F4\u8863\u5BA4\u7684\u516C\u7528\u6D74\u5DFE\u4E5F\u662F\u84DD\u8272\u7684\u3002"],["paper","\u4FEE\u8865\u6536\u636E","\u5BF9\u5149\u8BFB\u80CC\u9875","\u5BA2\u4EBA\u4ECA\u5929\u53EA\u4FEE\u4E86\u76AE\u978B\uFF0C\u6CA1\u628A\u624B\u724C\u4EA4\u7ED9\u4EFB\u4F55\u4EBA\u3002"]],people:[["\u66F4\u8863\u5458","\u6211\u8BA4\u724C\u4E0D\u8BA4\u4EBA\u3002\u6234\u5341\u4E03\u53F7\u7684\u8BF4\u94A5\u5319\u4E22\u4E86\uFF0C\u6211\u66FF\u4ED6\u5F00\u7684\u67DC\u3002","\u4ED6\u624B\u91CC\u8FD8\u62FF\u7740\u4EC0\u4E48\uFF1F","\u4E00\u53EA\u9489\u978B\u7528\u7684\u5C0F\u6728\u76D2\u3002",0,"\u662F\u8FD9\u5757\u3002\u67DC\u95E8\u6253\u5F00\u7684\u65F6\u5019\uFF0C\u90A3\u4EBA\u5F80\u9489\u978B\u76D2\u91CC\u653E\u4E86\u5757\u8868\uFF0C\u94FE\u5B50\u8FD8\u5939\u5728\u76D2\u76D6\u5916\u5934\u3002\u6211\u558A\u4E86\u58F0\u300C\u4E01\u5E08\u5085\u300D\uFF0C\u4ED6\u56DE\u4E86\u5934\u3002"],["\u5931\u4E3B","\u8FDB\u95E8\u65F6\u4E01\u52C7\u8BF4\u6211\u978B\u5E95\u8981\u6389\u4E86\uFF0C\u975E\u5F97\u66FF\u6211\u9489\u4E24\u4E0B\u3002","\u4F60\u6458\u8FC7\u624B\u724C\u5417\uFF1F","\u6CA1\u6709\uFF0C\u62AC\u811A\u65F6\u4ED6\u5012\u662F\u95EE\u4E86\u6211\u7684\u67DC\u53F7\u3002"]],suspects:["\u4E01\u52C7 \xB7 \u4F2A\u9020\u624B\u724C\u9A97\u5F00\u67DC\u5B50","\u66F4\u8863\u5458 \xB7 \u62FF\u5907\u7528\u94A5\u5319\u76D7\u8868","\u5931\u4E3B \xB7 \u81EA\u5DF1\u85CF\u8868"],question:"\u8C01\u505A\u4E86\u5047\u724C\uFF0C\u8C01\u53C8\u62FF\u8D70\u4E86\u8868\uFF1F\u8BF7\u5206\u522B\u6307\u51FA\u4F9D\u636E\u3002",answer:0,proof:[0,3],hint:"\u628A\u4F2A\u9020\u7269\u548C\u5B9E\u9645\u53D6\u8D70\u624B\u8868\u7684\u4EBA\u8054\u7CFB\u8D77\u6765\uFF0C\u516C\u7528\u6D74\u5DFE\u4E0D\u5177\u6709\u552F\u4E00\u6027\u3002",truth:"\u5047\u724C\u4E0A\u7684\u94A2\u5370\u6307\u5411\u4E01\u52C7\uFF0C\u66F4\u8863\u5458\u4E5F\u76EE\u51FB\u4E86\u85CF\u8868\u8FC7\u7A0B\u3002\u503C\u73ED\u758F\u5FFD\u4E0E\u76D7\u7A83\u662F\u4E24\u4EF6\u4E8B\u3002"},{title:"\u7184\u7089\u524D\u7684\u6C7D\u7B1B",pin:7,car:"\u677E A\xB75702",color:2709066,brief:"\u94F8\u9020\u5382\u505C\u7089\u540E\u5C11\u4E86\u4E24\u5377\u94DC\u7EBF\u3002\u95E8\u536B\u542C\u89C1\u4E86\u4EA4\u73ED\u6C7D\u7B1B\uFF0C\u53EF\u503C\u73ED\u8868\u4E0A\u6839\u672C\u6CA1\u6709\u8FD9\u6B21\u4EA4\u73ED\u3002",act:"\u6709\u4EBA\u63D0\u7740\u94DC\u7EBF\u8DD1\u5411\u7EFF\u8F66\uFF01",items:[["tape","\u4F20\u8FBE\u5BA4\u5F55\u97F3\u5E26","\u56DE\u653E\u80CC\u666F\u58F0","\u6C7D\u7B1B\u540E\u6709\u590F\u5929\u7684\u8749\u58F0\u3002\u96EA\u591C\u91CC\u653E\u7684\u662F\u65E7\u5F55\u97F3\u3002"],["paper","\u51FA\u95E8\u8BC1","\u770B\u590D\u5199\u5E95\u8054","\u6B63\u8054\u5199\u7740\u201C\u5E9F\u94C1\u4E00\u8F66\uFF0C\u9001\u56DE\u6536\u7AD9\u201D\u3002\u590D\u5199\u5E95\u8054\u591A\u4E86\u4E00\u884C\u201C\u4E2D\u9014\u5378\u5728\u897F\u4E09\u6761\u4E5D\u53F7\u201D\uFF0C\u6539\u5740\u5904\u538B\u7740\u8C03\u5EA6\u5458\u8303\u5E73\u7684\u79C1\u7AE0\u3002"],["wire","\u5730\u78C5\u65C1\u94DC\u5C51","\u6BD4\u5BF9\u7EDD\u7F18\u6F06","\u7EFF\u8272\u7EDD\u7F18\u6F06\u4E0E\u5931\u7A83\u7684\u94DC\u7EBF\u76F8\u540C\uFF0C\u8F66\u66FE\u505C\u5728\u8FD9\u91CC\u3002"]],people:[["\u503C\u73ED\u95E8\u536B","\u542C\u5230\u6C7D\u7B1B\u6211\u5C31\u53BB\u4E86\u4EA4\u73ED\u5BA4\uFF0C\u56DE\u6765\u8F66\u5DF2\u7ECF\u8FC7\u53BB\u4E86\u3002","\u8C01\u50AC\u4F60\u4EA4\u73ED\uFF1F","\u8303\u5E73\u7528\u4F20\u8FBE\u5BA4\u7684\u5587\u53ED\u53EB\u6211\u8FC7\u53BB\u7684\u3002",0,"\u602A\u4E0D\u5F97\u3002\u8303\u5E73\u501F\u8D70\u4E86\u6211\u90A3\u76D8\u590F\u5929\u5382\u5E86\u7684\u5F55\u97F3\uFF0C\u8BF4\u8981\u7ED9\u5B69\u5B50\u5F55\u82F1\u8BED\u3002\u6628\u665A\u8FD8\u56DE\u6765\u65F6\uFF0C\u5E26\u5B50\u5012\u5230\u4E86\u6C7D\u7B1B\u524D\u5934\u3002"],["\u8FC7\u78C5\u5458","\u53F8\u673A\u8BF4\u8FD9\u8D9F\u53EA\u8FD0\u5E9F\u94C1\u3002","\u4ED6\u4E0B\u8F66\u9A8C\u8FC7\u8D27\u5417\uFF1F","\u4ED6\u5230\u7684\u65F6\u5019\u5E06\u5E03\u5DF2\u7ECF\u5C01\u597D\u4E86\uFF0C\u6211\u66FF\u4ED6\u7B7E\u4E86\u8FC7\u78C5\u5355\u3002"]],driver:"\u8F66\u5E95\u641C\u51FA\u4E86\u4E24\u5377\u94DC\u7EBF\u3002\u53F8\u673A\u8BF4\u5C01\u8F66\u540E\u624D\u6536\u5230\u4E00\u5F20\u6761\u5B50\uFF0C\u4E0A\u9762\u53EA\u5199\u7740\u201C\u897F\u4E09\u6761\u4E5D\u53F7\uFF0C\u8303\u5BB6\u5E93\u623F\uFF0C\u522B\u6572\u6B63\u95E8\u201D\u3002",suspects:["\u95E8\u536B \xB7 \u81EA\u5BFC\u81EA\u6F14","\u8303\u5E73 \xB7 \u4F2A\u9020\u4EA4\u73ED\u79C1\u8FD0\u94DC\u7EBF","\u53F8\u673A \xB7 \u79C1\u6362\u6536\u8D27\u5730\u70B9"],question:"\u54EA\u4E24\u5904\u72EC\u7ACB\u8BB0\u5F55\u6307\u5411\u4E86\u540C\u4E00\u4E2A\u5378\u8D27\u5730\u5740\uFF1F",answer:1,proof:[1,5],hint:"\u8C01\u5728\u5E95\u8054\u4E0A\u6539\u4E86\u8D27\u7269\u7684\u53BB\u5411\uFF1F\u62E6\u4E0B\u8F66\u540E\uFF0C\u54EA\u4EFD\u8BB0\u5F55\u80FD\u9A8C\u8BC1\u8FD9\u4E2A\u5730\u5740\uFF1F",truth:"\u8303\u5E73\u7528\u590F\u5929\u7684\u5F55\u97F3\u8C03\u5F00\u95E8\u536B\uFF0C\u4EE5\u5E9F\u94C1\u540D\u4E49\u8D70\u8D27\u3002\u51FA\u95E8\u8BC1\u5E95\u8054\u548C\u53F8\u673A\u7684\u6536\u8D27\u6761\u5199\u7740\u540C\u4E00\u4E2A\u79C1\u4EBA\u5730\u5740\u3002"},{title:"\u4E24\u7897\u4E09\u9C9C",pin:8,brief:"\u997A\u5B50\u9986\u6536\u5230\u4E00\u5F20\u5047\u949E\uFF0C\u4E24\u4E2A\u7A7F\u84DD\u8884\u7684\u987E\u5BA2\u90FD\u8BF4\u81EA\u5DF1\u4ED8\u4E86\u96F6\u94B1\u3002\u67DC\u53F0\u4E0B\u8FD8\u6709\u4E00\u5F20\u5B8C\u5168\u4E00\u6837\u7684\u7968\u5B50\u3002",act:"\u67DC\u53F0\u8FB9\u6709\u4EBA\u5F80\u7089\u5B50\u91CC\u585E\u7EB8\uFF01",items:[["paper","\u534A\u70E7\u7684\u8D26\u9875","\u4FA7\u5149\u8FA8\u5B57","\u201C\u9000\u7968\u4E24\u5F20\uFF0C\u963F\u6606\u6536\u201D\u3002\u80CC\u9762\u6284\u7740\u4E24\u5F20\u5047\u949E\u7684\u540C\u4E00\u4E2A\u6D41\u6C34\u53F7\u3002"],["case","\u627E\u96F6\u94C1\u76D2","\u68C0\u67E5\u6697\u683C","\u76D2\u5E95\u5939\u7740\u4E24\u5F20\u771F\u949E\uFF0C\u8170\u6761\u4E0A\u6709\u5F53\u65E5\u5348\u5E02\u7684\u6233\u8BB0\u3002"],["watch","\u67DC\u53F0\u95F9\u949F","\u6821\u51C6\u949F\u9762","\u95F9\u949F\u6162\u4E86\u5341\u4E94\u5206\u949F\uFF0C\u4E0D\u80FD\u9760\u62A5\u65F6\u533A\u5206\u4E24\u4E2A\u5BA2\u4EBA\u3002"]],people:[["\u7AEF\u76D8\u7684\u5C0F\u9F50","\u4E24\u684C\u90FD\u662F\u6211\u7AEF\u7684\uFF0C\u5BA2\u4EBA\u90FD\u4ED8\u7684\u6563\u94B1\u3002","\u94B1\u4EA4\u7ED9\u4E86\u8C01\uFF1F","\u90FD\u4EA4\u7ED9\u67DC\u53F0\u4E0A\u7684\u963F\u6606\u3002"],["\u5E2E\u53A8\u5B8B\u59E8","\u963F\u6606\u8BF4\u4ED6\u4ECA\u5929\u6CA1\u89C1\u8FC7\u5047\u94B1\u3002","\u5E97\u91CC\u4EE5\u524D\u6536\u8FC7\u5047\u94B1\u5417\uFF1F","\u4E0A\u5468\u5C31\u62E3\u51FA\u4E24\u5F20\uFF0C\u672C\u6765\u8981\u9001\u53BB\u94F6\u884C\u3002",0,"\u8FD9\u534A\u9875\u662F\u4E0A\u5468\u7684\uFF0C\u6211\u8BA4\u5F97\u90A3\u5757\u6CB9\u70B9\u3002\u963F\u6606\u521A\u628A\u90A3\u4E24\u5F20\u9000\u7968\u4ECE\u65E7\u8D26\u672C\u62BD\u51FA\u6765\uFF0C\u5939\u8FDB\u5348\u5E02\u7684\u8D26\u91CC\uFF0C\u8FD8\u8BA9\u6211\u7ED9\u4E24\u684C\u5BA2\u4EBA\u90FD\u7559\u4E2A\u7535\u8BDD\u3002"]],suspects:["\u5348\u5E02\u987E\u5BA2 \xB7 \u4F7F\u7528\u5047\u949E","\u5C0F\u9F50 \xB7 \u8C03\u6362\u9910\u94B1","\u963F\u6606 \xB7 \u5077\u6362\u771F\u949E\u5AC1\u7978\u987E\u5BA2"],question:"\u627E\u51FA\u65E7\u5047\u949E\u7684\u7F16\u53F7\u8BB0\u5F55\uFF0C\u4EE5\u53CA\u5B83\u4EEC\u6DF7\u5165\u5348\u5E02\u8D26\u672C\u7684\u7ECF\u8FC7\u3002",answer:2,proof:[0,4],hint:"\u8981\u8BC1\u660E\u7ECF\u624B\u7684\u662F\u540C\u4E00\u6279\u5047\u949E\uFF0C\u8FD8\u8981\u6709\u8C03\u6362\u884C\u4E3A\u7684\u76F4\u63A5\u76EE\u51FB\u3002",truth:"\u65E7\u8D26\u9875\u4E0A\u7684\u91CD\u590D\u6D41\u6C34\u53F7\u8BC1\u660E\u5047\u949E\u65E9\u5C31\u5728\u5E97\u91CC\u3002\u5B8B\u59E8\u770B\u89C1\u963F\u6606\u628A\u5B83\u4EEC\u8F6C\u8FDB\u5348\u5E02\u8D26\u672C\uFF0C\u6697\u683C\u91CC\u85CF\u7740\u6362\u51FA\u7684\u771F\u949E\u3002"},{title:"\u660E\u5929\u7684\u665A\u62A5",pin:10,car:"\u677E A\xB74028",color:6893396,brief:"\u62A5\u520A\u4EAD\u7684\u73BB\u7483\u88AB\u7838\uFF0C\u6574\u6346\u665A\u62A5\u6D88\u5931\u3002\u5947\u602A\u7684\u662F\uFF0C\u9001\u62A5\u8F66\u4ECA\u665A\u8FD8\u6CA1\u6765\uFF0C\u5730\u4E0A\u5374\u6563\u7740\u660E\u5929\u7684\u62A5\u7EB8\u3002",act:"\u6709\u4EBA\u6B63\u5728\u628A\u62A5\u6346\u585E\u8FDB\u540E\u5907\u53A2\uFF01",items:[["paper","\u5730\u4E0A\u7684\u6837\u62A5","\u6821\u5BF9\u7248\u5FC3","\u65E5\u671F\u5199\u7740\u660E\u5929\uFF0C\u7248\u5FC3\u5374\u4ECD\u662F\u6628\u5929\u7684\u9519\u5B57\u3002\u5B83\u662F\u672A\u53D1\u884C\u7684\u8BD5\u5370\u6837\u3002"],["wire","\u62A5\u6346\u624E\u7EF3","\u62C6\u5F00\u94C5\u5C01","\u7EF3\u7ED3\u91CC\u85CF\u7740\u4E00\u5F20\u5317\u95E8\u4ED3\u5E93\u7684\u591C\u95F4\u901A\u884C\u6761\uFF0C\u53EA\u51C6\u5305\u5DE5\u5934\u9646\u6D77\u9886\u7528\u3002"],["case","\u62A5\u4EAD\u6536\u6B3E\u5323","\u6838\u5BF9\u5939\u5C42","\u73B0\u91D1\u548C\u90AE\u7968\u539F\u5C01\u672A\u52A8\u3002\u88AB\u53D6\u8D70\u7684\u53EA\u6709\u5939\u7740\u539F\u59CB\u6B20\u85AA\u540D\u5355\u7684\u6837\u62A5\u3002"]],people:[["\u5370\u5237\u5DE5","\u665A\u62A5\u538B\u6839\u6CA1\u51FA\u5382\uFF0C\u4EAD\u91CC\u4E0D\u5E94\u8BE5\u6709\u4ECA\u5929\u7684\u65B0\u62A5\u3002","\u8BD5\u5370\u6837\u4EA4\u7ED9\u8C01\u4E86\uFF1F","\u6211\u628A\u5939\u7740\u6B20\u85AA\u540D\u5355\u7684\u90A3\u4EFD\u4EA4\u7ED9\u4E86\u62A5\u4EAD\uFF0C\u7B49\u8BB0\u8005\u6765\u62FF\u3002",0,"\u8FD9\u662F\u6211\u6298\u8FC7\u89D2\u7684\u90A3\u5F20\u3002\u6211\u6CA1\u6562\u8BF4\uFF0C\u7838\u7A97\u7684\u662F\u9646\u6D77\u3002\u4ED6\u628A\u540D\u5355\u5377\u5728\u62A5\u7EB8\u91CC\u9012\u7ED9\u53F8\u673A\uFF0C\u53EA\u4EA4\u4EE3\u4E86\u4E00\u53E5\u300C\u8001\u5730\u65B9\uFF0C\u522B\u7559\u7070\u300D\u3002"],["\u5356\u62A5\u4EBA","\u6211\u5728\u5916\u9762\u626B\u96EA\uFF0C\u53EA\u542C\u89C1\u4E00\u58F0\u54CD\u3002","\u6709\u6CA1\u6709\u5C11\u94B1\uFF1F","\u94B1\u90FD\u5728\uFF0C\u8FD8\u6709\u4EBA\u628A\u4E94\u6BDB\u94B1\u538B\u5728\u67DC\u53F0\u4E0A\u3002"]],driver:"\u8F66\u91CC\u641C\u5230\u4E00\u888B\u5C1A\u672A\u70E7\u6389\u7684\u6B20\u85AA\u540D\u5355\u548C\u9646\u6D77\u7B7E\u5B57\u7684\u9500\u6BC1\u6307\u4EE4\u3002\u53F8\u673A\u627F\u8BA4\u53D7\u4ED6\u6307\u4F7F\u3002",suspects:["\u9646\u6D77 \xB7 \u62A2\u8D70\u540D\u5355\u9500\u6BC1\u6B20\u85AA\u8BB0\u5F55","\u5370\u5237\u5DE5 \xB7 \u5012\u5356\u65B0\u62A5","\u5356\u62A5\u4EBA \xB7 \u79C1\u541E\u62A5\u6B3E"],question:"\u5206\u522B\u6307\u51FA\u7838\u7A97\u7684\u76EE\u51FB\u8BB0\u5F55\u548C\u9500\u6BC1\u540D\u5355\u7684\u4E66\u9762\u6307\u4EE4\u3002",answer:0,proof:[3,5],hint:"\u8C01\u4EB2\u773C\u89C1\u5230\u7838\u7A97\u7684\u4EBA\uFF1F\u8C01\u4FDD\u7559\u4E86\u6307\u4F7F\u9500\u6BC1\u540D\u5355\u7684\u51ED\u636E\uFF1F",truth:"\u8BD5\u5370\u65E5\u671F\u662F\u969C\u773C\u6CD5\u3002\u5370\u5237\u5DE5\u6307\u8BA4\u9646\u6D77\u7838\u7A97\uFF0C\u8F66\u4E0A\u8FD8\u6709\u4ED6\u7684\u9500\u6BC1\u6307\u4EE4\u3002\u6B20\u85AA\u540D\u5355\u4EA4\u56DE\u8BB0\u8005\u548C\u804C\u5DE5\u4EE3\u8868\u3002"}];var bf=[["\u9001\u62A5\u5458","\u4ECA\u665A\u7684\u62A5\u7EB8\u5370\u665A\u4E86\u3002\u6211\u5F97\u8D76\u5728\u591C\u73ED\u4E0B\u5DE5\u524D\u8DD1\u5B8C\u8FD9\u6761\u8857\u3002","\u665A\u62A5"],["\u7535\u5DE5","\u5927\u96EA\u538B\u5F2F\u4E86\u7EBF\u3002\u4F60\u770B\uFF0C\u5BB6\u5C5E\u9662\u6700\u4E0A\u5934\u90A3\u6247\u7A97\u7EC8\u4E8E\u4EAE\u4E86\u3002","\u4FDD\u9669\u4E1D"],["\u98DF\u5802\u5E08\u5085","\u591C\u73ED\u7684\u5DE5\u4EBA\u5403\u996D\u665A\uFF0C\u9178\u83DC\u9985\u513F\u5F97\u7B49\u4EBA\u5FEB\u5230\u4E86\u518D\u4E0B\u9505\u3002","\u996D\u76D2"],["\u552E\u7968\u5458","\u6211\u8FD9\u4E00\u515C\u5B50\u786C\u5E01\uFF0C\u8DD1\u4E24\u6B65\u5C31\u8DDF\u6572\u9523\u4F3C\u7684\u3002","\u6708\u7968"],["\u7EBA\u7EC7\u5DE5","\u8FD9\u53CC\u68C9\u624B\u5957\u662F\u6211\u62FF\u5382\u91CC\u5269\u7684\u6BDB\u7EBF\u7EC7\u7684\uFF0C\u6321\u98CE\u3002","\u624B\u5957"],["\u90AE\u9012\u5458","\u5FEB\u8FC7\u5E74\u4E86\uFF0C\u624B\u91CC\u8FD9\u5C01\u4FE1\u7ED5\u4E86\u534A\u4E2A\u4E2D\u56FD\u624D\u5230\u3002","\u5BB6\u4E66"],["\u4FEE\u978B\u5320","\u978B\u8DDF\u6253\u6ED1\u5C31\u6765\u627E\u6211\uFF0C\u9489\u4E24\u5757\u80F6\u76AE\uFF0C\u5F00\u6625\u90FD\u78E8\u4E0D\u574F\u3002","\u978B\u57AB"],["\u836F\u623F\u5B66\u5F92","\u6765\u53D6\u836F\u7684\u5927\u7237\u5FD8\u4E86\u5E26\u773C\u955C\uFF0C\u6211\u628A\u7528\u91CF\u5168\u5199\u6210\u4E86\u5927\u5B57\u3002","\u836F\u5305"],["\u5C0F\u5B66\u8001\u5E08","\u653E\u5047\u524D\u5B69\u5B50\u4EEC\u753B\u4E86\u5EA7\u57CE\uFF0C\u8FDE\u70DF\u56F1\u4E0A\u7684\u767D\u6C7D\u90FD\u753B\u8FDB\u53BB\u4E86\u3002","\u753B\u518C"],["\u7167\u76F8\u5E08\u5085","\u96EA\u8D8A\u5927\uFF0C\u51B2\u51FA\u6765\u7684\u76F8\u7247\u8D8A\u4EAE\u3002\u5C0F\u5FC3\u522B\u628A\u5E95\u7247\u6298\u4E86\u3002","\u76F8\u7247"],["\u9505\u7089\u5DE5","\u6696\u6C14\u7BA1\u5B50\u4E00\u54CD\uFF0C\u6211\u5C31\u77E5\u9053\u8FD9\u4E00\u7089\u7164\u70E7\u900F\u4E86\u3002","\u6273\u624B"],["\u653E\u6620\u5458","\u7535\u5F71\u6563\u573A\u4E86\uFF0C\u6709\u4E2A\u5C0F\u5B69\u8FD8\u5750\u5728\u524D\u6392\u7B49\u7247\u5C3E\u66F2\u3002","\u5F55\u50CF\u5E26"]],B0="\u9AD8\u5B8B\u59DC\u66F9\u6881\u8C22\u5173\u90B1\u987E\u8D75\u738B\u5B59\u94B1\u5F6D\u53F2\u80E1\u4E8E\u90B5\u66F2\u5468\u674E\u77F3\u90D1\u5F90\u9A6C\u79E6\u7530\u59DA\u7A0B\u82CF\u5510\u6768\u90ED\u6C64\u5434\u97E9",z0=["\u5E08\u5085","\u59D0","\u53D4","\u54E5"],Hn=n=>B0[n.id]+z0[n.id%4],cr=n=>bf[n.id%bf.length],uo=n=>Xt[(n.id*17+33)%Xt.length];function fo(n){if(n.drive||n.inside)return;let t,e=3.45;for(let i of n.people){if(i.hidden)continue;let s=Math.hypot(n.x-i.x,n.z-i.z);if(s<3.45&&(i.hurtUntil>n.minutes||n.meeting?.person===i.id))return i;s<e&&(t=i,e=s)}return t}function oh(n,t,e){return!t||t.hidden||n.drive||n.inside||Math.hypot(t.x-n.x,t.z-n.z)>3.5?"\u8D70\u8FD1\u4E00\u70B9\u518D\u804A\u5427\u3002":(t.rest=3,t.angle=Math.atan2(n.x-t.x,n.z-t.z),e==="accept"&&n.delivery==null&&!n.sent.includes(t.id)?(n.delivery=t.id,"\u6536\u4E0B"+cr(t)[2]+"\uFF0C\u9001\u5230"+uo(t).name+"\u5BA4\u5185\u3002"):e==="greet"&&!n.met.includes(t.id)?(n.met.push(t.id),n.rep++,Hn(t)+"\u8BB0\u4F4F\u4E86\u4F60\u3002\u4EBA\u7F18 +1"):"\u8DEF\u6ED1\uFF0C\u6162\u70B9\u8D70\uFF01")}function Sf(n){return n.delivery==null||n.inside?.key!==uo({id:n.delivery}).key?"\u8BF7\u9001\u5230\u7EA6\u597D\u7684\u5730\u65B9\u3002":(n.sent.push(n.delivery),n.delivery=null,n.rep+=2,n.cash+=8,"\u6536\u4EF6\u4EBA\u7B7E\u4E86\u5B57\u3002\u8DD1\u817F\u8D39 +8 \u5143\uFF0C\u4EBA\u7F18 +2")}var Oe=(n,t=n.angle??0)=>({x:n.x,z:n.z,angle:t,w:1.02,l:2.31}),Ge=(n,t=.4)=>({x:n.x,z:n.z,r:t});function rh(n,t,e){let i=Math.cos(n.angle),s=Math.sin(n.angle);return n.w*Math.abs(t*i-e*s)+n.l*Math.abs(t*s+e*i)}function Ce(n,t){let e=n.x-t.x,i=n.z-t.z;if(n.r&&t.r)return e*e+i*i<(n.r+t.r)**2;if(n.r||t.r){let s=n.r?t:n,r=Math.cos(s.angle),o=Math.sin(s.angle);return Math.max(0,Math.abs(e*r-i*o)-s.w)**2+Math.max(0,Math.abs(e*o+i*r)-s.l)**2<(n.r||t.r)**2}if(Math.abs(e)>8||Math.abs(i)>8)return!1;for(let s of[n,t]){let r=Math.cos(s.angle),o=Math.sin(s.angle),a=s===n?t:n;if(Math.abs(e*r-i*o)>=s.w+rh(a,r,o)||Math.abs(e*o+i*r)>=s.l+rh(a,o,-r))return!1}return!0}var Ra=new Map;function wf(n,t){return Math.floor(n/6)*100+Math.floor(t/6)}function xs(n){let t=wf(n.x,n.z);Ra.has(t)||Ra.set(t,[]),Ra.get(t).push(n)}for(let n of[-60,-20,20,60])for(let t of[-60,-20,20,60])for(let e=0;e<4;e++){let i=e*Math.PI/2,s=Math.cos(i),r=Math.sin(i),o=(a,c)=>({x:n+r*(12+c)+s*a,z:t+s*(12+c)-r*a});xs({...o(ba(n,t,e),0),r:.16}),xs({...o(7,-.48),r:.17}),e%2===0&&xs({...o(0,0),r:.14}),!e&&!(n===60&&t===-20)&&xs({...o(1.129,-2.966),angle:-.213,w:1,l:.24})}for(let n of Xt){if(n.id===0||n.id===5)for(let t of[-1,1])for(let e of[.223,.45])xs({x:n.x+t*e*(n.big?16:8.097),z:n.z+.656,r:.32});if(n.id===9)for(let t of[-1,1])xs({x:n.x+t*1.706,z:n.z-.893,angle:0,w:.71,l:.71});n.id===3&&xs({x:n.x-2.486,z:n.z+1,r:.5})}function ah(n){if(Ce(n,nr))return!0;let t=wf(n.x,n.z);for(let e=-100;e<=100;e+=100)for(let i=-1;i<=1;i++){let s=Ra.get(t+e+i);if(s){for(let r of s)if(Ce(n,r))return!0}}return!1}function Fn(n,t,e){let i=n.duty?.fugitive;if(i&&e!==i&&Ce(t,i))return"\u6D89\u6848\u8F66\u8F86";if(ah(t))return"\u8DEF\u8FB9\u8BBE\u65BD";if(!n.drive&&e!==n.car&&Ce(t,Oe(n.car)))return n.role===0?"\u8B66\u8F66":"\u51FA\u79DF\u8F66";for(let s of n.traffic)if(s!==e&&Ce(t,s))return"\u6765\u8F66";for(let s of n.people)if(!s.hidden&&s!==e&&Ce(t,s))return"\u884C\u4EBA";return""}function lh(n){if(n.met??=[],n.sent??=[],n.visited??=[],n.memories??=[],n.people&&n.traffic)return;n.people=[],n.traffic=[];let t=e=>!Fn(n,e)&&!Ce(n.drive?Oe(n):Ge(n),e);for(let e=0;e<12;e++){let i=e%2===0,s=e%4<2?1:-1,r=(Math.floor(e/4)-1)*40+(i?-3:3)*s;for(let o=0;o<140;o+=6){let a=(e*37+o+7)%144-72,c={...Oe({x:i?a:r,z:i?r:a},i?s*Math.PI/2:s>0?0:Math.PI),horizontal:i,lane:r,dir:s,speed:4.7+e%4};if(t(c)){n.traffic.push(c);break}}}for(let e=0;e<36;e++){let i=e%2===1,s=e%4<2?1:-1,r=(Math.floor((e+4)%12/4)-1)*40+s*9.82;for(let o=0;o<140;o+=3){let a=(e*31+o+53)%144-72,c={id:e,x:i?a:r,z:i?r:a,r:.4,horizontal:i,dir:s,angle:0,step:0,rest:0,wait:0,lane:r};if(e===0&&!o&&Object.assign(c,{x:n.drive?-2.23:.67,z:n.drive?-1.74:-2.58,angle:n.drive?.87:-.275,rest:14,lane:9.82}),t(c)){n.people.push(c);break}}}}function gs(n,t,e){return!Fn(n,t,e)&&!Ce(t,n.drive?Oe(n):Ge(n))}function Tf(n,t,e){for(let i of n.traffic){if(i.crashed>n.time){i.braking=!0;continue}let s=i.horizontal?"x":"z",r=i.horizontal?"z":"x";i.lane??=i[r];let o=i.lane,a=Math.abs(n.car[s]-i[s]);if(!n.drive&&a<18){let h=rh(Oe(n.car),i.horizontal?0:1,i.horizontal?1:0)+1.24,f=Math.round(o/40)*40,d=Math.sign(o-f),g=n.car[r]+h*d,x=n.car[r]-h*d;if(Math.abs(n.car[r]-o)<h){let p=Math.abs(g-f)<7.33?g:x;o+=(p-o)*Math.min(1,(18-a)/10)}}let c=Math.max(-t*3,Math.min(t*3,o-i[r])),l={...i,[s]:i[s]+i.dir*t*i.speed,[r]:i[r]+c};Math.abs(l[s])>77&&(l[s]=-77*i.dir);let u={...l,[s]:l[s]+i.dir*1.62};i.braking=!gs(n,l,i)||!gs(n,u,i),i.braking?c&&gs(n,{...i,[r]:l[r]},i)&&(i[r]=l[r]):(i[s]=l[s],i[r]=l[r])}for(let i of n.people){if(i.moving=!1,i.hurtUntil>n.minutes)continue;if(!i.hidden&&n.drive&&n.duty?.signal&&Math.hypot(i.x-n.x,i.z-n.z)<5.4){let l=Math.atan2(i.x-n.x,i.z-n.z);for(let u of[0,.81,-.81,1.4,-1.4]){let h=l+u,f=Ge({x:i.x+Math.sin(h)*t*3.5,z:i.z+Math.cos(h)*t*3.5}),d=g=>Math.abs(g-Math.round(g/40)*40);if(!(Math.min(d(f.x),d(f.z))>11.4||!gs(n,f,i))){Object.assign(i,{x:f.x,z:f.z,moving:!0,angle:h,path:null,step:i.step+t*3.5}),i.rest=.7;break}}if(i.moving)continue}if(i.rest>0){i.rest-=t;continue}if(i.checkAt==null||n.minutes>=i.checkAt){i.checkAt=n.minutes+3;let l=or(i,n);(i.plan?.key!==l.key||i.plan?.indoors!==l.indoors)&&(i.plan=l,i.path=null)}if(i.hidden&&i.at===i.plan.key&&i.plan.indoors||i.hidden&&!gs(n,i,i))continue;i.hidden=!1;let s=Xt[i.plan.key].approach;if(Math.hypot(i.x-s.x,i.z-s.z)<1.45){i.at=i.plan.key,i.hidden=i.plan.indoors,i.rest=1.5,i.angle=Xt[i.at].face>0?Math.PI:0;continue}for(i.at=null,i.path?.length||(i.path=e(i,s));i.path.length&&Math.hypot(i.x-i.path[0].x,i.z-i.path[0].z)<.26;)i.path.shift();let r=i.path[0]??s,o=Math.atan2(r.x-i.x,r.z-i.z),a=t*(1.45+i.id%5*.14),c=i.id%2?1:-1;for(let l of[0,.86*c,-.86*c,1.48*c,-1.48*c]){let u=o+l,h=Ge({x:i.x+Math.sin(u)*a,z:i.z+Math.cos(u)*a}),f=d=>Math.abs(d-Math.round(d/40)*40);if(!(Math.min(f(h.x),f(h.z))>11.45||!gs(n,h,i))){i.angle=u,i.x=h.x,i.z=h.z,i.step+=a,i.moving=!0,l?i.wait+=t:i.wait=0;break}}i.moving||(i.wait+=t),i.wait>1.15&&(i.path=e({...i,car:n.drive?null:n.car,people:n.people.filter(l=>l!==i),traffic:n.traffic},s,!0),i.wait=0,i.rest=.45)}}function Ef(n){for(let t of n.people)t.hidden=!0;for(let t of n.people){t.plan=or(t,n),t.path=null,t.wait=t.rest=0,t.checkAt=n.minutes+3,t.hidden=!0,t.at=t.plan.indoors?t.plan.key:or(t,{minutes:n.minutes+1440-100}).key;let e=Xt[t.at].approach;if(t.x=e.x,t.z=e.z,!t.plan.indoors){for(let i of[0,1.12,-1.12,2.24,-2.24,3.36,-3.36])if(t.x=e.x+i,gs(n,t,t)){t.hidden=!1;break}}}}var po=13,ch=1.8,ye=n=>lr[n.duty?.id],xe=n=>Et[ye(n)?.pin],We=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),Wn=n=>!!n.duty&&!n.duty.closed&&n.role===0,Re=n=>Wn(n)&&n.duty.phase==="chase";function hh(n){n.role===0&&(n.records??={},n.duty||Pa(n,0,!1))}function Pa(n,t,e=!0){return n.role!==0||n.heat||!lr[t]||n.duty?.phase==="act"||Re(n)?!1:(n.duty&&(n.records[n.duty.id]=n.duty),n.duty=n.records[t]??{id:t,phase:"call",seen:[],asked:[],revised:!1,errors:0,tries:0},delete n.records[t],n.duty.pinned=e,!0)}function Gn(n){let t=xe(n);if(!t)return[];let e=Math.sign(t.z-Math.round(t.z/40)*40);return[[-2.6,.5],[0,-1.35],[2.7,.35],[-4.45,-.9],[4.5,-.8]].map(([i,s],r)=>({x:t.x+i,z:t.z+e*s,frontX:t.x+i,name:uh(n,r),slot:r}))}var uh=(n,t)=>t<3?ye(n).items[t][1]:t<5?ye(n).people[t-3][0]:"\u8F66\u5185\u7B14\u5F55";function hr(n,t){let e=n.duty,i=ye(n);if(!e.seen.includes(t))return"";if(t===5)return i.driver;if(t<3)return i.items[t][3];let[,s,,r,o,a]=i.people[t-3];return s+(e.asked.includes(t)?" "+r:"")+(o!=null&&e.revised?`
\u8865\u5145\u7B14\u5F55\u3000`+a:"")}var $e=n=>Wn(n)&&!n.heat&&!n.inside&&!n.drive&&We(xe(n),n)<8.5&&!["call","act","chase"].includes(n.duty.phase);function mo(n,t,e,i){let s=n.duty;if(!$e(n)||!Gn(n)[t]||We(n,Gn(n)[t])>3.25)return"\u8BF7\u4E0B\u8F66\u8D70\u8FD1\u76EE\u6807\u3002";if(e==="collect")return s.seen.includes(t)||s.seen.push(t),hr(n,t);if(t<3||!s.seen.includes(t))return"\u5148\u4E86\u89E3\u73B0\u573A\u60C5\u51B5\u3002";let r=ye(n).people[t-3];return e==="ask"?(s.asked.includes(t)||s.asked.push(t),r[3]):!s.asked.includes(t)||!s.seen.includes(i)?"\u5148\u8FFD\u95EE\u5E76\u6536\u96C6\u76F8\u5173\u7269\u8BC1\u3002":r[4]!==i?"\u300C\u8FD9\u4E2A\u6211\u89E3\u91CA\u4E0D\u4E86\u3002\u300D\u8FD9\u4EF6\u7269\u8BC1\u548C\u521A\u624D\u7684\u8BDD\u5BF9\u4E0D\u4E0A\uFF0C\u8BF7\u5148\u6838\u5BF9\u8BB0\u5F55\u3002":(s.revised=!0,r[5])}function go(n){let t=n.duty;return t.phase==="call"||t.phase==="act"?"\u5148\u5230\u73B0\u573A\u89C2\u5BDF\u6848\u53D1\u7ECF\u8FC7":[0,1,2].every(e=>t.seen.includes(e))?t.asked.length<2?"\u4E24\u540D\u8BC1\u4EBA\u90FD\u8981\u8FFD\u95EE":t.revised?ye(n).car&&!t.seen.includes(5)?"\u8FD8\u9700\u622A\u505C\u8F66\u8F86\uFF0C\u6838\u5B9E\u53F8\u673A\u8BF4\u6CD5":"":"\u5411\u6709\u7591\u70B9\u7684\u8BC1\u4EBA\u51FA\u793A\u76F8\u5173\u7269\u8BC1\uFF0C\u53D6\u5F97\u8865\u5145\u7B14\u5F55":"\u73B0\u573A\u8FD8\u6709\u672A\u68C0\u9A8C\u7684\u7269\u4EF6"}function Af(n,t,e,i){if(!Wn(n)||n.heat||go(n))return!1;let s=n.duty,r=ye(n);return t!==r.answer||e===i||![e,i].every(o=>r.proof.includes(o))?(s.errors++,!1):(s.closed=!0,s.pinned=!1,s.reward=Math.max(16,36-s.errors*4-(s.tries>1?4:0)),n.cash+=s.reward,n.rep+=5,!0)}function k0(n){let t=n.duty,e=xe(n);if(t.elapsed=0,t.phase="act",t.pinned=!0,!ye(n).car)return;let i=Math.round(e.z/40)*40,s=Math.abs(e.x)>40?-1:Math.sign(e.x),r=Math.abs(e.x)>40?40:s*40,o=i===0?t.id%2?40:-40:0,a=[[r,i],[r,o],[0,o],[0,i],[r,i]];for(let c of[6,9,3,0,-3,-6,-9]){let l=Oe({x:e.x+c*s,z:i},s*Math.PI/2);if(!(Fn(n,l)||Ce(l,n.drive?Oe(n):Ge(n)))){t.fugitive={...l,path:a,corner:0},t.tries++;return}}t.phase="call"}function Cf(n){return!Wn(n)||n.heat||n.inside||!n.drive||n.duty.phase!=="lost"||!n.duty.asked.length?!1:(n.duty.phase="call",!0)}function Ia(n){let t=n.duty;t.phase="lost",t.route=null,t.fugitive=null,t.follow=!1,t.signal=!1}function Rf(n){return!Re(n)||!n.drive||n.heat?!1:(n.duty.signal=!n.duty.signal,!0)}function If(n,t,e){if(n.role!==0||n.inside||!n.duty)return;if(!n.heat&&e&&!n.duty.pinned&&(n.duty.phase==="call"||n.duty.closed)){let l=lr.findIndex((u,h)=>h!==n.duty.id&&!n.records[h]&&We(Et[u.pin],n)<9);l>=0&&Pa(n,l,!1)}if(!Wn(n))return;let i=n.duty;if(n.heat){i.fugitive&&Ia(n);return}if(i.phase==="call"&&(i.pinned||e)&&We(xe(n),n)<12){k0(n);return}if(i.phase==="act"){if(i.elapsed+=t,i.elapsed<4.6)return;i.phase=i.fugitive?"chase":"scene",Object.assign(i,{elapsed:0,lock:0,gap:0,follow:!1,signal:!1})}if(!Re(n))return;i.elapsed+=t;let s=i.fugitive,[r,o]=s.path[s.corner],a=Math.hypot(s.x-r,s.z-o);if(a<.01)s.corner=s.corner===4?1:s.corner+1;else{let l=Math.atan2(r-s.x,o-s.z),u=a<4?5:8.25+Math.sin(i.elapsed*1.19)*1.55,h=Math.min(a,u*t),f=Oe({x:s.x+Math.sin(l)*h,z:s.z+Math.cos(l)*h},l);!Fn(n,f,s)&&!Ce(f,n.drive?Oe(n):Ge(n))&&Object.assign(s,f)}let c=We(n,s);i.gap=c>44?i.gap+t:0,n.drive||(i.signal=i.follow=!1),i.lock=i.signal&&c<=po&&i.elapsed>1.6?i.lock+t:Math.max(0,i.lock-t*1.5),i.lock>=ch?(i.phase="scene",i.route=null,i.seen.push(5),i.signal=i.follow=!1,i.fugitive=null):(i.gap>3.6||i.elapsed>38)&&Ia(n)}var V0=["\u2460","\u2461","\u2462","\u7532","\u4E59","\u8F66"],H0={tape:'<rect x="8" y="8" width="94" height="56" rx="4"/><rect x="14" y="15" width="82" height="33" rx="2"/><circle cx="33" cy="31" r="12"/><circle cx="76" cy="31" r="12"/><path d="M33 22v18M24 31h18M76 22v18M67 31h18M19 56h71"/>',key:'<circle cx="28" cy="31" r="19"/><circle cx="24" cy="31" r="6"/><path d="M47 26h51v20h-9v-7h-7v9h-8V36H47M58 30h33"/>',wire:'<ellipse cx="46" cy="35" rx="34" ry="22"/><ellipse cx="46" cy="35" rx="28" ry="17"/><ellipse cx="46" cy="35" rx="22" ry="12"/><path d="M46 57h43l13-15M46 23l35-9h18"/>',case:'<rect x="9" y="20" width="91" height="42" rx="4"/><path d="M41 20V10h28v10M9 37h91M24 21v40M85 21v40"/><rect x="48" y="33" width="13" height="12"/>',watch:'<circle cx="55" cy="35" r="29"/><circle cx="55" cy="35" r="24"/><path d="M55 17v18l16 7M55 11v4M31 35h6M75 35h4M55 55v4"/>',paper:'<path d="M18 6h59l14 14v43H18zM77 6v14h14M28 19h35M28 28h51M28 37h32M28 46h30M28 54h20"/><circle cx="74" cy="47" r="11"/><path d="M66 46h16M73 39v16"/>',person:'<circle cx="55" cy="30" r="17"/><path d="M36 22q2-23 19-20q18-1 20 20zM21 66q4-20 24-20l10 11 10-11q19 0 24 20M48 29v2M62 29v2M50 38h10"/>'};function Pf(n,{popup:t,stop:e,navigate:i,seat:s,go:r,dialog:o}){let a=n.duty,c=ye(n),l=(v,y,_,A)=>{t(v,y,_),o.classList.add("dossier"),A&&o.querySelector("p").insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 110 70">'+H0[A]+"</svg>")},u=["\u8FD4\u56DE\u6848\u5377",d],h=v=>V0[v]+"\u3000"+uh(n,v);function f(){l("\u677E\u5317\u5206\u5C40 \xB7 \u503C\u73ED\u7C3F","\u6362\u6848\u65F6\u4FDD\u7559\u5404\u6848\u7684\u8C03\u67E5\u8FDB\u5EA6\u3002\u5DF2\u7ED3\u6848\u7684\u5377\u5B97\u53EF\u968F\u65F6\u56DE\u770B\u3002",lr.map((v,y)=>[(y===a.id?"\u5F53\u524D":n.records[y]?.closed?"\u5DF2\u7ED3":n.records[y]?"\u5728\u67E5":v.car?"\u8FFD\u8F66":"\u52D8\u67E5")+"\u30000"+(y+1)+"\u3000"+v.title,()=>{Pa(n,y),r()}]))}function d(){e();let v=[];if(a.closed)return l("\u7ED3\u6848 \xB7 "+c.title,c.truth+`

\u5956\u52B1 `+a.reward+" \u5143\uFF0C\u4EBA\u7F18 +5\u3002\u8865\u67E5 "+a.errors+" \u6B21\u3002",[["\u67E5\u770B\u5176\u4ED6\u6848\u4EF6",f],["\u7FFB\u9605\u8BC1\u636E",p]]);let y=Re(n)||a.phase==="act",_=go(n)||"\u8BC1\u636E\u9F50\u5168\uFF0C\u53EF\u4EE5\u63D0\u4EA4\u63A8\u65AD\u3002";!n.heat&&!n.inside?a.phase==="call"?v.push([c.car&&!n.drive?"\u9A7E\u9A76\u8B66\u8F66\u51FA\u8B66":"\u524D\u5F80\u73B0\u573A \xB7 "+xe(n).name,()=>{if(a.pinned=!0,c.car&&!n.drive&&!s())return i({...n.car,name:"\u8B66\u8F66",frontX:n.car.x});i({...xe(n),dispatch:!0})}]):(a.phase==="lost"&&(_="\u8F66\u8F86\u8DDF\u4E22\u4E86\u3002\u8FFD\u95EE\u4E00\u4F4D\u73B0\u573A\u8BC1\u4EBA\u540E\uFF0C\u53EF\u6839\u636E\u8F66\u724C\u91CD\u65B0\u5E03\u63A7\u3002",a.asked.length&&v.push([n.drive?"\u6309\u8F66\u724C\u91CD\u65B0\u5E03\u63A7":We(n,n.car)<=4?"\u4E0A\u8B66\u8F66\u91CD\u65B0\u5E03\u63A7":"\u627E\u5230\u8B66\u8F66\u518D\u5E03\u63A7",()=>{if(!n.drive&&!s())return i({...n.car,name:"\u8B66\u8F66",frontX:n.car.x});Cf(n)&&i({...xe(n),dispatch:!0})}])),Re(n)&&(_="\u9A7E\u9A76\u8B66\u8F66\u9760\u8FD1\u76EE\u6807\u3002\u70B9\u300C\u9E23\u7B1B\u300D\u5E76\u4FDD\u6301\u5728 13 \u7C73\u5185 1.8 \u79D2\u3002\u53EF\u624B\u52A8\u9A7E\u9A76\u6216\u70B9\u300C\u8DDF\u8F66\u300D\u8F85\u52A9\u8FFD\u8E2A\u3002"),Re(n)&&v.push(["\u4E2D\u6B62\u8FFD\u8F66\uFF0C\u56DE\u73B0\u573A\u67E5\u7EBF\u7D22",()=>{Ia(n),i({...xe(n),field:!0})}]),!y&&n.drive&&We(n,xe(n))<8.5&&v.push(["\u505C\u8F66\u4E0B\u8F66\u52D8\u67E5",()=>{s()&&d()}]),!y&&!$e(n)&&v.push(["\u8FD4\u56DE\u6848\u53D1\u5730 \xB7 "+xe(n).name,()=>i({...xe(n),field:!0})]),!y&&$e(n)&&v.push(["\u52D8\u67E5\u4E0E\u95EE\u8BE2",g]),!y&&a.phase!=="lost"&&!go(n)&&v.push(["\u63D0\u4EA4\u63A8\u65AD",()=>m()])):_=n.heat?"\u5148\u5904\u7406\u81EA\u5DF1\u7684\u8B66\u60C5\u3002":"\u51FA\u95E8\u540E\u53EF\u7EE7\u7EED\u8C03\u67E5\u3002",a.seen.length&&v.push(["\u7FFB\u9605\u8BC1\u636E \xB7 "+a.seen.length,p]),!y&&!n.heat&&v.push(["\u5207\u6362\u6848\u4EF6 \xB7 \u503C\u73ED\u7C3F",f]),l("\u5377\u5B97 0"+(a.id+1)+"\u3000"+c.title,xe(n).name+(c.car?"\u3000"+c.car:"")+`
`+c.brief+`

`+_,v)}function g(){if(!$e(n))return d();let v=Gn(n).map((y,_)=>[((_<3?a.seen.includes(_):a.asked.includes(_))?"\u2713 ":"\u3000")+h(_)+" \xB7 "+(_<3?"\u68C0\u9A8C":"\u8BE2\u95EE"),()=>{We(y,n)>3.25?i(y):x(_)}]);l("\u73B0\u573A \xB7 "+xe(n).name,"\u53EF\u81EA\u7531\u9009\u62E9\u8C03\u67E5\u987A\u5E8F\u3002\u8D70\u8FD1\u8BC1\u4EBA\uFF0C\u8FFD\u95EE\u540E\u8BD5\u7740\u7528\u7269\u8BC1\u6838\u5BF9\u8BF4\u6CD5\u3002",[...v,u])}function x(v){if(!$e(n)||We(n,Gn(n)[v])>3.25)return d();if(v<3){let[A,b,R]=c.items[v],L=a.seen.includes(v)?[]:[[R,()=>{mo(n,v,"collect"),x(v)}]];return l(h(v),hr(n,v)||"\u73B0\u573A\u63D0\u53D6 \xB7 "+b+`
\u5C1A\u672A\u68C0\u9A8C\u3002`,[...L,["\u7EE7\u7EED\u52D8\u67E5",g],u],A)}let y=c.people[v-3];mo(n,v,"collect");let _=[];a.asked.includes(v)?a.revised||_.push(["\u51FA\u793A\u7269\u8BC1",()=>{let A=a.seen.filter(b=>b<3);l("\u6838\u5BF9\u53E3\u4F9B",A.length?hr(n,v):"\u5148\u68C0\u9A8C\u4E00\u4EF6\u73B0\u573A\u7269\u8BC1\u3002",[...A.map(b=>[h(b),()=>l(y[0]+" \xB7 \u56DE\u5E94",mo(n,v,"show",b),[["\u7EE7\u7EED\u95EE\u8BE2",()=>x(v)],["\u7EE7\u7EED\u52D8\u67E5",g],u],"person")]),["\u7EE7\u7EED\u52D8\u67E5",g],u])}]):_.push(["\u8FFD\u95EE \xB7 "+y[2],()=>{mo(n,v,"ask"),x(v)}]),l(h(v),hr(n,v),[..._,["\u7EE7\u7EED\u52D8\u67E5",g],u],"person")}function p(){l("\u8BC1\u7269\u4E0E\u7B14\u5F55",a.seen.slice().sort().map(v=>h(v)+`
`+hr(n,v)).join(`

`),[...!a.closed&&!go(n)?[["\u63D0\u4EA4\u63A8\u65AD",()=>m()]]:[],u])}function m(v,y){if(v==null)return l("\u8C01\u8BE5\u4E3A\u8FD9\u4EF6\u4E8B\u8D1F\u8D23\uFF1F","\u9009\u5B9A\u63A8\u65AD\u540E\uFF0C\u9700\u6307\u51FA\u4E24\u4EFD\u80FD\u76F8\u4E92\u5370\u8BC1\u7684\u6750\u6599\u3002",[...c.suspects.map((_,A)=>[_,()=>m(A)]),["\u590D\u6838\u6750\u6599",p],u]);l(y==null?"\u9009\u62E9\u7B2C\u4E00\u4EFD\u8BC1\u636E":"\u9009\u62E9\u7B2C\u4E8C\u4EFD\u8BC1\u636E",c.suspects[v]+`
`+c.question+(y!=null?`
\u5DF2\u9009\u3000`+h(y):""),[...a.seen.filter(_=>_!==y).sort().map(_=>[h(_),()=>{if(y==null)return m(v,_);if(Af(n,v,y,_))return d();l("\u9000\u56DE\u8865\u67E5",`\u73B0\u6709\u63A8\u65AD\u548C\u6240\u9009\u6750\u6599\u4E0D\u80FD\u5F62\u6210\u5B8C\u6574\u7684\u8BC1\u636E\u94FE\u3002

`+c.hint,[["\u91CD\u8BFB\u8BC1\u636E",p],u])}]),u])}return{board:d,visit:x,survey:g}}function ur(n,t,e){n.heat=Math.min(3,n.heat+t),n.crime=n.time;let i=Math.abs(Math.round(n.z/40)*40-n.z),r=Math.abs(Math.round(n.x/40)*40-n.x)>=11.5||i<11.5&&Math.abs(Math.sin(n.angle))>.707,o=r?n.x:n.z,a=r?Math.sin(n.angle):Math.cos(n.angle),c=Math.abs(a)>.4&&Math.abs(o-20*Math.sign(a))<76?-Math.sign(a):o>0?-1:1;n.patrol??={x:n.x+(r?20*c:0),z:n.z+(r?0:20*c),path:[{x:n.x,z:n.z}]};let l=n.patrol;Object.assign(l,{lost:0,reason:e}),l.dispatched||(l.dispatched=!0,l.arrival=n.time+(e==="\u649E\u4F24\u884C\u4EBA"?5:e==="\u4EA4\u901A\u4E8B\u6545"?1.6:0),l.angle=Math.atan2(n.x-l.x,n.z-l.z),l.cruiser=n.drive&&!Fn(n,Oe(l)))}var fh=n=>24+12*n.heat;function xo(n,t){let e=Math.min(fh(n),n.cash);return t&&(n.cash-=e,Object.assign(n,{x:26,z:-6,drive:!1,runup:0})),n.heat=0,n.patrol=null,t?"\u5E26\u56DE\u6D3E\u51FA\u6240\uFF0C\u5B9E\u7F34 "+e+" \u5143\u3002":"\u6446\u8131\u8FFD\u6355\u3002\u8857\u574A\u8FD8\u8BB0\u5F97\u8FD9\u4EF6\u4E8B\u3002"}var dh=n=>4+n.heat*1.5;function Lf(n,t,e){let i=n.patrol;if(n.time<i.arrival)return;let s=n.x-i.x,r=n.z-i.z,o=Math.hypot(s,r);if(o<(n.drive?i.cruiser?4.7:2.65:1.7))return xo(n,!0);let a=o<24+n.heat*2;for(let f=1;a&&f<o;f++)a=e(i.x+s*f/o,i.z+r*f/o);if(a){i.lost=0;let f=i.path.at(-1)||i;Math.hypot(n.x-f.x,n.z-f.z)>.65&&i.path.push({x:n.x,z:n.z}),(o<12||i.path.length>55)&&(i.path=[{x:n.x,z:n.z}])}else if(i.lost=(i.lost||0)+t,i.lost>=dh(n))return xo(n,!1);i.cruiser&&!n.drive&&o<10&&(i.cruiser=!1);let c=i.path[0];if(!c)return;let l=Math.hypot(c.x-i.x,c.z-i.z),u=(i.cruiser?10.5:5.75)+n.heat*1.05,h=Math.min(1,t*u/Math.max(l,.001));if(i.angle=Math.atan2(c.x-i.x,c.z-i.z),i.cruiser){let f=Oe({x:i.x+(c.x-i.x)*h,z:i.z+(c.z-i.z)*h},i.angle);(!e(f.x,f.z,!0)||Fn(n,f))&&(i.cruiser=!1)}i.x+=(c.x-i.x)*h,i.z+=(c.z-i.z)*h,h===1&&i.path.shift()}function Df(n,t){if(n.contact==="\u6D89\u6848\u8F66\u8F86"||!n.contact||(n.runup||0)<(n.drive?1.55:1.3)||n.time<n.safeUntil)return;let e=n.contact==="\u884C\u4EBA",i=n.contact==="\u6765\u8F66";if(!n.drive&&!i||!n.drive&&!n.traffic.some(a=>Ce(t,a)&&a.speed>0))return;let s=n.runup>5;n.hit=n.time,n.safeUntil=n.time+1.1;let r=n.drive?(e?9:i?29:22)+(s?9:0):0,o=n.drive?e?0:s?18:8:24;if(n.condition=Math.max(0,n.condition-r),n.hp=Math.max(0,n.hp-o),e){let a=n.people.find(c=>!c.hidden&&Ce(c,t));a&&(a.hurtUntil=n.minutes+60,a.moving=!1),n.rep-=5,ur(n,2,"\u649E\u4F24\u884C\u4EBA")}else if(i&&n.drive){n.rep-=2,ur(n,1,"\u4EA4\u901A\u4E8B\u6545");let a=n.traffic.find(c=>Ce(c,t));a&&(a.crashed=n.time+6)}if(!n.hp){let a=n.patrol?xo(n,!0):"";return Object.assign(n,{x:-14,z:29,drive:!1,hp:65,runup:0}),n.cash=Math.max(0,n.cash-8),a+"\u7D27\u6025\u9001\u533B\uFF0C\u4F53\u529B\u6062\u590D\u81F3 65\u3002"}return(e?"\u649E\u4F24\u884C\u4EBA\uFF01\u4E0B\u8F66\u53EF\u65BD\u6551":i?"\u53D1\u751F\u78B0\u649E":"\u649E\u4E0A"+n.contact)+(r?" \xB7 \u8F66\u51B5 \u2212"+r:"")+(o?" \xB7 \u5065\u5EB7 \u2212"+o:"")+(n.heat?" \xB7 \u5DE1\u8B66\u51FA\u52A8":"")}function Uf(n,t){if(!(!t||n.drive||t.hidden||!(t.hurtUntil>n.minutes)||Math.hypot(t.x-n.x,t.z-n.z)>3.5))return t.hurtUntil=0,t.rest=4,n.rep+=2,n.patrol?.reason==="\u649E\u4F24\u884C\u4EBA"&&(n.heat=Math.max(1,n.heat-1)),"\u6276\u5230\u8DEF\u65C1\uFF0C\u8054\u7CFB\u6025\u8BCA\u3002\u4EBA\u7F18 +2\uFF0C\u4ECD\u9700\u627F\u62C5\u4E8B\u6545\u8D23\u4EFB\u3002"}var _s=[["\u6563\u4E86\u4E00\u5730\u7684\u96F6\u94B1","\u4E00\u53EA\u5E03\u888B\u522E\u5728\u81EA\u884C\u8F66\u4E0A\uFF0C\u786C\u5E01\u6EDA\u8FDB\u4E86\u96EA\u91CC\u3002",[["\u6361\u9F50\u8FD8\u7ED9\u5931\u4E3B","\u8857\u574A\u975E\u585E\u7ED9\u4F60\u4E24\u5757\u7CD6\u94B1\u3002",{rep:3,cash:2}],["\u5077\u5077\u7559\u4E0B\u51E0\u679A \xB7 \u89E6\u53D1\u8FFD\u6355","\u65C1\u8FB9\u5356\u7CD6\u846B\u82A6\u7684\u5927\u7237\u770B\u89C1\u4E86\u3002",{rep:-4,cash:9,crime:!0}]]],["\u6253\u6ED1\u7684\u677F\u8F66","\u62C9\u7164\u7684\u677F\u8F66\u5728\u5761\u4E0B\u76F4\u6253\u8F6C\uFF0C\u6709\u4EBA\u62DB\u624B\u558A\u4F60\u642D\u628A\u624B\u3002",[["\u4E00\u8D77\u63A8\u8F66 \xB7 \u5065\u5EB7 \u22128","\u624B\u5FC3\u78E8\u7EA2\u4E86\uFF0C\u8F66\u603B\u7B97\u4E0A\u4E86\u5761\u3002",{hp:-8,cash:8,rep:3}],["\u501F\u7089\u7070\u57AB\u8F66\u8F6E","\u7089\u7070\u94FA\u5F00\uFF0C\u8F66\u8F6E\u7A33\u7A33\u5730\u54AC\u4F4F\u4E86\u5730\u9762\u3002",{rep:2}]]],["\u70EB\u624B\u7684\u70E4\u5730\u74DC","\u70E4\u5730\u74DC\u521A\u51FA\u7089\uFF0C\u70ED\u6C14\u4ECE\u62A5\u7EB8\u7F1D\u91CC\u94BB\u51FA\u6765\u3002",[["\u4E70\u4E00\u4E2A \xB7 2 \u5143","\u4F60\u5728\u638C\u5FC3\u6765\u56DE\u5012\u7740\u5730\u74DC\uFF0C\u4E00\u53E3\u4E0B\u53BB\uFF0C\u624B\u811A\u90FD\u6696\u4E86\u3002",{cash:-2,hp:22}],["\u5305\u4E24\u4EFD\u7ED9\u626B\u96EA\u5DE5 \xB7 4 \u5143","\u8FDC\u5904\u6325\u8FC7\u6765\u4E24\u628A\u5927\u626B\u5E1A\u3002",{cash:-4,rep:4}]]],["\u51BB\u88C2\u7684\u624B\u5957","\u6709\u4EBA\u6B63\u7528\u7259\u6495\u80F6\u5E03\uFF0C\u6307\u5C16\u88AB\u94C1\u4E1D\u5212\u7834\u4E86\u3002",[["\u9001\u4E00\u5377\u7EF7\u5E26","\u4F24\u53E3\u5305\u597D\u4E86\uFF0C\u5BF9\u65B9\u7ED9\u4F60\u62E7\u7D27\u4E86\u8F66\u4E0A\u7684\u677E\u87BA\u4E1D\u3002",{kits:-1,rep:4,condition:20}],["\u5E2E\u5FD9\u53BB\u536B\u751F\u6240\u6302\u53F7","\u62A4\u58EB\u5E26\u4ED6\u8FDB\u5C4B\u6362\u836F\uFF0C\u7ED9\u4F60\u4E00\u5377\u5907\u7528\u7EF7\u5E26\u3002",{kits:1,rep:1}]]],["\u4E00\u5F20\u591A\u4F59\u7684\u7535\u5F71\u7968","\u524D\u6392\u6B63\u4E2D\u95F4\uFF0C\u8FD8\u80FD\u770B\u6E05\u5B57\u5E55\u3002\u4F60\u63A5\u4E0D\u63A5\uFF1F",[["\u8F6C\u9001\u7ED9\u503C\u591C\u73ED\u7684\u5DE5\u4EBA","\u4ED6\u628A\u7968\u5939\u5728\u80F8\u524D\u53E3\u888B\u91CC\uFF0C\u6084\u6084\u54FC\u8D77\u4E3B\u9898\u66F2\u3002",{rep:3}],["\u5E2E\u5FD9\u9000\u7968","\u552E\u7968\u5458\u5BF9\u4E86\u7968\u6839\uFF0C\u9000\u56DE\u516D\u5143\u8DD1\u817F\u8D39\u3002",{cash:6}]],"night"],["\u8DEF\u53E3\u7EC3\u644A","\u65E9\u5E02\u644A\u4E3B\u652F\u4E0D\u8D77\u5E06\u5E03\u68DA\uFF0C\u704C\u8FDB\u6765\u7684\u96EA\u843D\u5728\u8D27\u4E0A\u3002",[["\u7CFB\u7D27\u98CE\u7EF3","\u6709\u4EBA\u585E\u7ED9\u4F60\u4E00\u526F\u68C9\u624B\u5957\u3002",{rep:2,hp:10}],["\u5E2E\u5FD9\u770B\u644A","\u644A\u4E3B\u56DE\u6765\u4E86\uFF0C\u9012\u7ED9\u4F60\u4E00\u6C93\u96F6\u94B1\u3002",{cash:7}]],"day"]],Hi=n=>n.people.find(t=>t.id===n.meeting?.person);function Nf(n,t=Math.random){if(n.meeting){if(n.meeting.until>n.minutes&&!n.heat)return;n.meeting=null,n.nextMeeting=n.minutes+32}if(n.heat||n.minutes<(n.nextMeeting??=n.minutes+14))return;n.nextMeeting=n.minutes+5;let e=n.people.filter(o=>!o.hidden&&!(o.hurtUntil>n.minutes)&&Math.hypot(o.x-n.x,o.z-n.z)<26&&[o.x,o.z].some(a=>Math.abs(a-Math.round(a/40)*40)>=8)).sort((o,a)=>Math.hypot(o.x-n.x,o.z-n.z)-Math.hypot(a.x-n.x,a.z-n.z))[0];if(!e)return;let i=vn(n)>=6&&vn(n)<18?"day":"night",s=_s.map((o,a)=>a).filter(o=>o!==n.lastMeeting&&(!_s[o][3]||_s[o][3]===i)),r=s[Math.floor(t()*s.length)];n.meeting={id:r,person:e.id,until:n.minutes+70},e.rest=35,n.lastMeeting=r}function Ff(n,t,e){if(!n.meeting||n.heat||n.drive||n.inside||Hi(n)!==t||Math.hypot(n.x-t.x,n.z-t.z)>3.5)return;let[,i,s]=_s[n.meeting.id][2][e];for(let o of["hp","cash","kits"])if(n[o]+(s[o]||0)<(o==="hp"?1:0))return"\u5065\u5EB7\u3001\u96F6\u94B1\u6216\u7EF7\u5E26\u4E0D\u8DB3\uFF0C\u6362\u4E2A\u529E\u6CD5\u5427\u3002";let r=[];for(let[o,a]of Object.entries({hp:"\u5065\u5EB7",cash:"\u73B0\u91D1",kits:"\u7EF7\u5E26",rep:"\u4EBA\u7F18",condition:"\u8F66\u51B5"})){let c=n[o];n[o]=Math.min(o==="hp"||o==="condition"?100:1/0,c+(s[o]||0));let l=n[o]-c;l&&r.push(a+(l>0?" +":" ")+l)}return s.crime&&ur(n,1,"\u62FE\u94B1\u4E0D\u8FD8"),n.helped=(n.helped||0)+1,n.meeting=null,n.nextMeeting=n.minutes+34,t.rest=2,i+`
`+r.join("\u3000")}var fr=[{title:"\u505C\u7535\u7684\u697C\u9053",shift:"night",effect:"dark",lead:"\u4E00\u5382\u5BB6\u5C5E\u9662\u7A81\u7136\u505C\u7535\u3002\u697C\u4E0A\u6709\u817F\u811A\u4E0D\u4FBF\u7684\u8001\u4EBA\uFF0C\u697C\u9053\u91CC\u5168\u9760\u624B\u7535\u7167\u7740\u3002",stops:[[11,"\u5FAA\u7740\u624B\u7535\u5149\u627E\u5230\u5F20\u5927\u7237","\u67E5\u914D\u7535\u7BB1"],[7,"\u7194\u65AD\u5668\u70E7\u574F\u4E86\u3002\u5E93\u623F\u8FD8\u6709\u6700\u540E\u4E00\u53EA\u5907\u4EF6\u3002","\u9886\u5907\u7528\u74F7\u82AF"],[11,"\u5C4B\u91CC\u4F20\u6765\u5B69\u5B50\u7EC3\u7434\u7684\u58F0\u97F3\uFF0C\u53EA\u5DEE\u5408\u4E0A\u7535\u95F8\u3002","\u63A8\u95F8\u9001\u7535"]],ending:"\u6574\u6761\u8857\u7684\u7A97\u5B50\u53C8\u4EAE\u4E86\u3002\u5F20\u5927\u7237\u628A\u624B\u7535\u6536\u8FDB\u4E86\u68C9\u8884\u3002"},{title:"\u96EA\u591C\u672B\u73ED\u8F66",shift:"night",effect:"snow",lead:"\u96EA\u8D8A\u4E0B\u8D8A\u5927\uFF0C\u672B\u73ED\u7535\u8F66\u6CA1\u7B49\u5230\u4E00\u5217\u665A\u70B9\u7684\u706B\u8F66\u3002\u8C03\u5EA6\u5BA4\u60F3\u52A0\u5F00\u4E00\u8D9F\u8F66\u3002",stops:[[12,"\u8C03\u5EA6\u5458\u6307\u7740\u7A7A\u7740\u7684\u53D1\u8F66\u683C\u3002","\u63A5\u8FC7\u52A0\u73ED\u8F66\u724C"],[5,"\u68C0\u7968\u5458\u8BF4\u8FD8\u6709\u516D\u4E2A\u4E58\u5BA2\uFF0C\u5176\u4E2D\u4E24\u4EBA\u4F4F\u5382\u533A\u3002","\u6E05\u70B9\u6EDE\u7559\u65C5\u5BA2"],[12,"\u8DE8\u8FC7\u9053\u53E3\uFF0C\u8F66\u7AD9\u7684\u4FE1\u53F7\u706F\u5DF2\u7ECF\u4EAE\u4E86\u3002","\u901A\u77E5\u52A0\u5F00\u4E00\u73ED"]],fork:["\u5F00\u51FA\u79DF\u8F66\u5206\u6279\u9001\u4EBA \xB7 \u9700\u9A7E\u8F66",[11,"\u6700\u540E\u4E24\u4F4D\u4E58\u5BA2\u4F4F\u5728\u5BB6\u5C5E\u9662\u3002","\u9001\u5230\u697C\u4E0B"],"\u4E58\u5BA2\u7ED9\u4E86\u4F60\u8F66\u8D39\uFF0C\u8FD8\u628A\u70ED\u4E4E\u7684\u8336\u53F6\u86CB\u585E\u8FDB\u4E86\u4F60\u624B\u91CC\u3002",26,3,"taxi"],ending:"\u4E00\u58F0\u957F\u94C3\uFF0C\u672B\u73ED\u8F66\u91CD\u65B0\u51FA\u7AD9\u3002\u6700\u540E\u4E24\u4F4D\u4E58\u5BA2\u5750\u5230\u4E86\u6696\u98CE\u53E3\u65C1\u3002"},{title:"\u627E\u56DE\u7684\u58F0\u97F3",shift:"night",lead:"\u6587\u5316\u5BAB\u4E34\u65F6\u52A0\u6620\uFF0C\u7247\u5B50\u6709\u753B\u65E0\u58F0\u3002\u653E\u6620\u5458\u6025\u5F97\u6EE1\u624B\u662F\u6CB9\u3002",stops:[[0,"\u78C1\u5934\u574F\u4E86\uFF0C\u8001\u5468\u8FD8\u8BB0\u5F97\u5F55\u50CF\u5385\u6709\u540C\u6B3E\u673A\u5668\u3002","\u8BB0\u4E0B\u673A\u578B"],[1,"\u5C0F\u5B5F\u7FFB\u51FA\u4E00\u53F0\u8001\u673A\u5668\uFF0C\u78C1\u5934\u8FD8\u80FD\u7528\u3002","\u62C6\u4E0B\u78C1\u5934"],[0,"\u524D\u6392\u7684\u4EBA\u5DF2\u7ECF\u5F00\u59CB\u81EA\u5DF1\u914D\u53F0\u8BCD\u4E86\u3002","\u63A5\u7EBF\u8BD5\u97F3"]],ending:"\u94F6\u5E55\u91CC\u7684\u706B\u8F66\u62C9\u54CD\u6C7D\u7B1B\uFF0C\u7B2C\u4E00\u6392\u7B11\u6210\u4E00\u7247\u3002"},{title:"\u6E05\u6668\u7684\u51BB\u68A8",shift:"day",lead:"\u4E00\u7B50\u51BB\u68A8\u4ECE\u68DA\u8F66\u4E0A\u6EDA\u4E86\u4E0B\u6765\uFF0C\u7EB8\u7B7E\u4E0A\u53EA\u5269\u4E00\u4E2A\u738B\u5B57\u3002",stops:[[5,"\u9EBB\u7EF3\u4E0A\u5939\u7740\u4E00\u5F20\u5C0F\u7968\u3002","\u6361\u8D77\u5C0F\u7968"],[2,"\u5170\u59E8\u8BA4\u51FA\u662F\u738B\u5927\u5A18\u8BA2\u7684\u5E74\u8D27\u3002","\u6838\u5BF9\u8FDB\u8D27\u672C"],[8,"\u738B\u5927\u5A18\u6B63\u4E3E\u7740\u7A7A\u7B50\u627E\u4EBA\u3002","\u7269\u5F52\u539F\u4E3B"]],ending:"\u51BB\u68A8\u6CE1\u5728\u5927\u642A\u74F7\u76C6\u91CC\uFF0C\u738B\u5927\u5A18\u591A\u76DB\u4E86\u7897\u70ED\u6C64\u7ED9\u4F60\u3002",heal:25},{title:"\u88AB\u96EA\u57CB\u4F4F\u7684\u7AD9\u724C",shift:"day",effect:"snow",lead:"\u98CE\u96EA\u5C01\u4F4F\u4E86\u7AD9\u724C\uFF0C\u65E9\u73ED\u5DE5\u4EBA\u6392\u9519\u4E86\u961F\u3002\u6709\u4EBA\u5DEE\u70B9\u6ED1\u5230\u8F66\u9053\u4E0A\u3002",stops:[[12,"\u94C1\u94F2\u90FD\u51BB\u5728\u5899\u6839\u4E86\u3002","\u628A\u4EBA\u9886\u5230\u5019\u8F66\u5BA4"],[3,"\u5927\u52C7\u4ECE\u7089\u5B50\u65C1\u53D6\u4E0B\u4E24\u628A\u94C1\u94F2\u3002","\u501F\u94F2\u5B50\u548C\u6C99\u888B"],[12,"\u5148\u628A\u8E0F\u6B65\u4E0A\u7684\u51B0\u78B4\u94F2\u6389\u3002","\u94FA\u9632\u6ED1\u6C99"]],ending:"\u8DEF\u9762\u9732\u4E86\u51FA\u6765\uFF0C\u6392\u961F\u7684\u4EBA\u8BA9\u51FA\u4E00\u6761\u9053\u7ED9\u8001\u4EBA\u3002"},{title:"\u6CA1\u6709\u7F72\u540D\u7684\u5956\u72B6",shift:"day",lead:"\u5382\u62A5\u8981\u520A\u4E00\u5F20\u4E09\u5341\u5E74\u524D\u7684\u5408\u5F71\uFF0C\u7167\u7247\u91CC\u7684\u5973\u710A\u5DE5\u8FD8\u6CA1\u627E\u5230\u3002",stops:[[10,"\u4EAE\u4EAE\u9012\u6765\u4E00\u5F20\u5E26\u6709\u5382\u5FBD\u7684\u7167\u7247\u3002","\u8FA8\u8BA4\u5382\u5FBD"],[7,"\u8001\u73ED\u957F\u8BA4\u51FA\u4E86\u5F53\u5E74\u7684\u5F92\u5F1F\u3002","\u67E5\u9605\u82B1\u540D\u518C"],[11,"\u95E8\u5F00\u4E86\uFF0C\u7167\u7247\u91CC\u7684\u59D1\u5A18\u5DF2\u7ECF\u5F53\u4E86\u5976\u5976\u3002","\u5F81\u6C42\u520A\u767B\u540C\u610F"]],fork:["\u4FDD\u62A4\u5979\u7684\u9690\u79C1\uFF0C\u6539\u767B\u96C6\u4F53\u7167",[10,"\u8BB0\u8005\u5728\u7B49\u4F60\u786E\u8BA4\u65B0\u7684\u6807\u9898\u3002","\u628A\u540D\u5B57\u7559\u5728\u80CC\u9762"],"\u62A5\u793E\u767B\u4E86\u96C6\u4F53\u7167\u3002\u7167\u7247\u80CC\u9762\uFF0C\u662F\u5168\u73ED\u5DE5\u53CB\u7684\u7B7E\u540D\u3002",12,7],ending:"\u665A\u62A5\u5934\u7248\u4E0A\u7EC8\u4E8E\u5370\u51FA\u4E86\u5979\u7684\u540D\u5B57\u3002"},{title:"\u96EA\u5730\u91CC\u7684\u8F66\u8F99",effect:"crash",lead:"\u4E00\u8F86\u8F66\u5728\u533B\u9662\u9644\u8FD1\u6253\u6ED1\uFF0C\u53F8\u673A\u626D\u4F24\u4E86\u811A\u3002\u6025\u8BCA\u5BA4\u6B63\u5728\u627E\u4EBA\u5E2E\u5FD9\u3002",stops:[[6,"\u5148\u628A\u4F24\u8005\u9001\u8FDB\u6025\u8BCA\u3002","\u534F\u52A9\u5305\u624E"],[4,"\u503C\u73ED\u6C11\u8B66\u94FA\u5F00\u8857\u533A\u56FE\u3002","\u6807\u51FA\u7ED3\u51B0\u8DEF\u53E3"],[3,"\u5927\u52C7\u542C\u8BF4\u4F60\u5E2E\u4E86\u5FD9\uFF0C\u987A\u624B\u68C0\u4FEE\u4E86\u4F60\u7684\u51FA\u79DF\u8F66\u3002","\u5B89\u6392\u62D6\u8F66\u6E05\u969C"]],fork:["\u81EA\u5DF1\u5E26\u5DE5\u5177\u6E05\u969C \xB7 \u9700\u673A\u4FEE\u5DE5",[6,"\u4F24\u8005\u6B63\u62C5\u5FC3\u81EA\u5DF1\u7684\u8F66\u3002","\u5F52\u8FD8\u8F66\u94A5\u5319"],"\u8F66\u4E3B\u6536\u56DE\u94A5\u5319\uFF0C\u7ED9\u4F60\u4ECB\u7ECD\u4E86\u4E00\u7B14\u7EF4\u4FEE\u751F\u610F\u3002",28,5,"mechanic"],ending:"\u4E8B\u6545\u8F66\u62D6\u8D70\u4E86\uFF0C\u51FA\u79DF\u8F66\u7684\u8F66\u51B5\u4E5F\u5DF2\u6062\u590D\u3002",repair:!0},{title:"\u6025\u8BCA\u5BA4\u7684\u7EA2\u56F4\u5DFE",lead:"\u62A4\u58EB\u6361\u5230\u4E00\u6761\u7EA2\u56F4\u5DFE\uFF0C\u5939\u5C42\u91CC\u7F1D\u7740\u534A\u5F20\u957F\u9014\u7535\u8BDD\u5355\u3002",stops:[[6,"\u7535\u8BDD\u5355\u4E0A\u8FD8\u5269\u56DB\u4F4D\u53F7\u7801\u3002","\u6284\u4E0B\u53F7\u7801"],[9,"\u8BDD\u52A1\u5458\u67E5\u5230\u662F\u8F66\u7AD9\u6253\u6765\u7684\u3002","\u8BF7\u8BDD\u52A1\u5458\u8F6C\u63A5"],[5,"\u4E00\u4F4D\u6BCD\u4EB2\u6B63\u5728\u5019\u8F66\u5BA4\u7FFB\u884C\u674E\u3002","\u5F52\u8FD8\u56F4\u5DFE"]],fork:["\u8BF7\u7535\u53F0\u64AD\u5BFB\u4EBA\u542F\u4E8B",[0,"\u6587\u5316\u5BAB\u5E7F\u64AD\u5BA4\u8BA9\u4F60\u7559\u4E0B\u5B69\u5B50\u7684\u59D3\u540D\u3002","\u64AD\u62A5\u5931\u7269"],"\u6563\u573A\u94C3\u54CD\uFF0C\u4E00\u5BB6\u4EBA\u5FAA\u7740\u5E7F\u64AD\u5728\u95E8\u53E3\u56E2\u805A\u3002",10,8],ending:"\u6BCD\u4EB2\u628A\u56F4\u5DFE\u7ED5\u5728\u5B69\u5B50\u8116\u5B50\u4E0A\u3002\u62A4\u58EB\u9001\u4E86\u4F60\u4E00\u5377\u65B0\u7EB1\u5E03\u3002",kit:!0},{title:"\u9505\u7089\u623F\u7684\u767D\u6C7D",effect:"steam",lead:"\u6FA1\u5802\u5916\u767D\u6C7D\u76F4\u5192\uFF0C\u503C\u73ED\u5E08\u5085\u6000\u7591\u662F\u65E7\u7BA1\u9053\u88C2\u4E86\u3002",stops:[[13,"\u6F0F\u6C34\u7684\u58F0\u97F3\u4ECE\u5730\u677F\u4E0B\u4F20\u6765\u3002","\u5173\u6389\u8FDB\u6C34\u9600"],[3,"\u65E7\u578B\u53F7\u7684\u7BA1\u7B8D\u53EA\u5269\u4E24\u53EA\u3002","\u9886\u7BA1\u7B8D"],[13,"\u5E08\u5085\u5DF2\u7ECF\u628A\u88C2\u53E3\u6E05\u7406\u5E72\u51C0\u3002","\u62E7\u7D27\u7BA1\u7B8D\u8BD5\u6C34"]],ending:"\u8001\u6FA1\u5802\u53C8\u5F00\u4E86\u3002\u5E08\u5085\u5F80\u4F60\u7684\u6696\u58F6\u91CC\u704C\u6EE1\u4E86\u70ED\u6C34\u3002",heal:20},{title:"\u4E24\u5F20\u4E0D\u540C\u7684\u6708\u7968",lead:"\u6709\u4EBA\u62FF\u7740\u540C\u53F7\u6708\u7968\u5750\u8F66\uFF0C\u552E\u7968\u5458\u4E0D\u6562\u8BA9\u4E24\u4E2A\u8001\u4EBA\u5192\u96EA\u4E0B\u8F66\u3002",stops:[[12,"\u6708\u7968\u80CC\u9762\u90FD\u6709\u7F16\u53F7\uFF0C\u518D\u4ED4\u7EC6\u770B\u770B\u3002","\u6BD4\u5BF9\u94A2\u5370"],[10,"\u62A5\u520A\u4EAD\u7559\u7740\u53BB\u5E74\u548C\u4ECA\u5E74\u7684\u4E24\u4EFD\u6837\u7968\u3002","\u6838\u5BF9\u5E74\u4EFD"],[12,"\u65E7\u7968\u662F\u8001\u4E24\u53E3\u4FDD\u7559\u7684\u7ED3\u5A5A\u7EAA\u5FF5\u3002","\u89E3\u91CA\u8BEF\u4F1A"]],ending:"\u4E24\u4EBA\u7528\u65B0\u7968\u4E0A\u4E86\u8F66\uFF0C\u65E7\u7968\u53C8\u5939\u56DE\u76F8\u518C\u3002"}],yn=n=>fr[n.bulletin.id],Xe=n=>n.bulletin.alternate?yn(n).fork[1]:yn(n).stops[n.bulletin.step],Of=n=>yn(n).effect;function vs(n,t=Math.random){let e=vn(n)>=6&&vn(n)<18?"day":"night",i=fr.map((o,a)=>a).filter(o=>(!fr[o].shift||fr[o].shift===e)&&o!==n.bulletin?.id),s=i.filter(o=>!n.completed.includes(o)),r=s.length?s:i;n.bulletin={id:r[Math.floor(t()*r.length)],step:0,taken:!1,until:n.minutes+150}}function ph(n){n.patrol&&(n.patrol.reason??="\u987A\u8D70\u96F6\u94B1"),n.minutes??=1230,n.hp??=100,n.condition??=100,n.kits??=1,n.completed??=[],n.clippings??=[],n.bulletin||vs(n)}function Bf(n){let t=n.bulletin,e=yn(n);return e.lead+`

`+(t.taken?"\u7B2C "+(t.step+1)+" \u7AD9\u3000"+Xe(n)[1]:"\u5C1A\u672A\u63A5\u624B\uFF0C\u7EA6 "+Math.ceil((t.until-n.minutes)/2)+" \u79D2\u540E\u6362\u53F0")+`
`+Et[Xe(n)[0]].name+" \xB7 "+Xe(n)[2]+"\u3000\u62A5\u916C "+(t.alternate?e.fork[3]:18)+" \u5143"}function zf(n,t,e=!1){let i=n.bulletin;if(n.heat||!i.taken||Xe(n)[0]!==t)return"\u6682\u65F6\u65E0\u6CD5\u5904\u7406\u3002";let s=yn(n);if(e){if(!s.fork||i.step!==1)return"\u8FD9\u91CC\u6CA1\u6709\u5176\u4ED6\u7EBF\u7D22\u3002";if(s.fork[5]==="taxi"&&!n.drive)return"\u8BF7\u5148\u4E0A\u8F66\uFF0C\u518D\u5B89\u6392\u63A5\u9001\u3002";if(s.fork[5]==="mechanic"&&n.role!==2)return"\u9700\u8981\u673A\u4FEE\u5DE5\u7684\u5DE5\u5177\uFF0C\u8BF7\u9009\u62E9\u6807\u8BB0\u8DEF\u53E3\u3002";i.alternate=!0}if(i.step++,i.step<s.stops.length)return Xe(n)[1]+" \u53BB"+Et[Xe(n)[0]].name;let[r,o,a]=i.alternate?s.fork.slice(2):[s.ending,18,4];return n.cash+=o,n.rep+=a,s.heal&&(n.hp=Math.min(100,n.hp+s.heal)),s.kit&&!i.alternate&&n.kits++,s.repair&&!i.alternate&&(n.condition=100),n.completed.includes(i.id)||n.completed.push(i.id),n.clippings.unshift("\u7B2C"+(Math.floor(n.minutes/1440)+1)+"\u5929 "+oi(n)+"\u3000"+s.title+`
`+r),n.clippings.length=Math.min(10,n.clippings.length),vs(n),r+" +"+o+" \u5143\uFF0C\u4EBA\u7F18 +"+a}var G0={\u5267\u573A:["\u5E55\u5E03","\u5EA7\u6905","\u5EA7\u6905","\u653E\u6620\u673A"],\u5F71\u5385:["\u5E55\u5E03","\u5EA7\u6905","\u4E66\u67B6","\u653E\u6620\u673A"],\u5546\u5E97:["\u8D27\u67B6","\u8D27\u67B6","\u67DC\u53F0","\u6C7D\u6C34"],\u4E66\u5E97:["\u4E66\u67B6","\u4E66\u67B6","\u67DC\u53F0","\u4E66\u5806"],\u8F66\u95F4:["\u5DE5\u5177\u5899","\u6CB9\u6876","\u8F6E\u80CE","\u673A\u5E8A"],\u503C\u73ED\u5BA4:["\u6863\u6848\u67DC","\u957F\u6905","\u4E66\u67B6","\u53F0\u706F"],\u5019\u8F66\u5BA4:["\u65F6\u523B\u8868","\u957F\u6905","\u957F\u6905","\u65F6\u949F"],\u8BCA\u5BA4:["\u836F\u67DC","\u75C5\u5E8A","\u957F\u6905","\u836F\u7BB1"],\u996D\u9986:["\u83DC\u724C","\u9910\u684C","\u9910\u684C","\u7076\u53F0"],\u7535\u8BDD\u5C40:["\u6863\u6848\u67DC","\u67DC\u53F0","\u957F\u6905","\u7535\u8BDD"],\u6C11\u5C45:["\u7A97\u6237","\u6C99\u53D1","\u5E8A\u94FA","\u6536\u97F3\u673A"],\u6D74\u6C60:["\u7A97\u6237","\u6D74\u6C60","\u957F\u6905","\u6C34\u7BA1"]},li=Xt.map(n=>{let[t,e,i,s]=G0[n.kind],r=n.key%2?1:-1,o={x:r*1.06,z:-2.29,r:.43},a=(l,u,h,f,d)=>({kind:l,x:u,z:h,w:f,l:d,angle:0}),c=[a(t,0,-3.55,2.85,.45),a(e,-2.84,.78,1.39,1.06),a(i,2.84,.78,1.39,1.06),a(s,-r*2.94,-1.94,1.19,.652),a("\u6696\u7089",r*4.19,-2.983,.54,.561)];return{host:o,objects:c,focus:c[3]}});function kf(n){let t=ms(n);return!t||n.heat||!sn(n,t).open?!1:(n.inside={key:t.key,x:0,z:2.975,angle:Math.PI,walk:0,clock:0},n.visited.includes(t.key)||n.visited.push(t.key),!0)}function Vf(n){n.inside&&(n.angle=Xt[n.inside.key].face===1?0:Math.PI,n.inside=null)}function Hf(n,t,e,i){let s=n.inside,r=li[s.key];s.clock+=i;let o=Math.hypot(t,e);if(s.moving=!1,!(o<.01)){s.angle=Math.atan2(t,e);for(let a=i;a>0;a-=.035){let c=3.92*Math.min(.035,a)/o;for(let[l,u]of[["x",t],["z",e]]){if(!u)continue;let h=Ge(s);h[l]+=u*c,!(Math.abs(h.x)>4.54||Math.abs(h.z)>3.54||Ce(h,r.host)||r.objects.some(f=>Ce(h,f)))&&(s.walk+=Math.abs(u*c),s.moving=!0,s[l]=h[l])}}}}function dr(n,t,e=2.62){return Math.hypot(n.x-t.x,n.z-t.z)<e}function Gf(n){let t=n.inside;if(!(!t||!dr(t,li[t.key].focus)))return n.memories.includes(t.key)||(n.memories.push(t.key),n.rep++),t.active=!t.active,Xt[t.key].line}function Wf(n,t){let e=Xt[t.key],i=li[t.key],s=Math.min((innerWidth-25)/10,(innerHeight-165)/8);n.save(),n.translate(innerWidth/2,innerHeight*.507),n.fillStyle="#c0996d",n.fillRect(-5*s,-4*s,s*10,s*8),n.fillStyle="#853b24",n.fillRect(-1.2*s,-2.9*s,s*2.4,s*6.7),n.font="bold "+Math.min(16,s*.42)+"px sans-serif",n.textAlign="center";for(let r of i.objects)n.fillStyle=r===i.focus?"#852d28":"#453638",n.fillRect((r.x-r.w)*s,(r.z-r.l)*s,r.w*2*s,r.l*2*s),n.fillStyle=r===i.focus?"#ffe488":"#ffeec4",n.fillText(r.kind,r.x*s,(r.z+.149)*s,r.w*1.9*s);for(let r of[i.host,t]){n.fillStyle=r===t?"#fff":"#ffc047",n.strokeStyle="#362931",n.lineWidth=2,n.beginPath(),n.arc(r.x*s,r.z*s,s*.397,0,Math.PI*2),n.fill(),n.stroke();let o=r.x*s,a=(r.z-.639)*s;n.strokeText(r===t?"\u4F60":e.host,o,a),n.fillText(r===t?"\u4F60":e.host,o,a)}n.restore()}var vd=0,nu=1,yd=2;var oa=1,Md=2,di=3,Ci=0,Ze=1,pi=2,Ui=0,Ri=1,aa=2,iu=3,su=4,bd=5,Ki=100,Sd=101,wd=102,Td=103,Ed=104,Ad=200,Cd=201,Rd=202,Id=203,il=204,sl=205,Pd=206,Ld=207,Dd=208,Ud=209,Nd=210,Fd=211,Od=212,Bd=213,zd=214,Ul=0,Nl=1,Fl=2,As=3,Ol=4,Bl=5,zl=6,kl=7,Vl=0,kd=1,Vd=2,Ni=0,Hd=1,Gd=2,Wd=3,Xd=4,qd=5,Yd=6,Zd=7;var ru=300,Os=301,Bs=302,Hl=303,Gl=304,la=306,Cs=1e3,$i=1001,rl=1002,dn=1003,Jd=1004;var ca=1005;var Jn=1006,Wl=1007;var is=1008;var jn=1009,ou=1010,au=1011,Br=1012,Xl=1013,ss=1014,Qn=1015,zr=1016,ql=1017,Yl=1018,kr=1020,lu=35902,cu=35899,hu=1021,uu=1022,Bn=1023,Cr=1026,Vr=1027,Zl=1028,Jl=1029,fu=1030,$l=1031;var Kl=1033,ha=33776,ua=33777,fa=33778,da=33779,jl=35840,Ql=35841,tc=35842,ec=35843,nc=36196,ic=37492,sc=37496,rc=37808,oc=37809,ac=37810,lc=37811,cc=37812,hc=37813,uc=37814,fc=37815,dc=37816,pc=37817,mc=37818,gc=37819,xc=37820,_c=37821,vc=36492,yc=36494,Mc=36495,bc=36283,Sc=36284,wc=36285,Tc=36286;var Ro=2300,ol=2301,nl=2302,Gh=2400,Wh=2401,Xh=2402;var $d=3200,Kd=3201;var du=0,jd=1,Fi="",rn="srgb",Rs="srgb-linear",Io="linear",ue="srgb";var ws=7680;var qh=519,Qd=512,tp=513,ep=514,pu=515,np=516,ip=517,sp=518,rp=519,Yh=35044;var mu="300 es",Zn=2e3,Po=2001;var Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mh=Math.PI/180,al=180/Math.PI;function Hr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function W0(n,t){return(n%t+t)%t}function gh(n,t,e){return(1-e)*n+e*t}function _o(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$n=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let p=1-a,m=c*f+l*d+u*g+h*x,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let A=Math.sqrt(y),b=Math.atan2(A,m*v);p=Math.sin(p*b)/A,a=Math.sin(a*b)/A}let _=a*v;if(c=c*p+f*_,l=l*p+d*_,u=u*p+g*_,h=h*p+x*_,p===1-a){let A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-a*d,t[e+2]=l*g+u*d+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xh.copy(this).projectOnVector(t),this.sub(xh)}reflect(t){return this.sub(xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new B,Xf=new $n,Zt=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],x=s[0],p=s[3],m=s[6],v=s[1],y=s[4],_=s[7],A=s[2],b=s[5],R=s[8];return r[0]=o*x+a*v+c*A,r[3]=o*p+a*y+c*b,r[6]=o*m+a*_+c*R,r[1]=l*x+u*v+h*A,r[4]=l*p+u*y+h*b,r[7]=l*m+u*_+h*R,r[2]=f*x+d*v+g*A,r[5]=f*p+d*y+g*b,r[8]=f*m+d*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=e*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*l-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_h.makeScale(t,e)),this}rotate(t){return this.premultiply(_h.makeRotation(-t)),this}translate(t,e){return this.premultiply(_h.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_h=new Zt;function gu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function op(){let n=Lo("canvas");return n.style.display="block",n}var qf={};function Rr(n){n in qf||(qf[n]=!0,console.warn(n))}function ap(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Yf=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zf=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X0(){let n={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Rs]:{primaries:t,whitePoint:i,transfer:Io,toXYZ:Yf,fromXYZ:Zf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:Yf,fromXYZ:Zf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),n}var ie=X0();function Ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var pr,ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{pr===void 0&&(pr=Lo("canvas")),pr.width=t.width,pr.height=t.height;let s=pr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=pr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ai(e[i]/255)*255):e[i]=Ai(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},q0=0,Ir=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vh(s[o].image)):r.push(vh(s[o]))}else r=vh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function vh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ll.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Y0=0,yh=new B,on=class n extends Ii{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$i,s=$i,r=Jn,o=is,a=Bn,c=jn,l=n.DEFAULT_ANISOTROPY,u=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Hr(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yh).x}get height(){return this.source.getSize(yh).y}get depth(){return this.source.getSize(yh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ru)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ru;on.DEFAULT_ANISOTROPY=1;var he=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(d+1)/2,A=(m+1)/2,b=(u+f)/4,R=(h+x)/4,L=(g+p)/4;return y>_&&y>A?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=b/i,r=R/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=b/s,r=L/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=R/r,s=L/r),this.set(i,s,r,e),this}let v=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends Ii{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new on(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends cl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Do=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends on{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),La.copy(i.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),Da.subVectors(this.max,vo),mr.subVectors(t.a,vo),gr.subVectors(t.b,vo),xr.subVectors(t.c,vo),Gi.subVectors(gr,mr),Wi.subVectors(xr,gr),ys.subVectors(mr,xr);let e=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-ys.z,ys.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,ys.z,0,-ys.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-ys.y,ys.x,0];return!Mh(e,mr,gr,xr,Da)||(e=[1,0,0,0,1,0,0,0,1],!Mh(e,mr,gr,xr,Da))?!1:(Ua.crossVectors(Gi,Wi),e=[Ua.x,Ua.y,Ua.z],Mh(e,mr,gr,xr,Da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},bi=[new B,new B,new B,new B,new B,new B,new B,new B],Xn=new B,La=new ui,mr=new B,gr=new B,xr=new B,Gi=new B,Wi=new B,ys=new B,vo=new B,Da=new B,Ua=new B,Ms=new B;function Mh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ms.fromArray(n,r);let a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),c=t.dot(Ms),l=e.dot(Ms),u=i.dot(Ms);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Z0=new ui,yo=new B,bh=new B,Pi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Z0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;yo.subVectors(t,this.center);let e=yo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(yo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(yo.copy(t.center).add(bh)),this.expandByPoint(yo.copy(t.center).sub(bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Si=new B,Sh=new B,Na=new B,Xi=new B,wh=new B,Fa=new B,Th=new B,Uo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Sh.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Xi.copy(this.origin).sub(Sh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Na),a=Xi.dot(this.direction),c=-Xi.dot(Na),l=Xi.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Sh).addScaledVector(Na,f),d}intersectSphere(t,e){Si.subVectors(t.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,i,s,r){wh.subVectors(e,t),Fa.subVectors(i,t),Th.crossVectors(wh,Fa);let o=this.direction.dot(Th),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,t);let c=a*this.direction.dot(Fa.crossVectors(Xi,Fa));if(c<0)return null;let l=a*this.direction.dot(wh.cross(Xi));if(l<0||c+l>o)return null;let u=-a*Xi.dot(Th);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class n{constructor(t,e,i,s,r,o,a,c,l,u,h,f,d,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,u,h,f,d,g,x,p)}set(t,e,i,s,r,o,a,c,l,u,h,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),o=1/_r.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f-x*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(J0,t,$0)}lookAt(t,e,i){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),qi.crossVectors(i,Mn),qi.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),qi.crossVectors(i,Mn)),qi.normalize(),Oa.crossVectors(Mn,qi),s[0]=qi.x,s[4]=Oa.x,s[8]=Mn.x,s[1]=qi.y,s[5]=Oa.y,s[9]=Mn.y,s[2]=qi.z,s[6]=Oa.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],x=i[6],p=i[10],m=i[14],v=i[3],y=i[7],_=i[11],A=i[15],b=s[0],R=s[4],L=s[8],S=s[12],T=s[1],I=s[5],U=s[9],E=s[13],D=s[2],F=s[6],z=s[10],Z=s[14],O=s[3],j=s[7],ot=s[11],Mt=s[15];return r[0]=o*b+a*T+c*D+l*O,r[4]=o*R+a*I+c*F+l*j,r[8]=o*L+a*U+c*z+l*ot,r[12]=o*S+a*E+c*Z+l*Mt,r[1]=u*b+h*T+f*D+d*O,r[5]=u*R+h*I+f*F+d*j,r[9]=u*L+h*U+f*z+d*ot,r[13]=u*S+h*E+f*Z+d*Mt,r[2]=g*b+x*T+p*D+m*O,r[6]=g*R+x*I+p*F+m*j,r[10]=g*L+x*U+p*z+m*ot,r[14]=g*S+x*E+p*Z+m*Mt,r[3]=v*b+y*T+_*D+A*O,r[7]=v*R+y*I+_*F+A*j,r[11]=v*L+y*U+_*z+A*ot,r[15]=v*S+y*E+_*Z+A*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+p*(+e*l*h-e*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+m*(-s*a*u-e*c*h+e*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],v=h*p*l-x*f*l+x*c*d-a*p*d-h*c*m+a*f*m,y=g*f*l-u*p*l-g*c*d+o*p*d+u*c*m-o*f*m,_=u*x*l-g*h*l+g*a*d-o*x*d-u*a*m+o*h*m,A=g*h*c-u*x*c-g*a*f+o*x*f+u*a*p-o*h*p,b=e*v+i*y+s*_+r*A;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/b;return t[0]=v*R,t[1]=(x*f*r-h*p*r-x*s*d+i*p*d+h*s*m-i*f*m)*R,t[2]=(a*p*r-x*c*r+x*s*l-i*p*l-a*s*m+i*c*m)*R,t[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*R,t[4]=y*R,t[5]=(u*p*r-g*f*r+g*s*d-e*p*d-u*s*m+e*f*m)*R,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*R,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*R,t[8]=_*R,t[9]=(g*h*r-u*x*r-g*i*d+e*x*d+u*i*m-e*h*m)*R,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*m+e*a*m)*R,t[11]=(u*a*r-o*h*r-u*i*l+e*h*l+o*i*d-e*a*d)*R,t[12]=A*R,t[13]=(u*x*s-g*h*s+g*i*f-e*x*f-u*i*p+e*h*p)*R,t[14]=(g*a*s-o*x*s-g*i*c+e*x*c+o*i*p-e*a*p)*R,t[15]=(o*h*s-u*a*s+u*i*c-e*h*c-o*i*f+e*a*f)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,x=o*u,p=o*h,m=a*h,v=c*l,y=c*u,_=c*h,A=i.x,b=i.y,R=i.z;return s[0]=(1-(x+m))*A,s[1]=(d+_)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(d-_)*b,s[5]=(1-(f+m))*b,s[6]=(p+v)*b,s[7]=0,s[8]=(g+y)*R,s[9]=(p-v)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),a=_r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qn.copy(this);let l=1/r,u=1/o,h=1/a;return qn.elements[0]*=l,qn.elements[1]*=l,qn.elements[2]*=l,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=h,qn.elements[9]*=h,qn.elements[10]*=h,e.setFromRotationMatrix(qn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Zn,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Zn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Po)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Zn,c=!1){let l=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Zn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Po)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},_r=new B,qn=new fe,J0=new B(0,0,0),$0=new B(1,1,1),qi=new B,Oa=new B,Mn=new B,Jf=new fe,$f=new $n,Sn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(te(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Jf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $f.setFromEuler(this),this.setFromQuaternion($f,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var No=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},K0=0,Kf=new B,vr=new $n,wi=new fe,Ba=new B,Mo=new B,j0=new B,Q0=new $n,jf=new B(1,0,0),Qf=new B(0,1,0),td=new B(0,0,1),ed={type:"added"},tm={type:"removed"},yr={type:"childadded",child:null},Eh={type:"childremoved",child:null},Ye=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Sn,i=new $n,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Zt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new No,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(jf,t)}rotateY(t){return this.rotateOnAxis(Qf,t)}rotateZ(t){return this.rotateOnAxis(td,t)}translateOnAxis(t,e){return Kf.copy(t).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jf,t)}translateY(t){return this.translateOnAxis(Qf,t)}translateZ(t){return this.translateOnAxis(td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ba.copy(t):Ba.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Mo,Ba,this.up):wi.lookAt(Ba,Mo,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(wi),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ed),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(tm),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ed),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,j0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,Q0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new B(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=new B,Ti=new B,Ah=new B,Ei=new B,Mr=new B,br=new B,nd=new B,Ch=new B,Rh=new B,Ih=new B,Ph=new he,Lh=new he,Dh=new he,Ji=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Yn.subVectors(s,e),Ti.subVectors(i,e),Ah.subVectors(t,e);let o=Yn.dot(Yn),a=Yn.dot(Ti),c=Yn.dot(Ah),l=Ti.dot(Ti),u=Ti.dot(Ah),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(o,Ei.y),c.addScaledVector(a,Ei.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ph.setScalar(0),Lh.setScalar(0),Dh.setScalar(0),Ph.fromBufferAttribute(t,e),Lh.fromBufferAttribute(t,i),Dh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ph,r.x),o.addScaledVector(Lh,r.y),o.addScaledVector(Dh,r.z),o}static isFrontFacing(t,e,i,s){return Yn.subVectors(i,e),Ti.subVectors(t,e),Yn.cross(Ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Yn.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,i),br.subVectors(r,i),Ch.subVectors(t,i);let c=Mr.dot(Ch),l=br.dot(Ch);if(c<=0&&l<=0)return e.copy(i);Rh.subVectors(t,s);let u=Mr.dot(Rh),h=br.dot(Rh);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Mr,o);Ih.subVectors(t,r);let d=Mr.dot(Ih),g=br.dot(Ih);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(br,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return nd.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(nd,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(Mr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},za={h:0,s:0,l:0};function Uh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Gt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=W0(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Uh(o,r,t+1/3),this.g=Uh(o,r,t),this.b=Uh(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let i=lp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return ie.workingToColorSpace(je.copy(this),t),Math.round(te(je.r*255,0,255))*65536+Math.round(te(je.g*255,0,255))*256+Math.round(te(je.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(je.copy(this),e);let i=je.r,s=je.g,r=je.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=rn){ie.workingToColorSpace(je.copy(this),t);let e=je.r,i=je.g,s=je.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(za);let i=gh(Yi.h,za.h,e),s=gh(Yi.s,za.s,e),r=gh(Yi.l,za.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Gt;Gt.NAMES=lp;var em=0,Li=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=Ri,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=il,this.blendDst=sl,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(i.blending=this.blending),this.side!==Ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==il&&(i.blendSrc=this.blendSrc),this.blendDst!==sl&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fi=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var De=new B,ka=new xt,nm=0,Qe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yh,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ka.fromBufferAttribute(this,e),ka.applyMatrix3(t),this.setXY(e,ka.x,ka.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=_o(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_o(e,this.array)),e}setX(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_o(e,this.array)),e}setY(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_o(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_o(e,this.array)),e}setW(t,e){return this.normalized&&(e=fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),s=fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=fn(e,this.array),i=fn(i,this.array),s=fn(s,this.array),r=fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yh&&(t.usage=this.usage),t}};var Fo=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Oo=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var be=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},im=0,On=new fe,Nh=new Ye,Sr=new B,bn=new ui,bo=new ui,Be=new B,tn=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gu(t)?Oo:Fo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return Nh.lookAt(t),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new be(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(bn.min,bo.min),bn.expandByPoint(Be),Be.addVectors(bn.max,bo.max),bn.expandByPoint(Be)):(bn.expandByPoint(bo.min),bn.expandByPoint(bo.max))}bn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Be.fromBufferAttribute(a,l),c&&(Sr.fromBufferAttribute(t,l),Be.add(Sr)),s=Math.max(s,i.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<i.count;L++)a[L]=new B,c[L]=new B;let l=new B,u=new B,h=new B,f=new xt,d=new xt,g=new xt,x=new B,p=new B;function m(L,S,T){l.fromBufferAttribute(i,L),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,T),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,T),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(I),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),a[L].add(x),a[S].add(x),a[T].add(x),c[L].add(p),c[S].add(p),c[T].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,S=v.length;L<S;++L){let T=v[L],I=T.start,U=T.count;for(let E=I,D=I+U;E<D;E+=3)m(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let y=new B,_=new B,A=new B,b=new B;function R(L){A.fromBufferAttribute(s,L),b.copy(A);let S=a[L];y.copy(S),y.sub(A.multiplyScalar(A.dot(S))).normalize(),_.crossVectors(b,S);let I=_.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,I)}for(let L=0,S=v.length;L<S;++L){let T=v[L],I=T.start,U=T.count;for(let E=I,D=I+U;E<D;E+=3)R(t.getX(E+0)),R(t.getX(E+1)),R(t.getX(E+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,u=new B,h=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let m=0;m<u;m++)f[g++]=l[d++]}return new Qe(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},id=new fe,bs=new Uo,Va=new Pi,sd=new B,Ha=new B,Ga=new B,Wa=new B,Fh=new B,Xa=new B,rd=new B,qa=new B,ze=class extends Ye{constructor(t=new tn,e=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Xa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Fh.fromBufferAttribute(h,t),o?Xa.addScaledVector(Fh,u):Xa.addScaledVector(Fh.sub(e),u))}e.add(Xa)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Va.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Va,sd)===null||bs.origin.distanceToSquared(sd)>(t.far-t.near)**2))&&(id.copy(r).invert(),bs.copy(t.ray).applyMatrix4(id),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,A=y;_<A;_+=3){let b=a.getX(_),R=a.getX(_+1),L=a.getX(_+2);s=Ya(this,m,t,i,l,u,h,b,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=Ya(this,o,t,i,l,u,h,v,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],v=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let _=v,A=y;_<A;_+=3){let b=_,R=_+1,L=_+2;s=Ya(this,m,t,i,l,u,h,b,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let v=p,y=p+1,_=p+2;s=Ya(this,o,t,i,l,u,h,v,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function sm(n,t,e,i,s,r,o,a){let c;if(t.side===Ze?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ci,a),c===null)return null;qa.copy(a),qa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(qa);return l<e.near||l>e.far?null:{distance:l,point:qa.clone(),object:n}}function Ya(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Ha),n.getVertexPosition(c,Ga),n.getVertexPosition(l,Wa);let u=sm(n,t,e,i,Ha,Ga,Wa,rd);if(u){let h=new B;Ji.getBarycoord(rd,Ha,Ga,Wa,h),s&&(u.uv=Ji.getInterpolatedAttribute(s,a,c,l,h,new xt)),r&&(u.uv1=Ji.getInterpolatedAttribute(r,a,c,l,h,new xt)),o&&(u.normal=Ji.getInterpolatedAttribute(o,a,c,l,h,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new B,materialIndex:0};Ji.getNormal(Ha,Ga,Wa,f.normal),u.face=f,u.barycoord=h}return u}var Kn=class n extends tn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(h,2));function g(x,p,m,v,y,_,A,b,R,L,S){let T=_/R,I=A/L,U=_/2,E=A/2,D=b/2,F=R+1,z=L+1,Z=0,O=0,j=new B;for(let ot=0;ot<z;ot++){let Mt=ot*I-E;for(let Wt=0;Wt<F;Wt++){let Qt=Wt*T-U;j[x]=Qt*v,j[p]=Mt*y,j[m]=D,l.push(j.x,j.y,j.z),j[x]=0,j[p]=0,j[m]=b>0?1:-1,u.push(j.x,j.y,j.z),h.push(Wt/R),h.push(1-ot/L),Z+=1}}for(let ot=0;ot<L;ot++)for(let Mt=0;Mt<R;Mt++){let Wt=f+Mt+F*ot,Qt=f+Mt+F*(ot+1),re=f+(Mt+1)+F*(ot+1),kt=f+(Mt+1)+F*ot;c.push(Wt,Qt,kt),c.push(Qt,re,kt),O+=6}a.addGroup(d,O,S),d+=O,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function zs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function en(n){let t={};for(let e=0;e<n.length;e++){let i=zs(n[e]);for(let s in i)t[s]=i[s]}return t}function rm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var cp={clone:zs,merge:en},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wn=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Bo=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new B,od=new xt,ad=new xt,qe=class extends Bo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return al*2*Math.atan(Math.tan(mh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,od,ad),e.subVectors(ad,od)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},wr=-90,Tr=1,ul=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(wr,Tr,t,e);s.layers=this.layers,this.add(s);let r=new qe(wr,Tr,t,e);r.layers=this.layers,this.add(r);let o=new qe(wr,Tr,t,e);o.layers=this.layers,this.add(o);let a=new qe(wr,Tr,t,e);a.layers=this.layers,this.add(a);let c=new qe(wr,Tr,t,e);c.layers=this.layers,this.add(c);let l=new qe(wr,Tr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},zo=class extends on{constructor(t=[],e=Os,i,s,r,o,a,c,l,u){super(t,e,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fl=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:Ui});r.uniforms.tEquirect.value=e;let o=new ze(s,r),a=e.minFilter;return e.minFilter===is&&(e.minFilter=Jn),new ul(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ts=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ts,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ts,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ts,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ts;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ko=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Gt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Is=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var dl=class extends on{constructor(t=null,e=1,i=1,s,r,o,a,c,l=dn,u=dn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vo=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Er=new fe,ld=new fe,Za=[],cd=new ui,cm=new fe,So=new ze,wo=new Pi,Ho=class extends ze{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),cd.copy(t.boundingBox).applyMatrix4(Er),this.boundingBox.union(cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Er),wo.copy(t.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(i),t.ray.intersectsSphere(wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),ld.multiplyMatrices(i,Er),So.matrixWorld=ld,So.raycast(t,Za);for(let o=0,a=Za.length;o<a;o++){let c=Za[o];c.instanceId=r,c.object=this,e.push(c)}Za.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new dl(new Float32Array(s*this.count),s,this.count,Zl,Qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oh=new B,hm=new B,um=new Zt,ci=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Oh.subVectors(i,e).cross(hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Oh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||um.getNormalMatrix(t),s=this.coplanarPoint(Oh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ss=new Pi,fm=new xt(.5,.5),Ja=new B,Lr=class{constructor(t=new ci,e=new ci,i=new ci,s=new ci,r=new ci,o=new ci){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],v=r[12],y=r[13],_=r[14],A=r[15];if(s[0].setComponents(l-o,d-u,m-g,A-v).normalize(),s[1].setComponents(l+o,d+u,m+g,A+v).normalize(),s[2].setComponents(l+a,d+h,m+x,A+y).normalize(),s[3].setComponents(l-a,d-h,m-x,A-y).normalize(),i)s[4].setComponents(c,f,p,_).normalize(),s[5].setComponents(l-c,d-f,m-p,A-_).normalize();else if(s[4].setComponents(l-c,d-f,m-p,A-_).normalize(),e===Zn)s[5].setComponents(l+c,d+f,m+p,A+_).normalize();else if(e===Po)s[5].setComponents(c,f,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=fm.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Dr=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hd=new fe,Zh=new Uo,$a=new Pi,Ka=new B,Go=class extends Ye{constructor(t=new tn,e=new Dr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,t.ray.intersectsSphere($a)===!1)return;hd.copy(s).invert(),Zh.copy(t.ray).applyMatrix4(hd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=l.getX(g);Ka.fromBufferAttribute(h,p),ud(Ka,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ka.fromBufferAttribute(h,g),ud(Ka,g,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ud(n,t,e,i,s,r,o){let a=Zh.distanceSqToPoint(n);if(a<e){let c=new B;Zh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Wo=class extends on{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xo=class extends on{constructor(t,e,i=ss,s,r,o,a=dn,c=dn,l,u=Cr,h=1){if(u!==Cr&&u!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},qo=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ps=class n extends tn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],p=i/2,m=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(f,3)),this.setAttribute("uv",new be(d,2));function v(){let _=new B,A=new B,b=0,R=(e-t)/i;for(let L=0;L<=r;L++){let S=[],T=L/r,I=T*(e-t)+t;for(let U=0;U<=s;U++){let E=U/s,D=E*c+a,F=Math.sin(D),z=Math.cos(D);A.x=I*F,A.y=-T*i+p,A.z=I*z,h.push(A.x,A.y,A.z),_.set(F,R,z).normalize(),f.push(_.x,_.y,_.z),d.push(E,1-T),S.push(g++)}x.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let T=x[S][L],I=x[S+1][L],U=x[S+1][L+1],E=x[S][L+1];(t>0||S!==0)&&(u.push(T,I,E),b+=3),(e>0||S!==r-1)&&(u.push(I,U,E),b+=3)}l.addGroup(m,b,0),m+=b}function y(_){let A=g,b=new xt,R=new B,L=0,S=_===!0?t:e,T=_===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,p*T,0),f.push(0,T,0),d.push(.5,.5),g++;let I=g;for(let U=0;U<=s;U++){let D=U/s*c+a,F=Math.cos(D),z=Math.sin(D);R.x=S*z,R.y=p*T,R.z=S*F,h.push(R.x,R.y,R.z),f.push(0,T,0),b.x=F*.5+.5,b.y=z*.5*T+.5,d.push(b.x,b.y),g++}for(let U=0;U<s;U++){let E=A+U,D=I+U;_===!0?u.push(D,D+1,E):u.push(D+1,D,E),L+=3}l.addGroup(m,L,_===!0?1:2),m+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yo=class n extends Ps{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pl=class n extends tn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(r.slice(),3)),this.setAttribute("uv",new be(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new B,_=new B,A=new B;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],_),d(e[b+2],A),c(y,_,A,v)}function c(v,y,_,A){let b=A+1,R=[];for(let L=0;L<=b;L++){R[L]=[];let S=v.clone().lerp(_,L/b),T=y.clone().lerp(_,L/b),I=b-L;for(let U=0;U<=I;U++)U===0&&L===b?R[L][U]=S:R[L][U]=S.clone().lerp(T,U/I)}for(let L=0;L<b;L++)for(let S=0;S<2*(b-L)-1;S++){let T=Math.floor(S/2);S%2===0?(f(R[L][T+1]),f(R[L+1][T]),f(R[L][T])):(f(R[L][T+1]),f(R[L+1][T+1]),f(R[L+1][T]))}}function l(v){let y=new B;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let v=new B;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=p(v)/2/Math.PI+.5,A=m(v)/Math.PI+.5;o.push(_,1-A)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],A=o[v+4],b=Math.max(y,_,A),R=Math.min(y,_,A);b>.9&&R<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),A<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let v=new B,y=new B,_=new B,A=new B,b=new xt,R=new xt,L=new xt;for(let S=0,T=0;S<r.length;S+=9,T+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),b.set(o[T+0],o[T+1]),R.set(o[T+2],o[T+3]),L.set(o[T+4],o[T+5]),A.copy(v).add(y).add(_).divideScalar(3);let I=p(A);x(b,T+0,v,I),x(R,T+2,y,I),x(L,T+4,_,I)}}function x(v,y,_,A){A<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=A/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Zo=class n extends pl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new xt:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],o=[],a=new B,c=new fe;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new B)}r[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(te(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(te(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ur=class extends Tn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new xt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ml=class extends Ur{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _u(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ja=new B,Bh=new _u,zh=new _u,kh=new _u,gl=class extends Tn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(ja.subVectors(s[0],s[1]).add(s[0]),l=ja);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ja.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ja),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Bh.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,p),zh.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,p),kh.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),zh.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),kh.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Bh.calc(c),zh.calc(c),kh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function fd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function dm(n,t){let e=1-n;return e*e*t}function pm(n,t){return 2*(1-n)*n*t}function mm(n,t){return n*n*t}function Ao(n,t,e,i){return dm(n,t)+pm(n,e)+mm(n,i)}function gm(n,t){let e=1-n;return e*e*e*t}function xm(n,t){let e=1-n;return 3*e*e*n*t}function _m(n,t){return 3*(1-n)*n*n*t}function vm(n,t){return n*n*n*t}function Co(n,t,e,i,s){return gm(n,t)+xm(n,e)+_m(n,i)+vm(n,s)}var Jo=class extends Tn{constructor(t=new xt,e=new xt,i=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xl=class extends Tn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y),Co(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends Tn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends Tn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Tn{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ao(t,s.x,r.x,o.x),Ao(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends Tn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Ao(t,s.x,r.x,o.x),Ao(t,s.y,r.y,o.y),Ao(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jo=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(fd(a,c.x,l.x,u.x,h.x),fd(a,c.y,l.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new xt().fromArray(s))}return this}},Jh=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:gl,CubicBezierCurve:Jo,CubicBezierCurve3:xl,EllipseCurve:Ur,LineCurve:$o,LineCurve3:_l,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:vl,SplineCurve:jo}),yl=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jh[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Jh[s.type]().fromJSON(s))}return this}},Qo=class extends yl{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new $o(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ko(this.currentPoint.clone(),new xt(t,e),new xt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Jo(this.currentPoint.clone(),new xt(t,e),new xt(i,s),new xt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new jo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){let l=new Ur(t,e,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Nr=class extends Qo{constructor(t){super(t),this.uuid=Hr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Qo().fromJSON(s))}return this}};function ym(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=hp(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Tm(n,t,r,e)),n.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){let d=n[f],g=n[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return ta(r,o,e,a,c,l,0),o}function hp(n,t,e,i,s){let r;if(s===Fm(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=dd(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=dd(o/i|0,n[o],n[o+1],r);return r&&Fr(r,r.next)&&(na(r),r=r.next),r}function Ls(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Fr(e,e.next)||Te(e.prev,e,e.next)===0)){if(na(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ta(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Im(n,i,s,r);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?bm(n,i,s,r):Mm(n)){t.push(c.i,n.i,l.i),na(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Sm(Ls(n),t),ta(n,t,e,i,s,r,2)):o===2&&wm(n,t,e,i,s,r):ta(Ls(n),t,e,i,s,r,1);break}}}function Mm(n){let t=n.prev,e=n,i=n.next;if(Te(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Eo(s,a,r,c,o,l,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Te(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),x=Math.max(a,c,l),p=Math.max(u,h,f),m=$h(d,g,t,e,i),v=$h(x,p,t,e,i),y=n.prevZ,_=n.nextZ;for(;y&&y.z>=m&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Eo(a,u,c,h,l,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Eo(a,u,c,h,l,f,_.x,_.y)&&Te(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Eo(a,u,c,h,l,f,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==o&&Eo(a,u,c,h,l,f,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Sm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Fr(i,s)&&fp(i,e,e.next,s)&&ea(i,s)&&ea(s,i)&&(t.push(i.i,e.i,s.i),na(e),na(e.next),e=n=s),e=e.next}while(e!==n);return Ls(e)}function wm(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dm(o,a)){let c=dp(o,a);o=Ls(o,o.next),c=Ls(c,c.next),ta(o,t,e,i,s,r,0),ta(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Tm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=hp(n,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Lm(l))}s.sort(Em);for(let r=0;r<s.length;r++)e=Am(s[r],e);return e}function Em(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Am(n,t){let e=Cm(n,t);if(!e)return t;let i=dp(e,n);return Ls(i,i.next),Ls(e,e.next)}function Cm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Fr(n,e))return e;do{if(Fr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&up(s<l?i:r,s,c,l,s<l?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);ea(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Rm(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Rm(n,t){return Te(n.prev,n,t.prev)<0&&Te(t.next,n,n.next)<0}function Im(n,t,e,i){let s=n;do s.z===0&&(s.z=$h(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Pm(s)}function Pm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function $h(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Lm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function up(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Eo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&up(n,t,e,i,s,r,o,a)}function Dm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Um(n,t)&&(ea(n,t)&&ea(t,n)&&Nm(n,t)&&(Te(n.prev,n,t.prev)||Te(n,t.prev,t))||Fr(n,t)&&Te(n.prev,n,n.next)>0&&Te(t.prev,t,t.next)>0)}function Te(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Fr(n,t){return n.x===t.x&&n.y===t.y}function fp(n,t,e,i){let s=tl(Te(n,t,e)),r=tl(Te(n,t,i)),o=tl(Te(e,i,n)),a=tl(Te(e,i,t));return!!(s!==r&&o!==a||s===0&&Qa(n,e,t)||r===0&&Qa(n,i,t)||o===0&&Qa(e,n,i)||a===0&&Qa(e,t,i))}function Qa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function tl(n){return n>0?1:n<0?-1:0}function Um(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&fp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ea(n,t){return Te(n.prev,n,n.next)<0?Te(n,t,n.next)>=0&&Te(n,n.prev,t)>=0:Te(n,t,n.prev)<0||Te(n,n.next,t)<0}function Nm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function dp(n,t){let e=Kh(n.i,n.x,n.y),i=Kh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function dd(n,t,e,i){let s=Kh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function na(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fm(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var jh=class{static triangulate(t,e,i=2){return ym(t,e,i)}},Es=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];pd(t),md(i,t);let o=t.length;e.forEach(pd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,md(i,e[c]);let a=jh.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function pd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function md(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ia=class n extends tn{constructor(t=new Nr([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Om,y,_=!1,A,b,R,L;m&&(y=m.getSpacedPoints(u),_=!0,f=!1,A=m.computeFrenetFrames(u,!1),b=new B,R=new B,L=new B),f||(p=0,d=0,g=0,x=0);let S=a.extractPoints(l),T=S.shape,I=S.holes;if(!Es.isClockWise(T)){T=T.reverse();for(let st=0,nt=I.length;st<nt;st++){let et=I[st];Es.isClockWise(et)&&(I[st]=et.reverse())}}function E(st){let et=10000000000000001e-36,tt=st[0];for(let dt=1;dt<=st.length;dt++){let H=dt%st.length,$=st[H],ft=$.x-tt.x,Ct=$.y-tt.y,P=ft*ft+Ct*Ct,w=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(tt.x),Math.abs(tt.y)),X=et*w*w;if(P<=X){st.splice(H,1),dt--;continue}tt=$}}E(T),I.forEach(E);let D=I.length,F=T;for(let st=0;st<D;st++){let nt=I[st];T=T.concat(nt)}function z(st,nt,et){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(nt,et)}let Z=T.length;function O(st,nt,et){let tt,dt,H,$=st.x-nt.x,ft=st.y-nt.y,Ct=et.x-st.x,P=et.y-st.y,w=$*$+ft*ft,X=$*P-ft*Ct;if(Math.abs(X)>Number.EPSILON){let J=Math.sqrt(w),at=Math.sqrt(Ct*Ct+P*P),Q=nt.x-ft/J,Ut=nt.y+$/J,pt=et.x-P/at,It=et.y+Ct/at,Pt=((pt-Q)*P-(It-Ut)*Ct)/($*P-ft*Ct);tt=Q+$*Pt-st.x,dt=Ut+ft*Pt-st.y;let lt=tt*tt+dt*dt;if(lt<=2)return new xt(tt,dt);H=Math.sqrt(lt/2)}else{let J=!1;$>Number.EPSILON?Ct>Number.EPSILON&&(J=!0):$<-Number.EPSILON?Ct<-Number.EPSILON&&(J=!0):Math.sign(ft)===Math.sign(P)&&(J=!0),J?(tt=-ft,dt=$,H=Math.sqrt(w)):(tt=$,dt=ft,H=Math.sqrt(w/2))}return new xt(tt/H,dt/H)}let j=[];for(let st=0,nt=F.length,et=nt-1,tt=st+1;st<nt;st++,et++,tt++)et===nt&&(et=0),tt===nt&&(tt=0),j[st]=O(F[st],F[et],F[tt]);let ot=[],Mt,Wt=j.concat();for(let st=0,nt=D;st<nt;st++){let et=I[st];Mt=[];for(let tt=0,dt=et.length,H=dt-1,$=tt+1;tt<dt;tt++,H++,$++)H===dt&&(H=0),$===dt&&($=0),Mt[tt]=O(et[tt],et[H],et[$]);ot.push(Mt),Wt=Wt.concat(Mt)}let Qt;if(p===0)Qt=Es.triangulateShape(F,I);else{let st=[],nt=[];for(let et=0;et<p;et++){let tt=et/p,dt=d*Math.cos(tt*Math.PI/2),H=g*Math.sin(tt*Math.PI/2)+x;for(let $=0,ft=F.length;$<ft;$++){let Ct=z(F[$],j[$],H);Dt(Ct.x,Ct.y,-dt),tt===0&&st.push(Ct)}for(let $=0,ft=D;$<ft;$++){let Ct=I[$];Mt=ot[$];let P=[];for(let w=0,X=Ct.length;w<X;w++){let J=z(Ct[w],Mt[w],H);Dt(J.x,J.y,-dt),tt===0&&P.push(J)}tt===0&&nt.push(P)}}Qt=Es.triangulateShape(st,nt)}let re=Qt.length,kt=g+x;for(let st=0;st<Z;st++){let nt=f?z(T[st],Wt[st],kt):T[st];_?(R.copy(A.normals[0]).multiplyScalar(nt.x),b.copy(A.binormals[0]).multiplyScalar(nt.y),L.copy(y[0]).add(R).add(b),Dt(L.x,L.y,L.z)):Dt(nt.x,nt.y,0)}for(let st=1;st<=u;st++)for(let nt=0;nt<Z;nt++){let et=f?z(T[nt],Wt[nt],kt):T[nt];_?(R.copy(A.normals[st]).multiplyScalar(et.x),b.copy(A.binormals[st]).multiplyScalar(et.y),L.copy(y[st]).add(R).add(b),Dt(L.x,L.y,L.z)):Dt(et.x,et.y,h/u*st)}for(let st=p-1;st>=0;st--){let nt=st/p,et=d*Math.cos(nt*Math.PI/2),tt=g*Math.sin(nt*Math.PI/2)+x;for(let dt=0,H=F.length;dt<H;dt++){let $=z(F[dt],j[dt],tt);Dt($.x,$.y,h+et)}for(let dt=0,H=I.length;dt<H;dt++){let $=I[dt];Mt=ot[dt];for(let ft=0,Ct=$.length;ft<Ct;ft++){let P=z($[ft],Mt[ft],tt);_?Dt(P.x,P.y+y[u-1].y,y[u-1].x+et):Dt(P.x,P.y,h+et)}}}K(),rt();function K(){let st=s.length/3;if(f){let nt=0,et=Z*nt;for(let tt=0;tt<re;tt++){let dt=Qt[tt];wt(dt[2]+et,dt[1]+et,dt[0]+et)}nt=u+p*2,et=Z*nt;for(let tt=0;tt<re;tt++){let dt=Qt[tt];wt(dt[0]+et,dt[1]+et,dt[2]+et)}}else{for(let nt=0;nt<re;nt++){let et=Qt[nt];wt(et[2],et[1],et[0])}for(let nt=0;nt<re;nt++){let et=Qt[nt];wt(et[0]+Z*u,et[1]+Z*u,et[2]+Z*u)}}i.addGroup(st,s.length/3-st,0)}function rt(){let st=s.length/3,nt=0;mt(F,nt),nt+=F.length;for(let et=0,tt=I.length;et<tt;et++){let dt=I[et];mt(dt,nt),nt+=dt.length}i.addGroup(st,s.length/3-st,1)}function mt(st,nt){let et=st.length;for(;--et>=0;){let tt=et,dt=et-1;dt<0&&(dt=st.length-1);for(let H=0,$=u+p*2;H<$;H++){let ft=Z*H,Ct=Z*(H+1),P=nt+tt+ft,w=nt+dt+ft,X=nt+dt+Ct,J=nt+tt+Ct;Jt(P,w,X,J)}}}function Dt(st,nt,et){c.push(st),c.push(nt),c.push(et)}function wt(st,nt,et){$t(st),$t(nt),$t(et);let tt=s.length/3,dt=v.generateTopUV(i,s,tt-3,tt-2,tt-1);N(dt[0]),N(dt[1]),N(dt[2])}function Jt(st,nt,et,tt){$t(st),$t(nt),$t(tt),$t(nt),$t(et),$t(tt);let dt=s.length/3,H=v.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);N(H[0]),N(H[1]),N(H[3]),N(H[1]),N(H[2]),N(H[3])}function $t(st){s.push(c[st*3+0]),s.push(c[st*3+1]),s.push(c[st*3+2])}function N(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Bm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jh[s.type]().fromJSON(s)),new n(i,t.options)}},Om={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new xt(r,o),new xt(a,c),new xt(l,u)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new xt(o,1-c),new xt(l,1-h),new xt(f,1-g),new xt(x,1-m)]:[new xt(a,1-c),new xt(u,1-h),new xt(d,1-g),new xt(p,1-m)]}};function Bm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Di=class n extends tn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let v=m*f-o;for(let y=0;y<l;y++){let _=y*h-r;g.push(_,-v,0),x.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<a;v++){let y=v+l*m,_=v+l*(m+1),A=v+1+l*(m+1),b=v+1+l*m;d.push(y,_,b),d.push(_,A,b)}this.setIndex(d),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ds=class n extends tn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new B,f=new B,d=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let v=[],y=m/i,_=0;m===0&&o===0?_=.5/e:m===i&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){let b=A/e;h.x=-t*Math.cos(s+b*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+b*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),p.push(b+_,1-y),v.push(l++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let y=u[m][v+1],_=u[m][v],A=u[m+1][v],b=u[m+1][v+1];(m!==0||o>0)&&d.push(y,_,b),(m!==i-1||c<Math.PI)&&d.push(_,A,b)}this.setIndex(d),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var sa=class n extends tn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new B,h=new B,f=new B;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let x=g/s*r,p=d/i*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(x),h.y=(t+e*Math.cos(p))*Math.sin(x),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,p,v),o.push(p,m,v)}this.setIndex(o),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ji=class extends Li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ml=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function el(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends Us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gh,endingEnd:Gh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wh:r=t,a=2*e-i;break;case Xh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Wh:o=t,c=2*i-e;break;case Xh:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,v=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*p+(1.5+d)*x+.5*g,_=d*p-d*x;for(let A=0;A!==a;++A)r[A]=m*o[u+A]+v*o[l+A]+y*o[c+A]+_*o[h+A];return r}},wl=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Tl=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=el(e,this.TimeBufferType),this.values=el(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:el(t.times,Array),values:el(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case ol:e=this.InterpolantFactoryMethodLinear;break;case nl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return nl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&zm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===nl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let x=e[h+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ol;var Qi=class extends En{constructor(t,e,i){super(t,e,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Ro;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="color";var Al=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};Al.prototype.ValueTypeName="number";var Cl=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)$n.slerpFlat(r,0,o,l-a,o,l,c);return r}},ra=class extends En{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends En{constructor(t,e,i){super(t,e,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ro;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};Rl.prototype.ValueTypeName="vector";var Il=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},pp=new Il,Pl=class{constructor(t){this.manager=t!==void 0?t:pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ns=class extends Or{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Vh=new fe,gd=new B,xd=new B,Ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;gd.setFromMatrixPosition(t.matrixWorld),e.position.copy(gd),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _d=new fe,To=new B,Hh=new B,Qh=class extends Ll{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),To.setFromMatrixPosition(t.matrixWorld),i.position.copy(To),Hh.copy(i.position),Hh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Hh),i.updateMatrixWorld(),s.makeTranslation(-To.x,-To.y,-To.z),_d.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_d,i.coordinateSystem,i.reversedDepth)}},es=class extends Or{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Fs=class extends Bo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tu=class extends Ll{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new tu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Dl=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var vu="\\[\\]\\.:\\/",km=new RegExp("["+vu+"]","g"),yu="[^"+vu+"]",Vm="[^"+vu.replace("\\.","")+"]",Hm=/((?:WC+[\/:])*)/.source.replace("WC",yu),Gm=/(WCOD+)?/.source.replace("WCOD",Vm),Wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),qm=new RegExp("^"+Hm+Gm+Wm+Xm+"$"),Ym=["material","materials","bones","map"],eu=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(km,"")}static parseTrackName(t){let e=qm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ym.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=eu;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iy=new Float32Array(1);function Mu(n,t,e,i){let s=Zm(i);switch(e){case hu:return n*t;case Zl:return n*t/s.components*s.byteLength;case Jl:return n*t/s.components*s.byteLength;case fu:return n*t*2/s.components*s.byteLength;case $l:return n*t*2/s.components*s.byteLength;case uu:return n*t*3/s.components*s.byteLength;case Bn:return n*t*4/s.components*s.byteLength;case Kl:return n*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fa:case da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ql:case ec:return Math.max(n,16)*Math.max(t,8)/4;case jl:case tc:return Math.max(n,8)*Math.max(t,8)/2;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case vc:case yc:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case bc:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case wc:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Zm(n){switch(n){case jn:case ou:return{byteLength:1,components:1};case Br:case au:case zr:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case ss:case Xl:case Qn:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $m(n){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,a),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jm=`#ifdef USE_ALPHAHASH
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
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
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
#endif`,sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ag=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,ug=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yg=`#define PI 3.141592653589793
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
} // validated`,Mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bg=`vec3 transformedNormal = objectNormal;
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
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#endif`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Jg=`struct PhysicalMaterial {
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
}`,$g=`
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ix=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,ax=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,dx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vx=`#ifdef USE_NORMALMAP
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
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nx=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`#include <common>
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
}`,i1=`#if DEPTH_PACKING == 3200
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
}`,s1=`#define DISTANCE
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
}`,r1=`#define DISTANCE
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l1=`uniform float scale;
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
}`,c1=`uniform vec3 diffuse;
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
}`,h1=`#include <common>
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
}`,u1=`uniform vec3 diffuse;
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
}`,f1=`#define LAMBERT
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
}`,d1=`#define LAMBERT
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
}`,p1=`#define MATCAP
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
}`,m1=`#define MATCAP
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
}`,g1=`#define NORMAL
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
}`,x1=`#define NORMAL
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
}`,_1=`#define PHONG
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
}`,v1=`#define PHONG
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
}`,y1=`#define STANDARD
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
}`,M1=`#define STANDARD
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
}`,b1=`#define TOON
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
}`,S1=`#define TOON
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
}`,w1=`uniform float size;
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
}`,T1=`uniform vec3 diffuse;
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
}`,E1=`#include <common>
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
}`,A1=`uniform vec3 color;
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
}`,C1=`uniform float rotation;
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
}`,R1=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:Km,alphahash_pars_fragment:jm,alphamap_fragment:Qm,alphamap_pars_fragment:tg,alphatest_fragment:eg,alphatest_pars_fragment:ng,aomap_fragment:ig,aomap_pars_fragment:sg,batching_pars_vertex:rg,batching_vertex:og,begin_vertex:ag,beginnormal_vertex:lg,bsdfs:cg,iridescence_fragment:hg,bumpmap_pars_fragment:ug,clipping_planes_fragment:fg,clipping_planes_pars_fragment:dg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:mg,color_fragment:gg,color_pars_fragment:xg,color_pars_vertex:_g,color_vertex:vg,common:yg,cube_uv_reflection_fragment:Mg,defaultnormal_vertex:bg,displacementmap_pars_vertex:Sg,displacementmap_vertex:wg,emissivemap_fragment:Tg,emissivemap_pars_fragment:Eg,colorspace_fragment:Ag,colorspace_pars_fragment:Cg,envmap_fragment:Rg,envmap_common_pars_fragment:Ig,envmap_pars_fragment:Pg,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Gg,envmap_vertex:Dg,fog_vertex:Ug,fog_pars_vertex:Ng,fog_fragment:Fg,fog_pars_fragment:Og,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:zg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Hg,lights_toon_fragment:Wg,lights_toon_pars_fragment:Xg,lights_phong_fragment:qg,lights_phong_pars_fragment:Yg,lights_physical_fragment:Zg,lights_physical_pars_fragment:Jg,lights_fragment_begin:$g,lights_fragment_maps:Kg,lights_fragment_end:jg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:nx,map_fragment:ix,map_pars_fragment:sx,map_particle_fragment:rx,map_particle_pars_fragment:ox,metalnessmap_fragment:ax,metalnessmap_pars_fragment:lx,morphinstance_vertex:cx,morphcolor_vertex:hx,morphnormal_vertex:ux,morphtarget_pars_vertex:fx,morphtarget_vertex:dx,normal_fragment_begin:px,normal_fragment_maps:mx,normal_pars_fragment:gx,normal_pars_vertex:xx,normal_vertex:_x,normalmap_pars_fragment:vx,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Sx,opaque_fragment:wx,packing:Tx,premultiplied_alpha_fragment:Ex,project_vertex:Ax,dithering_fragment:Cx,dithering_pars_fragment:Rx,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Lx,shadowmap_pars_vertex:Dx,shadowmap_vertex:Ux,shadowmask_pars_fragment:Nx,skinbase_vertex:Fx,skinning_pars_vertex:Ox,skinning_vertex:Bx,skinnormal_vertex:zx,specularmap_fragment:kx,specularmap_pars_fragment:Vx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Gx,transmission_fragment:Wx,transmission_pars_fragment:Xx,uv_pars_fragment:qx,uv_pars_vertex:Yx,uv_vertex:Zx,worldpos_vertex:Jx,background_vert:$x,background_frag:Kx,backgroundCube_vert:jx,backgroundCube_frag:Qx,cube_vert:t1,cube_frag:e1,depth_vert:n1,depth_frag:i1,distanceRGBA_vert:s1,distanceRGBA_frag:r1,equirect_vert:o1,equirect_frag:a1,linedashed_vert:l1,linedashed_frag:c1,meshbasic_vert:h1,meshbasic_frag:u1,meshlambert_vert:f1,meshlambert_frag:d1,meshmatcap_vert:p1,meshmatcap_frag:m1,meshnormal_vert:g1,meshnormal_frag:x1,meshphong_vert:_1,meshphong_frag:v1,meshphysical_vert:y1,meshphysical_frag:M1,meshtoon_vert:b1,meshtoon_frag:S1,points_vert:w1,points_frag:T1,shadow_vert:E1,shadow_frag:A1,sprite_vert:C1,sprite_frag:R1},_t={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},mi={basic:{uniforms:en([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:en([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:en([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:en([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:en([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Gt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:en([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:en([_t.points,_t.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:en([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:en([_t.common,_t.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:en([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:en([_t.sprite,_t.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:en([_t.common,_t.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:en([_t.lights,_t.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};mi.physical={uniforms:en([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Ec={r:0,b:0,g:0},ks=new Sn,I1=new fe;function P1(n,t,e,i,s,r,o){let a=new Gt(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,A=g(y);A===null?m(a,c):A&&A.isColor&&(m(A,1),_=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(y,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===la)?(u===void 0&&(u=new ze(new Kn(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:zs(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ks.copy(_.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),u.material.uniforms.envMap.value=A,u.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(I1.makeRotationFromEuler(ks)),u.material.toneMapped=ie.getTransfer(A.colorSpace)!==ue,(h!==A||f!==A.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=A,f=A.version,d=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ze(new Di(2,2),new wn({name:"BackgroundMaterial",uniforms:zs(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ie.getTransfer(A.colorSpace)!==ue,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,d=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,_){y.getRGB(Ec,xu(n)),i.buffers.color.setClear(Ec.r,Ec.g,Ec.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:x,addToRenderList:p,dispose:v}}function L1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(T,I,U,E,D){let F=!1,z=h(E,U,I);r!==z&&(r=z,l(r.object)),F=d(T,E,U,D),F&&g(T,E,U,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(T,I,U,E),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return n.createVertexArray()}function l(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function h(T,I,U){let E=U.wireframe===!0,D=i[T.id];D===void 0&&(D={},i[T.id]=D);let F=D[I.id];F===void 0&&(F={},D[I.id]=F);let z=F[E];return z===void 0&&(z=f(c()),F[E]=z),z}function f(T){let I=[],U=[],E=[];for(let D=0;D<e;D++)I[D]=0,U[D]=0,E[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:E,object:T,attributes:{},index:null}}function d(T,I,U,E){let D=r.attributes,F=I.attributes,z=0,Z=U.getAttributes();for(let O in Z)if(Z[O].location>=0){let ot=D[O],Mt=F[O];if(Mt===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(Mt=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(Mt=T.instanceColor)),ot===void 0||ot.attribute!==Mt||Mt&&ot.data!==Mt.data)return!0;z++}return r.attributesNum!==z||r.index!==E}function g(T,I,U,E){let D={},F=I.attributes,z=0,Z=U.getAttributes();for(let O in Z)if(Z[O].location>=0){let ot=F[O];ot===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(ot=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(ot=T.instanceColor));let Mt={};Mt.attribute=ot,ot&&ot.data&&(Mt.data=ot.data),D[O]=Mt,z++}r.attributes=D,r.attributesNum=z,r.index=E}function x(){let T=r.newAttributes;for(let I=0,U=T.length;I<U;I++)T[I]=0}function p(T){m(T,0)}function m(T,I){let U=r.newAttributes,E=r.enabledAttributes,D=r.attributeDivisors;U[T]=1,E[T]===0&&(n.enableVertexAttribArray(T),E[T]=1),D[T]!==I&&(n.vertexAttribDivisor(T,I),D[T]=I)}function v(){let T=r.newAttributes,I=r.enabledAttributes;for(let U=0,E=I.length;U<E;U++)I[U]!==T[U]&&(n.disableVertexAttribArray(U),I[U]=0)}function y(T,I,U,E,D,F,z){z===!0?n.vertexAttribIPointer(T,I,U,D,F):n.vertexAttribPointer(T,I,U,E,D,F)}function _(T,I,U,E){x();let D=E.attributes,F=U.getAttributes(),z=I.defaultAttributeValues;for(let Z in F){let O=F[Z];if(O.location>=0){let j=D[Z];if(j===void 0&&(Z==="instanceMatrix"&&T.instanceMatrix&&(j=T.instanceMatrix),Z==="instanceColor"&&T.instanceColor&&(j=T.instanceColor)),j!==void 0){let ot=j.normalized,Mt=j.itemSize,Wt=t.get(j);if(Wt===void 0)continue;let Qt=Wt.buffer,re=Wt.type,kt=Wt.bytesPerElement,K=re===n.INT||re===n.UNSIGNED_INT||j.gpuType===Xl;if(j.isInterleavedBufferAttribute){let rt=j.data,mt=rt.stride,Dt=j.offset;if(rt.isInstancedInterleavedBuffer){for(let wt=0;wt<O.locationSize;wt++)m(O.location+wt,rt.meshPerAttribute);T.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let wt=0;wt<O.locationSize;wt++)p(O.location+wt);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let wt=0;wt<O.locationSize;wt++)y(O.location+wt,Mt/O.locationSize,re,ot,mt*kt,(Dt+Mt/O.locationSize*wt)*kt,K)}else{if(j.isInstancedBufferAttribute){for(let rt=0;rt<O.locationSize;rt++)m(O.location+rt,j.meshPerAttribute);T.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let rt=0;rt<O.locationSize;rt++)p(O.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let rt=0;rt<O.locationSize;rt++)y(O.location+rt,Mt/O.locationSize,re,ot,Mt*kt,Mt/O.locationSize*rt*kt,K)}}else if(z!==void 0){let ot=z[Z];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(O.location,ot);break;case 3:n.vertexAttrib3fv(O.location,ot);break;case 4:n.vertexAttrib4fv(O.location,ot);break;default:n.vertexAttrib1fv(O.location,ot)}}}}v()}function A(){L();for(let T in i){let I=i[T];for(let U in I){let E=I[U];for(let D in E)u(E[D].object),delete E[D];delete I[U]}delete i[T]}}function b(T){if(i[T.id]===void 0)return;let I=i[T.id];for(let U in I){let E=I[U];for(let D in E)u(E[D].object),delete E[D];delete I[U]}delete i[T.id]}function R(T){for(let I in i){let U=i[I];if(U[T.id]===void 0)continue;let E=U[T.id];for(let D in E)u(E[D].object),delete E[D];delete U[T.id]}}function L(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function D1(n,t,e){let i;function s(l){i=l}function r(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function U1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Bn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==jn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Qn&&!L)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:A,maxSamples:b}}function N1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ci,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let v=r?0:i,y=v*4,_=m.clippingState||null;c.value=_,_=u(g,f,y,d);for(let A=0;A!==y;++A)_[A]=e[A];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(p,_),p[_+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function F1(n){let t=new WeakMap;function e(o,a){return a===Hl?o.mapping=Os:a===Gl&&(o.mapping=Bs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Hl||a===Gl)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new fl(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Wr=4,mp=[.125,.215,.35,.446,.526,.582],Gs=20,bu=new Fs,gp=new Gt,Su=null,wu=0,Tu=0,Eu=!1,Hs=(1+Math.sqrt(5))/2,Gr=1/Hs,xp=[new B(-Hs,Gr,0),new B(Hs,Gr,0),new B(-Gr,0,Hs),new B(Gr,0,Hs),new B(0,Hs,-Gr),new B(0,Hs,Gr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],O1=new B,Rc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=O1}=r;Su=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Tu=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Su,wu,Tu),this._renderer.xr.enabled=Eu,t.scissorTest=!1,Ac(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Os||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Su=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Tu=this._renderer.getActiveMipmapLevel(),Eu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:zr,format:Bn,colorSpace:Rs,depthBuffer:!1},s=_p(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_p(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B1(r)),this._blurMaterial=z1(r,t,e)}return s}_compileMaterial(t){let e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,bu)}_sceneToCubeUV(t,e,i,s,r){let c=new qe(90,1,e,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(gp),h.toneMapping=Ni,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new fi({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),p=new ze(new Kn,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(gp),m=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let A=this._cubeSize;Ac(s,_*A,y>2?A:0,A,A),h.setRenderTarget(s),m&&h.render(p,c),h.render(t,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Os||t.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=yp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Ac(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,bu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=xp[(s-r-1)%xp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ze(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gs-1),x=r/g,p=isFinite(r)?1+Math.floor(u*x):Gs;p>Gs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Gs}`);let m=[],v=0;for(let R=0;R<Gs;++R){let L=R/x,S=Math.exp(-L*L/2);m.push(S),R===0?v+=S:R<p&&(v+=2*S)}for(let R=0;R<m.length;R++)m[R]=m[R]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-i;let _=this._sizeLods[s],A=3*_*(s>y-Wr?s-y+Wr:0),b=4*(this._cubeSize-_);Ac(e,A,b,3*_,2*_),c.setRenderTarget(e),c.render(h,bu)}};function B1(n){let t=[],e=[],i=[],s=n,r=n-Wr+1+mp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-Wr?c=mp[o-n+Wr-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,p=2,m=1,v=new Float32Array(x*g*d),y=new Float32Array(p*g*d),_=new Float32Array(m*g*d);for(let b=0;b<d;b++){let R=b%3*2/3-1,L=b>2?0:-1,S=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];v.set(S,x*g*b),y.set(f,p*g*b);let T=[b,b,b,b,b,b];_.set(T,m*g*b)}let A=new tn;A.setAttribute("position",new Qe(v,x)),A.setAttribute("uv",new Qe(y,p)),A.setAttribute("faceIndex",new Qe(_,m)),t.push(A),s>Wr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function _p(n,t,e){let i=new hi(n,t,e);return i.texture.mapping=la,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ac(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function z1(n,t,e){let i=new Float32Array(Gs),s=new B(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function vp(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function yp(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Fu(){return`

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
	`}function k1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Hl||c===Gl,u=c===Os||c===Bs;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Rc(n)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Rc(n)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function V1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Rr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function H1(n,t,e,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let A=v[y+0],b=v[y+1],R=v[y+2];f.push(A,b,b,R,R,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let A=y+0,b=y+1,R=y+2;f.push(A,b,b,R,R,A)}}else return;let p=new(gu(f)?Oo:Fo)(f,1);p.version=x;let m=r.get(h);m&&t.remove(m),r.set(h,p)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function G1(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,i,1)}function h(f,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let m=0;for(let v=0;v<g;v++)m+=d[v]*x[v];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function W1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function X1(n,t,e){let i=new WeakMap,s=new he;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*A*4*h),R=new Do(b,_,A,h);R.type=Qn,R.needsUpdate=!0;let L=y*4;for(let T=0;T<h;T++){let I=p[T],U=m[T],E=v[T],D=_*A*4*T;for(let F=0;F<I.count;F++){let z=F*L;d===!0&&(s.fromBufferAttribute(I,F),b[D+z+0]=s.x,b[D+z+1]=s.y,b[D+z+2]=s.z,b[D+z+3]=0),g===!0&&(s.fromBufferAttribute(U,F),b[D+z+4]=s.x,b[D+z+5]=s.y,b[D+z+6]=s.z,b[D+z+7]=0),x===!0&&(s.fromBufferAttribute(E,F),b[D+z+8]=s.x,b[D+z+9]=s.y,b[D+z+10]=s.z,b[D+z+11]=E.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new xt(_,A)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function q1(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var zp=new on,Mp=new Xo(1,1),kp=new Do,Vp=new hl,Hp=new zo,bp=[],Sp=[],wp=new Float32Array(16),Tp=new Float32Array(9),Ep=new Float32Array(4);function qr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=bp[s];if(r===void 0&&(r=new Float32Array(s),bp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Pc(n,t){let e=Sp[t];e===void 0&&(e=new Int32Array(t),Sp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Y1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function $1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function K1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Ep.set(i),n.uniformMatrix2fv(this.addr,!1,Ep),Ne(e,i)}}function j1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Tp.set(i),n.uniformMatrix3fv(this.addr,!1,Tp),Ne(e,i)}}function Q1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;wp.set(i),n.uniformMatrix4fv(this.addr,!1,wp),Ne(e,i)}}function t_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function n_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function i_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function s_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function l_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Mp.compareFunction=pu,r=Mp):r=zp,e.setTexture2D(t||r,s)}function c_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Vp,s)}function h_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Hp,s)}function u_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||kp,s)}function f_(n){switch(n){case 5126:return Y1;case 35664:return Z1;case 35665:return J1;case 35666:return $1;case 35674:return K1;case 35675:return j1;case 35676:return Q1;case 5124:case 35670:return t_;case 35667:case 35671:return e_;case 35668:case 35672:return n_;case 35669:case 35673:return i_;case 5125:return s_;case 36294:return r_;case 36295:return o_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return l_;case 35679:case 36299:case 36307:return c_;case 35680:case 36300:case 36308:case 36293:return h_;case 36289:case 36303:case 36311:case 36292:return u_}}function d_(n,t){n.uniform1fv(this.addr,t)}function p_(n,t){let e=qr(t,this.size,2);n.uniform2fv(this.addr,e)}function m_(n,t){let e=qr(t,this.size,3);n.uniform3fv(this.addr,e)}function g_(n,t){let e=qr(t,this.size,4);n.uniform4fv(this.addr,e)}function x_(n,t){let e=qr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function __(n,t){let e=qr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function v_(n,t){let e=qr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function y_(n,t){n.uniform1iv(this.addr,t)}function M_(n,t){n.uniform2iv(this.addr,t)}function b_(n,t){n.uniform3iv(this.addr,t)}function S_(n,t){n.uniform4iv(this.addr,t)}function w_(n,t){n.uniform1uiv(this.addr,t)}function T_(n,t){n.uniform2uiv(this.addr,t)}function E_(n,t){n.uniform3uiv(this.addr,t)}function A_(n,t){n.uniform4uiv(this.addr,t)}function C_(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||zp,r[o])}function R_(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Vp,r[o])}function I_(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Hp,r[o])}function P_(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kp,r[o])}function L_(n){switch(n){case 5126:return d_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return __;case 35676:return v_;case 5124:case 35670:return y_;case 35667:case 35671:return M_;case 35668:case 35672:return b_;case 35669:case 35673:return S_;case 5125:return w_;case 36294:return T_;case 36295:return E_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return P_}}var Cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=f_(e.type)}},Ru=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L_(e.type)}},Iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Au=/(\w+)(\])?(\[|\.)?/g;function Ap(n,t){n.seq.push(t),n.map[t.id]=t}function D_(n,t,e){let i=n.name,s=i.length;for(Au.lastIndex=0;;){let r=Au.exec(i),o=Au.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ap(e,l===void 0?new Cu(a,n,t):new Ru(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Iu(a),Ap(e,h)),e=h}}}var Xr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);D_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Cp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var U_=37297,N_=0;function F_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Rp=new Zt;function O_(n){ie._getMatrix(Rp,ie.workingColorSpace,n);let t=`mat3( ${Rp.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case Io:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ip(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+F_(n.getShaderSource(t),a)}else return r}function B_(n,t){let e=O_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function z_(n,t){let e;switch(t){case Hd:e="Linear";break;case Gd:e="Reinhard";break;case Wd:e="Cineon";break;case Xd:e="ACESFilmic";break;case Yd:e="AgX";break;case Zd:e="Neutral";break;case qd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cc=new B;function k_(){ie.getLuminanceCoefficients(Cc);let n=Cc.x.toFixed(4),t=Cc.y.toFixed(4),e=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function H_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function G_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function pa(n){return n!==""}function Pp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var W_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(n){return n.replace(W_,q_)}var X_=new Map;function q_(n,t){let e=jt[t];if(e===void 0){let i=X_.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Pu(e)}var Y_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(n){return n.replace(Y_,Z_)}function Z_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Up(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function J_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===oa?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Md?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function $_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Os:case Bs:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function K_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Bs:t="ENVMAP_MODE_REFRACTION";break}return t}function j_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vl:t="ENVMAP_BLENDING_MULTIPLY";break;case kd:t="ENVMAP_BLENDING_MIX";break;case Vd:t="ENVMAP_BLENDING_ADD";break}return t}function Q_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function tv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=J_(e),l=$_(e),u=K_(e),h=j_(e),f=Q_(e),d=V_(e),g=H_(r),x=s.createProgram(),p,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(pa).join(`
`),m.length>0&&(m+=`
`)):(p=[Up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),m=[Up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?jt.tonemapping_pars_fragment:"",e.toneMapping!==Ni?z_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,B_("linearToOutputTexel",e.outputColorSpace),k_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pa).join(`
`)),o=Pu(o),o=Pp(o,e),o=Lp(o,e),a=Pu(a),a=Pp(a,e),a=Lp(a,e),o=Dp(o),a=Dp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=v+p+o,_=v+m+a,A=Cp(s,s.VERTEX_SHADER,y),b=Cp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,A),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(I){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(x)||"",E=s.getShaderInfoLog(A)||"",D=s.getShaderInfoLog(b)||"",F=U.trim(),z=E.trim(),Z=D.trim(),O=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,A,b);else{let ot=Ip(s,A,"vertex"),Mt=Ip(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+ot+`
`+Mt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(z===""||Z==="")&&(j=!1);j&&(I.diagnostics={runnable:O,programLog:F,vertexShader:{log:z,prefix:p},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(A),s.deleteShader(b),L=new Xr(s,x),S=G_(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(x,U_)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=N_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=b,this}var ev=0,Lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Du(t),e.set(t,i)),i}},Du=class{constructor(t){this.id=ev++,this.code=t,this.usedTimes=0}};function nv(n,t,e,i,s,r,o){let a=new No,c=new Lu,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function p(S,T,I,U,E){let D=U.fog,F=E.geometry,z=S.isMeshStandardMaterial?U.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),O=Z&&Z.mapping===la?Z.image.height:null,j=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ot=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Mt=ot!==void 0?ot.length:0,Wt=0;F.morphAttributes.position!==void 0&&(Wt=1),F.morphAttributes.normal!==void 0&&(Wt=2),F.morphAttributes.color!==void 0&&(Wt=3);let Qt,re,kt,K;if(j){let le=mi[j];Qt=le.vertexShader,re=le.fragmentShader}else Qt=S.vertexShader,re=S.fragmentShader,c.update(S),kt=c.getVertexShaderID(S),K=c.getFragmentShaderID(S);let rt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Dt=E.isInstancedMesh===!0,wt=E.isBatchedMesh===!0,Jt=!!S.map,$t=!!S.matcap,N=!!Z,st=!!S.aoMap,nt=!!S.lightMap,et=!!S.bumpMap,tt=!!S.normalMap,dt=!!S.displacementMap,H=!!S.emissiveMap,$=!!S.metalnessMap,ft=!!S.roughnessMap,Ct=S.anisotropy>0,P=S.clearcoat>0,w=S.dispersion>0,X=S.iridescence>0,J=S.sheen>0,at=S.transmission>0,Q=Ct&&!!S.anisotropyMap,Ut=P&&!!S.clearcoatMap,pt=P&&!!S.clearcoatNormalMap,It=P&&!!S.clearcoatRoughnessMap,Pt=X&&!!S.iridescenceMap,lt=X&&!!S.iridescenceThicknessMap,St=J&&!!S.sheenColorMap,Vt=J&&!!S.sheenRoughnessMap,Nt=!!S.specularMap,vt=!!S.specularColorMap,Kt=!!S.specularIntensityMap,k=at&&!!S.transmissionMap,ut=at&&!!S.thicknessMap,gt=!!S.gradientMap,At=!!S.alphaMap,ct=S.alphaTest>0,it=!!S.alphaHash,Lt=!!S.extensions,qt=Ni;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(qt=n.toneMapping);let _e={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:Qt,fragmentShader:re,defines:S.defines,customVertexShaderID:kt,customFragmentShaderID:K,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:wt,batchingColor:wt&&E._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&E.instanceColor!==null,instancingMorph:Dt&&E.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Rs,alphaToCoverage:!!S.alphaToCoverage,map:Jt,matcap:$t,envMap:N,envMapMode:N&&Z.mapping,envMapCubeUVHeight:O,aoMap:st,lightMap:nt,bumpMap:et,normalMap:tt,displacementMap:f&&dt,emissiveMap:H,normalMapObjectSpace:tt&&S.normalMapType===jd,normalMapTangentSpace:tt&&S.normalMapType===du,metalnessMap:$,roughnessMap:ft,anisotropy:Ct,anisotropyMap:Q,clearcoat:P,clearcoatMap:Ut,clearcoatNormalMap:pt,clearcoatRoughnessMap:It,dispersion:w,iridescence:X,iridescenceMap:Pt,iridescenceThicknessMap:lt,sheen:J,sheenColorMap:St,sheenRoughnessMap:Vt,specularMap:Nt,specularColorMap:vt,specularIntensityMap:Kt,transmission:at,transmissionMap:k,thicknessMap:ut,gradientMap:gt,opaque:S.transparent===!1&&S.blending===Ri&&S.alphaToCoverage===!1,alphaMap:At,alphaTest:ct,alphaHash:it,combine:S.combine,mapUv:Jt&&x(S.map.channel),aoMapUv:st&&x(S.aoMap.channel),lightMapUv:nt&&x(S.lightMap.channel),bumpMapUv:et&&x(S.bumpMap.channel),normalMapUv:tt&&x(S.normalMap.channel),displacementMapUv:dt&&x(S.displacementMap.channel),emissiveMapUv:H&&x(S.emissiveMap.channel),metalnessMapUv:$&&x(S.metalnessMap.channel),roughnessMapUv:ft&&x(S.roughnessMap.channel),anisotropyMapUv:Q&&x(S.anisotropyMap.channel),clearcoatMapUv:Ut&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:pt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:St&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(S.sheenRoughnessMap.channel),specularMapUv:Nt&&x(S.specularMap.channel),specularColorMapUv:vt&&x(S.specularColorMap.channel),specularIntensityMapUv:Kt&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:ut&&x(S.thicknessMap.channel),alphaMapUv:At&&x(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(tt||Ct),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!F.attributes.uv&&(Jt||At),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:mt,skinning:E.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Wt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:Jt&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:H&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pi,flipSided:S.side===Ze,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Lt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&S.extensions.multiDraw===!0||wt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return _e.vertexUv1s=l.has(1),_e.vertexUv2s=l.has(2),_e.vertexUv3s=l.has(3),l.clear(),_e}function m(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)T.push(I),T.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(v(T,S),y(T,S),T.push(n.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function v(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function y(S,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let T=g[S.type],I;if(T){let U=mi[T];I=cp.clone(U.uniforms)}else I=S.uniforms;return I}function A(S,T){let I;for(let U=0,E=u.length;U<E;U++){let D=u[U];if(D.cacheKey===T){I=D,++I.usedTimes;break}}return I===void 0&&(I=new tv(n,T,S,r),u.push(I)),I}function b(S){if(--S.usedTimes===0){let T=u.indexOf(S);u[T]=u[u.length-1],u.pop(),S.destroy()}}function R(S){c.remove(S)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:_,acquireProgram:A,releaseProgram:b,releaseShaderCache:R,programs:u,dispose:L}}function iv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function sv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Np(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Fp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,d,g,x,p){let m=n[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},n[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),t++,m}function a(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,f){e.length>1&&e.sort(h||sv),i.length>1&&i.sort(f||Np),s.length>1&&s.sort(f||Np)}function u(){for(let h=t,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function rv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Fp,n.set(i,[o])):s>=r.length?(o=new Fp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ov(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Gt};break;case"SpotLight":e={position:new B,direction:new B,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function av(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var lv=0;function cv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function hv(n){let t=new ov,e=av(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new B);let s=new B,r=new fe,o=new fe;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,v=0,y=0,_=0,A=0,b=0,R=0;l.sort(cv);for(let S=0,T=l.length;S<T;S++){let I=l[S],U=I.color,E=I.intensity,D=I.distance,F=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=U.r*E,h+=U.g*E,f+=U.b*E;else if(I.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(I.sh.coefficients[z],E);R++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,O=e.get(I);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,i.directionalShadow[d]=O,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=I.shadow.matrix,v++}i.directional[d]=z,d++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(U).multiplyScalar(E),z.distance=D,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[x]=z;let Z=I.shadow;if(I.map&&(i.spotLightMap[A]=I.map,A++,Z.updateMatrices(I),I.castShadow&&b++),i.spotLightMatrix[x]=Z.matrix,I.castShadow){let O=e.get(I);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=F,_++}x++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(U).multiplyScalar(E),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[p]=z,p++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let Z=I.shadow,O=e.get(I);O.shadowIntensity=Z.intensity,O.shadowBias=Z.bias,O.shadowNormalBias=Z.normalBias,O.shadowRadius=Z.radius,O.shadowMapSize=Z.mapSize,O.shadowCameraNear=Z.camera.near,O.shadowCameraFar=Z.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=F,i.pointShadowMatrix[g]=I.shadow.matrix,y++}i.point[g]=z,g++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(E),z.groundColor.copy(I.groundColor).multiplyScalar(E),i.hemi[m]=z,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let L=i.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==p||L.hemiLength!==m||L.numDirectionalShadows!==v||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==A||L.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+A-b,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=R,L.directionalLength=d,L.pointLength=g,L.spotLength=x,L.rectAreaLength=p,L.hemiLength=m,L.numDirectionalShadows=v,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=A,L.numLightProbes=R,i.version=lv++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let y=l[m];if(y.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),h++}else if(y.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(y.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:i}}function Op(n){let t=new hv(n),e=[],i=[];function s(u){l.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function uv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Op(n),t.set(s,[a])):r>=o.length?(a=new Op(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dv=`uniform sampler2D shadow_pass;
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
}`;function pv(n,t,e){let i=new Lr,s=new xt,r=new xt,o=new he,a=new Ml({depthPacking:Kd}),c=new bl,l={},u=e.maxTextureSize,h={[Ci]:Ze,[Ze]:Ci,[pi]:pi},f=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:fv,fragmentShader:dv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let m=this.type;this.render=function(b,R,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let S=n.getRenderTarget(),T=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ui),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let E=m!==di&&this.type===di,D=m===di&&this.type!==di;for(let F=0,z=b.length;F<z;F++){let Z=b[F],O=Z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let j=O.getFrameExtents();if(s.multiply(j),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,O.mapSize.y=r.y)),O.map===null||E===!0||D===!0){let Mt=this.type!==di?{minFilter:dn,magFilter:dn}:{};O.map!==null&&O.map.dispose(),O.map=new hi(s.x,s.y,Mt),O.map.texture.name=Z.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let ot=O.getViewportCount();for(let Mt=0;Mt<ot;Mt++){let Wt=O.getViewport(Mt);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),U.viewport(o),O.updateMatrices(Z,Mt),i=O.getFrustum(),_(R,L,O.camera,Z,this.type)}O.isPointLightShadow!==!0&&this.type===di&&v(O,L),O.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(S,T,I)};function v(b,R){let L=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new hi(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(R,null,L,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(R,null,L,d,x,null)}function y(b,R,L,S){let T=null,I=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)T=I;else if(T=L.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let U=T.uuid,E=R.uuid,D=l[U];D===void 0&&(D={},l[U]=D);let F=D[E];F===void 0&&(F=T.clone(),D[E]=F,R.addEventListener("dispose",A)),T=F}if(T.visible=R.visible,T.wireframe=R.wireframe,S===di?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:h[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=n.properties.get(T);U.light=L}return T}function _(b,R,L,S,T){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===di)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);let E=t.update(b),D=b.material;if(Array.isArray(D)){let F=E.groups;for(let z=0,Z=F.length;z<Z;z++){let O=F[z],j=D[O.materialIndex];if(j&&j.visible){let ot=y(b,j,S,T);b.onBeforeShadow(n,b,R,L,E,ot,O),n.renderBufferDirect(L,null,E,ot,b,O),b.onAfterShadow(n,b,R,L,E,ot,O)}}}else if(D.visible){let F=y(b,D,S,T);b.onBeforeShadow(n,b,R,L,E,F,null),n.renderBufferDirect(L,null,E,F,b,null),b.onAfterShadow(n,b,R,L,E,F,null)}}let U=b.children;for(let E=0,D=U.length;E<D;E++)_(U[E],R,L,S,T)}function A(b){b.target.removeEventListener("dispose",A);for(let L in l){let S=l[L],T=b.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}var mv={[Ul]:Nl,[Fl]:zl,[Ol]:kl,[As]:Bl,[Nl]:Ul,[zl]:Fl,[kl]:Ol,[Bl]:As};function gv(n,t){function e(){let k=!1,ut=new he,gt=null,At=new he(0,0,0,0);return{setMask:function(ct){gt!==ct&&!k&&(n.colorMask(ct,ct,ct,ct),gt=ct)},setLocked:function(ct){k=ct},setClear:function(ct,it,Lt,qt,_e){_e===!0&&(ct*=qt,it*=qt,Lt*=qt),ut.set(ct,it,Lt,qt),At.equals(ut)===!1&&(n.clearColor(ct,it,Lt,qt),At.copy(ut))},reset:function(){k=!1,gt=null,At.set(-1,0,0,0)}}}function i(){let k=!1,ut=!1,gt=null,At=null,ct=null;return{setReversed:function(it){if(ut!==it){let Lt=t.get("EXT_clip_control");it?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),ut=it;let qt=ct;ct=null,this.setClear(qt)}},getReversed:function(){return ut},setTest:function(it){it?rt(n.DEPTH_TEST):mt(n.DEPTH_TEST)},setMask:function(it){gt!==it&&!k&&(n.depthMask(it),gt=it)},setFunc:function(it){if(ut&&(it=mv[it]),At!==it){switch(it){case Ul:n.depthFunc(n.NEVER);break;case Nl:n.depthFunc(n.ALWAYS);break;case Fl:n.depthFunc(n.LESS);break;case As:n.depthFunc(n.LEQUAL);break;case Ol:n.depthFunc(n.EQUAL);break;case Bl:n.depthFunc(n.GEQUAL);break;case zl:n.depthFunc(n.GREATER);break;case kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=it}},setLocked:function(it){k=it},setClear:function(it){ct!==it&&(ut&&(it=1-it),n.clearDepth(it),ct=it)},reset:function(){k=!1,gt=null,At=null,ct=null,ut=!1}}}function s(){let k=!1,ut=null,gt=null,At=null,ct=null,it=null,Lt=null,qt=null,_e=null;return{setTest:function(le){k||(le?rt(n.STENCIL_TEST):mt(n.STENCIL_TEST))},setMask:function(le){ut!==le&&!k&&(n.stencilMask(le),ut=le)},setFunc:function(le,yi,si){(gt!==le||At!==yi||ct!==si)&&(n.stencilFunc(le,yi,si),gt=le,At=yi,ct=si)},setOp:function(le,yi,si){(it!==le||Lt!==yi||qt!==si)&&(n.stencilOp(le,yi,si),it=le,Lt=yi,qt=si)},setLocked:function(le){k=le},setClear:function(le){_e!==le&&(n.clearStencil(le),_e=le)},reset:function(){k=!1,ut=null,gt=null,At=null,ct=null,it=null,Lt=null,qt=null,_e=null}}}let r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,v=null,y=null,_=null,A=null,b=null,R=new Gt(0,0,0),L=0,S=!1,T=null,I=null,U=null,E=null,D=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=Z>=2);let j=null,ot={},Mt=n.getParameter(n.SCISSOR_BOX),Wt=n.getParameter(n.VIEWPORT),Qt=new he().fromArray(Mt),re=new he().fromArray(Wt);function kt(k,ut,gt,At){let ct=new Uint8Array(4),it=n.createTexture();n.bindTexture(k,it),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Lt=0;Lt<gt;Lt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(ut+Lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return it}let K={};K[n.TEXTURE_2D]=kt(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=kt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=kt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=kt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(As),et(!1),tt(nu),rt(n.CULL_FACE),st(Ui);function rt(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function mt(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function Dt(k,ut){return h[k]!==ut?(n.bindFramebuffer(k,ut),h[k]=ut,k===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ut),k===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function wt(k,ut){let gt=d,At=!1;if(k){gt=f.get(ut),gt===void 0&&(gt=[],f.set(ut,gt));let ct=k.textures;if(gt.length!==ct.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let it=0,Lt=ct.length;it<Lt;it++)gt[it]=n.COLOR_ATTACHMENT0+it;gt.length=ct.length,At=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,At=!0);At&&n.drawBuffers(gt)}function Jt(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let $t={[Ki]:n.FUNC_ADD,[Sd]:n.FUNC_SUBTRACT,[wd]:n.FUNC_REVERSE_SUBTRACT};$t[Td]=n.MIN,$t[Ed]=n.MAX;let N={[Ad]:n.ZERO,[Cd]:n.ONE,[Rd]:n.SRC_COLOR,[il]:n.SRC_ALPHA,[Nd]:n.SRC_ALPHA_SATURATE,[Dd]:n.DST_COLOR,[Pd]:n.DST_ALPHA,[Id]:n.ONE_MINUS_SRC_COLOR,[sl]:n.ONE_MINUS_SRC_ALPHA,[Ud]:n.ONE_MINUS_DST_COLOR,[Ld]:n.ONE_MINUS_DST_ALPHA,[Fd]:n.CONSTANT_COLOR,[Od]:n.ONE_MINUS_CONSTANT_COLOR,[Bd]:n.CONSTANT_ALPHA,[zd]:n.ONE_MINUS_CONSTANT_ALPHA};function st(k,ut,gt,At,ct,it,Lt,qt,_e,le){if(k===Ui){x===!0&&(mt(n.BLEND),x=!1);return}if(x===!1&&(rt(n.BLEND),x=!0),k!==bd){if(k!==p||le!==S){if((m!==Ki||_!==Ki)&&(n.blendEquation(n.FUNC_ADD),m=Ki,_=Ki),le)switch(k){case Ri:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case aa:n.blendFunc(n.ONE,n.ONE);break;case iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case su:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ri:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case iu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,y=null,A=null,b=null,R.set(0,0,0),L=0,p=k,S=le}return}ct=ct||ut,it=it||gt,Lt=Lt||At,(ut!==m||ct!==_)&&(n.blendEquationSeparate($t[ut],$t[ct]),m=ut,_=ct),(gt!==v||At!==y||it!==A||Lt!==b)&&(n.blendFuncSeparate(N[gt],N[At],N[it],N[Lt]),v=gt,y=At,A=it,b=Lt),(qt.equals(R)===!1||_e!==L)&&(n.blendColor(qt.r,qt.g,qt.b,_e),R.copy(qt),L=_e),p=k,S=!1}function nt(k,ut){k.side===pi?mt(n.CULL_FACE):rt(n.CULL_FACE);let gt=k.side===Ze;ut&&(gt=!gt),et(gt),k.blending===Ri&&k.transparent===!1?st(Ui):st(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let At=k.stencilWrite;a.setTest(At),At&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),H(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):mt(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(k){T!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),T=k)}function tt(k){k!==vd?(rt(n.CULL_FACE),k!==I&&(k===nu?n.cullFace(n.BACK):k===yd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):mt(n.CULL_FACE),I=k}function dt(k){k!==U&&(z&&n.lineWidth(k),U=k)}function H(k,ut,gt){k?(rt(n.POLYGON_OFFSET_FILL),(E!==ut||D!==gt)&&(n.polygonOffset(ut,gt),E=ut,D=gt)):mt(n.POLYGON_OFFSET_FILL)}function $(k){k?rt(n.SCISSOR_TEST):mt(n.SCISSOR_TEST)}function ft(k){k===void 0&&(k=n.TEXTURE0+F-1),j!==k&&(n.activeTexture(k),j=k)}function Ct(k,ut,gt){gt===void 0&&(j===null?gt=n.TEXTURE0+F-1:gt=j);let At=ot[gt];At===void 0&&(At={type:void 0,texture:void 0},ot[gt]=At),(At.type!==k||At.texture!==ut)&&(j!==gt&&(n.activeTexture(gt),j=gt),n.bindTexture(k,ut||K[k]),At.type=k,At.texture=ut)}function P(){let k=ot[j];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ut(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(k){Qt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Qt.copy(k))}function Vt(k){re.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),re.copy(k))}function Nt(k,ut){let gt=l.get(ut);gt===void 0&&(gt=new WeakMap,l.set(ut,gt));let At=gt.get(k);At===void 0&&(At=n.getUniformBlockIndex(ut,k.name),gt.set(k,At))}function vt(k,ut){let At=l.get(ut).get(k);c.get(ut)!==At&&(n.uniformBlockBinding(ut,At,k.__bindingPointIndex),c.set(ut,At))}function Kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},j=null,ot={},h={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,v=null,y=null,_=null,A=null,b=null,R=new Gt(0,0,0),L=0,S=!1,T=null,I=null,U=null,E=null,D=null,Qt.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:mt,bindFramebuffer:Dt,drawBuffers:wt,useProgram:Jt,setBlending:st,setMaterial:nt,setFlipSided:et,setCullFace:tt,setLineWidth:dt,setPolygonOffset:H,setScissorTest:$,activeTexture:ft,bindTexture:Ct,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:X,texImage2D:Pt,texImage3D:lt,updateUBOMapping:Nt,uniformBlockBinding:vt,texStorage2D:pt,texStorage3D:It,texSubImage2D:J,texSubImage3D:at,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ut,scissor:St,viewport:Vt,reset:Kt}}function xv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new xt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return d?new OffscreenCanvas(P,w):Lo("canvas")}function x(P,w,X){let J=1,at=Ct(P);if((at.width>X||at.height>X)&&(J=X/Math.max(at.width,at.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Q=Math.floor(J*at.width),Ut=Math.floor(J*at.height);h===void 0&&(h=g(Q,Ut));let pt=w?g(Q,Ut):h;return pt.width=Q,pt.height=Ut,pt.getContext("2d").drawImage(P,0,0,Q,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Q+"x"+Ut+")."),pt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){n.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(P,w,X,J,at=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=w;if(w===n.RED&&(X===n.FLOAT&&(Q=n.R32F),X===n.HALF_FLOAT&&(Q=n.R16F),X===n.UNSIGNED_BYTE&&(Q=n.R8)),w===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.R8UI),X===n.UNSIGNED_SHORT&&(Q=n.R16UI),X===n.UNSIGNED_INT&&(Q=n.R32UI),X===n.BYTE&&(Q=n.R8I),X===n.SHORT&&(Q=n.R16I),X===n.INT&&(Q=n.R32I)),w===n.RG&&(X===n.FLOAT&&(Q=n.RG32F),X===n.HALF_FLOAT&&(Q=n.RG16F),X===n.UNSIGNED_BYTE&&(Q=n.RG8)),w===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RG8UI),X===n.UNSIGNED_SHORT&&(Q=n.RG16UI),X===n.UNSIGNED_INT&&(Q=n.RG32UI),X===n.BYTE&&(Q=n.RG8I),X===n.SHORT&&(Q=n.RG16I),X===n.INT&&(Q=n.RG32I)),w===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),X===n.UNSIGNED_INT&&(Q=n.RGB32UI),X===n.BYTE&&(Q=n.RGB8I),X===n.SHORT&&(Q=n.RGB16I),X===n.INT&&(Q=n.RGB32I)),w===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),X===n.UNSIGNED_INT&&(Q=n.RGBA32UI),X===n.BYTE&&(Q=n.RGBA8I),X===n.SHORT&&(Q=n.RGBA16I),X===n.INT&&(Q=n.RGBA32I)),w===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),w===n.RGBA){let Ut=at?Io:ie.getTransfer(J);X===n.FLOAT&&(Q=n.RGBA32F),X===n.HALF_FLOAT&&(Q=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Q=Ut===ue?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function _(P,w){let X;return P?w===null||w===ss||w===kr?X=n.DEPTH24_STENCIL8:w===Qn?X=n.DEPTH32F_STENCIL8:w===Br&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ss||w===kr?X=n.DEPTH_COMPONENT24:w===Qn?X=n.DEPTH_COMPONENT32F:w===Br&&(X=n.DEPTH_COMPONENT16),X}function A(P,w){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==dn&&P.minFilter!==Jn?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function b(P){let w=P.target;w.removeEventListener("dispose",b),L(w),w.isVideoTexture&&u.delete(w)}function R(P){let w=P.target;w.removeEventListener("dispose",R),T(w)}function L(P){let w=i.get(P);if(w.__webglInit===void 0)return;let X=P.source,J=f.get(X);if(J){let at=J[w.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(P),Object.keys(J).length===0&&f.delete(X)}i.remove(P)}function S(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let X=P.source,J=f.get(X);delete J[w.__cacheKey],o.memory.textures--}function T(P){let w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let at=0;at<w.__webglFramebuffer[J].length;at++)n.deleteFramebuffer(w.__webglFramebuffer[J][at]);else n.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)n.deleteFramebuffer(w.__webglFramebuffer[J]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let X=P.textures;for(let J=0,at=X.length;J<at;J++){let Q=i.get(X[J]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(X[J])}i.remove(P)}let I=0;function U(){I=0}function E(){let P=I;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),I+=1,P}function D(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function F(P,w){let X=i.get(P);if(P.isVideoTexture&&$(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&X.__version!==P.version){let J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(X,P,w);return}}else P.isExternalTexture&&(X.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+w)}function z(P,w){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){K(X,P,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+w)}function Z(P,w){let X=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){K(X,P,w);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+w)}function O(P,w){let X=i.get(P);if(P.version>0&&X.__version!==P.version){rt(X,P,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+w)}let j={[Cs]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[rl]:n.MIRRORED_REPEAT},ot={[dn]:n.NEAREST,[Jd]:n.NEAREST_MIPMAP_NEAREST,[ca]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[Wl]:n.LINEAR_MIPMAP_NEAREST,[is]:n.LINEAR_MIPMAP_LINEAR},Mt={[Qd]:n.NEVER,[rp]:n.ALWAYS,[tp]:n.LESS,[pu]:n.LEQUAL,[ep]:n.EQUAL,[sp]:n.GEQUAL,[np]:n.GREATER,[ip]:n.NOTEQUAL};function Wt(P,w){if(w.type===Qn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Jn||w.magFilter===Wl||w.magFilter===ca||w.magFilter===is||w.minFilter===Jn||w.minFilter===Wl||w.minFilter===ca||w.minFilter===is)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,j[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,j[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,j[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ot[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ot[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Mt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===dn||w.minFilter!==ca&&w.minFilter!==is||w.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Qt(P,w){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",b));let J=w.source,at=f.get(J);at===void 0&&(at={},f.set(J,at));let Q=D(w);if(Q!==P.__cacheKey){at[Q]===void 0&&(at[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),at[Q].usedTimes++;let Ut=at[P.__cacheKey];Ut!==void 0&&(at[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&S(w)),P.__cacheKey=Q,P.__webglTexture=at[Q].texture}return X}function re(P,w,X){return Math.floor(Math.floor(P/X)/w)}function kt(P,w,X,J){let Q=P.updateRanges;if(Q.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,X,J,w.data);else{Q.sort((lt,St)=>lt.start-St.start);let Ut=0;for(let lt=1;lt<Q.length;lt++){let St=Q[Ut],Vt=Q[lt],Nt=St.start+St.count,vt=re(Vt.start,w.width,4),Kt=re(St.start,w.width,4);Vt.start<=Nt+1&&vt===Kt&&re(Vt.start+Vt.count-1,w.width,4)===vt?St.count=Math.max(St.count,Vt.start+Vt.count-St.start):(++Ut,Q[Ut]=Vt)}Q.length=Ut+1;let pt=n.getParameter(n.UNPACK_ROW_LENGTH),It=n.getParameter(n.UNPACK_SKIP_PIXELS),Pt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let lt=0,St=Q.length;lt<St;lt++){let Vt=Q[lt],Nt=Math.floor(Vt.start/4),vt=Math.ceil(Vt.count/4),Kt=Nt%w.width,k=Math.floor(Nt/w.width),ut=vt,gt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Kt),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),e.texSubImage2D(n.TEXTURE_2D,0,Kt,k,ut,gt,X,J,w.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,It),n.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function K(P,w,X){let J=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=n.TEXTURE_3D);let at=Qt(P,w),Q=w.source;e.bindTexture(J,P.__webglTexture,n.TEXTURE0+X);let Ut=i.get(Q);if(Q.version!==Ut.__version||at===!0){e.activeTexture(n.TEXTURE0+X);let pt=ie.getPrimaries(ie.workingColorSpace),It=w.colorSpace===Fi?null:ie.getPrimaries(w.colorSpace),Pt=w.colorSpace===Fi||pt===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let lt=x(w.image,!1,s.maxTextureSize);lt=ft(w,lt);let St=r.convert(w.format,w.colorSpace),Vt=r.convert(w.type),Nt=y(w.internalFormat,St,Vt,w.colorSpace,w.isVideoTexture);Wt(J,w);let vt,Kt=w.mipmaps,k=w.isVideoTexture!==!0,ut=Ut.__version===void 0||at===!0,gt=Q.dataReady,At=A(w,lt);if(w.isDepthTexture)Nt=_(w.format===Vr,w.type),ut&&(k?e.texStorage2D(n.TEXTURE_2D,1,Nt,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,Nt,lt.width,lt.height,0,St,Vt,null));else if(w.isDataTexture)if(Kt.length>0){k&&ut&&e.texStorage2D(n.TEXTURE_2D,At,Nt,Kt[0].width,Kt[0].height);for(let ct=0,it=Kt.length;ct<it;ct++)vt=Kt[ct],k?gt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,St,Vt,vt.data):e.texImage2D(n.TEXTURE_2D,ct,Nt,vt.width,vt.height,0,St,Vt,vt.data);w.generateMipmaps=!1}else k?(ut&&e.texStorage2D(n.TEXTURE_2D,At,Nt,lt.width,lt.height),gt&&kt(w,lt,St,Vt)):e.texImage2D(n.TEXTURE_2D,0,Nt,lt.width,lt.height,0,St,Vt,lt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Nt,Kt[0].width,Kt[0].height,lt.depth);for(let ct=0,it=Kt.length;ct<it;ct++)if(vt=Kt[ct],w.format!==Bn)if(St!==null)if(k){if(gt)if(w.layerUpdates.size>0){let Lt=Mu(vt.width,vt.height,w.format,w.type);for(let qt of w.layerUpdates){let _e=vt.data.subarray(qt*Lt/vt.data.BYTES_PER_ELEMENT,(qt+1)*Lt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,qt,vt.width,vt.height,1,St,_e)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,vt.width,vt.height,lt.depth,St,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,Nt,vt.width,vt.height,lt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?gt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,vt.width,vt.height,lt.depth,St,Vt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,Nt,vt.width,vt.height,lt.depth,0,St,Vt,vt.data)}else{k&&ut&&e.texStorage2D(n.TEXTURE_2D,At,Nt,Kt[0].width,Kt[0].height);for(let ct=0,it=Kt.length;ct<it;ct++)vt=Kt[ct],w.format!==Bn?St!==null?k?gt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,St,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,Nt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?gt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,vt.width,vt.height,St,Vt,vt.data):e.texImage2D(n.TEXTURE_2D,ct,Nt,vt.width,vt.height,0,St,Vt,vt.data)}else if(w.isDataArrayTexture)if(k){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Nt,lt.width,lt.height,lt.depth),gt)if(w.layerUpdates.size>0){let ct=Mu(lt.width,lt.height,w.format,w.type);for(let it of w.layerUpdates){let Lt=lt.data.subarray(it*ct/lt.data.BYTES_PER_ELEMENT,(it+1)*ct/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,lt.width,lt.height,1,St,Vt,Lt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,St,Vt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,lt.width,lt.height,lt.depth,0,St,Vt,lt.data);else if(w.isData3DTexture)k?(ut&&e.texStorage3D(n.TEXTURE_3D,At,Nt,lt.width,lt.height,lt.depth),gt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,St,Vt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,lt.width,lt.height,lt.depth,0,St,Vt,lt.data);else if(w.isFramebufferTexture){if(ut)if(k)e.texStorage2D(n.TEXTURE_2D,At,Nt,lt.width,lt.height);else{let ct=lt.width,it=lt.height;for(let Lt=0;Lt<At;Lt++)e.texImage2D(n.TEXTURE_2D,Lt,Nt,ct,it,0,St,Vt,null),ct>>=1,it>>=1}}else if(Kt.length>0){if(k&&ut){let ct=Ct(Kt[0]);e.texStorage2D(n.TEXTURE_2D,At,Nt,ct.width,ct.height)}for(let ct=0,it=Kt.length;ct<it;ct++)vt=Kt[ct],k?gt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,St,Vt,vt):e.texImage2D(n.TEXTURE_2D,ct,Nt,St,Vt,vt);w.generateMipmaps=!1}else if(k){if(ut){let ct=Ct(lt);e.texStorage2D(n.TEXTURE_2D,At,Nt,ct.width,ct.height)}gt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Vt,lt)}else e.texImage2D(n.TEXTURE_2D,0,Nt,St,Vt,lt);p(w)&&m(J),Ut.__version=Q.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function rt(P,w,X){if(w.image.length!==6)return;let J=Qt(P,w),at=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+X);let Q=i.get(at);if(at.version!==Q.__version||J===!0){e.activeTexture(n.TEXTURE0+X);let Ut=ie.getPrimaries(ie.workingColorSpace),pt=w.colorSpace===Fi?null:ie.getPrimaries(w.colorSpace),It=w.colorSpace===Fi||Ut===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let Pt=w.isCompressedTexture||w.image[0].isCompressedTexture,lt=w.image[0]&&w.image[0].isDataTexture,St=[];for(let it=0;it<6;it++)!Pt&&!lt?St[it]=x(w.image[it],!0,s.maxCubemapSize):St[it]=lt?w.image[it].image:w.image[it],St[it]=ft(w,St[it]);let Vt=St[0],Nt=r.convert(w.format,w.colorSpace),vt=r.convert(w.type),Kt=y(w.internalFormat,Nt,vt,w.colorSpace),k=w.isVideoTexture!==!0,ut=Q.__version===void 0||J===!0,gt=at.dataReady,At=A(w,Vt);Wt(n.TEXTURE_CUBE_MAP,w);let ct;if(Pt){k&&ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Kt,Vt.width,Vt.height);for(let it=0;it<6;it++){ct=St[it].mipmaps;for(let Lt=0;Lt<ct.length;Lt++){let qt=ct[Lt];w.format!==Bn?Nt!==null?k?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt,0,0,qt.width,qt.height,Nt,qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt,Kt,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt,0,0,qt.width,qt.height,Nt,vt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt,Kt,qt.width,qt.height,0,Nt,vt,qt.data)}}}else{if(ct=w.mipmaps,k&&ut){ct.length>0&&At++;let it=Ct(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,Kt,it.width,it.height)}for(let it=0;it<6;it++)if(lt){k?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,St[it].width,St[it].height,Nt,vt,St[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,St[it].width,St[it].height,0,Nt,vt,St[it].data);for(let Lt=0;Lt<ct.length;Lt++){let _e=ct[Lt].image[it].image;k?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt+1,0,0,_e.width,_e.height,Nt,vt,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt+1,Kt,_e.width,_e.height,0,Nt,vt,_e.data)}}else{k?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Nt,vt,St[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,Nt,vt,St[it]);for(let Lt=0;Lt<ct.length;Lt++){let qt=ct[Lt];k?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt+1,0,0,Nt,vt,qt.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,Lt+1,Kt,Nt,vt,qt.image[it])}}}p(w)&&m(n.TEXTURE_CUBE_MAP),Q.__version=at.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function mt(P,w,X,J,at,Q){let Ut=r.convert(X.format,X.colorSpace),pt=r.convert(X.type),It=y(X.internalFormat,Ut,pt,X.colorSpace),Pt=i.get(w),lt=i.get(X);if(lt.__renderTarget=w,!Pt.__hasExternalTextures){let St=Math.max(1,w.width>>Q),Vt=Math.max(1,w.height>>Q);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,Q,It,St,Vt,w.depth,0,Ut,pt,null):e.texImage2D(at,Q,It,St,Vt,0,Ut,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),H(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,at,lt.__webglTexture,0,dt(w)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,at,lt.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Dt(P,w,X){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let J=w.depthTexture,at=J&&J.isDepthTexture?J.type:null,Q=_(w.stencilBuffer,at),Ut=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=dt(w);H(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,Q,w.width,w.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,Q,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Q,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,P)}else{let J=w.textures;for(let at=0;at<J.length;at++){let Q=J[at],Ut=r.convert(Q.format,Q.colorSpace),pt=r.convert(Q.type),It=y(Q.internalFormat,Ut,pt,Q.colorSpace),Pt=dt(w);X&&H(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pt,It,w.width,w.height):H(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pt,It,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,It,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),F(w.depthTexture,0);let at=J.__webglTexture,Q=dt(w);if(w.depthTexture.format===Cr)H(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(w.depthTexture.format===Vr)H(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function Jt(P){let w=i.get(P),X=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let J=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let at=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",at)};J.addEventListener("dispose",at),w.__depthDisposeCallback=at}w.__boundDepthTexture=J}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let J=P.texture.mipmaps;J&&J.length>0?wt(w.__webglFramebuffer[0],P):wt(w.__webglFramebuffer,P)}else if(X){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=n.createRenderbuffer(),Dt(w.__webglDepthbuffer[J],P,!1);else{let at=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,Q)}}else{let J=P.texture.mipmaps;if(J&&J.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Dt(w.__webglDepthbuffer,P,!1);else{let at=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,Q)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(P,w,X){let J=i.get(P);w!==void 0&&mt(J.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Jt(P)}function N(P){let w=P.texture,X=i.get(P),J=i.get(w);P.addEventListener("dispose",R);let at=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Ut=at.length>1;if(Ut||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=w.version,o.memory.textures++),Q){X.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer[pt]=[];for(let It=0;It<w.mipmaps.length;It++)X.__webglFramebuffer[pt][It]=n.createFramebuffer()}else X.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){X.__webglFramebuffer=[];for(let pt=0;pt<w.mipmaps.length;pt++)X.__webglFramebuffer[pt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let pt=0,It=at.length;pt<It;pt++){let Pt=i.get(at[pt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&H(P)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let pt=0;pt<at.length;pt++){let It=at[pt];X.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[pt]);let Pt=r.convert(It.format,It.colorSpace),lt=r.convert(It.type),St=y(It.internalFormat,Pt,lt,It.colorSpace,P.isXRRenderTarget===!0),Vt=dt(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,St,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,X.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Dt(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Wt(n.TEXTURE_CUBE_MAP,w);for(let pt=0;pt<6;pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let It=0;It<w.mipmaps.length;It++)mt(X.__webglFramebuffer[pt][It],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,It);else mt(X.__webglFramebuffer[pt],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);p(w)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let pt=0,It=at.length;pt<It;pt++){let Pt=at[pt],lt=i.get(Pt),St=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(St=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,lt.__webglTexture),Wt(St,Pt),mt(X.__webglFramebuffer,P,Pt,n.COLOR_ATTACHMENT0+pt,St,0),p(Pt)&&m(St)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,J.__webglTexture),Wt(pt,w),w.mipmaps&&w.mipmaps.length>0)for(let It=0;It<w.mipmaps.length;It++)mt(X.__webglFramebuffer[It],P,w,n.COLOR_ATTACHMENT0,pt,It);else mt(X.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,pt,0);p(w)&&m(pt),e.unbindTexture()}P.depthBuffer&&Jt(P)}function st(P){let w=P.textures;for(let X=0,J=w.length;X<J;X++){let at=w[X];if(p(at)){let Q=v(P),Ut=i.get(at).__webglTexture;e.bindTexture(Q,Ut),m(Q),e.unbindTexture()}}}let nt=[],et=[];function tt(P){if(P.samples>0){if(H(P)===!1){let w=P.textures,X=P.width,J=P.height,at=n.COLOR_BUFFER_BIT,Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(P),pt=w.length>1;if(pt)for(let Pt=0;Pt<w.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);let It=P.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Pt=0;Pt<w.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);let lt=i.get(w[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,X,J,0,0,X,J,at,n.NEAREST),c===!0&&(nt.length=0,et.length=0,nt.push(n.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(nt.push(Q),et.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,et)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Pt=0;Pt<w.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);let lt=i.get(w[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,lt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function dt(P){return Math.min(s.maxSamples,P.samples)}function H(P){let w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function $(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function ft(P,w){let X=P.colorSpace,J=P.format,at=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==Rs&&X!==Fi&&(ie.getTransfer(X)===ue?(J!==Bn||at!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),w}function Ct(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=E,this.resetTextureUnits=U,this.setTexture2D=F,this.setTexture2DArray=z,this.setTexture3D=Z,this.setTextureCube=O,this.rebindTextures=$t,this.setupRenderTarget=N,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=H}function _v(n,t){function e(i,s=Fi){let r,o=ie.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===cu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ou)return n.BYTE;if(i===au)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===Xl)return n.INT;if(i===ss)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===zr)return n.HALF_FLOAT;if(i===hu)return n.ALPHA;if(i===uu)return n.RGB;if(i===Bn)return n.RGBA;if(i===Cr)return n.DEPTH_COMPONENT;if(i===Vr)return n.DEPTH_STENCIL;if(i===Zl)return n.RED;if(i===Jl)return n.RED_INTEGER;if(i===fu)return n.RG;if(i===$l)return n.RG_INTEGER;if(i===Kl)return n.RGBA_INTEGER;if(i===ha||i===ua||i===fa||i===da)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===Ql||i===tc||i===ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nc||i===ic)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===xc||i===_c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===dc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_c)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vc||i===yc||i===Mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vc)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bc||i===Sc||i===wc||i===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===kr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new qo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new wn({vertexShader:vv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends Ii{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new Uu,m={},v=e.getContextAttributes(),y=null,_=null,A=[],b=[],R=new xt,L=null,S=new qe;S.viewport=new he;let T=new qe;T.viewport=new he;let I=[S,T],U=new Dl,E=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let rt=A[K];return rt===void 0&&(rt=new Pr,A[K]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(K){let rt=A[K];return rt===void 0&&(rt=new Pr,A[K]=rt),rt.getGripSpace()},this.getHand=function(K){let rt=A[K];return rt===void 0&&(rt=new Pr,A[K]=rt),rt.getHandSpace()};function F(K){let rt=b.indexOf(K.inputSource);if(rt===-1)return;let mt=A[rt];mt!==void 0&&(mt.update(K.inputSource,K.frame,l||o),mt.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let K=0;K<A.length;K++){let rt=b[K];rt!==null&&(b[K]=null,A[K].disconnect(rt))}E=null,D=null,p.reset();for(let K in m)delete m[K];t.setRenderTarget(y),d=null,f=null,h=null,s=null,_=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(L),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Dt=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=v.stencil?Vr:Cr,Dt=v.stencil?kr:ss);let Jt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new hi(f.textureWidth,f.textureHeight,{format:Bn,type:jn,depthTexture:new Xo(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new hi(d.framebufferWidth,d.framebufferHeight,{format:Bn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(K){for(let rt=0;rt<K.removed.length;rt++){let mt=K.removed[rt],Dt=b.indexOf(mt);Dt>=0&&(b[Dt]=null,A[Dt].disconnect(mt))}for(let rt=0;rt<K.added.length;rt++){let mt=K.added[rt],Dt=b.indexOf(mt);if(Dt===-1){for(let Jt=0;Jt<A.length;Jt++)if(Jt>=b.length){b.push(mt),Dt=Jt;break}else if(b[Jt]===null){b[Jt]=mt,Dt=Jt;break}if(Dt===-1)break}let wt=A[Dt];wt&&wt.connect(mt)}}let O=new B,j=new B;function ot(K,rt,mt){O.setFromMatrixPosition(rt.matrixWorld),j.setFromMatrixPosition(mt.matrixWorld);let Dt=O.distanceTo(j),wt=rt.projectionMatrix.elements,Jt=mt.projectionMatrix.elements,$t=wt[14]/(wt[10]-1),N=wt[14]/(wt[10]+1),st=(wt[9]+1)/wt[5],nt=(wt[9]-1)/wt[5],et=(wt[8]-1)/wt[0],tt=(Jt[8]+1)/Jt[0],dt=$t*et,H=$t*tt,$=Dt/(-et+tt),ft=$*-et;if(rt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ft),K.translateZ($),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),wt[10]===-1)K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Ct=$t+$,P=N+$,w=dt-ft,X=H+(Dt-ft),J=st*N/P*Ct,at=nt*N/P*Ct;K.projectionMatrix.makePerspective(w,X,J,at,Ct,P),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Mt(K,rt){rt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(rt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let rt=K.near,mt=K.far;p.texture!==null&&(p.depthNear>0&&(rt=p.depthNear),p.depthFar>0&&(mt=p.depthFar)),U.near=T.near=S.near=rt,U.far=T.far=S.far=mt,(E!==U.near||D!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),E=U.near,D=U.far),U.layers.mask=K.layers.mask|6,S.layers.mask=U.layers.mask&3,T.layers.mask=U.layers.mask&5;let Dt=K.parent,wt=U.cameras;Mt(U,Dt);for(let Jt=0;Jt<wt.length;Jt++)Mt(wt[Jt],Dt);wt.length===2?ot(U,S,T):U.projectionMatrix.copy(S.projectionMatrix),Wt(K,U,Dt)};function Wt(K,rt,mt){mt===null?K.matrix.copy(rt.matrixWorld):(K.matrix.copy(mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(rt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=al*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(K){c=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(K){return m[K]};let Qt=null;function re(K,rt){if(u=rt.getViewerPose(l||o),g=rt,u!==null){let mt=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Dt=!1;mt.length!==U.cameras.length&&(U.cameras.length=0,Dt=!0);for(let N=0;N<mt.length;N++){let st=mt[N],nt=null;if(d!==null)nt=d.getViewport(st);else{let tt=h.getViewSubImage(f,st);nt=tt.viewport,N===0&&(t.setRenderTargetTextures(_,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(_))}let et=I[N];et===void 0&&(et=new qe,et.layers.enable(N),et.viewport=new he,I[N]=et),et.matrix.fromArray(st.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(st.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(nt.x,nt.y,nt.width,nt.height),N===0&&(U.matrix.copy(et.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Dt===!0&&U.cameras.push(et)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let N=h.getDepthInformation(mt[0]);N&&N.isValid&&N.texture&&p.init(N,s.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let N=0;N<mt.length;N++){let st=mt[N].camera;if(st){let nt=m[st];nt||(nt=new qo,m[st]=nt);let et=h.getCameraImage(st);nt.sourceTexture=et}}}}for(let mt=0;mt<A.length;mt++){let Dt=b[mt],wt=A[mt];Dt!==null&&wt!==void 0&&wt.update(Dt,rt,l||o)}Qt&&Qt(K,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),g=null}let kt=new Bp;kt.setAnimationLoop(re),this.setAnimationLoop=function(K){Qt=K},this.dispose=function(){}}},Vs=new Sn,Mv=new fe;function bv(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,xu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,v,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ze&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ze&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,_=v.envMapRotation;y&&(p.envMap.value=y,Vs.copy(_),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),p.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(Vs)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let v=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sv(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;i.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(g(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",p));let A=y.program;i.updateUBOMapping(v,A);let b=t.render.frame;r[v.id]!==b&&(f(v),r[v.id]=b)}function u(v){let y=h();v.__bindingPointIndex=y;let _=n.createBuffer(),A=v.__size,b=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,A,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let b=0,R=_.length;b<R;b++){let L=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,T=L.length;S<T;S++){let I=L[S];if(d(I,b,S,A)===!0){let U=I.__offset,E=Array.isArray(I.value)?I.value:[I.value],D=0;for(let F=0;F<E.length;F++){let z=E[F],Z=x(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,U+D,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,D),D+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,y,_,A){let b=v.value,R=y+"_"+_;if(A[R]===void 0)return typeof b=="number"||typeof b=="boolean"?A[R]=b:A[R]=b.clone(),!0;{let L=A[R];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return A[R]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function g(v){let y=v.uniforms,_=0,A=16;for(let R=0,L=y.length;R<L;R++){let S=Array.isArray(y[R])?y[R]:[y[R]];for(let T=0,I=S.length;T<I;T++){let U=S[T],E=Array.isArray(U.value)?U.value:[U.value];for(let D=0,F=E.length;D<F;D++){let z=E[D],Z=x(z),O=_%A,j=O%Z.boundary,ot=O+j;_+=j,ot!==0&&A-ot<Z.storage&&(_+=A-ot),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=Z.storage}}}let b=_%A;return b>0&&(_+=A-b),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){let y=v.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Ic=class{constructor(t={}){let{canvas:e=op(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,A=!1;this._outputColorSpace=rn;let b=0,R=0,L=null,S=-1,T=null,I=new he,U=new he,E=null,D=new Gt(0),F=0,z=e.width,Z=e.height,O=1,j=null,ot=null,Mt=new he(0,0,z,Z),Wt=new he(0,0,z,Z),Qt=!1,re=new Lr,kt=!1,K=!1,rt=new fe,mt=new B,Dt=new he,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function $t(){return L===null?O:1}let N=i;function st(C,G){return e.getContext(C,G)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",ct,!1),N===null){let G="webgl2";if(N=st(G,C),N===null)throw st(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let nt,et,tt,dt,H,$,ft,Ct,P,w,X,J,at,Q,Ut,pt,It,Pt,lt,St,Vt,Nt,vt,Kt;function k(){nt=new V1(N),nt.init(),Nt=new _v(N,nt),et=new U1(N,nt,t,Nt),tt=new gv(N,nt),et.reversedDepthBuffer&&f&&tt.buffers.depth.setReversed(!0),dt=new W1(N),H=new iv,$=new xv(N,nt,tt,H,et,Nt,dt),ft=new F1(_),Ct=new k1(_),P=new $m(N),vt=new L1(N,P),w=new H1(N,P,dt,vt),X=new q1(N,w,P,dt),lt=new X1(N,et,$),pt=new N1(H),J=new nv(_,ft,Ct,nt,et,vt,pt),at=new bv(_,H),Q=new rv,Ut=new uv(nt),Pt=new P1(_,ft,Ct,tt,X,d,c),It=new pv(_,X,et),Kt=new Sv(N,dt,et,tt),St=new D1(N,nt,dt),Vt=new G1(N,nt,dt),dt.programs=J.programs,_.capabilities=et,_.extensions=nt,_.properties=H,_.renderLists=Q,_.shadowMap=It,_.state=tt,_.info=dt}k();let ut=new Nu(_,N);this.xr=ut,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let C=nt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=nt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(z,Z,!1))},this.getSize=function(C){return C.set(z,Z)},this.setSize=function(C,G,q=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,Z=G,e.width=Math.floor(C*O),e.height=Math.floor(G*O),q===!0&&(e.style.width=C+"px",e.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(z*O,Z*O).floor()},this.setDrawingBufferSize=function(C,G,q){z=C,Z=G,O=q,e.width=Math.floor(C*q),e.height=Math.floor(G*q),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(Mt)},this.setViewport=function(C,G,q,Y){C.isVector4?Mt.set(C.x,C.y,C.z,C.w):Mt.set(C,G,q,Y),tt.viewport(I.copy(Mt).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy(Wt)},this.setScissor=function(C,G,q,Y){C.isVector4?Wt.set(C.x,C.y,C.z,C.w):Wt.set(C,G,q,Y),tt.scissor(U.copy(Wt).multiplyScalar(O).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(C){tt.setScissorTest(Qt=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){ot=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,q=!0){let Y=0;if(C){let W=!1;if(L!==null){let ht=L.texture.format;W=ht===Kl||ht===$l||ht===Jl}if(W){let ht=L.texture.type,bt=ht===jn||ht===ss||ht===Br||ht===kr||ht===ql||ht===Yl,Rt=Pt.getClearColor(),Tt=Pt.getClearAlpha(),zt=Rt.r,Ht=Rt.g,Ot=Rt.b;bt?(g[0]=zt,g[1]=Ht,g[2]=Ot,g[3]=Tt,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=zt,x[1]=Ht,x[2]=Ot,x[3]=Tt,N.clearBufferiv(N.COLOR,0,x))}else Y|=N.COLOR_BUFFER_BIT}G&&(Y|=N.DEPTH_BUFFER_BIT),q&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Pt.dispose(),Q.dispose(),Ut.dispose(),H.dispose(),ft.dispose(),Ct.dispose(),X.dispose(),vt.dispose(),Kt.dispose(),J.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",si),ut.removeEventListener("sessionend",ju),ds.stop()};function gt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let C=dt.autoReset,G=It.enabled,q=It.autoUpdate,Y=It.needsUpdate,W=It.type;k(),dt.autoReset=C,It.enabled=G,It.autoUpdate=q,It.needsUpdate=Y,It.type=W}function ct(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function it(C){let G=C.target;G.removeEventListener("dispose",it),Lt(G)}function Lt(C){qt(C),H.remove(C)}function qt(C){let G=H.get(C).programs;G!==void 0&&(G.forEach(function(q){J.releaseProgram(q)}),C.isShaderMaterial&&J.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,q,Y,W,ht){G===null&&(G=wt);let bt=W.isMesh&&W.matrixWorld.determinant()<0,Rt=S0(C,G,q,Y,W);tt.setMaterial(Y,bt);let Tt=q.index,zt=1;if(Y.wireframe===!0){if(Tt=w.getWireframeAttribute(q),Tt===void 0)return;zt=2}let Ht=q.drawRange,Ot=q.attributes.position,ne=Ht.start*zt,de=(Ht.start+Ht.count)*zt;ht!==null&&(ne=Math.max(ne,ht.start*zt),de=Math.min(de,(ht.start+ht.count)*zt)),Tt!==null?(ne=Math.max(ne,0),de=Math.min(de,Tt.count)):Ot!=null&&(ne=Math.max(ne,0),de=Math.min(de,Ot.count));let Ae=de-ne;if(Ae<0||Ae===1/0)return;vt.setup(W,Y,Rt,q,Tt);let ve,ge=St;if(Tt!==null&&(ve=P.get(Tt),ge=Vt,ge.setIndex(ve)),W.isMesh)Y.wireframe===!0?(tt.setLineWidth(Y.wireframeLinewidth*$t()),ge.setMode(N.LINES)):ge.setMode(N.TRIANGLES);else if(W.isLine){let Bt=Y.linewidth;Bt===void 0&&(Bt=1),tt.setLineWidth(Bt*$t()),W.isLineSegments?ge.setMode(N.LINES):W.isLineLoop?ge.setMode(N.LINE_LOOP):ge.setMode(N.LINE_STRIP)}else W.isPoints?ge.setMode(N.POINTS):W.isSprite&&ge.setMode(N.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ge.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Bt=W._multiDrawStarts,Se=W._multiDrawCounts,oe=W._multiDrawCount,gn=Tt?P.get(Tt).bytesPerElement:1,er=H.get(Y).currentProgram.getUniforms();for(let xn=0;xn<oe;xn++)er.setValue(N,"_gl_DrawID",xn),ge.render(Bt[xn]/gn,Se[xn])}else if(W.isInstancedMesh)ge.renderInstances(ne,Ae,W.count);else if(q.isInstancedBufferGeometry){let Bt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Se=Math.min(q.instanceCount,Bt);ge.renderInstances(ne,Ae,Se)}else ge.render(ne,Ae)};function _e(C,G,q){C.transparent===!0&&C.side===pi&&C.forceSinglePass===!1?(C.side=Ze,C.needsUpdate=!0,Ma(C,G,q),C.side=Ci,C.needsUpdate=!0,Ma(C,G,q),C.side=pi):Ma(C,G,q)}this.compile=function(C,G,q=null){q===null&&(q=C),m=Ut.get(q),m.init(G),y.push(m),q.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),C!==q&&C.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let Y=new Set;return C.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ht=W.material;if(ht)if(Array.isArray(ht))for(let bt=0;bt<ht.length;bt++){let Rt=ht[bt];_e(Rt,q,W),Y.add(Rt)}else _e(ht,q,W),Y.add(ht)}),m=y.pop(),Y},this.compileAsync=function(C,G,q=null){let Y=this.compile(C,G,q);return new Promise(W=>{function ht(){if(Y.forEach(function(bt){H.get(bt).currentProgram.isReady()&&Y.delete(bt)}),Y.size===0){W(C);return}setTimeout(ht,10)}nt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let le=null;function yi(C){le&&le(C)}function si(){ds.stop()}function ju(){ds.start()}let ds=new Bp;ds.setAnimationLoop(yi),typeof self<"u"&&ds.setContext(self),this.setAnimationLoop=function(C){le=C,ut.setAnimationLoop(C),C===null?ds.stop():ds.start()},ut.addEventListener("sessionstart",si),ut.addEventListener("sessionend",ju),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,G,L),m=Ut.get(C,y.length),m.init(G),y.push(m),rt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),re.setFromProjectionMatrix(rt,Zn,G.reversedDepth),K=this.localClippingEnabled,kt=pt.init(this.clippingPlanes,K),p=Q.get(C,v.length),p.init(),v.push(p),ut.enabled===!0&&ut.isPresenting===!0){let ht=_.xr.getDepthSensingMesh();ht!==null&&jc(ht,G,-1/0,_.sortObjects)}jc(C,G,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(j,ot),Jt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Jt&&Pt.addToRenderList(p,C),this.info.render.frame++,kt===!0&&pt.beginShadows();let q=m.state.shadowsArray;It.render(q,C,G),kt===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=p.opaque,W=p.transmissive;if(m.setupLights(),G.isArrayCamera){let ht=G.cameras;if(W.length>0)for(let bt=0,Rt=ht.length;bt<Rt;bt++){let Tt=ht[bt];tf(Y,W,C,Tt)}Jt&&Pt.render(C);for(let bt=0,Rt=ht.length;bt<Rt;bt++){let Tt=ht[bt];Qu(p,C,Tt,Tt.viewport)}}else W.length>0&&tf(Y,W,C,G),Jt&&Pt.render(C),Qu(p,C,G);L!==null&&R===0&&($.updateMultisampleRenderTarget(L),$.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(_,C,G),vt.resetDefaultState(),S=-1,T=null,y.pop(),y.length>0?(m=y[y.length-1],kt===!0&&pt.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function jc(C,G,q,Y){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||re.intersectsSprite(C)){Y&&Dt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(rt);let bt=X.update(C),Rt=C.material;Rt.visible&&p.push(C,bt,Rt,q,Dt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||re.intersectsObject(C))){let bt=X.update(C),Rt=C.material;if(Y&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Dt.copy(C.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Dt.copy(bt.boundingSphere.center)),Dt.applyMatrix4(C.matrixWorld).applyMatrix4(rt)),Array.isArray(Rt)){let Tt=bt.groups;for(let zt=0,Ht=Tt.length;zt<Ht;zt++){let Ot=Tt[zt],ne=Rt[Ot.materialIndex];ne&&ne.visible&&p.push(C,bt,ne,q,Dt.z,Ot)}}else Rt.visible&&p.push(C,bt,Rt,q,Dt.z,null)}}let ht=C.children;for(let bt=0,Rt=ht.length;bt<Rt;bt++)jc(ht[bt],G,q,Y)}function Qu(C,G,q,Y){let W=C.opaque,ht=C.transmissive,bt=C.transparent;m.setupLightsView(q),kt===!0&&pt.setGlobalState(_.clippingPlanes,q),Y&&tt.viewport(I.copy(Y)),W.length>0&&ya(W,G,q),ht.length>0&&ya(ht,G,q),bt.length>0&&ya(bt,G,q),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function tf(C,G,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new hi(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?zr:jn,minFilter:is,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ht=m.state.transmissionRenderTarget[Y.id],bt=Y.viewport||I;ht.setSize(bt.z*_.transmissionResolutionScale,bt.w*_.transmissionResolutionScale);let Rt=_.getRenderTarget(),Tt=_.getActiveCubeFace(),zt=_.getActiveMipmapLevel();_.setRenderTarget(ht),_.getClearColor(D),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),Jt&&Pt.render(q);let Ht=_.toneMapping;_.toneMapping=Ni;let Ot=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),kt===!0&&pt.setGlobalState(_.clippingPlanes,Y),ya(C,q,Y),$.updateMultisampleRenderTarget(ht),$.updateRenderTargetMipmap(ht),nt.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let de=0,Ae=G.length;de<Ae;de++){let ve=G[de],ge=ve.object,Bt=ve.geometry,Se=ve.material,oe=ve.group;if(Se.side===pi&&ge.layers.test(Y.layers)){let gn=Se.side;Se.side=Ze,Se.needsUpdate=!0,ef(ge,q,Y,Bt,Se,oe),Se.side=gn,Se.needsUpdate=!0,ne=!0}}ne===!0&&($.updateMultisampleRenderTarget(ht),$.updateRenderTargetMipmap(ht))}_.setRenderTarget(Rt,Tt,zt),_.setClearColor(D,F),Ot!==void 0&&(Y.viewport=Ot),_.toneMapping=Ht}function ya(C,G,q){let Y=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ht=C.length;W<ht;W++){let bt=C[W],Rt=bt.object,Tt=bt.geometry,zt=bt.group,Ht=bt.material;Ht.allowOverride===!0&&Y!==null&&(Ht=Y),Rt.layers.test(q.layers)&&ef(Rt,G,q,Tt,Ht,zt)}}function ef(C,G,q,Y,W,ht){C.onBeforeRender(_,G,q,Y,W,ht),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(_,G,q,Y,C,ht),W.transparent===!0&&W.side===pi&&W.forceSinglePass===!1?(W.side=Ze,W.needsUpdate=!0,_.renderBufferDirect(q,G,Y,W,C,ht),W.side=Ci,W.needsUpdate=!0,_.renderBufferDirect(q,G,Y,W,C,ht),W.side=pi):_.renderBufferDirect(q,G,Y,W,C,ht),C.onAfterRender(_,G,q,Y,W,ht)}function Ma(C,G,q){G.isScene!==!0&&(G=wt);let Y=H.get(C),W=m.state.lights,ht=m.state.shadowsArray,bt=W.state.version,Rt=J.getParameters(C,W.state,ht,G,q),Tt=J.getProgramCacheKey(Rt),zt=Y.programs;Y.environment=C.isMeshStandardMaterial?G.environment:null,Y.fog=G.fog,Y.envMap=(C.isMeshStandardMaterial?Ct:ft).get(C.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,zt===void 0&&(C.addEventListener("dispose",it),zt=new Map,Y.programs=zt);let Ht=zt.get(Tt);if(Ht!==void 0){if(Y.currentProgram===Ht&&Y.lightsStateVersion===bt)return sf(C,Rt),Ht}else Rt.uniforms=J.getUniforms(C),C.onBeforeCompile(Rt,_),Ht=J.acquireProgram(Rt,Tt),zt.set(Tt,Ht),Y.uniforms=Rt.uniforms;let Ot=Y.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ot.clippingPlanes=pt.uniform),sf(C,Rt),Y.needsLights=T0(C),Y.lightsStateVersion=bt,Y.needsLights&&(Ot.ambientLightColor.value=W.state.ambient,Ot.lightProbe.value=W.state.probe,Ot.directionalLights.value=W.state.directional,Ot.directionalLightShadows.value=W.state.directionalShadow,Ot.spotLights.value=W.state.spot,Ot.spotLightShadows.value=W.state.spotShadow,Ot.rectAreaLights.value=W.state.rectArea,Ot.ltc_1.value=W.state.rectAreaLTC1,Ot.ltc_2.value=W.state.rectAreaLTC2,Ot.pointLights.value=W.state.point,Ot.pointLightShadows.value=W.state.pointShadow,Ot.hemisphereLights.value=W.state.hemi,Ot.directionalShadowMap.value=W.state.directionalShadowMap,Ot.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ot.spotShadowMap.value=W.state.spotShadowMap,Ot.spotLightMatrix.value=W.state.spotLightMatrix,Ot.spotLightMap.value=W.state.spotLightMap,Ot.pointShadowMap.value=W.state.pointShadowMap,Ot.pointShadowMatrix.value=W.state.pointShadowMatrix),Y.currentProgram=Ht,Y.uniformsList=null,Ht}function nf(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Xr.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function sf(C,G){let q=H.get(C);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function S0(C,G,q,Y,W){G.isScene!==!0&&(G=wt),$.resetTextureUnits();let ht=G.fog,bt=Y.isMeshStandardMaterial?G.environment:null,Rt=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Rs,Tt=(Y.isMeshStandardMaterial?Ct:ft).get(Y.envMap||bt),zt=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ht=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ot=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,de=!!q.morphAttributes.color,Ae=Ni;Y.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ae=_.toneMapping);let ve=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ge=ve!==void 0?ve.length:0,Bt=H.get(Y),Se=m.state.lights;if(kt===!0&&(K===!0||C!==T)){let nn=C===T&&Y.id===S;pt.setState(Y,C,nn)}let oe=!1;Y.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Se.state.version||Bt.outputColorSpace!==Rt||W.isBatchedMesh&&Bt.batching===!1||!W.isBatchedMesh&&Bt.batching===!0||W.isBatchedMesh&&Bt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Bt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Bt.instancing===!1||!W.isInstancedMesh&&Bt.instancing===!0||W.isSkinnedMesh&&Bt.skinning===!1||!W.isSkinnedMesh&&Bt.skinning===!0||W.isInstancedMesh&&Bt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Bt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Bt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Bt.instancingMorph===!1&&W.morphTexture!==null||Bt.envMap!==Tt||Y.fog===!0&&Bt.fog!==ht||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==pt.numPlanes||Bt.numIntersection!==pt.numIntersection)||Bt.vertexAlphas!==zt||Bt.vertexTangents!==Ht||Bt.morphTargets!==Ot||Bt.morphNormals!==ne||Bt.morphColors!==de||Bt.toneMapping!==Ae||Bt.morphTargetsCount!==ge)&&(oe=!0):(oe=!0,Bt.__version=Y.version);let gn=Bt.currentProgram;oe===!0&&(gn=Ma(Y,G,W));let er=!1,xn=!1,oo=!1,we=gn.getUniforms(),Pn=Bt.uniforms;if(tt.useProgram(gn.program)&&(er=!0,xn=!0,oo=!0),Y.id!==S&&(S=Y.id,xn=!0),er||T!==C){tt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),we.setValue(N,"projectionMatrix",C.projectionMatrix),we.setValue(N,"viewMatrix",C.matrixWorldInverse);let cn=we.map.cameraPosition;cn!==void 0&&cn.setValue(N,mt.setFromMatrixPosition(C.matrixWorld)),et.logarithmicDepthBuffer&&we.setValue(N,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&we.setValue(N,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,xn=!0,oo=!0)}if(W.isSkinnedMesh){we.setOptional(N,W,"bindMatrix"),we.setOptional(N,W,"bindMatrixInverse");let nn=W.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),we.setValue(N,"boneTexture",nn.boneTexture,$))}W.isBatchedMesh&&(we.setOptional(N,W,"batchingTexture"),we.setValue(N,"batchingTexture",W._matricesTexture,$),we.setOptional(N,W,"batchingIdTexture"),we.setValue(N,"batchingIdTexture",W._indirectTexture,$),we.setOptional(N,W,"batchingColorTexture"),W._colorsTexture!==null&&we.setValue(N,"batchingColorTexture",W._colorsTexture,$));let Ln=q.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&lt.update(W,q,gn),(xn||Bt.receiveShadow!==W.receiveShadow)&&(Bt.receiveShadow=W.receiveShadow,we.setValue(N,"receiveShadow",W.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Pn.envMap.value=Tt,Pn.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&G.environment!==null&&(Pn.envMapIntensity.value=G.environmentIntensity),xn&&(we.setValue(N,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&w0(Pn,oo),ht&&Y.fog===!0&&at.refreshFogUniforms(Pn,ht),at.refreshMaterialUniforms(Pn,Y,O,Z,m.state.transmissionRenderTarget[C.id]),Xr.upload(N,nf(Bt),Pn,$)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Xr.upload(N,nf(Bt),Pn,$),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&we.setValue(N,"center",W.center),we.setValue(N,"modelViewMatrix",W.modelViewMatrix),we.setValue(N,"normalMatrix",W.normalMatrix),we.setValue(N,"modelMatrix",W.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let nn=Y.uniformsGroups;for(let cn=0,Qc=nn.length;cn<Qc;cn++){let ps=nn[cn];Kt.update(ps,gn),Kt.bind(ps,gn)}}return gn}function w0(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function T0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,G,q){let Y=H.get(C);Y.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),H.get(C.texture).__webglTexture=G,H.get(C.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let q=H.get(C);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};let E0=N.createFramebuffer();this.setRenderTarget=function(C,G=0,q=0){L=C,b=G,R=q;let Y=!0,W=null,ht=!1,bt=!1;if(C){let Tt=H.get(C);if(Tt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(N.FRAMEBUFFER,null),Y=!1;else if(Tt.__webglFramebuffer===void 0)$.setupRenderTarget(C);else if(Tt.__hasExternalTextures)$.rebindTextures(C,H.get(C.texture).__webglTexture,H.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ot=C.depthTexture;if(Tt.__boundDepthTexture!==Ot){if(Ot!==null&&H.has(Ot)&&(C.width!==Ot.image.width||C.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(C)}}let zt=C.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(bt=!0);let Ht=H.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ht[G])?W=Ht[G][q]:W=Ht[G],ht=!0):C.samples>0&&$.useMultisampledRTT(C)===!1?W=H.get(C).__webglMultisampledFramebuffer:Array.isArray(Ht)?W=Ht[q]:W=Ht,I.copy(C.viewport),U.copy(C.scissor),E=C.scissorTest}else I.copy(Mt).multiplyScalar(O).floor(),U.copy(Wt).multiplyScalar(O).floor(),E=Qt;if(q!==0&&(W=E0),tt.bindFramebuffer(N.FRAMEBUFFER,W)&&Y&&tt.drawBuffers(C,W),tt.viewport(I),tt.scissor(U),tt.setScissorTest(E),ht){let Tt=H.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,Tt.__webglTexture,q)}else if(bt){let Tt=G;for(let zt=0;zt<C.textures.length;zt++){let Ht=H.get(C.textures[zt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+zt,Ht.__webglTexture,q,Tt)}}else if(C!==null&&q!==0){let Tt=H.get(C.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Tt.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(C,G,q,Y,W,ht,bt,Rt=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=H.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Tt=Tt[bt]),Tt){tt.bindFramebuffer(N.FRAMEBUFFER,Tt);try{let zt=C.textures[Rt],Ht=zt.format,Ot=zt.type;if(!et.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-Y&&q>=0&&q<=C.height-W&&(C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Rt),N.readPixels(G,q,Y,W,Nt.convert(Ht),Nt.convert(Ot),ht))}finally{let zt=L!==null?H.get(L).__webglFramebuffer:null;tt.bindFramebuffer(N.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(C,G,q,Y,W,ht,bt,Rt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=H.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Tt=Tt[bt]),Tt)if(G>=0&&G<=C.width-Y&&q>=0&&q<=C.height-W){tt.bindFramebuffer(N.FRAMEBUFFER,Tt);let zt=C.textures[Rt],Ht=zt.format,Ot=zt.type;if(!et.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ne),N.bufferData(N.PIXEL_PACK_BUFFER,ht.byteLength,N.STREAM_READ),C.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Rt),N.readPixels(G,q,Y,W,Nt.convert(Ht),Nt.convert(Ot),0);let de=L!==null?H.get(L).__webglFramebuffer:null;tt.bindFramebuffer(N.FRAMEBUFFER,de);let Ae=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ap(N,Ae,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ne),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ht),N.deleteBuffer(ne),N.deleteSync(Ae),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,q=0){let Y=Math.pow(2,-q),W=Math.floor(C.image.width*Y),ht=Math.floor(C.image.height*Y),bt=G!==null?G.x:0,Rt=G!==null?G.y:0;$.setTexture2D(C,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,bt,Rt,W,ht),tt.unbindTexture()};let A0=N.createFramebuffer(),C0=N.createFramebuffer();this.copyTextureToTexture=function(C,G,q=null,Y=null,W=0,ht=null){ht===null&&(W!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=W,W=0):ht=0);let bt,Rt,Tt,zt,Ht,Ot,ne,de,Ae,ve=C.isCompressedTexture?C.mipmaps[ht]:C.image;if(q!==null)bt=q.max.x-q.min.x,Rt=q.max.y-q.min.y,Tt=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,Ht=q.min.y,Ot=q.isBox3?q.min.z:0;else{let Ln=Math.pow(2,-W);bt=Math.floor(ve.width*Ln),Rt=Math.floor(ve.height*Ln),C.isDataArrayTexture?Tt=ve.depth:C.isData3DTexture?Tt=Math.floor(ve.depth*Ln):Tt=1,zt=0,Ht=0,Ot=0}Y!==null?(ne=Y.x,de=Y.y,Ae=Y.z):(ne=0,de=0,Ae=0);let ge=Nt.convert(G.format),Bt=Nt.convert(G.type),Se;G.isData3DTexture?($.setTexture3D(G,0),Se=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?($.setTexture2DArray(G,0),Se=N.TEXTURE_2D_ARRAY):($.setTexture2D(G,0),Se=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);let oe=N.getParameter(N.UNPACK_ROW_LENGTH),gn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),er=N.getParameter(N.UNPACK_SKIP_PIXELS),xn=N.getParameter(N.UNPACK_SKIP_ROWS),oo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ve.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ve.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,zt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ot);let we=C.isDataArrayTexture||C.isData3DTexture,Pn=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let Ln=H.get(C),nn=H.get(G),cn=H.get(Ln.__renderTarget),Qc=H.get(nn.__renderTarget);tt.bindFramebuffer(N.READ_FRAMEBUFFER,cn.__webglFramebuffer),tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Qc.__webglFramebuffer);for(let ps=0;ps<Tt;ps++)we&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,H.get(C).__webglTexture,W,Ot+ps),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,H.get(G).__webglTexture,ht,Ae+ps)),N.blitFramebuffer(zt,Ht,bt,Rt,ne,de,bt,Rt,N.DEPTH_BUFFER_BIT,N.NEAREST);tt.bindFramebuffer(N.READ_FRAMEBUFFER,null),tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(W!==0||C.isRenderTargetTexture||H.has(C)){let Ln=H.get(C),nn=H.get(G);tt.bindFramebuffer(N.READ_FRAMEBUFFER,A0),tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,C0);for(let cn=0;cn<Tt;cn++)we?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ln.__webglTexture,W,Ot+cn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ln.__webglTexture,W),Pn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,nn.__webglTexture,ht,Ae+cn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,nn.__webglTexture,ht),W!==0?N.blitFramebuffer(zt,Ht,bt,Rt,ne,de,bt,Rt,N.COLOR_BUFFER_BIT,N.NEAREST):Pn?N.copyTexSubImage3D(Se,ht,ne,de,Ae+cn,zt,Ht,bt,Rt):N.copyTexSubImage2D(Se,ht,ne,de,zt,Ht,bt,Rt);tt.bindFramebuffer(N.READ_FRAMEBUFFER,null),tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Pn?C.isDataTexture||C.isData3DTexture?N.texSubImage3D(Se,ht,ne,de,Ae,bt,Rt,Tt,ge,Bt,ve.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(Se,ht,ne,de,Ae,bt,Rt,Tt,ge,ve.data):N.texSubImage3D(Se,ht,ne,de,Ae,bt,Rt,Tt,ge,Bt,ve):C.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ht,ne,de,bt,Rt,ge,Bt,ve.data):C.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ht,ne,de,ve.width,ve.height,ge,ve.data):N.texSubImage2D(N.TEXTURE_2D,ht,ne,de,bt,Rt,ge,Bt,ve);N.pixelStorei(N.UNPACK_ROW_LENGTH,oe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,er),N.pixelStorei(N.UNPACK_SKIP_ROWS,xn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,oo),ht===0&&G.generateMipmaps&&N.generateMipmap(Se),tt.unbindTexture()},this.initRenderTarget=function(C){H.get(C).__webglFramebuffer===void 0&&$.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?$.setTextureCube(C,0):C.isData3DTexture?$.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?$.setTexture2DArray(C,0):$.setTexture2D(C,0),tt.unbindTexture()},this.resetState=function(){b=0,R=0,L=null,tt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var ma=new B;function zn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ma.copy(t),ma[i]=0,ma.normalize();let l=.5*o/(o+a),u=1-ma.angleTo(n)/c;return Math.sign(ma[e])===1?u*l:a/(o+a)+l+l*(1-u)}var Dc=class n extends Kn{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new B,l=new B,u=new B(t,e,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new B,p=.5/o;for(let m=0,v=0;m<h.length;m+=3,v+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),h[m+0]=u.x*Math.sign(c.x)+l.x*r,h[m+1]=u.y*Math.sign(c.y)+l.y*r,h[m+2]=u.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/g)){case 0:x.set(1,0,0),d[v+0]=zn(x,l,"z","y",r,i),d[v+1]=1-zn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[v+0]=1-zn(x,l,"z","y",r,i),d[v+1]=1-zn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[v+0]=1-zn(x,l,"x","z",r,t),d[v+1]=zn(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[v+0]=1-zn(x,l,"x","z",r,t),d[v+1]=1-zn(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[v+0]=1-zn(x,l,"x","y",r,t),d[v+1]=1-zn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[v+0]=zn(x,l,"x","y",r,t),d[v+1]=1-zn(x,l,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};function Ws(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}function pe(n,t,e,i=0){let s=Math.cos(i),r=Math.sin(i);return(o,a,c,l,u,h,f,d,g=0,x=0,p=0)=>n(o,t+s*a+r*l,c,e+s*l-r*a,u,h,f,d,i+g,x,p)}function wv(){let n=new Kn,t=n.attributes.position;for(let e=0;e<t.count;e++)t.getY(e)>0&&(t.setX(e,t.getX(e)*.84),t.setZ(e,t.getZ(e)*.62-.04));return n.computeVertexNormals(),n}var Ou=new Nr;for(let n=0;n<10;n++){let t=n%2?.21:.5,e=Math.PI*n/5;Ou[n?"lineTo":"moveTo"](Math.sin(e)*t,Math.cos(e)*t)}Ou.closePath();var Gp=new Kn,Tv={box:Gp,glow:Gp,star:new ia(Ou,{depth:1,bevelEnabled:!1}),cab:wv(),round:new Dc(1,1,1,1,.19),ball:new Ds(.5,12,9),rock:new Zo(.5),pole:new Ps(.5,.5,1,10),tyre:new Ps(.5,.5,1,24),tip:new Yo(.5,1,9),wheel:new sa(.45,.05,6,22),pane:new Di},Ev=new ji,Av=new fi;function Yr(n,t,e=!1){let i=new Map,s=new fe,r=new $n,o=new Sn,a=new B,c=new B,l=new Gt;function u(f,d,g,x,p,m,v,y,_=0,A=0,b=0){let R=i.get(f);R||(R={matrices:[],colors:[],count:0},i.set(f,R)),s.compose(a.set(d,g,x),r.setFromEuler(o.set(b,_,A,"YXZ")),c.set(p,m,v)),s.toArray(R.matrices,R.count*16),l.set(y).toArray(R.colors,R.count*3),R.count++}function h(){for(let[f,d]of i){let g=d.mesh;if(!g||g.instanceMatrix.count<d.count){g&&(n.remove(g),g.dispose());let[x,p]=t[f]||[f,f==="glow"||f==="star"?Av:Ev],m=e?2**Math.ceil(Math.log2(Math.max(d.count,16))):d.count;g=d.mesh=new Ho(Tv[x],p,m),p.isMeshLambertMaterial&&(g.castShadow=["brick","box","round","pole"].includes(f),g.receiveShadow=!0),g.setColorAt(0,l),g.frustumCulled=!e,n.add(g)}g.count=d.count,d.count&&(g.instanceMatrix.array.set(d.matrices),g.instanceColor.array.set(d.colors),g.instanceMatrix.needsUpdate=g.instanceColor.needsUpdate=!0,e||g.computeBoundingSphere(),d.count=d.matrices.length=d.colors.length=0)}}return{put:u,flush:h,show(f){for(let{mesh:d}of i.values())d.visible=f}}}var Ie=1645094,Bu=1381671,gi=4730412,Wp=16756857,rs=16760386,ti=12306391,Xp=[[4285011,2570567,2371635,10038822],[11361586,4733252,5386023,11871001],[4351385,2767966,1586260,15177002],[12991527,3616067,15188118,15975538],[2384743,2696766,6960165,13595974],[6504540,2629944,10177857,14459256],[3225156,2695474,2235693,9840945]];function kn(n,t,e,i,s,r,o,a=!0,c=1,l=!1,u=0){let h=pe(n,t,e,i),f=u?.926+u%6*.024:1,d=u?.9+u%5*.057:1,g=(L,S,T,I,U,E,D,...F)=>h(L,S*d,T*f,I*d,U*d,E*f,D*d,...F),[,x,p,m]=Xp[s],v=u&&u%3!==0?[3627369,9260075,6960435,7104595,3428413,5457008,2318195][u%7]:Xp[s][0];l&&(c*=.62+.32*Math.sin(r),g("box",0,1.56,.165,.39,.067,.102,16772047),g("box",.145,1.57,.219,.068,.037,.008,11223348));let y=Math.sin(r)*.29*c,_=Math.abs(y)*.21+.011*Math.sin(o*3),A=(L,S,T,I,U,E,D,F,z=0,Z=0,O=0)=>g(L,S,T+_,I,U,E,D,F,z,Z,O),b=(...L)=>A(a?"round":"box",...L),R=(...L)=>A(a?"ball":"rock",...L);g("shade",0,.026,0,1.53,1.12,1,1183523,0,0,-Math.PI/2);for(let L of[-1,1]){let D=function(F,z,Z,O,j){g("round",L*.134,(F+Z)/2,(z+O)/2,j,Math.hypot(Z-F,O-z)+.095,j,x,0,0,Math.atan2(O-z,Z-F))},S=L*y,T=Math.max(0,-L*Math.cos(r))*.177*c,I=S+.055;g("round",L*.134,.105+T,I,.211,.194,.35,Ie),g("box",L*.134,.04+T,I,.218,.061,.353,Bu);let U=.45+T*.58,E=S*.55+T*.69;D(.15+T,S,U,E,.204),D(U,E,.87+_,0,.236),b(L*.333,1.157,S*.44,.215,.397,.282,v,0,L*.14,-S*1.65),b(L*.367,.923+Math.abs(S)*.18,S+.061,.196,.32,.241,v,0,-L*.08,-S*1.7-.3),R(L*.356,.756+Math.abs(S)*.41,S*1.31+.132,.173,.205,.185,gi),a&&(b(L*.364,.85+Math.abs(S)*.247,S*1.13+.096,.202,.061,.237,x,0,0,-S*1.7-.3),b(L*.2,1.32,0,.19,.033,.24,s===0?2375726:v),s||b(L*.212,1.344,0,.11,.018,.044,rs))}if(b(0,1.045,0,.591,.645,.399,v),b(0,.889,0,.6,.087,.418,s===2?1648965:gi),b(0,.89,.219,.124,.081,.03,s===0?rs:ti),R(0,1.356,0,.625,.195,.491,m),R(0,1.419,0,.55,.151,.45,m),a){b(.153,1.234,-.219,.154,.397,.06,m,0,.29),b(0,1.133,.194,.03,.36,.025,x);for(let L of[-1,1]){b(L*.151,1.117,.208,.164,.161,.041,v),b(L*.151,1.163,.236,.179,.043,.024,x);for(let S=0;S<3;S++)R(L*.051,1.002+S*.11,.215,.026,.026,.022,s===0?rs:ti)}if(s===2){b(-.18,.854,-.248,.278,.266,.139,gi),b(-.176,1.038,-.245,.062,.303,.058,ti,0,.219);for(let L of[-1,1])b(-.218+.062*L,1.182,-.245,.054,.11,.057,ti,0,.218-L*.31)}else s===0&&(b(.234,.951,-.221,.135,.287,.118,Ie),b(.258,1.154,-.236,.019,.18,.019,Bu),b(0,1.134,-.211,.606,.084,.035,gi,0,.58))}if(s===1){b(-.147,1.191,.215,.169,.425,.065,m,0,-.245),b(-.18,1.053,.252,.163,.029,.035,16760163,0,-.245);for(let L of[-1,1])b(L*.238,1.568,.132,.044,.17,.084,p)}if(s===2){for(let L of[-1,1])b(L*.181,1.176,.222,.061,.335,.046,x);b(0,1.042,.236,.389,.252,.057,x),b(.075,1.081,.276,.031,.146,.027,ti)}if(a){b(0,.818,0,.625,.137,.429,v),b(0,1.244,-.197,.529,.168,.056,v);for(let L of[-1,1])b(L*.22,.832,.21,.154,.092,.046,v,0,L*.19),b(L*.216,.853,.238,.127,.018,.012,x,0,L*.19),b(L*.114,1.31,.198,.192,.121,.084,x,0,L*.46);if(s===0){b(-.18,1.09,-.237,.14,.17,.071,2502954),b(0,1.258,-.235,.195,.049,.034,14794104),b(.161,1.23,.231,.138,.062,.033,15062683);for(let L of[-1,1])b(L*.42,1.176,0,.038,.137,.14,2833480),R(L*.445,1.189,0,.019,.074,.079,rs),b(L*.224,.882,-.198,.124,.13,.123,3484459);b(-.193,.953,-.26,.14,.203,.054,gi),b(-.194,.989,-.29,.132,.021,.01,rs)}else if(u%3===1){b(0,1.063,-.285,.521,.499,.214,gi),b(0,1.225,-.392,.531,.184,.049,9986363);for(let L of[-1,1])b(L*.144,1.106,-.423,.05,.18,.023,13809549);b(0,1.136,.223,.611,.064,.043,gi,0,-.66)}else u%3===2&&(b(.38,.6,.149,.32,.251,.215,10846804),b(.38,.611,.149,.045,.257,.22,16768939),b(.38,.621,.149,.33,.04,.224,16768939))}b(0,1.622,.018,.474,.471,.456,Wp),R(0,1.668,-.091,.534,.539,.398,Ie),R(0,1.566,.249,.086,.085,.072,15631954),b(0,1.484,.247,.094,.018,.013,8011060);for(let L of[-1,1])R(.105*L,1.621,.246,.042,.072,.026,Ie),a&&(R(.113*L,1.636,.261,.014,.019,.009,16775143),R(.226*L,1.56,.061,.079,.139,.098,Wp),u%4===2&&(A("wheel",L*.105,1.62,.272,.147,.132,.102,5454893),b(0,1.625,.269,.07,.012,.023,Ie)),b(.105*L,1.686,.248,.099,.026,.019,gi,0,.091*L),R(.15*L,1.548,.242,.086,.042,.019,15959653)),b(L*.251,1.627,-.016,.094,.249,.292,p);if(R(0,1.817,0,.646,.396,.622,p),b(0,1.808,.167,.562,.193,.275,p),s===1&&b(0,1.848,.304,.497,.129,.021,9331273),s===0)b(0,1.741,.26,.498,.047,.24,Ie),A("pole",0,1.848,.018,.639,.221,.639,3230786),A("pole",0,1.772,.027,.63,.052,.63,2107180),A("pole",0,1.951,.013,.668,.036,.668,6848877),b(0,1.79,.326,.376,.021,.041,rs),R(0,1.851,.31,.119,.138,.032,rs),R(0,1.854,.323,.082,.098,.031,14361365);else if(s===2)b(0,1.775,.303,.485,.041,.225,p);else if(s===6)b(0,1.501,.215,.46,.163,.123,3418932);else if(s>2&&(u%2?R(0,2.016,0,.171,.18,.17,m):b(0,1.852,.281,.523,.18,.092,p),u%5===1&&b(0,1.511,.253,.169,.051,.033,gi),a))for(let L of[-1,1])b(L*.262,1.578,.045,.115,.175,.189,p)}function qp(n,t,e,i,s){for(let[r,o,a,c]of[[0,1,.22,Bu],[.11,.66,.052,ti],[.14,.51,.024,3683656],[.16,.32,.029,ti]])n("tyre",e*(i+r),s,t,s*2*o,a,s*2*o,c,0,Math.PI/2)}function Zr(n,t,e,i,s,r,o=!1,a=!1,c=100){let l=pe(n,e,i,s),u=(...h)=>l("box",...h);l("shade",0,.022,0,3.65,7,1,526105,0,0,-Math.PI/2),l("shade",0,.023,0,2.75,5.44,1,460058,0,0,-Math.PI/2),l("round",0,.584,0,1.806,.583,4.48,r),u(0,.466,0,1.8,.296,4.29,r),u(0,.855,-.019,1.791,.101,4.124,r),l("glass",0,1.172,-.219,1.72,.562,2.722,16777215),l("round",0,1.46,-.324,1.48,.105,1.756,r),l("round",0,1.507,-.341,1.39,.034,1.58,13096685);for(let h of[-1,1]){for(let f of[-1,1])qp(l,1.425*f,h,.846,.344),l("box",h*.791,1.17,-.246+f*1.104,f>0?.076:.149,.753,f>0?.091:.22,r,0,h*.236,f>0?-.796:.696),u(h*.904,.667,f*.046,.013,.384,.021,gi),u(h*.914,.766,f*.59-.47,.029,.046,.158,Ie);if(u(h*.799,1.16,-.127,.068,.55,.113,Ie,0,h*.24),u(h*.751,1.368,-.31,.031,.038,1.72,5399681),u(h*.909,.521,0,.028,.089,2.193,Ie),u(h*.91,.875,-.104,.03,.044,2.855,ti),u(h*.93,.946,.781,.264,.055,.076,Ie),l("round",h*1.03,.993,.786,.224,.154,.117,Ie),u(h*1.03,.994,.725,.181,.106,.024,ti),u(0,.391,h*2.199,1.851,.169,.189,Ie),u(0,.43,h*2.285,1.802,.029,.019,ti),u(h*.583,.68,2.229,.533,.243,.038,Ie),(c>=70||h===1)&&l("glow",h*.557,.68,2.258,.39,.163,.027,16775875),l("glow",h*.794,.68,2.253,.079,.162,.028,16745756),l("glow",h*.599,.678,-2.237,.456,.185,.041,a?16728627:13179158),a&&(l("halo",h*.599,.676,-2.309,1.335,1.087,1,16721174,Math.PI),l("pool",h*.573,.036,-2.461,1.84,2.594,1,16131598,0,0,-Math.PI/2)),l("glow",h*.41,.68,-2.26,.078,.137,.023,16757331),(c>=70||h===1)&&l("halo",h*.57,.67,2.303,1.36,1.16,1,16756549),l("pool",h*.68,.018,4.43,2.459,6.62,1,16756296,-h*.065,0,-Math.PI/2),l("pool",h*.66,.017,-2.65,1.4,2.7,1,12395041,0,0,-Math.PI/2),o){u(h*.917,.628,-.1,.018,.107,2.135,Ie);for(let f=0;f<16;f++)u(h*.929,.628+(f%2-.5)*.055,f*.133-1.101,.012,.052,.11,16777215);t(l,"\u51FA\u79DF",h*.926,.756,.359,.432,.169,"#186052","#fff3be",h*Math.PI/2),t(l,"TAXI",0,1.666,-.264+h*.143,.578,.219,"#ffdf5b","#251c18",h===1?0:Math.PI),t(l,"\u677E A\xB71966",0,.487,h*2.301,.492,.156,"#19457c","#fcf9df",h===1?0:Math.PI)}}u(0,.68,2.245,.647,.218,.031,Ie);for(let h=0;h<3;h++)u(0,.609+.07*h,2.265,.574,.016,.017,ti);for(let h of[-1,1])u(h*.341,.925,1.146,.547,.027,.042,Ie,-.157),u(h*.472,.916,1.575,.026,.019,.163,Ie);if(c<100){for(let h=0;h<5;h++)u(-.6+h*.055,.912,1.8,.025,.012,.38-h*.047,5128515,.7);for(let h of[-1,1])for(let f=0;f<3;f++)u(h*.93,.76+f*.031,-1.51,.021,.022,.49-f*.103,5719096,0,0,.14);c<70&&u(-.45,.974,1.676,.85,.094,1.12,r,.04,.092,-.15),c<40&&u(-.18,.28,2.36,1.89,.15,.13,Ie,.18,.13)}o&&u(0,1.639,-.264,.59,.249,.266,16758808)}function Yp(n,t,e,i,s){let r=pe(n,e,i,s);r("shade",0,.019,0,4.8,12,1,789542,0,0,-Math.PI/2),r("round",0,1.66,0,2.53,2.692,9.45,16772541),r("box",0,.914,0,2.558,1.091,9.286,1544070),r("box",0,1.27,0,2.57,.089,9.295,14261320),r("round",0,2.974,0,2.399,.144,8.971,15069183),r("box",0,.462,4.673,2.431,.189,.192,Ie);for(let o of[-1,1]){for(let a of[-1,1])r("box",o*.57,2.007,a*4.697,1.074,.975,.066,2241869),qp(r,a*2.99,o,1.216,.491);for(let a=0;a<7;a++)r("box",1.272*o,2.054,-3.7+a*1.225,.034,.964,1.102,2307927),r("box",1.291*o,2.319,-3.7+a*1.225,.028,.23,1.066,5466249);r("glow",o*.912,.911,4.68,.281,.232,.103,16776357),r("pool",o*.984,.025,6.1,3,6,1,16758108,0,0,-Math.PI/2),t(r,"\u677E \u5317 \u516C \u4EA4",o*1.297,.929,0,2.37,.466,"#146761","#fff8cb",o*Math.PI/2)}t(r,"1 \u8DEF\u3000\u706B\u8F66\u7AD9",0,2.728,4.709,1.703,.346,"#ffefbe","#9d2819")}function zu(n,t,e,i,s=!0,r=100,o=!1){let{x:a,z:c,angle:l}=e;Zr(n,t,a,c,l,15922164,!1,o||e.path?.length===0,r);let u=pe(n,a,c,l);u("pole",-.58,1.46,-1.742,.023,1.091,.023,Ie,0,0,-.23),u("box",0,.932,1.695,.77,.044,.723,2246792),u("star",0,.961,1.725,.336,.336,.032,rs,0,0,-Math.PI/2),t(u,"\u677E \u5317 \u516C \u5B89",0,.971,-1.915,.864,.243,"#154678","#ffffff",Math.PI),u("box",0,1.59,-.24,1.34,.12,.32,Ie);for(let h of[-1,1]){u("box",h*.915,.57,0,.022,.25,2.02,1594258),t(u,"\u516C \u5B89",h*.94,.661,.23,.72,.32,"#eff2f3","#15437a",h*Math.PI/2),t(u,"\u677E A\xB70196",0,.479,2.312*h,.56,.168,"#eeeeea","#262439",h>0?0:Math.PI),u("box",h*.919,.457,0,.021,.039,2.16,15648851),u("box",h*.55,.73,-2.284,.47,.092,.036,13903399);let f=s&&Math.sin(i*7)*h>0,d=h>0?16721952:2717695;if(u("glow",h*.37,1.73,-.24,.61,.18,.29,f?d:h>0?9184043:2444685),f){for(let g of[0,Math.PI])u("halo",h*.37,1.78,-.24,3.5,3.5,1,d,g);u("pool",h*1.7,.047,0,5,7,1,d,0,0,-Math.PI/2)}}}var os=16761691,Cv=10825246,An=2499638,ku=[16758091,6682074,16732482,16770476];function Zp(n,t,e,i,s,r,o){let a=Math.ceil(s/.47);for(let c=0;c<a;c++){let l=(c+.5)/a,u=(l-.5)*s,h=e-2.6*l*(1-l),f=o?ku[(c+Math.floor(r*2))%4]:os;n("box",t+u,h,i,s/a+.02,.023,.027,An,0,Math.atan(2.6*(2*l-1)/s)),n("glow",t+u,h-.062,i,.087,.114,.09,f),c%2===0&&n("halo",t+u,h-.073,i,.66,.66,1,f)}}function Jp(n,t,e,i,s){let r=.1*Math.sin(s*1.8+t);n("pole",t,e+.55,i,.029,.62,.029,An),n("pole",t,e+.27,i,.29,.1,.29,os),n("ball",t,e,i,.51,.55,.51,16463909,0,r);for(let o=-1;o<=1;o++)n("wheel",t,e,i,.53,.546,.25,16746021,o*1.1,r);n("pole",t,e-.266,i,.27,.09,.27,os),n("pole",t+.16*r,e-.462,i,.076,.33,.077,14959904,0,r),n("halo",t,e,i+.26,1.43,1.43,1,16531985)}function Rv(n,t,e){if(t===0||t===5){let s=.45+.1*Math.sin(4.62*e);n("box",0,1.107,.35,s,.396,.29,An);for(let r=-4;r<=4;r++)n("box",r*s*.109,1.107,.36,.018,.37,.301,16756330);for(let r of[-1,1])n("round",r*(s*.5+.078),1.107,.35,.167,.47,.331,9845022);for(let r=0;r<8;r++)n("box",s*.5+.072,.939+r*.047,.522,.13,.04,.024,16776168)}else if(t===2){n("pole",0,.799,.55,.618,.435,.618,9845022);for(let s of[.597,1.008])n("pole",0,s,.55,.63,.046,.63,15323300);for(let s of[-1,1])n("pole",s*.19,1.19,.44,.029,.518,.029,os,0,s*.44,1.34+s*.49*Math.cos(e*7))}else n("pole",0,.789,.415,.042,1.58,.042,An),n("pole",0,.08,.415,.408,.044,.408,An),n("pole",0,1.491,.415,.098,.31,.098,An,0,0,1.22),n("ball",0,1.54,.293,.152,.152,.164,13555677)}function Iv(n,t,e,i,s){let r=i==="table"?Cv:i==="print"?4544852:2115699;n("box",0,1.55,0,2.18,1.21,.1,An);for(let a=-1;a<=1;a++){n("box",a*.64,1.56,.072,.58,.94,.044,16772025,0,a*.07);for(let c=0;c<4;c++)n("box",a*.64,1.53-c*.1,.116,.41,.029,.035,An);n("box",a*.64,1.863,.103,.39,.17,.031,o(a))}function o(a){return[10175784,2971745,6441048][a+1]}for(let a of[-1,1])n("pole",a*1.13,1.24,0,.07,2.48,.07,An);if(n("box",0,2.49,.04,2.53,.124,.8,r),n("box",0,2.57,.062,2.56,.069,.792,13293798),t(n,e,0,2.242,.144,2.17,.474,i==="table"?"#a92d1d":"#173552","#ffdd92"),n("pool",0,.05,.48,4,2.4,1,16745278,0,0,-Math.PI/2),i==="lamp")n("star",0,1.54,.18,1.07,1.07,.08,os),n("halo",0,1.55,.21,2.45,2.45,1,os);else if(i==="table"){n("box",0,.534,.12,2.3,.85,.688,r),n("box",0,.989,.099,2.424,.09,.85,12877631);for(let a of[-1,1]){n("wheel",a*.745,.295,.5,.572,.572,.66,An),n("pole",a*.48,1.169,.19,.71,.289,.71,13999705),n("pole",a*.48,1.312,.19,.65,.017,.65,14927765);for(let c=0;c<5;c++){let l=c*1.257,u=(s*.56+c*.2)%1;n("ball",a*.48+.2*Math.sin(l),1.34,.19+.17*Math.cos(l),.199,.127,.156,16772292,l),n("mist",a*.48+Math.sin(s+l)*.14,1.372+u,.3,.12+.37*u,.22+.46*u,1,11783387)}}}else if(i==="song"){n("round",0,1.42,.16,1.92,.79,.27,An);for(let a of[-1,1])n("wheel",a*.584,1.45,.31,.517,.517,.398,11715787),n("pole",a*.584,1.45,.31,.33,.075,.33,4539731,0,0,1.57);for(let a=-3;a<=3;a++)n("glow",.077*a,1.454,.322,.051,.218+.172*Math.sin(s*6+a),.03,os)}}function $p(n,t,e,i,s,r){let o=u=>Math.hypot(u.x-n.x,u.z-n.z)<39;if(!s)for(let u of Dn){let h=Et[_n(n,u.id)],f=hn(n,u.id);if(!o(h))continue;let d=h.z===9||h.z===-31?Math.PI:0,g=pe(t,h.frontX,h.z,d);if(f==null)n.duty?.phase!=="chase"&&(Jp(g,2.38,2.32,-1.46,i),g("box",2.38,3.136,-2.14,.075,.09,1.47,An),e(g,"\u591C \u8BDD",2.38,1.56,-1.45,.86,.339,"#80251f","#ffdf8b"));else{let x=pe(g,-2.66,-2.2);Iv(x,e,u.ends[f][6],u.id,i),Zp(g,0,3.73,-.76,7.81,i,!1)}}let a=s?0:He(n).length;if(!s&&!o(Et[0]))return;let c=pe(t,16,-9),l=!s&&n.night?.show!=null;if(!(!s&&a===0)){Zp(c,0,5.1,.43,16,i,l);for(let u of[-1,1]){c("pole",u*8,2.65,.43,.078,5.3,.078,An);for(let h=0;h<3;h++)Jp(c,u*(7.94-h*1.16),4.11-h*.166,.43,i)}if(a>=3){e(c,l?n.night.show?"\u8857 \u574A \u5408 \u5F71":"\u591C \u73ED \u8FD4 \u573A":"\u7B49 \u4F60 \u8FD4 \u573A",0,3.12,.47,3.33,.55,"#8c2625","#ffefa3");for(let u=0;u<a;u++)c("star",(u-(a-1)*.5)*.491,2.612,.46,.31,.31,.049,os)}if(l){for(let u=0;u<a+(a===5?1:0);u++){let h=(u%2===0?-1:1)*(2.36+Math.floor(u/2)*1.23),f=n.night.show?0:-Math.sign(h)*.37;kn(c,h,-.62,f,3+u%3,i*5+u,i,!0,n.night.show?0:.18,!1,u+3),n.night.show||Rv(pe(c,h,-.62,f),u,i),c("pool",h,.063,-.62,2,2.4,1,ku[u%4],0,0,-Math.PI/2)}if(!(r>.7))for(let u=0;u<3;u++){let h=(i*.46+u*.33)%1,f=ku[(u+Math.floor(i*.46))%4];for(let d=0;d<26;d++){let g=d*2.4,x=(1.2+d%3*.5)*Math.sqrt(h),p=.098*(1-h);c("glow",(u-1)*4.1+Math.cos(g)*x,6.34+Math.sin(g)*x-1.6*h*h,.77,p,p*1.6,p,f,0,g)}}}}}var Oi=15184480,xi=2106931,Jr=16772033;function Vu(n,t,e=0){let i=e?(s,r,o,...a)=>n(s,r,o+e,...a):n;if(e||i("shade",0,.024,0,.98,.64,1,1578528,0,0,-Math.PI/2),t==="tape"){i("box",0,.07,0,.66,.107,.39,xi),i("box",0,.129,.124,.53,.009,.056,Jr);for(let s of[-1,1])i("pole",s*.152,.133,-.027,.18,.019,.18,6911362),i("pole",s*.152,.149,-.027,.092,.012,.092,Jr),i("pole",s*.152,.156,-.027,.043,.012,.043,xi)}else if(t==="case"){i("round",0,.198,0,.83,.37,.5,6895911),i("box",0,.21,0,.84,.027,.51,Oi);for(let s of[-1,1])i("box",s*.25,.2,0,.059,.38,.518,xi),i("box",s*.25,.225,.266,.081,.075,.04,Oi);i("round",0,.207,.293,.234,.043,.065,Oi)}else if(t==="wire"){for(let s=0;s<6;s++)i("wheel",0,.046+s*.052,0,.48,.48,.83,s%2?12020801:14455887,0,0,Math.PI/2);i("box",.29,.055,.21,.36,.05,.055,12020801)}else if(t==="key"){i("wheel",-.16,.073,0,.25,.25,1.3,Oi,0,0,Math.PI/2),i("box",.123,.073,0,.39,.044,.066,Oi);for(let s=0;s<3;s++)i("box",.16+s*.069,.073,.06,.043,.043,.105,Oi)}else if(t==="watch"){i("pole",0,.09,0,.44,.12,.44,Oi),i("pole",0,.16,0,.365,.028,.365,Jr),i("box",.038,.18,-.05,.02,.013,.16,xi,-.6),i("box",0,.182,.062,.019,.014,.124,xi);for(let s of[-1,1])i("box",0,.068,.32*s,.18,.047,.28,7029809)}else{i("box",0,.055,0,.48,.039,.651,Jr);for(let s=0;s<6;s++)i("box",0,.08,s*.055-.19,.36-s*.016,.009,.017,xi);i("pole",.092,.08,.202,.12,.015,.12,11744807)}}function Kp(n,t,e,i){if(!Wn(n))return;let s=n.duty,r=xe(n),o=ye(n);if(s.phase==="call")return;let a=s.fugitive;if(a){Zr(t,e,a.x,a.z,a.angle,o.color,!1,s.phase==="act");let h=pe(t,a.x,a.z,a.angle);e(h,o.car,0,.497,-2.306,.67,.181,"#14477c","#f6faff",Math.PI),h("box",0,1.55,-.39,1.21,.05,1.42,xi);for(let f of[-1,1])h("box",f*.52,1.626,-.39,.052,.095,1.42,11713731);h("pool",0,.052,0,4.4,6,1,16401176,0,0,-Math.PI/2)}if(We(n,r)>38)return;let c=Math.sign(r.z-Math.round(r.z/40)*40);if(s.phase==="act"){let h=Math.max(0,(s.elapsed-1.46)/3.14),f=r.x+(a?a.x-r.x:8)*h,d=r.z+(a?a.z-r.z:0)*h*.88,g=h?Math.atan2(a?a.x-r.x:8,a?a.z-r.z:0):c>0?0:Math.PI;kn(t,f,d,g,6,i*13,i,!0,h?1:.14);let x=pe(t,f,d,g);if(a){let p=.79+.24*Math.sin(Math.min(1,s.elapsed/1.46)*Math.PI);if(s.id===0){x("round",.34,p,.317,.58,.246,.38,xi),x("box",.34,p+.05,.51,.36,.042,.02,7829640);for(let m=0;m<3;m++)x("glow",.25+m*.08,p-.042,.513,.051,.028,.034,m?9096338:16660248)}else if(s.id===1)Vu(pe(x,.34,.3),"case",p-.294);else if(s.id===3)Vu(pe(x,.34,.3),"wire",p-.176);else{for(let m=0;m<5;m++)x("box",.34,p+m*.048,.3,.521,.042,.42,m%2?Jr:14669756);x("box",.34,p+.09,.3,.036,.249,.43,10777913)}}else if(s.elapsed<1.5){let p=s.elapsed/1.5;t("box",f+p*1.5,1-p*p*.93,d+p*.49,.249,.049,.209,s.id===2?Oi:Jr,i*6,i*4)}}let l=Gn(n);for(let h of l){let f=h.slot;if(f>2){kn(t,h.x,h.z,Math.atan2(n.x-h.x,n.z-h.z),f===3?4:5,0,i,!0,0,!1,f+s.id*3);continue}let d=pe(t,h.x,h.z,c===-1?-.2:Math.PI+.25);if(Vu(d,o.items[f][0]),s.phase!=="act"){let g=s.seen.includes(f)?3578769:16759848;for(let x of[-1,1])d("box",-.57,.181,.076*x,.34,.365,.027,g,0,0,x*.43);e(d,""+(f+1),-.57,.193,.132,.214,.234,s.seen.includes(f)?"#328c7a":"#ffb629","#17222e"),d("pool",0,.03,0,1.8,1.6,1,g,0,0,-Math.PI/2)}}if(s.phase==="act")return;let u=pe(t,r.x,r.z+c*1.85,c>0?Math.PI:0);for(let h of[-1,1])u("box",3.75*h,.071,0,.49,.128,.49,xi),u("pole",3.75*h,.52,0,.084,.99,.084,12667431),u("ball",3.75*h,1.05,0,.14,.14,.14,Oi);for(let h=0;h<2;h++){let f=.94-h*.32;u("box",0,f,0,7.5,.115,.015,16760368);for(let d=0;d<24;d++)u("box",-3.53+d*.307,f,0,.112,.147,.026,xi,0,-.59)}}function as(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Wo(i);return s.colorSpace=rn,s.anisotropy=4,s}function Uc(n,t,...e){let i=n.createLinearGradient(0,0,0,t);return e.forEach((s,r)=>i.addColorStop(r/(e.length-1),s)),i}function ee(n,t,...e){n.fillStyle=t,n.fillRect(...e)}function Xs(n,t,e,i,s,r,o){n.fillStyle=r,n.font="900 "+s+'px "Noto Serif CJK SC",serif',n.textAlign="center",n.textBaseline="middle",n.fillText(t,e,i,o)}function jp(n){let t=Ws(12),e=as(2048,2048,(s,r,o)=>{ee(s,"#35425b",0,0,r,o);for(let a=0;a<11500;a++)ee(s,t()<.5?"#17172f26":"#a1bfd315",t()*r,t()*o,t()*60,t()*12);s.translate(r/2,o/2),s.scale(r/40,o/40);for(let a=0;a<4;a++){s.rotate(Math.PI/2),ee(s,"#ce9759",-.065,11,.13,10);for(let c=0;c<9;c++)ee(s,"#abb8c5",-6+c*1.4,8,.69,1.95);ee(s,"#a9b4c4",-6.8,10.65,13.6,.11),ee(s,"#93a7bc",7.04,7,.12,14);for(let c of[2.55,4.04,5.46,6.98]){ee(s,"#0d18323b",c,0,.34,20);for(let l=0;l<1800;l++)ee(s,t()<.7?"#20264126":"#c6edf224",c+t()*.61-.14,t()*20,.04,.22)}for(let c=0;c<6e3;c++)ee(s,"#bfdbed28",7.6-Math.pow(t(),3)*1.42,7.4+t()*13,t()*.28,.07);for(let c=0;c<4900;c++)ee(s,"#17162728",t()*20,t()*20,t()*.3,.05);for(let c=0;c<14;c++){let l=t()*7,u=t()*18;s.beginPath(),s.moveTo(l,u);for(let h=0;h<9;h++)s.lineTo(l+=t()*.45-.15,u+=t()*.32);s.lineWidth=.026,s.strokeStyle="#161f3577",s.stroke()}ee(s,Uc(s,19,"#8ea1bf","#dae4ed"),7.48,7.48,13,13);for(let c=0;c<2e3;c++)ee(s,"#646a8730",7.5+t()*12.5,7.5+t()*12.5,t()*.31,.055)}});e.wrapS=e.wrapT=Cs,e.repeat.set(5,5);let i=new ze(new Di(200,200),new ji({map:e}));return i.receiveShadow=!0,i.rotation.x=-Math.PI/2,n.add(i),i.material}function Qp(){let n={},t=Ws(121),e=(a,c={})=>["pane",new fi({map:a,...c})],i=as(256,128,(a,c,l)=>{ee(a,Uc(a,l,"#7592ae","#3b5876","#1d304b","#162032"),0,0,c,l);for(let u of[0,118,143,161,229])a.beginPath(),a.moveTo(u,0),a.lineTo(u+76,128),a.lineTo(u+112,128),a.lineTo(u+24,0),a.fillStyle="#adddff18",a.fill();for(let u=0;u<6;u++)ee(a,"#ffd38546",u*44,39+t()*25,t()*7,t()*8)});n.glass=["cab",new fi({map:i})];let s=as(512,512,(a,c,l)=>{ee(a,"#aa9b98",0,0,c,l);for(let u=0;u<32;u++)for(let h=-1;h<8;h++){let f=h*64+u%2*32,d=u*16,g=Math.floor(t()*52+188);ee(a,"rgb("+g+","+(g-7)+","+(g-9)+")",f,d,62,14),ee(a,"#653d372e",f,d,62,2)}for(let u=0;u<9e3;u++)ee(a,"#42281b16",t()*512,t()*512,t()*7,t()*4)});s.wrapS=s.wrapT=Cs;let r=new ji({map:s});r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    vMapUv=vec2(p.x+p.z,p.y)/4.;`)},n.brick=["box",r];for(let a of[!1,!0])n[a?"warm":"cold"]=e(as(192,224,(c,l,u)=>{if(ee(c,Uc(c,u,...a?["#ffd17b","#ffeaac","#d17943","#87392c"]:["#7796bc","#303f5c","#152238"]),0,0,l,u),a){for(let h=0;h<15;h++)ee(c,"#92392024",t()*l,0,t()*20,224);for(let h=0;h<12;h++)ee(c,"#4120357a",t()*l,150+t()*60,t()*22,96);ee(c,"#fffbda",56,64,80,9)}else c.fillStyle="#d3f5ff19",c.beginPath(),c.moveTo(0,185),c.lineTo(120,0),c.lineTo(163,0),c.lineTo(10,224),c.fill();for(let h of[0,91,183])ee(c,"#282635",h,0,9,u);for(let h of[0,49,215])ee(c,"#2b2937",0,h,l,9);ee(c,"#130d2359",0,0,l,22)}));for(let[a,c,l]of[["shade",.84,!1],["pool",.76,!0],["halo",.68,!0],["mist",.32,!1]])n[a]=e(as(128,128,(u,h,f)=>{let d=u.createRadialGradient(64,64,0,64,64,64);for(let[g,x]of[[0,1],[.23,a==="halo"?.4:.84],[.6,.22],[1,0]])d.addColorStop(g,"rgba(255,255,255,"+x*c+")");ee(u,d,0,0,h,f)}),{transparent:!0,depthWrite:!1,blending:l?aa:Ri});function o(a,c,l,u,h,f,d,g="#932833",x="#ffe6a2",p=0){let m=c+g+x;if(!n[m]){let v=d>f*1.4,y=v?128:Math.round(144*f/d),_=v?Math.round(128*d/f):144;n[m]=e(as(y,_,(A,b,R)=>{ee(A,g,0,0,b,R),ee(A,Uc(A,R,"#ffffff24","#00000000","#14091646"),0,0,b,R),A.strokeStyle=x,A.lineWidth=3,A.strokeRect(6,6,b-12,R-12),A.shadowColor="#21121a",A.shadowOffsetY=5,A.shadowBlur=6,v?Array.from(c).forEach((L,S)=>Xs(A,L,b/2,(S+.53)*R/c.length,94,x,b*.83)):Xs(A,c,b/2,R*.53,100,x,b*.9)}))}a(m,l,u,h,f,d,1,16777215,p)}for(let a of[!1,!0])n[a?"movie":"poster"]=e(as(256,384,(c,l,u)=>{if(ee(c,"#e7cd98",0,0,l,u),ee(c,a?"#153955":"#ad2820",9,9,l-18,u-18),c.fillStyle=a?"#d56b33":"#ffce64",c.beginPath(),c.arc(128,154,96,0,2*Math.PI),c.fill(),Xs(c,a?"\u591C \u73ED":"1996",128,48,43,"#fff3bb",214),a){for(let h=0;h<13;h++){let f=106+t()*108;ee(c,"#121c37",9+h*18,f,18,271-f);for(let d=0;d<4;d++)ee(c,"#ffc678",12+h*18,f+7+d*12,6,5)}Xs(c,"\u4ECA \u665A \u653E \u6620",128,295,37,"#ffe5bd",212)}else c.save(),c.translate(128,153),c.rotate(-.785),ee(c,"#d42e1d",-74,-74,148,148),c.restore(),Xs(c,"\u798F",128,154,125,"#ffdfa0",153),Xs(c,"\u65B0 \u6625 \u8054 \u6B22",128,295,41,"#ffe3ae",205);Xs(c,a?"20 : 15":"\u677E\u5317\u5DE5\u4EBA\u6587\u5316\u5BAB",128,341,27,"#ffdb87",221)}));return n.clock=e(as(256,256,a=>{ee(a,"#312332",0,0,256,256),a.translate(128,128),a.beginPath(),a.arc(0,0,121,0,Math.PI*2),a.fillStyle="#ffe4a3",a.fill();for(let c=0;c<12;c++)a.rotate(Math.PI/6),ee(a,"#452d29",-5,-113,10,22);a.rotate(Math.PI/3),ee(a,"#321e28",-5,-85,10,90),a.rotate(-Math.PI),ee(a,"#321e28",-8,-67,16,74)})),{materials:n,sign:o}}var Ee=15857151,ei=10392978,ae=2369336,Bi=16768158,$r=11416353,Nc=2380394,Fe=Math.PI;function t0(n,{materials:t,sign:e}){let i=Ws(1996),s=[],r=[];function o(u,h,f,d,g,x,p,m=2){let v=pe(u,h,f,d),y=(...E)=>v("box",...E),_=(E,D,F,z,Z,O)=>y(E,D,F,z,Z,.105,O),A=(E,D,F,z,Z,O,j,ot)=>{_(D,F,z,Z+.13,O+.13,ae),e(v,E,D,F,z+.057,Z,O,j,ot)},b=(E,D,F,z,Z)=>{y(0,E,z,D,.317,F,Z),y(0,E+.197,z,D+.1,.139,F+.124,Ee);for(let O=0;O<D*2;O++){let j=i();v("tip",i()*(D-.15)-D/2+.06,E-.14,z+F/2,.089,.15+.49*j,.087,12969727,0,0,Fe)}},R=(E,D,F)=>{y(E,D+.458,F,.033,.58,.033,ae),v("ball",E,D,F,.758,.735,.758,11995915);for(let z=0;z<10;z++){let Z=z*Fe/5;v("ball",E+.173*Math.sin(Z),D,F+.173*Math.cos(Z),.469,.669,.469,16723988)}for(let z of[-1,1])v("pole",E,D+.346*z,F,.342,.106,.342,16755483);v("pole",E,D-.528,F,.112,.283,.112,$r),v("halo",E,D,F+.421,2.451,2.451,1,16729358),v("pool",E,.011,F,4,5,1,15813139,0,0,-Fe/2)},L=(E,D,F,z,Z=i()<.53,O=.09)=>{_(E,D,O-.056,F+.217,z+.227,4272698),v(Z?"warm":"cold",E,D,O+.005,F,z,1,Ee),y(E,D-z/2-.07,O,F+.367,.123,.328,ei),y(E,D-z/2+.012,O+.143,F+.31,.062,.155,Ee),Z&&D<4&&v("pool",E,.013,1,F*2.4,6.9,1,16751161,0,0,-Fe/2)},S=(E,D=.026)=>{_(E,1.343,D,1.761,2.694,ae);for(let F of[-1,1])_(E+F*.402,1.306,D+.073,.778,2.517,7815466),v("warm",E+F*.407,1.71,D+.134,.634,1.466,1,Ee),y(E+F*.115,1.09,D+.193,.044,.415,.077,Bi);y(E,.096,D+.184,2,.182,.538,ei),v("pool",E,.012,D+1.018,4.135,5.801,1,15961901,0,0,-Fe/2)},T=p===0||p===5,I=m*3.24+1.293,U=[13396299,10041392,9853766,8027779,15256732,13870963,14147522,9782581,10766128,12941393,12816487,9261382,10126432,12280130][p]??(i()>.4?12081724:12095091);v("brick",0,I/2,-x/2,g,I,x,U),y(0,.379,-x/2,g+.052,.758,x+.052,5327192),b(I,g+.482,x+.487,-x/2,T?Bi:ae),m>1&&y(0,4.041,-x/2,g+.171,.205,x+.167,T?Bi:ei);for(let E of[-1,1]){let D=E===-1&&p===0||E===1&&(p===1||p===7),F=pe(v,E*g/2,-x/2,E*Fe/2);for(let z=0;z<m;z++)if(!(D&&z===0))for(let Z=1;Z<=Math.floor(x/2.35);Z++){let O=x*(Z/(1+Math.floor(x/2.35))-.5),j=z*3.24+2.043;F(i()<.38?"warm":"cold",O,j,.04,1.285,1.793,1,Ee),F("box",O,j-.942,.102,1.548,.151,.245,Ee)}v("pole",E*(g/2-.19),I/2,.12,.135,I,.135,6502193);for(let z=0;z<m;z++)y(E*(g/2-.19),.991+3.24*z,.129,.205,.072,.159,ae)}if(m>2&&p!==7){let E=g*.27;v("pole",E,I+1.91,-3,.047,3.37,.047,ae);for(let D=0;D<4;D++)y(E,I+3.36-D*.285,-3,1.97-D*.26,.034,.044,ae,.46);for(let D=4.1;D<I-2;D+=3.24){let F=Math.round(D)%2===0?1:-1,z=F*g*.259;y(z,D,.57,2.52,.176,1.23,ei),y(z,D+.109,.639,2.49,.081,1.18,Ee),y(z,D+.59,1.127,2.397,.85,.068,p===6?4744306:7620151);for(let Z=-4;Z<=4;Z++)y(z+Z*.271,D+.62,1.176,.039,.94,.044,ae);y(z,D+1.098,1.144,2.47,.093,.124,Ee);for(let Z of[-1,1])y(z+Z*1.16,D+.629,.62,.073,.893,.985,ae);F===1&&y(z+.44,D+.824,1.202,.582,.659,.061,9778726)}}if([2,8,13,1,4].includes(p)){for(let E of[-1,1])A(E===1?"\u745E \u96EA \u5146 \u4E30 \u5E74":"\u5E73 \u5B89 \u8FCE \u65B0 \u6625",E*1.166,1.596,.214,.251,2.081,"#a21e14","#ffce6b"),y(E*3.75,1.12,.247,.098,2.13,.094,ae);if(p===4){A("\u503C \u73ED",-2.54,1.87,.29,1.12,.48,"#234062","#fffbe7");for(let E=0;E<12;E++)v("glow",-3.13+E*.569,3.034,.46,.085,.085,.117,E%2?8175087:16757117)}if(p===1){for(let E=0;E<15;E++)v("ball",-3.2+E*.457,2.637,1.37,.095,.112,.088,Bi);for(let E=0;E<2;E++){let D=E?2.48:-2.48;A(E?"\u4ECA\u65E5\u52A0\u6620":"\u5348\u591C\u4E13\u573A",D,2.027,.27,1.55,.481,"#542627","#ffc679"),A(E?"\u96EA\u591C\u8FFD\u8E2A":"\u5317\u98CE\u65E7\u4E8B",D,1.423,.27,1.55,.591,"#1c3544","#fbe6ba")}}}if(m<=2&&p!==0&&p!==5){y(-g*.284,I+.72,-1.42,1.62,1.042,1.392,6570807),y(-g*.284,I+1.31,-1.42,1.81,.217,1.578,Ee);for(let E=0;E<4;E++)y(-g*.284,I+.591+.129*E,-.708,1.24,.049,.078,ae)}if(m>2){v("brick",-1.207,I+1.113,-x*.59,3.317,1.906,2.981,10113599),y(-1.207,I+2.117,-x*.59,3.532,.198,3.259,Ee);for(let E=0;E<3;E++)v("pole",1.427+E*.541,I+.828,-x*.692,.336,1.559,.336,ei),v("pole",1.427+E*.541,I+1.531,-x*.692,.471,.157,.471,ae)}if(p===0||p===1||p===7){let E=pe(v,(p===0?-1:1)*(g/2+.091),-x*.487,p===0?-Fe/2:Fe/2);e(E,p===7?"\u5B89 \u5168 \u751F \u4EA7\u3000\u4EBA \u4EBA \u6709 \u8D23":p===0?"\u6B22\u3000\u5EA6\u3000\u6625\u3000\u8282":"\u5F55\u3000\u50CF\u3000\u653E\u3000\u6620",0,3.647,0,p===7?11:6.377,.83,"#9a3022","#ffcc88");for(let F of[-1,1])E("box",F*1.387,1.697,.135,1.27,1.931,.134,ae),E(F<0?"poster":"movie",F*1.387,1.697,.21,1.103,1.752,1,Ee)}if(p!==7)for(let E=1;E<m;E++){let D=Math.floor(g/2.41);for(let F=0;F<D;F++){let z=(F-(D-1)/2)*g/D,Z=2.363+E*3.24;if(L(z,Z,1.46,1.971),(p===11||p===-1)&&F%3===0){y(z,Z-.916,.481,2.058,.279,1.052,ei);for(let O=-4;O<=4;O++)y(z+O*.22,Z-.481,.963,.043,.8,.043,ae);y(z,Z-.068,.963,2.09,.093,.137,Ee)}}}if(T){for(let E of[-1,1]){L(E*g*.345,1.793,1.695,2.193,!0),p===5&&S(E*3.04);for(let D of[.223,.45]){let F=g*D*E;v("pole",F,3.811,.656,.546,7.223,.546,Bi);for(let z of[.371,7.35])y(F,z,.656,.747,.465,.741,14398856)}R(E*(g*.333),3.192,1.13)}for(let E=0;E<3;E++)y(0,.081+E*.147,.916-E*.28,g-.199,.16,2.25-E*.54,9993073);S(0,.234),b(7.732,g+.428,2.107,.776,Bi);for(let E=0;E<18;E++)y(0,8+E*.105,.682,g*(1-E/18),.111,1.549,$r);for(let E of[-1,1]){let D=Math.atan2(1.975,g/2);y(E*g/4,8.973,.713,Math.hypot(g/2,1.975)+.393,.245,1.993,Ee,0,-E*D)}p===0?(v("star",0,8.688,1.494,1.26,1.26,.177,16764749),v("halo",0,8.62,1.61,3,3,1,16746533)):(y(0,9.301,-.62,2.855,4.62,3.774,11688246),y(0,11.656,-.62,3.233,.239,4.033,Ee),v("clock",0,10.063,1.583,2.571,2.571,1,Ee)),A(Et[p].sign,0,4.083,1.21,Math.min(8,g-.202),1.287);for(let E=-8;E<=8;E++)v("glow",E*.421,3.359,1.209,.086,.089,.103,16767610)}else if(p===7){for(let E=-2;E<=2;E++)L(E*3.13,6.335,2.289,3.179,!0);for(let E of[-1,1]){y(E*1.724,2.107,.107,3.415,4.211,.187,Nc);for(let D=0;D<6;D++)y(E*(.333+.55*D),2.107,.228,.074,4.151,.06,ae);L(E*6.15,2.1,2.986,2.613,!0)}A(Et[p].sign,0,8.834,.167,9,1.45);for(let E=0;E<4;E++){let D=-6+E*4;y(D,I+.79,-x/2,4.29,.235,x+.386,Ee,0,.394),_(D+.529,I+.598,-.032,2.992,1.124,9586745)}}else if(p===9||p===10||p===12)if(L(0,2.094,g-1.473,1.71,!0),b(3.07,g+.612,1.849,.513,$r),A(Et[p].sign,0,3.735,.358,5,.915,p===10?"#1d6463":"#ae241c"),p===9)for(let E of[-1.706,1.706])y(E,1.371,.893,1.387,2.729,1.377,$r),v("cold",E,1.325,1.589,1.14,2.069,1,Ee),A("\u7535 \u8BDD",E,2.537,1.611,1.31,.374,"#fff1bb","#b11914"),y(E,2.771,.893,1.477,.11,1.457,Ee),y(E+.452,1.307,1.66,.077,.508,.083,a);else{y(0,.913,.303,g-.549,1.511,.697,p===12?Nc:1531474);for(let E=-3;E<=3;E++){A(p===10?["\u8BFB\u8005","\u665A\u62A5","\u753B\u520A"][Math.abs(E)%3]:E+"\u8DEF",E*.92,1.404,.71,.836,.404,E%2?"#eee1b3":"#ccd8d3",E%2?"#c63d29":"#184476");for(let D=0;D<4;D++)_(E*.92,1.16-.073*D,.706,.802,.067,D%2?11643284:Ee)}}else if(p===3){_(0,1.523,.114,5.442,3.044,ae);for(let E=0;E<15;E++)y(0,.178+E*.19,.231,5.201,.17,.171,5792363);A(Et[p].sign,0,3.654,.264,6.736,1.018,"#cfbc8b","#8a190d");for(let E=0;E<4;E++)v("tyre",-2.486,.169+E*.291,1,.953,.287,.953,c)}else{S(0,.078);for(let E of[-1,1])L(E*g*.316,1.832,g*.235,1.939,p>=0||i()>.42);if(p>=0){let E=[4,6,11,13].includes(p);if(A(Et[p].sign,0,3.69,.389,g-.62,1.048,E?"#135067":"#ab2018",E?"#eeffc9":"#ffdf7e"),p===6)for(let D=0;D<2;D++)v("glow",0,I+.829,0,D?.52:1.792,D?1.792:.52,.374,16721957);if([8,1,2].includes(p)){for(let D=0;D<18;D++){let F=g*((D+.5)/18-.5);y(F,3.052,.657,g/18,.105,1.434,D%2?$r:Bi,0,0,.236),_(F,2.789,1.326,g/18,.235,D%2?$r:Bi)}for(let D of[-1,1])R(D*3.353,2.175,1.401)}if(p===1||p===8||p===13){let D=p===1?"\u5F55\u50CF\u5385":p===8?"\u6C34\u997A":"\u6D74\u6C60";y(g/2-.477,5.472,1.02,.282,3.94,1.411,ae);for(let F of[-1,1])e(v,D,g/2-.477+F*.149,5.472,1.02,1.365,3.85,"#c72a21","#ffeda3",F*Fe/2)}}}}let a=13819621,c=2170923;function l(u,h,f,d){let g=pe(u,h,f);g("pole",0,d/2,0,2.156,d,2.156,8402985);for(let x=0;x<3;x++)g("pole",0,d-1-x*2.292,0,2.195,1.073,2.195,15257008);for(let x=0;x<d;x+=1.87)g("pole",0,x,0,2.233,.113,2.233,ae);g("pole",0,d,0,2.314,.342,2.314,ae),s.push({x:h,z:f,h:d})}for(let u of[-60,-20,20,60])for(let h of[-60,-20,20,60]){let f=Yr(n,t),d=f.put;r.push({x:u,z:h,block:f}),d("shade",u,.008,h,32,32,1,1642798,0,0,-Fe/2);for(let g of Xt.filter(x=>x.bx===u&&x.bz===h)){let{id:x}=g,p=g.big?x===7?3:2:[1,2,3,9,10,12].includes(x)?1:[0,4,8,13].includes(x)?2:[6,11].includes(x)?4:2+Math.floor(i()*4),m=g.face===1?0:Fe;if(o(d,g.x,g.z,m,g.big?16:8.097,g.big?16:7.94,x,p),x<0){let v=pe(d,g.x,g.z,m);if(v("box",0,3.414,.22,4.841,.928,.29,ae),g.kind==="\u5546\u5E97"||g.kind==="\u996D\u9986"||g.kind==="\u4E66\u5E97")for(let y=0;y<12;y++){let _=y%2?15980959:g.kind==="\u996D\u9986"?10629414:2383956;v("box",-2.75+y*.5,2.76,.819,.51,.127,1.56,_,0,0,.179),v("box",-2.75+y*.5,2.566,1.561,.51,.221,.101,_),v("box",-2.75+y*.5,2.859,.77,.509,.078,1.49,Ee,0,0,.179)}if(g.kind==="\u6C11\u5C45"){v("box",0,2.88,.6,2.55,.187,1.48,ei),v("box",0,3.002,.6,2.63,.125,1.51,Ee);for(let y of[-1,1])v("box",y*1.102,2.491,.642,.081,.085,1.264,ae,0,0,-.61)}e(v,g.name,0,3.414,.375,4.721,.799,g.key%2?"#285859":"#893428","#ffe6a2"),e(v,g.address,1.177,1.977,.11,.623,.294,"#153a64","#fcffff"),v("glow",0,2.802,.291,.648,.073,.231,16767891)}x===7&&(l(d,u-6,h-4,23),l(d,u+3,h-4,27))}Math.abs(u)===60&&h===-60&&l(d,u,h,24),u===-60&&h===-20&&Yp(d,e,nr.x,nr.z,nr.angle),Pv(d,u,h,i),f.flush()}return{vents:s,blocks:r}}function Pv(n,t,e,i){for(let s=0;s<4;s++){let r=s*Fe/2,o=Math.sin(r),a=Math.cos(r),c=pe(n,t+o*12,e+a*12,r);for(let h=-5;h<=5;h++)c("box",h*2.1,.046,.408,2.073,.109,.268,ei),h%3===0&&c("rock",h*2.1,.083,.18,1.6+i(),.49,.775,Ee);let l=ba(t,e,s);c("pole",l,3.156,0,.159,6.375,.159,ae),c("pole",l,.558,0,.281,1.21,.281,ae),c("pole",l,6.203,.863,.101,2.044,.101,ae,0,0,1.295),c("box",l,6.421,1.932,.489,.214,.946,ae),c("glow",l,6.302,1.932,.437,.112,.857,16772267);for(let h of[0,Fe/2,Fe,Fe*1.5])c("halo",l,6.225,1.932,4.28,4.28,1,16754501,h);if(c("pool",l,.009,1.4,10.3,12.1,1,16225072,0,0,-Fe/2),s%2===0){c("pole",0,4.105,0,.227,8.309,.227,6374971),c("box",0,7.45,0,.153,.162,2.705,ae);for(let h of[-1,1]){c("pole",0,7.629,h,.128,.334,.128,Bi);for(let f=0;f<12;f++){let d=x=>7.74-.039*x*(12-x),g=d(f+1)-d(f);c("pole",(f+.5)*40/12,(d(f)+d(f+1))/2,h,.037,Math.hypot(40/12,g)+.034,.037,ae,0,-Math.atan2(40/12,g))}}}c("shade",7,.016,-.48,3.61,2.629,1,1513783,0,0,-Fe/2),c("pole",7,1.831,-.48,.236,3.681,.236,3483437);for(let h=0;h<7;h++){let f=h*2.4,d=pe(c,7,-.48,f),g=2.548+h*.34;d("pole",.571,g,0,.108,2.298,.108,4730937,0,-.536),d("pole",1.518,g+.943,0,.059,1.662,.059,4730937,0,-.983),d("pole",1.237,g+1.539,0,.069,1.547,.069,4730937,0,-.196),d("rock",1.533,g+1.068,0,.88,.143,.196,Ee,0,.562)}if(s!==0||t===60&&e===-20)continue;let u=pe(c,1.129,-2.966,-.213);for(let h of[-1,1]){u("wheel",h*.581,.352,0,.704,.704,.683,ae),u("wheel",h*.581,.352,0,.641,.641,.272,ei);for(let f=0;f<6;f++)u("box",h*.581,.352,0,.61,.012,.012,ei,0,f*Fe/6);u("pole",h*.332,.583,0,.053,.663,.055,ae,0,h*.791),u("pole",h*.154,.543,0,.048,.59,.048,Nc,0,-h*.598)}u("box",-.069,.803,0,.914,.048,.043,Nc),u("box",.518,.698,0,.056,.808,.051,ae,0,.201),u("box",.428,1.077,0,.081,.043,.53,ae),u("round",-.268,.921,0,.291,.124,.214,5582110),u("box",-.613,.756,0,.468,.041,.216,ei),u("shade",0,.018,0,2.794,.664,1,1445410,0,0,-Fe/2)}}var Vn=2433323,pn=8469795,ls=14850885,qs=16769192,zi=16774095,Ys=11281950,Kr=8885402,Zs=2122076,Fc=[Ys,ls,Kr,zi,Zs,14374438],jr=Math.PI;function Lv(n,t,e,i,s,r){let o=pe(n,e.x,e.z),a=(...x)=>o("box",...x),c=(...x)=>o("round",...x),l=(...x)=>o("pole",...x),u=(x,p,m,v,y,_,A="#88301c")=>t(o,x,p,m,v,y,_,A,"#fff4bc"),h=e.kind;o("shade",0,.028,0,e.w*3.07,e.l*3.16,1,2627110,0,0,-jr/2);function f(x=2.21,p=1.13){for(let m of[-1,1])for(let v of[-1,1])a((x/2-.14)*m,.468,(p/2-.125)*v,.116,.94,.116,pn);a(0,.936,0,x,.128,p,11627321),a(0,.838,0,x-.061,.09,p-.067,pn)}function d(x,p,m){for(let v=0;v<4;v++){let y=(s*.61+v*.25)%1;o("mist",x+.119*Math.sin(s+y*4),p+.938*y,m,.47+y*.45,.62,1,zi)}}function g(x,p,m,v){l(x,p+.212,m,.156,.414,.156,v),l(x,p+.458,m,.078,.144,.078,v),l(x,p+.265,m,.161,.138,.161,qs),l(x,p+.541,m,.086,.035,.086,Ys)}switch(h){case"\u5E55\u5E03":if(a(0,1.997,0,5.28,2.775,.248,Vn),o("glow",0,2,.137,4.494,2.404,.025,r?16770467:7703457),r){o("glow",1.21,2.521,.171,.5,.5,.047,16742456,0,jr/4);for(let x=-7;x<=7;x++){let p=.25+.224*(1+Math.cos(x*3));a(x*.287,1.392+p*.5,.171,.288,p,.038,5464697),x%3===0&&a(x*.287,1.82,.176,.105,.97,.034,5464697)}a(0,1.003,.182,4.407,.22,.032,5783862);for(let x=0;x<7;x++){let p=(s*.759+x*.612)%4.284-2.142;a(p,1.278,.213,.576,.357,.041,Vn);for(let m=-1;m<=1;m++)o("glow",p+m*.168,1.317,.24,.098,.088,.015,16764793);for(let m of[-1,1])a(p+m*.167,1.088,.231,.119,.121,.039,Vn,0,s*2.842)}u("\u677E \u5317 \u8BB0 \u5FC6",-.34,2.631,.225,2.075,.542,"#292939")}else u("\u4ECA \u665A \u653E \u6620",0,2.006,.204,1.844,.413,"#332a30");for(let x of[-1,1])for(let p=0;p<(r?2:5);p++)l(x*(2.76-p*.263),1.87,.272,.341,3.521,.346,p%2?Ys:8657176);a(0,.226,.134,5.635,.452,.62,pn);break;case"\u957F\u6905":case"\u6C99\u53D1":case"\u5EA7\u6905":for(let x=0;x<(h==="\u5EA7\u6905"?2:1);x++){let p=x*1.06-.478,m=h==="\u957F\u6905"?11954738:h==="\u6C99\u53D1"?Zs:Ys;for(let v=-1;v<=1;v++)a(v*.871,.258,p,.625,.488,.579,Vn),c(v*.871,.539,p,.836,.243,.812,m),c(v*.871,.931,p+(h==="\u5EA7\u6905"?.322:-.322),.856,.848,.213,m),a(v*.871+.407,.673,p,.076,.177,.722,pn)}break;case"\u7A97\u6237":case"\u83DC\u724C":case"\u65F6\u523B\u8868":if(h==="\u7A97\u6237"){for(let x of[-1.166,1.166])o("cold",x,2,.067,2.316,2.36,1,zi);for(let x of[-2.389,2.389])for(let p=0;p<3;p++)l(x+p*.224,1.889,.19,.306,3.2,.275,Ys)}else a(0,2,0,5.22,2.57,.22,pn),(h==="\u83DC\u724C"?["\u4ECA \u65E5 \u4F9B \u5E94","\u9178\u83DC\u9985\u997A\u5B50\u3000 3 \u5143","\u624B\u64C0\u9762\u3000\u3000\u30002 \u5143"]:["\u677E \u5317\u3000\u53D1 \u8F66 \u8868","\u5317\u5C97  20:10\u3000\u5DE5\u519C  20:40","\u5357\u7AD9  21:20\u3000\u672B\u73ED  22:00"]).forEach((p,m)=>u(p,0,2.736-.745*m,.149,4.965,.682,"#173d36"));break;case"\u75C5\u5E8A":case"\u5E8A\u94FA":a(0,.398,0,2.625,.733,1.609,h==="\u75C5\u5E8A"?Kr:pn),c(0,.817,0,2.592,.267,1.602,zi),c(.44,1.003,0,1.69,.243,1.622,h==="\u75C5\u5E8A"?7719374:4284807),c(-.883,.987,0,.625,.278,1.31,qs);for(let x of[-1,1])a(1.29*x,.699,0,.091,1.274,1.69,Kr);break;case"\u4E66\u67B6":case"\u836F\u67DC":case"\u8D27\u67B6":case"\u6863\u6848\u67DC":case"\u5DE5\u5177\u5899":{let x=e.w*1.92,p=e.w>2?3.12:1.944,m=Math.floor(x/.331),v=p>2?4:2;a(0,p/2,-.23,x,p,.291,5779489);for(let y of[-1,1])a(x/2*y,p/2,0,.083,p,.811,pn);for(let y=0;y<=v;y++){let _=.242+y*(p-.23)/v;if(a(0,_,0,x,.085,.826,11826754),y===v)break;for(let A=0;A<m;A++){let b=x*((A+.5)/m-.5),R=Fc[(A*5+y+i.key)%6];h==="\u836F\u67DC"||h==="\u6863\u6848\u67DC"?(a(b,_+.349,0,.31,.579,.547,h==="\u836F\u67DC"?10052416:Zs),a(b,_+.361,.299,.176,.085,.06,zi)):h==="\u8D27\u67B6"?g(b,_+.043,.173,R):h==="\u5DE5\u5177\u5899"?(a(b,_+.371,.133,.085,.519,.114,Kr),a(b,_+.556,.133,.25,.091,.142,Vn)):(a(b,_+.295,.097,.296,.48+A%3*.081,.519,R),a(b,_+.184,.362,.209,.055,.026,qs))}}break}case"\u67DC\u53F0":case"\u9910\u684C":if(f(2.467,1.407),h==="\u67DC\u53F0"){a(0,.476,0,2.26,.846,1.266,Zs);for(let x=0;x<6;x++)g(-.879+.304*x,1,0,Fc[x])}else{for(let x of[-1,1]){l(.607*x,1.095,0,.527,.197,.527,zi),l(.607*x,1.185,0,.462,.041,.462,9847590);for(let p=0;p<2;p++)a(.607*x+.083*p,1.23,0,.034,.034,.697,pn,.491);for(let p of[-1,1])l(x*.737,.312,p*.872,.507,.623,.507,Ys)}d(.57,1.194,0)}break;case"\u6696\u7089":l(0,1.85,-.289,.194,3.67,.194,Vn),l(0,.583,0,.784,1.166,.784,Vn);for(let x of[.097,1.182])l(0,x,0,.941,.114,.941,Kr);o("glow",0,.496,.38,.415,.337,.045,16739097),o("halo",0,.476,.443,1.834,1.437,1,16742173),l(.059,1.403,0,.468,.329,.468,qs),d(.059,1.559,.07);break;case"\u6D74\u6C60":a(0,.361,0,2.65,.722,1.965,qs),a(0,.748,0,2.393,.059,1.721,5093058);for(let x of[-.675,.621])d(x,.756,0);break;case"\u8F6E\u80CE":case"\u6CB9\u6876":for(let x of[-.65,.51])for(let p=0;p<4;p++)l(x,.172+p*.341,0,1.067,.31,1.067,h==="\u8F6E\u80CE"?Vn:Zs);break;default:if(f(),h==="\u673A\u5E8A"||h==="\u653E\u6620\u673A"){a(0,1.346,0,1.342,.705,.684,h==="\u673A\u5E8A"?Zs:Vn);for(let x of[-.427,.427]){o("wheel",x,1.884,.068,.776,.776,.751,ls);for(let p=0;p<3;p++)o("box",x,1.884,.071,.691,.054,.09,ls,0,p*jr/3+(r?s*3:0))}o("glow",0,1.331,.365,.264,.202,.05,r?16774292:5133129),r&&o("halo",0,1.34,.493,2,2,1,qs)}else if(h==="\u7076\u53F0"||h==="\u6C34\u7BA1")l(0,1.199,0,.901,.423,.901,Vn),l(0,1.41,0,.826,.067,.826,Kr),r&&d(0,1.421,0);else if(h==="\u6C7D\u6C34"||h==="\u4E66\u5806")for(let x=0;x<6;x++)h==="\u6C7D\u6C34"?g(-.831+x*.298,1,0,Fc[x]):a(0,1.071+x*.133,0,.832,.123,.671,Fc[x],x*.114);else if(h==="\u53F0\u706F")l(0,1.372,0,.067,.821,.067,ls),o("tip",0,1.854,0,.859,.64,.824,Zs),r&&o("halo",0,1.552,.241,2.39,2.39,1,qs);else{if(c(0,1.397,0,1.32,.804,.651,h==="\u836F\u7BB1"?zi:pn),h==="\u65F6\u949F"&&o("clock",0,1.421,.346,.745,.745,1,zi),h==="\u7535\u8BDD"&&c(0,1.854,0,1.412,.263,.498,Vn),h==="\u836F\u7BB1")for(let x of[.172,.54])a(0,1.382,.343,x,.712-x,.072,Ys);if(["\u7535\u8BDD","\u6536\u97F3\u673A"].includes(h)){for(let x=0;x<7;x++)a(-.485+x*.087,1.401,.334,.048,.512,.066,Vn);o("glow",.313,1.441,.334,.314,.172,.087,r?16765767:5718836)}}o("glow",0,2.558+Math.sin(s*2)*.094,0,.224,.224,.224,r?7207628:16765793,0,jr/4)}}function e0(n){let t=new Is,e=new Fs,{put:i,flush:s}=Yr(t,n.materials,!0);t.background=new Gt("#152433");let r=new ns("#ffe3b3",2.37);r.position.set(-3,8,5);let o=new es(16755781,11,7);return t.add(r,new Ns(16770249,12028573,1.683),o),e.position.set(0,12,14),e.lookAt(0,1.392,0),(a,c,l)=>{let u=innerWidth/innerHeight,h=Math.max(innerHeight<490?14:12.19,11.74/u);Object.assign(e,{left:-h*u/2,right:h*u/2,top:h/2,bottom:-h/2}),e.updateProjectionMatrix();let f=c.inside,d=Xt[f.key],{host:g,objects:x}=li[d.key],p=[13211998,11646356,14591865,14072451][d.key%4],m=(..._)=>i("box",..._),v=(_,A,b,R,L,S)=>n.sign(i,_,A,b,R,L,S);m(0,-.264,0,10.4,.483,8.371,4138277);for(let _=0;_<24;_++)m(0,-.052,-4+(_+.5)/3,10,.102,.327,[11762513,11104330,12090447][(_+d.key)%3]);m(0,1.991,-4.058,10.34,4,.223,p),m(0,4.009,-4.057,10.564,.178,.344,pn),m(0,1.112,-3.89,10,.091,.156,pn);let y=d.key%2?9053467:2118222;m(0,.012,.24,2.413,.021,6.74,y);for(let _ of[-1,1])m(_*5.013,1.117,0,.18,2.235,8.15,p),m(_*5.013,2.273,0,.241,.132,8.22,pn),m(_*5.013,3,-3.025,.18,1.899,2.018,p),m(_*1.096,.027,.24,.038,.013,6.65,ls),i(_===1?"movie":"poster",(_===Math.sign(g.x)?3.58:4.015)*_,2.573,-3.914,1.02,1.559,1,zi),i("pole",3.047*_,3.398,-3.468,.627,.355,.627,ls),i("glow",3.047*_,3.182,-3.468,.361,.171,.361,16772520),i("halo",3.047*_,3.021,-3.281,3.55,3.55,1,16756550),i("pool",_*2.941,.029,-2.234,5.028,5.055,1,15173429,0,0,-jr/2);for(let _=0;_<9;_++)m(0,.028,3.331-_*.717,.397,.011,.397,ls,jr/4);v(d.name,0,3.652,-3.459,4.463,.746);for(let _ of[-1,1])for(let A=0;A<4;A++){let b=_*(1.44+A*.921);m(b,.033,3.55,.735,.04,.683,pn),m(b,.067,3.55,.533,.032,.485,ls),m(b,.089,3.55,.461,.022,.41,pn)}for(let _ of x)Lv(i,n.sign,_,d,l,f.active);o.position.set(g.x>0?3.624:-3.624,1.35,-2.24),kn(i,g.x,g.z,Math.atan2(f.x-g.x,f.z-g.z),d.id===4?0:3+d.key%3,0,l),kn(i,f.x,f.z,f.angle,c.role,f.walk*3.16,l,!0,f.moving?1:0),s(),a.render(t,e)}}function n0(n){let t=new Is,e=new qe(48,1,.065,145),i=new Ic({canvas:n,antialias:!0,preserveDrawingBuffer:!0}),s=i.getContext(),r=s.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));i.setPixelRatio(o?1:Math.min(devicePixelRatio,1.65));let a=new ze(new Ds(119,32,16),new wn({uniforms:{day:{value:0},sunset:{value:0}},side:Ze,depthWrite:!1,vertexShader:`varying float elevation;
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
    }`}));a.renderOrder=-1,t.add(a),t.fog=new ko("#62779c",.021);let c=new ns("#ffd1a7",2.09),l=new ns("#a7d9ff",1.75);c.position.set(-38,39,28),l.position.set(39,24,-38),t.add(c,l,new Ns("#b3ccff","#9e8492",1.48));let u=new es(16734002,0,13,1.6),h=new es(16752469,0,11,1.65);if(t.add(u,h,c.target),!o){i.shadowMap.enabled=!0,i.shadowMap.type=oa,c.castShadow=!0;let O=innerWidth<650?512:1024;c.shadow.mapSize.set(O,O),Object.assign(c.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:1,far:125}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.038,c.shadow.bias=-3e-4}let f=Qp(),d=e0(f),g=jp(t),x=new Gt("#62779c"),p=new Gt("#d3e4f4"),m=new Gt("#eda07f"),v=new Gt("#ffd1a7"),y=new Gt("#fff6e3"),{vents:_,blocks:A}=t0(t,f),{put:b,flush:R}=Yr(t,f.materials,!0),L=Ws(955),S=new tn,T=new Float32Array(4200),I=T.map(()=>L());S.setAttribute("position",new Qe(T,3));let U=new Go(S,new Dr({map:f.materials.halo[1].map,color:16252159,size:.136,transparent:!0,opacity:.74,depthWrite:!1}));U.frustumCulled=!1,t.add(U);let E=0,D=0,F=[];function z(O,j,ot,Mt,Wt,Qt,re){if(!j&&O.inside)return d(i,O,ot===0?0:O.inside.clock);let kt=j?0:O.x,K=j?0:O.z,rt=e.aspect<.86,mt=j?0:rr(O),Dt=4*mt*(1-mt),wt=j?"":Of(O);a.material.uniforms.day.value=mt,a.material.uniforms.sunset.value=Dt,t.fog.color.copy(x).lerp(p,mt).lerp(m,Dt*.68),t.fog.density=wt==="snow"?.033:.021-mt*.006,c.target.position.set(Math.round(kt),0,Math.round(K)),c.position.set((j?-38:Math.sin((O.minutes%1440-720)*Math.PI/720)*51)+c.target.position.x,39,28+c.target.position.z);let Jt=Xt.reduce((H,$)=>Math.hypot($.x-kt,$.z-K)<Math.hypot(H.x-kt,H.z-K)?$:H);if(h.position.set(Jt.x,3.1,Jt.z+Jt.face*1.86),h.intensity=(1-mt)*(sn(O,Jt).open?12:1),c.color.copy(v).lerp(y,mt).lerp(m,Dt*.65),c.intensity=1.58+mt*1.16,l.intensity=1.23+.58*mt,g.color.setScalar(.48+mt*.28),f.materials.pool[1].opacity=.94-.87*mt,f.materials.halo[1].opacity=1-.83*mt,f.materials.warm[1].color.setScalar(wt==="dark"?.13:1-mt*.45),U.material.opacity=wt==="snow"?.98:.72-mt*.37,U.material.size=wt==="snow"?.21:.136,j)e.up.set(0,1,0),e.position.set(-1.5,1.83,rt?8.54:5.85),e.lookAt(rt?1.03:.393,rt?.53:1.85,0);else{let H=Math.sin(Mt),$=Math.cos(Mt),ft=(Wt?10:O.drive?rt?13.5:10:rt?9.62:7.63)*Qt,Ct=(Wt?21:O.drive?5.9:$e(O)?6.2:3.84)*Qt;for(let P=.3;P<ft;P+=.25){let w=X=>Math.abs(X-Math.round(X/40)*40);if(w(kt+P*H)>11.28&&w(K+P*$)>11.28){Ct+=Math.sqrt(ft*ft-P*P),ft=Math.max(.1,P-.3);break}}e.position.set(kt+H*ft,Ct,K+$*ft),e.up.set(-H,0,-$),e.lookAt(kt,Wt?.3:Math.min(2.23,Qt*2.22)*(rt?.937:1),K)}for(let H of A)H.block.show(Math.hypot(kt-H.x,K-H.z)<(o?71:93));for(let H of _)for(let $=0;$<9;$++){let ft=(ot*.991+$)%9,Ct=3+ft*.722;b("mist",H.x+ft*.763,H.h+ft,H.z,Ct*1.87,Ct,1,10589351,j?-.48:Mt)}let $t=j?{x:3.15,z:-1.272,angle:-1.112}:O.car;if(!j){for(let ft of Xt){if(Math.hypot(kt-ft.x,K-ft.z)>32||sn(O,ft).open)continue;let Ct=ft.face>0?0:Math.PI,P=ft.z+ft.face*.51;b("box",ft.x,1.36,P,1.96,2.73,.09,4740194);for(let w=0;w<12;w++)b("box",ft.x,.15+w*.218,P,1.97,.023,.115,1975348);f.sign(b,"\u4F11 \u606F",ft.x,1.58,P+ft.face*.075,1.27,.57,"#793426","#fff3c4",Ct)}let H=Et[Xe(O)[0]],$=.5+.5*Math.sin(ot*3);if(b("pool",H.x,.045,H.z,4+$,4+$,1,3537359,0,0,-Math.PI/2),wt==="steam")for(let ft=0;ft<10;ft++){let Ct=(ot*.7+ft*.1)%1;b("mist",Et[13].x+Ct,.25+Ct*3,Et[13].z,.6+2*Ct,.6+2*Ct,1,16579839,Mt)}}for(let H of O.people){if(H.hidden)continue;let $=Math.hypot(H.x-kt,H.z-K);if(!($>33||j&&$<6)&&(kn(b,H.x,H.z,H.angle,3+H.id%3,H.step*2.69,ot,$<15,H.moving?1:0,H.hurtUntil>O.minutes,H.id+1),H.hurtUntil>O.minutes))for(let ft of[0,1])b("glow",H.x,2.35+.07*Math.sin(ot*3),H.z,.13+.35*ft,.48-.35*ft,.07,16737862,Mt)}for(let[H,$]of O.traffic.entries()){let ft=Math.hypot($.x-kt,$.z-K);ft>43||j&&ft<10||Zr(b,f.sign,$.x,$.z,$.angle,[9776929,2180167,4801620,16574655][H%4],!1,$.braking,$.crashed>O.time?45:100)}if(!j&&O.patrol){let H=O.patrol,$=H.path[0]||O,ft=Math.atan2($.x-H.x,$.z-H.z),Ct=Math.sin(9*ot)>0?3770879:16656153;H.cruiser?zu(b,f.sign,H,ot):kn(b,H.x,H.z,ft,0,ot*9,ot,!0,H.path.length?1:0),b("pool",H.x,.04,H.z,5.4,5.4,1,Ct,0,0,-Math.PI/2),b("halo",H.x,1.57,H.z,2,2,1,Ct,Mt)}let N=j?re:O.role,st=j?-.388:O.angle;if(j||O.drive||Math.abs(O.walk-E)>2.03)F=[],D=0;else if(E!==O.walk){if(D=1,Math.floor(O.walk/1.2)!==Math.floor(E/1.2)){let H=Math.floor(O.walk/1.2)%2?.131:-.131;F.push({x:kt+H*Math.cos(st),z:K-H*Math.sin(st),heading:st,time:ot})}}else D*=.63;let nt=O.walk*2.62;if(!O.drive||j){F=F.filter(H=>ot-H.time<5).slice(-15);for(let H of F){let $=1-(ot-H.time)/5;b("shade",H.x,.019,H.z,.307*$,.53*$,1,3159364,H.heading,0,-Math.PI/2)}if(kn(b,kt,K,st,N,nt,ot,!0,D,!j&&O.hp<70),ot>0)for(let H=0;H<3;H++){let $=(ot*.61-H*.068+1)%1;if($>.69)continue;let ft=Math.sin($*4.54)*.373;b("mist",kt+Math.sin(st)*(.348+$),1.496+$*.69,K+Math.cos(st)*(.348+$),ft*1.6,ft,1,16777215,j?-.284:Mt)}}E=O.walk;let et=(j?re:O.role)===0,tt=!j&&et&&(Re(O)?O.duty.signal:O.duty?.phase==="act");$p(O,b,f.sign,ot,j,mt),j||Kp(O,b,f.sign,ot);let dt=tt?$t:!j&&O.patrol?.cruiser?O.patrol:null;if(u.intensity=dt?24:0,dt&&(u.position.set(dt.x,2.06,dt.z),u.color.setHex(Math.sin(7*ot)>0?16722201:2256127)),et?zu(b,f.sign,$t,ot,tt,j?100:O.condition,!j&&O.drive&&!!O.contact):Zr(b,f.sign,$t.x,$t.z,$t.angle??0,16758297,!0,!j&&O.drive&&!!O.contact,j?100:O.condition),!j&&O.condition<70)for(let H=0;H<8;H++){let $=(ot*.72+H*.125)%1,ft=.3+$*1.6;b("mist",$t.x+Math.sin($t.angle)*1.69+$*.86,1+$*2,$t.z+Math.cos($t.angle)*1.69,ft,ft,1,O.condition<40?3223094:11251634,Mt)}if(!j&&O.drive&&ot-O.hit>=0&&ot-O.hit<.48){let H=ot-O.hit;for(let $=0;$<17;$++){let ft=$t.angle+$*2.39;b("glow",$t.x+Math.sin($t.angle)*2.15+Math.cos(ft)*H*4,.49+H*(1+$%6)-H*H*9,$t.z+Math.cos($t.angle)*2.15+Math.sin(ft)*H*4,.05,.13,.04,$%2?16762722:16740905,0,ft)}}R();for(let H=0;H<T.length;H+=3)T[H]=kt+(I[H]*42+ot*.479)%42-21+Math.sin(ot+H)*.21,T[H+1]=19-(I[H+1]*19+ot*1.57)%19,T[H+2]=K+I[H+2]*42-21;S.attributes.position.needsUpdate=!0,a.position.copy(e.position),i.render(t,e)}function Z(O,j=1.7){let ot=new B(O.x,j,O.z).project(e);return[(ot.x+1)*innerWidth/2,(1-ot.y)*innerHeight/2,ot.z]}return{draw:z,project:Z,software:o,resize(){e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight)}}}var Wu=["\u6C11\u8B66","\u51FA\u79DF\u8F66\u53F8\u673A","\u673A\u4FEE\u5DE5"],Oc=[[[0,"\u96EA\u5730\u91CC\u7684\u5931\u7269","\u6587\u5316\u5BAB\u6563\u573A\uFF0C\u653E\u6620\u5458\u8001\u5468\u8BF4\u88C5\u7740\u5168\u73ED\u5DE5\u94B1\u7684\u84DD\u5E03\u5305\u6CA1\u4E86\u3002\u53F0\u9636\u4E0A\u53EA\u6709\u4E00\u9053\u62D6\u75D5\uFF0C\u901A\u5411\u5F55\u50CF\u5385\u3002","\u767B\u8BB0\u62A5\u6848"],[1,"\u501F\u6765\u7684\u63A8\u8F66","\u8001\u677F\u9012\u6765\u4E00\u672C\u78C1\u5E26\u79DF\u501F\u7C3F\u3002\u516B\u70B9\u5341\u5206\uFF0C\u7A7F\u68C9\u5927\u8863\u7684\u9001\u8D27\u5458\u501F\u8D70\u4E86\u72EC\u8F6E\u8F66\uFF0C\u8BF4\u662F\u8981\u7ED9\u98DF\u6742\u5E97\u9001\u6C7D\u6C34\u3002","\u8BB0\u4E0B\u53E3\u4F9B"],[2,"\u6C7D\u6C34\u7BB1\u5E95","\u6728\u7BB1\u5361\u7740\u4E00\u5757\u84DD\u5E03\uFF0C\u8F66\u628A\u4E0A\u7CFB\u7740\u987A\u53D1\u4FEE\u7406\u90E8\u7684\u724C\u5B50\u3002\u5E97\u4E3B\u8BF4\u9001\u8D27\u5458\u4E00\u8DEF\u90FD\u5728\u627E\u5931\u4E3B\u3002","\u5C01\u5B58\u7269\u8BC1"],[3,"\u84DD\u5E03\u5305\u7684\u53BB\u5411","\u4FEE\u8F66\u5E08\u5085\u6253\u5F00\u5BC4\u5B58\u67DC\u3002\u5305\u91CC\u7684\u94B1\u4E00\u5206\u6CA1\u5C11\uFF0C\u5E03\u89D2\u7834\u53E3\u4E0E\u7BB1\u5E95\u7684\u788E\u5E03\u543B\u5408\u3002\u6709\u4EBA\u62A5\u8FC7\u5931\u7269\u5417\uFF1F","\u6838\u5BF9\u767B\u8BB0"],[4,"\u5199\u4E0B\u7ED3\u6848\u610F\u89C1","\u503C\u73ED\u7C3F\u4E0A\u516B\u70B9\u5341\u4E94\u5206\u6709\u9001\u8D27\u5458\u7684\u62A5\u5931\u7535\u8BDD\u3002\u7ED3\u5408\u73B0\u5728\u7684\u8BC1\u636E\uFF0C\u5E94\u8BE5\u5982\u4F55\u5904\u7406\uFF1F","\u6838\u5B9E\u8EAB\u4EFD\uFF0C\u5F52\u8FD8\u5931\u7269","\u4EE5\u76D7\u7A83\u7F6A\u62D8\u7559\u9001\u8D27\u5458"]],[[5,"\u672B\u73ED\u8F66\u4EE5\u540E","\u5357\u8FB9\u6765\u7684\u65C5\u5BA2\u63D0\u7740\u4E00\u515C\u51BB\u68A8\uFF0C\u60F3\u53BB\u804C\u5DE5\u533B\u9662\u966A\u62A4\u3002\u8DEF\u6ED1\uFF0C\u5E08\u5085\u6162\u70B9\u5F00\u3002","\u8BA9\u4E58\u5BA2\u4E0A\u8F66"],[6,"\u4E00\u7897\u70ED\u6C64","\u5230\u533B\u9662\u4E86\u3002\u62A4\u58EB\u8BF4\u591C\u73ED\u7684\u540C\u4E8B\u90FD\u6CA1\u987E\u4E0A\u5403\u996D\uFF0C\u80FD\u518D\u8DD1\u4E00\u8D9F\u5417\uFF1F","\u63A5\u4E0B\u591C\u73ED\u8BA2\u5355"],[8,"\u97ED\u83DC\u9E21\u86CB\u9985","\u8001\u738B\u628A\u996D\u76D2\u645E\u6210\u4E00\u645E\uFF0C\u7528\u68C9\u88AB\u4ED4\u7EC6\u88F9\u597D\u3002","\u88C5\u8F66\u9001\u5F80\u533B\u9662"],[6,"\u96EA\u591C\u7684\u706F","\u767D\u5927\u8902\u4EEC\u7AD9\u5728\u96EA\u91CC\u7B49\u4F60\u3002\u6709\u4EBA\u638F\u51FA\u4E24\u5F20\u5341\u5757\u94B1\uFF0C\u585E\u8FDB\u4E86\u526F\u9A7E\u9A76\u7684\u624B\u5957\u7BB1\u3002","\u4EA4\u4ED8\u70ED\u996D"]],[[7,"\u8F66\u95F4\u505C\u7535","\u8001\u5E08\u5085\u62CD\u4E86\u62CD\u4E00\u53F0\u8001\u7535\u673A\u3002\u5BB6\u5C5E\u9662\u9505\u7089\u7684\u6C34\u6CF5\u505C\u4E86\uFF0C\u53BB\u987A\u53D1\u9886\u4E00\u5957\u8F74\u627F\u3002","\u63A5\u4E0B\u68C0\u4FEE\u5355"],[3,"\u65E7\u4EF6\u6362\u65B0","\u5E08\u5085\u4ECE\u6CB9\u7EB8\u91CC\u627E\u51FA\u8F74\u627F\uFF0C\u53C8\u501F\u4F60\u4E00\u628A\u6273\u624B\u3002","\u9886\u8D70\u5DE5\u5177"],[11,"\u6696\u6C14\u56DE\u6765\u4E86","\u5730\u4E0B\u5BA4\u7684\u706F\u4EAE\u4E86\uFF0C\u94C1\u7BA1\u91CC\u53C8\u6709\u4E86\u6C34\u58F0\u3002\u5FEB\u56DE\u5382\u62A5\u5E73\u5B89\u3002","\u88C5\u597D\u6C34\u6CF5"],[7,"\u4EA4\u73ED","\u591C\u73ED\u5E08\u5085\u5F80\u4F60\u624B\u91CC\u585E\u4E86\u676F\u70ED\u8336\u3002\u518D\u8FC7\u4E94\u5206\u949F\uFF0C\u4EA4\u73ED\u7684\u6C7D\u7B1B\u5C31\u54CD\u4E86\u3002","\u7B7E\u5B57\u4EA4\u73ED"]]],ni=[[10,12,"\u6700\u540E\u4E00\u6346\u665A\u62A5","\u7ED9\u516C\u4EA4\u603B\u7AD9\u634E\u4E00\u6346\u665A\u62A5\u3002","\u62A5\u7EB8\u5206\u5230\u4E86\u672B\u73ED\u8F66\u53F8\u673A\u624B\u91CC\u3002"],[9,4,"\u7535\u8BDD\u4EAD\u91CC\u7684\u94B1\u5305","\u628A\u9057\u5931\u7684\u94B1\u5305\u9001\u5230\u6D3E\u51FA\u6240\u3002","\u5931\u4E3B\u8D76\u4E86\u56DE\u6765\uFF0C\u8FDE\u58F0\u9053\u8C22\u3002"],[13,8,"\u6FA1\u5802\u5B50\u7684\u996D\u7968","\u66FF\u9000\u4F11\u5DE5\u4EBA\u634E\u56DE\u4E00\u53E0\u996D\u7968\u3002","\u8001\u738B\u7ED9\u5DE5\u53CB\u4EEC\u7559\u4E86\u70ED\u83DC\u3002"]],me=(n,t)=>Math.hypot(n.x-t.x,n.z-t.z),hs=(n,t,e)=>Math.max(t,Math.min(e,n));function Xu(n){let t={role:n,x:0,z:0,angle:0,cash:18,rep:0,heat:0,step:0,time:0,walk:0,drive:n===1,car:n===1?{x:0,z:0,angle:0}:{x:3.46,z:-1.23,angle:-.94},used:[],jobs:[],job:null,patrol:null,crime:0};return ph(t),th(t),hh(t),lh(t),t}var an=n=>Oc[n.role][n.step],us=n=>n.job!==null?ni[n.job][1]:an(n)?.[0]??ni.find((t,e)=>!n.jobs.includes(e))?.[0];function to(n){return n.inside?Xt[n.inside.key].id:Et.findIndex(e=>me(n,e)<5.4)}function ga(n,t,e=!1){let i=r=>Math.abs(r-Math.round(r/40)*40),s=e?8.48:11.5;return Math.abs(n)<77&&Math.abs(t)<77&&(i(n)<s||i(t)<s)}function i0(n){let t=n.x-Math.round(n.x/40)*40,e=n.z-Math.round(n.z/40)*40,{x:i,z:s}=n;return Math.abs(t)<Math.abs(e)?{x:i-t+hs(t,-8,8),z:s}:{x:i,z:s-e+hs(e,-8,8)}}function qu(n){if(n.inside)return!1;if(n.runup=0,!n.drive)return me(n,n.car)>4?!1:(Object.assign(n,{x:n.car.x,z:n.car.z,angle:n.car.angle??0,drive:!0}),!0);let t=[];for(let i of[-1,1])for(let s of[0,.92,-.92]){let r=n.x+Math.cos(n.angle)*i*1.76+Math.sin(n.angle)*s,o=n.z-Math.sin(n.angle)*i*1.76+Math.cos(n.angle)*s;if(ga(r,o)&&!Fn(n,Ge({x:r,z:o}))){let a=Math.min(...Xt.map(c=>me(c,{x:r,z:o})))+Math.abs(s)*.31;t.push({x:r,z:o,distance:a})}}let e=t.sort((i,s)=>i.distance-s.distance)[0];return e?(Object.assign(n,{x:e.x,z:e.z,drive:!1}),!0):!1}function Qr(n,t,e,i,s=!1){if(n.inside)return;let r;for(;i>1e-8;){let o=Math.min(i,.025);if(r=Dv(n,t,e,o,s),r)return r;i-=o}}function Bc(n,t){if(!(n.patrol||n.inside))return n.minutes+=(t*60-n.minutes%1440+1440)%1440||1440,!n.bulletin.taken&&n.minutes>=n.bulletin.until&&vs(n),n.meeting=null,n.nextMeeting=n.minutes+10,n.contact="",Ef(n),n.runup=0,"\u8857\u949F\u6307\u5411 "+oi(n)}function r0(n){if(!n.patrol)return;let t=xo(n,!0);return xa(n),t}function Dv(n,t,e,i,s){n.time+=i,n.minutes+=i*2,!n.bulletin.taken&&n.minutes>=n.bulletin.until&&vs(n),If(n,i,!s&&(t!==0||e!==0)),Tf(n,i,Js),Nf(n);let r=Math.hypot(t,e);if(n.contact="",(r<=.01||s)&&(n.runup=0),r>.01){let o=n.x,a=n.z,c=i*(n.drive?n.condition===0?4:n.condition<40?9:n.condition<70?13:16:n.hp<40?4:n.hp<70?6:7.6),l=Math.atan2(t,e),u=(g,x)=>{if(!ga(g,x,n.drive))return n.contact="\u8857\u9053\u8FB9\u754C",!1;let p=n.drive?Oe({x:g,z:x},l):Ge({x:g,z:x}),m=Fn(n,p);return m?(n.contact=m,!1):(n.x=g,n.z=x,n.angle=l,!0)},h=o+t*c/r,f=a+e*c/r;!u(h,f)&&t&&e&&!u(h,a)&&u(o,f),n.drive||(n.angle=l);let d=Math.hypot(n.x-o,n.z-a);if(n.walk+=d,!d&&n.contact&&!s){let g=Df(n,n.drive?Oe({x:h,z:f},l):Ge({x:h,z:f}));if(n.runup=0,g)return n.drive||xa(n),g}n.runup=s?0:(n.runup||0)+d}if(n.drive&&Object.assign(n.car,{x:n.x,z:n.z,angle:n.angle}),n.patrol){let o=Lf(n,i,ga);if(o)return xa(n),o}}var Gu=Et.map((n,t)=>Xt.find(e=>e.id===t));function zc(n,t){if(t<0||!Gu[t]||n.heat)return[];let e=[],i=an(n),s=ni.findIndex(o=>o[0]===t);n.bulletin.taken&&Xe(n)[0]===t&&(e.push(["\u7535\u53F0 \xB7 "+Xe(n)[2],"report"]),n.bulletin.step===1&&yn(n).fork&&e.push([yn(n).fork[0],"alternate"])),i&&i[0]===t&&(e.push([i[3],"solve"]),i[4]&&e.push([i[4],"wrong"])),n.job!==null&&ni[n.job][1]===t&&e.push(["\u4EA4\u4ED8 \xB7 "+ni[n.job][2],"deliver"]);let r=sn(n,Gu[t]);return r.open?(t===3&&n.condition<100&&me(n.car,Et[t])<7&&e.push([ao(n)?"\u957F\u660E\u706F \xB7 \u514D\u8D39\u68C0\u4FEE":n.role===2?"\u81EA\u5DF1\u4FEE\u8F66 \xB7 \u514D\u8D39":"\u94A3\u91D1\u68C0\u4FEE \xB7 12 \u5143\uFF0C\u53EF\u51CF\u514D","repair"]),t===6&&(n.hp<100||!n.kits)&&e.push(["\u6CBB\u7597\u5E76\u8865\u5145\u7EF7\u5E26 \xB7 6 \u5143\uFF0C\u53EF\u51CF\u514D","heal"]),t===8&&n.hp<100&&(sr(n)||n.cash>=3)&&e.push([sr(n)?"\u591C\u73ED\u7559\u996D \xB7 \u514D\u8D39\uFF0C\u5065\u5EB7 +25":"\u5403\u7897\u70ED\u997A\u5B50 \xB7 3 \u5143\uFF0C\u5065\u5EB7 +25","eat"]),s>=0&&!n.jobs.includes(s)&&n.job===null&&e.push([ni[s][3],"accept"]),!n.inside&&!n.used.includes(t)&&e.push(["\u5E2E\u5FD9\u626B\u96EA \xB7 +3 \u5143","help"],["\u987A\u8D70\u96F6\u94B1 \xB7 +15 \u5143 / \u89E6\u53D1\u8FFD\u6355","steal"]),e):(n.inside||e.push(["\u7B49\u5230 "+r.start+" \u65F6\u5F00\u95E8","wait"]),e)}function Yu(n,t,e){if(to(n)!==t||!zc(n,t).some(i=>i[1]===e))return"\u8BF7\u5728\u5730\u70B9\u65C1\u9009\u62E9\u53EF\u7528\u884C\u52A8";if(e==="report"||e==="alternate")return zf(n,t,e==="alternate");if(e==="wait")return Bc(n,sn(n,Gu[t]).start);if(e==="repair"){let i=ao(n)||n.role===2?0:Math.min(n.cash,12);return n.cash-=i,n.condition=100,"\u8F66\u4FEE\u597D\u4E86\uFF0C\u5B9E\u4ED8 "+i+" \u5143\u3002"}if(e==="heal"){let i=Math.min(n.cash,6);return n.cash-=i,n.kits=Math.max(1,n.kits),n.hp=100,"\u5065\u5EB7\u6062\u590D\uFF0C\u8865\u597D\u7EF7\u5E26\u3002\u5B9E\u4ED8 "+i+" \u5143\u3002"}if(e==="eat")return n.hp=Math.min(100,n.hp+25),sr(n)||(n.cash-=3),"\u5403\u597D\u4E86\uFF0C\u8EAB\u5B50\u6696\u548C\u4E86\u3002";if(e==="wrong")return n.rep--,"\u8BC1\u636E\u4E0D\u8DB3\u3002\u7BB1\u5E95\u7684\u788E\u5E03\u548C\u62A5\u5931\u65F6\u95F4\u90FD\u652F\u6301\u610F\u5916\uFF0C\u91CD\u65B0\u6838\u5BF9\u6848\u5377\u3002";if(e==="solve")return n.role===1&&!n.drive&&!(n.inside&&me(n.car,Et[t])<6)?"\u5148\u56DE\u5230\u9EC4\u8272\u51FA\u79DF\u8F66\u65C1\u4E0A\u8F66\u3002":n.heat?"\u5148\u5904\u7406\u8FFD\u6355\uFF0C\u518D\u7EE7\u7EED\u4EFB\u52A1\u3002":(n.step++,n.rep+=2,an(n)?"\u4E0B\u4E00\u7AD9 \xB7 "+Et[an(n)[0]].name:(n.cash+=n.role===1?30:24,["\u5931\u7269\u5DF2\u5F52\u8FD8\uFF0C\u9001\u8D27\u5458\u6D17\u6E05\u5ACC\u7591\u3002\u6848\u4EF6\u529E\u7ED3\u3002","\u591C\u73ED\u8DD1\u5B8C\u4E86\u3002\u8F66\u91CC\u8FD8\u7559\u7740\u997A\u5B50\u9999\u3002","\u6696\u6C14\u6062\u590D\uFF0C\u5BB6\u5C5E\u9662\u4EAE\u8D77\u4E86\u4E00\u76CF\u76CF\u706F\u3002"][n.role]));if(e==="accept")return n.job=ni.findIndex(i=>i[0]===t),"\u8BF7\u53BB"+Et[us(n)].name;if(e==="deliver"){let i=ni[n.job][4];return n.cash+=9,n.rep+=3,n.jobs.push(n.job),n.job=null,i}return n.used.push(t),e==="steal"?(n.cash+=15,n.rep-=5,ur(n,1,"\u987A\u8D70\u96F6\u94B1"),"\u6709\u4EBA\u62A5\u4E86\u8B66\uFF0C\u5DE1\u8B66\u6B63\u5728\u8FFD\u4F60\uFF01"):(n.cash+=3,n.rep+=1,"\u95E8\u53E3\u7684\u96EA\u626B\u5E72\u51C0\u4E86\uFF0C\u8857\u574A\u8BB0\u4E0B\u4E86\u4F60\u7684\u4EBA\u60C5\u3002")}var cs=155,s0=(n,t)=>(n+77)*cs+t+77,Hu=n=>({x:Math.floor(n/cs)-77,z:n%cs-77}),Uv=[new Int8Array(cs**2),new Int8Array(cs**2)];function Js(n,t,e=!1){let i=!!n.drive,s=Uv[+i],r=s0(hs(Math.round(n.x),-76,76),hs(Math.round(n.z),-76,76)),o=new Int32Array(cs**2).fill(-1),a=[r];if(o[r]=r,e)for(let d of[...n.people,...n.traffic]){if(d.hidden)continue;let g=(d.r||2.55)+(i?2.58:.68);for(let x=Math.max(-76,Math.ceil(d.x-g));x<=Math.min(76,d.x+g);x++)for(let p=Math.max(-76,Math.ceil(d.z-g));p<=Math.min(76,d.z+g);p++){let m=s0(x,p);m!==r&&Ce(Ge({x,z:p},i?2.58:.68),d)&&(o[m]=-2)}}let c=!i&&n.car?Oe(n.car):null,l=r,u=me(Hu(r),t);for(let d=0;d<a.length;d++){let g=a[d];if(u<=(i?1:0))break;for(let x of[1,-1,cs,-cs]){let p=g+x;if(o[p]!==-1)continue;let m=Hu(p),v=Ge(m,i?2.58:.68);if(s[p]||(s[p]=ga(m.x,m.z,i)&&!ah(v)?1:-1),s[p]<0||c&&me(m,c)<4&&Ce(Ge(m,.692),c))continue;o[p]=g,a.push(p);let y=me(m,t);y<u&&(l=p,u=y)}}let h=[],f=0;for(let d=l;d!==r;d=o[d])d-o[d]!==f&&h.unshift(Hu(d)),f=d-o[d];return h}function Zu(n,t,e,i){for(;t.length&&me(t[0],n)<.39;)t.shift();let s=t[0],r=n.walk;if(t.backUp>0){t.backUp-=i;let c=Qr(n,t.rx,t.rz,i,!0);if(t.backUp<=0){let l=Js(n,e,!0);t.splice(0,t.length,...l.length&&me(l.at(-1),e)<3.65?l:Js(n,e))}return c}let o=Qr(n,s?s.x-n.x:0,s?s.z-n.z:0,i,!0);if(!s||o)return o;n.walk-r>.05&&t.wait===0&&(t.attempts=0);let a=t.wait||0;if(t.wait=n.drive?n.walk-r<.001?a+i:0:Math.max(0,a+(n.walk-r<i*2.8?i:-i)),t.wait>.38){let c=Js(n,e,!0);if(t.wait=0,t.attempts=(t.attempts||0)+1,c.length&&me(c.at(-1),e)<3.65&&t.splice(0,t.length,...c),n.drive&&t.attempts%3===2&&(t.rx=-Math.sin(n.angle),t.rz=-Math.cos(n.angle),t.backUp=.34),t.attempts>12)return t.length=0,"\u524D\u9762\u5835\u4F4F\u4E86\uFF0C\u632A\u5F00\u4E00\u70B9\u518D\u8BD5\u3002"}}function xa(n){function t(e,i,s){let r=(o,a)=>{let c=i?Oe({x:o,z:a},e.angle??0):Ge({x:o,z:a});return ga(o,a,i)&&!Fn(n,c,s)};if(!r(e.x,e.z))for(let o=.5;o<16;o+=.5)for(let a=0;a<24;a++){let c=e.x+o*Math.cos(a*Math.PI/12),l=e.z+o*Math.sin(a*Math.PI/12);if(r(c,l)){e.x=c,e.z=l;return}}}n.people||(Object.assign(n.car,i0(n.car)),n.drive&&Object.assign(n,i0(n))),ph(n),th(n),hh(n),lh(n),n.drive?(t(n,!0,n.car),Object.assign(n.car,{x:n.x,z:n.z,angle:n.angle})):(t(n.car,!0,n.car),t(n,!1)),n.contact=""}function o0(n,t){let e=n.duty,i=e?.fugitive;return!n.drive||!i||e.phase!=="chase"?Qr(n,0,0,t):me(n,i)<6.4?Qr(n,0,0,t,!0):((n.time>=e.nextRoute||!e.route?.length)&&(e.nextRoute=n.time+.55,e.route=Js(n,{x:Math.round(i.x),z:Math.round(i.z)},!0),e.route.length||(e.route=[{x:i.x,z:i.z}])),Zu(n,e.route,i,t))}var yt=n=>document.querySelector(n),c0="songbei.1996.v1",ii=yt("#hud"),V=ii.getContext("2d"),ln=yt("dialog"),ke,$s=[],Ju=[];try{ke=n0(yt("#street"))}catch(n){console.warn("3D \u4E0D\u53EF\u7528\uFF0C\u542F\u7528\u8857\u533A\u5730\u56FE",n.message)}var Ve=[],Ft=null,se=-1,M=Xu(0),ce=!ke,Je=!0,Hc={},fs=new Set,eo=[0,0],a0,l0=0;try{Hc=JSON.parse(localStorage.getItem(c0))||{}}catch{}function Pe(){if(!(se<0)){Hc[se]=M;try{localStorage.setItem(c0,JSON.stringify(Hc))}catch{}}}function h0(){ke?.resize(),ii.width=innerWidth*2,ii.height=innerHeight*2,ii.style.width=innerWidth+"px",ii.style.height=innerHeight+"px",V.setTransform(2,0,0,2,0,0),$s=[],Je=!0}window.onresize=h0;h0();var Yt=n=>{clearTimeout(a0),yt("output").textContent=n,a0=setTimeout(()=>yt("output").textContent="",3600)};function Yc(){ce=!ce||!ke,document.body.classList.toggle("flat",ce),yt("#street").hidden=ce,Zc(),Je=!0}ke||Yc();yt("#view").onclick=Yc;var u0=0,ki=-.56,vi=!1,Rn=null,Vi=1,_i=null,$u=!1;function f0(){ce||!ke||M.inside||(vi=!vi,yt("#camera").textContent=vi?"\u8857\u666F":"\u4FEF\u89C6",Je=!0)}yt("#camera").onclick=f0;ii.onpointerdown=n=>{ce||M.inside||se<0||Rn||(ii.setPointerCapture(n.pointerId),Rn={x:n.clientX,y:n.clientY,id:n.pointerId,yaw:ki,zoom:Vi})};ii.onpointermove=n=>{Rn?.id!==n.pointerId||ce||(_i=null,ki=Rn.yaw+(Rn.x-n.clientX)*5/innerWidth,Vi=hs(Rn.zoom+(n.clientY-Rn.y)*1.6/innerHeight,.63,1.57),Je=!0)};ii.onlostpointercapture=()=>{Rn=null};ii.onwheel=n=>{ce||se<0||M.inside||($u=!1,Vi=hs(Vi+n.deltaY*.001,.63,1.57),Je=!0)};function d0(n,t=!1){Pe(),Ve=[],Ft=null,ki=innerWidth<innerHeight?-.814:-.56,_i=null,Vi=1,se=n,Xc=[],M=!t&&Hc[n]||Xu(n),xa(M),Zc(),qc=-10,yt("main").hidden=!1,yt("section").hidden=!0,fs.clear(),Je=!0,Yt(M.inside?"\u8D70\u8FD1\u5C4B\u4E3B\u6216\u67E5\u770B\u91D1\u8272\u6807\u8BB0":n===0?"\u70B9\u300C\u8B66\u60C5\u300D\u51FA\u8B66 \xB7 P \u952E\u6253\u5F00\u503C\u73ED\u7C3F":"\u70B9\u300C\u591C\u8BDD\u300D\u6216\u6309 B\uFF0C\u7FFB\u5F00\u6700\u540E\u4E00\u76D8\u78C1\u5E26"),Pe()}for(let n of document.querySelectorAll("[data-role]"))n.onfocus=n.onpointerenter=()=>{u0=+n.dataset.role,Je=!0},n.onclick=()=>d0(+n.dataset.role);yt("#menu").onclick=()=>{Pe(),se=-1,document.body.classList.remove("indoors"),yt("main").hidden=!0,yt("section").hidden=!1,yt("b").textContent="",Je=!0};function Le(n,t,e){ln.className="",ln.querySelectorAll("fieldset,canvas,.replay").forEach(s=>s.remove()),fs.clear(),Kc(),yt("#close").textContent=M.inside?"\u56DE\u5230\u5C4B\u91CC":"\u8FD4\u56DE\u8857\u5934",yt("dialog h2").textContent=n,yt("dialog p").textContent=t;let i=yt("dialog div");i.replaceChildren();for(let[s,r]of e){let o=document.createElement("button");o.textContent=s,o.onclick=()=>{ln.close(),r(),Pe(),Je=!0},i.appendChild(o)}ln.showModal(),ln.scrollTop=0}yt("#close").onclick=()=>ln.close();function mn(){Ve=[],Ft=null,_i=null,fs.clear(),Kc()}function Zc(){document.body.classList.toggle("indoors",se>=0&&!!M.inside),yt("#view").textContent=ke?ce?M.inside?"3D \u623F\u95F4":"3D \u8857\u666F":M.inside?"2D \u5E73\u9762":"2D \u5730\u56FE":"2D",Je=!0}var Cn=()=>M.delivery==null?null:uo({id:M.delivery});function p0(){if(!un(M))return Yt("\u56DE\u5230\u5E73\u9759\u7684\u8857\u5934\u518D\u62CD\u7167\u3002");if(!ke)return Yt("\u62CD\u7167\u9700\u8981\u652F\u6301 WebGL 2 \u7684 3D \u8857\u666F\u3002");ce&&(Yc(),Ku()),_f(M,yt("#street"),{popup:Le,dialog:ln,stop:mn,persist:Pe})}function io(){return vf(M,{popup:Le,stop:mn,navigate:In,dialog:ln,persist:Pe,shoot:ke?p0:null})}function Ks(){return un(M)?M.night?.focus:null}function Jc(){if(!un(M))return Yt(M.inside?"\u51FA\u95E8\u540E\u518D\u53BB\u542C\u8857\u574A\u7684\u6545\u4E8B\u3002":"\u8BF7\u5148\u5904\u7406\u773C\u524D\u7684\u8B66\u60C5\u3002");io().open()}yt("#night").onclick=Jc;var $c=()=>Ks()?Et[_n(M,Ks())]:M.bulletin.taken?Et[Xe(M)[0]]:Cn()?.approach??Et[us(M)],Nv=Et.map((n,t)=>Xt.find(e=>e.id===t));function Fv(n){let t=sn(M,n);mn(),Le(n.name+" \xB7 \u5DF2\u6253\u70CA",t.text+"\u3002\u53EF\u5728\u95E8\u53E3\u7B49\u5F00\u95E8\uFF0C\u5DF2\u63A5\u7684\u4EFB\u52A1\u4F1A\u4FDD\u7559\u3002",[["\u7B49\u5230 "+t.start+" \u65F6\u8FDB\u5C4B",()=>{Bc(M,t.start),Gc()}]])}function tr(){if(Re(M)&&!M.heat)return js();if(mn(),M.patrol){Le("\u5DE1\u8B66\u901A\u62A5 \xB7 "+"\u2605".repeat(M.heat),M.patrol.reason+"\u3002\u62C9\u5F00\u8DDD\u79BB\u6216\u7ED5\u8FC7\u697C\u89D2\u8EB2\u5F00\u89C6\u7EBF\uFF0C\u7B49\u641C\u5BFB\u7ED3\u675F\u3002\u8FFD\u6355\u671F\u95F4\u65E0\u6CD5\u8FDB\u5C4B\u6216\u81EA\u52A8\u5E26\u8DEF\u3002",[["\u4E3B\u52A8\u63A5\u53D7\u5904\u7406 \xB7 \u7F5A\u6B3E\u81F3\u591A "+fh(M)+" \u5143",()=>Yt(r0(M))]]);return}let n=yn(M),t=M.bulletin,e=[];if(!M.inside){if(M.meeting){let s=Hi(M);e.push(["\u8857\u5934 \xB7 "+_s[M.meeting.id][0]+" \xB7 \u627E"+Hn(s),()=>In({...s,name:Hn(s),frontX:s.x,person:!0})])}e.push([t.taken?"\u5E26\u8DEF \xB7 "+Et[Xe(M)[0]].name:"\u63A5\u4E0B\u6C42\u52A9\u5E76\u5E26\u8DEF",()=>{t.taken=!0,In($c())}]),e.push([t.taken?"\u4EA4\u56DE\u503C\u73ED\u5BA4\uFF0C\u6362\u6761\u6D88\u606F":"\u6536\u542C\u4E0B\u4E00\u6761",()=>{vs(M),tr()}])}M.hp<100&&M.kits&&e.push(["\u7528\u7EF7\u5E26 \xB7 \u5065\u5EB7 +35\uFF08\u5269 "+M.kits+"\uFF09",()=>{M.kits--,M.hp=Math.min(100,M.hp+35),Yt("\u5305\u624E\u597D\u4E86 \xB7 \u5065\u5EB7 "+M.hp)}]),M.inside||((M.hp<100||!M.kits)&&e.push(["\u53BB\u804C\u5DE5\u533B\u9662 \xB7 \u6CBB\u7597\u8865\u7ED9",()=>Qs(6)]),M.drive||e.push(["\u627E"+va(),()=>In({...M.car,name:va(),frontX:M.car.x})]),M.condition<100&&e.push(["\u53BB\u4FEE\u8F66\u94FA \xB7 \u9700\u628A\u8F66\u5F00\u5230\u95E8\u53E3",()=>Qs(3)]),e.push(["\u7B49\u5230\u5176\u4ED6\u65F6\u6BB5",()=>Le("\u677E\u5317\u8857\u949F \xB7 "+oi(M),"\u7B49\u5019\u4F1A\u6539\u53D8\u4EBA\u6D41\u548C\u5E97\u94FA\u8425\u4E1A\u72B6\u6001\u3002\u5DF2\u63A5\u7684\u4EFB\u52A1\u4F1A\u4FDD\u7559\u3002",[6,12,19,1].map((s,r)=>[["\u6E05\u6668 06:00 \xB7 \u8D76\u65E9\u5E02","\u4E2D\u5348 12:00 \xB7 \u5348\u4F11","\u508D\u665A 19:00 \xB7 \u770B\u591C\u573A","\u51CC\u6668 01:00 \xB7 \u591C\u73ED"][r],()=>{Yt(Bc(M,s)),Pe()}]))])),M.clippings.length&&e.push(["\u7FFB\u770B\u526A\u62A5 \xB7 "+M.completed.length+"/"+fr.length,()=>Le("\u677E\u5317\u665A\u62A5",M.clippings.join(`

`),[])]);let i="\u7B2C "+(Math.floor(M.minutes/1440)+1)+" \u5929\u3000"+oi(M)+" \xB7 "+ih(M)+"\u3000\u8857\u4E0A "+M.people.filter(s=>!s.hidden).length+" \u4EBA";Le("\u677E\u5317\u7535\u53F0 \xB7 "+n.title,i+`
\u5065\u5EB7 `+M.hp+"\u3000\u8F66\u51B5 "+M.condition+"\u3000\u7EF7\u5E26 "+M.kits+`

`+Bf(M)+(M.inside?`
\u51FA\u95E8\u540E\u53EF\u63A5\u542C\u548C\u5E26\u8DEF\u3002`:""),e)}yt("#radio").onclick=tr;function m0(n){let t=sn(M,Nv[n]),e=[t.text];return M.bulletin.taken&&Xe(M)[0]===n&&e.push("\u3010"+yn(M).title+"\u3011"+Xe(M)[1]),an(M)?.[0]===n&&e.push(an(M)[2]),t.open||e.push("\u4EC5\u9650\u5DF2\u7EA6\u597D\u7684\u4EFB\u52A1\u5728\u95E8\u53E3\u4EA4\u63A5\u3002"),n===3&&me(M.car,Et[n])>=7&&e.push("\u4FEE\u8F66\u8BF7\u5148\u628A\u8F66\u5F00\u5230\u95E8\u53E3\u3002"),e.join(`
`)}function Gc(){if(Re(M))return Yt("\u5ACC\u7591\u8F66\u8FD8\u5728\u9003\u79BB\uFF0C\u5148\u7ED3\u675F\u8FFD\u8E2A\u3002");if(M.drive)return Yt("\u8BF7\u5148\u9760\u8FB9\u505C\u8F66\u4E0B\u8F66\u3002");if(M.heat)return Yt("\u5148\u5904\u7406\u8FFD\u6355\uFF0C\u518D\u8FDB\u5C4B\u3002");let n=ms(M);if(n&&!sn(M,n).open)return Fv(n);if(!kf(M))return Yt("\u8D70\u8FD1\u95E8\u53E3\u518D\u8FDB\u5C4B\u3002");mn(),Zc(),Pe(),Yt("\u8D70\u8FD1\u5C4B\u4E3B\u4EA4\u8C08 \xB7 \u9760\u8FD1"+li[M.inside.key].focus.kind+"\u6536\u96C6\u5370\u8BB0")}function Ov(){Vf(M),mn(),Zc(),Pe(),Yt("\u56DE\u5230\u8857\u4E0A")}function Wc(){if($e(M)){let u=Gn(M).find(h=>h.slot>=3&&me(M,h)<3.2);if(u)return ro().visit(u.slot)}let n=fo(M);if(!n)return Yt("\u8D70\u8FD1\u8857\u574A\u518D\u6253\u62DB\u547C\u3002");mn(),n.angle=Math.atan2(M.x-n.x,M.z-n.z),M.angle=Math.atan2(n.x-M.x,n.z-M.z),Hi(M)!==n&&(n.rest=3),Je=!0;let t=uo(n),[e,i,s]=cr(n),r=[];if(n.hurtUntil>M.minutes)return Le(Hn(n)+" \xB7 \u626D\u4F24","\u4ED6\u6276\u7740\u819D\u76D6\uFF0C\u6B63\u5728\u7B49\u4EBA\u5E2E\u5FD9\u3002",[["\u6276\u5230\u8DEF\u65C1\u5E76\u547C\u53EB\u6025\u8BCA",()=>Yt(Uf(M,n))]]);if(M.heat)return tr();if(Hi(M)===n){let[u,h,f]=_s[M.meeting.id];return Le(u+" \xB7 "+Hn(n),h,f.map(([d],g)=>[d,()=>Yt(Ff(M,n,g))]))}let o=He(M);if(o.length){let u=o[n.id%o.length];r.push(["\u804A\u804A\u6700\u8FD1\u7684\u677E\u5317",()=>Le(Hn(n),u.ends[hn(M,u.id)][7],[["\u6253\u5F00\u591C\u8BDD",Jc]])])}let a=or(n,M);M.met.includes(n.id)||r.push(["\u6253\u4E2A\u62DB\u547C \xB7 \u4EBA\u7F18 +1",()=>Yt(oh(M,n,"greet"))]),!M.sent.includes(n.id)&&!Cn()&&r.push(["\u5E2E\u9001"+s+" \xB7 \u62A5\u916C 8 \u5143",()=>Yt(oh(M,n,"accept"))]);let c=Et[us(M)];c&&r.push(["\u95EE\u8DEF \xB7 "+c.name,()=>Qs(us(M))]);let l=M.sent.includes(n.id)?"\u4E0A\u56DE\u90A3\u8D9F\uFF0C\u591A\u4E8F\u4F60\u5E2E\u5FD9\uFF01":Cn()?"\u5927\u96EA\u5929\u53EF\u522B\u6025\uFF0C\u4E1C\u897F\u9001\u5230\u5C31\u597D\u3002":"\u80FD\u628A\u8FD9\u4EFD"+s+"\u634E\u7ED9"+t.name+"\u7684"+t.host+"\u5417\uFF1F\u5C31\u5728"+t.address+"\u3002";Le(Hn(n)+" \xB7 "+e,(M.met.includes(n.id)?"\u53C8\u89C1\u9762\u5566\uFF01":"")+i+`
`+a.verb+" \xB7 "+Xt[a.key].name+`

`+l,r)}function g0(){let n=M.inside,t=Xt[n.key],e=li[n.key];if(!dr(n,e.host))return dr(n,e.focus)?x0():Yt("\u6CBF\u5730\u6BEF\u8D70\u8FD1"+t.host+"\uFF0C\u518D\u6309\u4E92\u52A8\u3002");let i=[];if(Cn()===t&&i.push(["\u4EA4\u4ED8"+cr({id:M.delivery})[2]+" \xB7 +8 \u5143",()=>Yt(Sf(M))]),t.id>=0)for(let[s,r]of zc(M,t.id))i.push([s,()=>Yt(Yu(M,t.id,r))]);i.push(["\u804A\u804A\u8FD9\u95F4\u5C4B\u5B50",()=>Le(t.host,t.line+`

\u8D70\u5230`+e.focus.kind+"\u65C1\u8FB9\u8BD5\u8BD5\u3002",[])]),Le(t.name+" \xB7 "+t.host,t.id>=0&&(an(M)?.[0]===t.id||M.bulletin.taken&&Xe(M)[0]===t.id)?m0(t.id):Cn()===t?"\u6709\u634E\u7ED9\u6211\u7684\u4E1C\u897F\uFF1F\u8F9B\u82E6\u4F60\u8DD1\u4E00\u8D9F\uFF01":"\u5916\u8FB9\u51B7\uFF0C\u8FDB\u6765\u6696\u548C\u6696\u548C\u3002",i)}function x0(){let n=M.inside,t=Xt[n.key],e=!M.memories.includes(n.key),i=Gf(M);if(!i)return Yt("\u8D70\u8FD1\u91D1\u8272\u83F1\u5F62\u6807\u51FA\u7684\u7269\u4EF6\u3002");e?Le("\u677E\u5317\u5370\u8BB0 \xB7 "+t.stamp,i+`

`+t.address+"\u3000"+M.memories.length+" / "+Xt.length+"\u3000\u4EBA\u7F18 +1",[]):Yt(n.active?i:"\u5DF2\u590D\u539F"),Pe()}function Bv(){let n=[...Xt].sort((t,e)=>me(t.approach,M)-me(e.approach,M));Le("\u677E\u5317\u8857\u533A\u3000"+M.visited.length+" / "+Xt.length,"\u6309\u8DDD\u79BB\u6392\u5217\uFF0C\u70B9\u9009\u95E8\u724C\u5E26\u8DEF\u3002\u2713 \u5DF2\u8FDB\u5C4B\u3000\u2605 \u5DF2\u6536\u96C6\u5370\u8BB0",n.map(t=>[(M.memories.includes(t.key)?"\u2605 ":M.visited.includes(t.key)?"\u2713 ":"")+t.name+" \xB7 "+t.address+"\u3000"+Math.round(me(t.approach,M))+" \u7C73 \xB7 "+sn(M,t).text,()=>In(t.approach)])),ln.classList.add("directory"),yt("dialog div").scrollTop=0}yt("#places").onclick=Bv;yt("#talk").onclick=Wc;yt("#enter").onclick=()=>M.inside?x0():Gc();var va=()=>se===0?"\u8B66\u8F66":"\u51FA\u79DF\u8F66";function ro(){return Pf(M,{popup:Le,stop:mn,navigate:In,seat:()=>{let n=qu(M);return n||Yt(M.drive?"\u8F66\u95E8\u88AB\u6321\u4F4F\u4E86\uFF0C\u8BF7\u632A\u8F66\u3002":"\u9760\u8FD1\u8B66\u8F66\u540E\u518D\u6B21\u51FA\u8B66\u3002"),n},go:js,dialog:ln})}function js(){if(se===0){if(M.heat)return tr();ro().board()}}yt("#duty").onclick=js;var Xc=[];yt("#tail").onclick=()=>{!Re(M)||!M.drive||(mn(),M.duty.follow=!M.duty.follow,M.duty.nextRoute=0,Pe(),Yt(M.duty.follow?"\u6B63\u5728\u8DDF\u8F66 \xB7 \u8BF7\u6309\u9E23\u7B1B\u793A\u610F\u505C\u8F66":"\u624B\u52A8\u9A7E\u9A76"))};function _0(){if(Re(M)&&M.drive&&!M.heat)return Rf(M),M.duty.signal&&Mf(),Pe(),Yt(M.duty.signal?"\u8B66\u7B1B\u5DF2\u5F00 \xB7 \u8BF7\u8DDF\u7D27\u76EE\u6807":"\u8B66\u7B1B\u5DF2\u5173");if(M.heat)return fo(M)?.hurtUntil>M.minutes?Wc():tr();if(M.inside)return g0();if(ms(M)&&to(M)<0)return Gc();if(fo(M)&&to(M)<0)return Wc();Ve=[],Ft=null;let n=to(M);if(n<0)return Yt("\u9760\u8FD1\u8857\u8FB9\u7684\u5730\u70B9\u6807\u8BB0\uFF0C\u518D\u6309\u4E92\u52A8\u3002M \u53EF\u5207\u6362\u8857\u533A\u5730\u56FE\u3002");let t=zc(M,n);Le(Et[n].name,m0(n),[...t.map(([e,i])=>[e,()=>Yt(Yu(M,n,i))]),...Dn.filter(e=>_n(M,e.id)===n&&un(M)).map(e=>["\u591C\u8BDD \xB7 "+e.name,()=>io().visit(e.id)]),...un(M)&&n===0&&He(M).length>=3?[["\u591C\u8BDD \xB7 \u6587\u5316\u5BAB\u8FD4\u573A",()=>io().visit("show")]]:[],...$e(M)&&n===ye(M).pin?[["\u52D8\u67E5\u4E0E\u95EE\u8BE2",()=>ro().survey()]]:[],...ms(M)?[["\u8FDB\u5C4B\u770B\u770B",Gc]]:[]])}yt("#act").onclick=_0;yt("#book").onclick=()=>{let n=Oc[se].slice(0,M.step).map(t=>"\u2713 "+t[1]+"\u3000"+t[2]);Le(Wu[se]+"\u624B\u8BB0 \xB7 "+M.step+"/"+Oc[se].length,[`\u8FDB\u5C4B ${M.visited.length}/${Xt.length}\u3000\u5370\u8BB0 ${M.memories.length}/${Xt.length}\u3000\u8BA4\u8BC6\u8857\u574A ${M.met.length} \u4EBA\u3000\u9001\u4EF6 ${M.sent.length} \u6B21`,...Cn()?["\u9001"+cr({id:M.delivery})[2]+"\u5230"+Cn().name+"\uFF0C\u8FDB\u5C4B\u4EA4\u7ED9"+Cn().host+"\u3002"]:[],...n,an(M)?"\u4E0B\u4E00\u6B65\u3000"+Et[an(M)[0]].name+" \xB7 "+an(M)[1]:"\u4E3B\u7EBF\u5DF2\u5B8C\u6210\uFF0C\u53EF\u7EE7\u7EED\u81EA\u7531\u63A2\u7D22\u3002",M.job!==null?"\u987A\u8DEF\u59D4\u6258\u3000"+ni[M.job][2]+" \u2192 "+Et[us(M)].name:"\u8857\u574A\u59D4\u6258\u3000"+M.jobs.length+"/3\u3000\u53BB\u62A5\u520A\u4EAD\u3001\u7535\u8BDD\u4EAD\u3001\u6FA1\u5802\u770B\u770B\u3002","\u70B9\u7535\u53F0\u6216\u6309 T \u63A5\u542C\u6C42\u52A9\u3001\u7B49\u5019\u3001\u7528\u7EF7\u5E26\u6216\u627E\u8F66\u3002\u5F00\u8F66\u649E\u5230\u884C\u4EBA\u6216\u6765\u8F66\u4F1A\u88AB\u8FFD\u6355\u3002\u91CD\u4F24\u4F1A\u9001\u533B\uFF0C\u8F66\u51B5\u8D8A\u4F4E\u8F66\u8D8A\u6162\u3002\u5230\u4FEE\u8F66\u94FA\u3001\u533B\u9662\u3001\u997A\u5B50\u9986\u6309 E \u53EF\u6062\u590D\u3002","\u6447\u6746\u6216 WASD \u79FB\u52A8\uFF0CE \u4E92\u52A8\uFF0CR \u8FDB\u5C4B\u6216\u67E5\u770B\u7269\u4EF6\uFF0CQ \u4EA4\u8C08\uFF0CF \u4E0A\u4E0B\u8F66\u6216\u51FA\u95E8\uFF0CM \u5207\u6362\u5730\u56FE\uFF0CC \u5207\u6362\u4FEF\u89C6\u3002\u6A2A\u62D6\u8F6C\u52A8\u955C\u5934\uFF0C\u7AD6\u62D6\u6216\u6EDA\u8F6E\u7F29\u653E\u3002\u70B9\u4EFB\u52A1\u680F\u6216 2D \u5730\u56FE\u4E0A\u7684\u5730\u70B9\u81EA\u52A8\u5BFB\u8DEF\u3002\u9EC4\u8272\u4E3A\u76EE\u6807\uFF0C\u84DD\u8272\u4E3A\u672C\u89D2\u8272\u8F66\u8F86\u3002\u5207\u6362\u89D2\u8272\u5404\u81EA\u5B58\u6863\u3002"].join(`

`),[["\u677E\u5317\u7535\u53F0 \xB7 "+yn(M).title,tr],["\u591C\u8BDD \xB7 \u6700\u540E\u4E00\u76D8\u78C1\u5E26\u3000"+He(M).length+"/5",Jc],...!M.inside&&Cn()?[["\u9001\u4EF6\u5E26\u8DEF \xB7 "+Cn().name,()=>In(Cn().approach)]]:[],...!M.inside&&M.job!==null?[["\u59D4\u6258\u5E26\u8DEF \xB7 "+Et[us(M)].name,()=>Qs(us(M))]]:[],...!M.inside&&an(M)?[["\u4E3B\u7EBF\u5E26\u8DEF \xB7 "+Et[an(M)[0]].name,()=>Qs(an(M)[0])]]:[],...M.memories.length?[["\u7FFB\u770B\u677E\u5317\u5370\u8BB0",()=>{Le("\u677E\u5317\u5370\u8BB0",M.memories.map(t=>{let e=Xt[t];return"\u3010"+e.stamp+"\u3011 "+e.name+" \xB7 "+e.address+`
`+e.line}).join(`

`),[]),ln.scrollTop=0}]]:[],["\u91CD\u65B0\u5F00\u59CB\u672C\u89D2\u8272",()=>Le("\u91CD\u5F00\u8FD9\u4E2A\u96EA\u591C\uFF1F","\u672C\u89D2\u8272\u7684\u4EFB\u52A1\u4E0E\u91D1\u989D\u5C06\u91CD\u7F6E\u3002",[["\u786E\u8BA4\u91CD\u5F00",()=>d0(se,!0)]])]])};yt("#car").onclick=()=>{if(M.inside)return Ov();if(!qu(M))return Yt(M.drive?"\u8F66\u65C1\u6CA1\u6709\u7A7A\u4F4D\uFF0C\u5F80\u8DEF\u8FB9\u632A\u4E00\u70B9\u518D\u4E0B\u8F66\u3002":"\u8BF7\u9760\u8FD1"+va()+"\u518D\u4E0A\u8F66\u3002\u84DD\u70B9\u6807\u7740\u505C\u8F66\u7684\u4F4D\u7F6E\u3002");Ve=[],Ft=null,$e(M)&&!ce&&!Rn&&(_i=Math.atan2(M.x-xe(M).x,M.z-xe(M).z)),M.drive&&se===2&&(M.rep--,Yt("\u79C1\u81EA\u5F00\u8D70\u522B\u4EBA\u7684\u8F66\uFF0C\u8857\u574A\u597D\u611F\u4E0B\u964D\u3002")),Pe(),Je=!0};function Kc(){eo=[0,0],yt("#pad i").style.transform=""}var so=yt("#pad");function v0(n){let t=so.getBoundingClientRect(),e=n.clientX-t.left-t.width/2,i=n.clientY-t.top-t.height/2,s=Math.hypot(e,i);eo=s<5?[0,0]:[e/s,i/s],yt("#pad i").style.transform="translate("+eo[0]*29+"px,"+eo[1]*29+"px)"}so.onpointerdown=n=>{so.setPointerCapture(n.pointerId),v0(n)};so.onpointermove=n=>{so.hasPointerCapture(n.pointerId)&&v0(n)};so.onlostpointercapture=Kc;window.onkeydown=n=>{if(se<0||ln.open)return;let t=n.key.toLowerCase();fs.add(t),n.repeat||{b:Jc,h:p0,p:js,l:yt("#tail").onclick,t:tr,r:yt("#enter").onclick,q:M.inside?g0:Wc,c:f0,e:_0,m:Yc,f:yt("#car").onclick,j:yt("#book").onclick}[t]?.()};window.onkeyup=n=>fs.delete(n.key.toLowerCase());window.onblur=()=>{fs.clear(),Kc(),Pe()};window.onpagehide=Pe;document.addEventListener("visibilitychange",()=>{document.hidden&&Ca(!1)});var kc=(n,t)=>+(fs.has(n)||fs.has(t));function _a(n,t,e,i=!1){V.font=y0(),V.textAlign="center";let s=V.measureText(e).width+14;V.fillStyle=i?"#ffca61":"#132532d9",V.beginPath(),V.roundRect(n-s/2,t-18,s,24,5),V.fill(),V.fillStyle=i?"#322111":"#fce7ba",V.fillText(e,n,t-2)}var no=matchMedia("(prefers-reduced-motion: reduce)"),y0=()=>ce&&(innerWidth<440||innerHeight<480)?"bold 11px sans-serif":"bold 12px sans-serif";function zv(n,t){V.font=y0();let e=new Map;for(let[i,s]of Et.entries()){let r=Math.round(s.z/10);e.has(r)||e.set(r,[]);let o=n(s.x),a=t(s.z);e.get(r).push({i,x:o,y:a,w:V.measureText(s.name).width+14,b:hs(a+(s.z<0?-20:20),76,innerHeight-20)})}for(let i of e.values()){i.sort((r,o)=>r.x-o.x);let s=3;for(let r of i)r.a=Math.max(r.x,s+r.w/2),s=r.a+r.w/2+3;s=innerWidth-3;for(let r of i.reverse())r.a=Math.min(r.a,s-r.w/2),s=r.a-r.w/2-3}return[...e.values()].flat()}function Qs(n){se<0||n==null||In(Et[n])}function In(n){if(!(!n||M.inside)){if(M.heat)return Yt("\u8FFD\u6355\u4E2D\uFF0C\u8BF7\u624B\u52A8\u79FB\u52A8\u3002");Re(M)&&(M.duty.follow=!1),n.nightId||(M.night.focus=null),Ft=n,Ve=Js(M,Ft),Je=!0,Ve.length&&(yt("#enter").hidden=!0,yt("article").textContent=Ft.name+" \xB7 \u884C\u8FDB\u4E2D"),Yt("\u524D\u5F80"+Ft.name+" \xB7 \u79FB\u52A8\u53EF\u53D6\u6D88")}}yt("article").onclick=()=>{if(Re(M)||M0())return js();if(Ks())return io().go(Ks());if($e(M))return ro().survey();In($c())};ii.onclick=n=>{if(se===0&&!ce&&$e(M)&&!Re(M)){let o=Xc.find(a=>Math.abs(a.x-n.clientX)<a.w&&Math.abs(a.y-n.clientY)<20);if(o){mn(),me(o.pt,M)<3.25?ro().visit(o.pt.slot):In(o.pt);return}}if(!ce||se<0||M.inside)return;let t=n.clientX,e=n.clientY;if(un(M)){let o=Math.min((innerWidth-14)/157,(innerHeight-102)/157),a=Dn.find(c=>{let l=Et[_n(M,c.id)];return hn(M,c.id)!=null&&c.id!==Ks()?!1:Math.hypot(t-(innerWidth/2+l.x*o-8),e-(innerHeight*.54+l.z*o))<8});if(a)return io().visit(a.id)}if(M.meeting){let o=Hi(M),a=Math.min((innerWidth-14)/157,(innerHeight-102)/157);if(Math.hypot(t-innerWidth/2-o.x*a,e-innerHeight*.54-o.z*a)<12)return In({...o,name:Hn(o),frontX:o.x,person:!0})}let i=$s.find(o=>Math.abs(o.a-t)<o.w/2+1&&Math.abs(o.b-e)<=13);if(i)return Qs(i.i);let s=$s.map(o=>({i:o.i,d:Math.hypot(o.x-t,o.y-e)})).sort((o,a)=>o.d-a.d)[0],r=Ju.find(o=>Math.hypot(o.mx-t,o.my-e)<9);if(r)return In(r.approach);s?.d<30&&Qs(s.i)};function M0(){return Wn(M)&&M.drive&&!Ft&&!M.heat&&["scene","lost"].includes(M.duty.phase)&&We(xe(M),M)<8.5}function kv(){let n=innerWidth,t=innerHeight,e=no.matches?0:performance.now()/1e3,i=Math.min((n-14)/157,(t-102)/157),s=l=>n/2+i*l,r=l=>t*.54+l*i,o=rr(M)>.45;V.fillStyle=o?"#5e8194":"#233542",V.fillRect(0,0,n,t);for(let l of[-80,-40,0,40,80])for(let u of[-80,-40,0,40,80])V.fillStyle=o?"#849eac":"#49606c",V.fillRect(s(l-7),0,14*i,t),V.fillRect(0,r(u-7),n,14*i);for(let l=-60;l<=60;l+=40)for(let u=-60;u<=60;u+=40){V.fillStyle="#162832",V.fillRect(s(l-10),r(u-10),i*20,i*20);for(let h of[-1,1])for(let f of[-1,1])V.fillStyle="#997867",V.fillRect(s(l+5*h-4),r(u+f*5-4),i*8,i*8),V.fillStyle="#d0d6d6",V.fillRect(s(l+5*h-4),r(u+f*5-4),i*8,i*6)}V.save(),V.strokeStyle="#f3f2d950",V.lineWidth=1,V.setLineDash([5,5]);for(let l of[-40,0,40])V.beginPath(),V.moveTo(0,r(l)),V.lineTo(n,r(l)),V.moveTo(s(l),0),V.lineTo(s(l),t),V.stroke();if(V.restore(),Ve.length){V.save(),V.strokeStyle="#15212a",V.lineWidth=7,V.lineJoin="round",V.beginPath(),V.moveTo(s(M.x),r(M.z));for(let l of Ve)V.lineTo(s(l.x),r(l.z));V.stroke(),V.strokeStyle="#ffb440",V.lineWidth=4,V.stroke(),V.setLineDash([4,12]),V.lineDashOffset=-e*32,V.strokeStyle="#fff7ce",V.lineWidth=2,V.stroke(),V.restore()}Ju=[];for(let l of Xt){let u=s(l.approach.x),h=r(l.approach.z);Ju.push({mx:s(l.x),my:r(l.z-l.face*3.9),approach:l.approach}),V.fillStyle=l.approach===Ft||l===Cn()?"#ffd267":sn(M,l).open?M.visited.includes(l.key)?"#8de0bd":"#f1dec0":"#543e44",V.fillRect(u-2.4,h-2.4,4.8,4.8)}if(se>=0){for(let l of M.people)l.hidden||(V.fillStyle=l.hurtUntil>M.minutes?"#ff8063":"#8de8bf",V.beginPath(),V.arc(s(l.x),r(l.z),2.14,0,Math.PI*2),V.fill());for(let l of M.traffic){V.fillStyle=l.braking?"#e56940":"#9eabbd";let u=l.horizontal?8:4,h=l.horizontal?4:8;V.fillRect(s(l.x)-u/2,r(l.z)-h/2,u,h)}}$s.length||($s=zv(s,r));let a=Re(M),c=a?null:Ft?.dispatch||Ft?.field||$e(M)&&!Ft?xe(M):Ft??$c();for(let{i:l,x:u,y:h,a:f,b:d}of $s){let g=Et[l]===c;V.strokeStyle=g?"#ffbb4d":"#d3edfbad",V.lineWidth=1.5,V.beginPath(),V.moveTo(u,h),V.lineTo(f,d),V.stroke(),V.beginPath(),V.arc(u,h,g?5:3.5,0,2*Math.PI),V.fillStyle=g?"#ffd57c":"#fff",V.fill(),g&&(V.beginPath(),V.arc(u,h,9+3*Math.sin(e*4),0,2*Math.PI),V.stroke())}for(let{i:l,a:u,b:h}of $s)_a(u,h+6,Et[l].name,Et[l]===c||Xt[c?.key]?.id===l);if(c?.key!=null&&(V.strokeStyle="#ffab3a",V.lineWidth=3,V.beginPath(),V.arc(s(c.x),r(c.z),8,0,2*Math.PI),V.stroke()),a&&M.drive){let l=M.duty.fugitive;V.save(),V.translate(s(M.x),r(M.z)),V.beginPath(),V.arc(0,0,i*po,0,Math.PI*2),V.fillStyle="#71bfff20",V.fill(),V.setLineDash([4,3]),V.strokeStyle=We(M,l)<=po?"#61f6bc":"#acdfff",V.stroke(),V.setLineDash([]),V.rotate(-Math.atan2(l.x-M.x,l.z-M.z)),V.fillStyle="#fff",V.beginPath(),V.moveTo(-4,10),V.lineTo(4,10),V.lineTo(0,16),V.fill(),V.restore()}if(V.fillStyle="#59cbfc",V.fillRect(s(M.car.x)-6,r(M.car.z)-6,12,12),V.fillStyle="#fff",V.strokeStyle=a&&M.drive?M.duty.signal&&e%.6>.3?"#ff5757":"#278dff":"#ff802e",V.lineWidth=3,V.beginPath(),V.arc(s(M.x),r(M.z),6,0,Math.PI*2),V.fill(),V.stroke(),Wn(M)){let l=xe(M);if(V.strokeStyle="#ffe8ae",V.lineWidth=2,V.beginPath(),a||V.arc(s(l.x),r(l.z),9,0,Math.PI*2),V.stroke(),!a&&M.duty.phase!=="call")for(let h of Gn(M))V.fillStyle=M.duty.seen.includes(h.slot)?"#91e6dc":"#ffb84b",V.fillRect(s(h.x)-2.2,r(h.z)-2.2,4.4,4.4);let u=M.duty.fugitive;u&&(V.save(),V.translate(s(u.x),r(u.z)),V.rotate(-u.angle),V.fillStyle="#fe602e",V.fillRect(-4,-7,8,14),V.strokeStyle="#ff744d",V.beginPath(),V.arc(0,0,11+Math.sin(e*5)*2,0,Math.PI*2),V.stroke(),V.restore())}if(!a&&se>=0&&un(M))for(let l of Dn){let u=Et[_n(M,l.id)];!u||hn(M,l.id)!=null&&l.id!==Ks()||(V.save(),V.translate(s(u.x)-8,r(u.z)),V.fillStyle=Un(M,l.id)?"#ffbf57":"#f05a39",V.strokeStyle="#fbd692",V.lineWidth=1,V.beginPath(),V.roundRect(-4,-5,8,10,3),V.fill(),V.stroke(),V.fillRect(-1,5,2,4),V.restore())}M.patrol&&(V.fillStyle=e%1>.5?"#67baff":"#ff4642",V.strokeStyle=V.fillStyle,V.beginPath(),V.arc(s(M.patrol.x),r(M.patrol.z),10+3*Math.sin(e*4),0,Math.PI*2),V.stroke(),V.fillRect(s(M.patrol.x)-5,r(M.patrol.z)-5,10,10))}function Ku(){if(V.clearRect(0,0,innerWidth,innerHeight),ce&&M.inside&&se>=0?Wf(V,M.inside):ce?kv():ke.draw(M,se<0,no.matches?0:se<0?performance.now()/1e3:M.time,ki,vi,Vi,u0),se<0)return;let n=yt("#duty");n.hidden=se!==0;let t=Re(M)&&!M.heat;if(yt("#tail").hidden=!t||!M.drive,se===0){let _=M.duty,A=_.closed?"\u5DF2\u7ED3 \xB7 \u5207\u6362\u6848\u4EF6":_.phase==="call"?"\u8B66\u60C5 \xB7 "+ye(M).title:_.phase==="lost"?"\u8DDF\u4E22 \xB7 \u56DE\u67E5\u7EBF\u7D22":_.phase==="act"?"\u6848\u53D1 \xB7 \u6CE8\u610F\u73B0\u573A":t?"\u8FFD\u7F09 \xB7 "+ye(M).car:"\u52D8\u67E5 \xB7 "+ye(M).title;n.textContent!==A&&(n.textContent=A),n.classList.toggle("urgent",t||_.phase==="act"),yt("#tail").textContent=_.follow?"\u53D6\u6D88\u8DDF\u8F66":"\u8DDF\u8F66"}let e=yt("#radio"),i=M.time-M.hit;if(i>=0&&i<.55&&!no.matches){let _=V.createRadialGradient(innerWidth/2,innerHeight/2,innerWidth*.12,innerWidth/2,innerHeight/2,Math.hypot(innerWidth,innerHeight)*.55);_.addColorStop(0,"transparent"),_.addColorStop(1,"rgba(255,63,16,"+(.65-i)+")"),V.fillStyle=_,V.fillRect(0,0,innerWidth,innerHeight)}e.classList.toggle("alert",!!M.heat),yt("#vitals").textContent=oi(M)+" \xB7 "+ih(M)+"\u3000\u5065\u5EB7 "+M.hp+"\u3000\u8F66\u51B5 "+M.condition,yt("#vitals").classList.toggle("low",M.hp<70||M.condition<70);let r=M.patrol?(M.patrol.arrival>M.time?"\u51FA\u8B66\u4E2D \xB7 "+Math.ceil(M.patrol.arrival-M.time)+" \u79D2":M.patrol.lost>0?"\u641C\u5BFB\u5269 "+Math.ceil(dh(M)-M.patrol.lost)+" \u79D2":"\u8FFD\u6355 \xB7 "+Math.round(me(M.patrol,M))+" \u7C73")+"\u3000\u5904\u7406 \u2197":(M.meeting?"\u8857\u5934 !\u3000":"")+"\u7535\u53F0 \xB7 "+yn(M).title+" \u2197";yt("#dispatch").textContent!==r&&(yt("#dispatch").textContent=r);let o=Ks(),a=yt("#night");a.hidden=!un(M),a.classList.toggle("current",!!o);let c=$e(M)&&!t&&!Ft&&!o;Xc=[];let l=t?{...M.duty.fugitive,name:ye(M).car}:c?xe(M):$c();if(!ce&&!M.inside){if(M.patrol){let[A,b,R]=ke.project(M.patrol,2.7);R>0&&R<1&&b>105&&b<innerHeight-90&&_a(A,b,M.patrol.lost?"\u641C\u5BFB\u4E2D":M.patrol.cruiser?"\u8B66\u8F66":"\u5DE1\u8B66")}if(se===0&&!M.duty.closed&&M.duty.phase!=="call"&&!t&&me(M,xe(M))<20)for(let A of Gn(M)){let[b,R,L]=ke.project(A,A.slot<3?.7:2.42),S=A.slot<3?16:44,[T,I]=ke.project(M,M.drive?1.6:1.9),U=Math.abs(b-T)<45&&Math.abs(R-I)<54?I-48:R;L>0&&L<1&&b>S&&b<innerWidth-S&&U>98&&U<innerHeight-95&&!(b<250&&U<200)&&(Xc.push({x:b,y:U,pt:A,w:S}),_a(b,U,A.slot<3?String(A.slot+1):A.name,!M.duty.seen.includes(A.slot)))}let _=t?l:Ft||l;for(let A of _&&!Et.includes(_)?[_,...Et]:Et){if(c||t&&A!==_)continue;let b=A===_;if(me(A,M)<2||!b&&me(A,M)>16)continue;let[R,L,S]=ke.project(A,1.15);if(S>0&&S<=1&&R>18&&R<innerWidth-18&&L>100&&L<innerHeight-70){V.save(),V.translate(R,L),V.rotate(Math.PI/4),V.lineWidth=2,V.strokeStyle="#1d2536",V.fillStyle=b?"#ffbc47":"#fff3c5";let I=b?14:8;V.fillRect(-I/2,-I/2,I,I),V.strokeRect(-I/2,-I/2,I,I),V.restore(),vi&&_a(R,L-16,A.name,b)}else{if(!b)continue;let I=A.x-M.x,U=A.z-M.z,E=Math.atan2(I,U)-ki,D=Math.sin(E),F=Math.cos(E),z=1/Math.max(Math.abs(D)/(innerWidth*.5-28),Math.abs(F)/Math.max(32,innerHeight*.5-136));V.save(),V.translate(innerWidth*.5+z*D,innerHeight*.5+z*F),V.rotate(-E),V.fillStyle="#ffbe45",V.strokeStyle="#443126",V.lineWidth=2,V.beginPath(),V.moveTo(0,13),V.lineTo(-9,-8),V.lineTo(0,-4),V.lineTo(9,-8),V.closePath(),V.stroke(),V.fill(),V.restore()}}}let u=M.inside,h=u?Xt[u.key]:ms(M),f=fo(M);if(M.meeting&&!M.heat){let _=Hi(M),A=Math.min((innerWidth-14)/157,(innerHeight-102)/157),[b,R,L]=ce?[innerWidth/2+_.x*A,innerHeight*.54+_.z*A,.5]:ke.project(_,2.7);L>0&&L<1&&R>80&&(ce||me(M,_)<26)&&(V.fillStyle="#fcce6a",V.beginPath(),V.arc(b,R,ce?7:10,0,Math.PI*2),V.fill(),V.fillStyle="#341e09",V.font="bold 13px sans-serif",V.textAlign="center",V.fillText("!",b,R+4))}let d=Wu[se]+"\u3000\xA5"+M.cash+"\u3000\u4EBA\u7F18 "+M.rep+(M.heat?"\u3000"+"\u2605".repeat(M.heat):"");yt("b").textContent!==d&&(yt("b").textContent=d);let g=yt("#talk"),x=yt("#enter");if(g.hidden=!f||M.heat>0&&!(f.hurtUntil>M.minutes),f&&(g.textContent=(f.hurtUntil>M.minutes?"\u65BD\u6551 \xB7 ":Hi(M)===f?"\u6C42\u52A9 \xB7 ":"\u4EA4\u8C08 \xB7 ")+Hn(f),!ce&&!g.hidden)){let[_,A,b]=ke.project(f,2.29);b>0&&b<1&&_>32&&_<innerWidth-32&&A>135&&A<innerHeight-111&&_a(_,A,Hn(f))}if(u){let _=li[u.key],A=dr(u,_.host),b=dr(u,_.focus);x.hidden=!b,x.textContent=h.task;let R=A?"\u4EA4\u8C08 \xB7 "+h.host:b?h.task:"\u6CBF\u5730\u6BEF\u8D70\u8FD1"+h.host;yt("article").textContent=h.name+"\u3000"+R,yt("#act").textContent=A?"\u4EA4\u8C08":b?"\u67E5\u770B":"\u4E92\u52A8",yt("#car").textContent="\u51FA\u95E8";return}x.hidden=!!M.heat||!h||Ve.length>0,h&&(x.textContent=(sn(M,h).open?"\u8FDB\u5C4B \xB7 ":"\u6253\u70CA \xB7 ")+h.name);let p=c?"\u73B0\u573A \xB7 "+ye(M).title:Ft&&Ft!==l?"\u8857\u533A\u5BFB\u8DEF":M.bulletin.taken?"\u7535\u53F0 "+(M.bulletin.step+1)+"/3":Cn()?"\u634E\u5E26"+cr({id:M.delivery})[2]:M.job!==null?ni[M.job][2]:an(M)?.[1]||"\u81EA\u7531\u6D3B\u52A8",m=Ft||l,v="<strong>"+(o&&(!Ft||Ft.nightId)?"\u591C\u8BDD \xB7 "+(o==="show"?"\u8FD4\u573A":ri[o].name):p)+"</strong>\u3000"+(m?m.name+" \xB7 "+Math.round(me(m,M))+" \u7C73 \xB7 "+(Ve.length?"\u884C\u8FDB\u4E2D":"\u5E26\u8DEF \u2197"):"\u8857\u574A\u59D4\u6258\u5168\u90E8\u5B8C\u6210");yt("article").innerHTML!==v&&(yt("article").innerHTML=v);let y=to(M);if(yt("#act").classList.toggle("near",y>=0),yt("#act").textContent=M.heat?f?.hurtUntil>M.minutes?"\u65BD\u6551":"\u5904\u7406\u8FFD\u6355":y===-1?"\u4E92\u52A8":Et[y].name,yt("#car").textContent=M.drive?"\u4E0B\u8F66":se===0?"\u4E0A\u8B66\u8F66":"\u4E0A\u8F66",t){let _=M.duty,A=Math.ceil(We(M,_.fugitive)),b=_.gap>0?"\u5931\u8054 "+Math.ceil(3.6-_.gap)+" \u79D2":M.drive?_.signal?A>po?"\u9760\u8FD1\u81F3 13 \u7C73":"\u903C\u505C "+Math.floor(_.lock/ch*100)+"%":"\u8BF7\u9E23\u7B1B":"\u4E0A\u8B66\u8F66";yt("article").textContent="\u8FFD\u7F09 "+A+" \u7C73 \xB7 "+b+" \xB7 "+Math.ceil(38-_.elapsed)+" \u79D2",M.drive&&(yt("#act").textContent=_.signal?"\u5173\u8B66\u7B1B":"\u9E23\u7B1B"),g.hidden=x.hidden=!0}else Wn(M)&&M.duty.phase==="act"?yt("article").textContent=ye(M).act:M0()?yt("article").textContent="\u73B0\u573A \xB7 "+ye(M).title+"\u3000\u4E0B\u8F66\u52D8\u67E5 \u2197":c&&(yt("article").textContent="\u73B0\u573A \xB7 "+ye(M).title+"\u3000\u7269\u8BC1 "+M.duty.seen.filter(_=>_<3).length+"/3\u3000\u8FFD\u95EE "+M.duty.asked.length+"/2");o&&Nn(M,o)&&!Ft&&(yt("article").textContent="\u591C\u8BDD \xB7 "+(o==="show"?"\u6587\u5316\u5BAB\u8FD4\u573A":ri[o].name)+"\u3000\u7EE7\u7EED \u2197"),M.contact&&!Ve.length&&M.time-qc>2&&(qc=M.time,Yt(M.drive?"\u5239\u8F66 \xB7 "+M.contact:"\u524D\u9762\u6709"+M.contact+"\uFF0C\u7ED5\u4E00\u4E0B"))}var qc=-10,Vc=0;function b0(n){if(requestAnimationFrame(b0),Ca(se===0&&!document.hidden&&!ln.open&&!!M.duty?.signal),ln.open&&Je&&!document.hidden&&(Ku(),Je=!1),ln.open||document.hidden){Vc=n;return}if(!Je&&(se<0&&(ce||no.matches||ke.software)||n-Vc<(ce?20:ke.software?240:se<0?50:32)))return;let t=Math.min(Ft?.56:.26,(n-Vc)/1e3);if(Vc=n,se>=0){let e=eo[0]+kc("d","arrowright")-kc("a","arrowleft"),i=eo[1]+kc("s","arrowdown")-kc("w","arrowup");if((e||i)&&(_i=null,Re(M)&&(M.duty.follow=!1)),!ce&&_i!==null){$u&&(Vi+=(1.23-Vi)*(no.matches?1:1-Math.exp(-6*t)));let o=_i-ki;ki+=Math.atan2(Math.sin(o),Math.cos(o))*(no.matches?1:1-Math.exp(-6*t))}let s=ce?1:Math.cos(ki),r=ce?0:Math.sin(ki);for(M.inside&&Hf(M,e,i,t);!M.inside&&t>1e-8;){let o=Math.min(.025,t);(e||i)&&(Ve=[],Ft=null);let a=M.duty?.phase,c=Re(M)&&M.drive&&M.duty.follow?o0(M,o):Ft?Zu(M,Ve,Ft,o):Qr(M,s*e+r*i,s*i-r*e,o);if(M.duty&&a!==M.duty.phase){let l=M.duty;if(l.phase==="act"&&(Ft?.dispatch&&M.drive&&(Ve=[],Ft=null),!ce&&!Rn&&(_i=Math.atan2(M.x-xe(M).x,M.z-xe(M).z)),Yt(ye(M).act)),l.phase==="chase"&&(M.duty.nextRoute=0,!ce&&!Rn&&M.drive&&(vi=!0),yt("#camera").textContent=vi?"\u8857\u666F":"\u4FEF\u89C6",Yt(M.drive?"\u70B9\u8DDF\u8F66\u6216\u624B\u52A8\u8FFD\u8E2A\uFF0C13 \u7C73\u5185\u9E23\u7B1B":"\u4E0A\u8B66\u8F66\u8FFD\u8E2A\uFF0C\u8DDF\u4E22\u540E\u53EF\u95EE\u8BC1\u4EBA")),l.phase==="lost"&&(vi=!1,yt("#camera").textContent="\u4FEF\u89C6",Yt("\u76EE\u6807\u6D88\u5931 \xB7 \u70B9\u6848\u5377\u56DE\u73B0\u573A\u8BE2\u95EE\u8BC1\u4EBA")),l.phase==="scene"&&a==="chase"){mn(),vi=!1,yt("#camera").textContent="\u4FEF\u89C6",Pe(),Le("\u6D89\u6848\u8F66\u5DF2\u505C \xB7 "+ye(M).car,ye(M).driver+`

\u53F8\u673A\u7B14\u5F55\u5DF2\u5F52\u6863\u3002`,[["\u8FD4\u56DE\u73B0\u573A\u52D8\u67E5",()=>In({...xe(M),field:!0})],["\u67E5\u770B\u6848\u5377",js]]);break}l.phase==="scene"&&a==="act"&&Yt((M.drive?"\u4E0B\u8F66\u540E":"")+"\u70B9\u300C\u52D8\u67E5\u300D\u67E5\u770B\u73B0\u573A"),Pe()}if(c&&(qc=M.time+1,Pe(),Yt(c),Ve=[]),Ft?.nightId&&Nn(M,Ft.nightId)){let l=Ft.nightId;mn(),Yt(""),io().visit(l),Pe();break}if(Ft?.person&&M.meeting?.person!==Ft.id&&(mn(),Yt("\u8857\u574A\u5DF2\u7ECF\u79BB\u5F00\u4E86\u3002")),Ft?.person&&me(Ft,M)<(M.drive?4.5:2.95)&&(Ve=[]),Ft?.field&&me(M,Ft)<(M.drive?6.45:3.25)&&(!ce&&!Rn&&(_i=Math.atan2(M.x-Ft.x,M.z-Ft.z)),Ve=[],Ft=null,Yt(M.drive?"\u4E0B\u8F66\u540E\u70B9\u300C\u52D8\u67E5\u300D\u67E5\u770B\u73B0\u573A":"\u70B9\u300C\u52D8\u67E5\u300D\u67E5\u770B\u73B0\u573A")),Ft?.slot!=null&&!M.drive&&We(M,Ft)<2.24){let l=Ft.slot;mn(),ro().visit(l),Pe();break}if(Ft&&!Ve.length){if(!c&&me(Ft,M)<4.9){if(Yt("\u5DF2\u5230\u8FBE"+Ft.name+(Ft.name===va()?"\uFF0C\u6309\u4E0A\u8F66":M.drive?"\uFF0C\u53EF\u4E92\u52A8\u6216\u4E0B\u8F66":"\uFF0C\u53EF\u4EE5\u4E92\u52A8\u4E86")),!ce&&!Rn&&!vi&&!Ft.person&&Ft.name!==va()){let l=Ft.key!=null?Xt[Ft.key].face===-1:Ft.z===9||Ft.z===-31,u=Ft.frontX??Ft.x;$u=innerWidth<innerHeight&&Vi===1,_i=(l?Math.PI:0)+Math.atan2((l?1:-1)*(u-M.x),3.7)}}else c||Yt("\u524D\u9762\u6CA1\u6709\u901A\u8DEF\uFF0C\u6362\u4E2A\u65B9\u5411\u518D\u8BD5\u3002");Ft=null}t-=o}n-l0>1800&&(l0=n,Pe())}Ku(),Je=!1}requestAnimationFrame(b0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
