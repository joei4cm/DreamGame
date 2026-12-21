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
(()=>{var Ju=(()=>{for(var n=new Uint8Array(128),t=0;t<64;t++)n[t<26?t+65:t<52?t+71:t<62?t-4:t*4-205]=t;return e=>{for(var i=e.length,r=new Uint8Array((i-(e[i-1]=="=")-(e[i-2]=="="))*3/4|0),s=0,a=0;s<i;){var o=n[e.charCodeAt(s++)],c=n[e.charCodeAt(s++)],l=n[e.charCodeAt(s++)],h=n[e.charCodeAt(s++)];r[a++]=o<<2|c>>4,r[a++]=c<<4|l>>2,r[a++]=l<<6|h}return r}})();var Wt=(n,t,e,i,r,s="",a="")=>({x:n,d:t,kind:e,name:i,text:r,effect:s,wrong:a}),oi=(n,t,...e)=>({name:n,weather:t,steps:e}),pe=[oi("\u6BC1\u706D\u57CE\u5916","\u5915\u7167",Wt(0,9,"sage","\u4F20\u9053\u8005","\u4E66\u4E2D\u7684\u5BA1\u5224\u53EB\u4F60\u60E7\u6015\u5417\uFF1F\u770B\u90A3\u8FB9\u7684\u5149\u3002\u671D\u7740\u5B83\u8D70\uFF0C\u53E9\u90A3\u6247\u7A84\u95E8\u3002","book"),Wt(6,27,"friend","\u6613\u8FC1","\u6211\u4E5F\u60F3\u5F97\u90A3\u6C38\u4E0D\u51CB\u6B8B\u7684\u51A0\u5195\uFF01\u5FEB\u4E00\u70B9\uFF0C\u57FA\u7763\u5F92\u3002\u4F60\u80CC\u7684\u662F\u4EC0\u4E48\uFF1F"),Wt(-3,48,"stone","\u5FE7\u90C1\u6CBC","\u6613\u8FC1\u5DF2\u6323\u624E\u7740\u722C\u56DE\u6545\u4E61\u3002\u91CD\u62C5\u628A\u6211\u62D6\u5165\u6CE5\u91CC\uFF0C\u6211\u770B\u4E0D\u6E05\u811A\u4E0B\u7684\u77F3\u9636\u3002","mud"),Wt(3,65,"sage","\u5E2E\u52A9","\u628A\u624B\u7ED9\u6211\uFF01\u4F60\u53EA\u987E\u7740\u5BB3\u6015\uFF0C\u624D\u6CA1\u770B\u89C1\u7ACB\u5728\u6CE5\u4E2D\u7684\u77F3\u9636\u3002","heal"),Wt(-4,86,"rich","\u4E16\u6545\u667A\u8005","\u4ED6\u6307\u5411\u9053\u5FB7\u6751\u3002\u897F\u5948\u5C71\u5374\u538B\u5F97\u6211\u51E0\u4E4E\u4E27\u547D\u3002\u4F20\u9053\u8005\u8FFD\u6765\uFF0C\u6307\u56DE\u90A3\u70B9\u5FAE\u5149\u3002","gate","\u53BB\u5BFB\u5F8B\u6CD5\u5148\u751F")),oi("\u7A84\u95E8\u4E0E\u706B","\u96E8\u5E55",Wt(-2,14,"arch","\u7A84\u95E8","\u53E9\u95E8\u5427\u3002\u522B\u897F\u535C\u7684\u7BAD\u4ECE\u5821\u5792\u5C04\u6765\uFF0C\u95E8\u5185\u6709\u4EBA\u4F38\u624B\u628A\u6211\u62C9\u4E86\u8FDB\u53BB\u3002"),Wt(3,29,"keeper","\u5584\u610F","\u8FD9\u95E8\u5411\u4F60\u655E\u5F00\u3002\u6CBF\u7A84\u8DEF\u524D\u884C\uFF0C\u5230\u89E3\u7ECF\u8005\u5BB6\u91CC\u53BB\u3002\u91CD\u62C5\u4F1A\u5728\u8BE5\u5378\u4E0B\u65F6\u8131\u843D\u3002","bread"),Wt(-6,52,"sage","\u89E3\u7ECF\u8005","\u770B\u90A3\u4E00\u56E2\u706B\u3002\u6709\u4EBA\u4E0D\u65AD\u5F80\u4E0A\u6CFC\u6C34\uFF0C\u706B\u52BF\u4E3A\u4EC0\u4E48\u53CD\u800C\u66F4\u65FA\uFF1F"),Wt(4,74,"fire","\u5899\u540E\u7684\u6CB9","\u5899\u540E\u6709\u4E00\u53EA\u624B\u6084\u6084\u6D47\u6CB9\u3002\u539F\u6765\u7EF4\u7CFB\u6069\u5178\u7684\u90A3\u4E00\u4F4D\uFF0C\u5E38\u5728\u6211\u770B\u4E0D\u89C1\u7684\u5730\u65B9\u3002","oil","\u518D\u6CFC\u4E00\u76C6\u6C34")),oi("\u5341\u5B57\u67B6\u4E0B","\u6674\u5149",Wt(0,25,"cross","\u5341\u5B57\u67B6","\u6211\u4EF0\u671B\u5341\u5B57\u67B6\u3002\u6346\u7D22\u5FFD\u7136\u677E\u5F00\uFF0C\u91CD\u62C5\u6EDA\u4E0B\u5761\u53BB\uFF0C\u843D\u8FDB\u7A7A\u5893\uFF0C\u518D\u4E5F\u770B\u4E0D\u89C1\u4E86\u3002","free"),Wt(-3,42,"angel","\u5149\u660E\u4F7F\u8005","\u4F60\u5DF2\u8499\u8D66\u514D\u3002\u6362\u4E0A\u65B0\u8863\uFF0C\u6536\u597D\u8FD9\u5377\u76D6\u5370\u7684\u4E66\uFF0C\u5230\u4E86\u5929\u57CE\u8981\u4EA4\u7ED9\u5B88\u95E8\u4EBA\u3002","scroll"),Wt(6,66,"friend","\u719F\u7761\u7684\u4E09\u4EBA","\u611A\u8499\u3001\u6020\u60F0\u548C\u81EA\u662F\u6234\u7740\u811A\u9563\u3002\u4ED6\u4EEC\u62D2\u7EDD\u4E86\u6211\u7684\u63D0\u9192\u3002\u6211\u4E0D\u80FD\u66FF\u4ED6\u4EEC\u9192\u6765\u3002"),Wt(-2,87,"spring","\u5C71\u4E0B\u6E05\u6CC9","\u4E24\u6761\u5E73\u8DEF\u7ED5\u5F00\u5C71\u5CAD\uFF0C\u5374\u901A\u5F80\u5371\u9669\u4E0E\u6BC1\u706D\u3002\u6211\u4FEF\u8EAB\u996E\u6C34\uFF0C\u5411\u9661\u5761\u4E3E\u6B65\u3002","heal","\u6CBF\u5BBD\u8DEF\u7ED5\u884C")),oi("\u8270\u96BE\u5C71","\u66AE\u8272",Wt(5,27,"bench","\u5C71\u8170\u51C9\u4EAD","\u6211\u5750\u4E0B\u5C55\u8BFB\u4E66\u5377\uFF0C\u7ADF\u7761\u5230\u65E5\u843D\u3002\u60CA\u9192\u4E4B\u540E\uFF0C\u6211\u6025\u5FD9\u5411\u5C71\u9876\u5954\u53BB\u3002","lost"),Wt(-4,61,"friend","\u80C6\u602F","\u524D\u65B9\u6709\u72EE\u5B50\uFF01\u6211\u60F3\u53D6\u51FA\u4E66\u5377\u58EE\u80C6\uFF0C\u624D\u53D1\u73B0\u5B83\u4E0D\u5728\u6000\u91CC\u3002","return"),Wt(5,27,"roll","\u9057\u843D\u7684\u4E66\u5377","\u5B83\u8FD8\u5728\u539F\u6765\u7684\u5EA7\u4F4D\u4E0B\u3002\u6211\u4EB2\u543B\u90A3\u5931\u800C\u590D\u5F97\u7684\u51ED\u636E\uFF0C\u518D\u6B21\u6500\u4E0A\u5C71\u5761\u3002","scroll"),Wt(0,77,"keeper","\u8B66\u9192","\u4E24\u5934\u72EE\u5B50\u90FD\u62F4\u7740\u94FE\u5B50\u3002\u8D70\u5728\u8DEF\u4E2D\u592E\uFF0C\u522B\u8BA9\u6050\u60E7\u628A\u4F60\u8D76\u5230\u8DEF\u8FB9\u3002"),Wt(0,98,"arch","\u7F8E\u5BAB\u519B\u68B0\u5E93","\u8654\u8BDA\u548C\u4EC1\u7231\u7559\u6211\u8FC7\u591C\u3002\u6E05\u6668\uFF0C\u5979\u4EEC\u4E3A\u6211\u62AB\u4E0A\u7532\u80C4\uFF0C\u4EA4\u7ED9\u6211\u5723\u7075\u7684\u5251\u548C\u4FE1\u5FB7\u7684\u76FE\u3002","armor")),oi("\u5C48\u8FB1\u8C37","\u98CE\u66B4",Wt(2,14,"stone","\u4E0B\u5761\u77F3","\u80CC\u4E0A\u6CA1\u6709\u62A4\u7532\u3002\u4E0E\u5176\u80CC\u5411\u4EC7\u654C\uFF0C\u4E0D\u5982\u6B63\u9762\u7AD9\u7A33\u3002\u76FE\u6321\u98DE\u7BAD\uFF0C\u8D81\u4ED6\u6536\u62DB\u65F6\u6325\u5251\u3002","heal"),Wt(0,38,"fiend","\u4E9A\u73BB\u4F26","\u4F60\u4ECE\u6211\u7684\u57CE\u91CC\u9003\u8D70\uFF0C\u5982\u4ECA\u8FD8\u60F3\u79BB\u5F00\u6211\u7684\u9886\u571F\uFF1F","duel"),Wt(-4,70,"spring","\u751F\u547D\u6811\u53F6","\u6076\u8005\u8D1F\u4F24\u632F\u7FFC\u800C\u53BB\u3002\u4E00\u53EA\u624B\u9012\u6765\u751F\u547D\u6811\u7684\u53F6\u5B50\uFF0C\u6211\u6577\u5728\u4F24\u5904\uFF0C\u5750\u4E0B\u611F\u6069\u3002","leaves")),oi("\u6B7B\u836B\u5E7D\u8C37","\u591C\u96FE",Wt(0,12,"book","\u4E07\u822C\u7977\u544A","\u6DF1\u5751\u4E0E\u6CE5\u6CBC\u4E00\u5DE6\u4E00\u53F3\u3002\u706B\u70DF\u903C\u8FD1\uFF0C\u5251\u950B\u65E0\u7528\uFF0C\u6211\u6536\u5251\uFF0C\u53D6\u51FA\u4E07\u822C\u7977\u544A\u3002","prayer"),Wt(-1,32,"shade","\u706B\u53E3\u4F4E\u8BED","\u9ED1\u6697\u628A\u4EB5\u6E0E\u4F2A\u88C5\u6210\u6211\u7684\u5FC3\u58F0\u3002\u4EE5\u7977\u544A\u9A71\u6563\u5B83\u3002","duel"),Wt(1,57,"wraith","\u6DF1\u6E0A\u7FA4\u5F71","\u5373\u4F7F\u7ECF\u8FC7\u6B7B\u836B\u7684\u5E7D\u8C37\uFF0C\u6211\u4E5F\u4E0D\u6015\u906D\u5BB3\u3002","duel"),Wt(0,84,"friend","\u5FE0\u4FE1","\u6211\u8BA4\u5F97\u4F60\uFF01\u6211\u4EEC\u51FA\u81EA\u540C\u4E00\u5EA7\u57CE\u3002\u6765\uFF0C\u5F7C\u6B64\u8BB2\u8FF0\u8D70\u8FC7\u7684\u9669\u8DEF\u3002","faithful")),oi("\u6D6E\u534E\u5E02\u96C6","\u5915\u7167",Wt(4,14,"sage","\u4F20\u9053\u8005","\u524D\u9762\u6709\u4EBA\u8981\u4E3A\u6240\u4FE1\u7684\u4F5C\u89C1\u8BC1\u3002\u52A1\u8981\u81F3\u6B7B\u5FE0\u5FC3\u3002"),Wt(-5,36,"rich","\u6D6E\u534E\u5546\u4EBA","\u4F60\u4EEC\u8981\u4E70\u4EC0\u4E48\uFF1F\u8363\u534E\u3001\u7235\u4F4D\uFF0C\u8FD8\u662F\u4F17\u4EBA\u7684\u559D\u5F69\uFF1F","truth","\u4E70\u4E0B\u865A\u8363"),Wt(3,56,"keeper","\u6068\u5584\u6CD5\u5B98","\u5FE0\u4FE1\u88AB\u8BEC\u544A\uFF0C\u53D7\u5BA1\u3001\u5B9A\u7F6A\u3002\u6211\u4E5F\u88AB\u62D8\u7981\u3002\u8FD9\u4E2A\u4E16\u754C\u80FD\u5BA1\u5224\u4EBA\uFF0C\u5374\u4E0D\u80FD\u56DA\u7981\u771F\u7406\u3002"),Wt(0,73,"fire","\u5FE0\u4FE1\u7684\u89C1\u8BC1","\u5FE0\u4FE1\u6B89\u9053\u4E86\u3002\u4E00\u8F86\u706B\u8F66\u628A\u4ED6\u63A5\u53BB\uFF0C\u8D70\u4E0A\u6BD4\u6211\u66F4\u77ED\u7684\u8DEF\u3002","martyr"),Wt(-5,92,"hope","\u76FC\u671B","\u6211\u56E0\u4F60\u4EEC\u7684\u8A00\u884C\u800C\u6539\u53D8\u3002\u5FE0\u4FE1\u5DF2\u53BB\uFF0C\u6211\u613F\u4E0E\u4F60\u7ACB\u7EA6\u540C\u884C\u3002","hope")),oi("\u5C94\u8DEF\u8349\u573A","\u96E8\u5E55",Wt(-6,18,"rich","\u5E95\u9A6C","\u6765\u770B\u770B\u8FD9\u5EA7\u94F6\u77FF\uFF0C\u53EA\u6D88\u51E0\u6B65\u5C31\u80FD\u5BCC\u8DB3\u3002\u77FF\u5751\u8FB9\u7684\u5730\u5DF2\u7ECF\u677E\u52A8\u3002","refuse","\u8D70\u8FD1\u77FF\u5751"),Wt(4,40,"spring","\u751F\u547D\u6CB3\u5CB8","\u6211\u4EEC\u5728\u6CB3\u7554\u5403\u679C\u5B50\uFF0C\u7528\u53F6\u5B50\u7597\u4F24\u3002\u79BB\u5F00\u8FD9\u91CC\uFF0C\u811A\u4E0B\u7684\u8DEF\u7A81\u7136\u5D0E\u5C96\u8D77\u6765\u3002","heal"),Wt(-7,61,"bench","\u8D8A\u8FC7\u7BF1\u57A3","\u6211\u529D\u76FC\u671B\u8D70\u4E00\u6BB5\u5E73\u5766\u8349\u5730\u3002\u9886\u8DEF\u4EBA\u8DCC\u5165\u6DF1\u5751\uFF0C\u96F7\u96E8\u622A\u65AD\u5F52\u8DEF\u3002","storm"),Wt(0,86,"giant","\u7EDD\u671B\u5DE8\u4EBA","\u8FD9\u7247\u5730\u5F52\u6211\u6240\u6709\u3002\u4F60\u4EEC\u64C5\u95EF\u6211\u7684\u9886\u5730\uFF0C\u8DDF\u6211\u5230\u7591\u60D1\u5821\u53BB\uFF01")),oi("\u7591\u60D1\u5821","\u591C\u96FE",Wt(-2,8,"hope","\u76FC\u671B","\u8BB0\u5F97\u4F60\u5982\u4F55\u6218\u80DC\u4E9A\u73BB\u4F26\u5417\uFF1F\u4E0D\u8981\u542C\u5DE8\u4EBA\u7684\u8BDD\u3002\u8BA9\u6211\u4EEC\u4E00\u8D77\u7977\u544A\u76F4\u5230\u5929\u660E\u3002"),Wt(3,19,"book","\u5348\u591C\u7977\u544A","\u5C06\u8FD1\u9ECE\u660E\uFF0C\u6211\u60F3\u8D77\u6000\u4E2D\u4E00\u76F4\u6709\u4E00\u628A\u94A5\u5319\uFF0C\u540D\u53EB\u5E94\u8BB8\u3002","key"),Wt(0,31,"lock","\u5730\u7262\u94DC\u9501","\u7B2C\u4E00\u9053\u95E8\u6813\u7F29\u56DE\u4E86\u3002\u7A7F\u8FC7\u9662\u843D\uFF0C\u522B\u60CA\u52A8\u6C89\u7761\u7684\u5DE8\u4EBA\u3002","unlock"),Wt(1,53,"lock","\u5EAD\u9662\u6728\u95E8","\u5E94\u8BB8\u4E5F\u80FD\u5F00\u8FD9\u6247\u95E8\u3002\u8FDC\u5904\u4F20\u6765\u6C89\u91CD\u7684\u811A\u6B65\u58F0\u3002","unlock"),Wt(0,78,"lock","\u5927\u94C1\u95E8","\u9501\u5B54\u53D1\u51FA\u523A\u8033\u7684\u54CD\u58F0\u3002\u5DE8\u4EBA\u8D77\u8EAB\u8FFD\u6765\uFF0C\u5374\u7A81\u7136\u5012\u4E0B\u3002\u6211\u4EEC\u5954\u56DE\u6B63\u8DEF\u3002","unlock"),Wt(3,93,"stone","\u8B66\u6212\u7891","\u6211\u4EEC\u7ACB\u7891\u63D0\u9192\u540E\u6765\u8005\uFF0C\u4E0D\u8981\u4E3A\u4E86\u7247\u523B\u8F7B\u7701\uFF0C\u8D70\u8FDB\u7EDD\u671B\u7684\u9886\u5730\u3002","heal")),oi("\u53EF\u559C\u5C71","\u6674\u5149",Wt(-4,17,"sage","\u7267\u4EBA\u77E5\u8BC6","\u6B22\u8FCE\u5230\u7267\u8005\u7684\u5C71\u5CAD\u3002\u4F60\u4EEC\u8FD8\u6709\u529B\u6C14\uFF0C\u53BB\u770B\u770B\u5C71\u4E0A\u7684\u5947\u666F\u5417\uFF1F","bread"),Wt(5,43,"stone","\u9519\u8BEF\u5C71","\u5728\u9661\u5D16\u4E4B\u4E0B\uFF0C\u6709\u4EBA\u56E0\u5426\u8BA4\u590D\u6D3B\u800C\u5760\u843D\u3002\u8B66\u6212\u5C71\u4E0B\u7684\u76F2\u4EBA\u66FE\u548C\u6211\u4EEC\u4E00\u6837\u8D8A\u8FC7\u7BF1\u57A3\u3002"),Wt(-3,68,"glass","\u6E05\u660E\u5C71\u671B\u8FDC\u955C","\u624B\u867D\u98A4\u6296\uFF0C\u6211\u8FD8\u662F\u4ECE\u955C\u4E2D\u770B\u89C1\u4E86\u5929\u57CE\u7684\u95E8\u3002\u7267\u4EBA\u7ED9\u6211\u4E00\u5F20\u8DEF\u5F15\uFF0C\u8981\u6211\u5F53\u5FC3\u8C04\u5A9A\u8005\u3002","map")),oi("\u8FF7\u9B42\u5730","\u66AE\u8272",Wt(4,15,"angel","\u8C04\u5A9A\u8005","\u767D\u8863\u4EBA\u5E26\u6211\u4EEC\u515C\u4E86\u4E00\u5708\u3002\u4E00\u5F20\u7F51\u731B\u7136\u6536\u7D27\uFF0C\u767D\u888D\u843D\u4E0B\uFF0C\u8C0E\u8A00\u663E\u9732\u3002","net"),Wt(-2,29,"angel","\u5149\u660E\u4F7F\u8005","\u4ED6\u5272\u7834\u7F51\uFF0C\u8D23\u95EE\u6211\u4EEC\u4E3A\u4F55\u4E0D\u8BFB\u8DEF\u5F15\u3002\u8C04\u5A9A\u7684\u4F59\u97F3\u4ECD\u6325\u4E4B\u4E0D\u53BB\u3002","cut"),Wt(3,45,"shade","\u7F51\u4E2D\u6B8B\u5F71","\u8BC6\u7834\u4F2A\u88C5\uFF0C\u65A9\u65AD\u8C04\u5A9A\u7559\u4E0B\u7684\u9634\u5F71\u3002","duel"),Wt(-4,64,"rich","\u65E0\u795E\u8BBA\u8005","\u4ED6\u5632\u7B11\u6211\u4EEC\u5BFB\u627E\u4E00\u5EA7\u4E0D\u5B58\u5728\u7684\u57CE\u3002\u4F46\u6211\u4EEC\u66FE\u5728\u5C71\u4E0A\u4EB2\u773C\u8FDC\u773A\u3002"),Wt(2,78,"hope","\u8FF7\u9B42\u5730","\u56F0\u610F\u6765\u4E86\u3002\u7267\u4EBA\u8B66\u544A\u8FC7\u6211\u4EEC\uFF0C\u5207\u52FF\u5728\u6B64\u7761\u4E0B\u3002\u8BA9\u6211\u4EEC\u4E00\u8DEF\u8C08\u8BBA\u6069\u5178\u3002","awake","\u95ED\u773C\u4F11\u606F"),Wt(0,98,"book","\u76FC\u671B\u7684\u56DE\u5FC6","\u76FC\u671B\u8BF4\uFF0C\u66FE\u7ECF\u6211\u52AA\u529B\u7528\u65E7\u65E5\u7684\u5584\u884C\u906E\u76D6\u4E8F\u6B20\u3002\u540E\u6765\u6211\u624D\u61C2\u5F97\uFF0C\u6551\u6069\u662F\u767D\u767D\u8D50\u4E0B\u7684\u3002","heal")),oi("\u6BD4\u62C9\u5730\u4E0E\u5929\u57CE","\u6668\u8F89",Wt(-3,14,"spring","\u738B\u7684\u8461\u8404\u56ED","\u4E25\u51AC\u5DF2\u8FC7\uFF0C\u767E\u9E1F\u6B4C\u5531\u3002\u6CB3\u7684\u5BF9\u5CB8\uFF0C\u6574\u5EA7\u57CE\u5728\u65E5\u5149\u91CC\u5982\u91D1\u5B50\u4E00\u822C\u3002","heal"),Wt(1,34,"angel","\u65E0\u6865\u4E4B\u6CB3","\u4F60\u4EEC\u5FC5\u987B\u4EB2\u81EA\u6E21\u6CB3\u3002\u6CB3\u6C34\u7684\u6DF1\u6D45\uFF0C\u6B63\u5982\u4F60\u4EEC\u6B64\u523B\u7684\u4FE1\u5FC3\u3002","river"),Wt(-2,52,"hope","\u6CB3\u5FC3\u7684\u624B","\u5F1F\u5144\uFF0C\u632F\u4F5C\uFF01\u6211\u811A\u4E0B\u78B0\u5230\u4E86\u6CB3\u5E95\uFF0C\u5730\u9762\u5F88\u575A\u5B9E\u3002","hand"),Wt(2,73,"angel","\u5F7C\u5CB8","\u91CD\u6C34\u9000\u53BB\u3002\u4E24\u4E2A\u5149\u660E\u4EBA\u6276\u7740\u6211\u4EEC\u4E0A\u5C71\uFF0C\u53F7\u7B52\u58F0\u4ECE\u57CE\u5899\u4E0A\u4F20\u6765\u3002","home"),Wt(0,98,"arch","\u5929\u57CE\u4E4B\u95E8","\u6211\u548C\u76FC\u671B\u4EA4\u51FA\u76D6\u5370\u7684\u4E66\u5377\u3002\u57CE\u95E8\u655E\u5F00\uFF0C\u949F\u58F0\u54CD\u5F7B\u91D1\u8272\u7684\u8857\u9053\u3002","end"))],kn={fiend:{hp:230,size:1.53,power:21,pace:2.6},shade:{hp:90,size:1.12,power:14,pace:3.2},wraith:{hp:145,size:1.31,power:17,pace:2.85}},Ca=["\u884C\u8DEF\u6756","\u5723\u7075\u4E4B\u5251","\u4E07\u822C\u7977\u544A"],$u=["\u4E66\u5377","\u6069\u5178\u4E4B\u6CB9","\u65B0\u8863","\u76D6\u5370\u4E66\u5377","\u4FE1\u5FB7\u4E4B\u76FE","\u5E94\u8BB8\u4E4B\u94A5","\u7267\u4EBA\u8DEF\u5F15"];var Ve=144,vs=128,Ia=54,qe=(n,t=n.d)=>Math.min(pe.length-1,Math.max(0,n.c+Math.floor((t+Ve-vs)/Ve))),Pi=(n,t)=>Ve*(t-n.c),ih=(n,t)=>({...t,d:t.d+Pi(n,t.c)}),Vn=n=>{let t=qe(n);return t===n.c?n:{...n,source:n,c:t,d:n.d-Pi(n,t),i:t<n.c?pe[t].steps.length:-1,footing:0,detour:!1}},Pa=n=>[-5-n.c*Ve,104+(pe.length-1-n.c)*Ve],Jn=(n,t)=>-31+7*Math.sin((t+Ve*n)*.064),$n=(n,t)=>30+9*Math.cos((t+Ve*n)*.059),l0={spring:"\u996E\u7528\u6CC9\u6C34",bench:"\u957F\u6905\u5C0F\u61A9",wood:"\u62FE\u53D6\u6728\u6599",herb:"\u91C7\u96C6\u836F\u8349",grain:"\u6536\u53D6\u9EA6\u7A57",oven:"\u9762\u5305\u7089",bell:"\u6572\u54CD\u94DC\u949F",chest:"\u65C5\u4EBA\u9057\u7269",camp:"\u8425\u706B",bridge:"\u4FEE\u590D\u6808\u6865",mill:"\u98CE\u8F66\u78E8\u574A",fruit:"\u6458\u53D6\u91CE\u679C"},Ku={spring:"\u25C9",bench:"\u263D",wood:"\u2161",herb:"\u2724",grain:"\u2667",oven:"\u2668",bell:"\u2662",chest:"\u2726",camp:"\u25B3",bridge:"\u224B",mill:"\u2723",fruit:"\u25CF"},ai=[];function zn(n,t,e,i){ai.push({c:n,kind:t,x:e,d:i,id:ai.length,name:l0[t]})}for(let n=0;n<pe.length;n++){let t=n%2?-1:1,e=[[6,31],[-12,35],[13,56],[-10,38],[5,58],[-3,71],[8,32],[-10,49],[5,67],[5,72],[14,49],[-11,24]][n];zn(n,"camp",...e),zn(n,"wood",...[[3.33,2.9],[8,28],[-9,12],[7,49],[-5,26],[4,19],[-8,25],[4,70],[-5,15],[-5,34],[-7,51],[6,23]][n]);let i=[36,64,12,42,76,26,53,98,61,25,82,34][n],r=[78,35,70,90,19,95,48,32,67,57,52,76][n],s=[2,3,6,7,9,11].includes(n);zn(n,"bell",s?Math.max(27,$n(n,i)):Math.min(-27,Jn(n,i)),i),zn(n,"chest",s?Math.min(-28,Jn(n,r)):Math.max(n===0?25:28,$n(n,r)),r),n!==0&&zn(n,n%2?"herb":"grain",t>0?$n(n,31):Jn(n,82),t>0?31:82),n%3===0&&zn(n,"mill",Jn(n,67),67),[1,3,6,9,11].includes(n)&&zn(n,"oven",$n(n,100),100)}zn(0,"fruit",-3.17,8.12);zn(0,"grain",-13,33);zn(0,"herb",15,28);zn(0,"bridge",12,39);zn(0,"wood",-8,26);zn(0,"oven",-3.97,1);for(let[n,t]of pe.entries())for(let e of t.steps)(e.kind==="spring"||e.kind==="bench")&&zn(n,e.kind,e.x,e.d);var rh=ai.find(n=>n.kind==="bridge"),yi=pe.map((n,t)=>ai.filter(e=>e.c===t)),h0=["wood","herb","grain","flour"];function sh(){return{wood:0,herb:0,grain:0,flour:0,used:[],pin:null,quiet:!1}}function ju(n,t,e){return{c:n,x:Math.min(52,Math.max(-52,t*108-54)),d:Math.min(n===11?104:126,Math.max(n===0?-5:-14,128-144*e))}}function u0(n){return n==null||Number.isInteger(n.c)&&pe[n.c]&&Number.isFinite(n.x)&&Math.abs(n.x)<=52&&Number.isFinite(n.d)&&n.d>=(n.c===0?-5:-14)&&n.d<=(n.c===11?104:126)}function Qu(n){return!!n&&u0(n.point)&&h0.every(t=>Number.isInteger(n[t])&&n[t]>=0&&n[t]<=100)&&Array.isArray(n.used)&&new Set(n.used).size===n.used.length&&n.used.every(t=>Number.isInteger(t)&&ai[t])&&(n.pin===null||Number.isInteger(n.pin)&&!!ai[n.pin])&&typeof n.quiet=="boolean"}var mn=(n,t)=>n.pack.used.includes(t.id),mo=n=>["wood","grain","herb","fruit","chest","bridge"].includes(n.kind),Ra=n=>100+5*(Math.floor(n.seals.length/2)+n.wins)+8*n.gifts[0],f0=ai.filter(n=>n.kind==="chest"),go=n=>f0.reduce((t,e)=>t+Number(mn(n,e)),0),tf=n=>ai.filter(t=>t.kind==="camp"&&mn(n,t)),ys=n=>{let t,e=2.83;for(let i of yi[qe(n)]){if(mo(i)&&mn(n,i))continue;let r=Math.hypot(n.x-i.x,n.d-i.d-Pi(n,i.c));if(i.id===n.pack.pin&&r<2.83)return i;r<e&&(t=i,e=r)}return t},Ms=n=>n.c===0&&mn(n,rh)&&Math.abs(n.x-12)<1.56&&n.d>=38&&n.d<=67;function Kn(n){if(n.pack.pin!==null)return ih(n,ai[n.pack.pin]);let t=n.pack.point;return t?ih(n,{c:t.c,x:t.x,d:t.d,name:"\u81EA\u5B9A\u8DEF\u6807"}):null}function ef(n,t,e="use"){if(!t||n.battle||n.dead||n.finished||ys(n)!==t)return;let i=n.pack,r=!mn(n,t),s;switch(t.kind){case"spring":n.hp=Math.min(n.hp+30,Ra(n)),n.sp=100,s="\u6CC9\u6C34\u6062\u590D\u751F\u547D";break;case"bench":n.weatherTime+=30,n.sp=100,s="\u65F6\u5149\u6D41\u901D";break;case"fruit":n.bread++,s="\u83B7\u5F97\u53E3\u7CAE";break;case"wood":i.wood+=2,s="\u6728\u6599 +2";break;case"grain":i.grain+=2,s="\u9EA6\u7A57 +2";break;case"herb":i.herb++,s="\u836F\u8349 +1";break;case"bridge":if(i.wood<2)return"\u9700\u8981\u4E24\u4EFD\u6728\u6599";i.wood-=2,s="\u6808\u6865\u5DF2\u4FEE\u597D\uFF0C\u53EF\u7ED5\u8FC7\u6CE5\u6CBC";break;case"mill":if(!i.grain)return"\u9700\u8981\u9EA6\u7A57";i.grain--,i.flour++,s="\u9762\u7C89 +1";break;case"oven":if(!i.flour)return"\u9700\u8981\u9762\u7C89";i.flour--,n.bread+=3,s="\u9762\u5305 +3";break;case"camp":if(r){if(!i.wood)return"\u9700\u8981\u4E00\u4EFD\u6728\u6599";i.wood--,s="\u5DF2\u70B9\u71C3\u8425\u706B"}else if(e==="brew"){if(!i.herb)return"\u9700\u8981\u836F\u8349";i.herb--,n.leaves++,s="\u751F\u547D\u6811\u53F6 +1"}else if(e==="rest")n.weatherTime=(Math.floor(n.weatherTime/180)+(n.weatherTime%180>=120?1:0))*180+120,n.hp=Ra(n),n.sp=100,s="\u4F11\u606F\u81F3\u9ECE\u660E";else if(e?.kind==="camp"&&mn(n,e)&&ai[e.id]===e)n.d=ih(n,e).d-1.89,n.x=e.x,n.yaw=n.pitch=n.slow=n.dash=0,s="\u62B5\u8FBE\u8425\u5730";else return;break;case"bell":{let a=yi[t.c].find(o=>o.kind==="chest");mn(n,a)||(i.pin=a.id,i.point=null),s=mn(n,a)?"\u949F\u58F0\u54CD\u5F7B\u5C71\u8C37":"\u56DE\u58F0\u6307\u5411\u9057\u7269";break}case"chest":if(!mn(n,yi[t.c].find(a=>a.kind==="bell")))return"\u5148\u6572\u54CD\u672C\u5730\u94DC\u949F";n.leaves++,n.bread++,s="\u5BFB\u56DE\u65C5\u4EBA\u9057\u7269 \xB7 \u5954\u8DD1\u6D88\u8017\u964D\u4F4E";break}return r&&i.used.push(t.id),i.pin===t.id&&(i.pin=null),s}var If=0,Gh=1,Pf=2;var na=1,Df=2,Bi=3,er=0,bn=1,cn=2,or=0,Gr=1,es=2,Wh=3,Xh=4,Lf=5,vr=100,Uf=101,Nf=102,Ff=103,Of=104,Bf=200,kf=201,zf=202,Vf=203,rc=204,sc=205,Hf=206,Gf=207,Wf=208,Xf=209,qf=210,Yf=211,Zf=212,Jf=213,$f=214,kc=0,zc=1,Vc=2,Wr=3,Hc=4,Gc=5,Wc=6,Xc=7,ia=0,Kf=1,jf=2,ar=0,Qf=1,td=2,ed=3,nd=4,id=5,rd=6,sd=7;var qh=300,ns=301,is=302,qc=303,Yc=304,ra=306,Ui=1e3,xr=1001,oc=1002,Hn=1003,od=1004;var sa=1005;var Nn=1006,Zc=1007;var di=1008;var ni=1009,Yh=1010,Zh=1011,js=1012,Jc=1013,wr=1014,ki=1015,Tr=1016,$c=1017,Kc=1018,Qs=1020,Jh=35902,$h=35899,Kh=1021,jh=1022,pi=1023,zs=1026,to=1027,Qh=1028,jc=1029,tu=1030,Qc=1031;var tl=1033,oa=33776,aa=33777,ca=33778,la=33779,el=35840,nl=35841,il=35842,rl=35843,sl=36196,ol=37492,al=37496,cl=37808,ll=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,_l=37818,vl=37819,yl=37820,Ml=37821,bl=36492,Sl=36494,wl=36495,Tl=36283,El=36284,Al=36285,Cl=36286;var Co=2300,ac=2301,nc=2302,Fh=2400,Oh=2401,Bh=2402;var ad=3200,cd=3201;var ha=0,ld=1,cr="",An="srgb",Xr="srgb-linear",Ro="linear",ze="srgb";var Hr=7680;var kh=519,hd=512,ud=513,fd=514,eu=515,dd=516,pd=517,md=518,gd=519,cc=35044;var nu="300 es",wi=2e3,Io=2001;var nr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oh=Math.PI/180,lc=180/Math.PI;function _r(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function me(n,t,e){return Math.max(t,Math.min(e,n))}function d0(n,t){return(n%t+t)%t}function ah(n,t,e){return(1-e)*n+e*t}function Li(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function He(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var vt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ir=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let c=i[r+0],l=i[r+1],h=i[r+2],f=i[r+3],d=s[a+0],u=s[a+1],g=s[a+2],x=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==g){let m=1-o,p=c*d+l*u+h*g+f*x,_=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let A=Math.sqrt(b),E=Math.atan2(A,p*_);m=Math.sin(m*E)/A,o=Math.sin(o*E)/A}let y=o*_;if(c=c*m+d*y,l=l*m+u*y,h=h*m+g*y,f=f*m+x*y,m===1-o){let A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],f=s[a],d=s[a+1],u=s[a+2],g=s[a+3];return t[e]=o*g+h*f+c*u-l*d,t[e+1]=c*g+h*d+l*f-o*u,t[e+2]=l*g+h*u+o*d-c*f,t[e+3]=h*g-o*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),f=o(s/2),d=c(i/2),u=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f+d*u*g;break;case"YZX":this._x=d*h*f+l*u*g,this._y=l*u*f+d*h*g,this._z=l*h*g-d*u*f,this._w=l*h*f-d*u*g;break;case"XZY":this._x=d*h*f-l*u*g,this._y=l*u*f-d*h*g,this._z=l*h*g+d*u*f,this._w=l*h*f+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(s-l)*u,this._z=(a-r)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(r+a)/u,this._z=(s+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(s-l)/u,this._x=(r+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-r)/u,this._x=(s+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-r*o,this._w=a*h-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*t._w+i*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*i+e*this._x,this._y=u*r+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*i),h=2*(o*e-s*r),f=2*(s*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-s*f,this.z=r+c*f+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new I,nf=new ir,ae=class n{constructor(t,e,i,r,s,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,l)}set(t,e,i,r,s,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],x=r[0],m=r[3],p=r[6],_=r[1],b=r[4],y=r[7],A=r[2],E=r[5],R=r[8];return s[0]=a*x+o*_+c*A,s[3]=a*m+o*b+c*E,s[6]=a*p+o*y+c*R,s[1]=l*x+h*_+f*A,s[4]=l*m+h*b+f*E,s[7]=l*p+h*y+f*R,s[2]=d*x+u*_+g*A,s[5]=d*m+u*b+g*E,s[8]=d*p+u*y+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*s*h+i*o*c+r*s*l-r*a*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,d=o*c-h*s,u=l*s-a*c,g=e*f+i*d+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(r*l-h*i)*x,t[2]=(o*i-r*a)*x,t[3]=d*x,t[4]=(h*e-r*c)*x,t[5]=(r*s-o*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(lh.makeScale(t,e)),this}rotate(t){return this.premultiply(lh.makeRotation(-t)),this}translate(t,e){return this.premultiply(lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lh=new ae;function iu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Vs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xd(){let n=Vs("canvas");return n.style.display="block",n}var rf={};function Hs(n){n in rf||(rf[n]=!0,console.warn(n))}function _d(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var sf=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p0(){let n={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ze&&(r.r=tr(r.r),r.g=tr(r.g),r.b=tr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ze&&(r.r=ks(r.r),r.g=ks(r.g),r.b=ks(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===cr?Ro:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Hs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Hs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Xr]:{primaries:t,whitePoint:i,transfer:Ro,toXYZ:sf,fromXYZ:of,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:i,transfer:ze,toXYZ:sf,fromXYZ:of,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}var Ee=p0();function tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ks(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bs,hc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{bs===void 0&&(bs=Vs("canvas")),bs.width=t.width,bs.height=t.height;let r=bs.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=tr(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(tr(e[i]/255)*255):e[i]=tr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},m0=0,Gs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(hh(r[a].image)):s.push(hh(r[a]))}else s=hh(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function hh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var g0=0,uh=new I,Cn=class n extends nr{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=xr,r=xr,s=Nn,a=di,o=pi,c=ni,l=n.DEFAULT_ANISOTROPY,h=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=_r(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case xr:t.x=t.x<0?0:1;break;case oc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case xr:t.y=t.y<0?0:1;break;case oc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=qh;Cn.DEFAULT_ANISOTROPY=1;var ke=class n{constructor(t=0,e=0,i=0,r=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,y=(u+1)/2,A=(p+1)/2,E=(h+d)/4,R=(f+x)/4,D=(g+m)/4;return b>y&&b>A?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=E/i,s=R/i):y>A?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=D/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=R/s,r=D/s),this.set(i,r,s,e),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uc=class extends nr{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);let r={width:t,height:e,depth:i.depth},s=new Cn(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends uc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},qr=class extends Cn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fc=class extends Cn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=xr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yr=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mi):Mi.fromBufferAttribute(s,a),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Da.copy(i.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xo),La.subVectors(this.max,xo),Ss.subVectors(t.a,xo),ws.subVectors(t.b,xo),Ts.subVectors(t.c,xo),ur.subVectors(ws,Ss),fr.subVectors(Ts,ws),Br.subVectors(Ss,Ts);let e=[0,-ur.z,ur.y,0,-fr.z,fr.y,0,-Br.z,Br.y,ur.z,0,-ur.x,fr.z,0,-fr.x,Br.z,0,-Br.x,-ur.y,ur.x,0,-fr.y,fr.x,0,-Br.y,Br.x,0];return!fh(e,Ss,ws,Ts,La)||(e=[1,0,0,0,1,0,0,0,1],!fh(e,Ss,ws,Ts,La))?!1:(Ua.crossVectors(ur,fr),e=[Ua.x,Ua.y,Ua.z],fh(e,Ss,ws,Ts,La))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new I,new I,new I,new I,new I,new I,new I,new I],Mi=new I,Da=new yr,Ss=new I,ws=new I,Ts=new I,ur=new I,fr=new I,Br=new I,xo=new I,La=new I,Ua=new I,kr=new I;function fh(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){kr.fromArray(n,s);let o=r.x*Math.abs(kr.x)+r.y*Math.abs(kr.y)+r.z*Math.abs(kr.z),c=t.dot(kr),l=e.dot(kr),h=i.dot(kr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var x0=new yr,_o=new I,dh=new I,Yr=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):x0.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);let e=_o.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(_o,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(dh)),this.expandByPoint(_o.copy(t.center).sub(dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Zi=new I,ph=new I,Na=new I,dr=new I,mh=new I,Fa=new I,gh=new I,Po=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){ph.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),dr.copy(this.origin).sub(ph);let s=t.distanceTo(e)*.5,a=-this.direction.dot(Na),o=dr.dot(this.direction),c=-dr.dot(Na),l=dr.lengthSq(),h=Math.abs(1-a*a),f,d,u,g;if(h>0)if(f=a*c-o,d=a*o-c,g=s*h,f>=0)if(d>=-g)if(d<=g){let x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=s,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-s,-c),s),u=d*(d+2*c)+l):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-c),s),u=-f*f+d*(d+2*c)+l);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ph).addScaledVector(Na,d),u}intersectSphere(t,e){Zi.subVectors(t.center,this.origin);let i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,r=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,r=(t.min.x-d.x)*l),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,r,s){mh.subVectors(e,t),Fa.subVectors(i,t),gh.crossVectors(mh,Fa);let a=this.direction.dot(gh),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;dr.subVectors(this.origin,t);let c=o*this.direction.dot(Fa.crossVectors(dr,Fa));if(c<0)return null;let l=o*this.direction.dot(mh.cross(dr));if(l<0||c+l>a)return null;let h=-o*dr.dot(gh);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class n{constructor(t,e,i,r,s,a,o,c,l,h,f,d,u,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,l,h,f,d,u,g,x,m)}set(t,e,i,r,s,a,o,c,l,h,f,d,u,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,r=1/Es.setFromMatrixColumn(t,0).length(),s=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let d=a*h,u=a*f,g=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+g*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=g+u*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d+x*o,e[4]=g*o-u,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,g=l*h,x=l*f;e[0]=d-x*o,e[4]=-a*f,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,u=a*f,g=o*h,x=o*f;e[0]=c*h,e[4]=g*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,u=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-d*f,e[8]=g*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*f+g,e[10]=d-x*f}else if(t.order==="XZY"){let d=a*c,u=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=a*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_0,t,v0)}lookAt(t,e,i){let r=this.elements;return jn.subVectors(t,e),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),pr.crossVectors(i,jn),pr.lengthSq()===0&&(Math.abs(i.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),pr.crossVectors(i,jn)),pr.normalize(),Oa.crossVectors(jn,pr),r[0]=pr.x,r[4]=Oa.x,r[8]=jn.x,r[1]=pr.y,r[5]=Oa.y,r[9]=jn.y,r[2]=pr.z,r[6]=Oa.z,r[10]=jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],b=i[7],y=i[11],A=i[15],E=r[0],R=r[4],D=r[8],w=r[12],v=r[1],P=r[5],N=r[9],B=r[13],H=r[2],q=r[6],X=r[10],W=r[14],G=r[3],lt=r[7],pt=r[11],St=r[15];return s[0]=a*E+o*v+c*H+l*G,s[4]=a*R+o*P+c*q+l*lt,s[8]=a*D+o*N+c*X+l*pt,s[12]=a*w+o*B+c*W+l*St,s[1]=h*E+f*v+d*H+u*G,s[5]=h*R+f*P+d*q+u*lt,s[9]=h*D+f*N+d*X+u*pt,s[13]=h*w+f*B+d*W+u*St,s[2]=g*E+x*v+m*H+p*G,s[6]=g*R+x*P+m*q+p*lt,s[10]=g*D+x*N+m*X+p*pt,s[14]=g*w+x*B+m*W+p*St,s[3]=_*E+b*v+y*H+A*G,s[7]=_*R+b*P+y*q+A*lt,s[11]=_*D+b*N+y*X+A*pt,s[15]=_*w+b*B+y*W+A*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*c*f-r*l*f-s*o*d+i*l*d+r*o*u-i*c*u)+x*(+e*c*u-e*l*d+s*a*d-r*a*u+r*l*h-s*c*h)+m*(+e*l*f-e*o*u-s*a*f+i*a*u+s*o*h-i*l*h)+p*(-r*o*h-e*c*f+e*o*d+r*a*f-i*a*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],x=t[13],m=t[14],p=t[15],_=f*m*l-x*d*l+x*c*u-o*m*u-f*c*p+o*d*p,b=g*d*l-h*m*l-g*c*u+a*m*u+h*c*p-a*d*p,y=h*x*l-g*f*l+g*o*u-a*x*u-h*o*p+a*f*p,A=g*f*c-h*x*c-g*o*d+a*x*d+h*o*m-a*f*m,E=e*_+i*b+r*y+s*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=_*R,t[1]=(x*d*s-f*m*s-x*r*u+i*m*u+f*r*p-i*d*p)*R,t[2]=(o*m*s-x*c*s+x*r*l-i*m*l-o*r*p+i*c*p)*R,t[3]=(f*c*s-o*d*s-f*r*l+i*d*l+o*r*u-i*c*u)*R,t[4]=b*R,t[5]=(h*m*s-g*d*s+g*r*u-e*m*u-h*r*p+e*d*p)*R,t[6]=(g*c*s-a*m*s-g*r*l+e*m*l+a*r*p-e*c*p)*R,t[7]=(a*d*s-h*c*s+h*r*l-e*d*l-a*r*u+e*c*u)*R,t[8]=y*R,t[9]=(g*f*s-h*x*s-g*i*u+e*x*u+h*i*p-e*f*p)*R,t[10]=(a*x*s-g*o*s+g*i*l-e*x*l-a*i*p+e*o*p)*R,t[11]=(h*o*s-a*f*s-h*i*l+e*f*l+a*i*u-e*o*u)*R,t[12]=A*R,t[13]=(h*x*r-g*f*r+g*i*d-e*x*d-h*i*m+e*f*m)*R,t[14]=(g*o*r-a*x*r-g*i*c+e*x*c+a*i*m-e*o*m)*R,t[15]=(a*f*r-h*o*r+h*i*c-e*f*c-a*i*d+e*o*d)*R,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,f=o+o,d=s*l,u=s*h,g=s*f,x=a*h,m=a*f,p=o*f,_=c*l,b=c*h,y=c*f,A=i.x,E=i.y,R=i.z;return r[0]=(1-(x+p))*A,r[1]=(u+y)*A,r[2]=(g-b)*A,r[3]=0,r[4]=(u-y)*E,r[5]=(1-(d+p))*E,r[6]=(m+_)*E,r[7]=0,r[8]=(g+b)*R,r[9]=(m-_)*R,r[10]=(1-(d+x))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements,s=Es.set(r[0],r[1],r[2]).length(),a=Es.set(r[4],r[5],r[6]).length(),o=Es.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],bi.copy(this);let l=1/s,h=1/a,f=1/o;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=h,bi.elements[5]*=h,bi.elements[6]*=h,bi.elements[8]*=f,bi.elements[9]*=f,bi.elements[10]*=f,e.setFromRotationMatrix(bi),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,r,s,a,o=wi,c=!1){let l=this.elements,h=2*s/(e-t),f=2*s/(i-r),d=(e+t)/(e-t),u=(i+r)/(i-r),g,x;if(c)g=s/(a-s),x=a*s/(a-s);else if(o===wi)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Io)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=wi,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-r),d=-(e+t)/(e-t),u=-(i+r)/(i-r),g,x;if(c)g=1/(a-s),x=a/(a-s);else if(o===wi)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Io)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Es=new I,bi=new Ge,_0=new I(0,0,0),v0=new I(1,1,1),pr=new I,Oa=new I,jn=new I,af=new Ge,cf=new ir,ti=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],f=r[2],d=r[6],u=r[10];switch(e){case"XYZ":this._y=Math.asin(me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-me(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return af.makeRotationFromQuaternion(t),this.setFromRotationMatrix(af,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cf.setFromEuler(this),this.setFromQuaternion(cf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Do=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y0=0,lf=new I,As=new ir,Ji=new Ge,Ba=new I,vo=new I,M0=new I,b0=new ir,hf=new I(1,0,0),uf=new I(0,1,0),ff=new I(0,0,1),df={type:"added"},S0={type:"removed"},Cs={type:"childadded",child:null},xh={type:"childremoved",child:null},_n=class n extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new ti,i=new ir,r=new I(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ge},normalMatrix:{value:new ae}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(hf,t)}rotateY(t){return this.rotateOnAxis(uf,t)}rotateZ(t){return this.rotateOnAxis(ff,t)}translateOnAxis(t,e){return lf.copy(t).applyQuaternion(this.quaternion),this.position.add(lf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hf,t)}translateY(t){return this.translateOnAxis(uf,t)}translateZ(t){return this.translateOnAxis(ff,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ba.copy(t):Ba.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(vo,Ba,this.up):Ji.lookAt(Ba,vo,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),As.setFromRotationMatrix(Ji),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(df),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S0),xh.child=t,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(df),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,b0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};_n.DEFAULT_UP=new I(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new I,$i=new I,_h=new I,Ki=new I,Rs=new I,Is=new I,pf=new I,vh=new I,yh=new I,Mh=new I,bh=new ke,Sh=new ke,wh=new ke,ji=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Si.subVectors(t,e),r.cross(Si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Si.subVectors(r,e),$i.subVectors(i,e),_h.subVectors(t,e);let a=Si.dot(Si),o=Si.dot($i),c=Si.dot(_h),l=$i.dot($i),h=$i.dot(_h),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;let d=1/f,u=(l*c-o*h)*d,g=(a*h-o*c)*d;return s.set(1-u-g,g,u)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(t,e,i,r,s,a,o,c){return this.getBarycoord(t,e,i,r,Ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ki.x),c.addScaledVector(a,Ki.y),c.addScaledVector(o,Ki.z),c)}static getInterpolatedAttribute(t,e,i,r,s,a){return bh.setScalar(0),Sh.setScalar(0),wh.setScalar(0),bh.fromBufferAttribute(t,e),Sh.fromBufferAttribute(t,i),wh.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(bh,s.x),a.addScaledVector(Sh,s.y),a.addScaledVector(wh,s.z),a}static isFrontFacing(t,e,i,r){return Si.subVectors(i,e),$i.subVectors(t,e),Si.cross($i).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),Si.cross($i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,a,o;Rs.subVectors(r,i),Is.subVectors(s,i),vh.subVectors(t,i);let c=Rs.dot(vh),l=Is.dot(vh);if(c<=0&&l<=0)return e.copy(i);yh.subVectors(t,r);let h=Rs.dot(yh),f=Is.dot(yh);if(h>=0&&f<=h)return e.copy(r);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(Rs,a);Mh.subVectors(t,s);let u=Rs.dot(Mh),g=Is.dot(Mh);if(g>=0&&u<=g)return e.copy(s);let x=u*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(i).addScaledVector(Is,o);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return pf.subVectors(s,r),o=(f-h)/(f-h+(u-g)),e.copy(r).addScaledVector(pf,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(i).addScaledVector(Rs,a).addScaledVector(Is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},ka={h:0,s:0,l:0};function Th(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Ee.workingColorSpace){if(t=d0(t,1),e=me(e,0,1),i=me(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Th(a,s,t+1/3),this.g=Th(a,s,t),this.b=Th(a,s,t-1/3)}return Ee.colorSpaceToWorking(this,r),this}setStyle(t,e=An){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let i=vd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return Ee.workingToColorSpace(En.copy(this),t),Math.round(me(En.r*255,0,255))*65536+Math.round(me(En.g*255,0,255))*256+Math.round(me(En.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(En.copy(this),e);let i=En.r,r=En.g,s=En.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=An){Ee.workingToColorSpace(En.copy(this),t);let e=En.r,i=En.g,r=En.b;return t!==An?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(mr),this.setHSL(mr.h+t,mr.s+e,mr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(mr),t.getHSL(ka);let i=ah(mr.h,ka.h,e),r=ah(mr.s,ka.s,e),s=ah(mr.l,ka.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new Qt;Qt.NAMES=vd;var w0=0,hi=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=Gr,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=sc,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gr&&(i.blending=this.blending),this.side!==er&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rc&&(i.blendSrc=this.blendSrc),this.blendDst!==sc&&(i.blendDst=this.blendDst),this.blendEquation!==vr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ni=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ln=new I,za=new vt,T0=0,xn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=cc,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)za.fromBufferAttribute(this,e),za.applyMatrix3(t),this.setXY(e,za.x,za.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=He(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),i=He(i,this.array),r=He(r,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cc&&(t.usage=this.usage),t}};var Lo=class extends xn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Uo=class extends xn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends xn{constructor(t,e,i){super(new Float32Array(t),e,i)}},E0=0,ci=new Ge,Eh=new _n,Ps=new I,Qn=new yr,yo=new yr,gn=new I,Ye=class n extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?Uo:Lo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ae().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,i){return ci.makeTranslation(t,e,i),this.applyMatrix4(ci),this}scale(t,e,i){return ci.makeScale(t,e,i),this.applyMatrix4(ci),this}lookAt(t){return Eh.lookAt(t),Eh.updateMatrix(),this.applyMatrix4(Eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];yo.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(Qn.min,yo.min),Qn.expandByPoint(gn),gn.addVectors(Qn.max,yo.max),Qn.expandByPoint(gn)):(Qn.expandByPoint(yo.min),Qn.expandByPoint(yo.max))}Qn.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)gn.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(gn));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)gn.fromBufferAttribute(o,l),c&&(Ps.fromBufferAttribute(t,l),gn.add(Ps)),r=Math.max(r,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<i.count;D++)o[D]=new I,c[D]=new I;let l=new I,h=new I,f=new I,d=new vt,u=new vt,g=new vt,x=new I,m=new I;function p(D,w,v){l.fromBufferAttribute(i,D),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,v),d.fromBufferAttribute(s,D),u.fromBufferAttribute(s,w),g.fromBufferAttribute(s,v),h.sub(l),f.sub(l),u.sub(d),g.sub(d);let P=1/(u.x*g.y-g.x*u.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(P),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(P),o[D].add(x),o[w].add(x),o[v].add(x),c[D].add(m),c[w].add(m),c[v].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,w=_.length;D<w;++D){let v=_[D],P=v.start,N=v.count;for(let B=P,H=P+N;B<H;B+=3)p(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let b=new I,y=new I,A=new I,E=new I;function R(D){A.fromBufferAttribute(r,D),E.copy(A);let w=o[D];b.copy(w),b.sub(A.multiplyScalar(A.dot(w))).normalize(),y.crossVectors(E,w);let P=y.dot(c[D])<0?-1:1;a.setXYZW(D,b.x,b.y,b.z,P)}for(let D=0,w=_.length;D<w;++D){let v=_[D],P=v.start,N=v.count;for(let B=P,H=P+N;B<H;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let r=new I,s=new I,a=new I,o=new I,c=new I,l=new I,h=new I,f=new I;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)r.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),u=0,g=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?u=c[x]*o.data.stride+o.offset:u=c[x]*h;for(let p=0;p<h;p++)d[g++]=l[u++]}return new xn(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=t(c,i);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],f=s[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mf=new Ge,zr=new Po,Va=new Yr,gf=new I,Ha=new I,Ga=new I,Wa=new I,Ah=new I,Xa=new I,xf=new I,qa=new I,ye=class extends _n{constructor(t=new Ye,e=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(s&&o){Xa.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],f=s[c];h!==0&&(Ah.fromBufferAttribute(f,t),a?Xa.addScaledVector(Ah,h):Xa.addScaledVector(Ah.sub(e),h))}e.add(Xa)}return e}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(s),zr.copy(t.ray).recast(t.near),!(Va.containsPoint(zr.origin)===!1&&(zr.intersectSphere(Va,gf)===null||zr.origin.distanceToSquared(gf)>(t.far-t.near)**2))&&(mf.copy(s).invert(),zr.copy(t.ray).applyMatrix4(mf),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,zr)))}_computeIntersections(t,e,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,u.start),b=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,A=b;y<A;y+=3){let E=o.getX(y),R=o.getX(y+1),D=o.getX(y+2);r=Ya(this,p,t,i,l,h,f,E,R,D),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let _=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);r=Ya(this,a,t,i,l,h,f,_,b,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],_=Math.max(m.start,u.start),b=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let y=_,A=b;y<A;y+=3){let E=y,R=y+1,D=y+2;r=Ya(this,p,t,i,l,h,f,E,R,D),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{let g=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let _=m,b=m+1,y=m+2;r=Ya(this,a,t,i,l,h,f,_,b,y),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}};function A0(n,t,e,i,r,s,a,o){let c;if(t.side===bn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,t.side===er,o),c===null)return null;qa.copy(o),qa.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(qa);return l<e.near||l>e.far?null:{distance:l,point:qa.clone(),object:n}}function Ya(n,t,e,i,r,s,a,o,c,l){n.getVertexPosition(o,Ha),n.getVertexPosition(c,Ga),n.getVertexPosition(l,Wa);let h=A0(n,t,e,i,Ha,Ga,Wa,xf);if(h){let f=new I;ji.getBarycoord(xf,Ha,Ga,Wa,f),r&&(h.uv=ji.getInterpolatedAttribute(r,o,c,l,f,new vt)),s&&(h.uv1=ji.getInterpolatedAttribute(s,o,c,l,f,new vt)),a&&(h.normal=ji.getInterpolatedAttribute(a,o,c,l,f,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new I,materialIndex:0};ji.getNormal(Ha,Ga,Wa,d.normal),h.face=d,h.barycoord=f}return h}var Mr=class n extends Ye{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,i,e,t,a,s,0),g("z","y","x",1,-1,i,e,-t,a,s,1),g("x","z","y",1,1,t,i,e,r,a,2),g("x","z","y",1,-1,t,i,-e,r,a,3),g("x","y","z",1,-1,t,e,i,r,s,4),g("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ie(l,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(f,2));function g(x,m,p,_,b,y,A,E,R,D,w){let v=y/R,P=A/D,N=y/2,B=A/2,H=E/2,q=R+1,X=D+1,W=0,G=0,lt=new I;for(let pt=0;pt<X;pt++){let St=pt*P-B;for(let ee=0;ee<q;ee++){let Mt=ee*v-N;lt[x]=Mt*_,lt[m]=St*b,lt[p]=H,l.push(lt.x,lt.y,lt.z),lt[x]=0,lt[m]=0,lt[p]=E>0?1:-1,h.push(lt.x,lt.y,lt.z),f.push(ee/R),f.push(1-pt/D),W+=1}}for(let pt=0;pt<D;pt++)for(let St=0;St<R;St++){let ee=d+St+q*pt,Mt=d+St+q*(pt+1),Ce=d+(St+1)+q*(pt+1),jt=d+(St+1)+q*pt;c.push(ee,Mt,jt),c.push(Mt,Ce,jt),G+=6}o.addGroup(u,G,w),u+=G,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=rs(n[e]);for(let r in i)t[r]=i[r]}return t}function C0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ru(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var yd={clone:rs,merge:Rn},R0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R0,this.fragmentShader=I0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=C0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},No=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gr=new I,_f=new vt,vf=new vt,Mn=class extends No{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lc*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gr.x,gr.y).multiplyScalar(-t/gr.z),gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gr.x,gr.y).multiplyScalar(-t/gr.z)}getViewSize(t,e){return this.getViewBounds(t,_f,vf),e.subVectors(vf,_f)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(oh*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ds=-90,Ls=1,dc=class extends _n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mn(Ds,Ls,t,e);r.layers=this.layers,this.add(r);let s=new Mn(Ds,Ls,t,e);s.layers=this.layers,this.add(s);let a=new Mn(Ds,Ls,t,e);a.layers=this.layers,this.add(a);let o=new Mn(Ds,Ls,t,e);o.layers=this.layers,this.add(o);let c=new Mn(Ds,Ls,t,e);c.layers=this.layers,this.add(c);let l=new Mn(Ds,Ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,c]=e;for(let l of e)this.remove(l);if(t===wi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Io)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,a),t.setRenderTarget(i,2,r),t.render(e,o),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Fo=class extends Cn{constructor(t=[],e=ns,i,r,s,a,o,c,l,h){super(t,e,i,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pc=class extends li{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Fo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mr(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:or});s.uniforms.tEquirect.value=e;let a=new ye(r,s),o=e.minFilter;return e.minFilter===di&&(e.minFilter=Nn),new dc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}},Qi=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},P0={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&d>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(P0)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Oo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Zr=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},mc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=cc,this.updateRanges=[],this.version=0,this.uuid=_r()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_r()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_r()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Un=new I,Bo=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Li(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),i=He(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),i=He(i,this.array),r=He(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=He(e,this.array),i=He(i,this.array),r=He(r,this.array),s=He(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new xn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xs=class extends hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Us,Mo=new I,Ns=new I,Fs=new I,Os=new vt,bo=new vt,Md=new Ge,Za=new I,So=new I,Ja=new I,yf=new vt,Ch=new vt,Mf=new vt,ko=class extends _n{constructor(t=new Xs){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new Ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new mc(e,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new Bo(i,3,0,!1)),Us.setAttribute("uv",new Bo(i,2,3,!1))}this.geometry=Us,this.material=t,this.center=new vt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),Md.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Fs.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;$a(Za.set(-.5,-.5,0),Fs,a,Ns,r,s),$a(So.set(.5,-.5,0),Fs,a,Ns,r,s),$a(Ja.set(.5,.5,0),Fs,a,Ns,r,s),yf.set(0,0),Ch.set(1,0),Mf.set(1,1);let o=t.ray.intersectTriangle(Za,So,Ja,!1,Mo);if(o===null&&($a(So.set(-.5,.5,0),Fs,a,Ns,r,s),Ch.set(0,1),o=t.ray.intersectTriangle(Za,Ja,So,!1,Mo),o===null))return;let c=t.ray.origin.distanceTo(Mo);c<t.near||c>t.far||e.push({distance:c,point:Mo.clone(),uv:ji.getInterpolation(Mo,Za,So,Ja,yf,Ch,Mf,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function $a(n,t,e,i,r,s){Os.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(bo.x=s*Os.x-r*Os.y,bo.y=r*Os.x+s*Os.y):bo.copy(Os),n.copy(t),n.x+=bo.x,n.y+=bo.y,n.applyMatrix4(Md)}var zo=class extends Cn{constructor(t=null,e=1,i=1,r,s,a,o,c,l=Hn,h=Hn,f,d){super(null,a,o,c,l,h,r,s,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rh=new I,D0=new I,L0=new ae,Di=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Rh.subVectors(i,e).cross(D0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Rh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||L0.getNormalMatrix(t),r=this.coplanarPoint(Rh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vr=new Yr,U0=new vt(.5,.5),Ka=new I,qs=class{constructor(t=new Di,e=new Di,i=new Di,r=new Di,s=new Di,a=new Di){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=wi,i=!1){let r=this.planes,s=t.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],f=s[5],d=s[6],u=s[7],g=s[8],x=s[9],m=s[10],p=s[11],_=s[12],b=s[13],y=s[14],A=s[15];if(r[0].setComponents(l-a,u-h,p-g,A-_).normalize(),r[1].setComponents(l+a,u+h,p+g,A+_).normalize(),r[2].setComponents(l+o,u+f,p+x,A+b).normalize(),r[3].setComponents(l-o,u-f,p-x,A-b).normalize(),i)r[4].setComponents(c,d,m,y).normalize(),r[5].setComponents(l-c,u-d,p-m,A-y).normalize();else if(r[4].setComponents(l-c,u-d,p-m,A-y).normalize(),e===wi)r[5].setComponents(l+c,u+d,p+m,A+y).normalize();else if(e===Io)r[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(t){Vr.center.set(0,0,0);let e=U0.distanceTo(t.center);return Vr.radius=.7071067811865476+e,Vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Ka.x=r.normal.x>0?t.max.x:t.min.x,Ka.y=r.normal.y>0?t.max.y:t.min.y,Ka.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ys=class extends hi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},gc=new I,xc=new I,bf=new Ge,wo=new Po,ja=new Yr,Ih=new I,Sf=new I,_c=class extends _n{constructor(t=new Ye,e=new Ys){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let r=1,s=e.count;r<s;r++)gc.fromBufferAttribute(e,r-1),xc.fromBufferAttribute(e,r),i[r]=i[r-1],i[r]+=gc.distanceTo(xc);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(r),ja.radius+=s,t.ray.intersectsSphere(ja)===!1)return;bf.copy(r).invert(),wo.copy(t.ray).applyMatrix4(bf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=l){let p=h.getX(x),_=h.getX(x+1),b=Qa(this,t,wo,c,p,_,x);b&&e.push(b)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(u),p=Qa(this,t,wo,c,x,m,g-1);p&&e.push(p)}}else{let u=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=l){let p=Qa(this,t,wo,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=Qa(this,t,wo,c,g-1,u,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Qa(n,t,e,i,r,s,a){let o=n.geometry.attributes.position;if(gc.fromBufferAttribute(o,r),xc.fromBufferAttribute(o,s),e.distanceSqToSegment(gc,xc,Ih,Sf)>i)return;Ih.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ih);if(!(l<t.near||l>t.far))return{distance:l,point:Sf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var wf=new I,Tf=new I,Vo=class extends _c{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let r=0,s=e.count;r<s;r+=2)wf.fromBufferAttribute(e,r),Tf.fromBufferAttribute(e,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+wf.distanceTo(Tf);t.setAttribute("lineDistance",new ie(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Jr=class extends Cn{constructor(t,e,i,r,s,a,o,c,l){super(t,e,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},$r=class extends Cn{constructor(t,e,i=wr,r,s,a,o=Hn,c=Hn,l,h=zs,f=1){if(h!==zs&&h!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,r,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ho=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var rr=class n extends Ye{constructor(t=1,e=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],u=[],g=0,x=[],m=i/2,p=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(u,2));function _(){let y=new I,A=new I,E=0,R=(e-t)/i;for(let D=0;D<=s;D++){let w=[],v=D/s,P=v*(e-t)+t;for(let N=0;N<=r;N++){let B=N/r,H=B*c+o,q=Math.sin(H),X=Math.cos(H);A.x=P*q,A.y=-v*i+m,A.z=P*X,f.push(A.x,A.y,A.z),y.set(q,R,X).normalize(),d.push(y.x,y.y,y.z),u.push(B,1-v),w.push(g++)}x.push(w)}for(let D=0;D<r;D++)for(let w=0;w<s;w++){let v=x[w][D],P=x[w+1][D],N=x[w+1][D+1],B=x[w][D+1];(t>0||w!==0)&&(h.push(v,P,B),E+=3),(e>0||w!==s-1)&&(h.push(P,N,B),E+=3)}l.addGroup(p,E,0),p+=E}function b(y){let A=g,E=new vt,R=new I,D=0,w=y===!0?t:e,v=y===!0?1:-1;for(let N=1;N<=r;N++)f.push(0,m*v,0),d.push(0,v,0),u.push(.5,.5),g++;let P=g;for(let N=0;N<=r;N++){let H=N/r*c+o,q=Math.cos(H),X=Math.sin(H);R.x=w*X,R.y=m*v,R.z=w*q,f.push(R.x,R.y,R.z),d.push(0,v,0),E.x=q*.5+.5,E.y=X*.5*v+.5,u.push(E.x,E.y),g++}for(let N=0;N<r;N++){let B=A+N,H=P+N;y===!0?h.push(H,H+1,B):h.push(H+1,H,B),D+=3}l.addGroup(p,D,y===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Go=class n extends rr{constructor(t=1,e=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zs=class n extends Ye{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let s=[],a=[];o(r),l(i),h(),this.setAttribute("position",new ie(s,3)),this.setAttribute("normal",new ie(s.slice(),3)),this.setAttribute("uv",new ie(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new I,y=new I,A=new I;for(let E=0;E<e.length;E+=3)u(e[E+0],b),u(e[E+1],y),u(e[E+2],A),c(b,y,A,_)}function c(_,b,y,A){let E=A+1,R=[];for(let D=0;D<=E;D++){R[D]=[];let w=_.clone().lerp(y,D/E),v=b.clone().lerp(y,D/E),P=E-D;for(let N=0;N<=P;N++)N===0&&D===E?R[D][N]=w:R[D][N]=w.clone().lerp(v,N/P)}for(let D=0;D<E;D++)for(let w=0;w<2*(E-D)-1;w++){let v=Math.floor(w/2);w%2===0?(d(R[D][v+1]),d(R[D+1][v]),d(R[D][v])):(d(R[D][v+1]),d(R[D+1][v+1]),d(R[D+1][v]))}}function l(_){let b=new I;for(let y=0;y<s.length;y+=3)b.x=s[y+0],b.y=s[y+1],b.z=s[y+2],b.normalize().multiplyScalar(_),s[y+0]=b.x,s[y+1]=b.y,s[y+2]=b.z}function h(){let _=new I;for(let b=0;b<s.length;b+=3){_.x=s[b+0],_.y=s[b+1],_.z=s[b+2];let y=m(_)/2/Math.PI+.5,A=p(_)/Math.PI+.5;a.push(y,1-A)}g(),f()}function f(){for(let _=0;_<a.length;_+=6){let b=a[_+0],y=a[_+2],A=a[_+4],E=Math.max(b,y,A),R=Math.min(b,y,A);E>.9&&R<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function u(_,b){let y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function g(){let _=new I,b=new I,y=new I,A=new I,E=new vt,R=new vt,D=new vt;for(let w=0,v=0;w<s.length;w+=9,v+=6){_.set(s[w+0],s[w+1],s[w+2]),b.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),E.set(a[v+0],a[v+1]),R.set(a[v+2],a[v+3]),D.set(a[v+4],a[v+5]),A.copy(_).add(b).add(y).divideScalar(3);let P=m(A);x(E,v+0,_,P),x(R,v+2,b,P),x(D,v+4,y,P)}}function x(_,b,y,A){A<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},Wo=class n extends Zs{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(r),e.push(s),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,s=i.length,a;e?a=e:a=t*i[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=i[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(s-1);let h=i[r],d=i[r+1]-h,u=(a-h)/d;return(r+u)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=e||(a.isVector2?new vt:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new I,r=[],s=[],a=[],o=new I,c=new Ge;for(let u=0;u<=t;u++){let g=u/t;r[u]=this.getTangentAt(g,new I)}s[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(r[u-1],r[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(me(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(c.makeRotationAxis(o,g))}a[u].crossVectors(r[u],s[u])}if(e===!0){let u=Math.acos(me(s[0].dot(s[t]),-1,1));u/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],u*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xo=class extends ui{constructor(t=0,e=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new vt){let i=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},vc=class extends Xo{constructor(t,e,i,r,s,a){super(t,e,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function su(){let n=0,t=0,e=0,i=0;function r(s,a,o,c){n=s,t=o,e=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,h,f){let d=(a-s)/l-(o-s)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+f)+(c-o)/f;d*=h,u*=h,r(a,o,d,u)},calc:function(s){let a=s*s,o=a*s;return n+t*s+e*a+i*o}}}var tc=new I,Ph=new su,Dh=new su,Lh=new su,Fi=class extends ui{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new I){let i=e,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,h;this.closed||o>0?l=r[(o-1)%s]:(tc.subVectors(r[0],r[1]).add(r[0]),l=tc);let f=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(tc.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=tc),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ph.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,g,x,m),Dh.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,g,x,m),Lh.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Dh.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Lh.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(Ph.calc(c),Dh.calc(c),Lh.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new I().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ef(n,t,e,i,r){let s=(i-t)*.5,a=(r-e)*.5,o=n*n,c=n*o;return(2*e-2*i+s+a)*c+(-3*e+3*i-2*s-a)*o+s*n+e}function N0(n,t){let e=1-n;return e*e*t}function F0(n,t){return 2*(1-n)*n*t}function O0(n,t){return n*n*t}function Eo(n,t,e,i){return N0(n,t)+F0(n,e)+O0(n,i)}function B0(n,t){let e=1-n;return e*e*e*t}function k0(n,t){let e=1-n;return 3*e*e*n*t}function z0(n,t){return 3*(1-n)*n*n*t}function V0(n,t){return n*n*n*t}function Ao(n,t,e,i,r){return B0(n,t)+k0(n,e)+z0(n,i)+V0(n,r)}var yc=class extends ui{constructor(t=new vt,e=new vt,i=new vt,r=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new vt){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ao(t,r.x,s.x,a.x,o.x),Ao(t,r.y,s.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mc=class extends ui{constructor(t=new I,e=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new I){let i=e,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ao(t,r.x,s.x,a.x,o.x),Ao(t,r.y,s.y,a.y,o.y),Ao(t,r.z,s.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bc=class extends ui{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sc=class extends ui{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wc=class extends ui{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(Eo(t,r.x,s.x,a.x),Eo(t,r.y,s.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends ui{constructor(t=new I,e=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new I){let i=e,r=this.v0,s=this.v1,a=this.v2;return i.set(Eo(t,r.x,s.x,a.x),Eo(t,r.y,s.y,a.y),Eo(t,r.z,s.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tc=class extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,r=this.points,s=(r.length-1)*t,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],h=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return i.set(Ef(o,c.x,l.x,h.x,f.x),Ef(o,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new vt().fromArray(r))}return this}},H0=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:Fi,CubicBezierCurve:yc,CubicBezierCurve3:Mc,EllipseCurve:Xo,LineCurve:bc,LineCurve3:Sc,QuadraticBezierCurve:wc,QuadraticBezierCurve3:qo,SplineCurve:Tc});var Yo=class n extends Zs{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Zo=class n extends Ye{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=me(r,0,Math.PI*2);let s=[],a=[],o=[],c=[],l=[],h=1/e,f=new I,d=new vt,u=new I,g=new I,x=new I,m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,u.x=p*1,u.y=-m,u.z=p*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(g)}for(let _=0;_<=e;_++){let b=i+_*h*r,y=Math.sin(b),A=Math.cos(b);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*y,f.y=t[E].y,f.z=t[E].x*A,a.push(f.x,f.y,f.z),d.x=_/e,d.y=E/(t.length-1),o.push(d.x,d.y);let R=c[3*E+0]*y,D=c[3*E+1],w=c[3*E+0]*A;l.push(R,D,w)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let y=b+_*t.length,A=y,E=y+t.length,R=y+t.length+1,D=y+1;s.push(A,E,D),s.push(R,D,E)}this.setIndex(s),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Jo=class n extends Zs{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},nn=class n extends Ye{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,a=e/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,f=t/o,d=e/c,u=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-a;for(let b=0;b<l;b++){let y=b*f-s;g.push(y,-_,0),x.push(0,0,1),m.push(b/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){let b=_+l*p,y=_+l*(p+1),A=_+1+l*(p+1),E=_+1+l*p;u.push(b,y,E),u.push(y,A,E)}this.setIndex(u),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Kr=class n extends Ye{constructor(t=.5,e=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);let o=[],c=[],l=[],h=[],f=t,d=(e-t)/r,u=new I,g=new vt;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let p=s+m/i*a;u.x=f*Math.cos(p),u.y=f*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,b=_,y=_+i+1,A=_+i+2,E=_+1;o.push(b,y,E),o.push(y,A,E)}}this.setIndex(o),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var sr=class n extends Ye{constructor(t=1,e=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new I,d=new I,u=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],b=p/i,y=0;p===0&&a===0?y=.5/e:p===i&&c===Math.PI&&(y=-.5/e);for(let A=0;A<=e;A++){let E=A/e;f.x=-t*Math.cos(r+E*s)*Math.sin(a+b*o),f.y=t*Math.cos(a+b*o),f.z=t*Math.sin(r+E*s)*Math.sin(a+b*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(E+y,1-b),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<e;_++){let b=h[p][_+1],y=h[p][_],A=h[p+1][_],E=h[p+1][_+1];(p!==0||a>0)&&u.push(b,y,E),(p!==i-1||c<Math.PI)&&u.push(y,A,E)}this.setIndex(u),this.setAttribute("position",new ie(g,3)),this.setAttribute("normal",new ie(x,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $o=class n extends Ye{constructor(t=1,e=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],c=[],l=[],h=new I,f=new I,d=new I;for(let u=0;u<=i;u++)for(let g=0;g<=r;g++){let x=g/r*s,m=u/i*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=r;g++){let x=(r+1)*u+g-1,m=(r+1)*(u-1)+g-1,p=(r+1)*(u-1)+g,_=(r+1)*u+g;a.push(x,m,_),a.push(m,p,_)}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Oi=class n extends Ye{constructor(t=new qo(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:s};let a=t.computeFrenetFrames(e,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new vt,h=new I,f=[],d=[],u=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(u,2));function x(){for(let b=0;b<e;b++)m(b);m(s===!1?e:0),_(),p()}function m(b){h=t.getPointAt(b/e,h);let y=a.normals[b],A=a.binormals[b];for(let E=0;E<=r;E++){let R=E/r*Math.PI*2,D=Math.sin(R),w=-Math.cos(R);c.x=w*y.x+D*A.x,c.y=w*y.y+D*A.y,c.z=w*y.z+D*A.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,f.push(o.x,o.y,o.z)}}function p(){for(let b=1;b<=e;b++)for(let y=1;y<=r;y++){let A=(r+1)*(b-1)+(y-1),E=(r+1)*b+(y-1),R=(r+1)*b+y,D=(r+1)*(b-1)+y;g.push(A,E,D),g.push(E,R,D)}}function _(){for(let b=0;b<=e;b++)for(let y=0;y<=r;y++)l.x=b/e,l.y=y/r,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new H0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var fi=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ko=class extends hi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Qt(16777215),this.specular=new Qt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Js=class extends hi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ha,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=ia,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ec=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ac=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ec(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function G0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var jr=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];t:{e:{let a;n:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=e[++i],t<r)break e}a=e.length;break n}if(!(t>=s)){let o=e[1];t<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break e}a=i,i=0;break n}break t}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cc=class extends jr{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fh,endingEnd:Fh}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Oh:s=t,o=2*e-i;break;case Bh:s=r.length-2,o=e+r[s]-r[s+1];break;default:s=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Oh:a=t,c=2*i-e;break;case Bh:a=1,c=i+r[1]-r[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-e)/(r-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-u)*m+(1.5+u)*x+.5*g,y=u*m-u*x;for(let A=0;A!==o;++A)s[A]=p*a[h+A]+_*a[l+A]+b*a[c+A]+y*a[f+A];return s}},Rc=class extends jr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(r-e),f=1-h;for(let d=0;d!==o;++d)s[d]=a[l+d]*f+a[c+d]*h;return s}},Ic=class extends jr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ei=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ec(e,this.TimeBufferType),this.values=ec(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ec(t.times,Array),values:ec(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Cc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Co:e=this.InterpolantFactoryMethodDiscrete;break;case ac:e=this.InterpolantFactoryMethodLinear;break;case nc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(r!==void 0&&G0(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===nc,s=t.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(r)c=!0;else{let f=o*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){let x=e[f+g];if(x!==e[d+g]||x!==e[u+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,d=a*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=ac;var br=class extends ei{constructor(t,e,i){super(t,e,i)}};br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=Co;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var Pc=class extends ei{constructor(t,e,i,r){super(t,e,i,r)}};Pc.prototype.ValueTypeName="color";var Dc=class extends ei{constructor(t,e,i,r){super(t,e,i,r)}};Dc.prototype.ValueTypeName="number";var Lc=class extends jr{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(r-e),l=t*o;for(let h=l+o;l!==h;l+=4)ir.slerpFlat(s,0,a,l-o,a,l,c);return s}},jo=class extends ei{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Lc(this.times,this.values,this.getValueSize(),t)}};jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends ei{constructor(t,e,i){super(t,e,i)}};Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=Co;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends ei{constructor(t,e,i,r){super(t,e,i,r)}};Uc.prototype.ValueTypeName="vector";var ic={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Nc=class{constructor(t,e,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},bd=new Nc,$s=class{constructor(t){this.manager=t!==void 0?t:bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};$s.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bs=new WeakMap,Fc=class extends $s{constructor(t){super(t)}load(t,e,i,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,a=ic.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(a),s.manager.itemEnd(t)},0);else{let f=Bs.get(a);f===void 0&&(f=[],Bs.set(a,f)),f.push({onLoad:e,onError:r})}return a}let o=Vs("img");function c(){h(),e&&e(this);let f=Bs.get(this)||[];for(let d=0;d<f.length;d++){let u=f[d];u.onLoad&&u.onLoad(this)}Bs.delete(this),s.manager.itemEnd(t)}function l(f){h(),r&&r(f),ic.remove(`image:${t}`);let d=Bs.get(this)||[];for(let u=0;u<d.length;u++){let g=d[u];g.onError&&g.onError(f)}Bs.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ic.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}};var Qo=class extends $s{constructor(t){super(t)}load(t,e,i,r){let s=new Cn,a=new Fc(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},i,r),s}},Ks=class extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ta=class extends Ks{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uh=new Ge,Af=new I,Cf=new I,Oc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Af.setFromMatrixPosition(t.matrixWorld),e.position.copy(Af),Cf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cf),e.updateMatrixWorld(),Uh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Rf=new Ge,To=new I,Nh=new I,zh=class extends Oc{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,r=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),To.setFromMatrixPosition(t.matrixWorld),i.position.copy(To),Nh.copy(i.position),Nh.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Nh),i.updateMatrixWorld(),r.makeTranslation(-To.x,-To.y,-To.z),Rf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rf,i.coordinateSystem,i.reversedDepth)}},Qr=class extends Ks{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ts=class extends No{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vh=class extends Oc{constructor(){super(new ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Vh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bc=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ou="\\[\\]\\.:\\/",W0=new RegExp("["+ou+"]","g"),au="[^"+ou+"]",X0="[^"+ou.replace("\\.","")+"]",q0=/((?:WC+[\/:])*)/.source.replace("WC",au),Y0=/(WCOD+)?/.source.replace("WCOD",X0),Z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",au),J0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",au),$0=new RegExp("^"+q0+Y0+Z0+J0+"$"),K0=["material","materials","bones","map"],Hh=class{constructor(t,e,i){let r=i||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},tn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(W0,"")}static parseTrackName(t){let e=$0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);K0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[r];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Hh;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ev=new Float32Array(1);function cu(n,t,e,i){let r=j0(i);switch(e){case Kh:return n*t;case Qh:return n*t/r.components*r.byteLength;case jc:return n*t/r.components*r.byteLength;case tu:return n*t*2/r.components*r.byteLength;case Qc:return n*t*2/r.components*r.byteLength;case jh:return n*t*3/r.components*r.byteLength;case pi:return n*t*4/r.components*r.byteLength;case tl:return n*t*4/r.components*r.byteLength;case oa:case aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ca:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nl:case rl:return Math.max(n,16)*Math.max(t,8)/4;case el:case il:return Math.max(n,8)*Math.max(t,8)/2;case sl:case ol:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case _l:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case bl:case Sl:case wl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Tl:case El:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Al:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j0(n){switch(n){case ni:case Yh:return{byteLength:1,components:1};case js:case Zh:case Tr:return{byteLength:2,components:1};case $c:case Kc:return{byteLength:2,components:4};case wr:case Jc:case ki:return{byteLength:4,components:1};case Jh:case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qd(){let n=null,t=!1,e=null,i=null;function r(s,a){e(s,a),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function tm(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],x=f[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let x=f[u];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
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
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,Qm=`struct PhysicalMaterial {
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
}`,tg=`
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,a1=`#if DEPTH_PACKING == 3200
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
}`,c1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#define LAMBERT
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
}`,x1=`#define LAMBERT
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
}`,_1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,M1=`#define NORMAL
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
}`,b1=`#define PHONG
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
}`,S1=`#define PHONG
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
}`,w1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
}`,E1=`#define TOON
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
}`,A1=`#define TOON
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
}`,C1=`uniform float size;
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
}`,R1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,P1=`uniform vec3 color;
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
}`,D1=`uniform float rotation;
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
}`,L1=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:em,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:rm,alphatest_fragment:sm,alphatest_pars_fragment:om,aomap_fragment:am,aomap_pars_fragment:cm,batching_pars_vertex:lm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:fm,bsdfs:dm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:vm,color_fragment:ym,color_pars_fragment:Mm,color_pars_vertex:bm,color_vertex:Sm,common:wm,cube_uv_reflection_fragment:Tm,defaultnormal_vertex:Em,displacementmap_pars_vertex:Am,displacementmap_vertex:Cm,emissivemap_fragment:Rm,emissivemap_pars_fragment:Im,colorspace_fragment:Pm,colorspace_pars_fragment:Dm,envmap_fragment:Lm,envmap_common_pars_fragment:Um,envmap_pars_fragment:Nm,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:Ym,envmap_vertex:Om,fog_vertex:Bm,fog_pars_vertex:km,fog_fragment:zm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:qm,lights_toon_fragment:Zm,lights_toon_pars_fragment:Jm,lights_phong_fragment:$m,lights_phong_pars_fragment:Km,lights_physical_fragment:jm,lights_physical_pars_fragment:Qm,lights_fragment_begin:tg,lights_fragment_maps:eg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:og,map_fragment:ag,map_pars_fragment:cg,map_particle_fragment:lg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:fg,morphinstance_vertex:dg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:xg,normal_fragment_begin:_g,normal_fragment_maps:vg,normal_pars_fragment:yg,normal_pars_vertex:Mg,normal_vertex:bg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:Ag,opaque_fragment:Cg,packing:Rg,premultiplied_alpha_fragment:Ig,project_vertex:Pg,dithering_fragment:Dg,dithering_pars_fragment:Lg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:kg,skinbase_vertex:zg,skinning_pars_vertex:Vg,skinning_vertex:Hg,skinnormal_vertex:Gg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:Zg,transmission_pars_fragment:Jg,uv_pars_fragment:$g,uv_pars_vertex:Kg,uv_vertex:jg,worldpos_vertex:Qg,background_vert:t1,background_frag:e1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:r1,cube_frag:s1,depth_vert:o1,depth_frag:a1,distanceRGBA_vert:c1,distanceRGBA_frag:l1,equirect_vert:h1,equirect_frag:u1,linedashed_vert:f1,linedashed_frag:d1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:x1,meshmatcap_vert:_1,meshmatcap_frag:v1,meshnormal_vert:y1,meshnormal_frag:M1,meshphong_vert:b1,meshphong_frag:S1,meshphysical_vert:w1,meshphysical_frag:T1,meshtoon_vert:E1,meshtoon_frag:A1,points_vert:C1,points_frag:R1,shadow_vert:I1,shadow_frag:P1,sprite_vert:D1,sprite_frag:L1},yt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},zi={basic:{uniforms:Rn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Rn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Rn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Rn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Rn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Rn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Rn([yt.points,yt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Rn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Rn([yt.common,yt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Rn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Rn([yt.sprite,yt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:Rn([yt.common,yt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:Rn([yt.lights,yt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};zi.physical={uniforms:Rn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Rl={r:0,b:0,g:0},ss=new ti,U1=new Ge;function N1(n,t,e,i,r,s,a){let o=new Qt(0),c=s===!0?0:1,l,h,f=null,d=0,u=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function x(b){let y=!1,A=g(b);A===null?p(o,c):A&&A.isColor&&(p(A,1),y=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,y){let A=g(y);A&&(A.isCubeTexture||A.mapping===ra)?(h===void 0&&(h=new ye(new Mr(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:rs(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),ss.copy(y.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(U1.makeRotationFromEuler(ss)),h.material.toneMapped=Ee.getTransfer(A.colorSpace)!==ze,(f!==A||d!==A.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=A,d=A.version,u=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ye(new nn(2,2),new an({name:"BackgroundMaterial",uniforms:rs(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ee.getTransfer(A.colorSpace)!==ze,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(f!==A||d!==A.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=A,d=A.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,y){b.getRGB(Rl,ru(n)),i.buffers.color.setClear(Rl.r,Rl.g,Rl.b,y,a)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:x,addToRenderList:m,dispose:_}}function F1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(v,P,N,B,H){let q=!1,X=f(B,N,P);s!==X&&(s=X,l(s.object)),q=u(v,B,N,H),q&&g(v,B,N,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(v,P,N,B),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function f(v,P,N){let B=N.wireframe===!0,H=i[v.id];H===void 0&&(H={},i[v.id]=H);let q=H[P.id];q===void 0&&(q={},H[P.id]=q);let X=q[B];return X===void 0&&(X=d(c()),q[B]=X),X}function d(v){let P=[],N=[],B=[];for(let H=0;H<e;H++)P[H]=0,N[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:B,object:v,attributes:{},index:null}}function u(v,P,N,B){let H=s.attributes,q=P.attributes,X=0,W=N.getAttributes();for(let G in W)if(W[G].location>=0){let pt=H[G],St=q[G];if(St===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(St=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(St=v.instanceColor)),pt===void 0||pt.attribute!==St||St&&pt.data!==St.data)return!0;X++}return s.attributesNum!==X||s.index!==B}function g(v,P,N,B){let H={},q=P.attributes,X=0,W=N.getAttributes();for(let G in W)if(W[G].location>=0){let pt=q[G];pt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor));let St={};St.attribute=pt,pt&&pt.data&&(St.data=pt.data),H[G]=St,X++}s.attributes=H,s.attributesNum=X,s.index=B}function x(){let v=s.newAttributes;for(let P=0,N=v.length;P<N;P++)v[P]=0}function m(v){p(v,0)}function p(v,P){let N=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;N[v]=1,B[v]===0&&(n.enableVertexAttribArray(v),B[v]=1),H[v]!==P&&(n.vertexAttribDivisor(v,P),H[v]=P)}function _(){let v=s.newAttributes,P=s.enabledAttributes;for(let N=0,B=P.length;N<B;N++)P[N]!==v[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function b(v,P,N,B,H,q,X){X===!0?n.vertexAttribIPointer(v,P,N,H,q):n.vertexAttribPointer(v,P,N,B,H,q)}function y(v,P,N,B){x();let H=B.attributes,q=N.getAttributes(),X=P.defaultAttributeValues;for(let W in q){let G=q[W];if(G.location>=0){let lt=H[W];if(lt===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor)),lt!==void 0){let pt=lt.normalized,St=lt.itemSize,ee=t.get(lt);if(ee===void 0)continue;let Mt=ee.buffer,Ce=ee.type,jt=ee.bytesPerElement,J=Ce===n.INT||Ce===n.UNSIGNED_INT||lt.gpuType===Jc;if(lt.isInterleavedBufferAttribute){let j=lt.data,xt=j.stride,kt=lt.offset;if(j.isInstancedInterleavedBuffer){for(let Dt=0;Dt<G.locationSize;Dt++)p(G.location+Dt,j.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Dt=0;Dt<G.locationSize;Dt++)m(G.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let Dt=0;Dt<G.locationSize;Dt++)b(G.location+Dt,St/G.locationSize,Ce,pt,xt*jt,(kt+St/G.locationSize*Dt)*jt,J)}else{if(lt.isInstancedBufferAttribute){for(let j=0;j<G.locationSize;j++)p(G.location+j,lt.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let j=0;j<G.locationSize;j++)m(G.location+j);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let j=0;j<G.locationSize;j++)b(G.location+j,St/G.locationSize,Ce,pt,St*jt,St/G.locationSize*j*jt,J)}}else if(X!==void 0){let pt=X[W];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(G.location,pt);break;case 3:n.vertexAttrib3fv(G.location,pt);break;case 4:n.vertexAttrib4fv(G.location,pt);break;default:n.vertexAttrib1fv(G.location,pt)}}}}_()}function A(){D();for(let v in i){let P=i[v];for(let N in P){let B=P[N];for(let H in B)h(B[H].object),delete B[H];delete P[N]}delete i[v]}}function E(v){if(i[v.id]===void 0)return;let P=i[v.id];for(let N in P){let B=P[N];for(let H in B)h(B[H].object),delete B[H];delete P[N]}delete i[v.id]}function R(v){for(let P in i){let N=i[P];if(N[v.id]===void 0)continue;let B=N[v.id];for(let H in B)h(B[H].object),delete B[H];delete N[v.id]}}function D(){w(),a=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function O1(n,t,e){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];e.update(u,i,1)}function c(l,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];e.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function B1(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==pi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let D=R===Tr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ni&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ki&&!D)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:A,maxSamples:E}}function k1(n){let t=this,e=null,i=0,r=!1,s=!1,a=new Di,o=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||r;return r=d,i=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let _=s?0:i,b=_*4,y=p.clippingState||null;c.value=y,y=h(g,d,b,u);for(let A=0;A!==b;++A)y[A]=e[A];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=u+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=u;b!==x;++b,y+=4)a.copy(f[b]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function z1(n){let t=new WeakMap;function e(a,o){return o===qc?a.mapping=ns:o===Yc&&(a.mapping=is),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===qc||o===Yc)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new pc(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",r),e(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}var no=4,Sd=[.125,.215,.35,.446,.526,.582],cs=20,lu=new ts,wd=new Qt,hu=null,uu=0,fu=0,du=!1,as=(1+Math.sqrt(5))/2,eo=1/as,Td=[new I(-as,eo,0),new I(as,eo,0),new I(-eo,0,as),new I(eo,0,as),new I(0,as,-eo),new I(0,as,eo),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],V1=new I,Dl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,s={}){let{size:a=256,position:o=V1}=s;hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,r,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hu,uu,fu),this._renderer.xr.enabled=du,t.scissorTest=!1,Il(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hu=this._renderer.getRenderTarget(),uu=this._renderer.getActiveCubeFace(),fu=this._renderer.getActiveMipmapLevel(),du=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Tr,format:pi,colorSpace:Xr,depthBuffer:!1},r=Ed(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ed(t,e,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H1(s)),this._blurMaterial=G1(s,t,e)}return r}_compileMaterial(t){let e=new ye(this._lodPlanes[0],t);this._renderer.compile(e,lu)}_sceneToCubeUV(t,e,i,r,s){let c=new Mn(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(wd),f.toneMapping=ar,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new Ni({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),m=new ye(new Mr,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(wd),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[b],s.y,s.z)):y===1?(c.up.set(0,0,l[b]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[b],s.z)):(c.up.set(0,l[b],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[b]));let A=this._cubeSize;Il(r,y*A,b>2?A:0,A,A),f.setRenderTarget(r),p&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===ns||t.mapping===is;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ad());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new ye(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let c=this._cubeSize;Il(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,lu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Td[(r-s-1)%Td.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,r,"latitudinal",s),this._halfBlur(a,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ye(this._lodPlanes[r],l),d=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*cs-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):cs;m>cs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cs}`);let p=[],_=0;for(let R=0;R<cs;++R){let D=R/x,w=Math.exp(-D*D/2);p.push(w),R===0?_+=w:R<m&&(_+=2*w)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;let y=this._sizeLods[r],A=3*y*(r>b-no?r-b+no:0),E=4*(this._cubeSize-y);Il(e,A,E,3*y,2*y),c.setRenderTarget(e),c.render(f,lu)}};function H1(n){let t=[],e=[],i=[],r=n,s=n-no+1+Sd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);e.push(o);let c=1/o;a>n-no?c=Sd[a-n+no-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*u),b=new Float32Array(m*g*u),y=new Float32Array(p*g*u);for(let E=0;E<u;E++){let R=E%3*2/3-1,D=E>2?0:-1,w=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];_.set(w,x*g*E),b.set(d,m*g*E);let v=[E,E,E,E,E,E];y.set(v,p*g*E)}let A=new Ye;A.setAttribute("position",new xn(_,x)),A.setAttribute("uv",new xn(b,m)),A.setAttribute("faceIndex",new xn(y,p)),t.push(A),r>no&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ed(n,t,e){let i=new li(n,t,e);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Il(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function G1(n,t,e){let i=new Float32Array(cs),r=new I(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Su(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function Ad(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Su(),fragmentShader:`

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
		`,blending:or,depthTest:!1,depthWrite:!1})}function Cd(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:or,depthTest:!1,depthWrite:!1})}function Su(){return`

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
	`}function W1(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===qc||c===Yc,h=c===ns||c===is;if(l||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Dl(n)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&r(u)?(e===null&&(e=new Dl(n)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function X1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Hs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function q1(n,t,e,i){let r={},s=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id];let u=s.get(d);u&&(t.remove(u),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let u in d)t.update(d[u],n.ARRAY_BUFFER)}function l(f){let d=[],u=f.index,g=f.attributes.position,x=0;if(u!==null){let _=u.array;x=u.version;for(let b=0,y=_.length;b<y;b+=3){let A=_[b+0],E=_[b+1],R=_[b+2];d.push(A,E,E,R,R,A)}}else if(g!==void 0){let _=g.array;x=g.version;for(let b=0,y=_.length/3-1;b<y;b+=3){let A=b+0,E=b+1,R=b+2;d.push(A,E,E,R,R,A)}}else return;let m=new(iu(d)?Uo:Lo)(d,1);m.version=x;let p=s.get(f);p&&t.remove(p),s.set(f,m)}function h(f){let d=s.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function Y1(n,t,e){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,s,d*a),e.update(u,i,1)}function l(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,s,d*a,g),e.update(u,i,g))}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,i,1)}function f(d,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,s,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=u[_]*x[_];e.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Z1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function J1(n,t,e){let i=new WeakMap,r=new ke;function s(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let w=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;u===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*A*4*f),R=new qr(E,y,A,f);R.type=ki,R.needsUpdate=!0;let D=b*4;for(let v=0;v<f;v++){let P=m[v],N=p[v],B=_[v],H=y*A*4*v;for(let q=0;q<P.count;q++){let X=q*D;u===!0&&(r.fromBufferAttribute(P,q),E[H+X+0]=r.x,E[H+X+1]=r.y,E[H+X+2]=r.z,E[H+X+3]=0),g===!0&&(r.fromBufferAttribute(N,q),E[H+X+4]=r.x,E[H+X+5]=r.y,E[H+X+6]=r.z,E[H+X+7]=0),x===!0&&(r.fromBufferAttribute(B,q),E[H+X+8]=r.x,E[H+X+9]=r.y,E[H+X+10]=r.z,E[H+X+11]=B.itemSize===4?r.w:1)}}d={count:f,texture:R,size:new vt(y,A)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let g=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function $1(n,t,e,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}var Yd=new Cn,Rd=new $r(1,1),Zd=new qr,Jd=new fc,$d=new Fo,Id=[],Pd=[],Dd=new Float32Array(16),Ld=new Float32Array(9),Ud=new Float32Array(4);function ro(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Id[r];if(s===void 0&&(s=new Float32Array(r),Id[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function fn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ul(n,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function K1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function j1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2fv(this.addr,t),fn(e,t)}}function Q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;n.uniform3fv(this.addr,t),fn(e,t)}}function tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4fv(this.addr,t),fn(e,t)}}function ex(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;Ud.set(i),n.uniformMatrix2fv(this.addr,!1,Ud),fn(e,i)}}function nx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;Ld.set(i),n.uniformMatrix3fv(this.addr,!1,Ld),fn(e,i)}}function ix(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,i))return;Dd.set(i),n.uniformMatrix4fv(this.addr,!1,Dd),fn(e,i)}}function rx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2iv(this.addr,t),fn(e,t)}}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3iv(this.addr,t),fn(e,t)}}function ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4iv(this.addr,t),fn(e,t)}}function cx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2uiv(this.addr,t),fn(e,t)}}function hx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3uiv(this.addr,t),fn(e,t)}}function ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4uiv(this.addr,t),fn(e,t)}}function fx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Rd.compareFunction=eu,s=Rd):s=Yd,e.setTexture2D(t||s,r)}function dx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Jd,r)}function px(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||$d,r)}function mx(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Zd,r)}function gx(n){switch(n){case 5126:return K1;case 35664:return j1;case 35665:return Q1;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return rx;case 35667:case 35671:return sx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return cx;case 36294:return lx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}function xx(n,t){n.uniform1fv(this.addr,t)}function _x(n,t){let e=ro(t,this.size,2);n.uniform2fv(this.addr,e)}function vx(n,t){let e=ro(t,this.size,3);n.uniform3fv(this.addr,e)}function yx(n,t){let e=ro(t,this.size,4);n.uniform4fv(this.addr,e)}function Mx(n,t){let e=ro(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bx(n,t){let e=ro(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Sx(n,t){let e=ro(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function wx(n,t){n.uniform1iv(this.addr,t)}function Tx(n,t){n.uniform2iv(this.addr,t)}function Ex(n,t){n.uniform3iv(this.addr,t)}function Ax(n,t){n.uniform4iv(this.addr,t)}function Cx(n,t){n.uniform1uiv(this.addr,t)}function Rx(n,t){n.uniform2uiv(this.addr,t)}function Ix(n,t){n.uniform3uiv(this.addr,t)}function Px(n,t){n.uniform4uiv(this.addr,t)}function Dx(n,t,e){let i=this.cache,r=t.length,s=Ul(e,r);un(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||Yd,s[a])}function Lx(n,t,e){let i=this.cache,r=t.length,s=Ul(e,r);un(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Jd,s[a])}function Ux(n,t,e){let i=this.cache,r=t.length,s=Ul(e,r);un(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||$d,s[a])}function Nx(n,t,e){let i=this.cache,r=t.length,s=Ul(e,r);un(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Zd,s[a])}function Fx(n){switch(n){case 5126:return xx;case 35664:return _x;case 35665:return vx;case 35666:return yx;case 35674:return Mx;case 35675:return bx;case 35676:return Sx;case 5124:case 35670:return wx;case 35667:case 35671:return Tx;case 35668:case 35672:return Ex;case 35669:case 35673:return Ax;case 5125:return Cx;case 36294:return Rx;case 36295:return Ix;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Nx}}var mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=gx(e.type)}},gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fx(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(t,e[o.id],i)}}},pu=/(\w+)(\])?(\[|\.)?/g;function Nd(n,t){n.seq.push(t),n.map[t.id]=t}function Ox(n,t,e){let i=n.name,r=i.length;for(pu.lastIndex=0;;){let s=pu.exec(i),a=pu.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Nd(e,l===void 0?new mu(o,n,t):new gu(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new xu(o),Nd(e,f)),e=f}}}var io=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Ox(s,a,this)}}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){let o=e[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function Fd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Bx=37297,kx=0;function zx(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Od=new ae;function Vx(n){Ee._getMatrix(Od,Ee.workingColorSpace,n);let t=`mat3( ${Od.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case Ro:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+zx(n.getShaderSource(t),o)}else return s}function Hx(n,t){let e=Vx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Gx(n,t){let e;switch(t){case Qf:e="Linear";break;case td:e="Reinhard";break;case ed:e="Cineon";break;case nd:e="ACESFilmic";break;case rd:e="AgX";break;case sd:e="Neutral";break;case id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pl=new I;function Wx(){Ee.getLuminanceCoefficients(Pl);let n=Pl.x.toFixed(4),t=Pl.y.toFixed(4),e=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function qx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Yx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ua(n){return n!==""}function kd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(n){return n.replace(Zx,$x)}var Jx=new Map;function $x(n,t){let e=ue[t];if(e===void 0){let i=Jx.get(t);if(i!==void 0)e=ue[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return _u(e)}var Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(n){return n.replace(Kx,jx)}function jx(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Hd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Qx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===na?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Df?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function t_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function e_(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case is:t="ENVMAP_MODE_REFRACTION";break}return t}function n_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ia:t="ENVMAP_BLENDING_MULTIPLY";break;case Kf:t="ENVMAP_BLENDING_MIX";break;case jf:t="ENVMAP_BLENDING_ADD";break}return t}function i_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function r_(n,t,e,i){let r=n.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Qx(e),l=t_(e),h=e_(e),f=n_(e),d=i_(e),u=Xx(e),g=qx(s),x=r.createProgram(),m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ua).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ua).join(`
`),p.length>0&&(p+=`
`)):(m=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),p=[Hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ar?"#define TONE_MAPPING":"",e.toneMapping!==ar?ue.tonemapping_pars_fragment:"",e.toneMapping!==ar?Gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Hx("linearToOutputTexel",e.outputColorSpace),Wx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),a=_u(a),a=kd(a,e),a=zd(a,e),o=_u(o),o=kd(o,e),o=zd(o,e),a=Vd(a),o=Vd(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=_+m+a,y=_+p+o,A=Fd(r,r.VERTEX_SHADER,b),E=Fd(r,r.FRAGMENT_SHADER,y);r.attachShader(x,A),r.attachShader(x,E),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(P){if(n.debug.checkShaderErrors){let N=r.getProgramInfoLog(x)||"",B=r.getShaderInfoLog(A)||"",H=r.getShaderInfoLog(E)||"",q=N.trim(),X=B.trim(),W=H.trim(),G=!0,lt=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,A,E);else{let pt=Bd(r,A,"vertex"),St=Bd(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+pt+`
`+St)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(X===""||W==="")&&(lt=!1);lt&&(P.diagnostics={runnable:G,programLog:q,vertexShader:{log:X,prefix:m},fragmentShader:{log:W,prefix:p}})}r.deleteShader(A),r.deleteShader(E),D=new io(r,x),w=Yx(r,x)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,Bx)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=E,this}var s_=0,vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yu(t),e.set(t,i)),i}},yu=class{constructor(t){this.id=s_++,this.code=t,this.usedTimes=0}};function o_(n,t,e,i,r,s,a){let o=new Do,c=new vu,l=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,u=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,v,P,N,B){let H=N.fog,q=B.geometry,X=w.isMeshStandardMaterial?N.environment:null,W=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),G=W&&W.mapping===ra?W.image.height:null,lt=g[w.type];w.precision!==null&&(u=r.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let pt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,St=pt!==void 0?pt.length:0,ee=0;q.morphAttributes.position!==void 0&&(ee=1),q.morphAttributes.normal!==void 0&&(ee=2),q.morphAttributes.color!==void 0&&(ee=3);let Mt,Ce,jt,J;if(lt){let ve=zi[lt];Mt=ve.vertexShader,Ce=ve.fragmentShader}else Mt=w.vertexShader,Ce=w.fragmentShader,c.update(w),jt=c.getVertexShaderID(w),J=c.getFragmentShaderID(w);let j=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),kt=B.isInstancedMesh===!0,Dt=B.isBatchedMesh===!0,re=!!w.map,sn=!!w.matcap,L=!!W,Oe=!!w.aoMap,Kt=!!w.lightMap,Zt=!!w.bumpMap,At=!!w.normalMap,be=!!w.displacementMap,Lt=!!w.emissiveMap,se=!!w.metalnessMap,Ke=!!w.roughnessMap,en=w.anisotropy>0,C=w.clearcoat>0,M=w.dispersion>0,k=w.iridescence>0,$=w.sheen>0,nt=w.transmission>0,Z=en&&!!w.anisotropyMap,Nt=C&&!!w.clearcoatMap,ct=C&&!!w.clearcoatNormalMap,Rt=C&&!!w.clearcoatRoughnessMap,Bt=k&&!!w.iridescenceMap,at=k&&!!w.iridescenceThicknessMap,_t=$&&!!w.sheenColorMap,Yt=$&&!!w.sheenRoughnessMap,Ut=!!w.specularMap,mt=!!w.specularColorMap,Vt=!!w.specularIntensityMap,U=nt&&!!w.transmissionMap,tt=nt&&!!w.thicknessMap,ut=!!w.gradientMap,wt=!!w.alphaMap,st=w.alphaTest>0,K=!!w.alphaHash,It=!!w.extensions,ne=ar;w.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ne=n.toneMapping);let Be={shaderID:lt,shaderType:w.type,shaderName:w.name,vertexShader:Mt,fragmentShader:Ce,defines:w.defines,customVertexShaderID:jt,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:Dt,batchingColor:Dt&&B._colorsTexture!==null,instancing:kt,instancingColor:kt&&B.instanceColor!==null,instancingMorph:kt&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Xr,alphaToCoverage:!!w.alphaToCoverage,map:re,matcap:sn,envMap:L,envMapMode:L&&W.mapping,envMapCubeUVHeight:G,aoMap:Oe,lightMap:Kt,bumpMap:Zt,normalMap:At,displacementMap:d&&be,emissiveMap:Lt,normalMapObjectSpace:At&&w.normalMapType===ld,normalMapTangentSpace:At&&w.normalMapType===ha,metalnessMap:se,roughnessMap:Ke,anisotropy:en,anisotropyMap:Z,clearcoat:C,clearcoatMap:Nt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Rt,dispersion:M,iridescence:k,iridescenceMap:Bt,iridescenceThicknessMap:at,sheen:$,sheenColorMap:_t,sheenRoughnessMap:Yt,specularMap:Ut,specularColorMap:mt,specularIntensityMap:Vt,transmission:nt,transmissionMap:U,thicknessMap:tt,gradientMap:ut,opaque:w.transparent===!1&&w.blending===Gr&&w.alphaToCoverage===!1,alphaMap:wt,alphaTest:st,alphaHash:K,combine:w.combine,mapUv:re&&x(w.map.channel),aoMapUv:Oe&&x(w.aoMap.channel),lightMapUv:Kt&&x(w.lightMap.channel),bumpMapUv:Zt&&x(w.bumpMap.channel),normalMapUv:At&&x(w.normalMap.channel),displacementMapUv:be&&x(w.displacementMap.channel),emissiveMapUv:Lt&&x(w.emissiveMap.channel),metalnessMapUv:se&&x(w.metalnessMap.channel),roughnessMapUv:Ke&&x(w.roughnessMap.channel),anisotropyMapUv:Z&&x(w.anisotropyMap.channel),clearcoatMapUv:Nt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:at&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&x(w.sheenRoughnessMap.channel),specularMapUv:Ut&&x(w.specularMap.channel),specularColorMapUv:mt&&x(w.specularColorMap.channel),specularIntensityMapUv:Vt&&x(w.specularIntensityMap.channel),transmissionMapUv:U&&x(w.transmissionMap.channel),thicknessMapUv:tt&&x(w.thicknessMap.channel),alphaMapUv:wt&&x(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(At||en),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!q.attributes.uv&&(re||wt),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:B.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:ee,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ne,decodeVideoTexture:re&&w.map.isVideoTexture===!0&&Ee.getTransfer(w.map.colorSpace)===ze,decodeVideoTextureEmissive:Lt&&w.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(w.emissiveMap.colorSpace)===ze,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===cn,flipSided:w.side===bn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:It&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&w.extensions.multiDraw===!0||Dt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function p(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)v.push(P),v.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(_(v,w),b(v,w),v.push(n.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function _(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function b(w,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let v=g[w.type],P;if(v){let N=zi[v];P=yd.clone(N.uniforms)}else P=w.uniforms;return P}function A(w,v){let P;for(let N=0,B=h.length;N<B;N++){let H=h[N];if(H.cacheKey===v){P=H,++P.usedTimes;break}}return P===void 0&&(P=new r_(n,v,w,s),h.push(P)),P}function E(w){if(--w.usedTimes===0){let v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function R(w){c.remove(w)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:D}}function a_(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function c_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Gd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wd(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(f,d,u,g,x,m){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function o(f,d,u,g,x,m){let p=a(f,d,u,g,x,m);u.transmission>0?i.push(p):u.transparent===!0?r.push(p):e.push(p)}function c(f,d,u,g,x,m){let p=a(f,d,u,g,x,m);u.transmission>0?i.unshift(p):u.transparent===!0?r.unshift(p):e.unshift(p)}function l(f,d){e.length>1&&e.sort(f||c_),i.length>1&&i.sort(d||Gd),r.length>1&&r.sort(d||Gd)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:h,sort:l}}function l_(){let n=new WeakMap;function t(i,r){let s=n.get(i),a;return s===void 0?(a=new Wd,n.set(i,[a])):r>=s.length?(a=new Wd,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function h_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Qt};break;case"SpotLight":e={position:new I,direction:new I,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function u_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var f_=0;function d_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function p_(n){let t=new h_,e=u_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new I);let r=new I,s=new Ge,a=new Ge;function o(l){let h=0,f=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,_=0,b=0,y=0,A=0,E=0,R=0;l.sort(d_);for(let w=0,v=l.length;w<v;w++){let P=l[w],N=P.color,B=P.intensity,H=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*B,f+=N.g*B,d+=N.b*B;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],B);R++}else if(P.isDirectionalLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,G=e.get(P);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,i.directionalShadow[u]=G,i.directionalShadowMap[u]=q,i.directionalShadowMatrix[u]=P.shadow.matrix,_++}i.directional[u]=X,u++}else if(P.isSpotLight){let X=t.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(N).multiplyScalar(B),X.distance=H,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[x]=X;let W=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,W.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[x]=W.matrix,P.castShadow){let G=e.get(P);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=q,y++}x++}else if(P.isRectAreaLight){let X=t.get(P);X.color.copy(N).multiplyScalar(B),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=X,m++}else if(P.isPointLight){let X=t.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let W=P.shadow,G=e.get(P);G.shadowIntensity=W.intensity,G.shadowBias=W.bias,G.shadowNormalBias=W.normalBias,G.shadowRadius=W.radius,G.shadowMapSize=W.mapSize,G.shadowCameraNear=W.camera.near,G.shadowCameraFar=W.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=X,g++}else if(P.isHemisphereLight){let X=t.get(P);X.skyColor.copy(P.color).multiplyScalar(B),X.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[p]=X,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let D=i.hash;(D.directionalLength!==u||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==_||D.numPointShadows!==b||D.numSpotShadows!==y||D.numSpotMaps!==A||D.numLightProbes!==R)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=y+A-E,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,D.directionalLength=u,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=_,D.numPointShadows=b,D.numSpotShadows=y,D.numSpotMaps=A,D.numLightProbes=R,i.version=f_++)}function c(l,h){let f=0,d=0,u=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let b=l[p];if(b.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(b.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(b.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(b.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:i}}function Xd(n){let t=new p_(n),e=[],i=[];function r(h){l.camera=h,e.length=0,i.length=0}function s(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function m_(n){let t=new WeakMap;function e(r,s=0){let a=t.get(r),o;return a===void 0?(o=new Xd(n),t.set(r,[o])):s>=a.length?(o=new Xd(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var g_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`;function __(n,t,e){let i=new qs,r=new vt,s=new vt,a=new ke,o=new Ec({depthPacking:cd}),c=new Ac,l={},h=e.maxTextureSize,f={[er]:bn,[bn]:er,[cn]:cn},d=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:g_,fragmentShader:x_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=na;let p=this.type;this.render=function(E,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=n.getRenderTarget(),v=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(or),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let B=p!==Bi&&this.type===Bi,H=p===Bi&&this.type!==Bi;for(let q=0,X=E.length;q<X;q++){let W=E[q],G=W.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let lt=G.getFrameExtents();if(r.multiply(lt),s.copy(G.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/lt.x),r.x=s.x*lt.x,G.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/lt.y),r.y=s.y*lt.y,G.mapSize.y=s.y)),G.map===null||B===!0||H===!0){let St=this.type!==Bi?{minFilter:Hn,magFilter:Hn}:{};G.map!==null&&G.map.dispose(),G.map=new li(r.x,r.y,St),G.map.texture.name=W.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let pt=G.getViewportCount();for(let St=0;St<pt;St++){let ee=G.getViewport(St);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),N.viewport(a),G.updateMatrices(W,St),i=G.getFrustum(),y(R,D,G.camera,W,this.type)}G.isPointLightShadow!==!0&&this.type===Bi&&_(G,D),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,v,P)};function _(E,R){let D=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new li(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,D,d,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,D,u,x,null)}function b(E,R,D,w){let v=null,P=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)v=P;else if(v=D.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let N=v.uuid,B=R.uuid,H=l[N];H===void 0&&(H={},l[N]=H);let q=H[B];q===void 0&&(q=v.clone(),H[B]=q,R.addEventListener("dispose",A)),v=q}if(v.visible=R.visible,v.wireframe=R.wireframe,w===Bi?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:f[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=n.properties.get(v);N.light=D}return v}function y(E,R,D,w,v){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Bi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);let B=t.update(E),H=E.material;if(Array.isArray(H)){let q=B.groups;for(let X=0,W=q.length;X<W;X++){let G=q[X],lt=H[G.materialIndex];if(lt&&lt.visible){let pt=b(E,lt,w,v);E.onBeforeShadow(n,E,R,D,B,pt,G),n.renderBufferDirect(D,null,B,pt,E,G),E.onAfterShadow(n,E,R,D,B,pt,G)}}}else if(H.visible){let q=b(E,H,w,v);E.onBeforeShadow(n,E,R,D,B,q,null),n.renderBufferDirect(D,null,B,q,E,null),E.onAfterShadow(n,E,R,D,B,q,null)}}let N=E.children;for(let B=0,H=N.length;B<H;B++)y(N[B],R,D,w,v)}function A(E){E.target.removeEventListener("dispose",A);for(let D in l){let w=l[D],v=E.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var v_={[kc]:zc,[Vc]:Wc,[Hc]:Xc,[Wr]:Gc,[zc]:kc,[Wc]:Vc,[Xc]:Hc,[Gc]:Wr};function y_(n,t){function e(){let U=!1,tt=new ke,ut=null,wt=new ke(0,0,0,0);return{setMask:function(st){ut!==st&&!U&&(n.colorMask(st,st,st,st),ut=st)},setLocked:function(st){U=st},setClear:function(st,K,It,ne,Be){Be===!0&&(st*=ne,K*=ne,It*=ne),tt.set(st,K,It,ne),wt.equals(tt)===!1&&(n.clearColor(st,K,It,ne),wt.copy(tt))},reset:function(){U=!1,ut=null,wt.set(-1,0,0,0)}}}function i(){let U=!1,tt=!1,ut=null,wt=null,st=null;return{setReversed:function(K){if(tt!==K){let It=t.get("EXT_clip_control");K?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),tt=K;let ne=st;st=null,this.setClear(ne)}},getReversed:function(){return tt},setTest:function(K){K?j(n.DEPTH_TEST):xt(n.DEPTH_TEST)},setMask:function(K){ut!==K&&!U&&(n.depthMask(K),ut=K)},setFunc:function(K){if(tt&&(K=v_[K]),wt!==K){switch(K){case kc:n.depthFunc(n.NEVER);break;case zc:n.depthFunc(n.ALWAYS);break;case Vc:n.depthFunc(n.LESS);break;case Wr:n.depthFunc(n.LEQUAL);break;case Hc:n.depthFunc(n.EQUAL);break;case Gc:n.depthFunc(n.GEQUAL);break;case Wc:n.depthFunc(n.GREATER);break;case Xc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=K}},setLocked:function(K){U=K},setClear:function(K){st!==K&&(tt&&(K=1-K),n.clearDepth(K),st=K)},reset:function(){U=!1,ut=null,wt=null,st=null,tt=!1}}}function r(){let U=!1,tt=null,ut=null,wt=null,st=null,K=null,It=null,ne=null,Be=null;return{setTest:function(ve){U||(ve?j(n.STENCIL_TEST):xt(n.STENCIL_TEST))},setMask:function(ve){tt!==ve&&!U&&(n.stencilMask(ve),tt=ve)},setFunc:function(ve,wn,si){(ut!==ve||wt!==wn||st!==si)&&(n.stencilFunc(ve,wn,si),ut=ve,wt=wn,st=si)},setOp:function(ve,wn,si){(K!==ve||It!==wn||ne!==si)&&(n.stencilOp(ve,wn,si),K=ve,It=wn,ne=si)},setLocked:function(ve){U=ve},setClear:function(ve){Be!==ve&&(n.clearStencil(ve),Be=ve)},reset:function(){U=!1,tt=null,ut=null,wt=null,st=null,K=null,It=null,ne=null,Be=null}}}let s=new e,a=new i,o=new r,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,_=null,b=null,y=null,A=null,E=null,R=new Qt(0,0,0),D=0,w=!1,v=null,P=null,N=null,B=null,H=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,W=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=W>=2);let lt=null,pt={},St=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),Mt=new ke().fromArray(St),Ce=new ke().fromArray(ee);function jt(U,tt,ut,wt){let st=new Uint8Array(4),K=n.createTexture();n.bindTexture(U,K),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let It=0;It<ut;It++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(tt,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(tt+It,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return K}let J={};J[n.TEXTURE_2D]=jt(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=jt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=jt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=jt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(Wr),Zt(!1),At(Gh),j(n.CULL_FACE),Oe(or);function j(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function xt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function kt(U,tt){return f[U]!==tt?(n.bindFramebuffer(U,tt),f[U]=tt,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=tt),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=tt),!0):!1}function Dt(U,tt){let ut=u,wt=!1;if(U){ut=d.get(tt),ut===void 0&&(ut=[],d.set(tt,ut));let st=U.textures;if(ut.length!==st.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let K=0,It=st.length;K<It;K++)ut[K]=n.COLOR_ATTACHMENT0+K;ut.length=st.length,wt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,wt=!0);wt&&n.drawBuffers(ut)}function re(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let sn={[vr]:n.FUNC_ADD,[Uf]:n.FUNC_SUBTRACT,[Nf]:n.FUNC_REVERSE_SUBTRACT};sn[Ff]=n.MIN,sn[Of]=n.MAX;let L={[Bf]:n.ZERO,[kf]:n.ONE,[zf]:n.SRC_COLOR,[rc]:n.SRC_ALPHA,[qf]:n.SRC_ALPHA_SATURATE,[Wf]:n.DST_COLOR,[Hf]:n.DST_ALPHA,[Vf]:n.ONE_MINUS_SRC_COLOR,[sc]:n.ONE_MINUS_SRC_ALPHA,[Xf]:n.ONE_MINUS_DST_COLOR,[Gf]:n.ONE_MINUS_DST_ALPHA,[Yf]:n.CONSTANT_COLOR,[Zf]:n.ONE_MINUS_CONSTANT_COLOR,[Jf]:n.CONSTANT_ALPHA,[$f]:n.ONE_MINUS_CONSTANT_ALPHA};function Oe(U,tt,ut,wt,st,K,It,ne,Be,ve){if(U===or){x===!0&&(xt(n.BLEND),x=!1);return}if(x===!1&&(j(n.BLEND),x=!0),U!==Lf){if(U!==m||ve!==w){if((p!==vr||y!==vr)&&(n.blendEquation(n.FUNC_ADD),p=vr,y=vr),ve)switch(U){case Gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case es:n.blendFunc(n.ONE,n.ONE);break;case Wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,b=null,A=null,E=null,R.set(0,0,0),D=0,m=U,w=ve}return}st=st||tt,K=K||ut,It=It||wt,(tt!==p||st!==y)&&(n.blendEquationSeparate(sn[tt],sn[st]),p=tt,y=st),(ut!==_||wt!==b||K!==A||It!==E)&&(n.blendFuncSeparate(L[ut],L[wt],L[K],L[It]),_=ut,b=wt,A=K,E=It),(ne.equals(R)===!1||Be!==D)&&(n.blendColor(ne.r,ne.g,ne.b,Be),R.copy(ne),D=Be),m=U,w=!1}function Kt(U,tt){U.side===cn?xt(n.CULL_FACE):j(n.CULL_FACE);let ut=U.side===bn;tt&&(ut=!ut),Zt(ut),U.blending===Gr&&U.transparent===!1?Oe(or):Oe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let wt=U.stencilWrite;o.setTest(wt),wt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Lt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(U){v!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),v=U)}function At(U){U!==If?(j(n.CULL_FACE),U!==P&&(U===Gh?n.cullFace(n.BACK):U===Pf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xt(n.CULL_FACE),P=U}function be(U){U!==N&&(X&&n.lineWidth(U),N=U)}function Lt(U,tt,ut){U?(j(n.POLYGON_OFFSET_FILL),(B!==tt||H!==ut)&&(n.polygonOffset(tt,ut),B=tt,H=ut)):xt(n.POLYGON_OFFSET_FILL)}function se(U){U?j(n.SCISSOR_TEST):xt(n.SCISSOR_TEST)}function Ke(U){U===void 0&&(U=n.TEXTURE0+q-1),lt!==U&&(n.activeTexture(U),lt=U)}function en(U,tt,ut){ut===void 0&&(lt===null?ut=n.TEXTURE0+q-1:ut=lt);let wt=pt[ut];wt===void 0&&(wt={type:void 0,texture:void 0},pt[ut]=wt),(wt.type!==U||wt.texture!==tt)&&(lt!==ut&&(n.activeTexture(ut),lt=ut),n.bindTexture(U,tt||J[U]),wt.type=U,wt.texture=tt)}function C(){let U=pt[lt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{n.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{n.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{n.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{n.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function at(){try{n.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(U){Mt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),Mt.copy(U))}function Yt(U){Ce.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Ce.copy(U))}function Ut(U,tt){let ut=l.get(tt);ut===void 0&&(ut=new WeakMap,l.set(tt,ut));let wt=ut.get(U);wt===void 0&&(wt=n.getUniformBlockIndex(tt,U.name),ut.set(U,wt))}function mt(U,tt){let wt=l.get(tt).get(U);c.get(tt)!==wt&&(n.uniformBlockBinding(tt,wt,U.__bindingPointIndex),c.set(tt,wt))}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},lt=null,pt={},f={},d=new WeakMap,u=[],g=null,x=!1,m=null,p=null,_=null,b=null,y=null,A=null,E=null,R=new Qt(0,0,0),D=0,w=!1,v=null,P=null,N=null,B=null,H=null,Mt.set(0,0,n.canvas.width,n.canvas.height),Ce.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:j,disable:xt,bindFramebuffer:kt,drawBuffers:Dt,useProgram:re,setBlending:Oe,setMaterial:Kt,setFlipSided:Zt,setCullFace:At,setLineWidth:be,setPolygonOffset:Lt,setScissorTest:se,activeTexture:Ke,bindTexture:en,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:Bt,texImage3D:at,updateUBOMapping:Ut,uniformBlockBinding:mt,texStorage2D:ct,texStorage3D:Rt,texSubImage2D:$,texSubImage3D:nt,compressedTexSubImage2D:Z,compressedTexSubImage3D:Nt,scissor:_t,viewport:Yt,reset:Vt}}function M_(n,t,e,i,r,s,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vt,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return u?new OffscreenCanvas(C,M):Vs("canvas")}function x(C,M,k){let $=1,nt=en(C);if((nt.width>k||nt.height>k)&&($=k/Math.max(nt.width,nt.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor($*nt.width),Nt=Math.floor($*nt.height);f===void 0&&(f=g(Z,Nt));let ct=M?g(Z,Nt):f;return ct.width=Z,ct.height=Nt,ct.getContext("2d").drawImage(C,0,0,Z,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Z+"x"+Nt+")."),ct}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(C,M,k,$,nt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=M;if(M===n.RED&&(k===n.FLOAT&&(Z=n.R32F),k===n.HALF_FLOAT&&(Z=n.R16F),k===n.UNSIGNED_BYTE&&(Z=n.R8)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.R8UI),k===n.UNSIGNED_SHORT&&(Z=n.R16UI),k===n.UNSIGNED_INT&&(Z=n.R32UI),k===n.BYTE&&(Z=n.R8I),k===n.SHORT&&(Z=n.R16I),k===n.INT&&(Z=n.R32I)),M===n.RG&&(k===n.FLOAT&&(Z=n.RG32F),k===n.HALF_FLOAT&&(Z=n.RG16F),k===n.UNSIGNED_BYTE&&(Z=n.RG8)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RG8UI),k===n.UNSIGNED_SHORT&&(Z=n.RG16UI),k===n.UNSIGNED_INT&&(Z=n.RG32UI),k===n.BYTE&&(Z=n.RG8I),k===n.SHORT&&(Z=n.RG16I),k===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),k===n.UNSIGNED_INT&&(Z=n.RGB32UI),k===n.BYTE&&(Z=n.RGB8I),k===n.SHORT&&(Z=n.RGB16I),k===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),k===n.UNSIGNED_INT&&(Z=n.RGBA32UI),k===n.BYTE&&(Z=n.RGBA8I),k===n.SHORT&&(Z=n.RGBA16I),k===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),M===n.RGBA){let Nt=nt?Ro:Ee.getTransfer($);k===n.FLOAT&&(Z=n.RGBA32F),k===n.HALF_FLOAT&&(Z=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Z=Nt===ze?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(C,M){let k;return C?M===null||M===wr||M===Qs?k=n.DEPTH24_STENCIL8:M===ki?k=n.DEPTH32F_STENCIL8:M===js&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===wr||M===Qs?k=n.DEPTH_COMPONENT24:M===ki?k=n.DEPTH_COMPONENT32F:M===js&&(k=n.DEPTH_COMPONENT16),k}function A(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Hn&&C.minFilter!==Nn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function E(C){let M=C.target;M.removeEventListener("dispose",E),D(M),M.isVideoTexture&&h.delete(M)}function R(C){let M=C.target;M.removeEventListener("dispose",R),v(M)}function D(C){let M=i.get(C);if(M.__webglInit===void 0)return;let k=C.source,$=d.get(k);if($){let nt=$[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&w(C),Object.keys($).length===0&&d.delete(k)}i.remove(C)}function w(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let k=C.source,$=d.get(k);delete $[M.__cacheKey],a.memory.textures--}function v(C){let M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let nt=0;nt<M.__webglFramebuffer[$].length;nt++)n.deleteFramebuffer(M.__webglFramebuffer[$][nt]);else n.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)n.deleteFramebuffer(M.__webglFramebuffer[$]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=C.textures;for(let $=0,nt=k.length;$<nt;$++){let Z=i.get(k[$]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(k[$])}i.remove(C)}let P=0;function N(){P=0}function B(){let C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function H(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function q(C,M){let k=i.get(C);if(C.isVideoTexture&&se(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){let $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(k,C,M);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function X(C,M){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){J(k,C,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function W(C,M){let k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){J(k,C,M);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function G(C,M){let k=i.get(C);if(C.version>0&&k.__version!==C.version){j(k,C,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let lt={[Ui]:n.REPEAT,[xr]:n.CLAMP_TO_EDGE,[oc]:n.MIRRORED_REPEAT},pt={[Hn]:n.NEAREST,[od]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[Zc]:n.LINEAR_MIPMAP_NEAREST,[di]:n.LINEAR_MIPMAP_LINEAR},St={[hd]:n.NEVER,[gd]:n.ALWAYS,[ud]:n.LESS,[eu]:n.LEQUAL,[fd]:n.EQUAL,[md]:n.GEQUAL,[dd]:n.GREATER,[pd]:n.NOTEQUAL};function ee(C,M){if(M.type===ki&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Nn||M.magFilter===Zc||M.magFilter===sa||M.magFilter===di||M.minFilter===Nn||M.minFilter===Zc||M.minFilter===sa||M.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,lt[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,lt[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,lt[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,pt[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,pt[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,St[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Hn||M.minFilter!==sa&&M.minFilter!==di||M.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Mt(C,M){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",E));let $=M.source,nt=d.get($);nt===void 0&&(nt={},d.set($,nt));let Z=H(M);if(Z!==C.__cacheKey){nt[Z]===void 0&&(nt[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),nt[Z].usedTimes++;let Nt=nt[C.__cacheKey];Nt!==void 0&&(nt[C.__cacheKey].usedTimes--,Nt.usedTimes===0&&w(M)),C.__cacheKey=Z,C.__webglTexture=nt[Z].texture}return k}function Ce(C,M,k){return Math.floor(Math.floor(C/k)/M)}function jt(C,M,k,$){let Z=C.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,$,M.data);else{Z.sort((at,_t)=>at.start-_t.start);let Nt=0;for(let at=1;at<Z.length;at++){let _t=Z[Nt],Yt=Z[at],Ut=_t.start+_t.count,mt=Ce(Yt.start,M.width,4),Vt=Ce(_t.start,M.width,4);Yt.start<=Ut+1&&mt===Vt&&Ce(Yt.start+Yt.count-1,M.width,4)===mt?_t.count=Math.max(_t.count,Yt.start+Yt.count-_t.start):(++Nt,Z[Nt]=Yt)}Z.length=Nt+1;let ct=n.getParameter(n.UNPACK_ROW_LENGTH),Rt=n.getParameter(n.UNPACK_SKIP_PIXELS),Bt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let at=0,_t=Z.length;at<_t;at++){let Yt=Z[at],Ut=Math.floor(Yt.start/4),mt=Math.ceil(Yt.count/4),Vt=Ut%M.width,U=Math.floor(Ut/M.width),tt=mt,ut=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,U),e.texSubImage2D(n.TEXTURE_2D,0,Vt,U,tt,ut,k,$,M.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ct),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Bt)}}function J(C,M,k){let $=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=n.TEXTURE_3D);let nt=Mt(C,M),Z=M.source;e.bindTexture($,C.__webglTexture,n.TEXTURE0+k);let Nt=i.get(Z);if(Z.version!==Nt.__version||nt===!0){e.activeTexture(n.TEXTURE0+k);let ct=Ee.getPrimaries(Ee.workingColorSpace),Rt=M.colorSpace===cr?null:Ee.getPrimaries(M.colorSpace),Bt=M.colorSpace===cr||ct===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let at=x(M.image,!1,r.maxTextureSize);at=Ke(M,at);let _t=s.convert(M.format,M.colorSpace),Yt=s.convert(M.type),Ut=b(M.internalFormat,_t,Yt,M.colorSpace,M.isVideoTexture);ee($,M);let mt,Vt=M.mipmaps,U=M.isVideoTexture!==!0,tt=Nt.__version===void 0||nt===!0,ut=Z.dataReady,wt=A(M,at);if(M.isDepthTexture)Ut=y(M.format===to,M.type),tt&&(U?e.texStorage2D(n.TEXTURE_2D,1,Ut,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Ut,at.width,at.height,0,_t,Yt,null));else if(M.isDataTexture)if(Vt.length>0){U&&tt&&e.texStorage2D(n.TEXTURE_2D,wt,Ut,Vt[0].width,Vt[0].height);for(let st=0,K=Vt.length;st<K;st++)mt=Vt[st],U?ut&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,mt.width,mt.height,_t,Yt,mt.data):e.texImage2D(n.TEXTURE_2D,st,Ut,mt.width,mt.height,0,_t,Yt,mt.data);M.generateMipmaps=!1}else U?(tt&&e.texStorage2D(n.TEXTURE_2D,wt,Ut,at.width,at.height),ut&&jt(M,at,_t,Yt)):e.texImage2D(n.TEXTURE_2D,0,Ut,at.width,at.height,0,_t,Yt,at.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){U&&tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Ut,Vt[0].width,Vt[0].height,at.depth);for(let st=0,K=Vt.length;st<K;st++)if(mt=Vt[st],M.format!==pi)if(_t!==null)if(U){if(ut)if(M.layerUpdates.size>0){let It=cu(mt.width,mt.height,M.format,M.type);for(let ne of M.layerUpdates){let Be=mt.data.subarray(ne*It/mt.data.BYTES_PER_ELEMENT,(ne+1)*It/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,ne,mt.width,mt.height,1,_t,Be)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,mt.width,mt.height,at.depth,_t,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,Ut,mt.width,mt.height,at.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,mt.width,mt.height,at.depth,_t,Yt,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,Ut,mt.width,mt.height,at.depth,0,_t,Yt,mt.data)}else{U&&tt&&e.texStorage2D(n.TEXTURE_2D,wt,Ut,Vt[0].width,Vt[0].height);for(let st=0,K=Vt.length;st<K;st++)mt=Vt[st],M.format!==pi?_t!==null?U?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,mt.width,mt.height,_t,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,st,Ut,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ut&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,mt.width,mt.height,_t,Yt,mt.data):e.texImage2D(n.TEXTURE_2D,st,Ut,mt.width,mt.height,0,_t,Yt,mt.data)}else if(M.isDataArrayTexture)if(U){if(tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Ut,at.width,at.height,at.depth),ut)if(M.layerUpdates.size>0){let st=cu(at.width,at.height,M.format,M.type);for(let K of M.layerUpdates){let It=at.data.subarray(K*st/at.data.BYTES_PER_ELEMENT,(K+1)*st/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,at.width,at.height,1,_t,Yt,It)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,_t,Yt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,at.width,at.height,at.depth,0,_t,Yt,at.data);else if(M.isData3DTexture)U?(tt&&e.texStorage3D(n.TEXTURE_3D,wt,Ut,at.width,at.height,at.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,_t,Yt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,at.width,at.height,at.depth,0,_t,Yt,at.data);else if(M.isFramebufferTexture){if(tt)if(U)e.texStorage2D(n.TEXTURE_2D,wt,Ut,at.width,at.height);else{let st=at.width,K=at.height;for(let It=0;It<wt;It++)e.texImage2D(n.TEXTURE_2D,It,Ut,st,K,0,_t,Yt,null),st>>=1,K>>=1}}else if(Vt.length>0){if(U&&tt){let st=en(Vt[0]);e.texStorage2D(n.TEXTURE_2D,wt,Ut,st.width,st.height)}for(let st=0,K=Vt.length;st<K;st++)mt=Vt[st],U?ut&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,_t,Yt,mt):e.texImage2D(n.TEXTURE_2D,st,Ut,_t,Yt,mt);M.generateMipmaps=!1}else if(U){if(tt){let st=en(at);e.texStorage2D(n.TEXTURE_2D,wt,Ut,st.width,st.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Yt,at)}else e.texImage2D(n.TEXTURE_2D,0,Ut,_t,Yt,at);m(M)&&p($),Nt.__version=Z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function j(C,M,k){if(M.image.length!==6)return;let $=Mt(C,M),nt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+k);let Z=i.get(nt);if(nt.version!==Z.__version||$===!0){e.activeTexture(n.TEXTURE0+k);let Nt=Ee.getPrimaries(Ee.workingColorSpace),ct=M.colorSpace===cr?null:Ee.getPrimaries(M.colorSpace),Rt=M.colorSpace===cr||Nt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Bt=M.isCompressedTexture||M.image[0].isCompressedTexture,at=M.image[0]&&M.image[0].isDataTexture,_t=[];for(let K=0;K<6;K++)!Bt&&!at?_t[K]=x(M.image[K],!0,r.maxCubemapSize):_t[K]=at?M.image[K].image:M.image[K],_t[K]=Ke(M,_t[K]);let Yt=_t[0],Ut=s.convert(M.format,M.colorSpace),mt=s.convert(M.type),Vt=b(M.internalFormat,Ut,mt,M.colorSpace),U=M.isVideoTexture!==!0,tt=Z.__version===void 0||$===!0,ut=nt.dataReady,wt=A(M,Yt);ee(n.TEXTURE_CUBE_MAP,M);let st;if(Bt){U&&tt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Vt,Yt.width,Yt.height);for(let K=0;K<6;K++){st=_t[K].mipmaps;for(let It=0;It<st.length;It++){let ne=st[It];M.format!==pi?Ut!==null?U?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,It,0,0,ne.width,ne.height,Ut,ne.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,It,Vt,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,It,0,0,ne.width,ne.height,Ut,mt,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,It,Vt,ne.width,ne.height,0,Ut,mt,ne.data)}}}else{if(st=M.mipmaps,U&&tt){st.length>0&&wt++;let K=en(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Vt,K.width,K.height)}for(let K=0;K<6;K++)if(at){U?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,_t[K].width,_t[K].height,Ut,mt,_t[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,_t[K].width,_t[K].height,0,Ut,mt,_t[K].data);for(let It=0;It<st.length;It++){let Be=st[It].image[K].image;U?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,It+1,0,0,Be.width,Be.height,Ut,mt,Be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,It+1,Vt,Be.width,Be.height,0,Ut,mt,Be.data)}}else{U?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ut,mt,_t[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Vt,Ut,mt,_t[K]);for(let It=0;It<st.length;It++){let ne=st[It];U?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,It+1,0,0,Ut,mt,ne.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,It+1,Vt,Ut,mt,ne.image[K])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),Z.__version=nt.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function xt(C,M,k,$,nt,Z){let Nt=s.convert(k.format,k.colorSpace),ct=s.convert(k.type),Rt=b(k.internalFormat,Nt,ct,k.colorSpace),Bt=i.get(M),at=i.get(k);if(at.__renderTarget=M,!Bt.__hasExternalTextures){let _t=Math.max(1,M.width>>Z),Yt=Math.max(1,M.height>>Z);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,Z,Rt,_t,Yt,M.depth,0,Nt,ct,null):e.texImage2D(nt,Z,Rt,_t,Yt,0,Nt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Lt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,nt,at.__webglTexture,0,be(M)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,nt,at.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function kt(C,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let $=M.depthTexture,nt=$&&$.isDepthTexture?$.type:null,Z=y(M.stencilBuffer,nt),Nt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=be(M);Lt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct,Z,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct,Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,C)}else{let $=M.textures;for(let nt=0;nt<$.length;nt++){let Z=$[nt],Nt=s.convert(Z.format,Z.colorSpace),ct=s.convert(Z.type),Rt=b(Z.internalFormat,Nt,ct,Z.colorSpace),Bt=be(M);k&&Lt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,Rt,M.width,M.height):Lt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Bt,Rt,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Rt,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);let nt=$.__webglTexture,Z=be(M);if(M.depthTexture.format===zs)Lt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(M.depthTexture.format===to)Lt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function re(C){let M=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let $=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){let nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",nt)};$.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=$}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let $=C.texture.mipmaps;$&&$.length>0?Dt(M.__webglFramebuffer[0],C):Dt(M.__webglFramebuffer,C)}else if(k){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=n.createRenderbuffer(),kt(M.__webglDepthbuffer[$],C,!1);else{let nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Z)}}else{let $=C.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),kt(M.__webglDepthbuffer,C,!1);else{let nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function sn(C,M,k){let $=i.get(C);M!==void 0&&xt($.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&re(C)}function L(C){let M=C.texture,k=i.get(C),$=i.get(M);C.addEventListener("dispose",R);let nt=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Nt=nt.length>1;if(Nt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=M.version,a.memory.textures++),Z){k.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[ct]=[];for(let Rt=0;Rt<M.mipmaps.length;Rt++)k.__webglFramebuffer[ct][Rt]=n.createFramebuffer()}else k.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)k.__webglFramebuffer[ct]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let ct=0,Rt=nt.length;ct<Rt;ct++){let Bt=i.get(nt[ct]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Lt(C)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ct=0;ct<nt.length;ct++){let Rt=nt[ct];k.__webglColorRenderbuffer[ct]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ct]);let Bt=s.convert(Rt.format,Rt.colorSpace),at=s.convert(Rt.type),_t=b(Rt.internalFormat,Bt,at,Rt.colorSpace,C.isXRRenderTarget===!0),Yt=be(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,_t,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ct,n.RENDERBUFFER,k.__webglColorRenderbuffer[ct])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),kt(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ee(n.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps&&M.mipmaps.length>0)for(let Rt=0;Rt<M.mipmaps.length;Rt++)xt(k.__webglFramebuffer[ct][Rt],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Rt);else xt(k.__webglFramebuffer[ct],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let ct=0,Rt=nt.length;ct<Rt;ct++){let Bt=nt[ct],at=i.get(Bt),_t=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_t=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,at.__webglTexture),ee(_t,Bt),xt(k.__webglFramebuffer,C,Bt,n.COLOR_ATTACHMENT0+ct,_t,0),m(Bt)&&p(_t)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ct,$.__webglTexture),ee(ct,M),M.mipmaps&&M.mipmaps.length>0)for(let Rt=0;Rt<M.mipmaps.length;Rt++)xt(k.__webglFramebuffer[Rt],C,M,n.COLOR_ATTACHMENT0,ct,Rt);else xt(k.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,ct,0);m(M)&&p(ct),e.unbindTexture()}C.depthBuffer&&re(C)}function Oe(C){let M=C.textures;for(let k=0,$=M.length;k<$;k++){let nt=M[k];if(m(nt)){let Z=_(C),Nt=i.get(nt).__webglTexture;e.bindTexture(Z,Nt),p(Z),e.unbindTexture()}}}let Kt=[],Zt=[];function At(C){if(C.samples>0){if(Lt(C)===!1){let M=C.textures,k=C.width,$=C.height,nt=n.COLOR_BUFFER_BIT,Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(C),ct=M.length>1;if(ct)for(let Bt=0;Bt<M.length;Bt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Rt=C.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Bt=0;Bt<M.length;Bt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),ct){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);let at=i.get(M[Bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,k,$,0,0,k,$,nt,n.NEAREST),c===!0&&(Kt.length=0,Zt.length=0,Kt.push(n.COLOR_ATTACHMENT0+Bt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Kt.push(Z),Zt.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Zt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ct)for(let Bt=0;Bt<M.length;Bt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);let at=i.get(M[Bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Bt,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function be(C){return Math.min(r.maxSamples,C.samples)}function Lt(C){let M=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function se(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Ke(C,M){let k=C.colorSpace,$=C.format,nt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==Xr&&k!==cr&&(Ee.getTransfer(k)===ze?($!==pi||nt!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function en(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=X,this.setTexture3D=W,this.setTextureCube=G,this.rebindTextures=sn,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Lt}function b_(n,t){function e(i,r=cr){let s,a=Ee.getTransfer(r);if(i===ni)return n.UNSIGNED_BYTE;if(i===$c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$h)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yh)return n.BYTE;if(i===Zh)return n.SHORT;if(i===js)return n.UNSIGNED_SHORT;if(i===Jc)return n.INT;if(i===wr)return n.UNSIGNED_INT;if(i===ki)return n.FLOAT;if(i===Tr)return n.HALF_FLOAT;if(i===Kh)return n.ALPHA;if(i===jh)return n.RGB;if(i===pi)return n.RGBA;if(i===zs)return n.DEPTH_COMPONENT;if(i===to)return n.DEPTH_STENCIL;if(i===Qh)return n.RED;if(i===jc)return n.RED_INTEGER;if(i===tu)return n.RG;if(i===Qc)return n.RG_INTEGER;if(i===tl)return n.RGBA_INTEGER;if(i===oa||i===aa||i===ca||i===la)if(a===ze)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===oa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===oa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ca)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===nl||i===il||i===rl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===el)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===il)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===ol||i===al)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sl||i===ol)return a===ze?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===al)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===cl||i===ll||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===_l||i===vl||i===yl||i===Ml)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===cl)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_l)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vl)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ml)return a===ze?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===Sl||i===wl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===bl)return a===ze?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===El||i===Al||i===Cl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Tl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===El)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Cl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w_=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new an({vertexShader:S_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends nr{constructor(t,e){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,g=null,x=typeof XRWebGLBinding<"u",m=new Mu,p={},_=e.getContextAttributes(),b=null,y=null,A=[],E=[],R=new vt,D=null,w=new Mn;w.viewport=new ke;let v=new Mn;v.viewport=new ke;let P=[w,v],N=new Bc,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let j=A[J];return j===void 0&&(j=new Ws,A[J]=j),j.getTargetRaySpace()},this.getControllerGrip=function(J){let j=A[J];return j===void 0&&(j=new Ws,A[J]=j),j.getGripSpace()},this.getHand=function(J){let j=A[J];return j===void 0&&(j=new Ws,A[J]=j),j.getHandSpace()};function q(J){let j=E.indexOf(J.inputSource);if(j===-1)return;let xt=A[j];xt!==void 0&&(xt.update(J.inputSource,J.frame,l||a),xt.dispatchEvent({type:J.type,data:J.inputSource}))}function X(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",W);for(let J=0;J<A.length;J++){let j=E[J];j!==null&&(E[J]=null,A[J].disconnect(j))}B=null,H=null,m.reset();for(let J in p)delete p[J];t.setRenderTarget(b),u=null,d=null,f=null,r=null,y=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(b=t.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",X),r.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,kt=null,Dt=null;_.depth&&(Dt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=_.stencil?to:zs,kt=_.stencil?Qs:wr);let re={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(re),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new li(d.textureWidth,d.textureHeight,{format:pi,type:ni,depthTexture:new $r(d.textureWidth,d.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,e,xt),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new li(u.framebufferWidth,u.framebufferHeight,{format:pi,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),jt.setContext(r),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(J){for(let j=0;j<J.removed.length;j++){let xt=J.removed[j],kt=E.indexOf(xt);kt>=0&&(E[kt]=null,A[kt].disconnect(xt))}for(let j=0;j<J.added.length;j++){let xt=J.added[j],kt=E.indexOf(xt);if(kt===-1){for(let re=0;re<A.length;re++)if(re>=E.length){E.push(xt),kt=re;break}else if(E[re]===null){E[re]=xt,kt=re;break}if(kt===-1)break}let Dt=A[kt];Dt&&Dt.connect(xt)}}let G=new I,lt=new I;function pt(J,j,xt){G.setFromMatrixPosition(j.matrixWorld),lt.setFromMatrixPosition(xt.matrixWorld);let kt=G.distanceTo(lt),Dt=j.projectionMatrix.elements,re=xt.projectionMatrix.elements,sn=Dt[14]/(Dt[10]-1),L=Dt[14]/(Dt[10]+1),Oe=(Dt[9]+1)/Dt[5],Kt=(Dt[9]-1)/Dt[5],Zt=(Dt[8]-1)/Dt[0],At=(re[8]+1)/re[0],be=sn*Zt,Lt=sn*At,se=kt/(-Zt+At),Ke=se*-Zt;if(j.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ke),J.translateZ(se),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Dt[10]===-1)J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let en=sn+se,C=L+se,M=be-Ke,k=Lt+(kt-Ke),$=Oe*L/C*en,nt=Kt*L/C*en;J.projectionMatrix.makePerspective(M,k,$,nt,en,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function St(J,j){j===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(j.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let j=J.near,xt=J.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),N.near=v.near=w.near=j,N.far=v.far=w.far=xt,(B!==N.near||H!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,H=N.far),N.layers.mask=J.layers.mask|6,w.layers.mask=N.layers.mask&3,v.layers.mask=N.layers.mask&5;let kt=J.parent,Dt=N.cameras;St(N,kt);for(let re=0;re<Dt.length;re++)St(Dt[re],kt);Dt.length===2?pt(N,w,v):N.projectionMatrix.copy(w.projectionMatrix),ee(J,N,kt)};function ee(J,j,xt){xt===null?J.matrix.copy(j.matrixWorld):(J.matrix.copy(xt.matrixWorld),J.matrix.invert(),J.matrix.multiply(j.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(j.projectionMatrix),J.projectionMatrixInverse.copy(j.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=lc*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(J){return p[J]};let Mt=null;function Ce(J,j){if(h=j.getViewerPose(l||a),g=j,h!==null){let xt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let kt=!1;xt.length!==N.cameras.length&&(N.cameras.length=0,kt=!0);for(let L=0;L<xt.length;L++){let Oe=xt[L],Kt=null;if(u!==null)Kt=u.getViewport(Oe);else{let At=f.getViewSubImage(d,Oe);Kt=At.viewport,L===0&&(t.setRenderTargetTextures(y,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(y))}let Zt=P[L];Zt===void 0&&(Zt=new Mn,Zt.layers.enable(L),Zt.viewport=new ke,P[L]=Zt),Zt.matrix.fromArray(Oe.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Oe.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),L===0&&(N.matrix.copy(Zt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),kt===!0&&N.cameras.push(Zt)}let Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let L=f.getDepthInformation(xt[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(Dt&&Dt.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let L=0;L<xt.length;L++){let Oe=xt[L].camera;if(Oe){let Kt=p[Oe];Kt||(Kt=new Ho,p[Oe]=Kt);let Zt=f.getCameraImage(Oe);Kt.sourceTexture=Zt}}}}for(let xt=0;xt<A.length;xt++){let kt=E[xt],Dt=A[xt];kt!==null&&Dt!==void 0&&Dt.update(kt,j,l||a)}Mt&&Mt(J,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}let jt=new qd;jt.setAnimationLoop(Ce),this.setAnimationLoop=function(J){Mt=J},this.dispose=function(){}}},os=new ti,T_=new Ge;function E_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ru(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=t.get(p),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,os.copy(y),os.x*=-1,os.y*=-1,os.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),m.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(os)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function A_(n,t,e,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,b){let y=b.program;i.uniformBlockBinding(_,y)}function l(_,b){let y=r[_.id];y===void 0&&(g(_),y=h(_),r[_.id]=y,_.addEventListener("dispose",m));let A=b.program;i.updateUBOMapping(_,A);let E=t.render.frame;s[_.id]!==E&&(d(_),s[_.id]=E)}function h(_){let b=f();_.__bindingPointIndex=b;let y=n.createBuffer(),A=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,A,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,y),y}function f(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=r[_.id],y=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let E=0,R=y.length;E<R;E++){let D=Array.isArray(y[E])?y[E]:[y[E]];for(let w=0,v=D.length;w<v;w++){let P=D[w];if(u(P,E,w,A)===!0){let N=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],H=0;for(let q=0;q<B.length;q++){let X=B[q],W=x(X);typeof X=="number"||typeof X=="boolean"?(P.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,N+H,P.__data)):X.isMatrix3?(P.__data[0]=X.elements[0],P.__data[1]=X.elements[1],P.__data[2]=X.elements[2],P.__data[3]=0,P.__data[4]=X.elements[3],P.__data[5]=X.elements[4],P.__data[6]=X.elements[5],P.__data[7]=0,P.__data[8]=X.elements[6],P.__data[9]=X.elements[7],P.__data[10]=X.elements[8],P.__data[11]=0):(X.toArray(P.__data,H),H+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,b,y,A){let E=_.value,R=b+"_"+y;if(A[R]===void 0)return typeof E=="number"||typeof E=="boolean"?A[R]=E:A[R]=E.clone(),!0;{let D=A[R];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return A[R]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function g(_){let b=_.uniforms,y=0,A=16;for(let R=0,D=b.length;R<D;R++){let w=Array.isArray(b[R])?b[R]:[b[R]];for(let v=0,P=w.length;v<P;v++){let N=w[v],B=Array.isArray(N.value)?N.value:[N.value];for(let H=0,q=B.length;H<q;H++){let X=B[H],W=x(X),G=y%A,lt=G%W.boundary,pt=G+lt;y+=lt,pt!==0&&A-pt<W.storage&&(y+=A-pt),N.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=W.storage}}}let E=y%A;return E>0&&(y+=A-E),_.__size=y,_.__cache={},this}function x(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){let b=_.target;b.removeEventListener("dispose",m);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Ll=class{constructor(t={}){let{canvas:e=xd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=An;let E=0,R=0,D=null,w=-1,v=null,P=new ke,N=new ke,B=null,H=new Qt(0),q=0,X=e.width,W=e.height,G=1,lt=null,pt=null,St=new ke(0,0,X,W),ee=new ke(0,0,X,W),Mt=!1,Ce=new qs,jt=!1,J=!1,j=new Ge,xt=new I,kt=new ke,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function sn(){return D===null?G:1}let L=i;function Oe(S,F){return e.getContext(S,F)}try{let S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",st,!1),L===null){let F="webgl2";if(L=Oe(F,S),L===null)throw Oe(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Kt,Zt,At,be,Lt,se,Ke,en,C,M,k,$,nt,Z,Nt,ct,Rt,Bt,at,_t,Yt,Ut,mt,Vt;function U(){Kt=new X1(L),Kt.init(),Ut=new b_(L,Kt),Zt=new B1(L,Kt,t,Ut),At=new y_(L,Kt),Zt.reversedDepthBuffer&&d&&At.buffers.depth.setReversed(!0),be=new Z1(L),Lt=new a_,se=new M_(L,Kt,At,Lt,Zt,Ut,be),Ke=new z1(y),en=new W1(y),C=new tm(L),mt=new F1(L,C),M=new q1(L,C,be,mt),k=new $1(L,M,C,be),at=new J1(L,Zt,se),ct=new k1(Lt),$=new o_(y,Ke,en,Kt,Zt,mt,ct),nt=new E_(y,Lt),Z=new l_,Nt=new m_(Kt),Bt=new N1(y,Ke,en,At,k,u,c),Rt=new __(y,k,Zt),Vt=new A_(L,be,Zt,At),_t=new O1(L,Kt,be),Yt=new Y1(L,Kt,be),be.programs=$.programs,y.capabilities=Zt,y.extensions=Kt,y.properties=Lt,y.renderLists=Z,y.shadowMap=Rt,y.state=At,y.info=be}U();let tt=new bu(y,L);this.xr=tt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let S=Kt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Kt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize(X,W,!1))},this.getSize=function(S){return S.set(X,W)},this.setSize=function(S,F,z=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=S,W=F,e.width=Math.floor(S*G),e.height=Math.floor(F*G),z===!0&&(e.style.width=S+"px",e.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(X*G,W*G).floor()},this.setDrawingBufferSize=function(S,F,z){X=S,W=F,G=z,e.width=Math.floor(S*z),e.height=Math.floor(F*z),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(St)},this.setViewport=function(S,F,z,V){S.isVector4?St.set(S.x,S.y,S.z,S.w):St.set(S,F,z,V),At.viewport(P.copy(St).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(ee)},this.setScissor=function(S,F,z,V){S.isVector4?ee.set(S.x,S.y,S.z,S.w):ee.set(S,F,z,V),At.scissor(N.copy(ee).multiplyScalar(G).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(S){At.setScissorTest(Mt=S)},this.setOpaqueSort=function(S){lt=S},this.setTransparentSort=function(S){pt=S},this.getClearColor=function(S){return S.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,z=!0){let V=0;if(S){let O=!1;if(D!==null){let rt=D.texture.format;O=rt===tl||rt===Qc||rt===jc}if(O){let rt=D.texture.type,gt=rt===ni||rt===wr||rt===js||rt===Qs||rt===$c||rt===Kc,Tt=Bt.getClearColor(),Et=Bt.getClearAlpha(),zt=Tt.r,Jt=Tt.g,Ht=Tt.b;gt?(g[0]=zt,g[1]=Jt,g[2]=Ht,g[3]=Et,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=zt,x[1]=Jt,x[2]=Ht,x[3]=Et,L.clearBufferiv(L.COLOR,0,x))}else V|=L.COLOR_BUFFER_BIT}F&&(V|=L.DEPTH_BUFFER_BIT),z&&(V|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),Bt.dispose(),Z.dispose(),Nt.dispose(),Lt.dispose(),Ke.dispose(),en.dispose(),k.dispose(),mt.dispose(),Vt.dispose(),$.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",si),tt.removeEventListener("sessionend",Aa),it.stop()};function ut(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=be.autoReset,F=Rt.enabled,z=Rt.autoUpdate,V=Rt.needsUpdate,O=Rt.type;U(),be.autoReset=S,Rt.enabled=F,Rt.autoUpdate=z,Rt.needsUpdate=V,Rt.type=O}function st(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function K(S){let F=S.target;F.removeEventListener("dispose",K),It(F)}function It(S){ne(S),Lt.remove(S)}function ne(S){let F=Lt.get(S).programs;F!==void 0&&(F.forEach(function(z){$.releaseProgram(z)}),S.isShaderMaterial&&$.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,z,V,O,rt){F===null&&(F=Dt);let gt=O.isMesh&&O.matrixWorld.determinant()<0,Tt=Ue(S,F,z,V,O);At.setMaterial(V,gt);let Et=z.index,zt=1;if(V.wireframe===!0){if(Et=M.getWireframeAttribute(z),Et===void 0)return;zt=2}let Jt=z.drawRange,Ht=z.attributes.position,fe=Jt.start*zt,Ie=(Jt.start+Jt.count)*zt;rt!==null&&(fe=Math.max(fe,rt.start*zt),Ie=Math.min(Ie,(rt.start+rt.count)*zt)),Et!==null?(fe=Math.max(fe,0),Ie=Math.min(Ie,Et.count)):Ht!=null&&(fe=Math.max(fe,0),Ie=Math.min(Ie,Ht.count));let je=Ie-fe;if(je<0||je===1/0)return;mt.setup(O,V,Tt,z,Et);let Pe,Te=_t;if(Et!==null&&(Pe=C.get(Et),Te=Yt,Te.setIndex(Pe)),O.isMesh)V.wireframe===!0?(At.setLineWidth(V.wireframeLinewidth*sn()),Te.setMode(L.LINES)):Te.setMode(L.TRIANGLES);else if(O.isLine){let Gt=V.linewidth;Gt===void 0&&(Gt=1),At.setLineWidth(Gt*sn()),O.isLineSegments?Te.setMode(L.LINES):O.isLineLoop?Te.setMode(L.LINE_LOOP):Te.setMode(L.LINE_STRIP)}else O.isPoints?Te.setMode(L.POINTS):O.isSprite&&Te.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Hs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))Te.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Gt=O._multiDrawStarts,Qe=O._multiDrawCounts,de=O._multiDrawCount,on=Et?C.get(Et).bytesPerElement:1,_i=Lt.get(V).currentProgram.getUniforms();for(let Xe=0;Xe<de;Xe++)_i.setValue(L,"_gl_DrawID",Xe),Te.render(Gt[Xe]/on,Qe[Xe])}else if(O.isInstancedMesh)Te.renderInstances(fe,je,O.count);else if(z.isInstancedBufferGeometry){let Gt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Qe=Math.min(z.instanceCount,Gt);Te.renderInstances(fe,je,Qe)}else Te.render(fe,je)};function Be(S,F,z){S.transparent===!0&&S.side===cn&&S.forceSinglePass===!1?(S.side=bn,S.needsUpdate=!0,Se(S,F,z),S.side=er,S.needsUpdate=!0,Se(S,F,z),S.side=cn):Se(S,F,z)}this.compile=function(S,F,z=null){z===null&&(z=S),p=Nt.get(z),p.init(F),b.push(p),z.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),S!==z&&S.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let V=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let rt=O.material;if(rt)if(Array.isArray(rt))for(let gt=0;gt<rt.length;gt++){let Tt=rt[gt];Be(Tt,z,O),V.add(Tt)}else Be(rt,z,O),V.add(rt)}),p=b.pop(),V},this.compileAsync=function(S,F,z=null){let V=this.compile(S,F,z);return new Promise(O=>{function rt(){if(V.forEach(function(gt){Lt.get(gt).currentProgram.isReady()&&V.delete(gt)}),V.size===0){O(S);return}setTimeout(rt,10)}Kt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ve=null;function wn(S){ve&&ve(S)}function si(){it.stop()}function Aa(){it.start()}let it=new qd;it.setAnimationLoop(wn),typeof self<"u"&&it.setContext(self),this.setAnimationLoop=function(S){ve=S,tt.setAnimationLoop(S),S===null?it.stop():it.start()},tt.addEventListener("sessionstart",si),tt.addEventListener("sessionend",Aa),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(F),F=tt.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,F,D),p=Nt.get(S,b.length),p.init(F),b.push(p),j.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Ce.setFromProjectionMatrix(j,wi,F.reversedDepth),J=this.localClippingEnabled,jt=ct.init(this.clippingPlanes,J),m=Z.get(S,_.length),m.init(),_.push(m),tt.enabled===!0&&tt.isPresenting===!0){let rt=y.xr.getDepthSensingMesh();rt!==null&&et(rt,F,-1/0,y.sortObjects)}et(S,F,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(lt,pt),re=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,re&&Bt.addToRenderList(m,S),this.info.render.frame++,jt===!0&&ct.beginShadows();let z=p.state.shadowsArray;Rt.render(z,S,F),jt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){let rt=F.cameras;if(O.length>0)for(let gt=0,Tt=rt.length;gt<Tt;gt++){let Et=rt[gt];le(V,O,S,Et)}re&&Bt.render(S);for(let gt=0,Tt=rt.length;gt<Tt;gt++){let Et=rt[gt];Re(m,S,Et,Et.viewport)}}else O.length>0&&le(V,O,S,F),re&&Bt.render(S),Re(m,S,F);D!==null&&R===0&&(se.updateMultisampleRenderTarget(D),se.updateRenderTargetMipmap(D)),S.isScene===!0&&S.onAfterRender(y,S,F),mt.resetDefaultState(),w=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],jt===!0&&ct.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function et(S,F,z,V){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Ce.intersectsSprite(S)){V&&kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(j);let gt=k.update(S),Tt=S.material;Tt.visible&&m.push(S,gt,Tt,z,kt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Ce.intersectsObject(S))){let gt=k.update(S),Tt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),kt.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),kt.copy(gt.boundingSphere.center)),kt.applyMatrix4(S.matrixWorld).applyMatrix4(j)),Array.isArray(Tt)){let Et=gt.groups;for(let zt=0,Jt=Et.length;zt<Jt;zt++){let Ht=Et[zt],fe=Tt[Ht.materialIndex];fe&&fe.visible&&m.push(S,gt,fe,z,kt.z,Ht)}}else Tt.visible&&m.push(S,gt,Tt,z,kt.z,null)}}let rt=S.children;for(let gt=0,Tt=rt.length;gt<Tt;gt++)et(rt[gt],F,z,V)}function Re(S,F,z,V){let O=S.opaque,rt=S.transmissive,gt=S.transparent;p.setupLightsView(z),jt===!0&&ct.setGlobalState(y.clippingPlanes,z),V&&At.viewport(P.copy(V)),O.length>0&&ft(O,F,z),rt.length>0&&ft(rt,F,z),gt.length>0&&ft(gt,F,z),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function le(S,F,z,V){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new li(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?Tr:ni,minFilter:di,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));let rt=p.state.transmissionRenderTarget[V.id],gt=V.viewport||P;rt.setSize(gt.z*y.transmissionResolutionScale,gt.w*y.transmissionResolutionScale);let Tt=y.getRenderTarget(),Et=y.getActiveCubeFace(),zt=y.getActiveMipmapLevel();y.setRenderTarget(rt),y.getClearColor(H),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),re&&Bt.render(z);let Jt=y.toneMapping;y.toneMapping=ar;let Ht=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),jt===!0&&ct.setGlobalState(y.clippingPlanes,V),ft(S,z,V),se.updateMultisampleRenderTarget(rt),se.updateRenderTargetMipmap(rt),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Ie=0,je=F.length;Ie<je;Ie++){let Pe=F[Ie],Te=Pe.object,Gt=Pe.geometry,Qe=Pe.material,de=Pe.group;if(Qe.side===cn&&Te.layers.test(V.layers)){let on=Qe.side;Qe.side=bn,Qe.needsUpdate=!0,dt(Te,z,V,Gt,Qe,de),Qe.side=on,Qe.needsUpdate=!0,fe=!0}}fe===!0&&(se.updateMultisampleRenderTarget(rt),se.updateRenderTargetMipmap(rt))}y.setRenderTarget(Tt,Et,zt),y.setClearColor(H,q),Ht!==void 0&&(V.viewport=Ht),y.toneMapping=Jt}function ft(S,F,z){let V=F.isScene===!0?F.overrideMaterial:null;for(let O=0,rt=S.length;O<rt;O++){let gt=S[O],Tt=gt.object,Et=gt.geometry,zt=gt.group,Jt=gt.material;Jt.allowOverride===!0&&V!==null&&(Jt=V),Tt.layers.test(z.layers)&&dt(Tt,F,z,Et,Jt,zt)}}function dt(S,F,z,V,O,rt){S.onBeforeRender(y,F,z,V,O,rt),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(y,F,z,V,S,rt),O.transparent===!0&&O.side===cn&&O.forceSinglePass===!1?(O.side=bn,O.needsUpdate=!0,y.renderBufferDirect(z,F,V,O,S,rt),O.side=er,O.needsUpdate=!0,y.renderBufferDirect(z,F,V,O,S,rt),O.side=cn):y.renderBufferDirect(z,F,V,O,S,rt),S.onAfterRender(y,F,z,V,O,rt)}function Se(S,F,z){F.isScene!==!0&&(F=Dt);let V=Lt.get(S),O=p.state.lights,rt=p.state.shadowsArray,gt=O.state.version,Tt=$.getParameters(S,O.state,rt,F,z),Et=$.getProgramCacheKey(Tt),zt=V.programs;V.environment=S.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(S.isMeshStandardMaterial?en:Ke).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,zt===void 0&&(S.addEventListener("dispose",K),zt=new Map,V.programs=zt);let Jt=zt.get(Et);if(Jt!==void 0){if(V.currentProgram===Jt&&V.lightsStateVersion===gt)return ge(S,Tt),Jt}else Tt.uniforms=$.getUniforms(S),S.onBeforeCompile(Tt,y),Jt=$.acquireProgram(Tt,Et),zt.set(Et,Jt),V.uniforms=Tt.uniforms;let Ht=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ht.clippingPlanes=ct.uniform),ge(S,Tt),V.needsLights=pn(S),V.lightsStateVersion=gt,V.needsLights&&(Ht.ambientLightColor.value=O.state.ambient,Ht.lightProbe.value=O.state.probe,Ht.directionalLights.value=O.state.directional,Ht.directionalLightShadows.value=O.state.directionalShadow,Ht.spotLights.value=O.state.spot,Ht.spotLightShadows.value=O.state.spotShadow,Ht.rectAreaLights.value=O.state.rectArea,Ht.ltc_1.value=O.state.rectAreaLTC1,Ht.ltc_2.value=O.state.rectAreaLTC2,Ht.pointLights.value=O.state.point,Ht.pointLightShadows.value=O.state.pointShadow,Ht.hemisphereLights.value=O.state.hemi,Ht.directionalShadowMap.value=O.state.directionalShadowMap,Ht.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ht.spotShadowMap.value=O.state.spotShadowMap,Ht.spotLightMatrix.value=O.state.spotLightMatrix,Ht.spotLightMap.value=O.state.spotLightMap,Ht.pointShadowMap.value=O.state.pointShadowMap,Ht.pointShadowMatrix.value=O.state.pointShadowMatrix),V.currentProgram=Jt,V.uniformsList=null,Jt}function Le(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=io.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function ge(S,F){let z=Lt.get(S);z.outputColorSpace=F.outputColorSpace,z.batching=F.batching,z.batchingColor=F.batchingColor,z.instancing=F.instancing,z.instancingColor=F.instancingColor,z.instancingMorph=F.instancingMorph,z.skinning=F.skinning,z.morphTargets=F.morphTargets,z.morphNormals=F.morphNormals,z.morphColors=F.morphColors,z.morphTargetsCount=F.morphTargetsCount,z.numClippingPlanes=F.numClippingPlanes,z.numIntersection=F.numClipIntersection,z.vertexAlphas=F.vertexAlphas,z.vertexTangents=F.vertexTangents,z.toneMapping=F.toneMapping}function Ue(S,F,z,V,O){F.isScene!==!0&&(F=Dt),se.resetTextureUnits();let rt=F.fog,gt=V.isMeshStandardMaterial?F.environment:null,Tt=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Xr,Et=(V.isMeshStandardMaterial?en:Ke).get(V.envMap||gt),zt=V.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Jt=!!z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ht=!!z.morphAttributes.position,fe=!!z.morphAttributes.normal,Ie=!!z.morphAttributes.color,je=ar;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(je=y.toneMapping);let Pe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Te=Pe!==void 0?Pe.length:0,Gt=Lt.get(V),Qe=p.state.lights;if(jt===!0&&(J===!0||S!==v)){let oe=S===v&&V.id===w;ct.setState(V,S,oe)}let de=!1;V.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Qe.state.version||Gt.outputColorSpace!==Tt||O.isBatchedMesh&&Gt.batching===!1||!O.isBatchedMesh&&Gt.batching===!0||O.isBatchedMesh&&Gt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Gt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Gt.instancing===!1||!O.isInstancedMesh&&Gt.instancing===!0||O.isSkinnedMesh&&Gt.skinning===!1||!O.isSkinnedMesh&&Gt.skinning===!0||O.isInstancedMesh&&Gt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Gt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Gt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Gt.instancingMorph===!1&&O.morphTexture!==null||Gt.envMap!==Et||V.fog===!0&&Gt.fog!==rt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==ct.numPlanes||Gt.numIntersection!==ct.numIntersection)||Gt.vertexAlphas!==zt||Gt.vertexTangents!==Jt||Gt.morphTargets!==Ht||Gt.morphNormals!==fe||Gt.morphColors!==Ie||Gt.toneMapping!==je||Gt.morphTargetsCount!==Te)&&(de=!0):(de=!0,Gt.__version=V.version);let on=Gt.currentProgram;de===!0&&(on=Se(V,F,O));let _i=!1,Xe=!1,Y=!1,Q=on.getUniforms(),$t=Gt.uniforms;if(At.useProgram(on.program)&&(_i=!0,Xe=!0,Y=!0),V.id!==w&&(w=V.id,Xe=!0),_i||v!==S){At.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Q.setValue(L,"projectionMatrix",S.projectionMatrix),Q.setValue(L,"viewMatrix",S.matrixWorldInverse);let rn=Q.map.cameraPosition;rn!==void 0&&rn.setValue(L,xt.setFromMatrixPosition(S.matrixWorld)),Zt.logarithmicDepthBuffer&&Q.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Q.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Xe=!0,Y=!0)}if(O.isSkinnedMesh){Q.setOptional(L,O,"bindMatrix"),Q.setOptional(L,O,"bindMatrixInverse");let oe=O.skeleton;oe&&(oe.boneTexture===null&&oe.computeBoneTexture(),Q.setValue(L,"boneTexture",oe.boneTexture,se))}O.isBatchedMesh&&(Q.setOptional(L,O,"batchingTexture"),Q.setValue(L,"batchingTexture",O._matricesTexture,se),Q.setOptional(L,O,"batchingIdTexture"),Q.setValue(L,"batchingIdTexture",O._indirectTexture,se),Q.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&Q.setValue(L,"batchingColorTexture",O._colorsTexture,se));let he=z.morphAttributes;if((he.position!==void 0||he.normal!==void 0||he.color!==void 0)&&at.update(O,z,on),(Xe||Gt.receiveShadow!==O.receiveShadow)&&(Gt.receiveShadow=O.receiveShadow,Q.setValue(L,"receiveShadow",O.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&($t.envMap.value=Et,$t.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&F.environment!==null&&($t.envMapIntensity.value=F.environmentIntensity),Xe&&(Q.setValue(L,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&we($t,Y),rt&&V.fog===!0&&nt.refreshFogUniforms($t,rt),nt.refreshMaterialUniforms($t,V,G,W,p.state.transmissionRenderTarget[S.id]),io.upload(L,Le(Gt),$t,se)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(io.upload(L,Le(Gt),$t,se),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Q.setValue(L,"center",O.center),Q.setValue(L,"modelViewMatrix",O.modelViewMatrix),Q.setValue(L,"normalMatrix",O.normalMatrix),Q.setValue(L,"modelMatrix",O.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let oe=V.uniformsGroups;for(let rn=0,vi=oe.length;rn<vi;rn++){let Ii=oe[rn];Vt.update(Ii,on),Vt.bind(Ii,on)}}return on}function we(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function pn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(S,F,z){let V=Lt.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Lt.get(S.texture).__webglTexture=F,Lt.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let z=Lt.get(S);z.__webglFramebuffer=F,z.__useDefaultFramebuffer=F===void 0};let hr=L.createFramebuffer();this.setRenderTarget=function(S,F=0,z=0){D=S,E=F,R=z;let V=!0,O=null,rt=!1,gt=!1;if(S){let Et=Lt.get(S);if(Et.__useDefaultFramebuffer!==void 0)At.bindFramebuffer(L.FRAMEBUFFER,null),V=!1;else if(Et.__webglFramebuffer===void 0)se.setupRenderTarget(S);else if(Et.__hasExternalTextures)se.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ht=S.depthTexture;if(Et.__boundDepthTexture!==Ht){if(Ht!==null&&Lt.has(Ht)&&(S.width!==Ht.image.width||S.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(S)}}let zt=S.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(gt=!0);let Jt=Lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Jt[F])?O=Jt[F][z]:O=Jt[F],rt=!0):S.samples>0&&se.useMultisampledRTT(S)===!1?O=Lt.get(S).__webglMultisampledFramebuffer:Array.isArray(Jt)?O=Jt[z]:O=Jt,P.copy(S.viewport),N.copy(S.scissor),B=S.scissorTest}else P.copy(St).multiplyScalar(G).floor(),N.copy(ee).multiplyScalar(G).floor(),B=Mt;if(z!==0&&(O=hr),At.bindFramebuffer(L.FRAMEBUFFER,O)&&V&&At.drawBuffers(S,O),At.viewport(P),At.scissor(N),At.setScissorTest(B),rt){let Et=Lt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Et.__webglTexture,z)}else if(gt){let Et=F;for(let zt=0;zt<S.textures.length;zt++){let Jt=Lt.get(S.textures[zt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+zt,Jt.__webglTexture,z,Et)}}else if(S!==null&&z!==0){let Et=Lt.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Et.__webglTexture,z)}w=-1},this.readRenderTargetPixels=function(S,F,z,V,O,rt,gt,Tt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(Et=Et[gt]),Et){At.bindFramebuffer(L.FRAMEBUFFER,Et);try{let zt=S.textures[Tt],Jt=zt.format,Ht=zt.type;if(!Zt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-V&&z>=0&&z<=S.height-O&&(S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Tt),L.readPixels(F,z,V,O,Ut.convert(Jt),Ut.convert(Ht),rt))}finally{let zt=D!==null?Lt.get(D).__webglFramebuffer:null;At.bindFramebuffer(L.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(S,F,z,V,O,rt,gt,Tt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(Et=Et[gt]),Et)if(F>=0&&F<=S.width-V&&z>=0&&z<=S.height-O){At.bindFramebuffer(L.FRAMEBUFFER,Et);let zt=S.textures[Tt],Jt=zt.format,Ht=zt.type;if(!Zt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,fe),L.bufferData(L.PIXEL_PACK_BUFFER,rt.byteLength,L.STREAM_READ),S.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Tt),L.readPixels(F,z,V,O,Ut.convert(Jt),Ut.convert(Ht),0);let Ie=D!==null?Lt.get(D).__webglFramebuffer:null;At.bindFramebuffer(L.FRAMEBUFFER,Ie);let je=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await _d(L,je,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,fe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,rt),L.deleteBuffer(fe),L.deleteSync(je),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,z=0){let V=Math.pow(2,-z),O=Math.floor(S.image.width*V),rt=Math.floor(S.image.height*V),gt=F!==null?F.x:0,Tt=F!==null?F.y:0;se.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,z,0,0,gt,Tt,O,rt),At.unbindTexture()};let nh=L.createFramebuffer(),Or=L.createFramebuffer();this.copyTextureToTexture=function(S,F,z=null,V=null,O=0,rt=null){rt===null&&(O!==0?(Hs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=O,O=0):rt=0);let gt,Tt,Et,zt,Jt,Ht,fe,Ie,je,Pe=S.isCompressedTexture?S.mipmaps[rt]:S.image;if(z!==null)gt=z.max.x-z.min.x,Tt=z.max.y-z.min.y,Et=z.isBox3?z.max.z-z.min.z:1,zt=z.min.x,Jt=z.min.y,Ht=z.isBox3?z.min.z:0;else{let he=Math.pow(2,-O);gt=Math.floor(Pe.width*he),Tt=Math.floor(Pe.height*he),S.isDataArrayTexture?Et=Pe.depth:S.isData3DTexture?Et=Math.floor(Pe.depth*he):Et=1,zt=0,Jt=0,Ht=0}V!==null?(fe=V.x,Ie=V.y,je=V.z):(fe=0,Ie=0,je=0);let Te=Ut.convert(F.format),Gt=Ut.convert(F.type),Qe;F.isData3DTexture?(se.setTexture3D(F,0),Qe=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(se.setTexture2DArray(F,0),Qe=L.TEXTURE_2D_ARRAY):(se.setTexture2D(F,0),Qe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);let de=L.getParameter(L.UNPACK_ROW_LENGTH),on=L.getParameter(L.UNPACK_IMAGE_HEIGHT),_i=L.getParameter(L.UNPACK_SKIP_PIXELS),Xe=L.getParameter(L.UNPACK_SKIP_ROWS),Y=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Pe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Pe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,zt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Jt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ht);let Q=S.isDataArrayTexture||S.isData3DTexture,$t=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let he=Lt.get(S),oe=Lt.get(F),rn=Lt.get(he.__renderTarget),vi=Lt.get(oe.__renderTarget);At.bindFramebuffer(L.READ_FRAMEBUFFER,rn.__webglFramebuffer),At.bindFramebuffer(L.DRAW_FRAMEBUFFER,vi.__webglFramebuffer);for(let Ii=0;Ii<Et;Ii++)Q&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,O,Ht+Ii),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Lt.get(F).__webglTexture,rt,je+Ii)),L.blitFramebuffer(zt,Jt,gt,Tt,fe,Ie,gt,Tt,L.DEPTH_BUFFER_BIT,L.NEAREST);At.bindFramebuffer(L.READ_FRAMEBUFFER,null),At.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||Lt.has(S)){let he=Lt.get(S),oe=Lt.get(F);At.bindFramebuffer(L.READ_FRAMEBUFFER,nh),At.bindFramebuffer(L.DRAW_FRAMEBUFFER,Or);for(let rn=0;rn<Et;rn++)Q?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,he.__webglTexture,O,Ht+rn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,he.__webglTexture,O),$t?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,oe.__webglTexture,rt,je+rn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,oe.__webglTexture,rt),O!==0?L.blitFramebuffer(zt,Jt,gt,Tt,fe,Ie,gt,Tt,L.COLOR_BUFFER_BIT,L.NEAREST):$t?L.copyTexSubImage3D(Qe,rt,fe,Ie,je+rn,zt,Jt,gt,Tt):L.copyTexSubImage2D(Qe,rt,fe,Ie,zt,Jt,gt,Tt);At.bindFramebuffer(L.READ_FRAMEBUFFER,null),At.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else $t?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(Qe,rt,fe,Ie,je,gt,Tt,Et,Te,Gt,Pe.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(Qe,rt,fe,Ie,je,gt,Tt,Et,Te,Pe.data):L.texSubImage3D(Qe,rt,fe,Ie,je,gt,Tt,Et,Te,Gt,Pe):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,rt,fe,Ie,gt,Tt,Te,Gt,Pe.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,rt,fe,Ie,Pe.width,Pe.height,Te,Pe.data):L.texSubImage2D(L.TEXTURE_2D,rt,fe,Ie,gt,Tt,Te,Gt,Pe);L.pixelStorei(L.UNPACK_ROW_LENGTH,de),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,on),L.pixelStorei(L.UNPACK_SKIP_PIXELS,_i),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Y),rt===0&&F.generateMipmaps&&L.generateMipmap(Qe),At.unbindTexture()},this.initRenderTarget=function(S){Lt.get(S).__webglFramebuffer===void 0&&se.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?se.setTextureCube(S,0):S.isData3DTexture?se.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?se.setTexture2DArray(S,0):se.setTexture2D(S,0),At.unbindTexture()},this.resetState=function(){E=0,R=0,D=null,At.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}};var wu=new Map;function so(n){if(!wu.has(n)){let t=new Qo().load(n);t.colorSpace=An,t.anisotropy=1,t.userData.keep=!0,wu.set(n,t)}return wu.get(n)}var Kd={value:null},jd={value:null},Qd={value:0},tp=!1;async function C_(){tp=!0;let n=matchMedia("(pointer: coarse)").matches||navigator.deviceMemory<=4?512:1024,t=document.createElement("canvas");t.width=t.height=n;let e=t.getContext("2d",{willReadFrequently:!0});e.setTransform(1,0,0,-1,0,n);let i=n*n*4,r=[new Uint8Array(i*12),new Uint8Array(i*12)];for(let s=0;s<24;s+=4)await Promise.all(Array.from({length:4},async(a,o)=>{let c=s+o>>1,l=o%2,h=new Image;h.src="surfaces/"+String(c).padStart(2,"0")+(l?"-n":"")+".webp",await h.decode(),e.drawImage(h,0,0,n,n),r[l].set(e.getImageData(0,0,n,n).data,c*i)}));for(let[s,a]of[Kd,jd].entries()){let o=new qr(r[s],n,n,12);s||(o.colorSpace=An),o.wrapS=o.wrapT=Ui,o.generateMipmaps=!0,o.minFilter=di,o.magFilter=Nn,o.anisotropy=4,o.needsUpdate=!0,a.value=o}Qd.value=1}var R_=`
uniform highp sampler2DArray dye,relief;
uniform float detailed;
struct Fabric{vec3 rgb;vec2 slope;float grit;};
Fabric layer(float id,vec2 st){
 if(detailed<.5){
   float i=id>=11.?3.:(id>=10.?0.:(id>=9.?6.:id));
   vec2 offset=vec2(mod(i,3.),2.-floor(i/3.));
   vec2 cell=1.-abs(mod(st,2.)-1.);
   return Fabric(texture2D(map,(offset+.012+.976*cell)/3.).rgb,vec2(0.),.77);
 }
 vec3 uvw=vec3(st,id);
 vec3 base=texture(dye,uvw).rgb;
 vec3 packedMap=texture(relief,uvw).rgb;
 if(id==6.||id==9.)base=vec3(dot(base,vec3(.25,.61,.14)))*(id==6.?1.38:5.7);
 if(id==8.)base*=vec3(6.,11.,16.);
 return Fabric(base,(packedMap.xy*2.-1.),packedMap.z);
}
Fabric blendLayer(Fabric a,Fabric b,float w){
 return Fabric(mix(a.rgb,b.rgb,w),mix(a.slope,b.slope,w),mix(a.grit,b.grit,w));
}
`,I_=`
 vec2 p=vMapUv;
 float variation=.5+.24*sin(p.x*1.9+p.y*.8)+.25*cos(p.y*2.2-p.x*.7);
 Fabric grass=layer(4.,p*.72);
 grass.rgb*=vec3(1.45,2.62,1.2)*(1.5+variation);
 Fabric track=layer(5.,p*.54+grass.rgb.r*.036);
 track.rgb*=.91;
 Fabric stone=layer(3.,p*.81);
 Fabric moss=layer(11.,p*.68);
 float kerb=smoothstep(.64,1.07,abs(p.x)*.36+variation*.5);
 Fabric paving=blendLayer(stone,moss,kerb);
 paving.rgb*=1.09+variation*.4;
 Fabric path=blendLayer(track,paving,layers.y);
 Fabric texel=blendLayer(grass,path,smoothstep(.02,.98,layers.x+grass.rgb.g*.56-.063));
 texel=blendLayer(texel,layer(7.,p*.35),clamp(-layers.x,0.,1.));
 float water=clamp(wet*.92+layers.y*.37*smoothstep(.34,.9,variation),0.,1.);
`,P_=`
 float id=floor(layers.x+.5);
 Fabric texel=layer(max(0.,id),vMapUv);
 texel.rgb*=layers.y;
 if(id<0.)texel=Fabric(vec3(.91),vec2(0.),.8);
 float water=wet*(id==6.||id==9.?.29:.88);
`,ls={value:0},Hi={value:0},Er={value:0};function Nl(n,t=!1){tp||C_().catch(()=>console.warn("Using compact material atlas")),n.map=so("atlas.webp"),n.customProgramCacheKey=()=>t?"hills":"walls",n.onBeforeCompile=e=>{Object.assign(e.uniforms,{wet:Er,dye:Kd,relief:jd,detailed:Qd}),e.vertexShader=`attribute vec2 pattern;varying vec2 layers;
`+e.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
layers=pattern;`),e.fragmentShader=`varying vec2 layers; uniform float wet;
`+e.fragmentShader.replace("#include <map_fragment>",(t?I_:P_)+`
 diffuseColor.rgb*=texel.rgb*(1.-water*.38);`).replace("#include <map_pars_fragment>",`#include <map_pars_fragment>
`+R_).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor=clamp(mix(roughnessFactor,texel.grit,.69)*(1.-.72*water),.16,.99);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
 vec2 du=dFdx(vMapUv),dv=dFdy(vMapUv);
 vec3 U=cross(dy,normal),V=cross(normal,dx);
 vec3 T=U*du.x+V*dv.x,B=U*du.y+V*dv.y;
 float scaleTB=inversesqrt(max(1e-14,max(dot(T,T),dot(B,B))));
 normal=normalize(normal+scaleTB*(T*texel.slope.x+B*texel.slope.y)*1.31);`).replace("#include <opaque_fragment>",`
 vec3 reflected=reflect(-normalize(vViewPosition),normal);
 vec3 horizon=reflected*mat3(viewMatrix);
 outgoingLight+=water*vec3(.19,.23,.29)*smoothstep(.02,.68,horizon.y)
  *(.09+pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.));
 #include <opaque_fragment>`)}}function Ct(n,t,e=2,i=1.6){return n.userData.finish=[t,e,i],n}var Eu=new Uint8Array(16384*4);for(let n=0;n<Eu.length;n+=4){let t=176+Math.floor(79*Math.abs(Math.sin(n*n*512.15+1.3)));Eu.set([t,t,t,255],n)}var Ar=new zo(Eu,128,128);Ar.wrapS=Ar.wrapT=Ui;Ar.generateMipmaps=!0;Ar.magFilter=Nn;Ar.minFilter=di;Ar.needsUpdate=!0;var Tu=new Map,Fl=new Map;function ot(n,t=0,e=0,i=0){let r=new Qi;return n?.add(r),r.position.set(t,e,i),r}function D_(n){if(!Tu.has(n)){let t={box:()=>new Mr,sphere:()=>new sr(1,14,10),rock:()=>new Wo,cone:()=>new Go(1,1,9),pole:()=>new rr(1,1,1,12),ring:()=>new $o(1,.06,6,24),gem:()=>new Jo}[n]();t.userData.keep=!0,Tu.set(n,t)}return Tu.get(n)}function Pt(n,t,e,i,r,s,a=1,o=a,c=a){Fl.has(e)||Fl.set(e,new fi({color:e,roughness:.77}));let l=new ye(typeof t=="string"?D_(t):t,Fl.get(e));return l.position.set(i,r,s),l.scale.set(a,o,c),n.add(l),l.castShadow=l.receiveShadow=!0,l}var ht=(n,...t)=>Pt(n,"box",...t),Xt=(n,...t)=>Pt(n,"sphere",...t),xe=(n,...t)=>Pt(n,"pole",...t);function bt(n,t,e,i,r,s=r,a=8){let o=new I(...e),c=new I(...i),l=o.clone().lerp(c,.5),h=Pt(n,r===s?"pole":new rr(s/r,1,1,a),t,...l.toArray(),r,o.distanceTo(c),r);return h.quaternion.setFromUnitVectors(new I(0,1,0),c.sub(o).normalize()),h}function te(n,t=0){if(!n.children.length)return;n.updateWorldMatrix(!0,!0);let e=n.matrixWorld.clone().invert(),i=[],r=[],s=[],a=[],o=[],c=[],l=new I,h=new Ge,f=new ae;if(n.traverse(g=>{if(!g.isMesh)return;h.multiplyMatrices(e,g.matrixWorld),f.getNormalMatrix(h);let x=g.geometry,m=i.length/3,p=g.material.color,_=x.attributes.position,b=x.attributes.normal,[y,A,E]=g.userData.finish||[-1,1,1];for(let R=0;R<_.count;R++){l.fromBufferAttribute(_,R).applyMatrix4(h),i.push(l.x,l.y,l.z);let{x:D,y:w,z:v}=l;if(a.push(y,E),y<0&&s.push((D+v*.69)*1.83,(w+.24*v)*1.98),l.fromBufferAttribute(b,R).applyNormalMatrix(f),r.push(l.x,l.y,l.z),y>=0)if(x.type==="LatheGeometry"||x.userData.wrap)s.push(x.attributes.uv.getX(R)*1.12/A,x.attributes.uv.getY(R)*.73/A);else if(x.type==="CylinderGeometry"&&Math.abs(b.getY(R))<.95)s.push(x.attributes.uv.getX(R)*Math.PI*2*g.scale.x/A,w/A);else{let N=Math.abs(l.x)>Math.abs(l.z),B=Math.abs(l.y)>.87;s.push((B||!N?D:v)/A,(B?v:w)/A)}let P=1.02+.14*l.y+.05*l.x;o.push(p.r*P,p.g*P,p.b*P)}if(x.index)for(let R of x.index.array)c.push(m+R);else for(let R=0;R<_.count;R++)c.push(m+R)}),n.clear(),!i.length)return;let d=new Ye;for(let[g,x]of Object.entries({position:i,normal:r,color:o}))d.setAttribute(g,new ie(x,3));d.setIndex(c),d.setAttribute("uv",new ie(s,2));let u=new ye(d,new fi({vertexColors:!0,map:Ar,side:cn,metalness:t,roughness:.83-t*.7}));return a.some((g,x)=>!(x%2)&&g>=0)&&(d.setAttribute("pattern",new ie(a,2)),Nl(u.material)),u.castShadow=u.receiveShadow=!0,n.add(u),u}function hs(n){n.traverse(t=>{t.geometry&&(t.geometry.userData.keep||t.geometry.dispose(),t.material&&!t.material.userData.keep&&![...Fl.values()].includes(t.material)&&(t.material.map!==Ar&&!t.material.map?.userData.keep&&t.material.map?.dispose(),t.material.dispose()))}),n.clear()}function We(n,t,e,i=.025,r=28){let s=new Zo(e.map(([o,c])=>new vt(c,o)),r),a=s.attributes.position;for(let o=0;o<a.count;o++){let c=o%e.length,l=Math.floor(o/e.length)*Math.PI*2/r,h=1+i*Math.cos(l*9+c*.3);a.setXYZ(o,a.getX(o)*h,a.getY(o),a.getZ(o)*h*(e[c][2]||.76)+(e[c][3]||0))}return s.computeVertexNormals(),Pt(n,s,t,0,0,0)}var L_=`
varying vec2 st;
void main(){
 st=uv;
 vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.);
 v.xy+=position.xy*vec2(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz));
 gl_Position=projectionMatrix*v;
}`,U_=`
varying vec2 st;
uniform float time,phase,heat;
float hash(vec2 p){return fract(sin(dot(p,vec2(27.13,86.51)))*1467.131);}
float noise(vec2 p){
 vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 return mix(mix(hash(a),hash(a+vec2(1.,0.)),b.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),b.x),b.y);
}
void main(){
 float t=time+phase;
 vec2 p=st*vec2(4.,5.)-vec2(0.,t*2.6);
 float n=noise(p)*.54+noise(p*2.3)*.29+noise(p*4.8)*.17;
 vec2 a=st-vec2(.5,.158);
 a.x+=.116*sin(9.*st.y-t*3.)*st.y+.17*(n-.5);
 float v=1.-length(a*vec2(2.44,1.47))+.85*(n-.5);
 float edge=smoothstep(0.,.16,st.y)*(1.-smoothstep(.73,1.,st.y));
 vec3 color=mix(vec3(.047,.038,.041),vec3(1.03,.093,.001),smoothstep(.21,.32,v));
 color=mix(color,vec3(2.01,1.1,.053),smoothstep(.41,.81,v));
 color+=smoothstep(.82,1.,v)*vec3(1.2,.98,.73);
 gl_FragColor=vec4(color*heat,edge*smoothstep(.0,.42,v));
 #include <colorspace_fragment>
}`;function Gn(n,t,e,i,r){let s=new an({vertexShader:L_,fragmentShader:U_,transparent:!0,depthWrite:!1,uniforms:{time:ls,phase:{value:t+i},heat:{value:1}}}),a=new ye(new nn(1,1),s);return a.position.set(t,e+r*.39,i),a.scale.set(r*.59,r,1),n.add(a),a}var{sin:oo,cos:Au,PI:Ol}=Math;function ep(n){let t=ot(n),e=(i,r)=>[(1.7-.24*r)*Au(i),r,(1.7-.24*r)*oo(i)];for(let i=0;i<18;i++)for(let r=0;r<8;r++){let s=i*Ol/9+r*.18,a=r*.364;for(let o of[-1,1])bt(t,9985332,e(s,a),e(s+o*.18,a+.368),.012)}return te(t),t}function np(n){let t=ot(n),e=ot(t);Ct(ht(e,15185263,0,.126,0,1.9,.225,1.36),1,1.5,2.9);for(let i of[-1,1]){let r=ot(e,1.02*i,.157,0);r.rotation.y=Ol/2,Pt(r,"ring",16760403,0,0,0,.68);for(let s=0;s<8;s++)ht(r,16763510,0,0,0,.039,1.32,.042).rotation.z=s*Ol/8;for(let s=0;s<7;s++)bt(e,14855239,[i*.893,.19,.54-s*.18],[i*.936,.62+s*.109,.54-s*.21],.034);Gn(t,i*.991,-.35,0,2.5)}return te(e,.32),t}function ip(n,t){let e=[-1,1].map(i=>{let r=ot(n,i*4.47,t(3,4.47,85),-85);r.rotation.y=-i*Ol/2;let s=ot(r),a=13470274;Xt(s,a,0,.864,0,.402,.427,.923);for(let c of[-.243,.243])for(let l of[-.596,.596])Xt(s,a,c,.733,l,.192,.442,.277),bt(s,a,[c,.69,l],[c,.171,l+.133],.129,.087),Xt(s,12947551,c,.118,l+.199,.141,.089,.188);for(let c=0;c<9;c++)bt(s,a,[.385*oo(c*.44),.954-.06*c,-.73-c*.099],[.385*oo((c+1)*.44),.894-.06*c,-.829-c*.099],.036);for(let c=0;c<18;c++)Pt(s,"ring",4931639,0,1.1-c*.066,-c*.181,.136).rotation.y=c%2?1.57:0;xe(s,5847850,0,.33,-3.23,.164,1.16),te(s);let o=ot(r,0,1.22,.891);for(let c=0;c<57;c++){let l=c*2.4,h=Xt(o,[7092507,8603169,9785898][c%3],.404*oo(l),.388*Au(l)-.094,-.267+.068*(c%6),.111,.212,.139);h.rotation.z=-l+.16}Xt(o,a,0,.007,.052,.38,.356,.291);for(let c of[-1,1])Xt(o,a,c*.276,.263,.017,.089,.111,.052),Xt(o,3743765,c*.148,.063,.328,.052,.022,.019).rotation.z=c*.27,Xt(o,15121538,c*.078,-.129,.308,.119,.092,.123);return Xt(o,3678745,0,-.063,.404,.077,.046,.043),te(o),{beast:r,head:o,s:i}});return(i,r)=>e.forEach(({beast:s,head:a,s:o})=>{let c=Math.max(0,1-Math.abs(r-85)/11);s.position.x=o*(4.47-.492*c*(1+oo(4*i))),a.rotation.y=o*.41*Au(1.64*i),a.rotation.x=.056*oo(5*i)-c*.142})}function rp(n){let t=ot(n,-.028,1.357,-1.542);t.rotation.z=-1.94,Ct(We(t,16756844,[[-.231,.102,1],[-.201,.14,1],[-.134,.172,1],[-.012,.194,1],[.067,.172,1],[.16,.071,1],[.239,.06,1],[.25,.081,1],[.277,.084,1],[.28,.053,1]],.002,32),6,.425,1.43);for(let[r,s]of[[-.114,.183],[-.079,.191],[.218,.067],[.256,.087]])xe(t,9462058,0,r,0,s,.014);Pt(t,"ring",12548918,-.143,.124,0,.086,.123,.091),bt(n,13937762,[.233,1.261,-1.54],[.239,.26,-1.542],.009);let e=[-.79,1.52,-1.622],i=[-.284,1.463,-1.548];bt(n,7364176,[-.98,2.17,-1.335],e,.18,.112),Ct(bt(n,16313041,e,i,.134,.091),6,.47),bt(n,13938544,[-.356,1.467,-1.548],i,.106,.099),Xt(n,11761741,-.213,1.451,-1.566,.122,.078,.074);for(let r=0;r<4;r++){let s=1.506-r*.033;bt(n,13473126,[-.232,s,-1.586],[-.111,s,-1.633],.021,.017),bt(n,13473126,[-.111,s,-1.633],[-.069,s-.009,-1.621],.017,.013)}}var Bl={.3:{hint:"\u8E29\u7A33\u6CBC\u4E2D\u7684\u77F3\u9636\uFF0C\u4F38\u624B\u6C42\u52A9",points:[[-1,50],[1.77,54],[-.87,58],[1,61.75]]},1.3:{hint:"\u7ED5\u8FC7\u706B\u5899\uFF0C\u627E\u51FA\u706B\u7130\u4E0D\u706D\u7684\u539F\u56E0",points:[[4,71.6],[-.65,73],[-.65,77.38],[4,77.2]]},3.4:{hint:"\u4E24\u5934\u72EE\u5B50\u90FD\u62F4\u7740\u94FE\u5B50\uFF0C\u8D70\u8DEF\u4E2D\u592E",points:[[0,81.4],[0,85.4],[0,89.7]]},11.2:{hint:"\u9006\u6D41\u6E21\u6CB3\uFF0C\u63E1\u4F4F\u76FC\u671B\u7684\u624B",points:[[1.5,39],[-1.8,43],[.66,47.52]]},11.3:{hint:"\u4E0E\u76FC\u671B\u540C\u884C\uFF0C\u8E0F\u4E0A\u5BF9\u5CB8",points:[[-1.7,55],[1.5,59],[0,63]]}};function ii(n){return(n.detour?op:Bl)[n.c+"."+n.i]}function Fn(n){let t=ii(n),e=t?.points[n.footing||0];if(e)return{x:e[0],d:e[1]}}function Cu(n){let t=ii(n)?.points[(n.footing||0)-1];return t&&Math.hypot(t[0]-n.x,t[1]-n.d)<1.51}function sp(n,t,e,i){let r=Fn(n);if(r){if(n.c===0&&n.i===3&&Ms(n)&&n.d>=64){n.footing=ii(n).points.length,e("step"),e("checkpoint");return}if(n.c===11&&n.d>37&&n.d<69&&!Cu(n)){let s=n.x+t*(1.02+Math.sin(n.elapsed*2)*.57);s<22&&i(s,n.d)&&(n.x=s)}Math.hypot(r.x-n.x,r.d-n.d)>1.35||(n.footing=(n.footing||0)+1,n.sp=100,(n.c===0||n.c===11)&&(n.hp=Math.min(n.hp+6,Math.max(100,n.hp))),n.detour&&n.footing===2&&e("rumble"),e("step"),e("checkpoint"))}}var op={.4:{hint:"\u897F\u5948\u5C71\u538B\u9876\uFF0C\u5FAA\u5FAE\u5149\u6298\u8FD4",points:[[-8,88],[-9,91],[-5,89]]},2.3:{hint:"\u5BBD\u8DEF\u901A\u5411\u60AC\u5D16\uFF0C\u6298\u8FD4\u6E05\u6CC9",points:[[3,88],[6,92],[1,90]]},"7.0":{hint:"\u94F6\u77FF\u8FB9\u7F18\u6B63\u5728\u5D29\u584C\uFF0C\u9000\u56DE\u6CB3\u5CB8",points:[[-8,22],[-5,25],[-2,21]]}};function ap(n){return!op[n.c+"."+n.i]||n.detour?!1:(n.detour=!0,n.footing=0,!0)}function fa(n){if(n.c!==1||n.i!==0||qe(n)!==1)return;let t=Math.floor(n.weatherTime/2.4);return{d:t%2?10.5:6.1,until:1.61-(n.weatherTime-t*2.4)}}var kl=16777215,Ru=13945789,Iu=11244930,mi=(n,...t)=>Ct(ht(n,Ru,...t),10,3.42),Ne=(n,...t)=>Ct(ht(n,Iu,...t),1,1.7),Ti=[-1,1];function cp(n,t,e,i,r){ht(n,2169625,t,e,i,.95,1.53,.08),ht(n,r?16759659:3225413,t,e,i+.047,.81,1.37,.024);for(let s of Ti){Ne(n,t+.52*s,e,i,.11,1.64,.176),Ne(n,t,e+.782*s,i,1.28,.128,.25);for(let a=0;a<4;a++)ht(n,3483683,t+s*(.06+.105*a),e,i+.076,.018,1.35,.024)}for(let s=-3;s<=3;s++)ht(n,3483683,t,e+s*.175,i+.075,.86,s===0?.067:.017,.035);Ne(n,t,e,i+.083,.07,1.49,.091)}function Pu(n,t){let e=6.1+t()*.73,i=t()>.63?8.5:5.8;mi(n,0,.65,0,e,4.44,5),Ct(ht(n,kl,0,(i+2.86)/2,0,e+.34,i-2.84,5.55),6,3.26,1.14);for(let r=0;r<19;r++)Ct(ht(n,14864310,0,i+.08+r*.16,0,(e+.21)*(19-r)/19,.169,5.45),6,3,1.14);for(let r of Ti)Ct(ht(n,t()>.3?kl:11771798,r*(e*.25+.13),i+1.26,0,e*.792,.19,6.22),2,2.73).rotation.z=-r*.747,Ne(n,r*(e*.25+.13),i+1.26,3.071,e*.79,.211,.244).rotation.z=-r*.747,cp(n,1.94*r,1.52,2.514,!1);for(let r of[2.87,i]){Ne(n,0,r,2.78,e+.41,.23,.27);for(let s of Ti)Ne(n,s*(e*.5+.167),r,0,.19,.235,5.68)}for(let r=-4;r<=4;r++){let s=r*(e+.277)/8;Ne(n,s,(i+2.84)/2,2.791,.135,i-2.79,.142);let a=(4.3-Math.abs(r))*.72;Ne(n,s,i+a*.5,2.75,.116,a,.136),r%2===0&&Ne(n,s,1.366,2.537,.214,3.15,.213),Ne(n,s,2.57,2.68,.165,.79,.18).rotation.x=.72}for(let r=4.21;r<i;r+=2.72){Ne(n,0,r+1.345,2.797,e+.51,.195,.258);for(let s of Ti)cp(n,1.72*s,r,2.878,t()>.45),Ne(n,2.572*s,r,2.813,.124,2.78,.152).rotation.z=.343*s}Ne(n,0,1.125,2.539,1.42,2.39,.15);for(let r of[.293,1.1,1.982])ht(n,2367006,0,r,2.651,1.34,.104,.063);mi(n,1.407,i+2.09,-1,.775,3.94,.779),mi(n,1.407,i+4.054,-1,.97,.284,.972);for(let r=0;r<1+t()*1.4;r++){let s=ot(n,-2.64+t()*.639,.002,3.1+r*.777);Ct(We(s,kl,[[0,.298],[.521,.37],[1.02,.3],[1.023,0]],.001,16),1,1.42);for(let a of[.12,.38,.73,.94])xe(s,3157804,0,a,0,.379-Math.abs(a-.5)*.112,.05)}}function N_(n,t,e,i){let r=new nn(1.47,4.55,14,20),s=new fi({color:8132885,side:cn});s.onBeforeCompile=o=>{o.uniforms.seconds=ls,o.uniforms.gale=Hi,o.vertexShader=`uniform float seconds,gale;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed.z+=(.11+.14*gale)*(1.-uv.y)*sin(seconds*4.+position.y*4.)+.054*cos(position.x*11.);
 transformed.x+=(.25+.29*gale)*pow(1.-uv.y,2.)*(1.+sin(seconds*2.+position.y));`),o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 a=abs(vUv-vec2(.5,.68));a.y*=3.1;
 if(a.x>.445||vUv.y<.034||abs(a.x+a.y-.305)<.026||a.x+a.y<.145)diffuseColor.rgb=vec3(.82,.46,.092);`)},s.defines={USE_UV:""};let a=new ye(r,s);a.position.set(t,e,i),n.add(a)}function lp(n,t){let e=ot(t,0,0,-18);for(let i of Ti){mi(e,i*14.64,3.71,0,23.35,10.2,3.65),mi(e,i*15,8.856,0,23.1,.38,4.15);for(let s=0;s<16;s++)mi(e,i*(4+s*1.45),9.526,1.49,.822,1.22,1.06);let r=i*6.48;for(let[s,a,o]of[[15,5.85,3.391],[3,1,3.714],[.46,2.55,3.79],[.39,3,3.531],[.52,11,3.695],[1.85,12.12,3.79],[.38,13.29,3.94]])Ct(xe(e,Ru,r,a,0,o,s),10,3.45);for(let s=0;s<16;s++){let a=s*Math.PI/8,o=Math.sin(a),c=Math.cos(a);mi(e,r+3.48*o,13.96,3.48*c,.93,1.28,.68).rotation.y=a,mi(e,r+3.42*o,10.59,3.42*c,.43,.86,.41).rotation.y=a,s%2===0&&(ht(e,1644052,r+3.331*o,8.53,3.331*c,.18,1.56,.187).rotation.y=a)}N_(n,r,7.98,-14.45),Ne(e,r,10.31,3.58,2.12,.102,.105);for(let s=0;s<10;s++)mi(e,i*3.126,.425*s,0,.678,.401,4.06);for(let s of[-2,2])for(let a of[1.254,2.249,3.136])Ne(e,i*3.6,a,s,.37,.124,.34)}for(let i=0;i<27;i++){let r=(i+.5)*Math.PI/27,s=Math.cos(r)*3.23,a=3.75+3.23*Math.sin(r);Ct(ht(e,i===13?kl:Ru,s,a,0,.387,i===13?1.213:.872,4.073),0,2.83).rotation.z=r+Math.PI/2;let o=4.06+Math.sqrt(Math.max(0,3.18**2-s*s));mi(e,s,(o+9)/2,0,.41,9-o,3.662)}for(let i=-3;i<=3;i++)mi(e,i*1.17,9.495,1.438,.68,1.046,.87);mi(e,0,8.92,0,8,.31,4.19);for(let i=-11;i<=11;i++){let r=3.945+Math.sqrt(9-(i*.24)**2);Ne(e,i*.24,r-.151,1.504,.091,1.3,.128),Pt(e,"cone",2696225,i*.24,r-.916,1.504,.097,.39).rotation.z=Math.PI}for(let i=0;i<6;i++)Ne(e,0,5.4+.251*i,1.48,5.38,.119,.134)}function hp(n){let t=ot(n,-5.72,0,-8.4);t.rotation.y=Math.PI/2;let e=3221027;for(let s of Ti)Ne(t,s*1.9,1.07,1.63,.104,2.41,.104),Ne(t,s*1.9,2.51,.806,.094,.117,1.97).rotation.x=.326,bt(t,Iu,[s*1.9,2.068,1.63],[s*1.9,2.448,.89],.064);for(let s=0;s<14;s++){let a=(s-6.5)*.312,o=s%2?8726044:15319434,c=new nn(.315,2.23,6,14),l=c.attributes.position;for(let h=0;h<l.count;h++){let f=c.attributes.uv.getY(h);l.setXYZ(h,l.getX(h),.66*f-.089*Math.sin(Math.PI*f)+.028*Math.cos(20*l.getX(h)),2.1*(1-f))}c.computeVertexNormals(),Ct(Pt(t,c,o,a,2.18,0),9,.94,1.73),Ct(ht(t,o,a,2.122,2.086,.314,.184+.015*Math.cos(s*7),.043),9,.65,1.53)}Ne(t,0,.46,1.01,3.732,.84,1.18);for(let s=0;s<5;s++){let a=-1.426+s*.71;for(let o=0;o<4;o++)Ne(t,a,.16+o*.212,1.635,.685,.174,.085);for(let o of Ti)Ne(t,a+.31*o,.5,1.69,.056,.916,.078);for(let o=0;o<15;o++){let c=Pt(t,"rock",[10235929,11962924,6517548,9847590,13473833][s],a+.154*(o%4-1.5),.924+.052*Math.sin(o*4.35),.88+Math.floor(o/4)*.163,.112,.103,.086);c.rotation.y=o}}let i=ot(n,4.87,.024,-5.21);i.rotation.y=.23;for(let s of Ti){let a=ot(i,s*.693,.575,0);a.rotation.y=Math.PI/2,Pt(a,"ring",e,0,0,0,.568,.568,1.05),Pt(a,"ring",Iu,0,0,0,.518,.518,1.2);for(let o=0;o<6;o++)Ne(a,0,0,0,1.04,.049,.067).rotation.z=o*Math.PI/6;xe(a,e,0,0,0,.102,.293).rotation.x=Math.PI/2,Ne(i,s*.43,.48,.98,.077,.103,3.89).rotation.x=.166;for(let o=0;o<3;o++)Ne(i,s*.545,.72+.193*o,0,.083,.166,1.86);for(let o of Ti)Ne(i,s*.604,.886,o*.81,.085,.71,.084)}Ne(i,0,.6,0,1.12,.097,1.85);for(let s=0;s<5;s++)Ct(Pt(i,"sphere",13941400,.22*Math.cos(s*3),.915+s*.043,.62-s*.3,.232,.398,.29),6,.43,1.86);let r=ot(n,5.71,3.37,-8.59);Ne(r,-1,0,0,2.14,.111,.124),bt(r,e,[-1.64,0,0],[0,.82,0],.043);for(let s of[-1.71,-.88])bt(r,e,[s,.02,0],[s,-.37,0],.019);Ne(r,-1.3,-.689,0,1.32,.814,.172);for(let s of[-1.043,-.334])ht(r,12421188,-1.3,s,.098,1.27,.034,.027);for(let s of[-1.59,-1.3,-1.01])xe(r,15384183,s,-.638,.108,.112,.178),xe(r,15384183,s,-.757,.108,.023,.142),xe(r,15384183,s,-.864,.108,.09,.02)}function up(n,t,e,i){let r=ot(n,t,e,i+.27),s=Ti.map(o=>{let c=ot(r,o*2.388,0,0);for(let h=0;h<10;h++){let f=.2375*(h+.5),d=4.4+Math.sqrt(2.41**2-(2.39-f)**2);Ne(c,-o*f,d/2-.185,0,.232,d+.37,.18);for(let u of[.41,2.87,4.24])xe(c,9986602,-o*f,u,.146,.028,.056).rotation.x=Math.PI/2}for(let h of[.41,2.87,4.24]){ht(c,2367529,-o*1.196,h,.113,2.389,.147,.049);for(let f of[-1,1])bt(c,2367529,[-o*.96,h,.106],[-o*1.78,h+f*.247,.106],.051,.026)}let l=-o*2.036;return ht(c,4534314,l,1.73,.101,.32,.57,.084),xe(c,12026169,l,1.87,.175,.084,.122).rotation.x=Math.PI/2,Pt(c,"ring",14198612,l,1.696,.214,.159,.181,.43),te(c),c}),a=0;return(o,c)=>(a=c?Math.min(1,a+o*.89):0,s.forEach((l,h)=>l.rotation.y=Ti[h]*-1.55*a*a*(3-2*a)),a)}var ce=(n,t,e)=>Math.max(t,Math.min(e,n)),Ze=(n,t)=>Math.hypot(n.x-t.x,n.d-t.d),De=n=>pe[n.c].steps[n.i],Ei=(n,t)=>Math.atan2(t.x-n.x,t.d-n.d),da=n=>Math.atan2(Math.sin(n),Math.cos(n)),us=n=>({x:n===0?3:n===5?4:n===7?7:n%2?-7:7,d:n===1?3:14}),F_=n=>Math.floor(n.seals.length/2)+n.wins,Cr=Ra,fs=n=>Math.floor(n.seals.length/2)-n.gifts.reduce((t,e)=>t+e,0);function fp(n,t){return!Number.isInteger(t)||t<0||t>2||fs(n)<=0?!1:(n.gifts[t]++,t===0&&lr(n,8),!0)}var O_=[4.8,3.7,18],dp=["\u722A\u51FB","\u706B\u7BAD","\u9707\u5730","\u6251\u51FB"];function pp(n=!1,t=!1){return{version:1,pack:sh(),footing:0,c:0,i:0,hp:100,sp:100,x:0,d:0,yaw:0,pitch:0,turn:n,third:t,bag:[0],bread:2,leaves:0,seals:[],gifts:[0,0,0],weapon:0,freed:!1,party:"",wins:0,elapsed:0,weatherTime:0,dead:!1,finished:!1,battle:null,cd:0,guard:0,dash:0,slow:0}}function mp(n){let t=JSON.parse(n);if(t?.version===1&&t.pack===void 0&&(t.pack=sh()),t?.version===1&&t.gifts===void 0&&(t.gifts=[0,0,0]),t?.version!==1||!Number.isInteger(t.c)||!pe[t.c]||!Number.isInteger(t.i)||!De(t)||t.detour!==void 0&&(typeof t.detour!="boolean"||t.detour&&!ii(t))||t.footing!==void 0&&(!Number.isInteger(t.footing)||t.footing<0||t.footing>(ii(t)?.points.length||0))||!["x","d","hp","sp","yaw","pitch","elapsed","weatherTime","bread","leaves","wins","cd","guard","dash","slow"].every(e=>Number.isFinite(t[e]))||!Qu(t.pack)||Math.abs(t.x)>Ia||t.d<Pa(t)[0]||t.d>Pa(t)[1]||t.battle&&qe(t)!==t.c||t.battle?.aim&&(!Number.isFinite(t.battle.aim.x)||!Number.isFinite(t.battle.aim.d))||t.gateTime!==void 0&&!Number.isFinite(t.gateTime)||t.dead||t.hp<=0||![0,1,2].includes(t.weapon)||!Array.isArray(t.gifts)||t.gifts.length!==3||t.gifts.some(e=>!Number.isInteger(e)||e<0)||!Array.isArray(t.bag)||!Array.isArray(t.seals)||t.seals.some(e=>!Number.isInteger(e)||e<0||e>=pe.length)||new Set(t.seals).size!==t.seals.length||fs(t)<0||t.hp>Cr(t)||!["","friend","hope"].includes(t.party)||t.bag.some(e=>!Number.isInteger(e)||e<0||e>6)||t.battle&&(!kn[De(t).kind]||!["hp","x","d","timer","round","intent"].every(e=>Number.isFinite(t.battle[e]))))throw Error("invalid save");return t}function Wn(n,t=De(n)){n.yaw=Ei(n,t),n.pitch=0}function lr(n,t){n.hp=Math.min(n.hp+t,Cr(n))}function Du(n,t,e){n.hp=Math.max(0,n.hp-t),e("hurt",t),n.hp||(n.dead=!0,e("death"))}function gp(n,t){let e=qe(n);return n.seals.includes(e)||Ze(Vn(n),us(e))>3||n.battle?!1:(n.seals.push(e),n.bread++,lr(n,20),t("seal"),!0)}function xp(n,t){if(De(n).effect==="end"){n.finished=!0,t("end");return}n.c===1&&n.i===0&&(n.gateTime=n.weatherTime),n.detour=!1,n.footing=0,++n.i===pe[n.c].steps.length&&(n.c++,n.i=0,n.d-=Ve,n.weatherTime=n.slow=0,lr(n,30),n.sp=100,t("chapter")),Wn(n),t("checkpoint")}function Lu(n,t,e=!1){let i=De(n);if(n.finished||n.dead||n.battle||Ze(n,i)>4||Fn(n))return;if(e){if(ap(n)){t("checkpoint");return}Du(n,14,t);return}let r=s=>{n.bag.includes(s)||n.bag.push(s)};switch(i.effect){case"duel":{let s=kn[i.kind];n.battle={hp:s.hp,x:i.x,d:i.d,round:0,intent:0,timer:2.3,disarmed:!1,fallen:!1},n.cd=n.guard=n.dash=0,n.sp=100,Wn(n),t("fight");return}case"oil":r(1);break;case"free":n.freed=!0,r(2),lr(n,100),t("free");break;case"scroll":r(3);break;case"lost":n.bag=n.bag.filter(s=>s!==3);break;case"armor":r(4),n.weapon=1,n.bread+=2,t("armor");break;case"prayer":n.weapon=2;break;case"leaves":n.leaves+=3,lr(n,100);break;case"faithful":n.party="friend";break;case"martyr":n.party="",t("martyr");break;case"hope":n.party="hope";break;case"key":r(5);break;case"unlock":if(!n.bag.includes(5))return;t("unlock");break;case"map":r(6);break;case"heal":case"hand":case"home":lr(n,160);break;case"bread":n.bread+=2;break;case"storm":n.weatherTime=34;break}xp(n,t)}function B_(n){let t=n.battle;return[0,1,2,3][t.intent]}function _p(n,t){let e=n.battle,i=Ze(n,e),r=B_(n),s=n.turn||i<[4.6,22,6.6,7.4][r]&&(!e.aim||Ze(e.aim,n)<(r===1?1.35:1.9));delete e.aim;let a=n.guard>0&&r!==2,o=n.dash>0;if(t("enemy",r),e.riposte=e.open=!1,s&&!o&&!a){e.combo=0;let l=kn[De(n).kind].power+(r===2?8:0);n.party==="hope"&&!e.rescued&&n.hp<=l?(e.rescued=!0,lr(n,38),t("rescue")):Du(n,l,t),De(n).kind==="wraith"&&(n.sp=Math.max(0,n.sp-16))}else s&&a&&!o?(e.riposte=!n.turn&&n.guard>=.61+.06*n.gifts[1],e.riposte&&(n.cd=0),t(e.riposte?"perfect":"block"),n.sp=ce(n.sp+40,0,100),e.open=!0):t("evade");e.round++;let c=n.c===10?[0,3,1,2]:De(n).kind==="shade"?[0,1,1,3]:De(n).kind==="wraith"?[0,2,1,2,3]:[0,1,2,3];e.intent=c[e.round%c.length],e.timer=e.open?2.85:De(n).kind==="fiend"&&e.hp<110?1.65:2.25,n.turn&&(n.guard=n.dash=0,n.sp=Math.min(100,n.sp+28+n.gifts[1]*2))}function Uu(n,t,e){if(n.dead||n.finished)return;let i=n.battle,r=i&&n.turn;if(i?.disarmed){(t==="strike"||t==="recover")&&(i.disarmed=!1,delete i.aim,i.timer=2.3,n.weapon=1,n.sp=100,e("armor"));return}if(!(n.cd>0&&!r)){if(t==="bread"||t==="leaves"){if(!n[t]||n.hp>=Cr(n))return;n[t]--,lr(n,t==="bread"?38:75),e("heal"),n.cd=.3}else if(t==="dash"||t==="guard"){let s=t==="dash"?r?18:24:0;if(n.sp<s){e("tired");return}t==="dash"?(n.dash=.42,n.cd=.6,n.sp-=s):(n.guard=.85+.06*n.gifts[1],n.cd=.94,n.sp=Math.min(100,n.sp+16)),e(t)}else if(t==="strike"||t==="heavy"){let s=t==="heavy",a=n.weapon,o=(s?35:0)+[0,0,9][a];if(n.sp<o){e("tired");return}if(n.sp-=o,n.cd=(s?.94:.48)+(a===2?.16:0),e(t,a),!i)return;let c=Math.abs(da(n.yaw-Ei(n,i)));if(!r&&(Ze(n,i)>O_[a]||c>(a===2?.52:1.08))){e("miss");return}let l=a===1&&!r&&n.elapsed-(i.lastSlash??-10)<1.08&&i.combo||0,h=l===2&&s;i.combo=a===1&&!s?Math.min(2,l+1):0,i.lastSlash=n.elapsed,h&&e("finishBlow");let f=n.c===5,d=f&&a!==2?.14:a===2&&f?1.36:1,u=Math.round(([14,26,23][a]+F_(n)*2+n.gifts[2]*2)*(s?1.85:1)*d*(i.riposte?2.18:i.open?1.65:1)*(h?1.55:1));if(i.hp-=u,i.riposte=i.open=!1,e("hit",u),f&&a!==2&&e("prayer"),!i.fallen&&De(n).kind==="fiend"&&i.hp<=114){i.hp=Math.max(38,i.hp),i.disarmed=i.fallen=!0,e("fall");return}if(i.hp<=0){n.battle=null,n.wins++,n.sp=100,lr(n,30),e("won"),xp(n,e);return}!r&&a===0&&(i.timer+=.25),!r&&f&&(i.x=ce(n.x+(i.x<=n.x?3.6:-3.6),-5,5),i.d=ce(n.d+4.6,0,98))}else return;r&&_p(n,e)}}function ao(n){let t=pe[qe(n)].weather,e=Math.floor(n.weatherTime/30)%6;return qe(n)===n.c&&n.c===3&&n.i===1&&n.weatherTime<30?"\u591C\u96FE":qe(n)===n.c&&n.detour&&n.footing===2?"\u98CE\u66B4":qe(n)===n.c&&n.c===11&&n.i>2?"\u6668\u8F89":e?e>2?["\u591C\u96FE","\u6668\u8F89","\u6674\u5149"][e-3]:e===2?"\u66AE\u8272":{\u6674\u5149:"\u66AE\u8272",\u5915\u7167:"\u96E8\u5E55",\u96E8\u5E55:"\u98CE\u66B4",\u98CE\u66B4:"\u96E8\u5E55",\u591C\u96FE:"\u98CE\u66B4",\u66AE\u8272:"\u6674\u5149",\u6668\u8F89:"\u6674\u5149"}[t]:t}function k_(n){let{x:t,d:e,c:i}=Vn(n);if(qe(n)!==n.c||Ms(n))return"";if(n.detour&&n.footing===2)return ii(n).hint;if(Cu(n))return"";if(i===0&&e>40&&e<64&&Math.abs(t)>2.5&&Math.abs(t)<18)return"\u6CE5\u6CBC";let r=fa(n);return r&&Math.abs(e-r.d)<1.46&&Math.abs(t+2)<5.96&&r.until<=0&&r.until>-.11?"\u98DE\u7BAD":i===3&&e>80&&e<91&&Math.abs(t)>2.3&&Math.abs(t)<12?"\u72EE\u7FA4":i===5&&Math.abs(t)>5&&Math.abs(t)<16&&Math.min(Math.abs(e-32),Math.abs(e-78))>2?"\u6DF1\u6E0A":i===8&&n.i===4&&Math.abs(t)>4&&Math.abs(t)<8?"\u5DE8\u4EBA":i===11&&(n.i===2||n.i===3)&&e>38&&e<65?"\u6CB3\u6C34":""}function vp(n,t,e,i,r=()=>!0){if(n.dead||n.finished)return;let s=n.battle;n.elapsed+=t;let a=fa(n);if(n.weatherTime+=t,a&&a.until>.74&&a.until-t<=.74&&i("arrows"),s&&(n.turn||s.disarmed))return;for(let p of["cd","dash","guard","slow"])n[p]=Math.max(0,n[p]-t);let o=k_(n);if(o&&!n.slow&&!n.dash&&(n.slow=1.35,i("danger",o),Du(n,o==="\u6CB3\u6C34"?6:9,i),n.dead))return;let c=qe(n),l=e.run&&n.sp>1&&e.f,h=(l?9:n.freed?5.7:4.65)*(o?.55:1),f=e.f,d=e.r;n.dash>.14&&(h=16,!f&&!d&&(f=s?-1:1));let u=h*t/Math.max(1,Math.hypot(f,d)),g=n.yaw,x=ce(n.x+u*(f*Math.sin(g)+d*Math.cos(g)),-Ia,Ia),m=ce(n.d+u*(f*Math.cos(g)-d*Math.sin(g)),...s?[-8,111]:Pa(n));if(r(x,n.d)&&(n.x=x),r(n.x,m)){let p=De(n);(!((p.kind==="arch"||p.kind==="lock")&&Math.abs(n.x-p.x)<3)||n.d>=p.d-.85||m<p.d-.85)&&(n.d=m)}if(qe(n)!==c&&i("border"),qe(n)===n.c&&sp(n,t,i,r),n.sp=ce(n.sp+t*(l?-13+.6*go(n):n.cd>0?3:19+n.gifts[1]*3),0,100),s){let p=kn[De(n).kind],_=Ze(s,n);if(_<1.8){let b=_>.005?Ei(s,n):n.yaw+Math.PI;s.x=n.x-Math.sin(b)*1.8,s.d=n.d-Math.cos(b)*1.8}else if(_>2.62){let b=Math.min(_-2.62,(_>9?10:p.pace)*t);s.x+=(n.x-s.x)*b/_,s.d+=(n.d-s.d)*b/_}if(!s.aim&&(s.intent===1||s.intent===3)&&s.timer<.79&&(s.aim={x:n.x,d:n.d},i("charge")),s.intent===3&&s.aim&&s.timer<.31){let b=ce(t*6,0,1);_>2&&(s.x+=(s.aim.x-s.x)*b,s.d+=(s.aim.d-s.d)*b)}(s.timer-=t)<=0&&_p(n,i)}}var{sin:Je,cos:hn,abs:Ft}=Math,gi=n=>new Qt(n);function bp(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function z_(){let n=document.createElement("canvas");n.width=n.height=512;let t=n.getContext("2d"),e=bp(812);for(let r=0;r<7;r++){let s=2**(r+3),a=document.createElement("canvas");a.width=a.height=s;let o=a.getContext("2d"),c=o.createImageData(s,s);for(let l=0;l<s*s;l++){let h=e()*255;c.data.set([h,h,h,255],4*l)}o.putImageData(c,0,0),t.globalAlpha=1/(r+1)**.72,t.drawImage(a,0,0,512,512)}let i=new Jr(n);return i.wrapS=i.wrapT=Ui,i.userData.keep=!0,i}var V_,H_={\u5915\u7167:[2642296,16766361,16039560,16765332,2.45],\u6674\u5149:[1200266,16775391,11061204,16772539,2.16],\u66AE\u8272:[2367313,16752241,10056072,16758128,1.89],\u591C\u96FE:[527649,5468822,2505046,12247039,1.1],\u96E8\u5E55:[1648963,11452105,7373716,13496831,1.2],\u98CE\u66B4:[1183524,11495774,5848914,16749177,1.43],\u6668\u8F89:[1537959,16775114,16768942,16772019,2.84]};function Sp(n){let t={time:ls,wet:Er,evening:{value:0},night:{value:0},landscape:{value:so("sky.webp")},grain:{value:V_??=z_()},topColor:{value:gi(0)},bottom:{value:gi(0)},sun:{value:gi(0)}},e=new ye(new sr(395,48,24),new an({side:bn,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform sampler2D grain;uniform vec3 topColor,bottom,sun;uniform float time,wet,evening,night;uniform sampler2D landscape;
  void main(){
   vec3 d=normalize(v);float y=max(d.y,0.);
   vec2 uv=d.xz/(y+.062)*.088+time*.0017;
   float g=texture2D(grain,uv).r*.8+texture2D(grain,uv*3.).r*.2;
   float az=atan(d.x,-d.z)/3.141593;
   float x=1.-abs(1.-abs(az+.5));
   vec3 printColor=texture2D(landscape,vec2(x,clamp(.345+d.y*.927,.01,.995))).rgb;
   vec3 col=mix(printColor*vec3(1.39,1.24,1.16),topColor,smoothstep(.54,.81,y));
   col=mix(col,col*vec3(.74,.31,.34),evening);
   float luma=dot(col,vec3(.23,.63,.14));
   col=mix(col,vec3(.016,.028,.074)+luma*vec3(.047,.111,.227),night);
   float moon=distance(d,normalize(vec3(.27,.34,-1.)));
   vec3 cells=floor(d*460.);
   float star=step(.998,fract(sin(dot(cells,vec3(37.28,61.293,34.76)))*48372.));
   col+=night*vec3(.65,.78,1.)*((1.-smoothstep(.031,.034,moon))+.081*exp(-moon*7.)+star*smoothstep(.1,.37,y));
   col=mix(col,bottom*(.13+g*.27)+topColor*g+min(luma,.5)*.15,wet*.894);
   col=mix(bottom*.46,col,smoothstep(-.23,-.015,d.y));
   col+=.05*(g-.47)*smoothstep(.07,.3,y);
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
  }`}));e.renderOrder=-2,n.add(e);let i=new ea(16777215,2.2);i.castShadow=!0,Object.assign(i.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:2,far:103}),i.shadow.mapSize.set(1536,1536),i.shadow.normalBias=.038,i.shadow.bias=-25e-5;let r=new ta(14544639,11436115,1.4);return n.add(i,i.target,r),n.fog=new Oo(16766617,.009),(s,a,o,c)=>{let[l,h,f,d,u]=H_[o],g=a===0?1:.024;t.time.value=a;let x=o==="\u98CE\u66B4",m=x||o==="\u96E8\u5E55";Er.value+=((m?1:0)-Er.value)*g,Hi.value+=((x?2:m?1:.35)-Hi.value)*g;for(let[p,_]of[["night",o==="\u591C\u96FE"],["evening",o==="\u66AE\u8272"]])t[p].value+=((_?1:0)-t[p].value)*g;t.topColor.value.lerp(gi(l),g),t.bottom.value.lerp(gi(h),g),t.sun.value.lerp(gi(d),g),e.position.copy(s.position),n.fog.color.lerp(gi(f),g),n.fog.density+=((u<1.6?.016:.0081)-n.fog.density)*g,i.color.lerp(gi(d),g),i.intensity+=(u-i.intensity)*g,r.intensity=i.intensity*.53+.24+c,i.position.copy(s.position).add(new I(-31,26,-38)),i.target.position.copy(s.position)}}function Gi(n,t){return t>=104||t<=0||n===0&&t<24||n===5||n===8||n===11||n===3&&t>69?0:(3.5*Je(.094*t)+1.7*Je(.192*t))*ce((104-t)/9,0,1)}var pa=n=>Math.min(Ft(n-32),Ft(n-78));function qt(n,t,e){if(e>=vs&&n<11)return qt(n+1,t,e-Ve);if(e<vs-Ve&&n>0)return qt(n-1,t,e+Ve);if(n<11&&e>104||n>0&&e<0){let i=e<0?n-1:n,r=(e+(e<0?Ve:0)-104)/40,s=r*r*(3-2*r);return Nu(i,t,104)*(1-s)+Nu(i+1,t,0)*s+Math.sin(Math.PI*r)*(.52+.42*Math.sin(t*.4))}return Nu(n,t,e)}function Nu(n,t,e){let i=G_(n,t,e),r=ce((Ft(t)-12)/13,0,1),s=i*(1-r)+r*(1.69+1.31*Je((n*Ve+e)*.087+t*.09)+.62*hn(t*.29+e*.11)+(n===3?.23*e:n===9?.119*e:n===11?.27*Math.max(e-67,0):0));if(n===9&&Ft(t)<23&&(s=i),n===2&&e>87&&t>6||n===7&&t<-8.55&&e>16&&e<28)return i;if(Ft(t)>16)for(let a of yi[n]){if(Ft(t-a.x)>5||Ft(e-a.d)>5)continue;let o=ce((Math.hypot(t-a.x,e-a.d)-1.73)/3.25,0,1),c=1.69+1.31*Je((n*Ve+a.d)*.087+a.x*.09)+.62*hn(a.x*.29+a.d*.11)+(n===3?.23*a.d:n===9?.119*a.d:n===11?.27*Math.max(a.d-67,0):0);s+=(c-s)*(1-o*o*(3-2*o))}return s+Math.max(0,(Ft(t)-46)/28)**2*(12+5*Je((n*Ve+e)*.165+t*.06)+4*Je((n*Ve+e)*.051))}function G_(n,t,e){if(n===0&&e<22&&Ft(t)<13)return .06*Je(e*.43)+.03*hn(t*.81);let i=Ft(t),r=Je(t*.23+e*.28)*.255+hn(e*.13)*.34+Je(t*.71+e*.8)*.048,s=ce((i-10)/22,0,1)*(5+Je(e*.19)*4+hn(t*.73)*1.72+Je(e*.44+t*.22));if(n===8||n===6)return r*.12+s;if(n===11)return s+.22*r+.27*Math.max(e-67,0)-1.29*ce((18-Ft(e-52))/6,0,1);if(n===2&&e>87&&t>6)return r-ce((t-6)*.44,0,1)*18;if(n===7&&e>16&&e<28&&t<-8.6)return r-ce((-t-8.6)*.437,0,1)*12;if(n===9&&i>8&&i<23)return r+.119*e-ce(Math.min(i-8,23-i)/7,0,1)*ce((pa(e)-2)/6,0,1)*ce(Math.min(e,104-e)/10,0,1)*(14+4*hn(e*.21));if(n===7&&t>7)return r*.34-.98*ce((t-7)/2,0,1)+s;if(n===0&&Ft(e-55)<9){for(let[a,o]of Bl["0.3"].points)if(Math.hypot(t-a,e-o)<1.31)return-.058}return n===0&&Ft(e-52)<17?r*.32+s-.62*ce((17-Ft(e-52))/6,0,1):n===5?r+s-ce((i-5)/4,0,1)*2*ce((pa(e)-2)/4,0,1):r+s+(n===3?.23*e:n===9?.119*e:n===2?5*Math.exp(-(((e-27)/12)**2)):0)}function W_(n,t,e,i){let r=[4,5,8].includes(t),s=gi(r?6309442:t===10?5595502:t===0?8814902:6918461),a=t===0?-48:vs-Ve,o=t===11?178:vs,c=new nn(158,o-a,i?122:192,(o-a)*(i?1:1.5));c.rotateX(-Math.PI/2),c.translate(0,0,-(a+o)/2);let l=c.attributes.position,h=[],f=[];for(let g=0;g<l.count;g++){let x=l.getX(g),m=-l.getZ(g),p=qt(t,x,m),_=(t===0&&m<21||(t===6||t===8)&&m>=0&&m<=101)&&Ft(x)<18,b=Math.min(Ft(x-Gi(t,ce(m,0,104))),Ft(x-Jn(t,m))+.96,Ft(x-$n(t,m))+.96,Ft(m-32)+1.45+Math.max(0,Ft(x)-32),Ft(m-78)+1.36+Math.max(0,Ft(x)-31)),y=Ft(x)>15&&p>3&&b>3;l.setY(g,p);let A=_?1:ce(3.1+Je(m*.53)*.59+e()*.7-b,0,1),E=gi(y?12367786:_?16247005:r?9598572:t===0?16772287:15925229),R=_?ce((7-Ft(x))*.26,.35,1)*ce(.42+Ft(m-18)*.28,.5,1):1;E.multiplyScalar(R*(.95+.17*Je(x*.78+m*.21)+.12*hn(m*.69-x*.4)+e()*.16));let D=ce(Math.min(m+16,128-m)/14,0,1),w=Math.min(Ft(x),Ft(x-$n(t,m))+1,Ft(x-Jn(t,m))+1),v=ce(3.42-w,0,1);h.push((y?-1:r?1:A)*D+v*(1-D),_?1:0),E.lerp(gi(15918543),1-D),f.push(E.r,E.g,E.b),c.attributes.uv.setXY(g,x*.51,(m+t*Ve)*.51)}c.computeVertexNormals(),c.setAttribute("color",new ie(f,3)),c.setAttribute("pattern",new ie(h,2));let d=new fi({vertexColors:!0,roughness:.9});Nl(d,!0);let u=new ye(c,d);u.receiveShadow=!0,n.add(u)}function Rr(n,t,e,i,r,s,a=!1){let o=a?16771764:8745829,c=a?13932598:2635335;xe(n,o,t,e+r*.5-4,i,s,r+8);for(let l=0;l<6;l++){let h=l*Math.PI/3,f=t+Math.sin(h)*s,d=i+Math.cos(h)*s;if(ht(n,a?15254145:6509126,f,e+.5*r,d,.24,r+.5,.24),Pt(n,"cone",a?16764262:4274487,f,e+r+1,d,.26,2.56),a){ht(n,8680033,t+s*Je(h+.25),e+r*.64,i+s*hn(h+.25),.52,r*.38,.38);for(let u=0;u<4;u++)ht(n,16772524,t+s*Je(h+.25),e+r*(.5+u*.08),i+s*hn(h+.25),.54,.87,.418)}}for(let l of[.18,.72,.93,1])xe(n,a?14924911:5261118,t,e+l*r,i,s*1.094,.32);Pt(n,"cone",c,t,e+r+s*1.15,i,s*1.24,s*2.53),xe(n,16760916,t,e+r+s*2.55,i,.064,s*.83);for(let l=0;l<8;l++){let h=Math.PI*l/4;ht(n,o,t+hn(h)*s,e+r,i+s*Je(h),.55,.97,.56);for(let f of[.83,.53])ht(n,16761182,t+hn(h)*s,e+r*f,i+s*Je(h),.38,1.19,.27).rotation.y=-h}}function yp(n,t,e){for(let i of[-1,1]){Ct(ht(n,t,3.05*i,2.05,0,1.2,5.3,1.56),10,2.6,4);for(let r=0;r<6;r++)ht(n,e,3.05*i,.83*r,0,1.31,.09,1.72);ht(n,t,3.05*i,5.26,0,1.36,1.04,1.61),Pt(n,"cone",e,3.05*i,6.5,0,.81,1.68)}for(let i=0;i<=16;i++){let r=Math.PI*i/16;Ct(ht(n,i===8?e:t,3*hn(r),4.4+3*Je(r),0,.69,1.16,1.52),10,2.6,4).rotation.z=r+Math.PI*.5}}function X_(n,t,e){if(Pu(n,t),e){let i=[9905443,1467761,7819394][Math.floor(t()*3)];for(let r=0;r<9;r++)ht(n,r%2?i:16765577,(r-4)*.61,2.94,3.75,.625,.144,2.78).rotation.x=.38;ht(n,8211498,0,.594,4.5,5.25,1.21,1.11);for(let r of[-1,1])xe(n,5449745,r*2.59,1.35,5,.065,2.7);for(let r=0;r<24;r++)Pt(n,"rock",r<13?15038760:8296747,r*.2-2.35,1.291+t()*.15,4.6+t()*.2,.154)}}function Mp(n,t){n.customProgramCacheKey=()=>t?"forest":"grass",n.onBeforeCompile=e=>{e.uniforms.seconds=ls,e.uniforms.strength=Hi,e.vertexShader=`uniform float seconds,strength;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float bend=${t?"uv.y*uv.y":"color.r*1.6"};
 transformed.x+=bend*strength*(.14+.13*sin(seconds*2.5+position.z*.68)+.034*sin(position.x*4.+seconds*6.));`)}}function q_(n,t,e,i,r){let s=[],a=[],o=ot(n),c=[4,5,8].includes(t);for(let x=0;x<(r?159:238);x++){let m=e()>.5?1:-1,p=m*(9+e()*38),_=-15+e()*141,b=qt(t,p,_);if(Math.min(Ft(p-Jn(t,_)),Ft(p-$n(t,_)))<2.7||Ft(_-32)<2||Ft(_-78)<2||yi[t].some(v=>Math.hypot(v.x-p,v.d-_)<3.8)||t===0&&Ft(p-12)<3&&_<69||Math.hypot(Ft(p)-11,_-(t===8?41:24+t%4*8))<3||t===0&&_<22||Ft(p)<12&&(t===0&&_>75||t===2&&_>81||t===7&&_<31)||Ft(p)<19&&([6,8].includes(t)||pe[t].steps.some(v=>Math.hypot(v.x-p,v.d-_)<4))||t===11&&Ft(_-52)<20||(x%4===0||c)&&(Pt(o,"rock",x%2?6315092:4407104,p,b-.45,-_,1+e()*2,1+e()*(c?9:4),1.7).rotation.z=e()*.52,c||x%8===0))continue;i.push([p,_,.63]);let y=4+e()*10,A=x%4===1,E=A?.42:.04,R=A?.998:.416,D=y*(A?.58:.39),w=b-.48;for(let v=0;v<2;v++){let P=x*53.43+v*1.571;for(let[N,B]of[[-1,0],[1,0],[1,1],[-1,0],[1,1],[-1,1]])s.push(p+N*D*hn(P),w+y*B,-_+N*D*Je(P)),a.push(N<0?E:R,B)}}for(let x of o.children)Ct(x,7,2.2,4.42),x.material.color.setHex(9602941);if(s.length){let x=new Ye;x.setAttribute("position",new ie(s,3)),x.setAttribute("uv",new ie(a,2)),x.computeVertexNormals();let m=new Js({map:so("grove.webp"),alphaTest:.42,side:cn});Mp(m,!0);let p=new ye(x,m);p.castShadow=!0,n.add(p)}te(o);let l=ot(n);for(let x=0;x<(r?426:1120);x++){let m=e()*40-20,p=e()*118-6;if(Ft(m-Gi(t,p))>4&&x%2)continue;let _=e()**3*.22+.017;Pt(l,"rock",x%2?9796958:7888964,m,qt(t,m,p),-p,_,_*.43,_*.72)}if(te(l).castShadow=!1,c)return;let h=[],f=[];for(let x=0;x<(r?2900:7200);x++){let m=e()*118-6,p=(e()-.5)*98;if(t===0&&m<21||Math.min(Ft(p-Jn(t,m)),Ft(p-$n(t,m)))<1.61||Ft(p-Gi(t,m))<2.61+e()*.8||t===6&&Ft(p)<9)continue;let _=qt(t,p,m)-.064,b=e()*.38+.1,y=gi(x%13===0?16502366:x%17===0?16772567:t===0?12166226:7836739);for(let A=0;A<5;A++){let E=p+e()*.35,R=-m+e()*.35;h.push(E,_,R,E+.074,_,R+.04,E+e()*.32-.1,_+b*(.8+e()*.8),R-.06);for(let D of[.32,.49,1.42])f.push(y.r*D,y.g*D,y.b*D)}}let d=new Ye;d.setAttribute("position",new ie(h,3)),d.setAttribute("color",new ie(f,3)),d.computeVertexNormals();let u=new Js({vertexColors:!0,side:cn});Mp(u,!1);let g=new ye(d,u);g.receiveShadow=!0,n.add(g)}function wp(n,t,e){let i=bp(872+t*3),r=ot(n),s=[];if(t===4||t===5)for(let u of[-1,1])for(let g=0;g<53;g++){let x=u*(10.2+i()*10),m=g*2.43-12;if(pa(m)<6.5)continue;let p=Pt(r,"rock",12756123,x,-2,-m,2+i()*4,7+i()*(t===5?29:16),3+i()*2);p.rotation.z=-u*(.08+i()*.18),Ct(p,7,4,1.6),g%4===0&&Gn(n,u*(6.84+i()*2),t===5?-1.33:qt(t,u*7,m),-m,3+i()*5)}W_(n,t,i,e),q_(n,t,i,s,e);let a=14067019,o=16773067;if(t===0){lp(n,r),hp(r);for(let u=0;u<19;u++){let g=-17-i()*4,x=83+i()*19,m=Pt(r,"rock",14734012,g,4,-x,4+i()*2,10+i()*13,4.6);m.rotation.z=-.34,Ct(m,7,4)}for(let u=0;u<7;u++)Gn(n,-11.82,1+i()*3,-84-u*2.13,4);for(let u of[-1,1])bt(r,3875869,[u*3.72,1.67,-15.88],[u*3.237,2.54,-15.42],.082,.13),Gn(n,u*3.24,2.51,-15.42,1.49);for(let u of[-1,1])for(let g=0;g<4;g++){let x=u*8.37,m=10-g*7.37,p=ot(r,x,0,-m);p.rotation.y=-u*1.5708,Pu(p,i)}}if([1,6].includes(t))for(let u of[-1,1])for(let g=0;g<(t===6?14:6);g++){let x=t===6?g*8:g*9-24,m=u*(t===6?14:17+i()*8),p=ot(r,m,qt(t,m,x),-x);p.rotation.y=-u*1.57,X_(p,i,t===6),s.push([m,x,4.4])}if(t===6)for(let u=0;u<8;u++){let g=u*12;bt(r,4205089,[-12,6,-g],[12,6,-g],.033);for(let x=0;x<22;x++)Pt(r,"cone",[12199218,a,1402488][x%3],x-10.5,5.4,-g,.39,1.17).rotation.z=Math.PI}let c=[2,3,9,11].includes(t),l=t===0?-34:127;if(t===0||t===11)for(let u=0;u<(e?18:32);u++){let g=(i()-.5)*74,x=qt(t,0,l)-4,m=c?Math.max(1,36-Ft(g)):2,p=l+u%5*(t===0?-7:7);c&&Ft(g)<6||Rr(r,g,x,-p,m+6+i()*17,1.5+i()*2.86,c)}if(t===11){let u=qt(t,0,l);Rr(r,0,u,-l-23,62,4,!0);let g=ot(r,0,u-4,-l-7);ht(g,o,0,15,0,18,30,22);for(let m of[-1,1]){ht(g,a,4.5*m,35,0,14.51,.45,23).rotation.z=-m*.85,ht(g,o,11*m,10,0,6,20,22);for(let p=-10;p<12;p+=4)bt(g,o,[17*m,4,p],[6*m,29,p],.91,.66),Rr(g,15*m,0,p,15,1.12,!0);Rr(g,9*m,0,10,42,2.63,!0),Rr(g,5*m,0,10,33,1.09,!0)}ht(g,10384708,0,6,11.1,7.75,12,.31);for(let m=0;m<13;m++)ht(g,o,0,30+m*.73,10.85,17.95-m*1.36,.76,.3);let x=ot(g,0,23,11.12);xe(x,3962508,0,0,0,4.5,.18).rotation.x=1.57;for(let m of[4.77,4.31,1.52])Pt(x,"ring",a,0,0,.11,m);for(let m=0;m<12;m++)ht(x,a,0,0,.15,.124,9,.18).rotation.z=m*.2618;for(let m=0;m<12;m++){let p=m*.524;Pt(x,"gem",16771756,3.24*Je(p),3.24*hn(p),.212,.352,1.04,.24).rotation.z=-p}for(let m=0;m<12;m++){let p=ot(r,8*m-44,qt(t,0,112)-.6,-112);yp(p,o,a),ht(p,o,0,9,0,8,2,1.58);for(let _ of[-1,1])bt(p,a,[_*3,6.81,0],[_*3,16,0],.53,.018)}}for(let u of pe[t].steps){let g=ot(r,u.x,qt(t,u.x,u.d),-u.d);if(u.kind==="arch"||u.kind==="lock"){yp(g,c?o:7825488,c?a:4471091);for(let x of[-1,1]){Rr(g,x*7,-2,0,12,2.5,c),ht(g,c?o:6313814,x*15,2,0,18,7,2);for(let m=0;m<9;m++)ht(g,c?o:6643025,x*(8+2*m),6,0,1.05,1.51,2.11);s.push([u.x+x*3,u.d,1.02])}}else if(u.kind==="cross"){ht(g,5585191,0,3.8,0,.45,8.3,.45),ht(g,5585191,0,5.7,0,4.15,.46,.45);for(let x=0;x<14;x++)Pt(g,"rock",6971217,i()*3-1.5,.09,i()*2-1,.62,.52,.61)}else if(u.kind==="bench"){ht(g,7685413,0,.6,0,3,.19,1.06);for(let x of[-1,1])for(let m of[-1,1])xe(g,6043944,1.42*x,1.5,.96*m,.104,3.5);Pt(g,"cone",3626315,0,3.59,0,2.95,1.31)}else if(u.kind==="spring"){for(let x=0;x<12;x++)ht(g,11902848,1.13*Je(x*.524),.26,1.13*hn(x*.524),.619,.79,.35).rotation.y=x*.524;xe(g,4699079,0,.58,0,1.06,.09),xe(g,9824506,0,.92,0,.056,.84)}else if(u.kind==="stone")Ct(Pt(g,new Yo(1,2),14207154,0,.454,0,.735,1.196,.644),7,.962),Ct(ht(g,12036241,0,.09,0,1.52,.427,1.34),0,1.8),ht(g,a,0,.98,.513,.084,.56,.058),ht(g,a,0,1.043,.513,.412,.075,.059);else if(u.kind==="fire"){Gn(n,u.x,qt(t,u.x,u.d),-u.d,t===6?4.9:2.79);for(let x=0;x<6;x++){let m=x*1.047;bt(g,3613984,[.62*Je(m),.024,.62*hn(m)],[.175*Je(m),.88,.175*hn(m)],.086)}t===1&&(Ct(ht(g,16772058,0,1.73,-1,5.7,3.76,.4),0),rp(g),Gn(n,u.x,qt(t,u.x,u.d),-u.d-1.37,1.36))}else if(u.kind==="glass"){for(let x of[-1,1])bt(g,7424043,[x*.48,0,0],[0,1.51,0],.039);bt(g,a,[0,1.41,.736],[0,1.8,-.721],.085,.224)}else["roll","book"].includes(u.kind)&&(xe(g,7693133,0,.36,0,.32,.86),ht(g,8991781,0,.94,0,.51,.084,.4),xe(g,16771257,0,1.047,0,.076,.48).rotation.z=1.57)}if(t===8)for(let u of[-1,1])for(let g=0;g<10;g++)Rr(r,13*u,-1,-g*10,11+i()*6,5);if(t===7){for(let u of[-10.31,-6.4])Ct(ht(r,14337699,u,1.26,-25,.346,4,.462),1);Ct(ht(r,15057044,-8.31,3.14,-25,4.94,.41,.526),1);for(let u=0;u<35;u++)Pt(r,"gem",12437451,-9+i()*2,.19+i()*.71,-24+i()*1.7,.173,.41,.155).rotation.z=i()*2}if(t===7)for(let u=0;u<20;u++)ht(r,6833199,-3-u,1,-61,.18,2.5,.23),ht(r,8475697,-3-u,1.2,-61,1.17,.19,.19);let h=t===1?up(n,-2,qt(t,-2,14),-14):null,f=t===3?ip(n,qt):null;if(t===11){for(let u=0;u<16;u++){let g=2*Math.PI*u/16;hn(g)<-.5||Rr(r,54*Je(g),-5,-156+31*hn(g),36+14*hn(3*g),3.1,!0)}for(let u=0;u<14;u++){let g=(u-6.5)*4.4;ht(r,14333042,g,6.18,-109,4.3,.37,12)}}if(t===0)for(let[u,g]of Bl["0.3"].points)Ct(Pt(r,"rock",14538687,u,-.349,-g,1.27,.376,1.24),7,1.78,2.2);r.traverse(u=>{if(!u.isMesh||u.userData.finish)return;let{x:g,y:x,z:m}=u.scale;if(Math.max(g,x,m)<1.5)return;let p=u.material.color.r>.71,_=p?6:u.material.color.r>u.material.color.b*1.7?1:0;Ct(u,_,_===6?6.3:2.84,p?1.78:4.5)}),te(r);let d;return[0,5,7,11].includes(t)&&(d=new ye(new nn(80,t===5||t===7?153:t===0?26:29,88,116),new Ko({color:t===0?6377530:t===5?13912098:2791083,transparent:!0,opacity:.76,specular:16768936,shininess:33})),d.geometry.rotateX(-Math.PI/2),d.position.set(t===7?47:0,t===5?-1.03:-.196,-52),n.add(d)),{openGate:h,canWalk(u,g){return!(t===1&&Ft(u-4)<3.18&&Ft(g-75)<.6)&&!(t===0&&(g<14&&Ft(u)>4.21||Ft(g-18)<2.44&&Ft(u)>2.48||g>14&&g<22&&Ft(u)>3.22))&&!(t===0&&(u>3.67&&g>2&&g<6.5||u<-3.55&&g>6&&g<10.8))&&!(t===0&&u<-10.7&&Ft(g-91)<15)&&!(t===7&&u<-8.55&&g>16&&g<28)&&!(t===2&&g>87&&g<105&&u>6.41)&&!(t===9&&Ft(u)>8.2&&Ft(u)<23&&g>2&&g<101&&pa(g)>1.8)&&!((t===4||t===5)&&Ft(u)>8.5&&Ft(u)<23&&g>=-10&&g<=117&&pa(g)>1.9)&&!(t===8&&Ft(u)>8&&Ft(u)<18&&g>=-4&&g<=95)&&!yi[t].some(x=>x.kind==="mill"&&Math.hypot(u-x.x,g-x.d)<2.29)&&!s.some(([x,m,p])=>Math.hypot(u-x,g-m)<p)&&!pe[t].steps.some(x=>(x.kind==="lock"||x.kind==="arch")&&Ft(x.d-g)<1.26&&Ft(x.x-u)>2.37&&Ft(x.x-u)<24.5)},update(u,g){if(f?.(u,g),!d)return;let x=d.geometry.attributes.position;for(let m=0;m<x.count;m++)x.setY(m,Je(x.getX(m)*2+u*2+x.getZ(m))*.052+Je(x.getZ(m)*3.9+u)*.043);x.needsUpdate=!0,d.geometry.computeVertexNormals()}}}var Ir=new Map;function Tp(n,t,e,i,r){let s=n.createImageData(e,i),a=[4,5,8].includes(t);for(let o=0;o<e;o++)for(let c=0;c<i;c++){let l=r?(c/i-.5)*108:(o/e-.5)*108,h=r?o/e*144-16:128-c/i*144,f=qt(t,l,h),d=qt(t,l-.35,h)-f,u=qt(t,l,h+.35)-f,x=.94+(Math.abs(f%1.5)<.046?-.12:0)+.33*(u-d)+.046*Math.sin(o*51+c*91+o*c),p=(t===0||t===11)&&Math.abs(h-52)<14&&f<-.18||t===7&&l>7&&f<-.2?[101,150,153]:Math.abs(l)<10?[229,198,145]:a?[190,146,109]:[173,173,117],_=(o+c*e)*4;for(let b=0;b<3;b++)s.data[_+b]=p[b]*x;s.data[_+3]=255}n.putImageData(s,r?e*t:0,0)}function Y_(){if(Ir.has("all"))return Ir.get("all");let n=document.createElement("canvas");n.width=120*pe.length,n.height=88;let t=n.getContext("2d");pe.forEach((e,i)=>Tp(t,i,120,88,!0)),t.translate(0,44),t.scale(120/144,88/108);for(let e of[Jn,$n,Gi])t.beginPath(),pe.forEach((i,r)=>{for(let s=-16;s<128;s++)t.lineTo(s+16+144*r,e(r,s))}),t.strokeStyle="#6b3e1f",t.lineWidth=e===Gi?5:1.6,t.stroke(),e===Gi&&(t.lineWidth=2.6,t.strokeStyle="#fff0ad",t.stroke());return Ir.set("all",n.toDataURL()),Ir.get("all")}function Z_(n){if(Ir.has(n))return Ir.get(n);let t=document.createElement("canvas");t.width=432,t.height=576;let e=t.getContext("2d");Tp(e,n,432,576,!1);for(let i of[32,78])e.beginPath(),e.moveTo(216+Jn(n,i)*4,512-i*4),e.lineTo(216+$n(n,i)*4,512-i*4),e.strokeStyle="#80562f88",e.lineWidth=2,e.stroke();e.translate(216,512),e.scale(4,-4);for(let i of[Jn,$n,Gi]){e.beginPath();for(let r=-16;r<=128;r++)e.lineTo(i(n,r),r);e.strokeStyle="#80562f",e.lineWidth=i===Gi?1.6:.56,e.stroke(),i===Gi&&(e.strokeStyle="#ffe5ae",e.lineWidth=.97,e.stroke())}e.fillStyle="#684225";for(let i of pe[n].steps)e.beginPath(),e.arc(i.x,i.d,.91,0,7),e.fill();return e.strokeStyle="#55331688",e.lineWidth=.4,e.strokeRect(-53,-15,106,142),Ir.set(n,t.toDataURL()),Ir.get(n)}function zl(n){let t=n.pack;return'<div class="stock">\u6728\u6599 \xD7 '+t.wood+"\u3000\u836F\u8349 \xD7 "+t.herb+"\u3000\u9EA6\u7A57 \xD7 "+t.grain+"\u3000\u9762\u7C89 \xD7 "+t.flour+"</div>"}function Ep(n,t){let e=Vn(n),i=c=>"left:"+(c.x+54)/108*100+"%;top:"+(128-c.d)/144*100+"%",r=c=>i(c.c===0&&c.d<12?{x:c.kind==="wood"?11:c.kind==="fruit"?-8:-13,d:c.kind==="fruit"?13:1}:c),s=yi[t].filter(c=>!mo(c)||!mn(n,c)),a=(c,l)=>'<button data-a="pin'+c.id+'" class="'+(n.pack.pin===c.id?"pinned ":"")+(l?"site":"marker")+'" '+(l?"":'style="'+r(c)+'" title="'+c.name+'"')+"><b>"+Ku[c.kind]+"</b>"+(l?" "+c.name+" "+(mn(n,c)?"\u2713":""):"")+"</button>",o=(c,l)=>(c+(l+16)/144)/pe.length*100;return'<div class="districts" style="background-image:url('+Y_()+')"><i style="left:'+o(e.c,e.d)+"%;top:"+(e.x+54)/108*100+'%"></i>'+pe.map((c,l)=>'<button title="'+c.name+'" class="'+(l===t?"chosen":"")+'" data-a="district'+l+'"><span>'+(l+1)+"</span></button>").join("")+'</div><div class="cartography"><div class="parchment" data-region="'+t+'" style="background-image:url('+Z_(t)+')">'+s.map(c=>a(c,!1)).join("")+(n.pack.point?.c===t?'<b class="goal" style="'+i(n.pack.point)+';color:#bc2412">\u271A</b>':"")+(t===n.c?'<b class="goal" style="'+i(De(n))+'">\u25C6</b>':"")+(t===e.c?'<b class="here" style="'+i(e)+";--angle:"+n.yaw+'rad">\u25B2</b>':"")+'<strong>N</strong></div><div class="legend"><h3>'+pe[t].name+"</h3><small>\u25B2 \u4F60\u7684\u4F4D\u7F6E\u3000\u25C6 \u4E3B\u7EBF\u76EE\u6807</small>"+zl(n)+'<div class="destinations">'+s.map(c=>a(c,!0)).join("")+'</div><small>\u70B9\u56FE\u6807\u6216\u7A7A\u5730\u6807\u8BB0\uFF0C\u6309 F \u5F15\u8DEF\u3002\u6572\u949F\u5BFB\u627E\u9057\u7269\uFF0C\u70B9\u71C3\u8425\u706B\u53EF\u5728\u8425\u5730\u95F4\u5F80\u8FD4\u3002</small><div class="trip"><button class="outline" data-a="quiet">'+(n.pack.quiet?"\u663E\u793A\u4E3B\u7EBF":"\u9690\u85CF\u4E3B\u7EBF")+'</button><button class="primary" data-a="resume">\u8FFD\u8E2A\u4E3B\u7EBF</button></div><small>\u65C5\u4EBA\u9057\u7269\u3000'+go(n)+" / 12\u3000\u5954\u8DD1\u6D88\u8017 \u2212"+Math.round(go(n)*60/13)+"%</small></div></div>"}var ma=12029538,Fu=14461269,Ai=4404530,Xn=(n,...t)=>Ct(ht(n,ma,...t),1,1.37,3.4);function J_(n){let t=ot(n);Ct(We(t,16640719,[[-1,2.24,1],[.46,2.21,1],[6,1.57,1],[6.9,1.58,1]],.008,32),10,3,2.6),Ct(Pt(t,"cone",11760982,0,8.21,0,2.17,3.2),2,2,4);for(let i of[1,4.3,6.46])xe(t,Ai,0,i,0,2.24-i*.092,.14);for(let i of[1,4])ht(t,Ai,0,i,2.27-i*.09,1,1.95,.22),Xn(t,0,i,2.37-i*.09,.8,1.81,.1);let e=ot(n,0,5.91,2.61);xe(e,Ai,0,0,0,.29,2.5).rotation.x=Math.PI/2,Xt(e,Fu,0,0,1.24,.19);for(let i=0;i<4;i++){let r=ot(e);r.rotation.z=i*Math.PI/2,Xn(r,0,2.51,.14,.168,5.13,.162),Ct(ht(r,16772028,.57,3.05,.04,1.09,3.72,.054),6,2,2.33);for(let s=0;s<8;s++)Xn(r,.57,1.17+s*.54,.102,1.18,.056,.088);Xn(r,1.104,3.05,.076,.073,3.92,.06)}return te(t),te(e),i=>{e.rotation.z=i*.38}}function $_(n){let t=ot(n);for(let s of[-1,1]){Xn(t,s*.76,1.45,0,.192,3.21,.212);for(let a of[-1,1])bt(t,ma,[s*.76,1.28,0],[s*.76,0,a*.66],.07);for(let a of[.19,2.79])ht(t,Ai,s*.76,a,0,.23,.13,.24)}Xn(t,0,3,0,2.16,.22,.36);for(let s of[-1,1])Ct(ht(t,9323824,s*.63,3.36,0,1.54,.132,1.6),2,1.3,4).rotation.z=-s*.45;let e=ot(n,0,2.87,0);xe(e,Ai,0,-.19,0,.074,.5),We(e,Fu,[[-1.38,.55,1],[-1.3,.55,1],[-1.22,.43,1],[-.6,.294,1],[-.52,.268,1],[-.43,.002,1]],.003,28),Xt(e,Ai,0,-1.41,0,.104);for(let s of[-.71,-.8,-1.27])xe(e,8606502,0,s,0,-s*.38+.048,.053);bt(t,ma,[.37,2.86,0],[.42,.67,0],.021),te(t),te(e,.61);let i=-10,r=!1;return(s,a)=>{a&&!r&&(i=s),r=a,e.rotation.x=Math.sin((s-i)*6)*Math.exp(i-s)}}function K_(n){let t=ot(n);for(let i=0;i<13;i++){let r=i*2*Math.PI/13;Pt(t,"rock",8485490,.69*Math.cos(r),.058,.69*Math.sin(r),.202,.171,.182),i%2===0&&bt(t,5650471,[.56*Math.cos(r),0,.56*Math.sin(r)],[0,.49,0],.062)}for(let i of[-1,1]){let r=Ct(ht(t,13741171,i*.793,.68,-2.37,2.22,.077,2.95),6,1,2);r.rotation.z=-i*.784,bt(t,ma,[-1.64*i,0,-.82],[0,1.53,-.82],.053)}Xn(t,0,1.524,-2.36,.102,.121,3.3);let e=Gn(n,0,.11,0,1.52);return te(t),(i,r)=>{e.visible=r}}function j_(n,t,e){let i=ot(n);for(let o=0;o<61;o++){let c=38+o*.459,l=Vl(c,e);if(Xn(i,0,l-.11,39-c,2.98,.22,.448),o%6===0)for(let h of[-1,1]){let f=h*1.49;Xn(i,f,l-1.36,39-c,.13,4.4,.135),o<60&&bt(i,ma,[f,l+.716,39-c],[f,Vl(c+2.754,e)+.716,39-c-2.754],.037)}}let r=ot(n);for(let o=0;o<5;o++)Xn(r,-.45,.085+o*.135,0,1.94,.13,.46).rotation.y=o*.19;for(let o=0;o<4;o++)xe(r,Ai,.61+o*.12,.49,.31,.025,.18);te(r),te(i);let s=null,a=0;return(o,c)=>{c&&s===!1&&(a=o),s=c,i.visible=c,r.visible=!c,i.position.y=a?-1.73*Math.max(0,1-(o-a)/.98)**2:0}}function Vl(n,t){let e=Math.min(1,Math.max(0,Math.min((n-38)/4,(65.54-n)/4)));return(1-e)*t(0,12,n)+.05+e*.98}function Q_(n,t,e){let i=ot(n);switch(t.kind){case"chest":{let r=ot(n,0,.63,-.39);Xn(i,0,.06,0,1.21,.12,.81);for(let c of[-1,1]){Xn(i,.56*c,.34,0,.1,.56,.81),Xn(i,0,.34,.363*c,1.21,.56,.084);for(let l of[-1,1])ht(i,Ai,.43*c,.318,.399*l,.094,.61,.056)}for(let c=-5;c<=5;c++){let l=c*.252;Xn(r,0,.27*Math.cos(l),.39+.39*Math.sin(l),1.22,.084,.137).rotation.x=l;for(let h of[-1,1])ht(r,Ai,h*.43,.31*Math.cos(l),.39+.427*Math.sin(l),.09,.058,.127).rotation.x=l}ht(r,Fu,0,.015,.832,.24,.27,.042),Xt(r,Ai,0,.01,.87,.045),te(i),te(r);let s=e(n,0,.66,0,1.9,16756809),a,o=-2;return(c,l)=>{a===!1&&l&&(o=c),a=l;let h=l?Math.min(1,(c-o)/.85):0;r.rotation.x=-1.91*(1-(1-h)**3),s.position.y=.67+h,s.material.opacity=Math.sin(h*Math.PI),s.visible=h>0&&h<1}}case"fruit":for(let r=0;r<14;r++){let s=Math.cos(r*3.7)*.29,a=Math.sin(r*3.7)*.24;Xt(i,r%3===1?14722606:11088919,s,.72+.071*Math.sin(r),a,.079),bt(i,5072171,[s,.783,a],[s+.025,.87,a],.008)}break;case"herb":for(let r=0;r<19;r++){let s=.28*Math.sin(r*13),a=.33*Math.cos(r*5),o=.49+.22*Math.cos(r*9);bt(i,5468214,[0,0,0],[s,o,a],.016),Xt(i,7250763,s*.7,o*.55,a,.053,.181,.059).rotation.z=s*3,Xt(i,11438299,s,o,a,.068,.107,.066)}break;case"wood":if(t.id===1)break;for(let r=0;r<6;r++)bt(i,7357485,[-.63,r*.087,.19*Math.sin(r)],[.74,.09+r*.08,.17*Math.sin(r)],.107);break;case"grain":for(let r=0;r<101;r++){let s=Math.sin(r*7.4)*2.35,a=Math.cos(r*4.64)*1.21,o=.73+.17*Math.cos(r);bt(i,12159801,[s,-.4,a],[s+.117,o,a],.017),Xt(i,16172632,s+.123,o,a,.041,.17,.048).rotation.z=-.19}break;case"oven":Ct(ht(i,13872780,0,.41,0,1.79,1.08,1.46),10,1.5,3),Ct(Xt(i,14396812,0,.93,0,.86,.78,.73),0,1.5,3),Xt(i,Ai,0,.99,.558,.51,.46,.219),Ct(ht(i,15125178,0,1.72,-.33,.422,1.17,.433),10,1.32,3),Gn(n,0,.727,.724,.726);break}return i.children.length&&te(i),(r,s)=>{i.visible=!(mo(t)&&s)}}function Ap(n,t,e,i){let r=yi[t].map(s=>{let{x:a,d:o,kind:c}=s,l=ot(n,a,c==="bridge"?0:e(t,a,o),-o),h=c==="mill"?J_(l):c==="bell"?$_(l):c==="camp"?K_(l):c==="bridge"?j_(l,t,e):Q_(l,s,i),f={camp:1.27,bell:1.28,chest:1.24,mill:2,wood:1,oven:1.42,bridge:1.24,fruit:1.24}[c]??1,d=i(l,0,f,c==="mill"?2.55:0,.46,16770711);return(u,g)=>{let x=mn(u,s);h(g,x),d.visible=!x&&Math.hypot(u.x-a,u.d-o)<25,d.position.y=f+.1*Math.sin(2.21*g+s.id),d.material.opacity=.71+.28*Math.sin(g*3.51)}});return(s,a)=>r.forEach(o=>o(s,a))}function Cp(n,t){let e=new Zr,i=new ts(-1,1,1,-1,0,1),r=!t&&n.extensions.has("EXT_color_buffer_float"),s=new li(1,1,{type:r?Tr:ni,depthTexture:new $r(1,1),samples:t||matchMedia("(pointer: coarse)").matches?0:2}),a=new vt,o={colorTex:{value:s.texture},depthTex:{value:s.depthTexture},px:{value:new vt},lens:{value:new vt},focus:{value:0},punch:{value:0}},c=new an({depthTest:!1,depthWrite:!1,uniforms:o,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 coord;
    uniform sampler2D colorTex,depthTex;
    uniform vec2 px,lens;
    uniform float focus,punch;
    float depthAt(vec2 p){
      return lens.x*lens.y/(lens.y-texture2D(depthTex,p).x*(lens.y-lens.x));
    }
    void main(){
      vec2 p=coord,uv=p-.5;
      float z=depthAt(p);
      float coc=focus*smoothstep(1.47,3.1,z);
      float radius=clamp(.19/z,.006,.032);
      vec2 aspect=vec2(px.x/px.y,1.);
      float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
      vec2 spiral=vec2(cos(noise*6.28),sin(noise*6.28));
      vec3 center=texture2D(colorTex,p).rgb,halo=vec3(0.),blur=vec3(0.);
      float occ=0.,weight=0.;
      for(int i=0;i<12;i++){
        float r=(float(i)+.5)/12.;
        spiral=mat2(-.737,.676,-.676,-.737)*spiral;
        vec2 off=aspect*spiral*sqrt(r);
        float delta=z-depthAt(p+off*radius);
        occ+=smoothstep(.009,.105,delta)*(1.-smoothstep(.18,.92,delta));
        vec2 sampleUv=p+off*(.014+.012*punch);
        vec3 c=min(vec3(2.2),texture2D(colorTex,sampleUv).rgb);
        halo+=max(vec3(0.),c-.49);
        if(coc>.0){
          float w=smoothstep(1.37,1.65,depthAt(sampleUv));
          blur+=w*c;
          weight+=w;
        }
      }
      vec3 light=mix(center,blur/max(1.,weight),coc*.94);
      light*=1.-.068*occ*(1.-smoothstep(12.,40.,z))*(1.-.74*focus);
      light+=halo*(.036+.04*punch);
      // Cool bounced skylight and a soft shoulder for sunlit stone and fire.
      light*=vec3(1.06,1.035,1.);
      light+=vec3(.002,.004,.009)*(1.-smoothstep(.01,.21,light.g));
      light=pow(max(vec3(0.),light),vec3(1.085))*1.24;
      light=light/(1.+.37*light);
      light*=1.-.67*dot(uv,uv);
      gl_FragColor=vec4(light,1.);
      #include <colorspace_fragment>
    }`});return e.add(new ye(new nn(2,2),c)),(l,h,f,d)=>{n.getDrawingBufferSize(a),(s.width!==a.x||s.height!==a.y)&&s.setSize(a.x,a.y),o.px.value.set(1/a.x,1/a.y),o.lens.value.set(h.near,h.far),o.focus.value=f?1:0,o.punch.value=d,n.setRenderTarget(s),n.render(l,h),n.setRenderTarget(null),n.render(e,i)}}var ga=2365986,xa=3418421,Rp=12949605,Ci=5653321,_a=[-1,1],{sin:In,cos:co,PI:Wi}=Math;function qn(n,t,e,i=Rp){let r=new Fi(t.map(o=>new I(...o))),s=new Oi(r,13,e,8,!1),a=s.attributes.position;for(let o=0;o<a.count;o++){let c=Math.floor(o/9)/13,l=r.getPointAt(c),h=new I().fromBufferAttribute(a,o).lerp(l,c*.99);a.setXYZ(o,h.x,h.y,h.z)}s.computeVertexNormals(),s.userData.wrap=!0,Ct(Pt(n,s,i,0,0,0),7,.63,6.4)}function tv(n,t){let e=ot(n,t*.255,1.56,-.33),i=[.32,.51,-.46],r=[1.29,1.176,.038],s=[[3.26,.13,-.266],[2.56,-.38,-.28],[1.76,-.701,-.44],[.911,-.823,-.56],[.147,-.567,-.338]];bt(e,Ci,[0,0,0],i,.152,.089),bt(e,Ci,i,r,.087,.067),qn(e,[r,[1.47,1.44,-.06],[1.399,1.68,.02]],.09);let a=(o,c)=>{let l=s[o];return new I(...r).lerp(new I(...l),c).add(new I(.136*In(Wi*c),(.31-o*.062)*In(Wi*c),-.17*In(Wi*c)))};for(let o=0;o<s.length;o++){let c=Array.from({length:6},(d,u)=>a(o,u/5).toArray());qn(e,c,o?.042:.099,Ci);let l=c.at(-1);if(qn(e,[c.at(-2),l,[l[0]+.049,l[1]-.139,l[2]+.083]],.032),!o)continue;let h=new nn(1,1,12,14),f=h.attributes.position;for(let d=0;d<f.count;d++){let u=d%13/12,g=(Math.floor(d/13)+.01)/14,x=a(o-1,g).lerp(a(o,g),u),m=In(Wi*u);f.setXYZ(d,x.x,x.y+m*.192*g*g,x.z-.192*m*In(Wi*g))}h.computeVertexNormals(),h.userData.wrap=!0,Ct(Pt(e,h,16409159,0,0,0),8,.72,2.89);for(let d=1;d<6;d++){let u=d/6,g=[.1,.39,.68,.94].map(x=>{let m=a(o-1,x).lerp(a(o,x),u+.035*In(x*33+d));return m.y+=In(Wi*u)*.192*x*x,m.z+=.009-.192*In(Wi*u)*In(Wi*x),m.toArray()});qn(e,g,.014,8658453)}}return te(e,.18),e.scale.x=t,e}function Ip(){let n=ot(),t=ot(n),e=ot(t),i=ot(t,0,1.887,.28),r=_a.map(o=>tv(t,o));Ct(We(e,7889506,[[.51,.157],[.746,.278],[.99,.269],[1.286,.425],[1.594,.573],[1.75,.373],[1.86,.269,1,.113]],.055,37),8,.516,2.9);for(let o=0;o<12;o++){let c=.276+Math.max(0,o-3)*.032;for(let l=0;l<16;l++){let h=(l+o*.5)*Wi/8,f=Pt(e,"gem",[5258039,Ci,3549232][(o+l)%3],In(h)*c,.779+o*.082,co(h)*c*.78,c*.228,.123,.051);f.rotation.order="YXZ",f.rotation.set(-.274,h,0)}}for(let o=0;o<7;o++)qn(e,[[0,1.434+o*.062,-.23],[0,1.54+o*.064,-.46],[0,1.623+o*.083,-.726]],.116,Ci);for(let o=0;o<9;o++){let c=o/9;bt(e,xa,[0,.86-.635*c,-.13-1.58*c],[0,.79-.635*c,-.32-1.58*c],.18-.15*c,.166-.15*c)}te(e,.38),Xt(i,xa,0,0,0,.333,.333,.341),Xt(i,ga,0,-.14,.29,.215,.201,.161),Xt(i,15289368,0,-.153,.401,.129,.112,.054),Xt(i,ga,0,.003,.478,.129,.065,.07);for(let o of _a){for(let c=0;c<19;c++){let l=c*2.4;qn(i,[[o*(.177+.079*co(l)),.194-c*.021,.14],[o*(.35+.05*In(l)),.267-c*.032,-.04],[o*(.566+.105*co(l)),.304-c*.054,-.28+.096*In(l)]],.086,c%2?4727590:ga)}qn(i,[[o*.135,.191,.009],[o*.302,.34,-.069],[o*.449,.49,-.31],[o*.42,.715,-.41],[o*.314,.831,-.35]],.145),qn(i,[[o*.023,.118,.331],[o*.15,.178,.274],[o*.34,.24,.026]],.072,Ci),Xt(i,16741135,o*.125,.087,.271,.091,.029,.061).rotation.z=o*.38,Xt(i,7355953,o*.095,-.05,.376,.116,.084,.125),qn(i,[[o*.141,-.067,.435],[o*.176,-.181,.432],[o*.129,-.283,.472]],.041);for(let c=0;c<4;c++)bt(i,Rp,[o*(.022+.028*c),-.098,.475],[o*(.022+.028*c),-.16,.47],.016,.001)}for(let o of _a){for(let c=0;c<6;c++)for(let l=0;l<4;l++){let h=.135-l*.081;Pt(i,"gem",c%2?9593932:5719114,o*(.183+.032*c),h+.037*c,.281-.036*c,.059,.111,.045).rotation.set(-.25,.24*o,o*(.75+c*.057))}for(let c=0;c<9;c++){let l=o*(.052+.018*c),h=.503-.0021*c*c;bt(i,ga,[l,-.048,h],[l+o*.013,-.042,h+.008],.006)}}for(let o of i.children)o.geometry.type==="SphereGeometry"&&o.material.color.r<.9&&Ct(o,7,.32,6.5);te(i,.143),n.userData.muzzle=ot(i,0,-.164,.511);let s=ot(i,0,-.199,.124);Xt(s,Ci,0,-.038,.194,.192,.094,.203);for(let o of _a)qn(s,[[o*.115,-.03,.31],[o*.117,.02,.333],[o*.11,.115,.376]],.034);Ct(s.children[0],7,.33,6),te(s);let a=[];for(let o of _a){let c=ot(t,o*.493,1.536,0);Xt(c,xa,0,-.052,0,.246,.279,.24);for(let h=0;h<4;h++)qn(c,[[0,.024,.074-h*.069],[o*.208,.159,-h*.069],[o*(.36+.075*h),.422,-.19-h*.064]],.096,Ci);bt(c,Ci,[0,0,0],[o*.17,-.503,-.069],.162,.103),bt(c,xa,[o*.17,-.448,-.078],[o*.227,-.883,.304],.176,.096);for(let h=0;h<4;h++){let f=o*(.094+h*.093);qn(c,[[o*.218,-.82,.253],[f,-.953,.383],[f,-1.157,.489]],.083,Ci),qn(c,[[f,-1.042,.413],[f,-1.144,.493],[f-o*.026,-1.19,.644]],.037)}for(let h=0;h<9;h++)for(let f=0;f<4;f++){let d=h*.36-1.3,u=Pt(c,"gem",f%2?6639178:4272177,o*(.014*f+.242*In(d)),.036-.081*f,.243*co(d),.069,.104,.041);u.rotation.set(.17,o*d,o*.21),Ct(u,7,.275,6.2)}Ct(c.children[0],7,.518,6.4),te(c,.235);let l=ot(n,o*.176,.828,0);bt(l,xa,[0,0,0],[o*.108,-.391,.103],.186,.124),bt(l,Ci,[o*.108,-.353,.108],[o*.108,-.704,-.067],.129,.113),Xt(l,ga,o*.112,-.71,.079,.191,.127,.289);for(let h=-2;h<=2;h++)qn(l,[[o*.107+h*.067,-.701,.162],[o*.107+h*.069,-.682,.334],[o*.107+h*.076,-.775,.427]],.051);te(l),a.push({leg:l,arm:c,i:o})}return n.scale.setScalar(1.38),n.userData.pose=(o,c=0,l=0,h=0,f=0)=>{let d=In(o*3.4),u=In(l*Wi);t.position.set(0,.079+.071*d,-.15+.125*u),t.rotation.set(.18*u-f*.189,u*.197,.022*d),i.rotation.x=.099+.12*d+.217*f,i.rotation.y=.122*co(o*1.7),s.rotation.x=.112+.36*u+.085*d,r.forEach((g,x)=>{g.rotation.y=(x?1:-1)*(.32+.274*d),g.rotation.z=(x?1:-1)*(.14*co(o*3.4)+u*.33)});for(let{leg:g,arm:x,i:m}of a)g.rotation.x=c*.32*In(o*7)*m,x.rotation.x=-.24+.165*d-u*(m>0?1.87:1.294),x.rotation.z=m*(.159+.22*u)},n}var Ou=[0,0,0,0];function Pp(n){let t=[{at:0,value:Ou}],e=.14,i=!0,r=(s,a=Ou)=>t.push({at:e+=s,value:a});for(let s of n.toLowerCase().normalize("NFD")){if(/[，、：；,:;。！？…!?\.]/u.test(s)){r(.1),r(/[。！？…!?\.]/u.test(s)?.38:.21),i=!0;continue}if(/[\s]/u.test(s)){r(.06);continue}if(/[mbp]/.test(s)){r(.078);continue}let a=/[\p{Script=Han}\p{Script=Katakana}\p{Script=Hiragana}]/u.test(s);if(!a&&!/[aeiouy]/.test(s))continue;let o=s.codePointAt(0),c=/[ou我不如无说路主出过ことう]/u.test(s),l=!c&&/[ie你的是里以见心行いえ]/u.test(s),h=c?.51:l?.38:.57+o%6*.056,f=(a?.175:.125)+o%7*.011;r(f*.49,[h,c?.88:.04,l?.84:.09,i?1:.21]),r(f*.51,[.13,c?.26:.03,l?.19:.02,i?.63:.18]),i=!1}return r(.16),t}function Dp(n,t){if(t<=0||t>=n.at(-1).at)return Ou;let e=n.findIndex(a=>a.at>t),i=n[e-1],r=n[e],s=.5-.5*Math.cos(Math.PI*(t-i.at)/(r.at-i.at));return i.value.map((a,o)=>a+(r.value[o]-a)*s)}var Lp=Ju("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ewWWAOoe9wS9AB4fJgS+AO8eSgPfAkEgZgF1Ah4heQOEAj4hOAOXAloh8QKnAm4hpQK2AnchVALCAv4gewLNAgghQQKUAqEgMAOeAskg9gK0AucguwLNAqcgaALUArEgNgKvAhsg6AK3AmEgwwLBAowgmgKFAqgefwF6AoQenQGlAhUfTgGUAt0eZAF3AlweyQFxAj4eBgLYAqsgAgLVAgwh9QHGAm4h9QGyApcf3QLUAj4g3wHdAiogsAHnAqAfagHcAlkfaQGsAp4ejAKzAhwfqgIiA/kfjwElAxMgnQFGAyMgjwFFA/4fdAGuAkUeRQKmAmAebQK4Apse2QG3Amse9gG+ArAfnwK9AmofnAK8Al4fiAK+ApgfiALmApwe2QHrAr4evgEZA7geqwESA5YezAHEAjogiQLKAlMgZAK2An8ftwLtAi8gIALgAiggQALxAhsgQQIPAzkgKALYAkceNgLbAkkeEgL2AkseBgL4AlYeLgLUAhsgYQLYAvsfXALKAhYffgHoAmEe8QEDA18e7AHBAuMfkgLBAsUfgAIhA9UfgQFCA9AfYgHiAhQglAG6ApwedALIAl4eYALgAnAeTwLEAqAeagL3Au0eowH/AhcfjgEaAxAfcwEZA+cehwHXAscfYQLvAuIfVwLMAuEfbgICA2weIALjAosePwLHAhUfZgLAAlgfbgLCAhMfgAI0A7cergErA58eyQEKAwIgQwLJAr0eXQJzA+QfhQFyA8AfdQELA1oeCgLCAocfbgLIAq4fagJfAzMgxwFvAwognQFAA0gguwFeA4MfYAFSA04fXwErA1UfZAE6A5UfWAE/AwgfdQEWA2oe5QElAxsgKgI+A+seiAFKAzwg9AE0A14g7AEBA+ofPAITAwAgIgJOAxgfggFEA/QemAE0AxUg8AFHAxIgyAHDAlIfWwLEAnkfYQIyA60e1gEjA5Ee5gHdArQfWALuAssfTwL3ApUeIwLbAqceOQLTAhsfUwI5A9QesQHMAsseUwJSA9sfkgFSA7kfgAERA4oeBwLLApwfXQJOA/wfqQFSA38fdwFVA0YfdgHUApEfVwLIAm4fVwLDAmgfTgLRAoYfUAIJA6YeCgIZA7Ye8gEQA88e+gEEA7keFAI5A9EfmAEzA+4frwEzA+YfvwE6A8cfrAHEAtoeSALfAr0eOALZAs0eNQK+AuYeQAICA/kfGAL4At4fMwLsAtMfLgLpAvEfFgI4AwMfnAFEAyMfjwFIAy0fmAE6AxAfpwHBAksfTALAAkofRQIdA84e2wEmA+cetwEpA/0evAEVA+Ae3gHrArwfRgLrArcfPwI8A64fiQFEA6YfowH0AqweJgL/Ar8eKwLOAi4fKAK8AkwfQALWAiofKwK3AuoeOwIiA+8f2AEwA9wfxgEnA/0f0AFOA2wfoQFPA0MfnAFMA0EflgFMA3AfmgFKAzAfoAEMA+0f8wETA/4f8AEWA/Ee5QEUA+UeAwLfApgfQgLoArAfOALiAqIfSgICA9YeJgLFAtQeMAKhAvYe/wGrAvge7AGgAgsf5gGcAgsfAQLLAmkfMAK+AlofMAK+AlgfJALGAmIfJAL4Aowf7wH+Aogf5wESA5Qf5gEGA5gf8gGYAh8fDAKYAgEfFgLZAj4fwQHPAiwfxgHfAhUfwgHuAisfuwEdA38f0AEaA40f3AH/AoIf3QH8Anof1QHqAlsfvAHfAlAfvgH6AkIfuAEIA1QfugG2Av0e3gGsAhQf1QGbAjIfDgKoAkAfFAKtAkEfIQKUAhIfIALzAmofxQETA2cfwQHiApofDQLYApYfGALWAocfDALdAosfBgInAzwftAEvA1MftgEzA2sfuwEjA60f4gEUA7Mf7QHPAnEfOQLAAl4fOgLWAnkfKQLYAoQfMwLhAt4eFQL0AugeDAI2A4ofxwEuA6Af1QG0AjsfKwKcAvceKwLVAqYfGgLdApYfKQLZAogfHwLuAvwe4wEDAxIfygHJAgEf0QG2Ak8fLAK6Ak4fNwKjAuQeIQLpAvAe9AH4Apsf/QH9ArYf+QEVAygfvAHfArEfCgLhAqkfUgLbAiQfPALJAgMgfAIwAwofwQElAxMfygEQA/8e6gHZAs0fJgLiAqYfMgLVArwfIAJGA6IfrQE6A8MftgE6A7UfxgFEA5gfuAEPA9oeHAIDA+oeFwLxAt8eHQLRAn4fSALCAmQfSALAAmEfQQLQAncfQgIIA/ceAAIsA8of1QGuAtYeLAKnAuoeMwLYAuIfEQLaAswfEAI+AxgfrwFNAzcfqgFAAyMfuQG7Ak4fPQLeAo8fOwJGAz8fhwHRAnsfEgK2Ak4fHQLwAo4f+AFEA3MfiQEqAwsgyAEbAw8g6wG9AhwfzAHMAm4fHAK8AmcfEALBAnIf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WQBZAFoAWwBZAFsAXABdACEAHgBdAB4AXgBeAB4AGwBeABsAXwBfABsAGABfABgAYABgABgAFQBgABUAYQBhABUAEgBhABIAYgBiABIADwBiAA8AYwBkAAwACgBkAAoAZQBmAAQABwBmAAcAZwBnAAcANwBnADcAaABlAAoABABlAAQAZgBpADkAPQBpAD0AagBoADcAOQBoADkAaQBjAGQAawBjAGsAbABtAEYARQBtAEUAbgBuAEUATQBuAE0AbwBvAE0AUQBvAFEAcABxAG0AcgBxAHIAcwBGAEEAQgBGAEIARwBKAEMARABKAEQASwBqAHEAcwBqAHMAdAB1AHMAcgB1AHIAdgB2AHIAdwB2AHcAeAB4AHcAeQB4AHkAegB6AHkAewB6AHsAfAB9AH4AfwB9AH8AgACBAIIAgwCBAIMAhACEAIMAhQCEAIUAhgCAAH8AggCAAIIAgQCHAH0AgACHAIAAiACIAIAAgQCIAIEAiQCJAIEAhACJAIQAigCKAIQAhgCKAIYAiwCMAIcAiACMAIgAjQCOAI8AkACOAJAAiwCNAIgAiQCNAIkAkQCRAIkAigCRAIoAkgCSAIoAiwCSAIsAkACTAIwAjQCTAI0AlACPAJUAlgCPAJYAkACUAI0AkQCUAJEAlwCXAJEAkgCXAJIAmACYAJIAkACYAJAAlgBbAJkAmgBbAJoAXACbAJwAXACbAFwAmgCdAJ4AnACdAJwAmwCfAKAAoQCfAKEAogCjAKQApQCjAKUApgCnAKgAqQCnAKkAqgCmAKUAqwCmAKsArACqAKkApACqAKQAowCsAKsAbACsAGwArQCuAGsArwCuAK8AsACxALIAswCxALMAtACwAK8AtQCwALUAtgC3ALgAsgC3ALIAsQC0ALMAdAC0AHQAuQC2ALUAuAC2ALgAtwB1ALkAdAB1AHQAcwBsAGsArgBsAK4ArQB+AH0AugB+ALoAuwB9AIcAvAB9ALwAugCHAIwAvQCHAL0AvACMAJMAvgCMAL4AvQC/AMAAwQC/AMEAwgDDAMQAwADDAMAAvwDFAMYAxwDFAMcAyADJAMoAxgDJAMYAxQDIAMcAxADIAMQAwwC7ALoAwgC7AMIAwQDLAMwAzQDLAM0AzgDOAM0AzwDOAM8A0ADRANIAzADRAMwAywDQAM8A0wDQANMA1ADUANMA1QDUANUA1gDKAMkA1gDKANYA1QDXAMkAxQDXAMUA2ADJANcA2QDJANkA1gDaAMMAvwDaAL8A2wDbAL8AwgDbAMIA3ADdAMsAzgDdAM4A3gDeAM4A0ADeANAA3wDgANEAywDgAMsA3QDfANAA1ADfANQA4QDiAMgAwwDiAMMA2gDjAOQA0QDjANEA4ADhANQA1gDhANYA2QDYAMUAyADYAMgA4gC6ALwA3AC6ANwAwgC8AL0A5QC8AOUA3AC9AL4A5gC9AOYA5QDnANcA2ADnANgA6ADoANgA4gDoAOIA6QDpAOIA2gDpANoA6gDrAOUA5gDrAOYA7ADtANsA6wDtAOsA7gDvAOkA6gDvAOoA8ADbANwA5QDbAOUA6wDxAOcA6ADxAOgA8gDuAOsA7ADuAOwA8wDyAOgA6QDyAOkA7wD0AO0A7gD0AO4A9QD1AO4A8wD1APMA9gD3APgA+QD3APkA+gD6APkA+wD6APsA/AD8APsA/QD8AP0A/gD/AOAA3QD/AN0AAAEBAd4A3wABAd8AAgEAAd0A3gAAAd4AAQEDAeEA2QADAdkABAEFAeMA4AAFAeAA/wACAd8A4QACAeEAAwEGAQMBBAEGAQQBBwEIAQIBAwEIAQMBBgEJAQEBAgEJAQIBCAHnAAQB2QDnANkA1wDnAPEABwHnAAcBBAEKAQsBDAEKAQwBDQH3AA4BDwH3AA8BDQEQAfgADAEQAQwBEQESAQoBEwESARMBFAEVARYBFwEVARcBGAEZARoBGwEZARsBHAEdAR4BHwEdAR8BIAEhAR0BIAEhASABIgEjASQBIAEjASABHwEiASABJAEiASQBJQEmAScBGwEmARsBKAEpASoBKwEpASsBKAErASwBJgErASYBKAEnAS0BHAEnARwBGwEaASkBKAEaASgBGwEuAS8BMAEuATABMQEsASMBHwEsAR8BJgEyATMBNAEyATQBNQE2ATcBOAE2ATgBOQE6ATsBPAE6ATwBPQEzAT4BPwEzAT8BNAFAAUEBPQFAAT0BPAE7AUIBQwE7AUMBPAE+AUQBRQE+AUUBPwFGAUABPAFGATwBQwFCAUcBSAFCAUgBQwFEAUkBSgFEAUoBRQFLAUYBQwFLAUMBSAFMAU0BTgFMAU4BTwFQAUwBUQFQAVEBUgFTAVQBMgFTATIBVQFWAVcBWAFWAVgBWQFaAVYBWQFaAVkBWwEzATIBVAEzAVQBXAE+ATMBXAE+AVwBXQFEAT4BXQFEAV0BXgFJAUQBXgFJAV4BXwFPAUkBXwFPAV8BYAFMAU8BYAFMAWABUQFQAVIBWgFQAVoBWwE4AVsBWQE4AVkBOQE5AVkBWAE5AVgBYQFiAWMBZAFiAWQBZQFVAWYBYQFVAWEBWAFnAR4BHQFnAR0BaAEhAWkBagEhAWoBawFpAWwBbQFpAW0BagFuAVABWwFuAVsBOAFvAXABcQFvAXEBcgFHAXMBdAFHAXQBSAF1AUsBSAF1AUgBdAFSAXYBdwFSAXcBWgF2AVIBUQF2AVEBeAFeAXkBegFeAXoBXwFUAXsBfAFUAXwBXAF9AVYBWgF9AVoBdwFcAXwBfgFcAX4BXQFTAX8BewFTAXsBVAFfAXoBgAFfAYABYAGBAVcBVgGBAVYBfQF4AVEBYAF4AWABgAFdAX4BeQFdAXkBXgGCAXUBdAGCAXQBgwGEAYUBhgGEAYYBhwGIAYkBigGIAYoBiwFPAU4BSgFPAUoBSQFNAUwBUAFNAVABbgFXAVMBVQFXAVUBWAEyATUBZgEyAWYBVQFXAYEBfwFXAX8BUwGMAY0BiQGMAYkBiAGOAY8BkAGOAZABkQGSAYIBgwGSAYMBkwF6AZQBlQF6AZUBgAGWAX0BdwGWAXcBlwGYAXgBgAGYAYABlQF2AZkBlwF2AZcBdwF7AZoBmwF7AZsBfAF8AZsBnAF8AZwBfgGZAXYBeAGZAXgBmAGdAX8BgQGdAYEBngF+AZwBnwF+AZ8BeQF/AZ0BmgF/AZoBewF5AZ8BlAF5AZQBegGeAYEBfQGeAX0BlgGgAZ0BngGgAZ4BoQGhAZ4BlgGhAZYBogGjAaABoQGjAaEBpAGkAaEBogGkAaIBpQGgAZsBmgGgAZoBnQGWAZcBmQGWAZkBogGZAZgBpQGZAaUBogGlAZgBlQGlAZUBlAGkAaUBlAGkAZQBnwGjAaQBnwGjAZ8BnAGgAaMBnAGgAZwBmwGNAaYBpwGNAacBiQGJAacBqAGJAagBigGHAYYBqQGHAakBqgGrAZMBgwGrAYMBrAGqAa0BrgGqAa4BrwGtAbABsQGtAbEBrgGyAbMBtAGyAbQBtQGzAbYBtwGzAbcBtAG2AbgBuQG2AbkBtwG6AbsBvAG6AbwBvQG+AboBvQG+Ab0BvwHAAcEBwgHAAcIBwwHEAcABwwHEAcMBxQHGAccByAHGAcgByQHKAcsBzAHKAcwBzQHOAa0BqgHOAaoBqQGwAa0BzgGwAc4BzwGyAbABzwGyAc8B0AG2AbMB0QG2AdEB0gG4AbYB0gG4AdIB0wHUAdUB1gHUAdYB1wHYAdkBxwHYAccBxgHNAcwB2gHNAdoB2wGMAYgByQGMAckByAHcAd0B3gHcAd4B3wHgAeEB4gHgAeIB4wHkAeUB5gHkAeYB5wHoAekB6gHoAeoB6wHsAe0B7gHsAe4B7wHwAfEB8gHwAfIB8wH0AfUB9gH0AfYB9wH4AfAB8wH4AfMB+QH6AfQB9wH6AfcB+wH8AfgB+QH8AfkB/QH+AfoB+wH+AfsB/wEAAvwB/QEAAv0BAQICAv4B/wECAv8BAwIEAgUC8gEEAvIB5wHzAfIBBQLzAQUCBgL5AfMBBgL5AQYCBwL9AfkBBwL9AQcCCAIBAv0BCAIBAggCCQLvAe4B4QHvAeEB4AH1AfQB3gH1Ad4BCgLfAd4B9AHfAfQB+gH6Af4BkQH6AZEB3wGOAZEB/gGOAf4BAgILAsYByQELAskBDAINAs0B2wENAtsBDgIPAtgBxgEPAsYBCwKIAYsBDAKIAQwCyQEQAhECDAIQAgwCiwELAgwCEQILAhECEgIPAgsCEgIPAhICEwITAhQCDgITAg4CDwINAg4CFAINAhQCFQIWAhMCEgIWAhICFwIXAhICEQIXAhECGAIZAhoCGwIZAhsCHAIQAh0CGAIQAhgCEQIeAhUCFAIeAhQCHwKwAbIBtQGwAbUBsQHBAb4BvwHBAb8BwgGzAbIB0AGzAdAB0QHbAdoB2QHbAdkB2AHjAeIB5QHjAeUB5AH3AfYB8QH3AfEB8AH7AfcB8AH7AfAB+AH/AfsB+AH/AfgB/AEDAv8B/AEDAvwBAAIOAtsB2AEOAtgBDwIVAiACIQIVAiECDQIfAhQCEwIfAhMCFgIgAhUCHgIgAh4CIgIFAiMCJAIFAiQCBgIGAiQCJQIGAiUCBwIEAiYCIwIEAiMCBQIgAicCKAIgAigCIQLKAc0BDQLKAQ0CIQIIAikCKgIIAioCCQIHAiUCKQIHAikCCAIrAsQBxQErAsUBLAIpAi0CLgIpAi4CKgIvArgB0wEvAtMBMAIjAjECMgIjAjICJAIzAssBygEzAsoBNAInAjUCNgInAjYCKAIlAjcCLQIlAi0CKQInAiACIgInAiICOAIkAjICNwIkAjcCJQI0AsoBIQI0AiECKAImAjkCMQImAjECIwK4AS8COgK4AToCuQEtAjsCPAItAjwCLgIyAj0CPgIyAj4CNwI3Aj4COwI3AjsCLQI1AicCOAI1AjgCPwI5AkACQQI5AkECMQJCAjMCNAJCAjQCQwJEAi8CMAJEAjACRQIvAkQCRgIvAkYCOgIxAkECPQIxAj0CMgJHAjYCNQJHAjUCSAJDAjQCKAJDAigCNgJJAisCLAJJAiwCSgJLAkMCNgJLAjYCRwJMAkkCSgJMAkoCTQI7Ak4CTwI7Ak8CPAI9AlACUQI9AlECPgI+AlECTgI+Ak4COwJIAjUCPwJIAj8CUgJAAlMCVAJAAlQCQQJVAkICQwJVAkMCSwJWAkQCRQJWAkUCVwJEAlYCWAJEAlgCRgJBAlQCUAJBAlACPQJIAlkCWgJIAloCRwJbAloCWQJbAlkCXAJdAksCRwJdAkcCWgJeAkwCTQJeAk0CXwJOAmACYQJOAmECTwJQAmICYwJQAmMCUQJRAmMCYAJRAmACTgJZAkgCUgJZAlICZAJTAmUCZgJTAmYCVAJnAlUCSwJnAksCXQJoAlYCVwJoAlcCaQJWAmgCagJWAmoCWAJrAmwCbQJrAm0CbgJUAmYCYgJUAmICUAJvAmgCaQJvAmkCcAJoAm8CcQJoAnECagJyAnMCbAJyAmwCawJmAnQCdQJmAnUCYgJcAnYCdwJcAncCWwJ4Al0CWgJ4AloCWwJzAnICeQJzAnkCegJ7Al4CXwJ7Al8CfAJgAn0CfgJgAn4CYQJ6AnkCfwJ6An8CgAJiAnUCgQJiAoECYwJjAoECfQJjAn0CYAJcAlkCZAJcAmQCggJlAoMCdAJlAnQCZgKEAmcCXQKEAl0CeAJ9AoUChgJ9AoYCfgJ/AoIChwJ/AocCgAJ1AogCiQJ1AokCgQKBAokChQKBAoUCfQJ2AlwCggJ2AoICfwKDAooCiwKDAosCdAKMAoQCeAKMAngCjQKOAm8CcAKOAnACjwJvAo4CkAJvApACcQKRAocCggKRAoICZAJ0AosCiAJ0AogCdQKSAncCdgKSAnYCkwKNAngCWwKNAlsCdwJkAlIClAJkApQCkQKVAnsCfAKVAnwClgKXAo0CdwKXAncCkgJSAj8CmAJSApgClAKZApUClgKZApYCmgKFApsCnAKFApwChgI/AjgCnQI/Ap0CmAKIAp4CnwKIAp8CiQKJAp8CmwKJApsChQKTAnYCfwKTAn8CeQKKAqACoQKKAqECiwKiAowCjQKiAo0ClwKjAo4CjwKjAo8CpAKOAqMCpQKOAqUCkAI4AiICpgI4AqYCnQKLAqECngKLAp4CiAKSApMCpwKSAqcCqAKpAqoCqAKpAqgCpwKrApcCkgKrApICqAIiAh4CrAIiAqwCpgKtApkCmgKtApoCrgKbAq8CsAKbArACnAIeAh8CsQIeArECrAKeArICswKeArMCnwKfArMCrwKfAq8CmwKnApMCeQKnAnkCcgKgArQCtQKgArUCoQK2AqIClwK2ApcCqwK3AqMCpAK3AqQCuAKjArcCuQKjArkCpQK6ArECHwK6Ah8CFgKhArUCsgKhArICngKvArsCvAKvArwCsAIWAhcCvQIWAr0CugKyAr4CvwKyAr8CswKzAr8CuwKzArsCrwKpAqcCcgKpAnICawK0AsACwQK0AsECtQLCArYCqwLCAqsCwwLEArcCuALEArgCxQK3AsQCxgK3AsYCuQIXAhgCxwIXAscCvQK1AsECvgK1Ar4CsgLIAskCqgLIAqoCqQLDAqsCqALDAqgCqgLKAscCGALKAhgCHQLLAq0CrgLLAq4CzALNAsQCxQLNAsUCzgLEAs0CzwLEAs8CxgLBAtAC0QLBAtECvgLSAsMCqgLSAqoCyQLTAssCzALTAswC1AK7AtUC1gK7AtYCvAK+AtEC1wK+AtcCvwK/AtcC1QK/AtUCuwLIAqkCawLIAmsCbgLAAtgC0ALAAtACwQLZAsICwwLZAsMC0gLaAtkC0gLaAtIC2wLcAt0CyQLcAskCyAJuAm0C3gJuAt4C3wLgAs0CzgLgAs4C4QLNAuAC4gLNAuICzwLjAs8C4gLjAuIC5ALbAtICyQLbAskC3QLlAtMC1ALlAtQC5gLVAucC6ALVAugC1gLRAukC6gLRAuoC1wLXAuoC5wLXAucC1QLIAm4C3wLIAt8C3ALYAusC7ALYAuwC0ALsAukC0QLsAtEC0ALrAuQC4gLrAuIC4ALaAtsC4ALaAuAC4QL+AP0A7QL+AO0C7gLvAhwCGwLvAhsC8ALxAvIC8wLxAvMC9AKmAfUC9gKmAfYCpwHXAdYBvAHXAbwBuwH2AvcCqAH2AqgBpwH4AvkC+gL4AvoC+wL8Av0C/gL8Av4C/wIAAwEDAgMAAwIDAwMEAwADAwMEAwMDBQMGAwQDBQMGAwUDBwMIAwYDBwMIAwcDCQMKAwgDCQMKAwkDCwMMAwoDCwMMAwsDDQMOAw8DEAMOAxADEQMSAw4DEQMSAxEDEwMUAxIDEwMUAxMDFQMWAxQDFQMWAxUDFwMYAxYDFwMYAxcDGQMaAxgDGQMaAxkDGwP/Av4CHAP/AhwDHQMeAx8DIAMeAyADIQMfAyIDIwMfAyMDIAMiAyQDJQMiAyUDIwMkAyYDJwMkAycDJQMoAykDKgMoAyoDKwMsAy0DKQMsAykDLgMmAy0DLwMmAy8DJwMtAywDMAMtAzADLwMxAy4DKQMxAykDKAMtAyYDKgMtAyoDKQMrAzIDMwMrAzMDNAMvAzADNQMvAzUDNgM3AzgDLgM3Ay4DMQMYAxoDOQMYAzkDOgMWAxgDOgMWAzoDOwMUAxYDOwMUAzsDPAMjAyUDPQMjAz0DPgM/A0AD/QI/A/0C/AIOAfcA+gAOAfoAQQMBAwADEQMBAxEDEAMAAwQDEwMAAxMDEQMEAwYDFQMEAxUDEwMGAwgDFwMGAxcDFQMIAwoDGQMIAxkDFwMKAwwDGwMKAxsDGQMDA0IDQwMDA0MDBQMLA0QDRQMLA0UDDQMJA0YDRAMJA0QDCwMHA0cDRgMHA0YDCQMFA0MDRwMFA0cDBwNCA0gDSQNCA0kDQwNEA0oDSwNEA0sDRQNDA0kDTANDA0wDRwNHA0wDTQNHA00DRgNGA00DSgNGA0oDRANIA04DTwNIA08DSQNKA1ADUQNKA1EDSwNJA08DUgNJA1IDTANMA1IDUwNMA1MDTQNNA1MDUANNA1ADSgNOA1QDVQNOA1UDTwNQA1YDVwNQA1cDUQNPA1UDWANPA1gDUgNSA1gDWQNSA1kDUwNTA1kDVgNTA1YDUANUA1oDWwNUA1sDVQNWA1wDXQNWA10DVwNVA1sDXgNVA14DWANYA14DXwNYA18DWQNZA18DXANZA1wDVgNaA2ADYQNaA2EDWwNcA2IDYwNcA2MDXQNbA2EDZANbA2QDXgNeA2QDZQNeA2UDXwNfA2UDYgNfA2IDXANmA2cDaANmA2gDaQNqA2sDbANqA2wDbQNpA2gDbgNpA24DbwNvA24DcANvA3ADcQNxA3ADawNxA2sDagNyA3MDdANyA3QDdQN1A3QDdgN1A3YDdwN4A3kDegN4A3oDewN8A30DfgN8A34DfwN7A3oDcwN7A3MDcgN/A34DgAN/A4ADgQOCA4MDhAOCA4QDhQODA4YDhwODA4cDhAOIA4kDigOIA4oDiwOMA4IDhQOMA4UDjQOOA48DkAOOA5ADkQOGAxIBFAGGAxQBhwOSA5MDFgGSAxYBFQGJA4gDkwOJA5MDkgOQA5QDlQOQA5UDkQOWA5cDHAOWAxwD/gIDAwIDmAMDA5gDQgNIA0IDmANIA5gDmQNOA0gDmQNOA5kDmgNUA04DmgNUA5oDmwNaA1QDmwNaA5sDnANgA1oDnANgA5wDnQOeA58DoAOeA6ADoQOiA6gApwCiA6cAowOfAKIApAOfAKQDpQOmA6cDqAOmA6gDowOmA9IA0QCmA9EA5ACpA6UDpAOpA6QDqgOgA58DqQOgA6kDqgOtAK4AygCtAMoA1QCjAKYAzwCjAM8AzQB1AHYAfwB1AH8AfgCnAKoAzACnAMwA0gCxALQAwQCxAMEAwAB4AHoAgwB4AIMAggC2ALcAxAC2AMQAxwCsAK0A1QCsANUA0wB2AHgAggB2AIIAfwCqAKMAzQCqAM0AzAC0ALkAuwC0ALsAwQC3ALEAwAC3AMAAxACuALAAxgCuAMYAygB+ALsAuQB+ALkAdQCmAKwA0wCmANMAzwCwALYAxwCwAMcAxgB6AHwAhQB6AIUAgwAdAxwDqwMdA6sDrAOXA60DqwOXA6sDHAMlAycDrgMlA64DPQM2A64DJwM2AycDLwP5AvgCrwP5Aq8DsAOxA7IDswOxA7MDtAO1A7YDtAO1A7QDswO3A7MDsgO3A7IDuAO3A7kDtQO3A7UDswO6A7sDvAO6A7wDvQMqA74DMgMqAzIDKwMmAyQDvgMmA74DKgO/A8ADNwO/AzcDMQPBA78DMQPBAzEDKAMoAysDNAMoAzQDwQO9A7wDwgO9A8IDwwPEA8UDtgPEA7YDtQPEA8YDugPEA7oDvQPHA8gD/QLHA/0CQAPJA8oDywPJA8sDzAM8AzsDzQM8A80DzgM7AzoDzwM7A88DzQM6AzkD0AM6A9ADzwPRA9IDDwPRAw8DywPTA9QDAgPTAwIDAQPVA9EDywPVA8sDygPTA9YDHQPTAx0DrAPSA9YDEAPSAxADDwPXA5gDAgPXAwID1APYA9kDfQPYA30DfAPaA9sD2QPaA9kD2APcA40DhQPcA4UD3QN3A3YD3gN3A94D3wOBA4ADeQOBA3kDeAOsA6sD4AOsA+AD4QPiA+MD5APiA+QD5QPmA5kDmAPmA5gD1wPnA+gD6QPnA+kD6gPrA+wD7QPrA+0D7gPvA/AD7APvA+wD6wPxA/IDnQPxA50DnAPzA/EDnAPzA5wDmwP0A/MDmwP0A5sDmgP1A/QDmgP1A5oDmQP2A2ADnQP2A50D9wOQA/gD+QOQA/kDlAP6A/sD/AP6A/wD/QOPA/4D+AOPA/gDkAP/AwAEAQT/AwEEAgQDBAQE/gMDBP4DjwOUA/kDAASUAwAE/wMFBAYEBwQFBAcECAQJBOID5QMJBOUDCgQLBAwE4gMLBOIDCQQNBA4EDwQNBA8EEAQIBAcEDAQIBAwECwQKBOUDEQQKBBEEEgTkA3sDcgPkA3IDEwQUBHwDfwMUBH8DFQTjA3gDewPjA3sD5AMWBIEDeAMWBHgD4wMXBHcD3wMXBN8DGAQVBH8DgQMVBIEDFgQZBBoEGwQZBBsEHAQdBB4EFwEdBBcBFgFBAx8EIARBAyAEIQQiBCMEDwEiBA8BDgEiBA4BQQMiBEEDIQQkBCUEGAEkBBgBFwGUA/8DJgSUAyYElQP/AwIE8AP/A/ADJgQnBCgEKQQnBCkEKgQgBB8EKwQgBCsELATuAu0CKATuAigEJwQtBCIEIQQtBCEELgQtBC8EIwQtBCMEIgTwAwIEMATwAzAE7AMxBDIEiAMxBIgDiwMyBDMEkwMyBJMDiAMuBCEEIAQuBCAENAT6Ah4DIQP6AiED+wLsAzAE+gPsA/oD7QO9A8MDxQO9A8UDxAO1A7kDxgO1A8YDxAP8Av8C0gP8AtID0QOsAzUE1AOsA9QD0wM/A/wC0QM/A9ED1QMBAxAD1gMBA9YD0wP/Ah0D1gP/AtYD0gM2BNcD1AM2BNQDNQQ3BOYD1wM3BNcDNgQ4BPUDmQM4BJkD5gM5BDoEBAQ5BAQEAwQ7BDwEBgQ7BAYEBQQ9BNgDfAM9BHwDFAQyBD4EPwQyBD8EMwQyBDEEQAQyBEAEPgTtA/oD/QPtA/0DQQQzBD8EQgQzBEIEHQRDBEQERQRDBEUERgRHBG8DcQNHBHEDSAQbBEkESgQbBEoEHARLBEwETQRLBE0ETgRPBB4EUARPBFAEUQTwAOoA7QDwAO0A9ABEBFIEUwREBFMERQQwBFQE+wMwBPsD+gMeBB0EQgQeBEIEUARVBGkDbwNVBG8DRwRWBHUDdwNWBHcDFwQzBB0EFgEzBBYBkwNXBFgEGgRXBBoEGQRZBGoDbQNZBG0DWgT2A2YDaQP2A2kDVQRbBFwEDgRbBA4EDQRnA2YD6gNnA+oD6QNIBHEDagNIBGoDWQRPBBkEHARPBBwEJAQ0BF0EUAQ0BFAEQgTaANsA7QDaAO0A6gCKAagBGwKKARsCGgLwAhsCqAHwAqgB9wIZAhwCXgQZAl4EXwQcAu8CYAQcAmAEXgSxA7QD+QKxA/kCsAO0A7YD+gK0A/oC+QIeA/oCtgMeA7YDxQPFA8MDHwPFAx8DHgMiAx8DwwMiA8MDwgMgAyMDPgMgAz4DYQQhAyADYQQhA2EEYgRiBGME+wJiBPsCIQNjBGQE+AJjBPgC+wKvA/gCZASvA2QEZQRmBGcEaARmBGgEaQRqBLgDsgNqBLIDawRrBLIDsQNrBLEDbARsBLEDsANsBLADbQRtBLADrwNtBK8DbgRpATEBMAFpATABbAFvBMkDzANvBMwDcAQPAw4DzAMPA8wDywMOAxIDcAQOA3AEzAO8A7sDMwO8AzMDMgPCA7wDMgPCAzIDvgMkAyIDwgMkA8IDvgNvBHAEPANvBDwDzgMSAxQDPAMSAzwDcAQ6BDkEcQQ6BHEEcgRzBHQEPARzBDwEOwQGBBQEFQQGBBUEBwRSBEQEdQRSBHUEdgR2BHUELAR2BCwEKwRmA/YD9wNmA/cD6gMcBEoEJQQcBCUEJARkA0cESARkA0gEZQMZBE8EUQQZBFEEVwQCBAEEVAQCBFQEMARhA1UERwRhA0cEZAMTBHIDdQMTBHUDVgRiA1kEWgRiA1oEYwNgA/YDVQRgA1UEYQMSBBEEXAQSBFwEWwRlA0gEWQRlA1kEYgMeBE8EJAQeBCQEFwFDBFcEUQRDBFEEdwR3BFEEUAR3BFAEXQR4BHkEegR4BHoEewR8BH0EfgR8BH4EfwSABIEEfQSABH0EfASCBIMEgQSCBIEEgASEBIUEgwSEBIMEggSGBDYAAgCGBAIAewSHBFQAUACHBFAAiASJBIoEiwSJBIsEjASIBFAATACIBEwAjQSOBI8EkASOBJAEkQSNBEwASwCNBEsAjASSBJMElASSBJQElQSJBEQAQACJBEAAlgSXBJgEkwSXBJMEkgSWBEAAPACWBDwAmQSZBDwANgCZBDYAhgSaBJsEnASaBJwEnQSeBJ8EoASeBKAEoQSiBKMEpASiBKQEpQR4BAEAhQR4BIUEhASmBKcEowSmBKMEogR/BH4EpwR/BKcEpgSoBKkEqgSoBKoEqwSsBK0ErgSsBK4ErwSwBLEEsgSwBLIEswS0BHkEtQS0BLUEtgS3BLgEuQS3BLkEugSrBKoEuwSrBLsEvASzBLIEvQSzBL0EvgS2BLUEvwS2BL8EwASKBMEEwgSKBMIEiwTBBIoEuATBBLgEtwTDBMQExQTDBMUExgS+BL0ExwS+BMcEyATABL8EyQTABMkEygTLBMwEiwTLBIsEwgTNBM4EzwTNBM8E0ATKBMkE0QTKBNEE0gTTBNQEzATTBMwEywTVBNYEegTVBHoE1wTSBNEEsQTSBLEEsAR5BLQE1wR5BNcEegTYBNkE1ATYBNQE0wS6BLkE1gS6BNYE1QTaBLoE1QTaBNUE2wTcBKgEqwTcBKsE3QTeBKwErwTeBK8E3wTgBLAEswTgBLME4QTiBLQEtgTiBLYE4wTkBLcEugTkBLoE2gTdBKsEvATdBLwE5QThBLMEvgThBL4E5gTjBLYEwATjBMAE5wTBBOgE6QTBBOkEwgToBMEEtwToBLcE5ATqBMMExgTqBMYE6wTmBL4EyATmBMgE7ATnBMAEygTnBMoE7QTuBMsEwgTuBMIE6QTvBM0E0ATvBNAE8ATtBMoE0gTtBNIE8QTyBNMEywTyBMsE7gTbBNUE1wTbBNcE8wTxBNIEsATxBLAE4AS0BOIE8wS0BPME1wT0BNgE0wT0BNME8gT1BPIE7gT1BO4E9gT3BNsE8wT3BPME+AT5BPEE4AT5BOAE+gTiBPsE+ATiBPgE8wT8BPQE8gT8BPIE9QT9BNoE2wT9BNsE9wT+BNwE3QT+BN0E/wQABd4E3wQABd8EAQX6BOAE4QT6BOEEAgX7BOIE4wT7BOMEAwUEBeQE2gQEBdoE/QT/BN0E5QT/BOUEBQUCBeEE5gQCBeYEBgUDBeME5wQDBecEBwXoBAgFCQXoBAkF6QQIBegE5AQIBeQEBAUKBeoE6wQKBesECwUGBeYE7AQGBewEDAUHBecE7QQHBe0EDQX2BO4E6QT2BOkECQUOBe8E8AQOBfAEDwUNBe0E8QQNBfEE+QQQBfsEAwUQBQMFEQUSBQQF/QQSBf0EEwUUBf8EBQUUBQUFFQUWBQIFBgUWBQYFFwURBQMFBwURBQcFGAUIBRkFGgUIBRoFCQUZBQgFBAUZBQQFEgUbBQoFCwUbBQsFHAUXBQYFDAUXBQwFHQUYBQcFDQUYBQ0FHgUfBfYECQUfBQkFGgUgBQ4FDwUgBQ8FIQUeBQ0F+QQeBfkEIgUjBfUE9gQjBfYEHwUkBfcE+AQkBfgEJQUiBfkE+gQiBfoEJgX7BBAFJQX7BCUF+AQnBfwE9QQnBfUEIwUTBf0E9wQTBfcEJAUoBf4E/wQoBf8EFAUpBQAFAQUpBQEFKgUmBfoEAgUmBQIFFgUQBSsFLAUQBSwFJQUtBScFIwUtBSMFLgUvBRMFJAUvBSQFMAUxBSgFFAUxBRQFMgUzBSkFKgUzBSoFNAU1BSYFFgU1BRYFNgUrBRAFEQUrBREFNwU4BRIFEwU4BRMFLwUyBRQFFQUyBRUFOQU2BRYFFwU2BRcFOgU3BREFGAU3BRgFOwUZBTwFPQUZBT0FGgU8BRkFEgU8BRIFOAU+BRsFHAU+BRwFPwU6BRcFHQU6BR0FQAU7BRgFHgU7BR4FQQVCBR8FGgVCBRoFPQVDBSAFIQVDBSEFRAVBBR4FIgVBBSIFRQUuBSMFHwUuBR8FQgUwBSQFJQUwBSUFLAVFBSIFJgVFBSYFNQVGBUEFRQVGBUUFRwVFBTUFSAVFBUgFRwU1BTYFSQU1BUkFSAU6BUAFSgU6BUoFSwVMBS0FLgVMBS4FTQVDBUQFTgVDBU4FTwUzBTQFUAUzBVAFUQUxBTIFUgUxBVIFUwVUBSsFNwVUBTcFVQUyBTkFVgUyBVYFUgUwBVcFWAUwBVgFLwVJBTYFOgVJBToFSwUuBUIFWQUuBVkFTQU8BVoFWwU8BVsFPQVCBT0FWwVCBVsFWQVcBT4FPwVcBT8FXQU8BTgFXgU8BV4FWgU4BS8FWAU4BVgFXgUwBSwFXwUwBV8FVwVUBV8FLAVUBSwFKwU3BTsFYAU3BWAFVQU7BUEFRgU7BUYFYAVEBTMFUQVEBVEFTgUpBTMFRAUpBUQFIQUABSkFIQUABSEFDwUPBfAE3gQPBd4EAAVGBWEFYgVGBWIFYAVaBWMFZAVaBWQFWwVeBWUFYwVeBWMFWgVcBWYFZwVcBWcFVgVSBWgFaQVSBWkFUwVXBWoFawVXBWsFWAVKBWwFbQVKBW0FSwVVBW4FbwVVBW8FVAVYBWsFZQVYBWUFXgVPBXAFbAVPBWwFSgVHBXEFYQVHBWEFRgVgBWIFbgVgBW4FVQVfBXIFagVfBWoFVwVZBXMFdAVZBXQFTQVQBXUFdgVQBXYFUQVIBXcFcQVIBXEFRwVNBXQFeAVNBXgFTAVbBWQFcwVbBXMFWQVWBWcFaAVWBWgFUgVJBXkFdwVJBXcFSAVUBW8FcgVUBXIFXwVRBXYFegVRBXoFTgVLBW0FeQVLBXkFSQVwBXsFfAVwBXwFbAVxBX0FfgVxBX4FYQVqBX8FgAVqBYAFawV0BYEFggV0BYIFeAVzBYMFgQVzBYEFdAV1BYQFhQV1BYUFdgV3BYYFfQV3BX0FcQVvBYcFiAVvBYgFcgVkBYkFgwVkBYMFcwVnBYoFiwVnBYsFaAV5BYwFhgV5BYYFdwVjBY0FiQVjBYkFZAVlBY4FjQVlBY0FYwV2BYUFjwV2BY8FegVtBZAFjAVtBYwFeQViBZEFkgViBZIFbgVrBYAFjgVrBY4FZQVmBZMFigVmBYoFZwVoBYsFlAVoBZQFaQVsBXwFkAVsBZAFbQVuBZIFhwVuBYcFbwVhBX4FkQVhBZEFYgVyBYgFfwVyBX8FagWDBZUFlgWDBZYFgQWEBZcFmAWEBZgFhQWGBZkFmgWGBZoFfQWHBZsFnAWHBZwFiAWJBZ0FlQWJBZUFgwWKBZ4FnwWKBZ8FiwWMBaAFmQWMBZkFhgWNBaEFnQWNBZ0FiQWOBaIFoQWOBaEFjQWFBZgFowWFBaMFjwWQBaQFoAWQBaAFjAWRBaUFpgWRBaYFkgWABacFogWABaIFjgWTBagFngWTBZ4FigWLBZ8FqQWLBakFlAV8BaoFpAV8BaQFkAWSBaYFmwWSBZsFhwV+BasFpQV+BaUFkQWIBZwFrAWIBawFfwV7Ba0FqgV7BaoFfAV9BZoFqwV9BasFfgV/BawFpwV/BacFgAWBBZYFrgWBBa4FggWvBbAFsQWvBbEFsgWzBbQFtQWzBbUFtgW3BbgFuQW3BbkFugW7BbwFvQW7Bb0FvgW/BcAFwQW/BcEFwgW8BbsFwwW8BcMFxAXABb8FxQXABcUFxgWyBbEFxwWyBccFyAXJBcoFywXJBcsFzAW+Bb0FzQW+Bc0FzgXPBdAF0QXPBdEF0gXTBdQF1QXTBdUF1gW4BbcFygW4BcoFyQXGBcUF1wXGBdcF2AXWBdUF2QXWBdkF2gXbBdwFzgXbBc4FzQXdBd4F1AXdBdQF0wW0BbMFsAW0BbAFrwXQBc8FzAXQBcwFywXcBdsF3wXcBd8F4AXeBd0F2AXeBdgF1wXaBdkF4QXaBeEF4gXjBeQF5QXjBeUF5gW2BbUF4AW2BeAF3wW6BbkF5AW6BeQF4wXIBccFwgXIBcIFwQXiBeEF5gXiBeYF5QXQBZsFpgXQBaYF0QWqBbYF3wWqBd8FpAXFBZ8FngXFBZ4F1wWnBbcFugWnBboFogXRBaYFpQXRBaUFxAWoBd4F1wWoBdcFngXbBaAFpAXbBaQF3wW/BakFnwW/BZ8FxQWiBboF4wWiBeMFoQWhBeMF5gWhBeYFnQWzBa0FowWzBaMFsAWgBdsFzQWgBc0FmQWwBaMFmAWwBZgFsQXhBZUFnQXhBZ0F5gWbBdAFywWbBcsFnAWpBb8FwgWpBcIF5wW9BZoFmQW9BZkFzQWxBZgFlwWxBZcFxwXZBZYFlQXZBZUF4QXoBekFoQPoBaEDoAPqBeADqwPqBasDrQPhA+sFNQThAzUErAPsBegFoAPsBaADqgOqA6QDpwOqA6cD7AWkA6IAqAOkA6gDpwPtBagDogDtBaIAoQBWACUA7gVWAO4F7wXwBe4FJQDwBSUAJADxBfAFJADxBSQAKACaBK0EzwSaBM8EoQStBKwE0AStBNAEzwSsBN4E8ASsBPAE0ATyBdADOQPyBTkD8wX0BRoDGwP0BRsD9QX2BVEDVwP2BVcD9wX4BVoEbQP4BW0D+QX6BUsDUQP6BVED9gX5BW0DbAP5BWwD+wVaBPgF/AVaBPwFYwP9BUUDSwP9BUsD+gX+BQwDDQP+BQ0D/wUABl0DYwMABmMD/AX/BQ0DRQP/BUUD/QX3BVcDXQP3BV0DAAYBBv8F/QUBBv0FAgYDBgAG/AUDBvwFBAYFBv4F/wUFBv8FAQYGBvcFAAYGBgAGAwYHBvYF9wUHBvcFBgYIBvoF9gUIBvYFBwYJBvgF+QUJBvkFCgYCBv0F+gUCBvoFCAb4BQkGBAb4BQQG/AUKBvkF+wUKBvsFCwYMBgoGCwYMBgsGDQYOBgcGBgYOBgYGDwYPBgYGAwYPBgMGEAYQBgMGBAYQBgQGEQYSBgUGAQYSBgEGEwYJBhQGEQYJBhEGBAYTBgEGAgYTBgIGFQYUBgkGCgYUBgoGDAYVBgIGCAYVBggGFgYWBggGBwYWBgcGDgYaA/QF8wUaA/MFOQMXBvQF9QUXBvUFGAb+BQUGGAb+BRgG9QUFBhIGGQYFBhkGGAb+BfUFGwP+BRsDDAMaBhMGFQYaBhUGGwYbBhUGFgYbBhYGHAYcBhYGDgYcBg4GHQYdBg4GDwYdBg8GHgYeBg8GEAYeBhAGHwYgBhIGEwYgBhMGGgYhBhkGEgYhBhIGIAYiBiMG0AMiBtAD8gUjBiQGzwMjBs8D0AMkBiUGzQMkBs0DzwMlBiYGzgMlBs4DzQMmBicGbwQmBm8EzgMnBigGyQMnBskDbwQoBikGygMoBsoDyQMqBikGugMqBroDxgMqBisGPwMqBj8D1QMsBisGuQMsBrkDtwMsBi0GxwMsBscDQAMuBi0GuAMuBrgDagQZARwBYwEZAWMBYgEvBmMBHAEvBhwBLQEwBjEG9QIwBvUCpgEyBjAGpgEyBqYBjQEzBjQGjAEzBowByAE1BjMGyAE1BsgBxwE2BjUGxwE2BscB2QE2BjcGwgE2BsIBvwE4BjcG2gE4BtoBzAE5BjgGzAE5BswBywE6BjkGywE6BssBMwI6BjsGSgI6BkoCLAI8BjsGQgI8BkICVQI9BjwGVQI9BlUCZwI9Bj4GfAI9BnwCXwI+Bj8GlgI+BpYCfAJABj8GjAJABowCogJBBkAGogJBBqICtgJBBkIGzAJBBswCrgJCBkMG1AJCBtQCzAJDBkQG5gJDBuYC1AJFBkQG2gJFBtoC4QJFBkYG0wJFBtMC5QJGBkcGywJGBssC0wJIBkcGxQJIBsUCuAJIBkkGmQJIBpkCrQJKBkkGpAJKBqQCjwJLBkoGjwJLBo8CcAJLBkwGXgJLBl4CewJMBk0GTAJMBkwCXgJOBk0GVwJOBlcCRQJPBk4GRQJPBkUCMAJPBlAGxAFPBsQBKwJRBlAG0wFRBtMB0gFSBlEG0gFSBtIB0QFTBlIG0QFTBtEB0AFTBlQGugFTBroBvgFVBlQGzwFVBs8BzgFVBlYG1wFVBtcBuwFXBlgG9AJXBvQC1AFYBlkG8QJYBvEC9AJnAVoGLwZnAS8GLQFnAWgBWwZnAVsGWgbAA78DJAbAAyQGIwa/A8EDJQa/AyUGJAbBAzQDJgbBAyYGJQY0AzMDJwY0AycGJgYzA7sDKAYzAygGJwa7A7oDKQa7AykGKAbVA8oDKQbVAykGKgbGA7kDKwbGAysGKgZAAz8DKwZAAysGLAa3A7gDLQa3Ay0GLAZcBl0GZgFcBmYBNQFeBlsGaAFeBmgBawFeBmsBagFeBmoBXwbzAvICMQbzAjEGMAbVAfMCMAbVATAGMga8AdYBNAa8ATQGMwa9AbwBMwa9ATMGNQa/Ab0BNQa/ATUGNgbZAdoBNwbZATcGNgbDAcIBNwbDATcGOAbFAcMBOAbFATgGOQYsAsUBOQYsAjkGOgYzAkICOwYzAjsGOgZNAkoCOwZNAjsGPAZfAk0CPAZfAjwGPQZnAoQCPgZnAj4GPQaEAowCPwaEAj8GPgaaApYCPwaaAj8GQAauApoCQAauAkAGQQa2AsICQga2AkIGQQbCAtkCQwbCAkMGQgbZAtoCRAbZAkQGQwblAuYCRAblAkQGRQbhAs4CRgbhAkYGRQbOAsUCRwbOAkcGRgatAssCRwatAkcGSAa4AqQCSQa4AkkGSAaVApkCSQaVAkkGSgZ7ApUCSgZ7AkoGSwZwAmkCTAZwAkwGSwZpAlcCTQZpAk0GTAZJAkwCTQZJAk0GTgYrAkkCTgYrAk4GTwYwAtMBUAYwAlAGTwbAAcQBUAbAAVAGUQbBAcABUQbBAVEGUga+AcEBUga+AVIGUwbQAc8BVAbQAVQGUwa7AboBVAa7AVQGVQbOAakBVgbOAVYGVQaGAYUBWAaGAVgGVwaFAWAGWQaFAVkGWAZhBl8GagFhBmoBbQFiBmMGZAZiBmQGZQZjBmYGZwZjBmcGZAZmBmgGaQZmBmkGZwZqBmsGbAZqBmwGbQZrBm4GbwZrBm8GbAZuBnAGcQZuBnEGbwZwBnIGcwZwBnMGcQZyBnQGdQZyBnUGcwZ0BnYGdwZ0BncGdQYFAAAAAwAFAAMABgCFBAEAAACFBAAACACDBIUECACDBAgADQCBBIMEDQCBBA0AEAB9BIEEEAB9BBAAEwB+BH0EEwB+BBMAFgCnBH4EFgCnBBYAGQCjBKcEGQCjBBkAHACkBKMEHACkBBwAHwCfBKQEHwCfBB8AIgCcBJsEKACcBCgAJwCTBJgEKgCTBCoAKQCUBJMEKQCUBCkALwCPBJQELwCPBC8AMgA4AAYAAwA4AAMANQA6ADgANQA6ADUAOwA+ADoAOwA+ADsAPwBCAD4APwBCAD8AQwBIAEcASgBIAEoASQBOAEgASQBOAEkATwBSAE4ATwBSAE8AUwBHAEIAQwBHAEMASgCgBPEFKACgBCgAmwS4AGcAaAC4AGgAsgCrAGIAYwCrAGMAbACcAFgAWQCcAFkAXACgAFUAVgCgAFYAoQBrAGQAZQBrAGUArwB3AG4AbwB3AG8AeQB5AG8AcAB5AHAAewAPAAwAZAAPAGQAYwCkAGAAYQCkAGEApQA9AEEAcQA9AHEAagCpAF8AYACpAGAApAChAFYA7wWhAO8F7QWiA10AXgCiA14AqAByAG0AbgByAG4AdwCvAGUAZgCvAGYAtQC1AGYAZwC1AGcAuABBAEYAbQBBAG0AcQCzAGkAagCzAGoAdAClAGEAYgClAGIAqwAuAC0AWgAuAFoAWQCyAGgAaQCyAGkAswCeAFcAWACeAFgAnACoAF4AXwCoAF8AqQDwBSAAIQDwBSEA7gV4BmEGbQF4Bm0BbAEwAXkGeAYwAXgGbAF6BnsGfAZ6BnwGfQZ+Bn8GgAZ+BoAGgQaCBoMGhAaCBoQGhQaGBocGfwaGBn8GfgaCBoUGLAGCBiwBKwE3ATYBXwY3AV8GYQaIBokGgwaIBoMGggaIBoIGKwGIBisBKgF9BnwGhwZ9BocGhgY3AYoGbgE3AW4BOAGLBowGjQaLBo0GjgZ1BncGjwZ1Bo8GkAZzBnUGkAZzBpAGkQZxBnMGkQZxBpEGkgaSBpMGbwaSBm8GcQZKAU4B6gFKAeoB6QGUBuoBTgGUBk4BTQGVBpYGbgGVBm4BigZFAUoBcwFFAXMBRwE/AUUBRwE/AUcBQgE0AT8BQgE0AUIBOwE7AToBNQE7ATUBNAE1AToBlwY1AZcGXAYtAScBHgEtAR4BZwGEAZgGYAaEAWAGhQE6AT0BZAE6AWQBlwZlAWQBPQFlAT0BQQHxBSIAIADxBSAA8AWZBjIAMwCZBjMAmgaaBjMANACaBjQAmwacBpsGNACcBjQAVwDvBe4FIQDvBSEAXQCdBp4GngCdBp4AnQDoBewF5ADoBeQA4wDpBegF4wDpBeMABQFpASEBIgFpASIBMQExASIBJQExASUBLgGTBp8GbAaTBmwGbwYvAaAGeQYvAXkGMAEdASEBawEdAWsBaAHqBYwDjQPqBY0D4APtBaIDowPtBaMDqAPSAKYDowPSAKMDpwCnA6YD5ACnA+QA7AWhBnoGfQahBn0GiwbhA+ADjQPhA40D3AObAJoAjgabAI4GjQaVBJQEjwSVBI8EjgSlBKQEnwSlBJ8EngS8BLsExAS8BMQEwwTIBMcEzgTIBM4EzQTlBLwEwwTlBMME6gTsBMgEzQTsBM0E7wQFBeUE6gQFBeoECgUMBewE7wQMBe8EDgUVBQUFCgUVBQoFGwUdBQwFDgUdBQ4FIAU5BRUFGwU5BRsFPgVABR0FIAVABSAFQwVABUMFTwVABU8FSgVWBTkFPgVWBT4FXAVdBaIGZgVdBWYFXAVOBXoFcAVOBXAFTwV6BY8FewV6BXsFcAWiBqMGkwWiBpMFZgWjBqQGqAWjBqgFkwWPBaMFrQWPBa0FewXVBa4FlgXVBZYF2QW3BacFrAW3BawFygW8BasFmgW8BZoFvQWtBbMFtgWtBbYFqgXHBZcF5wXHBecFwgXUBaQGrgXUBa4F1QXeBagFpAbeBaQG1AWfBqUGbQafBm0GbAagBJ8EIgCgBCIA8QWQBI8EMgCQBDIAmQbtBe8FXQDtBV0AogOeBpwGVwCeBlcAngCmBqcGYASmBmAE7wKoBqEGiwaoBosGjgapBjYBOQGpBjkBYQEnASYBHwEnAR8BHgFhAWYBXQZhAV0GqQasAXMBSgGsAUoB6QGqBqsGYgaqBmIGZQaVBooGeAaVBngGeQZzAawBgwFzAYMBdAHvAvACrAbvAqwGpgZ5BqAGrQZ5Bq0GlQauBqwG8AKuBvAC9wL3AvYCrwb3Aq8GrgawBq8G9gKwBvYC9QKXBmQBYwGXBmMBLwZcBpcGLwZcBi8GWgZaBlsGXQZaBl0GXAapBl0GWwapBlsGXgZeBl8GNgFeBjYBqQaxBrIGLwGxBi8BLgGKBjcBYQaKBmEGeAazBrAG9QKzBvUCMQYxBvICtAYxBrQGswa1BrQG8gK1BvIC8QK2BrUG8QK2BvECWQZZBmAGtwZZBrcGtgZgBpgGuAZgBrgGtwagBm8BcgGgBnIBrQa5BroGuwa5BrsGvAagBi8BsgagBrIGbwFoBIEGiwBoBIsAhgBpBm0GpQZpBqUGvQa9Br4GZwa9BmcGaQZnBH4GgQZnBIEGaAS+Br8GZAa+BmQGZwa/BsAGZQa/BmUGZAaMBoYGfgaMBn4GZwTBBsIGwwbBBsMGxAZlBsAGxQZlBsUGqgbGBscGqgbGBqoGxQbHBsYGyAbHBsgGyQbJBsgGygbJBsoGywbBBswGywbBBssGygbNBswGwQbNBsEGxAYuBs4GxwMuBscDLQbPBtAG0QbPBtEG0gaVAI8AgwaVAIMGiQaPAI4AhAaPAIQGgwbTBtQG1QbTBtUG1gbXBoQGjgDXBo4AgAbYBtkG2gbYBtoGzwbUBtsG3AbUBtwG1QbdBt4G3wbdBt8G4AbhBuIG2QbhBtkG2AbgBt8G4gbgBuIG4QbjBtsG5AbjBuQG5QbmBucG6AbmBugG2gbjBuUG3gbjBt4G3QbZBukG5gbZBuYG2gbiBuoG6QbiBukG2QbrBuwGzAbrBswGzQbKBu0GwgbKBsIGwQbsBu4GywbsBssGzAbuBu8GyQbuBskGywbwBtcGgAbwBoAGfwZ/BocG8QZ/BvEG8AbvBvIGxwbvBscGyQbyBqsGqgbyBqoGxwbzBvQG9QbzBvUG9gb0BvcG+Ab0BvgG9QYAAQEBCQEAAQkB+Qb/AAAB+Qb/APkG+gYFAf8A+gYFAfoG+wb7BvwG6QX7BukFBQH8Bv0GoQP8BqED6QX9Bv4GngP9Bp4DoQP/BvMG9gb/BvYGAAcoBAEHAgcoBAIHKQTtAgMHAQftAgEHKAT7AAQHBQf7AAUH/QD4ABABBgf4AAYH+QD5AAYHBAf5AAQH+wD9AAUHAwf9AAMH7QL4BvcGBwf4BgcHCAcIBwcHCQcIBwkHCwELAQkHEQELAREBDAEABwoH7QYAB+0G/wYKBwsHwgYKB8IG7QYLBwwHwwYLB8MGwgaZAKgGjgaZAI4GmgDEBsMGDQfEBg0HDgfaBugG0AbaBtAGzwYPBxAH1AYPB9QG0wYRB9gGzwYRB88G0gYQB+QG2wYQB9sG1AYSB90G4AYSB+AGEwcUB+EG2AYUB9gGEQcTB+AG4QYTB+EGFAcVB9wG2wYVB9sG4wYVB+MG3QYVB90GEgffBhYH6gbfBuoG4gYXB/EGhwYXB4cGfAYYBxcHfAYYB3wGewYZB3ABGAcZBxgHewYZBxoHcQEZB3EBcAHTBtYGGwfTBhsHHAfeBh0HFgfeBhYH3wblBh4HHQflBh0H3gblBuQGHwflBh8HHgduBCAH5wZuBOcG5gbkBhAHIQfkBiEHHwciB84GHwciBx8HIQcNB8MGDAcNBwwHIwdBA/oA/ABBA/wAHwQfBPwA/gAfBP4AKwQTAQoBDQETAQ0BDwH4APcADQH4AA0BDAEIBwsBCgEIBwoBEgErBP4A7gIrBO4CdgT2BvUGgwP2BoMDggP1BvgGhgP1BoYDgwMAB/YGggMAB4IDjAP4BggHEgH4BhIBhgMjBwwHlwMjB5cDlgMMBwsHrQMMB60DlwNSBCcEKgRSBCoEUwR2BO4CJwR2BCcEUgQKB+oFrQMKB60DCwcKBwAHjAMKB4wD6gWWA/4C/QKWA/0CyAMdB2oEawQdB2sEFgebAI0GZgSbAGYEnQCdAGYEaQSdAGkEnQZ9BoYGjAZ9BowGiwaOAIsAgQaOAIEGgAbNBsQGDgfNBg4HJAe7BroGHAe7BhwHGwdwAW8BsgZwAbIGGAe3BhsH1ga3BtYGtgbWBtUGtQbWBrUGtgYXBxgHsgYXB7IGsQaxBiUH8QaxBvEGFwfVBtwGtAbVBrQGtQbcBhUHswbcBrMGtAYlASUHsQYlAbEGLgEVBxIHsAYVB7AGswYlByYH8AYlB/AG8QavBrAGEgevBhIHEwclASQBJgclASYHJQcnByYHJAEnByQBIwGFBicHIwGFBiMBLAEnB9cG8AYnB/AGJgfXBicHhQbXBoUGhAauBq8GEweuBhMHFAesBq4GFAesBhQHEQcRB9IGpgYRB6YGrAbSBtEGpwbSBqcGpga8BrsGuAa8BrgGKAdtBmkGaAZtBmgGagbuAykHKgfuAyoHKwcsBy0HKwcsBysH5wPyAy4HLQfyAy0HLAcvB+8DLgcvBy4HMAcxBy8HMAcxBzAHMgczBzEHMgczBzIHNAc1BzMHNAc1BzQHNgdLBDUHNgdLBDYHNwc4BDgHOQc4BDkHNwcwBy4H8gMwB/ID8QMrByoH6AMrB+gD5wM2BzQH9AM2B/QD9QM3BzYH9QM3B/UDOAT3AywH5wP3A+cD6gMyBzAH8QMyB/ED8wM0BzIH8wM0B/MD9AOdA/IDLAedAywH9wPmAzcEOAfmAzgHOAS4BrsGGwe4BhsHtwY6BzsHPAc6BzwHPQfTBhwHOgfTBjoHDwc7BzoHHAc7BxwHuga5Bj4HOwe5BjsHugY6Bz0HPwc6Bz8HDwc/ByEHEAc/BxAHDwcWB2sEbAQWB2wE6gbqBmwEbQTqBm0E6QbpBm0EbgTpBm4E5gYeBy4GagQeB2oEHQceBx8HzgYeB84GLgavA2UEIAevAyAHbgTIA8cDzgbIA84GIgckBw4HQAckB0AHQQdCB0MHRAdCB0QHRQciByEHPwciBz8HRgdDB3oGRwdDB0cHRAciB0YHDQciBw0HIwcZB0MHQgcZB0IHGgd6BkMHGQd6BhkHewZGB0AHDgdGBw4HDQfIAyIHIwfIAyMHlgM9B0AHRgc9B0YHPweNBowGZwSNBmcEZgRABz0HPAdABzwHQQdFB0QHngNFB54D/gafA54DRAefA0QHRwdHB0gHqQNHB6kDnwNIB0kHpQNIB6UDqQOfAKUDSQefAEkHSgdKB0sHoABKB6AAnwBVAKAASwdVAEsHTAdMB00HJgBMByYAVQAjACYATQcjAE0HTgcnACMATgcnAE4HTwfIBv8G7QbIBu0GygbIBsYG8wbIBvMG/wbGBsUG9AbGBvQG8wb3BvQGxQb3BsUGwAYHB/cGwAYHB8AGvwYJBwcHvwYJB78GvgYRAQkHvgYRAb4GvQbKBawFnAXKBZwFywWXBYQFUAeXBVAH5wWEBXUFUQeEBVEHUAdSB1EHdQVSB3UFUAVTB1IHUAVTB1AFNAU0BSoFVAc0BVQHUwcqBQEFVQcqBVUHVAcBBd8EVgcBBVYHVQffBK8EVwffBFcHVgevBK4EWAevBFgHVwdZB1gHrgRZB64EnQRPB1oHnARPB5wEJwC9BqUGEAG9BhABEQEGBxABpQYGB6UGnwYEBwYHnwYEB58GkwYFBwQHkwYFB5MGkgaSBpEGAweSBgMHBQeRBpAGAQeRBgEHAweQBo8GAgeQBgIHAQerBbwFxAWrBcQFpQXnBVAHlAXnBZQFqQWCBa4FpAaCBaQGowZIB0cHegZIB3oGoQahBqgGSQehBkkHSAdKB0kHqAZKB6gGmQCZAFsASweZAEsHSgdpBGgEhgBpBIYAhQCdBmkEhQCdBoUAfACeBp0GfACeBnwAewDSBdEFxAXSBcQFwwXPBdIFyQXPBckFzAXSBcMFuAXSBbgFyQXDBbsFuQXDBbkFuAW7Bb4F5AW7BeQFuQW+Bc4F5QW+BeUF5AXiBeUFzgXiBc4F3AXcBeAF2gXcBdoF4gXWBdoF4AXWBeAFtQXTBdYFtQXTBbUFtAXdBdMFtAXdBbQFrwWvBbIF2AWvBdgF3QWyBcgFxgWyBcYF2AXABcYFyAXABcgFwQVQB1EHaQVQB2kFlAVTBWkFUQdTBVEHUgdSB1MHMQVSBzEFUwUoBTEFUwcoBVMHVAdUB1UH/gRUB/4EKAVVB1YH3ARVB9wE/gSoBNwEVgeoBFYHVwepBKgEVwepBFcHWAeXBKkEWAeXBFgHWQcqAJgEWgcqAFoHTwdPB04HKwBPBysAKgBOB00HLQBOBy0AKwBaAC0ATQdaAE0HTAdMB0sHWwBMB1sAWgCcBp4GewCcBnsAcABwAFEAmwZwAJsGnAaaBpsGUQCaBlEAUgCZBpoGUgCZBlIAUwBTAFQAkARTAJAEmQaHBNkExQSHBMUEkQTGBMUE2QTGBNkE2ATrBMYE2ATrBNgE9AT0BPwECwX0BAsF6wQcBQsF/AQcBfwEJwUnBS0FPwUnBT8FHAUtBUwFXQUtBV0FPwWiBl0FTAWiBkwFeAV4BYIFowZ4BaMGogYkB1sH6wYkB+sGzQY7Bz4HXAc7B1wHPAdBBzwHXAdBB1wHXQdBB10HWwdBB1sHJAcoB7gGmAYoB5gGXgdfB14HmAZfB5gGhAFgB4cBqgFgB6oBrwHfAZEBkAHfAZAB3AH0AvMC1QH0AtUB1AGrAegB3QGrAd0B3AHeAd0BYQfeAWEHCgLtAWIHXwftAV8HYAcdAhACGgIdAhoCGQKLAYoBGgKLARoCEAIdAhkCXwQdAl8EygI0BjIGjQE0Bo0BjAFWBlcG1AFWBtQB1wHWAdUBMgbWATIGNAapAYYBVwapAVcGVgZfB4QBhwFfB4cBYAe0AbcBYwe0AWMH5gG1AbQB5gG1AeYB5QHlAeIBsQHlAbEBtQGuAbEB4gGuAeIB4QGvAa4B4QGvAeEB7gFgB68B7gFgB+4B7QEoB14HlgYoB5YGlQZfB2IHlgZfB5YGXgeVBq0GvAaVBrwGKAetBnIBuQatBrkGvAZyAXEBPgdyAT4HuQZxARoHXAdxAVwHPgcaB0IHXQcaB10HXAdbB10HQgdbB0IHRQdFB/4G6wZFB+sGWwePAZIBkwGPAZMBkAHcAZABkwHcAZMBqwHdAegB6wHdAesBYQesAekB6AGsAegBqwFjB2QHJgJjByYCBALxAeQB5wHxAecB8gFlB+wBYQdlB2EH6wH2AeMB5AH2AeQB8QEKAu8B4AEKAuAB9QFhB+wB7wFhB+8BCgL1AeAB4wH1AeMB9gFjBwQC5wFjB+cB5gFkB2YHOQJkBzkCJgJmB2cHQAJmB0ACOQJnB2gHUwJnB1MCQAJoB2kHZQJoB2UCUwJpB2oHgwJpB4MCZQJqB2sHigJqB4oCgwJrB2wHoAJrB6ACigJsB20HtAJsB7QCoAJtB24HwAJtB8ACtAJuB+MC2AJuB9gCwALjAuQC6wLjAusC2AJiB+0B7AFiB+wBZQeWBpQGTQGWBk0BbgGWBmIHZQeWBmUHlAbrAeoBlAbrAZQGZQfbAt0C6wLbAusC4ALdAtwC7ALdAuwC6wLsAucC6gLsAuoC6QLcAt8C5wLcAucC7ALfAt4C6ALfAugC5wLGAs8C4wLGAuMCbgduB20HuQJuB7kCxgJtB2wHpQJtB6UCuQJsB2sHkAJsB5ACpQJrB2oHcQJrB3ECkAJqAnECagdqAmoHaQdpB2gHWAJpB1gCagJoB2cHRgJoB0YCWAJnB2YHOgJnBzoCRgJmB2QHuQFmB7kBOgK3AbkBZAe3AWQHYwfsBusG/gbsBv4G/QbuBuwG/QbuBv0G/AbvBu4G/AbvBvwG+wbyBu8G+wbyBvsG+garBvIG+garBvoG+QZiBqsG+QZiBvkGCQEJAQgBYwYJAWMGYgYIAQYBZgYIAWYGYwYGAQcBaAYGAWgGZgZqBmgGBwFqBgcB8QDxAPIAawbxAGsGagbyAO8AbgbyAG4GawbvAPAAcAbvAHAGbgbwAPQAcgbwAHIGcAb0APUAdAb0AHQGcgb1APYAdgb1AHYGdAblA+QDEwTlAxMEEQQMBBYE4wMMBOMD4gMOBBcEGAQOBBgEDwQHBBUEFgQHBBYEDAQ8BD0EFAQ8BBQEBgRcBFYEFwRcBBcEDgQRBBMEVgQRBFYEXATaA9gDPQTaAz0Ebwc9BDwEdAQ9BHQEbwdOBAMEjwNOBI8DjgNNBDkEAwRNBAMETgQvBHAHcQcvBHEHIwRyB0AEMQRyBzEEcweLA3QHcweLA3MHMQR0B3UHdgd0B3YHcwdwB3cHeAdwB3gHcQd5B3IHcwd5B3MHdgd1B3oHewd1B3sHdgd3B3wHfQd3B30HeAd+B3kHdgd+B3YHewc4B38HgAc4B4AHOQdMBIEHggdMBIIHTQQ2BIMHhAc2BIQHNwR/BzgHNwR/BzcEhAc2BDUE6wU2BOsFgwdxBDkETQRxBE0EggeHAxQBeAeHA3gHfQdxB3gHFAFxBxQBEwF6B3UHhQd6B4UHhgeLA4oDhweLA4cHdAeHB4UHdQeHB3UHdAcTAQ8BIwQTASMEcQeEA4cDfQeEA30HiAfdA4UDhAPdA4QDiAeJB9sD2gOJB9oDigeLB3IEcQSLB3EEjAeNB9wD3QONB90DjgePB5AHkQePB5EHkgeTB+sF4QOTB+EDlAeVB38HhAeVB4QHlgeXB5gHmQeXB5kHmgebB5wHnQebB50HngefB34HewefB3sHoAeOB90DiAeOB4gHoQeiB6MHpAeiB6QHpQemB6cHqAemB6gHqQelB6QHqgelB6oHqweMB3EEggeMB4IHrAepB6gHrQepB60HrgevB7AHmAevB5gHlwexB7IHkAexB5AHjweKB9oDbweKB28Hswe0B7UHtge0B7YHtwe4B7kHuge4B7oHuwe8B70Hqge8B6oHvge/B6cHtge/B7YHwAfBB8IHmQfBB5kHwwecB8QHxQecB8UHnQekB8YHvgekB74HqgfHB7UHwgfHB8IHwQeyB8gHyQeyB8kHkAenB78HygenB8oHqAewB8sHzAewB8wHmAfNB84HkQfNB5EHzwfQB9EH0gfQB9IH0wfTB9IHugfTB7oH1AeoB8oH1QeoB9UHrQeQB8kHzweQB88HkQe1B8cHwAe1B8AHtgejB9YHxgejB8YHpAe5B9cH1Ae5B9QHugfYB9kHzgfYB84HzQeYB8wHwweYB8MHmQfEB5wHrQfEB60H1QfWB9oH2wfWB9sHxgfXB9wH3QfXB90H1AfeB9gHzQfeB80H3wfMB+AH4QfMB+EHwwfiB8QH1QfiB9UH4wfkB7wHvgfkB74H5QfmB78HwAfmB8AH5wfoB8EHwwfoB8MH4QfEB+IH6QfEB+kHxQfGB9sH5QfGB+UHvgfqB8cHwQfqB8EH6AfIB+sH7AfIB+wHyQe/B+YH7Qe/B+0HygfLB+4H4AfLB+AHzAffB80HzwffB88H7wfwB9AH0wfwB9MH8QfxB9MH1AfxB9QH3QfKB+0H4wfKB+MH1QfJB+wH7wfJB+8HzwfHB+oH5wfHB+cHwAfyB/MH9AfyB/QH9Qf2B/cH+Af2B/gH+Qf6B/sH/Af6B/wH/Qf+B/8HAAj+BwAIAQgCCAMIBAgCCAQIBQgGCAcICAgGCAgICQj1B/QHCgj1BwoICwgMCA0IDggMCA4IDwgFCAQIEAgFCBAIEQgSCBMI+wcSCPsH+gcUCBUI9wcUCPcH9gcWCBcICggWCAoIGAgZCP8HFwgZCBcIFggaCBsI/AcaCPwHHAgdCB4IHwgdCB8IIAggCB8ICAggCAgIIQgiCCMIGwgiCBsIGggkCA0I+AckCPgHJQgmCCcIEAgmCBAIKAgpCBUIAAgpCAAIKggrCCwILQgrCC0ILggvCDAIMQgvCDEIMggzCDQINQgzCDUINggsCCsINwgsCDcIOAg5CDoIOwg5CDsIPAg9CD4IPwg9CD8IQAhBCEIIQwhBCEMIRAguCC0IRQguCEUIRghACD8INghACDYINQhHCEgISQhHCEkISghLCEwIQghLCEIIQQhNCE4ITwhNCE8IUAg6CDkIRAg6CEQIQwhCCFEIUghCCFIIQwhMCFMIUQhMCFEIQgg0CFQIVQg0CFUINQhWCC8IMghWCDIIVwgvCFYIWAgvCFgIWQhaCCsILghaCC4IWwhcCD0IQAhcCEAIXQhICF4IXwhICF8ISQhgCFAIYQhgCGEIYghjCGQIOwhjCDsIZQhJCF8IZghJCGYIZwgrCFoIaAgrCGgINwhZCFgIYghZCGIIYQhkCGMIaQhkCGkIRghXCDIIZwhXCGcIZghqCGsIVAhqCFQINAhsCDoIQwhsCEMIUghtCE0IUAhtCFAIYAgCCAUI2wcCCNsH2gcFCBEI5QcFCOUH2wfkB+UHEQjkBxEIbgjuB+QHbgjuB24I8gfyB/UH4AfyB+AH7gf1BwsI4Qf1B+EH4AfoB+EHCwjoBwsIbwgtB+sD7gMtB+4DKwcuB+8D6wMuB+sDLQc+BC0ELgQ+BC4EPwQ+BEAELwQ+BC8ELQQ/BC4ENAQ/BDQEQgRXBEMERgRXBEYEWAQ3BzkHTAQ3B0wESwQgBCwEXQQgBF0ENAREBEMEdwREBHcEdQR1BHcEXQR1BF0ELATtA0EEKQftAykH7gMmBPAD7wMmBO8DLweVAyYELweVAy8HMQeRA5UDMQeRAzEHMweOA5EDMweOAzMHNQdOBI4DNQdOBDUHSwRABHIHcAdABHAHLwRyB3kHdwdyB3cHcAd5B34HfAd5B3wHdwc5B4AHgQc5B4EHTARwCL0HsAdwCLAHrweeB50HuQeeB7kHuAe9B7wHywe9B8sHsAedB8UH1wedB9cHuQfFB+kH3AfFB9wH1we8B+QH7ge8B+4HywduCCcI8wduCPMH8gcPCA4IBwgPCAcIBgheCEgINwheCDcIaAhdCEAINQhdCDUIVQhbCC4IRghbCEYIaQg6CGwIZQg6CGUIOwjqB+gHbwjqB28I/gf+BwEI5wf+B+cH6gckCHEIcggkCHIIcwh0CHUIdgh0CHYIKAh3CHgIeQh3CHkIeggpCHsIfAgpCHwIfQh+CH8IgAh+CIAIgQh9CHwIggh9CIIIJQh6CHkIgwh6CIMIHAgZCIQIhQgZCIUIKgiGCIcIdQiGCHUIdAiICIkIigiICIoIIQiBCIAIiwiBCIsIGAgmCIwIfwgmCH8IfghzCHIIiQhzCIkIiAgVCBQIAQgVCAEIAAjmB+cHAQjmBwEIFAgUCPYH7QcUCO0H5gf2B/kH4wf2B+MH7QfiB+MH+QfiB/kHDAgMCA8I6QcMCOkH4gcfCI0ICQgfCAkICAjcB+kHDwjcBw8IBghQCE8IjghQCI4IYQhKCEkIZwhKCGcIjwgNCAwI+QcNCPkH+AeQCGoINAiQCDQIMwj/B/4Hbwj/B28IFwgeCJEIjQgeCI0IHwgGCAkI3QcGCN0H3AcbCJII/QcbCP0H/AfxB90HCQjxBwkIjQgnCG4IEQgnCBEIEAgXCG8ICwgXCAsICgjwB/EHjQjwB40IkQgjCJMIkggjCJIIGwgSCPoH7AcSCOwH6wf6B/0H7wf6B+8H7AffB+8H/QffB/0HkgjeB98HkgjeB5IIkwhkCJQIPAhkCDwIOwgwCC8IWQgwCFkIlQiVCFkIYQiVCGEIjghICEcIOAhICDgINwiVCI4IlgiVCJYIlwgyCDEIjwgyCI8IZwgwCJUIlwgwCJcImAiYCJkIMQiYCDEIMAiZCJoIjwiZCI8IMQhKCI8ImghKCJoImwhHCEoImwhHCJsInAicCJ0IOAicCDgIRwgsCDgInQgsCJ0IngieCJ8ILQieCC0ILAifCKAIRQifCEUILQiUCEUIoAiUCKAIoQiUCGQIRgiUCEYIRQihCKIIPAihCDwIlAg5CDwIogg5CKIIowijCKQIRAijCEQIOQhBCEQIpAhBCKQIpQhLCEEIpQhLCKUIpginCKgIPwinCD8IPgioCKkINgioCDYIPwgzCDYIqQgzCKkIqgiQCDMIqgiQCKoIqwisCK0ITwisCE8ITgitCJYIjgitCI4ITwiuCK8IpAiuCKQIowiwCLEIlgiwCJYIrQhrCG0IhwhrCIcIsgizCK4IowizCKMIogi0CLMIogi0CKIIoQhrCGoITQhrCE0IbQi1CLEItgi1CLYItwi4CLkItgi4CLYIugisCE4IkAisCJAIqwi7CLUItwi7CLcIvAi9CLsIvAi9CLwIvgi/CJ0InAi/CJwIvgi8CLcIwAi8CMAIwQhqCJAITghqCE4ITQi3CLYIuQi3CLkIwAjBCMAIwgjBCMIIwwi6CLYIsQi6CLEIsAiXCJYIsQiXCLEItQiYCJcItQiYCLUIuwiZCJgIuwiZCLsIvQjCCMQIrwjCCK8IrgjFCMQIuQjFCLkIuAi+CLwIwQi+CMEIvwirCKoIugirCLoIsAiqCKkIuAiqCLgIugjACLkIxAjACMQIwgi9CJsImgi9CJoImQimCKUIxgimCMYIpwjFCLgIqQjFCKkIqAjGCK8IxAjGCMQIxQi/CMEIwwi/CMMIxwilCKQIrwilCK8IxgjHCMMIswjHCLMItAjDCMIIrgjDCK4IswjHCJ4InQjHCJ0Ivwi+CJwImwi+CJsIvQihCKAInwihCJ8ItAi0CJ8Ingi0CJ4IxwjICBYIGAjICBgIiwiECBkIFgiECBYIyAjJCBoIHAjJCBwIgwjKCB0IIAjKCCAIywjLCCAIIQjLCCEIigiyCCIIGgiyCBoIyQhxCCQIJQhxCCUIggiMCCYIKAiMCCgIdgh7CCkIKgh7CCoIhQgNCCQIcwgNCHMIDggECHQIKAgECCgIEAgTCHcIeggTCHoI+wcVCCkIfQgVCH0I9wfzB34IgQjzB4EI9Af3B30IJQj3ByUI+Af7B3oIHAj7BxwI/Af/BxkIKgj/ByoIAAgDCIYIdAgDCHQIBAgHCIgIIQgHCCEICAj0B4EIGAj0BxgICggnCCYIfggnCH4I8wcOCHMIiAgOCIgIBwiMCHYIYgiMCGIIWAh/CIwIWAh/CFgIVghWCFcIgAhWCIAIfwhXCGYIiwhXCIsIgAjICIsIZgjICGYIXwiECMgIXwiECF8IXgheCGgIhQheCIUIhAh7CIUIaAh7CGgIWghaCFsIfAhaCHwIewhbCGkIgghbCIIIfAhxCIIIaQhxCGkIYwhjCGUIcghjCHIIcQiJCHIIZQiJCGUIbAhsCFIIighsCIoIiQjLCIoIUgjLCFIIUQjKCMsIUQjKCFEIUwhcCF0IeQhcCHkIeAhdCFUIgwhdCIMIeQjJCIMIVQjJCFUIVAiyCMkIVAiyCFQIawhtCGAIdQhtCHUIhwhgCGIIdghgCHYIdQjZB8wIzQjZB80IzgfRB84IzwjRB88I0ge1B7QH0Ai1B9AIwgfRCI8HkgfRCJIHswenB6YHtwenB7cHtgecB5sHrgecB64HrQfeB5MIAgjeBwII2gfSCJcHmgfSCJoHoQeVB5sHngeVB54H0wi9B3AIqwe9B6sHqgfCB9AImgfCB5oHmQfUCKIHpQfUCKUH1QiTB6YHqQeTB6kH1gjVCKUHqwfVCKsHoAeTCCMIAwiTCAMIAgjSB88IuwfSB7sHugfWCKkHrgfWCK4HlgfXCK8HlwfXCJcH0gjYCLEHjwfYCI8H0QjOB80IkgfOB5IHkQeNB7QHtweNB7cHlAfZCLgHuwfZCLsHrAefB3AIrwefB68H1wjTCJ4HuAfTCLgH2QjMCIkHigfMCIoHzQjOCIsHjAfOCIwHzwi0B40Hjge0B44H0AimB5MHlAemB5QHtwebB5UHlgebB5YHrgdwCJ8HoAdwCKAHqwfQCI4HoQfQCKEHmgfPCIwHrAfPCKwHuwfNCIoHswfNCLMHkgenCD4ISwinCEsIpgh0BNEIswd0BLMHbweGCAMIIwiGCCMIIgh9B9IIoQd9B6EHiAd/B5UH0wh/B9MIgAeGB9QI1QiGB9UIegfrBZMH1gjrBdYIgwd6B9UIoAd6B6AHeweGCCIIsgiGCLIIhwiDB9YIlgeDB5YHhAd8B9cI0gh8B9IIfQdzBNgI0QhzBNEIdATcA40HlAfcA5QH4QOBB9kIrAeBB6wHggd+B58H1wh+B9cIfAeAB9MI2QiAB9kIgQfGCMUIqAjGCKgIpwirCLAIrQirCK0IrAhMCEsIPghMCD4IPQhTCEwIPQhTCD0IXAhcCHgIyghcCMoIUwgdCMoIeAgdCHgIdwh3CBMIHgh3CB4IHQiRCB4IEwiRCBMIEgjwB5EIEgjwBxII6wfQB/AH6wfQB+sHyAfIB7IH0QfIB9EH0AfOCNEHsgfOCLIHsQeLB84IsQeLB7EH2AjYCHMEcgTYCHIEiwdzBDsEOgRzBDoEcgQEBDoEOwQEBDsEBQQFBAgE/gMFBP4DBAQIBAsE+AMIBPgD/gPaB9YH2AfaB9gH3gfZB9gH1gfZB9YHowfMCNkHowfMCKMHogeJB8wIogeJB6IH1AjUCIYH2wPUCNsDiQfZA9sDhgfZA4YHhQd9A9kDhQd9A4UHhwd+A30Dhwd+A4cHigOAA34DigOAA4oDiQN5A4ADiQN5A4kDkgN6A3kDkgN6A5IDFQFzA3oDFQFzAxUBGAF0A3MDGAF0AxgBJQR2A3QDJQR2AyUESgTeA3YDSgTeA0oESQQLBAkE+QMLBPkD+AMJBAoEAAQJBAAE+QMKBBIEAQQKBAEEAARUBAEEEgRUBBIEWwRbBA0E+wNbBPsDVAQNBBAE/AMNBPwD+wMBAHgEewQBAHsEAgDRBHwEfwTRBH8EsQTJBIAEfATJBHwE0QS/BIIEgAS/BIAEyQS1BIQEggS1BIIEvwTWBIYEewTWBHsEegTZBIcEiATZBIgE1AREAIkEjAREAIwESwDUBIgEjQTUBI0EzATEBI4EkQTEBJEExQTMBI0EjATMBIwEiwSqBJIElQSqBJUEuwSKBIkElgSKBJYEuASpBJcEkgSpBJIEqgS4BJYEmQS4BJkEuQS5BJkEhgS5BIYE1gStBJoEnQStBJ0ErgTOBJ4EoQTOBKEEzwS9BKIEpQS9BKUExwR5BHgEhAR5BIQEtQSyBKYEogSyBKIEvQSxBH8EpgSxBKYEsgSbBJoEoQSbBKEEoAS7BJUEjgS7BI4ExATHBKUEngTHBJ4EzgRaB1kHnQRaB50EnASYBJcEWQeYBFkHWgdUAIcEkQRUAJEEkATaCNsI3AjaCNwI3QjeCN8I4AjeCOAI4QjiCOMI4QjiCOEI2gjjCOQI3gjjCN4I4QjlCOYI5AjlCOQI4wjnCOUI4wjnCOMI4gjoCOkI5gjoCOYI5QjqCOgI5QjqCOUI5wjrCOwI6QjrCOkI6AjtCOsI6AjtCOgI6gjuCO8I7AjuCOwI6wjwCO4I6wjwCOsI7QjxCPII7wjxCO8I7gjzCPEI7gjzCO4I8Aj0CPUI8gj0CPII8Qj2CPQI8Qj2CPEI8wj3CPgI9Qj3CPUI9Aj5CPcI9Aj5CPQI9gj6CPsI+Aj6CPgI9wj8CPoI9wj8CPcI+Qj9CP4I/wj9CP8IAAkBCf0IAAkBCQAJAgkDCQQJBQkDCQUJBgkECQcJCAkECQgJBQkJCQoJBAkJCQQJAwkKCQsJBwkKCQcJBAkMCQ0JCgkMCQoJCQkNCQ4JCwkNCQsJCgkPCRAJ3AgPCdwI2wgRCRIJ4AgRCeAI3wgTCRQJEgkTCRIJEQkVCRYJEAkVCRAJDwkXCRgJFAkXCRQJEwkZCRoJFgkZCRYJFQkbCRwJGAkbCRgJFwkdCR4JGgkdCRoJGQkfCSAJIQkfCSEJIgkjCSQJJQkjCSUJJgknCSgJIAknCSAJHwkpCSoJJAkpCSQJIwkrCSwJKAkrCSgJJwktCS4JKgktCSoJKQkvCTAJ/wgvCf8I/ggxCTIJCwkxCQsJDgkyCTMJBwkyCQcJCwkzCTQJNQkzCTUJNgk3CTgJ+Ag3CfgI+wg4CTkJ9Qg4CfUI+Ag5CToJ8gg5CfII9Qg6CTsJ7wg6Ce8I8gg7CTwJ7Ag7CewI7wg8CT0J6Qg8CekI7Ag+CT8J5Ag+CeQI5ghACUEJ3whACd8I3ghBCUIJEQlBCREJ3wg/CUAJ3gg/Cd4I5AhDCUQJFwlDCRcJEwlCCUMJEwlCCRMJEQk9CUUJRgk9CUYJPglHCUgJHwlHCR8JIglICUkJJwlICScJHwlJCUoJKwlJCSsJJwlLCUwJTQlLCU0JRwkiCSEJHAkiCRwJGwkmCSUJHgkmCR4JHQlECU4JTAlECUwJSwlPCVAJTQlPCU0JTAlQCVEJUglQCVIJTQlRCVMJVAlRCVQJUglTCVUJVglTCVYJVAlXCVgJWQlXCVkJWglbCVwJXQlbCV0JXglcCV8JYAlcCWAJXQlYCVsJXglYCV4JWQlhCWIJWAlhCVgJVwliCWMJWwliCVsJWAljCWQJXAljCVwJWwlkCWUJXwlkCV8JXAlmCWcJYglmCWIJYQloCWUJaQloCWkJaglnCWsJYwlnCWMJYglrCWwJZAlrCWQJYwlsCWkJZQlsCWUJZAmTAJQAZwmTAGcJZglqCWkJlgBqCZYAlQCUAJcAawmUAGsJZwmXAJgAbAmXAGwJawmYAJYAaQmYAGkJbAk1CTQJbQk1CW0JbglvCW0JNAlvCTQJcAlxCW8JcAlxCXAJcglzCXQJdQlzCXUJdgl3CXgJeQl3CXkJegl7CXwJfQl7CX0Jfgl4CX8JgAl4CYAJeQl8CXcJegl8CXoJfQl/CYEJRQl/CUUJgAmCCYMJhAmCCYQJRgmFCYYJhwmFCYcJiAmDCYkJigmDCYoJhAmLCYUJiAmLCYgJjAmGCY0JTgmGCU4JhwmJCYsJjAmJCYwJiglPCUwJTglPCU4JjQlFCYEJgglFCYIJRglaCY4JjwlaCY8JVwlXCY8JkAlXCZAJYQlhCZAJkQlhCZEJZglmCZEJvgBmCb4AkwCSCZMJlAmSCZQJlQmWCZIJlQmWCZUJlwmYCZkJmgmYCZoJmwmcCZgJmwmcCZsJnQmZCZYJlwmZCZcJmgmOCZQJkwmOCZMJjwmeCZ8JoAmeCaAJoQmfCaIJowmfCaMJoAmkCZ4JoQmkCaEJpQmiCaYJpwmiCacJowmmCagJqQmmCakJpwmdCakJqAmdCagJnAmqCasJmAmqCZgJnAmcCagJrAmcCawJqgmtCa4JkgmtCZIJlgmuCa8JkwmuCZMJkgmwCbEJnwmwCZ8JngmxCbIJogmxCaIJnwmzCbAJngmzCZ4JpAmyCbQJpgmyCaYJogm1Ca0Jlgm1CZYJmQm2CbMJpAm2CaQJtwm0CawJqAm0CagJpgmrCbUJmQmrCZkJmAmPCZMJrwmPCa8JkAmQCa8JuAmQCbgJkQmRCbgJ5gCRCeYAvgC5CboJqwm5CasJqgm6CbsJtQm6CbUJqwm7CbwJrQm7Ca0JtQm9Cb4Jvwm9Cb8JrgnACcEJvAnACbwJuwmuCb8JuAmuCbgJrwnCCcMJugnCCboJuQm+CfMA7AC+CewAvwnDCcAJuwnDCbsJugnECcUJvgnECb4JvQnFCfYA8wDFCfMAvgnGCccJyAnGCcgJyQnHCcoJywnHCcsJyAnKCcwJzQnKCc0JywnOCc8JsAnOCbAJswnQCdEJsgnQCbIJsQnPCdAJsQnPCbEJsAnSCdMJrAnSCawJtAnUCc4JswnUCbMJtgnRCdIJtAnRCbQJsgnVCdYJ0wnVCdMJ0gnXCdUJ0gnXCdIJ0QnYCdcJ0QnYCdEJ0Am5CaoJrAm5CawJ0wm5CdMJ1gm5CdYJwgnZCdoJ2wnZCdsJ3AnGCdoJ3QnGCd0J3gnfCeAJ2wnfCdsJyQnhCeIJ4wnhCeMJ2QnkCeUJ5gnkCeYJ5wkZAegJ6QkZAekJGgHqCesJ7AnqCewJ7QnuCe8J6wnuCesJ6gnwCewJ6wnwCesJ8QnvCfIJ8QnvCfEJ6wnzCfQJ6QnzCekJ9QkpAfQJ9gkpAfYJKgH2CfQJ8wn2CfMJ9wn1CekJ6An1CegJ+AkaAekJ9AkaAfQJKQH5CfoJ+wn5CfsJ/An3CfMJ7An3CewJ8An9Cf4J/wn9Cf8JAAoBCgIKAwoBCgMKBAoFCgYKBwoFCgcKCAoACv8JCQoACgkKCgpAAQcKBgpAAQYKQQEICgcKCwoICgsKDAoKCgkKDQoKCg0KDgpGAQsKBwpGAQcKQAEMCgsKDwoMCg8KEAoOCg0KEQoOChEKEgpLAQ8KCwpLAQsKRgETChQKFQoTChUKFgoXChgKGQoXChkKEwoaChsK/QkaCv0JHAodCh4KHwodCh8KIAohCiIKHgohCh4KHQoACiMKHAoAChwK/QkKCiQKIwoKCiMKAAoOCiUKJAoOCiQKCgoSCiYKJQoSCiUKDgoUCicKJgoUCiYKEgoTChkKJwoTCicKFAoXCiIKIQoXCiEKGAoDCgIKHgoDCh4KIgoCCigKHwoCCh8KHgpiAWUBKQpiASkKKgobCh8KKAobCigKKwosCi0K6gksCuoJ7QnuCS4KLwruCS8KMAowCi8KMQowCjEKMgozCgMKIgozCiIKFwo0CjUKNgo0CjYKNwoQCg8KOAoQCjgKOQp1ATgKDwp1AQ8KSwEYCiEKOgoYCjoKOwo7CjwKGQo7ChkKGAolCiYKPQolCj0KPgocCiMKPwocCj8KQApBCjoKIQpBCiEKHQojCiQKQgojCkIKPwoaChwKQAoaCkAKQwomCicKRAomCkQKPQpFCkEKHQpFCh0KIAo8CkQKJwo8CicKGQokCiUKPgokCj4KQgqCAUYKOAqCATgKdQFHCkgKSQpHCkkKSgpLCkwKTQpLCk0KTgoUChIKEQoUChEKFQoWCjMKFwoWChcKEwogCh8KGwogChsKGgr9CRsKKwr9CSsK/gkgChoKQwogCkMKRQpPCksKTgpPCk4KUAqOAVEKUgqOAVIKjwGSAVMKRgqSAUYKggE9CkQKVAo9ClQKVQpWClcKOgpWCjoKQQpYClQKRApYCkQKPAo7CjoKVwo7ClcKWQpACj8KWgpACloKWwo/CkIKXAo/ClwKWgpZClgKPApZCjwKOwpdCl4KRQpdCkUKQwpCCj4KXwpCCl8KXApDCkAKWwpDClsKXQo+Cj0KVQo+ClUKXwpeClYKQQpeCkEKRQpgCmEKXgpgCl4KXQphCmIKVgphClYKXgpjCmQKYQpjCmEKYApkCmUKYgpkCmIKYQpgCl0KWwpgClsKWgpWCmIKWQpWClkKVwpZCmIKZQpZCmUKWAplClUKVAplClQKWApkCl8KVQpkClUKZQpjClwKXwpjCl8KZApgCloKXApgClwKYwpQCk4KZgpQCmYKZwpOCk0KaApOCmgKZgpICmkKagpICmoKSQprCmwKRgprCkYKUwppCm0KbgppCm4KbwpvCm4KcApvCnAKcQpyCnMKdApyCnQKdQp1CnQKdgp1CnYKdwp3CnYKeAp3CngKeQp6CnsKfAp6CnwKfQp+Cn8Kewp+CnsKegqACoEKggqACoIKgwqECoUKgQqECoEKgAqGCocKiAqGCogKiQqKCosKjAqKCowKjQqOCmoKaQqOCmkKbwpxCo8KjgpxCo4KbwpyCpAKjwpyCo8KcQp3CpEKkgp3CpIKdQp5CpMKkQp5CpEKdwqUCpUKlgqUCpYKlwqYCoYKiQqYCokKmQqLCpoKmwqLCpsKjApPCogKhwpPCocKSwqcCp0KngqcCp4KnwqgCqEKogqgCqIKowqkCqUKpgqkCqYKpwqoCqkKqgqoCqoKqwqsCq0KrgqsCq4KrwqwCrEKsgqwCrIKswq0CrUKtgq0CrYKtwq4CrkKsQq4CrEKsAq6CrsKtQq6CrUKtAq8Cr0KuQq8CrkKuAq+Cr8Kuwq+CrsKugoAAgECvQoAAr0KvAoCAgMCvwoCAr8KvgrACqUKsgrACrIKwQqxCsIKwQqxCsEKsgq5CsMKwgq5CsIKsQq9CsQKwwq9CsMKuQoBAgkCxAoBAsQKvQqtCqAKowqtCqMKrgq3CsUKngq3Cp4KtAqdCroKtAqdCrQKngq6Cp0KUQq6ClEKvgqOAQICvgqOAb4KUQrGCscKhwrGCocKhgrICskKmgrICpoKiwrKCsYKhgrKCoYKmApLCocKxwpLCscKTArLCkwKxwrLCscKzArGCs0KzArGCswKxwrKCs4KzQrKCs0KxgrOCsoKyQrOCskKzwrICtAKzwrICs8KyQrRCtIKzQrRCs0KzgrSCtMKzArSCswKzQrUCtUK1grUCtYK1wrLCswK0wrLCtMK2ArZCtoKzwrZCs8K0ApxCnAKcwpxCnMKcgqDCoIKfwqDCn8Kfgp1CpIKkAp1CpAKcgqaCpgKmQqaCpkKmwqhCqQKpwqhCqcKogq1CrAKswq1CrMKtgq7CrgKsAq7CrAKtQq/CrwKuAq/CrgKuwoDAgACvAoDArwKvwrJCsoKmArJCpgKmgrQCsgK2wrQCtsK3AraCtEKzgraCs4KzwrcCt0K2QrcCtkK0ArBCsIK3grBCt4K3wrCCsMK4ArCCuAK3grACsEK3wrACt8K4QrcCtsK4grcCuIK4wqKCtsKyAqKCsgKiwrECgkCKgLECioC5ArDCsQK5ArDCuQK4ArlCuYKhQrlCoUKhArdCqYCrALdCqwC2QrnCugKkwrnCpMKeQrfCt4K6QrfCukK6grrCuwKigrrCooKjQrjCuIK7QrjCu0K7grgCuQK7wrgCu8K8ArjCvEK3QrjCt0K3AreCuAK8AreCvAK6QrsCuIK2wrsCtsKigrhCt8K6grhCuoK8gp5CngK8wp5CvMK5wrpCvAK9ArpCvQK9QrwCu8K9grwCvYK9AruCvcK8QruCvEK4wryCuoK+AryCvgK+Qr6CvsK7Ar6CuwK6wr8Cv0K6Ar8CugK5wrnCvMK/grnCv4K/ArqCukK9QrqCvUK+Ar/CgAL7gr/Cu4K7Qr7Cu0K4gr7CuIK7AoBCwIL5goBC+YK5QoDC/8K7QoDC+0K+woECwULAgsECwILAQv2CjwCTwL2Ck8CBgv1CvQKBwv1CgcLCAv0CvYKBgv0CgYLBwsACwkL9woAC/cK7gr5CvgKCgv5CgoLCwsMCwML+woMC/sK+goNCw4L/QoNC/0K/Ar8Cv4KDwv8Cg8LDQv4CvUKCAv4CggLCgsAC/8KEAsACxALEQsSCxMLEQsSCxELEAsUCxAL/woUC/8KAwsVCxYLBQsVCwULBAsGC08CYQIGC2ECFwsICwcLGAsICxgLGQsHCwYLFwsHCxcLGAsRCxoLCQsRCwkLAAsLCwoLGwsLCxsLHAsdCxQLAwsdCwMLDAseCx8LDgseCw4LDQsNCw8LIAsNCyALHgshCyILbQIhC20CbAIKCwgLGQsKCxkLGwsjCyQLHwsjCx8LHgseCyALJQseCyULIwsmCyELbAImC2wCcwIbCxkLJwsbCycLKAsTCxILKQsTCykLKgsrCxILEAsrCxALFAtzAnoCLAtzAiwLJgstCy4LFgstCxYLFQsXC2ECfgIXC34CLwt6AoACMAt6AjALLAsZCxgLMQsZCzELJwsYCxcLLwsYCy8LMQsTCzILGgsTCxoLEQscCxsLKAscCygLMws0CysLFAs0CxQLHQsvC34ChgIvC4YCNQswC4AChwIwC4cCMgsnCzELNgsnCzYLNwsxCy8LNQsxCzULNgsqCzALMgsqCzILEwszCygLOAszCzgLOQs6CzsLKws6CysLNAs8Cz0LJAs8CyQLIwsjCyULPgsjCz4LPAuRAhoLMguRAjILhwIoCycLNwsoCzcLOAs/C0ALKgs/CyoLKQs7CykLEgs7CxILKwsaC5EClAIaC5QCCQtBC0ILLgtBCy4LLQtDCz8LKQtDCykLOwsJC5QCmAIJC5gC9wpEC0ULQgtEC0ILQQs1C4YCnAI1C5wCRgv3CpgCnQL3Cp0C8Qo3CzYLRws3C0cLSAs2CzULRgs2C0YLRwtACywLMAtACzALKgs5CzgLSQs5C0kLSgtLC0MLOwtLCzsLOgtMC00LPQtMCz0LPAs8Cz4LTgs8C04LTAs4CzcLSAs4C0gLSQs/C08LUAs/C1ALQAtRC1ALTwtRC08LUgtTC08LPwtTCz8LQwvSCr0CxwLSCscC0wpUC1ULRQtUC0ULRAtGC5wCsAJGC7ACVgtIC0cLVwtIC1cLWAtHC0YLVgtHC1YLVwtQCyYLLAtQCywLQAtKC0kLWQtKC1kLWgtbC1MLQwtbC0MLSwtcC10LTQtcC00LTAtMC04LXgtMC14LXAu6AtEK2gq6AtoKsQJJC0gLWAtJC1gLWQtWC7ACvAJWC7wCXwtYC1cLYAtYC2ALYQtXC1YLXwtXC18LYAtRCyELJgtRCyYLUAtaC1kLYgtaC2ILYwtkC2ULUwtkC1MLWwtmC2cLXQtmC10LXAtcC14LaAtcC2gLZgtZC1gLYQtZC2ELYgtpC1ELUgtpC1ILagtlC1ILTwtlC08LUwvUCl8EXgTUCl4E1QprC2wLVQtrC1ULVAttC24LZwttC2cLZgtmC2gLbwtmC28LbQtiC2ELcAtiC3ALcQtyC2oLUgtyC1ILZQtzC3QLbAtzC2wLawtfC7wC1gJfC9YCdQthC2ALdgthC3YLcAtgC18LdQtgC3ULdgtpCyILIQtpCyELUQtjC2ILcQtjC3ELdwt4C3ILZQt4C2ULZAt5C3oLcgt5C3ILeAt7C2kLagt7C2oLfAsiC30L3gIiC94CbQJ+C38Lbgt+C24LbQttC28LgAttC4ALfguBC4ILgAuBC4ALbwt6C3wLagt6C2oLcguDC4QLdAuDC3QLcwt1C9YC6AJ1C+gChQtwC3YLhgtwC4YLhwt2C3ULhQt2C4ULhgtpC3sLfQtpC30LIgt3C3ELiAt3C4gLiQuIC3ELcAuIC3ALhwuJC34LgAuJC4ALggt5C38Lfgt5C34LegvMCYoLiwvMCYsLzQmMC40L1gqMC9YK1QqOC48LkAuOC5ALkQtnCmYKkgtnCpILkwuVCn0KfAqVCnwKlgqSC2YKaAqSC2gKlAuVC5YLlwuVC5cLmAuZC5oLmwuZC5sLnAudC54LnwudC58LoAuhC6ILnguhC54LnQujC6QLogujC6ILoQulC6YLpAulC6QLowunC6gLpgunC6YLpQupC6oLqAupC6gLpwurC6wLrQurC60LrguvC7ALrAuvC6wLqwuxC7ILsAuxC7ALrwuzC7QLsguzC7ILsQu1C7YLtAu1C7QLswu3C7gLtgu3C7YLtQuaC7kLuguaC7oLmwu7C7wLvQu7C70Lvgu+C70Lvwu+C78LwAvAC78LwQvAC8ELwgvCC8ELwwvCC8MLxAvFC8YLxwvFC8cLyAvJC8oLyAvJC8gLywvEC8MLzAvEC8wLywvLC8wLzQvLC80LyQvOC8ULyAvOC8gLygvLC8gLxwvLC8cLxAvGC88L0AvGC9AL0QvMCzYDNQPMCzUDzQvSC84LygvSC8oL0wu1C9QL1Qu1C9ULtwuzC9YL1AuzC9QLtQuxC9cL1guxC9YLswu/Cz4DPQO/Cz0DwQvYC5kLnAvYC5wL2QveCdoLxwneCccJxgmgC60LrAugC6wLnQudC6wLsAudC7ALoQuhC7ALsguhC7ILowujC7ILtAujC7QLpQulC7QLtgulC7YLpwunC7YLuAunC7gLqQueC6IL2wueC9sL3AuoC6oL3QuoC90L3gumC6gL3gumC94L3wukC6YL3wukC98L4AuiC6QL4AuiC+AL2wvcC9sL4QvcC+EL4gveC90L4wveC+ML5AvbC+AL5QvbC+UL4QvgC98L5gvgC+YL5QvfC94L5AvfC+QL5gviC+EL5wviC+cL6AvkC+ML6QvkC+kL6gvhC+UL6wvhC+sL5wvlC+YL7AvlC+wL6wvmC+QL6gvmC+oL7AvoC+cL7QvoC+0L7gvqC+kL7wvqC+8L8AvnC+sL8QvnC/EL7QvrC+wL8gvrC/IL8QvsC+oL8AvsC/AL8gvuC+0L8wvuC/ML9AvwC+8L9QvwC/UL9gvtC/EL9wvtC/cL8wvxC/IL+AvxC/gL9wvyC/AL9gvyC/YL+Av0C/ML+Qv0C/kL+gv2C/UL+wv2C/sL/AvzC/cL/QvzC/0L+Qv3C/gL/gv3C/4L/Qv4C/YL/Av4C/wL/gv/CwAMaAP/C2gDZwMBDAIMbAMBDGwDawMADAMMbgMADG4DaAMDDAQMcAMDDHADbgMEDAEMawMEDGsDcAMFDAYMBwwFDAcMCAwGDAkMCgwGDAoMBwwLDAwMDQwLDA0MDgwPDBAMEQwPDBEMEgwMDAUMCAwMDAgMDQwQDBMMFAwQDBQMEQwVDBYMFwwVDBcMGAwYDBcMGQwYDBkMGgwbDBwMHQwbDB0MHgwfDCAMFgwfDBYMFQwhDCIMIwwhDCMMJAwaDBkM4gkaDOIJ4QklDOQJ5wklDOcJJgweDCUMJgweDCYMGwwjDCIMJwwjDCcMKAwpDJsLugspDLoLKgyeC9wLKwyeCysMnwviCywMKwziCysM3AvoCy0MLAzoCywM4gvuCy4MLQzuCy0M6Av0Cy8MLgz0Cy4M7gv6CzAMLwz6Cy8M9AsxDDIMMwwxDDMMNAw1DDYMewk1DHsJfglzCTcMOAxzCTgMdAk5DDYMOgw5DDoMOww5DLcJpAk5DKQJpQk8DD0MOAw8DDgMNwwzDD0MPAwzDDwMNAyBCakJnQmBCZ0Jggl3CaAJowl3CaMJeAlPCVoJWQlPCVkJUAl7CaUJoQl7CaEJfAmFCZUJlAmFCZQJhglRCV4JXQlRCV0JUwmJCZoJlwmJCZcJiwl/CacJqQl/CakJgQlQCVkJXglQCV4JUQl8CaEJoAl8CaAJdwmGCZQJjgmGCY4JjQmLCZcJlQmLCZUJhQmCCZ0JmwmCCZsJgwlaCU8JjQlaCY0Jjgl4CaMJpwl4CacJfwmDCZsJmgmDCZoJiQlTCV0JYAlTCWAJVQm5Cz4MPwy5Cz8MugsqDLoLPwwqDD8MQAzBCz0DrgPBC64Dwws2A8wLwws2A8MLrgOYC0EMQgyYC0IMlQtDDEQMRQxDDEUMRgxHDEUMRAxHDEQMSAxJDEoMRgxJDEYMRQxJDEUMRwxJDEcMSwxMDE0MTgxMDE4MTwzHC8YL0QvHC9ELUAzEC8cLUAzEC1AMwgtRDM4L0gtRDNILUgxTDMULzgtTDM4LUQzFC1MMzwvFC88LxgtNDFQMVQxNDFUMTgxWDEcMSAxWDEgMVwxWDE0MTAxWDEwMWAxZDNkLnAtZDJwLWgxbDFwMXQxbDF0MXgzXC18MYAzXC2AM1gvWC2AMYQzWC2EM1AvUC2EMYgzUC2IM1QtjDF0MrgtjDK4LZAxlDKALnwtlDJ8LZgxnDF4MXQxnDF0MYwxlDD4MuQtlDLkLaAxkDK4LrQtkDK0LaAxpDGYMnwtpDJ8LKwxqDA8MEgxqDBIMawxsDGoMawxsDGsMbQxuDG8MFgxuDBYMIAwJDN8D3gMJDN4DCgwTDAsMDgwTDA4MFAw+DHAMcQw+DHEMPwxyDHMMdAxyDHQMdQx2DGkMKwx2DCsMLAx3DHgM6QN3DOkD6AN5DHoMewx5DHsMfAx9DHkMfAx9DHwMfgx/DC8MMAx/DDAMgAyBDC4MLwyBDC8MfwyCDC0MLgyCDC4MgQyDDCwMLQyDDC0MggyEDIUMMAyEDDAM+gsjDCgMhgwjDIYMhwyIDP0D/AOIDPwDiQwkDCMMhwwkDIcMigyLDIwMjQyLDI0MjgyPDCQMigyPDIoMkAwoDIsMjgwoDI4MhgyRDJIMkwyRDJMMlAyVDJYMcwyVDHMMcgyXDJUMcgyXDHIMmAyZDBAEDwSZDA8EmgySDJcMmAySDJgMkwyWDJsMnAyWDJwMcwx0DJ0MBQx0DAUMDAyeDJ8MEAyeDBAMDwx1DHQMDAx1DAwMCwygDHUMCwygDAsMEwyhDBgE3wOhDN8DCQyfDKAMEwyfDBMMEAyiDKMMGwSiDBsEGgSkDOcJ5gmkDOYJpQzaC6YMpwzaC6cMqAypDN4J3QmpDN0JqgypDKYM2gupDNoL3gmrDOYJ5QmrDOUJrAwoDCcMrQwoDK0MiwyLDK0MfgyLDH4MjAyuDCoEKQSuDCkErwynDLAMsQynDLEMqAyKC64MrwyKC68MiwuyDLMMpgyyDKYMqQyyDKkMqgyyDKoMtAx+DHwMtQx+DLUMjAy2DBwMGwy2DBsMtwy3DBsMJgy3DCYMuAyzDLkMpwyzDKcMpgyXC5YLvAuXC7wLuwt8DHsMiAx8DIgMtQxNDFYMVwxNDFcMVAxHDFYMWAxHDFgMSwyZC2MMZAyZC2QMmgs+DGUMZgw+DGYMugzYC2cMYwzYC2MMmQugC2UMaAygC2gMrQuaC2QMaAyaC2gMuQu7DLoMZgy7DGYMaQy8DLsMaQy8DGkMdgy9DHYMLAy9DCwMgwy+DI8MkAy+DJAMvwzADJEMlAzADJQMwQzCDJ4MDwzCDA8Magy3DLgMwwy3DMMMxAy3DMQMxQy3DMUMtgx7DEEE/QN7DP0DiAy4DKQMxgy4DMYMwwzHDEYERQTHDEUEyAzJDMoMBAzJDAQMAwwbBKMMywwbBMsMSQTMDM0MzgzMDM4MzwzQDNEM0gzQDNIMpQzBCcQJvQnBCb0JvAnIDEUEUwTIDFME0wy1DIgMiQy1DIkM1AylDNIMxgylDMYMpAzVDMkMAwzVDAMMAAzWDKEMCQzWDAkMBgy4DCYM5wm4DOcJpAzXDKIMGgTXDBoEWATYDNkMAgzYDAIMAQyEDNUMAAyEDAAM/wvaDJkMmgzaDJoM2wxnA+kDeAxnA3gM/wvKDNgMAQzKDAEMBAzQDKsMowzQDKMMogy5DMYM0gy5DNIM3AytCbwJvQmtCb0JrglNCtcK1gpNCtYKaAqNC5QLaAqNC2gK1grdDIwLYATdDGAEpwZDDEEMmAtDDJgLRAxEDJgLlwtEDJcLSAy7C1cMSAy7C0gMlwtXDLsLvgtXDL4LVAzAC1UMVAzAC1QMvgu9C2EEPgO9Cz4Dvwu8C2IEYQS8C2EEvQtiBLwLlgtiBJYLYwRjBJYLlQtjBJULZARCDGUEZARCDGQElQveDN8M4AzeDOAM4QziDOMMRgziDEYMSgzjDOQMQwzjDEMMRgzkDOUMQQzkDEEMQwzlDOYMQgzlDEIMQQwwCjIK+wkwCvsJ+gnnDOgMXAznDFwMWwyuC10MXAyuC1wMqwurC1wM6AyrC+gMrwtODNEL0AtODNALTwxVDFAM0QtVDNELTgzCC1AMVQzCC1UMwAvnDF8M1wvnDNcL6AyvC+gM1wuvC9cLsQu/DOkM6gy/DOoMvgzrDMAMwQzrDMEM7AyUDJMMnwyUDJ8MngzTDO0M7gzTDO4MyAztDLEMsAztDLAM7gz/C3gMhQz/C4UMhAyjDKsMrAyjDKwMywz9C/4Lygz9C8oMyQyiDNcM0QyiDNEM0AyMDLUM1AyMDNQMjQz5C/0LyQz5C8kM1QydDNYMBgydDAYMBQz8C/sL2Qz8C9kM2Az6C/kL1Qz6C9UMhAybDNoM2wybDNsMnAz+C/wL2Az+C9gMygylDOYJqwylDKsM0AzHDO8M0QzHDNEM1wzvDNwM0gzvDNIM0QzwDPEM8gzwDPIM8wz0DPUM9gz0DPYM9wz4DPQM9wz4DPcM+Qz6DPgM+Qz6DPkM+wz8DPoM+wz8DPsM/Qz+DPEM3Aj+DNwIEAn/DAANKgn/DCoJLgkBDQINAw0BDQMNBA0ADQUNJAkADSQJKgkGDQcNCA0GDQgNCQ0FDQINJQkFDSUJJAkKDQsNDA0KDQwNDQ0BDQ4NGgkBDRoJHgkPDQoNDQ0PDQ0NEA0ODRENFgkODRYJGgkRDf4MEAkRDRAJFgkSDRMNFA0SDRQNFQ0WDRcNGA0WDRgNGQ0aDRsNHA0aDRwNHQ3wDPwM/QzwDP0M3QgeDRoNHQ0eDR0NHw31DB4NHw31DB8N9gwgDSENIg0gDSINIw0kDSUNJg0kDSYNJw0oDSkNKg0oDSoNKw0sDS0NLg0sDS4N8wwvDTANMQ0vDTENMg0hDTMNNA0hDTQNIg0pDTUNNg0pDTYNKg0tDTcNOA0tDTgNLg0EDQMNOQ0EDTkNOg06DS8NMg06DTINBA07DTwNPQ07DT0NPg01DT8NQA01DUANNg03DUENQg03DUINOA1DDTkNAw1DDQMNRA1FDUYNRw1FDUcNSA1BDUkNSg1BDUoNQg1LDUMNRA1LDUQNTA1NDU4N8gxNDfIMTw1JDSgNKw1JDSsNSg3zDPIMTg3zDE4NLA1QDUsNTA1QDUwNUQ0wDU0NTw0wDU8NMQ1SDVMNTQ1SDU0NMA1UDVUNIQ1UDSENIA1WDVcNJQ1WDSUNJA1YDVkNKQ1YDSkNKA1aDVsNLQ1aDS0NLA1cDVINMA1cDTANLw1VDV0NMw1VDTMNIQ1ZDV4NNQ1ZDTUNKQ1bDV8NNw1bDTcNLQ06DTkNYA06DWANYQ1hDVwNLw1hDS8NOg1iDWMNPA1iDTwNOw1eDWQNPw1eDT8NNQ1fDWUNQQ1fDUENNw1mDWANOQ1mDTkNQw1nDWgNRg1nDUYNRQ1lDWkNSQ1lDUkNQQ1qDWYNQw1qDUMNSw1TDWsNTg1TDU4NTQ1pDVgNKA1pDSgNSQ0sDU4Naw0sDWsNWg1sDWoNSw1sDUsNUA1tDW4NZg1tDWYNag1vDXANaw1vDWsNUw1xDXINWA1xDVgNaQ1aDWsNcA1aDXANcw10DW0Nag10DWoNbA11DW8NUw11DVMNUg12DXcNVQ12DVUNVA14DXkNVw14DVcNVg1yDXoNWQ1yDVkNWA1zDXsNWw1zDVsNWg18DXUNUg18DVINXA13DX0NXQ13DV0NVQ16DX4NXg16DV4NWQ17DX8NXw17DV8NWw1hDWANgA1hDYANgQ2BDXwNXA2BDVwNYQ2CDYMNYw2CDWMNYg1+DYQNZA1+DWQNXg1/DYUNZQ1/DWUNXw1uDYANYA1uDWANZg2GDYcNaA2GDWgNZw2FDXENaQ2FDWkNZQ2IDYkNew2IDXsNcw2KDYsNdQ2KDXUNfA2MDY0NfQ2MDX0Ndw2ODY8Nfg2ODX4Neg2JDZANfw2JDX8New2BDYANkQ2BDZENkg2SDYoNfA2SDXwNgQ2TDZQNgw2TDYMNgg2PDZUNhA2PDYQNfg2QDZYNhQ2QDYUNfw2XDZENgA2XDYANbg2YDZkNhw2YDYcNhg2WDZoNcQ2WDXENhQ2bDZcNbg2bDW4NbQ2cDZ0NcA2cDXANbw2aDZ4Ncg2aDXINcQ1zDXANnQ1zDZ0NiA2fDZsNbQ2fDW0NdA2LDZwNbw2LDW8NdQ2gDYwNdw2gDXcNdg2hDaINeQ2hDXkNeA2eDY4Neg2eDXoNcg2IDZ0Now2IDaMNpA2lDaYNmw2lDZsNnw2nDagNnA2nDZwNiw2pDaoNjA2pDYwNoA2rDawNog2rDaINoQ2tDa4Njg2tDY4Nng2kDa8NiQ2kDYkNiA2wDacNiw2wDYsNig2qDbENjQ2qDY0NjA2uDbINjw2uDY8Njg2vDbMNkA2vDZANiQ2SDZENtA2SDbQNtQ21DbANig21DYoNkg22DbcNlA22DZQNkw2yDbgNlQ2yDZUNjw2zDbkNlg2zDZYNkA26DbQNkQ26DZENlw27DbwNmQ27DZkNmA25Db0Nmg25DZoNlg2mDboNlw2mDZcNmw2oDaMNnQ2oDZ0NnA29Da0Nng29DZ4Nmg2+Db8NvQ2+Db0NuQ29Db8NwA29DcANrQ2tDcANwQ2tDcENrg2yDcINww2yDcMNuA3EDcUNpg3EDaYNpQ27DcYNxw27DccNvA2rDcgNyQ2rDckNrA2pDcoNyw2pDcsNqg3MDc0Nrw3MDa8NpA2qDcsNzg2qDc4NsQ2oDacNzw2oDc8N0A3BDcINsg3BDbINrg2mDcUN0Q2mDdENug21DbQN0g21DdIN0w26DdEN0g26DdINtA3UDdUNtw3UDbcNtg21DdMN1g21DdYNsA2wDdYNzw2wDc8Npw2oDdAN1w2oDdcNow3MDaQNow3MDaMN1w2vDc0N2A2vDdgNsw2zDdgNvg2zDb4NuQ28DccNyA28DcgNqw2hDZkNvA2hDbwNqw14DYcNmQ14DZkNoQ2HDXgNVg2HDVYNaA2+DdgN2Q2+DdkN2g3TDdIN2w3TDdsN3A3WDdMN3A3WDdwN3Q3UDc4N3g3UDd4N3w3LDcoN4A3LDeAN4Q3QDc8N4g3QDeIN4w3DDcIN5A3DDeQN5Q3NDcwN5g3NDeYN5w3PDdYN3Q3PDd0N4g3GDcMN5Q3GDeUN6A2/Db4N2g2/DdoN6Q3YDc0N5w3YDecN2Q3XDdAN4w3XDeMN6g3RDcUN6w3RDesN7A3JDcgN7Q3JDe0N7g3ADb8N6Q3ADekN7w3FDcQN8A3FDfAN6w3SDdEN7A3SDewN2w3ODcsN4Q3ODeEN3g3BDcAN7w3BDe8N8Q3MDdcN6g3MDeoN5g3IDccN8g3IDfIN7Q3CDcEN8Q3CDfEN5A3oDeUN8w3oDfMN9A3pDdoN9Q3pDfUN9g3jDeIN9w3jDfcN+A3rDfAN+Q3rDfkN+g3sDesN+g3sDfoN+w3uDe0N/A3uDfwN/Q3vDekN9g3vDfYN/g3mDeoN/w3mDf8NAA7bDewN+w3bDfsNAQ7eDeENAg7eDQIOAw7xDe8N/g3xDf4NBA7cDdsNAQ7cDQEOBQ7dDdwNBQ7dDQUOBg7tDfINBw7tDQcO/A3kDfENBA7kDQQOCA7ZDecNCQ7ZDQkOCg7iDd0NBg7iDQYO9w3fDd4NAw7fDQMOCw7hDeANDA7hDQwOAg7lDeQNCA7lDQgO8w3nDeYNAA7nDQAOCQ7aDdkNCg7aDQoO9Q3qDeMN+A3qDfgN/w37DfoNDQ77DQ0ODg79DfwNDw79DQ8OEA7+DfYNEQ7+DREOEg4ADv8NEw4ADhMOFA4BDvsNDg4BDg4OFQ4DDgIOFg4DDhYOFw4EDv4NEg4EDhIOGA4FDgEOFQ4FDhUOGQ4GDgUOGQ4GDhkOGg78DQcOGw78DRsODw4IDgQOGA4IDhgOHA4KDgkOHQ4KDh0OHg73DQYOGg73DRoOHw4LDgMOFw4LDhcOIA4CDgwOIQ4CDiEOFg7zDQgOHA7zDRwOIg4JDgAOFA4JDhQOHQ71DQoOHg71DR4OIw7/DfgNJA7/DSQOEw70DfMNIg70DSIOJQ72DfUNIw72DSMOEQ74DfcNHw74DR8OJA76DfkNJg76DSYODQ4nDigOKQ4nDikOKg4rDiwOLQ4rDi0OLg4vDjAOMQ4vDjEOMg4zDjQONQ4zDjUONg43DjgOOQ43DjkOOg42DjsOPA42DjwOMw46Dj0OPg46Dj4ONw4oDj8OQA4oDkAOKQ5BDkIOQw5BDkMORA40DkUORg40DkYONQ5HDkgOSQ5HDkkOSg5LDkwOTQ5LDk0OTg4yDkEORA4yDkQOLw49Dk8OUA49DlAOPg5MDlEOUg5MDlIOTQ5TDkYORQ5TDkUOVA5VDksOTg5VDk4OVg4uDicOKg4uDioOKw5KDkMOQg5KDkIORw5UDlcOWA5UDlgOUw5WDlAOTw5WDk8OVQ5RDlkOWg5RDloOUg5bDlwOXQ5bDl0OXg4sDlgOVw4sDlcOLQ4wDlsOXg4wDl4OMQ4/DjkOOA4/DjgOQA5ZDl0OXA5ZDlwOWg5KDkkOHQ5KDh0OFA4iDhwOWA4iDlgOLA4+DlAOFw4+DhcOFg4fDhoOMA4fDjAOLw5JDjsOHg5JDh4OHQ4gDhcOUA4gDlAOVg5TDlgOHA5TDhwOGA43Dj4OFg43DhYOIQ4aDhkOWw4aDlsOMA4ZDhUOXA4ZDlwOWw4rDioOGw4rDhsOJQ4YDhIORg4YDkYOUw4qDikODw4qDg8OGw5aDlwOFQ5aDhUODg4UDhMOQw4UDkMOSg4hDl8OOA4hDjgONw41DkYOEg41DhIOEQ4pDkAOEA4pDhAODw5SDloODg5SDg4ODQ5gDjMMMgxgDjIMYQ5iDkAMPwxiDj8McQxwDD4MugxwDLoMYw5kDj0MMwxkDjMMYA49DGQOOww9DDsMOAw4DDsMOgw4DDoMdAllDnUJdAllDnQJOgwwCWYOZw4wCWcO/whoDgAJ/whoDv8IZw5pDgIJAAlpDgAJaA4SDRcNRw0SDUcNJw0nDUcNRg0nDUYNJA0kDUYNaA0kDWgNVg1qDmsO1QtqDtULYgxsDm0OuAtsDrgLtwtuDm8O7wtuDu8L6QtwDnEOAgxwDgIM2QxyDm4O6QtyDukL4wtxDvsFbANxDmwDAgzZDPsLcw7ZDHMOcA50DnIO4wt0DuML3Qt1DnYOqgt1DqoLqQt3DnMO+wt3DvsL9Qt2DnQO3Qt2Dt0LqgtvDncO9QtvDvUL7wt4DnkOdA54DnQOdg56DnsOcw56DnMOdw58DngOdg58DnYOdQ59DnoOdw59DncObw5+Dn0Obw5+Dm8Obg5/Dn4Obg5/Dm4Ocg6ADoEOcQ6ADnEOcA55Dn8Ocg55DnIOdA5wDnMOew5wDnsOgA6BDgsG+wWBDvsFcQ6CDoMOfQ6CDn0Ofg6DDoQOeg6DDnoOfQ6EDoUOew6EDnsOeg6GDocOeA6GDngOfA6ADnsOhQ6ADoUOiA6HDokOeQ6HDnkOeA6IDooOgQ6IDoEOgA6JDosOfw6JDn8OeQ6LDoIOfg6LDn4Ofw63C9ULaw63C2sObA6MDo0ObQ6MDm0ObA51Dm0OjQ51Do0OfA58Do0Ojg58Do4Ohg51DqkLuAt1DrgLbQ6PDpAOiQ6PDokOhw6QDpEOiw6QDosOiQ6RDpIOgg6RDoIOiw6SDpMOgw6SDoMOgg6TDpQOhA6TDoQOgw6VDo8Ohw6VDocOhg6WDpUOhg6WDoYOjg6XDmoOYgyXDmIMmA6YDmIMYQyYDmEMmQ6ZDmEMYAyZDmAMmg6aDmAMXwyaDl8Mmw6bDl8M5wybDucMnA6cDucMWwycDlsMnQ6dDlsMXgydDl4Mng6fDlgMTAyfDkwMng6fDmcM2AufDtgLoA6hDkkMSwyhDksMoA6hDtkLWQyhDlkMog6jDuIMSgyjDkoMog4ZAWIBKgoZASoK6AmkDvgJ6AmkDugJKgqlDmcKkwulDpMLpg6nDlAKZwqnDmcKpQ6oDogKTwqoDk8KqQ6qDokKiAqqDogKqA6rDpkKiQqrDokKqg6rDn8KggqrDoIKrA6tDowKmwqtDpsKrA6uDo0KjAquDowKrQ6vDusKjQqvDo0Krg6vDuYKAguvDgILsA6xDgwL+gqxDvoKsA6yDh0LDAuyDgwLsQ6yDhYLLguyDi4Lsw6zDi4LQguzDkILtA61DksLOgu1DjoLtA62DlsLSwu2DksLtQ62DlULbAu2DmwLtw63DmwLdAu3DnQLuA64DnQLhAu4DoQLuQ66Dn8LeQu6DnkLuQ66DoMLcwu6DnMLuw67DnMLawu7DmsLvA69Dl0LZwu9DmcLvA69DlQLRAu9DkQLvg6/Dj0LTQu/Dk0Lvg7ADiQLPQvADj0Lvw7ADi0LFQvADhULwQ7BDhULBAvBDgQLwg7DDv0KDgvDDg4Lwg7EDugK/QrEDv0Kww7EDuUKhArEDoQKxQ7GDpEKkwrGDpMKxQ7HDpIKkQrHDpEKxg7IDpAKkgrIDpIKxw7IDn4KegrIDnoKyQ7KDo4KjwrKDo8KyQ7KDn0KlQrKDpUKyw7MDpQKjwvMDo8LzQ7NDo8LjgvNDo4Lzg4sCvgJpA4sCqQOzw4sCs8O0A4sCtAOLQpSDJgOmQ5SDJkOUQxRDJkOmg5RDJoOUwxTDJoOmw5TDJsOzwvPC5sOnA7PC5wO0AvQC5wOnQ7QC50OTwxPDJ0Ong5PDJ4OTAxnDJ8Ong5nDJ4OXgxYDJ8OoA5YDKAOSwzZC6EOoA7ZC6AO2AtJDKEOog5JDKIOSgzRDv4JKwrRDisK0g7TDi4KLQrTDi0K0A7TDtQOLwrTDi8KLgqQC6UOpg6QC6YOkQuXCqcOpQ6XCqUOkAt8CqgOqQ58CqkOlgp7CqoOqA57CqgOfAp/CqsOqg5/CqoOewqZCqsOrA6ZCqwOmwqBCq0OrA6BCqwOggqFCq4OrQ6FCq0OgQrmCq8Org7mCq4OhQrrCq8OsA7rCrAO+goFC7EOsA4FC7AOAgsWC7IOsQ4WC7EOBQsdC7IOsw4dC7MONAs0C7MOtA40C7QOOgtFC7UOtA5FC7QOQgtVC7YOtQ5VC7UORQtbC7YOtw5bC7cOZAtkC7cOuA5kC7gOeAt4C7gOuQ54C7kOeQuDC7oOuQ6DC7kOhAt/C7oOuw5/C7sObgtuC7sOvA5uC7wOZwtUC70OvA5UC7wOawtdC70Ovg5dC74OTQtBC78Ovg5BC74ORAstC8AOvw4tC78OQQskC8AOwQ4kC8EOHwsfC8EOwg4fC8IODgsBC8MOwg4BC8IOBAvlCsQOww7lCsMOAQvoCsQOxQ7oCsUOkwqACsYOxQ6ACsUOhAqDCscOxg6DCsYOgAp+CsgOxw5+CscOgwqQCsgOyQ6QCskOjwp9CsoOyQ59CskOegqOCsoOyw6OCssOagpJCswOzQ5JCs0OSgpKCs0Ozg5KCs4O1Q7WDjEKLwrWDi8K1A7XDtgO2Q7XDtkO2g7aDtkO2w7aDtsO3A7cDtsO3Q7cDt0O3g7fDuAO4Q7fDuEO4g7iDuEO4w7iDuMO5A7kDuMO5Q7kDuUO5g7mDuUO5w7mDucO6A7oDucO6Q7oDukO6g7hCOAI2wjhCNsI2gj9DOII2gj9DNoI3Qj7DOcI4gj7DOII/Qz5DOoI5wj5DOcI+wz3DO0I6gj3DOoI+Qz2DPAI7Qj2DO0I9wwfDfMI8AgfDfAI9gwdDfYI8wgdDfMIHw0cDfkI9ggcDfYIHQ0ZDfwI+QgZDfkIHA0UDQEJAgkUDQIJFQ0NDQMJBgkNDQYJEA0MDQkJAwkMDQMJDQ0JDQwJCQkJDQkJDA0SCQ8J2wgSCdsI4AgUCRUJDwkUCQ8JEgkYCRkJFQkYCRUJFAkcCR0JGQkcCRkJGAkgCSMJJgkgCSYJIQkoCSkJIwkoCSMJIAksCS0JKQksCSkJKAkhCSYJHQkhCR0JHAkYDRUNAgkYDQIJaQ6MCYgJQgmMCUIJQQmACUUJPQmACT0JPAlwCTQJMwlwCTMJMgl2CXUJMAl2CTAJLwlGCYQJPwlGCT8JPglSCVQJSQlSCUkJSAlUCVYJSglUCUoJSQnpCD0JPgnpCD4J5gh6CXkJOwl6CTsJOgkXCUQJSwkXCUsJGwl9CXoJOgl9CToJOQl1CWUOZg51CWYOMAk1DH4JOAk1DDgJNwlNCVIJSAlNCUgJRwmECYoJQAmECUAJPwmKCYwJQQmKCUEJQAkbCUsJRwkbCUcJIgmHCU4JRAmHCUQJQwl5CYAJPAl5CTwJOwkHCTMJNgkHCTYJCAmICYcJQwmICUMJQglyCXAJMglyCTIJMQl+CX0JOQl+CTkJOAloDmcO+whoDvsI+gjrDjIKMQrrDjEK1g77CTIK6w77CesO7A7tDu4O7w7tDu8O8A7xDvIO8w7xDvMO9A71DvYO9w71DvcO+A75DvEO9A75DvQO+g71DvYJ9wn1DvcJ9g4ECtYO1A4ECtQOAQqIBvUO+A6IBvgOiQaIBioB9gmIBvYJ9Q7uDvkO+g7uDvoO7w4ECgMKMwoECjMK+w78Dv0O/g78Dv4O/w7pDgAPjwbpDo8GdwbnDgEPAA/nDgAP6Q7lDgIPAQ/lDgEP5w4CD+UO4w4CD+MOAw8RCqsKqgoRCqoKFQoEDxYKFQoEDxUKqgoFD/sOMwoFDzMKBg8NChAKOQoNCjkKEQoJCgwKEAoJChAKDQr/CQgKDAr/CQwKCQoICv8J/gkICv4JBQr+CdEOBw/+CQcPBQr4CSwK7Qn4Ce0J9QlHCkoK1Q5HCtUOCA8FCgcPKQoFCikKBgplAUEBBgplAQYKKQppDmgO+ghpDvoI/AgJDwoPDQkJDw0JDAkKDwsPDgkKDw4JDQkMDzEJDgkMDw4JCw9mDjcJ+whmDvsIZw4ND3EJcgkND3IJDg9gDrYJtwlgDrcJZA5hDtQJtglhDrYJYA4wCvoJ7wkwCu8J7gn6CfkJ8gn6CfIJ7wkDD+MO4Q4DD+EODw/8CfsJ7A78CewOEA/qCS0KLgrqCS4K7gliDnEMIAxiDiAMHwxlDjoMNgxlDjYMNQylCXsJNgylCTYMOQw7DGQOtwk7DLcJOQwRD/wO7g4RD+4O7Q5wDG4MIAxwDCAMcQxvCf4O/Q5vCf0ObQkLDQYNCQ0LDQkNDA0bDRYNGQ0bDRkNHA0zDTsNPg0zDT4NNA0/DUUNSA0/DUgNQA1dDWINOw1dDTsNMw1kDWcNRQ1kDUUNPw19DYINYg19DWINXQ2EDYYNZw2EDWcNZA2NDZMNgg2NDYINfQ2VDZgNhg2VDYYNhA2xDbYNkw2xDZMNjQ24DbsNmA24DZgNlQ24DcMNxg24DcYNuw3ODdQNtg3ODbYNsQ3VDdQN3w3VDd8NEg/HDcYN6A3HDegN8g3yDegN9A3yDfQNBw4SD98NCw4SDwsOEw8TDwsOIA4TDyAOFA8HDvQNJQ4HDiUOGw5NDlIODQ5NDg0OJg4vDkQOJA4vDiQOHw42DjUOEQ42DhEOIw4lDiIOLA4lDiwOKw5ADjgOXw5ADl8OEA5ODk0OJg5ODiYOFA9WDk4OFA9WDhQPIA4PD+EO4A4PD+AOFQ8YDWkO/AgYDfwIGQ0IDQkPDAkIDQwJCQ1lDjUMNwllDjcJZg4OD3IJMQkODzEJDA8WDxcP0QYWD9EG0AYYD/0O/A4YD/wOEQ8ZDygKAgoZDwIKAQr1Ce0J7An1CewJ8wkoChkP0g4oCtIOKwpsCqsKEQpsChEKOQoaD9gO1w4aD9cOGw8FD+wO6w4FD+sO+w45CjgKRgo5CkYKbAqMC90MHA+MCxwPjQvsDgUPHQ/sDh0PEA8eD5QLjQseD40LHA+UCx4PHw+UCx8PkgsgD5MLkgsgD5ILHw8HD6QOKgoHDyoKKQrRDs8OpA7RDqQOBw/PDtEO0g7PDtIO0A4ZD9MO0A4ZD9AO0g7TDhkPAQrTDgEK1A4hD/kJ/AkhD/wJIg/7DusO1g77DtYOBAojD6YOkwsjD5MLIA+mDiMPJA+mDiQPkQslD44LkQslD5ELJA8mD84OjgsmD44LJQ/ODiYPJw/ODicP1Q7VDicPKA/VDigPCA8QDx0PNQoQDzUKNAopDyoPKw8pDysPLA8QDzQKIg8QDyIP/AngDF8JZQngDGUJ8g7dDi0PFQ/dDhUP4A4tD90O2w4tD9sOLg/hDOAM8g7hDPIO8Q4uD9sO2Q4uD9kOLw8vD9kO2A4vD9gOMA//DuEM8Q7/DvEO+Q4xDzIPMw8xDzMPNA/YDhoPNQ/YDjUPMA82DzUPGg82DxoPNw83DzgPOQ83DzkPNg84DzoPOw84DzsPOQ8xDzsPOg8xDzoPPA89DzIPMQ89DzEPPA+jDqIOWQyjDlkMPg8/D0AP6AY/D+gG5waVAIkG+A6VAPgOaglqCfgO9w5qCfcOaAlBD0IPQw9BD0MPRA9FD/MOaAlFD2gJ9w5GDxYPQA9GD0APRw9ED0MPSA9ED0gPSQ9KD0sPTA9KD0wPTQ9OD0YPRw9OD0cPTw9LD04PTw9LD08PTA9QD1EPUg9QD1IPSQ9CDOYMIAdCDCAHZQRQD0oPTQ9QD00PUQ9HD0APPw9HDz8PUw9PD0cPUw9PD1MPVA9VDz0PPA9VDzwPVg87DzEPNA87DzQPVw9WDzwPOg9WDzoPWA9YDzoPOA9YDzgPWQ9aD/QO8w5aD/MORQ/0DloPWw/0DlsP+g5ZDzgPNw9ZDzcPXA9cDzcPGg9cDxoPGw9dD14PXw9dD18PYA9gD18PYQ9gD2EPYg/PCWMP2AnPCdgJ0AnOCWQPYw/OCWMPzwnUCWUPZA/UCWQPzgllD9QJYQ5lD2EOZg9mD2EOMgxmDzIMZw9nDzIMMQxnDzEMaA9pD2oPXg9pD14PXQ+vDCkEAgevDAIHaw+LC68Maw+LC2sPbA/LCc0JbQ/LCW0Pbg/JCcgJbw/JCW8P3wnICcsJbg/ICW4Pbw/NCYsLbA/NCWwPbQ9hD3APcQ9hD3EPYg9wD9wJcg9wD3IPcQ/cCdsJ4AncCeAJcg9qD2kPVw9qD1cPcw9zD1cPNA9zDzQPdA90DzQPMw90DzMPdQ9uCW0J/Q5uCf0OGA8yD3YPdw8yD3cPMw94D0EPRA94D0QPeQ96DxcPFg96DxYPRg95D0QPSQ95D0kPUg97D3wPSw97D0sPSg99D3oPRg99D0YPTg98D30PTg98D04PSw9+D1APSQ9+D0kPSA9+D3sPSg9+D0oPUA9MD08PVA9MD1QPfw+AD+8O+g6AD/oOWw+BD/AO7w6BD+8OgA+CD/AOgQ+CD4EPNwqCDzcKNgqCDzYKgw9BD4QPhQ9BD4UPQg9ND0wPfw9ND38Phg9RD00Phg9RD4YPhw9RD4cPiA9RD4gPUg9SD4gPiQ9SD4kPeQ+KD4kPiA+KD4gPPg93D4sPdQ93D3UPMw/aC6gMygnaC8oJxwmoDLEMzAmoDMwJygnjCd0J2gnjCdoJ2QnJCdsJ2gnJCdoJxglwD+EJ2QlwD9kJ3AmxDO0MiguxDIoLzAleDxUMGAxeDxgMXw9fDxgMGgxfDxoMYQ9qDx8MFQxqDxUMXg9hDxoM4QlhD+EJcA+LDykMKgyLDyoMdQ91DyoMQAx1D0AMdA/TDFMEKgTTDCoErgztDNMMrgztDK4MigtzD3QPQAxzD0AMYg5zD2IOHwxzDx8Mag8pDFoMnAspDJwLmwuGD38P4wyGD+MM4gxvCXEJ3gxvCd4M/g5xCQ0P3wxxCd8M3gzuDvwO/w7uDv8O+Q5oCfMO8g5oCfIOZQk9D4wPdg89D3YPMg8rD4UPhA8rD4QPLA83CoEPIg83CiIPNAonDyYPQg8nD0IPhQ9CDyYPJQ9CDyUPQw+ADyEPIg+ADyIPgQ8hD4APWw8hD1sPjQ9DDyUPJA9DDyQPSA9IDyQPIw9IDyMPfg/yCfkJIQ/yCSEPjQ9+DyMPIA9+DyAPew+ND1sPWg+ND1oPjg8fD3wPew8fD3sPIA/yCY0Pjg/yCY4P8QmPD/AJ8QmPD/EJjg/2DvcJ8An2DvAJjw+PD44PWg+PD1oPRQ9FD/cO9g5FD/YOjw8eD30PfA8eD3wPHw8cD3oPfQ8cD30PHg96DxwP3Qx6D90MFw8qD5APKA8qDygPKw/gDt8O3g7gDt4O3Q56DJEPKgd6DCoHKQeSD3cMkQ+SD5EPkw+ADJIPkw+ADJMPlA+VD5YPlA+VD5QPfQyXD5gPlg+XD5YPlQ+ZD5oPmA+ZD5gPlw+bD5wPmg+bD5oPmQ/MDJ0PnA/MDJwPmw+9DJ0Png+9DJ4Pnw+WD38MgAyWD4AMlA+RD3cM6AORD+gDKgecD4MMggycD4IMmg+dD70MgwydD4MMnA+FDHgMdwyFDHcMkg+YD4EMfwyYD38Mlg+aD4IMgQyaD4EMmA8wDIUMkg8wDJIPgAx2DL0Mnw92DJ8PvAwoDycPhQ8oD4UPKw+gD6EPog+gD6IPow9BD3gPoA9BD6APhA+jDywPhA+jD4QPoA8pDywPow8pD6MPpA+gD3gPpQ+gD6UPoQ+lD3gPeQ+lD3kPiQ9/D1QP5Ax/D+QM4wxUD1MP5QxUD+UM5AxTDz8P5gxTD+YM5QyHD4YP4gyHD+IMow6HD6MOPg+HDz4PiA9aDIoPPg9aDD4PWQyMD6YPpw+MD6cPdg+oD6kPqg+oD6oPqw+KD6wPpQ+KD6UPiQ+rD6oPrQ+rD60P7Q6KD4sPdw+KD3cPrA+CD4MPqA+CD6gPqw/tDvAOgg/tDoIPqw+sD3cPdg+sD3YPpw9aDCkMiw9aDIsPig+hD6UPrA+hD6wPpw/+Dt4M4Qz+DuEM/w6nD6YPog+nD6IPoQ+pD2gPMQypDzEMqg80DK0Pqg80DKoPMQytDzQMPAytDzwMrg+uDzwMNwyuDzcMrw9zCbAPrw9zCa8PNwywD3MJdgmwD3YJsQ8vCbIPsQ8vCbEPdgmyDy8J/giyD/4Isw/9CLQPsw/9CLMP/ggBCbUPtA8BCbQP/Qg5DzsPVw85D1cPaQ85D2kPXQ85D10PNg82D10PYA82D2APNQ9iDzAPNQ9iDzUPYA9xDy8PMA9xDzAPYg9yDy4PLw9yDy8PcQ/gCS0PLg/gCS4Pcg9EDkMOEw5EDhMOJA4QDl8Otg8QDrYP/Q39DbYPtw/9DbcP7g24D8kN7g24D+4Ntw+5D6wNyQ25D8kNuA+sDbkPug+sDboPog2iDboPuw+iDbsPeQ15DbsPvA95DbwPVw1XDbwPvQ9XDb0PJQ0lDb0Pvg8lDb4PJg2/DxMNJg2/DyYNvg+1DwEJFA21DxQNwA8tD+AJ3wktD98JFQ9vDw8PFQ9vDxUP3wluDwMPDw9uDw8Pbw9tDwIPAw9tDwMPbg8CD20PbA8CD2wPAQ8BD2wPaw8BD2sPAA/FCeoOdgbFCXYG9gAjDh4OOw4jDjsONg5fDiEODA5fDgwOtg/5DRMPFA/5DRQPJg6uDxEP7Q6uD+0OrQ8RD64Prw8RD68PGA+wD24JGA+wDxgPrw9uCbAPsQ9uCbEPNQnfDGAJXwnfDF8J4AwND1UJYAkND2AJ3wwOD1YJVQkOD1UJDQ9IDjwOOw5IDjsOSQ5HDkIOQQ5HDkEOSA5IDkEOMg5IDjIOPA48DjIOMQ48DjEOMw4zDjEOXg4zDl4ONA40Dl4OXQ40Dl0ORQ5ZDlQORQ5ZDkUOXQ5UDlkOUQ5UDlEOVw5MDi0OVw5MDlcOUQ5LDi4OLQ5LDi0OTA5VDicOLg5VDi4OSw4nDlUOTw4nDk8OKA4oDk8OPQ4oDj0OPw46DjkOPw46Dj8OPQ62DwwO4A22D+ANtw/KDbgPtw/KDbcP4A24D8oNqQ24D6kNuQ+gDboPuQ+gDbkPqQ26D6ANdg26D3YNuw+7D3YNVA27D1QNvA8gDb0PvA8gDbwPVA0jDb4PvQ8jDb0PIA0PDb8Pvg8PDb4PIw0GCbUPwA8GCcAPEA21DwYJBQm1DwUJtA+0DwUJCAm0DwgJsw82CbIPsw82CbMPCAmyDzYJNQmyDzUJsQ8MD0oJVgkMD1YJDg9KCQwPCw9KCQsPKwkKDywJKwkKDysJCw8JDy0JLAkJDywJCg8tCQkPCA0tCQgNLgn/DAcNPQ3/DD0NUQ08DVANUQ08DVENPQ1jDWwNUA1jDVANPA1sDWMNgw1sDYMNdA2UDZ8NdA2UDXQNgw2fDZQNtw2fDbcNpQ2lDbcN1Q2lDdUNxA0SD/ANxA0SD8QN1Q3wDRIPEw/wDRMP+Q2MDz0PVQ+MD1UPwQ+jD6IPwg+jD8IPpA+mD8MPwg+mD8IPog+mD4wPwQ+mD8EPww+QD8QPCA+QDwgPKA/FD0cKCA/FDwgPxA/GD20KaQrGD2kKSAqdCpwKUgqdClIKUQqPC5QKlwqPC5cKkAtrCpwKnwprCp8KqAqeCsUKxw+eCscPnwqvCsYPxQ+vCsUPyA/YCtQK1wrYCtcKywpMCssK1wpMCtcKTQqpDk8KUAqpDlAKpw7LDpUKlArLDpQKzA6WCqkOpw6WCqcOlwpqCssOzA5qCswOSQrFD8YPSArFD0gKRwp0CqYKyQ90CskPdgpzCqcKpgpzCqYKdAqnCnMKcAqnCnAKogpuCqMKogpuCqIKcAptCq4KowptCqMKbgrGD68KrgrGD64KbQqQDwUPBg+QDwYPxA/FD8QPBg/FDwYPyA8FD5APKg8FDyoPHQ8dDyoPKQ8dDykPNQo1CikPpA81CqQPNgo2CqQPwg82CsIPgw+DD8IPww+DD8MPqA/BD6kPqA/BD6gPww+pD8EPVQ+pD1UPaA+PAVIKUwqPAVMKkgGcCmsKUwqcClMKUgqfCscPqQqfCqkKqApsCmsKqApsCqgKqwrJD8AK4QrJD+EKyg+zCrIKpQqzCqUKpArLD6kKxw/LD8cPrAq2CrMKpAq2CqQKoQrFCrcKoArFCqAKrQrHD8UKrQrHD60KrAq3CrYKoQq3CqEKoArJD6YKpQrJD6UKwArKD+EK8grKD/IKzA/MD/IK+QrMD/kKzQ/ND/kKCwvNDwsLzg/ODwsLHAvODxwLzw/PDxwLMwvPDzML0A/QDzMLOQvQDzkL0Q/RDzkLSgvRD0oL0g/SD0oLWgvSD1oL0w/TD1oLYwvTD2ML1A/UD2MLdwvUD3cLgQuBC3cLiQuBC4kLggvID8sPrArID6wKrwoGDzMKFgoGDxYKBA8GDwQPyw8GD8sPyA+pCssPBA+pCgQPqgp6C34LiQt6C4kLfAt8C4kLiAt8C4gLewuIC4cLhguIC4YLhQt7C4gLhQt7C4ULfQt9C4UL6AJ9C+gC3gJoC9QPgQtoC4ELbwvUD2gLXgvUD14L0w/TD14LTgvTD04L0g/SD04LPgvSDz4L0Q/RDz4LJQvRDyUL0A8gC88P0A8gC9APJQvPDyALDwvPDw8Lzg/ODw8L/grOD/4KzQ/ND/4K8wrND/MKzA/MD/MKeArMD3gKyg92CskPyg92CsoPeApWD2cPaA9WD2gPVQ9YD2YPZw9YD2cPVg9ZD2UPZg9ZD2YPWA9cD2QPZQ9cD2UPWQ8bD2MPZA8bD2QPXA/XDtgJYw/XDmMPGw/YCdcO2g7YCdoO1wnXCdoO3A7XCdwO1QnVCdwO3g7VCd4O1gnfDsIJ1gnfDtYJ3g7CCd8O4g7CCeIOwwnDCeIO5A7DCeQOwAnACeQO5g7ACeYOwQnBCeYO6A7BCegOxAnECegO6g7ECeoOxQlzDJwMnQxzDJ0MdAyYDHIMdQyYDHUMoAyaDA8EGASaDBgEoQyTDJgMoAyTDKAMnwzBDJQMngzBDJ4MwgzbDJoMoQzbDKEM1gycDNsM1gycDNYMnQxsDNUPwgxsDMIMagzCDNUP7AzCDOwMwQzNDCEMJAzNDCQMjwzODM0MjwzODI8Mvgy0DKoM1g+0DNYP1w/YD9kPtgzYD7YMxQwcDLYM2Q8cDNkP2g/aD9kP2w/aD9sP3A/XD9YP3Q/XD90P3g/fD9sP2Q/fD9kP2A/cD9sP4A/cD+AP4Q/eD90P4g/eD+IP4w/kD+AP2w/kD9sP3w+fD54P5Q+fD+UP5g/PDM4M5w/PDOcP6A+7DLwM6Q+7DOkP6g/mD+kPvAzmD7wMnw+7DOoPYw67DGMOugzqDOcPzgzqDM4MvgwZDOIP3Q8ZDN0P4gnWD+MJ4gnWD+IJ3Q/hD+sP7A/hD+wP3A8cDNoP7Q8cDO0PHQztD9oP3A/tD9wP7A/jCdYPqgzjCaoM3QkXDO4P4g8XDOIPGQxvDO4PFwxvDBcMFgzvD/APbAzvD2wMbQzxD/IP6gzxD+oM6QzzD/QPbwzzD28Mbgz1D/YP9w/1D/cP+A/5D/oPcAz5D3AMYw77D/wP6Q/7D+kP5g/9D/4P/w/9D/8PABABEAIQAxABEAMQBBAFEAYQ4A8FEOAP5A/0DwcQ7g/0D+4PbwwIEAkQChAIEAoQCxAMEA0QDhAMEA4QDxAJEBAQERAJEBEQChDyDxIQ5w/yD+cP6gwNEBMQFBANEBQQDhAVEP0PABAVEAAQFhAXEPUP+A8XEPgPGBDwDxkQ1Q/wD9UPbAwaEBsQHBAaEBwQHRAeEB8QIBAeECAQIRAiECMQERAiEBEQJBAlECYQHBAlEBwQDxAnECgQ/w8nEP8PKRAEEAMQKhAEECoQKxAKEBEQIxAKECMQLBAtECcQKRAtECkQHRAYEPgPLhAYEC4QLxAPEA4QMBAPEDAQJRAWEAAQMRAWEDEQMhAzEDQQ9w8zEPcPNRA2EDcQOBA2EDgQORA3EDoQIBA3ECAQOBAOEBQQOxAOEDsQMBD4D/cPNBD4DzQQLhAdEBwQJhAdECYQLRALEAoQLBALECwQPBAhECAQOhAhEDoQPRA+EDMQNRA+EDUQPxAAEP8PKBAAECgQMRArEDsQFBArEBQQBBA8ECwQQBA8EEAQQRA9EDoQQhA9EEIQQxBEEEUQMxBEEDMQPhAxECgQRhAxEEYQRxBIEEkQOxBIEDsQKxBKEEsQIxBKECMQIhBMEE0QJhBMECYQJRBOEEYQKBBOECgQJxArECoQTxArEE8QSBAsECMQSxAsEEsQQBBQEE4QJxBQECcQLRAvEC4QURAvEFEQUhAlEDAQUxAlEFMQTBAyEDEQRxAyEEcQVBBFEFUQNBBFEDQQMxBWEFcQNxBWEDcQNhBXEEIQOhBXEDoQNxAwEDsQSRAwEEkQUxAuEDQQVRAuEFUQURAtECYQTRAtEE0QUBBYEFkQWhBYEFoQWxBcEF0QXhBcEF4QXxBgEGEQYhBgEGIQYxBkEGUQZhBkEGYQZxBoEGkQahBoEGoQaxBsEG0QbhBsEG4QbxBZEHAQcRBZEHEQWhByEHMQdBByEHQQdRBpEHYQdxBpEHcQahB4EGAQYxB4EGMQeRB6EFwQXxB6EF8QexB8EH0QcRB8EHEQfhB/EHwQfhB/EH4QZxCAEIEQYhCAEGIQghCDEIQQhRCDEIUQhhCEEIcQbhCEEG4QhRCIEIAQghCIEIIQiRCKEIsQXhCKEF4QdRCMEI0QdxCMEHcQjhCPEJAQZhCPEGYQexCREJIQkxCREJMQlBCVEJYQlxCVEJcQmBCZEJoQmxCZEJsQnBCUEJ0QnhCUEJ4QkRCfEKAQoRCfEKEQohCjEKQQpRCjEKUQphCnEKgQqRCnEKkQqhCSEKsQrBCSEKwQkxCkEJsQmhCkEJoQpRCtEK4QrxCtEK8QsBCxEKcQqhCxEKoQshCzELQQtRCzELUQthCiEKkQqBCiEKgQnxCqEKkQtxCqELcQuBCyEKoQuBCyELgQuRCcEJsQuhCcELoQuxC8EL0QlhC8EJYQlRCVEL4QvxCVEL8QvBDAEMEQkhDAEJIQkRDCEMMQpBDCEKQQoxCwEK8QxBCwEMQQxRDGEMcQyBDGEMgQtBDJEMoQoRDJEKEQyxCvEMwQzRCvEM0QxBCREJ4QzhCREM4QwBC+EMgQxxC+EMcQvxDLEKsQzxDLEM8QyRC9EM0QzBC9EMwQlhDQEJwQuxDQELsQ0RDSELcQqRDSEKkQohDTEMYQtBDTELQQsxBoEEEQQBBoEEAQaRBpEEAQSxBpEEsQdhBKENQQdhBKEHYQSxBUEFgQ1BBUENQQShBYEFQQRxBYEEcQWRBZEEcQRhBZEEYQcBBOENUQcBBOEHAQRhCTD5EPegyTD3oMeQyUD5MPeQyUD3kMfQzEDMMMswzEDLMMsgzEDLIMtAzEDLQMxQzDDMYMuQzDDLkMswzXDFgERgTXDEYExwydD8wMzwydD88Mng+nDLkM3AynDNwMsAzIDO4M7wzIDO8MxwzuDLAM3AzuDNwM7wx7DHoMKQd7DCkHQQStDJUPfQytDH0MfgwnDJcPlQ8nDJUPrQwiDJkPlw8iDJcPJwwhDJsPmQ8hDJkPIgzNDMwMmw/NDJsPIQzFDLQM1w/FDNcP2A/YD9cP3g/YD94P3w/fD94P4w/fD+MP5A+eD88M6A+eD+gP5Q/WEBUQFhDWEBYQJBACEB4QIRACECEQAxAkEBYQMhAkEDIQIhADECEQPRADED0QKhAqED0QQxAqEEMQTxAiEDIQVBAiEFQQShDUEFgQWxDUEFsQjhBzEGwQbxBzEG8QdBDFEM4QnhDFEJ4QsBDDELoQmxDDEJsQpBDBEM8QqxDBEKsQkhCiEKEQyhCiEMoQ0hBQEGQQ1RBQENUQThBkEFAQTRBkEE0QZRCKENcQ2BCKENgQ2RDaEI0Q2xDaENsQ3BDdEN4Q3xDdEN8Q4BCPEOEQ4hCPEOIQ4xDkEOUQ5hDkEOYQ5xDhEIsQ6BDhEOgQ4hDeEIEQ6RDeEOkQ3xB/EJAQ6hB/EOoQ6xDsENoQ3BDsENwQ7RDuEIcQ7xDuEO8Q8BDlEH0Q8RDlEPEQ5hCMEOQQ5xCMEOcQ8hDXEO4Q8BDXEPAQ2BB7EGYQZRB7EGUQehBMEHoQZRBMEGUQTRB6EEwQUxB6EFMQXBBcEFMQSRBcEEkQXRBIEHIQXRBIEF0QSRByEEgQTxByEE8QcxCFEG4QbRCFEG0Q8xBDEGwQcxBDEHMQTxC0EMgQ9BC0EPQQtRCuEPUQzBCuEMwQrxB1EF4QXRB1EF0QchD2EJkQnBD2EJwQ0BBnEH4Q1RBnENUQZBCGEIUQ8xCGEPMQ9xBsEEMQQhBsEEIQbRCCEGIQYRCCEGEQ+BBXEPMQbRBXEG0QQhCOEHcQdhCOEHYQ1BB+EHEQcBB+EHAQ1RBWEPcQ8xBWEPMQVxCJEIIQ+BCJEPgQ+RB4EFIQURB4EFEQYBBgEFEQVRBgEFUQYRBFEPgQYRBFEGEQVRBEEPkQ+BBEEPgQRRDLEKEQoBDLEKAQ+hCYEPsQvhCYEL4QlRD7EPQQyBD7EMgQvhCwEJ4QnRCwEJ0QrRD7EPwQ/RD7EP0Q9BCWEMwQ9RCWEPUQlxCYEP4Q/BCYEPwQ+xD+EJgQlxD+EJcQ/xD/EJcQ9RD/EPUQABGuEAERABGuEAAR9RCtEAIRARGtEAERrhACEa0QnRACEZ0QAxGUEAQRAxGUEAMRnRAEEZQQkxAEEZMQBREFEZMQrBAFEawQBhH6EAcRBhH6EAYRrBD6EKwQqxD6EKsQyxAHEfoQoBAHEaAQCBGfEAkRCBGfEAgRoBAJEZ8QqBAJEagQChGnEAsRChGnEAoRqBCxEAwRCxGxEAsRpxANEaYQpRANEaUQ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SxFNEUMRQhFNEUIRTBFOEUURQxFOEUMRTRFPEVARURFPEVERUhFTEVQRVRFTEVURVhFXEVgRVBFXEVQRUxFZEVoRWxFZEVsRXBFaEUsRShFaEUoRWxFdEV4RXxFdEV8RYBFgEV8RYRFgEWERYhFGEUcRYxFGEWMRSBFHEUURThFHEU4RYxFiEWERZBFiEWQRZRFmEWcRZRFmEWURZBFJEWgRWxFJEVsRShFoEWkRXBFoEVwRWxFqEWsRWBFqEVgRVxFQEU8RaxFQEWsRahFQEWwRbRFQEW0RURFuEW8RZxFuEWcRZhFvEW4RTRFvEU0RTBFcEWkRcBFcEXARcRFxEXARchFxEXIRcxFqEXQRbBFqEWwRUBFXEXURdBFXEXQRahF2EU8RUhF2EVIRdxFaEW8RTBFaEUwRSxFvEVoRWRFvEVkRZxFzEXIReBFzEXgReRF5EXgRdhF5EXYRehFTEXsRdRFTEXURVxFTEVYRfBFTEXwRexF6EXYRdxF6EXcRfRFnEVkRfhFnEX4RZRF/EWIRZRF/EWURfhFPEXYReBFPEXgRaxFrEXgRchFrEXIRWBFWEYARgRFWEYERfBGAEWMRThGAEU4RgRGCEXoRfRGCEX0RgxFdEYIRgxFdEYMRhBFeEV0RhBFeEYQRhRFsEV4RhRFsEYURbRF3EVIRURF3EVERbRF3EW0RhRF3EYURfRGEEYMRfRGEEX0RhRGBEU4RTRGBEU0RbhF8EYERbhF8EW4RZhF8EWYRZBF8EWQRexFhEXURexFhEXsRZBFfEXQRdRFfEXURYRFsEXQRXxFsEV8RXhFYEXIRcBFYEXARVBFUEXARaRFUEWkRVRFVEWkRaBFVEWgRhhGGEWgRSRGGEUkRSBGHEWARYhGHEWIRfxGCEV0RYBGCEWARhxGAEYYRSBGAEUgRYxGHEXkRehGHEXoRghF/EXMReRF/EXkRhxFWEVURhhFWEYYRgBF+EXERcxF+EXMRfxFZEVwRcRFZEXERfhGIEYkRihGIEYoRixGMEY0RiRGMEYkRiBGOEY8RjRGOEY0RjBGMEZARkRGMEZERjhGIEZIRkBGIEZARjBGTEZIRiBGTEYgRixGUEZMRixGUEYsRihGVEZQRihGVEYoRiRGWEZURiRGWEYkRjRGXEZgRmRGXEZkRmhGbEZwRnRGbEZ0RnhGfEZsRnhGfEZ4RoBGhEaIRoxGhEaMRpBGkEaMRkhGkEZIRkxGlEaYRpxGlEacRqBGmEakRqhGmEaoRpxGOEZERqxGOEasRjxGPEasRlhGPEZYRjRGpEawRrRGpEa0RqhGuEa0RrBGuEawRrxGQEZIRoxGQEaMRsBGwEaMRohGwEaIRsRGyEZ8RoBGyEaARsxGaEbIRsxGaEbMRlxGaEZkRtBGaEbQRtRG2Ea4RrxG2Ea8RtxG3EZQRlRG3EZURthGiEbgRuRGiEbkRsRG4EboRuxG4EbsRuRGyEZoRtRGyEbURvBGfEbIRvBGfEbwRvRG+Eb8RmBG+EZgRlxGkEZMRlBGkEZQRtxG3Ea8RoRG3EaERpBG6EcARwRG6EcERuxHAEcIRvhHAEb4RwRGbEZ8RvRGbEb0RwxGbEcMRxBGbEcQRnBHCEcURvxHCEb8RvhGvEawRxhGvEcYRoRHHEcYRrBHHEawRqRGXEbMRwRGXEcERvhGzEaARuxGzEbsRwRGcEcQRyBGcEcgRyRHJEcgRlhHJEZYRqxHKEcsRxRHKEcURwhGlEcwRyxGlEcsRyhGoEc0RzBGoEcwRpRG1EbQRzRG1Ec0RqBG/EbQRmRG/EZkRmBG/EcURzRG/Ec0RtBHMEc0RxRHMEcURyxHIEbYRlRHIEZURlhHEEa4RthHEEbYRyBHEEcMRrRHEEa0RrhGqEa0RwxGqEcMRvRGnEaoRvRGnEb0RvBG1EagRpxG1EacRvBGgEZ4RuRGgEbkRuxGeEZ0RsRGeEbERuRGdEc4RsBGdEbARsRHOEZERkBHOEZARsBHPEccRqRHPEakRphHKEc8RphHKEaYRpRHJEasRkRHJEZERzhHPEcoRwhHPEcIRwBHHEc8RwBHHEcARuhGcEckRzhGcEc4RnRHGEccRuhHGEboRuBGhEcYRuBGhEbgRohE=");var nv={hero:[1,7218210,3745310],friend:[3,2707044,1511444],sage:[0,3424088,9930360],keeper:[5,9720114,5713440],angel:[2,15590344,6373155],rich:[4,5904177,2956310],hope:[2,3235668,2431768],giant:[5,3482913,2235159]},On=12816716,ri=5188640,Hl=5596273,va=new Int16Array(Lp.slice().buffer);function iv(n,t,e){let i=[[-.278,.233,.182,-.157,.045],[-.234,.206,.196,-.149,.12],[-.19,.166,.141,-.157,.28],[-.143,.141,.118,-.162,.51],[-.1,.122,.129,-.153,.67],[-.046,.117,.12,-.16,.747],[.018,.114,.116,-.15,.782],[.061,.109,.125,-.14,.663],[.087,.103,.128,-.129,.491],[.098,.101,.134,-.119,.32],[.109,.095,.138,-.11,.14],[.112,.086,.142,-.103,.001],[.151,.064,.084,-.085,0],[.162,0,-.01,-.01,0]],r=64,s=new nn(1,1,r,i.length-1);s.userData.wrap=!0;let a=[[],[]];for(let[o,[c,l,h,f,d]]of i.entries())for(let u=0;u<=r;u++){let g=u/r,x=d+g*2*(Math.PI-d),m=Math.sin(x),_=(Math.cos(10*x+c*9)*.004+Math.cos(x*6-c*20)*.005+Math.cos(17*x+c*7)*.0017)*Math.min(1,20*l)*(1+Math.max(0,-c*3)),b=(l+_)*m,y=f+(h-f)*(Math.cos(x)+1)/(1+Math.cos(d))+_*.78,A=c+.011*Math.sin(x*3+c*18)*Math.min(1,l*9)-Math.max(0,-c-.148)*Math.cos(x)*.43;s.attributes.position.setXYZ(o*(r+1)+u,b,A,y),(!u||u===r)&&a[u?1:0].push(new I(b,A,y))}s.computeVertexNormals(),Ct(Pt(n,s,t,0,0,0),9,.58,1.32);for(let o of a){o.splice(12);let c=new Fi(o);Pt(n,new Oi(c,54,.006,8,!1),e?4469552:3678230,0,0,0),Pt(n,new Oi(c,54,.002,6,!1),e?13544036:10117955,0,0,.0058)}}function rv(n,t,e){let s=new nn(1,1,88,30);s.userData.wrap=!0;let a=[];for(let o=0;o<=30;o++)for(let c=0;c<=88;c++){let l=o/30,h=c*Math.PI*2/88,f=Math.cos(h),d=Math.sin(h),u=Math.sin(l*21+d*3+f*1.28)+.42*Math.cos(36*l+d*7),g=.103+.239*Math.pow(1-l,.62)+.013*u+.006*Math.sin(13*h+l*5),x=d*g,m=1.265+.317*l-.083*l*Math.max(0,f)+(.056*d-.085*f*f)*(1-l)+.014*u,p=f*g*(.71+.43*l)+.018;s.attributes.position.setXYZ(o*89+c,x,m,p),(o===0||o===2)&&(a[o]??=[]).push(new I(x,m,p))}s.computeVertexNormals(),Ct(Pt(n,s,t,0,0,0),9,.62,1.58),a.forEach((o,c)=>Pt(n,new Oi(new Fi(o),110,c?.0018:.004,6),e?On:11894858,0,0,0));for(let o=0;o<=32;o++){let c=o/32,l=.216*(c-.5),h=1.369+.044*(c-.5)-.099*Math.sin(c*Math.PI);Pt(n,"ring",On,l,h,.282-.09*(c-.5)**2,.006,.004,.02).rotation.set(o%2?.87:0,0,-Math.atan(1.45*Math.cos(c*Math.PI)))}for(let o of[-1,1]){let c=.108*o,l=1.369+o*.022;Xt(n,On,c,l,.253,.027,.027,.012),Xt(n,2175803,c,l,.264,.019,.019,.009);for(let h=0;h<8;h++)Xt(n,16768405,c+.022*Math.cos(h*.785),l+.022*Math.sin(h*.785),.263,.0034)}}function sv(n,t,e,i,r){let s=va[0],a=[],o=[],c=[],l=[],h=[],f=[],d=new Ye,u=_=>Math.max(6,Math.min(505,_));for(let _=0;_<s;_++){let b=va[3*_+1]/1e3,y=va[3*_+2]/1e3,A=va[3*_+3]/1e3,E=[264,262,273,265,266,274][t]+b*249,R=[198,196,199,195,181,185][t]+(8.22-y)*240;o.push((t%3+u(E)/512)/3,1-(Math.floor(t/3)+u(R)/512)/2);let D=[1.06,1,.96,1.01,1.1,1.06][t];a.push(b*.117*D,(y-8.22)*.114,(A-.52)*.114);let w=Math.max(0,Math.min(1,(A-1.23)*6)),v=7.509+.012*Math.sin(Math.min(1,Math.abs(b)*5)*Math.PI),P=w*Math.exp(-((b/.199)**2)),N=P*Math.exp(-(((y-v)/.107)**2)),B=.5+.5*Math.tanh((v-y)*225);c.push(0,.0011*N*(1-B)-(.0039*N+.0021*P)*B,-.0013*P*B),l.push(-.036*b*N,4e-4*N,.0025*N),h.push(.031*b*N,.0011*N*Math.abs(b)*6,-7e-4*N);let H=N*Math.max(0,Math.min(.78,(1.572-A-b*b*2.2)*20)),X=(.56+.44*Math.min(1,Math.max(0,A-.1)))*(1-H);f.push(X,X,X)}d.setIndex(new xn(new Uint16Array(va.buffer,2*(1+s*3)),1));for(let[_,b]of Object.entries({position:a,uv:o,color:f}))d.setAttribute(_,new ie(b,_==="uv"?2:3));d.computeVertexNormals(),d.morphTargetsRelative=!0,d.morphAttributes.position=[c,l,h].map(_=>new ie(_,3));let g=new ye(d,new fi({map:so("faces.webp"),vertexColors:!0,roughness:.74}));g.castShadow=!0,n.add(g);let x=ot(n),m=e==="sage"||e==="hero"||e==="angel",p=e==="sage"||e==="hero";if(p){for(let _ of[-1,1])for(let b=0;b<26;b++){let y=new Fi([new I(.051*_,.09,.042),new I(_*(.071+b*86e-5),.055,.063-b*.0016),new I(_*(.076+b*52e-5),-.025,.054-b*.0014),new I(_*(.079+.006*Math.cos(b*3)),-.093-.034*Math.cos(b*8),.045-b*.0014)]);Pt(x,new Oi(y,13,.0031,4),new Qt(i).multiplyScalar(.22+.046*(b%10)).getHex(),0,0,0)}for(let _=0;_<s;_++){let b=1-.71*Math.min(1,Math.max(0,(Math.abs(a[_*3])-.054)*38))-.18*Math.min(1,Math.max(0,(a[_*3+1]-.042)*28));for(let y=0;y<3;y++)d.attributes.color.array[_*3+y]*=b}}for(let _=p?5:0;_<(p?32:37);_++){let b=1.07+_*.114,y=Math.sin(b),A=Math.cos(b),E=(m?.152:.138)+.016*Math.sin(_*4.1);Xt(x,_%4?i:new Qt(i).multiplyScalar(1.35).getHex(),.077*y,.088-E*.5,.101*A+.002,.016,E*.69,.025).rotation.set(-A*.12,b,-.14+y*.12)}return e!=="hero"&&e!=="sage"&&Xt(x,i,0,.077,-.009,.088,.063,.119),(e==="sage"||e==="hero")&&iv(x,r,e==="sage"),(e==="keeper"||e==="rich")&&(We(x,e==="keeper"?Hl:r,[[.067,.099,1.28],[.09,.109,1.24],[.141,.09,1.24],[.169,.035,1.34,-.02],[.171,.001,1,-.02]],.047),We(x,e==="hero"?ri:On,[[.069,.104,1.27],[.08,.11,1.26]],.03),e==="rich"&&Xt(x,r,.025,.14,-.01,.149,.056,.158)),te(x),g}function Pr(n,t,e,i,r,s=.009){We(n,t,[[e,r,i],[e+s,r,i]],.016)}function ov(n,t,e,i,r,s){let a=i?Hl:ri;if(We(n,e,[[-.336,.062,1],[-.306,.074,1],[-.29,.065,1],[-.268,.078,1],[-.21,.082,1],[-.16,.089,1],[-.085,.076,1],[.028,.081,1],[.064,.044,1],[.067,.001]],.066),i)for(let o=0;o<3;o++)We(n,Hl,[[.012-o*.05,.108,1],[.097-o*.05,.046,1]],.009);Pr(n,On,i?-.09:-.163,1,.096,.008),Ct(n.children[0],9,.51,1.62),te(n,i?.54:.04),We(t,e,[[-.25,.045,1],[-.195,.061,1],[-.085,.067,1],[-.064,.073,1],[-.036,.061,1],[.009,.066,1],[.04,.045,1],[.049,0]],.049),We(t,a,[[-.25,.048,1],[-.075,.072,1]],.015);for(let o of[-.244,-.211,-.089])Pr(t,On,o,1,.041-o*-.03+(.26+o)*.18);Xt(t,ri,0,-.293,0,.036,.072,.046);for(let o=0;o<4;o++){let c=.028-o*.019;bt(t,ri,[0,-.32,c],[r*.013,-.36,c+.003],.012,.01),bt(t,ri,[r*.013,-.36,c+.003],[-r*(s?.051:.006),s?-.351:-.388,c],.011,.009)}bt(t,ri,[-r*.012,-.27,.035],[-r*.051,-.318,.031],.018,.011),Ct(t.children[0],9,.51,1.62),i||Ct(t.children[1],8,.38,2.8),te(t,i?.31:.04)}function Up(n,t,e,i,r){let s=ot(),a=ot(s),o=ot(a),c=ot(a,0,1.674,.018),[l,h,f]=nv[n],d=n==="hero",u=n==="sage",g=n==="giant",x=sv(c,l,n,f,h),m=d?.677:u||n==="angel"?.27:.544;if(Ct(We(o,d?9860443:u?9466710:n==="angel"?15916996:9991509,[[m,.294],[m+.051,.29],[.807,.212],[.92,.186],[1.027,.171],[1.08,.181],[1.1,.176],[1.25,.212],[1.31,.201],[1.415,.19],[1.484,.125],[1.535,.074]],.061,50),6,.62,1.72),Pr(o,h,m+.013,.77,.301,.042),Pr(o,On,m+.056,.77,.3),t)for(let v=0;v<5;v++){let P=.205+.012*v;We(o,Hl,[[1.017+.078*v,P],[1.123+.078*v,P-.008]],.011),Pr(o,On,1.017+.078*v,.76,P+.003)}for(let v of[-1,1]){bt(o,ri,[v*.175,1.332,.082],[v*.102,1.022,.146],.023);for(let P=0;P<5;P++)Xt(o,On,v*(.11+.014*P),1.05+.079*P,.149-.009*P,.008)}Pr(o,ri,1.009,.827,.205,.081);for(let v of[-.043,.043])ht(o,On,v,1.049,.174,.011,.065,.009);for(let v of[1.018,1.081])ht(o,On,0,v,.174,.095,.01,.01);if(Xt(o,ri,-.184,.95,.093,.082,.102,.053),Xt(o,On,-.184,.966,.146,.012),rv(o,h,u),Ct(We(o,2433323,[[1.41,.129,1],[1.534,.116,1],[1.59,.1,1]]),9,.6,1.5),e){let v=ot(o,0,1.15,-.326);Ct(We(v,14068608,[[-.367,.07],[-.304,.246],[-.17,.314],[.072,.326],[.248,.278],[.313,.188],[.34,.129],[.396,.176],[.429,.06]],.088,48),6,.61,2);for(let P of[-1,1]){let N=P*.131;for(let[B,H]of[[.109,-.244],[-.131,-.238]]){for(let q of[-.03,.03])ht(v,On,N,B+q,H-.023,.079,.008,.014);for(let q of[-.036,.036])ht(v,On,N+q,B,H-.023,.009,.067,.014);ht(v,On,N,B,H-.032,.007,.061,.006)}for(let B=0;B<14;B++){let H=-.294+B*.042,q=-.249+.91*Math.pow(H-.004,2);Ct(ht(v,11368528,N,H,q,.057,.056,.027),8,.14,2.76),Xt(v,13736016,N,H,q-.014,.004)}for(let B=0;B<3;B++){let H=.044*B-.044;bt(v,ri,[P*.129,H,-.24],[-P*.129,H+.052,-.24],.009)}bt(v,ri,[P*.196,.27,-.169],[P*.166,.296,.419],.024)}for(let P=0;P<3;P++)Pr(v,10187852,.322+P*.014,.84,.152,.014)}te(o,t?.25:0);let p=[];for(let v of[-1,1]){let P=ot(a,v*.232,1.401,0),N=ot(P,0,-.307,0),B=ot(P),H=ot(N),q=v===-1&&d;ov(B,H,h,t,v,q);let X=ot(s,v*.102,.881,0),W=ot(X,0,-.415,.02),G=ot(X);We(G,4667957,[[-.452,.057,1],[-.39,.078,1],[-.348,.081,1],[-.29,.077,1],[-.18,.098,1],[.075,.109,1]],.05),te(G),We(W,ri,[[-.401,.063,1],[-.33,.059,1],[-.31,.072,1],[-.28,.061,1],[-.14,.081,1],[-.062,.079,1],[-.053,.088,1],[.028,.082,1]],.034);for(let pt=0;pt<3;pt++)Pr(W,2496272,-.061-.031*pt,1,.085,.022);Xt(W,ri,0,-.393,.049,.071,.064,.138),Xt(W,2300181,0,-.441,.05,.074,.019,.144),te(W);let lt;q&&(lt=r.equip(N,d?i:0),lt.position.set(.037,-.332,.012),(!d||!i)&&(lt.position.y=-.392)),t&&v===1&&r.shield(N).position.set(-.03,-.26,.128),p.push({arm:P,elbow:N,leg:X,shin:W,sign:v,tool:lt})}let _=ot(a,0,1.442,-.097);We(_,h,[[-1.127,.362,.19,-.185],[-.989,.36,.23,-.182],[-.76,.31,.26,-.166],[-.53,.249,.31,-.097],[-.122,.235,.32,-.056],[.023,.16,.3,-.011]],.126,48),Ct(_.children[0],9,.69,1.6),te(_);let b=new ye(new nn(1.52,1.28),new an({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 st;void main(){st=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 st;void main(){gl_FragColor=vec4(.018,.008,.002,.82*exp(-dot(st,st)*20.));}"}));b.rotation.x=-Math.PI/2,b.position.y=.026,s.add(b);let y=n==="angel"?[-1,1].map(v=>r.wing(a,v,!1)):[];s.scale.setScalar(g?2.74:u?.979:1);let A=!1,E=0,R,D=0,w=0;return s.userData.pose=(v,P=0,N=0,B=0,H=0,q=!1)=>{A!==q&&(A=q,R=typeof A=="string"?Pp(A):null,E=v);let X=R?Dp(R,v-E):null,W=1-Math.exp(-Math.max(0,v-w)*8);w=v,D+=((X?.[3]??0)-D)*W;for(let St=0;St<3;St++)x.morphTargetInfluences[St]=X?.[St]??0;let G=v*8.87,lt=Math.sin(G)*P,pt=Math.sin(N*Math.PI);a.rotation.set((e?.12:.008)+P*.045+pt*.087-H*.17,lt*.092+pt*.51+.026*Math.sin(v),.019*Math.cos(G)*P),a.position.set(0,.006*Math.sin(2.4*v)+Math.abs(lt)*.027,-a.rotation.x*.91),c.rotation.set((e?-.079:0)+.025*Math.sin(v*2)+D*.084,(q?.024:.082)*Math.sin(v*1.25)-lt*.08,0);for(let{arm:St,elbow:ee,leg:Mt,shin:Ce,sign:jt,tool:J}of p){let j=lt*jt,xt=Math.max(0,-Math.cos(G)*jt)*P;Mt.rotation.x=.452*j-.241*xt,Ce.rotation.x=.78*xt+.053,St.rotation.z=jt*(.122+.032*Math.sin(v*1.4)+pt*.22),St.rotation.x=.302*j-(jt<0?pt*1.3:B*.94),ee.rotation.x=-.26-xt*.24-(jt>0?B*.39+D*.93:J?.77:0),J&&(J.rotation.x=.25-St.rotation.x-ee.rotation.x+pt*1.21)}_.rotation.x=.103+P*.21+.054*Math.cos(3*v)+Hi.value*.097*Math.sin(5*v),y.forEach((St,ee)=>St.rotation.y=(ee?1:-1)*(.46+.18*Math.sin(v*2)))},s}var Sn=15051857,Np=11979476,ya=5122334,ds=3425366,Ma=[-1,1];function Bu(n,t,e,i,r){Xt(n,Sn,t,e,i,r,r,r*.34),Xt(n,3961216,t,e,i+.015,r*.66,r*.66,r*.31)}function ku(n,t){let e=ot(n);if(t)if(t===1){xe(e,ya,0,0,0,.027,.43);for(let i=0;i<14;i++)xe(e,i%5?ds:Sn,0,-.149+.022*i,0,.03,.009);Bu(e,0,-.22,0,.061);for(let i of Ma)bt(e,Sn,[0,.15,0],[.205*i,.1,0],.038,.019),bt(e,Sn,[.205*i,.1,0],[.245*i,.15,0],.022,.011);Bu(e,0,.158,0,.057),bt(e,15135743,[0,.196,0],[0,1.12,0],.069,.041,4).scale.z=.023,bt(e,Np,[0,1.12,0],[0,1.32,0],.041,1e-4,4).scale.z=.023,ht(e,ds,0,.61,0,.02,.807,.044);for(let i=0;i<5;i++)Pt(e,"gem",Sn,0,.298+i*.058,.024,.011,.024,.005)}else{e.rotation.x=-.47,ht(e,ya,0,0,0,.32,.41,.09),ht(e,7875616,0,0,.037,.3,.388,.026),ht(e,Sn,0,0,.052,.021,.242,.01),ht(e,Sn,0,.045,.053,.142,.023,.009);for(let i of Ma)ht(e,Sn,i*.14,0,.052,.007,.372,.006),ht(e,Sn,0,i*.18,.052,.285,.008,.007);for(let i=0;i<12;i++)ht(e,i%4?16768921:ya,0,0,-.045-i*.003,.297,.38,.003)}else{let i=[[0,-.53,0],[.015,.18,0],[-.01,.71,0],[.018,1.04,0],[-.035,1.27,0],[.012,1.4,0]];i.slice(1).forEach((r,s)=>Ct(bt(e,16768954,i[s],r,.031,.033+s*.003),1,.193,2.12));for(let r=0;r<15;r++){let s=r*2.4;bt(e,r%3?ya:Sn,[.034*Math.sin(s),.76+r*.011,.034*Math.cos(s)],[.034*Math.sin(s+.3),.765+r*.011,.034*Math.cos(s+.3)],.003)}for(let r=0;r<15;r++)xe(e,r===0||r===14?Sn:6500387,.01,.16+r*.014,0,.036,.012);for(let r of[-.48,1,1.04])xe(e,Sn,.014,r,0,.042,.024)}return te(e,.32),e}function zu(n){let t=ot(n);for(let[e,i,r]of[[Sn,.39,0],[ds,.36,.02],[2576486,.305,.034]])Pt(t,new rr(i,i,.047,48),e,0,0,r).rotation.x=Math.PI/2;for(let e=0;e<18;e++)Xt(t,Sn,Math.cos(e*.349)*.337,Math.sin(e*.349)*.337,.054,.014);return ht(t,Sn,0,0,.062,.042,.56,.023),ht(t,Sn,0,.072,.063,.39,.045,.024),Bu(t,0,.06,.075,.06),te(t,.38),t}function Fp(n){let t=ot(n);Ct(Xt(t,15981515,.048,-.097,.032,.066,.095,.068),8,.16,1.7);for(let e=0;e<4;e++){let i=-.043-e*.032;for(let[r,s,a,o]of[[.056,.079,.003,.092],[.003,.092,-.034,.067],[-.034,.067,-.032,.036]])Ct(bt(t,16242878,[r,i,s],[a,i-.007,o],.021,.018),8,.139,1.77),Ct(Xt(t,16242878,r,i,s,.021),8,.139,1.77);bt(t,9397830,[.056,i+.012,.096],[.011,i+.006,.108],.0017)}Ct(bt(t,16770491,[.064,-.078,.021],[-.024,.004,.036],.032,.017),8,.143),Ct(bt(t,16440504,[.061,-.14,.025],[.224,-.419,.222],.058,.096),8,.234);for(let e=0;e<3;e++){let i=e*.013;bt(t,e===1?ya:Sn,[.084+i,-.184-i*1.4,.057+i],[.09+i,-.193-i*1.4,.062+i],.073)}te(t,.063)}function av(n,t){let e=ot(n,t*.15,1.39,-.11);for(let i=0;i<32;i++){let r=i/32,s=Pt(e,new sr(1,12,9),i%2?16772546:15849366,.29+.237*r,.54-1.03*r,-.12-.07*r,.062,.765-r*.32,.034);s.rotation.z=-.457-.758*r}return te(e),e.scale.x=t,e}function cv(n){let t=ot(),e=ot(t),i=ot(e),r=ot(e,0,1.64,.023),s=n==="shade"?2176322:3614537;Ct(We(i,s,[[.072,.106],[.45,.28],[.81,.255],[1.05,.221],[1.366,.421],[1.48,.209],[1.569,.121]],.124,43),6,.527,1.6);for(let o=0;o<7;o++){let c=1.06+o*.053;for(let l of Ma)bt(i,ds,[0,c,.199],[l*(.231+.024*o),c+.186,0],.028,.012)}Xt(r,920342,0,0,0,.182,.221,.196),We(r,s,[[-.247,.275,.81,-.08],[.109,.224,.94,-.03],[.19,.167,1,.011],[.29,.024,1,.038]],.073);for(let o of Ma){bt(r,ds,[0,.113,.199],[.171*o,.174,.103],.022,.053);for(let c=0;c<4;c++)bt(r,ds,[o*.148,.088,-.051+c*.021],[o*(.18+c*.048),.348-c*.067,-.048],.056,.001)}te(i,.27),te(r);let a=Ma.map(o=>{let c=ot(e,o*.344,1.382,0);bt(c,s,[0,0,0],[.119*o,-.43,.068],.144,.082),bt(c,s,[.119*o,-.43,.068],[.187*o,-.696,.339],.086,.17);for(let l=-2;l<=2;l++)bt(c,ds,[.18*o,-.63,.289],[.18*o+l*.049,-.743,.436],.034,.021),bt(c,Np,[.18*o+l*.049,-.743,.436],[.18*o+l*.064,-.89,.514],.02,.003);return te(c),c});return t.scale.setScalar(n==="wraith"?1.47:1.25),t.userData.pose=(o,c,l=0,h,f=0)=>{e.position.y=.17+.121*Math.sin(o*3.18),e.rotation.x=.097+l*.33-f*.32,r.rotation.y=.106*Math.sin(o),a.forEach((d,u)=>{d.rotation.x=-.43-l*2.1+.224*Math.cos(o*3+u),d.rotation.z=(u?1:-1)*.49})},t}function Gl(n,t=!1,e=!1,i=0){return n==="fiend"?Ip():n==="wraith"||n==="shade"?cv(n):Up(n,t,e,i,{equip:ku,shield:zu,wing:av})}var{sin:Me,cos:xi}=Math;function lv(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fff"),e.addColorStop(.128,"#fffe"),e.addColorStop(.3,"#fff7"),e.addColorStop(1,"#fff0"),t.fillStyle=e,t.fillRect(0,0,128,128),new Jr(n)}var Op=lv();function Yn(n,t,e,i,r,s){let a=new ko(new Xs({map:Op,color:s,blending:es,transparent:!0,depthWrite:!1}));return a.material.userData.keep=!0,a.position.set(t,e,i),a.scale.set(r,r,r),n.add(a),a}var Bn=(n,t,e,i,r=0)=>n.position.set(e,qt(t,e,i)+r,-i);function Bp(n){let t=new Ll({canvas:n,antialias:!0,powerPreference:"high-performance"});t.shadowMap.type=na;let e=t.getContext(),i=e.getExtension("WEBGL_debug_renderer_info"),r=i&&/SwiftShader|llvmpipe|software/i.test(e.getParameter(i.UNMASKED_RENDERER_WEBGL));t.shadowMap.enabled=!r;let s=new Zr,a=new Mn(68,1,.052,490),o=Cp(t,r),c=[-1,1].map(it=>{let et=new Qr(16746283,0,7);return et.position.set(3.04*it,2.99,-15),s.add(et),et}),l=Sp(s),h=ot(s),f=ot(s),d=ot(s),u=ot(a);s.add(a);let g=new Qr(16760686,6,7);s.add(g);let x=new Qr(16741934,5,7);s.add(x);let m=Yn(s,0,0,0,1,16765814),p=ot(s);Pt(p,"gem",16761670,0,0,0,.142,.277,.142),Yn(p,0,0,0,1.33,16755266);let _=ot(s);Pt(_,"ring",16766825,0,0,0,.32);for(let it=0;it<8;it++)Pt(_,"gem",16761411,0,0,0,.056,.417,.04).rotation.z=it*.785;Yn(_,0,0,0,1.95,16757542);let b=Array.from({length:48},()=>Yn(s,0,0,0,.23,16761974)),y=new Ye,A=new Float32Array(600*6);y.setAttribute("position",new xn(A,3));let E=new Vo(y,new Ys({color:13362428,transparent:!0,opacity:.46,depthWrite:!1}));E.frustumCulled=!1,s.add(E);let R=new ye(new Kr(.73,.762,58,1,.14,2.36),new Ni({side:cn,color:16772533,transparent:!0,blending:es,depthWrite:!1}));a.add(R);let D=Yn(s,0,0,0,2,16758073),w=Array.from({length:24},()=>Yn(s,0,0,0,.19,16764997)),v=Gn(s,0,0,0,1),P=Gn(s,0,0,0,1),N=-1,B=Array.from({length:3},()=>Yn(s,0,0,0,.48,16733974)),H=[];for(let it=0;it<13;it++){let et=ot(s);for(let Re of[-1,1])ht(et,1712164,Re*.38,0,0,.8,.055,.26);H.push(et)}let q,X,W,G,lt,pt,St="",ee="",Mt=0,Ce=0,jt=0,J=0,j=0,xt=0,kt=0,Dt=0,re=0,sn=0,L=Array.from({length:3},()=>{let it=new ye(new nn(2.4,1.65),new Ni({map:Op,transparent:!0,color:525579,opacity:.93,depthWrite:!1}));return it.rotation.x=-Math.PI/2,s.add(it),it}),Oe=0,Kt=ot(s);for(let it=-6;it<=6;it++)xe(Kt,2630186,.37*it,2.39,0,.063,5.64);for(let it=0;it<4;it++)ht(Kt,5720375,0,1.372*it,0,5,.18,.152);ht(Kt,11565865,0,1.44,.155,.54,.73,.123),te(Kt,.41);let Zt=ot(s);for(let it=0;it<13;it++){let et=Yn(Zt,it*6-36,25+Math.sin(it)*10,-142,9,16773013);et.scale.set(12,77,1),et.material.opacity=.36}let At=new ye(new Kr(.86,1,64),new Ni({color:16747041,blending:es,transparent:!0,side:cn,depthWrite:!1}));s.add(At),At.rotation.x=-Math.PI/2;let be=new ye(new Kr(1.02,1.075,48),new Ni({color:16767618,side:cn,transparent:!0,depthWrite:!1}));be.rotation.x=-Math.PI/2,s.add(be);let Lt=ot(s),se=ot(s),Ke=new ye(new nn(11.92,2.92,32,6),new an({transparent:!0,depthWrite:!1,uniforms:{progress:{value:0}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;uniform float progress;
    void main(){float r=abs(st.y-.5)*2.;float rim=smoothstep(.91,.96,r);
    float ahead=smoothstep(.0,.04,progress-r);
    gl_FragColor=vec4(1.,.153,.016,.084+rim*.63+ahead*.35);
    #include <colorspace_fragment>
    }`}));Ke.geometry.rotateX(-Math.PI/2),s.add(Ke);let en=0;for(let it=0;it<7;it++){let et=ot(se);xe(et,8212006,0,0,0,.019,1.3),Pt(et,"cone",12171181,0,.71,0,.06,.21),Yn(et,0,-.59,0,.36,16739095),et.rotation.z=-2.5}let C=Array.from({length:26},(it,et)=>{let Re=Yn(Lt,Math.sin(et*73)*17,Math.cos(et*3.5)*22+24,-109,1.45,16768134);return Re.material.opacity=.94,Re}),M=ot(s);Xt(M,9724726,0,0,0,.43,.38,.37);for(let it of[-.19,.19])Pt(M,"ring",4531225,it,0,0,.366).rotation.y=1.57;let k=new I,$=new I,nt=new I,Z=new I;function Nt(){let it=innerWidth,et=innerHeight;a.aspect=it/et,a.fov=it<et?81:66,a.updateProjectionMatrix(),t.setPixelRatio(Math.min(devicePixelRatio,1.45,Math.sqrt((r?508e3:216e4)/(it*et)))),t.setSize(it,et,!1)}Nt(),addEventListener("resize",Nt);let ct=np(s),Rt=ep(s),Bt=Yn(ct,0,1,0,6.18,16768104);Bt.material.opacity=.67;let at,_t,Yt=-1,Ut=[],mt=[],Vt,U,tt,ut=0,wt=ot(s);function st(it){hs(wt),tt=null,U=it.source||it;let et=(Re,le,ft)=>{let dt=Gl(Re);return Bn(dt,it.c,le,ft),wt.add(dt),dt};if(Ut=pe[it.c].steps.map(Re=>!["sage","friend","rich","keeper","angel","hope","giant"].includes(Re.kind)||it.c>6&&Re.kind==="hope"?null:et(Re.kind,Re.x,Re.d)),Vt=it.party?et(it.party,it.x+1.48,it.d-.8):null,mt=[],it.c===6||it.c===0){let Re=it.c===6;for(let le=0;le<(Re?10:4);le++){let ft=(le%2?1:-1)*(Re?7:le===1||le===2?2.93:3.57),dt=Re?9+le*9:1.45+le*3.61,Se=et(["rich","keeper","friend","hope"][le%4],ft,dt);Se.userData.station=dt,mt.push(Se)}}if(it.c===2)for(let Re of[4.57,7.53])mt.push(et("friend",Re,66));it.c===8&&mt.push(et("giant",6,66))}let K=new Map,It={x:0,d:0,kind:"trail"},ne;function Be(it){ne=it;let et=Vn(it),Re=r||navigator.deviceMemory<=4||matchMedia("(pointer: coarse)").matches,le=et.d>61||et.d>51&&K.has(et.c+1),ft=Re?[et.c+(le?1:-1)]:[et.c-1,et.c+1];for(let[ge,Ue]of K)ge!==et.c&&!ft.includes(ge)&&(hs(Ue.root),h.remove(Ue.root),K.delete(ge));for(let ge of[et.c,...ft])if(pe[ge]){if(!K.has(ge)){let Ue=ot(h),we=wp(Ue,ge,r),pn=Ap(Ue,ge,qt,Yn);K.set(ge,{root:Ue,world:we,updateProps:pn})}K.get(ge).root.position.z=(et.c-ge)*Ve}if(q=K.get(et.c).world,St!==et.c&&(St=et.c,ee="",Bn(_,et.c,us(et.c).x,us(et.c).d,1.3),U!==it&&l(a,0,ao(it),0)),U!==it||Yt!==et.c){if(re=jt=xt=kt=J=Dt=j=0,U!==it&&!q.canWalk(et.x,et.d))t:for(let ge=.42;ge<26;ge+=.42)for(let Ue=0;Ue<24;Ue++){let we=et.x+ge*xi(Ue*Math.PI/12),pn=et.d+ge*Me(Ue*Math.PI/12);if(Math.abs(we)<=23&&pn>=-4&&pn<=106&&q.canWalk(we,pn)){it.x=we,it.d=pn+Pi(it,et.c);break t}}st(et),Yt=et.c,ee="",at=_t=null}let dt=De(et)||It,Se=[et.c,et.i,et.weapon,et.battle?.disarmed,et.finished].join("-");if(Se===ee)return;ee=Se;let Le=[et.weapon,et.freed,et.bag.includes(4)].join("-");if(Le!==at){at=Le,hs(d),hs(u);let ge=et.bag.includes(4);X=Gl("hero",ge,!et.freed,et.weapon),d.add(X);let Ue=ot(u),we=ku(Ue,et.weapon);we.rotation.y=Math.PI,et.weapon===2&&(we.rotation.x=.23),Fp(Ue),lt=Ue,pt=ge?zu(u):null}if(_t!==dt){if(_t=dt,W&&W.parent===f&&W.userData.flying&&(tt=W,ut=0,wt.add(W)),hs(f),et.source&&(It.d=et.c<it.c?129:-17),!Vt&&et.party&&(Vt=Ut[et.i-1]),Vt&&!et.party&&(tt=Vt,Vt=null,ut=0),W=et.source?null:kn[dt.kind]?Gl(dt.kind):dt.kind==="hope"&&Vt?Vt:Ut[et.i],kn[dt.kind]){f.add(W);for(let ge of[-1,1]){let Ue=Yn(W.children[0].children[1],ge*(dt.kind==="fiend"?.125:.081),dt.kind==="fiend"?.087:.056,dt.kind==="fiend"?.334:.19,.193,dt.kind==="fiend"?16737543:8574719);Ue.material.depthTest=!1}}if(kn[dt.kind]&&dt.kind!=="fiend"){let ge=et.c===10?10368132:dt.kind==="wraith"?6445741:2655384;W.traverse(we=>{we.isMesh&&(we.material.emissive.set(ge),we.material.emissiveIntensity=.33)});let Ue=ot(W.children[0]);if(dt.kind==="wraith")for(let we=0;we<7;we++){let pn=we*.56-1.68,hr=Pt(Ue,"gem",12302847,Math.sin(pn)*.647,1.7+xi(pn)*.65,-.24,.078,.32,.066);hr.rotation.z=-pn}et.c===10&&Pt(Ue,"ring",16437996,0,1.66,-.32,.54);for(let we=0;we<11;we++){let pn=we*2.4,hr=Me(pn)*.29;Pt(Ue,"cone",ge,hr,.37,-.18+xi(pn)*.19,.19,1.64+Me(we)*.36).rotation.z=Math.PI+hr}te(Ue,.14),Yn(W,0,.99,0,2.46,ge)}Kt.visible=dt.kind==="lock",Bn(Kt,et.c,dt.x,dt.d),Zt.visible=et.c===11,et.finished||(Oe=0),G=Vt===W?null:Vt}}let ve=1,wn=0;function si(it,et){it==="perfect"&&(wn=1,it="block"),it==="strike"&&(ve*=-1),it==="heavy"&&(ve=1),it==="finishBlow"&&(wn=1),it==="won"&&W&&(W.userData.flying=!0),(it==="heavy"||it==="strike")&&(jt=1),it==="hurt"&&(J=1),it==="enemy"&&(xt=1,N=et,et===1&&(Dt=1,nt.copy(W.position),nt.y+=1.59,Z.copy(d.position),Z.y+=1.41)),(it==="hit"||it==="block"||it==="heal"||it==="seal"||it==="armor"||it==="free")&&(kt=1,it==="hit"?(j=1,$.copy(W.position),$.y+=1.55):($.copy(a.position),$.addScaledVector(a.getWorldDirection(new I),1.43)),k.copy($)),it==="free"&&(re=1,M.position.copy(d.position),M.position.y+=1.2),it==="chapter"&&(N=-1,sn=.68,re=0,xt=0,Dt=0)}function Aa(it,et,Re,le){Be(it);let ft=Vn(it),dt=ft.c,Se=ft.battle,Le=De(ft)||It,ge=Se||Le,Ue=Ze(ge,ft),we=(Y,Q)=>Math.max(0,Y-et*Q);Mt+=et,Ce+=et*(Re?1:0),jt=we(jt,2.29),J=we(J,2.8),j=we(j,3),xt=we(xt,1.8),kt=we(kt,1.59),Dt=we(Dt,3.1),re=we(re,.44),sn=we(sn,.71),wn=we(wn,2.66);let pn=ft.finished?"\u6668\u8F89":ao(it),hr=pn==="\u98CE\u66B4",nh=hr&&ft.weatherTime%9.7<.19;l(a,Mt,pn,nh?2.1:0),q.update(Mt,ft.d);for(let[Y,Q]of K)Q.updateProps({...ft,d:ft.d+(ft.c-Y)*Ve},Mt);let Or=q.openGate?.(et,!!le||ft.i>0||!!ft.source||ft.d>14);Rt.visible=dt===10&&ft.i===1,Rt.visible&&(Bn(Rt,dt,ft.x,ft.d),Rt.rotation.y=Me(Mt)*.055),ct.visible=!!tt&&dt===6,Bn(d,dt,ft.x,ft.d),Ms(ft)&&(d.position.y=Vl(ft.d,qt)),d.rotation.y=Math.PI-ft.yaw,d.visible=ft.third;let S=ft.yaw,F=Re?1:0,z=ft.guard>0?1:0,V=ft.battle?.disarmed;X.userData.pose(Mt,F,jt,z,J),X.rotation.x=V?.87:0;let O=d.position.y,rt=kn[Le.kind],gt=le&&W,Tt=gt&&!rt&&Le.kind!=="giant"&&!(dt===2&&Le.kind==="friend"),Et=gt?Math.max(0,(rt?4.33:Le.kind==="giant"?6:2.1)-Ue):ft.third&&!le?4.3:0,zt=Et;for(let Y=.4;Y<Et;Y+=.36)if(!q.canWalk(ft.x-Me(S)*Y,ft.d-xi(S)*Y)){zt=Y-.34;break}(le||zt<1.15)&&(d.visible=!1);let Jt=ft.x-Me(S)*zt,Ht=ft.d-xi(S)*zt,fe=O+1.62+Me(Ce*11)*.036+zt*.26;if(a.position.set(Jt,Math.max(qt(dt,Jt,Ht)+.55,fe-(V?.67:0)-ft.dash*.36),-Ht),a.rotation.order="YXZ",a.rotation.set((le&&W&&!kn[Le.kind]&&Le.kind!=="giant"?-.177:ft.pitch)-zt*.064-(V?.16:0)+J*.073,-S,J*.06+Me(Ce*5.5)*.006+jt*.039),gt){let Y=rt?1.86:Le.kind==="giant"?3:1.22;a.rotation.x=Math.atan2(qt(dt,ge.x,ge.d)+Y-a.position.y,Ue+zt)}else Se&&!ft.third&&!V&&(a.rotation.x+=ce((3.7-Ue)*.15,0,.31)+(Le.kind==="fiend"?.126:.01));if(le&&Le.kind==="arch"&&(dt===1?(a.position.set(-1.32,qt(dt,-2,14)+1.54,-9.56-Or*1.91),a.lookAt(-2,qt(dt,-2,14)+2.14-Or*.94,-15)):a.rotation.x=.71),re&&dt===2&&!le&&!Re){let Y=qt(dt,0,25);a.position.set(-4.5,Y+1.29,-21),a.lookAt(0,Y+.73,-24),d.visible=!0}if(ct.visible&&!Re&&!le&&ut<2.47){let Y=tt.position;a.position.set(Y.x-4.62,qt(dt,0,73)+1.349,-67.8),a.lookAt(Y.x,Y.y+.852,Y.z),d.visible=!1}if(le&&Le.kind==="fire"&&dt===1&&(a.position.set(4.96,qt(dt,4,74)+1.56,-77.23),a.lookAt(4.06,qt(dt,4,74)+.87,-75.41)),le&&Le.kind==="glass"&&(a.position.set(0,qt(dt,0,72)+4.31,-72),a.lookAt(0,qt(dt,0,127)+24,-131)),Tt){Rt.visible=!1,W===Vt&&Bn(W,dt,Le.x,Le.d);let Y=W.position,Q=S+.156+.038*Me(Mt*.6);a.position.set(Y.x-Me(Q)*1.296,Y.y+1.615,Y.z+xi(Q)*1.296),a.lookAt(Y.x,Y.y+(a.aspect<1?1.415:1.487),Y.z)}if(Lt.visible=ft.finished,ft.finished){C.forEach(($t,he)=>$t.position.set(Math.sin(Mt*.37+he*53)*27,9+(he*3.8+Mt*4)%36,-73+Math.sin(he*62)*17)),Oe+=et;let Y=Math.min(1,Oe/6),Q=Y*Y*(3-2*Y);a.position.set(-23*Q+Math.sin(Oe*.16)*3,9+Q*33,-81+Q*55),a.lookAt(0,26+Q*2,-124),s.fog.density=.0056}a.fov=ft.finished?53:(le&&W?Tt?a.aspect<1?46:35:a.aspect<1?64:55:a.aspect<1?81:66)+ft.dash*16+sn*14,a.fov-=wn*5.7,le&&Le.kind==="glass"&&(a.fov=28),a.updateProjectionMatrix(),u.visible=!le&&!ft.third&&!V&&!ft.finished,!Re&&(re&&dt===2||ct.visible&&ut<2.47)&&(u.visible=!1);let Ie=Math.min(a.aspect,1),je=ft.weapon===2,Pe=Me(jt*Math.PI);if(lt.position.set(.39*Ie+Me(Ce*6)*.014-Pe*(ve===1?.42:.21),-.31+xi(Ce*11)*.016+Pe*.19,-.613),lt.rotation.set((je?-.14:ft.weapon?-.87:-.92)-Pe*1.33,-.18,.03-Pe*.96*ve+.11*Me(jt*6)),lt.scale.setScalar(je?.96:.71),pt&&(pt.position.set((-.49+.35*z)*Ie,-.445+.27*z,-.69),pt.rotation.y=.58-.43*z,pt.scale.setScalar(.796)),R.visible=jt>0,R.position.set(0,-.14,-1.28),R.rotation.z=(jt*2.5-1.7)*ve,R.rotation.x=.83,R.material.opacity=Pe*.89,g.position.copy(a.position),g.position.y+=.93,Tt&&(g.position.copy(a.position),g.position.y+=.46,g.position.x+=.49),g.intensity=Tt?4.7:3.25,W){let Y=dt===1&&ft.i===1&&!le?ce((ft.weatherTime-(ft.gateTime??-30))/3.9,0,1):1;W!==Vt&&Bn(W,dt,ge.x-(1-Y)*5.17,ge.d-(1-Y)*14.04),W.rotation.y=Y<1?2.79:Ei(ft,ge)*-1,W.userData.pose(Mt,Y<1||Se&&!ft.turn&&Ue>2.7?1:0,Se&&Se.timer<.63?.61:xt,0,j,le)}let Te=Se?.aim,Gt=Se?.intent===1?ce(1-Se.timer,0,1):0;if(v.visible=!!W&&Le.kind==="fiend",v.visible){let Y=W.userData.muzzle.getWorldPosition(new I);v.position.copy(Y);let Q=.238+Gt*.52+Me(Mt*13)*.036;v.scale.set(Q*1.4,Q,1),v.position.y+=.084,x.color.setHex(16726789)}else x.color.setHex(16741934);if(P.visible=!!Te&&Se.intent===1&&Se.timer<.54&&!Se.disarmed,P.visible){let Y=ce(1-Se.timer/.54,0,1);v.visible?P.position.copy(v.position):P.position.copy(W.position).y+=1.5,P.position.lerp(new I(Te.x,qt(dt,Te.x,Te.d)+1.34,-Te.d),Y),P.scale.set(.85,1.29,1)}if(At.visible=!!Se&&xt>0&&N===2,At.visible&&(At.scale.setScalar(6*(1-xt)),At.material.opacity=xt*.78,Bn(At,dt,Se.x,Se.d,.19)),tt&&(ut+=et,tt.position.y+=et*(2+ut*3),tt.position.z-=et*6,dt===6?(ct.position.copy(tt.position),ct.position.y-=.195):tt.rotation.y+=et*.86,tt.userData.pose(Mt,0,.36),ut>5&&(hs(tt),wt.remove(tt),tt=null)),G){let Y=G.position,Q=ft.x+1.52*xi(S)-Y.x,$t=-ft.d+1.52*Me(S)-Y.z,oe=Math.hypot(Q,$t)<1.24?0:Math.min(1,et*5),rn=Y.x+Q*oe,vi=Y.z+$t*oe;q.canWalk(rn,-vi)?(Y.x=rn,Y.z=vi):(Y.x+=(ft.x-Y.x)*oe,Y.z+=(-ft.d-Y.z)*oe),Y.y=qt(dt,Y.x,-Y.z),G.rotation.y=oe?Math.atan2(Q,$t):Math.PI-S,G.userData.pose(Mt+.61,oe?1:0)}for(let[Y,Q]of Ut.entries()){if(!Q||Q===Vt||Q===tt)continue;let $t=pe[dt].steps[Y];if(dt===2&&$t.kind==="friend"){Q.rotation.x=-1.48,Q.position.y=qt(dt,$t.x,$t.d)+.222;continue}if(dt===1&&Y===1&&ft.i===0){Bn(Q,dt,-2.17,16.63-Or*1.67),Q.rotation.y=.14,Q.userData.pose(Mt,le&&Or<1?.69:0,0,Or,0,le);continue}if(Q===W)continue;if(Y<ft.i&&$t.x===0&&$t.kind!=="giant"){let oe=Math.max(-1.66,Q.position.x-et*1.85);Bn(Q,dt,oe,$t.d),Q.rotation.y=oe>-1.66?-1.57:Math.atan2(ft.x-oe,$t.d-ft.d),Q.userData.pose(Mt+Y,oe>-1.66?1:0);continue}let he=0;if(dt===0&&Y===1&&ft.i>=2){let oe=ft.i>2||ft.d>39||Q.userData.retreat;Q.userData.retreat=oe;let rn=(oe?2:ft.x+1.34)-Q.position.x,vi=(oe?-22:-ft.d-1.2)-Q.position.z;if(Math.hypot(rn,vi)>.69){Q.rotation.y=Math.atan2(rn,vi);let Ii=Math.min(1,et*(oe?5.83:5.16)/Math.hypot(rn,vi));Q.position.x+=Ii*rn,Q.position.z+=Ii*vi,Q.position.y=qt(dt,Q.position.x,-Q.position.z),he=1}}he||(Q.rotation.y=Ze(ft,$t)<7?-Ei(ft,$t):.64*Me(Mt*.461+Y)),Q.userData.pose(Mt+Y,he)}if(W===Vt&&W){let Y=new I(Le.x,qt(dt,Le.x,Le.d),-Le.d),Q=W.position.distanceTo(Y),$t=le||Q<.02?1:Math.min(1,et*6.43/Q);$t<1&&(W.rotation.y=Math.atan2(Y.x-W.position.x,Y.z-W.position.z),W.userData.pose(Mt,1)),W.position.lerp(Y,$t),W.position.y=qt(dt,W.position.x,-W.position.z)}for(let Y of mt){let Q=Y.userData.station;if(dt===8)Y.position.x=6+2*Me(Mt*.7),Y.position.z=-64-3.5*Me(Mt*.7),Y.rotation.y=Me(Mt*.7)*1.38;else if(dt===2)Y.rotation.x=-1.46,Y.position.y=qt(dt,Y.position.x,66)+.24;else{let $t=Q+Mt*.53,he=Q+1.19*Me($t);Y.position.z=-he,Y.position.y=qt(dt,Y.position.x,he),Y.rotation.y=Math.atan2(-Math.sign(Y.position.x)*.38,-xi($t))}Y.userData.pose(Mt+Y.position.x,dt===8?.74:dt===2?0:.33)}let Qe=Le.kind==="giant"?5:W?kn[Le.kind]?3.69:2.47:1.83,de=Kn(it),on=de&&!Se?{x:de.x,d:de.d-Pi(it,ft.c)}:Fn(ft)||ge,_i=!Se&&!de&&(ft.source||ft.pack.quiet);be.visible=!_i&&!de&&on!==ge&&!le,be.visible&&(Bn(be,dt,on.x,on.d,.22),dt===11&&(be.position.y=-.073),be.material.opacity=.7+.26*Me(Mt*3)),Bn(p,dt,on.x,on.d,(be.visible?dt===11?1.79:.88:Qe)+.113*Me(Mt*3)),p.rotation.y=Mt*2,p.scale.setScalar(ce(Ue*.044,.24,1)),p.visible=!_i&&!le&&!Se&&!ft.finished&&!(ct.visible&&ut<2.47),_.visible=!le&&!ft.seals.includes(dt),_.rotation.y=Mt*1.6,_.rotation.z=Mt*.24,Bn(m,dt,on.x,on.d,be.visible&&dt===11?1.27:Se?1.83:.3),m.visible=!_i&&!le&&!Se,m.scale.setScalar(Le.kind==="fire"?4+Me(Mt*13):Se?1.23:1.13),m.material.color.set(Se?16724749:16760912),x.position.copy(m.position),x.position.y+=.7,x.intensity=Tt?0:Le.kind==="fire"?15+Me(Mt*13)*4:Se?8:3,_i&&(x.intensity=0),v.visible&&(x.position.copy(v.position),x.position.z+=.44,x.intensity=1.67+Me(Mt*14)*.41+Gt*8.9),re&&(M.position.z+=et*(2+5*(1-re)),M.position.y=qt(dt,M.position.x,-M.position.z)+.35,M.rotation.x=Mt*4,M.scale.setScalar(Math.min(1,re*3))),M.visible=!!re;for(let Y=0;Y<H.length;Y++){let Q=H[Y];Q.position.set(24*Me(Y*2.4+Mt*.13)+8,14+Me(Y*3)*5+dt%4*3,-64+12*xi(Mt*.13+Y*2.4)),Q.rotation.y=Mt*.13+Y*2.4,Q.children.forEach(($t,he)=>$t.rotation.z=(he?1:-1)*Me(4*Mt+Y)*.51)}let Xe=fa(ft);if(Ke.visible=!!Xe&&Xe.until>=0&&!le,se.visible=!!Xe&&Xe.until<.74&&!le,Xe){if(en!==Xe.d){en=Xe.d;let Y=Ke.geometry.attributes.position;for(let Q=0;Q<Y.count;Q++)Y.setY(Q,qt(1,Y.getX(Q)-2,Xe.d-Y.getZ(Q))+.043);Y.needsUpdate=!0,Ke.position.set(-2,0,-Xe.d)}Ke.material.uniforms.progress.value=ce(1-Xe.until/1.61,0,1),se.children.forEach((Y,Q)=>{let $t=-7.1+1.7*Q,he=Xe.d+Me(Q*17)*.71,oe=ce(Xe.until/.74,0,1);Y.position.set($t-oe*7,qt(dt,$t,he)+.413+oe*9,-he)})}if(E.visible=Er.value>.045,E.material.opacity=Er.value*.47,E.visible){for(let Y=0;Y<600;Y++){let Q=6*Y,$t=ft.x+Me(Y*33.7)*10,he=a.position.y+8-(Mt*16+Y*5.23)%14,oe=-ft.d+xi(Y*13.72)*10;A.set([$t,he,oe,$t+.08*Hi.value,he-.41,oe],Q)}y.attributes.position.needsUpdate=!0}b.forEach((Y,Q)=>{let $t=Me(Q*57.1)*22+Me(Q+Mt),he=(Q*16.3+Mt*.48-ft.d+1200)%30+ft.d-10;Bn(Y,dt,$t,he,1.61+1.38*Me(Mt*.62+Q*235)),Y.material.opacity=.74+.26*Me(Mt*2+Q)}),D.visible=kt>0,D.position.copy(k),D.material.opacity=kt,D.material.color.set(ft.weapon===2?9101311:16758073),ft.weapon===2&&jt>0?(R.material.color.set(8448767),R.rotation.x=0,R.rotation.z=Mt*13):R.material.color.set(16772533),w.forEach((Y,Q)=>{Y.visible=kt>0,Y.position.copy(k),Y.position.x+=Me(Q*62)*(1-kt)*2.58,Y.position.z+=xi(Q*83)*(1-kt)*1.51,Y.position.y+=(1-kt)*(Me(Q*51)*1.94+kt*3-1),Y.material.opacity=kt}),B.forEach((Y,Q)=>{Y.visible=!!Dt&&ft.turn,Y.position.lerpVectors(Z,nt,Dt),Y.position.x+=(Q-1)*.42}),[d,W,G].forEach((Y,Q)=>{let $t=L[Q];if($t.visible=!!Y&&Y.visible,$t.visible){let{x:he,z:oe}=Y.position;Bn($t,dt,he,-oe,.043),$t.scale.setScalar(Y.scale.x),$t.rotation.set(-Math.PI/2+Math.atan(qt(dt,he,-oe+.5)-qt(dt,he,-oe-.5)),0,Math.atan(qt(dt,he+.5,-oe)-qt(dt,he-.5,-oe)),"ZXY")}}),c.forEach((Y,Q)=>Y.intensity=dt===0?18+2*Math.sin(Mt*14+Q)+Math.sin(Mt*25):0),o(s,a,Tt,Math.max(wn,J,j))}return{resize:Nt,stage:Be,draw:Aa,trigger:si,canWalk:(it,et)=>{let Re=qe(ne,et);return K.get(Re)?.world.canWalk(it,et-Pi(ne,Re))??!0}}}function kp(n,t,e){let i=(c,l)=>{let h=l+n.c*Ve,f=h-5*Ve;return f>-12&&f<119&&Math.abs(c)>4.89&&Math.abs(c)<16.4&&Math.min(Math.abs(f-32),Math.abs(f-78))>1.84||h>3*Ve+80&&h<3*Ve+91&&Math.abs(c)>2.2&&Math.abs(c)<12.3?!0:h>39.7&&h<64.3&&Math.abs(c)>2.22&&Math.abs(c)<18.33&&!(mn(n,rh)&&Math.abs(c-12)<1.21)},r=n.pack&&!i(n.x,n.d)&&!i(t.x,t.d);function s(c,l){let h=Math.ceil(Ze(c,l)*3);for(let f=1;f<=h;f++){let d=c.x+(l.x-c.x)*f/h,u=c.d+(l.d-c.d)*f/h;if(r&&i(d,u)||!e(d,u)||!e(d,u-(l.d-c.d)/h))return!1}return!0}if(s(n,t))return[t];let a=[{x:n.x,d:n.d,cost:0}],o=new Set;for(;a.length;){let c=a.pop();if(Ze(c,t)<(t.kind==="mill"?2.63:2.37)){let l=c,h=[t];for(;l.parent;)s(l.parent,h[0])||h.unshift(l),l=l.parent;return h}for(let[l,h]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let f={x:c.x+l,d:c.d+h,parent:c},d=Math.round(f.x)+","+Math.round(f.d);if(o.has(d)||Math.abs(f.x)>53||f.d<Math.min(n.d,t.d)-32||f.d>Math.max(n.d,t.d)+32||!s(c,f))continue;o.add(d),f.cost=c.cost+Math.hypot(l,h),f.rank=f.cost+Ze(f,t)*1.16;let u=0,g=a.length;for(;u<g;){let x=u+g>>1;a[x].rank>f.rank?u=x+1:g=x}a.splice(u,0,f)}}return[t]}var hv={cross:"M10 2h4v6h6v4h-6v10h-4V12H4V8h6z",back:"M21 12H3m8-8-8 8 8 8",arrow:"M2 12h19m-7-7 7 7-7 7",close:"M5 5l14 14M5 19 19 5",menu:"M3 5h18M3 12h18M3 19h18",sound:"M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",mute:"M3 9h4l6-5v16l-6-5H3zM16 9l6 6m0-6-6 6",book:"M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15M6 9l3 1M6 13l3 1",bag:"M8 5V3h8v2M4 12V9q0-4 5-4h6q5 0 5 4v10q0 3-3 3H7q-3 0-3-3zM4 9l8 4 8-4M10 13v3h4v-3M8 18v3M16 18v3",save:"M4 4l14-1q4-1 4 5h-4v11H7V8Q7 4 4 4T1 8h6m11 11q0 3-3 3H5q-3 0-3-6h12q0 6 3 6M10 8h5m-5 4h5",sword:"M3 21l6-6m-4-3 7 7m-5-5L17 3l5-1-1 5-11 10",shield:"M3 5q6 0 9-3 3 3 9 3 0 13-9 17Q3 18 3 5zM12 6v12M8 10h8",eye:"M1 12Q12-4 23 12 12 28 1 12ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",compass:"M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M16 6l-2 8-6 4 2-8z",bread:"M2 14Q0 6 12 6t10 8l-1 4H3zM7 7l2 5m3-6 2 5m2-5 2 4",leaf:"M3 21 15 9M6 18Q-1 7 21 3 20 23 6 18Z",dash:"M3 7h6M2 12h6m-5 5h6m2-13 10 8-10 8 4-8z",heavy:"M12 1 14 9 22 12 14 14 12 23 9 14 1 12 9 9zM5 4l1 2m12 12 2 2M20 4l-2 2M5 20l1-2",staff:"M6 22l9-16-1-3 5-1 2 3-5 5m-6 1 4 2",turn:"M3 6h17l-4-4m5 16H4l4 4M3 6v5m18 7v-5"},Xi=n=>'<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="'+hv[n]+'"/></svg></i>';var Fe,Dr,Wu,ql,Yl,ba,zp="",Vp=0,lo=!1;function Gp(){if(!window.AudioContext)return;if(Fe){Fe.resume().catch(()=>{});return}Fe=new AudioContext,Dr=Fe.createGain(),Dr.gain.value=.54;let n=Fe.createDynamicsCompressor();Dr.connect(n).connect(Fe.destination);let t=(r,s)=>{let a=Fe.createBuffer(2,Fe.sampleRate*r,Fe.sampleRate);for(let o=0;o<2;o++){let c=a.getChannelData(o);for(let l=0;l<c.length;l++)c[l]=(Math.random()*2-1)*(1-l/c.length)**s}return a};Wu=t(2,0),ql=Fe.createConvolver(),ql.buffer=t(2.7,3.6);let e=Fe.createGain();e.gain.value=.236,ql.connect(e).connect(Dr);let i=Fe.createBufferSource();i.buffer=Wu,i.loop=!0,ba=Fe.createBiquadFilter(),ba.type="lowpass",ba.frequency.value=400,Yl=Fe.createGain(),Yl.gain.value=.05,i.connect(ba).connect(Yl).connect(Dr),i.start()}function Wp(){return lo=!lo,Fe&&Dr.gain.setTargetAtTime(lo?0:.54,Fe.currentTime,.03),lo}function _e(n,t,e,i="sine",r=0,s=.012,a=n,o=0){let c=Fe.currentTime+r,l=Fe.createGain(),h=i==="air"?Fe.createBufferSource():Fe.createOscillator(),f=h;if(i==="air"){h.buffer=Wu;let u=Fe.createBiquadFilter();u.type="bandpass",u.Q.value=.7,f=h.connect(u)}else h.type=i;f.frequency.setValueAtTime(n,c),f.frequency.exponentialRampToValueAtTime(a,c+t),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(e,c+s),l.gain.exponentialRampToValueAtTime(1e-4,c+t);let d=Fe.createStereoPanner();d.pan.value=o,f.connect(l).connect(d),d.connect(ql),d.connect(Dr),h.start(c),h.stop(c+t+.02)}function ps(n,t,e=0){for(let[i,r]of[[1,1],[2,.49],[2.99,.2],[4.15,.081],[6.82,.034]])_e(n*i,2.37/Math.sqrt(i),t*r,"sine",e,.006)}function vn(n){if(!(!Fe||lo))switch(n){case"knock":for(let t of[0,.169,.33])_e(194,.38,.53,"triangle",t,.004,99),_e(694,.19,.39,"air",t,.008,116);_e(410,.89,.18,"air",.37,.11,176),_e(127,.72,.049,"sawtooth",.48,.091,79);break;case"arrows":for(let t=0;t<7;t++)_e(3750-t*154,.73,.151,"air",t*.009,.203,487,-.92+t*.27),_e(317,.27,.186,"air",.72+t*.01,.006,53,-.92+t*.27);break;case"perfect":ps(1280,.14),_e(4117,.78,.36,"air",.008,.005,537),_e(180,.65,.42,"sine",0,.04,42);break;case"finishBlow":_e(78,.89,.58,"sine",0,.02,24),_e(974,.61,.48,"air",0,.037,62);break;case"strike":case"heavy":case"dash":_e(540,.42,.34,"air",0,.11,3400),_e(280,.36,.16,"triangle",.02,.062,46),n==="heavy"&&ps(659,.08,.14);break;case"hurt":case"hit":case"enemy":case"fall":case"fight":if(_e(131,.41,.47,"sine",0,.009,28),_e(1854,.28,.46,"air",0,.009,140),n==="fight"||n==="enemy")for(let t of[74,76,112])_e(t,1.31,.091,"sawtooth",.02,.13,32);break;case"block":case"armor":case"unlock":ps(865,.23),ps(1256,.11,.06),_e(2596,.25,.32,"air");break;case"charge":case"roar":for(let t of[49,51,69,97])_e(t,1.15,.094,"sawtooth",0,.144,27);_e(317,1.27,.64,"air",0,.24,107);break;case"step":ps(392,.065),_e(530,.41,.14,"air",0,.032,146);break;case"timber":for(let t of[0,.135,.32])_e(135,.16,.19,"triangle",t,.004,77),_e(730,.19,.14,"air",t,.004,231);break;case"mill":for(let t=0;t<4;t++)_e(430,.4,.32,"air",t*.19,.053,75);break;case"water":_e(1400,.81,.12,"air",0,.12,2150);for(let t=0;t<5;t++)_e(494+t*109,.16,.053,"sine",t*.116,.014,810+t*153);break;case"toll":for(let t of[0,1.74,3.72])ps(98,.162,t);break;case"thunder":_e(138,1.91,.57,"air",0,.07,42),_e(84,2,.25,"sine",.15,.19,27);break;case"end":case"free":case"won":case"seal":case"heal":case"chapter":[293.66,440,587,740,880].forEach((t,e)=>ps(t,.096,e*.133));break;case"death":_e(174,3,.23,"triangle",0,.03,54);break;default:_e(480,.083,.084,"air"),_e(392,.23,.053,"sine",.02)}}function Xu(n,t,e,i=!1){if(!Fe||lo)return;let r=Fe.currentTime,s=!!n?.battle,a=s||[5,8].includes(n?.c);if(e&&r>Vp){let h=n.c===11&&Math.abs(n.d-52)<15||n.c===0&&Math.abs(n.d-52)<13,f=n.c===6||n.c===8||n.c===0&&n.d<20,d=Gu(r*11)*.31;if(_e(126+Math.random()*41,.186,.225,"air",0,.021,62,d),h)for(let u=0;u<6;u++)_e(468+Math.random()*1410,.186,.084,"air",.017*u,.026,2960,d),_e(216+Math.random()*280,.074,.029,"sine",.029*u,.023,1700,d);else f?(_e(912,.084,.122,"air",.01,.007,145,d),_e(272,.097,.047,"triangle",0,.006,96,d)):_e(2170,.273,.104,"air",.029,.061,550,d);n.bag.includes(4)&&_e(5489,.22,.038,"air",.076,.022,2233,d),Vp=r+(n.dash?.18:.302)}let o=t==="\u98CE\u66B4",c=t==="\u96E8\u5E55"||o;(t!==zp||r>Hp)&&(Hp=r+.47,zp=t,Yl.gain.setTargetAtTime((!n?.c&&n?.d<18?.031:c?.147:.068)*(1+.23*Gu(r*2)),r,.38),ba.frequency.setTargetAtTime(c?2300:390+122*Gu(r),r,.51));let l=s?"battle":n?.finished||n?.c===11?"light":a||n?.c===4||n?.c===10?"night":[2,6,7,9].includes(n?.c)?"brook":"road";fv(l,i)}var Hp=0,Vu="",Wl,Hu=!1,Xl=0,{sin:Gu}=Math,ms=new Map;function uv(n){if(!ms.has(n)){let t=fetch("score/"+n+".mp3").then(e=>{if(!e.ok)throw Error(e.statusText);return e.arrayBuffer()}).then(e=>Fe.decodeAudioData(e));ms.set(n,t),ms.size>3&&ms.delete(ms.keys().next().value)}return ms.get(n)}function fv(n,t){if(Hu!==t&&(Hu=t,Wl?.volume.gain.setTargetAtTime(t?.31:.69,Fe.currentTime,.3)),Vu===n)return;Vu=n;let e=++Xl;uv(n).then(i=>{if(e!==Xl)return;let r=Fe.currentTime,s=n==="battle"?.64:2.3;if(Wl){let{volume:c,source:l}=Wl;c.gain.cancelScheduledValues(r),c.gain.setTargetAtTime(0,r,s*.24),l.stop(r+s*1.6)}let a=Fe.createBufferSource(),o=Fe.createGain();o.gain.value=0,o.gain.setTargetAtTime(Hu?.31:.69,r,s*.29),a.buffer=i,a.loop=!0,a.connect(o).connect(Dr),a.onended=()=>{o.disconnect(),a.disconnect()},a.start(),Wl={source:a,volume:o}}).catch(()=>{ms.delete(n),e===Xl&&setTimeout(()=>{e===Xl&&(Vu="")},8e3)})}var Ot=n=>document.getElementById(n),Ur=(n,t)=>{Ot(n).dataset.text!==String(t)&&(Ot(n).textContent=t,Ot(n).dataset.text=t)},gs=(n,t)=>{Ot(n).dataset.html!==t&&(Ot(n).innerHTML=t,Ot(n).dataset.html=t)},Ae=(n,t,e="outline",i="")=>'<button class="'+e+'" data-a="'+n+'">'+(i?Xi(i):"")+t+"</button>",Ri=(n,t,e,i="",r="")=>'<button data-a="'+n+'" title="'+e+'" aria-label="'+e+'">'+Xi(t)+(r!==""?"<strong>"+r+"</strong>":"")+(i?"<kbd>"+i+"</kbd>":"")+"<span hidden>"+e+"</span></button>",Kp="I II III IV V VI VII VIII IX X XI XII".split(" "),jl=n=>Kp[n.c]+" \xB7 "+pe[n.c].name,T,_s,$e="",Sa=0,wa=0,xs=0,fo=0,qu=!1,Ln=!1,Ta="",jp,Xp="",Qp="dreamgame.narrow-way.v1.",t0=[[1,2],[2,0,1],[3,1,0,2]],ho=[],uo=[],Ql=new Set,qi={f:0,r:0},Lr=n=>{try{return mp(localStorage.getItem(Qp+n))}catch{return null}};function Zn(n){if(!T.dead){n===0&&(jp=structuredClone(T));try{return localStorage.setItem(Qp+n,JSON.stringify(T)),n&&dn("\u5B58\u6863\u5DF2\u4FDD\u5B58"),!0}catch{return dn("\u65E0\u6CD5\u5199\u5165\u672C\u5730\u5B58\u6863"),!1}}}function dn(n){Sa=2.4,Ur("notice",n)}function Ea(){let n=Ri("music",qu?"mute":"sound",qu?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3");gs("nav",(T?Ri("view","eye","\u5207\u6362\u89C6\u89D2")+Ri("bag","bag","\u884C\u56CA")+Ri("mode","turn",T.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236"):"")+n+Ri("pause","menu","\u83DC\u5355"))}function e0(){T=null,Ln=!1,$e="",Ot("screen").hidden=Ot("hud").hidden=!0,Ot("home").hidden=!1,Ot("chapter").className="",Ot("blood").style.opacity=0;let n=Lr(0);gs("playMenu",Ae(n&&!n.finished?"continue":"new",n&&!n.finished?"\u7EE7\u7EED\u65C5\u7A0B":"\u5F00\u59CB\u65C5\u7A0B","primary","sword")),Ea()}function Zu(){document.pointerLockElement&&document.exitPointerLock(),Ql.clear(),qi.f=qi.r=0,Ot("stick").firstChild.style.transform="",Ln=!1,Dn=null}function Pn(){$e="",Ot("hud").hidden=!T,Ot("screen").hidden=!0,Zu(),Ta=""}function yn(n,t,e,i=!1){Ot("chapter").className="",Zu(),$e=n,Ot("screen").className=n,Ot("screen").hidden=!1,Ot("panel").innerHTML=(i?"":Ae("close","","close","close"))+"<h2>"+t+"</h2>"+e,Ot("panel").scrollTop=0}function dv(n){let t=Lr(n);if(!t){dn("\u6CA1\u6709\u5B58\u6863");return}T&&!T.finished?yn("confirm","\u8BFB\u53D6\u5B58\u6863","<p>\u5F53\u524D\u672A\u4FDD\u5B58\u7684\u8FDB\u5EA6\u5C06\u4E22\u5931\u3002</p>"+Ae("load"+n,"\u8BFB\u53D6\u5B58\u6863","primary wide")):Zl(t)}function Zl(n){try{_s??=Bp(Ot("land")),_s.stage(n)}catch(t){console.error(t),yn("error","\u65E0\u6CD5\u5F00\u542F\u4E09\u7EF4\u573A\u666F","<p>\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\uFF0C\u5E76\u542F\u7528\u786C\u4EF6\u52A0\u901F\u3002</p>");return}T=n,Pn(),Ot("home").hidden=!0,Ot("hud").hidden=!1,xs=wa=fo=Sa=0,Ea(),Zn(0),n0(),!T.elapsed&&T.c===0&&(vn("toll"),Sa=6.7,Ur("notice","\u6211\u80CC\u7740\u91CD\u62C5\uFF0C\u624B\u91CC\u62FF\u7740\u4E00\u672C\u4E66\u3002\u6211\u5F53\u600E\u6837\u884C\u624D\u53EF\u4EE5\u5F97\u6551\uFF1F")),T.finished&&i0()}function n0(){Ur("chapter",jl(T)),Ot("chapter").className="",Ot("chapter").offsetWidth,Ot("chapter").className="show"}function i0(){Zn(0),yn("finish","\u5929\u57CE\u4E4B\u95E8",'<p>\u95E8\u5185\u7684\u8857\u9053\u94FA\u7740\u9EC4\u91D1\uFF0C\u4F17\u4EBA\u624B\u6301\u7434\u548C\u51A0\u5195\u3002\u6211\u770B\u89C1\u90A3\u9053\u5149\uFF0C\u6068\u4E0D\u5F97\u81EA\u5DF1\u4E5F\u5728\u90A3\u91CC\u3002</p><p>\u57FA\u7763\u5F92\u4E0E\u76FC\u671B\u5DF2\u62B5\u5929\u57CE\u3002\u68A6\u9192\u65F6\uFF0C\u7A84\u8DEF\u4ECD\u5728\u773C\u524D\u3002</p><div class="tags"><span>\u7AE0\u8282 12 / 12</span><span>\u6218\u80DC\u4EC7\u654C '+T.wins+"</span><span>\u661F\u5370 "+T.seals.length+" / 12</span><span>"+Math.floor(T.elapsed/60)+" min</span></div>"+Ae("home","\u8FD4\u56DE\u6807\u9898","primary wide"),!0)}function th(){yn("menu",T?"\u65C5\u9014\u6682\u505C":"\u5929\u8DEF\u5386\u7A0B",(T?"<small>"+jl(Vn(T))+" \xB7 "+De(T).name+"</small>":"")+'<div class="grid">'+(T?Ae("close","\u7EE7\u7EED\u65C5\u7A0B","primary","arrow")+Ae("bag","\u884C\u56CA","outline","bag")+Ae("journal","\u65C5\u9014\u624B\u8BB0","outline","book"):"")+Ae("new","\u65B0\u7684\u65C5\u7A0B","outline","compass")+Ae("slots","\u672C\u5730\u5B58\u6863","outline","save")+Ae("help","\u64CD\u4F5C\u6307\u5357","outline","book")+(T?Ae("mode",T.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236","outline","turn")+Ae("home","\u8FD4\u56DE\u6807\u9898"):"")+"</div>")}function qp(){let n="";for(let t=0;t<4;t++){let e=Lr(t);n+='<div class="slot">'+Xi("save")+"<div><b>"+(t?"\u624B\u52A8\u5B58\u6863 "+t:"\u81EA\u52A8\u5B58\u6863")+"</b><small>"+(e?jl(Vn(e))+" \xB7 "+(e.finished?"\u62B5\u8FBE\u5929\u57CE":De(e).name):"\u7A7A\u4F4D")+"</small></div>"+(T&&t?Ae("write"+t,"\u4FDD\u5B58"):"")+(e?Ae("select"+t,"\u8BFB\u53D6"):"")+"</div>"}yn("slots","\u672C\u5730\u5B58\u6863",n+"<small>\u8FDB\u5EA6\u4EC5\u4FDD\u5B58\u5728\u672C\u673A\u6D4F\u89C8\u5668\u3002\u5B8C\u6210\u76EE\u6807\u540E\u81EA\u52A8\u8BB0\u5F55\u3002</small>")}function Yp(){yn("virtues","\u65C5\u9014\u6210\u957F","<small>\u53EF\u7528\u70B9\u6570 "+fs(T)+"</small>"+["\u575A\u5FCD","\u8B66\u9192","\u52C7\u6BC5"].map((n,t)=>'<div class="row">'+Xi(["cross","shield","sword"][t])+"<div><b>"+n+"\u3000"+T.gifts[t]+"</b><small>"+["\u751F\u547D\u4E0A\u9650 +8","\u5EF6\u957F\u683C\u6321\uFF0C\u6062\u590D\u4F53\u529B","\u653B\u51FB +2"][t]+"</small></div>"+(fs(T)>0?Ae("boost"+t,"\u63D0\u5347"):"")+"</div>").join("")+Ae("bag","\u884C\u56CA","outline wide","back"))}function pv(){let n=[0,...T.bag.includes(4)?[1]:[],...T.c>=5?[2]:[]];yn("bag","\u884C\u56CA",'<div class="tags">'+T.bag.map(t=>"<span>"+$u[t]+"</span>").join("")+"</div><h3>\u6B66\u5668</h3>"+n.map(t=>'<div class="row">'+Xi(["staff","sword","book"][t])+"<div><b>"+Ca[t]+"</b><small>"+["\u957F\u8DDD\u6253\u51FB\uFF0C\u5EF6\u7F13\u654C\u4EBA","\u8FD1\u6218\u9AD8\u4F24\uFF0C\u683C\u6321\u540E\u53CD\u51FB","\u8FDC\u8DDD\u5723\u5149\uFF0C\u9A71\u6563\u5E7D\u5F71"][t]+"</small></div>"+Ae("weapon"+t,T.weapon===t?"\u5DF2\u88C5\u5907":"\u88C5\u5907",T.weapon===t?"outline sel":"outline")+"</div>").join("")+"<h3>\u8865\u7ED9</h3>"+["bread","leaves"].map((t,e)=>'<div class="row">'+Xi(e?"leaf":"bread")+"<div>"+["\u9762\u5305","\u751F\u547D\u6811\u53F6"][e]+" \xD7 "+T[t]+"<small>\u751F\u547D +"+[38,75][e]+"</small></div>"+(T[t]&&T.hp<Cr(T)?Ae(t,"\u4F7F\u7528"):"")+"</div>").join("")+"<small>\u661F\u5370 "+T.seals.length+" / 12 \xB7 \u6BCF\u4E24\u679A\u63D0\u5347\u751F\u547D\u4E0E\u653B\u51FB\u3002</small>"+Ae("virtues","\u65C5\u9014\u6210\u957F \xB7 "+fs(T),"outline wide","heavy"))}function Jl(n=qe(T)){T.battle||yn("atlas","\u65C5\u9014\u5730\u56FE",Ep(T,n))}function mv(n){yn("camp","\u8425\u706B",zl(T)+Ae("rest","\u4F11\u606F\u81F3\u9ECE\u660E","primary wide")+Ae("brew","\u836F\u8349\u6362\u751F\u547D\u6811\u53F6","outline wide","leaf")+tf(T).filter(t=>t!==n).map(t=>Ae("warp"+t.id,"\u524D\u5F80 \xB7 "+pe[t.c].name,"outline wide","arrow")).join(""))}function r0(n,t){if(!n)return;if(n.kind==="camp"&&mn(T,n)&&!t)return mv(n);let e=ef(T,n,t);e&&(Pn(),dn(e),vn(e.startsWith("\u9700\u8981")||e.startsWith("\u5148")?"ui":{bell:"toll",bridge:"timber",chest:"unlock",wood:"timber",mill:"mill",spring:"water",herb:"step",grain:"step"}[n.kind]||"heal"),Zn(0))}function eh(){return Ln==="find"?us(T.c):Kn(T)||Fn(T)||De(T)}var s0=-1,$l=0;function o0(){let n=eh(),t=qe(T);$l=0,s0=t;let e=qe(T,n.d)===t?n:{x:0,d:Pi(T,t)+(n.d>T.d?130:-18)},i=De(T);ho=kp(T,e,(r,s)=>(i.kind==="lock"||i.kind==="arch")&&T.d<i.d-.85&&Math.abs(r-i.x)<3&&Math.abs(s-i.d)<.88?!1:_s.canWalk(r,s)),Wn(T,ho[0])}function gv(){let n=pe.map((t,e)=>'<div class="row"><div><b>'+Kp[e]+" \xB7 "+t.name+"</b><small>"+t.steps.map((i,r)=>e<T.c||e===T.c&&r<T.i?"\u2713 "+i.name:e===T.c&&r===T.i?"\u25C6 "+i.name:i.name).join(" \xB7 ")+"</small></div>"+(T.seals.includes(e)?Xi("heavy"):"")+"</div>").join("");yn("journal","\u65C5\u9014\u624B\u8BB0",(T.battle?"":Ae("atlas","\u65C5\u9014\u5730\u56FE","outline wide","compass"))+zl(T)+"<p>"+De(T).name+" \xB7 "+(T.battle?"\u6218\u6597\u4E2D":"\u6CBF\u91D1\u8272\u8DEF\u6807\u524D\u884C")+"</p>"+(!T.battle&&!T.seals.includes(T.c)?Ae("find","\u5BFB\u627E\u672C\u7AE0\u661F\u5370","primary wide","heavy"):"")+n)}function xv(){yn("help","\u64CD\u4F5C\u6307\u5357","<p>\u4F60\u662F\u57FA\u7763\u5F92\u3002\u4ECE\u6BC1\u706D\u57CE\u8D70\u5230\u5929\u57CE\uFF0C\u5FAA\u91D1\u8272\u8DEF\u6807\u63A5\u8FD1\u76EE\u6807\uFF0C\u6309 E \u4E92\u52A8\u3002\u6CBF\u9014\u7D2B\u91D1\u661F\u5370\u4F1A\u5F3A\u5316\u4F60\u3002</p><p>WASD \u79FB\u52A8\uFF0C\u62D6\u52A8\u89C6\u91CE\u6216\u7528\u65B9\u5411\u952E\u8F6C\u8EAB\u3002Shift \u5954\u8DD1\uFF0CF \u81EA\u52A8\u5F15\u8DEF\uFF0CV \u5207\u6362\u89C6\u89D2\u3002\u89E6\u5C4F\u4F7F\u7528\u5DE6\u6447\u6746\uFF0C\u53F3\u4FA7\u5212\u52A8\u89C6\u91CE\u3002</p><p>\u9F20\u6807\u8F7B\u70B9\u6216 J \u666E\u653B\uFF0CK \u91CD\u51FB\uFF0CQ \u4E3E\u76FE\uFF0C\u7A7A\u683C\u95EA\u907F\uFF0CH \u6CBB\u7597\u3002\u6321\u4E0B\u653B\u51FB\u540E\u8D81\u9699\u53CD\u51FB\uFF0C\u9707\u5730\u5FC5\u987B\u95EA\u907F\u3002</p><p>T \u5207\u6362\u6218\u6597\u6A21\u5F0F\u3002\u56DE\u5408\u5236\u4E0B\u654C\u4EBA\u7B49\u4F60\u51FA\u62DB\uFF0C\u683C\u6321\u53EF\u6062\u590D\u4F53\u529B\u3002I \u884C\u56CA\uFF0CM \u624B\u8BB0\uFF0CEsc \u83DC\u5355\u3002</p><p>\u6309 L \u5207\u6362\u9F20\u6807\u89C6\u89D2\uFF0CEsc \u91CA\u653E\u3002\u6301\u5251\u65F6\u4E24\u6B21\u666E\u653B\u63A5\u91CD\u51FB\u53EF\u7834\u9632\u3002</p>"+Ae("close","\u660E\u767D\u4E86","primary wide"))}function _v(){T.turn=!T.turn,T.battle&&(delete T.battle.aim,Wn(T,T.battle),T.battle.timer=Math.max(T.battle.timer,1.4),T.dash=T.guard=0),dn(T.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236"),Ea(),Ta="",$e==="menu"&&th()}function Zp(n=!1){n||(uo=[]);let t=["heavy","cross","leaf","book"],e=t0[T.i-2];if(uo.length===e.length){Pn(),Lu(T,po);return}yn("lock",De(T).name,'<p>\u4F9D\u6B21\u70B9\u4EAE\u9501\u4E0A\u7684\u5370\u8BB0</p><div class="sequence">'+e.map((i,r)=>'<b class="'+(r<uo.length?"gold":"")+'">'+Xi(t[i])+"</b>").join("")+'</div><div class="keypad">'+t.map((i,r)=>Ae("glyph"+r,"","outline",i)).join("")+"</div>")}function Yu(){if(!(Ln||T.battle))return pe[T.c].steps.slice(0,T.i).map(n=>n.x===0?{...n,x:-1.66}:n).find(n=>["friend","sage","rich","keeper","angel"].includes(n.kind)&&!(T.c===0&&n.name==="\u6613\u8FC1")&&Ze(T,n)<3.21&&Math.abs(da(Ei(T,n)-T.yaw))<.71)}function Kl(){let n=Fn(T);Wn(T,n||De(T)),n&&(T.pitch=-.21)}function vv(){if(T.battle){Uu(T,"recover",po);return}let n=ys(T);if(n&&(T.pack.pin===n.id||Ze(T,De(T))>=3.21||Fn(T)))return r0(n);if(gp(T,po)){Zn(0);return}let t=De(T);if(Fn(T)||Ze(T,t)>3.21){if(T.pack.quiet&&!Kn(T)&&!Yu())return Jl();let e=Yu();if(e){Wn(T,e),yn("recall",e.name,"<p>"+e.text+"</p><footer>"+Ae("recall","\u7EE7\u7EED","primary")+"</footer>"),Ot("screen").className="talk";return}if(Kl(),Fn(T))return dn(ii(T).hint);dn("\u6CBF\u91D1\u8272\u8DEF\u6807\u524D\u884C");return}Wn(T),T.c===1&&T.i===0&&vn("knock"),T.pitch=t.kind==="giant"?.32:t.kind==="cross"?.39:0,yn("talk",t.name,"<p>"+t.text+"</p><footer>"+(t.wrong&&!T.detour?Ae("wrong",t.wrong):"")+Ae("accept",{duel:"\u8FCE\u6218",end:"\u5448\u4E0A\u4E66\u5377",truth:"\u53EA\u4E70\u771F\u7406",awake:"\u5F7C\u6B64\u4EA4\u8C08",refuse:"\u8FDC\u79BB\u77FF\u5751",gate:"\u56DE\u5230\u7A84\u8DEF",oil:"\u5BDF\u770B\u5899\u540E",heal:"\u7EE7\u7EED\u524D\u884C",key:"\u53D6\u51FA\u94A5\u5319",unlock:"\u4F7F\u7528\u5E94\u8BB8\u4E4B\u94A5"}[t.effect]||"\u7EE7\u7EED","primary")+"</footer>",t.effect==="duel")}function po(n,t){switch(_s.trigger(n,t),["strike","dash","heavy","armor","enemy","hurt","hit","won","death","seal","end","chapter","heal","fight","free","block","unlock","fall"].includes(n)&&vn(n),n){case"arrows":vn(n);break;case"perfect":case"finishBlow":vn(n),xs=.16,dn(n==="perfect"?"\u7CBE\u51C6\u683C\u6321\uFF0C\u7ACB\u5373\u53CD\u51FB":"\u8FDE\u51FB\u7834\u9632");break;case"rumble":vn("thunder"),fo=.47;break;case"charge":vn("charge");break;case"step":vn("step");break;case"martyr":vn("free");break;case"checkpoint":Zn(0);break;case"border":Zn(0),dn(pe[qe(T)].name);break;case"chapter":_s.stage(T),n0();break;case"end":i0();break;case"death":yn("dead","\u8DCC\u5012\u4E4B\u540E","<p>\u6211\u867D\u8DCC\u5012\uFF0C\u5374\u8981\u8D77\u6765\u3002</p>"+Ae("retry","\u4ECE\u68C0\u67E5\u70B9\u518D\u8D77","primary wide")+Ae("home","\u8FD4\u56DE\u6807\u9898","outline wide"),!0);break;case"fight":T.c===4&&vn("roar"),Zn(0),dn(T.c===5?"\u4F7F\u7528\u4E07\u822C\u7977\u544A":"\u683C\u6321\u540E\u53CD\u51FB\uFF0C\u9707\u5730\u65F6\u95EA\u907F");break;case"danger":dn(t);break;case"hurt":fo=.46;break;case"hit":xs=Math.max(xs,.052),wa=.61,Ur("speech","\u2212 "+t);break;default:{let e={rescue:"\u76FC\u671B\u6276\u4F4F\u4E86\u4F60",miss:"\u9760\u8FD1\u5E76\u9762\u5BF9\u654C\u4EBA",prayer:"\u4F7F\u7528\u4E07\u822C\u7977\u544A",block:"\u683C\u6321\u6210\u529F\uFF0C\u8D81\u9699\u53CD\u51FB",evade:"\u95EA\u907F\u6210\u529F",won:"\u4EC7\u654C\u9000\u53BB",seal:"\u83B7\u5F97\u661F\u5370\u4E0E\u9762\u5305",heal:"\u6062\u590D\u751F\u547D",tired:"\u4F53\u529B\u4E0D\u8DB3",fall:"\u6211\u867D\u8DCC\u5012\uFF0C\u5374\u8981\u8D77\u6765\u3002",free:"\u91CD\u62C5\u5378\u4E0B"};e[n]&&dn(n==="seal"&&fs(T)>0?"\u6253\u5F00\u884C\u56CA\u5206\u914D\u6210\u957F\u70B9":e[n])}}}function Nr(n){if(n){if(Gp(),n==="music"){qu=Wp(),Ea();return}if(["strike","heavy","dash","guard"].includes(n)||vn("ui"),n==="close")return Pn();if(n==="pause")return th();if(n==="help")return xv();if(n==="slots")return qp();if(n==="new"){Lr(0)&&!Lr(0).finished?yn("confirm","\u65B0\u7684\u65C5\u7A0B","<p>\u65B0\u7684\u65C5\u7A0B\u4F1A\u66FF\u6362\u81EA\u52A8\u5B58\u6863\uFF0C\u624B\u52A8\u5B58\u6863\u5C06\u4FDD\u7559\u3002</p>"+Ae("begin","\u5F00\u59CB\u65C5\u7A0B","primary wide")):Nr("begin");return}if(n==="begin"||n==="continue"){let t=n==="begin"?pp():Lr(0);if(!t)return qp();Zl(t);return}if(n.startsWith("select"))return dv(+n.at(-1));if(n.startsWith("load"))return Zl(Lr(+n.at(-1)));if(T){if(n==="retry")return Zl(structuredClone(jp));if(n==="home")return T.dead||Zn(0),e0();if(n.startsWith("write")){let t=+n.at(-1);Lr(t)?yn("confirm","\u8986\u76D6\u5B58\u6863",Ae("save"+t,"\u786E\u8BA4\u8986\u76D6","primary wide")):Nr("save"+t);return}if(n.startsWith("save")){Zn(+n.at(-1))?Pn():yn("error","\u65E0\u6CD5\u5199\u5165\u672C\u5730\u5B58\u6863","<p>\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u6743\u9650\u3002</p>");return}if(n==="atlas")return Jl();if(n.startsWith("district"))return Jl(+n.slice(8));if(n==="rest"||n==="brew"||n.startsWith("warp"))return r0(ys(T),n.startsWith("warp")?ai[+n.slice(4)]:n);if(n==="quiet"||n==="resume"||n.startsWith("pin")){T.pack.quiet=n==="quiet"?!T.pack.quiet:n==="resume"?!1:T.pack.quiet,T.pack.point=null,T.pack.pin=n.startsWith("pin")?+n.slice(3):null,Pn(),Zn(0),(!T.pack.quiet||Kn(T))&&Wn(T,eh());return}if(n==="virtues")return Yp();if(n.startsWith("boost"))return fp(T,+n.at(-1))&&(vn("seal"),Zn(0)),Yp();if(n==="bag")return pv();if(n==="journal")return gv();if(n==="mode")return _v();if(n==="view"){T.third=!T.third;return}if(n==="recall"){Pn(),Kl();return}if(n==="use")return vv();if(n.startsWith("glyph")){let t=t0[T.i-2];return+n.at(-1)===t[uo.length]?(uo.push(+n.at(-1)),vn("unlock")):(uo=[],vn("hurt")),Zp(!0)}if(n==="accept"&&De(T).kind==="lock")return Zp();if(n==="accept"||n==="wrong"){Pn(),Lu(T,po,n==="wrong"),Fn(T)&&(Kl(),dn("\u624B\u52A8\u8D70\u5165\u5149\u5708\uFF0C\u5F15\u8DEF\u53EF\u8C03\u6574\u671D\u5411")),n==="wrong"&&!T.dead&&dn(T.detour?ii(T).hint:"\u504F\u79BB\u6B63\u8DEF\uFF0C\u91CD\u8BD5");return}if(n==="guide"||n==="find"){if(T.battle){Wn(T,T.battle);return}if(n==="find"&&(T.pack.pin=null,T.pack.point=null),n==="guide"&&T.pack.quiet&&!Kn(T)){Jl();return}if(n==="guide"&&!Kn(T)&&Fn(T)){Pn(),Kl(),dn(ii(T).hint);return}let t=Ln;Pn(),Ln=t===n?!1:n,Ln&&o0();return}if(n.startsWith("weapon")){T.weapon=+n.at(-1),Pn();return}if(n==="switch"){T.weapon=(T.weapon+1)%(T.c>=5?3:T.bag.includes(4)?2:1),dn(Ca[T.weapon]);return}if(n==="heal"&&(n=T.bread?"bread":"leaves"),n==="bread"||n==="leaves"){if(!T[n]||T.hp>=Cr(T)){dn(T[n]?"\u751F\u547D\u5DF2\u6EE1":"\u8865\u7ED9\u7528\u5C3D");return}Pn()}T.battle&&n!=="dash"&&n!=="guard"&&Wn(T,T.battle),Uu(T,n,po)}}}document.addEventListener("click",n=>{let t=n.target.closest("button");if(t)Nr(t.dataset.a);else if($e==="atlas"&&n.target.closest(".parchment")){let e=n.target.closest(".parchment"),i=e.getBoundingClientRect();T.pack.pin=null,T.pack.point=ju(+e.dataset.region,(n.clientX-i.left)/i.width,(n.clientY-i.top)/i.height),Wn(T,Kn(T)),Pn(),Zn(0)}else n.target===Ot("screen")&&Ot("panel").querySelector(".close")&&Pn()});var Jp={KeyE:"use",KeyI:"bag",KeyM:"journal",KeyG:"atlas",KeyV:"view",KeyT:"mode",KeyH:"heal",KeyJ:"strike",KeyK:"heavy",KeyQ:"guard",Space:"dash",KeyF:"guide",KeyR:"switch"};addEventListener("keydown",n=>{if(n.ctrlKey||n.altKey||n.metaKey||n.composedPath()[0]?.tagName==="SELECT")return;let t=n.code;if((t==="Space"||t.startsWith("Arrow"))&&n.preventDefault(),!n.repeat){if(t==="Escape"){$e?Ot("panel").querySelector(".close")&&Pn():th();return}if($e){if($e==="atlas"&&t==="KeyG")return Pn();if($e==="recall"&&["KeyE","Enter","Space"].includes(t))return Nr("recall");$e==="talk"&&["KeyE","Enter","Space"].includes(t)&&(n.preventDefault(),Nr("accept"));return}if(T){if(t==="KeyL"&&Ot("land").requestPointerLock){document.pointerLockElement?document.exitPointerLock():Ot("land").requestPointerLock()?.catch(()=>{});return}if(Jp[t]){n.preventDefault(),Nr(Jp[t]);return}(t.startsWith("Arrow")||["KeyW","KeyS","KeyA","KeyD"].includes(t))&&(Ln=!1),Ql.add(t)}}});addEventListener("keyup",n=>Ql.delete(n.code));addEventListener("blur",()=>{Zu(),T&&!$e&&th()});addEventListener("pagehide",()=>{T&&!T.dead&&Zn(0)});var Dn=null;Ot("land").oncontextmenu=n=>n.preventDefault();Ot("land").onpointerdown=n=>{if(!(!T||$e)){if(document.pointerLockElement){Nr(n.button===2?"guard":"strike");return}Ot("land").setPointerCapture(n.pointerId),Dn={x:n.clientX,y:n.clientY,dist:0,id:n.pointerId}}};Ot("land").onpointermove=n=>{if(document.pointerLockElement&&!$e&&T&&!(T.turn&&T.battle)){T.yaw+=n.movementX*.0027,T.pitch=ce(T.pitch-n.movementY*.0027,-1.08,1.1),Ln=!1;return}if(!Dn||Dn.id!==n.pointerId||$e)return;let t=n.clientX-Dn.x,e=n.clientY-Dn.y;Dn.dist+=Math.hypot(t,e),Dn.x=n.clientX,Dn.y=n.clientY,(!T.turn||!T.battle)&&(T.yaw+=t*.005,T.pitch=ce(T.pitch-e*.004,-1.08,1.1)),Dn.dist>5&&(Ln=!1)};Ot("land").onpointerup=n=>{!Dn||Dn.id!==n.pointerId||(Dn.dist<7&&!$e&&Nr(n.button===2?"guard":!T.battle&&(ys(T)||Ze(T,De(T))<3.21)?"use":"strike"),Dn=null)};Ot("land").onpointercancel=()=>Dn=null;var Fr=Ot("stick");function a0(n){let t=Fr.getBoundingClientRect(),e=n.clientX-t.x-t.width/2,i=n.clientY-t.y-t.height/2,r=Math.max(t.width*.34,Math.hypot(e,i));qi.f=-i/r,qi.r=e/r,Fr.firstChild.style.transform="translate("+qi.r*31+"px,"+-qi.f*31+"px)"}Fr.onpointerdown=n=>{Ln=!1,Fr.setPointerCapture(n.pointerId),a0(n)};Fr.onpointermove=n=>{Fr.hasPointerCapture(n.pointerId)&&a0(n)};Fr.onlostpointercapture=()=>{qi.f=qi.r=0,Fr.firstChild.style.transform=""};function yv(n){let t=i=>+Ql.has(i);T.yaw+=n*2.4*(t("ArrowRight")-t("ArrowLeft")),T.pitch=ce(T.pitch+n*1.36*(t("ArrowUp")-t("ArrowDown")),-1.07,1.07);let e={f:qi.f+t("KeyW")-t("KeyS"),r:qi.r+t("KeyD")-t("KeyA"),run:t("ShiftLeft")||t("ShiftRight")};if(Ln&&!T.battle){s0!==qe(T)&&o0();let i=eh();if(Ze(T,i)<(Kn(T)?2.64:2.47)){if(Ln=!1,Wn(T,i),Kn(T)){let r=Vn(T),s={bell:1.65,mill:3,camp:.43,bridge:.48,oven:1}[i.kind]??.49,a=qt(r.c,i.x,i.d-Pi(T,r.c))+s-qt(r.c,T.x,r.d)-1.62;T.pitch=ce(Math.atan2(a,Math.max(1,Ze(T,i))),-.87,.5)}}else{ho.length>1&&Ze(T,ho[0])<.035&&ho.shift();let r=ho[0]||i;T.yaw=Ei(T,r),T.pitch*=.83,e.f=Math.min(1,Ze(T,r)/Math.max(.01,(T.freed?5.7:4.65)*n))}}return T.battle&&T.turn?Wn(T,T.battle):T.battle&&!Dn&&!document.pointerLockElement&&!t("ArrowRight")&&!t("ArrowLeft")&&(T.yaw+=da(Ei(T,T.battle)-T.yaw)*(1-Math.exp(-n*9))),e}function Mv(){let n=T.battle,t=De(T),e=!Fn(T)&&Ze(T,t)<3.21,i=!T.seals.includes(qe(T))&&Ze(Vn(T),us(qe(T)))<3,r=ys(T),s=Kn(T),a=[qe(T),T.pack.quiet,T.pack.pin,T.c,T.i,T.footing,T.detour,T.weapon,T.bread,T.leaves,!!n,T.turn,T.third,n?.disarmed].join(":");if(Ta!==a&&(Ea(),Ta=a,Ot("hud").className=n&&T.turn?"turn":"",Ot("atlas").hidden=!!n,Ot("quest").hidden=!!n||T.pack.quiet&&!s,Ot("guide").hidden=!!n,Ot("compass").hidden=Ot("distance").hidden=!!n||T.pack.quiet&&!s,Ot("weather").hidden=!!n,gs("quest",s?"<b>"+pe[s.c].name+"</b><div>"+s.name+"</div>":"<b>"+jl(T)+"</b><div>\u25C6 "+t.name+"\u3000"+(T.i+1)+" / "+pe[T.c].steps.length+"</div>"+(Fn(T)?"<small>"+ii(T).hint+" \xB7 "+(T.footing||0)+" / "+ii(T).points.length+"</small>":T.c===0&&T.i===0?"<small>\u9760\u8FD1\u4F20\u9053\u8005\uFF0C\u8BE2\u95EE\u5F97\u6551\u7684\u8DEF</small>":T.c===1&&T.i===0?"<small>\u51B2\u51FA\u7BAD\u96E8\uFF0C\u79BB\u5F00\u7EA2\u8272\u843D\u70B9</small>":"")),gs("quick",Ri("heal","bread","\u6CBB\u7597","H",T.bread+T.leaves)+Ri("switch",["staff","sword","book"][T.weapon],Ca[T.weapon],"R")),gs("actions",Ri("dash","dash","\u95EA\u907F","\u2423")+(T.bag.includes(4)?Ri("guard","shield","\u683C\u6321","Q"):"")+Ri("heavy","heavy","\u91CD\u51FB","K")+Ri("strike",["staff","sword","book"][T.weapon],"\u666E\u653B","J")),Ot("boss").hidden=!n,n&&gs("boss","<b>"+t.name+'</b><div class="bar"><s id="enemyHp"></s></div><span id="attack"></span>')),Ot("notice").style.top=n?"67%":"",n){Ot("enemyHp").style.width=100*n.hp/kn[t.kind].hp+"%";let h=!T.turn&&T.weapon===1&&n.combo===2&&T.elapsed-n.lastSlash<1.08;Ot("boss").classList.toggle("counter",!!n.riposte||h),Ot("boss").classList.toggle("imminent",!T.turn&&n.timer<=.4),Ur("attack",(T.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236")+" \xB7 "+dp[n.intent]+(T.turn?"":" "+n.timer.toFixed(1)+"s")+" \xB7 "+(h?"\u91CD\u51FB\u6536\u62DB":n.riposte?"\u7CBE\u51C6\u683C\u6321\uFF0C\u7ACB\u5373\u53CD\u51FB":n.intent===2?"\u95EA\u907F":"\u683C\u6321"))}let o=eh(),c=da(Ei(T,o)-T.yaw);Ot("needle").style.left=ce(50+c*49,1,99)+"%",Ur("distance",(Math.abs(c)>1?c>0?"\u2192 ":"\u2190 ":"")+Math.round(Ze(T,o))+" m"),Ur("weather",ao(T)+" \xB7 "+(T.turn?"\u56DE\u5408\u5236":"\u5B9E\u65F6\u5236")),Ur("hpnum",T.hp+" / "+Cr(T)),Ot("hp").style.width=T.hp/Cr(T)*100+"%",Ot("sp").style.width=T.sp+"%";let l=n?n.disarmed?"\u62FE\u56DE\u5723\u5251":"":r&&(T.pack.pin===r.id||!e)?r.name:i?"\u6536\u96C6\u661F\u5370":e?t.name:Yu()?.name||"";gs("prompt",l?"<kbd>E</kbd>"+l:""),Ot("notice").style.opacity=Sa>0?1:0,Ot("blood").style.opacity=Math.min(1,fo*2),Ot("speech").style.opacity=wa>0?1:0,Ot("actions").querySelector("[data-a=guard]")?.classList.toggle("lit",T.guard>0)}var $p=performance.now();function c0(n){let t=ce((n-$p)/1e3,0,.092),e=!T?.turn&&xs>0?t*.23:t;if(xs=Math.max(0,xs-t),$p=n,requestAnimationFrame(c0),!T){Xu(null,"",!1);return}if($e&&$e!=="talk"&&$e!=="recall"&&$e!=="finish")return;let i=$e?{f:0,r:0}:yv(e),r=!!(i.f||i.r)&&!(T.turn&&T.battle);if(!$e){let a=T.x,o=T.d;vp(T,e,i,po,_s.canWalk),Ln&&Math.hypot(T.x-a,T.d-o)<e*.2?($l+=e,$l>.64&&(Ln=!1,dn("\u524D\u65B9\u53D7\u963B\uFF0C\u8BF7\u53E6\u9009\u843D\u70B9"))):$l=0,T.pack.point&&Ze(T,Kn(T))<2.65&&(T.pack.point=null,Ln=!1,Ta="",dn("\u5DF2\u62B5\u8FBE\u8DEF\u6807"),Zn(0)),Sa-=e,wa=Math.max(0,wa-e),fo=Math.max(0,fo-e)}let s=ao(T);!$e&&s==="\u98CE\u66B4"&&T.weatherTime%9.7<e&&vn("thunder"),s!==Xp&&(s==="\u98CE\u66B4"&&vn("thunder"),Xp=s),Xu(Vn(T),s,r,$e==="talk"||$e==="recall"),Ot("hud").hidden=!!$e,_s.draw(T,e,r,$e==="talk"&&(Ot("panel").querySelector("p")?.textContent||!0)),Mv()}document.querySelectorAll("[data-icon]").forEach(n=>n.outerHTML=Xi(n.dataset.icon));for(let n=0;n<56;n++){let t=document.createElement("b"),e=1+Math.random()*3;t.style.cssText="left:"+Math.random()*98+"%;top:"+Math.random()*104+"%;width:"+e+"px;height:"+e+"px;animation-delay:-"+Math.random()*10+"s",Ot("embers").append(t)}e0();requestAnimationFrame(c0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
