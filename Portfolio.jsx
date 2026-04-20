/**
 * Portfolio.jsx — Dark & Techy Developer Portfolio
 * Components: LaserFlow (bg), TiltedCard (projects), ShapeBlur (skills)
 * Dependencies: three  →  npm install three
 *
 * ─── CUSTOMIZE BELOW ─────────────────────────────────────────
 */
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const CONFIG = {
  name: 'Alex Chen',
  role: 'Full-Stack Engineer',
  tagline: 'I build scalable systems and craft interfaces people love to use.',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  email: 'hello@example.com',
};

const PROJECTS = [
  {
    title: 'Neural Dashboard',
    description:
      'Real-time analytics platform processing 1M+ events/day with WebSocket streaming and D3 visualisations.',
    tags: ['React', 'Node.js', 'WebSocket', 'D3'],
    gradient: 'linear-gradient(135deg,#050d1a 0%,#0a1f3a 60%,#071628 100%)',
    accent: '#00d4ff',
  },
  {
    title: 'CloudSync CLI',
    description:
      'Multi-cloud file synchronisation tool with end-to-end encryption and delta compression in Go.',
    tags: ['Go', 'AWS', 'GCP', 'Encryption'],
    gradient: 'linear-gradient(135deg,#050f0a 0%,#0a2018 60%,#071810 100%)',
    accent: '#00ff88',
  },
  {
    title: 'CodeReview AI',
    description:
      'GitHub bot that performs intelligent code review using LLMs, catching bugs before they reach production.',
    tags: ['Python', 'LLM', 'GitHub API', 'FastAPI'],
    gradient: 'linear-gradient(135deg,#0d0516 0%,#1a0d30 60%,#0f0820 100%)',
    accent: '#8b5cf6',
  },
];

const SKILLS = [
  'TypeScript', 'React', 'Node.js', 'Python', 'Go',
  'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'AWS',
  'GraphQL', 'REST APIs', 'WebSockets', 'CI/CD', 'TDD',
];

/* ─────────────────────────────────────────────────────────────
   GLOBAL CSS
───────────────────────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=JetBrains+Mono:ital,wght@0,400;0,500;1,400&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
:root{
  --bg:#05080f;--surface:#090e1d;--border:#18213a;
  --cyan:#00d4ff;--purple:#8b5cf6;--green:#00ff88;
  --text:#dde5f0;--muted:#3f4f68;--radius:12px;
}
body{background:var(--bg);color:var(--text);font-family:'JetBrains Mono',monospace;overflow-x:hidden;-webkit-font-smoothing:antialiased}
h1,h2,h3{font-family:'Syne',sans-serif}
a{color:inherit;text-decoration:none}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:var(--bg)}::-webkit-scrollbar-thumb{background:var(--border);border-radius:2px}

/* NAV */
.pf-nav{position:fixed;top:0;left:0;right:0;z-index:100;display:flex;align-items:center;justify-content:space-between;padding:1.1rem 3rem;background:rgba(5,8,15,0.65);backdrop-filter:blur(20px);border-bottom:1px solid rgba(24,33,58,0.5)}
.pf-logo{font-family:'Syne',sans-serif;font-weight:800;font-size:1.1rem;color:var(--cyan);letter-spacing:-0.01em}
.pf-navlinks{display:flex;gap:2rem}
.pf-navlinks a{color:var(--muted);font-size:0.68rem;letter-spacing:0.18em;text-transform:uppercase;transition:color .2s}
.pf-navlinks a:hover{color:var(--text)}

