import {useLayoutEffect} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioMotion(route){
  useLayoutEffect(()=>{
    const root=document.querySelector('main');
    if(!root)return;
    const media=gsap.matchMedia();
    const find=s=>Array.from(root.querySelectorAll(s));
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      let disposed=false;
      const running=[];
      if(route==='home'){
        const curtain=root.querySelector('.opening-curtain');
        const tl=gsap.timeline({defaults:{ease:'power4.out'}});
        tl.set(curtain,{clipPath:'inset(0 0 0 0)'})
          .fromTo(root.querySelector('.hero-media'),{scale:1.13,clipPath:'inset(0 0 100% 0)'},{scale:1,clipPath:'inset(0 0 0% 0)',duration:1.65,clearProps:'transform,clipPath'},0)
          .to(curtain,{clipPath:'inset(0 0 100% 0)',duration:1.05,ease:'power3.inOut'},.12)
          .fromTo(find('.title-line'),{yPercent:115,scaleY:.72,transformOrigin:'50% 100%'},{yPercent:0,scaleY:1,duration:1.25,stagger:.13,clearProps:'transform'},.35)
          .fromTo(find('.hero-content > .micro, .hero-content > p, .hero-actions'),{y:22,opacity:0},{y:0,opacity:1,duration:.85,stagger:.09,clearProps:'transform,opacity'},.78);
      }else{
        const heading=root.querySelector('.intro-heading h1');
        if(heading)gsap.fromTo(heading,{clipPath:'inset(0 0 100% 0)',y:30,scaleY:.88,transformOrigin:'bottom'},{clipPath:'inset(0 0 0% 0)',y:0,scaleY:1,duration:1.05,ease:'power4.out',clearProps:'transform,clipPath'});
      }
      // One observer handles all one-time reveals without per-card scroll triggers.
      const reveal=new IntersectionObserver(entries=>{
        if(disposed)return;
        const entered=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
        entered.forEach((entry,i)=>{
          const el=entry.target;
          reveal.unobserve(el);
          const delay=(i%4)*.07;
          if(el.matches('.case-image, .media-frame, .detail-cover, .about-art')){
            running.push(gsap.fromTo(el,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:1.2,delay,ease:'power3.inOut',clearProps:'clipPath'}));
          }else if(el.matches('.section-block, .home-intro')){
            const headings=Array.from(el.querySelectorAll(':scope > .motion-label, :scope > .micro, :scope > h2, :scope > .section-title > div > .motion-label, :scope > .section-title > div > h2'));
            if(headings.length)running.push(gsap.fromTo(headings,{clipPath:'inset(0 0 100% 0)',y:35,scaleY:.85,transformOrigin:'bottom'},{clipPath:'inset(0 0 0% 0)',y:0,scaleY:1,duration:1.1,stagger:.1,ease:'power4.out',clearProps:'transform,clipPath'}));
          }else{
            running.push(gsap.fromTo(el,{y:40,opacity:0},{y:0,opacity:1,duration:.95,delay,ease:'power3.out',clearProps:'transform,opacity'}));
          }
        });
      },{rootMargin:'0px 0px -5% 0px',threshold:0});
      find('.section-block, .home-intro, .case-card, .media-tile, .tool-grid article, .process > div, .skill-cases > article, .skill-tags > span, .case-image, .media-frame, .detail-cover, .about-art').forEach(el=>reveal.observe(el));
      // Limit continuous scrub work to three decorative images on desktop.
      const desktop=gsap.matchMedia();
      desktop.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)',()=>{
        find('.case-image:not(.social-cover):not(.account-cover) img, .detail-cover:not(.social-cover):not(.account-cover) img, .about-art img').slice(0,3).forEach(img=>{
          gsap.fromTo(img,{yPercent:-2,scale:1.08},{yPercent:2,scale:1.08,ease:'none',scrollTrigger:{trigger:img.parentElement,start:'top bottom',end:'bottom top',scrub:1.2}});
        });
      });
      return ()=>{
        disposed=true;
        reveal.disconnect();
        running.forEach(t=>t.revert());
        desktop.revert();
      };
    });
    return ()=>media.revert();
  },[route]);
}
