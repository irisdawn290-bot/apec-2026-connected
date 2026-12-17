const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
const urls=["https://apec.sitefinity.cloud/meeting-papers/leaders-declarations/2026/2026-apec-leaders-declaration","https://www.apec.org/press/news-releases/2026/1121_AELM","https://www.fmprc.gov.cn/wjbzhd/202611/t20261119_12063130.shtml","https://www.fmprc.gov.cn/eng/wjbzhd/202611/t20261128_12068995.html","https://www.apec.org/who-we-are/our-members","https://www.apec.org/meeting-papers/leaders-declarations/2001/2001_aelm","https://www.apec.org/meeting-papers/leaders-declarations/2014/2014_aelm","https://www.fmprc.gov.cn/web/zyxw/202611/t20261119_12063256.shtml","https://www.apec.org/about-us/how-apec-operates"]
const sources=['APEC · 2026 领导人宣言','APEC · 深圳会议新闻发布','外交部 · 75 项成果清单','外交部 · 中国年活动与代表人数','APEC · 成员及加入时间','APEC · 上海领导人宣言','APEC · 北京领导人宣言','外交部 · 深圳展望全文','APEC · 运作原则']
const ref=i=>'<a href="'+urls[i]+'">['+(i+1)+'] '+sources[i]+' ↗</a>',p=a=>a.map(t=>'<p>'+t+'</p>').join('')
const titles=['世界为何在深圳相遇？','21个经济体，如何连接？','一部手机的亚太之旅','会议成果，离我们有多远？','看见亚太 · 会议现场','连接的瞬间','听见亚太','连接仍在继续','资料来源与 AI 说明']
const section=i=>'<section id=c'+i+'><small>0'+i+'　 /　'+['THE MEETING POINT','THE NETWORK','THE JOURNEY','BEYOND THE SUMMIT','IN MOTION','IN FRAMES','CONNECTED VOICES'][i-1]+'</small><h2>'+titles[i-1]+'</h2>'
const photos=[
[0,'福田中心区，向东望去，平安金融中心耸立在楼群中。','Charlie fong','2021-01-01','Commercial_area_of_futian_to_east2020'],
[17,'从空中俯瞰深圳盐田港。','Gigel.atat','2015-09-26','Yantian-port_from_above'],
[18,'深圳电子工厂，工人佩戴护目镜作业。','Steve Jurvetson','2005-10-11','Electronics_factory_in_Shenzhen'],
[2,'华强北步行街南端与深南路交汇。','Charlie fong','2021-02-08','Huaqiangbei%26Shennan_Cross2021'],
[47,'深圳湾天际线。','Windmemories','2020-11-16（资料页日期）','20201112_The_skyline_at_Shenzhen_Bay']]
function photo([id,title,by,date,file],i){
let lic=id===18?'by/2.0':'by-sa/4.0'
return '<figure><button data-img="'+i+'" aria-label="放大'+title+'"><img src="assets/images/'+id+'.jpg" alt="'+title+'"></button><figcaption>'+title+'<br>'+date+' · '+by+' · <a href="https://commons.wikimedia.org/wiki/File:'+file+'.jpg">Wikimedia Commons ↗</a> · <a href="https://creativecommons.org/licenses/'+lic+'/">CC '+lic.toUpperCase()+'</a> · 新闻配图，版面裁切，沿用原许可</figcaption></figure>'}
const pending='<aside>深圳领导人会议现场摄影<br>转载许可待确认 · 待补图<br>'+ref(1)+'</aside>'
const arc='<svg class="arc" viewBox="0 0 1440 400" preserveAspectRatio="none">'+[[-50,310,500,20,1240,270],[160,350,920,-70,1490,270],[-30,240,760,390,1390,110],[400,370,850,120,1510,340]].map(([a,b,c,d,e,f])=>'<path d="M'+a+' '+b+' Q'+c+' '+d+' '+e+' '+f+'"/><circle r="6" cx="'+(a+2*c+e)/4+'" cy="'+(b+2*d+f)/4+'"/>').join('')+'</svg>'
const members='澳大利亚 文莱 加拿大 印度尼西亚 日本 韩国 马来西亚 新西兰 菲律宾 新加坡 泰国 美国 中国 中国香港 中国台北 墨西哥 巴布亚新几内亚 智利 秘鲁 俄罗斯 越南'.split(' ')
const pos=i=>[50+39*Math.sin(i*2*Math.PI/21),50-44*Math.cos(i*2*Math.PI/21)]
const diagrams=['填写单证 核对信息 电子申报','技能更新 技术应用 新岗位','基础设施 制度协调 人员往来','会议共识 政策安排 企业实践 效果评估']
$('main').innerHTML=`<div class="hero">${arc}<div class=intro><b>21个经济体</b><b>一个共同的区域</b><b>无数种连接的可能</b></div><div class=title><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="6" r="2.45" fill="#ff985d" transform="rotate(0 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(17.142857142857142 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(34.285714285714285 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(51.42857142857143 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(68.57142857142857 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(85.71428571428571 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(102.85714285714286 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#ff985d" transform="rotate(120 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(137.14285714285714 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(154.28571428571428 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(171.42857142857142 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(188.57142857142858 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(205.71428571428572 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(222.85714285714286 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#ff985d" transform="rotate(240 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(257.14285714285717 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(274.2857142857143 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(291.42857142857144 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(308.57142857142856 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(325.7142857142857 40 40)"/><circle cx="40" cy="6" r="2.45" fill="#71e0e4" transform="rotate(342.85714285714283 40 40)"/><path fill="#fff" d="M13 45Q28 46 43 17L39 42Q26 39 13 45"/><path fill="#ff985d" d="M44 27L61 46L43 42Z"/><path fill="none" stroke="#71e0e4" stroke-width="4" d="M14 51Q25 45 39 51T66 50M24 59Q32 56 40 59T56 59"/></svg><small>太平洋两岸　 ·　 21 个经济体　 /　 深圳 2026</small><h1>亚太，正在连接</h1><strong>ASIA-PACIFIC · CONNECTED</strong><p>从2026深圳APEC，看一场跨越山海的经济合作如何走进日常生活。</p></div><a class=start href="#c1">开启亚太之旅　↓</a><a class=credit href="#c6">深圳湾　© Windmemories</a></div>
${section(1)}<div class=split><article><small>聚焦开放、创新与合作</small><h3>2026年APEC领导人非正式会议在深圳举行</h3>${p(copy[0])}${ref(7)}　${ref(2)}　${ref(3)}</article><div>${photo(photos[0],0)}${pending}<h3>中国主办历程</h3><div id=years>${['2001 上海','2014 北京','2026 深圳'].map(t=>'<button>'+t+'</button>').join('')}</div><p id=historyText aria-live=polite></p></div></div></section>
${section(2)}${p(copy[1])}<div class=stats>${[21,321,75,10000].map((n,i)=>'<div><b data-n="'+n+'">'+n+'</b>'+(i===3?'+':'')+'<details><summary>'+['成员经济体','全年会议及活动','全年主要成果','全年参会代表'][i]+'</summary>'+ref([4,3,2,3][i])+'</details></div>').join('')}</div>
<div class=network><svg viewBox="0 0 100 100" preserveAspectRatio=none>${members.map((_,i)=>'<path d="M'+pos(i)+' L'+pos(i+8)+' '+pos(i+1)+'"/>').join('')}</svg>${members.map((m,i)=>'<button style="left:'+pos(i)[0]+'%;top:'+pos(i)[1]+'%">'+m+'</button>').join('')}<output aria-live=polite></output></div><center>点选成员查看加入年份 · 连线仅示意共同参与，不表示地理位置或贸易量<br>${ref(4)}</center></section>
${section(3)}${p(copy[2])}<aside>本章节为智能手机一般产业链的示意性解读，不代表任何特定品牌的实际供应链或运输路径。</aside>
<div class=journey><div class=model><div class=phone><div class=board><b>CPU</b><i></i></div><div class=glass>◉</div></div><span></span></div><div>${copy[3].map(([label,h,...body],i)=>'<article><small>0'+(i+1)+'　'+label.slice(2)+'</small><h3>'+h.slice(3)+'</h3>'+p(body)+'</article>').join('')}</div></div></section>
${section(4)}${copy[4].map(([h,...body],i)=>'<article class=split><div><h3>'+h.slice(2)+'</h3>'+p(body)+ref([2,7,7,8][i])+'</div><div><div class="diagram d'+i+'">'+diagrams[i].split(' ').map(t=>'<b>'+t+'</b>').join('')+'</div><center>概念示意 · 非统计数据</center></div></article>').join('')}</section>
${section(5)}<video hidden controls playsinline preload=metadata src="assets/video/apec-news.mp4"></video><aside id=status><small>央视网　/　新闻联播　·　2026.11.19</small><h3>习近平主持亚太经合组织第三十三次领导人非正式会议并发表重要讲话</h3><p>从集体合影到会议讨论，跟随央视镜头走进深圳国际交流中心。</p><a href="https://tv.cctv.com/2026/11/19/VIDE3I88nmWbFYOEXesSD9Xr261119.shtml" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#2457ff;color:white;padding:12px 20px;text-decoration:none">前往央视网观看原片</a></aside></section>
${section(6)}<div class=gallery>${photos.map(photo).join('')}${pending}</div></section>
${section(7)}<small>新闻播客　 /　 AI 合成配音 · 晓晓</small><h3>一场国际会议，离我们有多远？</h3><div class=wave aria-hidden=true>${Array.from({length:100},(_,i)=>'<i style="height:'+ (10+80*Math.abs(Math.sin(i*7)*Math.cos(i/6)))+'%"></i>').join('')}</div><small>装饰性播放动画</small><audio controls preload=metadata src="assets/audio/connected-voices.mp3"></audio><label>播放速度　<select>${[0.75,1,1.25,1.5,2].map(n=>'<option '+(n===1?'selected':'')+' value="'+n+'">'+n+' ×</option>').join('')}</select></label><details><summary>展开完整解说词</summary>${p(copy[5])}</details></section>
<div id=c8 class=hero>${arc}<article><h2>连接仍在继续</h2>${p(copy[6])}</article><a class=credit href="#c6">福田　© Charlie fong</a></div>
<section id=c9><h2>新闻资料来源</h2><p>本专题为学生课程作品，与 APEC 官方无隶属关系。专题标识以帆船、海浪与 21 个圆点代表环太平洋经济体之间的连接。</p>${p(sources.map((_,i)=>ref(i)))}<details><summary>AI 协作与编辑说明</summary><p>《AI赋能与新闻写作》课程作品。依据任务书提供的消息、解读与播客稿，OpenAI Codex 辅助策划、整理公开资料、拟写图注与时间轴、设计交互和编写代码。网络与手机模型为程序绘制的概念示意。音频由 Microsoft Edge 语音合成，非真人采访。档案照片来自 Wikimedia Commons，授权与作者见图注。未进行现场采访。</p></details><a href="#top">返回封面 ↑</a></section>`
$('nav').innerHTML=titles.map((t,i)=>'<a href="#c'+(i+1)+'">0'+(i+1)+'　'+t+'</a>').join('')
function toggle(){menu.setAttribute('aria-expanded',String($('nav').hidden));$('nav').hidden=!$('nav').hidden}
menu.onclick=$('nav').onclick=toggle
document.onkeydown=e=>{if(e.key==='Escape'&&!$('nav').hidden)toggle()}
function choices(selector,fn){let a=all(selector+' button');a.forEach((b,i)=>b.onclick=()=>{a.forEach(x=>x.setAttribute('aria-pressed',x===b));fn(i)});a[0].click()}
choices('#years',i=>historyText.innerHTML=['上海会议通过《上海共识》，推动落实茂物目标。','北京会议批准亚太自贸区北京路线图。','深圳会议聚焦开放、创新与合作，形成深圳展望。'][i]+' '+ref(5+i))
choices('.network',i=>$('output').innerHTML=members[i]+'<br>'+(i<12?1989:i<15?1991:i<17?1993:i===17?1994:1998)+' 年加入')
let dlg=$('dialog')
all('[data-img]').forEach(b=>b.onclick=()=>{dlg.querySelector('div').innerHTML=b.parentElement.innerHTML;dlg.showModal()})
dlg.onclick=()=>dlg.close()
let video=$('video'),audio=$('audio')
function ready(){video.hidden=false;$('#status').hidden=true}
video.onloadedmetadata=ready;if(video.readyState)ready()
let poster=new Image();poster.onload=()=>video.poster=poster.src;poster.src='assets/images/video-cover.webp'
$('select').onchange=e=>audio.playbackRate=+e.target.value
audio.ontimeupdate=()=>all('.wave i').forEach((el,i)=>el.classList.toggle('lit',i<100*audio.currentTime/audio.duration))
let observer=new IntersectionObserver(entries=>entries.forEach(({target:b,isIntersecting:v})=>{if(!v)return;observer.unobserve(b);let start=performance.now();function step(t){let f=Math.min(1,(t-start)/1100);b.textContent=Math.round(+b.dataset.n*f);if(f<1)requestAnimationFrame(step)}requestAnimationFrame(step)}))
if(motion)all('[data-n]').forEach(b=>observer.observe(b))
let last=-1
function scrollUpdate(){progress.style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%'
let i=Math.max(0,all('.journey article').filter(a=>a.getBoundingClientRect().top<innerHeight*.7).length-1)
if(last!==i){$('.model').dataset.step=i;$('.model span').textContent=['Cu　 /　 铜 · 导电材料','芯片　＋　电路板','组装　→　测试','▤　申报　→　运输','✓　交付使用'][i];last=i}}
onscroll=onresize=scrollUpdate;scrollUpdate()
