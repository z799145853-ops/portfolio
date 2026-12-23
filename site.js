const promptList=[
"High-end perfume campaign still life, bright high-key studio product photography, a simple rectangular glass perfume bottle standing upright at the center on a slightly curved thin light honey-toned sandalwood piece, its right end sweeping gently upward, four very thin long flower stems standing behind at different heights with wide spacing, each topped with a tiny delicate bloom much smaller than the bottle cap, a small apricot orange ranunculus on the tallest stem at the left, a small cluster of pale lavender heliotrope at mid height on the right, a tiny butter yellow vanilla orchid low on the right, a few small white mandarin buds low on the left, fine pale ivory sand floor with smooth gentle dunes, seamless pale peach ivory backdrop, large softbox diffused lighting, generous fill light, airy and luminous, faint soft contact shadows, slightly elevated front view, 100mm lens, generous empty space at top --ar 9:16 --v 9 --raw",
"The photo shows a close-up of lipstick, the photo has a reflective effect. A slight horizontal blur stretches to the left of the subject when moving. The background consists of a smooth gradient transition from light blue at the base to dark blue at the top --ar 3:4 --hd --v 8.2 --raw",
"A vertical composition of stacked objects against a white studio background. At the very top are lavender sprigs, with liquid honey dripping from the side onto a tilted, dark burgundy glass perfume bottle. Directly beneath the bottle are tonka beans, which rest on dry hay at the base of the image. Transparent drops of liquid hang between each stacked object. --ar 3:4 --hd --v 8.2 --raw",
"a silver squeezed toothpaste tube is oriented vertically in the center of the frame, positioned upside down with its black cap pointing downwards. the tube is highly metallic and reflective, showing numerous deep creases, dents, and folds from being squeezed. near the top of the tube, the word \"face\" is printed in black sans serif uppercase lettering, partially obscured by a crease. near the bottom of the tube, the words \"toothpaste\", \"peppermint\", and \"silver particles\" are printed in a black serif font on three separate lines, with \"peppermint\" in an italicized script. the entire object is set against a dark background that transitions from solid black at the top to a soft white horizontal gradient band at the bottom, creating a subtle horizon effect behind the base of the tube. --ar 9:16 --hd --stylize 50 --v 9 --raw",
"a profile shot of a sleek concept vehicle combining vintage and modern aesthetics. the car features a long hood, a teardrop shaped rear cabin, and a two tone cream and bronze exterior. its prominent wheels have intricate bronze spokes. the car is situated on a stone slab ground with a neutral, segmented concrete wall as the background. --ar 16:9 --stylize 750 --v 9 --raw",
"A giant luxury shoulder bag with its strap caught over the roof ridge of a countryside house, the bag resting against the exterior wall, an elegantly dressed woman climbing a ladder leaning against the house, expansive sky, layered countryside scenery, imaginative storybook composition, immersive surreal photography, painterly scenery, authentic photographic textures, exquisite leather craftsmanship, refined color harmony, playful high fashion editorial --ar 3:4 --hd --stylize 400 --v 8.2 --raw --chaos 5",
"A front-facing photograph shows the legs of a woman wearing high-heeled, cream-brown snakeskin boots. Below her is a broken white egg containing a baby snake. The snake and the bag have a matching pattern. A clear liquid drips from the from the bottom of one boot, as if the person has stepped on it. falling onto the egg and the baby snakes head. A small puddle of the same liquid has formed on the ground beneath the egg. The background is olive green. --ar 3:4 --hd --v 8.2 --raw --chaos 50",
"An understated vintage luxury still life photograph of an ivory perfume bottle on a shallow antique silver pedestal dish, with creamy white milk flowing gently over the rim and a few jasmine flowers arranged as delicate accents. Dark olive-brown aged canvas backdrop, softly textured and atmospheric, with elegant tonal depth. The overall mood is old-world and refined, but the subject remains crisp and sharply rendered: clear bottle silhouette, defined milk edges, fine floral detail, realistic reflections, and precise studio lighting. Softly atmospheric background without blur or smear, subtle film texture, believable materials, no painterly distortion, no muddy softness, no dreamlike haze. --ar 4:5 --hd --v 8.2 --raw",
"Hand-painted eclectic vintage heart-shaped perfume bottle clipart, single charming antique heart-shaped raspberry pink perfume bottle with slightly irregular rounded proportions, decorative golden mustard fluted stopper, oversized antique cream scalloped label reading \"Love Poured Out\" with smaller lettering \"Romans 5:5\", miniature hand-painted cherry red roses, dusty pink daisies and muted olive green foliage decorating the label, subtle vintage gingham accents around the neck of the bottle, authentic 1950s French perfume packaging and commercial illustration, matte gouache and colored pencil artwork, fine irregular charcoal linework, organic imperfect brushstrokes, subtle grainy paper texture, slightly faded vintage pigments, sophisticated whimsical folk art meets eclectic boutique aesthetic, feminine nostalgic styling, flat front-facing composition, entire bottle visible, isolated on a plain white background, no surrounding flowers, no additional objects, no elaborate bows, no photorealism, no glossy reflections, no cast shadows, no thick cartoon outlines --stylize 150 --v 9",
"surreal hyperrealistic studio photograph of a tall rectangular gourmet sandwich made of toasted white sandwich bread, side view showing clean flat stacked layers of equal width, from top to bottom: a top slice of toasted bread being lowered by a tiny construction crane hook just above the sandwich, a flat layer of folded pink ham, a flat layer of thin glossy magenta beetroot slices, a flat layer of deep purple radicchio leaves, a bottom slice of toasted bread, three tiny miniature construction workers in white overalls and magenta hard hats guiding the top slice with ropes and a ladder, seamless deep plum to magenta gradient backdrop, dramatic soft studio light, playful premium advertising style --ar 16:9 --hd --stylize 200 --v 8.2 --raw --no burger, bun, pyramid, cubes, glitter, cartoon, cat, text, logo"
];
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const films=[
['云海归宗','AI 场景短片','CINEMATIC','00:43','realm','realm','Blender 白模运镜预演 · 多图参考 · Seedance 2.5'],
['橙子宇宙','AI 品牌广告','COMMERCIAL','00:10','fizz','orbit','九帧分镜流程 · Happy Wan · 9∶16 竖屏广告实验'],
['暖泉旧梦','第一人称剧情','NARRATIVE','01:00','dream','portrait','第一人称近景表演与人物一致性 · Seedance 2.5 · 60 秒节选'],
['逆命追猎','AI 战斗原型','GAMEPLAY','01:13','game1080','game','MiniMax H3 · Unity C# 实时状态调度 · 1080p 无剪辑实录']
];
films.push(
['越野跑鞋','动作驱动 · 低机位追拍','AD','00:10','lab/01','','Happy Wan · 9∶16 · 跑鞋卖的是抓地力与爆发力，没有沿用饮料的微观穿梭，改成低机位追拍蹬地溅石与腾空瞬间，最后落回完整鞋身。'],
['咖啡机','工艺驱动 · 磨豆到萃取','AD','00:10','lab/02','','Happy Wan · 9∶16 · 家电卖的是精密感与体验感，顺着真实冲煮链路从刀盘磨豆切到油脂萃取，用金属和液体的细节建立品质感。'],
['芒果冰棒','原料驱动 · 果肉到成品','AD','00:10','lab/03','','Happy Wan · 9∶16 · 冷饮卖的是真果肉与清凉感，把“口味表达”换成原料转化：鲜切果块在冰晶与水波中合拢成完整冰棒，静音也能一眼看懂。']
);
const order=[0,1,2,3];
const photos=[
['dune','沙丘香水','Dune','把瓶身放在浅色沙丘与细长花梗之间，观察透明玻璃边缘能否从浅色背景里清晰分离。'],
['rouge','唇影','Rouge','用明暗交界与轻微动态模糊连接唇形和膏体，让两者的轮廓自然重合。'],
['amber','香调平衡','Balance','让香料、蜂蜜与瓶身形成垂向悬空堆叠，把控物体接触点与整体视觉重心。'],
['chrome','银管','Chrome','用折痕与高光表现被挤压过的金属软管，同时观察曲面上的英文印刷文字效果。'],
['coupe','概念跑车','Coupé','以暖色分段墙面衬托双色金属车身，靠环境反射勾勒出车身曲线。',1],
['maison','手袋屋','Maison','让巨型手袋变成屋顶，用尺度反差突出皮革纹理与整体轮廓。'],
['python','蛇纹高靴','Serpentine','把鞋面蛇纹延伸到空间意象中，保持复杂纹理在不同物体上的一致性。'],
['ivory','银盘奶香','Ivory','复古静物构图下同时呈现流动牛奶、银器反射与花瓣细节，避免画面发糊。'],
['rose','心形香水','Rosette','尝试水粉手绘插画风、瓶身定制英文标签与纯白底构图的精准控制。'],
['feast','微缩厨房','Miniature','用美食和微缩施工人物的尺度差制造画面记忆点，增强广告趣味性。',1]
];
let cur=0,light=-1,expanded=false;
const modal=$('dialog'),body=$('#content'),heading=$('#modalTitle'),controls=$('.arrows').outerHTML;
$('.thumbs').innerHTML=order.map(i=>films[i]).map(([name,,,,,img],i)=>'<button type="button" data-film="'+i+'" aria-label="切换到'+name+'" aria-pressed="'+(!i)+'"><img alt="" src="media/'+img+'.png"></button>').join('');
function change(n){
 cur=(n+4)%4;
 const idx=order[cur];
 $('#detail').href='#film-'+idx;
 all('.stage img').forEach((x,i)=>x.classList.toggle('active',i===idx));
 all('.thumbs button').forEach((x,i)=>x.setAttribute('aria-pressed',i===cur));
 let [name,gen,type,time]=films[idx];
 $('h1').textContent=name;$('#genre').textContent=gen;$('#type').textContent=type;$('.heroText .time').textContent=time;
 $('#num').textContent='0'+(cur+1);$('.track i').style.width=(cur+1)*25+'%';
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('.heroText').animate([{opacity:.2,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:450});
}
function show(title,html){
 modal.scrollTop=0;heading.textContent=title;body.innerHTML=html;
 if(!modal.open)modal.showModal();
}
function seekAndPlay(v,sec){
 const go=()=>{if(sec)v.currentTime=sec;v.play().catch(()=>{})};
 if(sec&&v.readyState<1){v.addEventListener('loadedmetadata',go,{once:true});v.load();}
 else go();
}
function play(i,sec){
 let [title,gen,,,src,,info]=films[i];
 show(title+'　/　'+gen,'<video controls playsinline preload="auto" src="media/'+src+'.mp4"></video><div class="galleryFoot">'+info+'</div>');
 seekAndPlay($('#content video'),sec);
}
function gallery(){
 $('#gallery').innerHTML=photos.slice(0,expanded?10:5).map(([src,name,en,,wide],i)=>'<button type="button" data-print="'+i+'" class="print '+(wide?'wide':'')+'"><span><img loading="lazy" src="media/prints/'+src+'.jpg" alt="'+name+'"></span><span class="cap">'+name+'<small>'+en+' ↗</small></span></button>').join('');
 $('#expand').textContent=expanded?'收起作品　−':'查看全部 10 幅　＋';
 $('#expand').setAttribute('aria-expanded',expanded);
}
gallery();
function zoom(i){
 light=(i+photos.length)%photos.length;
 let [src,name,en,caption]=photos[light];
 show(name+'　/　'+String(light+1).padStart(2,'0')+' — 10','<img alt="'+name+'" src="media/prints/'+src+'.jpg"><div class="galleryFoot"><span>'+caption+'</span>'+controls+'</div><details class="prompt"><summary>英文 Prompt 与生成参数</summary><p>'+promptList[light].replace(/&/g,'&amp;').replace(/</g,'&lt;')+'</p></details>');
 all('.galleryFoot button').forEach((x,i)=>x.setAttribute('aria-label',i?'下一幅':'上一幅'));
}
function step(d){if(light>=0)zoom(light+d);else if(!modal.open)change(cur+d)}
function menu(open){$('header').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').setAttribute('aria-label',open?'收起导航':'展开导航')}
document.addEventListener('click',async e=>{
 let x=e.target.closest('button,a');if(!x)return;
 if(x.id==='menu')return menu(!$('header').classList.contains('open'));
 menu(false);
 let d=x.dataset;
 if('film'in d)change(+d.film);
 if('play'in d)play(d.play==='current'?order[cur]:+d.play,+d.start);
 if('dir'in d)step(+d.dir);
 if('print'in d)zoom(+d.print);
 if(x.id==='close')modal.close();
 if(x.id==='expand'){expanded=!expanded;gallery();if(!expanded)$('.captionRow').scrollIntoView()}
 if('contact'in d)show('联系我　/　CONTACT','<div class="talk">郑云翔　·　AI 广告创意与产品<a href="mailto:z799145853@gmail.com">z799145853@gmail.com</a><button type="button" id="copy">复制邮箱</button></div>');
 if(x.id==='copy'){
 try{await navigator.clipboard.writeText($('.talk a').textContent);x.textContent='邮箱已复制'}catch{let r=document.createRange();r.selectNodeContents($('.talk a'));getSelection().removeAllRanges();getSelection().addRange(r);x.textContent=document.execCommand('copy')?'邮箱已复制':'请手动复制选中邮箱'}
 }
});
modal.addEventListener('close',()=>{modal.returnValue='';light=-1;body.replaceChildren()});
if(!('closedBy'in HTMLDialogElement.prototype)){
 const outside=(e,d)=>{const r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
 let downOutside=false;
 modal.addEventListener('pointerdown',e=>{downOutside=outside(e,modal)});
 modal.addEventListener('pointerup',e=>{if(downOutside&&outside(e,modal))modal.close()});
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')menu(false);
 if(e.target.matches('input,video')||(!modal.open&&window.scrollY>innerHeight*.6))return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')step(e.key==='ArrowRight'?1:-1);
});
$('.split input').oninput=e=>$('.split').style.setProperty('--x',e.target.value+'%');
let touch;
$('#screen').addEventListener('touchstart',e=>touch=e.touches[0],{passive:true});
$('#screen').addEventListener('touchend',e=>{if(!touch)return;let x=e.changedTouches[0].pageX-touch.pageX,y=e.changedTouches[0].pageY-touch.pageY;if(Math.abs(x)>55&&Math.abs(y)<45)step(x<0?1:-1);touch=null});
all('.chapter').forEach(row=>{
 const video=row.querySelector('video'), cues=[...row.querySelectorAll('[data-seek]')];
 if(!video||!cues.length)return;
 for(const b of cues)b.onclick=()=>seekAndPlay(video,Number(b.dataset.seek));
 video.ontimeupdate=()=>{
  const active=cues.filter(b=>Number(b.dataset.seek)<=video.currentTime).pop();
  cues.forEach(b=>b.classList.toggle('now',b===active));
 };
});
document.addEventListener('play',e=>{
 if(e.target.matches('video:not(.reel video)'))all('video').forEach(v=>{if(v!==e.target)v.pause()});
},true);

for(const area of [$('.reels > .reel'),$('.trio')]){
 if(!area)continue;
 const previews=[...area.querySelectorAll('video')];
 let active=false;
 function stop(){
  active=false;
  for(const v of previews){
   v.pause();
   if(v.readyState)v.currentTime=0;
   v.closest('.reel').classList.remove('running');
  }
 }
 function start(){
  if(!active||!previews.every(v=>v.readyState>=3)||previews.some(v=>!v.paused))return;
  for(const v of previews)v.play().catch(()=>{});
 }
 for(const v of previews){
  v.oncanplay=start;
  v.onplaying=()=>{if(active)v.closest('.reel').classList.add('running')};
 }
 area.onpointerenter=e=>{
  if(e.pointerType!=='mouse'||modal.open)return;
  active=true;
  for(const v of previews){
   v.muted=true;
   if(!v.src){v.preload='auto';v.src=v.dataset.file;}
  }
  start();
 };
 area.onpointerleave=stop;
 area.addEventListener('click',stop);
 window.addEventListener('blur',stop);
}
all('[data-frame]').forEach(x=>x.onclick=()=>show('橙子宇宙　/　'+x.innerText,'<img alt="'+x.innerText+'" src="'+x.querySelector('img').src+'">'));
