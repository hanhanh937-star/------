import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight, ArrowLeft, Play, X, Layers3, Sparkles, Globe2, Clapperboard, FileText} from 'lucide-react';
import {projects, templates, media} from './projects';
import {usePortfolioMotion} from './motion';
import './style.css';

const navigation = [['首页','home'],['关于我','about'],['AI 创作','ai'],['海外社媒','social'],['国内新媒体','domestic'],['联系方式','contact']];
const skills = ['AI Content Creation','Prompt Engineering','Overseas Trend Research','Social Media Content Strategy','Video Production','Creative Planning'];
const currentRoute = () => decodeURIComponent(location.hash.replace(/^#\/?/, '') || 'home');
const projectRoute = p => '#/project/'+p.id;

function Header({route}){
  const [open,setOpen]=useState(false);
  useEffect(()=>setOpen(false),[route]);
  const group=route.startsWith('project/') ? projects.find(p=>p.id===route.split('/')[1])?.group : route;
  return <header className="site-header"><a className="logo" href="#/home" aria-label="韩哓方首页">HAN<span>✳</span><small>个人作品集</small></a>
    <button className="nav-toggle" onClick={()=>setOpen(!open)} aria-expanded={open}>{open?'关闭':'菜单'}</button>
    <nav className={open?'visible':''} aria-label="主导航">{navigation.map(([label,id])=><a key={id} href={'#/'+id} className={group===id?'selected':''} aria-current={group===id?'page':undefined} onClick={()=>setOpen(false)}><b>{label}</b></a>)}</nav>
  </header>;
}
function MediaTile({item,onOpen}){
  return <button className="media-tile" onClick={()=>onOpen(item)}>
    <div className="media-frame">{item.kind==='image'?<img src={item.src} alt={item.title} loading="lazy"/>:
      <img src={item.poster} alt={item.title} loading="lazy" decoding="async"/>}
      <span className="tile-icon">{item.kind==='video'?<Play size={17} fill="currentColor"/>:<ArrowUpRight size={17}/>}</span>
    </div><span className="tile-meta">{item.category}</span><strong>{item.title}</strong>
  </button>;
}
function HeroMedia(){
  const root=useRef(null), video=useRef(null);
  const [posterReady,setPosterReady]=useState(false), [enabled,setEnabled]=useState(false);
  const [visible,setVisible]=useState(true), [playing,setPlaying]=useState(false);
  useEffect(()=>{
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.05});
    if(root.current)observer.observe(root.current);
    return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    if(!posterReady||!visible||enabled)return;
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    if(preference.matches||navigator.connection?.saveData)return;
    const start=()=>{if(!preference.matches)setEnabled(true)};
    const id=window.requestIdleCallback?window.requestIdleCallback(start,{timeout:2500}):window.setTimeout(start,800);
    return ()=>window.cancelIdleCallback?window.cancelIdleCallback(id):window.clearTimeout(id);
  },[posterReady,visible,enabled]);
  useEffect(()=>{
    const el=video.current;
    if(!el)return;
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync=()=>{
      if(visible&&!document.hidden&&!preference.matches&&enabled)el.play().catch(()=>{});
      else el.pause();
    };
    sync();
    document.addEventListener('visibilitychange',sync);
    preference.addEventListener('change',sync);
    return ()=>{el.pause();document.removeEventListener('visibilitychange',sync);preference.removeEventListener('change',sync)};
  },[visible,enabled]);
  return <div className="hero-media" ref={root}>
    <img className="hero-poster" src={media+'covers/home-echo.png'} alt="" fetchPriority="high" onLoad={()=>setPosterReady(true)}/>
    <video ref={video} className={'home-video '+(playing?'is-playing':'')} src={enabled?media+'ai/home-motion.mp4':undefined} muted loop playsInline preload="none" onPlaying={()=>setPlaying(true)} onError={()=>setPlaying(false)}/>
  </div>;
}
function ProjectCard({project:p,large=false}){
  return <a href={projectRoute(p)} className={'case-card '+(large?'large':'')}>
    <div className={'case-image '+(p.group==='domestic'?'account-cover':p.group==='social'?'social-cover':'')}><img src={p.cover} alt={p.cn} loading="lazy"/><span className="case-arrow"><ArrowUpRight/></span></div>
    <div className="case-info"><span className="micro">{p.number} / {p.group==='ai'?'AI CONTENT':p.group==='social'?'SOCIAL MEDIA':'CONTENT MARKETING'}</span>
      <h3>{p.cn}</h3><p>{p.title}</p><div className="case-description">{p.summary}</div><span className="read-case">查看案例 <ArrowUpRight size={15}/></span>
    </div>
  </a>;
}
function IntroHeading({kicker,title,children}){
  return <div className="intro-heading"><span className="micro">{kicker}</span><h1>{title}</h1>{children&&<p>{children}</p>}</div>;
}
function Home(){
  return <>
    <section className="home-hero"><HeroMedia/><div className="opening-curtain" aria-hidden="true"/>
      <div className="hero-overlay"/><div className="hero-content wrap">
        <span className="micro accent">● INDEPENDENT PORTFOLIO / HAN XIAOFANG</span>
        <h1><span className="title-mask"><span className="title-line">Creative Content Creator</span></span><span className="title-mask"><i className="title-line">& AI Content Specialist</i></span></h1>
        <p>AI Content Creation · Overseas Social Media · Digital Marketing</p>
        <div className="hero-actions"><a className="pill primary" href="#/projects">查看全部项目 <ArrowUpRight size={17}/></a><a className="pill" href="#/contact">联系我 <ArrowUpRight size={17}/></a></div>
      </div><div className="hero-credit">VISUAL STUDY / 10</div>
    </section>
    <section className="wrap home-intro"><div><span className="micro">01 / PROFILE</span><h2>韩哓方 <i>Han Xiaofang</i></h2></div>
      <div><p>具备近 2 年新媒体及海外内容运营经验，专注于 AI 图片与视频内容创作、海外社交媒体内容策划及数字营销。拥有从趋势洞察、创意策划、提示词设计到内容制作与发布的实践经验。</p>
        <a className="inline-link" href="#/about">关于我 <ArrowUpRight size={16}/></a></div>
      <div className="metrics"><div><b>1000+</b><span>累计上线 AI 图片及视频模板</span></div><div><b>3</b><span>海外账号 · 2 TikTok / 1 Instagram</span></div></div>
    </section>
    <section className="wrap section-block"><div className="section-title"><div><span className="motion-label">Selected Projects</span><h2>精选项目</h2></div><a className="inline-link" href="#/ai">探索 AI 内容 <ArrowUpRight size={16}/></a></div>
      <div className="case-grid">{projects.filter(p=>p.id!=='creative-collection'&&p.group!=='domestic').map(p=><ProjectCard key={p.id} project={p}/>)}</div>
    </section>
    <section className="wrap section-block"><span className="motion-label">Core Capabilities</span><h2>核心能力</h2><div className="skill-tags">{skills.map((s,i)=><span key={s}><small>0{i+1}</small>{s}</span>)}</div></section>
  </>;
}
function About(){
  return <div className="wrap page"><IntroHeading kicker="ABOUT / 01" title={<>About <i>Me</i></>}>韩哓方 · 海外内容运营 / AI 内容创作者</IntroHeading>
    <div className="about-layout"><div className="about-art"><img src={media+'covers/creator-illustration.svg'} alt="戴着耳机的卡通创作者插画"/><span className="micro">CREATOR / CHARACTER ILLUSTRATION</span></div>
      <div><h2>个人背景</h2><p>2025 届网络与新媒体专业全日制本科毕业生，具有近 2 年新媒体及海外内容运营经验。曾参与国内新媒体矩阵运营、AI 应用内容生产及海外社交媒体推广，熟悉 AI 图片与视频创作流程。</p>
        <h3>工作与教育经历</h3><div className="timeline">
          {[['2025.12 — 2026.09','重庆市九吨科技有限公司','海外内容运营 · 飞闪项目部'],['2024.10 — 2025.10','重庆融佳人力资源有限公司','新媒体运营'],['2021.09 — 2025.06','河套学院','网络与新媒体 · 本科']].map(([date,name,role])=><div key={date}><span className="micro">{date}</span><b>{name}</b><span>{role}</span></div>)}
        </div></div></div>
    <h2 className="spaced">工具与能力</h2><div className="tool-grid">
      {[ [Sparkles,'AI 工具',['ChatGPT','Gemini','即梦','可灵','Seedance']], [Layers3,'工作流程',['Codex','Prompt Engineering','AI Workflow']], [Globe2,'内容平台',['TikTok','Instagram','抖音','小红书','微信公众号']], [Clapperboard,'专业能力',['趋势研究','竞品分析','短视频策划','视频剪辑','内容运营']] ].map(([Icon,label,tags])=><article key={label}><Icon/><h3>{label}</h3><div className="tags">{tags.map(t=><span key={t}>{t}</span>)}</div></article>)}
    </div>
  </div>;
}
const groups={
  ai:['AI Content','AI 内容创作','模板制作、视频 Skill 策划与创意视觉作品。'],
  social:['Social Media','海外社媒运营','围绕海外趋势、平台特点与产品功能策划内容。'],
  domestic:['Content Marketing','国内新媒体内容','多平台内容矩阵、短视频制作与运营实践。']
};
function Category({group,onOpen}){
  const [en,cn,desc]=groups[group];
  return <div className="wrap page"><IntroHeading kicker={en.toUpperCase()} title={cn}>{desc}</IntroHeading>
    <div className="case-grid">{projects.filter(p=>p.group===group).map(p=><ProjectCard key={p.id} project={p}/>)}</div>
    {group==='ai'&&<section className="section-block"><span className="micro">VISUAL LIBRARY</span><h2>模板作品墙</h2><Gallery items={templates} onOpen={onOpen} filter/></section>}
  </div>;
}
function Gallery({items,onOpen,filter=false}){
  const [category,setCategory]=useState('全部');
  const categories=['全部',...new Set(items.map(x=>x.category))];
  return <>{filter&&<div className="filters">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>}
    <div className="gallery">{items.filter(x=>category==='全部'||x.category===category).map(x=><MediaTile key={x.src} item={x} onOpen={onOpen}/>)}</div>
  </>;
}
const skillCases=[
  ['寓言故事','AI Storytelling','围绕寓言设计故事情节与角色，规划分镜、场景生成逻辑及图片和视频提示词。',0],
  ['AI Drama','AI Short Drama','围绕短剧设计人物与剧情逻辑，规划多场景叙事及角色、场景和视频提示词。',1],
  ['Fruit House','Creative AI Video','围绕水果拟人化设计角色与场景，规划视觉风格、故事内容和生成提示词。',2],
];
function SkillCases({onOpen}){
  return <div className="skill-cases">{skillCases.map(([cn,en,desc,index])=><article key={en}>
    <MediaTile item={projects[1].works[index]} onOpen={onOpen}/><span className="micro">{en}</span><h3>{cn}</h3><p>{desc}</p>
  </article>)}</div>;
}
function SocialPlanning({photo}){
  const topics=photo?['AI 写真效果展示','AI 风格转换','照片转视频']:['热门视频开头','叙事与场景拆解','产品功能展示'];
  return <section className="section-block"><span className="micro">CONTENT STRATEGY</span><h2>趋势与内容策划</h2>
    <p>围绕平台趋势研究内容方向，结合产品功能规划视频主题与表达方式。</p>
    <div className="process">{topics.map((t,i)=><div key={t}><span className="micro">0{i+1} / CONTENT DIRECTION</span><b>{t}</b></div>)}</div>
  </section>;
}
function VisualStudies({onOpen}){
  const studies=[
    [templates[0],'光影写真','以光影层次为观察重点，提示词可描述光源方向、人物姿态和背景。'],
    [templates[8],'火焰光影','以色彩关系为观察重点，提示词可描述主色、光线与画面风格。'],
    [templates[9],'世界杯主题','以主题视觉为观察重点，提示词可描述场景、服装与动作。'],
  ];
  return <section className="section-block"><span className="micro">VISUAL STUDIES</span><h2>三件作品赏析</h2>
    <p>从光影、色彩与主题三个角度，观察作品的视觉表达和提示词设计方向。</p>
    <div className="skill-cases">{studies.map(([item,title,desc])=><article key={title}>
      <MediaTile item={item} onOpen={onOpen}/><h3>{title}</h3><p>{desc}</p>
    </article>)}</div>
  </section>;
}
function Detail({project:p,onOpen}){
  if(!p)return <div className="wrap page"><h1>未找到案例</h1><a href="#/home">返回首页</a></div>;
  const skill=p.id==='video-skill', template=p.id==='template-production'||p.id==='creative-collection';
  return <div className="wrap page detail">
    <a className="back-link" href={'#/'+p.group}><ArrowLeft size={16}/> 返回栏目</a>
    <IntroHeading kicker={'PROJECT '+p.number+' / '+groups[p.group][0].toUpperCase()} title={p.title}>{p.cn} · {p.summary}</IntroHeading>
    <div className={'detail-cover '+(p.group==='domestic'?'account-cover':p.group==='social'?'social-cover':'')}><img src={p.cover} alt={p.cn}/></div>
    <div className="detail-columns"><section><span className="micro">01 / PROJECT OVERVIEW</span><h2>项目概述</h2><p>{p.overview}</p></section>
      <section><span className="micro">02 / MY ROLE</span><h2>个人职责</h2><ul>{p.role.map(r=><li key={r}>{r}</li>)}</ul></section></div>
    <section className="section-block"><span className="micro">03 / CREATIVE PROCESS</span><h2>{skill?'交互与生成流程':'创意制作流程'}</h2>
      <div className="process">{p.process.map((s,i)=><div key={s}><span className="micro">0{i+1}</span><b>{s}</b></div>)}</div>
      {template&&<div className="detail-columns inset"><div><h3>提示词设计</h3><p>提示词设计围绕主体、场景、服装、构图、光影、风格及人物一致性展开。</p></div>
        <div><h3>生成测试与优化</h3><p>检查面部一致性、肢体细节、场景元素与视频动作连贯性，并根据生成效果调整提示词。</p></div></div>}
      {skill&&<><h3>Skill 文件结构</h3><div className="file-grid">{[['10.question.md','交互问题及选项'],['20.content-rules.md','内容生成规则'],['30.image-prompts.md','图片生成提示词'],['40.video-prompts.md','视频生成提示词'],['50.overview.md','整体说明']].map(([f,d])=><div key={f}><FileText size={18}/><b>{f}</b><span>{d}</span></div>)}</div></>}
    </section>
    {p.id==='creative-collection'&&<VisualStudies onOpen={onOpen}/>}
    {p.group==='social'&&<SocialPlanning photo={p.id==='photo-social'}/>}
    {p.group==='domestic'&&<section className="section-block"><span className="micro">CHANNELS</span><h2>内容矩阵</h2><div className="tags">{['抖音','小红书','微信公众号','视频号'].map(t=><span key={t}>{t}</span>)}</div></section>}
    <section className="section-block"><span className="micro">04 / TOOLS</span><h2>使用工具</h2><div className="tags">{p.tools.map(t=><span key={t}>{t}</span>)}</div></section>
    {(skill||p.works.length>0)&&<section className="section-block"><span className="micro">05 / FINAL WORKS</span><h2>{skill?'Skill 案例与视频':'最终作品'}</h2>
      {skill?<SkillCases onOpen={onOpen}/>:<Gallery items={p.works} onOpen={onOpen} filter={template}/>}
    </section>}
    <section className="result"><span className="micro">06 / PROJECT RESULTS</span><h2>项目成果</h2><p>{p.result}</p></section>
    <div className="next-case"><span className="micro">NEXT PROJECT</span><a href={projectRoute(projects[(projects.indexOf(p)+1)%projects.length])}>{projects[(projects.indexOf(p)+1)%projects.length].title} <ArrowUpRight/></a></div>
  </div>;
}
function Contact(){
  return <div className="wrap page contact-page"><IntroHeading kicker="CONTACT / GET IN TOUCH" title={<>Let’s Work <i>Together</i></>}>如果你对我的作品和经历感兴趣，欢迎与我联系。</IntroHeading>
    <div className="contact-options"><a href="mailto:h13983744701@163.com"><span className="micro">EMAIL</span><b>h13983744701@163.com</b><ArrowUpRight/></a>
    </div>
  </div>;
}
function App(){
  const [route,setRoute]=useState(currentRoute), [active,setActive]=useState(null);
  usePortfolioMotion(route);
  useEffect(()=>{const change=()=>{setRoute(currentRoute());setActive(null);window.scrollTo(0,0)};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[]);
  useEffect(()=>{if(!active)return;const close=e=>{if(e.key==='Escape')setActive(null)};document.addEventListener('keydown',close);document.body.style.overflow='hidden';return()=>{document.removeEventListener('keydown',close);document.body.style.overflow=''}},[active]);
  let content=route==='home'?<Home/>:route==='about'?<About/>:route==='contact'?<Contact/>:route==='projects'?<div className="wrap page"><IntroHeading kicker="PROJECT INDEX" title="All Projects">全部项目案例</IntroHeading><div className="case-grid">{projects.map(p=><ProjectCard key={p.id} project={p}/>)}</div></div>:groups[route]?<Category key={route} group={route} onOpen={setActive}/>:route.startsWith('project/')?<Detail project={projects.find(p=>p.id===route.split('/')[1])} onOpen={setActive}/>:<Home/>;
  return <><Header route={route}/><main key={route} className="page-enter">{content}</main>
    <footer className="site-footer"><div className="wrap"><span className="micro">HAN XIAOFANG / CREATIVE PORTFOLIO</span><a href="#/contact">Let’s Work Together <ArrowUpRight size={16}/></a></div></footer>
    {active&&<div className="lightbox" onClick={()=>setActive(null)}><div role="dialog" aria-modal="true" aria-label={active.title} className="lightbox-inner" onClick={e=>e.stopPropagation()}>
      <button className="close" onClick={()=>setActive(null)} autoFocus aria-label="关闭"><X/></button>
      {active.kind==='video'?<video src={active.src} poster={active.poster} controls autoPlay playsInline/>:<img src={active.src} alt={active.title}/>}
      <div><span className="micro">{active.category}</span><h3>{active.title}</h3></div>
    </div></div>}
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
