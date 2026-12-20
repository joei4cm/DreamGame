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
(()=>{var pt=[{x:14,z:-9,frontX:16,name:"\u5DE5\u4EBA\u6587\u5316\u5BAB",sign:"\u5DE5 \u4EBA \u6587 \u5316 \u5BAB"},{x:-15,z:-9,frontX:-16,name:"\u7EA2\u661F\u5F55\u50CF\u5385",sign:"\u7EA2 \u661F \u5F55 \u50CF \u5385"},{x:-26,z:9,frontX:-24,name:"\u5C0F\u5356\u90E8",sign:"\u53CB \u8C0A \u98DF \u6742 \u5E97"},{x:14,z:31,frontX:16,name:"\u4FEE\u8F66\u94FA",sign:"\u987A \u53D1 \u4FEE \u7406 \u90E8"},{x:26,z:-9,frontX:24,name:"\u6D3E\u51FA\u6240",sign:"\u677E \u5317 \u6D3E \u51FA \u6240"},{x:54,z:-9,frontX:60,name:"\u706B\u8F66\u7AD9",sign:"\u677E \u5317 \u7AD9"},{x:-14,z:31,frontX:-16,name:"\u804C\u5DE5\u533B\u9662",sign:"\u5E02 \u4E8C \u9662 \u95E8 \u8BCA"},{x:-14,z:-49,frontX:-20,name:"\u94F8\u9020\u8F66\u95F4",sign:"\u7B2C \u4E00 \u94F8 \u9020 \u5382"},{x:14,z:9,frontX:16,name:"\u997A\u5B50\u9986",sign:"\u8001 \u738B \u5BB6 \u997A \u5B50"},{x:-14,z:9,frontX:-16,name:"\u7535\u8BDD\u4EAD",sign:"\u516C \u7528 \u7535 \u8BDD"},{x:26,z:9,frontX:24,name:"\u62A5\u520A\u4EAD",sign:"\u665A \u62A5 \u96F6 \u552E"},{x:13,z:-31,frontX:16,name:"\u5BB6\u5C5E\u9662",sign:"\u4E00 \u5382 \u5BB6 \u5C5E \u9662"},{x:-54,z:-8,frontX:-56,name:"\u516C\u4EA4\u603B\u7AD9",sign:"\u4E00 \u8DEF \u7535 \u8F66"},{x:54,z:31,frontX:56,name:"\u8001\u6FA1\u5802",sign:"\u4EBA \u6C11 \u6D74 \u6C60"}],i1={"20,-20":[0,4,11,-1],"-20,-20":[-1,1,-1,-1],"-20,20":[-1,6,2,9],"20,20":[3,-1,8,10],"-60,-20":[-1,12,-1,-1],"60,20":[13,-1,-1,-1]},ld=[["\u5267\u573A","\u653E\u6620\u5458\u8001\u5468","\u68C0\u67E5\u653E\u6620\u673A","\u7A7A\u5EA7\u4E0A\u642D\u7740\u4E00\u6761\u56F4\u5DFE\uFF0C\u94F6\u5E55\u4E0A\u53C8\u4EAE\u8D77\u4E86\u9ED1\u767D\u7684\u677E\u5317\u3002","\u5E55\u5E03"],["\u5F71\u5385","\u5C0F\u5B5F","\u5012\u5E26\u8BD5\u64AD","\u5F55\u50CF\u5E26\u5494\u54D2\u4E00\u54CD\uFF0C\u96EA\u82B1\u91CC\u4F20\u6765\u6B66\u6253\u7247\u7684\u9523\u9F13\u3002","\u78C1\u5E26"],["\u5546\u5E97","\u5170\u59E8","\u6E05\u70B9\u6C7D\u6C34","\u67DC\u53F0\u5E95\u4E0B\u85CF\u7740\u4E00\u7BB1\u6A58\u5B50\u6C7D\u6C34\uFF0C\u74F6\u76D6\u4E0A\u90FD\u7ED3\u4E86\u971C\u3002","\u6C7D\u6C34"],["\u8F66\u95F4","\u5927\u52C7","\u8BD5\u8F6C\u7535\u673A","\u6362\u8FC7\u8F74\u627F\u7684\u7535\u673A\u8F6C\u8D77\u6765\uFF0C\u4E0D\u518D\u6709\u523A\u8033\u7684\u6742\u97F3\u3002","\u9F7F\u8F6E"],["\u503C\u73ED\u5BA4","\u9648\u6240\u957F","\u7FFB\u9605\u503C\u73ED\u7C3F","\u6700\u540E\u4E00\u680F\u8BB0\u7740\u4E00\u8F86\u501F\u51FA\u7684\u72EC\u8F6E\u8F66\u3002","\u8B66\u5FBD"],["\u5019\u8F66\u5BA4","\u68C0\u7968\u5458\u5C0F\u5218","\u6838\u5BF9\u65F6\u523B","\u5F00\u5F80\u5317\u8FB9\u7684\u5C0F\u6162\u8F66\u4ECA\u665A\u665A\u70B9\uFF0C\u5019\u8F66\u5BA4\u91CC\u6709\u4EBA\u6CE1\u4E0A\u4E86\u9762\u3002","\u8F66\u7968"],["\u8BCA\u5BA4","\u738B\u5927\u592B","\u6574\u7406\u836F\u7BB1","\u642A\u74F7\u7F38\u91CC\u8FD8\u6CE1\u7740\u6E29\u5EA6\u8BA1\uFF0C\u7A97\u53F0\u4E0A\u667E\u7740\u6D17\u597D\u7684\u7EB1\u5E03\u3002","\u836F\u7BB1"],["\u8F66\u95F4","\u9A6C\u5E08\u5085","\u7ED9\u673A\u5E8A\u9001\u7535","\u5382\u91CC\u7684\u7B2C\u4E00\u53F0\u673A\u5E8A\u662F\u5DE5\u4EBA\u4EEC\u7528\u722C\u7281\u62C9\u8FDB\u6765\u7684\u3002","\u94A2\u952D"],["\u996D\u9986","\u738B\u5927\u5A18","\u4E0B\u9505\u716E\u997A\u5B50","\u4E09\u5F00\u6C34\uFF0C\u997A\u5B50\u6D6E\u4E86\u4E0A\u6765\u3002\u5927\u5A18\u5728\u76D8\u8FB9\u591A\u6401\u4E86\u4E00\u74E3\u849C\u3002","\u6C34\u997A"],["\u7535\u8BDD\u5C40","\u8BDD\u52A1\u5458\u5C0F\u4E54","\u63A5\u901A\u957F\u9014","\u7535\u8BDD\u90A3\u5934\u4F20\u6765\u4E00\u53E5\uFF0C\u5988\uFF0C\u5E74\u4E09\u5341\u6211\u51C6\u80FD\u5230\u5BB6\u3002","\u542C\u7B52"],["\u4E66\u5E97","\u62A5\u7AE5\u4EAE\u4EAE","\u7FFB\u770B\u665A\u62A5","\u526F\u520A\u4E0A\u5370\u7740\u5382\u91CC\u7684\u5F81\u6587\uFF0C\u9898\u76EE\u53EB\u300A\u6211\u5BB6\u7A97\u5916\u7684\u70DF\u56F1\u300B\u3002","\u665A\u62A5"],["\u6C11\u5C45","\u5F20\u5927\u7237","\u6253\u5F00\u6536\u97F3\u673A","\u8BC4\u4E66\u521A\u8BB2\u5230\u7D27\u8981\u5904\uFF0C\u5C4B\u91CC\u5C4B\u5916\u7684\u4EBA\u90FD\u5B89\u9759\u4E0B\u6765\u3002","\u6696\u58F6"],["\u5019\u8F66\u5BA4","\u8C03\u5EA6\u5458\u80E1\u59D0","\u62E8\u52A8\u53D1\u8F66\u724C","\u4E00\u5F20\u6708\u7968\uFF0C\u80FD\u5750\u4E00\u6574\u6708\u4ECE\u5BB6\u5C5E\u9662\u5230\u5382\u5B50\u7684\u65E9\u73ED\u8F66\u3002","\u6708\u7968"],["\u6D74\u6C60","\u6413\u6FA1\u5E08\u5085","\u62E7\u5F00\u70ED\u6C34","\u6C60\u5B50\u8FB9\u4E0A\u70ED\u6C14\u817E\u817E\uFF0C\u6728\u724C\u4E0A\u523B\u7740\u4E00\u4E2A\u892A\u4E86\u8272\u7684\u53F7\u7801\u3002","\u624B\u724C"]],hd=[["\u6C11\u5C45","\u5BB6\u5C5E\u697C","\u5B59\u5976\u5976","\u6253\u5F00\u6536\u97F3\u673A","\u7A97\u53F0\u4E0A\u6401\u7740\u521A\u51BB\u597D\u7684\u68A8\uFF0C\u7089\u53F0\u4E0A\u6E29\u7740\u4E00\u9505\u9178\u83DC\u3002","\u51BB\u68A8"],["\u4E66\u5E97","\u65E7\u4E66\u793E","\u675C\u8001\u5E08","\u7FFB\u5F00\u65E7\u4E66","\u4E66\u9875\u91CC\u5939\u7740\u4E00\u5F20\u6BD5\u4E1A\u7167\uFF0C\u80CC\u9762\u5199\u7740\u5E38\u56DE\u677E\u5317\u770B\u770B\u3002","\u4E66\u7B7E"],["\u996D\u9986","\u9762\u9986","\u4E8E\u5E08\u5085","\u7AEF\u7897\u70ED\u9762","\u7897\u5E95\u5367\u7740\u4E2A\u8377\u5305\u86CB\uFF0C\u5E08\u5085\u8BF4\u4ECA\u5929\u7B97\u4ED6\u8BF7\u3002","\u9762\u7897"],["\u8F66\u95F4","\u949F\u8868\u4FEE\u7406","\u8001\u8D3A","\u7ED9\u5EA7\u949F\u4E0A\u5F26","\u6EF4\u7B54\u58F0\u91CD\u65B0\u54CD\u8D77\uFF0C\u5E97\u91CC\u7684\u949F\u53C8\u8D70\u5230\u4E86\u4E00\u8D77\u3002","\u53D1\u6761"],["\u5546\u5E97","\u4F9B\u9500\u793E","\u7530\u59D0","\u6574\u7406\u5E74\u8D27","\u67DC\u53F0\u4E0A\u6446\u7740\u6210\u6346\u7684\u7EA2\u7EB8\u548C\u521A\u62C6\u5C01\u7684\u5927\u767D\u5154\u7CD6\u3002","\u7CD6\u7EB8"],["\u5F71\u5385","\u5C0F\u653E\u6620\u5BA4","\u5C0F\u59DC","\u653E\u6620\u8001\u80F6\u7247","\u94F6\u5E55\u4E0A\u662F\u8001\u5382\u7B2C\u4E00\u6B21\u5F00\u7089\u7684\u5F71\u50CF\u3002","\u80F6\u7247"],["\u6C11\u5C45","\u804C\u5DE5\u5BBF\u820D","\u8BB8\u5E08\u5085","\u6536\u542C\u591C\u8BDD","\u5BBF\u820D\u5899\u4E0A\u8D34\u7740\u591C\u73ED\u8868\uFF0C\u6696\u6C14\u7247\u70D8\u7740\u68C9\u624B\u5957\u3002","\u624B\u5957"],["\u8BCA\u5BA4","\u536B\u751F\u6240","\u767D\u62A4\u58EB","\u76D8\u70B9\u7EB1\u5E03","\u5C0F\u836F\u7BB1\u91CC\u538B\u7740\u597D\u51E0\u5C01\u624B\u5199\u7684\u611F\u8C22\u4FE1\u3002","\u7EA2\u5341\u5B57"],["\u503C\u73ED\u5BA4","\u5C45\u59D4\u4F1A","\u6797\u4E3B\u4EFB","\u67E5\u770B\u901A\u77E5","\u5E74\u591C\u996D\u51D1\u684C\u7684\u540D\u5355\u4E0A\u53C8\u591A\u4E86\u4E24\u4E2A\u540D\u5B57\u3002","\u7EA2\u7EB8"],["\u7535\u8BDD\u5C40","\u90AE\u7535\u6240","\u674E\u5E08\u5085","\u5206\u62E3\u5BB6\u4E66","\u90AE\u6233\u4ECE\u5929\u5357\u6D77\u5317\u6765\uFF0C\u4FE1\u5C01\u4E0A\u8D34\u7684\u90FD\u662F\u4E00\u679A\u5C0F\u5C0F\u7684\u864E\u3002","\u90AE\u7968"],["\u5546\u5E97","\u526F\u98DF\u5E97","\u6885\u59D0","\u79F0\u534A\u65A4\u74DC\u5B50","\u94C1\u76AE\u6876\u521A\u63ED\u5F00\uFF0C\u7092\u74DC\u5B50\u7684\u9999\u5473\u5C31\u98D8\u5230\u4E86\u8857\u4E0A\u3002","\u79E4\u7823"]],s1=["\u5317\u5C97","\u5DE5\u519C","\u4E1C\u98CE","\u7EA2\u65D7","\u65B0\u5B89","\u5357\u5C97","\u5382\u524D","\u5EFA\u8BBE"],kt=[];for(let e of[-60,-20,20,60])for(let t of[-60,-20,20,60]){let n=e===-20&&t===-60?7:e===60&&t===-20?5:-1;for(let i=0;i<(n>=0?1:4);i++){let s=n>=0?n:i1[[e,t]]?.[i]??-1,r=i<2?1:-1,o=kt.length,a=n>=0?e:e+(i%2?4.18:-4.18),c=t+r*(n>=0?7.96:7.94),[l,u,h,f,d,x]=s<0?hd[o%hd.length]:[ld[s][0],pt[s].name,...ld[s].slice(1)],g=s1[(t+60)/20+(r>0?1:0)]+"\u8857 "+(Math.round(a)+70)+" \u53F7",p=s<0?g.slice(0,2)+u:u;kt.push({key:o,bx:e,bz:t,id:s,face:r,x:a,z:c,big:n>=0,kind:l,name:p,host:h,task:f,line:d,stamp:x,address:g,approach:{x:Math.round(a),z:Math.round(c+r*3),frontX:a,name:p,key:o}})}}var ud=kt.length,r1=[["\u677E\u6797\u5C0F\u533A","\u6C11\u5C45","\u95E8\u536B\u5218\u53D4","\u6536\u542C\u8BC4\u4E66","\u7EA2\u7A97\u82B1\u6620\u5728\u642A\u74F7\u8336\u76D8\u4E0A\u3002","\u7A97\u82B1"],["\u677E\u5317\u5C0F\u5B66","\u5B66\u6821","\u987E\u8001\u5E08","\u7FFB\u5F00\u7EC3\u4E60\u518C","\u6700\u540E\u4E00\u9875\u753B\u7740\u6C5F\u8FB9\u7684\u51B0\u6ED1\u68AF\u3002","\u7C89\u7B14"],["\u7EA2\u65D7\u65E9\u5E02","\u5546\u5E97","\u7530\u5A76","\u6253\u5F00\u679C\u7BB1","\u51BB\u68A8\u5728\u51B7\u6C34\u91CC\u7ED3\u51FA\u4E00\u5C42\u8584\u51B0\u3002","\u51BB\u68A8"],["\u6C7D\u8F66\u884C","\u8F66\u95F4","\u9F50\u5E08\u5085","\u8BD5\u8F66\u5E8A","\u8001\u5E08\u5085\u542C\u53D1\u52A8\u673A\u7684\u58F0\u97F3\u5C31\u77E5\u9053\u8BE5\u6362\u54EA\u6839\u76AE\u5E26\u4E86\u3002","\u8F66\u94A5\u5319"],["\u6C5F\u666F\u82B1\u56ED","\u6C11\u5C45","\u7BA1\u7406\u5458\u4F55\u59D0","\u8C03\u597D\u5E7F\u64AD","\u9694\u7740\u53CC\u5C42\u7A97\u4E5F\u80FD\u542C\u89C1\u6865\u4E0A\u7684\u5217\u8F66\u3002","\u6C5F\u666F"],["\u6C5F\u7554\u51B0\u573A","\u5019\u8F66\u5BA4","\u66F2\u6559\u7EC3","\u770B\u5708\u901F\u8868","\u6728\u724C\u4E0A\u5BC6\u5BC6\u9EBB\u9EBB\u5730\u5199\u6EE1\u4E86\u5B69\u5B50\u4EEC\u7684\u540D\u5B57\u3002","\u51B0\u5200"],["\u6EE8\u6C5F\u5C0F\u94FA","\u5546\u5E97","\u5E97\u5458\u6768\u59D0","\u6574\u7406\u8D27\u67B6","\u67DC\u53F0\u91CC\u7559\u7740\u7B2C\u4E00\u7B14\u751F\u610F\u7684\u624B\u5199\u5C0F\u7968\u3002","\u8D26\u672C"],["\u677E\u82B1\u6C5F","\u5019\u8F66\u5BA4","\u8239\u5DE5\u97E9\u53D4","\u7FFB\u770B\u8F6E\u6E21\u8868","\u5C01\u6C5F\u4E86\uFF0C\u552E\u7968\u5458\u628A\u660E\u5E74\u7B2C\u4E00\u73ED\u8239\u5708\u4E86\u8D77\u6765\u3002","\u8239\u7968"]];for(let[e,[t,n,i,s,r,o]]of r1.entries()){let a=e%4*40-60,c=e<4?-1:1,l=100+c*7.94,u=kt.length,h=pt.length,f={x:a,z:100+c*11,frontX:a,name:t,key:u};pt.push({x:a,z:f.z,frontX:a,name:t,sign:h===21?"\u677E \u82B1 \u6C5F \u7801 \u5934":Array.from(t).join(" ")}),kt.push({key:u,id:h,bx:a,bz:100,x:a,z:l,face:c,kind:n,host:i,task:s,line:r,stamp:o,approach:f,name:t,big:!0,address:(c<0?"\u7EA2\u65D7\u8857 ":"\u6EE8\u6C5F\u8DEF ")+(a+72)+" \u53F7"})}function Yn(e){return e.drive||e.inside?null:kt.find(t=>Math.abs(e.x-t.x)<(t.big?8:4.15)&&(e.z-t.z)*t.face>0&&(e.z-t.z)*t.face<5.61)}function dc(e,t,n){return e===20&&t===-20&&n===0?-1.126:-9.782}var Or={x:-73.67,z:-17.4,angle:0,w:1.31,l:4.78};var $h=["\u51AC","\u6625","\u590F","\u79CB"],kr=["\u9664\u5915","\u6625\u8282","\u8D70\u4EB2\u65E5","\u5143\u5BB5\u8282","\u5F00\u6C5F","\u6625\u5206","\u8C37\u96E8","\u8E0F\u9752","\u7AEF\u5348\u8282","\u5C0F\u6691","\u76DB\u590F","\u7ACB\u79CB\u524D","\u767D\u9732","\u79CB\u5206","\u4E2D\u79CB\u8282","\u971C\u964D"],Sn=e=>Math.floor(e.minutes/1440),Ln=e=>Sn(e)%16,Dn=e=>Math.floor(Ln(e)/4),re=e=>Dn(e)===0,o1=[["\u96EA","\u6674","\u96EA","\u96EA"],["\u6674","\u96EA","\u6674","\u6674"],["\u96EA","\u9634","\u96EA","\u6674"],["\u9634","\u96EA","\u6674","\u6674"],["\u96FE","\u6674","\u9634","\u6674"],["\u6674","\u6674","\u96E8","\u9634"],["\u96E8","\u96E8","\u6674","\u96FE"],["\u96FE","\u6674","\u6674","\u6674"],["\u6674","\u6674","\u6674","\u6674"],["\u96E8","\u6674","\u96F7\u96E8","\u96E8"],["\u6674","\u9634","\u96E8","\u6674"],["\u96FE","\u96F7\u96E8","\u6674","\u6674"],["\u6674","\u96FE","\u6674","\u6674"],["\u9634","\u6674","\u96E8","\u96FE"],["\u96FE","\u6674","\u6674","\u6674"],["\u96FE","\u9634","\u6674","\u9634"]],Ke=e=>o1[Ln(e)][Math.floor(e.minutes/360)%4],Kh=e=>Ke({minutes:e.minutes+360}),zr=e=>[0,1,3,8,14].includes(Ln(e))?kr[Ln(e)]:"",Ii=e=>!re(e)&&Ke(e)!=="\u96F7\u96E8",Br=e=>$h[Dn(e)]+" \xB7 "+kr[Ln(e)]+"\u3000"+Ke(e);function $s(e){e.block.boat&&(delete e.block.wake,delete e.block.boat,Object.assign(e,{x:60,z:127,angle:Math.PI,runup:0}))}function fd(e){return e.inside||e.drive||e.heat||!Ii(e)||e.block.boat||Math.hypot(e.x-60,e.z-111)>9?!1:(e.block.boat=!0,e.block.arrival=e.time,Object.assign(e,{x:57,z:137,angle:-Math.PI/2,runup:0}),!0)}function dd(e,t,n,i){let s=Math.hypot(t,n);if(!s)return;e.block.wake=e.time,e.angle=Math.atan2(t,n);let r=Ke(e)==="\u96FE"?6:10;e.x=Math.max(-74,Math.min(74,e.x+r*i*t/s)),e.z=Math.max(131,Math.min(154,e.z+r*i*n/s))}function Yo(e){if(e.block.boat&&!Ii(e))return $s(e),"\u6C5F\u9762\u505C\u822A\uFF0C\u8239\u5BB6\u9001\u4F60\u56DE\u4E86\u5CB8\u8FB9\u3002";if(!re(e)&&(delete e.block.race,e.z>=128&&!e.block.boat))return e.z=127,"\u6C5F\u9762\u89E3\u51BB\uFF0C\u5DF2\u56DE\u5230\u5CB8\u8FB9\u3002"}function pc(e){let t=Sn(e),n=e.block;if(n.invite?.day!==t&&delete n.invite,n.invite||n.called===t||e.minutes%1440<420||e.minutes%1440>=1320||e.heat||e.inside||e.drive&&e.duty?.signal||n.race||n.boat||["act","chase"].includes(e.duty?.phase))return;let i=[0,1,8,3,6,11,4,9],s=e.met.length&&t%4!==2?e.met[t%e.met.length]:i[t%i.length],r=["meal","visit",re(e)?"snow":"fish"][t%3];return n.invite={day:t,id:s,kind:r,place:{meal:8,visit:n.home,snow:19,fish:21}[r]},n.called=t,n.invite}var je=Sn,me=(e,t)=>!e.heat&&!["act","chase"].includes(e.duty?.phase)&&(e.inside?kt[e.inside.key].id===t:Math.hypot(e.x-pt[t].x,e.z-pt[t].z)<(e.drive?6:5.4)),$i=[{name:"\u5DE5\u4F5C\u7528\u8F66",speed:16},{name:"\u67A3\u7EA2\u65C5\u884C\u8F66",speed:18,color:9840678,price:68,load:4},{name:"\u677E\u84DD\u8F7F\u8F66",speed:22,color:2119030,price:112}],Ks={14:54,18:138},mc=["\u6696\u7095\u7EA2","\u677E\u67CF\u7EFF","\u975B\u84DD\u82B1\u5E03"],Vr=["\u51BB\u68A8","\u7CD6\u846B\u82A6","\u70ED\u8C46\u6D46"];function jh(e){e.block??={owned:[],home:14,decor:{},car:0,garage:{},friends:{},shifts:{},shop:null,best:0};for(let t of e.met||[])e.block.friends[t]||(e.block.friends[t]={points:e.sent?.includes(t)?3:1})}var Ae=e=>e.inside&&kt[e.inside.key].id===e.block?.home,Hr=(e,t)=>Number.isFinite(t)&&t>=0&&e.cash>=t;function pd(e,t){let n=e.block;return!me(e,t)||!Ks[t]||n.owned.includes(t)||!Hr(e,Ks[t])?!1:(e.cash-=Ks[t],n.owned.push(t),n.home=t,!0)}function md(e,t){return!me(e,t)||!(t===14||e.block.owned.includes(t))?!1:(e.block.home=t,!0)}function xd(e,t){let n=e.block;return!Ae(e)||!n.owned.includes(n.home)||!mc[t]?!1:(n.decor[n.home]=t,!0)}function li(e){return e.block?.car?$i[e.block.car].name:e.role===0?"\u8B66\u8F66":"\u51FA\u79DF\u8F66"}function xc(e,t,n=!1){let i=e.block,s=$i[t];if(!s||e.heat||e.inside||["chase","act"].includes(e.duty?.phase)||i.car===t||t!==0&&!me(e,17)&&!me(e,i.home))return!1;if(t!==0&&i.garage[t]==null){if(!n||!me(e,17)||!Hr(e,s.price))return!1;e.cash-=s.price,i.garage[t]=100}return i.garage[i.car]=e.condition,i.car=t,e.condition=i.garage[t]??100,!0}function gd(e,t,n){let i=e.block,s=e.minutes%1440/60,r={16:[5,11,28],15:[8,17,32],21:[0,24,20]}[t];return!r||!me(e,t)||s<r[0]||s>=r[1]||!n||i.shifts[t]===je(e)?0:(i.shifts[t]=je(e),e.cash+=r[2],e.rep++,r[2])}var Gr=e=>e%3;function ms(e,t){return e.block.friends[t]??{points:0}}function Qh(e){return e>=9?"\u77E5\u5DF1":e>=5?"\u597D\u53CB":e>=3?"\u719F\u4EBA":e>=1?"\u70B9\u5934\u4E4B\u4EA4":"\u521D\u89C1"}function js(e,t,n){if(!e.block||!Number.isInteger(t)||t<0||t>=36)return;e.met.includes(t)||e.met.push(t);let i=e.block.friends[t]??={points:0};i.points<9&&i.points+n>=9&&(e.kits++,e.rep+=2),i.points+=n}function gc(e,t,n,i){let s=ms(e,t);if(!s.points||e.heat||e.duty?.phase==="chase"||s[n]===je(e))return!1;let r=1;if(n==="gift"){if(!Vr[i]||!Hr(e,4))return!1;r=Gr(t)===i?2:1,e.cash-=4,s.present=i}else if(n==="invite"){if(!Ae(e)||s.points<5||e.block.visitDay===je(e))return!1;e.block.visitDay=je(e),e.inside.guest=t,r=2,e.rep++}else if(n!=="call")return!1;return js(e,t,r),s[n]=je(e),!0}var Un=Vr,_c=[4,6,8],Jo=["\u8001\u8857\u679C\u94FA","\u51B0\u7CD6\u5C0F\u5C4B","\u6C5F\u7554\u8C46\u574A"],tu=e=>(je(e)+1)%3,vc=e=>Object.values(e.block.friends).filter(t=>t.points>=5).length;function _d(e){return!me(e,20)||e.block.shop||!Hr(e,38)?!1:(e.cash-=38,e.block.shop={stock:[4,4,4],price:1,receipts:0,total:0,sales:0,cost:0,next:Math.floor(e.minutes/30)+1,brand:0,level:1},!0)}function Zo(e){return 6+($i[e.block.car].load||0)}function vd(e,t){let n=e.block.shop,i=me(e,16)&&e.minutes%1440>=300&&e.minutes%1440<660;if(!n||!Un[t]||!me(e,20)&&!i)return!1;let s=Zo(e)*(i?1:2);return!Hr(e,s)||n.stock[t]+Zo(e)>24*n.level?!1:(e.cash-=s,n.cost+=s,n.stock[t]+=Zo(e),!0)}function yd(e){let t=e.block.shop;return!t||!me(e,20)||t.level!==1||!Hr(e,55)?!1:(e.cash-=55,t.level=2,!0)}function Md(e){let t=e.block.shop;if(!t||!me(e,20)||!t.receipts)return 0;let n=t.receipts;return t.receipts=0,e.cash+=n,n}function eu(e,t){let n=e.block.shop,i=Gr(t);return!n||!e.met.includes(t)||ms(e,t).points<5||n.order||n.orderDay===je(e)||n.stock[i]<2?!1:(n.stock[i]-=2,n.order={id:t,item:i},!0)}function bd(e){let t=e.block.shop;if(!t?.order||!me(e,20))return!1;let{id:n,item:i}=t.order,s=ms(e,n).points>=9?20:16;return t.total+=s,t.sales+=2,t.receipts+=s,t.last="\u8857\u574A\u9884\u8BA2 \xB7 "+Un[i]+" \xD7 2\u3000\uFF0B"+s+" \u5143",t.orderDay=je(e),delete t.order,js(e,n,1),!0}function nu(e){let t=e.block?.shop;if(!t||e.minutes<t.next*30)return;let n=Math.min(2,vc(e));for(;t.next*30<=e.minutes;){let i=t.next++,s=i%48/2;if(s<6||s>=22)continue;let r=(Math.floor(i/48)+1)%3,o=i%2?r:i/2%3;if((i*7+Math.floor(i/48))%5+n+(o===r?1:0)+(o===t.brand?1:0)<t.price*2)continue;let c=Math.min(t.stock[o],t.level+(t.price===0?1:0)+(n===2?1:0));if(!c)continue;t.stock[o]-=c;let l=_c[t.price]*c;t.total+=l,t.receipts+=l,t.sales+=c,t.last=Un[o]+" \xD7 "+c+"\u3000\uFF0B"+l+" \u5143"}}var Zn=[[-20,132],[-31,140],[-20,149],[-5,148],[4,140],[-6,132],[-20,132]].map(([e,t],n)=>({x:e,z:t,name:"\u51B0\u65D7 "+(n+1)}));function Sd(e){return!re(e)||e.drive||e.inside||!me(e,19)||e.block.race?!1:(e.block.race={next:0,time:0},!0)}function wd(e,t){let n=e.block,i=n?.race;if(!i)return;if(e.drive||e.heat||e.inside||e.z<100){delete n.race;return}i.next&&(i.time+=t);let s=Zn[i.next];if(Math.hypot(e.x-s.x,e.z-s.z)>2.4||++i.next<Zn.length)return;let r=Math.round(i.time*10)/10,o=n.shifts[19]!==je(e)?r<14?35:24:0;return n.shifts[19]=je(e),e.cash+=o,n.best=n.best?Math.min(n.best,r):r,delete n.race,"\u6ED1\u5B8C\u4E00\u5708\uFF01"+r+" \u79D2\u3000\u6700\u4F73 "+n.best+" \u79D2"+(o?"\u3000\u5956\u91D1 "+o+" \u5143":"")}var Jn=[{id:"song",name:"\u6CA1\u6709\u5531\u5B8C\u7684 B \u9762",icon:"tape",start:9,voice:"\u8BDD\u52A1\u5458\u5C0F\u4E54",pitch:"\u516C\u7528\u7535\u8BDD\u65E0\u4EBA\u63A5\u542C\uFF0C\u542C\u7B52\u91CC\u5374\u6709\u4E00\u67B6\u624B\u98CE\u7434\u3002",intro:`\u300C\u4F60\u542C\uFF0C\u66F2\u5B50\u5230\u8FD9\u513F\u5C31\u65AD\u4E86\u3002\u5341\u516B\u5E74\u524D\uFF0C\u4E94\u4E2A\u591C\u73ED\u5DE5\u4EBA\u628A\u6B4C\u5F55\u5728\u4E00\u76D8\u5E26\u5B50\u4E0A\uFF0C\u7EA6\u597D\u6563\u4F19\u90A3\u5929\u8C01\u4E5F\u4E0D\u8BB8\u54ED\u3002\u300D

\u5C0F\u4E54\u7FFB\u8FC7\u78C1\u5E26\u3002\u80CC\u9762\u53EA\u5199\u4E86\u56DB\u4E2A\u5B57\uFF0C\u7559\u7ED9\u540E\u6765\u3002`,paths:[["\u627E\u5C0F\u5B5F\u542C\u65E7\u58F0\u8F68",1,"\u5C0F\u5B5F\u628A\u5F55\u50CF\u673A\u642C\u5230\u7A97\u53E3\u3002\u96EA\u82B1\u5C4F\u91CC\uFF0C\u4E00\u4E2A\u59D1\u5A18\u7AD9\u5728\u53F0\u4FA7\u6BD4\u624B\u52BF\u3002\u6BCF\u6BD4\u4E00\u6B21\uFF0C\u624B\u98CE\u7434\u5C31\u54CD\u4E00\u58F0\u3002\u6700\u540E\u5979\u671D\u955C\u5934\u62DB\u4E86\u62DB\u624B\u3002"],["\u53BB\u5BB6\u5C5E\u9662\u627E\u5439\u7434\u7684\u4EBA",11,"\u5F20\u5927\u7237\u7684\u5C0F\u624B\u6307\u5DF2\u7ECF\u4F38\u4E0D\u76F4\u4E86\u3002\u4ED6\u7528\u52FA\u5B50\u6572\u7740\u642A\u74F7\u7F38\uFF0C\u505C\u5728\u6700\u540E\u4E00\u62CD\u3002\u300C\u8F6E\u5230\u4F60\u63A5\u4E86\u3002\u6211\u95FA\u5973\u4E5F\u662F\u6253\u8FD9\u513F\u5B66\u7684\u3002\u300D"]],task:"tape",ends:[["\u7559\u4E0B\u539F\u58F0\u548C\u4F60\u7684\u5C3E\u594F","\u5408\u594F\u5E26","\u5C0F\u4E54\u6309\u4E0B\u514D\u63D0\u3002\u5F20\u5927\u7237\u8F7B\u8F7B\u63A5\u4E0A\u6700\u540E\u4E00\u62CD\uFF0C\u628A\u7535\u8BDD\u90A3\u5934\u7684\u5973\u513F\u9017\u7B11\u4E86\u3002","\u7535\u8BDD\u4EAD\u6302\u8D77\u542C\u6B4C\u724C\uFF0C\u53EF\u4EE5\u968F\u65F6\u6539\u5F55\u5C3E\u594F\u3002",6,4,"\u5408\u594F\u70B9\u64AD","\u7434\u58F0\u662F\u8001\u5F20\u7684\uFF0C\u6700\u540E\u90A3\u4E00\u5C0F\u6BB5\u662F\u4F60\u5F39\u7684\u5427\uFF1F"],["\u526A\u6210\u65B0\u66F2\uFF0C\u4EA4\u7ED9\u591C\u73ED\u5E7F\u64AD","\u70B9\u6B4C\u5E26","\u4E0B\u4E00\u73ED\u8F66\u8FDB\u7AD9\uFF0C\u53F8\u673A\u8DDF\u7740\u65B0\u66F2\u6572\u4E86\u4E24\u4E0B\u65B9\u5411\u76D8\u3002\u540E\u6765\u6BCF\u8D9F\u591C\u8F66\u5F00\u95E8\uFF0C\u90FD\u4F1A\u5148\u54CD\u8D77\u8FD9\u516B\u4E2A\u97F3\u3002","\u70B9\u6B4C\u53F0\u4E0A\u7EBF\uFF0C\u6536\u5230\u7B2C\u4E00\u7B14\u7A3F\u8D39\u3002",25,1,"\u591C\u73ED\u70B9\u6B4C","\u521A\u624D\u8F66\u4E0A\u90A3\u66F2\u5B50\uFF0C\u5B69\u5B50\u4E00\u8DEF\u54FC\u5230\u4E86\u5BB6\u3002"]]},{id:"lamp",name:"\u5382\u95E8\u53E3\u7684\u5317\u6781\u661F",icon:"star",start:3,voice:"\u673A\u4FEE\u5DE5\u5927\u52C7",pitch:"\u8001\u5382\u7684\u661F\u706F\u62C6\u4E86\u3002\u6709\u4EBA\u8FD8\u9760\u5B83\u8BA4\u56DE\u5BB6\u7684\u8DEF\u3002",intro:`\u5927\u52C7\u62B1\u7740\u4E00\u9897\u94C1\u76AE\u661F\u3002\u706F\u80CC\u540E\u523B\u7740\u4E94\u4E2A\u540D\u5B57\u3002

\u300C\u4EE5\u524D\u6211\u5988\u4E0B\u591C\u73ED\uFF0C\u9694\u7740\u534A\u4E2A\u57CE\u770B\u89C1\u8FD9\u9897\u661F\uFF0C\u5C31\u77E5\u9053\u8FD8\u6709\u8F66\u3002\u5982\u4ECA\u5382\u724C\u8981\u6362\uFF0C\u8F66\u7AD9\u4E5F\u632A\u4E86\u3002\u54B1\u628A\u706F\u6302\u54EA\u513F\uFF1F\u300D`,paths:[["\u53BB\u94F8\u9020\u8F66\u95F4\u627E\u65E7\u706F\u5EA7",7,"\u9A6C\u5E08\u5085\u62FF\u51FA\u4E00\u4E2A\u642A\u74F7\u76D2\u3002\u91CC\u9762\u4E94\u4E2A\u5C0F\u706F\u6CE1\uFF0C\u6BCF\u4E2A\u90FD\u7528\u4E00\u5F20\u65E7\u8C31\u5B50\u5305\u7740\u3002\u4ED6\u628A\u63A5\u7EBF\u56FE\u8D34\u5728\u5DE5\u5177\u7BB1\u4E0A\u3002"],["\u5411\u516C\u4EA4\u603B\u7AD9\u501F\u4E00\u5757\u7535\u74F6",12,"\u80E1\u59D0\u6307\u4E86\u6307\u8F66\u5E93\u91CC\u6700\u540E\u4E00\u8F86\u7535\u8F66\u3002\u300C\u6765\uFF0C\u8BD5\u8BD5\u8FD9\u5757\u7535\u74F6\u3002\u7B2C\u4E00\u8D9F\u591C\u73ED\u5C31\u662F\u5B83\u8DD1\u7684\u3002\u522B\u628A\u6B63\u8D1F\u63A5\u53CD\u55BD\u3002\u300D"]],task:"grid",ends:[["\u8BA9\u5B83\u7167\u7740\u4FEE\u8F66\u94FA\u7684\u591C\u73ED","\u957F\u660E\u706F","\u7B2C\u4E00\u4F4D\u8FDB\u95E8\u7684\u5BA2\u4EBA\u662F\u63A8\u8F66\u7684\u8001\u592A\u592A\u3002\u5927\u52C7\u7ED9\u8F66\u8F74\u70B9\u4E86\u6CB9\uFF0C\u6CA1\u6536\u94B1\u3002\u300C\u6211\u5988\u4EE5\u524D\u4E5F\u8FD9\u4E48\u63A8\u7740\u6211\u8D70\u3002\u300D","\u4FEE\u8F66\u94FA\u901A\u5BB5\u8425\u4E1A\uFF0C\u672C\u89D2\u8272\u68C0\u4FEE\u514D\u8D39\u3002",0,5,"\u901A\u5BB5\u68C0\u4FEE","\u534A\u591C\u65AD\u94FE\u5B50\u4E5F\u4E0D\u6015\u4E86\uFF0C\u770B\u89C1\u661F\u661F\u5C31\u80FD\u4FEE\u8F66\u3002"],["\u7ED9\u603B\u7AD9\u505A\u4E00\u76CF\u7B49\u8F66\u706F","\u5019\u8F66\u706F","\u80E1\u59D0\u628A\u7AD9\u724C\u5F80\u706F\u4E0B\u632A\u4E86\u4E24\u6B65\u3002\u672B\u73ED\u8F66\u5DF2\u7ECF\u5F00\u8D70\uFF0C\u6709\u4EBA\u5374\u5728\u5149\u5E95\u4E0B\u7ED9\u5B69\u5B50\u8BFB\u5B8C\u4E86\u4E00\u6574\u672C\u8FDE\u73AF\u753B\u3002","\u603B\u7AD9\u70B9\u4EAE\u661F\u706F\uFF0C\u9886\u5230\u4E00\u7B14\u5B89\u88C5\u8D39\u3002",22,2,"\u661F\u5149\u5019\u8F66","\u90A3\u9897\u661F\u4E00\u4EAE\uFF0C\u8F66\u7AD9\u770B\u7740\u5C31\u50CF\u4E2A\u5BB6\u3002"]]},{id:"table",name:"\u7B2C\u516D\u628A\u6905\u5B50",icon:"bowl",start:8,voice:"\u738B\u5927\u5A18",pitch:"\u4E94\u4E2A\u4EBA\u6563\u4F19\uFF0C\u4E3A\u4EC0\u4E48\u6BCF\u5E74\u90FD\u6446\u516D\u53CC\u7B77\u5B50\uFF1F",intro:`\u738B\u5927\u5A18\u4ECE\u56F4\u88D9\u91CC\u638F\u51FA\u4E00\u5F20\u8D4A\u8D26\u6761\u3002\u5341\u516B\u5E74\u524D\u7684\u5E74\u591C\u996D\uFF0C\u516D\u76D8\u997A\u5B50\uFF0C\u4E94\u4E2A\u4EBA\u7B7E\u4E86\u540D\u3002\u7B2C\u516D\u884C\u753B\u4E86\u4E2A\u5C0F\u5C0F\u7684\u5341\u5B57\u3002

\u300C\u90A3\u4F4D\u6BCF\u56DE\u90FD\u6765\u4E0D\u53CA\u5403\uFF0C\u5927\u4F19\u513F\u8BF4\uFF0C\u4ECA\u5E74\u548B\u4E5F\u5F97\u628A\u5979\u7559\u4E0B\u3002\u300D`,paths:[["\u62FF\u7740\u8D4A\u8D26\u6761\u53BB\u533B\u9662",6,"\u738B\u5927\u592B\u89E3\u5F00\u68C9\u8884\uFF0C\u9732\u51FA\u767D\u5927\u8902\u3002\u300C\u90A3\u4F1A\u513F\u6709\u4E2A\u5B69\u5B50\u53D1\u9AD8\u70E7\u3002\u6211\u80CC\u4ED6\u8D70\u65F6\uFF0C\u53EA\u542C\u89C1\u90A3\u7FA4\u4EBA\u8FD8\u5728\u5531\u3002\u300D\u5979\u628A\u624B\u4F38\u8FDB\u515C\u91CC\uFF0C\u638F\u51FA\u4E00\u53CC\u6CA1\u62C6\u5C01\u7684\u7B77\u5B50\u3002"],["\u95EE\u5C0F\u5356\u90E8\u8C01\u4E70\u8D70\u4E86\u918B",2,"\u5170\u59E8\u7FFB\u51FA\u90A3\u5E74\u7684\u6D41\u6C34\u8D26\u3002\u300C\u6BCF\u5E74\u8FD9\u4E2A\u70B9\u513F\uFF0C\u533B\u9662\u90FD\u6765\u62FF\u516D\u74F6\u918B\u3002\u7B49\u4E0D\u5230\u5979\uFF0C\u5927\u4F19\u513F\u5C31\u7AEF\u7740\u997A\u5B50\u5F80\u6025\u8BCA\u5BA4\u8DD1\u5457\u3002\u300D"]],ends:[["\u7559\u4E00\u9505\u7ED9\u665A\u5F52\u7684\u4EBA","\u6696\u591C\u996D\u7968","\u738B\u5927\u592B\u5230\u5E97\u5DF2\u7ECF\u8FC7\u4E86\u96F6\u70B9\u3002\u7089\u5B50\u4E0A\u8FD8\u5750\u7740\u4E00\u9505\u6C34\uFF0C\u8001\u670B\u53CB\u4EEC\u8FD8\u5728\u7B49\u5979\u3002\u4ECA\u5E74\uFF0C\u7EC8\u4E8E\u662F\u516D\u53CC\u7B77\u5B50\u4E00\u8D77\u52A8\u4E86\u3002","\u997A\u5B50\u9986\u901A\u5BB5\u7559\u996D\uFF0C\u514D\u8D39\u6062\u590D\u5065\u5EB7\u3002",2,5,"\u591C\u73ED\u7559\u996D","\u6211\u8BF4\u4E0D\u8981\u849C\uFF0C\u5927\u5A18\u8FD8\u8BB0\u5F97\u3002\u5341\u516B\u5E74\u5566\u3002"],["\u548C\u5927\u5A18\u5408\u4F19\u652F\u8D77\u591C\u644A","\u642A\u74F7\u94B1\u5323","\u5927\u5A18\u628A\u7B2C\u516D\u628A\u6905\u5B50\u642C\u5230\u644A\u5916\uFF0C\u7ED9\u503C\u591C\u7684\u4EBA\u6B47\u811A\u3002\u7B2C\u4E00\u7897\u662F\u738B\u5927\u592B\u4E70\u7684\uFF0C\u5979\u638F\u4E86\u94B1\uFF0C\u504F\u8BF4\u4EE5\u540E\u5F97\u7BA1\u5206\u7EA2\u3002","\u997A\u5B50\u9986\u95E8\u524D\u5F00\u644A\uFF0C\u6BCF\u4E2A\u6E38\u620F\u65E5\u53EF\u9886 8 \u5143\u3002",8,2,"\u591C\u5E02\u6C34\u997A","\u4F60\u4EEC\u644A\u513F\u7684\u9178\u83DC\u9985\uFF0C\u6211\u6392\u4E24\u904D\u961F\u90FD\u4E50\u610F\u3002"],["\u628A\u644A\u8F66\u63A5\u5230\u957F\u660E\u706F\u4E0B","\u6D41\u52A8\u7076\u53F0","\u5927\u52C7\u628A\u706F\u7EBF\u5F15\u5230\u8F66\u68DA\u3002\u521A\u51FA\u6025\u8BCA\u7684\u738B\u5927\u592B\u6525\u7740\u70ED\u7897\uFF0C\u624B\u7EC8\u4E8E\u4E0D\u6296\u4E86\u3002\u300C\u4E0B\u56DE\u522B\u7B49\u6211\u4E86\uFF0C\u5E26\u4E0A\u9505\u6765\u627E\u6211\u3002\u300D","\u591C\u644A\u548C\u7559\u996D\u540C\u65F6\u5F00\u653E\u3002",0,6,"\u6D41\u52A8\u997A\u5B50\u94FA","\u73B0\u5728\u4E00\u5230\u4EA4\u73ED\uFF0C\u5927\u5BB6\u4F19\u513F\u90FD\u51FA\u6765\u627E\u90A3\u53E3\u9505\u3002"]],extra:["lamp",0,"\u4FEE\u8F66\u94FA\u7684\u957F\u660E\u706F"]},{id:"print",name:"\u88AB\u88C1\u6389\u7684\u534A\u5F20\u8138",icon:"paper",start:10,voice:"\u62A5\u7AE5\u4EAE\u4EAE",pitch:"\u5408\u5F71\u91CC\u591A\u51FA\u4E00\u53EA\u624B\uFF0C\u7167\u7247\u80CC\u540E\u5C11\u4E86\u4E00\u4E2A\u540D\u5B57\u3002",intro:`\u300C\u53D4\uFF0C\u554A\u4E0D\uFF0C\u540C\u5FD7\uFF0C\u4F60\u770B\u3002\u300D\u4EAE\u4EAE\u4E3E\u8D77\u4E00\u5F20\u53D1\u9EC4\u7684\u5382\u62A5\u3002\u591C\u73ED\u4E50\u961F\u83B7\u5956\u7684\u5408\u5F71\u4E0A\uFF0C\u4E94\u4E2A\u4EBA\uFF0C\u5341\u4E00\u53EA\u624B\u3002

\u7F16\u8F91\u50AC\u4ED6\u5199\u4E00\u7BC7\u6000\u65E7\u7A3F\u3002\u62A5\u7EB8\u660E\u65E9\u5370\uFF0C\u8C01\u6765\u8BB2\u8FD9\u4EF6\u4E8B\uFF1F`,paths:[["\u770B\u6587\u5316\u5BAB\u7559\u4E0B\u7684\u5E95\u7247",0,"\u8001\u5468\u628A\u8D1F\u7247\u5BF9\u51C6\u95E8\u706F\u3002\u8FB9\u4E0A\u6709\u4E2A\u630E\u836F\u7BB1\u7684\u59D1\u5A18\uFF0C\u5979\u53EA\u9732\u4E86\u534A\u5F20\u8138\uFF0C\u5728\u66FF\u4E50\u961F\u6253\u62CD\u5B50\u3002\u300C\u5979\u4E0D\u60F3\u8BA9\u5BB6\u91CC\u4EBA\u770B\u89C1\u5979\u71AC\u591C\uFF0C\u8BA9\u6211\u628A\u5979\u88C1\u4E86\u3002\u300D"],["\u627E\u6D3E\u51FA\u6240\u67E5\u5931\u7269\u767B\u8BB0",4,"\u9648\u6240\u957F\u7FFB\u5230\u4E00\u4E5D\u4E03\u516B\u5E74\u7684\u51AC\u5929\u3002\u300C\u62FE\u5230\u836F\u7BB1\u4E00\u53EA\uFF0C\u5185\u88C5\u4E50\u8C31\u53CA\u9000\u70E7\u9488\u3002\u8BA4\u9886\u4EBA\u8981\u6C42\u4E0D\u8981\u767B\u62A5\u8868\u626C\u3002\u300D\u7EB8\u89D2\u4E0A\u5939\u7740\u4E00\u5F20\u7B7E\u540D\u7167\uFF0C\u53F3\u8FB9\u6298\u8FDB\u53BB\u4E86\u3002"]],ends:[["\u53EA\u767B\u90A3\u53EA\u6253\u62CD\u5B50\u7684\u624B","\u65E0\u540D\u526F\u520A","\u62A5\u7EB8\u5356\u5149\u4E86\u3002\u5F88\u591A\u4EBA\u5199\u4FE1\u6765\uFF0C\u8BF4\u90A3\u53EA\u624B\u50CF\u81EA\u5DF1\u7684\u6BCD\u4EB2\u3002\u4EAE\u4EAE\u628A\u6765\u4FE1\u8D34\u5728\u62A5\u4EAD\u4E0A\uFF0C\u7ED9\u6BCF\u4E00\u5C01\u90FD\u7559\u51FA\u4E86\u4F4D\u7F6E\u3002","\u62A5\u4EAD\u51FA\u73B0\u8857\u574A\u7559\u8A00\uFF0C\u6536\u5230\u7A3F\u8D39\u3002",18,2,"\u65E0\u540D\u526F\u520A","\u62A5\u4E0A\u90A3\u53EA\u624B\uFF0C\u591A\u50CF\u6211\u5988\u7ED9\u6211\u6396\u88AB\u89D2\u7684\u624B\u3002"],["\u64A4\u4E0B\u7A3F\u5B50\uFF0C\u529E\u4E00\u9762\u5F00\u653E\u7167\u5899","\u8857\u574A\u5F71\u96C6","\u7B2C\u4E00\u5F20\u8D34\u4E0A\u53BB\u7684\u662F\u8001\u5468\u81EA\u5DF1\u3002\u540E\u6765\u6709\u4EBA\u8D34\u4E86\u4E00\u5F20\u7A7A\u51F3\u5B50\uFF0C\u5E95\u4E0B\u5199\u7740\u300C\u5728\u5916\u5730\u7684\uFF0C\u4E5F\u7B97\u5408\u5F71\u4E86\u300D\u3002","\u62A5\u4EAD\u53D8\u6210\u9732\u5929\u5F71\u5C55\u3002",0,5,"\u8857\u574A\u5F71\u5C55","\u6211\u4E5F\u53BB\u8D34\u4E86\u4E00\u5F20\u3002\u90A3\u65F6\u6211\u8FD8\u6709\u4E00\u8111\u888B\u5934\u53D1\u3002"],["\u8BF7\u7B2C\u516D\u4F4D\u81EA\u5DF1\u5199\u4E0B\u540D\u5B57","\u7F72\u540D\u7279\u520A","\u738B\u5927\u592B\u63D0\u7B14\u53EA\u5199\u4E86\u4E24\u884C\u3002\u300C\u6211\u53EB\u738B\u7D20\u7434\u3002\u90A3\u5929\u6211\u6CA1\u4E0A\u53F0\uFF0C\u6563\u573A\u540E\u4ED6\u4EEC\u628A\u6574\u9996\u6B4C\u53C8\u7ED9\u6211\u5531\u4E86\u4E00\u904D\u3002\u300D","\u7279\u520A\u53D1\u884C\uFF0C\u738B\u7D20\u7434\u4EB2\u7B14\u7F72\u540D\u3002",16,5,"\u516D\u4EBA\u7279\u520A","\u738B\u5927\u592B\u90A3\u7BC7\u6587\u7AE0\uFF0C\u6211\u526A\u4E0B\u6765\u5939\u75C5\u5386\u672C\u91CC\u4E86\u3002"]],extra:["table",null,"\u7B2C\u516D\u628A\u6905\u5B50\u7684\u7ED3\u5C40"]},{id:"train",name:"\u96F6\u70B9\u96F6\u4E03\u5206",icon:"ticket",start:5,voice:"\u68C0\u7968\u5458\u5C0F\u5218",pitch:"\u6709\u4EBA\u6BCF\u5E74\u5BC4\u6765\u540C\u4E00\u5F20\u7AD9\u53F0\u7968\uFF0C\u4ECE\u6CA1\u4E0B\u8FC7\u8F66\u3002",intro:`\u5C0F\u5218\u9012\u8FC7\u6765\u4E00\u5C01\u4FE1\u3002\u91CC\u9762\u4E00\u5F20\u65E7\u7AD9\u53F0\u7968\uFF0C\u4E00\u628A\u5C0F\u94A5\u5319\u3002

\u300C\u5BC4\u4FE1\u4EBA\u53EB\u71D5\u5B50\uFF0C\u662F\u4E50\u961F\u91CC\u5E74\u7EAA\u6700\u5C0F\u7684\u3002\u5979\u8BF4\u53EA\u8981\u8FD8\u6709\u4EBA\u8BB0\u5F97\u6563\u573A\u7684\u65F6\u95F4\uFF0C\u5C31\u53BB\u5F00\u5BC4\u5B58\u7BB1\u3002\u300D`,paths:[["\u53BB\u8001\u6FA1\u5802\u770B\u5899\u4E0A\u7684\u8001\u949F",13,"\u6413\u6FA1\u5E08\u5085\u8BF4\u90A3\u5929\u6C34\u7BA1\u51BB\u88C2\uFF0C\u949F\u505C\u5728\u4E86\u5348\u591C\u8FC7\u4E03\u5206\u3002\u94A5\u5319\u80CC\u540E\u5199\u7740\u300C\u6309\u4E8C\u5341\u56DB\u5C0F\u65F6\u5236\uFF0C\u65F6\u5206\u5404\u4E24\u4F4D\uFF0C\u7F3A\u4F4D\u8865\u96F6\u300D\u3002"],["\u5411\u516C\u4EA4\u603B\u7AD9\u67E5\u52A0\u73ED\u8F66\u7968\u6839",12,"\u672B\u73ED\u8F66\u7684\u7968\u6839\u4E0A\u6709\u4E2A\u94C5\u7B14\u5370\u3002\u300C\u96F6\u70B9\u6574\u53C8\u7B49\u4E03\u5206\u949F\uFF0C\u7B49\u5F39\u7434\u90A3\u5BB6\u7684\u5C0F\u95FA\u5973\u3002\u300D\u94A5\u5319\u80CC\u540E\u523B\u7740\u300C\u5148\u65F6\u540E\u5206\uFF0C\u5404\u5360\u4E24\u4F4D\u300D\u3002"]],task:"dial",ends:[["\u628A\u7BB1\u91CC\u7684\u8F66\u7968\u5BC4\u7ED9\u71D5\u5B50","\u56DE\u7A0B\u7968","\u71D5\u5B50\u6CA1\u6765\u3002\u7B2C\u4E8C\u5929\u4E00\u65E9\uFF0C\u8F66\u7AD9\u5374\u6536\u5230\u4E00\u5F20\u65B0\u7684\u7968\u6839\u3002\u80CC\u9762\u662F\u4E2A\u5B69\u5B50\u6B6A\u6B6A\u626D\u626D\u7684\u5B57\u3002\u300C\u59E5\u7237\uFF0C\u4E0B\u6B21\u6211\u966A\u5988\u5988\u56DE\u6765\u3002\u300D","\u7AD9\u524D\u6302\u8D77\u5BB6\u4E66\uFF0C\u6536\u83B7\u4E00\u5F20\u56DE\u7A0B\u7968\u3002",4,4,"\u5BB6\u4E66\u4EE3\u5BC4","\u4ECA\u5E74\u6CA1\u7B49\u7740\u4EBA\uFF0C\u5012\u7B49\u6765\u4E86\u5916\u5B59\u5199\u7684\u7B2C\u4E00\u5C01\u4FE1\u3002"],["\u628A\u65E7\u7968\u7559\u4E0B\u529E\u4EA4\u6362\u644A","\u7968\u6839\u518C","\u6362\u7968\u7684\u4EBA\u6392\u5230\u51FA\u7AD9\u53E3\u3002\u4E00\u53CC\u5C0F\u624B\u628A\u521A\u4E0B\u8F66\u7684\u7968\u6839\u9012\u7ED9\u4F60\u3002\u300C\u6211\u5988\u8BF4\uFF0C\u8FD9\u5C31\u7B97\u7B7E\u5230\u4E86\u3002\u300D\u7968\u80CC\u4E0A\u753B\u7740\u4E00\u53EA\u71D5\u5B50\u3002","\u8F66\u7AD9\u5F00\u51FA\u6362\u7968\u644A\uFF0C\u6BCF\u4E2A\u6E38\u620F\u65E5\u53EF\u9886 6 \u5143\u3002",6,3,"\u65E7\u7968\u4EA4\u6362","\u4E00\u5F20\u5C0F\u5C0F\u7684\u8F66\u7968\uFF0C\u628A\u6211\u6362\u56DE\u4E86\u5341\u516B\u5C81\u3002"],["\u7528\u4FEE\u597D\u7684\u78C1\u5E26\u547C\u53EB\u7AD9\u53F0","\u8FD4\u573A\u5F55\u97F3","\u5E7F\u64AD\u91CC\u521A\u54CD\u8D77\u5C3E\u594F\uFF0C\u4E00\u4E2A\u5973\u58F0\u5C31\u63A5\u4E0A\u4E86\u548C\u58F0\u3002\u5F20\u5927\u7237\u4E3E\u8D77\u624B\u91CC\u7684\u642A\u74F7\u7F38\uFF0C\u8FDC\u8FDC\u5730\u671D\u51FA\u7AD9\u53E3\u6572\u4E86\u6700\u540E\u4E00\u4E0B\u3002","\u53EF\u5728\u8F66\u7AD9\u70B9\u64AD\u4F60\u7684\u5F55\u97F3\u3002",10,6,"\u7AD9\u53F0\u70B9\u6B4C","\u5979\u548C\u5979\u7238\u90A3\u4E24\u58F0\u5408\u594F\uFF0C\u542C\u5F97\u6211\u76F4\u8D77\u9E21\u76AE\u7599\u7629\u3002"]],extra:["song",null,"\u8865\u5B8C\u7684\u78C1\u5E26"]}],Pi=Object.fromEntries(Jn.map(e=>[e.id,e]));function iu(e){e.night??={pages:{},focus:null,tune:[],show:null}}var $n=(e,t)=>e.night?.pages[t],wn=(e,t)=>$n(e,t)?.end,Qe=e=>Jn.filter(t=>wn(e,t.id)!=null),Wr=(e,t,n)=>wn(e,t)===n,Xr=e=>Wr(e,"table",0)||Wr(e,"table",2),$o=e=>Wr(e,"lamp",0),Tn=e=>!e.heat&&!e.inside&&!["act","chase"].includes(e.duty?.phase);function Nn(e,t){if(t==="show")return 0;let n=Pi[t],i=$n(e,t);return i?.end!=null?t==="lamp"&&i.end===1?12:n.start:i?n.paths[i.path][1]:n.start}function yc(e,t){if(!t.extra)return!1;let[n,i]=t.extra;return i==null?wn(e,n)!=null:Wr(e,n,i)}function Kn(e,t){let n=pt[Nn(e,t)];return Tn(e)&&Math.hypot(e.x-n.x,e.z-n.z)<(e.drive?6.7:5.4)}function Td(e,t,n){let i=Pi[t];return!i?.paths[n]||$n(e,t)||!Kn(e,t)?!1:(e.night.pages[t]={path:n,solved:!i.task},e.night.focus=t,!0)}var su=10;function Ed(e,t){return e^[3,7,14,28,24][t]}var Ko=[0,2,3,2];function Ad(e,t,n){let i=$n(e,t);if(!i||i.solved||!Kn(e,t))return!1;let s=Pi[t].task;if(s==="tape"){if(!Array.isArray(n)||n.length!==8||!n.every(r=>Number.isInteger(r)&&r>=0&&r<=4)||!Ko.every((r,o)=>r===n[o]))return!1;e.night.tune=[...n]}else if(s==="grid"){if(n!==31)return!1}else if(s==="dial"){if(n!=="0007")return!1}else return!1;return i.solved=!0,!0}function Cd(e,t,n){let i=$n(e,t),s=Pi[t];if(!i?.solved||i.end!=null||!s.ends[n]||!Kn(e,t)||n===2&&!yc(e,s))return!1;i.end=n;let r=s.ends[n];return e.cash+=r[4],e.rep+=r[5],e.night.focus=null,!0}function ru(e,t){return t==="table"&&[1,2].includes(wn(e,t))?8:t==="train"&&Wr(e,t,1)?6:0}function Rd(e,t){let n=$n(e,t),i=Math.floor(e.minutes/1440),s=ru(e,t);return!s||!Kn(e,t)||n.paid===i?0:(n.paid=i,e.cash+=s,s)}function Id(e,t){return![0,1].includes(t)||Qe(e).length<3||!Kn(e,"show")?!1:(e.night.show=t,e.night.focus=null,!0)}function Mc(e){let t=Qe(e).map(i=>i.ends[wn(e,i.id)][1]),n=t.length===5;return[n?"\u7B2C\u516D\u4E2A\u4EBA\u4E5F\u5728\u573A":e.night.show?"\u4E00\u5F20\u96EA\u591C\u5408\u5F71":"\u677E\u5317\u591C\u73ED\u8FD4\u573A",(e.night.show?"\u5FEB\u95E8\u54CD\u4E86\u3002":"\u8001\u5468\u63A8\u8D77\u4E86\u97F3\u91CF\u3002")+(Wr(e,"train",2)?"\u71D5\u5B50\u548C\u7236\u4EB2\u53C8\u5408\u4E86\u4E00\u56DE\u58F0\u3002":t.length+"\u4EF6\u7EAA\u5FF5\u7269\u6392\u5728\u65E7\u7434\u4E0A\u3002"),n?"\u7FFB\u8FC7\u78C1\u5E26\u76D2\uFF0C\u80CC\u9762\u591A\u4E86\u4E00\u884C\u5B57\u3002\u300C\u7B2C\u516D\u4E2A\u4F4D\u7F6E\uFF0C\u4E00\u76F4\u7559\u7ED9\u613F\u610F\u542C\u5B8C\u7684\u4EBA\u3002\u300D":"\u7A7A\u7740\u7684\u8C31\u67B6\u8FD8\u5728\u7B49\u4EBA\u3002\u628A\u5269\u4E0B\u7684\u5F80\u4E8B\u4E5F\u5E26\u6765\u5427\u3002",t.join(" \xB7 ")]}var qr=[{title:"\u5012\u5E26\u5341\u4E8C\u79D2",pin:1,car:"\u677E A\xB76217",color:10497062,brief:"\u7EA2\u661F\u5F55\u50CF\u5385\u7684\u5BC4\u5B58\u67DC\u88AB\u64AC\u3002\u88C5\u7740\u8054\u6B22\u4F1A\u4E49\u6F14\u6B3E\u7684\u94C1\u76D2\u8FD8\u5728\uFF0C\u94B1\u5374\u4E0D\u89C1\u4E86\u3002\u6709\u4EBA\u6B63\u5F80\u8F66\u91CC\u642C\u5F55\u50CF\u673A\u3002",act:"\u6709\u4EBA\u4ECE\u67DC\u53F0\u642C\u8D70\u5F55\u50CF\u673A\uFF01",items:[["tape","\u95E8\u53E3\u76D1\u63A7\u5E26","\u5012\u5E26\u9010\u5E27\u770B","\u753B\u9762\u4E2D\u7684\u96EA\u82B1\u91CD\u590D\u4E86\u4E24\u6B21\uFF0C\u8FDE\u7A97\u5916\u843D\u4E0B\u7684\u62A5\u7EB8\u90FD\u4E00\u6837\u3002\u6709\u4EBA\u5207\u8FDB\u4E86\u5341\u4E8C\u79D2\u7684\u65E7\u753B\u9762\u3002"],["key","\u67DC\u9501","\u5237\u53D6\u9501\u5B54\u7C89\u672B","\u64AC\u75D5\u91CC\u6709\u65E7\u6F06\uFF0C\u9501\u820C\u4E0A\u5374\u6709\u4ECA\u5929\u624D\u62B9\u7684\u9EC4\u6CB9\u3002\u67DC\u95E8\u662F\u7528\u94A5\u5319\u6253\u5F00\u7684\u3002"],["paper","\u94A5\u5319\u9886\u7528\u7C3F","\u4FA7\u5149\u770B\u538B\u75D5","\u6495\u6389\u7684\u4E00\u9875\u538B\u51FA\u4E86\u201C\u4EE3\u9886\u4E8C\u53F7\u94A5\u5319\uFF0C\u9A6C\u5E86\u201D\u3002\u4E8C\u53F7\u94A5\u5319\u5F00\u7684\u662F\u5BC4\u5B58\u67DC\u3002"]],people:[["\u552E\u7968\u5458\u5C0F\u7530","\u9A6C\u5E86\u6563\u573A\u524D\u5C31\u8D70\u4E86\u3002\u4ED6\u8D70\u4EE5\u540E\u6211\u4E00\u76F4\u76EF\u7740\u76D1\u89C6\u5668\u3002","\u8C01\u80FD\u63A7\u5236\u76D1\u89C6\u5668\uFF1F","\u653E\u6620\u5BA4\u91CC\u6709\u5207\u6362\u5F00\u5173\uFF0C\u53EA\u6709\u503C\u73ED\u653E\u6620\u5458\u9A6C\u5E86\u62FF\u7740\u95E8\u94A5\u5319\u3002",0,"\u5BF9\uFF0C\u90A3\u6BB5\u6211\u770B\u4E86\u4E24\u904D\u3002\u753B\u9762\u6062\u590D\u65F6\uFF0C\u653E\u6620\u5BA4\u90A3\u4EF6\u6302\u5728\u95E8\u80CC\u540E\u7684\u519B\u5927\u8863\u4E0D\u89C1\u4E86\u3002\u9A6C\u5E86\u4ECE\u91CC\u5934\u51FA\u6765\uFF0C\u5F80\u6000\u91CC\u585E\u4E86\u6346\u94B1\u3002\u5C01\u6761\u4E0A\u9732\u7740\u4E2A\u300C\u4E49\u300D\u5B57\u3002"],["\u4E49\u6F14\u9886\u961F","\u6211\u548C\u53F8\u673A\u5435\u8FC7\u67B6\uFF0C\u4ED6\u8BF4\u4ECA\u5929\u4E00\u5B9A\u8981\u628A\u4E1C\u897F\u62FF\u56DE\u6765\u3002","\u4ED6\u6307\u7684\u662F\u4EC0\u4E48\uFF1F","\u4ED6\u501F\u7ED9\u6211\u4EEC\u7684\u5F55\u50CF\u673A\u3002\u6B20\u6761\u6211\u8FD8\u7559\u7740\uFF0C\u94C1\u76D2\u91CC\u7684\u94B1\u53EF\u4E0D\u5F52\u4ED6\u3002"]],driver:"\u53F8\u673A\u8001\u8D3A\u51FA\u793A\u4E86\u79DF\u501F\u5355\u3002\u8F66\u91CC\u53EA\u6709\u5199\u7740\u4ED6\u540D\u5B57\u7684\u5F55\u50CF\u673A\uFF0C\u4ED6\u6015\u88AB\u6263\u4E0B\u624D\u8DD1\u3002",suspects:["\u53F8\u673A\u8001\u8D3A \xB7 \u62A2\u8D70\u4E49\u6F14\u6B3E","\u653E\u6620\u5458\u9A6C\u5E86 \xB7 \u8C03\u6362\u753B\u9762\u5F00\u67DC","\u9886\u961F \xB7 \u865A\u62A5\u5931\u7A83"],question:"\u5206\u522B\u627E\u51FA\u5F00\u67DC\u6743\u9650\u548C\u4E49\u6F14\u6B3E\u53BB\u5411\u7684\u4F9D\u636E\u3002",answer:1,proof:[2,3],hint:"\u8C01\u9886\u8FC7\u80FD\u5F00\u67DC\u7684\u94A5\u5319\uFF1F\u8C01\u4EB2\u773C\u770B\u89C1\u4E49\u6F14\u6B3E\u53BB\u4E86\u54EA\u91CC\uFF1F",truth:"\u9A6C\u5E86\u7528\u9884\u5F55\u753B\u9762\u906E\u4F4F\u5F00\u67DC\u7684\u5341\u4E8C\u79D2\u3002\u9886\u7528\u7C3F\u538B\u75D5\u4E0E\u5C0F\u7530\u6539\u53E3\u540E\u7684\u76EE\u51FB\u8BC1\u8BCD\u76F8\u4E92\u5370\u8BC1\u3002\u5F55\u50CF\u673A\u53EA\u662F\u53E6\u4E00\u7B14\u503A\u3002"},{title:"\u6CA1\u6709\u4E0A\u8F66\u7684\u4EBA",pin:5,car:"\u677E A\xB71936",color:2377578,brief:"\u8FD4\u4E61\u5217\u8F66\u521A\u5F00\uFF0C\u7AD9\u53F0\u4E0A\u5374\u51FA\u73B0\u4E24\u4E2A\u76F8\u540C\u7684\u76AE\u7BB1\u3002\u8BA4\u9886\u4EBA\u8BF4\u7BB1\u91CC\u7684\u6551\u547D\u94B1\u88AB\u8C03\u4E86\u5305\u3002\u4E00\u8F86\u84DD\u8F66\u6B63\u5728\u63A5\u4EBA\u3002",act:"\u6709\u4EBA\u628A\u53E6\u4E00\u53EA\u7BB1\u5B50\u62D6\u5411\u84DD\u8F66\uFF01",items:[["case","\u68D5\u8272\u76AE\u7BB1","\u68C0\u67E5\u5939\u5C42","\u7BB1\u5E95\u7F1D\u7740\u201C\u6C88\u5BB6\u94FA\u5B50\u201D\u7684\u5E03\u7B7E\uFF0C\u5E03\u7B7E\u4E0B\u8FD8\u6709\u672A\u53D6\u51FA\u7684\u5B58\u6298\u3002"],["paper","\u6495\u788E\u7684\u7AD9\u53F0\u7968","\u62FC\u5408\u7968\u89D2","\u80CC\u9762\u5199\u7740\u201C\u7A7A\u7BB1\u653E\u957F\u6905\uFF0C\u7167\u76F8\u540E\u5404\u5206\u4E00\u534A\u201D\u3002\u843D\u6B3E\u662F\u8BA4\u9886\u4EBA\u6C88\u5947\u7684\u79C1\u4EBA\u5370\u7AE0\u3002"],["key","\u4E24\u679A\u94DC\u94A5\u5319","\u5BF9\u7167\u9F7F\u53E3","\u4E24\u628A\u94A5\u5319\u90FD\u80FD\u6253\u5F00\u8FD9\u4E2A\u7BB1\u5B50\uFF0C\u7BB1\u9501\u6CA1\u6709\u64AC\u75D5\u3002"]],people:[["\u68C0\u7968\u5458","\u6C88\u5947\u8BF4\u4ED6\u662F\u4ECE\u8F66\u7A97\u770B\u89C1\u7A83\u8D3C\u7684\u3002","\u4ED6\u68C0\u8FC7\u7968\u5417\uFF1F","\u4ED6\u53EA\u4E70\u4E86\u7AD9\u53F0\u7968\uFF0C\u8F66\u5F00\u8D70\u65F6\u4EBA\u8FD8\u5728\u957F\u6905\u65C1\u3002"],["\u7AD9\u524D\u7167\u76F8\u5458","\u7167\u7247\u662F\u6C88\u5947\u6258\u6211\u62CD\u7684\uFF0C\u4ED6\u8BF4\u8981\u7559\u4F5C\u7EAA\u5FF5\u3002","\u4ED6\u8981\u62CD\u4EC0\u4E48\uFF1F","\u8BA9\u6211\u7B49\u642C\u8FD0\u5DE5\u78B0\u5230\u7BB1\u5B50\u518D\u6309\u5FEB\u95E8\u3002",1,"\u8FD9\u7AE0\u6211\u89C1\u8FC7\u3002\u524D\u4E00\u683C\u5E95\u7247\u6211\u6CA1\u526A\uFF0C\u653E\u5927\u770B\uFF0C\u6446\u7A7A\u7BB1\u7684\u4EBA\u548C\u4E0B\u4E00\u683C\u6307\u8BA4\u642C\u8FD0\u5DE5\u7684\u4EBA\uFF0C\u5DE6\u624B\u90FD\u5C11\u4E86\u534A\u622A\u5C0F\u6307\u3002\u6C88\u5947\u521A\u624D\u5C31\u7528\u8FD9\u53EA\u624B\u7ED9\u6211\u76D6\u7684\u7AE0\u3002"]],driver:"\u84DD\u8F66\u4E0A\u662F\u63A5\u7AD9\u7684\u4EB2\u5C5E\u3002\u53E6\u4E00\u53EA\u7BB1\u91CC\u53EA\u6709\u53BB\u533B\u9662\u6362\u6D17\u7684\u68C9\u8863\u3002",suspects:["\u642C\u8FD0\u5DE5 \xB7 \u8D81\u4E71\u8C03\u5305","\u63A5\u7AD9\u53F8\u673A \xB7 \u7A83\u8D70\u73B0\u91D1","\u6C88\u5947 \xB7 \u6446\u62CD\u7D22\u8D54"],question:"\u54EA\u4E24\u4EFD\u6750\u6599\u80FD\u628A\u4E8B\u5148\u7684\u7EA6\u5B9A\u548C\u6446\u7BB1\u7684\u7ECF\u8FC7\u8FDE\u8D77\u6765\uFF1F",answer:2,proof:[1,4],hint:"\u627E\u51FA\u4E8B\u524D\u7EA6\u5B9A\u548C\u5B9E\u9645\u62CD\u6444\u7684\u8BC1\u4EBA\u3002\u6CA1\u6709\u4E58\u8F66\u53EA\u80FD\u63A8\u7FFB\u4E00\u90E8\u5206\u8BF4\u6CD5\u3002",truth:"\u6C88\u5947\u4E8B\u5148\u5728\u7968\u80CC\u5199\u4E0B\u5206\u8D26\u7EA6\u5B9A\uFF0C\u8BA9\u7167\u76F8\u5458\u6293\u62CD\u642C\u8FD0\u5DE5\u3002\u7968\u89D2\u4E0E\u5E95\u7247\u8BF4\u660E\u8FD9\u662F\u4E00\u573A\u63D0\u524D\u5E03\u7F6E\u7684\u5047\u5931\u7A83\u3002"},{title:"\u7B2C\u5341\u4E03\u5757\u624B\u724C",pin:13,brief:"\u8001\u6FA1\u5802\u7684\u84B8\u6C7D\u6563\u5C3D\uFF0C\u5341\u4E03\u53F7\u67DC\u4E2D\u7684\u91D1\u8868\u6CA1\u4E86\u3002\u67DC\u95E8\u6CA1\u574F\uFF0C\u624B\u724C\u8FD8\u62F4\u5728\u5BA2\u4EBA\u8155\u4E0A\u3002",act:"\u6709\u4EBA\u5728\u6C34\u6C9F\u8FB9\u6254\u4E0B\u4E00\u5757\u624B\u724C\uFF01",items:[["key","\u6C34\u6C9F\u91CC\u7684\u624B\u724C","\u64E6\u6389\u8868\u9762\u6C61\u57A2","\u6F06\u4E0B\u662F\u4E03\u53F7\uFF0C\u5916\u9762\u8865\u4E86\u4E00\u7B14\u201C1\u201D\u3002\u8FD9\u5757\u5047\u5341\u4E03\u53F7\u724C\u80CC\u9762\u6709\u4FEE\u8865\u5320\u4E01\u52C7\u7684\u4E09\u89D2\u94A2\u5370\u3002"],["watch","\u8868\u94FE\u65AD\u53E3","\u7528\u653E\u5927\u955C\u6BD4\u5BF9","\u65AD\u53E3\u5361\u7740\u84DD\u8272\u68C9\u7EBF\u3002\u66F4\u8863\u5BA4\u7684\u516C\u7528\u6D74\u5DFE\u4E5F\u662F\u84DD\u8272\u7684\u3002"],["paper","\u4FEE\u8865\u6536\u636E","\u5BF9\u5149\u8BFB\u80CC\u9875","\u5BA2\u4EBA\u4ECA\u5929\u53EA\u4FEE\u4E86\u76AE\u978B\uFF0C\u6CA1\u628A\u624B\u724C\u4EA4\u7ED9\u4EFB\u4F55\u4EBA\u3002"]],people:[["\u66F4\u8863\u5458","\u6211\u8BA4\u724C\u4E0D\u8BA4\u4EBA\u3002\u6234\u5341\u4E03\u53F7\u7684\u8BF4\u94A5\u5319\u4E22\u4E86\uFF0C\u6211\u66FF\u4ED6\u5F00\u7684\u67DC\u3002","\u4ED6\u624B\u91CC\u8FD8\u62FF\u7740\u4EC0\u4E48\uFF1F","\u4E00\u53EA\u9489\u978B\u7528\u7684\u5C0F\u6728\u76D2\u3002",0,"\u662F\u8FD9\u5757\u3002\u67DC\u95E8\u6253\u5F00\u7684\u65F6\u5019\uFF0C\u90A3\u4EBA\u5F80\u9489\u978B\u76D2\u91CC\u653E\u4E86\u5757\u8868\uFF0C\u94FE\u5B50\u8FD8\u5939\u5728\u76D2\u76D6\u5916\u5934\u3002\u6211\u558A\u4E86\u58F0\u300C\u4E01\u5E08\u5085\u300D\uFF0C\u4ED6\u56DE\u4E86\u5934\u3002"],["\u5931\u4E3B","\u8FDB\u95E8\u65F6\u4E01\u52C7\u8BF4\u6211\u978B\u5E95\u8981\u6389\u4E86\uFF0C\u975E\u5F97\u66FF\u6211\u9489\u4E24\u4E0B\u3002","\u4F60\u6458\u8FC7\u624B\u724C\u5417\uFF1F","\u6CA1\u6709\uFF0C\u62AC\u811A\u65F6\u4ED6\u5012\u662F\u95EE\u4E86\u6211\u7684\u67DC\u53F7\u3002"]],suspects:["\u4E01\u52C7 \xB7 \u4F2A\u9020\u624B\u724C\u9A97\u5F00\u67DC\u5B50","\u66F4\u8863\u5458 \xB7 \u62FF\u5907\u7528\u94A5\u5319\u76D7\u8868","\u5931\u4E3B \xB7 \u81EA\u5DF1\u85CF\u8868"],question:"\u8C01\u505A\u4E86\u5047\u724C\uFF0C\u8C01\u53C8\u62FF\u8D70\u4E86\u8868\uFF1F\u8BF7\u5206\u522B\u6307\u51FA\u4F9D\u636E\u3002",answer:0,proof:[0,3],hint:"\u628A\u4F2A\u9020\u7269\u548C\u5B9E\u9645\u53D6\u8D70\u624B\u8868\u7684\u4EBA\u8054\u7CFB\u8D77\u6765\uFF0C\u516C\u7528\u6D74\u5DFE\u4E0D\u5177\u6709\u552F\u4E00\u6027\u3002",truth:"\u5047\u724C\u4E0A\u7684\u94A2\u5370\u6307\u5411\u4E01\u52C7\uFF0C\u66F4\u8863\u5458\u4E5F\u76EE\u51FB\u4E86\u85CF\u8868\u8FC7\u7A0B\u3002\u503C\u73ED\u758F\u5FFD\u4E0E\u76D7\u7A83\u662F\u4E24\u4EF6\u4E8B\u3002"},{title:"\u7184\u7089\u524D\u7684\u6C7D\u7B1B",pin:7,car:"\u677E A\xB75702",color:2709066,brief:"\u94F8\u9020\u5382\u505C\u7089\u540E\u5C11\u4E86\u4E24\u5377\u94DC\u7EBF\u3002\u95E8\u536B\u542C\u89C1\u4E86\u4EA4\u73ED\u6C7D\u7B1B\uFF0C\u53EF\u503C\u73ED\u8868\u4E0A\u6839\u672C\u6CA1\u6709\u8FD9\u6B21\u4EA4\u73ED\u3002",act:"\u6709\u4EBA\u63D0\u7740\u94DC\u7EBF\u8DD1\u5411\u7EFF\u8F66\uFF01",items:[["tape","\u4F20\u8FBE\u5BA4\u5F55\u97F3\u5E26","\u56DE\u653E\u80CC\u666F\u58F0","\u6C7D\u7B1B\u540E\u6709\u590F\u5929\u7684\u8749\u58F0\u3002\u96EA\u591C\u91CC\u653E\u7684\u662F\u65E7\u5F55\u97F3\u3002"],["paper","\u51FA\u95E8\u8BC1","\u770B\u590D\u5199\u5E95\u8054","\u6B63\u8054\u5199\u7740\u201C\u5E9F\u94C1\u4E00\u8F66\uFF0C\u9001\u56DE\u6536\u7AD9\u201D\u3002\u590D\u5199\u5E95\u8054\u591A\u4E86\u4E00\u884C\u201C\u4E2D\u9014\u5378\u5728\u897F\u4E09\u6761\u4E5D\u53F7\u201D\uFF0C\u6539\u5740\u5904\u538B\u7740\u8C03\u5EA6\u5458\u8303\u5E73\u7684\u79C1\u7AE0\u3002"],["wire","\u5730\u78C5\u65C1\u94DC\u5C51","\u6BD4\u5BF9\u7EDD\u7F18\u6F06","\u7EFF\u8272\u7EDD\u7F18\u6F06\u4E0E\u5931\u7A83\u7684\u94DC\u7EBF\u76F8\u540C\uFF0C\u8F66\u66FE\u505C\u5728\u8FD9\u91CC\u3002"]],people:[["\u503C\u73ED\u95E8\u536B","\u542C\u5230\u6C7D\u7B1B\u6211\u5C31\u53BB\u4E86\u4EA4\u73ED\u5BA4\uFF0C\u56DE\u6765\u8F66\u5DF2\u7ECF\u8FC7\u53BB\u4E86\u3002","\u8C01\u50AC\u4F60\u4EA4\u73ED\uFF1F","\u8303\u5E73\u7528\u4F20\u8FBE\u5BA4\u7684\u5587\u53ED\u53EB\u6211\u8FC7\u53BB\u7684\u3002",0,"\u602A\u4E0D\u5F97\u3002\u8303\u5E73\u501F\u8D70\u4E86\u6211\u90A3\u76D8\u590F\u5929\u5382\u5E86\u7684\u5F55\u97F3\uFF0C\u8BF4\u8981\u7ED9\u5B69\u5B50\u5F55\u82F1\u8BED\u3002\u6628\u665A\u8FD8\u56DE\u6765\u65F6\uFF0C\u5E26\u5B50\u5012\u5230\u4E86\u6C7D\u7B1B\u524D\u5934\u3002"],["\u8FC7\u78C5\u5458","\u53F8\u673A\u8BF4\u8FD9\u8D9F\u53EA\u8FD0\u5E9F\u94C1\u3002","\u4ED6\u4E0B\u8F66\u9A8C\u8FC7\u8D27\u5417\uFF1F","\u4ED6\u5230\u7684\u65F6\u5019\u5E06\u5E03\u5DF2\u7ECF\u5C01\u597D\u4E86\uFF0C\u6211\u66FF\u4ED6\u7B7E\u4E86\u8FC7\u78C5\u5355\u3002"]],driver:"\u8F66\u5E95\u641C\u51FA\u4E86\u4E24\u5377\u94DC\u7EBF\u3002\u53F8\u673A\u8BF4\u5C01\u8F66\u540E\u624D\u6536\u5230\u4E00\u5F20\u6761\u5B50\uFF0C\u4E0A\u9762\u53EA\u5199\u7740\u201C\u897F\u4E09\u6761\u4E5D\u53F7\uFF0C\u8303\u5BB6\u5E93\u623F\uFF0C\u522B\u6572\u6B63\u95E8\u201D\u3002",suspects:["\u95E8\u536B \xB7 \u81EA\u5BFC\u81EA\u6F14","\u8303\u5E73 \xB7 \u4F2A\u9020\u4EA4\u73ED\u79C1\u8FD0\u94DC\u7EBF","\u53F8\u673A \xB7 \u79C1\u6362\u6536\u8D27\u5730\u70B9"],question:"\u54EA\u4E24\u5904\u72EC\u7ACB\u8BB0\u5F55\u6307\u5411\u4E86\u540C\u4E00\u4E2A\u5378\u8D27\u5730\u5740\uFF1F",answer:1,proof:[1,5],hint:"\u8C01\u5728\u5E95\u8054\u4E0A\u6539\u4E86\u8D27\u7269\u7684\u53BB\u5411\uFF1F\u62E6\u4E0B\u8F66\u540E\uFF0C\u54EA\u4EFD\u8BB0\u5F55\u80FD\u9A8C\u8BC1\u8FD9\u4E2A\u5730\u5740\uFF1F",truth:"\u8303\u5E73\u7528\u590F\u5929\u7684\u5F55\u97F3\u8C03\u5F00\u95E8\u536B\uFF0C\u4EE5\u5E9F\u94C1\u540D\u4E49\u8D70\u8D27\u3002\u51FA\u95E8\u8BC1\u5E95\u8054\u548C\u53F8\u673A\u7684\u6536\u8D27\u6761\u5199\u7740\u540C\u4E00\u4E2A\u79C1\u4EBA\u5730\u5740\u3002"},{title:"\u4E24\u7897\u4E09\u9C9C",pin:8,brief:"\u997A\u5B50\u9986\u6536\u5230\u4E00\u5F20\u5047\u949E\uFF0C\u4E24\u4E2A\u7A7F\u84DD\u8884\u7684\u987E\u5BA2\u90FD\u8BF4\u81EA\u5DF1\u4ED8\u4E86\u96F6\u94B1\u3002\u67DC\u53F0\u4E0B\u8FD8\u6709\u4E00\u5F20\u5B8C\u5168\u4E00\u6837\u7684\u7968\u5B50\u3002",act:"\u67DC\u53F0\u8FB9\u6709\u4EBA\u5F80\u7089\u5B50\u91CC\u585E\u7EB8\uFF01",items:[["paper","\u534A\u70E7\u7684\u8D26\u9875","\u4FA7\u5149\u8FA8\u5B57","\u201C\u9000\u7968\u4E24\u5F20\uFF0C\u963F\u6606\u6536\u201D\u3002\u80CC\u9762\u6284\u7740\u4E24\u5F20\u5047\u949E\u7684\u540C\u4E00\u4E2A\u6D41\u6C34\u53F7\u3002"],["case","\u627E\u96F6\u94C1\u76D2","\u68C0\u67E5\u6697\u683C","\u76D2\u5E95\u5939\u7740\u4E24\u5F20\u771F\u949E\uFF0C\u8170\u6761\u4E0A\u6709\u5F53\u65E5\u5348\u5E02\u7684\u6233\u8BB0\u3002"],["watch","\u67DC\u53F0\u95F9\u949F","\u6821\u51C6\u949F\u9762","\u95F9\u949F\u6162\u4E86\u5341\u4E94\u5206\u949F\uFF0C\u4E0D\u80FD\u9760\u62A5\u65F6\u533A\u5206\u4E24\u4E2A\u5BA2\u4EBA\u3002"]],people:[["\u7AEF\u76D8\u7684\u5C0F\u9F50","\u4E24\u684C\u90FD\u662F\u6211\u7AEF\u7684\uFF0C\u5BA2\u4EBA\u90FD\u4ED8\u7684\u6563\u94B1\u3002","\u94B1\u4EA4\u7ED9\u4E86\u8C01\uFF1F","\u90FD\u4EA4\u7ED9\u67DC\u53F0\u4E0A\u7684\u963F\u6606\u3002"],["\u5E2E\u53A8\u5B8B\u59E8","\u963F\u6606\u8BF4\u4ED6\u4ECA\u5929\u6CA1\u89C1\u8FC7\u5047\u94B1\u3002","\u5E97\u91CC\u4EE5\u524D\u6536\u8FC7\u5047\u94B1\u5417\uFF1F","\u4E0A\u5468\u5C31\u62E3\u51FA\u4E24\u5F20\uFF0C\u672C\u6765\u8981\u9001\u53BB\u94F6\u884C\u3002",0,"\u8FD9\u534A\u9875\u662F\u4E0A\u5468\u7684\uFF0C\u6211\u8BA4\u5F97\u90A3\u5757\u6CB9\u70B9\u3002\u963F\u6606\u521A\u628A\u90A3\u4E24\u5F20\u9000\u7968\u4ECE\u65E7\u8D26\u672C\u62BD\u51FA\u6765\uFF0C\u5939\u8FDB\u5348\u5E02\u7684\u8D26\u91CC\uFF0C\u8FD8\u8BA9\u6211\u7ED9\u4E24\u684C\u5BA2\u4EBA\u90FD\u7559\u4E2A\u7535\u8BDD\u3002"]],suspects:["\u5348\u5E02\u987E\u5BA2 \xB7 \u4F7F\u7528\u5047\u949E","\u5C0F\u9F50 \xB7 \u8C03\u6362\u9910\u94B1","\u963F\u6606 \xB7 \u5077\u6362\u771F\u949E\u5AC1\u7978\u987E\u5BA2"],question:"\u627E\u51FA\u65E7\u5047\u949E\u7684\u7F16\u53F7\u8BB0\u5F55\uFF0C\u4EE5\u53CA\u5B83\u4EEC\u6DF7\u5165\u5348\u5E02\u8D26\u672C\u7684\u7ECF\u8FC7\u3002",answer:2,proof:[0,4],hint:"\u8981\u8BC1\u660E\u7ECF\u624B\u7684\u662F\u540C\u4E00\u6279\u5047\u949E\uFF0C\u8FD8\u8981\u6709\u8C03\u6362\u884C\u4E3A\u7684\u76F4\u63A5\u76EE\u51FB\u3002",truth:"\u65E7\u8D26\u9875\u4E0A\u7684\u91CD\u590D\u6D41\u6C34\u53F7\u8BC1\u660E\u5047\u949E\u65E9\u5C31\u5728\u5E97\u91CC\u3002\u5B8B\u59E8\u770B\u89C1\u963F\u6606\u628A\u5B83\u4EEC\u8F6C\u8FDB\u5348\u5E02\u8D26\u672C\uFF0C\u6697\u683C\u91CC\u85CF\u7740\u6362\u51FA\u7684\u771F\u949E\u3002"},{title:"\u660E\u5929\u7684\u665A\u62A5",pin:10,car:"\u677E A\xB74028",color:6893396,brief:"\u62A5\u520A\u4EAD\u7684\u73BB\u7483\u88AB\u7838\uFF0C\u6574\u6346\u665A\u62A5\u6D88\u5931\u3002\u5947\u602A\u7684\u662F\uFF0C\u9001\u62A5\u8F66\u4ECA\u665A\u8FD8\u6CA1\u6765\uFF0C\u5730\u4E0A\u5374\u6563\u7740\u660E\u5929\u7684\u62A5\u7EB8\u3002",act:"\u6709\u4EBA\u6B63\u5728\u628A\u62A5\u6346\u585E\u8FDB\u540E\u5907\u53A2\uFF01",items:[["paper","\u5730\u4E0A\u7684\u6837\u62A5","\u6821\u5BF9\u7248\u5FC3","\u65E5\u671F\u5199\u7740\u660E\u5929\uFF0C\u7248\u5FC3\u5374\u4ECD\u662F\u6628\u5929\u7684\u9519\u5B57\u3002\u5B83\u662F\u672A\u53D1\u884C\u7684\u8BD5\u5370\u6837\u3002"],["wire","\u62A5\u6346\u624E\u7EF3","\u62C6\u5F00\u94C5\u5C01","\u7EF3\u7ED3\u91CC\u85CF\u7740\u4E00\u5F20\u5317\u95E8\u4ED3\u5E93\u7684\u591C\u95F4\u901A\u884C\u6761\uFF0C\u53EA\u51C6\u5305\u5DE5\u5934\u9646\u6D77\u9886\u7528\u3002"],["case","\u62A5\u4EAD\u6536\u6B3E\u5323","\u6838\u5BF9\u5939\u5C42","\u73B0\u91D1\u548C\u90AE\u7968\u539F\u5C01\u672A\u52A8\u3002\u88AB\u53D6\u8D70\u7684\u53EA\u6709\u5939\u7740\u539F\u59CB\u6B20\u85AA\u540D\u5355\u7684\u6837\u62A5\u3002"]],people:[["\u5370\u5237\u5DE5","\u665A\u62A5\u538B\u6839\u6CA1\u51FA\u5382\uFF0C\u4EAD\u91CC\u4E0D\u5E94\u8BE5\u6709\u4ECA\u5929\u7684\u65B0\u62A5\u3002","\u8BD5\u5370\u6837\u4EA4\u7ED9\u8C01\u4E86\uFF1F","\u6211\u628A\u5939\u7740\u6B20\u85AA\u540D\u5355\u7684\u90A3\u4EFD\u4EA4\u7ED9\u4E86\u62A5\u4EAD\uFF0C\u7B49\u8BB0\u8005\u6765\u62FF\u3002",0,"\u8FD9\u662F\u6211\u6298\u8FC7\u89D2\u7684\u90A3\u5F20\u3002\u6211\u6CA1\u6562\u8BF4\uFF0C\u7838\u7A97\u7684\u662F\u9646\u6D77\u3002\u4ED6\u628A\u540D\u5355\u5377\u5728\u62A5\u7EB8\u91CC\u9012\u7ED9\u53F8\u673A\uFF0C\u53EA\u4EA4\u4EE3\u4E86\u4E00\u53E5\u300C\u8001\u5730\u65B9\uFF0C\u522B\u7559\u7070\u300D\u3002"],["\u5356\u62A5\u4EBA","\u6211\u5728\u5916\u9762\u626B\u96EA\uFF0C\u53EA\u542C\u89C1\u4E00\u58F0\u54CD\u3002","\u6709\u6CA1\u6709\u5C11\u94B1\uFF1F","\u94B1\u90FD\u5728\uFF0C\u8FD8\u6709\u4EBA\u628A\u4E94\u6BDB\u94B1\u538B\u5728\u67DC\u53F0\u4E0A\u3002"]],driver:"\u8F66\u91CC\u641C\u5230\u4E00\u888B\u5C1A\u672A\u70E7\u6389\u7684\u6B20\u85AA\u540D\u5355\u548C\u9646\u6D77\u7B7E\u5B57\u7684\u9500\u6BC1\u6307\u4EE4\u3002\u53F8\u673A\u627F\u8BA4\u53D7\u4ED6\u6307\u4F7F\u3002",suspects:["\u9646\u6D77 \xB7 \u62A2\u8D70\u540D\u5355\u9500\u6BC1\u6B20\u85AA\u8BB0\u5F55","\u5370\u5237\u5DE5 \xB7 \u5012\u5356\u65B0\u62A5","\u5356\u62A5\u4EBA \xB7 \u79C1\u541E\u62A5\u6B3E"],question:"\u5206\u522B\u6307\u51FA\u7838\u7A97\u7684\u76EE\u51FB\u8BB0\u5F55\u548C\u9500\u6BC1\u540D\u5355\u7684\u4E66\u9762\u6307\u4EE4\u3002",answer:0,proof:[3,5],hint:"\u8C01\u4EB2\u773C\u89C1\u5230\u7838\u7A97\u7684\u4EBA\uFF1F\u8C01\u4FDD\u7559\u4E86\u6307\u4F7F\u9500\u6BC1\u540D\u5355\u7684\u51ED\u636E\uFF1F",truth:"\u8BD5\u5370\u65E5\u671F\u662F\u969C\u773C\u6CD5\u3002\u5370\u5237\u5DE5\u6307\u8BA4\u9646\u6D77\u7838\u7A97\uFF0C\u8F66\u4E0A\u8FD8\u6709\u4ED6\u7684\u9500\u6BC1\u6307\u4EE4\u3002\u6B20\u85AA\u540D\u5355\u4EA4\u56DE\u8BB0\u8005\u548C\u804C\u5DE5\u4EE3\u8868\u3002"}];var Ud=e=>Math.floor(e.minutes)%1440,ue=e=>Ud(e)/60,bc=e=>String(e).padStart(2,"0"),En=e=>bc(Math.floor(ue(e)))+":"+bc(Ud(e)%60),gs=e=>{let t=[0,1,2,.6][Dn(e)];return Math.max(0,Math.min(1,(ue(e)-5.5+t)/2,(18.5+t-ue(e))/2))},ou=e=>["\u591C\u73ED","\u65E9\u5E02","\u767D\u73ED","\u665A\u5E02","\u591C\u73ED"][[5,9,16,21,24].findIndex(t=>ue(e)<t)],a1={\u5F71\u5385:[12,24],\u5267\u573A:[9,23],\u996D\u9986:[5,23],\u5546\u5E97:[6,22],\u4E66\u5E97:[6,21],\u6D74\u6C60:[10,23],\u8F66\u95F4:[7,21],\u7535\u8BDD\u5C40:[7,21]};function gn(e,t){if(t.id>=14)return t.id===16?{open:ue(e)>=5&&ue(e)<11,start:5,text:"\u65E9\u5E02 05\u201311 \u65F6"}:t.id===15?{open:ue(e)>=8&&ue(e)<17,start:8,text:"\u5B66\u6821 08\u201317 \u65F6"}:{open:!0,text:t.kind==="\u6C11\u5C45"?"\u4F4F\u5BB6":"\u5168\u5929\u5F00\u653E"};if(t.id===3&&$o(e)||t.id===8&&Xr(e))return{open:!0,text:"\u5F7B\u591C\u8425\u4E1A"};let n=[4,5,6,7,9,12].includes(t.id)?null:a1[t.kind];if(!n)return{open:!0,text:t.kind==="\u6C11\u5C45"?"\u4F4F\u5BB6":"\u5168\u5929\u503C\u73ED"};let[i,s]=n,r=ue(e)>=i&&ue(e)<s;return{open:r,start:i,text:(r?"\u8425\u4E1A":"\u6253\u70CA")+" "+bc(i)+"\u2013"+bc(s)+" \u65F6"}}var Pd=kt.filter(e=>e.kind==="\u6C11\u5C45"),xs=e=>kt.find(t=>t.id===e),Ld=kt.filter(e=>e.kind==="\u996D\u9986"),c1=[5,7,6,5,8,7,8,7,7,9,6,12],l1=[10,7,8,12,7,9,2,6,11,0,7,1].map(xs),Dd=[12,11,7,5,2,10,9,6,0,4,13,8].map(xs);function _s(e,t){let n=e.id,i=n%12,s=n>=24&&i%2===0,r=s?19:c1[i]+(n>=12?2:0),o=(ue(t)+24-r-n*7%31/60)%24,a=Pd[n%Pd.length],c=l1[i],l=(f,d)=>({key:f.key,verb:d,indoors:!1}),u=(f,d)=>({key:f.key,verb:d,indoors:!0}),h=t.block?.invite;if(h?.accepted&&h.id===n&&h.day===Math.floor(t.minutes/1440))return l(xs(h.place),"\u53BB\u548C\u4F60\u8D74\u7EA6");if(n>=24){let f=ue(t);if(f>=5&&f<10&&n%3===0)return l(xs(16),"\u53BB\u65E9\u5E02\u8D76\u96C6");if(f>=8&&f<16&&n%3===1)return l(xs(15),"\u53BB\u5B66\u6821\u5E2E\u5FD9");if(f>=16&&f<21&&n%3===2)return re(t)?l(xs(19),"\u53BB\u6C5F\u8FB9\u6ED1\u51B0"):Ke(t)==="\u96F7\u96E8"?u(a,"\u5728\u5BB6\u8EB2\u96E8"):l(xs(21),"\u53BB\u6C5F\u8FB9\u6563\u6B65")}return o<2?l(c,"\u8D76\u53BB\u4E0A\u73ED"):o<4?l(Dd[i],"\u51FA\u95E8\u529E\u4E8B"):o<5.5?l(Ld[n%Ld.length],"\u53BB\u5403\u996D"):o<7.5&&i%3===1?u(c,"\u5F53\u73ED"):o<9?l(c,"\u8D76\u53BB\u4EA4\u73ED"):o<11?l(Dd[(i+5)%12],"\u4E0B\u73ED\u4E32\u95E8"):o<13&&!s?l(xs(n%2?0:13),n%2?"\u53BB\u770B\u7535\u5F71":"\u53BB\u6D17\u6FA1"):u(a,"\u56DE\u5BB6\u6B47\u7740")}var Nd=[["\u9001\u62A5\u5458","\u4ECA\u665A\u7684\u62A5\u7EB8\u5370\u665A\u4E86\u3002\u6211\u5F97\u8D76\u5728\u591C\u73ED\u4E0B\u5DE5\u524D\u8DD1\u5B8C\u8FD9\u6761\u8857\u3002","\u665A\u62A5"],["\u7535\u5DE5","\u5927\u96EA\u538B\u5F2F\u4E86\u7EBF\u3002\u4F60\u770B\uFF0C\u5BB6\u5C5E\u9662\u6700\u4E0A\u5934\u90A3\u6247\u7A97\u7EC8\u4E8E\u4EAE\u4E86\u3002","\u4FDD\u9669\u4E1D"],["\u98DF\u5802\u5E08\u5085","\u591C\u73ED\u7684\u5DE5\u4EBA\u5403\u996D\u665A\uFF0C\u9178\u83DC\u9985\u513F\u5F97\u7B49\u4EBA\u5FEB\u5230\u4E86\u518D\u4E0B\u9505\u3002","\u996D\u76D2"],["\u552E\u7968\u5458","\u6211\u8FD9\u4E00\u515C\u5B50\u786C\u5E01\uFF0C\u8DD1\u4E24\u6B65\u5C31\u8DDF\u6572\u9523\u4F3C\u7684\u3002","\u6708\u7968"],["\u7EBA\u7EC7\u5DE5","\u8FD9\u53CC\u68C9\u624B\u5957\u662F\u6211\u62FF\u5382\u91CC\u5269\u7684\u6BDB\u7EBF\u7EC7\u7684\uFF0C\u6321\u98CE\u3002","\u624B\u5957"],["\u90AE\u9012\u5458","\u5FEB\u8FC7\u5E74\u4E86\uFF0C\u624B\u91CC\u8FD9\u5C01\u4FE1\u7ED5\u4E86\u534A\u4E2A\u4E2D\u56FD\u624D\u5230\u3002","\u5BB6\u4E66"],["\u4FEE\u978B\u5320","\u978B\u8DDF\u6253\u6ED1\u5C31\u6765\u627E\u6211\uFF0C\u9489\u4E24\u5757\u80F6\u76AE\uFF0C\u5F00\u6625\u90FD\u78E8\u4E0D\u574F\u3002","\u978B\u57AB"],["\u836F\u623F\u5B66\u5F92","\u6765\u53D6\u836F\u7684\u5927\u7237\u5FD8\u4E86\u5E26\u773C\u955C\uFF0C\u6211\u628A\u7528\u91CF\u5168\u5199\u6210\u4E86\u5927\u5B57\u3002","\u836F\u5305"],["\u5C0F\u5B66\u8001\u5E08","\u653E\u5047\u524D\u5B69\u5B50\u4EEC\u753B\u4E86\u5EA7\u57CE\uFF0C\u8FDE\u70DF\u56F1\u4E0A\u7684\u767D\u6C7D\u90FD\u753B\u8FDB\u53BB\u4E86\u3002","\u753B\u518C"],["\u7167\u76F8\u5E08\u5085","\u96EA\u8D8A\u5927\uFF0C\u51B2\u51FA\u6765\u7684\u76F8\u7247\u8D8A\u4EAE\u3002\u5C0F\u5FC3\u522B\u628A\u5E95\u7247\u6298\u4E86\u3002","\u76F8\u7247"],["\u9505\u7089\u5DE5","\u6696\u6C14\u7BA1\u5B50\u4E00\u54CD\uFF0C\u6211\u5C31\u77E5\u9053\u8FD9\u4E00\u7089\u7164\u70E7\u900F\u4E86\u3002","\u6273\u624B"],["\u653E\u6620\u5458","\u7535\u5F71\u6563\u573A\u4E86\uFF0C\u6709\u4E2A\u5C0F\u5B69\u8FD8\u5750\u5728\u524D\u6392\u7B49\u7247\u5C3E\u66F2\u3002","\u5F55\u50CF\u5E26"]],h1="\u9AD8\u5B8B\u59DC\u66F9\u6881\u8C22\u5173\u90B1\u987E\u8D75\u738B\u5B59\u94B1\u5F6D\u53F2\u80E1\u4E8E\u90B5\u66F2\u5468\u674E\u77F3\u90D1\u5F90\u9A6C\u79E6\u7530\u59DA\u7A0B\u82CF\u5510\u6768\u90ED\u6C64\u5434\u97E9",u1=["\u5E08\u5085","\u59D0","\u53D4","\u54E5"],se=e=>h1[e.id]+u1[e.id%4],vs=e=>Nd[e.id%Nd.length],jo=e=>kt[(e.id*17+33)%ud];function Qo(e){if(e.drive||e.inside)return;let t,n=3.45;for(let i of e.people){if(i.hidden)continue;let s=Math.hypot(e.x-i.x,e.z-i.z);if(s<3.45&&(i.hurtUntil>e.minutes||e.meeting?.person===i.id))return i;s<n&&(t=i,n=s)}return t}function cu(e,t,n){return!t||t.hidden||e.drive||e.inside||Math.hypot(t.x-e.x,t.z-e.z)>3.5?"\u8D70\u8FD1\u4E00\u70B9\u518D\u804A\u5427\u3002":(t.rest=3,t.angle=Math.atan2(e.x-t.x,e.z-t.z),n==="accept"&&e.delivery==null&&!e.sent.includes(t.id)?(e.delivery=t.id,"\u6536\u4E0B"+vs(t)[2]+"\uFF0C\u9001\u5230"+jo(t).name+"\u5BA4\u5185\u3002"):n==="greet"&&!e.met.includes(t.id)?(js(e,t.id,1),e.rep++,se(t)+"\u8BB0\u4F4F\u4E86\u4F60\u3002\u4EBA\u7F18 +1"):"\u8DEF\u6ED1\uFF0C\u6162\u70B9\u8D70\uFF01")}function Fd(e){return e.delivery==null||e.inside?.key!==jo({id:e.delivery}).key?"\u8BF7\u9001\u5230\u7EA6\u597D\u7684\u5730\u65B9\u3002":(js(e,e.delivery,2),e.sent.push(e.delivery),e.delivery=null,e.rep+=2,e.cash+=8,"\u6536\u4EF6\u4EBA\u7B7E\u4E86\u5B57\u3002\u8DD1\u817F\u8D39 +8 \u5143\uFF0C\u4EBA\u7F18 +2")}var qe=(e,t=e.angle??0)=>({x:e.x,z:e.z,angle:t,w:1.02,l:2.31}),tn=(e,t=.4)=>({x:e.x,z:e.z,r:t});function au(e,t,n){let i=Math.cos(e.angle),s=Math.sin(e.angle);return e.w*Math.abs(t*i-n*s)+e.l*Math.abs(t*s+n*i)}function Fe(e,t){let n=e.x-t.x,i=e.z-t.z;if(e.r&&t.r)return n*n+i*i<(e.r+t.r)**2;if(e.r||t.r){let s=e.r?t:e,r=Math.cos(s.angle),o=Math.sin(s.angle);return Math.max(0,Math.abs(n*r-i*o)-s.w)**2+Math.max(0,Math.abs(n*o+i*r)-s.l)**2<(e.r||t.r)**2}if(Math.abs(n)>8||Math.abs(i)>8)return!1;for(let s of[e,t]){let r=Math.cos(s.angle),o=Math.sin(s.angle),a=s===e?t:e;if(Math.abs(n*r-i*o)>=s.w+au(a,r,o)||Math.abs(n*o+i*r)>=s.l+au(a,o,-r))return!1}return!0}var Sc=new Map;function Od(e,t){return Math.floor(e/6)*100+Math.floor(t/6)}function Ki(e){let t=Od(e.x,e.z);Sc.has(t)||Sc.set(t,[]),Sc.get(t).push(e)}for(let e of[-60,-20,20,60])for(let t of[-60,-20,20,60])for(let n=0;n<4;n++){let i=n*Math.PI/2,s=Math.cos(i),r=Math.sin(i),o=(a,c)=>({x:e+r*(12+c)+s*a,z:t+s*(12+c)-r*a});Ki({...o(dc(e,t,n),0),r:.16}),Ki({...o(7,-.48),r:.17}),n%2===0&&Ki({...o(0,0),r:.14}),!n&&!(e===60&&t===-20)&&Ki({...o(1.129,-2.966),angle:-.213,w:1,l:.24})}for(let e of kt){if(e.id>=14)for(let t of[-1,1])Ki({x:e.x+t*7.3,z:e.z+e.face,r:.1}),e.id===16&&Ki({x:e.x+t*4.7,z:90.6,angle:0,w:2.02,l:.85});if(e.id===0||e.id===5)for(let t of[-1,1])for(let n of[.223,.45])Ki({x:e.x+t*n*(e.big?16:8.097),z:e.z+.656,r:.32});if(e.id===9)for(let t of[-1,1])Ki({x:e.x+t*1.706,z:e.z-.893,angle:0,w:.71,l:.71});e.id===3&&Ki({x:e.x-2.486,z:e.z+1,r:.5})}function lu(e){if(Fe(e,Or))return!0;let t=Od(e.x,e.z);for(let n=-100;n<=100;n+=100)for(let i=-1;i<=1;i++){let s=Sc.get(t+n+i);if(s){for(let r of s)if(Fe(e,r))return!0}}return!1}function jn(e,t,n){let i=e.duty?.fugitive;if(i&&n!==i&&Fe(t,i))return"\u6D89\u6848\u8F66\u8F86";if(lu(t))return"\u8DEF\u8FB9\u8BBE\u65BD";if(!e.drive&&n!==e.car&&Fe(t,qe(e.car)))return li(e);for(let s of e.traffic)if(s!==n&&Fe(t,s))return"\u6765\u8F66";for(let s of e.people)if(!s.hidden&&s!==n&&Fe(t,s))return"\u884C\u4EBA";return""}function hu(e){if(e.met??=[],e.sent??=[],e.visited??=[],e.memories??=[],e.people&&e.traffic)return;e.people=[],e.traffic=[];let t=n=>!jn(e,n)&&!Fe(e.drive?qe(e):tn(e),n);for(let n=0;n<12;n++){let i=n%2===0,s=n%4<2?1:-1,r=(Math.floor(n/4)-1)*40+(i?-3:3)*s;for(let o=0;o<140;o+=6){let a=(n*37+o+7)%144-72,c={...qe({x:i?a:r,z:i?r:a},i?s*Math.PI/2:s>0?0:Math.PI),horizontal:i,lane:r,dir:s,speed:4.7+n%4};if(t(c)){e.traffic.push(c);break}}}for(let n=0;n<36;n++){let i=n%2===1,s=n%4<2?1:-1,r=(Math.floor((n+4)%12/4)-1)*40+s*9.82;for(let o=0;o<140;o+=3){let a=(n*31+o+53)%144-72,c={id:n,x:i?a:r,z:i?r:a,r:.4,horizontal:i,dir:s,angle:0,step:0,rest:0,wait:0,lane:r};if(n===0&&!o&&Object.assign(c,{x:e.drive?-2.23:.67,z:e.drive?-1.74:-2.58,angle:e.drive?.87:-.275,rest:14,lane:9.82}),t(c)){e.people.push(c);break}}}}function Qs(e,t,n){return!jn(e,t,n)&&!Fe(t,e.drive?qe(e):tn(e))}function kd(e,t,n,i=!1){for(let s of e.traffic){if(s.crashed>e.time){s.braking=!0;continue}let r=s.horizontal?"x":"z",o=s.horizontal?"z":"x";s.lane??=s[o];let a=s.lane,c=Math.abs(e.car[r]-s[r]);if(!e.drive&&c<18){let d=au(qe(e.car),s.horizontal?0:1,s.horizontal?1:0)+1.24,x=Math.round(a/40)*40,g=Math.sign(a-x),p=e.car[o]+d*g,m=e.car[o]-d*g;if(Math.abs(e.car[o]-a)<d){let y=Math.abs(p-x)<7.33?p:m;a+=(y-a)*Math.min(1,(18-c)/10)}}let l=Math.max(-t*3,Math.min(t*3,a-s[o])),u={...s,[r]:s[r]+s.dir*t*s.speed,[o]:s[o]+l},h=s.horizontal?77:125;u[r]>h&&(u[r]=-77),u[r]<-77&&(u[r]=h);let f={...u,[r]:u[r]+s.dir*1.62};s.braking=!Qs(e,u,s)||!Qs(e,f,s),s.braking?l&&Qs(e,{...s,[o]:u[o]},s)&&(s[o]=u[o]):(s[r]=u[r],s[o]=u[o])}for(let s of e.people){if(s.moving=!1,s.hurtUntil>e.minutes)continue;if(!s.hidden&&(e.drive&&e.duty?.signal||i&&(e.z>70||i==="outing"))&&Math.hypot(s.x-e.x,s.z-e.z)<(e.drive?5.4:1.65)){let u=Math.atan2(s.x-e.x,s.z-e.z);for(let h of e.duty?.signal?[0,.81,-.81,1.4,-1.4]:[1.21,-1.21,.81,-.81,0]){let f=u+h,d=tn({x:s.x+Math.sin(f)*t*3.5,z:s.z+Math.cos(f)*t*3.5}),x=g=>Math.abs(g-Math.round(g/40)*40);if(!(Math.min(x(d.x),x(d.z))>11.4||!Qs(e,d,s))){Object.assign(s,{x:d.x,z:d.z,moving:!0,angle:f,path:null,step:s.step+t*3.5}),s.rest=.7;break}}if(s.moving)continue}if(s.rest>0){s.rest-=t;continue}if(s.checkAt==null||e.minutes>=s.checkAt){s.checkAt=e.minutes+3;let u=_s(s,e);(s.plan?.key!==u.key||s.plan?.indoors!==u.indoors)&&(s.plan=u,s.path=null)}if(s.hidden&&s.at===s.plan.key&&s.plan.indoors||s.hidden&&!Qs(e,s,s))continue;s.hidden=!1;let r=kt[s.plan.key].approach;if(Math.hypot(s.x-r.x,s.z-r.z)<1.45){s.at=s.plan.key,s.hidden=s.plan.indoors,s.rest=1.5,s.angle=kt[s.at].face>0?Math.PI:0;continue}for(s.at=null,s.path?.length||(s.path=n(s,r));s.path.length&&Math.hypot(s.x-s.path[0].x,s.z-s.path[0].z)<.26;)s.path.shift();let o=s.path[0]??r,a=Math.atan2(o.x-s.x,o.z-s.z),c=t*(1.45+s.id%5*.14),l=s.id%2?1:-1;for(let u of[0,.86*l,-.86*l,1.48*l,-1.48*l]){let h=a+u,f=tn({x:s.x+Math.sin(h)*c,z:s.z+Math.cos(h)*c}),d=x=>Math.abs(x-Math.round(x/40)*40);if(!(Math.min(d(f.x),d(f.z))>11.45||!Qs(e,f,s))){s.angle=h,s.x=f.x,s.z=f.z,s.step+=c,s.moving=!0,u?s.wait+=t:s.wait=0;break}}s.moving||(s.wait+=t),s.wait>1.15&&(s.path=n({...s,car:e.drive?null:e.car,people:e.people.filter(u=>u!==s),traffic:e.traffic},r,!0),s.wait=0,s.rest=.45)}}function zd(e){for(let t of e.people)t.hidden=!0;for(let t of e.people){t.plan=_s(t,e),t.path=null,t.wait=t.rest=0,t.checkAt=e.minutes+3,t.hidden=!0,t.at=t.plan.indoors?t.plan.key:_s(t,{minutes:e.minutes+1440-100}).key;let n=kt[t.at].approach;if(t.x=n.x,t.z=n.z,!t.plan.indoors){for(let i of[0,1.12,-1.12,2.24,-2.24,3.36,-3.36])if(t.x=n.x+i,Qs(e,t,t)){t.hidden=!1;break}}}}var ta=13,uu=1.8,Te=e=>qr[e.duty?.id],Me=e=>pt[Te(e)?.pin],en=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),ui=e=>!!e.duty&&!e.duty.closed&&e.role===0,Oe=e=>ui(e)&&e.duty.phase==="chase";function fu(e){e.role===0&&(e.records??={},e.duty||Tc(e,0,!1))}function Tc(e,t,n=!0){return e.role!==0||e.heat||!qr[t]||e.duty?.phase==="act"||Oe(e)?!1:(e.duty&&(e.records[e.duty.id]=e.duty),e.duty=e.records[t]??{id:t,phase:"call",seen:[],asked:[],revised:!1,errors:0,tries:0},delete e.records[t],e.duty.pinned=n,!0)}function hi(e){let t=Me(e);if(!t)return[];let n=Math.sign(t.z-Math.round(t.z/40)*40);return[[-2.6,.5],[0,-1.35],[2.7,.35],[-4.45,-.9],[4.5,-.8]].map(([i,s],r)=>({x:t.x+i,z:t.z+n*s,frontX:t.x+i,name:du(e,r),slot:r}))}var du=(e,t)=>t<3?Te(e).items[t][1]:t<5?Te(e).people[t-3][0]:"\u8F66\u5185\u7B14\u5F55";function Yr(e,t){let n=e.duty,i=Te(e);if(!n.seen.includes(t))return"";if(t===5)return i.driver;if(t<3)return i.items[t][3];let[,s,,r,o,a]=i.people[t-3];return s+(n.asked.includes(t)?" "+r:"")+(o!=null&&n.revised?`
\u8865\u5145\u7B14\u5F55\u3000`+a:"")}var cn=e=>ui(e)&&!e.heat&&!e.inside&&!e.drive&&en(Me(e),e)<8.5&&!["call","act","chase"].includes(e.duty.phase);function ea(e,t,n,i){let s=e.duty;if(!cn(e)||!hi(e)[t]||en(e,hi(e)[t])>3.25)return"\u8BF7\u4E0B\u8F66\u8D70\u8FD1\u76EE\u6807\u3002";if(n==="collect")return s.seen.includes(t)||s.seen.push(t),Yr(e,t);if(t<3||!s.seen.includes(t))return"\u5148\u4E86\u89E3\u73B0\u573A\u60C5\u51B5\u3002";let r=Te(e).people[t-3];return n==="ask"?(s.asked.includes(t)||s.asked.push(t),r[3]):!s.asked.includes(t)||!s.seen.includes(i)?"\u5148\u8FFD\u95EE\u5E76\u6536\u96C6\u76F8\u5173\u7269\u8BC1\u3002":r[4]!==i?"\u300C\u8FD9\u4E2A\u6211\u89E3\u91CA\u4E0D\u4E86\u3002\u300D\u8FD9\u4EF6\u7269\u8BC1\u548C\u521A\u624D\u7684\u8BDD\u5BF9\u4E0D\u4E0A\uFF0C\u8BF7\u5148\u6838\u5BF9\u8BB0\u5F55\u3002":(s.revised=!0,r[5])}function na(e){let t=e.duty;return t.phase==="call"||t.phase==="act"?"\u5148\u5230\u73B0\u573A\u89C2\u5BDF\u6848\u53D1\u7ECF\u8FC7":[0,1,2].every(n=>t.seen.includes(n))?t.asked.length<2?"\u4E24\u540D\u8BC1\u4EBA\u90FD\u8981\u8FFD\u95EE":t.revised?Te(e).car&&!t.seen.includes(5)?"\u8FD8\u9700\u622A\u505C\u8F66\u8F86\uFF0C\u6838\u5B9E\u53F8\u673A\u8BF4\u6CD5":"":"\u5411\u6709\u7591\u70B9\u7684\u8BC1\u4EBA\u51FA\u793A\u76F8\u5173\u7269\u8BC1\uFF0C\u53D6\u5F97\u8865\u5145\u7B14\u5F55":"\u73B0\u573A\u8FD8\u6709\u672A\u68C0\u9A8C\u7684\u7269\u4EF6"}function Bd(e,t,n,i){if(!ui(e)||e.heat||na(e))return!1;let s=e.duty,r=Te(e);return t!==r.answer||n===i||![n,i].every(o=>r.proof.includes(o))?(s.errors++,!1):(s.closed=!0,s.pinned=!1,s.reward=Math.max(16,36-s.errors*4-(s.tries>1?4:0)),e.cash+=s.reward,e.rep+=5,!0)}function f1(e){let t=e.duty,n=Me(e);if(t.elapsed=0,t.phase="act",t.pinned=!0,!Te(e).car)return;let i=Math.round(n.z/40)*40,s=Math.abs(n.x)>40?-1:Math.sign(n.x),r=Math.abs(n.x)>40?40:s*40,o=i===0?t.id%2?40:-40:0,a=[[r,i],[r,o],[0,o],[0,i],[r,i]];for(let c of[6,9,3,0,-3,-6,-9]){let l=qe({x:n.x+c*s,z:i},s*Math.PI/2);if(!(jn(e,l)||Fe(l,e.drive?qe(e):tn(e)))){t.fugitive={...l,path:a,corner:0},t.tries++;return}}t.phase="call"}function Vd(e){return!ui(e)||e.heat||e.inside||!e.drive||e.duty.phase!=="lost"||!e.duty.asked.length?!1:(e.duty.phase="call",!0)}function wc(e){let t=e.duty;t.phase="lost",t.route=null,t.fugitive=null,t.follow=!1,t.signal=!1}function Hd(e){return!Oe(e)||!e.drive||e.heat?!1:(e.duty.signal=!e.duty.signal,!0)}function Gd(e,t,n){if(e.role!==0||e.inside||!e.duty)return;if(!e.heat&&n&&!e.duty.pinned&&(e.duty.phase==="call"||e.duty.closed)){let l=qr.findIndex((u,h)=>h!==e.duty.id&&!e.records[h]&&en(pt[u.pin],e)<9);l>=0&&Tc(e,l,!1)}if(!ui(e))return;let i=e.duty;if(e.heat){i.fugitive&&wc(e);return}if(i.phase==="call"&&(i.pinned||n)&&en(Me(e),e)<12){f1(e);return}if(i.phase==="act"){if(i.elapsed+=t,i.elapsed<4.6)return;i.phase=i.fugitive?"chase":"scene",Object.assign(i,{elapsed:0,lock:0,gap:0,follow:!1,signal:!1})}if(!Oe(e))return;i.elapsed+=t;let s=i.fugitive,[r,o]=s.path[s.corner],a=Math.hypot(s.x-r,s.z-o);if(a<.01)s.corner=s.corner===4?1:s.corner+1;else{let l=Math.atan2(r-s.x,o-s.z),u=a<4?5:8.25+Math.sin(i.elapsed*1.19)*1.55,h=Math.min(a,u*t),f=qe({x:s.x+Math.sin(l)*h,z:s.z+Math.cos(l)*h},l);!jn(e,f,s)&&!Fe(f,e.drive?qe(e):tn(e))&&Object.assign(s,f)}let c=en(e,s);i.gap=c>44?i.gap+t:0,e.drive||(i.signal=i.follow=!1),i.lock=i.signal&&c<=ta&&i.elapsed>1.6?i.lock+t:Math.max(0,i.lock-t*1.5),i.lock>=uu?(i.phase="scene",i.route=null,i.seen.push(5),i.signal=i.follow=!1,i.fugitive=null):(i.gap>3.6||i.elapsed>38)&&wc(e)}function Zr(e,t,n){e.heat=Math.min(3,e.heat+t),e.crime=e.time;let i=Math.abs(Math.round(e.z/40)*40-e.z),r=Math.abs(Math.round(e.x/40)*40-e.x)>=11.5||i<11.5&&Math.abs(Math.sin(e.angle))>.707,o=r?e.x:e.z,a=r?Math.sin(e.angle):Math.cos(e.angle),c=Math.abs(a)>.4&&Math.abs(o-20*Math.sign(a))<76?-Math.sign(a):o>0?-1:1;e.patrol??={x:e.x+(r?20*c:0),z:e.z+(r?0:20*c),path:[{x:e.x,z:e.z}]};let l=e.patrol;Object.assign(l,{lost:0,reason:n}),l.dispatched||(l.dispatched=!0,l.arrival=e.time+(n==="\u649E\u4F24\u884C\u4EBA"?5:n==="\u4EA4\u901A\u4E8B\u6545"?1.6:0),l.angle=Math.atan2(e.x-l.x,e.z-l.z),l.cruiser=e.drive&&!jn(e,qe(l)))}var pu=e=>24+12*e.heat;function ia(e,t){let n=Math.min(pu(e),e.cash);return t&&(e.cash-=n,Object.assign(e,{x:26,z:-6,drive:!1,runup:0})),e.heat=0,e.patrol=null,t?"\u5E26\u56DE\u6D3E\u51FA\u6240\uFF0C\u5B9E\u7F34 "+n+" \u5143\u3002":"\u6446\u8131\u8FFD\u6355\u3002\u8857\u574A\u8FD8\u8BB0\u5F97\u8FD9\u4EF6\u4E8B\u3002"}var mu=e=>4+e.heat*1.5;function Wd(e,t,n){let i=e.patrol;if(e.time<i.arrival)return;let s=e.x-i.x,r=e.z-i.z,o=Math.hypot(s,r);if(o<(e.drive?i.cruiser?4.7:2.65:1.7))return ia(e,!0);let a=o<24+e.heat*2;for(let f=1;a&&f<o;f++)a=n(i.x+s*f/o,i.z+r*f/o);if(a){i.lost=0;let f=i.path.at(-1)||i;Math.hypot(e.x-f.x,e.z-f.z)>.65&&i.path.push({x:e.x,z:e.z}),(o<12||i.path.length>55)&&(i.path=[{x:e.x,z:e.z}])}else if(i.lost=(i.lost||0)+t,i.lost>=mu(e))return ia(e,!1);i.cruiser&&!e.drive&&o<10&&(i.cruiser=!1);let c=i.path[0];if(!c)return;let l=Math.hypot(c.x-i.x,c.z-i.z),u=(i.cruiser?10.5:5.75)+e.heat*1.05,h=Math.min(1,t*u/Math.max(l,.001));if(i.angle=Math.atan2(c.x-i.x,c.z-i.z),i.cruiser){let f=qe({x:i.x+(c.x-i.x)*h,z:i.z+(c.z-i.z)*h},i.angle);(!n(f.x,f.z,!0)||jn(e,f))&&(i.cruiser=!1)}i.x+=(c.x-i.x)*h,i.z+=(c.z-i.z)*h,h===1&&i.path.shift()}function Xd(e,t){if(e.contact==="\u6D89\u6848\u8F66\u8F86"||!e.contact||(e.runup||0)<(e.drive?1.55:1.3)||e.time<e.safeUntil)return;let n=e.contact==="\u884C\u4EBA",i=e.contact==="\u6765\u8F66";if(!e.drive&&!i||!e.drive&&!e.traffic.some(a=>Fe(t,a)&&a.speed>0))return;let s=e.runup>5;e.hit=e.time,e.safeUntil=e.time+1.1;let r=e.drive?(n?9:i?29:22)+(s?9:0):0,o=e.drive?n?0:s?18:8:24;if(e.condition=Math.max(0,e.condition-r),e.hp=Math.max(0,e.hp-o),n){let a=e.people.find(c=>!c.hidden&&Fe(c,t));a&&(a.hurtUntil=e.minutes+60,a.moving=!1),e.rep-=5,Zr(e,2,"\u649E\u4F24\u884C\u4EBA")}else if(i&&e.drive){e.rep-=2,Zr(e,1,"\u4EA4\u901A\u4E8B\u6545");let a=e.traffic.find(c=>Fe(c,t));a&&(a.crashed=e.time+6)}if(!e.hp){let a=e.patrol?ia(e,!0):"";return Object.assign(e,{x:-14,z:29,drive:!1,hp:65,runup:0}),e.cash=Math.max(0,e.cash-8),a+"\u7D27\u6025\u9001\u533B\uFF0C\u4F53\u529B\u6062\u590D\u81F3 65\u3002"}return(n?"\u649E\u4F24\u884C\u4EBA\uFF01\u4E0B\u8F66\u53EF\u65BD\u6551":i?"\u53D1\u751F\u78B0\u649E":"\u649E\u4E0A"+e.contact)+(r?" \xB7 \u8F66\u51B5 \u2212"+r:"")+(o?" \xB7 \u5065\u5EB7 \u2212"+o:"")+(e.heat?" \xB7 \u5DE1\u8B66\u51FA\u52A8":"")}function qd(e,t){if(!(!t||e.drive||t.hidden||!(t.hurtUntil>e.minutes)||Math.hypot(t.x-e.x,t.z-e.z)>3.5))return t.hurtUntil=0,t.rest=4,e.rep+=2,e.patrol?.reason==="\u649E\u4F24\u884C\u4EBA"&&(e.heat=Math.max(1,e.heat-1)),"\u6276\u5230\u8DEF\u65C1\uFF0C\u8054\u7CFB\u6025\u8BCA\u3002\u4EBA\u7F18 +2\uFF0C\u4ECD\u9700\u627F\u62C5\u4E8B\u6545\u8D23\u4EFB\u3002"}var ji=[["\u6563\u4E86\u4E00\u5730\u7684\u96F6\u94B1","\u4E00\u53EA\u5E03\u888B\u522E\u5728\u81EA\u884C\u8F66\u4E0A\uFF0C\u786C\u5E01\u6EDA\u5230\u4E86\u8DEF\u6CBF\u5E95\u4E0B\u3002",[["\u6361\u9F50\u8FD8\u7ED9\u5931\u4E3B","\u8857\u574A\u975E\u585E\u7ED9\u4F60\u4E24\u5757\u7CD6\u94B1\u3002",{rep:3,cash:2}],["\u5077\u5077\u7559\u4E0B\u51E0\u679A \xB7 \u89E6\u53D1\u8FFD\u6355","\u65C1\u8FB9\u5356\u7CD6\u846B\u82A6\u7684\u5927\u7237\u770B\u89C1\u4E86\u3002",{rep:-4,cash:9,crime:!0}]]],["\u6253\u6ED1\u7684\u677F\u8F66","\u62C9\u7164\u7684\u677F\u8F66\u5728\u5761\u4E0B\u76F4\u6253\u8F6C\uFF0C\u6709\u4EBA\u62DB\u624B\u558A\u4F60\u642D\u628A\u624B\u3002",[["\u4E00\u8D77\u63A8\u8F66 \xB7 \u5065\u5EB7 \u22128","\u624B\u5FC3\u78E8\u7EA2\u4E86\uFF0C\u8F66\u603B\u7B97\u4E0A\u4E86\u5761\u3002",{hp:-8,cash:8,rep:3}],["\u501F\u7089\u7070\u57AB\u8F66\u8F6E","\u7089\u7070\u94FA\u5F00\uFF0C\u8F66\u8F6E\u7A33\u7A33\u5730\u54AC\u4F4F\u4E86\u5730\u9762\u3002",{rep:2}]]],["\u70EB\u624B\u7684\u70E4\u5730\u74DC","\u70E4\u5730\u74DC\u521A\u51FA\u7089\uFF0C\u70ED\u6C14\u4ECE\u62A5\u7EB8\u7F1D\u91CC\u94BB\u51FA\u6765\u3002",[["\u4E70\u4E00\u4E2A \xB7 2 \u5143","\u4F60\u5728\u638C\u5FC3\u6765\u56DE\u5012\u7740\u5730\u74DC\uFF0C\u4E00\u53E3\u4E0B\u53BB\uFF0C\u624B\u811A\u90FD\u6696\u4E86\u3002",{cash:-2,hp:22}],["\u5305\u4E24\u4EFD\u7ED9\u6E05\u626B\u5DE5 \xB7 4 \u5143","\u8FDC\u5904\u6325\u8FC7\u6765\u4E24\u628A\u5927\u626B\u5E1A\u3002",{cash:-4,rep:4}]]],["\u7834\u4E86\u7684\u624B\u5957","\u6709\u4EBA\u6B63\u7528\u7259\u6495\u80F6\u5E03\uFF0C\u6307\u5C16\u88AB\u94C1\u4E1D\u5212\u7834\u4E86\u3002",[["\u9001\u4E00\u5377\u7EF7\u5E26","\u4F24\u53E3\u5305\u597D\u4E86\uFF0C\u5BF9\u65B9\u7ED9\u4F60\u62E7\u7D27\u4E86\u8F66\u4E0A\u7684\u677E\u87BA\u4E1D\u3002",{kits:-1,rep:4,condition:20}],["\u5E2E\u5FD9\u53BB\u536B\u751F\u6240\u6302\u53F7","\u62A4\u58EB\u5E26\u4ED6\u8FDB\u5C4B\u6362\u836F\uFF0C\u7ED9\u4F60\u4E00\u5377\u5907\u7528\u7EF7\u5E26\u3002",{kits:1,rep:1}]]],["\u4E00\u5F20\u591A\u4F59\u7684\u7535\u5F71\u7968","\u524D\u6392\u6B63\u4E2D\u95F4\uFF0C\u8FD8\u80FD\u770B\u6E05\u5B57\u5E55\u3002\u4F60\u63A5\u4E0D\u63A5\uFF1F",[["\u8F6C\u9001\u7ED9\u503C\u591C\u73ED\u7684\u5DE5\u4EBA","\u4ED6\u628A\u7968\u5939\u5728\u80F8\u524D\u53E3\u888B\u91CC\uFF0C\u6084\u6084\u54FC\u8D77\u4E3B\u9898\u66F2\u3002",{rep:3}],["\u5E2E\u5FD9\u9000\u7968","\u552E\u7968\u5458\u5BF9\u4E86\u7968\u6839\uFF0C\u9000\u56DE\u516D\u5143\u8DD1\u817F\u8D39\u3002",{cash:6}]],"night"],["\u8DEF\u53E3\u7EC3\u644A","\u65E9\u5E02\u644A\u4E3B\u652F\u4E0D\u8D77\u5E06\u5E03\u68DA\uFF0C\u4E00\u9635\u98CE\u6380\u7FFB\u4E86\u8D27\u7B50\u3002",[["\u7CFB\u7D27\u98CE\u7EF3","\u6709\u4EBA\u585E\u7ED9\u4F60\u4E00\u526F\u68C9\u624B\u5957\u3002",{rep:2,hp:10}],["\u5E2E\u5FD9\u770B\u644A","\u644A\u4E3B\u56DE\u6765\u4E86\uFF0C\u9012\u7ED9\u4F60\u4E00\u6C93\u96F6\u94B1\u3002",{cash:7}]],"day"],["\u7F20\u5728\u7EBF\u4E0A\u7684\u71D5\u5B50","\u4E00\u53EA\u6C99\u71D5\u98CE\u7B5D\u7F20\u5728\u521A\u5192\u82BD\u7684\u6811\u68A2\u3002\u6811\u4E0B\u7684\u4EBA\u62FD\u7740\u7EBF\uFF0C\u4E0D\u6562\u518D\u4F7F\u52B2\u3002",[["\u501F\u6765\u667E\u8863\u7AFF\u6311\u7EBF","\u71D5\u5B50\u4E00\u5934\u624E\u56DE\u84DD\u5929\uFF0C\u5C3E\u5DF4\u6296\u5F97\u50CF\u5728\u7B11\u3002",{rep:3}],["\u62FF\u62A5\u7EB8\u518D\u7CCA\u4E00\u53EA","\u4E24\u53EA\u71D5\u5B50\u4E00\u9AD8\u4E00\u4F4E\uFF0C\u6700\u540E\u90FD\u843D\u5728\u5C4B\u6A90\u4E0A\u3002",{cash:-1,hp:10,rep:2}]],null,1],["\u4E00\u628A\u9999\u693F\u82BD","\u7EB8\u5305\u91CC\u9732\u51FA\u51E0\u7247\u7D2B\u7EA2\u8272\u7684\u5AE9\u53F6\u3002\u5927\u5A18\u8BF4\uFF0C\u4ECA\u5E74\u5934\u4E00\u832C\uFF0C\u53EA\u5269\u8FD9\u4E00\u628A\u3002",[["\u4E70\u56DE\u53BB\u7092\u9E21\u86CB \xB7 3 \u5143","\u9694\u58C1\u95FB\u89C1\u9999\u5473\uFF0C\u6572\u95E8\u9001\u6765\u4E24\u5F20\u6625\u997C\u3002",{cash:-3,hp:24}],["\u5E2E\u5927\u5A18\u6536\u644A","\u6298\u53E0\u684C\u4E0B\u9762\u85CF\u7740\u4E00\u679D\u5C0F\u82B1\uFF0C\u9001\u7ED9\u4F60\u4E86\u3002",{rep:2}]],null,1],["\u51B0\u68CD\u7BB1\u7684\u68C9\u88AB","\u51B0\u68CD\u7BB1\u7684\u68C9\u88AB\u4ECE\u540E\u67B6\u6ED1\u4E0B\u6765\uFF0C\u7EA2\u8C46\u51B0\u68CD\u6B63\u5F80\u4E0B\u6EF4\u6C34\u3002",[["\u5E2E\u7740\u5406\u559D","\u6536\u97F3\u673A\u54CD\u8D77\u7403\u8D5B\u89E3\u8BF4\uFF0C\u534A\u6761\u8857\u7684\u4EBA\u90FD\u6765\u4E70\u51B0\u68CD\u3002",{cash:6,rep:1}],["\u4E70\u51E0\u6839\u5206\u7ED9\u4E58\u51C9\u7684\u8857\u574A \xB7 4 \u5143","\u4E00\u6392\u5C0F\u677F\u51F3\u4E0A\u54CD\u8D77\u6574\u9F50\u7684\u5494\u5693\u58F0\u3002",{cash:-4,hp:15,rep:3}]],null,2],["\u6C5F\u98CE\u91CC\u7684\u9732\u5929\u7535\u5F71","\u653E\u6620\u961F\u6B63\u627E\u4EBA\u642D\u94F6\u5E55\uFF0C\u767D\u5E03\u88AB\u6C5F\u98CE\u5439\u6210\u4E00\u53EA\u5927\u53E3\u888B\u3002",[["\u6276\u7A33\u7AF9\u7AFF","\u6700\u540E\u4E00\u6839\u7EF3\u62C9\u7D27\u4E86\u3002\u4ECA\u665A\u7ED9\u4F60\u7559\u4E2A\u5934\u6392\u5EA7\u3002",{hp:-5,rep:3}],["\u5E2E\u653E\u6620\u5458\u63A5\u597D\u5587\u53ED","\u8BD5\u97F3\u7B2C\u4E00\u53E5\uFF0C\u7ADF\u662F\u4F60\u719F\u6089\u7684\u8001\u6B4C\u3002",{cash:5,hp:6}]],null,2],["\u56E4\u79CB\u83DC","\u4E00\u8F66\u767D\u83DC\u521A\u9760\u8DEF\u8FB9\uFF0C\u697C\u4E0A\u6709\u4EBA\u558A\uFF0C\u7ED9\u4E09\u697C\u4E5F\u7559\u4E24\u6346\uFF01",[["\u62AC\u4E0A\u4E09\u697C","\u56DE\u6765\u65F6\u624B\u91CC\u591A\u4E86\u4E00\u7F50\u814C\u9EC4\u74DC\u548C\u51E0\u5757\u8F9B\u82E6\u94B1\u3002",{hp:-7,cash:9,rep:2}],["\u5E2E\u5FD9\u8FC7\u79E4","\u79E4\u6746\u9AD8\u9AD8\u7FD8\u8D77\uFF0C\u8C01\u5BB6\u90FD\u6CA1\u5C11\u7ED9\u3002",{rep:3}]],null,3],["\u5939\u5728\u4E66\u91CC\u7684\u7EA2\u53F6","\u65E7\u4E66\u644A\u4E0A\uFF0C\u4E00\u7247\u7EA2\u53F6\u4ECE\u4E66\u9875\u95F4\u6ED1\u4E0B\u6765\u3002\u53F6\u80CC\u5199\u7740\u4E00\u4E2A\u6BD5\u4E1A\u73ED\u7684\u540D\u5B57\u3002",[["\u8BF7\u644A\u4E3B\u7559\u7ED9\u8001\u540C\u5B66","\u6709\u4EBA\u8BA4\u51FA\u4E86\u7B14\u8FF9\uFF0C\u4E00\u53E3\u6C14\u62A5\u51FA\u534A\u4E2A\u73ED\u7684\u540D\u5B57\u3002",{rep:3}],["\u4E70\u4E0B\u4E66\u9001\u7ED9\u5B66\u6821 \xB7 2 \u5143","\u8001\u5E08\u628A\u90A3\u7247\u7EA2\u53F6\u5939\u56DE\u539F\u6765\u7684\u4E00\u9875\u3002",{cash:-2,rep:4}]],null,3]],ys=e=>e.people.find(t=>t.id===e.meeting?.person);function Yd(e,t=Math.random){if(e.meeting){if(e.meeting.until>e.minutes&&!e.heat)return;e.meeting=null,e.nextMeeting=e.minutes+32}if(e.heat||e.minutes<(e.nextMeeting??=e.minutes+14))return;e.nextMeeting=e.minutes+5;let n=e.people.filter(o=>!o.hidden&&!(o.hurtUntil>e.minutes)&&Math.hypot(o.x-e.x,o.z-e.z)<26&&[o.x,o.z].some(a=>Math.abs(a-Math.round(a/40)*40)>=8)).sort((o,a)=>Math.hypot(o.x-e.x,o.z-e.z)-Math.hypot(a.x-e.x,a.z-e.z))[0];if(!n)return;let i=ue(e)>=6&&ue(e)<18?"day":"night",s=ji.map((o,a)=>a).filter(o=>o!==e.lastMeeting&&(!ji[o][3]||ji[o][3]===i)).filter(o=>ji[o][4]==null||ji[o][4]===Dn(e)),r=s[Math.floor(t()*s.length)];e.meeting={id:r,person:n.id,until:e.minutes+70},n.rest=35,e.lastMeeting=r}function Zd(e,t,n){if(!e.meeting||e.heat||e.drive||e.inside||ys(e)!==t||Math.hypot(e.x-t.x,e.z-t.z)>3.5)return;let[,i,s]=ji[e.meeting.id][2][n];for(let o of["hp","cash","kits"])if(e[o]+(s[o]||0)<(o==="hp"?1:0))return"\u5065\u5EB7\u3001\u96F6\u94B1\u6216\u7EF7\u5E26\u4E0D\u8DB3\uFF0C\u6362\u4E2A\u529E\u6CD5\u5427\u3002";let r=[];for(let[o,a]of Object.entries({hp:"\u5065\u5EB7",cash:"\u73B0\u91D1",kits:"\u7EF7\u5E26",rep:"\u4EBA\u7F18",condition:"\u8F66\u51B5"})){let c=e[o];e[o]=Math.min(o==="hp"||o==="condition"?100:1/0,c+(s[o]||0));let l=e[o]-c;l&&r.push(a+(l>0?" +":" ")+l)}return s.crime&&Zr(e,1,"\u62FE\u94B1\u4E0D\u8FD8"),e.helped=(e.helped||0)+1,e.meeting=null,e.nextMeeting=e.minutes+34,t.rest=2,i+`
`+r.join("\u3000")}var Ms=[{title:"\u505C\u7535\u7684\u697C\u9053",shift:"night",effect:"dark",lead:"\u4E00\u5382\u5BB6\u5C5E\u9662\u7A81\u7136\u505C\u7535\u3002\u697C\u4E0A\u6709\u817F\u811A\u4E0D\u4FBF\u7684\u8001\u4EBA\uFF0C\u697C\u9053\u91CC\u5168\u9760\u624B\u7535\u7167\u7740\u3002",stops:[[11,"\u5FAA\u7740\u624B\u7535\u5149\u627E\u5230\u5F20\u5927\u7237","\u67E5\u914D\u7535\u7BB1"],[7,"\u7194\u65AD\u5668\u70E7\u574F\u4E86\u3002\u5E93\u623F\u8FD8\u6709\u6700\u540E\u4E00\u53EA\u5907\u4EF6\u3002","\u9886\u5907\u7528\u74F7\u82AF"],[11,"\u5C4B\u91CC\u4F20\u6765\u5B69\u5B50\u7EC3\u7434\u7684\u58F0\u97F3\uFF0C\u53EA\u5DEE\u5408\u4E0A\u7535\u95F8\u3002","\u63A8\u95F8\u9001\u7535"]],ending:"\u6574\u6761\u8857\u7684\u7A97\u5B50\u53C8\u4EAE\u4E86\u3002\u5F20\u5927\u7237\u628A\u624B\u7535\u6536\u8FDB\u4E86\u68C9\u8884\u3002"},{title:"\u96EA\u591C\u672B\u73ED\u8F66",shift:"night",effect:"snow",lead:"\u96EA\u8D8A\u4E0B\u8D8A\u5927\uFF0C\u672B\u73ED\u7535\u8F66\u6CA1\u7B49\u5230\u4E00\u5217\u665A\u70B9\u7684\u706B\u8F66\u3002\u8C03\u5EA6\u5BA4\u60F3\u52A0\u5F00\u4E00\u8D9F\u8F66\u3002",stops:[[12,"\u8C03\u5EA6\u5458\u6307\u7740\u7A7A\u7740\u7684\u53D1\u8F66\u683C\u3002","\u63A5\u8FC7\u52A0\u73ED\u8F66\u724C"],[5,"\u68C0\u7968\u5458\u8BF4\u8FD8\u6709\u516D\u4E2A\u4E58\u5BA2\uFF0C\u5176\u4E2D\u4E24\u4EBA\u4F4F\u5382\u533A\u3002","\u6E05\u70B9\u6EDE\u7559\u65C5\u5BA2"],[12,"\u8DE8\u8FC7\u9053\u53E3\uFF0C\u8F66\u7AD9\u7684\u4FE1\u53F7\u706F\u5DF2\u7ECF\u4EAE\u4E86\u3002","\u901A\u77E5\u52A0\u5F00\u4E00\u73ED"]],fork:["\u5F00\u51FA\u79DF\u8F66\u5206\u6279\u9001\u4EBA \xB7 \u9700\u9A7E\u8F66",[11,"\u6700\u540E\u4E24\u4F4D\u4E58\u5BA2\u4F4F\u5728\u5BB6\u5C5E\u9662\u3002","\u9001\u5230\u697C\u4E0B"],"\u4E58\u5BA2\u7ED9\u4E86\u4F60\u8F66\u8D39\uFF0C\u8FD8\u628A\u70ED\u4E4E\u7684\u8336\u53F6\u86CB\u585E\u8FDB\u4E86\u4F60\u624B\u91CC\u3002",26,3,"taxi"],ending:"\u4E00\u58F0\u957F\u94C3\uFF0C\u672B\u73ED\u8F66\u91CD\u65B0\u51FA\u7AD9\u3002\u6700\u540E\u4E24\u4F4D\u4E58\u5BA2\u5750\u5230\u4E86\u6696\u98CE\u53E3\u65C1\u3002"},{title:"\u627E\u56DE\u7684\u58F0\u97F3",shift:"night",lead:"\u6587\u5316\u5BAB\u4E34\u65F6\u52A0\u6620\uFF0C\u7247\u5B50\u6709\u753B\u65E0\u58F0\u3002\u653E\u6620\u5458\u6025\u5F97\u6EE1\u624B\u662F\u6CB9\u3002",stops:[[0,"\u78C1\u5934\u574F\u4E86\uFF0C\u8001\u5468\u8FD8\u8BB0\u5F97\u5F55\u50CF\u5385\u6709\u540C\u6B3E\u673A\u5668\u3002","\u8BB0\u4E0B\u673A\u578B"],[1,"\u5C0F\u5B5F\u7FFB\u51FA\u4E00\u53F0\u8001\u673A\u5668\uFF0C\u78C1\u5934\u8FD8\u80FD\u7528\u3002","\u62C6\u4E0B\u78C1\u5934"],[0,"\u524D\u6392\u7684\u4EBA\u5DF2\u7ECF\u5F00\u59CB\u81EA\u5DF1\u914D\u53F0\u8BCD\u4E86\u3002","\u63A5\u7EBF\u8BD5\u97F3"]],ending:"\u94F6\u5E55\u91CC\u7684\u706B\u8F66\u62C9\u54CD\u6C7D\u7B1B\uFF0C\u7B2C\u4E00\u6392\u7B11\u6210\u4E00\u7247\u3002"},{title:"\u6E05\u6668\u7684\u51BB\u68A8",winter:!0,shift:"day",lead:"\u4E00\u7B50\u51BB\u68A8\u4ECE\u68DA\u8F66\u4E0A\u6EDA\u4E86\u4E0B\u6765\uFF0C\u7EB8\u7B7E\u4E0A\u53EA\u5269\u4E00\u4E2A\u738B\u5B57\u3002",stops:[[5,"\u9EBB\u7EF3\u4E0A\u5939\u7740\u4E00\u5F20\u5C0F\u7968\u3002","\u6361\u8D77\u5C0F\u7968"],[2,"\u5170\u59E8\u8BA4\u51FA\u662F\u738B\u5927\u5A18\u8BA2\u7684\u5E74\u8D27\u3002","\u6838\u5BF9\u8FDB\u8D27\u672C"],[8,"\u738B\u5927\u5A18\u6B63\u4E3E\u7740\u7A7A\u7B50\u627E\u4EBA\u3002","\u7269\u5F52\u539F\u4E3B"]],ending:"\u51BB\u68A8\u6CE1\u5728\u5927\u642A\u74F7\u76C6\u91CC\uFF0C\u738B\u5927\u5A18\u591A\u76DB\u4E86\u7897\u70ED\u6C64\u7ED9\u4F60\u3002",heal:25},{title:"\u88AB\u96EA\u57CB\u4F4F\u7684\u7AD9\u724C",shift:"day",effect:"snow",lead:"\u98CE\u96EA\u5C01\u4F4F\u4E86\u7AD9\u724C\uFF0C\u65E9\u73ED\u5DE5\u4EBA\u6392\u9519\u4E86\u961F\u3002\u6709\u4EBA\u5DEE\u70B9\u6ED1\u5230\u8F66\u9053\u4E0A\u3002",stops:[[12,"\u94C1\u94F2\u90FD\u51BB\u5728\u5899\u6839\u4E86\u3002","\u628A\u4EBA\u9886\u5230\u5019\u8F66\u5BA4"],[3,"\u5927\u52C7\u4ECE\u7089\u5B50\u65C1\u53D6\u4E0B\u4E24\u628A\u94C1\u94F2\u3002","\u501F\u94F2\u5B50\u548C\u6C99\u888B"],[12,"\u5148\u628A\u8E0F\u6B65\u4E0A\u7684\u51B0\u78B4\u94F2\u6389\u3002","\u94FA\u9632\u6ED1\u6C99"]],ending:"\u8DEF\u9762\u9732\u4E86\u51FA\u6765\uFF0C\u6392\u961F\u7684\u4EBA\u8BA9\u51FA\u4E00\u6761\u9053\u7ED9\u8001\u4EBA\u3002"},{title:"\u6CA1\u6709\u7F72\u540D\u7684\u5956\u72B6",shift:"day",lead:"\u5382\u62A5\u8981\u520A\u4E00\u5F20\u4E09\u5341\u5E74\u524D\u7684\u5408\u5F71\uFF0C\u7167\u7247\u91CC\u7684\u5973\u710A\u5DE5\u8FD8\u6CA1\u627E\u5230\u3002",stops:[[10,"\u4EAE\u4EAE\u9012\u6765\u4E00\u5F20\u5E26\u6709\u5382\u5FBD\u7684\u7167\u7247\u3002","\u8FA8\u8BA4\u5382\u5FBD"],[7,"\u8001\u73ED\u957F\u8BA4\u51FA\u4E86\u5F53\u5E74\u7684\u5F92\u5F1F\u3002","\u67E5\u9605\u82B1\u540D\u518C"],[11,"\u95E8\u5F00\u4E86\uFF0C\u7167\u7247\u91CC\u7684\u59D1\u5A18\u5DF2\u7ECF\u5F53\u4E86\u5976\u5976\u3002","\u5F81\u6C42\u520A\u767B\u540C\u610F"]],fork:["\u4FDD\u62A4\u5979\u7684\u9690\u79C1\uFF0C\u6539\u767B\u96C6\u4F53\u7167",[10,"\u8BB0\u8005\u5728\u7B49\u4F60\u786E\u8BA4\u65B0\u7684\u6807\u9898\u3002","\u628A\u540D\u5B57\u7559\u5728\u80CC\u9762"],"\u62A5\u793E\u767B\u4E86\u96C6\u4F53\u7167\u3002\u7167\u7247\u80CC\u9762\uFF0C\u662F\u5168\u73ED\u5DE5\u53CB\u7684\u7B7E\u540D\u3002",12,7],ending:"\u665A\u62A5\u5934\u7248\u4E0A\u7EC8\u4E8E\u5370\u51FA\u4E86\u5979\u7684\u540D\u5B57\u3002"},{title:"\u96EA\u5730\u91CC\u7684\u8F66\u8F99",effect:"crash",lead:"\u4E00\u8F86\u8F66\u5728\u533B\u9662\u9644\u8FD1\u6253\u6ED1\uFF0C\u53F8\u673A\u626D\u4F24\u4E86\u811A\u3002\u6025\u8BCA\u5BA4\u6B63\u5728\u627E\u4EBA\u5E2E\u5FD9\u3002",stops:[[6,"\u5148\u628A\u4F24\u8005\u9001\u8FDB\u6025\u8BCA\u3002","\u534F\u52A9\u5305\u624E"],[4,"\u503C\u73ED\u6C11\u8B66\u94FA\u5F00\u8857\u533A\u56FE\u3002","\u6807\u51FA\u7ED3\u51B0\u8DEF\u53E3"],[3,"\u5927\u52C7\u542C\u8BF4\u4F60\u5E2E\u4E86\u5FD9\uFF0C\u987A\u624B\u68C0\u4FEE\u4E86\u4F60\u7684\u51FA\u79DF\u8F66\u3002","\u5B89\u6392\u62D6\u8F66\u6E05\u969C"]],fork:["\u81EA\u5DF1\u5E26\u5DE5\u5177\u6E05\u969C \xB7 \u9700\u673A\u4FEE\u5DE5",[6,"\u4F24\u8005\u6B63\u62C5\u5FC3\u81EA\u5DF1\u7684\u8F66\u3002","\u5F52\u8FD8\u8F66\u94A5\u5319"],"\u8F66\u4E3B\u6536\u56DE\u94A5\u5319\uFF0C\u7ED9\u4F60\u4ECB\u7ECD\u4E86\u4E00\u7B14\u7EF4\u4FEE\u751F\u610F\u3002",28,5,"mechanic"],ending:"\u4E8B\u6545\u8F66\u62D6\u8D70\u4E86\uFF0C\u51FA\u79DF\u8F66\u7684\u8F66\u51B5\u4E5F\u5DF2\u6062\u590D\u3002",repair:!0},{title:"\u6025\u8BCA\u5BA4\u7684\u7EA2\u56F4\u5DFE",lead:"\u62A4\u58EB\u6361\u5230\u4E00\u6761\u7EA2\u56F4\u5DFE\uFF0C\u5939\u5C42\u91CC\u7F1D\u7740\u534A\u5F20\u957F\u9014\u7535\u8BDD\u5355\u3002",stops:[[6,"\u7535\u8BDD\u5355\u4E0A\u8FD8\u5269\u56DB\u4F4D\u53F7\u7801\u3002","\u6284\u4E0B\u53F7\u7801"],[9,"\u8BDD\u52A1\u5458\u67E5\u5230\u662F\u8F66\u7AD9\u6253\u6765\u7684\u3002","\u8BF7\u8BDD\u52A1\u5458\u8F6C\u63A5"],[5,"\u4E00\u4F4D\u6BCD\u4EB2\u6B63\u5728\u5019\u8F66\u5BA4\u7FFB\u884C\u674E\u3002","\u5F52\u8FD8\u56F4\u5DFE"]],fork:["\u8BF7\u7535\u53F0\u64AD\u5BFB\u4EBA\u542F\u4E8B",[0,"\u6587\u5316\u5BAB\u5E7F\u64AD\u5BA4\u8BA9\u4F60\u7559\u4E0B\u5B69\u5B50\u7684\u59D3\u540D\u3002","\u64AD\u62A5\u5931\u7269"],"\u6563\u573A\u94C3\u54CD\uFF0C\u4E00\u5BB6\u4EBA\u5FAA\u7740\u5E7F\u64AD\u5728\u95E8\u53E3\u56E2\u805A\u3002",10,8],ending:"\u6BCD\u4EB2\u628A\u56F4\u5DFE\u7ED5\u5728\u5B69\u5B50\u8116\u5B50\u4E0A\u3002\u62A4\u58EB\u9001\u4E86\u4F60\u4E00\u5377\u65B0\u7EB1\u5E03\u3002",kit:!0},{title:"\u9505\u7089\u623F\u7684\u767D\u6C7D",effect:"steam",lead:"\u6FA1\u5802\u5916\u767D\u6C7D\u76F4\u5192\uFF0C\u503C\u73ED\u5E08\u5085\u6000\u7591\u662F\u65E7\u7BA1\u9053\u88C2\u4E86\u3002",stops:[[13,"\u6F0F\u6C34\u7684\u58F0\u97F3\u4ECE\u5730\u677F\u4E0B\u4F20\u6765\u3002","\u5173\u6389\u8FDB\u6C34\u9600"],[3,"\u65E7\u578B\u53F7\u7684\u7BA1\u7B8D\u53EA\u5269\u4E24\u53EA\u3002","\u9886\u7BA1\u7B8D"],[13,"\u5E08\u5085\u5DF2\u7ECF\u628A\u88C2\u53E3\u6E05\u7406\u5E72\u51C0\u3002","\u62E7\u7D27\u7BA1\u7B8D\u8BD5\u6C34"]],ending:"\u8001\u6FA1\u5802\u53C8\u5F00\u4E86\u3002\u5E08\u5085\u5F80\u4F60\u7684\u6696\u58F6\u91CC\u704C\u6EE1\u4E86\u70ED\u6C34\u3002",heal:20},{title:"\u4E24\u5F20\u4E0D\u540C\u7684\u6708\u7968",lead:"\u6709\u4EBA\u62FF\u7740\u540C\u53F7\u6708\u7968\u5750\u8F66\uFF0C\u552E\u7968\u5458\u4E0D\u6562\u8BA9\u4E24\u4E2A\u8001\u4EBA\u4E2D\u9014\u4E0B\u8F66\u3002",stops:[[12,"\u6708\u7968\u80CC\u9762\u90FD\u6709\u7F16\u53F7\uFF0C\u518D\u4ED4\u7EC6\u770B\u770B\u3002","\u6BD4\u5BF9\u94A2\u5370"],[10,"\u62A5\u520A\u4EAD\u7559\u7740\u53BB\u5E74\u548C\u4ECA\u5E74\u7684\u4E24\u4EFD\u6837\u7968\u3002","\u6838\u5BF9\u5E74\u4EFD"],[12,"\u65E7\u7968\u662F\u8001\u4E24\u53E3\u4FDD\u7559\u7684\u7ED3\u5A5A\u7EAA\u5FF5\u3002","\u89E3\u91CA\u8BEF\u4F1A"]],ending:"\u4E24\u4EBA\u7528\u65B0\u7968\u4E0A\u4E86\u8F66\uFF0C\u65E7\u7968\u53C8\u5939\u56DE\u76F8\u518C\u3002"}],Fn=e=>Ms[e.bulletin.id],nn=e=>e.bulletin.alternate?Fn(e).fork[1]:Fn(e).stops[e.bulletin.step],Jd=e=>Fn(e).effect;function tr(e,t=Math.random){let n=ue(e)>=6&&ue(e)<18?"day":"night",i=Ms.map((o,a)=>a).filter(o=>(!Ms[o].shift||Ms[o].shift===n)&&o!==e.bulletin?.id).filter(o=>re(e)||!["snow","crash"].includes(Ms[o].effect)&&!Ms[o].winter),s=i.filter(o=>!e.completed.includes(o)),r=s.length?s:i;e.bulletin={id:r[Math.floor(t()*r.length)],step:0,taken:!1,until:e.minutes+150}}function xu(e){e.patrol&&(e.patrol.reason??="\u987A\u8D70\u96F6\u94B1"),e.minutes??=1230,e.hp??=100,e.condition??=100,e.kits??=1,e.completed??=[],e.clippings??=[],e.bulletin||tr(e)}function $d(e){let t=e.bulletin,n=Fn(e);return n.lead+`

`+(t.taken?"\u7B2C "+(t.step+1)+" \u7AD9\u3000"+nn(e)[1]:"\u5C1A\u672A\u63A5\u624B\uFF0C\u7EA6 "+Math.ceil((t.until-e.minutes)/2)+" \u79D2\u540E\u6362\u53F0")+`
`+pt[nn(e)[0]].name+" \xB7 "+nn(e)[2]+"\u3000\u62A5\u916C "+(t.alternate?n.fork[3]:18)+" \u5143"}function Kd(e,t,n=!1){let i=e.bulletin;if(e.heat||!i.taken||nn(e)[0]!==t)return"\u6682\u65F6\u65E0\u6CD5\u5904\u7406\u3002";let s=Fn(e);if(n){if(!s.fork||i.step!==1)return"\u8FD9\u91CC\u6CA1\u6709\u5176\u4ED6\u7EBF\u7D22\u3002";if(s.fork[5]==="taxi"&&!e.drive)return"\u8BF7\u5148\u4E0A\u8F66\uFF0C\u518D\u5B89\u6392\u63A5\u9001\u3002";if(s.fork[5]==="mechanic"&&e.role!==2)return"\u9700\u8981\u673A\u4FEE\u5DE5\u7684\u5DE5\u5177\uFF0C\u8BF7\u9009\u62E9\u6807\u8BB0\u8DEF\u53E3\u3002";i.alternate=!0}if(i.step++,i.step<s.stops.length)return nn(e)[1]+" \u53BB"+pt[nn(e)[0]].name;let[r,o,a]=i.alternate?s.fork.slice(2):[s.ending,18,4];return e.cash+=o,e.rep+=a,s.heal&&(e.hp=Math.min(100,e.hp+s.heal)),s.kit&&!i.alternate&&e.kits++,s.repair&&!i.alternate&&(e.condition=100),e.completed.includes(i.id)||e.completed.push(i.id),e.clippings.unshift("\u7B2C"+(Math.floor(e.minutes/1440)+1)+"\u5929 "+En(e)+"\u3000"+s.title+`
`+r),e.clippings.length=Math.min(10,e.clippings.length),tr(e),r+" +"+o+" \u5143\uFF0C\u4EBA\u7F18 +"+a}var yu=["\u6C11\u8B66","\u51FA\u79DF\u8F66\u53F8\u673A","\u673A\u4FEE\u5DE5"],Ec=[[[0,"\u96EA\u5730\u91CC\u7684\u5931\u7269","\u6587\u5316\u5BAB\u6563\u573A\uFF0C\u653E\u6620\u5458\u8001\u5468\u8BF4\u88C5\u7740\u5168\u73ED\u5DE5\u94B1\u7684\u84DD\u5E03\u5305\u6CA1\u4E86\u3002\u53F0\u9636\u4E0A\u53EA\u6709\u4E00\u9053\u62D6\u75D5\uFF0C\u901A\u5411\u5F55\u50CF\u5385\u3002","\u767B\u8BB0\u62A5\u6848"],[1,"\u501F\u6765\u7684\u63A8\u8F66","\u8001\u677F\u9012\u6765\u4E00\u672C\u78C1\u5E26\u79DF\u501F\u7C3F\u3002\u516B\u70B9\u5341\u5206\uFF0C\u7A7F\u68C9\u5927\u8863\u7684\u9001\u8D27\u5458\u501F\u8D70\u4E86\u72EC\u8F6E\u8F66\uFF0C\u8BF4\u662F\u8981\u7ED9\u98DF\u6742\u5E97\u9001\u6C7D\u6C34\u3002","\u8BB0\u4E0B\u53E3\u4F9B"],[2,"\u6C7D\u6C34\u7BB1\u5E95","\u6728\u7BB1\u5361\u7740\u4E00\u5757\u84DD\u5E03\uFF0C\u8F66\u628A\u4E0A\u7CFB\u7740\u987A\u53D1\u4FEE\u7406\u90E8\u7684\u724C\u5B50\u3002\u5E97\u4E3B\u8BF4\u9001\u8D27\u5458\u4E00\u8DEF\u90FD\u5728\u627E\u5931\u4E3B\u3002","\u5C01\u5B58\u7269\u8BC1"],[3,"\u84DD\u5E03\u5305\u7684\u53BB\u5411","\u4FEE\u8F66\u5E08\u5085\u6253\u5F00\u5BC4\u5B58\u67DC\u3002\u5305\u91CC\u7684\u94B1\u4E00\u5206\u6CA1\u5C11\uFF0C\u5E03\u89D2\u7834\u53E3\u4E0E\u7BB1\u5E95\u7684\u788E\u5E03\u543B\u5408\u3002\u6709\u4EBA\u62A5\u8FC7\u5931\u7269\u5417\uFF1F","\u6838\u5BF9\u767B\u8BB0"],[4,"\u5199\u4E0B\u7ED3\u6848\u610F\u89C1","\u503C\u73ED\u7C3F\u4E0A\u516B\u70B9\u5341\u4E94\u5206\u6709\u9001\u8D27\u5458\u7684\u62A5\u5931\u7535\u8BDD\u3002\u7ED3\u5408\u73B0\u5728\u7684\u8BC1\u636E\uFF0C\u5E94\u8BE5\u5982\u4F55\u5904\u7406\uFF1F","\u6838\u5B9E\u8EAB\u4EFD\uFF0C\u5F52\u8FD8\u5931\u7269","\u4EE5\u76D7\u7A83\u7F6A\u62D8\u7559\u9001\u8D27\u5458"]],[[5,"\u672B\u73ED\u8F66\u4EE5\u540E","\u5357\u8FB9\u6765\u7684\u65C5\u5BA2\u63D0\u7740\u4E00\u515C\u51BB\u68A8\uFF0C\u60F3\u53BB\u804C\u5DE5\u533B\u9662\u966A\u62A4\u3002\u8DEF\u6ED1\uFF0C\u5E08\u5085\u6162\u70B9\u5F00\u3002","\u8BA9\u4E58\u5BA2\u4E0A\u8F66"],[6,"\u4E00\u7897\u70ED\u6C64","\u5230\u533B\u9662\u4E86\u3002\u62A4\u58EB\u8BF4\u591C\u73ED\u7684\u540C\u4E8B\u90FD\u6CA1\u987E\u4E0A\u5403\u996D\uFF0C\u80FD\u518D\u8DD1\u4E00\u8D9F\u5417\uFF1F","\u63A5\u4E0B\u591C\u73ED\u8BA2\u5355"],[8,"\u97ED\u83DC\u9E21\u86CB\u9985","\u8001\u738B\u628A\u996D\u76D2\u645E\u6210\u4E00\u645E\uFF0C\u7528\u68C9\u88AB\u4ED4\u7EC6\u88F9\u597D\u3002","\u88C5\u8F66\u9001\u5F80\u533B\u9662"],[6,"\u96EA\u591C\u7684\u706F","\u767D\u5927\u8902\u4EEC\u7AD9\u5728\u96EA\u91CC\u7B49\u4F60\u3002\u6709\u4EBA\u638F\u51FA\u4E24\u5F20\u5341\u5757\u94B1\uFF0C\u585E\u8FDB\u4E86\u526F\u9A7E\u9A76\u7684\u624B\u5957\u7BB1\u3002","\u4EA4\u4ED8\u70ED\u996D"]],[[7,"\u8F66\u95F4\u505C\u7535","\u8001\u5E08\u5085\u62CD\u4E86\u62CD\u4E00\u53F0\u8001\u7535\u673A\u3002\u5BB6\u5C5E\u9662\u9505\u7089\u7684\u6C34\u6CF5\u505C\u4E86\uFF0C\u53BB\u987A\u53D1\u9886\u4E00\u5957\u8F74\u627F\u3002","\u63A5\u4E0B\u68C0\u4FEE\u5355"],[3,"\u65E7\u4EF6\u6362\u65B0","\u5E08\u5085\u4ECE\u6CB9\u7EB8\u91CC\u627E\u51FA\u8F74\u627F\uFF0C\u53C8\u501F\u4F60\u4E00\u628A\u6273\u624B\u3002","\u9886\u8D70\u5DE5\u5177"],[11,"\u6696\u6C14\u56DE\u6765\u4E86","\u5730\u4E0B\u5BA4\u7684\u706F\u4EAE\u4E86\uFF0C\u94C1\u7BA1\u91CC\u53C8\u6709\u4E86\u6C34\u58F0\u3002\u5FEB\u56DE\u5382\u62A5\u5E73\u5B89\u3002","\u88C5\u597D\u6C34\u6CF5"],[7,"\u4EA4\u73ED","\u591C\u73ED\u5E08\u5085\u5F80\u4F60\u624B\u91CC\u585E\u4E86\u676F\u70ED\u8336\u3002\u518D\u8FC7\u4E94\u5206\u949F\uFF0C\u4EA4\u73ED\u7684\u6C7D\u7B1B\u5C31\u54CD\u4E86\u3002","\u7B7E\u5B57\u4EA4\u73ED"]]],fi=[[10,12,"\u6700\u540E\u4E00\u6346\u665A\u62A5","\u7ED9\u516C\u4EA4\u603B\u7AD9\u634E\u4E00\u6346\u665A\u62A5\u3002","\u62A5\u7EB8\u5206\u5230\u4E86\u672B\u73ED\u8F66\u53F8\u673A\u624B\u91CC\u3002"],[9,4,"\u7535\u8BDD\u4EAD\u91CC\u7684\u94B1\u5305","\u628A\u9057\u5931\u7684\u94B1\u5305\u9001\u5230\u6D3E\u51FA\u6240\u3002","\u5931\u4E3B\u8D76\u4E86\u56DE\u6765\uFF0C\u8FDE\u58F0\u9053\u8C22\u3002"],[13,8,"\u6FA1\u5802\u5B50\u7684\u996D\u7968","\u66FF\u9000\u4F11\u5DE5\u4EBA\u634E\u56DE\u4E00\u53E0\u996D\u7968\u3002","\u8001\u738B\u7ED9\u5DE5\u53CB\u4EEC\u7559\u4E86\u70ED\u83DC\u3002"]],fe=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Ss=(e,t,n)=>Math.max(t,Math.min(n,e));function Mu(e){let t={role:e,x:0,z:0,angle:0,cash:18,rep:0,heat:0,step:0,time:0,walk:0,drive:e===1,car:e===1?{x:0,z:0,angle:0}:{x:3.46,z:-1.23,angle:-.94},used:[],jobs:[],job:null,patrol:null,crime:0};return xu(t),jh(t),Yo(t),iu(t),fu(t),hu(t),t}var _n=e=>Ec[e.role][e.step],ws=e=>e.job!==null?fi[e.job][1]:_n(e)?.[0]??fi.find((t,n)=>!e.jobs.includes(n))?.[0];function Kr(e){return e.inside?kt[e.inside.key].id:pt.findIndex(n=>fe(e,n)<5.4)}function sa(e,t,n=!1){let i=r=>Math.abs(r-Math.round(r/40)*40),s=n?8.48:11.5;return Math.abs(e)>=77||t<=-77||t>=(n?126:155)?!1:t>=120||i(e)<s||i(t)<s}function jd(e){let t=e.x-Math.round(e.x/40)*40,n=e.z-Math.round(e.z/40)*40,{x:i,z:s}=e;return Math.abs(t)<Math.abs(n)?{x:i-t+Ss(t,-8,8),z:s}:{x:i,z:s-n+Ss(n,-8,8)}}function Li(e){if(e.inside||e.block.boat)return!1;if(e.runup=0,!e.drive)return fe(e,e.car)>4?!1:(Object.assign(e,{x:e.car.x,z:e.car.z,angle:e.car.angle??0,drive:!0}),!0);let t=[];for(let i of[-1,1])for(let s of[0,.92,-.92]){let r=e.x+Math.cos(e.angle)*i*1.76+Math.sin(e.angle)*s,o=e.z-Math.sin(e.angle)*i*1.76+Math.cos(e.angle)*s;if(sa(r,o)&&!jn(e,tn({x:r,z:o}))){let a=Math.min(...kt.map(c=>fe(c,{x:r,z:o})))+Math.abs(s)*.31;t.push({x:r,z:o,distance:a})}}let n=t.sort((i,s)=>i.distance-s.distance)[0];return n?(Object.assign(e,{x:n.x,z:n.z,drive:!1}),!0):!1}function Jr(e,t,n,i,s=!1){if(e.inside)return;let r;for(;i>1e-8;){let o=Math.min(i,.025);if(r=d1(e,t,n,o,s),r)return r;i-=o}}function pi(e,t,n){if(!(e.patrol||e.inside)&&!(n!=null&&(!Number.isInteger(n)||n<1||n>16)))return $s(e),e.minutes+=n==null?(t*60-e.minutes%1440+1440)%1440||1440:n*1440+t*60-e.minutes%1440,Yo(e),!e.bulletin.taken&&e.minutes>=e.bulletin.until&&tr(e),e.meeting=null,e.nextMeeting=e.minutes+10,e.contact="",nu(e),zd(e),e.runup=0,"\u8857\u949F\u6307\u5411 "+En(e)}function tp(e){if(!e.patrol)return;let t=ia(e,!0);return di(e),t}function d1(e,t,n,i,s){e.time+=i,e.minutes+=i*2;let r=Yo(e);if(r)return r;if(nu(e),!e.bulletin.taken&&e.minutes>=e.bulletin.until&&tr(e),Gd(e,i,!s&&(t!==0||n!==0)),kd(e,i,bs,s),e.block.boat){dd(e,t,n,i);return}Yd(e);let o=Math.hypot(t,n);if(e.contact="",(o<=.01||s)&&(e.runup=0),o>.01){let c=e.x,l=e.z,u=i*(e.drive?e.condition===0?4:e.condition<40?9:e.condition<70?13:$i[e.block.car].speed*(Ke(e)==="\u96F7\u96E8"?.74:1):e.hp<40?4:e.hp<70?6:e.z>=128?11.6:7.6),h=Math.atan2(t,n),f=(p,m)=>{if(m>=128&&!re(e))return e.contact="\u6C5F\u5CB8 \xB7 \u751F\u6D3B\u7C3F\u53EF\u5750\u8239",!1;if(!sa(p,m,e.drive))return e.contact="\u8857\u9053\u8FB9\u754C",!1;let y=e.drive?qe({x:p,z:m},h):tn({x:p,z:m}),M=jn(e,y);return M?(e.contact=M,!1):(e.x=p,e.z=m,e.angle=h,!0)},d=c+t*u/o,x=l+n*u/o;!f(d,x)&&t&&n&&!f(d,l)&&f(c,x),e.drive||(e.angle=h);let g=Math.hypot(e.x-c,e.z-l);if(e.walk+=g,!g&&e.contact&&!s){let p=Xd(e,e.drive?qe({x:d,z:x},h):tn({x:d,z:x}));if(e.runup=0,p)return e.drive||di(e),p}e.runup=s?0:(e.runup||0)+g}let a=wd(e,i);if(a)return a;if(e.drive&&Object.assign(e.car,{x:e.x,z:e.z,angle:e.angle}),e.patrol){let c=Wd(e,i,sa);if(c)return di(e),c}}var _u=pt.map((e,t)=>kt.find(n=>n.id===t));function Ac(e,t){if(t<0||!_u[t]||e.heat)return[];let n=[],i=_n(e),s=fi.findIndex(o=>o[0]===t);e.bulletin.taken&&nn(e)[0]===t&&(n.push(["\u7535\u53F0 \xB7 "+nn(e)[2],"report"]),e.bulletin.step===1&&Fn(e).fork&&n.push([Fn(e).fork[0],"alternate"])),i&&i[0]===t&&(n.push([i[3],"solve"]),i[4]&&n.push([i[4],"wrong"])),e.job!==null&&fi[e.job][1]===t&&n.push(["\u4EA4\u4ED8 \xB7 "+fi[e.job][2],"deliver"]);let r=gn(e,_u[t]);return r.open?(t===3&&e.condition<100&&fe(e.car,pt[t])<7&&n.push([$o(e)?"\u957F\u660E\u706F \xB7 \u514D\u8D39\u68C0\u4FEE":e.role===2?"\u81EA\u5DF1\u4FEE\u8F66 \xB7 \u514D\u8D39":"\u94A3\u91D1\u68C0\u4FEE \xB7 12 \u5143\uFF0C\u53EF\u51CF\u514D","repair"]),t===6&&(e.hp<100||!e.kits)&&n.push(["\u6CBB\u7597\u5E76\u8865\u5145\u7EF7\u5E26 \xB7 6 \u5143\uFF0C\u53EF\u51CF\u514D","heal"]),t===8&&e.hp<100&&(Xr(e)||e.cash>=3)&&n.push([Xr(e)?"\u591C\u73ED\u7559\u996D \xB7 \u514D\u8D39\uFF0C\u5065\u5EB7 +25":"\u5403\u7897\u70ED\u997A\u5B50 \xB7 3 \u5143\uFF0C\u5065\u5EB7 +25","eat"]),s>=0&&!e.jobs.includes(s)&&e.job===null&&n.push([fi[s][3],"accept"]),!e.inside&&!e.used.includes(t)&&n.push([(re(e)?"\u5E2E\u5FD9\u626B\u96EA":"\u6E05\u626B\u95E8\u524D")+" \xB7 +3 \u5143","help"],["\u987A\u8D70\u96F6\u94B1 \xB7 +15 \u5143 / \u89E6\u53D1\u8FFD\u6355","steal"]),n):(e.inside||n.push(["\u7B49\u5230 "+r.start+" \u65F6\u5F00\u95E8","wait"]),n)}function bu(e,t,n){if(Kr(e)!==t||!Ac(e,t).some(i=>i[1]===n))return"\u8BF7\u5728\u5730\u70B9\u65C1\u9009\u62E9\u53EF\u7528\u884C\u52A8";if(n==="report"||n==="alternate")return Kd(e,t,n==="alternate");if(n==="wait")return pi(e,gn(e,_u[t]).start);if(n==="repair"){let i=$o(e)||e.role===2?0:Math.min(e.cash,12);return e.cash-=i,e.condition=100,"\u8F66\u4FEE\u597D\u4E86\uFF0C\u5B9E\u4ED8 "+i+" \u5143\u3002"}if(n==="heal"){let i=Math.min(e.cash,6);return e.cash-=i,e.kits=Math.max(1,e.kits),e.hp=100,"\u5065\u5EB7\u6062\u590D\uFF0C\u8865\u597D\u7EF7\u5E26\u3002\u5B9E\u4ED8 "+i+" \u5143\u3002"}if(n==="eat")return e.hp=Math.min(100,e.hp+25),Xr(e)||(e.cash-=3),"\u5403\u597D\u4E86\uFF0C\u8EAB\u5B50\u6696\u548C\u4E86\u3002";if(n==="wrong")return e.rep--,"\u8BC1\u636E\u4E0D\u8DB3\u3002\u7BB1\u5E95\u7684\u788E\u5E03\u548C\u62A5\u5931\u65F6\u95F4\u90FD\u652F\u6301\u610F\u5916\uFF0C\u91CD\u65B0\u6838\u5BF9\u6848\u5377\u3002";if(n==="solve")return e.role===1&&!e.drive&&!(e.inside&&fe(e.car,pt[t])<6)?"\u5148\u56DE\u5230\u9EC4\u8272\u51FA\u79DF\u8F66\u65C1\u4E0A\u8F66\u3002":e.heat?"\u5148\u5904\u7406\u8FFD\u6355\uFF0C\u518D\u7EE7\u7EED\u4EFB\u52A1\u3002":(e.step++,e.rep+=2,_n(e)?"\u4E0B\u4E00\u7AD9 \xB7 "+pt[_n(e)[0]].name:(e.cash+=e.role===1?30:24,["\u5931\u7269\u5DF2\u5F52\u8FD8\uFF0C\u9001\u8D27\u5458\u6D17\u6E05\u5ACC\u7591\u3002\u6848\u4EF6\u529E\u7ED3\u3002","\u591C\u73ED\u8DD1\u5B8C\u4E86\u3002\u8F66\u91CC\u8FD8\u7559\u7740\u997A\u5B50\u9999\u3002","\u6696\u6C14\u6062\u590D\uFF0C\u5BB6\u5C5E\u9662\u4EAE\u8D77\u4E86\u4E00\u76CF\u76CF\u706F\u3002"][e.role]));if(n==="accept")return e.job=fi.findIndex(i=>i[0]===t),"\u8BF7\u53BB"+pt[ws(e)].name;if(n==="deliver"){let i=fi[e.job][4];return e.cash+=9,e.rep+=3,e.jobs.push(e.job),e.job=null,i}return e.used.push(t),n==="steal"?(e.cash+=15,e.rep-=5,Zr(e,1,"\u987A\u8D70\u96F6\u94B1"),"\u6709\u4EBA\u62A5\u4E86\u8B66\uFF0C\u5DE1\u8B66\u6B63\u5728\u8FFD\u4F60\uFF01"):(e.cash+=3,e.rep+=1,"\u95E8\u53E3\u626B\u5E72\u51C0\u4E86\uFF0C\u8857\u574A\u8BB0\u4E0B\u4E86\u4F60\u7684\u4EBA\u60C5\u3002")}var $r=233,vu=155*$r,Qd=(e,t)=>(e+77)*$r+t+77,gu=e=>({x:Math.floor(e/$r)-77,z:e%$r-77}),p1=[new Int8Array(vu),new Int8Array(vu)];function bs(e,t,n=!1){let i=!!e.drive,s=p1[+i],r=Qd(Ss(Math.round(e.x),-76,76),Ss(Math.round(e.z),-76,154)),o=new Int32Array(vu).fill(-1),a=[r];if(o[r]=r,n)for(let d of[...e.people,...e.traffic]){if(d.hidden)continue;let x=(d.r||2.55)+(i?2.58:.68);for(let g=Math.max(-76,Math.ceil(d.x-x));g<=Math.min(76,d.x+x);g++)for(let p=Math.max(-76,Math.ceil(d.z-x));p<=Math.min(154,d.z+x);p++){let m=Qd(g,p);m!==r&&Fe(tn({x:g,z:p},i?2.58:.68),d)&&(o[m]=-2)}}let c=!i&&e.car?qe(e.car):null,l=r,u=fe(gu(r),t);for(let d=0;d<a.length;d++){let x=a[d];if(u<=(i?1:0))break;for(let g of[1,-1,$r,-$r]){let p=x+g;if(o[p]!==-1)continue;let m=gu(p),y=tn(m,i?2.58:.68);if(s[p]||(s[p]=sa(m.x,m.z,i)&&!lu(y)?1:-1),s[p]<0||m.z>=128&&e.minutes!=null&&!re(e)||c&&fe(m,c)<4&&Fe(tn(m,.692),c))continue;o[p]=x,a.push(p);let M=fe(m,t);M<u&&(l=p,u=M)}}let h=[],f=0;for(let d=l;d!==r;d=o[d])d-o[d]!==f&&h.unshift(gu(d)),f=d-o[d];return h}function Su(e,t,n,i){for(;t.length&&fe(t[0],e)<.39;)t.shift();let s=t[0],r=e.walk;if(t.backUp>0){t.backUp-=i;let c=Jr(e,t.rx,t.rz,i,!0);if(t.backUp<=0){let l=bs(e,n,!0);t.splice(0,t.length,...l.length&&fe(l.at(-1),n)<3.65?l:bs(e,n))}return c}let o=Jr(e,s?s.x-e.x:0,s?s.z-e.z:0,i,n.activity?"outing":!0);if(!s||o)return o;e.walk-r>.05&&t.wait===0&&(t.attempts=0);let a=t.wait||0;if(t.wait=e.drive?e.walk-r<.001?a+i:0:Math.max(0,a+(e.walk-r<i*2.8?i:-i)),t.wait>.38){let c=bs(e,n,!0);if(t.wait=0,t.attempts=(t.attempts||0)+1,c.length&&fe(c.at(-1),n)<3.65&&t.splice(0,t.length,...c),(e.drive||n.activity)&&t.attempts%3===2&&(t.rx=-Math.sin(e.angle),t.rz=-Math.cos(e.angle),t.backUp=.34),t.attempts>12)return t.length=0,"\u524D\u9762\u5835\u4F4F\u4E86\uFF0C\u632A\u5F00\u4E00\u70B9\u518D\u8BD5\u3002"}}function di(e){function t(n,i,s){let r=(o,a)=>{let c=i?qe({x:o,z:a},n.angle??0):tn({x:o,z:a});return sa(o,a,i)&&!jn(e,c,s)};if(!r(n.x,n.z))for(let o=.5;o<16;o+=.5)for(let a=0;a<24;a++){let c=n.x+o*Math.cos(a*Math.PI/12),l=n.z+o*Math.sin(a*Math.PI/12);if(r(c,l)){n.x=c,n.z=l;return}}}e.people||(Object.assign(e.car,jd(e.car)),e.drive&&Object.assign(e,jd(e))),xu(e),jh(e),Yo(e),iu(e),fu(e),hu(e),e.drive?(t(e,!0,e.car),Object.assign(e.car,{x:e.x,z:e.z,angle:e.angle})):(t(e.car,!0,e.car),t(e,!1)),e.contact=""}function ep(e,t){let n=e.duty,i=n?.fugitive;return!e.drive||!i||n.phase!=="chase"?Jr(e,0,0,t):fe(e,i)<6.4?Jr(e,0,0,t,!0):((e.time>=n.nextRoute||!n.route?.length)&&(n.nextRoute=e.time+.55,n.route=bs(e,{x:Math.round(i.x),z:Math.round(i.z)},!0),n.route.length||(n.route=[{x:i.x,z:i.z}])),Su(e,n.route,i,t))}var wu={meal:"\u4E00\u8D77\u5403\u996D",visit:"\u6765\u5BB6\u4E32\u95E8",fish:"\u6C5F\u8FB9\u9493\u9C7C",snow:"\u6253\u96EA\u4ED7"},Tu={meal:"\u6211\u5728\u8001\u738B\u5BB6\u5360\u4E86\u4E2A\u7A97\u8FB9\u7684\u5EA7\u3002\u521A\u51FA\u9505\u7684\u997A\u5B50\uFF0C\u6765\u4E00\u76D8\uFF1F",visit:"\u521A\u70D9\u4E86\u51E0\u5F20\u7CD6\u997C\uFF0C\u8FD8\u5192\u70ED\u6C14\u5462\u3002\u6211\u7ED9\u4F60\u9001\u5230\u5BB6\uFF0C\u987A\u4FBF\u5520\u4F1A\u513F\uFF1F",snow:"\u51B0\u573A\u8FB9\u4E0A\u5806\u597D\u4E86\u96EA\u5899\u3002\u4F60\u5E26\u624B\u5957\uFF0C\u6211\u5E26\u4E00\u515C\u96EA\u7403\uFF0C\u6562\u4E0D\u6562\u6765\uFF1F",fish:"\u6211\u5E26\u4E86\u4E24\u526F\u7AFF\u5B50\u3002\u6865\u6D1E\u8FB9\u90A3\u7247\u6C34\u91CC\u5168\u662F\u9C7C\uFF0C\u54B1\u4FE9\u8BD5\u8BD5\uFF1F"},jr={0:[0,"\u9664\u5915 \xB7 \u5B88\u5C81\u70DF\u82B1","\u6587\u5316\u5BAB\u95E8\u524D\uFF0C\u65B0\u5E74\u949F\u58F0\u5C31\u5FEB\u6572\u54CD\u3002\u7ED9\u677E\u5317\u7684\u591C\u7A7A\u9009\u4E00\u79CD\u989C\u8272\u3002",["\u91D1\u8272\u9EA6\u7A57","\u7EA2\u6885\u62A5\u6625","\u84DD\u8272\u51B0\u82B1"]],1:[8,"\u6625\u8282 \xB7 \u5E74\u591C\u997A\u5B50","\u738B\u5927\u5A18\u63C9\u7740\u9762\u56E2\uFF0C\u95EE\u4F60\u60F3\u628A\u4EC0\u4E48\u795D\u798F\u5305\u8FDB\u4ECA\u5E74\u7B2C\u4E00\u9505\u3002",["\u767D\u83DC \xB7 \u767E\u8D22","\u97ED\u83DC \xB7 \u957F\u4E45","\u82B9\u83DC \xB7 \u52E4\u5FEB"]],3:[0,"\u5143\u5BB5 \xB7 \u731C\u706F\u8C1C","\u4E00\u5F20\u5C0F\u5C0F\u56DB\u65B9\u684C\uFF0C\u4E1C\u5357\u897F\u5317\u5404\u4E00\u89D2\u3002\u767D\u5929\u4E0D\u89C1\u5BA2\uFF0C\u591C\u91CC\u63D0\u7740\u8D70\u3002\u731C\u4E00\u4EF6\u5E94\u8282\u7269\u4EF6\u3002",["\u98CE\u7B5D","\u706F\u7B3C","\u6708\u997C"],1],8:[21,"\u7AEF\u5348 \xB7 \u88F9\u7CBD\u5B50","\u97E9\u53D4\u628A\u7BAC\u53F6\u5377\u6210\u6F0F\u6597\uFF0C\u91CC\u5934\u88C5\u597D\u7CEF\u7C73\u548C\u67A3\u3002\u4E0B\u9505\u524D\u8FD8\u7F3A\u54EA\u9053\u5DE5\u5E8F\uFF1F",["\u7528\u68C9\u7EBF\u624E\u7D27","\u5265\u6389\u7BAC\u53F6","\u78BE\u6210\u7C89"],0],14:[11,"\u4E2D\u79CB \xB7 \u697C\u9662\u8D4F\u6708","\u5BB6\u5C5E\u9662\u6446\u5F00\u957F\u684C\u3002\u6708\u4EAE\u5706\u4E86\uFF0C\u54EA\u53E5\u8BD7\u6700\u5E94\u666F\uFF1F",["\u5343\u5C71\u9E1F\u98DE\u7EDD","\u6625\u7720\u4E0D\u89C9\u6653","\u5343\u91CC\u5171\u5A75\u5A1F"],2]};function np(e,t){let n=e.block,i=Sn(e),s=jr[Ln(e)];return!s||!me(e,s[0])||!s[3][t]||n.celebrated===i||s[4]!=null&&s[4]!==t?!1:(n.celebrated=i,n.fireworks={at:e.time,palette:t},e.rep+=2,e.cash+=12,Eu(e,s[3][t]),!0)}function Eu(e,t){let n=e.block.notes??=[];n.unshift(kr[Ln(e)]+"\u3000"+t),n.length=Math.min(n.length,10)}function Au(e,t){let n=e.block,i=n.invite;if(!i?.accepted||i.kind!==t||i.day!==Sn(e)||!me(e,i.place))return!1;if(t==="visit"){if(!Ae(e)||e.inside.guest!=null&&e.inside.guest!==i.id)return!1;e.inside.guest=i.id}return(t==="meal"||t==="visit")&&(e.hp=100),js(e,i.id,2),e.rep++,Eu(e,se(i)+" \xB7 "+wu[t]+" \xB7 \u4EA4\u60C5 \uFF0B2"),delete n.invite,!0}function ip(e,t,n){let i=e.block;if(t==="fish"){if(!Ii(e)||!i.boat&&!me(e,21)||n<1)return}else if(t!=="snow"||!re(e)||!me(e,19)||n<3)return;let s=Sn(e),r=["\u9CAB\u9C7C","\u9CA4\u9C7C","\u9CCA\u9C7C","\u9CB6\u9C7C"],o=i.shifts[t]===s?0:t==="fish"?12+n*3:18;i.shifts[t]=s,e.cash+=o;let a=t==="fish"?"\u9493\u5230\u4E00\u5C3E"+r[(Dn(e)+s+n)%4]+"\uFF0C\u91CD "+n+" \u65A4":"\u96EA\u4ED7\u83B7\u80DC\uFF0C\u547D\u4E2D "+n+" \u6B21";Eu(e,a);let c=i.invite,l=Au(e,t);return a+(o?"\u3000\uFF0B"+o+" \u5143":"\u3000\u4ECA\u65E5\u5DF2\u9886\u8D4F")+(l?`
`+se(c)+(t==="fish"?"\u300C\u4ECA\u665A\u5C31\u62FF\u8FD9\u6761\u9C7C\u7096\u8C46\u8150\uFF01\u300D":"\u300C\u4E0B\u56DE\u6211\u53EF\u8981\u642C\u6551\u5175\u4E86\uFF01\u300D")+`
\u4EA4\u60C5 \uFF0B2\uFF0C\u4EBA\u7F18 \uFF0B1\u3002`:"")}var ra=e=>Ke(e)==="\u96E8"?.24:.17;function sp(e,t,n,i){let s=n==="fish",r=document.createElement("canvas");r.className="court",r.width=720,r.height=400;let o=r.getContext("2d");o.scale(2,2),t.querySelector("p").after(r);let a=t.querySelector("div button"),c=performance.now(),l=gs(e)<.4,u=Ke(e)==="\u96E8",h=0,f=0,d=0,x,g=!1,p=(S,P,E,_)=>{o.fillStyle=_,o.beginPath(),o.arc(S,P,E,0,Math.PI*2),o.fill()},m=(S,P,E,_,R)=>{o.fillStyle=R,o.fillRect(S,P,E,_)},y=(S,P,E)=>{o.font="bold 13px sans-serif",o.fillStyle="#fff9d8",o.textAlign="center",o.fillText(S,P,E)},M=[69,180,291],w=0,L=0;function T(S){g||(g=!0,t.close(),i(S))}function I(S){if(g||performance.now()<d)return;f++;let P=Math.abs(L-.5);if(s&&P<=ra(e))return T(P<.05?4:P<.11?3:2);if(!s){let E=w===S;E&&h++,x={x:M[S],hit:E}}d=performance.now()+420}[...t.querySelectorAll("div button")].forEach((S,P)=>{S.onclick=()=>I(P)}),r.onclick=S=>{let P=r.getBoundingClientRect();I(Math.min(2,Math.floor((S.clientX-P.left)*3/P.width)))};function b(S){if(!t.open||!r.isConnected||g)return;if(S>=d&&(h===3||f>=(s?3:8)))return T(h);let P=(S-c)/1e3,E=o.createLinearGradient(0,0,0,153);if(E.addColorStop(0,l?"#101633":u?"#354f70":s?"#5aabb9":"#274565"),E.addColorStop(1,l?"#785880":u?"#abbbc1":s?"#ffe3a0":"#9cc8df"),m(0,0,360,200,E),u||p(269,41,l?11:19,l?"#fff6d2":"#ffe5aa"),l&&!u)for(let _=0;_<32;_++)p(_*81%360,_*38%55,1,"#fff8");for(let _=0;_<32;_++)p(_*12,99+5*Math.sin(_),14+_%5,s?"#296554":"#437284");m(0,93,360,107,s?l?"#0c3d58":"#196378":"#c2e1f3");for(let _=0;_<380;_+=64)m(_,63,7,42,"#324551"),m(_,62,64,4,"#533e3b"),o.strokeStyle="#344957",o.lineWidth=2,o.beginPath(),o.moveTo(_,62),o.lineTo(_+32,43),o.lineTo(_+64,62),o.stroke();if(s){if(u)for(let F=0;F<50;F++)m(F*71%360,(F*53+P*137)%137,1,7,"#cbefff99");L=.5-.5*Math.cos(P*1.72);let _=Math.abs(L-.5)<=ra(e);for(let F=0;F<44;F++)m((F*113+P*10)%365-13,98+F*29%74,12+F%14,1,"#a3ecea65");let R=121+3*Math.sin(P*5)+(_?10:0);o.strokeStyle="#ecdfb7",o.beginPath(),o.moveTo(-4,24),o.quadraticCurveTo(155,14,180,R),o.stroke(),o.strokeStyle="#a9ebe6",o.beginPath(),o.ellipse(180,R+5,21+5*Math.sin(P*6),5,0,0,7),o.stroke(),m(178,R-24,4,27,"#fff5d1"),p(180,R-7,5,"#ed5032"),m(30,171,300,13,"#112f46"),m(180-ra(e)*300,171,ra(e)*600,13,"#74d690"),m(28+L*300,167,5,21,"#ffd163");let N=_?"\u54AC\u94A9\u4E86\uFF01\u63D0\u7AFF":"\u63D0\u7AFF";a.textContent!==N&&(a.textContent=N),y(S<d?"\u9C7C\u8DD1\u4E86\uFF01\u518D\u8BD5\u8BD5":_?"\u73B0\u5728\u63D0\u7AFF\uFF01":"\u7B49\u6D6E\u6F02\u4E0B\u6C89",180,153)}else{S>=d&&(w=[1,0,2,1,2,0,1][Math.floor(P/1.36)%7]);for(let _ of M){if(_===M[w]){p(_,109,30,"#c74226"),p(_,83,20,"#f4cba1"),p(_,70,19,"#ec5326"),m(_-23,69,46,9,"#ffdf78");for(let R of[-1,1])p(_+R*8,85,2.6,"#282431");m(_-23,97,46,10,"#f9c850")}p(_,161,47,"#e9faff"),m(_-46,155,92,45,"#e9faff")}if(Ke(e)==="\u96EA")for(let _=0;_<65;_++)p(_*97%360,(_*19+P*37)%195,1.7,"#fff");if(S<d&&x){let _=1-(d-S)/420;p(180+(x.x-180)*_,182-84*_-48*Math.sin(_*Math.PI),16-_*6,"white"),_>.55&&x.hit&&p(x.x,89,26,"#fff")}}m(8,8,119,24,"#173744db"),y(s?"\u5269\u4F59 "+(3-f)+" \u6B21\u63D0\u7AFF":"\u547D\u4E2D "+h+"/3   \u5269 "+(8-f)+" \u7403",67,25),requestAnimationFrame(b)}requestAnimationFrame(b)}function rp(e,{popup:t,dialog:n,stop:i,navigate:s,enterDoor:r,leaveDoor:o,message:a,persist:c,life:l,face:u}){let h=e.block,f=(C,b,S,P)=>{i(),t(C,b,S),n.classList.add("living","year"),P&&n.classList.add(P)},d=["\u8FD4\u56DE\u8282\u6C14\u7C3F",p],x=()=>Br(e)+"\u3000"+En(e)+"\u3000\u4E0B\u6BB5\u5929\u6C14 \xB7 "+Kh(e),g=()=>!e.heat&&!["act","chase"].includes(e.duty?.phase);function p(){if(!g())return a("\u5148\u5904\u7406\u773C\u524D\u7684\u8B66\u60C5\u3002");pc(e);let C=[],b=h.invite;b&&b.day===Sn(e)&&C.push([(b.accepted?"\u8D74\u7EA6":"\u6765\u7535")+" \xB7 "+se(b)+"\u7EA6\u4F60"+wu[b.kind],y]),zr(e)&&C.push([jr[Ln(e)][1]+(h.celebrated===Sn(e)?"\u3000\u2713":"\u3000\u2197"),()=>M(jr[Ln(e)][0],"festival")]),h.boat?C.push(["\u505C\u8239\u9493\u9C7C",()=>I("fish")],["\u9760\u5CB8 \xB7 \u56DE\u677E\u82B1\u6C5F\u7801\u5934",T]):re(e)?C.push(["\u53BB\u51B0\u573A\u6ED1\u51B0",()=>l().go(19)],["\u6253\u96EA\u4ED7",()=>M(19,"snow")]):C.push(["\u53BB\u7801\u5934\u5750\u8239",()=>M(21,"boat")],["\u6C5F\u8FB9\u9493\u9C7C",()=>M(21,"fish")]),C.push(["\u7FFB\u65E5\u5386 \xB7 \u6362\u5B63\u4E0E\u8FC7\u8282",m],["\u5F80\u4E8B \xB7 \u6700\u8FD1\u5341\u6761",()=>f("\u56DB\u5B63\u526A\u8D34\u7C3F",h.notes?.join(`
`)||"\u8D74\u4E00\u6B21\u7EA6\uFF0C\u6216\u53BB\u6C5F\u8FB9\u73A9\u4E00\u5C40\u5427\u3002",[d])]),f("\u677E\u5317\u8282\u6C14\u7C3F",x()+`
`+(b?se(b)+"\u300C"+Tu[b.kind]+"\u300D":re(e)?"\u6C5F\u5C01\u4E86\u3002\u51B0\u573A\u501F\u51B0\u978B\uFF0C\u7801\u5934\u80FD\u770B\u706B\u8F66\u3002":Ii(e)?"\u677E\u82B1\u6C5F\u5DF2\u5F00\u822A\u3002\u96E8\u5929\u9C7C\u66F4\u5BB9\u6613\u54AC\u94A9\u3002":"\u96F7\u96E8\u505C\u822A\uFF0C\u8BF7\u7B49\u5230\u5929\u6C14\u8F6C\u597D\u3002"),C)}function m(){let C=kr.map((b,S)=>{let P=(S-Ln(e)+16)%16;return[$h[Math.floor(S/4)]+" \xB7 "+b+(P?"":"\u3000\u4ECA"),()=>{if(!P)return p();let E=jr[S]&&S!==8?19:9;f("\u7FFB\u5230"+b+"\uFF1F","\u5411\u524D "+P+" \u5929\uFF0C\u5230"+(E===9?"\u4E0A\u5348\u4E5D\u70B9":"\u665A\u4E0A\u4E03\u70B9")+"\u3002\u5E97\u94FA\u4F1A\u7ED3\u8D26\uFF0C\u4ECA\u5929\u7684\u9080\u7EA6\u548C\u51B0\u573A\u8BA1\u65F6\u5C06\u7ED3\u675F\u3002",[["\u786E\u5B9A\u7B49\u5230"+b,()=>{e.inside&&o(),delete h.race,delete h.invite,pi(e,E,P),di(e),p()}],["\u518D\u60F3\u60F3",m]])}]});f("\u677E\u5317\u6302\u5386","\u4E00\u5E74 16 \u5929\uFF0C\u6BCF\u5B63\u56DB\u5929\u3002\u9009\u65E5\u5B50\u53EF\u4EE5\u5411\u524D\u7B49\u5019\u3002",[...C,d],"pages")}function y(){let C=h.invite;if(!C||C.day!==Sn(e))return p();let b=C.kind==="visit"?h.home:C.place;C.place=b,f(se(C)+"\u7684\u6765\u7535",Tu[C.kind]+`
\u4ECA\u5929\u5348\u591C\u524D \xB7 `+pt[b].name,[[C.accepted?"\u7EE7\u7EED\u8D74\u7EA6":"\u7B54\u5E94\u5E76\u5E26\u8DEF",()=>{C.accepted=!0,M(b,C.kind,!0)}],["\u7A0D\u540E\u518D\u53BB",()=>{C.accepted=!0,a("\u7EA6\u597D\u4E86\uFF0C\u70B9\u8282\u6C14\u7C3F\u7EE7\u7EED\u3002")}],["\u4ECA\u5929\u4E0D\u65B9\u4FBF",()=>{delete h.invite,a("\u6CA1\u4E8B\uFF0C\u54B1\u6539\u5929\u518D\u7EA6\u3002")}]])}function M(C,b,S=!1){if(me(e,C))return w({id:C,activity:b,date:S});e.inside&&o(),s({...pt[C],id:C,activity:b,date:S})}function w({id:C,activity:b,date:S}){if(!g()||!me(e,C))return a("\u8D70\u8FD1\u7EA6\u5B9A\u5730\u70B9\u518D\u8BD5\u3002");if(S&&(!h.invite||h.invite.day!==Sn(e)))return p();if(b==="festival"){let _=jr[Ln(e)];return!_||_[0]!==C?p():h.celebrated===Sn(e)?f(_[1],"\u4ECA\u5929\u7684\u7EAA\u5FF5\u5DF2\u6536\u5165\u526A\u8D34\u7C3F\u3002",[d]):f(_[1],_[2],_[3].map((R,N)=>[R,()=>{if(!np(e,N))return f("\u5DEE\u4E00\u70B9","\u6362\u4E2A\u7B54\u6848\u518D\u60F3\u60F3\u3002",[["\u518D\u8BD5\u4E00\u6B21",()=>w({id:C,activity:b})],d]);a(R+" \xB7 \u4EBA\u7F18 \uFF0B2\uFF0C\u7EA2\u5305 12 \u5143")}]))}if(b==="snow"||b==="fish")return I(b);if(b==="boat"){if(e.inside&&o(),!Ii(e))return L();if(e.drive&&!Li(e))return a("\u627E\u4E2A\u80FD\u4E0B\u8F66\u7684\u5730\u65B9\u3002");if(!fd(e))return a("\u8BF7\u9760\u8FD1\u7801\u5934\u3002");u(),a("\u6CBF\u6C5F\u884C\u8239 \xB7 \u65B9\u5411\u952E\u6216\u6447\u6746\u9A7E\u9A76\uFF0C\u6309\u4E92\u52A8\u9493\u9C7C");return}let P=h.invite;if(!P)return p();let E=b==="meal";f(se(P)+"\u5728\u7B49\u4F60",E?"\u70ED\u6C14\u817E\u817E\u7684\u997A\u5B50\u7AEF\u4E0A\u6765\u4E86\u3002\u60F3\u5403\u4EC0\u4E48\u9985\u7684\uFF1F":"\u95E8\u5916\u4F20\u6765\u6572\u95E8\u58F0\u3002\u7CD6\u997C\u8FD8\u70ED\u7740\uFF0C\u7ED9\u5BA2\u4EBA\u6C8F\u58F6\u8336\u5427\u3002",[...(E?["\u9178\u83DC\u732A\u8089","\u97ED\u83DC\u9E21\u86CB"]:["\u5F00\u95E8\u8FCE\u5BA2"]).map(_=>[_,()=>{if(!E&&!Ae(e)){if(e.drive&&!Li(e))return a("\u5148\u9760\u8FB9\u4E0B\u8F66\u3002");if(Yn(e)?.id!==C)return s({...pt[C],id:C,activity:b,date:!0});r()}if(!Au(e,b))return a("\u4ECA\u5929\u7684\u5BA2\u4EBA\u8FD8\u5728\u5BB6\u91CC\uFF0C\u7A0D\u540E\u518D\u7EA6\u3002");a(se(P)+(E?"\u8BF7\u4F60\u5403\u4E86"+_+"\u997A\u5B50":"\u6765\u4E32\u95E8\u4E86")+" \xB7 \u5065\u5EB7\u56DE\u6EE1\uFF0C\u4EA4\u60C5 \uFF0B2")}]),d])}function L(){f("\u4ECA\u65E5\u6C5F\u51B5",re(e)?"\u6C5F\u9762\u5DF2\u7ECF\u7ED3\u51B0\uFF0C\u7B49\u5F00\u6C5F\u518D\u6765\u3002":"\u96F7\u96E8\u505C\u822A\uFF0C\u9493\u7AFF\u4E5F\u8981\u6536\u8D77\u6765\u3002\u4E0B\u6BB5\u5929\u6C14 \xB7 "+Kh(e),[...re(e)?[]:[["\u7B49\u5230\u4E0B\u4E00\u6BB5\u5929\u6C14",()=>{e.inside&&o(),pi(e,(Math.floor(e.minutes/360)+1)*6%24),p()}]],d])}function T(){i(),$s(e),di(e),c(),a("\u8239\u5DF2\u9760\u5CB8\u3002")}function I(C){let b=C==="fish";if(!g())return;if(b&&!Ii(e))return L();if(!b&&!re(e))return p();if(!h.boat&&!me(e,b?21:19))return M(b?21:19,C);let S=(b?["\u63D0\u7AFF"]:["\u6254\u5DE6\u8FB9","\u6254\u4E2D\u95F4","\u6254\u53F3\u8FB9"]).map(P=>[P,()=>{}]);f(h.invite?.accepted&&h.invite.kind===C?"\u548C"+se(h.invite)+(b?"\u4E00\u8D77\u9493\u9C7C":"\u6253\u96EA\u4ED7"):b?"\u677E\u82B1\u6C5F \xB7 \u5782\u9493":"\u51B0\u573A \xB7 \u96EA\u4ED7",b?"\u6307\u9488\u8FDB\u7EFF\u533A\u65F6\u70B9\u63D0\u7AFF\u3002\u8D8A\u9760\u8FD1\u4E2D\u5FC3\uFF0C\u9C7C\u8D8A\u5927\u3002":"\u770B\u51C6\u9732\u5934\u7684\u4F4D\u7F6E\uFF0C\u70B9\u753B\u9762\u6216\u6309\u94AE\u3002\u516B\u7403\u4E2D\u4E09\u7403\u83B7\u80DC\u3002",S,"sports"),sp(e,n,C,P=>{let E=ip(e,C,P);c(),f(E?"\u6EE1\u8F7D\u800C\u5F52":"\u5DEE\u4E00\u70B9",E||(b?"\u9C7C\u6E9C\u56DE\u6C5F\u91CC\u4E86\u3002":"\u518D\u7784\u51C6\u4E00\u70B9\u3002"),[["\u518D\u6765\u4E00\u5C40",()=>I(C)],d])})}return{open:p,game:I,arrive:w,land:T,invitation:y,go:M}}var op=["\u5DE5\u5382\u5BB6\u5C5E\u697C \xB7 \u5B89\u5BB6","\u5E2E\u5FD9\u4E0A\u8BFE \xB7 32 \u5143","\u8FDB\u8D27\u4E0E\u6446\u644A \xB7 28 \u5143","\u4E70\u8F66\u4E0E\u6362\u8F66","\u4E34\u6C5F\u4F4F\u5B85 \xB7 \u7F6E\u4E1A","\u7ED5\u65D7\u8BA1\u65F6 \xB7 \u6700\u9AD8 35 \u5143","\u5F00\u5E97 \xB7 \u67E5\u8D26","\u7801\u5934\u77ED\u5DE5 \xB7 20 \u5143"],m1=[["\u8981\u662F\u80FD\u5750\u4E0A\u65E9\u73ED\u8F66\u53BB\u770B\u6C5F\u9762\u7ED3\u51B0\u5C31\u597D\u4E86\u3002","\u4ECA\u5929\u66FF\u6211\u7559\u4E86\u5EA7\uFF1F\u6211\u7ED9\u4F60\u5E26\u4E86\u4EFD\u70ED\u4E4E\u7684\u665A\u62A5\u3002","\u7B49\u6211\u9000\u4F11\uFF0C\u54B1\u4FE9\u628A\u6C5F\u8FB9\u6BCF\u4E2A\u5B63\u8282\u90FD\u62CD\u4E00\u904D\u3002"],["\u5BB6\u91CC\u6696\u6C14\u4E0D\u592A\u70ED\uFF0C\u591C\u91CC\u5F97\u62B1\u7740\u70ED\u6C34\u888B\u3002","\u4F60\u4E0A\u56DE\u9001\u6765\u7684\u90A3\u70B9\u5FC3\uFF0C\u6211\u8DDF\u540C\u4E8B\u5206\u7740\u5403\u4E86\u3002","\u4F60\u94FA\u5B50\u5FD9\u4E0D\u8FC7\u6765\u5C31\u62DB\u547C\u6211\uFF0C\u81EA\u5BB6\u4EBA\u522B\u5BA2\u6C14\u3002"],["\u98DF\u5802\u8FD9\u4E2A\u6708\u53C8\u6362\u4E86\u83DC\u8C31\uFF0C\u6CA1\u51E0\u4E2A\u4EBA\u5403\u5F97\u60EF\u3002","\u6211\u7ED9\u4F60\u7559\u4E86\u70B9\u9178\u83DC\uFF0C\u7096\u7C89\u6761\u522B\u5FD8\u4E86\u653E\u3002","\u4ECA\u5E74\u5E74\u591C\u996D\u7ED9\u4F60\u7559\u4E2A\u5EA7\u3002\u6765\u665A\u4E86\u4E5F\u7ED9\u4F60\u70ED\u7740\u3002"],["\u6211\u5C0F\u65F6\u5019\u662F\u5728\u6C5F\u9762\u4E0A\u5B66\u4F1A\u6ED1\u51B0\u7684\u3002","\u6539\u5929\u53BB\u6C5F\u8FB9\u770B\u706B\u8F66\uFF1F\u4E0A\u6865\u90A3\u4F1A\u513F\u6700\u6709\u610F\u601D\u3002","\u6211\u8FD8\u7559\u7740\u54B1\u5934\u4E00\u56DE\u89C1\u9762\u7684\u65E5\u5386\u9875\u5462\u3002"]];function ap(e,{year:t,popup:n,stop:i,navigate:s,dialog:r,enterDoor:o,leaveDoor:a,message:c}){let l=e.block,u=(E,_,R,N)=>{i(),n(E,_,R),r.classList.add("living"),N&&r.classList.add(N)},h=()=>"\u7B2C "+(je(e)+1)+" \u5929\u3000"+En(e)+"\u3000\u3000 \u73B0\u91D1 "+e.cash+" \u5143",f=["\u8FD4\u56DE\u751F\u6D3B\u7C3F",g];function d(E,_=g){u("\u677E\u5317\u751F\u6D3B\u7C3F",E+`

`+h(),[["\u7EE7\u7EED",_],f])}function x(E,_,R,N,F){if(e.cash<_)return d("\u8FD8\u5DEE "+(_-e.cash)+" \u5143\u3002\u7801\u5934\u5168\u5929\u6709\u77ED\u5DE5\uFF0C\u6E05\u6668\u53EF\u4EE5\u53BB\u65E9\u5E02\u6446\u644A\u3002");u(E,R+`

\u4ED8 `+_+" \u5143\u540E\u5269 "+(e.cash-_)+" \u5143\u3002",[["\u786E\u8BA4\u4ED8\u6B3E",()=>N()?F():d("\u4EA4\u6613\u672A\u5B8C\u6210\uFF0C\u94B1\u8FD8\u5728\u4F60\u7684\u53E3\u888B\u91CC\u3002")],["\u518D\u60F3\u60F3",F]])}function g(){if(e.heat||["act","chase"].includes(e.duty?.phase))return c("\u5148\u5904\u7406\u773C\u524D\u7684\u8B66\u60C5\u3002");let E=pt[l.home].name+(l.owned.includes(l.home)?" \xB7 \u81EA\u6709":" \xB7 \u501F\u4F4F"),_=l.shop?"\u8D27\u6B3E "+l.shop.receipts+" \u5143\u5F85\u6536":"\u5F00\u95F4\u81EA\u5DF1\u7684\u5C0F\u94FA",R=[["\u6211\u7684\u5BB6",()=>m(l.home)],["\u901A\u8BAF\u5F55",b],...pt.slice(14).map((F,Y)=>[F.name,()=>m(Y+14)]),[e.drive?"\u6211\u7684\u5EA7\u9A7E \xB7 "+li(e):"\u627E\u8F66 \xB7 "+li(e),()=>e.drive?T():p({...e.car,name:li(e),frontX:e.car.x})],[Br(e)+" \xB7 \u7FFB\u65E5\u5386\u4E0E\u8D74\u7EA6",()=>t().open()],...l.race?[["\u9000\u51FA\u51B0\u573A\u8BA1\u65F6",()=>{delete l.race,g()}]]:[],...e.inside?[["\u51FA\u95E8",a]]:[]];u("\u677E\u5317\u751F\u6D3B\u7C3F",h(),R,"townbook");let N=[E,e.met.length+" \u4F4D\u8857\u574A \xB7 "+vc(e)+" \u4F4D\u597D\u53CB",...op];re(e)||(N[7]="\u51B0\u573A\u4F11\u6574 \xB7 \u6C5F\u8FB9\u6563\u6B65"),N[9]=re(e)?"\u7801\u5934\u77ED\u5DE5 \xB7 20 \u5143":"\u5750\u8239 \xB7 \u9493\u9C7C \xB7 \u77ED\u5DE5",N[8]=_,[...r.querySelectorAll("div button")].slice(0,10).forEach((F,Y)=>{let G=document.createElement("small");G.textContent=N[Y],F.append(G)})}function p(E){e.inside&&a(),s(E)}function m(E){if(!me(e,E))return p({...pt[E],life:E});M(E)}function y(E){if(e.drive&&!Li(e))return d("\u8F66\u95E8\u88AB\u6321\uFF0C\u632A\u8F66\u540E\u518D\u8BD5\u3002");if(Yn(e)?.id===E)return o();p({...pt[E],life:E,enterHome:!0})}function M(E){if(!me(e,E))return c("\u5230\u4E86\u95E8\u53E3\u518D\u8BD5\u8BD5\u3002");let _=pt[E];if(Ks[E])return L(E);if(E===17)return T();if(E===20)return C();if(E===19)return P();if(E===15||E===16||E===21){let R=E===21||(E===15?ue(e)>=8&&ue(e)<17:ue(e)>=5&&ue(e)<11),N=l.shifts[E]===je(e),F=E===15?"\u987E\u8001\u5E08\u55D3\u5B50\u54D1\u4E86\uFF0C\u5E2E\u5979\u7ED9\u5B69\u5B50\u4EEC\u8BB2\u4E00\u9053\u5E94\u7528\u9898\u5427\u3002":E===16?"\u7530\u5A76\u6B63\u5FD9\u7740\u62DB\u547C\u4EBA\u3002\u65E9\u5E02\u8FDB\u8D27\u6BD4\u5E97\u5185\u8865\u8D27\u4FBF\u5B9C\u4E00\u534A\u3002":re(e)?"\u6C5F\u9762\u5C01\u51BB\uFF0C\u97E9\u53D4\u8981\u6362\u4E00\u6279\u7801\u5934\u7684\u7F06\u7EF3\u3002\u6CBF\u6C5F\u5F80\u897F\u5C31\u662F\u51B0\u573A\u3002":"\u5F00\u6C5F\u4E86\uFF0C\u8239\u5BB6\u6B63\u7B49\u7740\u4F60\u3002",Y=[];!R&&!e.inside&&Y.push(["\u7B49\u5230\u5F00\u95E8",()=>{pi(e,E===15?8:5),M(E)}]),R&&!N&&Y.push([{15:"\u4EE3\u4E00\u8282\u8BFE \xB7 32 \u5143",16:"\u5E2E\u5FD9\u7B97\u8D26 \xB7 28 \u5143",21:"\u63A5\u7801\u5934\u77ED\u5DE5 \xB7 20 \u5143"}[E],()=>w(E)]),E===16&&l.shop&&R&&Y.push(["\u6279\u53D1\u8FDB\u8D27",()=>I(16)]),E===21&&!re(e)&&Y.push(["\u5750\u8239\u6E38\u6C5F",()=>t().go(21,"boat")],["\u6C5F\u8FB9\u9493\u9C7C",()=>t().game("fish")]),E===21&&!e.inside&&re(e)&&Y.push(["\u53BB\u6C5F\u4E0A\u770B\u5927\u6865",()=>{if(e.drive&&!Li(e))return c("\u8BF7\u5148\u4E0B\u8F66");p({x:48,z:141,frontX:48,name:"\u677E\u82B1\u6C5F \xB7 \u89C2\u6865",river:!0})}]),e.inside||Y.push(["\u8FDB\u5C4B\u770B\u770B",()=>y(E)]),u(_.name,op[E-14]+`
`+F+`

`+(R?N?"\u4ECA\u5929\u7684\u5DE5\u94B1\u5DF2\u7ED3\uFF0C\u660E\u5929\u518D\u6765\u3002":h():E===15?"\u4E0A\u8BFE\u65F6\u95F4 08\u201317 \u65F6":"\u65E9\u5E02 05\u201311 \u65F6"),[...Y,f])}}function w(E){let _=3+(je(e)*3+E)%7,[R,N]=E===15?["\u6BCF\u884C\u7AD9 "+_+" \u540D\u5B66\u751F\uFF0C\u6392\u4E86 4 \u884C\u3002\u4ECA\u5929\u4E24\u540D\u540C\u5B66\u8BF7\u5047\uFF0C\u6765\u4E86\u591A\u5C11\u4EBA\uFF1F",_*4-2]:E===16?["\u6BCF\u888B\u51BB\u68A8 3 \u5143\uFF0C\u5BA2\u4EBA\u4E70\u4E86 "+_+" \u888B\uFF0C\u7ED9\u4E86 50 \u5143\u3002\u627E\u591A\u5C11\u5143\uFF1F",50-_*3]:["\u6BCF\u6BB5\u7F06\u7EF3 "+_+" \u7C73\u3002\u8981\u6362 3 \u6BB5\uFF0C\u6BCF\u6BB5\u8FD8\u8981\u591A\u7559 1 \u7C73\u6253\u7ED3\u3002\u5171\u8981\u51E0\u7C73\uFF1F",(_+1)*3];u(pt[E].name,R,[...[-1,0,1].map((F,Y)=>{let G=N+((Y+_)%3-1)*2;return[G+[" \u4EBA"," \u5143"," \u7C73"][[15,16,21].indexOf(E)],()=>{if(G!==N)return d("\u518D\u7B97\u4E00\u904D\uFF0C\u522B\u7740\u6025\u3002",()=>w(E));let it=gd(e,E,!0);d(it?"\u5DE5\u94B1\u5230\u8D26 "+it+" \u5143\uFF0C\u4EBA\u7F18 \uFF0B1\u3002":"\u4ECA\u5929\u7684\u6D3B\u513F\u5DF2\u7ECF\u6536\u5DE5\u3002",()=>M(E))}]}),f])}function L(E){let _=pt[E].name,R=l.owned.includes(E),N=[];e.inside||N.push([l.home===E?"\u8FDB\u5BB6\u95E8":"\u770B\u623F",()=>y(E)]),!e.inside&&l.home===E&&Object.keys(l.garage).length&&N.push(["\u8F66\u5E93 \xB7 \u6362\u8F66",T]),R||N.push(["\u4E70\u4E0B\u8FD9\u5957\u623F \xB7 "+Ks[E]+" \u5143",()=>x(_,Ks[E],"\u4E70\u4E0B\u540E\u642C\u8FDB\u65B0\u5BB6\uFF0C\u53EF\u6362\u8F6F\u88C5\u3001\u62DB\u5F85\u670B\u53CB\u3002\u539F\u6709\u623F\u4EA7\u4FDD\u7559\u3002",()=>pd(e,E),()=>L(E))]),l.home!==E&&(R||E===14)&&N.push(["\u642C\u56DE\u8FD9\u91CC",()=>{md(e,E),L(E)}]),Ae(e)&&(N.push(["\u7761\u5230\u660E\u65E9\u516D\u70B9 \xB7 \u56DE\u6EE1\u5065\u5EB7",()=>{let F=e.inside;e.inside=null,pi(e,6),e.hp=100,delete F.guest,e.inside=F,d("\u7089\u706B\u8FD8\u6E29\u7740\u3002\u4ECA\u5929\u5C0F\u94FA\u7684\u70ED\u95E8\u8D27\u662F"+Un[tu(e)]+"\u3002",()=>L(E))}]),R&&N.push(["\u5E03\u7F6E\u623F\u95F4 \xB7 "+mc[l.decor[E]||0],()=>u("\u6362\u4E00\u5957\u8F6F\u88C5","\u5899\u9762\u548C\u5730\u6BEF\u4E00\u8D77\u6362\uFF0C\u6BCF\u5957\u623F\u5206\u522B\u4FDD\u7559\u3002",[...mc.map((F,Y)=>[F,()=>{xd(e,Y),c("\u6362\u597D\u4E86 \xB7 "+F)}]),f])]),N.push(["\u9080\u597D\u53CB\u6765\u4E32\u95E8",b]),e.inside.guest!=null&&N.push(["\u4E0E"+se({id:e.inside.guest})+"\u804A\u5929",()=>S(e.inside.guest)])),u(_+" \xB7 "+(R?"\u81EA\u6709\u4F4F\u623F":E===14?"\u5355\u4F4D\u501F\u4F4F":"\u5F85\u552E"),(E===14?"\u7A97\u53F0\u4E0A\u517B\u7740\u849C\u82D7\uFF0C\u51FA\u95E8\u5C31\u662F\u5C0F\u5B66\u548C\u65E9\u5E02\u3002":"\u5750\u5728\u6C99\u53D1\u4E0A\u4E5F\u80FD\u542C\u89C1\u706B\u8F66\u8FC7\u6865\u3002")+`
`+h()+`
`+(Ae(e)?"\u5728\u5BB6\u53EF\u8FC7\u591C\u3001\u62DB\u5F85\u597D\u53CB\u3002":"\u5F53\u524D\u4F4F\u5740 \xB7 "+pt[l.home].name),[...N,f])}function T(){let E=[];if(!e.inside)for(let[_,R]of $i.entries()){if(_===l.car)continue;let N=_===0||l.garage[_]!=null,F=_===0?e.role===0?"\u8B66\u8F66":"\u51FA\u79DF\u8F66":R.name,Y=()=>xc(e,_,!N)?(!e.drive&&Math.hypot(e.x-e.car.x,e.z-e.car.z)>4&&(Object.assign(e.car,{x:e.x,z:e.z<100?85:115,angle:Math.PI/2}),di(e)),!0):!1,G=_===1?"\u6BCF\u6B21\u8FDB\u8D27\u591A\u88C5\u56DB\u4EF6":"\u8F66\u901F\u66F4\u5FEB";N?E.push(["\u6362\u56DE"+F+" \xB7 \u8F66\u51B5 "+l.garage[_],()=>{Y()?c("\u5DF2\u6362\u8F66 \xB7 "+F):m(17)}]):me(e,17)&&E.push(["\u4E70"+F+" \xB7 "+R.price+" \u5143",()=>x(F,R.price,G+"\u3002\u5728\u8F66\u884C\u6216\u5BB6\u95E8\u53E3\u53EF\u5207\u6362\u5DF2\u8D2D\u8F66\u8F86\u3002",Y,T)])}me(e,17)||E.push(["\u53BB\u6C7D\u8F66\u884C",()=>m(17)]),e.inside&&E.push(["\u51FA\u95E8\u9009\u8F66",a]),!e.drive&&!e.inside&&E.push(["\u627E\u8F66 \xB7 "+li(e),()=>p({...e.car,name:li(e),frontX:e.car.x})]),u("\u677E\u5317\u6C7D\u8F66\u884C",li(e)+"\u3000\u8F66\u51B5 "+e.condition+`
`+h()+`
\u67A3\u7EA2\u65C5\u884C\u8F66\u591A\u88C5 4 \u4EF6\u8D27\uFF0C\u677E\u84DD\u8F7F\u8F66\u901F\u5EA6\u66F4\u5FEB\u3002\u8F66\u8F86\u5404\u81EA\u4FDD\u7559\u8F66\u51B5\u3002`,[...E,f])}function I(E){let _=l.shop;u("\u6279\u53D1\u8FDB\u8D27",h()+`
\u6BCF\u6279 `+Zo(e)+" \u4EF6\u3000\u5355\u4EF7 "+(E===16?1:2)+" \u5143\u3000\u6BCF\u7C7B\u4E0A\u9650 "+_.level*24,[...Un.map((R,N)=>[R+" \xB7 \u5E93\u5B58 "+_.stock[N],()=>vd(e,N)?I(E):d("\u73B0\u91D1\u4E0D\u8DB3\u6216\u8D27\u67B6\u653E\u4E0D\u4E0B\u8FD9\u4E00\u6279\u3002",()=>I(E))]),["\u56DE\u5E97\u91CC",()=>m(20)],f])}function C(){let E=l.shop;if(!E)return u("\u6EE8\u6C5F\u5C0F\u94FA \xB7 \u62DB\u79DF",`\u63A5\u624B\u4EF7 38 \u5143\uFF0C\u5E26\u4E09\u6837\u8D27\u5404\u56DB\u4EFD\u3002\u6BCF\u5929 6\u201322 \u65F6\u5E97\u5458\u770B\u5E97\uFF0C\u534A\u5C0F\u65F6\u6765\u4E00\u62E8\u987E\u5BA2\u3002\u4F60\u5B9A\u4E3B\u6253\u3001\u4EF7\u683C\uFF0C\u8865\u8D27\u3001\u7ED3\u8D26\u548C\u6269\u5E97\u3002
`+h(),[["\u63A5\u624B\u5C0F\u94FA \xB7 38 \u5143",()=>x("\u6EE8\u6C5F\u5C0F\u94FA",38,"\u4E70\u4E0B\u7ECF\u8425\u6743\u548C\u9996\u6279\u8D27\u3002\u65E9\u5E02\u53EF\u4EE5\u4F4E\u4EF7\u8865\u8D27\u3002",()=>_d(e),C)],f]);let _=[];if(E.order){let{id:R,item:N}=E.order;_.push(["\u4EA4\u8D27\u7ED9"+se({id:R})+" \xB7 "+Un[N]+" \xD7 2",()=>{let F=se({id:R});bd(e)&&d(F+`\u63A5\u8FC7\u7EB8\u5305\u3002
\u300C`+["\u51BB\u68A8\u7528\u51C9\u6C34\u7F13\uFF0C\u51B0\u58F3\u4E00\u6572\u5C31\u6389\u3002\u7ED9\u4F60\u4E5F\u7559\u4E00\u4E2A\u3002","\u6211\u5BB6\u90A3\u4E24\u4E2A\u5C0F\u7684\u653E\u5B66\u4E86\uFF0C\u6B63\u597D\u4E00\u4EBA\u4E00\u4E32\uFF01","\u5F80\u6000\u91CC\u4E00\u63E3\uFF0C\u8D70\u5230\u8F66\u7AD9\u8FD8\u80FD\u559D\u4E0A\u70ED\u4E4E\u7684\u3002"][N]+`\u300D
`+E.last+`
\u4EA4\u60C5 \uFF0B1\u3002\u56DE\u5E97\u94FA\u8D26\u672C\u6536\u6B3E\u3002`,C)}])}else vc(e)&&E.orderDay!==je(e)&&_.push(["\u8857\u574A\u7559\u8D27 \xB7 \u9009\u4E00\u4F4D\u719F\u5BA2",()=>u("\u67DC\u53F0\u4E0B\u7684\u7EB8\u5305","\u6BCF\u5929\u53EF\u4EA4\u4E00\u5355\u3002\u7559\u8D27\u65F6\u6263\u4E24\u4EF6\u5E93\u5B58\uFF0C\u9001\u5230\u67DC\u53F0\u4EA4\u8D27\u540E\u6536\u6B3E\u3002\u666E\u901A\u597D\u53CB\u4ED8 16 \u5143\uFF0C\u77E5\u5DF1\u4ED8 20 \u5143\u3002",[...e.met.filter(R=>ms(e,R).points>=5).map(R=>[se({id:R})+" \xB7 "+Un[Gr(R)]+" \xD7 2",()=>eu(e,R)?C():d("\u8FD9\u4EFD\u8D27\u4E0D\u591F\u4E86\uFF0C\u8865\u8D27\u540E\u518D\u8BD5\u3002",C)]),["\u8FD4\u56DE\u5C0F\u94FA",C]])]);E.receipts&&_.push(["\u6536\u6B3E \xB7 "+E.receipts+" \u5143",()=>{Md(e),C()}]),_.push(["\u5E97\u5185\u8865\u8D27",()=>I(20)],["\u53BB\u65E9\u5E02\u8FDB\u8D27 \xB7 \u534A\u4EF7",()=>m(16)],["\u5B9A\u4EF7 \xB7 \u6BCF\u4EF6 "+_c[E.price]+" \u5143",()=>u("\u8C03\u6574\u4EF7\u683C","\u8D8A\u4FBF\u5B9C\u8D70\u91CF\u8D8A\u5FEB\u3002\u597D\u53CB\u3001\u4E3B\u6253\u5546\u54C1\u548C\u5F53\u5929\u70ED\u9500\u54C1\u4F1A\u63D0\u9AD8\u6210\u4EA4\u673A\u4F1A\u3002",[..._c.map((R,N)=>["\u6BCF\u4EF6 "+R+" \u5143",()=>{E.price=N,C()}]),f])],["\u6362\u62DB\u724C \xB7 "+Un[E.brand],()=>u("\u4E3B\u6253\u5546\u54C1","\u4E3B\u6253\u54C1\u4F1A\u5F71\u54CD\u5BA2\u6D41\u548C\u95E8\u53E3\u62DB\u724C\u3002",[...Jo.map((R,N)=>[R,()=>{E.brand=N,C()}]),f])]),E.level===1&&_.push(["\u6269\u5E97 \xB7 55 \u5143",()=>x("\u6269\u5927\u5E97\u9762",55,"\u5E93\u5B58\u4E0A\u9650\u7FFB\u500D\uFF0C\u6BCF\u6B21\u591A\u5356\u4E00\u4EF6\u3002",()=>yd(e),C)]),e.inside||_.push(["\u770B\u5E97\u4E24\u5C0F\u65F6",()=>{let R=(ue(e)+2)%24;pi(e,R),C()}]),u(Jo[E.brand]+"\u3000\xB7\u3000"+(E.level===1?"\u5C0F\u5E97":"\u5927\u5E97"),h()+`
\u4ECA\u65E5\u70ED\u9500 \xB7 `+Un[tu(e)]+`\u3000\u8425\u4E1A 06\u201322 \u65F6
`+Un.map((R,N)=>R+" "+E.stock[N]).join("\u3000")+`
\u9500\u552E `+E.sales+" \u4EF6 \xB7 \u8425\u4E1A\u989D "+E.total+" \u5143 \xB7 \u8FDB\u8D27 "+E.cost+` \u5143
`+(E.last?"\u6700\u8FD1\u552E\u51FA "+E.last:"\u8FD8\u6CA1\u6709\u6210\u4EA4\uFF0C\u8BD5\u8BD5\u964D\u4F4E\u4EF7\u683C\u3002"),[..._,f])}function b(){u("\u8857\u574A\u901A\u8BAF\u5F55",e.met.length?"\u6BCF\u5929\u53EF\u6253\u4E00\u6B21\u7535\u8BDD\uFF0C\u9001\u4E00\u4EFD\u5C0F\u793C\u7269\u3002\u719F\u4EBA\u4F1A\u900F\u9732\u53E3\u5473\uFF0C5 \u70B9\u6210\u4E3A\u597D\u53CB\u80FD\u767B\u95E8\uFF0C9 \u70B9\u6210\u4E3A\u77E5\u5DF1\u3002":"\u8D70\u5230\u8857\u574A\u8EAB\u8FB9\u6309 Q \u6253\u62DB\u547C\uFF0C\u8BB0\u4E0B\u7B2C\u4E00\u4F4D\u670B\u53CB\u3002",[...e.met.map(E=>[se({id:E})+"\u3000"+vs({id:E})[0]+"\u3000"+Qh(ms(e,E).points)+" "+ms(e,E).points,()=>S(E)]),f])}function S(E){let _=ms(e,E),R=se({id:E}),N=je(e),F=_s({id:E},e),Y=[];_.call!==N&&Y.push(["\u6253\u4E2A\u7535\u8BDD",()=>{gc(e,E,"call"),S(E)}]),_.gift!==N&&Y.push(["\u634E\u4E00\u4EFD\u793C\u7269 \xB7 4 \u5143",()=>u("\u7ED9"+R+"\u634E\u70B9\u4EC0\u4E48\uFF1F","\u559C\u6B22\u7684\u4E1C\u897F\u80FD\u591A\u52A0\u4E00\u70B9\u4EA4\u60C5\u3002",[...Vr.map((et,yt)=>[et,()=>gc(e,E,"gift",yt)?S(E):d("\u8FD8\u5DEE\u70B9\u94B1\uFF0C\u4E0B\u56DE\u518D\u9001\u5427\u3002",()=>S(E))]),f])]),_.points>=5&&Ae(e)&&l.visitDay!==N&&Y.push(["\u8BF7\u5230\u5BB6\u91CC\u5403\u996D",()=>{gc(e,E,"invite")&&c(R+" \u6765\u4E32\u95E8\u4E86\uFF0C\u8D70\u8FD1\u804A\u804A\u5427\u3002")}]);let G=l.shop,it=Gr(E);G&&_.points>=5&&!G.order&&G.orderDay!==N&&G.stock[it]>=2&&Y.push(["\u7ED9\u6211\u7559\u4E24\u4EFD"+Un[it]+" \xB7 \u53BB\u5E97\u91CC\u4EA4\u8D27",()=>{eu(e,E)&&m(20)}]);let It=(_.gift===N?_.present===it?"\u8FD8\u8BB0\u5F97\u6211\u7231\u5403"+Vr[it]+"\uFF0C\u771F\u6709\u5FC3\uFF01":"\u793C\u7269\u6211\u6536\u5230\u4E86\uFF0C\u4E0B\u6B21\u522B\u7834\u8D39\u4E86\u3002":G?.order?.id===E?"\u90A3\u4E24\u4EFD"+Un[it]+"\u53EF\u5F97\u5E2E\u6211\u7559\u597D\u3002":"")||m1[E%4][_.points>=9?2:_.points>=5?1:0];u(R+" \xB7 "+Qh(_.points)+" "+_.points,"\u300C"+It+`\u300D
`+(e.inside?.guest===E?"\u6B63\u5728\u4F60\u5BB6\u505A\u5BA2":F.verb+" \xB7 "+kt[F.key].name)+`
`+(_.points>=3?"\u559C\u6B22"+Vr[Gr(E)]+"\u3002":"")+(_.points>=9?"\u77E5\u5DF1\u793C\u5DF2\u6536\u5230\uFF0C\u7EF7\u5E26 \uFF0B1\uFF0C\u4EBA\u7F18 \uFF0B2\u3002":_.points>=5?"\u6BCF\u5929\u5728\u5BB6\u53EF\u4EE5\u62DB\u5F85\u4E00\u4F4D\u597D\u53CB\uFF0C\u597D\u53CB\u4E5F\u4F1A\u5E2E\u5FD9\u62DB\u63FD\u751F\u610F\u3002":"\u4EA4\u60C5\u6EE1 5 \u70B9\u53EF\u4EE5\u9080\u5230\u5BB6\u91CC\u3002"),[...Y,["\u901A\u8BAF\u5F55",b],f])}function P(){if(!re(e))return u("\u6C5F\u7554\u51B0\u573A","\u5F00\u6C5F\u4E86\uFF0C\u51B0\u573A\u51AC\u5B63\u518D\u5F00\u653E\u3002",[["\u53BB\u7801\u5934\u5750\u8239",()=>t().go(21,"boat")],["\u53BB\u9493\u9C7C",()=>t().go(21,"fish")],f]);if(e.inside)return d("\u5148\u51FA\u95E8\uFF0C\u5230\u6C5F\u9762\u4E0A\u8BD5\u8BD5\u3002");u("\u677E\u82B1\u6C5F \xB7 \u51B0\u4E0A\u7ED5\u65D7",`\u4F9D\u6B21\u6ED1\u8FC7\u4E03\u9762\u51B0\u65D7\u3002\u7A7F\u8FC7\u7B2C\u4E00\u9762\u5F00\u59CB\u8BA1\u65F6\uFF0C14 \u79D2\u5185\u5956 35 \u5143\uFF0C\u5B8C\u8D5B\u5956 24 \u5143\uFF0C\u6BCF\u5929\u9886\u4E00\u6B21\u3002\u7528\u6447\u6746\u3001\u65B9\u5411\u952E\u6216\u70B9\u4E0A\u65B9\u63D0\u793A\u9010\u65D7\u6ED1\u884C\u3002
\u4E2A\u4EBA\u7EAA\u5F55\u3000`+(l.best?l.best+" \u79D2":"\u6682\u65E0"),[["\u7A7F\u51B0\u978B \xB7 \u53BB\u8D77\u70B9",()=>{if(e.drive&&!Li(e))return c("\u9760\u8FB9\u4E0B\u8F66\u518D\u8BD5\u8BD5");Sd(e)&&p({...Zn[0],gate:!0})}],["\u6253\u96EA\u4ED7",()=>t().game("snow")],f])}return{hub:g,go:m,visit:M,contacts:b,friend:S,garage:T,front:y}}var Cc=[["\u677E\u5317\u5F69\u8D1F","saturate(1.25) contrast(1.08) sepia(.17)"],["\u94F6\u76D0\u9ED1\u767D","grayscale(1) contrast(1.24)"],["\u51AC\u65E5\u84DD\u8C03","saturate(.76) contrast(1.14) hue-rotate(12deg)"]];function cp(e){let t=i=>Math.hypot(i.x-e.x,i.z-e.z),n=pt.reduce((i,s)=>t(i)<t(s)?i:s);return t(n)<10?pt.indexOf(n):-1}function x1(e){let t=cp(e);if(!Tn(e)||t<0)return"\u8D70\u5230\u5730\u6807 10 \u7C73\u5185\uFF0C\u53EF\u4E3A\u300A\u677E\u5317\u665A\u62A5\u300B\u6295\u7A3F\u3002";let n=e.night.roll??={},i=gs(e)>.5?1:2,s=n[t]||0,r=pt[t].name+(i===1?" \xB7 \u767D\u663C":" \xB7 \u591C\u8272");if(s&i)return r+" \u5DF2\u520A\u767B\uFF0C\u6362\u4E2A\u65F6\u6BB5\u8BD5\u8BD5\u3002";n[t]=s|i;let o=s?9:3;return e.cash+=o,s&&e.rep++,r+(s?" \u51D1\u9F50\u65E5\u591C\u5BF9\u7167\uFF0C\u4EBA\u7F18 \uFF0B1":" \u5DF2\u520A\u767B")+"\uFF0C\u7A3F\u8D39 "+o+" \u5143\u3002"}function lp(e,t,{popup:n,dialog:i,stop:s,persist:r}){s();let o=document.createElement("canvas"),a=t.height>t.width,c=Math.min(1,1720/Math.max(t.width,t.height));o.width=Math.round(t.width*c),o.height=Math.round(t.height*c),o.getContext("2d").drawImage(t,0,0,o.width,o.height);let l=pt[cp(e)]?.name||"\u677E\u5317\u8857\u5934",u="1996\u3000/\u3000\u814A\u6708\u3000"+En(e);function h(f,d){let x=Object.values(e.night.roll||{}),g=x.length+" / "+pt.length+" \u4E2A\u5730\u6807\u3000\xB7\u3000"+x.filter(I=>I===3).length+" \u7EC4\u65E5\u591C\u5BF9\u7167";n("\u677E\u5317\u7167\u76F8\u9986",d||g,[["\u5207\u6362\u80F6\u5377\u3000\xB7\u3000"+Cc[f][0],()=>h((f+1)%Cc.length)],["\u6295\u7A3F\u665A\u62A5",()=>{let I=x1(e);r(),h(f,I)}],["\u51B2\u5370\u4FDD\u5B58",()=>{let I=document.createElement("a");I.download="\u677E\u5317\u5F80\u4E8B-"+l+"-"+Cc[f][0]+".jpg",I.href=p.toDataURL("image/jpeg",.94),I.click(),h(f)}]]),i.classList.add("album","photography");let p=document.createElement("canvas");i.querySelector("h2").after(p);let m=p.getContext("2d"),y=o.width,M=o.height,w=Math.round(y*.025),L=Math.round(y*(a?.12:.08));p.width=y+w*2,p.height=M+w+L,m.fillStyle="#f9ecd1",m.fillRect(0,0,p.width,p.height),m.save(),m.filter=Cc[f][1],m.drawImage(o,w,w),m.restore();let T=m.createRadialGradient(p.width/2,M/2,0,p.width/2,M/2,Math.hypot(y,M)*.51);T.addColorStop(.5,"#100b2000"),T.addColorStop(1,f===2?"#0e2c56a6":"#190b1a91"),m.fillStyle=T,m.fillRect(w,w,y,M),m.fillStyle="#722e25",m.font="bold "+Math.floor(L*.42)+"px serif",m.fillText(l,w,w+M+L*.64),m.fillStyle="#574942",m.textAlign="right",m.font=Math.floor(L*.32)+"px monospace",m.fillText(u,w+y,w+M+L*.63)}h(0)}var Qr;function Di(e,t=!1){if(!window.AudioContext)return;Qr??=new AudioContext,Qr.resume().catch(()=>{});function n(s,r,o,a,c="sine"){let l=Qr.createOscillator(),u=Qr.createGain();l.frequency.value=s,l.type=c,u.gain.setValueAtTime(1e-5,r),u.gain.exponentialRampToValueAtTime(a,r+.014),u.gain.exponentialRampToValueAtTime(1e-5,r+o),l.connect(u).connect(Qr.destination),l.start(r),l.stop(r+o+.02)}let i=Qr.currentTime+.02;e.forEach((s,r)=>{let o=i+r*(t?.34:.244),a=[392,440,493.88,587.33,659.26][s];n(a,o,1.15,.08),n(a*2.005,o,.48,.016),t&&(n([196,146.83,164.81,130.81][Math.floor(r/2)%4]*(r%2?1.5:1),o,.84,.046,"triangle"),n(a*.5,o+.045,.68,.024))})}function oa(e,t,n,i,s=!0){let[r,o,a,c]=Mc(e),l=e.night.tune.length?e.night.tune:[0,2,3,2,1,0,1,0],u=()=>Di([...l,...l.map((E,_)=>_<5?E:[2,1,0][_-5])],!0),h=e.night.show===1;n(r,o+`
`+a,[["\u4FDD\u5B58\u660E\u4FE1\u7247",()=>{let E=document.createElement("a");E.href=f.toDataURL("image/png"),E.download="\u677E\u5317\u5F80\u4E8B-"+r+".png",E.click(),oa(e,t,n,i,!1)}],["\u8FD4\u56DE\u78C1\u5E26\u76D2",i]]),t.classList.add("album","postcard");let f=document.createElement("canvas");f.width=1080,f.height=750,f.setAttribute("aria-label","\u96EA\u591C\u660E\u4FE1\u7247\uFF0C\u70B9\u5929\u7A7A\u653E\u70DF\u82B1"),t.querySelector("h2").after(f);let d=f.getContext("2d"),x=(E,_,R,N,F)=>{d.fillStyle=F,d.fillRect(E,_,R,N)},g=(E,_,R,N)=>{d.fillStyle=N,d.beginPath(),d.arc(E,_,R,0,Math.PI*2),d.fill()},p=(E,_,R,N,F)=>{d.fillStyle=F,d.textAlign="center",d.font="bold "+N+'px "Noto Serif CJK SC",serif',d.fillText(E,_,R,960)},m=d.createLinearGradient(0,0,0,570);["#0f1c37","#314369","#cf7963"].forEach((E,_)=>m.addColorStop(_/2,E)),x(0,0,1080,750,m);let y=E=>Math.abs(Math.sin(E*875.438)%1);g(835,105,52,"#ffdfa41d"),g(835,105,41,"#ffe7bd");for(let E=0;E<218;E++)g(y(E)*1080,y(E*8)*386,E%3+1,"#e6f5ff80");for(let E=0;E<23;E++){let _=E*51-24,R=340+y(E+8)*105;x(_,R,54,206,"#36334a"),x(_,R,54,4,"#c5ccdc");for(let N=0;N<4;N++)for(let F=0;F<2;F++)y(E*11+N*4+F)>.4&&x(_+10+F*19,R+15+N*24,9,12,"#ffd79c");if(E%7===2){x(_,243,19,R-243,"#4e3846");for(let N=0;N<3;N++)x(_,247+N*25,19,10,"#b07261");for(let N=0;N<18;N++)g(_+10+N*6,235-N*3,9+N,"#e1ccda0c")}}x(0,504,1080,246,"#acb9d3"),x(0,540,1080,210,"#dae1e9"),x(289,339,502,172,"#992f25");for(let E=0;E<9;E++)x(310+E*54,400,28,93,E%2?"#ffb752":"#c87d43");for(let E=0;E<6;E++){let _=295+E*93;x(_,398,25,111,"#ffebc3"),x(_-6,392,37,14,"#ffd690")}x(277,328,526,13,"#ffedda"),x(267,503,546,13,"#ae6751"),x(245,516,590,16,"#f1ddd1"),p("\u677E \u5317 \u5DE5 \u4EBA \u6587 \u5316 \u5BAB",540,384,38,"#ffedb3"),p("\u2605",540,329,65,"#ffdc78");for(let E of[0,1]){let _=E?952:108;x(_,254,8,313,"#1d2939"),x(_-27,250,62,7,"#192137"),g(_+4,284,32,"#e04129"),x(_-7,313,22,8,"#ffd36c"),x(_,321,7,31,"#be412c");for(let R=0;R<8;R++)g(_+(E?-1:1)*R*48,232+Math.sin(R*.425)*50,6,"#ffda87")}let M=Qe(e).length+(Qe(e).length===5?1:0);for(let E=0;E<M;E++){let _=540+(E-(M-1)*.5)*72,R=538+6*(E%2);if(x(_-15,R+25,12,32,"#28263c"),x(_+5,R+25,12,32,"#28263c"),x(_-24,R-27,50,62,["#315053","#a94726","#443451","#34456b","#834455","#a68043"][E]),x(_-19,R-54,39,31,"#e9ad85"),x(_-22,R-66,45,18,"#262b39"),!h)x(_-23,R-51,46,29,"#332638");else for(let N of[-1,1])g(_+N*8,R-41,2.6,"#202435");x(_-25,R-26,52,9,"#e9ac56")}x(0,620,1080,130,"#fff1d2"),p("\u4E00\u4E5D\u4E5D\u516D    /    "+r,540,677,39,"#9a392e"),p(c,540,720,24,"#363243"),d.lineWidth=8,d.strokeStyle="#ffecc3",d.strokeRect(8,8,1064,734);let w=document.createElement("canvas");w.width=f.width,w.height=f.height,w.getContext("2d").drawImage(f,0,0);let L=performance.now(),T=[],I=matchMedia("(prefers-reduced-motion: reduce)").matches,C=0;function b(E,_,R,N){T.push({x:E,y:_,start:R,color:["#f98760","#ffe596","#91fffa","#ffaece"][N%4]}),T.length>12&&T.shift()}b(270,137,L-530,1),b(686,184,L-300,2),b(460,120,L+240,0);function S(E){if(!(!f.isConnected||!t.open)){d.drawImage(w,0,0),!I&&E-C>1150&&(C=E,b(145+Math.random()*775,85+Math.random()*144,E,Math.floor(E/357))),d.lineCap="round";for(let _ of T){let R=I?.6:(E-_.start)/1400;if(!(R<0||R>1)){d.globalAlpha=1-R*R,d.strokeStyle=_.color;for(let N=0;N<56;N++){let F=N*2.4,Y=105+40*Math.cos(N*1.3),G=it=>[_.x+Math.sin(F)*Y*Math.sqrt(it),_.y+Math.cos(F)*Y*Math.sqrt(it)+72*it*it];d.beginPath(),d.lineWidth=3.4,d.moveTo(...G(Math.max(.001,R-.14))),d.lineTo(...G(R)),d.stroke(),g(...G(R),2.8,"#fff8e0")}}}if(d.globalAlpha=1,!I)for(let _=1;_<70;_++)g((y(_)*1050+E*.011)%1080,(y(_+11)*600+E*.05)%600,2+_%3,"#ffffffe0");I||requestAnimationFrame(S)}}f.onclick=E=>{let _=f.getBoundingClientRect(),R=(E.clientX-_.left)*1080/_.width;b(R,Math.min(375,(E.clientY-_.top)*750/_.height),performance.now(),T.length),Di([Math.min(4,Math.floor(R/216))]),I&&S(performance.now())};let P=document.createElement("button");P.className="replay",P.textContent="\u266A\u3000\u91CD\u542C\u8FD4\u573A\u66F2\u3000\xB7\u3000\u70B9\u5929\u7A7A\u653E\u70DF\u82B1",P.onclick=u,f.after(P),s&&u(),S(L)}var g1={tape:'<rect x="5" y="14" width="54" height="37" rx="4"/><path d="M13 51l4-9h30l4 9M21 28h22"/><circle cx="19" cy="28" r="6"/><circle cx="45" cy="28" r="6"/>',star:'<path d="M32 4l8 18 20 2-15 14 4 20-17-10-17 10 4-20L4 24l20-2Z"/><circle cx="32" cy="32" r="4"/>',bowl:'<path d="M5 30h54Q55 51 32 51T5 30ZM21 55h22M18 20c8-8-6-9 2-15M31 22c9-9-7-8 1-19M44 20c8-8-6-9 2-15M10 37h44"/>',paper:'<path d="M6 13h44v37q0 6 6 6H11q-5 0-5-6zM50 21h8v29q0 6-4 6M14 22h26M14 29h12v13H14zM33 30h9m-9 6h9m-9 6h9M14 48h28"/>',ticket:'<path d="M5 14h54v12a6 6 0 0 0 0 12v12H5V38a6 6 0 0 0 0-12zM42 14v5m0 7v4m0 5v4m0 6v5M14 25h18m-18 8h11m-11 7h18"/>'},_1=e=>'<svg aria-hidden="true" viewBox="0 0 64 64">'+g1[e.icon]+"</svg>",v1=[{song:"\u503C\u73ED\u7C3F\u91CC\u8BB0\u8FC7\u8FD9\u901A\u65E0\u58F0\u7535\u8BDD\u3002",lamp:"\u5DE1\u591C\u65F6\u4F60\u89C1\u8FC7\u603B\u7AD9\u7684\u957F\u961F\u3002",table:"\u4F60\u60F3\u8D77\u4E00\u5F20\u8001\u51FA\u8B66\u5355\uFF0C\u9001\u533B\u4EBA\u6CA1\u7559\u59D3\u540D\u3002",print:"\u9648\u6240\u957F\u4E00\u76F4\u7559\u7740\u5F53\u5E74\u7684\u5931\u7269\u7C3F\u3002",train:"\u94A5\u5319\u4E0A\u7684\u7F16\u53F7\u548C\u706B\u8F66\u7AD9\u5BC4\u5B58\u7BB1\u4E00\u81F4\u3002"},{song:"\u4F60\u7684\u51FA\u79DF\u8F66\u4E0A\u4E5F\u6709\u4E00\u53F0\u53CC\u5361\u5F55\u97F3\u673A\u3002",lamp:"\u4F60\u5E38\u5728\u4FEE\u8F66\u94FA\u6253\u70CA\u540E\u624D\u6536\u8F66\u3002",table:"\u4F60\u9001\u8FC7\u90A3\u4F4D\u6CA1\u8D76\u4E0A\u996D\u7684\u5BA2\u4EBA\uFF0C\u5979\u4ED8\u5B8C\u94B1\u5C31\u5F80\u6025\u8BCA\u8DD1\u3002",print:"\u540E\u5EA7\u7684\u65E7\u62A5\u7EB8\u4E0A\uFF0C\u80FD\u770B\u89C1\u90A3\u53EA\u624B\u7684\u8896\u53E3\u3002",train:"\u80E1\u59D0\u5F00\u8FC7\u90A3\u5E74\u6700\u540E\u4E00\u73ED\u8F66\u3002"},{song:"\u8F74\u8FD8\u8F6C\u5F97\u52A8\uFF0C\u65AD\u6389\u7684\u53EA\u6709\u5F55\u97F3\u3002",lamp:"\u770B\u63A5\u5934\u5C31\u77E5\u9053\uFF0C\u62E8\u4E00\u6B21\u5F00\u5173\uFF0C\u5DE6\u53F3\u4E5F\u4F1A\u8DDF\u7740\u53D8\u3002",table:"\u4F60\u89C1\u8FC7\u90A3\u79CD\u5341\u5B57\uFF0C\u5C31\u523B\u5728\u5382\u91CC\u7684\u6025\u6551\u7BB1\u4E0A\u3002",print:"\u90A3\u53EA\u624B\u6CA1\u6709\u8327\u3002\u5979\u6CA1\u4E0A\u8FC7\u8F66\u5E8A\u3002",train:"\u56DB\u4E2A\u94DC\u8F6E\u90FD\u78E8\u51FA\u4E86\u5370\uFF0C\u524D\u4E24\u4F4D\u78E8\u5F97\u4E00\u6837\u6DF1\u3002"}],Rc=["1","2","3","5","6"];function hp(e,{popup:t,stop:n,navigate:i,dialog:s,persist:r,shoot:o}){let a=e.night;function c(p,m,y,M=""){return n(),t(p,m,y),s.classList.add("album"),M&&s.classList.add(M),[...s.querySelectorAll("div button")]}let l=["\u8FD4\u56DE\u78C1\u5E26\u76D2",()=>f()];function u(){return Tn(e)?!1:(c("\u7A0D\u540E\u518D\u542C",e.inside?"\u5148\u56DE\u5230\u8857\u4E0A\uFF0C\u518D\u53BB\u627E\u6545\u4E8B\u91CC\u7684\u4EBA\u3002":"\u5148\u5904\u7406\u773C\u524D\u7684\u8B66\u60C5\uFF0C\u78C1\u5E26\u4F1A\u66FF\u4F60\u7559\u7740\u3002",[l]),!0)}function h(p){if(!u()){if(a.focus=p,Kn(e,p))return d(p);i({...pt[Nn(e,p)],nightId:p})}}function f(){let p=Qe(e).length,m=c("\u6700\u540E\u4E00\u76D8\u78C1\u5E26","\u677E \u5317 \u591C \u8BDD\u3000 /\u3000\u73CD\u85CF "+p+" \xB7 5",[...Jn.map(y=>[y.name,()=>d(y.id)]),[p>=3?"\u5DE5\u4EBA\u6587\u5316\u5BAB\u3000\xB7\u3000"+(a.show!=null?"\u518D\u6F14\u4E00\u573A":"\u89E3\u9501\u8FD4\u573A"):"\u96C6\u9F50\u4E09\u4EF6\u7EAA\u5FF5\u7269\u3000\xB7\u3000\u89E3\u9501\u8FD4\u573A",()=>d("show")],...o?[["\u8857\u5934\u76F8\u673A\u3000\xB7\u3000\u51B2\u5370\u4E0E\u6295\u7A3F",o]]:[],...a.tune.length?[["\u968F\u8EAB\u542C\u3000\xB7\u3000\u5373\u5174\u5F55\u97F3",()=>g(Pi.song,!0)]]:[],...a.show!=null?[["\u6211\u7684\u96EA\u591C\u660E\u4FE1\u7247",()=>oa(e,s,t,f)]]:[],...a.focus?[["\u53D6\u6D88\u5E26\u8DEF\uFF0C\u4FDD\u7559\u6240\u6709\u8FDB\u5EA6",()=>{a.focus=null}]]:[]],"album-home");Jn.forEach((y,M)=>{let w=m[M],L=$n(e,y.id),T=y.ends[L?.end],I=T?"\u5DF2\u6536\u5F55":a.focus===y.id?"\u5E26\u8DEF\u4E2D":L?"\u5F85\u7EED":"\u672A\u542C";w.innerHTML=_1(y)+"<span>"+y.name+"<em></em></span><small>"+I+"</small>",w.querySelector("em").textContent=T?T[1]+"\u3000\xB7\u3000"+pt[Nn(e,y.id)].name:L?pt[Nn(e,y.id)].name+"\u3000\xB7\u3000"+y.paths[L.path][0]:y.pitch,T&&w.classList.add("recorded")}),m[Jn.length].disabled=p<3}function d(p){if(p==="show")return x();let m=Pi[p],y=$n(e,p),M=m.ends[y?.end],w=pt[Nn(e,p)].name,L=Kn(e,p),T=["\u53BB"+w+"\u3000\u2197",()=>h(p)],I=w+"\u3000\xB7\u3000"+m.voice+`

`+m.intro;if(M){L&&a.focus===p&&(a.focus=null);let P=y.paid===Math.floor(e.minutes/1440),E=ru(e,p),_=[];L||_.push(T),E&&L&&_.push([P?"\u4ECA\u5929\u5DF2\u7ED3\u8D26":"\u6536\u644A\u7ED3\u8D26\u3000\uFF0B"+E+" \u5143",()=>{Rd(e,p),d(p)}]),L&&(p==="song"||p==="train"&&y.end===2)&&_.push(["\u70B9\u64AD\u3000\xB7\u3000\u6700\u540E\u4E00\u76D8\u78C1\u5E26",()=>{Di(a.tune,!0),d(p)}]),p==="song"&&_.push(["\u6362\u4E00\u6BB5\u81EA\u5DF1\u7684\u65CB\u5F8B",()=>g(m,!0)]);let R=c(M[1],m.name+"\u3000 /\u3000"+M[0]+`

`+M[2]+`

`+M[3],[..._,l]);E&&L&&P&&(R[0].disabled=!0);return}if(!L)return c(m.name,y?m.paths[y.path][0]+`

`+m.pitch+`
\u7EBF\u7D22\u5728`+w+"\uFF0C\u968F\u65F6\u53EF\u4EE5\u56DE\u6765\u7EE7\u7EED\u3002":m.pitch+`

`+w+"\u95E8\u53E3\u3000\xB7\u3000"+m.voice,[T,l]);if(!y)return c(m.name,I+`

`+v1[e.role][m.id],[...m.paths.map(([P],E)=>[P,()=>{Td(e,p,E)&&h(p)}]),l]);let C=m.paths[y.path][2];if(!y.solved)return c(w,C,[[{tape:"\u63A5\u4E0A\u65AD\u6389\u7684\u66F2\u5B50",grid:"\u8BD5\u63A5\u65E7\u706F\u677F",dial:"\u8BD5\u5F00\u56DB\u4F4D\u5BC6\u7801\u9501"}[m.task],()=>g(m)],l]);let b=m.extra&&!yc(e,m)&&wn(e,m.extra[0])==null?`

\u8FD8\u6709\u4E00\u79CD\u53EF\u80FD\uFF0C\u9700\u8981\u300C`+m.extra[2]+"\u300D\u3002\u53EF\u4EE5\u5148\u7559\u7740\u3002":"",S={tape:"\u8F6C\u8F74\u6C99\u6C99\u5730\u8F6C\u4E86\u8D77\u6765\u3002\u73B0\u5728\uFF0C\u8C01\u6765\u542C\u8FD9\u9996\u6B4C\uFF1F",grid:"\u706F\u4E1D\u4EAE\u4E86\uFF0C\u4E94\u4E2A\u540D\u5B57\u5728\u96EA\u4E0A\u6295\u51FA\u7EC6\u957F\u7684\u5F71\u5B50\u3002",dial:"\u7BB1\u5B50\u91CC\u662F\u4E00\u53E0\u5BC4\u4E0D\u51FA\u53BB\u7684\u8F66\u7968\u3002\u6700\u4E0A\u5934\u7684\u4E00\u5F20\uFF0C\u65E5\u671F\u662F\u4ECA\u5929\u3002"}[m.task]||C;c(m.name,S+b+`

\u9009\u5B9A\u540E\u5C06\u5199\u8FDB\u8FD9\u4F4D\u89D2\u8272\u7684\u7ED3\u5C40\u3002`,[...m.ends.filter((P,E)=>E!==2||yc(e,m)).map((P,E)=>[P[0]+"\u3000\u2197",()=>{c(P[1],P[3]+`
\u6536\u5165 \uFF0B`+P[4]+" \u5143\u3000\u4EBA\u7F18 \uFF0B"+P[5],[["\u5C31\u8FD9\u4E48\u529E",()=>{if(!Cd(e,p,E))return f();Di([0,2,3,4]),c(P[1],P[2]+`

`+P[3],[...Qe(e).length>=3?[["\u53BB\u6587\u5316\u5BAB\u8FD4\u573A",()=>h("show")]]:[],["\u770B\u770B\u8857\u4E0A\u7684\u53D8\u5316",()=>h(p)],l])}],["\u518D\u60F3\u60F3",()=>d(p)],l])}]),l])}function x(){if(Qe(e).length<3)return f();if(!Kn(e,"show"))return c("\u591C\u73ED\u8FD4\u573A",`\u8001\u5468\u628A\u4E09\u89D2\u67B6\u6446\u5728\u6587\u5316\u5BAB\u95E8\u53E3\u3002\u4E09\u4EF6\u7EAA\u5FF5\u7269\uFF0C\u5C31\u662F\u4E00\u5F20\u5165\u573A\u5238\u3002

`+Qe(e).map(m=>m.ends[wn(e,m.id)][1]).join("\u3000\xB7\u3000"),[["\u53BB\u5DE5\u4EBA\u6587\u5316\u5BAB\u3000\u2197",()=>h("show")],l]);function p(m){Id(e,m)&&oa(e,s,t,f)}c(Mc(e)[0],`\u8001\u5468\u95EE\uFF0C\u4ECA\u665A\u4F60\u60F3\u7559\u4E0B\u4E00\u6BB5\u58F0\u97F3\uFF0C\u8FD8\u662F\u4E00\u5F20\u7167\u7247\uFF1F

`+(Qe(e).length===5?"\u6240\u6709\u4EBA\u90FD\u5230\u4E86\u3002":"\u968F\u65F6\u53EF\u4EE5\u5E26\u66F4\u591A\u7EAA\u5FF5\u7269\u56DE\u6765\u3002"),[["\u5F00\u4E00\u573A\u96EA\u5730\u97F3\u4E50\u4F1A",()=>p(0)],["\u62CD\u4E00\u5F20\u8857\u574A\u5927\u5408\u5F71",()=>p(1)],...a.show!=null?[["\u770B\u660E\u4FE1\u7247",()=>oa(e,s,t,f)]]:[],l])}function g(p,m=!1){let y=p.task,M={tape:"\u53CC\u5361\u5F55\u97F3\u673A",grid:"\u65E7\u5382\u706F\u677F",dial:"\u5BC4\u5B58\u7BB1 \xB7 \u5148\u65F6\u540E\u5206"},w={tape:m?"\u9009\u516B\u4E2A\u97F3\uFF0C\u5F55\u6210\u81EA\u5DF1\u7684\u78C1\u5E26\u3002":"\u7167\u7740 1 3 5 3 \u5F39\u524D\u56DB\u62CD\uFF0C\u540E\u56DB\u62CD\u4F60\u6765\u5199\u3002",grid:"\u6309\u4E0B\u5F00\u5173\u4F1A\u53CD\u8F6C\u81EA\u5DF1\u548C\u76F8\u90BB\u7684\u706F\u3002\u628A\u4E94\u76CF\u5168\u70B9\u4EAE\u3002",dial:p.paths[$n(e,p.id).path][2]};c(M[y],w[y],[[m?"\u56DE\u5230\u78C1\u5E26\u76D2":"\u56DE\u5230\u6545\u4E8B",()=>m?f():d(p.id)]]);let L=document.createElement("fieldset");L.className="machine "+y,s.querySelector("p").after(L);let T=(b,S)=>{let P=document.createElement("button");return P.textContent=b,P.onclick=S,L.append(P),P},I=document.createElement("strong");I.setAttribute("aria-live","polite"),L.append(I);function C(b){if(m)a.tune=[...b];else if(!Ad(e,p.id,b))return;r(),s.close(),m?f():d(p.id)}if(y==="grid"){let S=function(){P.forEach((_,R)=>_.setAttribute("aria-pressed",!!(b&1<<R))),I.textContent=P.map((_,R)=>b&1<<R?"\u25CF":"\u25CB").join("   "),E.disabled=b!==31},b=su,P=Rc.map((_,R)=>T(R+1,()=>{b=Ed(b,R),Di([R]),S()})),E=T("\u5408\u95F8\u9001\u7535",()=>C(b));T("\u590D\u4F4D",()=>{b=su,S()}),S()}else if(y==="dial"){let b="",S=()=>I.textContent=b.padEnd(4,"\u2013").split("").join(" ");for(let P=1;P<=10;P++)T(P%10,()=>{Di([P%5]),b.length===4&&(b=""),b+=P%10,S(),b==="0007"?C(b):b.length===4&&(I.textContent=b+" \xB7 \u518D\u8BD5\u4E00\u6B21")});T("\u6E05\u7A7A",()=>{b="",S()}),S()}else{let b=[],S=()=>{I.textContent=Array.from({length:8},(E,_)=>Rc[b[_]]||"\xB7").join(" "),P.disabled=b.length!==8};Rc.forEach((E,_)=>T(E,()=>{if(!(b.length>=8)){if(!m&&b.length<4&&_!==Ko[b.length]){I.textContent="\u8FD9\u4E00\u62CD\u5E94\u5F53\u5F39 "+Rc[Ko[b.length]];return}Di([_]),b.push(_),S()}}));let P=T("\u5F55\u4E0B\u8FD9\u516B\u62CD",()=>{Di(b),C(b)});T("\u9000\u4E00\u62CD",()=>{b.pop(),S()}),T("\u8BD5\u542C",()=>Di(b.length?b:m?a.tune:Ko)),S()}}return{open:f,visit:d,go:h}}var Qi,aa,up=!1;function fp(){if(window.AudioContext){if(!Qi){Qi=new AudioContext;let e=Qi.createOscillator(),t=Qi.createOscillator(),n=Qi.createGain();aa=Qi.createGain(),aa.gain.value=0,e.type="triangle",e.frequency.value=698,t.type="sine",t.frequency.value=1.24,n.gain.value=186,t.connect(n).connect(e.frequency),e.connect(aa).connect(Qi.destination),e.start(),t.start()}Qi.resume().catch(()=>{}),Ic(!0)}}function Ic(e){!aa||up===e||(up=e,aa.gain.setTargetAtTime(e?.035:0,Qi.currentTime,.047))}var y1=["\u2460","\u2461","\u2462","\u7532","\u4E59","\u8F66"],M1={tape:'<rect x="8" y="8" width="94" height="56" rx="4"/><rect x="14" y="15" width="82" height="33" rx="2"/><circle cx="33" cy="31" r="12"/><circle cx="76" cy="31" r="12"/><path d="M33 22v18M24 31h18M76 22v18M67 31h18M19 56h71"/>',key:'<circle cx="28" cy="31" r="19"/><circle cx="24" cy="31" r="6"/><path d="M47 26h51v20h-9v-7h-7v9h-8V36H47M58 30h33"/>',wire:'<ellipse cx="46" cy="35" rx="34" ry="22"/><ellipse cx="46" cy="35" rx="28" ry="17"/><ellipse cx="46" cy="35" rx="22" ry="12"/><path d="M46 57h43l13-15M46 23l35-9h18"/>',case:'<rect x="9" y="20" width="91" height="42" rx="4"/><path d="M41 20V10h28v10M9 37h91M24 21v40M85 21v40"/><rect x="48" y="33" width="13" height="12"/>',watch:'<circle cx="55" cy="35" r="29"/><circle cx="55" cy="35" r="24"/><path d="M55 17v18l16 7M55 11v4M31 35h6M75 35h4M55 55v4"/>',paper:'<path d="M18 6h59l14 14v43H18zM77 6v14h14M28 19h35M28 28h51M28 37h32M28 46h30M28 54h20"/><circle cx="74" cy="47" r="11"/><path d="M66 46h16M73 39v16"/>',person:'<circle cx="55" cy="30" r="17"/><path d="M36 22q2-23 19-20q18-1 20 20zM21 66q4-20 24-20l10 11 10-11q19 0 24 20M48 29v2M62 29v2M50 38h10"/>'};function dp(e,{popup:t,stop:n,navigate:i,seat:s,go:r,dialog:o}){let a=e.duty,c=Te(e),l=(y,M,w,L)=>{t(y,M,w),o.classList.add("dossier"),L&&o.querySelector("p").insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 110 70">'+M1[L]+"</svg>")},u=["\u8FD4\u56DE\u6848\u5377",d],h=y=>y1[y]+"\u3000"+du(e,y);function f(){l("\u677E\u5317\u5206\u5C40 \xB7 \u503C\u73ED\u7C3F","\u6362\u6848\u65F6\u4FDD\u7559\u5404\u6848\u7684\u8C03\u67E5\u8FDB\u5EA6\u3002\u5DF2\u7ED3\u6848\u7684\u5377\u5B97\u53EF\u968F\u65F6\u56DE\u770B\u3002",qr.map((y,M)=>[(M===a.id?"\u5F53\u524D":e.records[M]?.closed?"\u5DF2\u7ED3":e.records[M]?"\u5728\u67E5":y.car?"\u8FFD\u8F66":"\u52D8\u67E5")+"\u30000"+(M+1)+"\u3000"+y.title,()=>{Tc(e,M),r()}]))}function d(){n();let y=[];if(a.closed)return l("\u7ED3\u6848 \xB7 "+c.title,c.truth+`

\u5956\u52B1 `+a.reward+" \u5143\uFF0C\u4EBA\u7F18 +5\u3002\u8865\u67E5 "+a.errors+" \u6B21\u3002",[["\u67E5\u770B\u5176\u4ED6\u6848\u4EF6",f],["\u7FFB\u9605\u8BC1\u636E",p]]);let M=Oe(e)||a.phase==="act",w=na(e)||"\u8BC1\u636E\u9F50\u5168\uFF0C\u53EF\u4EE5\u63D0\u4EA4\u63A8\u65AD\u3002";!e.heat&&!e.inside?a.phase==="call"?y.push([c.car&&!e.drive?"\u9A7E\u9A76\u8B66\u8F66\u51FA\u8B66":"\u524D\u5F80\u73B0\u573A \xB7 "+Me(e).name,()=>{if(a.pinned=!0,c.car&&!e.drive&&!s())return i({...e.car,name:"\u8B66\u8F66",frontX:e.car.x});i({...Me(e),dispatch:!0})}]):(a.phase==="lost"&&(w="\u8F66\u8F86\u8DDF\u4E22\u4E86\u3002\u8FFD\u95EE\u4E00\u4F4D\u73B0\u573A\u8BC1\u4EBA\u540E\uFF0C\u53EF\u6839\u636E\u8F66\u724C\u91CD\u65B0\u5E03\u63A7\u3002",a.asked.length&&y.push([e.drive?"\u6309\u8F66\u724C\u91CD\u65B0\u5E03\u63A7":en(e,e.car)<=4?"\u4E0A\u8B66\u8F66\u91CD\u65B0\u5E03\u63A7":"\u627E\u5230\u8B66\u8F66\u518D\u5E03\u63A7",()=>{if(!e.drive&&!s())return i({...e.car,name:"\u8B66\u8F66",frontX:e.car.x});Vd(e)&&i({...Me(e),dispatch:!0})}])),Oe(e)&&(w="\u9A7E\u9A76\u8B66\u8F66\u9760\u8FD1\u76EE\u6807\u3002\u70B9\u300C\u9E23\u7B1B\u300D\u5E76\u4FDD\u6301\u5728 13 \u7C73\u5185 1.8 \u79D2\u3002\u53EF\u624B\u52A8\u9A7E\u9A76\u6216\u70B9\u300C\u8DDF\u8F66\u300D\u8F85\u52A9\u8FFD\u8E2A\u3002"),Oe(e)&&y.push(["\u4E2D\u6B62\u8FFD\u8F66\uFF0C\u56DE\u73B0\u573A\u67E5\u7EBF\u7D22",()=>{wc(e),i({...Me(e),field:!0})}]),!M&&e.drive&&en(e,Me(e))<8.5&&y.push(["\u505C\u8F66\u4E0B\u8F66\u52D8\u67E5",()=>{s()&&d()}]),!M&&!cn(e)&&y.push(["\u8FD4\u56DE\u6848\u53D1\u5730 \xB7 "+Me(e).name,()=>i({...Me(e),field:!0})]),!M&&cn(e)&&y.push(["\u52D8\u67E5\u4E0E\u95EE\u8BE2",x]),!M&&a.phase!=="lost"&&!na(e)&&y.push(["\u63D0\u4EA4\u63A8\u65AD",()=>m()])):w=e.heat?"\u5148\u5904\u7406\u81EA\u5DF1\u7684\u8B66\u60C5\u3002":"\u51FA\u95E8\u540E\u53EF\u7EE7\u7EED\u8C03\u67E5\u3002",a.seen.length&&y.push(["\u7FFB\u9605\u8BC1\u636E \xB7 "+a.seen.length,p]),!M&&!e.heat&&y.push(["\u5207\u6362\u6848\u4EF6 \xB7 \u503C\u73ED\u7C3F",f]),l("\u5377\u5B97 0"+(a.id+1)+"\u3000"+c.title,Me(e).name+(c.car?"\u3000"+c.car:"")+`
`+c.brief+`

`+w,y)}function x(){if(!cn(e))return d();let y=hi(e).map((M,w)=>[((w<3?a.seen.includes(w):a.asked.includes(w))?"\u2713 ":"\u3000")+h(w)+" \xB7 "+(w<3?"\u68C0\u9A8C":"\u8BE2\u95EE"),()=>{en(M,e)>3.25?i(M):g(w)}]);l("\u73B0\u573A \xB7 "+Me(e).name,"\u53EF\u81EA\u7531\u9009\u62E9\u8C03\u67E5\u987A\u5E8F\u3002\u8D70\u8FD1\u8BC1\u4EBA\uFF0C\u8FFD\u95EE\u540E\u8BD5\u7740\u7528\u7269\u8BC1\u6838\u5BF9\u8BF4\u6CD5\u3002",[...y,u])}function g(y){if(!cn(e)||en(e,hi(e)[y])>3.25)return d();if(y<3){let[L,T,I]=c.items[y],C=a.seen.includes(y)?[]:[[I,()=>{ea(e,y,"collect"),g(y)}]];return l(h(y),Yr(e,y)||"\u73B0\u573A\u63D0\u53D6 \xB7 "+T+`
\u5C1A\u672A\u68C0\u9A8C\u3002`,[...C,["\u7EE7\u7EED\u52D8\u67E5",x],u],L)}let M=c.people[y-3];ea(e,y,"collect");let w=[];a.asked.includes(y)?a.revised||w.push(["\u51FA\u793A\u7269\u8BC1",()=>{let L=a.seen.filter(T=>T<3);l("\u6838\u5BF9\u53E3\u4F9B",L.length?Yr(e,y):"\u5148\u68C0\u9A8C\u4E00\u4EF6\u73B0\u573A\u7269\u8BC1\u3002",[...L.map(T=>[h(T),()=>l(M[0]+" \xB7 \u56DE\u5E94",ea(e,y,"show",T),[["\u7EE7\u7EED\u95EE\u8BE2",()=>g(y)],["\u7EE7\u7EED\u52D8\u67E5",x],u],"person")]),["\u7EE7\u7EED\u52D8\u67E5",x],u])}]):w.push(["\u8FFD\u95EE \xB7 "+M[2],()=>{ea(e,y,"ask"),g(y)}]),l(h(y),Yr(e,y),[...w,["\u7EE7\u7EED\u52D8\u67E5",x],u],"person")}function p(){l("\u8BC1\u7269\u4E0E\u7B14\u5F55",a.seen.slice().sort().map(y=>h(y)+`
`+Yr(e,y)).join(`

`),[...!a.closed&&!na(e)?[["\u63D0\u4EA4\u63A8\u65AD",()=>m()]]:[],u])}function m(y,M){if(y==null)return l("\u8C01\u8BE5\u4E3A\u8FD9\u4EF6\u4E8B\u8D1F\u8D23\uFF1F","\u9009\u5B9A\u63A8\u65AD\u540E\uFF0C\u9700\u6307\u51FA\u4E24\u4EFD\u80FD\u76F8\u4E92\u5370\u8BC1\u7684\u6750\u6599\u3002",[...c.suspects.map((w,L)=>[w,()=>m(L)]),["\u590D\u6838\u6750\u6599",p],u]);l(M==null?"\u9009\u62E9\u7B2C\u4E00\u4EFD\u8BC1\u636E":"\u9009\u62E9\u7B2C\u4E8C\u4EFD\u8BC1\u636E",c.suspects[y]+`
`+c.question+(M!=null?`
\u5DF2\u9009\u3000`+h(M):""),[...a.seen.filter(w=>w!==M).sort().map(w=>[h(w),()=>{if(M==null)return m(y,w);if(Bd(e,y,M,w))return d();l("\u9000\u56DE\u8865\u67E5",`\u73B0\u6709\u63A8\u65AD\u548C\u6240\u9009\u6750\u6599\u4E0D\u80FD\u5F62\u6210\u5B8C\u6574\u7684\u8BC1\u636E\u94FE\u3002

`+c.hint,[["\u91CD\u8BFB\u8BC1\u636E",p],u])}]),u])}return{board:d,visit:g,survey:x}}var b1={\u5267\u573A:["\u5E55\u5E03","\u5EA7\u6905","\u5EA7\u6905","\u653E\u6620\u673A"],\u5F71\u5385:["\u5E55\u5E03","\u5EA7\u6905","\u4E66\u67B6","\u653E\u6620\u673A"],\u5546\u5E97:["\u8D27\u67B6","\u8D27\u67B6","\u67DC\u53F0","\u6C7D\u6C34"],\u5B66\u6821:["\u9ED1\u677F","\u4E66\u67B6","\u8BFE\u684C","\u4E66\u5806"],\u4E66\u5E97:["\u4E66\u67B6","\u4E66\u67B6","\u67DC\u53F0","\u4E66\u5806"],\u8F66\u95F4:["\u5DE5\u5177\u5899","\u6CB9\u6876","\u8F6E\u80CE","\u673A\u5E8A"],\u503C\u73ED\u5BA4:["\u6863\u6848\u67DC","\u957F\u6905","\u4E66\u67B6","\u53F0\u706F"],\u5019\u8F66\u5BA4:["\u65F6\u523B\u8868","\u957F\u6905","\u957F\u6905","\u65F6\u949F"],\u8BCA\u5BA4:["\u836F\u67DC","\u75C5\u5E8A","\u957F\u6905","\u836F\u7BB1"],\u996D\u9986:["\u83DC\u724C","\u9910\u684C","\u9910\u684C","\u7076\u53F0"],\u7535\u8BDD\u5C40:["\u6863\u6848\u67DC","\u67DC\u53F0","\u957F\u6905","\u7535\u8BDD"],\u6C11\u5C45:["\u7A97\u6237","\u6C99\u53D1","\u5E8A\u94FA","\u6536\u97F3\u673A"],\u6D74\u6C60:["\u7A97\u6237","\u6D74\u6C60","\u957F\u6905","\u6C34\u7BA1"]},Ui=kt.map(e=>{let[t,n,i,s]=b1[e.kind],r=e.key%2?1:-1,o={x:r*1.06,z:-2.29,r:.43},a=(l,u,h,f,d)=>({kind:l,x:u,z:h,w:f,l:d,angle:0}),c=[a(t,0,-3.55,2.85,.45),a(n,-2.84,.78,1.39,1.06),a(i,2.84,.78,1.39,1.06),a(s,-r*2.94,-1.94,1.19,.652),a("\u6696\u7089",r*4.19,-2.983,.54,.561)];return{host:o,objects:c,focus:c[3]}});function pp(e){let t=Yn(e);return!t||e.heat||!gn(e,t).open?!1:(e.inside={key:t.key,x:0,z:2.975,angle:Math.PI,walk:0,clock:0},e.visited.includes(t.key)||e.visited.push(t.key),!0)}function mp(e){e.inside&&(e.angle=kt[e.inside.key].face===1?0:Math.PI,e.inside=null)}function xp(e,t,n,i){let s=e.inside,r=Ui[s.key];s.clock+=i;let o=Math.hypot(t,n);if(s.moving=!1,!(o<.01)){s.angle=Math.atan2(t,n);for(let a=i;a>0;a-=.035){let c=3.92*Math.min(.035,a)/o;for(let[l,u]of[["x",t],["z",n]]){if(!u)continue;let h=tn(s);h[l]+=u*c,!(Math.abs(h.x)>4.54||Math.abs(h.z)>3.54||(!Ae(e)||s.guest!=null)&&Fe(h,r.host)||r.objects.some(f=>Fe(h,f)))&&(s.walk+=Math.abs(u*c),s.moving=!0,s[l]=h[l])}}}}function to(e,t,n=2.62){return Math.hypot(e.x-t.x,e.z-t.z)<n}function gp(e){let t=e.inside;if(!(!t||!to(t,Ui[t.key].focus)))return e.memories.includes(t.key)||(e.memories.push(t.key),e.rep++),t.active=!t.active,kt[t.key].line}function _p(e,t){let n=t.inside,i=Ae(t),s=i&&n.guest!=null?se({id:n.guest}):kt[n.key].host,r=kt[n.key],o=Ui[n.key],a=Math.min((innerWidth-25)/10,(innerHeight-165)/8);e.save(),e.translate(innerWidth/2,innerHeight*.507),e.fillStyle="#c0996d",e.fillRect(-5*a,-4*a,a*10,a*8),e.fillStyle=i?["#853b24","#185858","#224979"][t.block.decor[r.id]||0]:"#853b24",e.fillRect(-1.2*a,-2.9*a,a*2.4,a*6.7),e.font="bold "+Math.min(16,a*.42)+"px sans-serif",e.textAlign="center";for(let c of o.objects)e.fillStyle=c===o.focus?"#852d28":"#453638",e.fillRect((c.x-c.w)*a,(c.z-c.l)*a,c.w*2*a,c.l*2*a),e.fillStyle=c===o.focus?"#ffe488":"#ffeec4",e.fillText(c.kind,c.x*a,(c.z+.149)*a,c.w*1.9*a);for(let c of i&&n.guest==null?[n]:[o.host,n]){e.fillStyle=c===n?"#fff":"#ffc047",e.strokeStyle="#362931",e.lineWidth=2,e.beginPath(),e.arc(c.x*a,c.z*a,a*.397,0,Math.PI*2),e.fill(),e.stroke();let l=c.x*a,u=(c.z-.639)*a;e.strokeText(c===n?"\u4F60":s,l,u),e.fillText(c===n?"\u4F60":s,l,u)}e.restore()}var Zp=0,pf=1,Jp=2;var $a=1,$p=2,Bi=3,os=0,on=1,Vi=2,us=0,as=1,Ka=2,mf=3,xf=4,Kp=5,Ds=100,jp=101,Qp=102,t0=103,e0=104,n0=200,i0=201,s0=202,r0=203,nl=204,il=205,o0=206,a0=207,c0=208,l0=209,h0=210,u0=211,f0=212,d0=213,p0=214,Ll=0,Dl=1,Ul=2,cr=3,Nl=4,Fl=5,Ol=6,kl=7,ja=0,m0=1,x0=2,fs=0,g0=1,_0=2,v0=3,y0=4,M0=5,b0=6,S0=7;var gf=300,gr=301,_r=302,zl=303,Bl=304,Qa=306,cs=1e3,Ls=1001,sl=1002,An=1003,w0=1004;var tc=1005;var vi=1006,Vl=1007;var zs=1008;var bi=1009,_f=1010,vf=1011,Ro=1012,Hl=1013,Bs=1014,Si=1015,Io=1016,Gl=1017,Wl=1018,Po=1020,yf=35902,Mf=35899,bf=1021,Sf=1022,ni=1023,go=1026,Lo=1027,Xl=1028,ql=1029,wf=1030,Yl=1031;var Zl=1033,ec=33776,nc=33777,ic=33778,sc=33779,Jl=35840,$l=35841,Kl=35842,jl=35843,Ql=36196,th=37492,eh=37496,nh=37808,ih=37809,sh=37810,rh=37811,oh=37812,ah=37813,ch=37814,lh=37815,hh=37816,uh=37817,fh=37818,dh=37819,ph=37820,mh=37821,xh=36492,gh=36494,_h=36495,vh=36283,yh=36284,Mh=36285,bh=36286;var ya=2300,rl=2301,el=2302,tf=2400,ef=2401,nf=2402;var T0=3200,E0=3201;var Sh=0,A0=1,ds="",Ze="srgb",lr="srgb-linear",Ma="linear",ge="srgb";var rr=7680;var sf=519,C0=512,R0=513,I0=514,Tf=515,P0=516,L0=517,D0=518,U0=519,rf=35044;var Ef="300 es",_i=2e3,ba=2001;var ls=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vp=1234567,xa=Math.PI/180,_o=180/Math.PI;function vr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[e&255]+ln[e>>8&255]+ln[e>>16&255]+ln[e>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[n&63|128]+ln[n>>8&255]+"-"+ln[n>>16&255]+ln[n>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function ee(e,t,n){return Math.max(t,Math.min(n,e))}function Af(e,t){return(e%t+t)%t}function S1(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function w1(e,t,n){return e!==t?(n-e)/(t-e):0}function ga(e,t,n){return(1-n)*e+n*t}function T1(e,t,n,i){return ga(e,t,1-Math.exp(-n*i))}function E1(e,t=1){return t-Math.abs(Af(e,t*2)-t)}function A1(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function C1(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function R1(e,t){return e+Math.floor(Math.random()*(t-e+1))}function I1(e,t){return e+Math.random()*(t-e)}function P1(e){return e*(.5-Math.random())}function L1(e){e!==void 0&&(vp=e);let t=vp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function D1(e){return e*xa}function U1(e){return e*_o}function N1(e){return(e&e-1)===0&&e!==0}function F1(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function O1(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function k1(e,t,n,i,s){let r=Math.cos,o=Math.sin,a=r(n/2),c=o(n/2),l=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),x=o((i-t)/2);switch(s){case"XYX":e.set(a*u,c*h,c*f,a*l);break;case"YZY":e.set(c*f,a*u,c*h,a*l);break;case"ZXZ":e.set(c*h,c*f,a*u,a*l);break;case"XZX":e.set(a*u,c*x,c*d,a*l);break;case"YXY":e.set(c*d,a*u,c*x,a*l);break;case"ZYZ":e.set(c*x,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mo(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function vn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Do={DEG2RAD:xa,RAD2DEG:_o,generateUUID:vr,clamp:ee,euclideanModulo:Af,mapLinear:S1,inverseLerp:w1,lerp:ga,damp:T1,pingpong:E1,smoothstep:A1,smootherstep:C1,randInt:R1,randFloat:I1,randFloatSpread:P1,seededRandom:L1,degToRad:D1,radToDeg:U1,isPowerOfTwo:N1,ceilPowerOfTwo:F1,floorPowerOfTwo:O1,setQuaternionFromProperEuler:k1,normalize:vn,denormalize:mo},vt=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ee(this.x,t.x,n.x),this.y=ee(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ee(this.x,t,n),this.y=ee(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yi=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,o,a){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[n+0]=c,t[n+1]=l,t[n+2]=u,t[n+3]=h;return}if(a===1){t[n+0]=f,t[n+1]=d,t[n+2]=x,t[n+3]=g;return}if(h!==g||c!==f||l!==d||u!==x){let p=1-a,m=c*f+l*d+u*x+h*g,y=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let L=Math.sqrt(M),T=Math.atan2(L,m*y);p=Math.sin(p*T)/L,a=Math.sin(a*T)/L}let w=a*y;if(c=c*p+f*w,l=l*p+d*w,u=u*p+x*w,h=h*p+g*w,p===1-a){let L=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=L,l*=L,u*=L,h*=L}}t[n]=c,t[n+1]=l,t[n+2]=u,t[n+3]=h}static multiplyQuaternionsFlat(t,n,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[n]=a*x+u*h+c*d-l*f,t[n+1]=c*x+u*f+l*h-a*d,t[n+2]=l*x+u*d+a*f-c*h,t[n+3]=u*x-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(s/2),h=a(r/2),f=c(i/2),d=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h+f*d*x;break;case"YZX":this._x=f*u*h+l*d*x,this._y=l*d*h+f*u*x,this._z=l*u*x-f*d*h,this._w=l*u*h-f*d*x;break;case"XZY":this._x=f*u*h-l*d*x,this._y=l*d*h-f*u*x,this._z=l*u*x+f*d*h,this._w=l*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],o=n[1],a=n[5],c=n[9],l=n[2],u=n[6],h=n[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,o=t._w,a=n._x,c=n._y,l=n._z,u=n._w;return this._x=i*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-i*l,this._z=r*u+o*l+i*c-s*a,this._w=o*u-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-n;return this._w=d*o+n*this._w,this._x=d*i+n*this._x,this._y=d*s+n*this._y,this._z=d*r+n*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-n)*u)/l,f=Math.sin(n*u)/l;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(yp.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(yp.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),u=2*(a*n-r*s),h=2*(r*i-o*n);return this.x=n+c*l+o*h-a*u,this.y=i+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ee(this.x,t.x,n.x),this.y=ee(this.y,t.y,n.y),this.z=ee(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ee(this.x,t,n),this.y=ee(this.y,t,n),this.z=ee(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,o=n.x,a=n.y,c=n.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Cu.copy(this).projectOnVector(t),this.sub(Cu)}reflect(t){return this.sub(Cu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cu=new z,yp=new yi,Kt=class e{constructor(t,n,i,s,r,o,a,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l)}set(t,n,i,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=n,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],d=i[5],x=i[8],g=s[0],p=s[3],m=s[6],y=s[1],M=s[4],w=s[7],L=s[2],T=s[5],I=s[8];return r[0]=o*g+a*y+c*L,r[3]=o*p+a*M+c*T,r[6]=o*m+a*w+c*I,r[1]=l*g+u*y+h*L,r[4]=l*p+u*M+h*T,r[7]=l*m+u*w+h*I,r[2]=f*g+d*y+x*L,r[5]=f*p+d*M+x*T,r[8]=f*m+d*w+x*I,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return n*o*u-n*a*l-i*r*u+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,x=n*h+i*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=h*g,t[1]=(s*l-u*i)*g,t[2]=(a*i-s*o)*g,t[3]=f*g,t[4]=(u*n-s*c)*g,t[5]=(s*r-a*n)*g,t[6]=d*g,t[7]=(i*c-l*n)*g,t[8]=(o*n-i*r)*g,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(Ru.makeScale(t,n)),this}rotate(t){return this.premultiply(Ru.makeRotation(-t)),this}translate(t,n){return this.premultiply(Ru.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ru=new Kt;function Cf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Sa(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function N0(){let e=Sa("canvas");return e.style.display="block",e}var Mp={};function vo(e){e in Mp||(Mp[e]=!0,console.warn(e))}function F0(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var bp=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z1(){let e={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=xo(s.r),s.g=xo(s.g),s.b=xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[lr]:{primaries:t,whitePoint:i,transfer:Ma,toXYZ:bp,fromXYZ:Sp,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:bp,fromXYZ:Sp,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),e}var ce=z1();function rs(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function xo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var eo,ol=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{eo===void 0&&(eo=Sa("canvas")),eo.width=t.width,eo.height=t.height;let s=eo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=eo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Sa("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(rs(n[i]/255)*255):n[i]=rs(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},B1=0,yo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=vr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Iu(s[o].image)):r.push(Iu(s[o]))}else r=Iu(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Iu(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ol.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var V1=0,Pu=new z,yn=class e extends ls{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Ls,s=Ls,r=vi,o=zs,a=ni,c=bi,l=e.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=vr(),this.name="",this.source=new yo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pu).x}get height(){return this.source.getSize(Pu).y}get depth(){return this.source.getSize(Pu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case cs:t.x=t.x-Math.floor(t.x);break;case Ls:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case cs:t.y=t.y-Math.floor(t.y);break;case Ls:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=gf;yn.DEFAULT_ANISOTROPY=1;var xe=class e{constructor(t=0,n=0,i=0,s=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*n+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*n+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*n+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],x=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(x+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let M=(l+1)/2,w=(d+1)/2,L=(m+1)/2,T=(u+f)/4,I=(h+g)/4,C=(x+p)/4;return M>w&&M>L?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=T/i,r=I/i):w>L?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=T/s,r=C/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=I/r,s=C/r),this.set(i,s,r,n),this}let y=Math.sqrt((p-x)*(p-x)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-x)/y,this.y=(h-g)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ee(this.x,t.x,n.x),this.y=ee(this.y,t.y,n.y),this.z=ee(this.z,t.z,n.z),this.w=ee(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ee(this.x,t,n),this.y=ee(this.y,t,n),this.z=ee(this.z,t,n),this.w=ee(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends ls{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new xe(0,0,t,n),this.scissorTest=!1,this.viewport=new xe(0,0,t,n);let s={width:t,height:n,depth:i.depth},r=new yn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let n={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new yo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fi=class extends al{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},wa=class extends yn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends yn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=An,this.minFilter=An,this.wrapR=Ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(t=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(mi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(mi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=mi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mi):mi.fromBufferAttribute(r,o),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pc.copy(i.boundingBox)),Pc.applyMatrix4(t.matrixWorld),this.union(Pc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ca),Lc.subVectors(this.max,ca),no.subVectors(t.a,ca),io.subVectors(t.b,ca),so.subVectors(t.c,ca),Ts.subVectors(io,no),Es.subVectors(so,io),er.subVectors(no,so);let n=[0,-Ts.z,Ts.y,0,-Es.z,Es.y,0,-er.z,er.y,Ts.z,0,-Ts.x,Es.z,0,-Es.x,er.z,0,-er.x,-Ts.y,Ts.x,0,-Es.y,Es.x,0,-er.y,er.x,0];return!Lu(n,no,io,so,Lc)||(n=[1,0,0,0,1,0,0,0,1],!Lu(n,no,io,so,Lc))?!1:(Dc.crossVectors(Ts,Es),n=[Dc.x,Dc.y,Dc.z],Lu(n,no,io,so,Lc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ts),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ts=[new z,new z,new z,new z,new z,new z,new z,new z],mi=new z,Pc=new Oi,no=new z,io=new z,so=new z,Ts=new z,Es=new z,er=new z,ca=new z,Lc=new z,Dc=new z,nr=new z;function Lu(e,t,n,i,s){for(let r=0,o=e.length-3;r<=o;r+=3){nr.fromArray(e,r);let a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),c=t.dot(nr),l=n.dot(nr),u=i.dot(nr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var H1=new Oi,la=new z,Du=new z,hs=class{constructor(t=new z,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):H1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;la.subVectors(t,this.center);let n=la.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(la,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Du.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(la.copy(t.center).add(Du)),this.expandByPoint(la.copy(t.center).sub(Du))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},es=new z,Uu=new z,Uc=new z,As=new z,Nu=new z,Nc=new z,Fu=new z,Ta=class{constructor(t=new z,n=new z(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,es)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=es.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(es.copy(this.origin).addScaledVector(this.direction,n),es.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Uu.copy(t).add(n).multiplyScalar(.5),Uc.copy(n).sub(t).normalize(),As.copy(this.origin).sub(Uu);let r=t.distanceTo(n)*.5,o=-this.direction.dot(Uc),a=As.dot(this.direction),c=-As.dot(Uc),l=As.lengthSq(),u=Math.abs(1-o*o),h,f,d,x;if(u>0)if(h=o*c-a,f=o*a-c,x=r*u,h>=0)if(f>=-x)if(f<=x){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=x?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Uu).addScaledVector(Uc,f),d}intersectSphere(t,n){es.subVectors(t.center,this.origin);let i=es.dot(this.direction),s=es.dot(es)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,n):this.at(a,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,es)!==null}intersectTriangle(t,n,i,s,r){Nu.subVectors(n,t),Nc.subVectors(i,t),Fu.crossVectors(Nu,Nc);let o=this.direction.dot(Fu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;As.subVectors(this.origin,t);let c=a*this.direction.dot(Nc.crossVectors(As,Nc));if(c<0)return null;let l=a*this.direction.dot(Nu.cross(As));if(l<0||c+l>o)return null;let u=-a*As.dot(Fu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_e=class e{constructor(t,n,i,s,r,o,a,c,l,u,h,f,d,x,g,p){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,o,a,c,l,u,h,f,d,x,g,p)}set(t,n,i,s,r,o,a,c,l,u,h,f,d,x,g,p){let m=this.elements;return m[0]=t,m[4]=n,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=x,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,s=1/ro.setFromMatrixColumn(t,0).length(),r=1/ro.setFromMatrixColumn(t,1).length(),o=1/ro.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,x=a*u,g=a*h;n[0]=c*u,n[4]=-c*h,n[8]=l,n[1]=d+x*l,n[5]=f-g*l,n[9]=-a*c,n[2]=g-f*l,n[6]=x+d*l,n[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,x=l*u,g=l*h;n[0]=f+g*a,n[4]=x*a-d,n[8]=o*l,n[1]=o*h,n[5]=o*u,n[9]=-a,n[2]=d*a-x,n[6]=g+f*a,n[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,x=l*u,g=l*h;n[0]=f-g*a,n[4]=-o*h,n[8]=x+d*a,n[1]=d+x*a,n[5]=o*u,n[9]=g-f*a,n[2]=-o*l,n[6]=a,n[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,x=a*u,g=a*h;n[0]=c*u,n[4]=x*l-d,n[8]=f*l+g,n[1]=c*h,n[5]=g*l+f,n[9]=d*l-x,n[2]=-l,n[6]=a*c,n[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,x=a*c,g=a*l;n[0]=c*u,n[4]=g-f*h,n[8]=x*h+d,n[1]=h,n[5]=o*u,n[9]=-a*u,n[2]=-l*u,n[6]=d*h+x,n[10]=f-g*h}else if(t.order==="XZY"){let f=o*c,d=o*l,x=a*c,g=a*l;n[0]=c*u,n[4]=-h,n[8]=l*u,n[1]=f*h+g,n[5]=o*u,n[9]=d*h-x,n[2]=x*h-d,n[6]=a*u,n[10]=g*h+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(G1,t,W1)}lookAt(t,n,i){let s=this.elements;return On.subVectors(t,n),On.lengthSq()===0&&(On.z=1),On.normalize(),Cs.crossVectors(i,On),Cs.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Cs.crossVectors(i,On)),Cs.normalize(),Fc.crossVectors(On,Cs),s[0]=Cs.x,s[4]=Fc.x,s[8]=On.x,s[1]=Cs.y,s[5]=Fc.y,s[9]=On.y,s[2]=Cs.z,s[6]=Fc.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],d=i[13],x=i[2],g=i[6],p=i[10],m=i[14],y=i[3],M=i[7],w=i[11],L=i[15],T=s[0],I=s[4],C=s[8],b=s[12],S=s[1],P=s[5],E=s[9],_=s[13],R=s[2],N=s[6],F=s[10],Y=s[14],G=s[3],it=s[7],Mt=s[11],It=s[15];return r[0]=o*T+a*S+c*R+l*G,r[4]=o*I+a*P+c*N+l*it,r[8]=o*C+a*E+c*F+l*Mt,r[12]=o*b+a*_+c*Y+l*It,r[1]=u*T+h*S+f*R+d*G,r[5]=u*I+h*P+f*N+d*it,r[9]=u*C+h*E+f*F+d*Mt,r[13]=u*b+h*_+f*Y+d*It,r[2]=x*T+g*S+p*R+m*G,r[6]=x*I+g*P+p*N+m*it,r[10]=x*C+g*E+p*F+m*Mt,r[14]=x*b+g*_+p*Y+m*It,r[3]=y*T+M*S+w*R+L*G,r[7]=y*I+M*P+w*N+L*it,r[11]=y*C+M*E+w*F+L*Mt,r[15]=y*b+M*_+w*Y+L*It,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],x=t[3],g=t[7],p=t[11],m=t[15];return x*(+r*c*h-s*l*h-r*a*f+i*l*f+s*a*d-i*c*d)+g*(+n*c*d-n*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+p*(+n*l*h-n*a*d-r*o*h+i*o*d+r*a*u-i*l*u)+m*(-s*a*u-n*c*h+n*a*f+s*o*h-i*o*f+i*c*u)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],x=t[12],g=t[13],p=t[14],m=t[15],y=h*p*l-g*f*l+g*c*d-a*p*d-h*c*m+a*f*m,M=x*f*l-u*p*l-x*c*d+o*p*d+u*c*m-o*f*m,w=u*g*l-x*h*l+x*a*d-o*g*d-u*a*m+o*h*m,L=x*h*c-u*g*c-x*a*f+o*g*f+u*a*p-o*h*p,T=n*y+i*M+s*w+r*L;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return t[0]=y*I,t[1]=(g*f*r-h*p*r-g*s*d+i*p*d+h*s*m-i*f*m)*I,t[2]=(a*p*r-g*c*r+g*s*l-i*p*l-a*s*m+i*c*m)*I,t[3]=(h*c*r-a*f*r-h*s*l+i*f*l+a*s*d-i*c*d)*I,t[4]=M*I,t[5]=(u*p*r-x*f*r+x*s*d-n*p*d-u*s*m+n*f*m)*I,t[6]=(x*c*r-o*p*r-x*s*l+n*p*l+o*s*m-n*c*m)*I,t[7]=(o*f*r-u*c*r+u*s*l-n*f*l-o*s*d+n*c*d)*I,t[8]=w*I,t[9]=(x*h*r-u*g*r-x*i*d+n*g*d+u*i*m-n*h*m)*I,t[10]=(o*g*r-x*a*r+x*i*l-n*g*l-o*i*m+n*a*m)*I,t[11]=(u*a*r-o*h*r-u*i*l+n*h*l+o*i*d-n*a*d)*I,t[12]=L*I,t[13]=(u*g*s-x*h*s+x*i*f-n*g*f-u*i*p+n*h*p)*I,t[14]=(x*a*s-o*g*s-x*i*c+n*g*c+o*i*p-n*a*p)*I,t[15]=(o*h*s-u*a*s+u*i*c-n*h*c-o*i*f+n*a*f)*I,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+i,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,o=n._y,a=n._z,c=n._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,x=r*h,g=o*u,p=o*h,m=a*h,y=c*l,M=c*u,w=c*h,L=i.x,T=i.y,I=i.z;return s[0]=(1-(g+m))*L,s[1]=(d+w)*L,s[2]=(x-M)*L,s[3]=0,s[4]=(d-w)*T,s[5]=(1-(f+m))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(x+M)*I,s[9]=(p-y)*I,s[10]=(1-(f+g))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements,r=ro.set(s[0],s[1],s[2]).length(),o=ro.set(s[4],s[5],s[6]).length(),a=ro.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xi.copy(this);let l=1/r,u=1/o,h=1/a;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=h,xi.elements[9]*=h,xi.elements[10]*=h,n.setFromRotationMatrix(xi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,n,i,s,r,o,a=_i,c=!1){let l=this.elements,u=2*r/(n-t),h=2*r/(i-s),f=(n+t)/(n-t),d=(i+s)/(i-s),x,g;if(c)x=r/(o-r),g=o*r/(o-r);else if(a===_i)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ba)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,s,r,o,a=_i,c=!1){let l=this.elements,u=2/(n-t),h=2/(i-s),f=-(n+t)/(n-t),d=-(i+s)/(i-s),x,g;if(c)x=1/(o-r),g=o/(o-r);else if(a===_i)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===ba)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},ro=new z,xi=new _e,G1=new z(0,0,0),W1=new z(1,1,1),Cs=new z,Fc=new z,On=new z,wp=new _e,Tp=new yi,Cn=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return wp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wp,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Tp.setFromEuler(this),this.setFromQuaternion(Tp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},X1=0,Ep=new z,oo=new yi,ns=new _e,Oc=new z,ha=new z,q1=new z,Y1=new yi,Ap=new z(1,0,0),Cp=new z(0,1,0),Rp=new z(0,0,1),Ip={type:"added"},Z1={type:"removed"},ao={type:"childadded",child:null},Ou={type:"childremoved",child:null},rn=class e extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new Cn,i=new yi,s=new z(1,1,1);function r(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new Kt}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return oo.setFromAxisAngle(t,n),this.quaternion.multiply(oo),this}rotateOnWorldAxis(t,n){return oo.setFromAxisAngle(t,n),this.quaternion.premultiply(oo),this}rotateX(t){return this.rotateOnAxis(Ap,t)}rotateY(t){return this.rotateOnAxis(Cp,t)}rotateZ(t){return this.rotateOnAxis(Rp,t)}translateOnAxis(t,n){return Ep.copy(t).applyQuaternion(this.quaternion),this.position.add(Ep.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Ap,t)}translateY(t){return this.translateOnAxis(Cp,t)}translateZ(t){return this.translateOnAxis(Rp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Oc.copy(t):Oc.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(ha,Oc,this.up):ns.lookAt(Oc,ha,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),oo.setFromRotationMatrix(ns),this.quaternion.premultiply(oo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ip),ao.child=t,this.dispatchEvent(ao),ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(Z1),Ou.child=t,this.dispatchEvent(Ou),Ou.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ip),ao.child=t,this.dispatchEvent(ao),ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,q1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,Y1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(n){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};rn.DEFAULT_UP=new z(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new z,is=new z,ku=new z,ss=new z,co=new z,lo=new z,Pp=new z,zu=new z,Bu=new z,Vu=new z,Hu=new xe,Gu=new xe,Wu=new xe,Ps=class e{constructor(t=new z,n=new z,i=new z){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),gi.subVectors(t,n),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){gi.subVectors(s,n),is.subVectors(i,n),ku.subVectors(t,n);let o=gi.dot(gi),a=gi.dot(is),c=gi.dot(ku),l=is.dot(is),u=is.dot(ku),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,x=(o*u-a*c)*f;return r.set(1-d-x,x,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,n,i,s,r,o,a,c){return this.getBarycoord(t,n,i,s,ss)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ss.x),c.addScaledVector(o,ss.y),c.addScaledVector(a,ss.z),c)}static getInterpolatedAttribute(t,n,i,s,r,o){return Hu.setScalar(0),Gu.setScalar(0),Wu.setScalar(0),Hu.fromBufferAttribute(t,n),Gu.fromBufferAttribute(t,i),Wu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Hu,r.x),o.addScaledVector(Gu,r.y),o.addScaledVector(Wu,r.z),o}static isFrontFacing(t,n,i,s){return gi.subVectors(i,n),is.subVectors(t,n),gi.cross(is).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),gi.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,o,a;co.subVectors(s,i),lo.subVectors(r,i),zu.subVectors(t,i);let c=co.dot(zu),l=lo.dot(zu);if(c<=0&&l<=0)return n.copy(i);Bu.subVectors(t,s);let u=co.dot(Bu),h=lo.dot(Bu);if(u>=0&&h<=u)return n.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),n.copy(i).addScaledVector(co,o);Vu.subVectors(t,r);let d=co.dot(Vu),x=lo.dot(Vu);if(x>=0&&d<=x)return n.copy(r);let g=d*l-c*x;if(g<=0&&l>=0&&x<=0)return a=l/(l-x),n.copy(i).addScaledVector(lo,a);let p=u*x-d*h;if(p<=0&&h-u>=0&&d-x>=0)return Pp.subVectors(r,s),a=(h-u)/(h-u+(d-x)),n.copy(s).addScaledVector(Pp,a);let m=1/(p+g+f);return o=g*m,a=f*m,n.copy(i).addScaledVector(co,o).addScaledVector(lo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},O0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},kc={h:0,s:0,l:0};function Xu(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Ht=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=ce.workingColorSpace){return this.r=t,this.g=n,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=ce.workingColorSpace){if(t=Af(t,1),n=ee(n,0,1),i=ee(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,o=2*i-r;this.r=Xu(o,r,t+1/3),this.g=Xu(o,r,t),this.b=Xu(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,n=Ze){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Ze){let i=O0[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=xo(t.r),this.g=xo(t.g),this.b=xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return ce.workingToColorSpace(hn.copy(this),t),Math.round(ee(hn.r*255,0,255))*65536+Math.round(ee(hn.g*255,0,255))*256+Math.round(ee(hn.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=ce.workingColorSpace){ce.workingToColorSpace(hn.copy(this),n);let i=hn.r,s=hn.g,r=hn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,n=ce.workingColorSpace){return ce.workingToColorSpace(hn.copy(this),n),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Ze){ce.workingToColorSpace(hn.copy(this),t);let n=hn.r,i=hn.g,s=hn.b;return t!==Ze?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Rs),this.setHSL(Rs.h+t,Rs.s+n,Rs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Rs),t.getHSL(kc);let i=ga(Rs.h,kc.h,n),s=ga(Rs.s,kc.s,n),r=ga(Rs.l,kc.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ht;Ht.NAMES=O0;var J1=0,ki=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=as,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=il,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(i.blending=this.blending),this.side!==os&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nl&&(i.blendSrc=this.blendSrc),this.blendDst!==il&&(i.blendDst=this.blendDst),this.blendEquation!==Ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(n){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},zi=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new z,zc=new vt,$1=0,un=class{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$1++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=rf,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)zc.fromBufferAttribute(this,n),zc.applyMatrix3(t),this.setXY(n,zc.x,zc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyMatrix3(t),this.setXYZ(n,He.x,He.y,He.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyMatrix4(t),this.setXYZ(n,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.applyNormalMatrix(t),this.setXYZ(n,He.x,He.y,He.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)He.fromBufferAttribute(this,n),He.transformDirection(t),this.setXYZ(n,He.x,He.y,He.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=mo(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=vn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=mo(n,this.array)),n}setX(t,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=mo(n,this.array)),n}setY(t,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=mo(n,this.array)),n}setZ(t,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=mo(n,this.array)),n}setW(t,n){return this.normalized&&(n=vn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=vn(n,this.array),i=vn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=vn(n,this.array),i=vn(i,this.array),s=vn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=vn(n,this.array),i=vn(i,this.array),s=vn(s,this.array),r=vn(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rf&&(t.usage=this.usage),t}};var Aa=class extends un{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Ca=class extends un{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Ce=class extends un{constructor(t,n,i){super(new Float32Array(t),n,i)}},K1=0,Qn=new _e,qu=new rn,ho=new z,kn=new Oi,ua=new Oi,Ye=new z,fn=class e extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cf(t)?Ca:Aa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,n,i){return Qn.makeTranslation(t,n,i),this.applyMatrix4(Qn),this}scale(t,n,i){return Qn.makeScale(t,n,i),this.applyMatrix4(Qn),this}lookAt(t){return qu.lookAt(t),qu.updateMatrix(),this.applyMatrix4(qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ho).negate(),this.translate(ho.x,ho.y,ho.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ce(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),n)for(let r=0,o=n.length;r<o;r++){let a=n[r];ua.setFromBufferAttribute(a),this.morphTargetsRelative?(Ye.addVectors(kn.min,ua.min),kn.expandByPoint(Ye),Ye.addVectors(kn.max,ua.max),kn.expandByPoint(Ye)):(kn.expandByPoint(ua.min),kn.expandByPoint(ua.max))}kn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ye));if(n)for(let r=0,o=n.length;r<o;r++){let a=n[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ye.fromBufferAttribute(a,l),c&&(ho.fromBufferAttribute(t,l),Ye.add(ho)),s=Math.max(s,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<i.count;C++)a[C]=new z,c[C]=new z;let l=new z,u=new z,h=new z,f=new vt,d=new vt,x=new vt,g=new z,p=new z;function m(C,b,S){l.fromBufferAttribute(i,C),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),x.fromBufferAttribute(r,S),u.sub(l),h.sub(l),d.sub(f),x.sub(f);let P=1/(d.x*x.y-x.x*d.y);isFinite(P)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(P),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(P),a[C].add(g),a[b].add(g),a[S].add(g),c[C].add(p),c[b].add(p),c[S].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,b=y.length;C<b;++C){let S=y[C],P=S.start,E=S.count;for(let _=P,R=P+E;_<R;_+=3)m(t.getX(_+0),t.getX(_+1),t.getX(_+2))}let M=new z,w=new z,L=new z,T=new z;function I(C){L.fromBufferAttribute(s,C),T.copy(L);let b=a[C];M.copy(b),M.sub(L.multiplyScalar(L.dot(b))).normalize(),w.crossVectors(T,b);let P=w.dot(c[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,P)}for(let C=0,b=y.length;C<b;++C){let S=y[C],P=S.start,E=S.count;for(let _=P,R=P+E;_<R;_+=3)I(t.getX(_+0)),I(t.getX(_+1)),I(t.getX(_+2))}}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,h=new z;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(n,x),r.fromBufferAttribute(n,g),o.fromBufferAttribute(n,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),a.add(u),c.add(u),l.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=n.count;f<d;f+=3)s.fromBufferAttribute(n,f+0),r.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Ye.fromBufferAttribute(t,n),Ye.normalize(),t.setXYZ(n,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,x=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*u;for(let m=0;m<u;m++)f[x++]=l[d++]}return new un(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);n.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,i);c.push(d)}n.morphAttributes[a]=c}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(n))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(n));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lp=new _e,ir=new Ta,Bc=new hs,Dp=new z,Vc=new z,Hc=new z,Gc=new z,Yu=new z,Wc=new z,Up=new z,Xc=new z,ke=class extends rn{constructor(t=new fn,n=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Wc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Yu.fromBufferAttribute(h,t),o?Wc.addScaledVector(Yu,u):Wc.addScaledVector(Yu.sub(n),u))}n.add(Wc)}return n}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bc.copy(i.boundingSphere),Bc.applyMatrix4(r),ir.copy(t.ray).recast(t.near),!(Bc.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Bc,Dp)===null||ir.origin.distanceToSquared(Dp)>(t.far-t.near)**2))&&(Lp.copy(r).invert(),ir.copy(t.ray).applyMatrix4(Lp),!(i.boundingBox!==null&&ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,ir)))}_computeIntersections(t,n,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let p=f[x],m=o[p.materialIndex],y=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let w=y,L=M;w<L;w+=3){let T=a.getX(w),I=a.getX(w+1),C=a.getX(w+2);s=qc(this,m,t,i,l,u,h,T,I,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,n.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=x,m=g;p<m;p+=3){let y=a.getX(p),M=a.getX(p+1),w=a.getX(p+2);s=qc(this,o,t,i,l,u,h,y,M,w),s&&(s.faceIndex=Math.floor(p/3),n.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let p=f[x],m=o[p.materialIndex],y=Math.max(p.start,d.start),M=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let w=y,L=M;w<L;w+=3){let T=w,I=w+1,C=w+2;s=qc(this,m,t,i,l,u,h,T,I,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,n.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let p=x,m=g;p<m;p+=3){let y=p,M=p+1,w=p+2;s=qc(this,o,t,i,l,u,h,y,M,w),s&&(s.faceIndex=Math.floor(p/3),n.push(s))}}}};function j1(e,t,n,i,s,r,o,a){let c;if(t.side===on?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===os,a),c===null)return null;Xc.copy(a),Xc.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Xc);return l<n.near||l>n.far?null:{distance:l,point:Xc.clone(),object:e}}function qc(e,t,n,i,s,r,o,a,c,l){e.getVertexPosition(a,Vc),e.getVertexPosition(c,Hc),e.getVertexPosition(l,Gc);let u=j1(e,t,n,i,Vc,Hc,Gc,Up);if(u){let h=new z;Ps.getBarycoord(Up,Vc,Hc,Gc,h),s&&(u.uv=Ps.getInterpolatedAttribute(s,a,c,l,h,new vt)),r&&(u.uv1=Ps.getInterpolatedAttribute(r,a,c,l,h,new vt)),o&&(u.normal=Ps.getInterpolatedAttribute(o,a,c,l,h,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};Ps.getNormal(Vc,Hc,Gc,f.normal),u.face=f,u.barycoord=h}return u}var Mi=class e extends fn{constructor(t=1,n=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,i,n,t,o,r,0),x("z","y","x",1,-1,i,n,-t,o,r,1),x("x","z","y",1,1,t,i,n,s,o,2),x("x","z","y",1,-1,t,i,-n,s,o,3),x("x","y","z",1,-1,t,n,i,s,r,4),x("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(h,2));function x(g,p,m,y,M,w,L,T,I,C,b){let S=w/I,P=L/C,E=w/2,_=L/2,R=T/2,N=I+1,F=C+1,Y=0,G=0,it=new z;for(let Mt=0;Mt<F;Mt++){let It=Mt*P-_;for(let et=0;et<N;et++){let yt=et*S-E;it[g]=yt*y,it[p]=It*M,it[m]=R,l.push(it.x,it.y,it.z),it[g]=0,it[p]=0,it[m]=T>0?1:-1,u.push(it.x,it.y,it.z),h.push(et/I),h.push(1-Mt/C),Y+=1}}for(let Mt=0;Mt<C;Mt++)for(let It=0;It<I;It++){let et=f+It+N*Mt,yt=f+It+N*(Mt+1),Dt=f+(It+1)+N*(Mt+1),$t=f+(It+1)+N*Mt;c.push(et,yt,$t),c.push(yt,Dt,$t),G+=6}a.addGroup(d,G,b),d+=G,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function yr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone():Array.isArray(s)?t[n][i]=s.slice():t[n][i]=s}}return t}function dn(e){let t={};for(let n=0;n<e.length;n++){let i=yr(e[n]);for(let s in i)t[s]=i[s]}return t}function Q1(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Rf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var k0={clone:yr,merge:dn},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yr(t.uniforms),this.uniformsGroups=Q1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?n.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[s]={type:"m4",value:o.toArray()}:n.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Ra=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Is=new z,Np=new vt,Fp=new vt,sn=class extends Ra{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=_o*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Is.x,Is.y).multiplyScalar(-t/Is.z),Is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Is.x,Is.y).multiplyScalar(-t/Is.z)}getViewSize(t,n){return this.getViewBounds(t,Np,Fp),n.subVectors(Fp,Np)}setViewOffset(t,n,i,s,r,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(xa*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,n-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},uo=-90,fo=1,ll=class extends rn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(uo,fo,t,n);s.layers=this.layers,this.add(s);let r=new sn(uo,fo,t,n);r.layers=this.layers,this.add(r);let o=new sn(uo,fo,t,n);o.layers=this.layers,this.add(o);let a=new sn(uo,fo,t,n);a.layers=this.layers,this.add(a);let c=new sn(uo,fo,t,n);c.layers=this.layers,this.add(c);let l=new sn(uo,fo,t,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,o,a,c]=n;for(let l of n)this.remove(l);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of n)this.add(l),l.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(n,r),t.setRenderTarget(i,1,s),t.render(n,o),t.setRenderTarget(i,2,s),t.render(n,a),t.setRenderTarget(i,3,s),t.render(n,c),t.setRenderTarget(i,4,s),t.render(n,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(n,u),t.setRenderTarget(h,f,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Ia=class extends yn{constructor(t=[],n=gr,i,s,r,o,a,c,l,u){super(t,n,i,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hl=class extends Fi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ia(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mi(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:us});r.uniforms.tEquirect.value=n;let o=new ke(s,r),a=n.minFilter;return n.minFilter===zs&&(n.minFilter=vi),new ll(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,s);t.setRenderTarget(r)}},or=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},nx={type:"move"},Mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let g of t.hand.values()){let p=n.getJointPose(g,i),m=this._getHandJoint(l,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new or;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},Pa=class e{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=n}clone(){return new e(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var hr=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var ul=class extends yn{constructor(t=null,n=1,i=1,s,r,o,a,c,l=An,u=An,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var La=class extends un{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},po=new _e,Op=new _e,Yc=[],kp=new Oi,ix=new _e,fa=new ke,da=new hs,Da=class extends ke{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new La(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ix)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,po),kp.copy(t.boundingBox).applyMatrix4(po),this.boundingBox.union(kp)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,po),da.copy(t.boundingSphere).applyMatrix4(po),this.boundingSphere.union(da)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,n){n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(fa.geometry=this.geometry,fa.material=this.material,fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(i),t.ray.intersectsSphere(da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,po),Op.multiplyMatrices(i,po),fa.matrixWorld=Op,fa.raycast(t,Yc);for(let o=0,a=Yc.length;o<a;o++){let c=Yc[o];c.instanceId=r,c.object=this,n.push(c)}Yc.length=0}}setColorAt(t,n){this.instanceColor===null&&(this.instanceColor=new La(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,n){n.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ul(new Float32Array(s*this.count),s,this.count,Xl,Si));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zu=new z,sx=new z,rx=new Kt,Ni=class{constructor(t=new z(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Zu.subVectors(i,n).cross(sx.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){let i=t.delta(Zu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||rx.getNormalMatrix(t),s=this.coplanarPoint(Zu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new hs,ox=new vt(.5,.5),Zc=new z,bo=class{constructor(t=new Ni,n=new Ni,i=new Ni,s=new Ni,r=new Ni,o=new Ni){this.planes=[t,n,i,s,r,o]}set(t,n,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=_i,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],x=r[8],g=r[9],p=r[10],m=r[11],y=r[12],M=r[13],w=r[14],L=r[15];if(s[0].setComponents(l-o,d-u,m-x,L-y).normalize(),s[1].setComponents(l+o,d+u,m+x,L+y).normalize(),s[2].setComponents(l+a,d+h,m+g,L+M).normalize(),s[3].setComponents(l-a,d-h,m-g,L-M).normalize(),i)s[4].setComponents(c,f,p,w).normalize(),s[5].setComponents(l-c,d-f,m-p,L-w).normalize();else if(s[4].setComponents(l-c,d-f,m-p,L-w).normalize(),n===_i)s[5].setComponents(l+c,d+f,m+p,L+w).normalize();else if(n===ba)s[5].setComponents(c,f,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){sr.center.set(0,0,0);let n=ox.distanceTo(t.center);return sr.radius=.7071067811865476+n,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Zc.x=s.normal.x>0?t.max.x:t.min.x,Zc.y=s.normal.y>0?t.max.y:t.min.y,Zc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zc)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var So=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zp=new _e,of=new Ta,Jc=new hs,$c=new z,Ua=class extends rn{constructor(t=new fn,n=new So){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jc.copy(i.boundingSphere),Jc.applyMatrix4(s),Jc.radius+=r,t.ray.intersectsSphere(Jc)===!1)return;zp.copy(s).invert(),of.copy(t.ray).applyMatrix4(zp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,h=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let x=f,g=d;x<g;x++){let p=l.getX(x);$c.fromBufferAttribute(h,p),Bp($c,p,c,s,t,n,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=f,g=d;x<g;x++)$c.fromBufferAttribute(h,x),Bp($c,x,c,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bp(e,t,n,i,s,r,o){let a=of.distanceSqToPoint(e);if(a<n){let c=new z;of.closestPointToPoint(e,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Us=class extends yn{constructor(t,n,i,s,r,o,a,c,l){super(t,n,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Na=class extends yn{constructor(t,n,i=Bs,s,r,o,a=An,c=An,l,u=go,h=1){if(u!==go&&u!==Lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:n,depth:h};super(f,s,r,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new yo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Fa=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ur=class e extends fn{constructor(t=1,n=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],x=0,g=[],p=i/2,m=0;y(),o===!1&&(t>0&&M(!0),n>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Ce(h,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(d,2));function y(){let w=new z,L=new z,T=0,I=(n-t)/i;for(let C=0;C<=r;C++){let b=[],S=C/r,P=S*(n-t)+t;for(let E=0;E<=s;E++){let _=E/s,R=_*c+a,N=Math.sin(R),F=Math.cos(R);L.x=P*N,L.y=-S*i+p,L.z=P*F,h.push(L.x,L.y,L.z),w.set(N,I,F).normalize(),f.push(w.x,w.y,w.z),d.push(_,1-S),b.push(x++)}g.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let S=g[b][C],P=g[b+1][C],E=g[b+1][C+1],_=g[b][C+1];(t>0||b!==0)&&(u.push(S,P,_),T+=3),(n>0||b!==r-1)&&(u.push(P,E,_),T+=3)}l.addGroup(m,T,0),m+=T}function M(w){let L=x,T=new vt,I=new z,C=0,b=w===!0?t:n,S=w===!0?1:-1;for(let E=1;E<=s;E++)h.push(0,p*S,0),f.push(0,S,0),d.push(.5,.5),x++;let P=x;for(let E=0;E<=s;E++){let R=E/s*c+a,N=Math.cos(R),F=Math.sin(R);I.x=b*F,I.y=p*S,I.z=b*N,h.push(I.x,I.y,I.z),f.push(0,S,0),T.x=N*.5+.5,T.y=F*.5*S+.5,d.push(T.x,T.y),x++}for(let E=0;E<s;E++){let _=L+E,R=P+E;w===!0?u.push(R,R+1,_):u.push(R+1,R,_),C+=3}l.addGroup(m,C,w===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oa=class e extends ur{constructor(t=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,n,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fl=class e extends fn{constructor(t=[],n=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:n,radius:i,detail:s};let r=[],o=[];a(s),l(i),u(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new z,w=new z,L=new z;for(let T=0;T<n.length;T+=3)d(n[T+0],M),d(n[T+1],w),d(n[T+2],L),c(M,w,L,y)}function c(y,M,w,L){let T=L+1,I=[];for(let C=0;C<=T;C++){I[C]=[];let b=y.clone().lerp(w,C/T),S=M.clone().lerp(w,C/T),P=T-C;for(let E=0;E<=P;E++)E===0&&C===T?I[C][E]=b:I[C][E]=b.clone().lerp(S,E/P)}for(let C=0;C<T;C++)for(let b=0;b<2*(T-C)-1;b++){let S=Math.floor(b/2);b%2===0?(f(I[C][S+1]),f(I[C+1][S]),f(I[C][S])):(f(I[C][S+1]),f(I[C+1][S+1]),f(I[C+1][S]))}}function l(y){let M=new z;for(let w=0;w<r.length;w+=3)M.x=r[w+0],M.y=r[w+1],M.z=r[w+2],M.normalize().multiplyScalar(y),r[w+0]=M.x,r[w+1]=M.y,r[w+2]=M.z}function u(){let y=new z;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let w=p(y)/2/Math.PI+.5,L=m(y)/Math.PI+.5;o.push(w,1-L)}x(),h()}function h(){for(let y=0;y<o.length;y+=6){let M=o[y+0],w=o[y+2],L=o[y+4],T=Math.max(M,w,L),I=Math.min(M,w,L);T>.9&&I<.1&&(M<.2&&(o[y+0]+=1),w<.2&&(o[y+2]+=1),L<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let w=y*3;M.x=t[w+0],M.y=t[w+1],M.z=t[w+2]}function x(){let y=new z,M=new z,w=new z,L=new z,T=new vt,I=new vt,C=new vt;for(let b=0,S=0;b<r.length;b+=9,S+=6){y.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),w.set(r[b+6],r[b+7],r[b+8]),T.set(o[S+0],o[S+1]),I.set(o[S+2],o[S+3]),C.set(o[S+4],o[S+5]),L.copy(y).add(M).add(w).divideScalar(3);let P=p(L);g(T,S+0,y,P),g(I,S+2,M,P),g(C,S+4,w,P)}}function g(y,M,w,L){L<0&&y.x===1&&(o[M]=y.x-1),w.x===0&&w.z===0&&(o[M]=L/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},ka=class e extends fl{constructor(t=1,n=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,n),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:n}}static fromJSON(t){return new e(t.radius,t.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,r=i.length,o;n?o=n:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=n||(o.isVector2?new vt:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new z,s=[],r=[],o=[],a=new z,c=new _e;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ee(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(n===!0){let d=Math.acos(ee(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},wo=class extends Bn{constructor(t=0,n=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,n=new vt){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends wo{constructor(t,n,i,s,r,o){super(t,n,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function If(){let e=0,t=0,n=0,i=0;function s(r,o,a,c){e=r,t=a,n=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return e+t*r+n*o+i*a}}}var Kc=new z,Ju=new If,$u=new If,Ku=new If,pl=class extends Bn{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new z){let i=n,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Kc.subVectors(s[0],s[1]).add(s[0]),l=Kc);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Kc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Kc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),x<1e-4&&(x=g),p<1e-4&&(p=g),Ju.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,x,g,p),$u.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,x,g,p),Ku.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,x,g,p)}else this.curveType==="catmullrom"&&(Ju.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),$u.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Ku.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Ju.calc(c),$u.calc(c),Ku.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vp(e,t,n,i,s){let r=(i-t)*.5,o=(s-n)*.5,a=e*e,c=e*a;return(2*n-2*i+r+o)*c+(-3*n+3*i-2*r-o)*a+r*e+n}function ax(e,t){let n=1-e;return n*n*t}function cx(e,t){return 2*(1-e)*e*t}function lx(e,t){return e*e*t}function _a(e,t,n,i){return ax(e,t)+cx(e,n)+lx(e,i)}function hx(e,t){let n=1-e;return n*n*n*t}function ux(e,t){let n=1-e;return 3*n*n*e*t}function fx(e,t){return 3*(1-e)*e*e*t}function dx(e,t){return e*e*e*t}function va(e,t,n,i,s){return hx(e,t)+ux(e,n)+fx(e,i)+dx(e,s)}var za=class extends Bn{constructor(t=new vt,n=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new vt){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(va(t,s.x,r.x,o.x,a.x),va(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ml=class extends Bn{constructor(t=new z,n=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new z){let i=n,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(va(t,s.x,r.x,o.x,a.x),va(t,s.y,r.y,o.y,a.y),va(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends Bn{constructor(t=new vt,n=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new vt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new vt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends Bn{constructor(t=new z,n=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new z){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new z){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Bn{constructor(t=new vt,n=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new vt){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(_a(t,s.x,r.x,o.x),_a(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends Bn{constructor(t=new z,n=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new z){let i=n,s=this.v0,r=this.v1,o=this.v2;return i.set(_a(t,s.x,r.x,o.x),_a(t,s.y,r.y,o.y),_a(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new vt){let i=n,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Vp(a,c.x,l.x,u.x,h.x),Vp(a,c.y,l.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new vt().fromArray(s))}return this}},af=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:pl,CubicBezierCurve:za,CubicBezierCurve3:ml,EllipseCurve:wo,LineCurve:Ba,LineCurve3:xl,QuadraticBezierCurve:Va,QuadraticBezierCurve3:gl,SplineCurve:Ha}),_l=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new af[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new af[s.type]().fromJSON(s))}return this}},Ga=class extends _l{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new Ba(this.currentPoint.clone(),new vt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let r=new Va(this.currentPoint.clone(),new vt(t,n),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,o){let a=new za(this.currentPoint.clone(),new vt(t,n),new vt(i,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new Ha(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,n+c,i,s,r,o),this}absarc(t,n,i,s,r,o){return this.absellipse(t,n,i,i,s,r,o),this}ellipse(t,n,i,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,n+u,i,s,r,o,a,c),this}absellipse(t,n,i,s,r,o,a,c){let l=new wo(t,n,i,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},To=class extends Ga{constructor(t){super(t),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new Ga().fromJSON(s))}return this}};function px(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=z0(e,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=vx(e,t,r,n)),e.length>80*n){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=n;f<s;f+=n){let d=e[f],x=e[f+1];d<a&&(a=d),x<c&&(c=x),d>u&&(u=d),x>h&&(h=x)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Wa(r,o,n,a,c,l,0),o}function z0(e,t,n,i,s){let r;if(s===Ix(e,t,n,i)>0)for(let o=t;o<n;o+=i)r=Hp(o/i|0,e[o],e[o+1],r);else for(let o=n-i;o>=t;o-=i)r=Hp(o/i|0,e[o],e[o+1],r);return r&&Eo(r,r.next)&&(qa(r),r=r.next),r}function fr(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(Eo(n,n.next)||Pe(n.prev,n,n.next)===0)){if(qa(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Wa(e,t,n,i,s,r,o){if(!e)return;!o&&r&&wx(e,i,s,r);let a=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(r?xx(e,i,s,r):mx(e)){t.push(c.i,e.i,l.i),qa(e),e=l.next,a=l.next;continue}if(e=l,e===a){o?o===1?(e=gx(fr(e),t),Wa(e,t,n,i,s,r,2)):o===2&&_x(e,t,n,i,s,r):Wa(fr(e),t,n,i,s,r,1);break}}}function mx(e){let t=e.prev,n=e,i=e.next;if(Pe(t,n,i)>=0)return!1;let s=t.x,r=n.x,o=i.x,a=t.y,c=n.y,l=i.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),x=i.next;for(;x!==t;){if(x.x>=u&&x.x<=f&&x.y>=h&&x.y<=d&&ma(s,a,r,c,o,l,x.x,x.y)&&Pe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function xx(e,t,n,i){let s=e.prev,r=e,o=e.next;if(Pe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),x=Math.min(u,h,f),g=Math.max(a,c,l),p=Math.max(u,h,f),m=cf(d,x,t,n,i),y=cf(g,p,t,n,i),M=e.prevZ,w=e.nextZ;for(;M&&M.z>=m&&w&&w.z<=y;){if(M.x>=d&&M.x<=g&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&ma(a,u,c,h,l,f,M.x,M.y)&&Pe(M.prev,M,M.next)>=0||(M=M.prevZ,w.x>=d&&w.x<=g&&w.y>=x&&w.y<=p&&w!==s&&w!==o&&ma(a,u,c,h,l,f,w.x,w.y)&&Pe(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=g&&M.y>=x&&M.y<=p&&M!==s&&M!==o&&ma(a,u,c,h,l,f,M.x,M.y)&&Pe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;w&&w.z<=y;){if(w.x>=d&&w.x<=g&&w.y>=x&&w.y<=p&&w!==s&&w!==o&&ma(a,u,c,h,l,f,w.x,w.y)&&Pe(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function gx(e,t){let n=e;do{let i=n.prev,s=n.next.next;!Eo(i,s)&&V0(i,n,n.next,s)&&Xa(i,s)&&Xa(s,i)&&(t.push(i.i,n.i,s.i),qa(n),qa(n.next),n=e=s),n=n.next}while(n!==e);return fr(n)}function _x(e,t,n,i,s,r){let o=e;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ax(o,a)){let c=H0(o,a);o=fr(o,o.next),c=fr(c,c.next),Wa(o,t,n,i,s,r,0),Wa(c,t,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==e)}function vx(e,t,n,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:e.length,l=z0(e,a,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Ex(l))}s.sort(yx);for(let r=0;r<s.length;r++)n=Mx(s[r],n);return n}function yx(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function Mx(e,t){let n=bx(e,t);if(!n)return t;let i=H0(n,e);return fr(i,i.next),fr(n,n.next)}function bx(e,t){let n=t,i=e.x,s=e.y,r=-1/0,o;if(Eo(e,n))return n;do{if(Eo(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let h=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(h<=i&&h>r&&(r=h,o=n.x<n.next.x?n:n.next,h===i))return o}n=n.next}while(n!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;n=o;do{if(i>=n.x&&n.x>=c&&i!==n.x&&B0(s<l?i:r,s,c,l,s<l?r:i,s,n.x,n.y)){let h=Math.abs(s-n.y)/(i-n.x);Xa(n,e)&&(h<u||h===u&&(n.x>o.x||n.x===o.x&&Sx(o,n)))&&(o=n,u=h)}n=n.next}while(n!==a);return o}function Sx(e,t){return Pe(e.prev,e,t.prev)<0&&Pe(t.next,e,e.next)<0}function wx(e,t,n,i){let s=e;do s.z===0&&(s.z=cf(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Tx(s)}function Tx(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<n&&(a++,o=o.nextZ,!!o);l++);let c=n;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=o}r.nextZ=null,n*=2}while(t>1);return e}function cf(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Ex(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function B0(e,t,n,i,s,r,o,a){return(s-o)*(t-a)>=(e-o)*(r-a)&&(e-o)*(i-a)>=(n-o)*(t-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function ma(e,t,n,i,s,r,o,a){return!(e===o&&t===a)&&B0(e,t,n,i,s,r,o,a)}function Ax(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Cx(e,t)&&(Xa(e,t)&&Xa(t,e)&&Rx(e,t)&&(Pe(e.prev,e,t.prev)||Pe(e,t.prev,t))||Eo(e,t)&&Pe(e.prev,e,e.next)>0&&Pe(t.prev,t,t.next)>0)}function Pe(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Eo(e,t){return e.x===t.x&&e.y===t.y}function V0(e,t,n,i){let s=Qc(Pe(e,t,n)),r=Qc(Pe(e,t,i)),o=Qc(Pe(n,i,e)),a=Qc(Pe(n,i,t));return!!(s!==r&&o!==a||s===0&&jc(e,n,t)||r===0&&jc(e,i,t)||o===0&&jc(n,e,i)||a===0&&jc(n,t,i))}function jc(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Qc(e){return e>0?1:e<0?-1:0}function Cx(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&V0(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Xa(e,t){return Pe(e.prev,e,e.next)<0?Pe(e,t,e.next)>=0&&Pe(e,e.prev,t)>=0:Pe(e,t,e.prev)<0||Pe(e,e.next,t)<0}function Rx(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function H0(e,t){let n=lf(e.i,e.x,e.y),i=lf(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Hp(e,t,n,i){let s=lf(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qa(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function lf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ix(e,t,n,i){let s=0;for(let r=t,o=n-i;r<n;r+=i)s+=(e[o]-e[r])*(e[r+1]+e[o+1]),o=r;return s}var hf=class{static triangulate(t,n,i=2){return px(t,n,i)}},ar=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];Gp(t),Wp(i,t);let o=t.length;n.forEach(Gp);for(let c=0;c<n.length;c++)s.push(o),o+=n[c].length,Wp(i,n[c]);let a=hf.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Gp(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Wp(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Ya=class e extends fn{constructor(t=new To([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals();function o(a){let c=[],l=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1,f=n.bevelEnabled!==void 0?n.bevelEnabled:!0,d=n.bevelThickness!==void 0?n.bevelThickness:.2,x=n.bevelSize!==void 0?n.bevelSize:d-.1,g=n.bevelOffset!==void 0?n.bevelOffset:0,p=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,y=n.UVGenerator!==void 0?n.UVGenerator:Px,M,w=!1,L,T,I,C;m&&(M=m.getSpacedPoints(u),w=!0,f=!1,L=m.computeFrenetFrames(u,!1),T=new z,I=new z,C=new z),f||(p=0,d=0,x=0,g=0);let b=a.extractPoints(l),S=b.shape,P=b.holes;if(!ar.isClockWise(S)){S=S.reverse();for(let at=0,K=P.length;at<K;at++){let Q=P[at];ar.isClockWise(Q)&&(P[at]=Q.reverse())}}function _(at){let Q=10000000000000001e-36,tt=at[0];for(let dt=1;dt<=at.length;dt++){let nt=dt%at.length,gt=at[nt],Vt=gt.x-tt.x,qt=gt.y-tt.y,U=Vt*Vt+qt*qt,A=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(tt.x),Math.abs(tt.y)),q=Q*A*A;if(U<=q){at.splice(nt,1),dt--;continue}tt=gt}}_(S),P.forEach(_);let R=P.length,N=S;for(let at=0;at<R;at++){let K=P[at];S=S.concat(K)}function F(at,K,Q){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(K,Q)}let Y=S.length;function G(at,K,Q){let tt,dt,nt,gt=at.x-K.x,Vt=at.y-K.y,qt=Q.x-at.x,U=Q.y-at.y,A=gt*gt+Vt*Vt,q=gt*U-Vt*qt;if(Math.abs(q)>Number.EPSILON){let $=Math.sqrt(A),B=Math.sqrt(qt*qt+U*U),H=K.x-Vt/$,st=K.y+gt/$,ct=Q.x-U/B,wt=Q.y+qt/B,Tt=((ct-H)*U-(wt-st)*qt)/(gt*U-Vt*qt);tt=H+gt*Tt-at.x,dt=st+Vt*Tt-at.y;let lt=tt*tt+dt*dt;if(lt<=2)return new vt(tt,dt);nt=Math.sqrt(lt/2)}else{let $=!1;gt>Number.EPSILON?qt>Number.EPSILON&&($=!0):gt<-Number.EPSILON?qt<-Number.EPSILON&&($=!0):Math.sign(Vt)===Math.sign(U)&&($=!0),$?(tt=-Vt,dt=gt,nt=Math.sqrt(A)):(tt=gt,dt=Vt,nt=Math.sqrt(A/2))}return new vt(tt/nt,dt/nt)}let it=[];for(let at=0,K=N.length,Q=K-1,tt=at+1;at<K;at++,Q++,tt++)Q===K&&(Q=0),tt===K&&(tt=0),it[at]=G(N[at],N[Q],N[tt]);let Mt=[],It,et=it.concat();for(let at=0,K=R;at<K;at++){let Q=P[at];It=[];for(let tt=0,dt=Q.length,nt=dt-1,gt=tt+1;tt<dt;tt++,nt++,gt++)nt===dt&&(nt=0),gt===dt&&(gt=0),It[tt]=G(Q[tt],Q[nt],Q[gt]);Mt.push(It),et=et.concat(It)}let yt;if(p===0)yt=ar.triangulateShape(N,P);else{let at=[],K=[];for(let Q=0;Q<p;Q++){let tt=Q/p,dt=d*Math.cos(tt*Math.PI/2),nt=x*Math.sin(tt*Math.PI/2)+g;for(let gt=0,Vt=N.length;gt<Vt;gt++){let qt=F(N[gt],it[gt],nt);Rt(qt.x,qt.y,-dt),tt===0&&at.push(qt)}for(let gt=0,Vt=R;gt<Vt;gt++){let qt=P[gt];It=Mt[gt];let U=[];for(let A=0,q=qt.length;A<q;A++){let $=F(qt[A],It[A],nt);Rt($.x,$.y,-dt),tt===0&&U.push($)}tt===0&&K.push(U)}}yt=ar.triangulateShape(at,K)}let Dt=yt.length,$t=x+g;for(let at=0;at<Y;at++){let K=f?F(S[at],et[at],$t):S[at];w?(I.copy(L.normals[0]).multiplyScalar(K.x),T.copy(L.binormals[0]).multiplyScalar(K.y),C.copy(M[0]).add(I).add(T),Rt(C.x,C.y,C.z)):Rt(K.x,K.y,0)}for(let at=1;at<=u;at++)for(let K=0;K<Y;K++){let Q=f?F(S[K],et[K],$t):S[K];w?(I.copy(L.normals[at]).multiplyScalar(Q.x),T.copy(L.binormals[at]).multiplyScalar(Q.y),C.copy(M[at]).add(I).add(T),Rt(C.x,C.y,C.z)):Rt(Q.x,Q.y,h/u*at)}for(let at=p-1;at>=0;at--){let K=at/p,Q=d*Math.cos(K*Math.PI/2),tt=x*Math.sin(K*Math.PI/2)+g;for(let dt=0,nt=N.length;dt<nt;dt++){let gt=F(N[dt],it[dt],tt);Rt(gt.x,gt.y,h+Q)}for(let dt=0,nt=P.length;dt<nt;dt++){let gt=P[dt];It=Mt[dt];for(let Vt=0,qt=gt.length;Vt<qt;Vt++){let U=F(gt[Vt],It[Vt],tt);w?Rt(U.x,U.y+M[u-1].y,M[u-1].x+Q):Rt(U.x,U.y,h+Q)}}}j(),ot();function j(){let at=s.length/3;if(f){let K=0,Q=Y*K;for(let tt=0;tt<Dt;tt++){let dt=yt[tt];xt(dt[2]+Q,dt[1]+Q,dt[0]+Q)}K=u+p*2,Q=Y*K;for(let tt=0;tt<Dt;tt++){let dt=yt[tt];xt(dt[0]+Q,dt[1]+Q,dt[2]+Q)}}else{for(let K=0;K<Dt;K++){let Q=yt[K];xt(Q[2],Q[1],Q[0])}for(let K=0;K<Dt;K++){let Q=yt[K];xt(Q[0]+Y*u,Q[1]+Y*u,Q[2]+Y*u)}}i.addGroup(at,s.length/3-at,0)}function ot(){let at=s.length/3,K=0;Pt(N,K),K+=N.length;for(let Q=0,tt=P.length;Q<tt;Q++){let dt=P[Q];Pt(dt,K),K+=dt.length}i.addGroup(at,s.length/3-at,1)}function Pt(at,K){let Q=at.length;for(;--Q>=0;){let tt=Q,dt=Q-1;dt<0&&(dt=at.length-1);for(let nt=0,gt=u+p*2;nt<gt;nt++){let Vt=Y*nt,qt=Y*(nt+1),U=K+tt+Vt,A=K+dt+Vt,q=K+dt+qt,$=K+tt+qt;Zt(U,A,q,$)}}}function Rt(at,K,Q){c.push(at),c.push(K),c.push(Q)}function xt(at,K,Q){te(at),te(K),te(Q);let tt=s.length/3,dt=y.generateTopUV(i,s,tt-3,tt-2,tt-1);O(dt[0]),O(dt[1]),O(dt[2])}function Zt(at,K,Q,tt){te(at),te(K),te(tt),te(K),te(Q),te(tt);let dt=s.length/3,nt=y.generateSideWallUV(i,s,dt-6,dt-3,dt-2,dt-1);O(nt[0]),O(nt[1]),O(nt[3]),O(nt[1]),O(nt[2]),O(nt[3])}function te(at){s.push(c[at*3+0]),s.push(c[at*3+1]),s.push(c[at*3+2])}function O(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return Lx(n,i,t)}static fromJSON(t,n){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=n[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new af[s.type]().fromJSON(s)),new e(i,t.options)}},Px={generateTopUV:function(e,t,n,i,s){let r=t[n*3],o=t[n*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],u=t[s*3+1];return[new vt(r,o),new vt(a,c),new vt(l,u)]},generateSideWallUV:function(e,t,n,i,s,r){let o=t[n*3],a=t[n*3+1],c=t[n*3+2],l=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[s*3],d=t[s*3+1],x=t[s*3+2],g=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new vt(o,1-c),new vt(l,1-h),new vt(f,1-x),new vt(g,1-m)]:[new vt(a,1-c),new vt(u,1-h),new vt(d,1-x),new vt(p,1-m)]}};function Lx(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ti=class e extends fn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,o=n/2,a=Math.floor(i),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=n/c,d=[],x=[],g=[],p=[];for(let m=0;m<u;m++){let y=m*f-o;for(let M=0;M<l;M++){let w=M*h-r;x.push(w,-y,0),g.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let M=y+l*m,w=y+l*(m+1),L=y+1+l*(m+1),T=y+1+l*m;d.push(M,w,T),d.push(w,L,T)}this.setIndex(d),this.setAttribute("position",new Ce(x,3)),this.setAttribute("normal",new Ce(g,3)),this.setAttribute("uv",new Ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var dr=class e extends fn{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new z,f=new z,d=[],x=[],g=[],p=[];for(let m=0;m<=i;m++){let y=[],M=m/i,w=0;m===0&&o===0?w=.5/n:m===i&&c===Math.PI&&(w=-.5/n);for(let L=0;L<=n;L++){let T=L/n;h.x=-t*Math.cos(s+T*r)*Math.sin(o+M*a),h.y=t*Math.cos(o+M*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+M*a),x.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),p.push(T+w,1-M),y.push(l++)}u.push(y)}for(let m=0;m<i;m++)for(let y=0;y<n;y++){let M=u[m][y+1],w=u[m][y],L=u[m+1][y],T=u[m+1][y+1];(m!==0||o>0)&&d.push(M,w,T),(m!==i-1||c<Math.PI)&&d.push(w,L,T)}this.setIndex(d),this.setAttribute("position",new Ce(x,3)),this.setAttribute("normal",new Ce(g,3)),this.setAttribute("uv",new Ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Za=class e extends fn{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new z,h=new z,f=new z;for(let d=0;d<=i;d++)for(let x=0;x<=s;x++){let g=x/s*r,p=d/i*Math.PI*2;h.x=(t+n*Math.cos(p))*Math.cos(g),h.y=(t+n*Math.cos(p))*Math.sin(g),h.z=n*Math.sin(p),a.push(h.x,h.y,h.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(d/i)}for(let d=1;d<=i;d++)for(let x=1;x<=s;x++){let g=(s+1)*d+x-1,p=(s+1)*(d-1)+x-1,m=(s+1)*(d-1)+x,y=(s+1)*d+x;o.push(g,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ao=class extends ki{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ht(16777215),this.specular=new Ht(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ei=class extends ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},yl=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function tl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Dx(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var pr=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=n[++i],t<s)break t}o=n.length;break e}if(!(t>=r)){let a=n[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=n[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<n[a]?o=a:i=a+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)n[o]=i[r+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends pr{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tf,endingEnd:tf}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ef:r=t,a=2*n-i;break;case nf:r=s.length-2,a=n+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ef:o=t,c=2*i-n;break;case nf:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=n}let l=(i-n)*.5,u=this.valueSize;this._weightPrev=l/(n-a),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-n)/(s-n),g=x*x,p=g*x,m=-f*p+2*f*g-f*x,y=(1+f)*p+(-1.5-2*f)*g+(-.5+f)*x+1,M=(-1-d)*p+(1.5+d)*g+.5*x,w=d*p-d*g;for(let L=0;L!==a;++L)r[L]=m*o[u+L]+y*o[l+L]+M*o[c+L]+w*o[h+L];return r}},bl=class extends pr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(i-n)/(s-n),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Sl=class extends pr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vn=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tl(n,this.TimeBufferType),this.values=tl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:tl(t.times,Array),values:tl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ml(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case ya:n=this.InterpolantFactoryMethodDiscrete;break;case rl:n=this.InterpolantFactoryMethodLinear;break;case el:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return el}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t}return this}trim(t,n){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>n;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Dx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===el,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*i,f=h-i,d=h+i;for(let x=0;x!==i;++x){let g=n[h+x];if(g!==n[f+x]||g!==n[d+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)n[f+d]=n[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)n[c+l]=n[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=n.slice(0,o*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=rl;var Ns=class extends Vn{constructor(t,n,i){super(t,n,i)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=ya;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var wl=class extends Vn{constructor(t,n,i,s){super(t,n,i,s)}};wl.prototype.ValueTypeName="color";var Tl=class extends Vn{constructor(t,n,i,s){super(t,n,i,s)}};Tl.prototype.ValueTypeName="number";var El=class extends pr{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-n)/(s-n),l=t*a;for(let u=l+a;l!==u;l+=4)yi.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ja=class extends Vn{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Fs=class extends Vn{constructor(t,n,i){super(t,n,i)}};Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=ya;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Al=class extends Vn{constructor(t,n,i,s){super(t,n,i,s)}};Al.prototype.ValueTypeName="vector";var Cl=class{constructor(t,n,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],x=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},G0=new Cl,Rl=class{constructor(t){this.manager=t!==void 0?t:G0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Co=class extends rn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=n}dispose(){}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}},mr=class extends Co{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}},ju=new _e,Xp=new z,qp=new z,Il=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bo,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera,i=this.matrix;Xp.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xp),qp.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(qp),n.updateMatrixWorld(),ju.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ju,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ju)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yp=new _e,pa=new z,Qu=new z,uf=class extends Il{constructor(){super(new sn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new xe(2,1,1,1),new xe(0,1,1,1),new xe(3,1,1,1),new xe(1,1,1,1),new xe(3,0,1,1),new xe(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,n=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),pa.setFromMatrixPosition(t.matrixWorld),i.position.copy(pa),Qu.copy(i.position),Qu.add(this._cubeDirections[n]),i.up.copy(this._cubeUps[n]),i.lookAt(Qu),i.updateMatrixWorld(),s.makeTranslation(-pa.x,-pa.y,-pa.z),Yp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yp,i.coordinateSystem,i.reversedDepth)}},Os=class extends Co{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new uf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},xr=class extends Ra{constructor(t=-1,n=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+n,c=s-n;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},ff=class extends Il{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ks=class extends Co{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new ff}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Pl=class extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Pf="\\[\\]\\.:\\/",Ux=new RegExp("["+Pf+"]","g"),Lf="[^"+Pf+"]",Nx="[^"+Pf.replace("\\.","")+"]",Fx=/((?:WC+[\/:])*)/.source.replace("WC",Lf),Ox=/(WCOD+)?/.source.replace("WCOD",Nx),kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lf),zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lf),Bx=new RegExp("^"+Fx+Ox+kx+zx+"$"),Vx=["material","materials","bones","map"],df=class{constructor(t,n,i){let s=i||Ee.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ee=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ux,"")}static parseTrackName(t){let n=Bx.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===n||a.uuid===n)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=df;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vb=new Float32Array(1);function Df(e,t,n,i){let s=Hx(i);switch(n){case bf:return e*t;case Xl:return e*t/s.components*s.byteLength;case ql:return e*t/s.components*s.byteLength;case wf:return e*t*2/s.components*s.byteLength;case Yl:return e*t*2/s.components*s.byteLength;case Sf:return e*t*3/s.components*s.byteLength;case ni:return e*t*4/s.components*s.byteLength;case Zl:return e*t*4/s.components*s.byteLength;case ec:case nc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ic:case sc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case $l:case jl:return Math.max(e,16)*Math.max(t,8)/4;case Jl:case Kl:return Math.max(e,8)*Math.max(t,8)/2;case Ql:case th:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case eh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ih:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case sh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case rh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case oh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ah:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ch:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case lh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case hh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case uh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case fh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case dh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ph:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case mh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case xh:case gh:case _h:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vh:case yh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Mh:case bh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Hx(e){switch(e){case bi:case _f:return{byteLength:1,components:1};case Ro:case vf:case Io:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case Bs:case Hl:case Si:return{byteLength:4,components:1};case yf:case Mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dm(){let e=null,t=!1,n=null,i=null;function s(r,o){n(r,o),i=e.requestAnimationFrame(s)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Wx(e){let t=new WeakMap;function n(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=e.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=e.SHORT;else if(l instanceof Uint32Array)d=e.UNSIGNED_INT;else if(l instanceof Int32Array)d=e.INT;else if(l instanceof Int8Array)d=e.BYTE;else if(l instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,c,l){let u=c.array,h=c.updateRanges;if(e.bindBuffer(l,a),h.length===0)e.bufferSubData(l,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],g=h[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let g=h[d];e.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(e.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,n(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qx=`#ifdef USE_ALPHAHASH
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
#endif`,Yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kx=`#ifdef USE_AOMAP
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
#endif`,jx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qx=`#ifdef USE_BATCHING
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
#endif`,tg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,eg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ng=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#ifdef USE_BUMPMAP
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
#endif`,og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,pg=`#define PI 3.141592653589793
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
} // validated`,mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xg=`vec3 transformedNormal = objectNormal;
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
#endif`,gg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",bg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lg=`#ifdef USE_GRADIENTMAP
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
}`,Dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hg=`PhysicalMaterial material;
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
#endif`,Gg=`struct PhysicalMaterial {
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
}`,Wg=`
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
#endif`,Xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t_=`#if defined( USE_POINTS_UV )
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
#endif`,e_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`#ifdef USE_MORPHTARGETS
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
#endif`,a_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d_=`#ifdef USE_NORMALMAP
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
#endif`,p_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,__=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R_=`float getShadowMask() {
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
}`,I_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,L_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,U_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X_=`uniform sampler2D t2D;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`#include <common>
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
}`,K_=`#if DEPTH_PACKING == 3200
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
}`,j_=`#define DISTANCE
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
}`,Q_=`#define DISTANCE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#define LAMBERT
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
}`,av=`#define LAMBERT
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
}`,cv=`#define MATCAP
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
}`,lv=`#define MATCAP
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
}`,hv=`#define NORMAL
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
}`,uv=`#define NORMAL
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
}`,fv=`#define PHONG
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
}`,dv=`#define PHONG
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,xv=`#define TOON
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
}`,gv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,vv=`uniform vec3 diffuse;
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
}`,yv=`#include <common>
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
}`,Mv=`uniform vec3 color;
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
}`,bv=`uniform float rotation;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:Xx,alphahash_pars_fragment:qx,alphamap_fragment:Yx,alphamap_pars_fragment:Zx,alphatest_fragment:Jx,alphatest_pars_fragment:$x,aomap_fragment:Kx,aomap_pars_fragment:jx,batching_pars_vertex:Qx,batching_vertex:tg,begin_vertex:eg,beginnormal_vertex:ng,bsdfs:ig,iridescence_fragment:sg,bumpmap_pars_fragment:rg,clipping_planes_fragment:og,clipping_planes_pars_fragment:ag,clipping_planes_pars_vertex:cg,clipping_planes_vertex:lg,color_fragment:hg,color_pars_fragment:ug,color_pars_vertex:fg,color_vertex:dg,common:pg,cube_uv_reflection_fragment:mg,defaultnormal_vertex:xg,displacementmap_pars_vertex:gg,displacementmap_vertex:_g,emissivemap_fragment:vg,emissivemap_pars_fragment:yg,colorspace_fragment:Mg,colorspace_pars_fragment:bg,envmap_fragment:Sg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Tg,envmap_pars_vertex:Eg,envmap_physical_pars_fragment:Og,envmap_vertex:Ag,fog_vertex:Cg,fog_pars_vertex:Rg,fog_fragment:Ig,fog_pars_fragment:Pg,gradientmap_pars_fragment:Lg,lightmap_pars_fragment:Dg,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:Ng,lights_pars_begin:Fg,lights_toon_fragment:kg,lights_toon_pars_fragment:zg,lights_phong_fragment:Bg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Gg,lights_fragment_begin:Wg,lights_fragment_maps:Xg,lights_fragment_end:qg,logdepthbuf_fragment:Yg,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Jg,logdepthbuf_vertex:$g,map_fragment:Kg,map_pars_fragment:jg,map_particle_fragment:Qg,map_particle_pars_fragment:t_,metalnessmap_fragment:e_,metalnessmap_pars_fragment:n_,morphinstance_vertex:i_,morphcolor_vertex:s_,morphnormal_vertex:r_,morphtarget_pars_vertex:o_,morphtarget_vertex:a_,normal_fragment_begin:c_,normal_fragment_maps:l_,normal_pars_fragment:h_,normal_pars_vertex:u_,normal_vertex:f_,normalmap_pars_fragment:d_,clearcoat_normal_fragment_begin:p_,clearcoat_normal_fragment_maps:m_,clearcoat_pars_fragment:x_,iridescence_pars_fragment:g_,opaque_fragment:__,packing:v_,premultiplied_alpha_fragment:y_,project_vertex:M_,dithering_fragment:b_,dithering_pars_fragment:S_,roughnessmap_fragment:w_,roughnessmap_pars_fragment:T_,shadowmap_pars_fragment:E_,shadowmap_pars_vertex:A_,shadowmap_vertex:C_,shadowmask_pars_fragment:R_,skinbase_vertex:I_,skinning_pars_vertex:P_,skinning_vertex:L_,skinnormal_vertex:D_,specularmap_fragment:U_,specularmap_pars_fragment:N_,tonemapping_fragment:F_,tonemapping_pars_fragment:O_,transmission_fragment:k_,transmission_pars_fragment:z_,uv_pars_fragment:B_,uv_pars_vertex:V_,uv_vertex:H_,worldpos_vertex:G_,background_vert:W_,background_frag:X_,backgroundCube_vert:q_,backgroundCube_frag:Y_,cube_vert:Z_,cube_frag:J_,depth_vert:$_,depth_frag:K_,distanceRGBA_vert:j_,distanceRGBA_frag:Q_,equirect_vert:tv,equirect_frag:ev,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:ov,meshlambert_frag:av,meshmatcap_vert:cv,meshmatcap_frag:lv,meshnormal_vert:hv,meshnormal_frag:uv,meshphong_vert:fv,meshphong_frag:dv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:xv,meshtoon_frag:gv,points_vert:_v,points_frag:vv,shadow_vert:yv,shadow_frag:Mv,sprite_vert:bv,sprite_frag:Sv},bt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Hi={basic:{uniforms:dn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:dn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:dn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:dn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:dn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:dn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:dn([bt.points,bt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:dn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:dn([bt.common,bt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:dn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:dn([bt.sprite,bt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:dn([bt.common,bt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:dn([bt.lights,bt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Hi.physical={uniforms:dn([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var wh={r:0,b:0,g:0},Mr=new Cn,wv=new _e;function Tv(e,t,n,i,s,r,o){let a=new Ht(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function x(M){let w=M.isScene===!0?M.background:null;return w&&w.isTexture&&(w=(M.backgroundBlurriness>0?n:t).get(w)),w}function g(M){let w=!1,L=x(M);L===null?m(a,c):L&&L.isColor&&(m(L,1),w=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function p(M,w){let L=x(w);L&&(L.isCubeTexture||L.mapping===Qa)?(u===void 0&&(u=new ke(new Mi(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:yr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Mr.copy(w.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),u.material.uniforms.envMap.value=L,u.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(Mr)),u.material.toneMapped=ce.getTransfer(L.colorSpace)!==ge,(h!==L||f!==L.version||d!==e.toneMapping)&&(u.material.needsUpdate=!0,h=L,f=L.version,d=e.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new ke(new ti(2,2),new zn({name:"BackgroundMaterial",uniforms:yr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ce.getTransfer(L.colorSpace)!==ge,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||f!==L.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,h=L,f=L.version,d=e.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,w){M.getRGB(wh,Rf(e)),i.buffers.color.setClear(wh.r,wh.g,wh.b,w,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:g,addToRenderList:p,dispose:y}}function Ev(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,P,E,_,R){let N=!1,F=h(_,E,P);r!==F&&(r=F,l(r.object)),N=d(S,_,E,R),N&&x(S,_,E,R),R!==null&&t.update(R,e.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,w(S,P,E,_),R!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function c(){return e.createVertexArray()}function l(S){return e.bindVertexArray(S)}function u(S){return e.deleteVertexArray(S)}function h(S,P,E){let _=E.wireframe===!0,R=i[S.id];R===void 0&&(R={},i[S.id]=R);let N=R[P.id];N===void 0&&(N={},R[P.id]=N);let F=N[_];return F===void 0&&(F=f(c()),N[_]=F),F}function f(S){let P=[],E=[],_=[];for(let R=0;R<n;R++)P[R]=0,E[R]=0,_[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:E,attributeDivisors:_,object:S,attributes:{},index:null}}function d(S,P,E,_){let R=r.attributes,N=P.attributes,F=0,Y=E.getAttributes();for(let G in Y)if(Y[G].location>=0){let Mt=R[G],It=N[G];if(It===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(It=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(It=S.instanceColor)),Mt===void 0||Mt.attribute!==It||It&&Mt.data!==It.data)return!0;F++}return r.attributesNum!==F||r.index!==_}function x(S,P,E,_){let R={},N=P.attributes,F=0,Y=E.getAttributes();for(let G in Y)if(Y[G].location>=0){let Mt=N[G];Mt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor));let It={};It.attribute=Mt,Mt&&Mt.data&&(It.data=Mt.data),R[G]=It,F++}r.attributes=R,r.attributesNum=F,r.index=_}function g(){let S=r.newAttributes;for(let P=0,E=S.length;P<E;P++)S[P]=0}function p(S){m(S,0)}function m(S,P){let E=r.newAttributes,_=r.enabledAttributes,R=r.attributeDivisors;E[S]=1,_[S]===0&&(e.enableVertexAttribArray(S),_[S]=1),R[S]!==P&&(e.vertexAttribDivisor(S,P),R[S]=P)}function y(){let S=r.newAttributes,P=r.enabledAttributes;for(let E=0,_=P.length;E<_;E++)P[E]!==S[E]&&(e.disableVertexAttribArray(E),P[E]=0)}function M(S,P,E,_,R,N,F){F===!0?e.vertexAttribIPointer(S,P,E,R,N):e.vertexAttribPointer(S,P,E,_,R,N)}function w(S,P,E,_){g();let R=_.attributes,N=E.getAttributes(),F=P.defaultAttributeValues;for(let Y in N){let G=N[Y];if(G.location>=0){let it=R[Y];if(it===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),it!==void 0){let Mt=it.normalized,It=it.itemSize,et=t.get(it);if(et===void 0)continue;let yt=et.buffer,Dt=et.type,$t=et.bytesPerElement,j=Dt===e.INT||Dt===e.UNSIGNED_INT||it.gpuType===Hl;if(it.isInterleavedBufferAttribute){let ot=it.data,Pt=ot.stride,Rt=it.offset;if(ot.isInstancedInterleavedBuffer){for(let xt=0;xt<G.locationSize;xt++)m(G.location+xt,ot.meshPerAttribute);S.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let xt=0;xt<G.locationSize;xt++)p(G.location+xt);e.bindBuffer(e.ARRAY_BUFFER,yt);for(let xt=0;xt<G.locationSize;xt++)M(G.location+xt,It/G.locationSize,Dt,Mt,Pt*$t,(Rt+It/G.locationSize*xt)*$t,j)}else{if(it.isInstancedBufferAttribute){for(let ot=0;ot<G.locationSize;ot++)m(G.location+ot,it.meshPerAttribute);S.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let ot=0;ot<G.locationSize;ot++)p(G.location+ot);e.bindBuffer(e.ARRAY_BUFFER,yt);for(let ot=0;ot<G.locationSize;ot++)M(G.location+ot,It/G.locationSize,Dt,Mt,It*$t,It/G.locationSize*ot*$t,j)}}else if(F!==void 0){let Mt=F[Y];if(Mt!==void 0)switch(Mt.length){case 2:e.vertexAttrib2fv(G.location,Mt);break;case 3:e.vertexAttrib3fv(G.location,Mt);break;case 4:e.vertexAttrib4fv(G.location,Mt);break;default:e.vertexAttrib1fv(G.location,Mt)}}}}y()}function L(){C();for(let S in i){let P=i[S];for(let E in P){let _=P[E];for(let R in _)u(_[R].object),delete _[R];delete P[E]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let P=i[S.id];for(let E in P){let _=P[E];for(let R in _)u(_[R].object),delete _[R];delete P[E]}delete i[S.id]}function I(S){for(let P in i){let E=i[P];if(E[S.id]===void 0)continue;let _=E[S.id];for(let R in _)u(_[R].object),delete _[R];delete E[S.id]}}function C(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function Av(e,t,n){let i;function s(l){i=l}function r(l,u){e.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,h){h!==0&&(e.drawArraysInstanced(i,l,u,h),n.update(u,i,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];n.update(d,i,1)}function c(l,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<l.length;x++)o(l[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let x=0;for(let g=0;g<h;g++)x+=u[g]*f[g];n.update(x,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Cv(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==ni&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let C=I===Io&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==bi&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Si&&!C)}function c(I){if(I==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),w=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,T=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:w,vertexTextures:L,maxSamples:T}}function Rv(e){let t=this,n=null,i=0,s=!1,r=!1,o=new Ni,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){n=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,m=e.get(h);if(!s||x===null||x.length===0||r&&!p)r?u(null):l();else{let y=r?0:i,M=y*4,w=m.clippingState||null;c.value=w,w=u(x,f,M,d);for(let L=0;L!==M;++L)w[L]=n[L];m.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,x){let g=h!==null?h.length:0,p=null;if(g!==0){if(p=c.value,x!==!0||p===null){let m=d+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,w=d;M!==g;++M,w+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(p,w),p[w+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function Iv(e){let t=new WeakMap;function n(o,a){return a===zl?o.mapping=gr:a===Bl&&(o.mapping=_r),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===zl||a===Bl)if(t.has(o)){let c=t.get(o).texture;return n(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new hl(c.height);return l.fromEquirectangularTexture(e,o),t.set(o,l),o.addEventListener("dispose",s),n(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var No=4,W0=[.125,.215,.35,.446,.526,.582],wr=20,Uf=new xr,X0=new Ht,Nf=null,Ff=0,Of=0,kf=!1,Sr=(1+Math.sqrt(5))/2,Uo=1/Sr,q0=[new z(-Sr,Uo,0),new z(Sr,Uo,0),new z(-Uo,0,Sr),new z(Uo,0,Sr),new z(0,Sr,-Uo),new z(0,Sr,Uo),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Pv=new z,Ah=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,s=100,r={}){let{size:o=256,position:a=Pv}=r;Nf=this._renderer.getRenderTarget(),Ff=this._renderer.getActiveCubeFace(),Of=this._renderer.getActiveMipmapLevel(),kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,a),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=J0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Z0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Nf,Ff,Of),this._renderer.xr.enabled=kf,t.scissorTest=!1,Th(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===gr||t.mapping===_r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nf=this._renderer.getRenderTarget(),Ff=this._renderer.getActiveCubeFace(),Of=this._renderer.getActiveMipmapLevel(),kf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:Io,format:ni,colorSpace:lr,depthBuffer:!1},s=Y0(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Y0(t,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lv(r)),this._blurMaterial=Dv(r,t,n)}return s}_compileMaterial(t){let n=new ke(this._lodPlanes[0],t);this._renderer.compile(n,Uf)}_sceneToCubeUV(t,n,i,s,r){let c=new sn(90,1,n,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(X0),h.toneMapping=fs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let g=new zi({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),p=new ke(new Mi,g),m=!1,y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,m=!0):(g.color.copy(X0),m=!0);for(let M=0;M<6;M++){let w=M%3;w===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):w===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let L=this._cubeSize;Th(s,w*L,M>2?L:0,L,L),h.setRenderTarget(s),m&&h.render(p,c),h.render(t,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=y}_textureToCubeUV(t,n){let i=this._renderer,s=t.mapping===gr||t.mapping===_r;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=J0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Z0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Th(n,0,0,3*c,2*c),i.setRenderTarget(n),i.render(o,Uf)}_applyPMREM(t){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=q0[(s-r-1)%q0.length];this._blur(t,r-1,r,o,a)}n.autoClear=i}_blur(t,n,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,n,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new ke(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*wr-1),g=r/x,p=isFinite(r)?1+Math.floor(u*g):wr;p>wr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${wr}`);let m=[],y=0;for(let I=0;I<wr;++I){let C=I/g,b=Math.exp(-C*C/2);m.push(b),I===0?y+=b:I<p&&(y+=2*b)}for(let I=0;I<m.length;I++)m[I]=m[I]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=x,f.mipInt.value=M-i;let w=this._sizeLods[s],L=3*w*(s>M-No?s-M+No:0),T=4*(this._cubeSize-w);Th(n,L,T,3*w,2*w),c.setRenderTarget(n),c.render(h,Uf)}};function Lv(e){let t=[],n=[],i=[],s=e,r=e-No+1+W0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);n.push(a);let c=1/a;o>e-No?c=W0[o-e+No-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,g=3,p=2,m=1,y=new Float32Array(g*x*d),M=new Float32Array(p*x*d),w=new Float32Array(m*x*d);for(let T=0;T<d;T++){let I=T%3*2/3-1,C=T>2?0:-1,b=[I,C,0,I+2/3,C,0,I+2/3,C+1,0,I,C,0,I+2/3,C+1,0,I,C+1,0];y.set(b,g*x*T),M.set(f,p*x*T);let S=[T,T,T,T,T,T];w.set(S,m*x*T)}let L=new fn;L.setAttribute("position",new un(y,g)),L.setAttribute("uv",new un(M,p)),L.setAttribute("faceIndex",new un(w,m)),t.push(L),s>No&&s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Y0(e,t,n){let i=new Fi(e,t,n);return i.texture.mapping=Qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Th(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Dv(e,t,n){let i=new Float32Array(wr),s=new z(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:wr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zf(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Z0(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zf(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function J0(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function Zf(){return`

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
	`}function Uv(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===zl||c===Bl,u=c===gr||c===_r;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return n===null&&(n=new Ah(e)),h=l?n.fromEquirectangular(a,h):n.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(n===null&&(n=new Ah(e)),h=l?n.fromEquirectangular(a):n.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function Nv(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&vo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Fv(e,t,n,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,n.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,n.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)t.update(f[d],e.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,x=h.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let M=0,w=y.length;M<w;M+=3){let L=y[M+0],T=y[M+1],I=y[M+2];f.push(L,T,T,I,I,L)}}else if(x!==void 0){let y=x.array;g=x.version;for(let M=0,w=y.length/3-1;M<w;M+=3){let L=M+0,T=M+1,I=M+2;f.push(L,T,T,I,I,L)}}else return;let p=new(Cf(f)?Ca:Aa)(f,1);p.version=g;let m=r.get(h);m&&t.remove(m),r.set(h,p)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Ov(e,t,n){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){e.drawElements(i,d,r,f*o),n.update(d,i,1)}function l(f,d,x){x!==0&&(e.drawElementsInstanced(i,d,r,f*o,x),n.update(d,i,x))}function u(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,x);let p=0;for(let m=0;m<x;m++)p+=d[m];n.update(p,i,1)}function h(f,d,x,g){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,g,0,x);let m=0;for(let y=0;y<x;y++)m+=d[y]*g[y];n.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function kv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(r/3);break;case e.LINES:n.lines+=a*(r/2);break;case e.LINE_STRIP:n.lines+=a*(r-1);break;case e.LINE_LOOP:n.lines+=a*r;break;case e.POINTS:n.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function zv(e,t,n){let i=new WeakMap,s=new xe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let b=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let w=a.attributes.position.count*M,L=1;w>t.maxTextureSize&&(L=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let T=new Float32Array(w*L*4*h),I=new wa(T,w,L,h);I.type=Si,I.needsUpdate=!0;let C=M*4;for(let S=0;S<h;S++){let P=p[S],E=m[S],_=y[S],R=w*L*4*S;for(let N=0;N<P.count;N++){let F=N*C;d===!0&&(s.fromBufferAttribute(P,N),T[R+F+0]=s.x,T[R+F+1]=s.y,T[R+F+2]=s.z,T[R+F+3]=0),x===!0&&(s.fromBufferAttribute(E,N),T[R+F+4]=s.x,T[R+F+5]=s.y,T[R+F+6]=s.z,T[R+F+7]=0),g===!0&&(s.fromBufferAttribute(_,N),T[R+F+8]=s.x,T[R+F+9]=s.y,T[R+F+10]=s.z,T[R+F+11]=_.itemSize===4?s.w:1)}}f={count:h,texture:I,size:new vt(w,L)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let x=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(e,"morphTargetBaseInfluence",x),c.getUniforms().setValue(e,"morphTargetInfluences",l)}c.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:r}}function Bv(e,t,n,i){let s=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),n.remove(l.instanceMatrix),l.instanceColor!==null&&n.remove(l.instanceColor)}return{update:r,dispose:o}}var pm=new yn,$0=new Na(1,1),mm=new wa,xm=new cl,gm=new Ia,K0=[],j0=[],Q0=new Float32Array(16),tm=new Float32Array(9),em=new Float32Array(4);function Oo(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=K0[s];if(r===void 0&&(r=new Float32Array(s),K0[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(r,a)}return r}function Ge(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function We(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Rh(e,t){let n=j0[t];n===void 0&&(n=new Int32Array(t),j0[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Vv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Hv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ge(n,t))return;e.uniform2fv(this.addr,t),We(n,t)}}function Gv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ge(n,t))return;e.uniform3fv(this.addr,t),We(n,t)}}function Wv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ge(n,t))return;e.uniform4fv(this.addr,t),We(n,t)}}function Xv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ge(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),We(n,t)}else{if(Ge(n,i))return;em.set(i),e.uniformMatrix2fv(this.addr,!1,em),We(n,i)}}function qv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ge(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),We(n,t)}else{if(Ge(n,i))return;tm.set(i),e.uniformMatrix3fv(this.addr,!1,tm),We(n,i)}}function Yv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Ge(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),We(n,t)}else{if(Ge(n,i))return;Q0.set(i),e.uniformMatrix4fv(this.addr,!1,Q0),We(n,i)}}function Zv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Jv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ge(n,t))return;e.uniform2iv(this.addr,t),We(n,t)}}function $v(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ge(n,t))return;e.uniform3iv(this.addr,t),We(n,t)}}function Kv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ge(n,t))return;e.uniform4iv(this.addr,t),We(n,t)}}function jv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Qv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ge(n,t))return;e.uniform2uiv(this.addr,t),We(n,t)}}function ty(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ge(n,t))return;e.uniform3uiv(this.addr,t),We(n,t)}}function ey(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ge(n,t))return;e.uniform4uiv(this.addr,t),We(n,t)}}function ny(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?($0.compareFunction=Tf,r=$0):r=pm,n.setTexture2D(t||r,s)}function iy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||xm,s)}function sy(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(t||gm,s)}function ry(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||mm,s)}function oy(e){switch(e){case 5126:return Vv;case 35664:return Hv;case 35665:return Gv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return Zv;case 35667:case 35671:return Jv;case 35668:case 35672:return $v;case 35669:case 35673:return Kv;case 5125:return jv;case 36294:return Qv;case 36295:return ty;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}function ay(e,t){e.uniform1fv(this.addr,t)}function cy(e,t){let n=Oo(t,this.size,2);e.uniform2fv(this.addr,n)}function ly(e,t){let n=Oo(t,this.size,3);e.uniform3fv(this.addr,n)}function hy(e,t){let n=Oo(t,this.size,4);e.uniform4fv(this.addr,n)}function uy(e,t){let n=Oo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fy(e,t){let n=Oo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dy(e,t){let n=Oo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function py(e,t){e.uniform1iv(this.addr,t)}function my(e,t){e.uniform2iv(this.addr,t)}function xy(e,t){e.uniform3iv(this.addr,t)}function gy(e,t){e.uniform4iv(this.addr,t)}function _y(e,t){e.uniform1uiv(this.addr,t)}function vy(e,t){e.uniform2uiv(this.addr,t)}function yy(e,t){e.uniform3uiv(this.addr,t)}function My(e,t){e.uniform4uiv(this.addr,t)}function by(e,t,n){let i=this.cache,s=t.length,r=Rh(n,s);Ge(i,r)||(e.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)n.setTexture2D(t[o]||pm,r[o])}function Sy(e,t,n){let i=this.cache,s=t.length,r=Rh(n,s);Ge(i,r)||(e.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)n.setTexture3D(t[o]||xm,r[o])}function wy(e,t,n){let i=this.cache,s=t.length,r=Rh(n,s);Ge(i,r)||(e.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)n.setTextureCube(t[o]||gm,r[o])}function Ty(e,t,n){let i=this.cache,s=t.length,r=Rh(n,s);Ge(i,r)||(e.uniform1iv(this.addr,r),We(i,r));for(let o=0;o!==s;++o)n.setTexture2DArray(t[o]||mm,r[o])}function Ey(e){switch(e){case 5126:return ay;case 35664:return cy;case 35665:return ly;case 35666:return hy;case 35674:return uy;case 35675:return fy;case 35676:return dy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return xy;case 35669:case 35673:return gy;case 5125:return _y;case 36294:return vy;case 36295:return yy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ty}}var Bf=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=oy(n.type)}},Vf=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Ey(n.type)}},Hf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,n[a.id],i)}}},zf=/(\w+)(\])?(\[|\.)?/g;function nm(e,t){e.seq.push(t),e.map[t.id]=t}function Ay(e,t,n){let i=e.name,s=i.length;for(zf.lastIndex=0;;){let r=zf.exec(i),o=zf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){nm(n,l===void 0?new Bf(a,e,t):new Vf(a,e,t));break}else{let h=n.map[a];h===void 0&&(h=new Hf(a),nm(n,h)),n=h}}}var Fo=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(n,s),o=t.getUniformLocation(n,r.name);Ay(r,o,this)}}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,o=n.length;r!==o;++r){let a=n[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in n&&i.push(o)}return i}};function im(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Cy=37297,Ry=0;function Iy(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var sm=new Kt;function Py(e){ce._getMatrix(sm,ce.workingColorSpace,e);let t=`mat3( ${sm.elements.map(n=>n.toFixed(4))} )`;switch(ce.getTransfer(e)){case Ma:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function rm(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Iy(e.getShaderSource(t),a)}else return r}function Ly(e,t){let n=Py(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Dy(e,t){let n;switch(t){case g0:n="Linear";break;case _0:n="Reinhard";break;case v0:n="Cineon";break;case y0:n="ACESFilmic";break;case b0:n="AgX";break;case S0:n="Neutral";break;case M0:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Eh=new z;function Uy(){ce.getLuminanceCoefficients(Eh);let e=Eh.x.toFixed(4),t=Eh.y.toFixed(4),n=Eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ny(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rc).join(`
`)}function Fy(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Oy(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),o=r.name,a=1;r.type===e.FLOAT_MAT2&&(a=2),r.type===e.FLOAT_MAT3&&(a=3),r.type===e.FLOAT_MAT4&&(a=4),n[o]={type:r.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function rc(e){return e!==""}function om(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function am(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gf(e){return e.replace(ky,By)}var zy=new Map;function By(e,t){let n=Qt[t];if(n===void 0){let i=zy.get(t);if(i!==void 0)n=Qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gf(n)}var Vy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cm(e){return e.replace(Vy,Hy)}function Hy(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lm(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Gy(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===$a?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===$p?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function Wy(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case gr:case _r:t="ENVMAP_TYPE_CUBE";break;case Qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xy(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case _r:t="ENVMAP_MODE_REFRACTION";break}return t}function qy(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case ja:t="ENVMAP_BLENDING_MULTIPLY";break;case m0:t="ENVMAP_BLENDING_MIX";break;case x0:t="ENVMAP_BLENDING_ADD";break}return t}function Yy(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Zy(e,t,n,i){let s=e.getContext(),r=n.defines,o=n.vertexShader,a=n.fragmentShader,c=Gy(n),l=Wy(n),u=Xy(n),h=qy(n),f=Yy(n),d=Ny(n),x=Fy(r),g=s.createProgram(),p,m,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(rc).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x].filter(rc).join(`
`),m.length>0&&(m+=`
`)):(p=[lm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rc).join(`
`),m=[lm(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,x,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==fs?"#define TONE_MAPPING":"",n.toneMapping!==fs?Qt.tonemapping_pars_fragment:"",n.toneMapping!==fs?Dy("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Ly("linearToOutputTexel",n.outputColorSpace),Uy(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(rc).join(`
`)),o=Gf(o),o=om(o,n),o=am(o,n),a=Gf(a),a=om(a,n),a=am(a,n),o=cm(o),a=cm(a),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",n.glslVersion===Ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=y+p+o,w=y+m+a,L=im(s,s.VERTEX_SHADER,M),T=im(s,s.FRAGMENT_SHADER,w);s.attachShader(g,L),s.attachShader(g,T),n.index0AttributeName!==void 0?s.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function I(P){if(e.debug.checkShaderErrors){let E=s.getProgramInfoLog(g)||"",_=s.getShaderInfoLog(L)||"",R=s.getShaderInfoLog(T)||"",N=E.trim(),F=_.trim(),Y=R.trim(),G=!0,it=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,g,L,T);else{let Mt=rm(s,L,"vertex"),It=rm(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+Mt+`
`+It)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||Y==="")&&(it=!1);it&&(P.diagnostics={runnable:G,programLog:N,vertexShader:{log:F,prefix:p},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(L),s.deleteShader(T),C=new Fo(s,g),b=Oy(s,g)}let C;this.getUniforms=function(){return C===void 0&&I(this),C};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Cy)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ry++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=L,this.fragmentShader=T,this}var Jy=0,Wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let n=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Xf(t),n.set(t,i)),i}},Xf=class{constructor(t){this.id=Jy++,this.code=t,this.usedTimes=0}};function $y(e,t,n,i,s,r,o){let a=new Ea,c=new Wf,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,S,P,E,_){let R=E.fog,N=_.geometry,F=b.isMeshStandardMaterial?E.environment:null,Y=(b.isMeshStandardMaterial?n:t).get(b.envMap||F),G=Y&&Y.mapping===Qa?Y.image.height:null,it=x[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let Mt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,It=Mt!==void 0?Mt.length:0,et=0;N.morphAttributes.position!==void 0&&(et=1),N.morphAttributes.normal!==void 0&&(et=2),N.morphAttributes.color!==void 0&&(et=3);let yt,Dt,$t,j;if(it){let pe=Hi[it];yt=pe.vertexShader,Dt=pe.fragmentShader}else yt=b.vertexShader,Dt=b.fragmentShader,c.update(b),$t=c.getVertexShaderID(b),j=c.getFragmentShaderID(b);let ot=e.getRenderTarget(),Pt=e.state.buffers.depth.getReversed(),Rt=_.isInstancedMesh===!0,xt=_.isBatchedMesh===!0,Zt=!!b.map,te=!!b.matcap,O=!!Y,at=!!b.aoMap,K=!!b.lightMap,Q=!!b.bumpMap,tt=!!b.normalMap,dt=!!b.displacementMap,nt=!!b.emissiveMap,gt=!!b.metalnessMap,Vt=!!b.roughnessMap,qt=b.anisotropy>0,U=b.clearcoat>0,A=b.dispersion>0,q=b.iridescence>0,$=b.sheen>0,B=b.transmission>0,H=qt&&!!b.anisotropyMap,st=U&&!!b.clearcoatMap,ct=U&&!!b.clearcoatNormalMap,wt=U&&!!b.clearcoatRoughnessMap,Tt=q&&!!b.iridescenceMap,lt=q&&!!b.iridescenceThicknessMap,St=$&&!!b.sheenColorMap,Xt=$&&!!b.sheenRoughnessMap,Ot=!!b.specularMap,Et=!!b.specularColorMap,jt=!!b.specularIntensityMap,V=B&&!!b.transmissionMap,ft=B&&!!b.thicknessMap,_t=!!b.gradientMap,Ut=!!b.alphaMap,ht=b.alphaTest>0,rt=!!b.alphaHash,Ft=!!b.extensions,Jt=fs;b.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Jt=e.toneMapping);let be={shaderID:it,shaderType:b.type,shaderName:b.name,vertexShader:yt,fragmentShader:Dt,defines:b.defines,customVertexShaderID:$t,customFragmentShaderID:j,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:xt,batchingColor:xt&&_._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&_.instanceColor!==null,instancingMorph:Rt&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?e.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:lr,alphaToCoverage:!!b.alphaToCoverage,map:Zt,matcap:te,envMap:O,envMapMode:O&&Y.mapping,envMapCubeUVHeight:G,aoMap:at,lightMap:K,bumpMap:Q,normalMap:tt,displacementMap:f&&dt,emissiveMap:nt,normalMapObjectSpace:tt&&b.normalMapType===A0,normalMapTangentSpace:tt&&b.normalMapType===Sh,metalnessMap:gt,roughnessMap:Vt,anisotropy:qt,anisotropyMap:H,clearcoat:U,clearcoatMap:st,clearcoatNormalMap:ct,clearcoatRoughnessMap:wt,dispersion:A,iridescence:q,iridescenceMap:Tt,iridescenceThicknessMap:lt,sheen:$,sheenColorMap:St,sheenRoughnessMap:Xt,specularMap:Ot,specularColorMap:Et,specularIntensityMap:jt,transmission:B,transmissionMap:V,thicknessMap:ft,gradientMap:_t,opaque:b.transparent===!1&&b.blending===as&&b.alphaToCoverage===!1,alphaMap:Ut,alphaTest:ht,alphaHash:rt,combine:b.combine,mapUv:Zt&&g(b.map.channel),aoMapUv:at&&g(b.aoMap.channel),lightMapUv:K&&g(b.lightMap.channel),bumpMapUv:Q&&g(b.bumpMap.channel),normalMapUv:tt&&g(b.normalMap.channel),displacementMapUv:dt&&g(b.displacementMap.channel),emissiveMapUv:nt&&g(b.emissiveMap.channel),metalnessMapUv:gt&&g(b.metalnessMap.channel),roughnessMapUv:Vt&&g(b.roughnessMap.channel),anisotropyMapUv:H&&g(b.anisotropyMap.channel),clearcoatMapUv:st&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:ct&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:St&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&g(b.sheenRoughnessMap.channel),specularMapUv:Ot&&g(b.specularMap.channel),specularColorMapUv:Et&&g(b.specularColorMap.channel),specularIntensityMapUv:jt&&g(b.specularIntensityMap.channel),transmissionMapUv:V&&g(b.transmissionMap.channel),thicknessMapUv:ft&&g(b.thicknessMap.channel),alphaMapUv:Ut&&g(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(tt||qt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!N.attributes.uv&&(Zt||Ut),fog:!!R,useFog:b.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Pt,skinning:_.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Jt,decodeVideoTexture:Zt&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:nt&&b.emissiveMap.isVideoTexture===!0&&ce.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Vi,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ft&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&b.extensions.multiDraw===!0||xt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return be.vertexUv1s=l.has(1),be.vertexUv2s=l.has(2),be.vertexUv3s=l.has(3),l.clear(),be}function m(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)S.push(P),S.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(S,b),M(S,b),S.push(e.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function w(b){let S=x[b.type],P;if(S){let E=Hi[S];P=k0.clone(E.uniforms)}else P=b.uniforms;return P}function L(b,S){let P;for(let E=0,_=u.length;E<_;E++){let R=u[E];if(R.cacheKey===S){P=R,++P.usedTimes;break}}return P===void 0&&(P=new Zy(e,S,b,r),u.push(P)),P}function T(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function I(b){c.remove(b)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:w,acquireProgram:L,releaseProgram:T,releaseShaderCache:I,programs:u,dispose:C}}function Ky(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function s(o,a,c){e.get(o)[a]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function jy(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function hm(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function um(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function o(h,f,d,x,g,p){let m=e[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:g,group:p},e[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=g,m.group=p),t++,m}function a(h,f,d,x,g,p){let m=o(h,f,d,x,g,p);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):n.push(m)}function c(h,f,d,x,g,p){let m=o(h,f,d,x,g,p);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):n.unshift(m)}function l(h,f){n.length>1&&n.sort(h||jy),i.length>1&&i.sort(f||hm),s.length>1&&s.sort(f||hm)}function u(){for(let h=t,f=e.length;h<f;h++){let d=e[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function Qy(){let e=new WeakMap;function t(i,s){let r=e.get(i),o;return r===void 0?(o=new um,e.set(i,[o])):s>=r.length?(o=new um,r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function t2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new z,color:new Ht};break;case"SpotLight":n={position:new z,direction:new z,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":n={color:new Ht,position:new z,halfWidth:new z,halfHeight:new z};break}return e[t.id]=n,n}}}function e2(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var n2=0;function i2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function s2(e){let t=new t2,n=e2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new z);let s=new z,r=new _e,o=new _e;function a(l){let u=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,x=0,g=0,p=0,m=0,y=0,M=0,w=0,L=0,T=0,I=0;l.sort(i2);for(let b=0,S=l.length;b<S;b++){let P=l[b],E=P.color,_=P.intensity,R=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=E.r*_,h+=E.g*_,f+=E.b*_;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],_);I++}else if(P.isDirectionalLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Y=P.shadow,G=n.get(P);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=N,i.directionalShadowMatrix[d]=P.shadow.matrix,y++}i.directional[d]=F,d++}else if(P.isSpotLight){let F=t.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(E).multiplyScalar(_),F.distance=R,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[g]=F;let Y=P.shadow;if(P.map&&(i.spotLightMap[L]=P.map,L++,Y.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[g]=Y.matrix,P.castShadow){let G=n.get(P);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,i.spotShadow[g]=G,i.spotShadowMap[g]=N,w++}g++}else if(P.isRectAreaLight){let F=t.get(P);F.color.copy(E).multiplyScalar(_),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[p]=F,p++}else if(P.isPointLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let Y=P.shadow,G=n.get(P);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,i.pointShadow[x]=G,i.pointShadowMap[x]=N,i.pointShadowMatrix[x]=P.shadow.matrix,M++}i.point[x]=F,x++}else if(P.isHemisphereLight){let F=t.get(P);F.skyColor.copy(P.color).multiplyScalar(_),F.groundColor.copy(P.groundColor).multiplyScalar(_),i.hemi[m]=F,m++}}p>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==x||C.spotLength!==g||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==M||C.numSpotShadows!==w||C.numSpotMaps!==L||C.numLightProbes!==I)&&(i.directional.length=d,i.spot.length=g,i.rectArea.length=p,i.point.length=x,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=w+L-T,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=I,C.directionalLength=d,C.pointLength=x,C.spotLength=g,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=M,C.numSpotShadows=w,C.numSpotMaps=L,C.numLightProbes=I,i.version=n2++)}function c(l,u){let h=0,f=0,d=0,x=0,g=0,p=u.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let M=l[m];if(M.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),h++}else if(M.isSpotLight){let w=i.spot[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(M.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:i}}function fm(e){let t=new s2(e),n=[],i=[];function s(u){l.camera=u,n.length=0,i.length=0}function r(u){n.push(u)}function o(u){i.push(u)}function a(){t.setup(n)}function c(u){t.setupView(n,u)}let l={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function r2(e){let t=new WeakMap;function n(s,r=0){let o=t.get(s),a;return o===void 0?(a=new fm(e),t.set(s,[a])):r>=o.length?(a=new fm(e),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:n,dispose:i}}var o2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a2=`uniform sampler2D shadow_pass;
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
}`;function c2(e,t,n){let i=new bo,s=new vt,r=new vt,o=new xe,a=new vl({depthPacking:E0}),c=new yl,l={},u=n.maxTextureSize,h={[os]:on,[on]:os,[Vi]:Vi},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:o2,fragmentShader:a2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new fn;x.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ke(x,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$a;let m=this.type;this.render=function(T,I,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let b=e.getRenderTarget(),S=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),E=e.state;E.setBlending(us),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let _=m!==Bi&&this.type===Bi,R=m===Bi&&this.type!==Bi;for(let N=0,F=T.length;N<F;N++){let Y=T[N],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let it=G.getFrameExtents();if(s.multiply(it),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/it.x),s.x=r.x*it.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/it.y),s.y=r.y*it.y,G.mapSize.y=r.y)),G.map===null||_===!0||R===!0){let It=this.type!==Bi?{minFilter:An,magFilter:An}:{};G.map!==null&&G.map.dispose(),G.map=new Fi(s.x,s.y,It),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}e.setRenderTarget(G.map),e.clear();let Mt=G.getViewportCount();for(let It=0;It<Mt;It++){let et=G.getViewport(It);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),E.viewport(o),G.updateMatrices(Y,It),i=G.getFrustum(),w(I,C,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===Bi&&y(G,C),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,e.setRenderTarget(b,S,P)};function y(T,I){let C=t.update(g);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Fi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(I,null,C,f,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(I,null,C,d,g,null)}function M(T,I,C,b){let S=null,P=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?c:a,e.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let E=S.uuid,_=I.uuid,R=l[E];R===void 0&&(R={},l[E]=R);let N=R[_];N===void 0&&(N=S.clone(),R[_]=N,I.addEventListener("dispose",L)),S=N}if(S.visible=I.visible,S.wireframe=I.wireframe,b===Bi?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:h[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let E=e.properties.get(S);E.light=C}return S}function w(T,I,C,b,S){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Bi)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let _=t.update(T),R=T.material;if(Array.isArray(R)){let N=_.groups;for(let F=0,Y=N.length;F<Y;F++){let G=N[F],it=R[G.materialIndex];if(it&&it.visible){let Mt=M(T,it,b,S);T.onBeforeShadow(e,T,I,C,_,Mt,G),e.renderBufferDirect(C,null,_,Mt,T,G),T.onAfterShadow(e,T,I,C,_,Mt,G)}}}else if(R.visible){let N=M(T,R,b,S);T.onBeforeShadow(e,T,I,C,_,N,null),e.renderBufferDirect(C,null,_,N,T,null),T.onAfterShadow(e,T,I,C,_,N,null)}}let E=T.children;for(let _=0,R=E.length;_<R;_++)w(E[_],I,C,b,S)}function L(T){T.target.removeEventListener("dispose",L);for(let C in l){let b=l[C],S=T.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var l2={[Ll]:Dl,[Ul]:Ol,[Nl]:kl,[cr]:Fl,[Dl]:Ll,[Ol]:Ul,[kl]:Nl,[Fl]:cr};function h2(e,t){function n(){let V=!1,ft=new xe,_t=null,Ut=new xe(0,0,0,0);return{setMask:function(ht){_t!==ht&&!V&&(e.colorMask(ht,ht,ht,ht),_t=ht)},setLocked:function(ht){V=ht},setClear:function(ht,rt,Ft,Jt,be){be===!0&&(ht*=Jt,rt*=Jt,Ft*=Jt),ft.set(ht,rt,Ft,Jt),Ut.equals(ft)===!1&&(e.clearColor(ht,rt,Ft,Jt),Ut.copy(ft))},reset:function(){V=!1,_t=null,Ut.set(-1,0,0,0)}}}function i(){let V=!1,ft=!1,_t=null,Ut=null,ht=null;return{setReversed:function(rt){if(ft!==rt){let Ft=t.get("EXT_clip_control");rt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),ft=rt;let Jt=ht;ht=null,this.setClear(Jt)}},getReversed:function(){return ft},setTest:function(rt){rt?ot(e.DEPTH_TEST):Pt(e.DEPTH_TEST)},setMask:function(rt){_t!==rt&&!V&&(e.depthMask(rt),_t=rt)},setFunc:function(rt){if(ft&&(rt=l2[rt]),Ut!==rt){switch(rt){case Ll:e.depthFunc(e.NEVER);break;case Dl:e.depthFunc(e.ALWAYS);break;case Ul:e.depthFunc(e.LESS);break;case cr:e.depthFunc(e.LEQUAL);break;case Nl:e.depthFunc(e.EQUAL);break;case Fl:e.depthFunc(e.GEQUAL);break;case Ol:e.depthFunc(e.GREATER);break;case kl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ut=rt}},setLocked:function(rt){V=rt},setClear:function(rt){ht!==rt&&(ft&&(rt=1-rt),e.clearDepth(rt),ht=rt)},reset:function(){V=!1,_t=null,Ut=null,ht=null,ft=!1}}}function s(){let V=!1,ft=null,_t=null,Ut=null,ht=null,rt=null,Ft=null,Jt=null,be=null;return{setTest:function(pe){V||(pe?ot(e.STENCIL_TEST):Pt(e.STENCIL_TEST))},setMask:function(pe){ft!==pe&&!V&&(e.stencilMask(pe),ft=pe)},setFunc:function(pe,Ji,Ri){(_t!==pe||Ut!==Ji||ht!==Ri)&&(e.stencilFunc(pe,Ji,Ri),_t=pe,Ut=Ji,ht=Ri)},setOp:function(pe,Ji,Ri){(rt!==pe||Ft!==Ji||Jt!==Ri)&&(e.stencilOp(pe,Ji,Ri),rt=pe,Ft=Ji,Jt=Ri)},setLocked:function(pe){V=pe},setClear:function(pe){be!==pe&&(e.clearStencil(pe),be=pe)},reset:function(){V=!1,ft=null,_t=null,Ut=null,ht=null,rt=null,Ft=null,Jt=null,be=null}}}let r=new n,o=new i,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],x=null,g=!1,p=null,m=null,y=null,M=null,w=null,L=null,T=null,I=new Ht(0,0,0),C=0,b=!1,S=null,P=null,E=null,_=null,R=null,N=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Y=0,G=e.getParameter(e.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=Y>=2);let it=null,Mt={},It=e.getParameter(e.SCISSOR_BOX),et=e.getParameter(e.VIEWPORT),yt=new xe().fromArray(It),Dt=new xe().fromArray(et);function $t(V,ft,_t,Ut){let ht=new Uint8Array(4),rt=e.createTexture();e.bindTexture(V,rt),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(V,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ft=0;Ft<_t;Ft++)V===e.TEXTURE_3D||V===e.TEXTURE_2D_ARRAY?e.texImage3D(ft,0,e.RGBA,1,1,Ut,0,e.RGBA,e.UNSIGNED_BYTE,ht):e.texImage2D(ft+Ft,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ht);return rt}let j={};j[e.TEXTURE_2D]=$t(e.TEXTURE_2D,e.TEXTURE_2D,1),j[e.TEXTURE_CUBE_MAP]=$t(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[e.TEXTURE_2D_ARRAY]=$t(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),j[e.TEXTURE_3D]=$t(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ot(e.DEPTH_TEST),o.setFunc(cr),Q(!1),tt(pf),ot(e.CULL_FACE),at(us);function ot(V){u[V]!==!0&&(e.enable(V),u[V]=!0)}function Pt(V){u[V]!==!1&&(e.disable(V),u[V]=!1)}function Rt(V,ft){return h[V]!==ft?(e.bindFramebuffer(V,ft),h[V]=ft,V===e.DRAW_FRAMEBUFFER&&(h[e.FRAMEBUFFER]=ft),V===e.FRAMEBUFFER&&(h[e.DRAW_FRAMEBUFFER]=ft),!0):!1}function xt(V,ft){let _t=d,Ut=!1;if(V){_t=f.get(ft),_t===void 0&&(_t=[],f.set(ft,_t));let ht=V.textures;if(_t.length!==ht.length||_t[0]!==e.COLOR_ATTACHMENT0){for(let rt=0,Ft=ht.length;rt<Ft;rt++)_t[rt]=e.COLOR_ATTACHMENT0+rt;_t.length=ht.length,Ut=!0}}else _t[0]!==e.BACK&&(_t[0]=e.BACK,Ut=!0);Ut&&e.drawBuffers(_t)}function Zt(V){return x!==V?(e.useProgram(V),x=V,!0):!1}let te={[Ds]:e.FUNC_ADD,[jp]:e.FUNC_SUBTRACT,[Qp]:e.FUNC_REVERSE_SUBTRACT};te[t0]=e.MIN,te[e0]=e.MAX;let O={[n0]:e.ZERO,[i0]:e.ONE,[s0]:e.SRC_COLOR,[nl]:e.SRC_ALPHA,[h0]:e.SRC_ALPHA_SATURATE,[c0]:e.DST_COLOR,[o0]:e.DST_ALPHA,[r0]:e.ONE_MINUS_SRC_COLOR,[il]:e.ONE_MINUS_SRC_ALPHA,[l0]:e.ONE_MINUS_DST_COLOR,[a0]:e.ONE_MINUS_DST_ALPHA,[u0]:e.CONSTANT_COLOR,[f0]:e.ONE_MINUS_CONSTANT_COLOR,[d0]:e.CONSTANT_ALPHA,[p0]:e.ONE_MINUS_CONSTANT_ALPHA};function at(V,ft,_t,Ut,ht,rt,Ft,Jt,be,pe){if(V===us){g===!0&&(Pt(e.BLEND),g=!1);return}if(g===!1&&(ot(e.BLEND),g=!0),V!==Kp){if(V!==p||pe!==b){if((m!==Ds||w!==Ds)&&(e.blendEquation(e.FUNC_ADD),m=Ds,w=Ds),pe)switch(V){case as:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ka:e.blendFunc(e.ONE,e.ONE);break;case mf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case xf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case as:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ka:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case mf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,M=null,L=null,T=null,I.set(0,0,0),C=0,p=V,b=pe}return}ht=ht||ft,rt=rt||_t,Ft=Ft||Ut,(ft!==m||ht!==w)&&(e.blendEquationSeparate(te[ft],te[ht]),m=ft,w=ht),(_t!==y||Ut!==M||rt!==L||Ft!==T)&&(e.blendFuncSeparate(O[_t],O[Ut],O[rt],O[Ft]),y=_t,M=Ut,L=rt,T=Ft),(Jt.equals(I)===!1||be!==C)&&(e.blendColor(Jt.r,Jt.g,Jt.b,be),I.copy(Jt),C=be),p=V,b=!1}function K(V,ft){V.side===Vi?Pt(e.CULL_FACE):ot(e.CULL_FACE);let _t=V.side===on;ft&&(_t=!_t),Q(_t),V.blending===as&&V.transparent===!1?at(us):at(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ut=V.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),nt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ot(e.SAMPLE_ALPHA_TO_COVERAGE):Pt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Q(V){S!==V&&(V?e.frontFace(e.CW):e.frontFace(e.CCW),S=V)}function tt(V){V!==Zp?(ot(e.CULL_FACE),V!==P&&(V===pf?e.cullFace(e.BACK):V===Jp?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Pt(e.CULL_FACE),P=V}function dt(V){V!==E&&(F&&e.lineWidth(V),E=V)}function nt(V,ft,_t){V?(ot(e.POLYGON_OFFSET_FILL),(_!==ft||R!==_t)&&(e.polygonOffset(ft,_t),_=ft,R=_t)):Pt(e.POLYGON_OFFSET_FILL)}function gt(V){V?ot(e.SCISSOR_TEST):Pt(e.SCISSOR_TEST)}function Vt(V){V===void 0&&(V=e.TEXTURE0+N-1),it!==V&&(e.activeTexture(V),it=V)}function qt(V,ft,_t){_t===void 0&&(it===null?_t=e.TEXTURE0+N-1:_t=it);let Ut=Mt[_t];Ut===void 0&&(Ut={type:void 0,texture:void 0},Mt[_t]=Ut),(Ut.type!==V||Ut.texture!==ft)&&(it!==_t&&(e.activeTexture(_t),it=_t),e.bindTexture(V,ft||j[V]),Ut.type=V,Ut.texture=ft)}function U(){let V=Mt[it];V!==void 0&&V.type!==void 0&&(e.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function A(){try{e.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{e.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{e.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function B(){try{e.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function H(){try{e.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{e.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{e.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function wt(){try{e.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(){try{e.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{e.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(V){yt.equals(V)===!1&&(e.scissor(V.x,V.y,V.z,V.w),yt.copy(V))}function Xt(V){Dt.equals(V)===!1&&(e.viewport(V.x,V.y,V.z,V.w),Dt.copy(V))}function Ot(V,ft){let _t=l.get(ft);_t===void 0&&(_t=new WeakMap,l.set(ft,_t));let Ut=_t.get(V);Ut===void 0&&(Ut=e.getUniformBlockIndex(ft,V.name),_t.set(V,Ut))}function Et(V,ft){let Ut=l.get(ft).get(V);c.get(ft)!==Ut&&(e.uniformBlockBinding(ft,Ut,V.__bindingPointIndex),c.set(ft,Ut))}function jt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},it=null,Mt={},h={},f=new WeakMap,d=[],x=null,g=!1,p=null,m=null,y=null,M=null,w=null,L=null,T=null,I=new Ht(0,0,0),C=0,b=!1,S=null,P=null,E=null,_=null,R=null,yt.set(0,0,e.canvas.width,e.canvas.height),Dt.set(0,0,e.canvas.width,e.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ot,disable:Pt,bindFramebuffer:Rt,drawBuffers:xt,useProgram:Zt,setBlending:at,setMaterial:K,setFlipSided:Q,setCullFace:tt,setLineWidth:dt,setPolygonOffset:nt,setScissorTest:gt,activeTexture:Vt,bindTexture:qt,unbindTexture:U,compressedTexImage2D:A,compressedTexImage3D:q,texImage2D:Tt,texImage3D:lt,updateUBOMapping:Ot,uniformBlockBinding:Et,texStorage2D:ct,texStorage3D:wt,texSubImage2D:$,texSubImage3D:B,compressedTexSubImage2D:H,compressedTexSubImage3D:st,scissor:St,viewport:Xt,reset:jt}}function u2(e,t,n,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,A){return d?new OffscreenCanvas(U,A):Sa("canvas")}function g(U,A,q){let $=1,B=qt(U);if((B.width>q||B.height>q)&&($=q/Math.max(B.width,B.height)),$<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let H=Math.floor($*B.width),st=Math.floor($*B.height);h===void 0&&(h=x(H,st));let ct=A?x(H,st):h;return ct.width=H,ct.height=st,ct.getContext("2d").drawImage(U,0,0,H,st),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+H+"x"+st+")."),ct}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),U;return U}function p(U){return U.generateMipmaps}function m(U){e.generateMipmap(U)}function y(U){return U.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?e.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(U,A,q,$,B=!1){if(U!==null){if(e[U]!==void 0)return e[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let H=A;if(A===e.RED&&(q===e.FLOAT&&(H=e.R32F),q===e.HALF_FLOAT&&(H=e.R16F),q===e.UNSIGNED_BYTE&&(H=e.R8)),A===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(H=e.R8UI),q===e.UNSIGNED_SHORT&&(H=e.R16UI),q===e.UNSIGNED_INT&&(H=e.R32UI),q===e.BYTE&&(H=e.R8I),q===e.SHORT&&(H=e.R16I),q===e.INT&&(H=e.R32I)),A===e.RG&&(q===e.FLOAT&&(H=e.RG32F),q===e.HALF_FLOAT&&(H=e.RG16F),q===e.UNSIGNED_BYTE&&(H=e.RG8)),A===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(H=e.RG8UI),q===e.UNSIGNED_SHORT&&(H=e.RG16UI),q===e.UNSIGNED_INT&&(H=e.RG32UI),q===e.BYTE&&(H=e.RG8I),q===e.SHORT&&(H=e.RG16I),q===e.INT&&(H=e.RG32I)),A===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(H=e.RGB8UI),q===e.UNSIGNED_SHORT&&(H=e.RGB16UI),q===e.UNSIGNED_INT&&(H=e.RGB32UI),q===e.BYTE&&(H=e.RGB8I),q===e.SHORT&&(H=e.RGB16I),q===e.INT&&(H=e.RGB32I)),A===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(H=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(H=e.RGBA16UI),q===e.UNSIGNED_INT&&(H=e.RGBA32UI),q===e.BYTE&&(H=e.RGBA8I),q===e.SHORT&&(H=e.RGBA16I),q===e.INT&&(H=e.RGBA32I)),A===e.RGB&&(q===e.UNSIGNED_INT_5_9_9_9_REV&&(H=e.RGB9_E5),q===e.UNSIGNED_INT_10F_11F_11F_REV&&(H=e.R11F_G11F_B10F)),A===e.RGBA){let st=B?Ma:ce.getTransfer($);q===e.FLOAT&&(H=e.RGBA32F),q===e.HALF_FLOAT&&(H=e.RGBA16F),q===e.UNSIGNED_BYTE&&(H=st===ge?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT_4_4_4_4&&(H=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(H=e.RGB5_A1)}return(H===e.R16F||H===e.R32F||H===e.RG16F||H===e.RG32F||H===e.RGBA16F||H===e.RGBA32F)&&t.get("EXT_color_buffer_float"),H}function w(U,A){let q;return U?A===null||A===Bs||A===Po?q=e.DEPTH24_STENCIL8:A===Si?q=e.DEPTH32F_STENCIL8:A===Ro&&(q=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Bs||A===Po?q=e.DEPTH_COMPONENT24:A===Si?q=e.DEPTH_COMPONENT32F:A===Ro&&(q=e.DEPTH_COMPONENT16),q}function L(U,A){return p(U)===!0||U.isFramebufferTexture&&U.minFilter!==An&&U.minFilter!==vi?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function T(U){let A=U.target;A.removeEventListener("dispose",T),C(A),A.isVideoTexture&&u.delete(A)}function I(U){let A=U.target;A.removeEventListener("dispose",I),S(A)}function C(U){let A=i.get(U);if(A.__webglInit===void 0)return;let q=U.source,$=f.get(q);if($){let B=$[A.__cacheKey];B.usedTimes--,B.usedTimes===0&&b(U),Object.keys($).length===0&&f.delete(q)}i.remove(U)}function b(U){let A=i.get(U);e.deleteTexture(A.__webglTexture);let q=U.source,$=f.get(q);delete $[A.__cacheKey],o.memory.textures--}function S(U){let A=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let B=0;B<A.__webglFramebuffer[$].length;B++)e.deleteFramebuffer(A.__webglFramebuffer[$][B]);else e.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)e.deleteFramebuffer(A.__webglFramebuffer[$]);else e.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&e.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&e.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&e.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let q=U.textures;for(let $=0,B=q.length;$<B;$++){let H=i.get(q[$]);H.__webglTexture&&(e.deleteTexture(H.__webglTexture),o.memory.textures--),i.remove(q[$])}i.remove(U)}let P=0;function E(){P=0}function _(){let U=P;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),P+=1,U}function R(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function N(U,A){let q=i.get(U);if(U.isVideoTexture&&gt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&q.__version!==U.version){let $=U.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(q,U,A);return}}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+A)}function F(U,A){let q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){j(q,U,A);return}n.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+A)}function Y(U,A){let q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){j(q,U,A);return}n.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+A)}function G(U,A){let q=i.get(U);if(U.version>0&&q.__version!==U.version){ot(q,U,A);return}n.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+A)}let it={[cs]:e.REPEAT,[Ls]:e.CLAMP_TO_EDGE,[sl]:e.MIRRORED_REPEAT},Mt={[An]:e.NEAREST,[w0]:e.NEAREST_MIPMAP_NEAREST,[tc]:e.NEAREST_MIPMAP_LINEAR,[vi]:e.LINEAR,[Vl]:e.LINEAR_MIPMAP_NEAREST,[zs]:e.LINEAR_MIPMAP_LINEAR},It={[C0]:e.NEVER,[U0]:e.ALWAYS,[R0]:e.LESS,[Tf]:e.LEQUAL,[I0]:e.EQUAL,[D0]:e.GEQUAL,[P0]:e.GREATER,[L0]:e.NOTEQUAL};function et(U,A){if(A.type===Si&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===vi||A.magFilter===Vl||A.magFilter===tc||A.magFilter===zs||A.minFilter===vi||A.minFilter===Vl||A.minFilter===tc||A.minFilter===zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(U,e.TEXTURE_WRAP_S,it[A.wrapS]),e.texParameteri(U,e.TEXTURE_WRAP_T,it[A.wrapT]),(U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY)&&e.texParameteri(U,e.TEXTURE_WRAP_R,it[A.wrapR]),e.texParameteri(U,e.TEXTURE_MAG_FILTER,Mt[A.magFilter]),e.texParameteri(U,e.TEXTURE_MIN_FILTER,Mt[A.minFilter]),A.compareFunction&&(e.texParameteri(U,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(U,e.TEXTURE_COMPARE_FUNC,It[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===An||A.minFilter!==tc&&A.minFilter!==zs||A.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function yt(U,A){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",T));let $=A.source,B=f.get($);B===void 0&&(B={},f.set($,B));let H=R(A);if(H!==U.__cacheKey){B[H]===void 0&&(B[H]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,q=!0),B[H].usedTimes++;let st=B[U.__cacheKey];st!==void 0&&(B[U.__cacheKey].usedTimes--,st.usedTimes===0&&b(A)),U.__cacheKey=H,U.__webglTexture=B[H].texture}return q}function Dt(U,A,q){return Math.floor(Math.floor(U/q)/A)}function $t(U,A,q,$){let H=U.updateRanges;if(H.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,A.width,A.height,q,$,A.data);else{H.sort((lt,St)=>lt.start-St.start);let st=0;for(let lt=1;lt<H.length;lt++){let St=H[st],Xt=H[lt],Ot=St.start+St.count,Et=Dt(Xt.start,A.width,4),jt=Dt(St.start,A.width,4);Xt.start<=Ot+1&&Et===jt&&Dt(Xt.start+Xt.count-1,A.width,4)===Et?St.count=Math.max(St.count,Xt.start+Xt.count-St.start):(++st,H[st]=Xt)}H.length=st+1;let ct=e.getParameter(e.UNPACK_ROW_LENGTH),wt=e.getParameter(e.UNPACK_SKIP_PIXELS),Tt=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,A.width);for(let lt=0,St=H.length;lt<St;lt++){let Xt=H[lt],Ot=Math.floor(Xt.start/4),Et=Math.ceil(Xt.count/4),jt=Ot%A.width,V=Math.floor(Ot/A.width),ft=Et,_t=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,jt),e.pixelStorei(e.UNPACK_SKIP_ROWS,V),n.texSubImage2D(e.TEXTURE_2D,0,jt,V,ft,_t,q,$,A.data)}U.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ct),e.pixelStorei(e.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(e.UNPACK_SKIP_ROWS,Tt)}}function j(U,A,q){let $=e.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&($=e.TEXTURE_2D_ARRAY),A.isData3DTexture&&($=e.TEXTURE_3D);let B=yt(U,A),H=A.source;n.bindTexture($,U.__webglTexture,e.TEXTURE0+q);let st=i.get(H);if(H.version!==st.__version||B===!0){n.activeTexture(e.TEXTURE0+q);let ct=ce.getPrimaries(ce.workingColorSpace),wt=A.colorSpace===ds?null:ce.getPrimaries(A.colorSpace),Tt=A.colorSpace===ds||ct===wt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let lt=g(A.image,!1,s.maxTextureSize);lt=Vt(A,lt);let St=r.convert(A.format,A.colorSpace),Xt=r.convert(A.type),Ot=M(A.internalFormat,St,Xt,A.colorSpace,A.isVideoTexture);et($,A);let Et,jt=A.mipmaps,V=A.isVideoTexture!==!0,ft=st.__version===void 0||B===!0,_t=H.dataReady,Ut=L(A,lt);if(A.isDepthTexture)Ot=w(A.format===Lo,A.type),ft&&(V?n.texStorage2D(e.TEXTURE_2D,1,Ot,lt.width,lt.height):n.texImage2D(e.TEXTURE_2D,0,Ot,lt.width,lt.height,0,St,Xt,null));else if(A.isDataTexture)if(jt.length>0){V&&ft&&n.texStorage2D(e.TEXTURE_2D,Ut,Ot,jt[0].width,jt[0].height);for(let ht=0,rt=jt.length;ht<rt;ht++)Et=jt[ht],V?_t&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,Et.width,Et.height,St,Xt,Et.data):n.texImage2D(e.TEXTURE_2D,ht,Ot,Et.width,Et.height,0,St,Xt,Et.data);A.generateMipmaps=!1}else V?(ft&&n.texStorage2D(e.TEXTURE_2D,Ut,Ot,lt.width,lt.height),_t&&$t(A,lt,St,Xt)):n.texImage2D(e.TEXTURE_2D,0,Ot,lt.width,lt.height,0,St,Xt,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){V&&ft&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ut,Ot,jt[0].width,jt[0].height,lt.depth);for(let ht=0,rt=jt.length;ht<rt;ht++)if(Et=jt[ht],A.format!==ni)if(St!==null)if(V){if(_t)if(A.layerUpdates.size>0){let Ft=Df(Et.width,Et.height,A.format,A.type);for(let Jt of A.layerUpdates){let be=Et.data.subarray(Jt*Ft/Et.data.BYTES_PER_ELEMENT,(Jt+1)*Ft/Et.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,Jt,Et.width,Et.height,1,St,be)}A.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,0,Et.width,Et.height,lt.depth,St,Et.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ht,Ot,Et.width,Et.height,lt.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?_t&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,0,Et.width,Et.height,lt.depth,St,Xt,Et.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ht,Ot,Et.width,Et.height,lt.depth,0,St,Xt,Et.data)}else{V&&ft&&n.texStorage2D(e.TEXTURE_2D,Ut,Ot,jt[0].width,jt[0].height);for(let ht=0,rt=jt.length;ht<rt;ht++)Et=jt[ht],A.format!==ni?St!==null?V?_t&&n.compressedTexSubImage2D(e.TEXTURE_2D,ht,0,0,Et.width,Et.height,St,Et.data):n.compressedTexImage2D(e.TEXTURE_2D,ht,Ot,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?_t&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,Et.width,Et.height,St,Xt,Et.data):n.texImage2D(e.TEXTURE_2D,ht,Ot,Et.width,Et.height,0,St,Xt,Et.data)}else if(A.isDataArrayTexture)if(V){if(ft&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Ut,Ot,lt.width,lt.height,lt.depth),_t)if(A.layerUpdates.size>0){let ht=Df(lt.width,lt.height,A.format,A.type);for(let rt of A.layerUpdates){let Ft=lt.data.subarray(rt*ht/lt.data.BYTES_PER_ELEMENT,(rt+1)*ht/lt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,rt,lt.width,lt.height,1,St,Xt,Ft)}A.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,St,Xt,lt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ot,lt.width,lt.height,lt.depth,0,St,Xt,lt.data);else if(A.isData3DTexture)V?(ft&&n.texStorage3D(e.TEXTURE_3D,Ut,Ot,lt.width,lt.height,lt.depth),_t&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,St,Xt,lt.data)):n.texImage3D(e.TEXTURE_3D,0,Ot,lt.width,lt.height,lt.depth,0,St,Xt,lt.data);else if(A.isFramebufferTexture){if(ft)if(V)n.texStorage2D(e.TEXTURE_2D,Ut,Ot,lt.width,lt.height);else{let ht=lt.width,rt=lt.height;for(let Ft=0;Ft<Ut;Ft++)n.texImage2D(e.TEXTURE_2D,Ft,Ot,ht,rt,0,St,Xt,null),ht>>=1,rt>>=1}}else if(jt.length>0){if(V&&ft){let ht=qt(jt[0]);n.texStorage2D(e.TEXTURE_2D,Ut,Ot,ht.width,ht.height)}for(let ht=0,rt=jt.length;ht<rt;ht++)Et=jt[ht],V?_t&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,St,Xt,Et):n.texImage2D(e.TEXTURE_2D,ht,Ot,St,Xt,Et);A.generateMipmaps=!1}else if(V){if(ft){let ht=qt(lt);n.texStorage2D(e.TEXTURE_2D,Ut,Ot,ht.width,ht.height)}_t&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,St,Xt,lt)}else n.texImage2D(e.TEXTURE_2D,0,Ot,St,Xt,lt);p(A)&&m($),st.__version=H.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function ot(U,A,q){if(A.image.length!==6)return;let $=yt(U,A),B=A.source;n.bindTexture(e.TEXTURE_CUBE_MAP,U.__webglTexture,e.TEXTURE0+q);let H=i.get(B);if(B.version!==H.__version||$===!0){n.activeTexture(e.TEXTURE0+q);let st=ce.getPrimaries(ce.workingColorSpace),ct=A.colorSpace===ds?null:ce.getPrimaries(A.colorSpace),wt=A.colorSpace===ds||st===ct?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Tt=A.isCompressedTexture||A.image[0].isCompressedTexture,lt=A.image[0]&&A.image[0].isDataTexture,St=[];for(let rt=0;rt<6;rt++)!Tt&&!lt?St[rt]=g(A.image[rt],!0,s.maxCubemapSize):St[rt]=lt?A.image[rt].image:A.image[rt],St[rt]=Vt(A,St[rt]);let Xt=St[0],Ot=r.convert(A.format,A.colorSpace),Et=r.convert(A.type),jt=M(A.internalFormat,Ot,Et,A.colorSpace),V=A.isVideoTexture!==!0,ft=H.__version===void 0||$===!0,_t=B.dataReady,Ut=L(A,Xt);et(e.TEXTURE_CUBE_MAP,A);let ht;if(Tt){V&&ft&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ut,jt,Xt.width,Xt.height);for(let rt=0;rt<6;rt++){ht=St[rt].mipmaps;for(let Ft=0;Ft<ht.length;Ft++){let Jt=ht[Ft];A.format!==ni?Ot!==null?V?_t&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,0,0,Jt.width,Jt.height,Ot,Jt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,jt,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?_t&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,0,0,Jt.width,Jt.height,Ot,Et,Jt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft,jt,Jt.width,Jt.height,0,Ot,Et,Jt.data)}}}else{if(ht=A.mipmaps,V&&ft){ht.length>0&&Ut++;let rt=qt(St[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ut,jt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(lt){V?_t&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,St[rt].width,St[rt].height,Ot,Et,St[rt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,jt,St[rt].width,St[rt].height,0,Ot,Et,St[rt].data);for(let Ft=0;Ft<ht.length;Ft++){let be=ht[Ft].image[rt].image;V?_t&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,0,0,be.width,be.height,Ot,Et,be.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,jt,be.width,be.height,0,Ot,Et,be.data)}}else{V?_t&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Ot,Et,St[rt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,jt,Ot,Et,St[rt]);for(let Ft=0;Ft<ht.length;Ft++){let Jt=ht[Ft];V?_t&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,0,0,Ot,Et,Jt.image[rt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ft+1,jt,Ot,Et,Jt.image[rt])}}}p(A)&&m(e.TEXTURE_CUBE_MAP),H.__version=B.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Pt(U,A,q,$,B,H){let st=r.convert(q.format,q.colorSpace),ct=r.convert(q.type),wt=M(q.internalFormat,st,ct,q.colorSpace),Tt=i.get(A),lt=i.get(q);if(lt.__renderTarget=A,!Tt.__hasExternalTextures){let St=Math.max(1,A.width>>H),Xt=Math.max(1,A.height>>H);B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY?n.texImage3D(B,H,wt,St,Xt,A.depth,0,st,ct,null):n.texImage2D(B,H,wt,St,Xt,0,st,ct,null)}n.bindFramebuffer(e.FRAMEBUFFER,U),nt(A)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,B,lt.__webglTexture,0,dt(A)):(B===e.TEXTURE_2D||B>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,$,B,lt.__webglTexture,H),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Rt(U,A,q){if(e.bindRenderbuffer(e.RENDERBUFFER,U),A.depthBuffer){let $=A.depthTexture,B=$&&$.isDepthTexture?$.type:null,H=w(A.stencilBuffer,B),st=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ct=dt(A);nt(A)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ct,H,A.width,A.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,ct,H,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,H,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,st,e.RENDERBUFFER,U)}else{let $=A.textures;for(let B=0;B<$.length;B++){let H=$[B],st=r.convert(H.format,H.colorSpace),ct=r.convert(H.type),wt=M(H.internalFormat,st,ct,H.colorSpace),Tt=dt(A);q&&nt(A)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Tt,wt,A.width,A.height):nt(A)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Tt,wt,A.width,A.height):e.renderbufferStorage(e.RENDERBUFFER,wt,A.width,A.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xt(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(A.depthTexture);$.__renderTarget=A,(!$.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),N(A.depthTexture,0);let B=$.__webglTexture,H=dt(A);if(A.depthTexture.format===go)nt(A)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,B,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,B,0);else if(A.depthTexture.format===Lo)nt(A)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,B,0,H):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function Zt(U){let A=i.get(U),q=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let $=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),$){let B=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,$.removeEventListener("dispose",B)};$.addEventListener("dispose",B),A.__depthDisposeCallback=B}A.__boundDepthTexture=$}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let $=U.texture.mipmaps;$&&$.length>0?xt(A.__webglFramebuffer[0],U):xt(A.__webglFramebuffer,U)}else if(q){A.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[$]),A.__webglDepthbuffer[$]===void 0)A.__webglDepthbuffer[$]=e.createRenderbuffer(),Rt(A.__webglDepthbuffer[$],U,!1);else{let B=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,H=A.__webglDepthbuffer[$];e.bindRenderbuffer(e.RENDERBUFFER,H),e.framebufferRenderbuffer(e.FRAMEBUFFER,B,e.RENDERBUFFER,H)}}else{let $=U.texture.mipmaps;if($&&$.length>0?n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=e.createRenderbuffer(),Rt(A.__webglDepthbuffer,U,!1);else{let B=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,H=A.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,H),e.framebufferRenderbuffer(e.FRAMEBUFFER,B,e.RENDERBUFFER,H)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function te(U,A,q){let $=i.get(U);A!==void 0&&Pt($.__webglFramebuffer,U,U.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&Zt(U)}function O(U){let A=U.texture,q=i.get(U),$=i.get(A);U.addEventListener("dispose",I);let B=U.textures,H=U.isWebGLCubeRenderTarget===!0,st=B.length>1;if(st||($.__webglTexture===void 0&&($.__webglTexture=e.createTexture()),$.__version=A.version,o.memory.textures++),H){q.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[ct]=[];for(let wt=0;wt<A.mipmaps.length;wt++)q.__webglFramebuffer[ct][wt]=e.createFramebuffer()}else q.__webglFramebuffer[ct]=e.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let ct=0;ct<A.mipmaps.length;ct++)q.__webglFramebuffer[ct]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(st)for(let ct=0,wt=B.length;ct<wt;ct++){let Tt=i.get(B[ct]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=e.createTexture(),o.memory.textures++)}if(U.samples>0&&nt(U)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ct=0;ct<B.length;ct++){let wt=B[ct];q.__webglColorRenderbuffer[ct]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[ct]);let Tt=r.convert(wt.format,wt.colorSpace),lt=r.convert(wt.type),St=M(wt.internalFormat,Tt,lt,wt.colorSpace,U.isXRRenderTarget===!0),Xt=dt(U);e.renderbufferStorageMultisample(e.RENDERBUFFER,Xt,St,U.width,U.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.RENDERBUFFER,q.__webglColorRenderbuffer[ct])}e.bindRenderbuffer(e.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),Rt(q.__webglDepthRenderbuffer,U,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(H){n.bindTexture(e.TEXTURE_CUBE_MAP,$.__webglTexture),et(e.TEXTURE_CUBE_MAP,A);for(let ct=0;ct<6;ct++)if(A.mipmaps&&A.mipmaps.length>0)for(let wt=0;wt<A.mipmaps.length;wt++)Pt(q.__webglFramebuffer[ct][wt],U,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,wt);else Pt(q.__webglFramebuffer[ct],U,A,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);p(A)&&m(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(st){for(let ct=0,wt=B.length;ct<wt;ct++){let Tt=B[ct],lt=i.get(Tt),St=e.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(St=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(St,lt.__webglTexture),et(St,Tt),Pt(q.__webglFramebuffer,U,Tt,e.COLOR_ATTACHMENT0+ct,St,0),p(Tt)&&m(St)}n.unbindTexture()}else{let ct=e.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ct=U.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(ct,$.__webglTexture),et(ct,A),A.mipmaps&&A.mipmaps.length>0)for(let wt=0;wt<A.mipmaps.length;wt++)Pt(q.__webglFramebuffer[wt],U,A,e.COLOR_ATTACHMENT0,ct,wt);else Pt(q.__webglFramebuffer,U,A,e.COLOR_ATTACHMENT0,ct,0);p(A)&&m(ct),n.unbindTexture()}U.depthBuffer&&Zt(U)}function at(U){let A=U.textures;for(let q=0,$=A.length;q<$;q++){let B=A[q];if(p(B)){let H=y(U),st=i.get(B).__webglTexture;n.bindTexture(H,st),m(H),n.unbindTexture()}}}let K=[],Q=[];function tt(U){if(U.samples>0){if(nt(U)===!1){let A=U.textures,q=U.width,$=U.height,B=e.COLOR_BUFFER_BIT,H=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=i.get(U),ct=A.length>1;if(ct)for(let Tt=0;Tt<A.length;Tt++)n.bindFramebuffer(e.FRAMEBUFFER,st.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Tt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,st.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Tt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer);let wt=U.texture.mipmaps;wt&&wt.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let Tt=0;Tt<A.length;Tt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(B|=e.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(B|=e.STENCIL_BUFFER_BIT)),ct){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,st.__webglColorRenderbuffer[Tt]);let lt=i.get(A[Tt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,lt,0)}e.blitFramebuffer(0,0,q,$,0,0,q,$,B,e.NEAREST),c===!0&&(K.length=0,Q.length=0,K.push(e.COLOR_ATTACHMENT0+Tt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(K.push(H),Q.push(H),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Q)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,K))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ct)for(let Tt=0;Tt<A.length;Tt++){n.bindFramebuffer(e.FRAMEBUFFER,st.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Tt,e.RENDERBUFFER,st.__webglColorRenderbuffer[Tt]);let lt=i.get(A[Tt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,st.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Tt,e.TEXTURE_2D,lt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let A=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[A])}}}function dt(U){return Math.min(s.maxSamples,U.samples)}function nt(U){let A=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function gt(U){let A=o.render.frame;u.get(U)!==A&&(u.set(U,A),U.update())}function Vt(U,A){let q=U.colorSpace,$=U.format,B=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==lr&&q!==ds&&(ce.getTransfer(q)===ge?($!==ni||B!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function qt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=_,this.resetTextureUnits=E,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=te,this.setupRenderTarget=O,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=nt}function f2(e,t){function n(i,s=ds){let r,o=ce.getTransfer(s);if(i===bi)return e.UNSIGNED_BYTE;if(i===Gl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Wl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===yf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Mf)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===_f)return e.BYTE;if(i===vf)return e.SHORT;if(i===Ro)return e.UNSIGNED_SHORT;if(i===Hl)return e.INT;if(i===Bs)return e.UNSIGNED_INT;if(i===Si)return e.FLOAT;if(i===Io)return e.HALF_FLOAT;if(i===bf)return e.ALPHA;if(i===Sf)return e.RGB;if(i===ni)return e.RGBA;if(i===go)return e.DEPTH_COMPONENT;if(i===Lo)return e.DEPTH_STENCIL;if(i===Xl)return e.RED;if(i===ql)return e.RED_INTEGER;if(i===wf)return e.RG;if(i===Yl)return e.RG_INTEGER;if(i===Zl)return e.RGBA_INTEGER;if(i===ec||i===nc||i===ic||i===sc)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ec)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ec)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Jl||i===$l||i===Kl||i===jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===th||i===eh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ql||i===th)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===eh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===ch||i===lh||i===hh||i===uh||i===fh||i===dh||i===ph||i===mh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ih)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ah)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ch)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ph)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mh)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xh||i===gh||i===_h)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xh)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_h)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vh||i===yh||i===Mh||i===bh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Po?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var d2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p2=`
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

}`,qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Fa(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new zn({vertexShader:d2,fragmentShader:p2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ke(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yf=class extends ls{constructor(t,n){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,x=null,g=typeof XRWebGLBinding<"u",p=new qf,m={},y=n.getContextAttributes(),M=null,w=null,L=[],T=[],I=new vt,C=null,b=new sn;b.viewport=new xe;let S=new sn;S.viewport=new xe;let P=[b,S],E=new Pl,_=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ot=L[j];return ot===void 0&&(ot=new Mo,L[j]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(j){let ot=L[j];return ot===void 0&&(ot=new Mo,L[j]=ot),ot.getGripSpace()},this.getHand=function(j){let ot=L[j];return ot===void 0&&(ot=new Mo,L[j]=ot),ot.getHandSpace()};function N(j){let ot=T.indexOf(j.inputSource);if(ot===-1)return;let Pt=L[ot];Pt!==void 0&&(Pt.update(j.inputSource,j.frame,l||o),Pt.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",Y);for(let j=0;j<L.length;j++){let ot=T[j];ot!==null&&(T[j]=null,L[j].disconnect(ot))}_=null,R=null,p.reset();for(let j in m)delete m[j];t.setRenderTarget(M),d=null,f=null,h=null,s=null,w=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,n)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await n.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Rt=null,xt=null;y.depth&&(xt=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Pt=y.stencil?Lo:go,Rt=y.stencil?Po:Bs);let Zt={colorFormat:n.RGBA8,depthFormat:xt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Fi(f.textureWidth,f.textureHeight,{format:ni,type:bi,depthTexture:new Na(f.textureWidth,f.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,n,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Fi(d.framebufferWidth,d.framebufferHeight,{format:ni,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(j){for(let ot=0;ot<j.removed.length;ot++){let Pt=j.removed[ot],Rt=T.indexOf(Pt);Rt>=0&&(T[Rt]=null,L[Rt].disconnect(Pt))}for(let ot=0;ot<j.added.length;ot++){let Pt=j.added[ot],Rt=T.indexOf(Pt);if(Rt===-1){for(let Zt=0;Zt<L.length;Zt++)if(Zt>=T.length){T.push(Pt),Rt=Zt;break}else if(T[Zt]===null){T[Zt]=Pt,Rt=Zt;break}if(Rt===-1)break}let xt=L[Rt];xt&&xt.connect(Pt)}}let G=new z,it=new z;function Mt(j,ot,Pt){G.setFromMatrixPosition(ot.matrixWorld),it.setFromMatrixPosition(Pt.matrixWorld);let Rt=G.distanceTo(it),xt=ot.projectionMatrix.elements,Zt=Pt.projectionMatrix.elements,te=xt[14]/(xt[10]-1),O=xt[14]/(xt[10]+1),at=(xt[9]+1)/xt[5],K=(xt[9]-1)/xt[5],Q=(xt[8]-1)/xt[0],tt=(Zt[8]+1)/Zt[0],dt=te*Q,nt=te*tt,gt=Rt/(-Q+tt),Vt=gt*-Q;if(ot.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Vt),j.translateZ(gt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),xt[10]===-1)j.projectionMatrix.copy(ot.projectionMatrix),j.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{let qt=te+gt,U=O+gt,A=dt-Vt,q=nt+(Rt-Vt),$=at*O/U*qt,B=K*O/U*qt;j.projectionMatrix.makePerspective(A,q,$,B,qt,U),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function It(j,ot){ot===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ot.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ot=j.near,Pt=j.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),E.near=S.near=b.near=ot,E.far=S.far=b.far=Pt,(_!==E.near||R!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),_=E.near,R=E.far),E.layers.mask=j.layers.mask|6,b.layers.mask=E.layers.mask&3,S.layers.mask=E.layers.mask&5;let Rt=j.parent,xt=E.cameras;It(E,Rt);for(let Zt=0;Zt<xt.length;Zt++)It(xt[Zt],Rt);xt.length===2?Mt(E,b,S):E.projectionMatrix.copy(b.projectionMatrix),et(j,E,Rt)};function et(j,ot,Pt){Pt===null?j.matrix.copy(ot.matrixWorld):(j.matrix.copy(Pt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ot.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ot.projectionMatrix),j.projectionMatrixInverse.copy(ot.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=_o*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(E)},this.getCameraTexture=function(j){return m[j]};let yt=null;function Dt(j,ot){if(u=ot.getViewerPose(l||o),x=ot,u!==null){let Pt=u.views;d!==null&&(t.setRenderTargetFramebuffer(w,d.framebuffer),t.setRenderTarget(w));let Rt=!1;Pt.length!==E.cameras.length&&(E.cameras.length=0,Rt=!0);for(let O=0;O<Pt.length;O++){let at=Pt[O],K=null;if(d!==null)K=d.getViewport(at);else{let tt=h.getViewSubImage(f,at);K=tt.viewport,O===0&&(t.setRenderTargetTextures(w,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(w))}let Q=P[O];Q===void 0&&(Q=new sn,Q.layers.enable(O),Q.viewport=new xe,P[O]=Q),Q.matrix.fromArray(at.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(at.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(K.x,K.y,K.width,K.height),O===0&&(E.matrix.copy(Q.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Rt===!0&&E.cameras.push(Q)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let O=h.getDepthInformation(Pt[0]);O&&O.isValid&&O.texture&&p.init(O,s.renderState)}if(xt&&xt.includes("camera-access")&&g){t.state.unbindTexture(),h=i.getBinding();for(let O=0;O<Pt.length;O++){let at=Pt[O].camera;if(at){let K=m[at];K||(K=new Fa,m[at]=K);let Q=h.getCameraImage(at);K.sourceTexture=Q}}}}for(let Pt=0;Pt<L.length;Pt++){let Rt=T[Pt],xt=L[Pt];Rt!==null&&xt!==void 0&&xt.update(Rt,ot,l||o)}yt&&yt(j,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),x=null}let $t=new dm;$t.setAnimationLoop(Dt),this.setAnimationLoop=function(j){yt=j},this.dispose=function(){}}},br=new Cn,m2=new _e;function x2(e,t){function n(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Rf(e)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,M,w){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,n(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,n(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===on&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,n(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===on&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,n(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,n(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,w=y.envMapRotation;M&&(p.envMap.value=M,br.copy(w),br.x*=-1,br.y*=-1,br.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),p.envMapRotation.value.setFromMatrix4(m2.makeRotationFromEuler(br)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,n(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=M*.5,m.map&&(p.map.value=m.map,n(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,n(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,n(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===on&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function g2(e,t,n,i){let s={},r={},o=[],a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){let w=M.program;i.uniformBlockBinding(y,w)}function l(y,M){let w=s[y.id];w===void 0&&(x(y),w=u(y),s[y.id]=w,y.addEventListener("dispose",p));let L=M.program;i.updateUBOMapping(y,L);let T=t.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function u(y){let M=h();y.__bindingPointIndex=M;let w=e.createBuffer(),L=y.__size,T=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,L,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,M,w),w}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let M=s[y.id],w=y.uniforms,L=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let T=0,I=w.length;T<I;T++){let C=Array.isArray(w[T])?w[T]:[w[T]];for(let b=0,S=C.length;b<S;b++){let P=C[b];if(d(P,T,b,L)===!0){let E=P.__offset,_=Array.isArray(P.value)?P.value:[P.value],R=0;for(let N=0;N<_.length;N++){let F=_[N],Y=g(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,e.bufferSubData(e.UNIFORM_BUFFER,E+R,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,R),R+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,E,P.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(y,M,w,L){let T=y.value,I=M+"_"+w;if(L[I]===void 0)return typeof T=="number"||typeof T=="boolean"?L[I]=T:L[I]=T.clone(),!0;{let C=L[I];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return L[I]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function x(y){let M=y.uniforms,w=0,L=16;for(let I=0,C=M.length;I<C;I++){let b=Array.isArray(M[I])?M[I]:[M[I]];for(let S=0,P=b.length;S<P;S++){let E=b[S],_=Array.isArray(E.value)?E.value:[E.value];for(let R=0,N=_.length;R<N;R++){let F=_[R],Y=g(F),G=w%L,it=G%Y.boundary,Mt=G+it;w+=it,Mt!==0&&L-Mt<Y.storage&&(w+=L-Mt),E.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=w,w+=Y.storage}}}let T=w%L;return T>0&&(w+=L-T),y.__size=w,y.__cache={},this}function g(y){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){let M=y.target;M.removeEventListener("dispose",p);let w=o.indexOf(M.__bindingPointIndex);o.splice(w,1),e.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)e.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Ch=class{constructor(t={}){let{canvas:n=N0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),g=new Int32Array(4),p=null,m=null,y=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1;this._outputColorSpace=Ze;let T=0,I=0,C=null,b=-1,S=null,P=new xe,E=new xe,_=null,R=new Ht(0),N=0,F=n.width,Y=n.height,G=1,it=null,Mt=null,It=new xe(0,0,F,Y),et=new xe(0,0,F,Y),yt=!1,Dt=new bo,$t=!1,j=!1,ot=new _e,Pt=new z,Rt=new xe,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function te(){return C===null?G:1}let O=i;function at(D,W){return n.getContext(D,W)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"180"}`),n.addEventListener("webglcontextlost",_t,!1),n.addEventListener("webglcontextrestored",Ut,!1),n.addEventListener("webglcontextcreationerror",ht,!1),O===null){let W="webgl2";if(O=at(W,D),O===null)throw at(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let K,Q,tt,dt,nt,gt,Vt,qt,U,A,q,$,B,H,st,ct,wt,Tt,lt,St,Xt,Ot,Et,jt;function V(){K=new Nv(O),K.init(),Ot=new f2(O,K),Q=new Cv(O,K,t,Ot),tt=new h2(O,K),Q.reversedDepthBuffer&&f&&tt.buffers.depth.setReversed(!0),dt=new kv(O),nt=new Ky,gt=new u2(O,K,tt,nt,Q,Ot,dt),Vt=new Iv(w),qt=new Uv(w),U=new Wx(O),Et=new Ev(O,U),A=new Fv(O,U,dt,Et),q=new Bv(O,A,U,dt),lt=new zv(O,Q,gt),ct=new Rv(nt),$=new $y(w,Vt,qt,K,Q,Et,ct),B=new x2(w,nt),H=new Qy,st=new r2(K),Tt=new Tv(w,Vt,qt,tt,q,d,c),wt=new c2(w,q,Q),jt=new g2(O,dt,Q,tt),St=new Av(O,K,dt),Xt=new Ov(O,K,dt),dt.programs=$.programs,w.capabilities=Q,w.extensions=K,w.properties=nt,w.renderLists=H,w.shadowMap=wt,w.state=tt,w.info=dt}V();let ft=new Yf(w,O);this.xr=ft,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let D=K.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=K.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(D){D!==void 0&&(G=D,this.setSize(F,Y,!1))},this.getSize=function(D){return D.set(F,Y)},this.setSize=function(D,W,Z=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=D,Y=W,n.width=Math.floor(D*G),n.height=Math.floor(W*G),Z===!0&&(n.style.width=D+"px",n.style.height=W+"px"),this.setViewport(0,0,D,W)},this.getDrawingBufferSize=function(D){return D.set(F*G,Y*G).floor()},this.setDrawingBufferSize=function(D,W,Z){F=D,Y=W,G=Z,n.width=Math.floor(D*Z),n.height=Math.floor(W*Z),this.setViewport(0,0,D,W)},this.getCurrentViewport=function(D){return D.copy(P)},this.getViewport=function(D){return D.copy(It)},this.setViewport=function(D,W,Z,J){D.isVector4?It.set(D.x,D.y,D.z,D.w):It.set(D,W,Z,J),tt.viewport(P.copy(It).multiplyScalar(G).round())},this.getScissor=function(D){return D.copy(et)},this.setScissor=function(D,W,Z,J){D.isVector4?et.set(D.x,D.y,D.z,D.w):et.set(D,W,Z,J),tt.scissor(E.copy(et).multiplyScalar(G).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(D){tt.setScissorTest(yt=D)},this.setOpaqueSort=function(D){it=D},this.setTransparentSort=function(D){Mt=D},this.getClearColor=function(D){return D.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(D=!0,W=!0,Z=!0){let J=0;if(D){let X=!1;if(C!==null){let ut=C.texture.format;X=ut===Zl||ut===Yl||ut===ql}if(X){let ut=C.texture.type,Ct=ut===bi||ut===Bs||ut===Ro||ut===Po||ut===Gl||ut===Wl,Nt=Tt.getClearColor(),Lt=Tt.getClearAlpha(),Wt=Nt.r,Yt=Nt.g,zt=Nt.b;Ct?(x[0]=Wt,x[1]=Yt,x[2]=zt,x[3]=Lt,O.clearBufferuiv(O.COLOR,0,x)):(g[0]=Wt,g[1]=Yt,g[2]=zt,g[3]=Lt,O.clearBufferiv(O.COLOR,0,g))}else J|=O.COLOR_BUFFER_BIT}W&&(J|=O.DEPTH_BUFFER_BIT),Z&&(J|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",_t,!1),n.removeEventListener("webglcontextrestored",Ut,!1),n.removeEventListener("webglcontextcreationerror",ht,!1),Tt.dispose(),H.dispose(),st.dispose(),nt.dispose(),Vt.dispose(),qt.dispose(),q.dispose(),Et.dispose(),jt.dispose(),$.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ri),ft.removeEventListener("sessionend",id),Zs.stop()};function _t(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let D=dt.autoReset,W=wt.enabled,Z=wt.autoUpdate,J=wt.needsUpdate,X=wt.type;V(),dt.autoReset=D,wt.enabled=W,wt.autoUpdate=Z,wt.needsUpdate=J,wt.type=X}function ht(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function rt(D){let W=D.target;W.removeEventListener("dispose",rt),Ft(W)}function Ft(D){Jt(D),nt.remove(D)}function Jt(D){let W=nt.get(D).programs;W!==void 0&&(W.forEach(function(Z){$.releaseProgram(Z)}),D.isShaderMaterial&&$.releaseShaderCache(D))}this.renderBufferDirect=function(D,W,Z,J,X,ut){W===null&&(W=xt);let Ct=X.isMesh&&X.matrixWorld.determinant()<0,Nt=Km(D,W,Z,J,X);tt.setMaterial(J,Ct);let Lt=Z.index,Wt=1;if(J.wireframe===!0){if(Lt=A.getWireframeAttribute(Z),Lt===void 0)return;Wt=2}let Yt=Z.drawRange,zt=Z.attributes.position,ie=Yt.start*Wt,ve=(Yt.start+Yt.count)*Wt;ut!==null&&(ie=Math.max(ie,ut.start*Wt),ve=Math.min(ve,(ut.start+ut.count)*Wt)),Lt!==null?(ie=Math.max(ie,0),ve=Math.min(ve,Lt.count)):zt!=null&&(ie=Math.max(ie,0),ve=Math.min(ve,zt.count));let Ne=ve-ie;if(Ne<0||Ne===1/0)return;Et.setup(X,J,Nt,Z,Lt);let we,ye=St;if(Lt!==null&&(we=U.get(Lt),ye=Xt,ye.setIndex(we)),X.isMesh)J.wireframe===!0?(tt.setLineWidth(J.wireframeLinewidth*te()),ye.setMode(O.LINES)):ye.setMode(O.TRIANGLES);else if(X.isLine){let Bt=J.linewidth;Bt===void 0&&(Bt=1),tt.setLineWidth(Bt*te()),X.isLineSegments?ye.setMode(O.LINES):X.isLineLoop?ye.setMode(O.LINE_LOOP):ye.setMode(O.LINE_STRIP)}else X.isPoints?ye.setMode(O.POINTS):X.isSprite&&ye.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))ye.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Bt=X._multiDrawStarts,Re=X._multiDrawCounts,he=X._multiDrawCount,In=Lt?U.get(Lt).bytesPerElement:1,Fr=nt.get(J).currentProgram.getUniforms();for(let Pn=0;Pn<he;Pn++)Fr.setValue(O,"_gl_DrawID",Pn),ye.render(Bt[Pn]/In,Re[Pn])}else if(X.isInstancedMesh)ye.renderInstances(ie,Ne,X.count);else if(Z.isInstancedBufferGeometry){let Bt=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Re=Math.min(Z.instanceCount,Bt);ye.renderInstances(ie,Ne,Re)}else ye.render(ie,Ne)};function be(D,W,Z){D.transparent===!0&&D.side===Vi&&D.forceSinglePass===!1?(D.side=on,D.needsUpdate=!0,fc(D,W,Z),D.side=os,D.needsUpdate=!0,fc(D,W,Z),D.side=Vi):fc(D,W,Z)}this.compile=function(D,W,Z=null){Z===null&&(Z=D),m=st.get(Z),m.init(W),M.push(m),Z.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),D!==Z&&D.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let J=new Set;return D.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ut=X.material;if(ut)if(Array.isArray(ut))for(let Ct=0;Ct<ut.length;Ct++){let Nt=ut[Ct];be(Nt,Z,X),J.add(Nt)}else be(ut,Z,X),J.add(ut)}),m=M.pop(),J},this.compileAsync=function(D,W,Z=null){let J=this.compile(D,W,Z);return new Promise(X=>{function ut(){if(J.forEach(function(Ct){nt.get(Ct).currentProgram.isReady()&&J.delete(Ct)}),J.size===0){X(D);return}setTimeout(ut,10)}K.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let pe=null;function Ji(D){pe&&pe(D)}function Ri(){Zs.stop()}function id(){Zs.start()}let Zs=new dm;Zs.setAnimationLoop(Ji),typeof self<"u"&&Zs.setContext(self),this.setAnimationLoop=function(D){pe=D,ft.setAnimationLoop(D),D===null?Zs.stop():Zs.start()},ft.addEventListener("sessionstart",Ri),ft.addEventListener("sessionend",id),this.render=function(D,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(W),W=ft.getCamera()),D.isScene===!0&&D.onBeforeRender(w,D,W,C),m=st.get(D,M.length),m.init(W),M.push(m),ot.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Dt.setFromProjectionMatrix(ot,_i,W.reversedDepth),j=this.localClippingEnabled,$t=ct.init(this.clippingPlanes,j),p=H.get(D,y.length),p.init(),y.push(p),ft.enabled===!0&&ft.isPresenting===!0){let ut=w.xr.getDepthSensingMesh();ut!==null&&Zh(ut,W,-1/0,w.sortObjects)}Zh(D,W,0,w.sortObjects),p.finish(),w.sortObjects===!0&&p.sort(it,Mt),Zt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Zt&&Tt.addToRenderList(p,D),this.info.render.frame++,$t===!0&&ct.beginShadows();let Z=m.state.shadowsArray;wt.render(Z,D,W),$t===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=p.opaque,X=p.transmissive;if(m.setupLights(),W.isArrayCamera){let ut=W.cameras;if(X.length>0)for(let Ct=0,Nt=ut.length;Ct<Nt;Ct++){let Lt=ut[Ct];rd(J,X,D,Lt)}Zt&&Tt.render(D);for(let Ct=0,Nt=ut.length;Ct<Nt;Ct++){let Lt=ut[Ct];sd(p,D,Lt,Lt.viewport)}}else X.length>0&&rd(J,X,D,W),Zt&&Tt.render(D),sd(p,D,W);C!==null&&I===0&&(gt.updateMultisampleRenderTarget(C),gt.updateRenderTargetMipmap(C)),D.isScene===!0&&D.onAfterRender(w,D,W),Et.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(m=M[M.length-1],$t===!0&&ct.setGlobalState(w.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Zh(D,W,Z,J){if(D.visible===!1)return;if(D.layers.test(W.layers)){if(D.isGroup)Z=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(W);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Dt.intersectsSprite(D)){J&&Rt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ot);let Ct=q.update(D),Nt=D.material;Nt.visible&&p.push(D,Ct,Nt,Z,Rt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Dt.intersectsObject(D))){let Ct=q.update(D),Nt=D.material;if(J&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Rt.copy(D.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Rt.copy(Ct.boundingSphere.center)),Rt.applyMatrix4(D.matrixWorld).applyMatrix4(ot)),Array.isArray(Nt)){let Lt=Ct.groups;for(let Wt=0,Yt=Lt.length;Wt<Yt;Wt++){let zt=Lt[Wt],ie=Nt[zt.materialIndex];ie&&ie.visible&&p.push(D,Ct,ie,Z,Rt.z,zt)}}else Nt.visible&&p.push(D,Ct,Nt,Z,Rt.z,null)}}let ut=D.children;for(let Ct=0,Nt=ut.length;Ct<Nt;Ct++)Zh(ut[Ct],W,Z,J)}function sd(D,W,Z,J){let X=D.opaque,ut=D.transmissive,Ct=D.transparent;m.setupLightsView(Z),$t===!0&&ct.setGlobalState(w.clippingPlanes,Z),J&&tt.viewport(P.copy(J)),X.length>0&&uc(X,W,Z),ut.length>0&&uc(ut,W,Z),Ct.length>0&&uc(Ct,W,Z),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function rd(D,W,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Fi(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Io:bi,minFilter:zs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let ut=m.state.transmissionRenderTarget[J.id],Ct=J.viewport||P;ut.setSize(Ct.z*w.transmissionResolutionScale,Ct.w*w.transmissionResolutionScale);let Nt=w.getRenderTarget(),Lt=w.getActiveCubeFace(),Wt=w.getActiveMipmapLevel();w.setRenderTarget(ut),w.getClearColor(R),N=w.getClearAlpha(),N<1&&w.setClearColor(16777215,.5),w.clear(),Zt&&Tt.render(Z);let Yt=w.toneMapping;w.toneMapping=fs;let zt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),$t===!0&&ct.setGlobalState(w.clippingPlanes,J),uc(D,Z,J),gt.updateMultisampleRenderTarget(ut),gt.updateRenderTargetMipmap(ut),K.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let ve=0,Ne=W.length;ve<Ne;ve++){let we=W[ve],ye=we.object,Bt=we.geometry,Re=we.material,he=we.group;if(Re.side===Vi&&ye.layers.test(J.layers)){let In=Re.side;Re.side=on,Re.needsUpdate=!0,od(ye,Z,J,Bt,Re,he),Re.side=In,Re.needsUpdate=!0,ie=!0}}ie===!0&&(gt.updateMultisampleRenderTarget(ut),gt.updateRenderTargetMipmap(ut))}w.setRenderTarget(Nt,Lt,Wt),w.setClearColor(R,N),zt!==void 0&&(J.viewport=zt),w.toneMapping=Yt}function uc(D,W,Z){let J=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ut=D.length;X<ut;X++){let Ct=D[X],Nt=Ct.object,Lt=Ct.geometry,Wt=Ct.group,Yt=Ct.material;Yt.allowOverride===!0&&J!==null&&(Yt=J),Nt.layers.test(Z.layers)&&od(Nt,W,Z,Lt,Yt,Wt)}}function od(D,W,Z,J,X,ut){D.onBeforeRender(w,W,Z,J,X,ut),D.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),X.onBeforeRender(w,W,Z,J,D,ut),X.transparent===!0&&X.side===Vi&&X.forceSinglePass===!1?(X.side=on,X.needsUpdate=!0,w.renderBufferDirect(Z,W,J,X,D,ut),X.side=os,X.needsUpdate=!0,w.renderBufferDirect(Z,W,J,X,D,ut),X.side=Vi):w.renderBufferDirect(Z,W,J,X,D,ut),D.onAfterRender(w,W,Z,J,X,ut)}function fc(D,W,Z){W.isScene!==!0&&(W=xt);let J=nt.get(D),X=m.state.lights,ut=m.state.shadowsArray,Ct=X.state.version,Nt=$.getParameters(D,X.state,ut,W,Z),Lt=$.getProgramCacheKey(Nt),Wt=J.programs;J.environment=D.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(D.isMeshStandardMaterial?qt:Vt).get(D.envMap||J.environment),J.envMapRotation=J.environment!==null&&D.envMap===null?W.environmentRotation:D.envMapRotation,Wt===void 0&&(D.addEventListener("dispose",rt),Wt=new Map,J.programs=Wt);let Yt=Wt.get(Lt);if(Yt!==void 0){if(J.currentProgram===Yt&&J.lightsStateVersion===Ct)return cd(D,Nt),Yt}else Nt.uniforms=$.getUniforms(D),D.onBeforeCompile(Nt,w),Yt=$.acquireProgram(Nt,Lt),Wt.set(Lt,Yt),J.uniforms=Nt.uniforms;let zt=J.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(zt.clippingPlanes=ct.uniform),cd(D,Nt),J.needsLights=Qm(D),J.lightsStateVersion=Ct,J.needsLights&&(zt.ambientLightColor.value=X.state.ambient,zt.lightProbe.value=X.state.probe,zt.directionalLights.value=X.state.directional,zt.directionalLightShadows.value=X.state.directionalShadow,zt.spotLights.value=X.state.spot,zt.spotLightShadows.value=X.state.spotShadow,zt.rectAreaLights.value=X.state.rectArea,zt.ltc_1.value=X.state.rectAreaLTC1,zt.ltc_2.value=X.state.rectAreaLTC2,zt.pointLights.value=X.state.point,zt.pointLightShadows.value=X.state.pointShadow,zt.hemisphereLights.value=X.state.hemi,zt.directionalShadowMap.value=X.state.directionalShadowMap,zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,zt.spotShadowMap.value=X.state.spotShadowMap,zt.spotLightMatrix.value=X.state.spotLightMatrix,zt.spotLightMap.value=X.state.spotLightMap,zt.pointShadowMap.value=X.state.pointShadowMap,zt.pointShadowMatrix.value=X.state.pointShadowMatrix),J.currentProgram=Yt,J.uniformsList=null,Yt}function ad(D){if(D.uniformsList===null){let W=D.currentProgram.getUniforms();D.uniformsList=Fo.seqWithValue(W.seq,D.uniforms)}return D.uniformsList}function cd(D,W){let Z=nt.get(D);Z.outputColorSpace=W.outputColorSpace,Z.batching=W.batching,Z.batchingColor=W.batchingColor,Z.instancing=W.instancing,Z.instancingColor=W.instancingColor,Z.instancingMorph=W.instancingMorph,Z.skinning=W.skinning,Z.morphTargets=W.morphTargets,Z.morphNormals=W.morphNormals,Z.morphColors=W.morphColors,Z.morphTargetsCount=W.morphTargetsCount,Z.numClippingPlanes=W.numClippingPlanes,Z.numIntersection=W.numClipIntersection,Z.vertexAlphas=W.vertexAlphas,Z.vertexTangents=W.vertexTangents,Z.toneMapping=W.toneMapping}function Km(D,W,Z,J,X){W.isScene!==!0&&(W=xt),gt.resetTextureUnits();let ut=W.fog,Ct=J.isMeshStandardMaterial?W.environment:null,Nt=C===null?w.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:lr,Lt=(J.isMeshStandardMaterial?qt:Vt).get(J.envMap||Ct),Wt=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Yt=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),zt=!!Z.morphAttributes.position,ie=!!Z.morphAttributes.normal,ve=!!Z.morphAttributes.color,Ne=fs;J.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ne=w.toneMapping);let we=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ye=we!==void 0?we.length:0,Bt=nt.get(J),Re=m.state.lights;if($t===!0&&(j===!0||D!==S)){let xn=D===S&&J.id===b;ct.setState(J,D,xn)}let he=!1;J.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Re.state.version||Bt.outputColorSpace!==Nt||X.isBatchedMesh&&Bt.batching===!1||!X.isBatchedMesh&&Bt.batching===!0||X.isBatchedMesh&&Bt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Bt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Bt.instancing===!1||!X.isInstancedMesh&&Bt.instancing===!0||X.isSkinnedMesh&&Bt.skinning===!1||!X.isSkinnedMesh&&Bt.skinning===!0||X.isInstancedMesh&&Bt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Bt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Bt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Bt.instancingMorph===!1&&X.morphTexture!==null||Bt.envMap!==Lt||J.fog===!0&&Bt.fog!==ut||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ct.numPlanes||Bt.numIntersection!==ct.numIntersection)||Bt.vertexAlphas!==Wt||Bt.vertexTangents!==Yt||Bt.morphTargets!==zt||Bt.morphNormals!==ie||Bt.morphColors!==ve||Bt.toneMapping!==Ne||Bt.morphTargetsCount!==ye)&&(he=!0):(he=!0,Bt.__version=J.version);let In=Bt.currentProgram;he===!0&&(In=fc(J,W,X));let Fr=!1,Pn=!1,qo=!1,Ie=In.getUniforms(),Xn=Bt.uniforms;if(tt.useProgram(In.program)&&(Fr=!0,Pn=!0,qo=!0),J.id!==b&&(b=J.id,Pn=!0),Fr||S!==D){tt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ie.setValue(O,"projectionMatrix",D.projectionMatrix),Ie.setValue(O,"viewMatrix",D.matrixWorldInverse);let bn=Ie.map.cameraPosition;bn!==void 0&&bn.setValue(O,Pt.setFromMatrixPosition(D.matrixWorld)),Q.logarithmicDepthBuffer&&Ie.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ie.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,Pn=!0,qo=!0)}if(X.isSkinnedMesh){Ie.setOptional(O,X,"bindMatrix"),Ie.setOptional(O,X,"bindMatrixInverse");let xn=X.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Ie.setValue(O,"boneTexture",xn.boneTexture,gt))}X.isBatchedMesh&&(Ie.setOptional(O,X,"batchingTexture"),Ie.setValue(O,"batchingTexture",X._matricesTexture,gt),Ie.setOptional(O,X,"batchingIdTexture"),Ie.setValue(O,"batchingIdTexture",X._indirectTexture,gt),Ie.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Ie.setValue(O,"batchingColorTexture",X._colorsTexture,gt));let qn=Z.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&lt.update(X,Z,In),(Pn||Bt.receiveShadow!==X.receiveShadow)&&(Bt.receiveShadow=X.receiveShadow,Ie.setValue(O,"receiveShadow",X.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Xn.envMap.value=Lt,Xn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(Xn.envMapIntensity.value=W.environmentIntensity),Pn&&(Ie.setValue(O,"toneMappingExposure",w.toneMappingExposure),Bt.needsLights&&jm(Xn,qo),ut&&J.fog===!0&&B.refreshFogUniforms(Xn,ut),B.refreshMaterialUniforms(Xn,J,G,Y,m.state.transmissionRenderTarget[D.id]),Fo.upload(O,ad(Bt),Xn,gt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Fo.upload(O,ad(Bt),Xn,gt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ie.setValue(O,"center",X.center),Ie.setValue(O,"modelViewMatrix",X.modelViewMatrix),Ie.setValue(O,"normalMatrix",X.normalMatrix),Ie.setValue(O,"modelMatrix",X.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let xn=J.uniformsGroups;for(let bn=0,Jh=xn.length;bn<Jh;bn++){let Js=xn[bn];jt.update(Js,In),jt.bind(Js,In)}}return In}function jm(D,W){D.ambientLightColor.needsUpdate=W,D.lightProbe.needsUpdate=W,D.directionalLights.needsUpdate=W,D.directionalLightShadows.needsUpdate=W,D.pointLights.needsUpdate=W,D.pointLightShadows.needsUpdate=W,D.spotLights.needsUpdate=W,D.spotLightShadows.needsUpdate=W,D.rectAreaLights.needsUpdate=W,D.hemisphereLights.needsUpdate=W}function Qm(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(D,W,Z){let J=nt.get(D);J.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),nt.get(D.texture).__webglTexture=W,nt.get(D.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,W){let Z=nt.get(D);Z.__webglFramebuffer=W,Z.__useDefaultFramebuffer=W===void 0};let t1=O.createFramebuffer();this.setRenderTarget=function(D,W=0,Z=0){C=D,T=W,I=Z;let J=!0,X=null,ut=!1,Ct=!1;if(D){let Lt=nt.get(D);if(Lt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(O.FRAMEBUFFER,null),J=!1;else if(Lt.__webglFramebuffer===void 0)gt.setupRenderTarget(D);else if(Lt.__hasExternalTextures)gt.rebindTextures(D,nt.get(D.texture).__webglTexture,nt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let zt=D.depthTexture;if(Lt.__boundDepthTexture!==zt){if(zt!==null&&nt.has(zt)&&(D.width!==zt.image.width||D.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(D)}}let Wt=D.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ct=!0);let Yt=nt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Yt[W])?X=Yt[W][Z]:X=Yt[W],ut=!0):D.samples>0&&gt.useMultisampledRTT(D)===!1?X=nt.get(D).__webglMultisampledFramebuffer:Array.isArray(Yt)?X=Yt[Z]:X=Yt,P.copy(D.viewport),E.copy(D.scissor),_=D.scissorTest}else P.copy(It).multiplyScalar(G).floor(),E.copy(et).multiplyScalar(G).floor(),_=yt;if(Z!==0&&(X=t1),tt.bindFramebuffer(O.FRAMEBUFFER,X)&&J&&tt.drawBuffers(D,X),tt.viewport(P),tt.scissor(E),tt.setScissorTest(_),ut){let Lt=nt.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Lt.__webglTexture,Z)}else if(Ct){let Lt=W;for(let Wt=0;Wt<D.textures.length;Wt++){let Yt=nt.get(D.textures[Wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Wt,Yt.__webglTexture,Z,Lt)}}else if(D!==null&&Z!==0){let Lt=nt.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Lt.__webglTexture,Z)}b=-1},this.readRenderTargetPixels=function(D,W,Z,J,X,ut,Ct,Nt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=nt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ct!==void 0&&(Lt=Lt[Ct]),Lt){tt.bindFramebuffer(O.FRAMEBUFFER,Lt);try{let Wt=D.textures[Nt],Yt=Wt.format,zt=Wt.type;if(!Q.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=D.width-J&&Z>=0&&Z<=D.height-X&&(D.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Nt),O.readPixels(W,Z,J,X,Ot.convert(Yt),Ot.convert(zt),ut))}finally{let Wt=C!==null?nt.get(C).__webglFramebuffer:null;tt.bindFramebuffer(O.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(D,W,Z,J,X,ut,Ct,Nt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=nt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ct!==void 0&&(Lt=Lt[Ct]),Lt)if(W>=0&&W<=D.width-J&&Z>=0&&Z<=D.height-X){tt.bindFramebuffer(O.FRAMEBUFFER,Lt);let Wt=D.textures[Nt],Yt=Wt.format,zt=Wt.type;if(!Q.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ie),O.bufferData(O.PIXEL_PACK_BUFFER,ut.byteLength,O.STREAM_READ),D.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Nt),O.readPixels(W,Z,J,X,Ot.convert(Yt),Ot.convert(zt),0);let ve=C!==null?nt.get(C).__webglFramebuffer:null;tt.bindFramebuffer(O.FRAMEBUFFER,ve);let Ne=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await F0(O,Ne,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ie),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ut),O.deleteBuffer(ie),O.deleteSync(Ne),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,W=null,Z=0){let J=Math.pow(2,-Z),X=Math.floor(D.image.width*J),ut=Math.floor(D.image.height*J),Ct=W!==null?W.x:0,Nt=W!==null?W.y:0;gt.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,Z,0,0,Ct,Nt,X,ut),tt.unbindTexture()};let e1=O.createFramebuffer(),n1=O.createFramebuffer();this.copyTextureToTexture=function(D,W,Z=null,J=null,X=0,ut=null){ut===null&&(X!==0?(vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=X,X=0):ut=0);let Ct,Nt,Lt,Wt,Yt,zt,ie,ve,Ne,we=D.isCompressedTexture?D.mipmaps[ut]:D.image;if(Z!==null)Ct=Z.max.x-Z.min.x,Nt=Z.max.y-Z.min.y,Lt=Z.isBox3?Z.max.z-Z.min.z:1,Wt=Z.min.x,Yt=Z.min.y,zt=Z.isBox3?Z.min.z:0;else{let qn=Math.pow(2,-X);Ct=Math.floor(we.width*qn),Nt=Math.floor(we.height*qn),D.isDataArrayTexture?Lt=we.depth:D.isData3DTexture?Lt=Math.floor(we.depth*qn):Lt=1,Wt=0,Yt=0,zt=0}J!==null?(ie=J.x,ve=J.y,Ne=J.z):(ie=0,ve=0,Ne=0);let ye=Ot.convert(W.format),Bt=Ot.convert(W.type),Re;W.isData3DTexture?(gt.setTexture3D(W,0),Re=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(gt.setTexture2DArray(W,0),Re=O.TEXTURE_2D_ARRAY):(gt.setTexture2D(W,0),Re=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);let he=O.getParameter(O.UNPACK_ROW_LENGTH),In=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Fr=O.getParameter(O.UNPACK_SKIP_PIXELS),Pn=O.getParameter(O.UNPACK_SKIP_ROWS),qo=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,we.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Wt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Yt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,zt);let Ie=D.isDataArrayTexture||D.isData3DTexture,Xn=W.isDataArrayTexture||W.isData3DTexture;if(D.isDepthTexture){let qn=nt.get(D),xn=nt.get(W),bn=nt.get(qn.__renderTarget),Jh=nt.get(xn.__renderTarget);tt.bindFramebuffer(O.READ_FRAMEBUFFER,bn.__webglFramebuffer),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Jh.__webglFramebuffer);for(let Js=0;Js<Lt;Js++)Ie&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nt.get(D).__webglTexture,X,zt+Js),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,nt.get(W).__webglTexture,ut,Ne+Js)),O.blitFramebuffer(Wt,Yt,Ct,Nt,ie,ve,Ct,Nt,O.DEPTH_BUFFER_BIT,O.NEAREST);tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||D.isRenderTargetTexture||nt.has(D)){let qn=nt.get(D),xn=nt.get(W);tt.bindFramebuffer(O.READ_FRAMEBUFFER,e1),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,n1);for(let bn=0;bn<Lt;bn++)Ie?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qn.__webglTexture,X,zt+bn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,qn.__webglTexture,X),Xn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xn.__webglTexture,ut,Ne+bn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xn.__webglTexture,ut),X!==0?O.blitFramebuffer(Wt,Yt,Ct,Nt,ie,ve,Ct,Nt,O.COLOR_BUFFER_BIT,O.NEAREST):Xn?O.copyTexSubImage3D(Re,ut,ie,ve,Ne+bn,Wt,Yt,Ct,Nt):O.copyTexSubImage2D(Re,ut,ie,ve,Wt,Yt,Ct,Nt);tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Xn?D.isDataTexture||D.isData3DTexture?O.texSubImage3D(Re,ut,ie,ve,Ne,Ct,Nt,Lt,ye,Bt,we.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(Re,ut,ie,ve,Ne,Ct,Nt,Lt,ye,we.data):O.texSubImage3D(Re,ut,ie,ve,Ne,Ct,Nt,Lt,ye,Bt,we):D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ut,ie,ve,Ct,Nt,ye,Bt,we.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ut,ie,ve,we.width,we.height,ye,we.data):O.texSubImage2D(O.TEXTURE_2D,ut,ie,ve,Ct,Nt,ye,Bt,we);O.pixelStorei(O.UNPACK_ROW_LENGTH,he),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,In),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Fr),O.pixelStorei(O.UNPACK_SKIP_ROWS,Pn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,qo),ut===0&&W.generateMipmaps&&O.generateMipmap(Re),tt.unbindTexture()},this.initRenderTarget=function(D){nt.get(D).__webglFramebuffer===void 0&&gt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?gt.setTextureCube(D,0):D.isData3DTexture?gt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?gt.setTexture2DArray(D,0):gt.setTexture2D(D,0),tt.unbindTexture()},this.resetState=function(){T=0,I=0,C=null,tt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),n.unpackColorSpace=ce._getUnpackColorSpace()}};var ac=new z;function ii(e,t,n,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ac.copy(t),ac[i]=0,ac.normalize();let l=.5*o/(o+a),u=1-ac.angleTo(e)/c;return Math.sign(ac[n])===1?u*l:a/(o+a)+l+l*(1-u)}var Ih=class e extends Mi{constructor(t=1,n=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,n/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:n,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,u=new z(t,n,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=h.length/6,g=new z,p=.5/o;for(let m=0,y=0;m<h.length;m+=3,y+=2)switch(c.fromArray(h,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),h[m+0]=u.x*Math.sign(c.x)+l.x*r,h[m+1]=u.y*Math.sign(c.y)+l.y*r,h[m+2]=u.z*Math.sign(c.z)+l.z*r,f[m+0]=l.x,f[m+1]=l.y,f[m+2]=l.z,Math.floor(m/x)){case 0:g.set(1,0,0),d[y+0]=ii(g,l,"z","y",r,i),d[y+1]=1-ii(g,l,"y","z",r,n);break;case 1:g.set(-1,0,0),d[y+0]=1-ii(g,l,"z","y",r,i),d[y+1]=1-ii(g,l,"y","z",r,n);break;case 2:g.set(0,1,0),d[y+0]=1-ii(g,l,"x","z",r,t),d[y+1]=ii(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),d[y+0]=1-ii(g,l,"x","z",r,t),d[y+1]=1-ii(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),d[y+0]=1-ii(g,l,"x","y",r,t),d[y+1]=1-ii(g,l,"y","x",r,n);break;case 5:g.set(0,0,-1),d[y+0]=ii(g,l,"x","y",r,t),d[y+1]=1-ii(g,l,"y","x",r,n);break}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Gi(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function oe(e,t,n,i=0){let s=Math.cos(i),r=Math.sin(i);return(o,a,c,l,u,h,f,d,x=0,g=0,p=0)=>e(o,t+s*a+r*l,c,n+s*l-r*a,u,h,f,d,i+x,g,p)}function _2(){let e=new Mi,t=e.attributes.position;for(let n=0;n<t.count;n++)t.getY(n)>0&&(t.setX(n,t.getX(n)*.84),t.setZ(n,t.getZ(n)*.62-.04));return e.computeVertexNormals(),e}var Jf=new To;for(let e=0;e<10;e++){let t=e%2?.21:.5,n=Math.PI*e/5;Jf[e?"lineTo":"moveTo"](Math.sin(n)*t,Math.cos(n)*t)}Jf.closePath();var _m=new Mi,v2={box:_m,glow:_m,star:new Ya(Jf,{depth:1,bevelEnabled:!1}),cab:_2(),round:new Ih(1,1,1,1,.19),ball:new dr(.5,12,9),rock:new ka(.5),pole:new ur(.5,.5,1,10),tyre:new ur(.5,.5,1,24),tip:new Oa(.5,1,9),wheel:new Za(.45,.05,6,22),pane:new ti},y2=new ei,M2=new zi;function Wi(e,t,n=!1){let i=new Map,s=new _e,r=new yi,o=new Cn,a=new z,c=new z,l=new Ht;function u(f,d,x,g,p,m,y,M,w=0,L=0,T=0){let I=i.get(f);I||(I={matrices:[],colors:[],count:0},i.set(f,I)),s.compose(a.set(d,x,g),r.setFromEuler(o.set(T,w,L,"YXZ")),c.set(p,m,y)),s.toArray(I.matrices,I.count*16),l.set(M).toArray(I.colors,I.count*3),I.count++}function h(){for(let[f,d]of i){let x=d.mesh;if(!x||x.instanceMatrix.count<d.count){x&&(e.remove(x),x.dispose());let[g,p]=t[f]||[f,f==="glow"||f==="star"?M2:y2],m=n?2**Math.ceil(Math.log2(Math.max(d.count,16))):d.count;x=d.mesh=new Da(v2[g],p,m),p.isMeshLambertMaterial&&(x.castShadow=["brick","box","round","pole"].includes(f),x.receiveShadow=!0),x.setColorAt(0,l),x.frustumCulled=!n,e.add(x)}x.count=d.count,d.count&&(x.instanceMatrix.array.set(d.matrices),x.instanceColor.array.set(d.colors),x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0,n||x.computeBoundingSphere(),d.count=d.matrices.length=d.colors.length=0)}}return{put:u,flush:h,show(f){for(let{mesh:d}of i.values())d.visible=f}}}var ze=1645094,$f=1381671,Xi=4730412,vm=16756857,Vs=16760386,wi=12306391,ym=[[4285011,2570567,2371635,10038822],[11361586,4733252,5386023,11871001],[4351385,2767966,1586260,15177002],[12991527,3616067,15188118,15975538],[2384743,2696766,6960165,13595974],[6504540,2629944,10177857,14459256],[3225156,2695474,2235693,9840945]];function pn(e,t,n,i,s,r,o,a=!0,c=1,l=!1,u=0){let h=oe(e,t,n,i),f=u?.926+u%6*.024:1,d=u?.9+u%5*.057:1,x=(C,b,S,P,E,_,R,...N)=>h(C,b*d,S*f,P*d,E*d,_*f,R*d,...N),[,g,p,m]=ym[s],y=u&&u%3!==0?[3627369,9260075,6960435,7104595,3428413,5457008,2318195][u%7]:ym[s][0];l&&(c*=.62+.32*Math.sin(r),x("box",0,1.56,.165,.39,.067,.102,16772047),x("box",.145,1.57,.219,.068,.037,.008,11223348));let M=Math.sin(r)*.29*c,w=Math.abs(M)*.21+.011*Math.sin(o*3),L=(C,b,S,P,E,_,R,N,F=0,Y=0,G=0)=>x(C,b,S+w,P,E,_,R,N,F,Y,G),T=(...C)=>L(a?"round":"box",...C),I=(...C)=>L(a?"ball":"rock",...C);x("shade",0,.026,0,1.53,1.12,1,1183523,0,0,-Math.PI/2);for(let C of[-1,1]){let R=function(N,F,Y,G,it){x("round",C*.134,(N+Y)/2,(F+G)/2,it,Math.hypot(Y-N,G-F)+.095,it,g,0,0,Math.atan2(G-F,Y-N))},b=C*M,S=Math.max(0,-C*Math.cos(r))*.177*c,P=b+.055;x("round",C*.134,.105+S,P,.211,.194,.35,ze),x("box",C*.134,.04+S,P,.218,.061,.353,$f);let E=.45+S*.58,_=b*.55+S*.69;R(.15+S,b,E,_,.204),R(E,_,.87+w,0,.236),T(C*.333,1.157,b*.44,.215,.397,.282,y,0,C*.14,-b*1.65),T(C*.367,.923+Math.abs(b)*.18,b+.061,.196,.32,.241,y,0,-C*.08,-b*1.7-.3),I(C*.356,.756+Math.abs(b)*.41,b*1.31+.132,.173,.205,.185,Xi),a&&(T(C*.364,.85+Math.abs(b)*.247,b*1.13+.096,.202,.061,.237,g,0,0,-b*1.7-.3),T(C*.2,1.32,0,.19,.033,.24,s===0?2375726:y),s||T(C*.212,1.344,0,.11,.018,.044,Vs))}if(T(0,1.045,0,.591,.645,.399,y),T(0,.889,0,.6,.087,.418,s===2?1648965:Xi),T(0,.89,.219,.124,.081,.03,s===0?Vs:wi),I(0,1.356,0,.625,.195,.491,m),I(0,1.419,0,.55,.151,.45,m),a){T(.153,1.234,-.219,.154,.397,.06,m,0,.29),T(0,1.133,.194,.03,.36,.025,g);for(let C of[-1,1]){T(C*.151,1.117,.208,.164,.161,.041,y),T(C*.151,1.163,.236,.179,.043,.024,g);for(let b=0;b<3;b++)I(C*.051,1.002+b*.11,.215,.026,.026,.022,s===0?Vs:wi)}if(s===2){T(-.18,.854,-.248,.278,.266,.139,Xi),T(-.176,1.038,-.245,.062,.303,.058,wi,0,.219);for(let C of[-1,1])T(-.218+.062*C,1.182,-.245,.054,.11,.057,wi,0,.218-C*.31)}else s===0&&(T(.234,.951,-.221,.135,.287,.118,ze),T(.258,1.154,-.236,.019,.18,.019,$f),T(0,1.134,-.211,.606,.084,.035,Xi,0,.58))}if(s===1){T(-.147,1.191,.215,.169,.425,.065,m,0,-.245),T(-.18,1.053,.252,.163,.029,.035,16760163,0,-.245);for(let C of[-1,1])T(C*.238,1.568,.132,.044,.17,.084,p)}if(s===2){for(let C of[-1,1])T(C*.181,1.176,.222,.061,.335,.046,g);T(0,1.042,.236,.389,.252,.057,g),T(.075,1.081,.276,.031,.146,.027,wi)}if(a){T(0,.818,0,.625,.137,.429,y),T(0,1.244,-.197,.529,.168,.056,y);for(let C of[-1,1])T(C*.22,.832,.21,.154,.092,.046,y,0,C*.19),T(C*.216,.853,.238,.127,.018,.012,g,0,C*.19),T(C*.114,1.31,.198,.192,.121,.084,g,0,C*.46);if(s===0){T(-.18,1.09,-.237,.14,.17,.071,2502954),T(0,1.258,-.235,.195,.049,.034,14794104),T(.161,1.23,.231,.138,.062,.033,15062683);for(let C of[-1,1])T(C*.42,1.176,0,.038,.137,.14,2833480),I(C*.445,1.189,0,.019,.074,.079,Vs),T(C*.224,.882,-.198,.124,.13,.123,3484459);T(-.193,.953,-.26,.14,.203,.054,Xi),T(-.194,.989,-.29,.132,.021,.01,Vs)}else if(u%3===1){T(0,1.063,-.285,.521,.499,.214,Xi),T(0,1.225,-.392,.531,.184,.049,9986363);for(let C of[-1,1])T(C*.144,1.106,-.423,.05,.18,.023,13809549);T(0,1.136,.223,.611,.064,.043,Xi,0,-.66)}else u%3===2&&(T(.38,.6,.149,.32,.251,.215,10846804),T(.38,.611,.149,.045,.257,.22,16768939),T(.38,.621,.149,.33,.04,.224,16768939))}T(0,1.622,.018,.474,.471,.456,vm),I(0,1.668,-.091,.534,.539,.398,ze),I(0,1.566,.249,.086,.085,.072,15631954),T(0,1.484,.247,.094,.018,.013,8011060);for(let C of[-1,1])I(.105*C,1.621,.246,.042,.072,.026,ze),a&&(I(.113*C,1.636,.261,.014,.019,.009,16775143),I(.226*C,1.56,.061,.079,.139,.098,vm),u%4===2&&(L("wheel",C*.105,1.62,.272,.147,.132,.102,5454893),T(0,1.625,.269,.07,.012,.023,ze)),T(.105*C,1.686,.248,.099,.026,.019,Xi,0,.091*C),I(.15*C,1.548,.242,.086,.042,.019,15959653)),T(C*.251,1.627,-.016,.094,.249,.292,p);if(I(0,1.817,0,.646,.396,.622,p),T(0,1.808,.167,.562,.193,.275,p),s===1&&T(0,1.848,.304,.497,.129,.021,9331273),s===0)T(0,1.741,.26,.498,.047,.24,ze),L("pole",0,1.848,.018,.639,.221,.639,3230786),L("pole",0,1.772,.027,.63,.052,.63,2107180),L("pole",0,1.951,.013,.668,.036,.668,6848877),T(0,1.79,.326,.376,.021,.041,Vs),I(0,1.851,.31,.119,.138,.032,Vs),I(0,1.854,.323,.082,.098,.031,14361365);else if(s===2)T(0,1.775,.303,.485,.041,.225,p);else if(s===6)T(0,1.501,.215,.46,.163,.123,3418932);else if(s>2&&(u%2?I(0,2.016,0,.171,.18,.17,m):T(0,1.852,.281,.523,.18,.092,p),u%5===1&&T(0,1.511,.253,.169,.051,.033,Xi),a))for(let C of[-1,1])T(C*.262,1.578,.045,.115,.175,.189,p)}function Mm(e,t,n,i,s){for(let[r,o,a,c]of[[0,1,.22,$f],[.11,.66,.052,wi],[.14,.51,.024,3683656],[.16,.32,.029,wi]])e("tyre",n*(i+r),s,t,s*2*o,a,s*2*o,c,0,Math.PI/2)}function ko(e,t,n,i,s,r,o=!1,a=!1,c=100){let l=oe(e,n,i,s),u=(...h)=>l("box",...h);l("shade",0,.022,0,3.65,7,1,526105,0,0,-Math.PI/2),l("shade",0,.023,0,2.75,5.44,1,460058,0,0,-Math.PI/2),l("round",0,.584,0,1.806,.583,4.48,r),u(0,.466,0,1.8,.296,4.29,r),u(0,.855,-.019,1.791,.101,4.124,r),l("glass",0,1.172,-.219,1.72,.562,2.722,16777215),l("round",0,1.46,-.324,1.48,.105,1.756,r),l("round",0,1.507,-.341,1.39,.034,1.58,13096685);for(let h of[-1,1]){for(let f of[-1,1])Mm(l,1.425*f,h,.846,.344),l("box",h*.791,1.17,-.246+f*1.104,f>0?.076:.149,.753,f>0?.091:.22,r,0,h*.236,f>0?-.796:.696),u(h*.904,.667,f*.046,.013,.384,.021,Xi),u(h*.914,.766,f*.59-.47,.029,.046,.158,ze);if(u(h*.799,1.16,-.127,.068,.55,.113,ze,0,h*.24),u(h*.751,1.368,-.31,.031,.038,1.72,5399681),u(h*.909,.521,0,.028,.089,2.193,ze),u(h*.91,.875,-.104,.03,.044,2.855,wi),u(h*.93,.946,.781,.264,.055,.076,ze),l("round",h*1.03,.993,.786,.224,.154,.117,ze),u(h*1.03,.994,.725,.181,.106,.024,wi),u(0,.391,h*2.199,1.851,.169,.189,ze),u(0,.43,h*2.285,1.802,.029,.019,wi),u(h*.583,.68,2.229,.533,.243,.038,ze),(c>=70||h===1)&&l("glow",h*.557,.68,2.258,.39,.163,.027,16775875),l("glow",h*.794,.68,2.253,.079,.162,.028,16745756),l("glow",h*.599,.678,-2.237,.456,.185,.041,a?16728627:13179158),a&&(l("halo",h*.599,.676,-2.309,1.335,1.087,1,16721174,Math.PI),l("pool",h*.573,.036,-2.461,1.84,2.594,1,16131598,0,0,-Math.PI/2)),l("glow",h*.41,.68,-2.26,.078,.137,.023,16757331),(c>=70||h===1)&&l("halo",h*.57,.67,2.303,1.36,1.16,1,16756549),l("pool",h*.68,.018,4.43,2.459,6.62,1,16756296,-h*.065,0,-Math.PI/2),l("pool",h*.66,.017,-2.65,1.4,2.7,1,12395041,0,0,-Math.PI/2),o){u(h*.917,.628,-.1,.018,.107,2.135,ze);for(let f=0;f<16;f++)u(h*.929,.628+(f%2-.5)*.055,f*.133-1.101,.012,.052,.11,16777215);t(l,"\u51FA\u79DF",h*.926,.756,.359,.432,.169,"#186052","#fff3be",h*Math.PI/2),t(l,"TAXI",0,1.666,-.264+h*.143,.578,.219,"#ffdf5b","#251c18",h===1?0:Math.PI),t(l,"\u677E A\xB71966",0,.487,h*2.301,.492,.156,"#19457c","#fcf9df",h===1?0:Math.PI)}}u(0,.68,2.245,.647,.218,.031,ze);for(let h=0;h<3;h++)u(0,.609+.07*h,2.265,.574,.016,.017,wi);for(let h of[-1,1])u(h*.341,.925,1.146,.547,.027,.042,ze,-.157),u(h*.472,.916,1.575,.026,.019,.163,ze);if(c<100){for(let h=0;h<5;h++)u(-.6+h*.055,.912,1.8,.025,.012,.38-h*.047,5128515,.7);for(let h of[-1,1])for(let f=0;f<3;f++)u(h*.93,.76+f*.031,-1.51,.021,.022,.49-f*.103,5719096,0,0,.14);c<70&&u(-.45,.974,1.676,.85,.094,1.12,r,.04,.092,-.15),c<40&&u(-.18,.28,2.36,1.89,.15,.13,ze,.18,.13)}o&&u(0,1.639,-.264,.59,.249,.266,16758808)}function bm(e,t,n,i,s){let r=oe(e,n,i,s);r("shade",0,.019,0,4.8,12,1,789542,0,0,-Math.PI/2),r("round",0,1.66,0,2.53,2.692,9.45,16772541),r("box",0,.914,0,2.558,1.091,9.286,1544070),r("box",0,1.27,0,2.57,.089,9.295,14261320),r("round",0,2.974,0,2.399,.144,8.971,15069183),r("box",0,.462,4.673,2.431,.189,.192,ze);for(let o of[-1,1]){for(let a of[-1,1])r("box",o*.57,2.007,a*4.697,1.074,.975,.066,2241869),Mm(r,a*2.99,o,1.216,.491);for(let a=0;a<7;a++)r("box",1.272*o,2.054,-3.7+a*1.225,.034,.964,1.102,2307927),r("box",1.291*o,2.319,-3.7+a*1.225,.028,.23,1.066,5466249);r("glow",o*.912,.911,4.68,.281,.232,.103,16776357),r("pool",o*.984,.025,6.1,3,6,1,16758108,0,0,-Math.PI/2),t(r,"\u677E \u5317 \u516C \u4EA4",o*1.297,.929,0,2.37,.466,"#146761","#fff8cb",o*Math.PI/2)}t(r,"1 \u8DEF\u3000\u706B\u8F66\u7AD9",0,2.728,4.709,1.703,.346,"#ffefbe","#9d2819")}function Kf(e,t,n,i,s=!0,r=100,o=!1){let{x:a,z:c,angle:l}=n;ko(e,t,a,c,l,15922164,!1,o||n.path?.length===0,r);let u=oe(e,a,c,l);u("pole",-.58,1.46,-1.742,.023,1.091,.023,ze,0,0,-.23),u("box",0,.932,1.695,.77,.044,.723,2246792),u("star",0,.961,1.725,.336,.336,.032,Vs,0,0,-Math.PI/2),t(u,"\u677E \u5317 \u516C \u5B89",0,.971,-1.915,.864,.243,"#154678","#ffffff",Math.PI),u("box",0,1.59,-.24,1.34,.12,.32,ze);for(let h of[-1,1]){u("box",h*.915,.57,0,.022,.25,2.02,1594258),t(u,"\u516C \u5B89",h*.94,.661,.23,.72,.32,"#eff2f3","#15437a",h*Math.PI/2),t(u,"\u677E A\xB70196",0,.479,2.312*h,.56,.168,"#eeeeea","#262439",h>0?0:Math.PI),u("box",h*.919,.457,0,.021,.039,2.16,15648851),u("box",h*.55,.73,-2.284,.47,.092,.036,13903399);let f=s&&Math.sin(i*7)*h>0,d=h>0?16721952:2717695;if(u("glow",h*.37,1.73,-.24,.61,.18,.29,f?d:h>0?9184043:2444685),f){for(let x of[0,Math.PI])u("halo",h*.37,1.78,-.24,3.5,3.5,1,d,x);u("pool",h*1.7,.047,0,5,7,1,d,0,0,-Math.PI/2)}}}var si=3031370,Hs=16187391,Ti=16763751,Ph=14890275,Xe=Math.PI;function b2(e,t){let n=document.createElement("canvas");n.width=2048,n.height=768;let i=n.getContext("2d");i.scale(10,10),i.translate(100,-128);let s=i.createLinearGradient(0,128,0,170);for(let[a,c]of[[0,"#ecf9ff"],[.08,"#8db8c1"],[.35,"#76a5ba"],[.66,"#376c89"],[.74,"#22445d"],[1,"#1a3648"]])s.addColorStop(a,c);i.fillStyle=s,i.fillRect(-100,128,205,80);for(let a=0;a<4500;a++){let c=200*t()-100,l=128+t()*55;i.fillStyle=t()>.33?"#d3f9ff28":"#195e7018",i.fillRect(c,l,t()*(l>156?7:2.5),.03+t()*.14)}for(let a=0;a<400;a++){let c=200*t()-100,l=129+t()*27;i.beginPath(),i.strokeStyle=a%4?"#fff5":"#25456059",i.lineWidth=.064,i.moveTo(c,l);for(let u=1;u<6;u++)i.lineTo(c+u*.67,l+u*Math.sin(a)*.7+t()*.42);i.stroke()}for(let a=0;a<85;a++){i.strokeStyle=a<2?"#eefaff":"#fcffff42",i.lineWidth=a<2?.22:.055,i.beginPath();let c=a<2?a*4:t()*6-1;i.ellipse(-13.5,140,20-c,12-c,0,a<2?0:t()*Xe,a<2?Xe*2:Xe+t()*Xe),i.stroke()}i.textAlign="center",i.fillStyle="#e4f9ffe0",i.font="bold 3px serif",i.translate(-13.5,140),i.rotate(Xe),i.fillText("\u677E \u5317  \xB7  1 9 9 6",0,1,19);let r=new Us(n);r.colorSpace=Ze,r.anisotropy=4;let o=new ke(new ti(204.8,76.8),new Ao({map:r,specular:7181736,shininess:36}));return o.rotation.x=-Xe/2,o.position.set(2.4,.012,166.4),e.add(o),o}function Sm(e,t){let n=Gi(1212),i=b2(e,n),s=T2(e),r=Wi(e,t.materials),o=Wi(e,t.materials),{put:a}=o;for(let c=-96;c<100;c+=16){a("box",c,2.92,165,2.7,5.9,5.2,7630442),a("box",c,5.6,165,3.25,.64,6,11973537),a("box",c+8,6,165,16,.62,4.9,si),a("box",c+8,6.35,165,16,.1,5,Hs);for(let l of[-1,1]){let u=165+l*2.24;a("box",c+8,11.4,u,16,.41,.38,si),a("snowCap",c+8,11.64,u,16,.12,.39,Hs);for(let h=0;h<4;h++){let f=c+h*4;a("box",f,8.75,u,.24,5.5,.28,si),a("box",f+2,8.84,u,6.53,.26,.31,6963251,0,(h%2?1:-1)*.907),a("box",f,11.4,165,.27,.28,4.6,si),l<0&&(a("glow",f,6.31,u-.3,.26,.25,.16,Ti),a("halo",f,6.31,u-.4,2,2,1,16742949,Xe))}}a("pool",c,.026,160,2,11,1,Ti,0,0,-Xe/2),a("bankRock",c+8,-1,187,31,9,20,Hs);for(let l=0;l<5;l++){let u=1.4+n()*3;a("rock",c+l*3.2,.18,178+n()*3,5,u,6,8689837),a("bankRock",c+l*3.2,.48,178.8,5,u,5,Hs)}}for(let c=0;c<96;c++){let l=n()*200-100,u=184+n()*8,h=3+n()*8;a("tip",l,2+h/2,u,h*.56,h,h*.56,1655358),a("treeTop",l,2+h*.68,u,h*.43,h*.78,h*.43,Hs),c%4===0&&a("box",l,h,197,8,h*2,9,4547196)}for(let c=0;c<6;c++){let{x:l,z:u}=Zn[c];r.put("pole",l,1.32,u,.06,2.67,.06,si),r.put("pole",l,.16,u,.58,.31,.58,Ph),r.put("glow",l,2.68,u,.16,.16,.16,Ti),r.put("shade",l,.024,u,1.6,1.6,1,1381683,0,0,-Xe/2)}return o.flush(),r.flush(),(c,l,u)=>{i.visible=c&&re(l),r.show(i.visible),s(c&&!i.visible,u),o.show(c)}}function S2(e,t,n){let i=(t*7+116)%290-97;for(let s=0;s<8;s++){let r=i-s*11;if(!(Math.abs(r-n)>70||Math.abs(r)>105)){e("round",r,8.12,165,10.65,2.64,3.17,s?1591095:8856857),e("box",r,8.02,163.39,10.42,.19,.04,Ti),e("round",r,9.46,165,10.56,.42,3.1,12768476);for(let o=-4;o<=4;o++)e("glow",r+o*1.08,8.68,163.38,.8,.8,.04,(s+o)%4?16764797:8677461);for(let o of[-3.7,3.7])e("box",r+o,6.64,165,2.4,.51,2.7,1381924);s||e("halo",r+4.86,8.64,163.22,4,4,1,Ti,Xe)}}}function w2(e,t,n,i){for(let s of[-1,1]){let r=oe(e,20+s*4.7,92,Xe);r("box",0,.46,1.8,4,.9,.89,9720111),r("box",0,.94,1.8,4.1,.11,.96,14199915);for(let o of[-1,1])r("pole",o*1.94,1.27,1.83,.075,2.52,.075,si);for(let o=0;o<12;o++){let a=(o-5.5)*.36,c=o%2?16769442:s<0?Ph:1673346;r("box",a,2.71,1.47,.37,.115,2.23,c,0,0,.17),r("box",a,2.39,2.54,.37,.32,.067,c)}if(!i){r("box",0,1.61,1.8,3.9,1.4,.94,5924701);continue}t(r,s<0?"\u51BB\u68A8 \xB7 \u4E09\u5143\u4E00\u888B":"\u51B0 \u7CD6 \u846B \u82A6",0,.52,2.27,2.5,.58,"#962312","#fff8dc"),pn(r,.78,.67,0,s<0?3:4,0,n,!0,0);for(let o=0;o<13;o++){let a=(o-6)*.275;s>0&&r("pole",a,1.46,1.79,.03,1,.03,Ti);for(let c=0;c<4;c++)s>0?r("ball",a,1.4+c*.15,1.79,.17,.17,.17,c%2?11866115:16532768):r("rock",a,1.13+(c===3?.21:0),c===3?1.77:1.54+c*.25,.31,.29,.31,o%3?4991265:11360797)}}}function wm(e,t,n,i){if(e.z>74){if(S2(t,e.block.arrival!=null&&i>0?i-e.block.arrival+2:i,e.x),re(e))for(let r=0;r<6;r++){let{x:o,z:a}=Zn[r],c=e.block.race?.next,l=c!=null&&c%6===r,u=.14*Math.sin(i*4+r);t("glow",o+.53,2.18,a,1.1,.65,.04,l?16768064:13837852,u),l&&(t("tip",o,3.56+.25*Math.sin(i*5),a,.98,1.13,.98,Ti,0,0,Xe),t("pool",o,.031,a,6,6,1,Ti,0,0,-Xe/2))}if(Ii(e)&&ue(e)>=5&&ue(e)<22&&E2(t,e,i),re(e)&&e.x<28&&ue(e)>=6&&ue(e)<22)for(let r=0;r<5;r++){let o=i*(.4+r*.041)+r*1.24,a=-13.5+12*Math.sin(o),c=140+5*Math.cos(o);pn(t,a,c,Math.atan2(12*Math.cos(o),-5*Math.sin(o)),r+1,i*4+r,i,!0,.62),t("shade",a,.024,c,2,2,1,1450800,0,0,-Xe/2)}}Math.abs(e.x-20)<30&&e.z<105&&w2(t,n,i,ue(e)>=5&&ue(e)<11);let s=e.block.shop;if(s&&Math.abs(e.x-20)<38&&e.z>90){n(t,Jo[s.brand],20,3.69,108.42,7.48,1.1,"#134137","#ffe187");for(let r of[-1,1])for(let o=0;o<10;o++)t("box",20+r*4.92+(o-4.5)*.43,2.7,109,.44,.11,2,o%2?16770993:[13186583,14120728,3901322][s.brand],0,0,.19)}}function T2(e){let t=document.createElement("canvas");t.width=1024,t.height=512;let n=t.getContext("2d"),i=Gi(77);n.fillStyle="#208695",n.fillRect(0,0,1024,512);for(let a=0;a<2900;a++)n.fillStyle=["#d8f6db55","#3fc1ba55","#10336345"][a%3],n.fillRect(i()*1024,i()*512,i()*50,i()*3);let s=new Us(t);s.colorSpace=Ze,s.wrapS=s.wrapT=cs,s.repeat.set(8,4);let r=new ke(new ti(204.8,76.8,128,64),new Ao({map:s,shininess:24,specular:9693665,emissive:137505}));r.rotation.x=-Xe/2,r.position.set(2.4,.11,166.4),e.add(r);let o=r.geometry.attributes.position;return(a,c)=>{if(r.visible=a,!!a){s.offset.x=c*.045;for(let l=0;l<o.count;l++){let u=o.getX(l),h=o.getY(l);o.setZ(l,.064*Math.sin(h*1.9+c*2+.45*u)+.025*Math.sin(u*2-c))}o.needsUpdate=!0,r.geometry.computeVertexNormals()}}}function Tm(e,t,n){let i=oe(e,t.x,t.z,t.angle),s=.06*Math.sin(n*2);i("round",0,.26+s,0,2.05,.46,4.63,7547937),i("round",0,.52+s,0,1.91,.23,4.4,15187321);for(let r of[-1,1]){i("round",.98*r,.59+s,0,.15,.63,4.44,672080),i("round",.98*r,.91+s,0,.17,.06,4.45,15986115);for(let a of[-1.36,1.36])i("wheel",1.08*r,.6+s,a,.64,.64,.74,16735528,Xe/2),i("pole",.92*r,1.65+s,a,.075,2.1,.075,si);let o=Math.max(0,1-(t.time-(t.block.wake??-2))*1.6);for(let a=0;a<14&&o>0;a++){let c=(n*.68+a/14)%1;i("rock",r*(.99+c*1.8),.175,-1-c*6,.17*(1-c)*o,.07,.56,Hs,.32*-r)}}for(let r=0;r<9;r++)i("box",(r-4)*.25,2.7+s-.018*(r-4)**2,0,.26,.12,3.2,r%2?16757570:16773580,0,-.13*(r-4));i("box",0,.88+s,1.27,1.7,.11,.41,7753013),i("pole",0,1.03+s,-2.06,.074,1.75,.074,si),i("glow",0,1.91+s,-2.06,.14,.15,.14,Ti),pn((r,o,a,c,...l)=>i(r,o,a+.6+s,c,...l),0,0,0,t.role,0,n,!0,0)}function E2(e,t,n){let i=(n*3.8+146)%420,s=105-Math.abs(i-210);if(Math.abs(t.x-s)>52)return;let r=oe(e,s,159,i<210?Xe/2:-Xe/2),o=.07*Math.sin(2*n);r("round",0,.39+o,0,2.56,.9,9.2,1389897),r("round",0,.77+o,0,2.61,.16,9.3,Ph),r("box",0,.99+o,0,2.5,.27,8.9,Hs),r("round",0,1.94+o,.25,2.31,1.71,6.8,16642238),r("round",0,2.87+o,.25,2.6,.22,7.2,1337182),r("pole",0,3.45+o,-1.9,.63,1.2,.63,si),r("pole",0,3.72+o,-1.9,.67,.25,.67,Ph),r("pole",0,3.62+o,2.2,.07,1.44,.07,si),r("glow",0,4.34+o,2.2,.2,.2,.2,Ti),r("box",0,2.15+o,3.66,1.92,.91,.06,si);for(let a of[-1,1]){for(let c=0;c<6;c++)r("box",a*1.16,2.11+o,c*1.05-2.42,.05,.9,.82,ue(t)>18?Ti:2512996);for(let c=-1;c<=1;c++)r("wheel",a*1.31,.9+o,c*2.95,.69,.69,.81,si,Xe/2);for(let c=0;c<19;c++){let l=(n+c/19)%1;r("rock",a*(1.28+1.9*l),.19,2-12*l,.23*(1-l),.1,.86,Hs)}}}var Gs=16761691,A2=10825246,Hn=2499638,jf=[16758091,6682074,16732482,16770476];function Em(e,t,n,i,s,r,o){let a=Math.ceil(s/.47);for(let c=0;c<a;c++){let l=(c+.5)/a,u=(l-.5)*s,h=n-2.6*l*(1-l),f=o?jf[(c+Math.floor(r*2))%4]:Gs;e("box",t+u,h,i,s/a+.02,.023,.027,Hn,0,Math.atan(2.6*(2*l-1)/s)),e("glow",t+u,h-.062,i,.087,.114,.09,f),c%2===0&&e("halo",t+u,h-.073,i,.66,.66,1,f)}}function Am(e,t,n,i,s){let r=.1*Math.sin(s*1.8+t);e("pole",t,n+.55,i,.029,.62,.029,Hn),e("pole",t,n+.27,i,.29,.1,.29,Gs),e("ball",t,n,i,.51,.55,.51,16463909,0,r);for(let o=-1;o<=1;o++)e("wheel",t,n,i,.53,.546,.25,16746021,o*1.1,r);e("pole",t,n-.266,i,.27,.09,.27,Gs),e("pole",t+.16*r,n-.462,i,.076,.33,.077,14959904,0,r),e("halo",t,n,i+.26,1.43,1.43,1,16531985)}function C2(e,t,n){if(t===0||t===5){let s=.45+.1*Math.sin(4.62*n);e("box",0,1.107,.35,s,.396,.29,Hn);for(let r=-4;r<=4;r++)e("box",r*s*.109,1.107,.36,.018,.37,.301,16756330);for(let r of[-1,1])e("round",r*(s*.5+.078),1.107,.35,.167,.47,.331,9845022);for(let r=0;r<8;r++)e("box",s*.5+.072,.939+r*.047,.522,.13,.04,.024,16776168)}else if(t===2){e("pole",0,.799,.55,.618,.435,.618,9845022);for(let s of[.597,1.008])e("pole",0,s,.55,.63,.046,.63,15323300);for(let s of[-1,1])e("pole",s*.19,1.19,.44,.029,.518,.029,Gs,0,s*.44,1.34+s*.49*Math.cos(n*7))}else e("pole",0,.789,.415,.042,1.58,.042,Hn),e("pole",0,.08,.415,.408,.044,.408,Hn),e("pole",0,1.491,.415,.098,.31,.098,Hn,0,0,1.22),e("ball",0,1.54,.293,.152,.152,.164,13555677)}function R2(e,t,n,i,s){let r=i==="table"?A2:i==="print"?4544852:2115699;e("box",0,1.55,0,2.18,1.21,.1,Hn);for(let a=-1;a<=1;a++){e("box",a*.64,1.56,.072,.58,.94,.044,16772025,0,a*.07);for(let c=0;c<4;c++)e("box",a*.64,1.53-c*.1,.116,.41,.029,.035,Hn);e("box",a*.64,1.863,.103,.39,.17,.031,o(a))}function o(a){return[10175784,2971745,6441048][a+1]}for(let a of[-1,1])e("pole",a*1.13,1.24,0,.07,2.48,.07,Hn);if(e("box",0,2.49,.04,2.53,.124,.8,r),e("box",0,2.57,.062,2.56,.069,.792,13293798),t(e,n,0,2.242,.144,2.17,.474,i==="table"?"#a92d1d":"#173552","#ffdd92"),e("pool",0,.05,.48,4,2.4,1,16745278,0,0,-Math.PI/2),i==="lamp")e("star",0,1.54,.18,1.07,1.07,.08,Gs),e("halo",0,1.55,.21,2.45,2.45,1,Gs);else if(i==="table"){e("box",0,.534,.12,2.3,.85,.688,r),e("box",0,.989,.099,2.424,.09,.85,12877631);for(let a of[-1,1]){e("wheel",a*.745,.295,.5,.572,.572,.66,Hn),e("pole",a*.48,1.169,.19,.71,.289,.71,13999705),e("pole",a*.48,1.312,.19,.65,.017,.65,14927765);for(let c=0;c<5;c++){let l=c*1.257,u=(s*.56+c*.2)%1;e("ball",a*.48+.2*Math.sin(l),1.34,.19+.17*Math.cos(l),.199,.127,.156,16772292,l),e("mist",a*.48+Math.sin(s+l)*.14,1.372+u,.3,.12+.37*u,.22+.46*u,1,11783387)}}}else if(i==="song"){e("round",0,1.42,.16,1.92,.79,.27,Hn);for(let a of[-1,1])e("wheel",a*.584,1.45,.31,.517,.517,.398,11715787),e("pole",a*.584,1.45,.31,.33,.075,.33,4539731,0,0,1.57);for(let a=-3;a<=3;a++)e("glow",.077*a,1.454,.322,.051,.218+.172*Math.sin(s*6+a),.03,Gs)}}function Cm(e,t,n,i,s,r){let o=u=>Math.hypot(u.x-e.x,u.z-e.z)<39;if(!s)for(let u of Jn){let h=pt[Nn(e,u.id)],f=wn(e,u.id);if(!o(h))continue;let d=h.z===9||h.z===-31?Math.PI:0,x=oe(t,h.frontX,h.z,d);if(f==null)e.duty?.phase!=="chase"&&(Am(x,2.38,2.32,-1.46,i),x("box",2.38,3.136,-2.14,.075,.09,1.47,Hn),n(x,"\u591C \u8BDD",2.38,1.56,-1.45,.86,.339,"#80251f","#ffdf8b"));else{let g=oe(x,-2.66,-2.2);R2(g,n,u.ends[f][6],u.id,i),Em(x,0,3.73,-.76,7.81,i,!1)}}let a=s?0:Qe(e).length;if(!s&&!o(pt[0]))return;let c=oe(t,16,-9),l=!s&&e.night?.show!=null;if(!(!s&&a===0)){Em(c,0,5.1,.43,16,i,l);for(let u of[-1,1]){c("pole",u*8,2.65,.43,.078,5.3,.078,Hn);for(let h=0;h<3;h++)Am(c,u*(7.94-h*1.16),4.11-h*.166,.43,i)}if(a>=3){n(c,l?e.night.show?"\u8857 \u574A \u5408 \u5F71":"\u591C \u73ED \u8FD4 \u573A":"\u7B49 \u4F60 \u8FD4 \u573A",0,3.12,.47,3.33,.55,"#8c2625","#ffefa3");for(let u=0;u<a;u++)c("star",(u-(a-1)*.5)*.491,2.612,.46,.31,.31,.049,Gs)}if(l){for(let u=0;u<a+(a===5?1:0);u++){let h=(u%2===0?-1:1)*(2.36+Math.floor(u/2)*1.23),f=e.night.show?0:-Math.sign(h)*.37;pn(c,h,-.62,f,3+u%3,i*5+u,i,!0,e.night.show?0:.18,!1,u+3),e.night.show||C2(oe(c,h,-.62,f),u,i),c("pool",h,.063,-.62,2,2.4,1,jf[u%4],0,0,-Math.PI/2)}if(!(r>.7))for(let u=0;u<3;u++){let h=(i*.46+u*.33)%1,f=jf[(u+Math.floor(i*.46))%4];for(let d=0;d<26;d++){let x=d*2.4,g=(1.2+d%3*.5)*Math.sqrt(h),p=.098*(1-h);c("glow",(u-1)*4.1+Math.cos(x)*g,6.34+Math.sin(x)*g-1.6*h*h,.77,p,p*1.6,p,f,0,x)}}}}}var ps=15184480,qi=2106931,zo=16772033;function Qf(e,t,n=0){let i=n?(s,r,o,...a)=>e(s,r,o+n,...a):e;if(n||i("shade",0,.024,0,.98,.64,1,1578528,0,0,-Math.PI/2),t==="tape"){i("box",0,.07,0,.66,.107,.39,qi),i("box",0,.129,.124,.53,.009,.056,zo);for(let s of[-1,1])i("pole",s*.152,.133,-.027,.18,.019,.18,6911362),i("pole",s*.152,.149,-.027,.092,.012,.092,zo),i("pole",s*.152,.156,-.027,.043,.012,.043,qi)}else if(t==="case"){i("round",0,.198,0,.83,.37,.5,6895911),i("box",0,.21,0,.84,.027,.51,ps);for(let s of[-1,1])i("box",s*.25,.2,0,.059,.38,.518,qi),i("box",s*.25,.225,.266,.081,.075,.04,ps);i("round",0,.207,.293,.234,.043,.065,ps)}else if(t==="wire"){for(let s=0;s<6;s++)i("wheel",0,.046+s*.052,0,.48,.48,.83,s%2?12020801:14455887,0,0,Math.PI/2);i("box",.29,.055,.21,.36,.05,.055,12020801)}else if(t==="key"){i("wheel",-.16,.073,0,.25,.25,1.3,ps,0,0,Math.PI/2),i("box",.123,.073,0,.39,.044,.066,ps);for(let s=0;s<3;s++)i("box",.16+s*.069,.073,.06,.043,.043,.105,ps)}else if(t==="watch"){i("pole",0,.09,0,.44,.12,.44,ps),i("pole",0,.16,0,.365,.028,.365,zo),i("box",.038,.18,-.05,.02,.013,.16,qi,-.6),i("box",0,.182,.062,.019,.014,.124,qi);for(let s of[-1,1])i("box",0,.068,.32*s,.18,.047,.28,7029809)}else{i("box",0,.055,0,.48,.039,.651,zo);for(let s=0;s<6;s++)i("box",0,.08,s*.055-.19,.36-s*.016,.009,.017,qi);i("pole",.092,.08,.202,.12,.015,.12,11744807)}}function Rm(e,t,n,i){if(!ui(e))return;let s=e.duty,r=Me(e),o=Te(e);if(s.phase==="call")return;let a=s.fugitive;if(a){ko(t,n,a.x,a.z,a.angle,o.color,!1,s.phase==="act");let h=oe(t,a.x,a.z,a.angle);n(h,o.car,0,.497,-2.306,.67,.181,"#14477c","#f6faff",Math.PI),h("box",0,1.55,-.39,1.21,.05,1.42,qi);for(let f of[-1,1])h("box",f*.52,1.626,-.39,.052,.095,1.42,11713731);h("pool",0,.052,0,4.4,6,1,16401176,0,0,-Math.PI/2)}if(en(e,r)>38)return;let c=Math.sign(r.z-Math.round(r.z/40)*40);if(s.phase==="act"){let h=Math.max(0,(s.elapsed-1.46)/3.14),f=r.x+(a?a.x-r.x:8)*h,d=r.z+(a?a.z-r.z:0)*h*.88,x=h?Math.atan2(a?a.x-r.x:8,a?a.z-r.z:0):c>0?0:Math.PI;pn(t,f,d,x,6,i*13,i,!0,h?1:.14);let g=oe(t,f,d,x);if(a){let p=.79+.24*Math.sin(Math.min(1,s.elapsed/1.46)*Math.PI);if(s.id===0){g("round",.34,p,.317,.58,.246,.38,qi),g("box",.34,p+.05,.51,.36,.042,.02,7829640);for(let m=0;m<3;m++)g("glow",.25+m*.08,p-.042,.513,.051,.028,.034,m?9096338:16660248)}else if(s.id===1)Qf(oe(g,.34,.3),"case",p-.294);else if(s.id===3)Qf(oe(g,.34,.3),"wire",p-.176);else{for(let m=0;m<5;m++)g("box",.34,p+m*.048,.3,.521,.042,.42,m%2?zo:14669756);g("box",.34,p+.09,.3,.036,.249,.43,10777913)}}else if(s.elapsed<1.5){let p=s.elapsed/1.5;t("box",f+p*1.5,1-p*p*.93,d+p*.49,.249,.049,.209,s.id===2?ps:zo,i*6,i*4)}}let l=hi(e);for(let h of l){let f=h.slot;if(f>2){pn(t,h.x,h.z,Math.atan2(e.x-h.x,e.z-h.z),f===3?4:5,0,i,!0,0,!1,f+s.id*3);continue}let d=oe(t,h.x,h.z,c===-1?-.2:Math.PI+.25);if(Qf(d,o.items[f][0]),s.phase!=="act"){let x=s.seen.includes(f)?3578769:16759848;for(let g of[-1,1])d("box",-.57,.181,.076*g,.34,.365,.027,x,0,0,g*.43);n(d,""+(f+1),-.57,.193,.132,.214,.234,s.seen.includes(f)?"#328c7a":"#ffb629","#17222e"),d("pool",0,.03,0,1.8,1.6,1,x,0,0,-Math.PI/2)}}if(s.phase==="act")return;let u=oe(t,r.x,r.z+c*1.85,c>0?Math.PI:0);for(let h of[-1,1])u("box",3.75*h,.071,0,.49,.128,.49,qi),u("pole",3.75*h,.52,0,.084,.99,.084,12667431),u("ball",3.75*h,1.05,0,.14,.14,.14,ps);for(let h=0;h<2;h++){let f=.94-h*.32;u("box",0,f,0,7.5,.115,.015,16760368);for(let d=0;d<24;d++)u("box",-3.53+d*.307,f,0,.112,.147,.026,qi,0,-.59)}}function Ws(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t,n(i.getContext("2d"),e,t);let s=new Us(i);return s.colorSpace=Ze,s.anisotropy=4,s}function Lh(e,t,...n){let i=e.createLinearGradient(0,0,0,t);return n.forEach((s,r)=>i.addColorStop(r/(n.length-1),s)),i}function ne(e,t,...n){e.fillStyle=t,e.fillRect(...n)}function Tr(e,t,n,i,s,r,o){e.fillStyle=r,e.font="900 "+s+'px "Noto Serif CJK SC",serif',e.textAlign="center",e.textBaseline="middle",e.fillText(t,n,i,o)}function Im(e){let t=Gi(12),n=Ws(2048,2048,(s,r,o)=>{ne(s,"#35425b",0,0,r,o);for(let a=0;a<11500;a++)ne(s,t()<.5?"#17172f26":"#a1bfd315",t()*r,t()*o,t()*60,t()*12);s.translate(r/2,o/2),s.scale(r/40,o/40);for(let a=0;a<4;a++){s.rotate(Math.PI/2),ne(s,"#ce9759",-.065,11,.13,10);for(let c=0;c<9;c++)ne(s,"#abb8c5",-6+c*1.4,8,.69,1.95);ne(s,"#a9b4c4",-6.8,10.65,13.6,.11),ne(s,"#93a7bc",7.04,7,.12,14);for(let c of[2.55,4.04,5.46,6.98]){ne(s,"#0d18323b",c,0,.34,20);for(let l=0;l<1800;l++)ne(s,t()<.7?"#20264126":"#c6edf224",c+t()*.61-.14,t()*20,.04,.22)}for(let c=0;c<6e3;c++)ne(s,"#bfdbed28",7.6-Math.pow(t(),3)*1.42,7.4+t()*13,t()*.28,.07);for(let c=0;c<4900;c++)ne(s,"#17162728",t()*20,t()*20,t()*.3,.05);for(let c=0;c<14;c++){let l=t()*7,u=t()*18;s.beginPath(),s.moveTo(l,u);for(let h=0;h<9;h++)s.lineTo(l+=t()*.45-.15,u+=t()*.32);s.lineWidth=.026,s.strokeStyle="#161f3577",s.stroke()}ne(s,Lh(s,19,"#8ea1bf","#dae4ed"),7.48,7.48,13,13);for(let c=0;c<2e3;c++)ne(s,"#646a8730",7.5+t()*12.5,7.5+t()*12.5,t()*.31,.055)}});n.wrapS=n.wrapT=cs,n.repeat.set(5,7);let i=new ke(new ti(200,280),new ei({map:n}));return i.position.z=40,i.receiveShadow=!0,i.rotation.x=-Math.PI/2,e.add(i),i.material}function Pm(){let e={},t=Gi(121),n=(a,c={})=>["pane",new zi({map:a,...c})],i=Ws(256,128,(a,c,l)=>{ne(a,Lh(a,l,"#7592ae","#3b5876","#1d304b","#162032"),0,0,c,l);for(let u of[0,118,143,161,229])a.beginPath(),a.moveTo(u,0),a.lineTo(u+76,128),a.lineTo(u+112,128),a.lineTo(u+24,0),a.fillStyle="#adddff18",a.fill();for(let u=0;u<6;u++)ne(a,"#ffd38546",u*44,39+t()*25,t()*7,t()*8)});e.glass=["cab",new zi({map:i})];let s=Ws(512,512,(a,c,l)=>{ne(a,"#aa9b98",0,0,c,l);for(let u=0;u<32;u++)for(let h=-1;h<8;h++){let f=h*64+u%2*32,d=u*16,x=Math.floor(t()*52+188);ne(a,"rgb("+x+","+(x-7)+","+(x-9)+")",f,d,62,14),ne(a,"#653d372e",f,d,62,2)}for(let u=0;u<9e3;u++)ne(a,"#42281b16",t()*512,t()*512,t()*7,t()*4)});s.wrapS=s.wrapT=cs;let r=new ei({map:s});r.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    vMapUv=vec2(p.x+p.z,p.y)/4.;`)},e.brick=["box",r];for(let a of[!1,!0])e[a?"warm":"cold"]=n(Ws(192,224,(c,l,u)=>{if(ne(c,Lh(c,u,...a?["#ffd17b","#ffeaac","#d17943","#87392c"]:["#7796bc","#303f5c","#152238"]),0,0,l,u),a){for(let h=0;h<15;h++)ne(c,"#92392024",t()*l,0,t()*20,224);for(let h=0;h<12;h++)ne(c,"#4120357a",t()*l,150+t()*60,t()*22,96);ne(c,"#fffbda",56,64,80,9)}else c.fillStyle="#d3f5ff19",c.beginPath(),c.moveTo(0,185),c.lineTo(120,0),c.lineTo(163,0),c.lineTo(10,224),c.fill();for(let h of[0,91,183])ne(c,"#282635",h,0,9,u);for(let h of[0,49,215])ne(c,"#2b2937",0,h,l,9);ne(c,"#130d2359",0,0,l,22)}));for(let[a,c,l]of[["shade",.84,!1],["pool",.76,!0],["halo",.68,!0],["mist",.32,!1]])e[a]=n(Ws(128,128,(u,h,f)=>{let d=u.createRadialGradient(64,64,0,64,64,64);for(let[x,g]of[[0,1],[.23,a==="halo"?.4:.84],[.6,.22],[1,0]])d.addColorStop(x,"rgba(255,255,255,"+g*c+")");ne(u,d,0,0,h,f)}),{transparent:!0,depthWrite:!1,blending:l?Ka:as});function o(a,c,l,u,h,f,d,x="#932833",g="#ffe6a2",p=0){let m=c+x+g;if(!e[m]){let y=d>f*1.4,M=y?128:Math.round(144*f/d),w=y?Math.round(128*d/f):144;e[m]=n(Ws(M,w,(L,T,I)=>{ne(L,x,0,0,T,I),ne(L,Lh(L,I,"#ffffff24","#00000000","#14091646"),0,0,T,I),L.strokeStyle=g,L.lineWidth=3,L.strokeRect(6,6,T-12,I-12),L.shadowColor="#21121a",L.shadowOffsetY=5,L.shadowBlur=6,y?Array.from(c).forEach((C,b)=>Tr(L,C,T/2,(b+.53)*I/c.length,94,g,T*.83)):Tr(L,c,T/2,I*.53,100,g,T*.9)}))}a(m,l,u,h,f,d,1,16777215,p)}for(let a of[!1,!0])e[a?"movie":"poster"]=n(Ws(256,384,(c,l,u)=>{if(ne(c,"#e7cd98",0,0,l,u),ne(c,a?"#153955":"#ad2820",9,9,l-18,u-18),c.fillStyle=a?"#d56b33":"#ffce64",c.beginPath(),c.arc(128,154,96,0,2*Math.PI),c.fill(),Tr(c,a?"\u591C \u73ED":"1996",128,48,43,"#fff3bb",214),a){for(let h=0;h<13;h++){let f=106+t()*108;ne(c,"#121c37",9+h*18,f,18,271-f);for(let d=0;d<4;d++)ne(c,"#ffc678",12+h*18,f+7+d*12,6,5)}Tr(c,"\u4ECA \u665A \u653E \u6620",128,295,37,"#ffe5bd",212)}else c.save(),c.translate(128,153),c.rotate(-.785),ne(c,"#d42e1d",-74,-74,148,148),c.restore(),Tr(c,"\u798F",128,154,125,"#ffdfa0",153),Tr(c,"\u65B0 \u6625 \u8054 \u6B22",128,295,41,"#ffe3ae",205);Tr(c,a?"20 : 15":"\u677E\u5317\u5DE5\u4EBA\u6587\u5316\u5BAB",128,341,27,"#ffdb87",221)}));return e.clock=n(Ws(256,256,a=>{ne(a,"#312332",0,0,256,256),a.translate(128,128),a.beginPath(),a.arc(0,0,121,0,Math.PI*2),a.fillStyle="#ffe4a3",a.fill();for(let c=0;c<12;c++)a.rotate(Math.PI/6),ne(a,"#452d29",-5,-113,10,22);a.rotate(Math.PI/3),ne(a,"#321e28",-5,-85,10,90),a.rotate(-Math.PI),ne(a,"#321e28",-8,-67,16,74)})),{materials:e,sign:o}}var Le=15857151,Ei=10392978,le=2369336,ri=16768158,Er=11416353,Dh=2380394,De=Math.PI;function Lm(e,{materials:t,sign:n}){let i=Gi(1996),s=[],r=[];function o(u,h,f,d,x,g,p,m=2){let y=oe(u,h,f,d),M=(..._)=>y("box",..._),w=(_,R,N,F,Y,G)=>M(_,R,N,F,Y,.105,G),L=(_,R,N,F,Y,G,it,Mt)=>{w(R,N,F,Y+.13,G+.13,le),n(y,_,R,N,F+.057,Y,G,it,Mt)},T=(_,R,N,F,Y)=>{M(0,_,F,R,.317,N,Y),y("snowCap",0,_+.197,F,R+.1,.139,N+.124,Le);for(let G=0;G<R*2;G++){let it=i();y("icicle",i()*(R-.15)-R/2+.06,_-.14,F+N/2,.089,.15+.49*it,.087,12969727,0,0,De)}},I=(_,R,N)=>{M(_,R+.458,N,.033,.58,.033,le),y("ball",_,R,N,.758,.735,.758,11995915);for(let F=0;F<10;F++){let Y=F*De/5;y("ball",_+.173*Math.sin(Y),R,N+.173*Math.cos(Y),.469,.669,.469,16723988)}for(let F of[-1,1])y("pole",_,R+.346*F,N,.342,.106,.342,16755483);y("pole",_,R-.528,N,.112,.283,.112,Er),y("halo",_,R,N+.421,2.451,2.451,1,16729358),y("pool",_,.011,N,4,5,1,15813139,0,0,-De/2)},C=(_,R,N,F,Y=i()<.53,G=.09)=>{w(_,R,G-.056,N+.217,F+.227,4272698),y(Y?"warm":"cold",_,R,G+.005,N,F,1,Le),M(_,R-F/2-.07,G,N+.367,.123,.328,Ei),M(_,R-F/2+.012,G+.143,N+.31,.062,.155,Le),Y&&R<4&&y("pool",_,.013,1,N*2.4,6.9,1,16751161,0,0,-De/2)},b=(_,R=.026)=>{w(_,1.343,R,1.761,2.694,le);for(let N of[-1,1])w(_+N*.402,1.306,R+.073,.778,2.517,7815466),y("warm",_+N*.407,1.71,R+.134,.634,1.466,1,Le),M(_+N*.115,1.09,R+.193,.044,.415,.077,ri);M(_,.096,R+.184,2,.182,.538,Ei),y("pool",_,.012,R+1.018,4.135,5.801,1,15961901,0,0,-De/2)},S=p===0||p===5,P=m*3.24+1.293,E=[13396299,10041392,9853766,8027779,15256732,13870963,14147522,9782581,10766128,12941393,12816487,9261382,10126432,12280130,11358530,13732193,13406035,9743293,8894132,4097700,15182454,7506322][p]??(i()>.4?12081724:12095091);y("brick",0,P/2,-g/2,x,P,g,E),M(0,.379,-g/2,x+.052,.758,g+.052,5327192),T(P,x+.482,g+.487,-g/2,S?ri:le),m>1&&M(0,4.041,-g/2,x+.171,.205,g+.167,S?ri:Ei);for(let _ of[-1,1]){let R=_===-1&&p===0||_===1&&(p===1||p===7),N=oe(y,_*x/2,-g/2,_*De/2);for(let F=0;F<m;F++)if(!(R&&F===0))for(let Y=1;Y<=Math.floor(g/2.35);Y++){let G=g*(Y/(1+Math.floor(g/2.35))-.5),it=F*3.24+2.043;N(i()<.38?"warm":"cold",G,it,.04,1.285,1.793,1,Le),N("box",G,it-.942,.102,1.548,.151,.245,Le)}y("pole",_*(x/2-.19),P/2,.12,.135,P,.135,6502193);for(let F=0;F<m;F++)M(_*(x/2-.19),.991+3.24*F,.129,.205,.072,.159,le)}if(m>2&&p!==7){let _=x*.27;y("pole",_,P+1.91,-3,.047,3.37,.047,le);for(let R=0;R<4;R++)M(_,P+3.36-R*.285,-3,1.97-R*.26,.034,.044,le,.46);for(let R=4.1;R<P-2;R+=3.24){let N=Math.round(R)%2===0?1:-1,F=N*x*.259;M(F,R,.57,2.52,.176,1.23,Ei),M(F,R+.109,.639,2.49,.081,1.18,Le),M(F,R+.59,1.127,2.397,.85,.068,p===6?4744306:7620151);for(let Y=-4;Y<=4;Y++)M(F+Y*.271,R+.62,1.176,.039,.94,.044,le);M(F,R+1.098,1.144,2.47,.093,.124,Le);for(let Y of[-1,1])M(F+Y*1.16,R+.629,.62,.073,.893,.985,le);N===1&&M(F+.44,R+.824,1.202,.582,.659,.061,9778726)}}if([2,8,13,1,4,14,18,20].includes(p)){for(let _ of[-1,1])L(_===1?"\u745E \u96EA \u5146 \u4E30 \u5E74":"\u5E73 \u5B89 \u8FCE \u65B0 \u6625",_*1.166,1.596,.214,.251,2.081,"#a21e14","#ffce6b"),M(_*3.75,1.12,.247,.098,2.13,.094,le);if(p===4){L("\u503C \u73ED",-2.54,1.87,.29,1.12,.48,"#234062","#fffbe7");for(let _=0;_<12;_++)y("glow",-3.13+_*.569,3.034,.46,.085,.085,.117,_%2?8175087:16757117)}if(p===1){for(let _=0;_<15;_++)y("ball",-3.2+_*.457,2.637,1.37,.095,.112,.088,ri);for(let _=0;_<2;_++){let R=_?2.48:-2.48;L(_?"\u4ECA\u65E5\u52A0\u6620":"\u5348\u591C\u4E13\u573A",R,2.027,.27,1.55,.481,"#542627","#ffc679"),L(_?"\u96EA\u591C\u8FFD\u8E2A":"\u5317\u98CE\u65E7\u4E8B",R,1.423,.27,1.55,.591,"#1c3544","#fbe6ba")}}}if(m<=2&&p!==0&&p!==5){M(-x*.284,P+.72,-1.42,1.62,1.042,1.392,6570807),M(-x*.284,P+1.31,-1.42,1.81,.217,1.578,Le);for(let _=0;_<4;_++)M(-x*.284,P+.591+.129*_,-.708,1.24,.049,.078,le)}if(m>2){y("brick",-1.207,P+1.113,-g*.59,3.317,1.906,2.981,10113599),M(-1.207,P+2.117,-g*.59,3.532,.198,3.259,Le);for(let _=0;_<3;_++)y("pole",1.427+_*.541,P+.828,-g*.692,.336,1.559,.336,Ei),y("pole",1.427+_*.541,P+1.531,-g*.692,.471,.157,.471,le)}if(p===0||p===1||p===7){let _=oe(y,(p===0?-1:1)*(x/2+.091),-g*.487,p===0?-De/2:De/2);n(_,p===7?"\u5B89 \u5168 \u751F \u4EA7\u3000\u4EBA \u4EBA \u6709 \u8D23":p===0?"\u6B22\u3000\u5EA6\u3000\u6625\u3000\u8282":"\u5F55\u3000\u50CF\u3000\u653E\u3000\u6620",0,3.647,0,p===7?11:6.377,.83,"#9a3022","#ffcc88");for(let N of[-1,1])_("box",N*1.387,1.697,.135,1.27,1.931,.134,le),_(N<0?"poster":"movie",N*1.387,1.697,.21,1.103,1.752,1,Le)}if(p!==7)for(let _=1;_<m;_++){let R=Math.floor(x/2.41);for(let N=0;N<R;N++){let F=(N-(R-1)/2)*x/R,Y=2.363+_*3.24;if(C(F,Y,1.46,1.971),(p===11||p===-1)&&N%3===0){M(F,Y-.916,.481,2.058,.279,1.052,Ei);for(let G=-4;G<=4;G++)M(F+G*.22,Y-.481,.963,.043,.8,.043,le);M(F,Y-.068,.963,2.09,.093,.137,Le)}}}if(S){for(let _ of[-1,1]){C(_*x*.345,1.793,1.695,2.193,!0),p===5&&b(_*3.04);for(let R of[.223,.45]){let N=x*R*_;y("pole",N,3.811,.656,.546,7.223,.546,ri);for(let F of[.371,7.35])M(N,F,.656,.747,.465,.741,14398856)}I(_*(x*.333),3.192,1.13)}for(let _=0;_<3;_++)M(0,.081+_*.147,.916-_*.28,x-.199,.16,2.25-_*.54,9993073);b(0,.234),T(7.732,x+.428,2.107,.776,ri);for(let _=0;_<18;_++)M(0,8+_*.105,.682,x*(1-_/18),.111,1.549,Er);for(let _ of[-1,1]){let R=Math.atan2(1.975,x/2);M(_*x/4,8.973,.713,Math.hypot(x/2,1.975)+.393,.245,1.993,Le,0,-_*R)}p===0?(y("star",0,8.688,1.494,1.26,1.26,.177,16764749),y("halo",0,8.62,1.61,3,3,1,16746533)):(M(0,9.301,-.62,2.855,4.62,3.774,11688246),M(0,11.656,-.62,3.233,.239,4.033,Le),y("clock",0,10.063,1.583,2.571,2.571,1,Le)),L(pt[p].sign,0,4.083,1.21,Math.min(8,x-.202),1.287);for(let _=-8;_<=8;_++)y("glow",_*.421,3.359,1.209,.086,.089,.103,16767610)}else if(p===7){for(let _=-2;_<=2;_++)C(_*3.13,6.335,2.289,3.179,!0);for(let _ of[-1,1]){M(_*1.724,2.107,.107,3.415,4.211,.187,Dh);for(let R=0;R<6;R++)M(_*(.333+.55*R),2.107,.228,.074,4.151,.06,le);C(_*6.15,2.1,2.986,2.613,!0)}L(pt[p].sign,0,8.834,.167,9,1.45);for(let _=0;_<4;_++){let R=-6+_*4;M(R,P+.79,-g/2,4.29,.235,g+.386,Le,0,.394),w(R+.529,P+.598,-.032,2.992,1.124,9586745)}}else if(p===9||p===10||p===12)if(C(0,2.094,x-1.473,1.71,!0),T(3.07,x+.612,1.849,.513,Er),L(pt[p].sign,0,3.735,.358,5,.915,p===10?"#1d6463":"#ae241c"),p===9)for(let _ of[-1.706,1.706])M(_,1.371,.893,1.387,2.729,1.377,Er),y("cold",_,1.325,1.589,1.14,2.069,1,Le),L("\u7535 \u8BDD",_,2.537,1.611,1.31,.374,"#fff1bb","#b11914"),M(_,2.771,.893,1.477,.11,1.457,Le),M(_+.452,1.307,1.66,.077,.508,.083,a);else{M(0,.913,.303,x-.549,1.511,.697,p===12?Dh:1531474);for(let _=-3;_<=3;_++){L(p===10?["\u8BFB\u8005","\u665A\u62A5","\u753B\u520A"][Math.abs(_)%3]:_+"\u8DEF",_*.92,1.404,.71,.836,.404,_%2?"#eee1b3":"#ccd8d3",_%2?"#c63d29":"#184476");for(let R=0;R<4;R++)w(_*.92,1.16-.073*R,.706,.802,.067,R%2?11643284:Le)}}else if(p===3){w(0,1.523,.114,5.442,3.044,le);for(let _=0;_<15;_++)M(0,.178+_*.19,.231,5.201,.17,.171,5792363);L(pt[p].sign,0,3.654,.264,6.736,1.018,"#cfbc8b","#8a190d");for(let _=0;_<4;_++)y("tyre",-2.486,.169+_*.291,1,.953,.287,.953,c)}else{b(0,.078);for(let _ of[-1,1])C(_*x*.316,1.832,x*.235,1.939,p>=0||i()>.42);if(p>=0){let _=[4,6,11,13,14,17,18,19,21].includes(p);if(L(pt[p].sign,0,3.69,.389,p>=14?7.4:x-.62,1.048,_?"#135067":"#ab2018",_?"#eeffc9":"#ffdf7e"),p===6)for(let R=0;R<2;R++)y("glow",0,P+.829,0,R?.52:1.792,R?1.792:.52,.374,16721957);if([8,1,2].includes(p)){for(let R=0;R<18;R++){let N=x*((R+.5)/18-.5);M(N,3.052,.657,x/18,.105,1.434,R%2?Er:ri,0,0,.236),w(N,2.789,1.326,x/18,.235,R%2?Er:ri)}for(let R of[-1,1])I(R*3.353,2.175,1.401)}if(p===1||p===8||p===13){let R=p===1?"\u5F55\u50CF\u5385":p===8?"\u6C34\u997A":"\u6D74\u6C60";M(x/2-.477,5.472,1.02,.282,3.94,1.411,le);for(let N of[-1,1])n(y,R,x/2-.477+N*.149,5.472,1.02,1.365,3.85,"#c72a21","#ffeda3",N*De/2)}}}}let a=13819621,c=2170923;function l(u,h,f,d){let x=oe(u,h,f);x("pole",0,d/2,0,2.156,d,2.156,8402985);for(let g=0;g<3;g++)x("pole",0,d-1-g*2.292,0,2.195,1.073,2.195,15257008);for(let g=0;g<d;g+=1.87)x("pole",0,g,0,2.233,.113,2.233,le);x("pole",0,d,0,2.314,.342,2.314,le),s.push({x:h,z:f,h:d})}for(let u of[-60,-20,20,60])for(let h of[-60,-20,20,60]){let f=Wi(e,t),d=f.put;r.push({x:u,z:h,block:f}),d("shade",u,.008,h,32,32,1,1642798,0,0,-De/2);for(let x of kt.filter(g=>g.bx===u&&g.bz===h)){let{id:g}=x,p=x.big?g===7?3:2:[1,2,3,9,10,12].includes(g)?1:[0,4,8,13].includes(g)?2:[6,11].includes(g)?4:2+Math.floor(i()*4),m=x.face===1?0:De;if(o(d,x.x,x.z,m,x.big?16:8.097,x.big?16:7.94,g,p),g<0){let y=oe(d,x.x,x.z,m);if(y("box",0,3.414,.22,4.841,.928,.29,le),x.kind==="\u5546\u5E97"||x.kind==="\u996D\u9986"||x.kind==="\u4E66\u5E97")for(let M=0;M<12;M++){let w=M%2?15980959:x.kind==="\u996D\u9986"?10629414:2383956;y("box",-2.75+M*.5,2.76,.819,.51,.127,1.56,w,0,0,.179),y("box",-2.75+M*.5,2.566,1.561,.51,.221,.101,w),y("box",-2.75+M*.5,2.859,.77,.509,.078,1.49,Le,0,0,.179)}if(x.kind==="\u6C11\u5C45"){y("box",0,2.88,.6,2.55,.187,1.48,Ei),y("box",0,3.002,.6,2.63,.125,1.51,Le);for(let M of[-1,1])y("box",M*1.102,2.491,.642,.081,.085,1.264,le,0,0,-.61)}n(y,x.name,0,3.414,.375,4.721,.799,x.key%2?"#285859":"#893428","#ffe6a2"),n(y,x.address,1.177,1.977,.11,.623,.294,"#153a64","#fcffff"),y("glow",0,2.802,.291,.648,.073,.231,16767891)}g===7&&(l(d,u-6,h-4,23),l(d,u+3,h-4,27))}Math.abs(u)===60&&h===-60&&l(d,u,h,24),u===-60&&h===-20&&bm(d,n,Or.x,Or.z,Or.angle),I2(d,u,h,i),f.flush()}for(let u of kt.filter(h=>h.id>=14)){let h=Wi(e,t);r.push({x:u.x,z:u.z,block:h});let f=u.face===1?0:De,d=oe(h.put,u.x,u.z,f);d("shade",0,.008,-4,30,18,1,2168370,0,0,-De/2),o(h.put,u.x,u.z,f,16,7.94,u.id,[5,3,1,2,6,1,1,1][u.id-14]);for(let x of[-1,1])(u.id===14||u.id===18||u.id===20)&&(d("ball",x*2.35,2.5,.65,.74,.78,.74,14819597),d("pole",x*2.35,2.58,.65,.24,1.14,.24,ri),d("halo",x*2.35,2.5,1.04,2.2,2.2,1,16728588)),u.id===15&&n(d,x===1?"\u5929\u5929\u5411\u4E0A":"\u597D\u597D\u5B66\u4E60",x*5.8,3.68,.4,3,.85,"#902419","#ffdea0"),d("pole",x*7.3,2.5,1,.1,5,.1,le),d("glow",x*7.3,5,1,.44,.39,.44,16767878),d("halo",x*7.3,5,1,4,4,1,16754262),d("pool",x*7.3,.019,1,7,9,1,16759656,0,0,-De/2);if(u.id===15){d("pole",0,12,-.7,.09,5,.09,le),d("box",1.05,13.72,-.7,2.1,1.36,.1,Er),d("star",.42,13.98,-.63,.46,.46,.04,ri);for(let x=0;x<4;x++)d("star",.72+.12*Math.sin(x*De/3),14.25-x*.17,-.63,.135,.135,.04,ri)}h.flush()}return{vents:s,blocks:r}}function I2(e,t,n,i){for(let s=0;s<4;s++){let r=s*De/2,o=Math.sin(r),a=Math.cos(r),c=oe(e,t+o*12,n+a*12,r);for(let h=-5;h<=5;h++)c("box",h*2.1,.046,.408,2.073,.109,.268,Ei),h%3===0&&c("frost",h*2.1,.083,.18,1.6+i(),.49,.775,Le);let l=dc(t,n,s);c("pole",l,3.156,0,.159,6.375,.159,le),c("pole",l,.558,0,.281,1.21,.281,le),c("pole",l,6.203,.863,.101,2.044,.101,le,0,0,1.295),c("box",l,6.421,1.932,.489,.214,.946,le),c("glow",l,6.302,1.932,.437,.112,.857,16772267);for(let h of[0,De/2,De,De*1.5])c("halo",l,6.225,1.932,4.28,4.28,1,16754501,h);if(c("pool",l,.009,1.4,10.3,12.1,1,16225072,0,0,-De/2),s%2===0){c("pole",0,4.105,0,.227,8.309,.227,6374971),c("box",0,7.45,0,.153,.162,2.705,le);for(let h of[-1,1]){c("pole",0,7.629,h,.128,.334,.128,ri);for(let f=0;f<12;f++){let d=g=>7.74-.039*g*(12-g),x=d(f+1)-d(f);c("pole",(f+.5)*40/12,(d(f)+d(f+1))/2,h,.037,Math.hypot(40/12,x)+.034,.037,le,0,-Math.atan2(40/12,x))}}}c("shade",7,.016,-.48,3.61,2.629,1,1513783,0,0,-De/2),c("pole",7,1.831,-.48,.236,3.681,.236,3483437);for(let h=0;h<7;h++){let f=h*2.4,d=oe(c,7,-.48,f),x=2.548+h*.34;d("pole",.571,x,0,.108,2.298,.108,4730937,0,-.536),d("pole",1.518,x+.943,0,.059,1.662,.059,4730937,0,-.983),d("pole",1.237,x+1.539,0,.069,1.547,.069,4730937,0,-.196),d("leaf",1.33,x+1.28,0,2.82,2.87,2.62,h%2?16777215:14539206),d("frost",1.533,x+1.068,0,.88,.143,.196,Le,0,.562)}if(s!==0||t===60&&n===-20)continue;let u=oe(c,1.129,-2.966,-.213);for(let h of[-1,1]){u("wheel",h*.581,.352,0,.704,.704,.683,le),u("wheel",h*.581,.352,0,.641,.641,.272,Ei);for(let f=0;f<6;f++)u("box",h*.581,.352,0,.61,.012,.012,Ei,0,f*De/6);u("pole",h*.332,.583,0,.053,.663,.055,le,0,h*.791),u("pole",h*.154,.543,0,.048,.59,.048,Dh,0,-h*.598)}u("box",-.069,.803,0,.914,.048,.043,Dh),u("box",.518,.698,0,.056,.808,.051,le,0,.201),u("box",.428,1.077,0,.081,.043,.53,le),u("round",-.268,.921,0,.291,.124,.214,5582110),u("box",-.613,.756,0,.468,.041,.216,Ei),u("shade",0,.018,0,2.794,.664,1,1445410,0,0,-De/2)}}var oi=2433323,Mn=8469795,qs=14850885,Ar=16769192,Yi=16774095,Xs=11281950,Bo=8885402,Cr=2122076,Uh=[Xs,qs,Bo,Yi,Cr,14374438],Vo=Math.PI;function P2(e,t,n,i,s,r){let o=oe(e,n.x,n.z),a=(...g)=>o("box",...g),c=(...g)=>o("round",...g),l=(...g)=>o("pole",...g),u=(g,p,m,y,M,w,L="#88301c")=>t(o,g,p,m,y,M,w,L,"#fff4bc"),h=n.kind;o("shade",0,.028,0,n.w*3.07,n.l*3.16,1,2627110,0,0,-Vo/2);function f(g=2.21,p=1.13){for(let m of[-1,1])for(let y of[-1,1])a((g/2-.14)*m,.468,(p/2-.125)*y,.116,.94,.116,Mn);a(0,.936,0,g,.128,p,11627321),a(0,.838,0,g-.061,.09,p-.067,Mn)}function d(g,p,m){for(let y=0;y<4;y++){let M=(s*.61+y*.25)%1;o("mist",g+.119*Math.sin(s+M*4),p+.938*M,m,.47+M*.45,.62,1,Yi)}}function x(g,p,m,y){l(g,p+.212,m,.156,.414,.156,y),l(g,p+.458,m,.078,.144,.078,y),l(g,p+.265,m,.161,.138,.161,Ar),l(g,p+.541,m,.086,.035,.086,Xs)}switch(h){case"\u5E55\u5E03":if(a(0,1.997,0,5.28,2.775,.248,oi),o("glow",0,2,.137,4.494,2.404,.025,r?16770467:7703457),r){o("glow",1.21,2.521,.171,.5,.5,.047,16742456,0,Vo/4);for(let g=-7;g<=7;g++){let p=.25+.224*(1+Math.cos(g*3));a(g*.287,1.392+p*.5,.171,.288,p,.038,5464697),g%3===0&&a(g*.287,1.82,.176,.105,.97,.034,5464697)}a(0,1.003,.182,4.407,.22,.032,5783862);for(let g=0;g<7;g++){let p=(s*.759+g*.612)%4.284-2.142;a(p,1.278,.213,.576,.357,.041,oi);for(let m=-1;m<=1;m++)o("glow",p+m*.168,1.317,.24,.098,.088,.015,16764793);for(let m of[-1,1])a(p+m*.167,1.088,.231,.119,.121,.039,oi,0,s*2.842)}u("\u677E \u5317 \u8BB0 \u5FC6",-.34,2.631,.225,2.075,.542,"#292939")}else u("\u4ECA \u665A \u653E \u6620",0,2.006,.204,1.844,.413,"#332a30");for(let g of[-1,1])for(let p=0;p<(r?2:5);p++)l(g*(2.76-p*.263),1.87,.272,.341,3.521,.346,p%2?Xs:8657176);a(0,.226,.134,5.635,.452,.62,Mn);break;case"\u957F\u6905":case"\u6C99\u53D1":case"\u5EA7\u6905":for(let g=0;g<(h==="\u5EA7\u6905"?2:1);g++){let p=g*1.06-.478,m=h==="\u957F\u6905"?11954738:h==="\u6C99\u53D1"?Cr:Xs;for(let y=-1;y<=1;y++)a(y*.871,.258,p,.625,.488,.579,oi),c(y*.871,.539,p,.836,.243,.812,m),c(y*.871,.931,p+(h==="\u5EA7\u6905"?.322:-.322),.856,.848,.213,m),a(y*.871+.407,.673,p,.076,.177,.722,Mn)}break;case"\u7A97\u6237":case"\u9ED1\u677F":case"\u83DC\u724C":case"\u65F6\u523B\u8868":if(h==="\u7A97\u6237"){for(let g of[-1.166,1.166])o("cold",g,2,.067,2.316,2.36,1,Yi);for(let g of[-2.389,2.389])for(let p=0;p<3;p++)l(g+p*.224,1.889,.19,.306,3.2,.275,Xs)}else a(0,2,0,5.22,2.57,.22,Mn),(h==="\u9ED1\u677F"?["\u4E00 \u4E5D \u4E5D \u516D\u3000\u51AC","\u597D\u597D\u5B66\u4E60\u3000\u5929\u5929\u5411\u4E0A","\u503C\u65E5\u751F\u3000\u5C0F\u6797\u3000\u5C0F\u71D5"]:h==="\u83DC\u724C"?["\u4ECA \u65E5 \u4F9B \u5E94","\u9178\u83DC\u9985\u997A\u5B50\u3000 3 \u5143","\u624B\u64C0\u9762\u3000\u3000\u30002 \u5143"]:["\u677E \u5317\u3000\u53D1 \u8F66 \u8868","\u5317\u5C97  20:10\u3000\u5DE5\u519C  20:40","\u5357\u7AD9  21:20\u3000\u672B\u73ED  22:00"]).forEach((p,m)=>u(p,0,2.736-.745*m,.149,4.965,.682,"#173d36"));break;case"\u75C5\u5E8A":case"\u5E8A\u94FA":a(0,.398,0,2.625,.733,1.609,h==="\u75C5\u5E8A"?Bo:Mn),c(0,.817,0,2.592,.267,1.602,Yi),c(.44,1.003,0,1.69,.243,1.622,h==="\u75C5\u5E8A"?7719374:4284807),c(-.883,.987,0,.625,.278,1.31,Ar);for(let g of[-1,1])a(1.29*g,.699,0,.091,1.274,1.69,Bo);break;case"\u4E66\u67B6":case"\u836F\u67DC":case"\u8D27\u67B6":case"\u6863\u6848\u67DC":case"\u5DE5\u5177\u5899":{let g=n.w*1.92,p=n.w>2?3.12:1.944,m=Math.floor(g/.331),y=p>2?4:2;a(0,p/2,-.23,g,p,.291,5779489);for(let M of[-1,1])a(g/2*M,p/2,0,.083,p,.811,Mn);for(let M=0;M<=y;M++){let w=.242+M*(p-.23)/y;if(a(0,w,0,g,.085,.826,11826754),M===y)break;for(let L=0;L<m;L++){let T=g*((L+.5)/m-.5),I=Uh[(L*5+M+i.key)%6];h==="\u836F\u67DC"||h==="\u6863\u6848\u67DC"?(a(T,w+.349,0,.31,.579,.547,h==="\u836F\u67DC"?10052416:Cr),a(T,w+.361,.299,.176,.085,.06,Yi)):h==="\u8D27\u67B6"?x(T,w+.043,.173,I):h==="\u5DE5\u5177\u5899"?(a(T,w+.371,.133,.085,.519,.114,Bo),a(T,w+.556,.133,.25,.091,.142,oi)):(a(T,w+.295,.097,.296,.48+L%3*.081,.519,I),a(T,w+.184,.362,.209,.055,.026,Ar))}}break}case"\u67DC\u53F0":case"\u8BFE\u684C":case"\u9910\u684C":if(f(2.467,1.407),h==="\u8BFE\u684C")for(let g of[-1,1])a(.59*g,1.028,.13,.66,.058,.71,Yi),a(.59*g,1.086,.16,.54,.043,.047,Xs,.23),a(.59*g,.43,.89,.71,.86,.32,Mn);else if(h==="\u67DC\u53F0"){a(0,.476,0,2.26,.846,1.266,Cr);for(let g=0;g<6;g++)x(-.879+.304*g,1,0,Uh[g])}else{for(let g of[-1,1]){l(.607*g,1.095,0,.527,.197,.527,Yi),l(.607*g,1.185,0,.462,.041,.462,9847590);for(let p=0;p<2;p++)a(.607*g+.083*p,1.23,0,.034,.034,.697,Mn,.491);for(let p of[-1,1])l(g*.737,.312,p*.872,.507,.623,.507,Xs)}d(.57,1.194,0)}break;case"\u6696\u7089":l(0,1.85,-.289,.194,3.67,.194,oi),l(0,.583,0,.784,1.166,.784,oi);for(let g of[.097,1.182])l(0,g,0,.941,.114,.941,Bo);o("glow",0,.496,.38,.415,.337,.045,16739097),o("halo",0,.476,.443,1.834,1.437,1,16742173),l(.059,1.403,0,.468,.329,.468,Ar),d(.059,1.559,.07);break;case"\u6D74\u6C60":a(0,.361,0,2.65,.722,1.965,Ar),a(0,.748,0,2.393,.059,1.721,5093058);for(let g of[-.675,.621])d(g,.756,0);break;case"\u8F6E\u80CE":case"\u6CB9\u6876":for(let g of[-.65,.51])for(let p=0;p<4;p++)l(g,.172+p*.341,0,1.067,.31,1.067,h==="\u8F6E\u80CE"?oi:Cr);break;default:if(f(),h==="\u673A\u5E8A"||h==="\u653E\u6620\u673A"){a(0,1.346,0,1.342,.705,.684,h==="\u673A\u5E8A"?Cr:oi);for(let g of[-.427,.427]){o("wheel",g,1.884,.068,.776,.776,.751,qs);for(let p=0;p<3;p++)o("box",g,1.884,.071,.691,.054,.09,qs,0,p*Vo/3+(r?s*3:0))}o("glow",0,1.331,.365,.264,.202,.05,r?16774292:5133129),r&&o("halo",0,1.34,.493,2,2,1,Ar)}else if(h==="\u7076\u53F0"||h==="\u6C34\u7BA1")l(0,1.199,0,.901,.423,.901,oi),l(0,1.41,0,.826,.067,.826,Bo),r&&d(0,1.421,0);else if(h==="\u6C7D\u6C34"||h==="\u4E66\u5806")for(let g=0;g<6;g++)h==="\u6C7D\u6C34"?x(-.831+g*.298,1,0,Uh[g]):a(0,1.071+g*.133,0,.832,.123,.671,Uh[g],g*.114);else if(h==="\u53F0\u706F")l(0,1.372,0,.067,.821,.067,qs),o("tip",0,1.854,0,.859,.64,.824,Cr),r&&o("halo",0,1.552,.241,2.39,2.39,1,Ar);else{if(c(0,1.397,0,1.32,.804,.651,h==="\u836F\u7BB1"?Yi:Mn),h==="\u65F6\u949F"&&o("clock",0,1.421,.346,.745,.745,1,Yi),h==="\u7535\u8BDD"&&c(0,1.854,0,1.412,.263,.498,oi),h==="\u836F\u7BB1")for(let g of[.172,.54])a(0,1.382,.343,g,.712-g,.072,Xs);if(["\u7535\u8BDD","\u6536\u97F3\u673A"].includes(h)){for(let g=0;g<7;g++)a(-.485+g*.087,1.401,.334,.048,.512,.066,oi);o("glow",.313,1.441,.334,.314,.172,.087,r?16765767:5718836)}}o("glow",0,2.558+Math.sin(s*2)*.094,0,.224,.224,.224,r?7207628:16765793,0,Vo/4)}}function Dm(e){let t=new hr,n=new xr,{put:i,flush:s}=Wi(t,e.materials,!0);t.background=new Ht("#152433");let r=new ks("#ffe3b3",2.37);r.position.set(-3,8,5);let o=new Os(16755781,11,7);return t.add(r,new mr(16770249,12028573,1.683),o),n.position.set(0,12,14),n.lookAt(0,1.392,0),(a,c,l)=>{let u=innerWidth/innerHeight,h=Math.max(innerHeight<490?14:12.19,11.74/u);Object.assign(n,{left:-h*u/2,right:h*u/2,top:h/2,bottom:-h/2}),n.updateProjectionMatrix();let f=c.inside,d=kt[f.key],{host:x,objects:g}=Ui[d.key],p=Ae(c),m=p&&c.block.decor[d.id]||0,y=p?[14791034,8429196,10005452][m]:[13211998,11646356,14591865,14072451][d.key%4],M=(...T)=>i("box",...T),w=(T,I,C,b,S,P)=>e.sign(i,T,I,C,b,S,P);M(0,-.264,0,10.4,.483,8.371,4138277);for(let T=0;T<24;T++)M(0,-.052,-4+(T+.5)/3,10,.102,.327,[11762513,11104330,12090447][(T+d.key)%3]);M(0,1.991,-4.058,10.34,4,.223,y),M(0,4.009,-4.057,10.564,.178,.344,Mn),M(0,1.112,-3.89,10,.091,.156,Mn);let L=p?[10302498,1595480,2247033][m]:d.key%2?9053467:2118222;M(0,.012,.24,2.413,.021,6.74,L);for(let T of[-1,1])M(T*5.013,1.117,0,.18,2.235,8.15,y),M(T*5.013,2.273,0,.241,.132,8.22,Mn),M(T*5.013,3,-3.025,.18,1.899,2.018,y),M(T*1.096,.027,.24,.038,.013,6.65,qs),i(T===1?"movie":"poster",(T===Math.sign(x.x)?3.58:4.015)*T,2.573,-3.914,1.02,1.559,1,Yi),i("pole",3.047*T,3.398,-3.468,.627,.355,.627,qs),i("glow",3.047*T,3.182,-3.468,.361,.171,.361,16772520),i("halo",3.047*T,3.021,-3.281,3.55,3.55,1,16756550),i("pool",T*2.941,.029,-2.234,5.028,5.055,1,15173429,0,0,-Vo/2);for(let T=0;T<9;T++)M(0,.028,3.331-T*.717,.397,.011,.397,qs,Vo/4);if(p){w(c.block.owned.includes(d.id)?"\u798F":"\u6625",-2.541,2.2,-3.834,.826,.832);for(let T=0;T<4;T++)i("pole",-3.15+T*.21,1.28,1,.161,.165,.161,9647652),i("ball",-3.15+T*.21,1.4,1,.21,.22,.21,4949062);f.guest!=null&&w(se({id:f.guest})+" \u6765\u4E32\u95E8",x.x,2.34,x.z,1.9,.418)}w(p?"\u6211\u7684\u5BB6 \xB7 "+d.name:d.name,0,3.652,-3.459,4.463,.746);for(let T of[-1,1])for(let I=0;I<4;I++){let C=T*(1.44+I*.921);M(C,.033,3.55,.735,.04,.683,Mn),M(C,.067,3.55,.533,.032,.485,qs),M(C,.089,3.55,.461,.022,.41,Mn)}for(let T of g)P2(i,e.sign,T,d,l,f.active);o.position.set(x.x>0?3.624:-3.624,1.35,-2.24),(!p||f.guest!=null)&&pn(i,x.x,x.z,Math.atan2(f.x-x.x,f.z-x.z),p?3+f.guest%3:d.id===4?0:3+d.key%3,0,l,!0,0,!1,p?f.guest+1:0),pn(i,f.x,f.z,f.angle,c.role,f.walk*3.16,l,!0,f.moving?1:0),s(),a.render(t,n)}}function Um(e){let t=new hr,n=new sn(48,1,.065,145),i=new Ch({canvas:e,antialias:!0,preserveDrawingBuffer:!0}),s=i.getContext(),r=s.getExtension("WEBGL_debug_renderer_info"),o=r&&/swiftshader|llvmpipe/i.test(s.getParameter(r.UNMASKED_RENDERER_WEBGL));i.setPixelRatio(o?1:Math.min(devicePixelRatio,1.65));let a=new ke(new dr(119,32,16),new zn({uniforms:{day:{value:0},sunset:{value:0}},side:on,depthWrite:!1,vertexShader:`varying float elevation;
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
    }`}));a.renderOrder=-1,t.add(a),t.fog=new Pa("#62779c",.021);let c=new ks("#ffd1a7",2.09),l=new ks("#a7d9ff",1.75);c.position.set(-38,39,28),l.position.set(39,24,-38),t.add(c,l,new mr("#b3ccff","#9e8492",1.48));let u=new Os(16734002,0,13,1.6),h=new Os(16752469,0,11,1.65);if(t.add(u,h,c.target),!o){i.shadowMap.enabled=!0,i.shadowMap.type=$a,c.castShadow=!0;let et=innerWidth<650?512:1024;c.shadow.mapSize.set(et,et),Object.assign(c.shadow.camera,{left:-25,right:25,top:25,bottom:-25,near:1,far:125}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=.038,c.shadow.bias=-3e-4}let f=Pm(),d=new ei,x=new ei,g=new ei;Object.assign(f.materials,{leaf:["rock",d],treeTop:["tip",x],bankRock:["rock",x],frost:["rock",g],icicle:["tip",g],snowCap:["box",g]});let p=Dm(f),m=Im(t),y=new Ht("#62779c"),M=new Ht("#d3e4f4"),w=new Ht("#eda07f"),L=new Ht("#ffd1a7"),T=new Ht("#fff6e3"),I=Sm(t,f),{vents:C,blocks:b}=Lm(t,f),{put:S,flush:P}=Wi(t,f.materials,!0),E=Gi(955),_=new fn,R=new Float32Array(4200),N=R.map(()=>E());_.setAttribute("position",new un(R,3));let F=new Ua(_,new So({map:f.materials.halo[1].map,color:16252159,size:.136,transparent:!0,opacity:.74,depthWrite:!1}));F.frustumCulled=!1,t.add(F);let Y=0,G=0,it=[];function Mt(et,yt,Dt,$t,j,ot,Pt){if(!yt&&et.inside)return p(i,et,Dt===0?0:et.inside.clock);let Rt=yt?0:et.x,xt=yt?0:et.z,Zt=n.aspect<.86,te=yt?0:Dn(et),O=yt?"\u96EA":Ke(et),at=O.includes("\u96E8"),K=yt?0:gs(et)*(at?.56:O==="\u9634"?.78:1),Q=4*K*(1-K),tt=yt?"":Jd(et);a.material.uniforms.day.value=K,a.material.uniforms.sunset.value=Q,t.fog.color.copy(y).lerp(M,K).lerp(w,Q*.68),t.fog.density=O==="\u96FE"?.052:O==="\u96EA"||at?.028:.021-K*.008,xt>120&&(t.fog.density*=.63),c.target.position.set(Math.round(Rt),0,Math.round(xt)),c.position.set((yt?-38:Math.sin((et.minutes%1440-720)*Math.PI/720)*51)+c.target.position.x,39,28+c.target.position.z);let dt=kt.reduce((B,H)=>Math.hypot(H.x-Rt,H.z-xt)<Math.hypot(B.x-Rt,B.z-xt)?H:B);if(h.position.set(dt.x,3.1,dt.z+dt.face*1.86),h.intensity=(1-K)*(gn(et,dt).open?12:1),c.color.copy(L).lerp(T,K).lerp(w,Q*.65),c.intensity=1.58+K*1.16,l.intensity=1.23+.58*K,m.color.set([14872575,12364183,11184290,13015921][te]).multiplyScalar((.48+K*.34)*(at?.7:1)),g.visible=te===0,d.visible=te!==0,d.color.set([0,16234668,6791492,15831340][te]),x.color.set([16777215,8828492,4227386,14316852][te]),F.visible=O==="\u96EA"||!at&&te%2===1,F.material.color.set([16777215,16757188,16777215,16757318][te]),f.materials.pool[1].opacity=.94-.87*K,f.materials.halo[1].opacity=1-.83*K,f.materials.warm[1].color.setScalar(tt==="dark"?.13:1-K*.45),F.material.opacity=te?.68:.91,F.material.size=te?.22:.16,yt)n.up.set(0,1,0),n.position.set(-1.5,1.83,Zt?8.54:5.85),n.lookAt(Zt?1.03:.393,Zt?.53:1.85,0);else{let B=Math.sin($t),H=Math.cos($t),st=(j?10:et.drive?Zt?13.5:10:Zt?9.62:7.63)*ot,ct=(j?21:et.drive?5.9:cn(et)?6.2:3.84)*ot,wt=j||et.block.race?0:Do.smoothstep(xt,125,132);wt&&(st=Do.lerp(st,10.2*ot,wt),ct=Do.lerp(ct,2.55*ot,wt));for(let Tt=.3;Tt<st;Tt+=.25){let lt=St=>Math.abs(St-Math.round(St/40)*40);if(xt+Tt*H<128&&lt(Rt+Tt*B)>11.28&&lt(xt+Tt*H)>11.28){ct+=Math.sqrt(st*st-Tt*Tt),st=Math.max(.1,Tt-.3);break}}n.position.set(Rt+B*st,ct,xt+H*st),n.up.set(0,1,0),n.lookAt(Rt,j?.3:Do.lerp(Math.min(2.23,ot*2.22)*(Zt?.937:1),3.05*ot,wt),xt)}for(let B of b)B.block.show(Math.hypot(Rt-B.x,xt-B.z)<(o?71:93));for(let B of C)for(let H=0;H<9;H++){let st=(Dt*.991+H)%9,ct=3+st*.722;S("mist",B.x+st*.763,B.h+st,B.z,ct*1.87,ct,1,10589351,yt?-.48:$t)}let nt=yt?{x:3.15,z:-1.272,angle:-1.112}:et.car;if(!yt){for(let st of kt){if(Math.hypot(Rt-st.x,xt-st.z)>32||gn(et,st).open)continue;let ct=st.face>0?0:Math.PI,wt=st.z+st.face*.51;S("box",st.x,1.36,wt,1.96,2.73,.09,4740194);for(let Tt=0;Tt<12;Tt++)S("box",st.x,.15+Tt*.218,wt,1.97,.023,.115,1975348);f.sign(S,"\u4F11 \u606F",st.x,1.58,wt+st.face*.075,1.27,.57,"#793426","#fff3c4",ct)}let B=pt[nn(et)[0]],H=.5+.5*Math.sin(Dt*3);if(S("pool",B.x,.045,B.z,4+H,4+H,1,3537359,0,0,-Math.PI/2),tt==="steam")for(let st=0;st<10;st++){let ct=(Dt*.7+st*.1)%1;S("mist",pt[13].x+ct,.25+ct*3,pt[13].z,.6+2*ct,.6+2*ct,1,16579839,$t)}}for(let B of et.people){if(B.hidden)continue;let H=Math.hypot(B.x-Rt,B.z-xt);if(!(H>33||yt&&H<6)&&(pn(S,B.x,B.z,B.angle,3+B.id%3,B.step*2.69,Dt,H<15,B.moving?1:0,B.hurtUntil>et.minutes,B.id+1),at&&H<22&&(S("pole",B.x+.25,1.86,B.z,.042,.98,.042,4401440),S("tip",B.x,2.19,B.z,1.86,.56,1.86,[10564129,1333089,15308578][B.id%3])),B.hurtUntil>et.minutes))for(let st of[0,1])S("glow",B.x,2.35+.07*Math.sin(Dt*3),B.z,.13+.35*st,.48-.35*st,.07,16737862,$t)}for(let[B,H]of et.traffic.entries()){let st=Math.hypot(H.x-Rt,H.z-xt);st>43||yt&&st<10||ko(S,f.sign,H.x,H.z,H.angle,[9776929,2180167,4801620,16574655][B%4],!1,H.braking,H.crashed>et.time?45:100)}if(!yt&&et.patrol){let B=et.patrol,H=B.path[0]||et,st=Math.atan2(H.x-B.x,H.z-B.z),ct=Math.sin(9*Dt)>0?3770879:16656153;B.cruiser?Kf(S,f.sign,B,Dt):pn(S,B.x,B.z,st,0,Dt*9,Dt,!0,B.path.length?1:0),S("pool",B.x,.04,B.z,5.4,5.4,1,ct,0,0,-Math.PI/2),S("halo",B.x,1.57,B.z,2,2,1,ct,$t)}let gt=yt?Pt:et.role,Vt=yt?-.388:et.angle;if(yt||et.drive||Math.abs(et.walk-Y)>2.03)it=[],G=0;else if(Y!==et.walk){if(G=1,Math.floor(et.walk/1.2)!==Math.floor(Y/1.2)){let B=Math.floor(et.walk/1.2)%2?.131:-.131;it.push({x:Rt+B*Math.cos(Vt),z:xt-B*Math.sin(Vt),heading:Vt,time:Dt})}}else G*=.63;let qt=et.walk*(xt>=128?.48:2.62);if(!yt&&et.block.boat)Tm(S,et,Dt);else if(!et.drive||yt){if(it=it.filter(B=>Dt-B.time<5).slice(-15),!te)for(let B of it){let H=1-(Dt-B.time)/5;S("shade",B.x,.019,B.z,(B.z>=128?.067:.307)*H,(B.z>=128?1.4:.53)*H,1,3159364,B.heading,0,-Math.PI/2)}if(pn(S,Rt,xt,Vt,gt,qt,Dt,!0,G,!yt&&et.hp<70),!te&&Dt>0)for(let B=0;B<3;B++){let H=(Dt*.61-B*.068+1)%1;if(H>.69)continue;let st=Math.sin(H*4.54)*.373;S("mist",Rt+Math.sin(Vt)*(.348+H),1.496+H*.69,xt+Math.cos(Vt)*(.348+H),st*1.6,st,1,16777215,yt?-.284:$t)}}Y=et.walk;let U=(yt?Pt:et.role)===0,A=!yt&&U&&(Oe(et)?et.duty.signal:et.duty?.phase==="act");if(!yt&&zr(et)){for(let B of kt)if(!(B.id<0||Math.hypot(B.x-Rt,B.z-xt)>28))for(let H of[-3,-2,2,3]){let st=B.x+H,ct=B.z+B.face*1.54,wt=2.86+Math.abs(H)*.09;S("pole",st,wt,ct,.28,1.08,.28,16756276),S("ball",st,wt,ct,.76,.84,.76,15214350),S("halo",st,wt,ct+B.face*.42,2.35,2.35,1,16729600,B.face<0?Math.PI:0)}}I(!yt&&xt>48,et,Dt),!yt&&xt>48&&wm(et,S,f.sign,Dt),Cm(et,S,f.sign,Dt,yt,K),yt||Rm(et,S,f.sign,Dt);let q=A?nt:!yt&&et.patrol?.cruiser?et.patrol:null;u.intensity=q?24:0,q&&(u.position.set(q.x,2.06,q.z),u.color.setHex(Math.sin(7*Dt)>0?16722201:2256127));let $=!yt&&$i[et.block.car].color;if(U&&!$?Kf(S,f.sign,nt,Dt,A,yt?100:et.condition,!yt&&et.drive&&!!et.contact):ko(S,f.sign,nt.x,nt.z,nt.angle??0,$||16758297,!$,!yt&&et.drive&&!!et.contact,yt?100:et.condition),!yt&&et.block.car===1){let B=oe(S,nt.x,nt.z,nt.angle);for(let H of[-1,1])B("box",H*.58,1.56,0,.07,.1,2.25,2237230);for(let H of[-1,1])B("box",0,1.61,.82*H,1.39,.066,.096,2237230);B("round",0,1.87,0,1.09,.57,1.36,10445368);for(let H of[-1,1])B("box",0,1.89,H*.42,1.11,.6,.057,4335402)}if(!yt&&et.condition<70)for(let B=0;B<8;B++){let H=(Dt*.72+B*.125)%1,st=.3+H*1.6;S("mist",nt.x+Math.sin(nt.angle)*1.69+H*.86,1+H*2,nt.z+Math.cos(nt.angle)*1.69,st,st,1,et.condition<40?3223094:11251634,$t)}if(!yt&&et.drive&&Dt-et.hit>=0&&Dt-et.hit<.48){let B=Dt-et.hit;for(let H=0;H<17;H++){let st=nt.angle+H*2.39;S("glow",nt.x+Math.sin(nt.angle)*2.15+Math.cos(st)*B*4,.49+B*(1+H%6)-B*B*9,nt.z+Math.cos(nt.angle)*2.15+Math.sin(st)*B*4,.05,.13,.04,H%2?16762722:16740905,0,st)}}P();for(let B=0;B<R.length;B+=3)R[B]=Rt+(N[B]*42+Dt*.479)%42-21+Math.sin(Dt+B)*.21,R[B+1]=19-(N[B+1]*19+Dt*1.57)%19,R[B+2]=xt+N[B+2]*42-21;_.attributes.position.needsUpdate=!0,a.position.copy(n.position),i.render(t,n)}function It(et,yt=1.7){let Dt=new z(et.x,yt,et.z).project(n);return[(Dt.x+1)*innerWidth/2,(1-Dt.y)*innerHeight/2,Dt.z]}return{draw:Mt,project:It,software:o,resize(){n.aspect=innerWidth/innerHeight,n.updateProjectionMatrix(),i.setSize(innerWidth,innerHeight)}}}var mt=e=>document.querySelector(e),Om="songbei.1996.v1",Ai=mt("#hud"),k=Ai.getContext("2d"),$e=mt("dialog"),Je,Rr=[],td=[];try{Je=Um(mt("#street"))}catch(e){console.warn("3D \u4E0D\u53EF\u7528\uFF0C\u542F\u7528\u8857\u533A\u5730\u56FE",e.message)}var Ve=[],At=null,de=-1,v=Mu(0),ae=!Je,an=!0,kh={},Ys=new Set,Ho=[0,0],Nm,Fm=0;try{kh=JSON.parse(localStorage.getItem(Om))||{}}catch{}function Se(){if(!(de<0)){kh[de]=v;try{localStorage.setItem(Om,JSON.stringify(kh))}catch{}}}function km(){Je?.resize(),Ai.width=innerWidth*2,Ai.height=innerHeight*2,Ai.style.width=innerWidth+"px",Ai.style.height=innerHeight+"px",k.setTransform(2,0,0,2,0,0),Rr=[],an=!0}window.onresize=km;km();var Gt=e=>{clearTimeout(Nm),mt("output").textContent=e,Nm=setTimeout(()=>mt("output").textContent="",3600)};function Gh(){ae=!ae||!Je,document.body.classList.toggle("flat",ae),mt("#street").hidden=ae,Wh(),an=!0}Je||Gh();mt("#view").onclick=Gh;var zm=0,Rn=-.56,ci=!1,Wn=null,Ci=1,ai=null,Oh=!1;function Bm(){ae||!Je||v.inside||(ci=!ci,mt("#camera").textContent=ci?"\u8857\u666F":"\u4FEF\u89C6",an=!0)}mt("#camera").onclick=Bm;Ai.onpointerdown=e=>{ae||v.inside||de<0||Wn||(Ai.setPointerCapture(e.pointerId),Wn={x:e.clientX,y:e.clientY,id:e.pointerId,yaw:Rn,zoom:Ci})};Ai.onpointermove=e=>{Wn?.id!==e.pointerId||ae||(ai=null,Rn=Wn.yaw+(Wn.x-e.clientX)*5/innerWidth,Ci=Ss(Wn.zoom+(e.clientY-Wn.y)*1.6/innerHeight,.63,1.57),an=!0)};Ai.onlostpointercapture=()=>{Wn=null};Ai.onwheel=e=>{ae||de<0||v.inside||(Oh=!1,Ci=Ss(Ci+e.deltaY*.001,.63,1.57),an=!0)};function Vm(e,t=!1){Se(),Ve=[],At=null,Rn=innerWidth<innerHeight?-.814:-.56,ai=null,Ci=1,de=e,Bh=[],v=!t&&kh[e]||Mu(e),di(v),Wh(),Hh=-10,mt("main").hidden=!1,mt("section").hidden=!0,Ys.clear(),an=!0,Gt(v.inside?Ae(v)?"\u5230\u5BB6\u4E86 \xB7 \u70B9\u751F\u6D3B\u7C3F\u5B89\u6392\u4ECA\u5929":"\u8D70\u8FD1\u5C4B\u4E3B\u6216\u67E5\u770B\u91D1\u8272\u6807\u8BB0":e===0?"\u70B9\u300C\u8B66\u60C5\u300D\u51FA\u8B66 \xB7 P \u952E\u6253\u5F00\u503C\u73ED\u7C3F":"\u65B0\u8857\u533A\u5F00\u653E \xB7 \u70B9\u300C\u751F\u6D3B\u300D\u6216\u6309 G \u53BB\u6C5F\u8FB9"),Se()}for(let e of document.querySelectorAll("[data-role]"))e.onfocus=e.onpointerenter=()=>{zm=+e.dataset.role,an=!0},e.onclick=()=>Vm(+e.dataset.role);mt("#menu").onclick=()=>{Se(),de=-1,document.body.classList.remove("indoors"),mt("main").hidden=!0,mt("section").hidden=!1,mt("b").textContent="",an=!0};function Ue(e,t,n){$e.className="",$e.querySelectorAll("fieldset,canvas,.replay").forEach(s=>s.remove()),Ys.clear(),Yh(),mt("#close").textContent=v.inside?"\u56DE\u5230\u5C4B\u91CC":"\u8FD4\u56DE\u8857\u5934",mt("dialog h2").textContent=e,mt("dialog p").textContent=t;let i=mt("dialog div");i.replaceChildren();for(let[s,r]of n){let o=document.createElement("button");o.textContent=s,o.onclick=()=>{$e.close(),r(),Se(),an=!0},i.appendChild(o)}$e.showModal(),$e.scrollTop=0}mt("#close").onclick=()=>$e.close();function Be(){Ve=[],At=null,ai=null,Ys.clear(),Yh()}function Wh(){document.body.classList.toggle("indoors",de>=0&&!!v.inside),mt("#view").textContent=Je?ae?v.inside?"3D \u623F\u95F4":"3D \u8857\u666F":v.inside?"2D \u5E73\u9762":"2D \u5730\u56FE":"2D",an=!0}var Gn=()=>v.delivery==null?null:jo({id:v.delivery});function Hm(){if(!Tn(v))return Gt("\u56DE\u5230\u5E73\u9759\u7684\u8857\u5934\u518D\u62CD\u7167\u3002");if(!Je)return Gt("\u62CD\u7167\u9700\u8981\u652F\u6301 WebGL 2 \u7684 3D \u8857\u666F\u3002");ae&&(Gh(),ed()),lp(v,mt("#street"),{popup:Ue,dialog:$e,stop:Be,persist:Se})}function hc(){return rp(v,{popup:Ue,dialog:$e,stop:Be,navigate:mn,enterDoor:Lr,leaveDoor:nd,message:Gt,persist:Se,life:Zi,face:()=>{Be(),Rn=Math.PI,Ci=1,ci=!1,mt("#camera").textContent="\u4FEF\u89C6"}})}mt("#almanac").onclick=()=>hc().open();function Zi(){return ap(v,{year:hc,popup:Ue,stop:Be,navigate:mn,dialog:$e,enterDoor:Lr,leaveDoor:nd,message:Gt})}mt("#living").onclick=()=>Zi().hub();function Go(){return hp(v,{popup:Ue,stop:Be,navigate:mn,dialog:$e,persist:Se,shoot:Je?Hm:null})}function Pr(){return Tn(v)?v.night?.focus:null}function Xh(){if(!Tn(v))return Gt(v.inside?"\u51FA\u95E8\u540E\u518D\u53BB\u542C\u8857\u574A\u7684\u6545\u4E8B\u3002":"\u8BF7\u5148\u5904\u7406\u773C\u524D\u7684\u8B66\u60C5\u3002");Go().open()}mt("#night").onclick=Xh;var qh=()=>Pr()?pt[Nn(v,Pr())]:v.bulletin.taken?pt[nn(v)[0]]:Gn()?.approach??pt[ws(v)],L2=pt.map((e,t)=>kt.find(n=>n.id===t));function D2(e){let t=gn(v,e);Be(),Ue(e.name+" \xB7 \u5DF2\u6253\u70CA",t.text+"\u3002\u53EF\u5728\u95E8\u53E3\u7B49\u5F00\u95E8\uFF0C\u5DF2\u63A5\u7684\u4EFB\u52A1\u4F1A\u4FDD\u7559\u3002",[["\u7B49\u5230 "+t.start+" \u65F6\u8FDB\u5C4B",()=>{pi(v,t.start),Lr()}]])}function Nr(){if(Oe(v)&&!v.heat)return Dr();if(Be(),v.patrol){Ue("\u5DE1\u8B66\u901A\u62A5 \xB7 "+"\u2605".repeat(v.heat),v.patrol.reason+"\u3002\u62C9\u5F00\u8DDD\u79BB\u6216\u7ED5\u8FC7\u697C\u89D2\u8EB2\u5F00\u89C6\u7EBF\uFF0C\u7B49\u641C\u5BFB\u7ED3\u675F\u3002\u8FFD\u6355\u671F\u95F4\u65E0\u6CD5\u8FDB\u5C4B\u6216\u81EA\u52A8\u5E26\u8DEF\u3002",[["\u4E3B\u52A8\u63A5\u53D7\u5904\u7406 \xB7 \u7F5A\u6B3E\u81F3\u591A "+pu(v)+" \u5143",()=>Gt(tp(v))]]);return}let e=Fn(v),t=v.bulletin,n=[];if(!v.inside){if(v.meeting){let s=ys(v);n.push(["\u8857\u5934 \xB7 "+ji[v.meeting.id][0]+" \xB7 \u627E"+se(s),()=>mn({...s,name:se(s),frontX:s.x,person:!0})])}n.push([t.taken?"\u5E26\u8DEF \xB7 "+pt[nn(v)[0]].name:"\u63A5\u4E0B\u6C42\u52A9\u5E76\u5E26\u8DEF",()=>{t.taken=!0,mn(qh())}]),n.push([t.taken?"\u4EA4\u56DE\u503C\u73ED\u5BA4\uFF0C\u6362\u6761\u6D88\u606F":"\u6536\u542C\u4E0B\u4E00\u6761",()=>{tr(v),Nr()}])}v.hp<100&&v.kits&&n.push(["\u7528\u7EF7\u5E26 \xB7 \u5065\u5EB7 +35\uFF08\u5269 "+v.kits+"\uFF09",()=>{v.kits--,v.hp=Math.min(100,v.hp+35),Gt("\u5305\u624E\u597D\u4E86 \xB7 \u5065\u5EB7 "+v.hp)}]),v.inside||((v.hp<100||!v.kits)&&n.push(["\u53BB\u804C\u5DE5\u533B\u9662 \xB7 \u6CBB\u7597\u8865\u7ED9",()=>Ur(6)]),v.drive||n.push(["\u627E"+lc(),()=>mn({...v.car,name:lc(),frontX:v.car.x})]),v.condition<100&&n.push(["\u53BB\u4FEE\u8F66\u94FA \xB7 \u9700\u628A\u8F66\u5F00\u5230\u95E8\u53E3",()=>Ur(3)]),n.push(["\u7B49\u5230\u5176\u4ED6\u65F6\u6BB5",()=>Ue("\u677E\u5317\u8857\u949F \xB7 "+En(v),"\u7B49\u5019\u4F1A\u6539\u53D8\u4EBA\u6D41\u548C\u5E97\u94FA\u8425\u4E1A\u72B6\u6001\u3002\u5DF2\u63A5\u7684\u4EFB\u52A1\u4F1A\u4FDD\u7559\u3002",[6,12,19,1].map((s,r)=>[["\u6E05\u6668 06:00 \xB7 \u8D76\u65E9\u5E02","\u4E2D\u5348 12:00 \xB7 \u5348\u4F11","\u508D\u665A 19:00 \xB7 \u770B\u591C\u573A","\u51CC\u6668 01:00 \xB7 \u591C\u73ED"][r],()=>{Gt(pi(v,s)),Se()}]))])),v.clippings.length&&n.push(["\u7FFB\u770B\u526A\u62A5 \xB7 "+v.completed.length+"/"+Ms.length,()=>Ue("\u677E\u5317\u665A\u62A5",v.clippings.join(`

`),[])]);let i="\u7B2C "+(Math.floor(v.minutes/1440)+1)+" \u5929\u3000"+En(v)+" \xB7 "+ou(v)+"\u3000\u8857\u4E0A "+v.people.filter(s=>!s.hidden).length+" \u4EBA";Ue("\u677E\u5317\u7535\u53F0 \xB7 "+e.title,i+`
\u5065\u5EB7 `+v.hp+"\u3000\u8F66\u51B5 "+v.condition+"\u3000\u7EF7\u5E26 "+v.kits+`

`+$d(v)+(v.inside?`
\u51FA\u95E8\u540E\u53EF\u63A5\u542C\u548C\u5E26\u8DEF\u3002`:""),n)}mt("#radio").onclick=Nr;function Gm(e){let t=gn(v,L2[e]),n=[t.text];return v.bulletin.taken&&nn(v)[0]===e&&n.push("\u3010"+Fn(v).title+"\u3011"+nn(v)[1]),_n(v)?.[0]===e&&n.push(_n(v)[2]),t.open||n.push("\u4EC5\u9650\u5DF2\u7EA6\u597D\u7684\u4EFB\u52A1\u5728\u95E8\u53E3\u4EA4\u63A5\u3002"),e===3&&fe(v.car,pt[e])>=7&&n.push("\u4FEE\u8F66\u8BF7\u5148\u628A\u8F66\u5F00\u5230\u95E8\u53E3\u3002"),n.join(`
`)}function Lr(){if(Oe(v))return Gt("\u5ACC\u7591\u8F66\u8FD8\u5728\u9003\u79BB\uFF0C\u5148\u7ED3\u675F\u8FFD\u8E2A\u3002");if(v.drive)return Gt("\u8BF7\u5148\u9760\u8FB9\u505C\u8F66\u4E0B\u8F66\u3002");if(v.heat)return Gt("\u5148\u5904\u7406\u8FFD\u6355\uFF0C\u518D\u8FDB\u5C4B\u3002");let e=Yn(v);if(e&&!gn(v,e).open)return D2(e);if(!pp(v))return Gt("\u8D70\u8FD1\u95E8\u53E3\u518D\u8FDB\u5C4B\u3002");Be(),Wh(),Se(),Gt(Ae(v)?"\u5230\u5BB6\u4E86 \xB7 \u70B9\u300C\u751F\u6D3B\u300D\u4F11\u606F\u3001\u5E03\u7F6E\u6216\u8BF7\u5BA2":"\u8D70\u8FD1\u5C4B\u4E3B\u4EA4\u8C08 \xB7 \u9760\u8FD1"+Ui[v.inside.key].focus.kind+"\u6536\u96C6\u5370\u8BB0")}function nd(){mp(v),Be(),Wh(),Se(),Gt("\u56DE\u5230\u8857\u4E0A")}function zh(){if(cn(v)){let u=hi(v).find(h=>h.slot>=3&&fe(v,h)<3.2);if(u)return Xo().visit(u.slot)}let e=Qo(v);if(!e)return Gt("\u8D70\u8FD1\u8857\u574A\u518D\u6253\u62DB\u547C\u3002");Be(),e.angle=Math.atan2(v.x-e.x,v.z-e.z),v.angle=Math.atan2(e.x-v.x,e.z-v.z),ys(v)!==e&&(e.rest=3),an=!0;let t=jo(e),[n,i,s]=vs(e),r=[];if(e.hurtUntil>v.minutes)return Ue(se(e)+" \xB7 \u626D\u4F24","\u4ED6\u6276\u7740\u819D\u76D6\uFF0C\u6B63\u5728\u7B49\u4EBA\u5E2E\u5FD9\u3002",[["\u6276\u5230\u8DEF\u65C1\u5E76\u547C\u53EB\u6025\u8BCA",()=>Gt(qd(v,e))]]);if(v.heat)return Nr();if(ys(v)===e){let[u,h,f]=ji[v.meeting.id];return Ue(u+" \xB7 "+se(e),h,f.map(([d],x)=>[d,()=>Gt(Zd(v,e,x))]))}v.met.includes(e.id)&&r.push(["\u804A\u804A\u8FD1\u51B5 \xB7 \u9001\u793C",()=>Zi().friend(e.id)]);let o=Qe(v);if(o.length){let u=o[e.id%o.length];r.push(["\u804A\u804A\u6700\u8FD1\u7684\u677E\u5317",()=>Ue(se(e),u.ends[wn(v,u.id)][7],[["\u6253\u5F00\u591C\u8BDD",Xh]])])}let a=_s(e,v);v.met.includes(e.id)||r.push(["\u6253\u4E2A\u62DB\u547C \xB7 \u4EBA\u7F18 +1",()=>Gt(cu(v,e,"greet"))]),!v.sent.includes(e.id)&&!Gn()&&r.push(["\u5E2E\u9001"+s+" \xB7 \u62A5\u916C 8 \u5143",()=>Gt(cu(v,e,"accept"))]);let c=pt[ws(v)];c&&r.push(["\u95EE\u8DEF \xB7 "+c.name,()=>Ur(ws(v))]);let l=v.sent.includes(e.id)?"\u4E0A\u56DE\u90A3\u8D9F\uFF0C\u591A\u4E8F\u4F60\u5E2E\u5FD9\uFF01":Gn()?"\u8DEF\u4E0A\u53EF\u522B\u6025\uFF0C\u4E1C\u897F\u9001\u5230\u5C31\u597D\u3002":"\u80FD\u628A\u8FD9\u4EFD"+s+"\u634E\u7ED9"+t.name+"\u7684"+t.host+"\u5417\uFF1F\u5C31\u5728"+t.address+"\u3002";Ue(se(e)+" \xB7 "+n,(v.met.includes(e.id)?"\u53C8\u89C1\u9762\u5566\uFF01":"")+i+`
`+a.verb+" \xB7 "+kt[a.key].name+`

`+l,r)}function Wm(){let e=v.inside,t=kt[e.key],n=Ui[e.key];if(!to(e,n.host))return to(e,n.focus)?Xm():Gt("\u6CBF\u5730\u6BEF\u8D70\u8FD1"+(e.guest!=null?se({id:e.guest}):t.host)+"\uFF0C\u518D\u6309\u4E92\u52A8\u3002");if(Ae(v))return e.guest!=null?Zi().friend(e.guest):Zi().visit(t.id);let i=[];if(t.id>=14&&i.push(["\u751F\u6D3B \xB7 "+t.name,()=>Zi().visit(t.id)]),Gn()===t&&i.push(["\u4EA4\u4ED8"+vs({id:v.delivery})[2]+" \xB7 +8 \u5143",()=>Gt(Fd(v))]),t.id>=0)for(let[s,r]of Ac(v,t.id))i.push([s,()=>Gt(bu(v,t.id,r))]);i.push(["\u804A\u804A\u8FD9\u95F4\u5C4B\u5B50",()=>Ue(t.host,t.line+`

\u8D70\u5230`+n.focus.kind+"\u65C1\u8FB9\u8BD5\u8BD5\u3002",[])]),Ue(t.name+" \xB7 "+t.host,t.id>=0&&(_n(v)?.[0]===t.id||v.bulletin.taken&&nn(v)[0]===t.id)?Gm(t.id):Gn()===t?"\u6709\u634E\u7ED9\u6211\u7684\u4E1C\u897F\uFF1F\u8F9B\u82E6\u4F60\u8DD1\u4E00\u8D9F\uFF01":"\u5916\u8FB9\u51B7\uFF0C\u8FDB\u6765\u6696\u548C\u6696\u548C\u3002",i)}function Xm(){let e=v.inside,t=kt[e.key],n=!v.memories.includes(e.key),i=gp(v);if(!i)return Gt("\u8D70\u8FD1\u91D1\u8272\u83F1\u5F62\u6807\u51FA\u7684\u7269\u4EF6\u3002");n?Ue("\u677E\u5317\u5370\u8BB0 \xB7 "+t.stamp,i+`

`+t.address+"\u3000"+v.memories.length+" / "+kt.length+"\u3000\u4EBA\u7F18 +1",[]):Gt(e.active?i:"\u5DF2\u590D\u539F"),Se()}function U2(){let e=[...kt].sort((t,n)=>fe(t.approach,v)-fe(n.approach,v));Ue("\u677E\u5317\u8857\u533A\u3000"+v.visited.length+" / "+kt.length,"\u6309\u8DDD\u79BB\u6392\u5217\uFF0C\u70B9\u9009\u95E8\u724C\u5E26\u8DEF\u3002\u2713 \u5DF2\u8FDB\u5C4B\u3000\u2605 \u5DF2\u6536\u96C6\u5370\u8BB0",e.map(t=>[(v.memories.includes(t.key)?"\u2605 ":v.visited.includes(t.key)?"\u2713 ":"")+t.name+" \xB7 "+t.address+"\u3000"+Math.round(fe(t.approach,v))+" \u7C73 \xB7 "+gn(v,t).text,()=>mn(t.approach)])),$e.classList.add("directory"),mt("dialog div").scrollTop=0}mt("#places").onclick=U2;mt("#talk").onclick=zh;mt("#enter").onclick=()=>v.inside?Xm():Lr();var lc=()=>li(v);function Xo(){return dp(v,{popup:Ue,stop:Be,navigate:e=>{e.dispatch&&v.drive&&v.block.car&&xc(v,0),mn(e)},seat:()=>{let e=Li(v);return e||Gt(v.drive?"\u8F66\u95E8\u88AB\u6321\u4F4F\u4E86\uFF0C\u8BF7\u632A\u8F66\u3002":"\u9760\u8FD1\u8B66\u8F66\u540E\u518D\u6B21\u51FA\u8B66\u3002"),e},go:Dr,dialog:$e})}function Dr(){if(de===0){if(v.heat)return Nr();Xo().board()}}mt("#duty").onclick=Dr;var Bh=[];mt("#tail").onclick=()=>{!Oe(v)||!v.drive||(Be(),v.duty.follow=!v.duty.follow,v.duty.nextRoute=0,Se(),Gt(v.duty.follow?"\u6B63\u5728\u8DDF\u8F66 \xB7 \u8BF7\u6309\u9E23\u7B1B\u793A\u610F\u505C\u8F66":"\u624B\u52A8\u9A7E\u9A76"))};function qm(){if(v.block.boat)return hc().game("fish");if(Oe(v)&&v.drive&&!v.heat)return Hd(v),v.duty.signal&&fp(),Se(),Gt(v.duty.signal?"\u8B66\u7B1B\u5DF2\u5F00 \xB7 \u8BF7\u8DDF\u7D27\u76EE\u6807":"\u8B66\u7B1B\u5DF2\u5173");if(v.heat)return Qo(v)?.hurtUntil>v.minutes?zh():Nr();if(v.inside)return Ae(v)&&v.inside.guest==null?Zi().visit(v.block.home):Wm();if(Yn(v)&&Kr(v)<0)return Lr();if(Qo(v)&&Kr(v)<0)return zh();Ve=[],At=null;let e=Kr(v);if(e<0)return Gt("\u9760\u8FD1\u8857\u8FB9\u7684\u5730\u70B9\u6807\u8BB0\uFF0C\u518D\u6309\u4E92\u52A8\u3002M \u53EF\u5207\u6362\u8857\u533A\u5730\u56FE\u3002");let t=Ac(v,e);Ue(pt[e].name,Gm(e),[...e>=14?[["\u751F\u6D3B \xB7 "+pt[e].name,()=>Zi().visit(e)]]:[],...t.map(([n,i])=>[n,()=>Gt(bu(v,e,i))]),...Jn.filter(n=>Nn(v,n.id)===e&&Tn(v)).map(n=>["\u591C\u8BDD \xB7 "+n.name,()=>Go().visit(n.id)]),...Tn(v)&&e===0&&Qe(v).length>=3?[["\u591C\u8BDD \xB7 \u6587\u5316\u5BAB\u8FD4\u573A",()=>Go().visit("show")]]:[],...cn(v)&&e===Te(v).pin?[["\u52D8\u67E5\u4E0E\u95EE\u8BE2",()=>Xo().survey()]]:[],...Yn(v)?[["\u8FDB\u5C4B\u770B\u770B",Lr]]:[]])}mt("#act").onclick=qm;mt("#book").onclick=()=>{let e=Ec[de].slice(0,v.step).map(t=>"\u2713 "+t[1]+"\u3000"+t[2]);Ue(yu[de]+"\u624B\u8BB0 \xB7 "+v.step+"/"+Ec[de].length,[`\u8FDB\u5C4B ${v.visited.length}/${kt.length}\u3000\u5370\u8BB0 ${v.memories.length}/${kt.length}\u3000\u8BA4\u8BC6\u8857\u574A ${v.met.length} \u4EBA\u3000\u9001\u4EF6 ${v.sent.length} \u6B21`,...Gn()?["\u9001"+vs({id:v.delivery})[2]+"\u5230"+Gn().name+"\uFF0C\u8FDB\u5C4B\u4EA4\u7ED9"+Gn().host+"\u3002"]:[],...e,_n(v)?"\u4E0B\u4E00\u6B65\u3000"+pt[_n(v)[0]].name+" \xB7 "+_n(v)[1]:"\u4E3B\u7EBF\u5DF2\u5B8C\u6210\uFF0C\u53EF\u7EE7\u7EED\u81EA\u7531\u63A2\u7D22\u3002",v.job!==null?"\u987A\u8DEF\u59D4\u6258\u3000"+fi[v.job][2]+" \u2192 "+pt[ws(v)].name:"\u8857\u574A\u59D4\u6258\u3000"+v.jobs.length+"/3\u3000\u53BB\u62A5\u520A\u4EAD\u3001\u7535\u8BDD\u4EAD\u3001\u6FA1\u5802\u770B\u770B\u3002","\u70B9\u7535\u53F0\u6216\u6309 T \u63A5\u542C\u6C42\u52A9\u3001\u7B49\u5019\u3001\u7528\u7EF7\u5E26\u6216\u627E\u8F66\u3002\u5F00\u8F66\u649E\u5230\u884C\u4EBA\u6216\u6765\u8F66\u4F1A\u88AB\u8FFD\u6355\u3002\u91CD\u4F24\u4F1A\u9001\u533B\uFF0C\u8F66\u51B5\u8D8A\u4F4E\u8F66\u8D8A\u6162\u3002\u5230\u4FEE\u8F66\u94FA\u3001\u533B\u9662\u3001\u997A\u5B50\u9986\u6309 E \u53EF\u6062\u590D\u3002","\u6447\u6746\u6216 WASD \u79FB\u52A8\uFF0CE \u4E92\u52A8\uFF0CR \u8FDB\u5C4B\u6216\u67E5\u770B\u7269\u4EF6\uFF0CQ \u4EA4\u8C08\uFF0CF \u4E0A\u4E0B\u8F66\u6216\u51FA\u95E8\uFF0CM \u5207\u6362\u5730\u56FE\uFF0CC \u5207\u6362\u4FEF\u89C6\u3002\u6A2A\u62D6\u8F6C\u52A8\u955C\u5934\uFF0C\u7AD6\u62D6\u6216\u6EDA\u8F6E\u7F29\u653E\u3002\u70B9\u4EFB\u52A1\u680F\u6216 2D \u5730\u56FE\u4E0A\u7684\u5730\u70B9\u81EA\u52A8\u5BFB\u8DEF\u3002\u9EC4\u8272\u4E3A\u76EE\u6807\uFF0C\u84DD\u8272\u4E3A\u672C\u89D2\u8272\u8F66\u8F86\u3002\u5207\u6362\u89D2\u8272\u5404\u81EA\u5B58\u6863\u3002"].join(`

`),[["\u677E\u5317\u7535\u53F0 \xB7 "+Fn(v).title,Nr],["\u751F\u6D3B\u7C3F \xB7 \u56DE\u5BB6\u3001\u5DE5\u4F5C\u4E0E\u751F\u610F",mt("#living").onclick],["\u591C\u8BDD \xB7 \u6700\u540E\u4E00\u76D8\u78C1\u5E26\u3000"+Qe(v).length+"/5",Xh],...!v.inside&&Gn()?[["\u9001\u4EF6\u5E26\u8DEF \xB7 "+Gn().name,()=>mn(Gn().approach)]]:[],...!v.inside&&v.job!==null?[["\u59D4\u6258\u5E26\u8DEF \xB7 "+pt[ws(v)].name,()=>Ur(ws(v))]]:[],...!v.inside&&_n(v)?[["\u4E3B\u7EBF\u5E26\u8DEF \xB7 "+pt[_n(v)[0]].name,()=>Ur(_n(v)[0])]]:[],...v.memories.length?[["\u7FFB\u770B\u677E\u5317\u5370\u8BB0",()=>{Ue("\u677E\u5317\u5370\u8BB0",v.memories.map(t=>{let n=kt[t];return"\u3010"+n.stamp+"\u3011 "+n.name+" \xB7 "+n.address+`
`+n.line}).join(`

`),[]),$e.scrollTop=0}]]:[],["\u91CD\u65B0\u5F00\u59CB\u672C\u89D2\u8272",()=>Ue("\u91CD\u56DE\u9664\u5915\u591C\uFF1F","\u672C\u89D2\u8272\u7684\u4EFB\u52A1\u4E0E\u91D1\u989D\u5C06\u91CD\u7F6E\u3002",[["\u786E\u8BA4\u91CD\u5F00",()=>Vm(de,!0)]])]])};mt("#car").onclick=()=>{if(v.block.boat)return hc().land();if(v.inside)return nd();if(!Li(v))return Gt(v.drive?"\u8F66\u65C1\u6CA1\u6709\u7A7A\u4F4D\uFF0C\u5F80\u8DEF\u8FB9\u632A\u4E00\u70B9\u518D\u4E0B\u8F66\u3002":"\u8BF7\u9760\u8FD1"+lc()+"\u518D\u4E0A\u8F66\u3002\u84DD\u70B9\u6807\u7740\u505C\u8F66\u7684\u4F4D\u7F6E\u3002");Ve=[],At=null,cn(v)&&!ae&&!Wn&&(ai=Math.atan2(v.x-Me(v).x,v.z-Me(v).z)),v.drive&&de===2&&!v.block.car&&(v.rep--,Gt("\u79C1\u81EA\u5F00\u8D70\u522B\u4EBA\u7684\u8F66\uFF0C\u8857\u574A\u597D\u611F\u4E0B\u964D\u3002")),Se(),an=!0};function Yh(){Ho=[0,0],mt("#pad i").style.transform=""}var Wo=mt("#pad");function Ym(e){let t=Wo.getBoundingClientRect(),n=e.clientX-t.left-t.width/2,i=e.clientY-t.top-t.height/2,s=Math.hypot(n,i);Ho=s<5?[0,0]:[n/s,i/s],mt("#pad i").style.transform="translate("+Ho[0]*29+"px,"+Ho[1]*29+"px)"}Wo.onpointerdown=e=>{Wo.setPointerCapture(e.pointerId),Ym(e)};Wo.onpointermove=e=>{Wo.hasPointerCapture(e.pointerId)&&Ym(e)};Wo.onlostpointercapture=Yh;window.onkeydown=e=>{if(de<0||$e.open)return;let t=e.key.toLowerCase();Ys.add(t),e.repeat||{y:mt("#almanac").onclick,g:mt("#living").onclick,b:Xh,h:Hm,p:Dr,l:mt("#tail").onclick,t:Nr,r:mt("#enter").onclick,q:v.inside?Wm:zh,c:Bm,e:qm,m:Gh,f:mt("#car").onclick,j:mt("#book").onclick}[t]?.()};window.onkeyup=e=>Ys.delete(e.key.toLowerCase());window.onblur=()=>{Ys.clear(),Yh(),Se()};window.onpagehide=Se;document.addEventListener("visibilitychange",()=>{document.hidden&&Ic(!1)});var Nh=(e,t)=>+(Ys.has(e)||Ys.has(t));function cc(e,t,n,i=!1){k.font=Zm(),k.textAlign="center";let s=k.measureText(n).width+14;k.fillStyle=i?"#ffca61":"#132532d9",k.beginPath(),k.roundRect(e-s/2,t-18,s,24,5),k.fill(),k.fillStyle=i?"#322111":"#fce7ba",k.fillText(n,e,t-2)}var Ir=matchMedia("(prefers-reduced-motion: reduce)"),Zm=()=>ae&&(innerWidth<440||innerHeight<480)?"bold 11px sans-serif":"bold 12px sans-serif";function Vh(){let e=innerWidth,t=innerHeight,n=Math.min((e-16)/157,(t-132)/234),i=Math.min((e-16)/157,Math.max(n,Math.min(3.1,e/240))),s=t*.5+(t>500?8:10);return{X:r=>e/2+r*i,Y:r=>s+(r-36)*n,k:n,sx:i}}function N2(e,t){k.font=Zm();let n=new Map;for(let[i,s]of pt.entries()){let r=Math.round(s.z/10);n.has(r)||n.set(r,[]);let o=e(s.x),a=t(s.z);n.get(r).push({i,x:o,y:a,w:k.measureText(s.name).width+14,b:Ss(a+(s.z===89||s.z<0?-1:1)*Math.min(18,innerHeight*.029),70,innerHeight-20)})}for(let i of n.values()){i.sort((r,o)=>r.x-o.x);let s=3;for(let r of i)r.a=Math.max(r.x,s+r.w/2),s=r.a+r.w/2+3;s=innerWidth-3;for(let r of i.reverse())r.a=Math.min(r.a,s-r.w/2),s=r.a-r.w/2-3}return[...n.values()].flat()}function Ur(e){if(!(de<0||e==null)){if(e>=14)return Zi().go(e);mn(pt[e])}}function mn(e){if(v.block.boat&&($s(v),di(v)),!(!e||v.inside)){if(v.heat)return Gt("\u8FFD\u6355\u4E2D\uFF0C\u8BF7\u624B\u52A8\u79FB\u52A8\u3002");Oe(v)&&(v.duty.follow=!1),e.nightId||(v.night.focus=null),e.gate?v.block.race.next||(ai=Math.PI):delete v.block.race,At=e,Ve=bs(v,At,!!At.activity),At.activity&&(!Ve.length||fe(Ve.at(-1),At)>2.1)&&(Ve=bs(v,At)),an=!0,Ve.length&&(mt("#enter").hidden=!0,mt("article").textContent=At.name+" \xB7 \u884C\u8FDB\u4E2D"),Gt("\u524D\u5F80"+At.name+" \xB7 \u79FB\u52A8\u53EF\u53D6\u6D88")}}mt("article").onclick=()=>{if(Oe(v)||Jm())return Dr();if(v.block.race)return mn({...Zn[v.block.race.next],gate:!0});if(Pr())return Go().go(Pr());if(cn(v))return Xo().survey();mn(qh())};Ai.onclick=e=>{if(de===0&&!ae&&cn(v)&&!Oe(v)){let o=Bh.find(a=>Math.abs(a.x-e.clientX)<a.w&&Math.abs(a.y-e.clientY)<20);if(o){Be(),fe(o.pt,v)<3.25?Xo().visit(o.pt.slot):mn(o.pt);return}}if(!ae||de<0||v.inside)return;let t=e.clientX,n=e.clientY;if(Tn(v)){let{X:o,Y:a}=Vh(),c=Jn.find(l=>{let u=pt[Nn(v,l.id)];return wn(v,l.id)!=null&&l.id!==Pr()?!1:Math.hypot(t-(o(u.x)-8),n-a(u.z))<8});if(c)return Go().visit(c.id)}if(v.meeting){let o=ys(v),{X:a,Y:c}=Vh();if(Math.hypot(t-a(o.x),n-c(o.z))<12)return mn({...o,name:se(o),frontX:o.x,person:!0})}let i=Rr.find(o=>Math.abs(o.a-t)<o.w/2+1&&Math.abs(o.b-n)<=13);if(i)return Ur(i.i);let s=Rr.map(o=>({i:o.i,d:Math.hypot(o.x-t,o.y-n)})).sort((o,a)=>o.d-a.d)[0],r=td.find(o=>Math.hypot(o.mx-t,o.my-n)<9);if(r)return mn(r.approach);s?.d<30&&Ur(s.i)};function Jm(){return ui(v)&&v.drive&&!At&&!v.heat&&["scene","lost"].includes(v.duty.phase)&&en(Me(v),v)<8.5}function F2(){let e=innerWidth,t=innerHeight,n=Ir.matches?0:performance.now()/1e3,{X:i,Y:s,k:r,sx:o}=Vh(),a=gs(v)>.45;k.fillStyle=a?["#5e8194","#678874","#397b6a","#946342"][Dn(v)]:["#233542","#223837","#163639","#493531"][Dn(v)],k.fillRect(0,0,e,t);for(let h of[-80,-40,0,40,80])for(let f of[-80,-40,0,40,80,120])k.fillStyle=a?"#849eac":"#49606c",k.fillRect(i(h-7),0,14*o,t),k.fillRect(0,s(f-7),e,14*r);for(let h=-60;h<=60;h+=40)for(let f=-60;f<=100;f+=40){k.fillStyle="#162832",k.fillRect(i(h-10),s(f-10),o*20,r*20);for(let d of[-1,1])for(let x of[-1,1])k.fillStyle="#997867",k.fillRect(i(h+5*d-4),s(f+x*5-4),o*8,r*8),k.fillStyle="#d0d6d6",k.fillRect(i(h+5*d-4),s(f+x*5-4),o*8,r*6)}k.save(),k.strokeStyle="#f3f2d950",k.lineWidth=1,k.setLineDash([5,5]);for(let h of[-40,0,40])k.beginPath(),k.moveTo(0,s(h)),k.lineTo(e,s(h)),k.moveTo(i(h),0),k.lineTo(i(h),t),k.stroke();k.restore();let c=k.createLinearGradient(0,s(127),0,s(179));c.addColorStop(0,re(v)?a?"#7dcbdc":"#286795":a?"#20a6a3":"#0b6275"),c.addColorStop(1,"#122e49"),k.fillStyle=c,k.fillRect(0,s(127),e,t),k.fillStyle="#aedce9",k.fillRect(0,s(127),e,2),k.fillStyle="#d9f8ff90",k.font="bold 12px serif",k.textAlign="center",k.fillText("\u677E\u3000\u82B1\u3000\u6C5F",i(30),s(147));for(let h=0;h<52;h++)k.fillRect(i(h*37%156-78),s(130+h*19%41),10+h%13,.7);if(re(v)){k.strokeStyle="#c7e8fa",k.lineWidth=1.4,k.beginPath(),k.ellipse(i(-14),s(140),20*o,10*r,0,0,2*Math.PI),k.stroke();for(let[h,f]of Zn.entries()){let d=v.block.race?.next===h;h===6&&!d||(k.fillStyle=d?"#ffe543":"#fc8b72",k.beginPath(),k.arc(i(f.x),s(f.z),d?7:2.7,0,Math.PI*2),k.fill())}}else k.fillStyle="#ffedbf",k.fillText("\u2693 \u677E\u5317\u7801\u5934",i(56),s(136)),v.block.boat&&(k.fillStyle="#fff",k.font="bold 16px sans-serif",k.fillText("\u8239",i(v.x),s(v.z)-12));if(Ve.length){k.save(),k.strokeStyle="#15212a",k.lineWidth=7,k.lineJoin="round",k.beginPath(),k.moveTo(i(v.x),s(v.z));for(let h of Ve)k.lineTo(i(h.x),s(h.z));k.stroke(),k.strokeStyle="#ffb440",k.lineWidth=4,k.stroke(),k.setLineDash([4,12]),k.lineDashOffset=-n*32,k.strokeStyle="#fff7ce",k.lineWidth=2,k.stroke(),k.restore()}td=[];for(let h of kt){let f=i(h.approach.x),d=s(h.approach.z);td.push({mx:i(h.x),my:s(h.z-h.face*3.9),approach:h.approach}),k.fillStyle=h.approach===At||h===Gn()?"#ffd267":gn(v,h).open?v.visited.includes(h.key)?"#8de0bd":"#f1dec0":"#543e44",k.fillRect(f-2.4,d-2.4,4.8,4.8)}if(de>=0){for(let h of v.people)h.hidden||(k.fillStyle=h.hurtUntil>v.minutes?"#ff8063":"#8de8bf",k.beginPath(),k.arc(i(h.x),s(h.z),2.14,0,Math.PI*2),k.fill());for(let h of v.traffic){k.fillStyle=h.braking?"#e56940":"#9eabbd";let f=h.horizontal?8:4,d=h.horizontal?4:8;k.fillRect(i(h.x)-f/2,s(h.z)-d/2,f,d)}}Rr.length||(Rr=N2(i,s));let l=Oe(v),u=v.block.race||l?null:At?.dispatch||At?.field||cn(v)&&!At?Me(v):At?.life!=null?pt[At.life]:At??qh();for(let{i:h,x:f,y:d,a:x,b:g}of Rr){let p=pt[h]===u;k.strokeStyle=p?"#ffbb4d":"#d3edfbad",k.lineWidth=1.5,k.beginPath(),k.moveTo(f,d),k.lineTo(x,g),k.stroke(),k.beginPath(),k.arc(f,d,p?5:3.5,0,2*Math.PI),k.fillStyle=p?"#ffd57c":"#fff",k.fill(),p&&(k.beginPath(),k.arc(f,d,9+3*Math.sin(n*4),0,2*Math.PI),k.stroke())}for(let{i:h,a:f,b:d}of Rr)cc(f,d+6,pt[h].name,pt[h]===u||kt[u?.key]?.id===h);if(u?.key!=null&&(k.strokeStyle="#ffab3a",k.lineWidth=3,k.beginPath(),k.arc(i(u.x),s(u.z),8,0,2*Math.PI),k.stroke()),l&&v.drive){let h=v.duty.fugitive;k.save(),k.translate(i(v.x),s(v.z)),k.beginPath(),k.arc(0,0,r*ta,0,Math.PI*2),k.fillStyle="#71bfff20",k.fill(),k.setLineDash([4,3]),k.strokeStyle=en(v,h)<=ta?"#61f6bc":"#acdfff",k.stroke(),k.setLineDash([]),k.rotate(-Math.atan2(h.x-v.x,h.z-v.z)),k.fillStyle="#fff",k.beginPath(),k.moveTo(-4,10),k.lineTo(4,10),k.lineTo(0,16),k.fill(),k.restore()}if(k.fillStyle="#59cbfc",k.fillRect(i(v.car.x)-6,s(v.car.z)-6,12,12),k.fillStyle="#fff",k.strokeStyle=l&&v.drive?v.duty.signal&&n%.6>.3?"#ff5757":"#278dff":"#ff802e",k.lineWidth=3,k.beginPath(),k.arc(i(v.x),s(v.z),6,0,Math.PI*2),k.fill(),k.stroke(),ui(v)){let h=Me(v);if(k.strokeStyle="#ffe8ae",k.lineWidth=2,k.beginPath(),l||k.arc(i(h.x),s(h.z),9,0,Math.PI*2),k.stroke(),!l&&v.duty.phase!=="call")for(let d of hi(v))k.fillStyle=v.duty.seen.includes(d.slot)?"#91e6dc":"#ffb84b",k.fillRect(i(d.x)-2.2,s(d.z)-2.2,4.4,4.4);let f=v.duty.fugitive;f&&(k.save(),k.translate(i(f.x),s(f.z)),k.rotate(-f.angle),k.fillStyle="#fe602e",k.fillRect(-4,-7,8,14),k.strokeStyle="#ff744d",k.beginPath(),k.arc(0,0,11+Math.sin(n*5)*2,0,Math.PI*2),k.stroke(),k.restore())}if(!l&&de>=0&&Tn(v))for(let h of Jn){let f=pt[Nn(v,h.id)];!f||wn(v,h.id)!=null&&h.id!==Pr()||(k.save(),k.translate(i(f.x)-8,s(f.z)),k.fillStyle=$n(v,h.id)?"#ffbf57":"#f05a39",k.strokeStyle="#fbd692",k.lineWidth=1,k.beginPath(),k.roundRect(-4,-5,8,10,3),k.fill(),k.stroke(),k.fillRect(-1,5,2,4),k.restore())}v.patrol&&(k.fillStyle=n%1>.5?"#67baff":"#ff4642",k.strokeStyle=k.fillStyle,k.beginPath(),k.arc(i(v.patrol.x),s(v.patrol.z),10+3*Math.sin(n*4),0,Math.PI*2),k.stroke(),k.fillRect(i(v.patrol.x)-5,s(v.patrol.z)-5,10,10))}function ed(){if(k.clearRect(0,0,innerWidth,innerHeight),ae&&v.inside&&de>=0?_p(k,v):ae?F2():Je.draw(v,de<0,Ir.matches?0:de<0?performance.now()/1e3:v.time,Rn,ci,Ci,zm),de<0)return;!v.inside&&!Ir.matches&&O2();let e=mt("#almanac"),t=v.block.invite;e.textContent=Br(v)+(t?" \xB7 "+se(t)+(t.accepted?"\u6709\u7EA6":"\u6765\u7535"):" \xB7 \u65E5\u5386"),e.classList.toggle("call",!!t&&!t.accepted);let n=mt("#duty");n.hidden=de!==0;let i=Oe(v)&&!v.heat;if(mt("#tail").hidden=!i||!v.drive,de===0){let T=v.duty,I=T.closed?"\u5DF2\u7ED3 \xB7 \u5207\u6362\u6848\u4EF6":T.phase==="call"?"\u8B66\u60C5 \xB7 "+Te(v).title:T.phase==="lost"?"\u8DDF\u4E22 \xB7 \u56DE\u67E5\u7EBF\u7D22":T.phase==="act"?"\u6848\u53D1 \xB7 \u6CE8\u610F\u73B0\u573A":i?"\u8FFD\u7F09 \xB7 "+Te(v).car:"\u52D8\u67E5 \xB7 "+Te(v).title;n.textContent!==I&&(n.textContent=I),n.classList.toggle("urgent",i||T.phase==="act"),mt("#tail").textContent=T.follow?"\u53D6\u6D88\u8DDF\u8F66":"\u8DDF\u8F66"}let s=mt("#radio"),r=v.time-v.hit;if(r>=0&&r<.55&&!Ir.matches){let T=k.createRadialGradient(innerWidth/2,innerHeight/2,innerWidth*.12,innerWidth/2,innerHeight/2,Math.hypot(innerWidth,innerHeight)*.55);T.addColorStop(0,"transparent"),T.addColorStop(1,"rgba(255,63,16,"+(.65-r)+")"),k.fillStyle=T,k.fillRect(0,0,innerWidth,innerHeight)}s.classList.toggle("alert",!!v.heat),mt("#vitals").textContent=En(v)+" \xB7 "+ou(v)+"\u3000\u5065\u5EB7 "+v.hp+"\u3000\u8F66\u51B5 "+v.condition,mt("#vitals").classList.toggle("low",v.hp<70||v.condition<70);let a=v.patrol?(v.patrol.arrival>v.time?"\u51FA\u8B66\u4E2D \xB7 "+Math.ceil(v.patrol.arrival-v.time)+" \u79D2":v.patrol.lost>0?"\u641C\u5BFB\u5269 "+Math.ceil(mu(v)-v.patrol.lost)+" \u79D2":"\u8FFD\u6355 \xB7 "+Math.round(fe(v.patrol,v))+" \u7C73")+"\u3000\u5904\u7406 \u2197":(v.meeting?"\u8857\u5934 !\u3000":"")+"\u7535\u53F0 \xB7 "+Fn(v).title+" \u2197";mt("#dispatch").textContent!==a&&(mt("#dispatch").textContent=a);let c=Pr(),l=mt("#night");l.hidden=!Tn(v),l.classList.toggle("current",!!c);let u=cn(v)&&!i&&!At&&!c;Bh=[];let h=v.block.race?Zn[v.block.race.next]:i?{...v.duty.fugitive,name:Te(v).car}:u?Me(v):qh();if(!ae&&!v.inside){if(v.patrol){let[I,C,b]=Je.project(v.patrol,2.7);b>0&&b<1&&C>105&&C<innerHeight-90&&cc(I,C,v.patrol.lost?"\u641C\u5BFB\u4E2D":v.patrol.cruiser?"\u8B66\u8F66":"\u5DE1\u8B66")}if(de===0&&!v.duty.closed&&v.duty.phase!=="call"&&!i&&fe(v,Me(v))<20)for(let I of hi(v)){let[C,b,S]=Je.project(I,I.slot<3?.7:2.42),P=I.slot<3?16:44,[E,_]=Je.project(v,v.drive?1.6:1.9),R=Math.abs(C-E)<45&&Math.abs(b-_)<54?_-48:b;S>0&&S<1&&C>P&&C<innerWidth-P&&R>98&&R<innerHeight-95&&!(C<250&&R<200)&&(Bh.push({x:C,y:R,pt:I,w:P}),cc(C,R,I.slot<3?String(I.slot+1):I.name,!v.duty.seen.includes(I.slot)))}let T=i?h:At||h;for(let I of T&&!pt.includes(T)?[T,...pt]:pt){if(u||i&&I!==T)continue;let C=I===T;if(fe(I,v)<2||!C&&fe(I,v)>16)continue;let[b,S,P]=Je.project(I,1.15);if(P>0&&P<=1&&b>18&&b<innerWidth-18&&S>100&&S<innerHeight-70){k.save(),k.translate(b,S),k.rotate(Math.PI/4),k.lineWidth=2,k.strokeStyle="#1d2536",k.fillStyle=C?"#ffbc47":"#fff3c5";let _=C?14:8;k.fillRect(-_/2,-_/2,_,_),k.strokeRect(-_/2,-_/2,_,_),k.restore(),ci&&cc(b,S-16,I.name,C)}else{if(!C)continue;let _=I.x-v.x,R=I.z-v.z,N=Math.atan2(_,R)-Rn,F=Math.sin(N),Y=Math.cos(N),G=1/Math.max(Math.abs(F)/(innerWidth*.5-28),Math.abs(Y)/Math.max(32,innerHeight*.5-136));k.save(),k.translate(innerWidth*.5+G*F,innerHeight*.5+G*Y),k.rotate(-N),k.fillStyle="#ffbe45",k.strokeStyle="#443126",k.lineWidth=2,k.beginPath(),k.moveTo(0,13),k.lineTo(-9,-8),k.lineTo(0,-4),k.lineTo(9,-8),k.closePath(),k.stroke(),k.fill(),k.restore()}}}let f=v.inside,d=f?kt[f.key]:Yn(v),x=Qo(v);if(v.meeting&&!v.heat){let T=ys(v),{X:I,Y:C}=Vh(),[b,S,P]=ae?[I(T.x),C(T.z),.5]:Je.project(T,2.7);P>0&&P<1&&S>80&&(ae||fe(v,T)<26)&&(k.fillStyle="#fcce6a",k.beginPath(),k.arc(b,S,ae?7:10,0,Math.PI*2),k.fill(),k.fillStyle="#341e09",k.font="bold 13px sans-serif",k.textAlign="center",k.fillText("!",b,S+4))}let g=yu[de]+"\u3000\xA5"+v.cash+"\u3000\u4EBA\u7F18 "+v.rep+(v.heat?"\u3000"+"\u2605".repeat(v.heat):"");mt("b").textContent!==g&&(mt("b").textContent=g);let p=mt("#talk"),m=mt("#enter");if(p.hidden=!x||v.heat>0&&!(x.hurtUntil>v.minutes),x&&(p.textContent=(x.hurtUntil>v.minutes?"\u65BD\u6551 \xB7 ":ys(v)===x?"\u6C42\u52A9 \xB7 ":"\u4EA4\u8C08 \xB7 ")+se(x),!ae&&!p.hidden)){let[T,I,C]=Je.project(x,2.29);C>0&&C<1&&T>32&&T<innerWidth-32&&I>135&&I<innerHeight-111&&cc(T,I,se(x))}if(f){let T=Ui[f.key],I=(!Ae(v)||f.guest!=null)&&to(f,T.host),C=to(f,T.focus);m.hidden=!C,m.textContent=d.task;let b=f.guest!=null?se({id:f.guest}):d.host,S=I?"\u4EA4\u8C08 \xB7 "+b:C?d.task:Ae(v)?"\u6211\u7684\u5BB6 \xB7 G \u751F\u6D3B\u7C3F":"\u6CBF\u5730\u6BEF\u8D70\u8FD1"+b;mt("article").textContent=d.name+"\u3000"+S,mt("#act").textContent=Ae(v)&&f.guest==null?"\u5BB6\u91CC":I?"\u4EA4\u8C08":C?"\u67E5\u770B":"\u4E92\u52A8",mt("#car").textContent="\u51FA\u95E8";return}m.hidden=!!v.heat||!d||Ve.length>0,d&&(m.textContent=(gn(v,d).open?"\u8FDB\u5C4B \xB7 ":"\u6253\u70CA \xB7 ")+d.name);let y=u?"\u73B0\u573A \xB7 "+Te(v).title:At&&At!==h?"\u8857\u533A\u5BFB\u8DEF":v.bulletin.taken?"\u7535\u53F0 "+(v.bulletin.step+1)+"/3":Gn()?"\u634E\u5E26"+vs({id:v.delivery})[2]:v.job!==null?fi[v.job][2]:_n(v)?.[1]||"\u81EA\u7531\u6D3B\u52A8",M=At||h,w="<strong>"+(c&&(!At||At.nightId)?"\u591C\u8BDD \xB7 "+(c==="show"?"\u8FD4\u573A":Pi[c].name):y)+"</strong>\u3000"+(M?M.name+" \xB7 "+Math.round(fe(M,v))+" \u7C73 \xB7 "+(Ve.length?"\u884C\u8FDB\u4E2D":"\u5E26\u8DEF \u2197"):"\u8857\u574A\u59D4\u6258\u5168\u90E8\u5B8C\u6210");mt("article").innerHTML!==w&&(mt("article").innerHTML=w);let L=Kr(v);if(mt("#act").classList.toggle("near",L>=0),mt("#act").textContent=v.heat?x?.hurtUntil>v.minutes?"\u65BD\u6551":"\u5904\u7406\u8FFD\u6355":L===-1?"\u4E92\u52A8":pt[L].name,mt("#car").textContent=v.drive?"\u4E0B\u8F66":de===0&&!v.block.car?"\u4E0A\u8B66\u8F66":"\u4E0A\u8F66",i){let T=v.duty,I=Math.ceil(en(v,T.fugitive)),C=T.gap>0?"\u5931\u8054 "+Math.ceil(3.6-T.gap)+" \u79D2":v.drive?T.signal?I>ta?"\u9760\u8FD1\u81F3 13 \u7C73":"\u903C\u505C "+Math.floor(T.lock/uu*100)+"%":"\u8BF7\u9E23\u7B1B":"\u4E0A\u8B66\u8F66";mt("article").textContent="\u8FFD\u7F09 "+I+" \u7C73 \xB7 "+C+" \xB7 "+Math.ceil(38-T.elapsed)+" \u79D2",v.drive&&(mt("#act").textContent=T.signal?"\u5173\u8B66\u7B1B":"\u9E23\u7B1B"),p.hidden=m.hidden=!0}else ui(v)&&v.duty.phase==="act"?mt("article").textContent=Te(v).act:Jm()?mt("article").textContent="\u73B0\u573A \xB7 "+Te(v).title+"\u3000\u4E0B\u8F66\u52D8\u67E5 \u2197":u&&(mt("article").textContent="\u73B0\u573A \xB7 "+Te(v).title+"\u3000\u7269\u8BC1 "+v.duty.seen.filter(T=>T<3).length+"/3\u3000\u8FFD\u95EE "+v.duty.asked.length+"/2");if(c&&Kn(v,c)&&!At&&(mt("article").textContent="\u591C\u8BDD \xB7 "+(c==="show"?"\u6587\u5316\u5BAB\u8FD4\u573A":Pi[c].name)+"\u3000\u7EE7\u7EED \u2197"),v.block.race){let T=v.block.race;mt("article").textContent="\u6ED1\u51B0 \xB7 \u7B2C "+(T.next+1)+"/7 \u65D7\u3000"+T.time.toFixed(1)+" \u79D2 \xB7 \u5E26\u8DEF \u2197"}v.block.boat&&(mt("#act").textContent="\u9493\u9C7C",mt("#car").textContent="\u9760\u5CB8",mt("article").textContent="\u677E\u82B1\u6C5F \xB7 \u9A7E\u8239\u4E2D"),v.contact&&!Ve.length&&v.time-Hh>2&&(Hh=v.time,Gt(v.drive?"\u5239\u8F66 \xB7 "+v.contact:"\u524D\u9762\u6709"+v.contact+"\uFF0C\u7ED5\u4E00\u4E0B"))}var Hh=-10,Fh=0;function $m(e){if(requestAnimationFrame($m),Ic(de===0&&!document.hidden&&!$e.open&&!!v.duty?.signal),$e.open&&an&&!document.hidden&&(ed(),an=!1),$e.open||document.hidden){Fh=e;return}if(!an&&(de<0&&(ae||Ir.matches||Je.software)||e-Fh<(ae?20:Je.software?240:de<0?50:32)))return;let t=Math.min(At?.56:.26,(e-Fh)/1e3);if(Fh=e,de>=0){let n=Ho[0]+Nh("d","arrowright")-Nh("a","arrowleft"),i=Ho[1]+Nh("s","arrowdown")-Nh("w","arrowup");if((n||i)&&(ai=null,Oe(v)&&(v.duty.follow=!1)),!ae&&ai!==null){Oh&&(Ci+=(1.23-Ci)*(Ir.matches?1:1-Math.exp(-6*t)));let o=ai-Rn;Rn+=Math.atan2(Math.sin(o),Math.cos(o))*(Ir.matches?1:1-Math.exp(-6*t))}let s=ae?1:Math.cos(Rn),r=ae?0:Math.sin(Rn);for(v.inside&&xp(v,n,i,t);!v.inside&&t>1e-8;){let o=Math.min(.025,t);(n||i)&&(Ve=[],At=null);let a=v.block.race?.next,c=v.duty?.phase,l=Oe(v)&&v.drive&&v.duty.follow?ep(v,o):At?Su(v,Ve,At,o):Jr(v,s*n+r*i,s*i-r*n,o);if(v.duty&&c!==v.duty.phase){let u=v.duty;if(u.phase==="act"&&(At?.dispatch&&v.drive&&(Ve=[],At=null),!ae&&!Wn&&(ai=Math.atan2(v.x-Me(v).x,v.z-Me(v).z)),Gt(Te(v).act)),u.phase==="chase"&&(v.duty.nextRoute=0,!ae&&!Wn&&v.drive&&(ci=!0),mt("#camera").textContent=ci?"\u8857\u666F":"\u4FEF\u89C6",Gt(v.drive?"\u70B9\u8DDF\u8F66\u6216\u624B\u52A8\u8FFD\u8E2A\uFF0C13 \u7C73\u5185\u9E23\u7B1B":"\u4E0A\u8B66\u8F66\u8FFD\u8E2A\uFF0C\u8DDF\u4E22\u540E\u53EF\u95EE\u8BC1\u4EBA")),u.phase==="lost"&&(ci=!1,mt("#camera").textContent="\u4FEF\u89C6",Gt("\u76EE\u6807\u6D88\u5931 \xB7 \u70B9\u6848\u5377\u56DE\u73B0\u573A\u8BE2\u95EE\u8BC1\u4EBA")),u.phase==="scene"&&c==="chase"){Be(),ci=!1,mt("#camera").textContent="\u4FEF\u89C6",Se(),Ue("\u6D89\u6848\u8F66\u5DF2\u505C \xB7 "+Te(v).car,Te(v).driver+`

\u53F8\u673A\u7B14\u5F55\u5DF2\u5F52\u6863\u3002`,[["\u8FD4\u56DE\u73B0\u573A\u52D8\u67E5",()=>mn({...Me(v),field:!0})],["\u67E5\u770B\u6848\u5377",Dr]]);break}u.phase==="scene"&&c==="act"&&Gt((v.drive?"\u4E0B\u8F66\u540E":"")+"\u70B9\u300C\u52D8\u67E5\u300D\u67E5\u770B\u73B0\u573A"),Se()}if(l&&(Hh=v.time+1,Se(),Gt(l),Ve=[]),At?.activity&&fe(v,At)<(v.drive?4.6:At.activity==="visit"?2.2:4.1)){let u=At;Be(),Gt(""),Rn=u.z===89?Math.PI:0,hc().arrive(u),Se();break}if(At?.gate&&a!==v.block.race?.next){if(Be(),v.block.race){let u=Zn[v.block.race.next];ai=Math.atan2(v.x-u.x,v.z-u.z),Oh=!1,Gt("")}Se();break}if(At?.life!=null&&me(v,At.life)&&fe(v,At)<(v.drive?3.65:2.27)){let{life:u,enterHome:h}=At;Be(),Gt(""),Rn=pt[u].z===89?Math.PI:0,u===21&&(Rn=Math.PI),h&&Yn(v)?.id===u?Lr():Zi().visit(u),Se();break}if(At?.river&&fe(v,At)<2){Be(),v.block.arrival=v.time,Rn=Math.PI,ci=!1,Ci=1,mt("#camera").textContent="\u4FEF\u89C6",Gt("\u677E\u82B1\u6C5F \xB7 \u5217\u8F66\u6B63\u6CBF\u6C5F\u6865\u9A76\u6765");break}if(At?.nightId&&Kn(v,At.nightId)){let u=At.nightId;Be(),Gt(""),Go().visit(u),Se();break}if(At?.person&&v.meeting?.person!==At.id&&(Be(),Gt("\u8857\u574A\u5DF2\u7ECF\u79BB\u5F00\u4E86\u3002")),At?.person&&fe(At,v)<(v.drive?4.5:2.95)&&(Ve=[]),At?.field&&fe(v,At)<(v.drive?6.45:3.25)&&(!ae&&!Wn&&(ai=Math.atan2(v.x-At.x,v.z-At.z)),Ve=[],At=null,Gt(v.drive?"\u4E0B\u8F66\u540E\u70B9\u300C\u52D8\u67E5\u300D\u67E5\u770B\u73B0\u573A":"\u70B9\u300C\u52D8\u67E5\u300D\u67E5\u770B\u73B0\u573A")),At?.slot!=null&&!v.drive&&en(v,At)<2.24){let u=At.slot;Be(),Xo().visit(u),Se();break}if(At&&!Ve.length){if(!l&&fe(At,v)<4.9){if(Gt("\u5DF2\u5230\u8FBE"+At.name+(At.name===lc()?"\uFF0C\u6309\u4E0A\u8F66":v.drive?"\uFF0C\u53EF\u4E92\u52A8\u6216\u4E0B\u8F66":"\uFF0C\u53EF\u4EE5\u4E92\u52A8\u4E86")),!ae&&!Wn&&!ci&&!At.person&&At.name!==lc()){let u=At.key!=null?kt[At.key].face===-1:At.z===9||At.z===-31,h=At.frontX??At.x;Oh=innerWidth<innerHeight&&Ci===1,ai=(u?Math.PI:0)+Math.atan2((u?1:-1)*(h-v.x),3.7)}}else l||Gt("\u524D\u9762\u6CA1\u6709\u901A\u8DEF\uFF0C\u6362\u4E2A\u65B9\u5411\u518D\u8BD5\u3002");At=null}t-=o}if(!$e.open){let o=pc(v);o&&(Gt(se(o)+"\u6765\u7535 \xB7 \u70B9\u53F3\u4FA7\u8282\u6C14\u7C3F\u63A5\u542C"),Se())}e-Fm>1800&&(Fm=e,Se())}ed(),an=!1}requestAnimationFrame($m);function O2(){let e=innerWidth,t=innerHeight,n=v.time,i=Ke(v);if(k.save(),ae&&i==="\u96EA"){k.fillStyle="#fff9";for(let o=0;o<60;o++)k.fillRect((734.17*o+n*13)%e,(234*o+n*(30+o%6))%t,2,2)}if(i.includes("\u96E8")){k.strokeStyle=ae?"#d4f1ff47":"#d4f1ff80",k.beginPath();for(let o=0;o<(ae?48:i==="\u96F7\u96E8"?300:130);o++){let a=(o*734.17-n*110%e+e)%e,c=(o*563.44+n*(610+o%6*42))%t;k.moveTo(a,c),k.lineTo(a-2,c+15)}k.stroke()}let s=v.block.fireworks,r=s&&n-s.at>=0&&n-s.at<8;if(r||!ae&&zr(v)&&v.minutes%1440>1080){let o=r?n-s.at:n;for(let a=0;a<3;a++){let c=(o+1.3*a)%4;if(c>1.55)continue;let l=e*(.25+.23*a),u=t*(.27+.11*(a%2));for(let h=0;h<56;h++){let f=6.283*h/56,d=(50+h%3*21)*(1-Math.exp(-c*3));k.fillStyle=["#ffe099","#fb6051","#8be2fe"][(a+(r?s.palette:0))%3],k.globalAlpha=Math.max(0,1-c/1.56),k.fillRect(l+d*Math.cos(f),u+d*Math.sin(f)+38*c*c,3,3)}}}k.restore()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