/* HERO */
.pf-hero{position:relative;height:100vh;min-height:600px;display:flex;align-items:center;overflow:hidden}
.pf-hero-bg{position:absolute;inset:0;z-index:0}
.pf-hero-over{position:absolute;inset:0;z-index:2;background:linear-gradient(to right,rgba(5,8,15,.97) 30%,rgba(5,8,15,.55) 65%,rgba(5,8,15,.15) 100%)}
.pf-hero-bottom{position:absolute;bottom:0;left:0;right:0;height:260px;z-index:3;background:linear-gradient(to bottom,transparent,var(--bg))}
.pf-hero-content{position:relative;z-index:10;padding:0 3rem;max-width:680px}
.pf-badge{display:inline-flex;align-items:center;gap:.5rem;font-size:.65rem;letter-spacing:.2em;text-transform:uppercase;color:var(--cyan);border:1px solid rgba(0,212,255,.25);border-radius:100px;padding:.3rem 1rem;margin-bottom:1.8rem}
.pf-badge-dot{width:5px;height:5px;border-radius:50%;background:var(--cyan);animation:blink 2s ease infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.2}}
.pf-name{font-size:clamp(2.8rem,7vw,5.5rem);font-weight:800;line-height:1;letter-spacing:-.03em;margin-bottom:1.1rem;color:var(--text)}
.pf-name-hi{color:var(--cyan)}
.pf-role{font-size:.88rem;color:var(--muted);font-style:italic;margin-bottom:.5rem}
.pf-tagline{font-size:.85rem;color:var(--muted);line-height:1.9;max-width:420px;margin-bottom:2.5rem}
.pf-ctas{display:flex;gap:1rem;align-items:center}
.pf-btn{display:inline-flex;align-items:center;gap:.5rem;font-family:'Syne',sans-serif;font-weight:700;font-size:.78rem;letter-spacing:.05em;padding:.7rem 1.7rem;border-radius:6px;border:none;cursor:pointer;transition:all .2s}
.pf-btn-p{background:var(--cyan);color:#040710}.pf-btn-p:hover{opacity:.85;transform:translateY(-2px)}
.pf-btn-g{background:transparent;color:var(--text);border:1px solid var(--border)}.pf-btn-g:hover{border-color:var(--cyan);color:var(--cyan);transform:translateY(-2px)}
.pf-scroll{position:absolute;bottom:2.5rem;left:50%;transform:translateX(-50%);z-index:10;display:flex;flex-direction:column;align-items:center;gap:.5rem;color:var(--muted);font-size:.58rem;letter-spacing:.2em;text-transform:uppercase}
.pf-scroll-line{width:1px;height:50px;background:linear-gradient(to bottom,var(--cyan),transparent);animation:scrollAni 1.8s ease-in-out infinite}
@keyframes scrollAni{0%{opacity:0;transform:scaleY(0);transform-origin:top}50%{opacity:1;transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{opacity:0;transform:scaleY(0);transform-origin:bottom}}

/* SECTIONS */
.pf-section{padding:7rem 3rem;max-width:1100px;margin:0 auto}
.pf-slabel{font-size:.65rem;letter-spacing:.25em;text-transform:uppercase;color:var(--cyan);margin-bottom:.7rem;display:flex;align-items:center;gap:.75rem}
.pf-slabel::after{content:'';flex:1;height:1px;background:var(--border);max-width:60px}
.pf-stitle{font-size:clamp(1.6rem,4vw,2.5rem);font-weight:800;letter-spacing:-.02em;margin-bottom:3rem;color:var(--text)}

/* PROJECTS GRID */
.pf-pgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1.5rem}
.pf-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;cursor:pointer;transform-style:preserve-3d;position:relative;transition:box-shadow .2s}
.pf-card:hover{box-shadow:0 0 0 1px var(--border),0 24px 60px rgba(0,0,0,.5)}
.pf-cthumb{height:168px;position:relative;overflow:hidden}
.pf-cthumb-label{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:rgba(255,255,255,.06);letter-spacing:.15em;pointer-events:none}
.pf-cdot{position:absolute;top:.9rem;right:.9rem;width:7px;height:7px;border-radius:50%}
.pf-cbody{padding:1.4rem}
.pf-ctitle{font-family:'Syne',sans-serif;font-size:1rem;font-weight:700;margin-bottom:.55rem;color:var(--text)}
.pf-cdesc{font-size:.72rem;color:var(--muted);line-height:1.85;margin-bottom:1.1rem}
.pf-ctags{display:flex;flex-wrap:wrap;gap:.35rem}
.pf-ctag{font-size:.62rem;padding:.18rem .6rem;border-radius:4px;background:rgba(0,212,255,.06);color:var(--cyan);border:1px solid rgba(0,212,255,.15)}
.pf-glare{position:absolute;inset:0;pointer-events:none;border-radius:var(--radius);z-index:10}

/* SKILLS */
.pf-slayout{display:grid;grid-template-columns:1fr 380px;gap:4rem;align-items:center}
@media(max-width:768px){.pf-slayout{grid-template-columns:1fr}}
.pf-chips{display:flex;flex-wrap:wrap;gap:.7rem}
.pf-chip{display:flex;align-items:center;gap:.45rem;padding:.5rem 1rem;background:var(--surface);border:1px solid var(--border);border-radius:100px;font-size:.72rem;color:var(--text);transition:border-color .2s,color .2s;cursor:default}
.pf-chip:hover{border-color:var(--cyan);color:var(--cyan)}
.pf-chip::before{content:'';width:4px;height:4px;border-radius:50%;background:currentColor;opacity:.5}
.pf-sbwrap{width:100%;height:380px;opacity:.55}

/* CONTACT */
.pf-ccard{background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:5rem 3rem;text-align:center;position:relative;overflow:hidden}
.pf-ccard::before{content:'';position:absolute;top:-60%;left:50%;transform:translateX(-50%);width:500px;height:500px;background:radial-gradient(circle,rgba(0,212,255,.05) 0%,transparent 65%);pointer-events:none}
.pf-ctitle-big{font-size:clamp(1.8rem,5vw,3rem);font-weight:800;letter-spacing:-.02em;margin-bottom:1rem}
.pf-csub{font-size:.82rem;color:var(--muted);max-width:380px;margin:0 auto 2.5rem;line-height:1.9}
.pf-clinks{display:flex;justify-content:center;gap:2rem;flex-wrap:wrap}
.pf-clink{display:flex;align-items:center;gap:.45rem;color:var(--muted);font-size:.78rem;transition:color .2s}
.pf-clink:hover{color:var(--cyan)}
.pf-footer{text-align:center;padding:2rem;color:var(--muted);font-size:.65rem;border-top:1px solid var(--border);letter-spacing:.1em}

