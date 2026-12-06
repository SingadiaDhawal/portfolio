/* ===== Tokens ===== */
:root{--h:18;--sat:30%;--on:#0a0a0a}
[data-theme=violet]{--h:265}[data-theme=ocean]{--h:195}[data-theme=mint]{--h:155}[data-theme=rose]{--h:335}[data-theme=mono]{--sat:0%}
[data-mode=dark]{--bg:hsl(var(--h) var(--sat) 6%);--bg2:hsl(var(--h) var(--sat) 11%);--fg:hsl(var(--h) 15% 94%);--mut:hsl(var(--h) 8% 62%);--line:hsl(var(--h) 15% 94%/.16)}
[data-mode=light]{--bg:hsl(var(--h) calc(var(--sat) + 15%) 95%);--bg2:hsl(var(--h) calc(var(--sat) + 10%) 90%);--fg:hsl(var(--h) 30% 8%);--mut:hsl(var(--h) 10% 38%);--line:hsl(var(--h) 30% 8%/.18)}
:root{--a:hsl(var(--h) 95% 58%);--a2:hsl(calc(var(--h) + 45) 95% 62%)}
[data-theme=mono][data-mode=dark]{--a:#e6e6e6;--a2:#9a9a9a}
[data-theme=mono][data-mode=light]{--a:#111;--a2:#666;--on:#fff}

[data-style=editorial]{--sbg:transparent;--sbd:1px solid var(--line);--ssh:none;--sbf:none}
[data-style=glass]{--sbg:color-mix(in srgb,var(--fg) 8%,transparent);--sbd:1px solid var(--line);--ssh:0 24px 50px #0003;--sbf:blur(18px)}
[data-style=brutal]{--sbg:var(--bg2);--sbd:2px solid var(--fg);--ssh:8px 8px 0 var(--a);--sbf:none}
[data-style=solid]{--sbg:var(--bg2);--sbd:1px solid transparent;--ssh:none;--sbf:none}
[data-radius=sharp]{--r:0px;--rb:0px}[data-radius=soft]{--r:20px;--rb:12px}[data-radius=pill]{--r:44px;--rb:999px}
[data-font=bold]{--fd:'Anton',sans-serif;--fb:'DM Sans',sans-serif;--tt:uppercase;--dw:400;--ls:-.01em;--ds:15vw}
[data-font=grotesk]{--fd:'Bricolage Grotesque',sans-serif;--fb:'DM Sans',sans-serif;--tt:none;--dw:800;--ls:-.05em;--ds:14vw}
[data-font=serif]{--fd:'Fraunces',serif;--fb:'DM Sans',sans-serif;--tt:none;--dw:700;--ls:-.04em;--ds:13.5vw}
[data-font=syne]{--fd:'Syne',sans-serif;--fb:'DM Sans',sans-serif;--tt:uppercase;--dw:800;--ls:-.04em;--ds:12.5vw}
[data-font=mono]{--fd:'JetBrains Mono',monospace;--fb:'JetBrains Mono',monospace;--tt:uppercase;--dw:700;--ls:-.06em;--ds:11vw}

/* ===== Base ===== */
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--fg);font:400 1.05rem/1.6 var(--fb);transition:background .5s,color .5s;overflow-x:clip}
h1,h2,h3,h4,.logo,.huge{font-family:var(--fd);font-weight:var(--dw);text-transform:var(--tt);letter-spacing:var(--ls);line-height:.95}
a{color:inherit;text-decoration:none}button{font:inherit;color:inherit;cursor:pointer}
:focus-visible{outline:2px solid var(--a);outline-offset:3px}
::selection{background:var(--a);color:var(--on)}
body::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:90;opacity:.09;mix-blend-mode:overlay;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E")}
[data-grain=off] body::after{display:none}
.bar{position:fixed;top:0;left:0;height:3px;width:0;background:var(--a);z-index:120}
.sec{padding:clamp(80px,14vw,170px) clamp(18px,4vw,56px) 0;max-width:1500px;margin:0 auto}
.sh{font-size:clamp(2.4rem,7vw,6rem);margin-bottom:clamp(24px,4vw,56px)}

/* ===== Preloader ===== */
.pre{position:fixed;inset:0;background:var(--a);color:var(--on);z-index:200;display:flex;flex-direction:column;justify-content:space-between;padding:28px;transition:transform .9s cubic-bezier(.77,0,.18,1)}
.pre.done{transform:translateY(-100%)}
.pn{font:var(--dw) clamp(5rem,22vw,18rem)/.8 var(--fd)}.pt{font-weight:700;align-self:flex-end}

/* ===== Cursor ===== */
.cur{position:fixed;left:0;top:0;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#fff;mix-blend-mode:difference;pointer-events:none;z-index:150;display:grid;place-items:center;transition:width .3s,height .3s,margin .3s}
.cur.big{width:64px;height:64px;margin:-32px 0 0 -32px}
.cur i{font:700 .6rem var(--fb);color:#000;font-style:normal;opacity:0}
[data-cursor=off] .cur,[data-motion=off] .cur{display:none}
@media(hover:hover) and (pointer:fine){[data-cursor=on][data-motion=on] *{cursor:none!important}}
@media(hover:none){.cur{display:none}}

/* ===== Header & settings ===== */
.top{position:fixed;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:18px clamp(18px,4vw,56px);z-index:100;mix-blend-mode:normal}
.logo{font-size:1.5rem;letter-spacing:0}
.clock{font-size:.85rem;color:var(--mut)}.clock b{color:var(--fg);font-weight:500}
.setwrap{position:relative}
.gear{width:48px;height:48px;border-radius:50%;border:var(--sbd);background:var(--bg2);display:grid;place-items:center;transition:background .3s,transform .6s cubic-bezier(.2,.8,.2,1)}
.gear:hover{background:var(--a);color:var(--on)}
.gear[aria-expanded=true]{transform:rotate(180deg);background:var(--a);color:var(--on)}
.menu{position:absolute;right:0;top:60px;width:min(350px,calc(100vw - 36px));max-height:78vh;overflow:auto;padding:20px;background:var(--bg2);border:1px solid var(--line);border-radius:var(--r);box-shadow:0 30px 80px #0006;transform-origin:top right;transform:translateY(-10px) scale(.92);opacity:0;pointer-events:none;transition:.3s cubic-bezier(.2,.8,.2,1)}
.menu.open{transform:none;opacity:1;pointer-events:auto}
.menu h4{display:flex;justify-content:space-between;align-items:center;font-size:1.3rem;margin-bottom:16px}
.menu h4 button{font:500 .75rem var(--fb);text-transform:none;letter-spacing:0;background:none;border:1px solid var(--line);padding:4px 12px;border-radius:99px}
.g{margin-bottom:16px}.g label{display:block;font-size:.75rem;color:var(--mut);margin-bottom:7px}
.o{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.o button{padding:6px 13px;font:500 .8rem var(--fb);background:var(--bg);border:1px solid var(--line);border-radius:var(--rb)}
.o button.on{background:var(--a);color:var(--on);border-color:var(--a)}
.sw button{width:34px;height:34px;padding:0;border-radius:50%;background:var(--s)}.sw button.on{outline:3px solid var(--fg);outline-offset:2px}
.o input[type=color]{width:42px;height:34px;border:0;background:none;padding:0}

/* ===== Hero ===== */
.hero{position:relative;min-height:100svh;padding:100px clamp(18px,4vw,56px) 48px;display:flex;flex-direction:column;justify-content:center;gap:clamp(24px,4vh,44px);overflow:hidden}
.hero h1{position:relative;z-index:3;font-size:var(--ds);color:var(--fg);margin-top:0;pointer-events:none}
.ln{display:block;overflow:hidden;padding-bottom:.04em}.ln.r{text-align:right;color:var(--a)}
.ch{display:inline-block;transform:translateY(110%);transition:transform 1s cubic-bezier(.2,.9,.1,1);transition-delay:calc(var(--i)*55ms + .5s)}
.ready .ch{transform:none}
.hb{position:relative;z-index:4;display:flex;justify-content:space-between;align-items:flex-end;gap:20px}
.intro{max-width:34ch;font-size:1.1rem;color:var(--mut)}.intro b{color:var(--fg);font-weight:500}
.scroll{display:flex;align-items:center;gap:12px;font-size:.85rem}
.scroll span{width:1px;height:54px;background:var(--fg);transform-origin:top;animation:sc 2s ease-in-out infinite}
@keyframes sc{0%{transform:scaleY(0)}50%{transform:scaleY(1)}100%{transform:scaleY(1);opacity:0}}

/* ===== Marquee ===== */
.strip{border-block:1px solid var(--line);overflow:hidden;padding:18px 0}
.mq{display:flex;gap:48px;width:max-content;will-change:transform}
.mq span{font:var(--dw) clamp(1.2rem,3vw,2.2rem) var(--fd);text-transform:var(--tt);white-space:nowrap}
.mq span::after{content:"✦";color:var(--a);margin-left:48px}
.mq.big{gap:40px;margin-bottom:10px}.mq.big span{font-size:clamp(4rem,13vw,11rem);line-height:1}.mq.big span::after{content:"";margin:0}
.mq.out span{color:transparent;-webkit-text-stroke:1.5px var(--fg)}
.skills{padding-inline:0;max-width:none;overflow:hidden}

/* ===== About ===== */
.lead{font:var(--dw) clamp(1.6rem,4vw,3.4rem)/1.2 var(--fd);text-transform:none;letter-spacing:-.02em;max-width:24em}
[data-font=bold] .lead{font-family:var(--fb);font-weight:500}
.lead .w{opacity:.18;transition:opacity .3s}.lead .w.on{opacity:1}
.stats{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.st{background:var(--sbg);border:var(--sbd);box-shadow:var(--ssh);backdrop-filter:var(--sbf);border-radius:var(--r);padding:28px}
.st b{font:var(--dw) clamp(2.6rem,5vw,4.4rem) var(--fd);color:var(--a)}.st em{font-style:normal;color:var(--a);font-size:1.4rem}
.st small{display:block;color:var(--mut);font-size:.9rem;margin-top:6px}

/* ===== Horizontal projects ===== */
.hs{position:relative}
.stick{position:sticky;top:0;height:100vh;overflow:hidden;display:flex;flex-direction:column;justify-content:center;padding-top:60px}
.stick .sh{padding-inline:clamp(18px,4vw,56px);margin-bottom:3vh}
.ht{display:flex;gap:clamp(18px,3vw,40px);padding-inline:clamp(18px,4vw,56px);width:max-content;will-change:transform}
.pc{width:min(78vw,760px);height:min(60vh,520px);display:grid;grid-template-columns:1.1fr 1fr;background:var(--sbg);border:var(--sbd);box-shadow:var(--ssh);backdrop-filter:var(--sbf);border-radius:var(--r);overflow:hidden;transition:transform .4s}
.pc:hover{transform:translateY(-8px)}
.vis{position:relative;display:grid;place-items:center;background:radial-gradient(circle at var(--mx,30%) var(--my,30%),var(--a),var(--a2) 55%,var(--bg2));color:var(--on);overflow:hidden}
.vis b{font:var(--dw) clamp(2.4rem,5.5vw,4.6rem) var(--fd);text-transform:var(--tt);text-align:center;line-height:1;transition:transform .4s}
.pc:hover .vis b{transform:scale(1.1) rotate(-2deg)}
.vis.has-app-ico{background:var(--bg2)}
.card-ico{width:112px;height:112px;border-radius:26px;object-fit:cover;box-shadow:0 16px 36px #0004;transition:transform .4s}
.pc:hover .card-ico{transform:scale(1.08)}
.inf{padding:clamp(18px,2.4vw,32px);display:flex;flex-direction:column;justify-content:flex-end;gap:10px}
.inf small{color:var(--a)}.inf h3{font-size:clamp(1.5rem,2.4vw,2.2rem)}.inf p{color:var(--mut);font-size:.95rem}
.tg2{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.tg2 span{padding:3px 11px;border:1px solid var(--line);border-radius:var(--rb);font-size:.75rem}
[data-projects=grid] .hs{height:auto!important}
[data-projects=grid] .stick{position:static;height:auto;display:block;padding:clamp(80px,14vw,170px) clamp(18px,4vw,56px) 0;max-width:1500px;margin:0 auto}
[data-projects=grid] .stick .sh{padding:0}
[data-projects=grid] .ht{width:auto;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,480px),1fr));transform:none!important}
[data-projects=grid] .pc{width:auto;height:340px}

/* ===== Experience ===== */
.row{border-top:1px solid var(--line)}.row:last-child{border-bottom:1px solid var(--line)}
.rh{width:100%;background:none;border:0;text-align:left;display:flex;justify-content:space-between;align-items:baseline;gap:20px;padding:26px 0;flex-wrap:wrap;transition:padding .4s,color .3s}
.rh h3{font-size:clamp(1.8rem,4.4vw,3.6rem);transition:transform .4s}
.rh span{color:var(--mut)}
.row:hover .rh h3,.row.open .rh h3{transform:translateX(14px);color:var(--a)}
.rb{display:grid;grid-template-rows:0fr;transition:grid-template-rows .5s cubic-bezier(.2,.8,.2,1)}
.rb>ul{overflow:hidden;min-height:0;padding-left:20px;color:var(--mut);max-width:62ch}
.rb li{margin-bottom:8px}.row.open .rb{grid-template-rows:1fr}.row.open .rb>ul{padding-bottom:26px}

/* ===== Skills detail ===== */
.sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px;padding:60px clamp(18px,4vw,56px) 0;max-width:1500px;margin:0 auto}
.sg h4{font-size:1.4rem;color:var(--a);margin-bottom:8px}.sg p{color:var(--mut)}

/* ===== Contact ===== */
.huge{font-size:clamp(3rem,11vw,10rem);margin-bottom:5vw}
.mail{display:inline-block;font:var(--dw) clamp(1.3rem,4vw,3.4rem) var(--fd);text-transform:none;letter-spacing:-.02em;background:linear-gradient(var(--a),var(--a)) 0 100%/0 3px no-repeat;transition:background-size .5s,color .3s;padding-bottom:6px}
.mail:hover{background-size:100% 3px;color:var(--a)}
.soc{display:flex;gap:28px;flex-wrap:wrap;margin-top:40px}.soc a{border-bottom:1px solid var(--line);padding-bottom:3px;transition:.3s}.soc a:hover{color:var(--a);border-color:var(--a)}
footer{display:flex;justify-content:space-between;margin-top:clamp(70px,12vw,150px);padding:26px 0 30px;border-top:1px solid var(--line);color:var(--mut);font-size:.9rem}

/* ===== Section dots ===== */
.dots{position:fixed;right:18px;top:50%;translate:0 -50%;display:flex;flex-direction:column;gap:12px;z-index:80}
.dots a{width:9px;height:9px;border-radius:50%;border:1px solid var(--fg);transition:.3s;position:relative}
.dots a.on{background:var(--a);border-color:var(--a);transform:scale(1.5)}
.dots a::before{content:attr(data-l);position:absolute;right:20px;top:-4px;font-size:.72rem;opacity:0;transition:.3s;white-space:nowrap}.dots a:hover::before{opacity:1}

/* ===== Reveal ===== */
.rv{opacity:0;transform:translateY(40px);transition:opacity .9s,transform .9s cubic-bezier(.2,.8,.2,1)}.rv.in{opacity:1;transform:none}
[data-motion=off] *,[data-motion=off] *::before,[data-motion=off] *::after{animation:none!important;transition:none!important}
[data-motion=off] .rv{opacity:1;transform:none}[data-motion=off] .ch{transform:none}[data-motion=off] .pre{display:none}
@media(prefers-reduced-motion:reduce){.ch{transform:none}.rv{opacity:1;transform:none}.scroll span{animation:none}}

/* ===== Responsive ===== */
@media(max-width:900px){
  .clock,.dots{display:none}
  .hs{height:auto!important}.stick{position:static;height:auto;display:block;padding:100px 18px 0}.stick .sh{padding:0}
  .ht{width:auto;padding:0;flex-direction:column;transform:none!important}
  .pc{width:100%;height:auto;grid-template-columns:1fr}.vis{min-height:200px}
  .hero h1{font-size:min(var(--ds),19vw)}
}

/* ===== v3 additions: speed, UX, Play Store app ===== */
.skip{position:fixed;left:16px;top:-60px;z-index:300;background:var(--a);color:var(--on);padding:10px 16px;border-radius:var(--rb);font-weight:700;transition:top .2s}.skip:focus{top:12px}
.toast{position:fixed;left:50%;bottom:28px;translate:-50% 30px;background:var(--fg);color:var(--bg);padding:10px 20px;border-radius:99px;font-weight:500;font-size:.9rem;opacity:0;pointer-events:none;transition:.35s;z-index:300}.toast.show{opacity:1;translate:-50% 0}
.hb>div{max-width:520px}
.hl{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;margin-top:18px;font-size:.92rem}
.hl a:not(.pbtn){border-bottom:1px solid var(--line);padding-bottom:2px;transition:.25s}.hl a:not(.pbtn):hover{color:var(--a);border-color:var(--a)}
.pbtn{display:inline-block;background:var(--a);color:var(--on);font-weight:700;padding:11px 22px;border-radius:var(--rb);transition:transform .25s,filter .25s}.pbtn:hover{filter:brightness(1.1)}
.stats{margin-top:clamp(40px,6vw,90px);grid-template-columns:repeat(auto-fit,minmax(210px,1fr))}
.play{padding-top:clamp(70px,10vw,130px)}
.pf{display:grid;grid-template-columns:auto 1fr;gap:clamp(18px,3vw,40px);align-items:center;background:var(--sbg);border:var(--sbd);box-shadow:var(--ssh);backdrop-filter:var(--sbf);border-radius:var(--r);padding:clamp(22px,4vw,48px)}
.ico{width:clamp(72px,10vw,120px);height:auto;aspect-ratio:1;object-fit:cover;border-radius:22%;box-shadow:0 12px 30px #0005;flex:none}
.pi small{color:var(--a);font-weight:500}.pi h2{font-size:clamp(2rem,5vw,4rem);margin:6px 0 10px}.pi p{color:var(--mut);max-width:60ch}
.lk{color:var(--a);font-weight:500;margin-top:4px;width:max-content;border-bottom:1px solid transparent;transition:.25s}.lk:hover{border-color:var(--a)}
.mail{border:0;color:inherit;text-align:left;cursor:pointer;word-break:break-all}
.mail::after{content:"Copy";font:500 .8rem var(--fb);margin-left:14px;padding:3px 12px;border:1px solid var(--line);border-radius:99px;vertical-align:middle;color:var(--mut)}
.exp,.ct,.sg{content-visibility:auto;contain-intrinsic-size:auto 600px}
@media(max-width:900px){.pf{grid-template-columns:1fr}.hb{flex-direction:column;align-items:flex-start}.scroll{display:none}}

/* ===== Portfolio polish: dual app showcase, responsive settings, accessibility ===== */
.moksh-card{margin-top:18px}
.app-note{font-size:.82rem;color:var(--mut)}
.pi .hl{align-items:center}
.pf+.pf{margin-top:18px}
.menu{overscroll-behavior:contain}
.menu button:focus-visible,.gear:focus-visible,a:focus-visible,button:focus-visible{
  outline:2px solid var(--a);outline-offset:4px
}
@media(max-width:600px){
  .menu{position:fixed;top:74px;right:12px;left:12px;width:auto;max-height:calc(100svh - 92px);overflow:auto}
  .pf{gap:18px}
  .moksh-card .hl{align-items:flex-start}
}
@media(hover:none){.cur{display:none}}
  