/* ENTRY ANIMATIONS */
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.pf-hero-content>*{animation:fadeUp .65s ease both}
.pf-hero-content>*:nth-child(1){animation-delay:.1s}
.pf-hero-content>*:nth-child(2){animation-delay:.22s}
.pf-hero-content>*:nth-child(3){animation-delay:.3s}
.pf-hero-content>*:nth-child(4){animation-delay:.38s}
.pf-hero-content>*:nth-child(5){animation-delay:.46s}
`;

/* ─────────────────────────────────────────────────────────────
   LASER FLOW
───────────────────────────────────────────────────────────── */
const LF_VERT = `
precision highp float;
attribute vec3 position;
void main(){ gl_Position = vec4(position, 1.0); }
`;

const LF_FRAG = `
#ifdef GL_ES
#extension GL_OES_standard_derivatives : enable
#endif
precision highp float;
precision mediump int;

uniform float iTime;
uniform vec3  iResolution;
uniform vec4  iMouse;
uniform float uWispDensity;
uniform float uTiltScale;
uniform float uFlowTime;
uniform float uFogTime;
uniform float uBeamXFrac;
uniform float uBeamYFrac;
uniform float uFlowSpeed;
uniform float uVLenFactor;
uniform float uHLenFactor;
uniform float uFogIntensity;
uniform float uFogScale;
uniform float uWSpeed;
uniform float uWIntensity;
uniform float uFlowStrength;
uniform float uDecay;
uniform float uFalloffStart;
uniform float uFogFallSpeed;
uniform vec3  uColor;
uniform float uFade;

#define PI          3.14159265359
#define TWO_PI      6.28318530718
#define EPS         1e-6
#define DT_LOCAL    0.0038
#define EDGE_SOFT   (DT_LOCAL*4.0)
#define TAP_RADIUS  6
#define R_H         150.0
#define R_V         150.0
#define FLARE_HEIGHT 16.0
#define FLARE_AMOUNT 8.0
#define FLARE_EXP   2.0
#define TOP_FADE_START 0.1
#define TOP_FADE_EXP 1.0
#define FLOW_PERIOD  0.5
#define FLOW_SHARPNESS 1.5
#define W_BASE_X    1.5
#define W_LAYER_GAP 0.25
#define W_LANES     10
#define W_SIDE_DECAY 0.5
#define W_HALF      0.01
#define W_AA        0.15
#define W_CELL      20.0
#define W_SEG_MIN   0.01
#define W_SEG_MAX   0.55
#define W_CURVE_AMOUNT 15.0
#define W_CURVE_RANGE (FLARE_HEIGHT-3.0)
#define W_BOTTOM_EXP 10.0
#define FOG_ON      1
#define FOG_CONTRAST 1.2
#define FOG_OCTAVES 5
#define FOG_BOTTOM_BIAS 0.8
#define FOG_TILT_MAX_X  0.35
#define FOG_TILT_SHAPE  1.5
#define FOG_BEAM_MIN 0.0
#define FOG_BEAM_MAX 0.75
#define FOG_MASK_GAMMA 0.5
#define FOG_EXPAND_SHAPE 12.2
#define FOG_EDGE_MIX 0.5
#define HFOG_EDGE_START 0.20
#define HFOG_EDGE_END   0.98
#define HFOG_EDGE_GAMMA 1.4
#define HFOG_Y_RADIUS   25.0
#define HFOG_Y_SOFT     60.0
#define EDGE_X0   0.22
#define EDGE_X1   0.995
#define EDGE_X_GAMMA 1.25
#define EDGE_LUMA_T0 0.0
#define EDGE_LUMA_T1 2.0
#define DITHER_STRENGTH 1.0

float g(float x){return x<=0.00031308?12.92*x:1.055*pow(x,1.0/2.4)-0.055;}
float bs(vec2 p,vec2 q,float powr){float d=distance(p,q),f=powr*uFalloffStart,r=(f*f)/(d*d+EPS);return powr*min(1.0,r);}
float bsa(vec2 p,vec2 q,float powr,vec2 s){vec2 d=p-q;float dd=(d.x*d.x)/(s.x*s.x)+(d.y*d.y)/(s.y*s.y),f=powr*uFalloffStart,r=(f*f)/(dd+EPS);return powr*min(1.0,r);}
float tri01(float x){float f=fract(x);return 1.0-abs(f*2.0-1.0);}
float tauWf(float t,float tmin,float tmax){float a=smoothstep(tmin,tmin+EDGE_SOFT,t),b=1.0-smoothstep(tmax-EDGE_SOFT,tmax,t);return max(0.0,a*b);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+34.123);return fract(p.x*p.y);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);float a=h21(i),b=h21(i+vec2(1,0)),c=h21(i+vec2(0,1)),d=h21(i+vec2(1,1));vec2 u=f*f*(3.0-2.0*f);return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}
float fbm2(vec2 p){float v=0.0,amp=0.6;mat2 m=mat2(0.86,0.5,-0.5,0.86);for(int i=0;i<FOG_OCTAVES;++i){v+=amp*vnoise(p);p=m*p*2.03+17.1;amp*=0.52;}return v;}
float rGate(float x,float l){float a=smoothstep(0.0,W_AA,x),b=1.0-smoothstep(l,l+W_AA,x);return max(0.0,a*b);}
float flareY(float y){float t=clamp(1.0-(clamp(y,0.0,FLARE_HEIGHT)/max(FLARE_HEIGHT,EPS)),0.0,1.0);return pow(t,FLARE_EXP);}

float vWisps(vec2 uv,float topF){
  float y=uv.y,yf=(y+uFlowTime*uWSpeed)/W_CELL;
  float dRaw=clamp(uWispDensity,0.0,2.0),d=dRaw<=0.0?1.0:dRaw;
  float lanesF=floor(float(W_LANES)*min(d,1.0)+0.5);
  int lanes=int(max(1.0,lanesF));
  float sp=min(d,1.0),ep=max(d-1.0,0.0);
  float fm=flareY(max(y,0.0)),rm=clamp(1.0-(y/max(W_CURVE_RANGE,EPS)),0.0,1.0),cm=fm*rm;
  const float G=0.05;float xS=1.0+(FLARE_AMOUNT*W_CURVE_AMOUNT*G)*cm;
  float sPix=clamp(y/R_V,0.0,1.0),bGain=pow(1.0-sPix,W_BOTTOM_EXP),sum=0.0;
  for(int s=0;s<2;++s){
    float sgn=s==0?-1.0:1.0;
    for(int i=0;i<W_LANES;++i){
      if(i>=lanes)break;
      float off=W_BASE_X+float(i)*W_LAYER_GAP,xc=sgn*(off*xS);
      float dx=abs(uv.x-xc),lat=1.0-smoothstep(W_HALF,W_HALF+W_AA,dx),amp=exp(-off*W_SIDE_DECAY);
      float seed=h21(vec2(off,sgn*17.0)),yf2=yf+seed*7.0,ci=floor(yf2),fy=fract(yf2);
      float seg=mix(W_SEG_MIN,W_SEG_MAX,h21(vec2(ci,off*2.3)));
      float spR=h21(vec2(ci,off+sgn*31.0)),seg1=rGate(fy,seg)*step(spR,sp);
      if(ep>0.0){float spR2=h21(vec2(ci*3.1+7.0,off*5.3+sgn*13.0));float f2=fract(fy+0.5);seg1+=rGate(f2,seg*0.9)*step(spR2,ep);}
      sum+=amp*lat*seg1;
    }
  }
  float span=smoothstep(-3.0,0.0,y)*(1.0-smoothstep(R_V-6.0,R_V,y));
  return uWIntensity*sum*topF*bGain*span;
}

void mainImage(out vec4 fc,in vec2 frag){
  vec2 C=iResolution.xy*.5;float invW=1.0/max(C.x,1.0);
  vec2 sc=(512.0/iResolution.xy)*.4;
  vec2 uv=(frag-C)*sc,off=vec2(uBeamXFrac*iResolution.x*sc.x,uBeamYFrac*iResolution.y*sc.y);
  vec2 uvc=uv-off;
  float a=0.0,b=0.0;
  float basePhase=1.5*PI+uDecay*.5;float tauMin=basePhase-uDecay;float tauMax=basePhase;
  float cx=clamp(uvc.x/(R_H*uHLenFactor),-1.0,1.0),tH=clamp(TWO_PI-acos(cx),tauMin,tauMax);
  for(int k=-TAP_RADIUS;k<=TAP_RADIUS;++k){
    float tu=tH+float(k)*DT_LOCAL,wt=tauWf(tu,tauMin,tauMax);if(wt<=0.0)continue;
    float spd=max(abs(sin(tu)),0.02),u=clamp((basePhase-tu)/max(uDecay,EPS),0.0,1.0),env=pow(1.0-abs(u*2.0-1.0),0.8);
    vec2 p=vec2((R_H*uHLenFactor)*cos(tu),0.0);
    a+=wt*bs(uvc,p,env*spd);
  }
  float yPix=uvc.y,cy=clamp(-yPix/(R_V*uVLenFactor),-1.0,1.0),tV=clamp(TWO_PI-acos(cy),tauMin,tauMax);
  for(int k=-TAP_RADIUS;k<=TAP_RADIUS;++k){
    float tu=tV+float(k)*DT_LOCAL,wt=tauWf(tu,tauMin,tauMax);if(wt<=0.0)continue;
    float yb=(-R_V)*cos(tu),s=clamp(yb/R_V,0.0,1.0),spd=max(abs(sin(tu)),0.02);
    float env=pow(1.0-s,0.6)*spd;
    float cap=1.0-smoothstep(TOP_FADE_START,1.0,s);cap=pow(cap,TOP_FADE_EXP);env*=cap;
    float ph=s/max(FLOW_PERIOD,EPS)+uFlowTime*uFlowSpeed;
    float fl=pow(tri01(ph),FLOW_SHARPNESS);
    env*=mix(1.0-uFlowStrength,1.0,fl);
    float yp=(-R_V*uVLenFactor)*cos(tu),m=pow(smoothstep(FLARE_HEIGHT,0.0,yp),FLARE_EXP),wx=1.0+FLARE_AMOUNT*m;
    vec2 sig=vec2(wx,1.0),p=vec2(0.0,yp);
    float mask=step(0.0,yp);
    b+=wt*bsa(uvc,p,mask*env,sig);
  }
  float sPix=clamp(yPix/R_V,0.0,1.0),topA=pow(1.0-smoothstep(TOP_FADE_START,1.0,sPix),TOP_FADE_EXP);
  float L=a+b*topA;
  float w=vWisps(vec2(uvc.x,yPix),topA);
  float fog=0.0;
#if FOG_ON
  vec2 fuv=uvc*uFogScale;
  float mAct=step(1.0,length(iMouse.xy)),nx=((iMouse.x-C.x)*invW)*mAct;
  float ax=abs(nx);
  float stMag=mix(ax,pow(ax,FOG_TILT_SHAPE),0.35);
  float st=sign(nx)*stMag*uTiltScale;
  st=clamp(st,-FOG_TILT_MAX_X,FOG_TILT_MAX_X);
  vec2 dir=normalize(vec2(st,1.0));
  fuv+=uFogTime*uFogFallSpeed*dir;
  vec2 prp=vec2(-dir.y,dir.x);
  fuv+=prp*(0.08*sin(dot(uvc,prp)*0.08+uFogTime*0.9));
  float n=fbm2(fuv+vec2(fbm2(fuv+vec2(7.3,2.1)),fbm2(fuv+vec2(-3.7,5.9)))*0.6);
  n=pow(clamp(n,0.0,1.0),FOG_CONTRAST);
  float pixW=1.0/max(iResolution.y,1.0);
#ifdef GL_OES_standard_derivatives
  float wL=max(fwidth(L),pixW);
#else
  float wL=pixW;
#endif
  float m0=pow(smoothstep(FOG_BEAM_MIN-wL,FOG_BEAM_MAX+wL,L),FOG_MASK_GAMMA);
  float bm=1.0-pow(1.0-m0,FOG_EXPAND_SHAPE);bm=mix(bm*m0,bm,FOG_EDGE_MIX);
  float yP=1.0-smoothstep(HFOG_Y_RADIUS,HFOG_Y_RADIUS+HFOG_Y_SOFT,abs(yPix));
  float nxF=abs((frag.x-C.x)*invW),hE=1.0-smoothstep(HFOG_EDGE_START,HFOG_EDGE_END,nxF);hE=pow(clamp(hE,0.0,1.0),HFOG_EDGE_GAMMA);
  float hW=mix(1.0,hE,clamp(yP,0.0,1.0));
  float bBias=mix(1.0,1.0-sPix,FOG_BOTTOM_BIAS);
  float bFog=uFogIntensity*1.8;
  float radFade=1.0-smoothstep(0.0,0.7,length(uvc)/120.0);
  fog=n*bFog*bBias*bm*hW*radFade;
#endif
  float LF=L+fog;
  float dith=(h21(frag)-0.5)*(DITHER_STRENGTH/255.0);
  float tone=g(LF+w);
  vec3 col=tone*uColor+dith;
  float alpha=clamp(g(L+w*0.6)+dith*0.6,0.0,1.0);
  float nxE=abs((frag.x-C.x)*invW),xF=pow(clamp(1.0-smoothstep(EDGE_X0,EDGE_X1,nxE),0.0,1.0),EDGE_X_GAMMA);
  float scene=LF+max(0.0,w)*0.5,hi=smoothstep(EDGE_LUMA_T0,EDGE_LUMA_T1,scene);
  float eM=mix(xF,1.0,hi);
  col*=eM;alpha*=eM;
  col*=uFade;alpha*=uFade;
  fc=vec4(col,alpha);
}

void main(){vec4 fc;mainImage(fc,gl_FragCoord.xy);gl_FragColor=fc;}
`;

function LaserFlow({
  color = '#00d4ff',
  horizontalBeamOffset = 0.05,
  verticalBeamOffset = 0.0,
  wispDensity = 1,
  wispSpeed = 15.0,
  wispIntensity = 5.0,
  flowSpeed = 0.35,
  flowStrength = 0.25,
  verticalSizing = 2.0,
  horizontalSizing = 0.5,
  fogIntensity = 0.45,
  fogScale = 0.3,
  fogFallSpeed = 0.6,
  mouseTiltStrength = 0.01,
  decay = 1.1,
  falloffStart = 1.2,
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const hexToRGB = (hex) => {
      let c = hex.trim().replace('#', '');
      if (c.length === 3) c = c.split('').map((x) => x + x).join('');
      const n = parseInt(c, 16) || 0xffffff;
      return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
    };

    const renderer = new THREE.WebGLRenderer({
      antialias: false, alpha: false, depth: false, stencil: false,
      powerPreference: 'high-performance', premultipliedAlpha: false,
    });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.shadowMap.enabled = false;
    renderer.setClearColor(0x000000, 1);

    const canvas = renderer.domElement;
    canvas.style.cssText = 'width:100%;height:100%;display:block;';
    mount.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]), 3));

    const rgb = hexToRGB(color);
    const uniforms = {
      iTime: { value: 0 },
      iResolution: { value: new THREE.Vector3(1, 1, 1) },
      iMouse: { value: new THREE.Vector4(0, 0, 0, 0) },
      uWispDensity: { value: wispDensity },
      uTiltScale: { value: mouseTiltStrength },
      uFlowTime: { value: 0 },
      uFogTime: { value: 0 },
      uBeamXFrac: { value: horizontalBeamOffset },
      uBeamYFrac: { value: verticalBeamOffset },
      uFlowSpeed: { value: flowSpeed },
      uVLenFactor: { value: verticalSizing },
      uHLenFactor: { value: horizontalSizing },
      uFogIntensity: { value: fogIntensity },
      uFogScale: { value: fogScale },
      uWSpeed: { value: wispSpeed },
      uWIntensity: { value: wispIntensity },
      uFlowStrength: { value: flowStrength },
      uDecay: { value: decay },
      uFalloffStart: { value: falloffStart },
      uFogFallSpeed: { value: fogFallSpeed },
      uColor: { value: new THREE.Vector3(rgb.r, rgb.g, rgb.b) },
      uFade: { value: 0 },
    };

    const material = new THREE.RawShaderMaterial({
      vertexShader: LF_VERT, fragmentShader: LF_FRAG,
      uniforms, transparent: false, depthTest: false, depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    scene.add(mesh);

    const clock = new THREE.Clock();
    let prevTime = 0, fade = 0, faded = false;
    const mouseTarget = new THREE.Vector2(0, 0);
    const mouseSmooth = new THREE.Vector2(0, 0);
    let rectCache = null;

    const setSize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      renderer.setSize(w, h, false);
      uniforms.iResolution.value.set(w * dpr, h * dpr, dpr);
      rectCache = canvas.getBoundingClientRect();
    };

    setSize();
    const ro = new ResizeObserver(setSize);
    ro.observe(mount);

    const onMove = (e) => {
      const rect = rectCache || canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) * dpr;
      const y = (rect.height - (e.clientY - rect.top)) * dpr;
      mouseTarget.set(x, y);
    };
    const onLeave = () => mouseTarget.set(0, 0);
    canvas.addEventListener('pointermove', onMove, { passive: true });
    canvas.addEventListener('pointerleave', onLeave, { passive: true });

    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const dt = Math.min(0.033, Math.max(0.001, t - prevTime));
      prevTime = t;
      uniforms.iTime.value = t;
      uniforms.uFlowTime.value += dt;
      uniforms.uFogTime.value += dt;
      if (!faded) { fade = Math.min(1, fade + dt); uniforms.uFade.value = fade; if (fade >= 1) faded = true; }
      const alpha = 1 - Math.exp(-dt / 0.05);
      mouseSmooth.lerp(mouseTarget, alpha);
      uniforms.iMouse.value.set(mouseSmooth.x, mouseSmooth.y, 0, 0);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      geometry.dispose(); material.dispose();
      renderer.dispose(); renderer.forceContextLoss();
      if (mount.contains(canvas)) mount.removeChild(canvas);
    };
  }, []);

  return <div ref={mountRef} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />;
}

/* ─────────────────────────────────────────────────────────────
   SHAPE BLUR
───────────────────────────────────────────────────────────── */
const SB_VERT = `
varying vec2 v_texcoord;
void main(){
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
  v_texcoord=uv;
}`;

const SB_FRAG = `
varying vec2 v_texcoord;
uniform vec2 u_mouse;
uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_shapeSize;
uniform float u_roundness;
uniform float u_borderSize;
uniform float u_circleSize;
uniform float u_circleEdge;
#define PI  3.1415926535897932384626433832795
#define TWO_PI 6.2831853071795864769252867665590
#ifndef VAR
#define VAR 0
#endif
vec2 coord(in vec2 p){
  p=p/u_resolution.xy;
  if(u_resolution.x>u_resolution.y){p.x*=u_resolution.x/u_resolution.y;p.x+=(u_resolution.y-u_resolution.x)/u_resolution.y/2.0;}
  else{p.y*=u_resolution.y/u_resolution.x;p.y+=(u_resolution.x-u_resolution.y)/u_resolution.x/2.0;}
  p-=0.5;p*=vec2(-1.0,1.0);return p;
}
#define st0 coord(gl_FragCoord.xy)
#define mx  coord(u_mouse*u_pixelRatio)
float sdRoundRect(vec2 p,vec2 b,float r){vec2 d=abs(p-0.5)*4.2-b+vec2(r);return min(max(d.x,d.y),0.0)+length(max(d,0.0))-r;}
float sdCircle(in vec2 st,in vec2 center){return length(st-center)*2.0;}
float sdPoly(in vec2 p,in float w,in int sides){float a=atan(p.x,p.y)+PI;float r=TWO_PI/float(sides);float d=cos(floor(0.5+a/r)*r-a)*length(max(abs(p)*1.0,0.0));return d*2.0-w;}
float aastep(float threshold,float value){float afwidth=length(vec2(dFdx(value),dFdy(value)))*0.70710678118654757;return smoothstep(threshold-afwidth,threshold+afwidth,value);}
float fill(in float x){return 1.0-aastep(0.0,x);}
float fill(float x,float size,float edge){return 1.0-smoothstep(size-edge,size+edge,x);}
float strokeAA(float x,float size,float w,float edge){float afwidth=length(vec2(dFdx(x),dFdy(x)))*0.70710678;float d=smoothstep(size-edge-afwidth,size+edge+afwidth,x+w*0.5)-smoothstep(size-edge-afwidth,size+edge+afwidth,x-w*0.5);return clamp(d,0.0,1.0);}
void main(){
  vec2 st=st0+0.5;
  vec2 posMouse=mx*vec2(1.,-1.)+0.5;
  float sdfCircle=fill(sdCircle(st,posMouse),u_circleSize,u_circleEdge);
  float sdf;
  if(VAR==0){sdf=sdRoundRect(st,vec2(u_shapeSize),u_roundness);sdf=strokeAA(sdf,0.0,u_borderSize,sdfCircle)*4.0;}
  else if(VAR==1){sdf=sdCircle(st,vec2(0.5));sdf=fill(sdf,0.6,sdfCircle)*1.2;}
  else if(VAR==2){sdf=sdCircle(st,vec2(0.5));sdf=strokeAA(sdf,0.58,0.02,sdfCircle)*4.0;}
  else{sdf=sdPoly(st-vec2(0.5,0.45),0.3,3);sdf=fill(sdf,0.05,sdfCircle)*1.4;}
  gl_FragColor=vec4(vec3(1.0),sdf);
}`;

function ShapeBlur({
  variation = 0,
  shapeSize = 0.9,
  roundness = 0.3,
  borderSize = 0.04,
  circleSize = 0.4,
  circleEdge = 0.8,
}) {
  const mountRef = useRef();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let active = true;
    let rafId;
    let time = 0, lastTime = 0;
    const vMouse = new THREE.Vector2();
    const vMouseDamp = new THREE.Vector2();
    const vResolution = new THREE.Vector2();

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera();
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const geo = new THREE.PlaneGeometry(1, 1);
    const mat = new THREE.ShaderMaterial({
      vertexShader: SB_VERT, fragmentShader: SB_FRAG,
      uniforms: {
        u_mouse: { value: vMouseDamp },
        u_resolution: { value: vResolution },
        u_pixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        u_shapeSize: { value: shapeSize },
        u_roundness: { value: roundness },
        u_borderSize: { value: borderSize },
        u_circleSize: { value: circleSize },
        u_circleEdge: { value: circleEdge },
      },
      defines: { VAR: variation },
      transparent: true,
    });
    const quad = new THREE.Mesh(geo, mat);
    scene.add(quad);

    const onMove = (e) => {
      const rect = mount.getBoundingClientRect();
      vMouse.set(e.clientX - rect.left, e.clientY - rect.top);
    };
    document.addEventListener('mousemove', onMove);

    const resize = () => {
      if (!active) return;
      const w = mount.clientWidth, h = mount.clientHeight;
      const dpr = Math.min(window.devicePixelRatio, 2);
      renderer.setSize(w, h); renderer.setPixelRatio(dpr);
      camera.left=-w/2; camera.right=w/2; camera.top=h/2; camera.bottom=-h/2;
      camera.updateProjectionMatrix();
      quad.scale.set(w, h, 1);
      vResolution.set(w, h).multiplyScalar(dpr);
      mat.uniforms.u_pixelRatio.value = dpr;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const loop = () => {
      if (!active) return;
      time = performance.now() * 0.001;
      const dt = time - lastTime; lastTime = time;
      ['x','y'].forEach((k) => { vMouseDamp[k] = THREE.MathUtils.damp(vMouseDamp[k], vMouse[k], 8, dt); });
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      active = false;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      document.removeEventListener('mousemove', onMove);
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      renderer.dispose(); renderer.forceContextLoss();
    };
  }, [variation, shapeSize, roundness, borderSize, circleSize, circleEdge]);

  return <div ref={mountRef} style={{ width: '100%', height: '100%' }} />;
}

/* ─────────────────────────────────────────────────────────────
   TILTED CARD  (no framer-motion — pure CSS 3D)
───────────────────────────────────────────────────────────── */
function TiltedCard({ project }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, scale: 1 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const onMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({ x: (ny - 0.5) * -14, y: (nx - 0.5) * 14, scale: 1.04 });
    setGlare({ x: nx * 100, y: ny * 100, opacity: 0.12 });
  };
  const onLeave = () => {
    setTilt({ x: 0, y: 0, scale: 1 });
    setGlare((g) => ({ ...g, opacity: 0 }));
  };

  const transform = `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${tilt.scale})`;
  const transition = tilt.scale === 1 ? 'transform .4s ease' : 'transform .1s ease';

  return (
    <div
      ref={ref}
      className="pf-card"
      style={{ transform, transition }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* thumbnail */}
      <div className="pf-cthumb" style={{ background: project.gradient }}>
        <div className="pf-cthumb-label">{project.title.split(' ')[0].toUpperCase()}</div>
        <div className="pf-cdot" style={{ background: project.accent }} />
      </div>

      {/* glare */}
      <div
        className="pf-glare"
        style={{
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.opacity}) 0%, transparent 55%)`,
          opacity: glare.opacity > 0 ? 1 : 0,
          transition: 'opacity .3s',
        }}
      />

      {/* body */}
      <div className="pf-cbody">
        <p className="pf-ctitle">{project.title}</p>
        <p className="pf-cdesc">{project.description}</p>
        <div className="pf-ctags">
          {project.tags.map((t) => (
            <span key={t} className="pf-ctag" style={{ color: project.accent, borderColor: `${project.accent}25`, background: `${project.accent}0a` }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   PORTFOLIO
───────────────────────────────────────────────────────────── */
export default function Portfolio() {
  return (
    <div style={{ background: '#05080f', minHeight: '100vh' }}>
      <style>{CSS}</style>

      {/* NAV */}
      <nav className="pf-nav">
        <span className="pf-logo">{CONFIG.name.split(' ')[0].toLowerCase()}.dev</span>
        <div className="pf-navlinks">
          {['projects', 'skills', 'contact'].map((s) => (
            <a key={s} href={`#${s}`}>{s}</a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section className="pf-hero">
        <div className="pf-hero-bg">
          <LaserFlow
            color="#00d4ff"
            horizontalBeamOffset={0.12}
            verticalBeamOffset={0.0}
            wispIntensity={4.5}
            fogIntensity={0.4}
          />
        </div>
        <div className="pf-hero-over" />
        <div className="pf-hero-bottom" />

        <div className="pf-hero-content">
          <div className="pf-badge">
            <span className="pf-badge-dot" />
            Available for opportunities
          </div>
          <h1 className="pf-name">
            {CONFIG.name.split(' ')[0]}<br />
            <span className="pf-name-hi">{CONFIG.name.split(' ')[1]}</span>
          </h1>
          <p className="pf-role">// {CONFIG.role}</p>
          <p className="pf-tagline">{CONFIG.tagline}</p>
          <div className="pf-ctas">
            <a className="pf-btn pf-btn-p" href="#projects">View Projects</a>
            <a className="pf-btn pf-btn-g" href={`mailto:${CONFIG.email}`}>Get in Touch</a>
          </div>
        </div>

        <div className="pf-scroll">
          <div className="pf-scroll-line" />
          scroll
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="pf-section">
        <p className="pf-slabel">Selected Work</p>
        <h2 className="pf-stitle">Projects</h2>
        <div className="pf-pgrid">
          {PROJECTS.map((p) => <TiltedCard key={p.title} project={p} />)}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ background: '#070b16', padding: '0' }}>
        <div className="pf-section">
          <p className="pf-slabel">Tech Stack</p>
          <h2 className="pf-stitle">Skills & Tools</h2>
          <div className="pf-slayout">
            <div className="pf-chips">
              {SKILLS.map((s) => (
                <span key={s} className="pf-chip">{s}</span>
              ))}
            </div>
            <div className="pf-sbwrap">
              <ShapeBlur
                variation={0}
                shapeSize={0.9}
                roundness={0.35}
                borderSize={0.04}
                circleSize={0.42}
                circleEdge={0.85}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="pf-section">
        <div className="pf-ccard">
          <p className="pf-slabel" style={{ justifyContent: 'center' }}>Get In Touch</p>
          <h2 className="pf-ctitle-big">
            Let's Build<br /><span style={{ color: 'var(--cyan)' }}>Something.</span>
          </h2>
          <p className="pf-csub">
            Open to full-time roles, freelance projects, and interesting collaborations.
            Drop me a message — I reply fast.
          </p>
          <div className="pf-clinks">
            <a className="pf-clink" href={`mailto:${CONFIG.email}`}>
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>
              {CONFIG.email}
            </a>
            <a className="pf-clink" href={CONFIG.github} target="_blank" rel="noreferrer">
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>
              GitHub
            </a>
            <a className="pf-clink" href={CONFIG.linkedin} target="_blank" rel="noreferrer">
              <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer className="pf-footer">
        Built with React + Three.js · {new Date().getFullYear()} · {CONFIG.name}
      </footer>
    </div>
  );
}
