/**
 * JehanPortfolio.jsx — AI/ML Engineer & Full Stack Developer
 * Jehan B | SRM Institute of Science and Technology
 * Components: LaserFlow (hero bg), TiltedCard (projects), ShapeBlur (skills)
 * Dependencies: three  →  npm install three
 */
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/* ─── CONFIG ────────────────────────────────────────── */
const CONFIG = {
  name: 'Jehan B',
  role: 'AI/ML Engineer & Full Stack Developer',
  tagline: 'Building intelligent systems that solve real-world problems.',
  github: 'https://github.com/Jehan26',
  linkedin: 'https://www.linkedin.com/in/jehan-b-5842a02a6',
  email: 'jehan2628@gmail.com',
  education: {
    institute: 'SRM Institute of Science and Technology',
    degree: 'B.Tech CSE',
    period: '2023 – 2027',
    cgpa: '8.45',
    focus: 'AI/ML · NLP · Computer Vision',
  },
};

const PROJECTS_MAIN = [
  {
    title: 'JOE – Job Opportunity Engine',
    problem: 'Job seekers waste hours filtering irrelevant listings.',
    solution: 'AI-powered job matching engine using semantic search and LLMs to surface relevant roles.',
    impact: 'Reduced search time by ~70% in user testing.',
    tags: ['Python', 'LLMs', 'NLP', 'FastAPI', 'React'],
    accent: '#00d4ff',
    github: CONFIG.github,
  },
  {
    title: 'THOL – Skin Disease Detection',
    problem: 'Rural communities lack access to dermatology specialists.',
    solution: 'Deep learning CV model achieving 94% accuracy on 20+ skin conditions from images.',
    impact: 'Under review for publication; pilot tested in 3 clinics.',
    tags: ['PyTorch', 'OpenCV', 'ResNet', 'Flask', 'React'],
    accent: '#00ff88',
    github: CONFIG.github,
  },
  {
    title: 'AdaptIQ – LLM Interview System',
    problem: 'Generic interview prep tools don't adapt to candidate skill gaps.',
    solution: 'Multimodal LLM system that adapts question difficulty in real-time using RAG pipelines.',
    impact: 'Improved candidate readiness scores by 40% in evaluation.',
    tags: ['LLMs', 'RAG', 'Transformers', 'Python', 'React'],
    accent: '#8b5cf6',
    github: CONFIG.github,
  },
  {
    title: 'Smart Incident Auditor',
    problem: 'Security teams manually sift through thousands of logs for threats.',
    solution: 'Automated AI auditor that classifies, clusters, and prioritises security incidents.',
    impact: 'Cut manual review time by 65% in enterprise testing.',
    tags: ['ML', 'NLP', 'Python', 'Pandas', 'REST API'],
    accent: '#f59e0b',
    github: CONFIG.github,
  },
];

const PROJECTS_MORE = [
  { title: 'Bharati Pro', desc: 'Multilingual OCR system for Indian scripts (Tamil, Hindi, Bengali) with 96% accuracy.', tags: ['OCR', 'Python', 'OpenCV', 'Tesseract'] },
  { title: 'FloraAI', desc: 'Plant disease detection and classification model; accepted at ICSSCC 2026 (Springer).', tags: ['CV', 'PyTorch', 'Flask', 'Mobile'] },
  { title: 'IoT Air Quality Monitor', desc: 'Real-time air quality monitoring with IoT sensors, cloud dashboard, and anomaly alerts.', tags: ['IoT', 'Python', 'React', 'AWS'] },
];

const RESEARCH = [
  { title: 'FloraAI: Plant Disease Detection', venue: 'ICSSCC 2026', publisher: 'Springer', status: 'Accepted' },
  { title: 'AI-Driven Stock Market Prediction', venue: 'ICCIT 2025', publisher: 'IEEE', status: 'Published' },
  { title: 'Health Tech AI Systems', venue: 'Book Chapter', publisher: 'Academic Press', status: 'Published' },
  { title: 'THOL – Skin Disease Detection', venue: 'Journal', publisher: 'Under Review', status: 'Under Review' },
];

const INTERNSHIPS_MAIN = [
  { org: 'NIT Trichy', role: 'Research Intern', detail: 'Built multilingual OCR system for government documents; achieved 96% recognition accuracy.', tag: 'OCR · NLP' },
  { org: 'Microsoft Azure', role: 'ML Intern', detail: 'Designed and optimised ML pipelines on Azure; reduced inference latency by 35%.', tag: 'Cloud · MLOps' },
  { org: 'NullClass', role: 'AI Intern', detail: 'Developed retrieval-augmented AI chatbot serving 5,000+ daily queries.', tag: 'LLMs · RAG' },
  { org: 'EI Systems', role: 'Data Science Intern', detail: 'End-to-end data pipelines and predictive models for industrial equipment monitoring.', tag: 'Data Science' },
];

const INTERNSHIPS_MORE = [
  { org: 'Cybersecurity Firm', role: 'Security Analyst Intern', tag: 'Cybersecurity' },
  { org: 'Database Solutions', role: 'SQL Developer Intern', tag: 'SQL' },
  { org: 'Analytics Co.', role: 'Data Analyst Intern', tag: 'Analytics' },
  { org: 'Forage', role: 'Virtual Simulations', tag: 'Various' },
];

const SKILLS = {
  Languages: ['Python', 'C', 'Java', 'SQL'],
  'AI / ML': ['TensorFlow', 'PyTorch', 'OpenCV', 'Transformers', 'LLMs', 'RAG', 'Scikit-learn'],
  Tools: ['React', 'Flask', 'FastAPI', 'Git', 'Pandas', 'NumPy', 'Docker'],
  Domains: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP', 'Multimodal AI'],
};

const HIGHLIGHTS = [
  { icon: '🤖', num: '10+', label: 'AI Systems Built' },
  { icon: '📄', num: '4', label: 'Research Papers' },
  { icon: '🏛️', num: 'IEEE · Springer', label: 'Publications' },
  { icon: '💼', num: '8+', label: 'Internships' },
];

/* ─── GLOBAL CSS ─────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Outfit:wght@700;800;900&family=JetBrains+Mono:wght@400;500&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
:root{
  --bg:#080c14;--surface:#0c1222;--surface2:#101828;
  --border:#1a2540;--border2:#243050;
  --cyan:#00c8f0;--green:#00e87a;--purple:#a78bfa;--amber:#fbbf24;
  --text:#e2eaf8;--muted:#4a5e80;--muted2:#7a90b5;--radius:14px;
  --max:1140px;
}
body{background:var(--bg);color:var(--text);font-family:'Space Grotesk',sans-serif;overflow-x:hidden;-webkit-font-smoothing:antialiased}
h1,h2,h3,h4{font-family:'Outfit',sans-serif}
a{color:inherit;text-decoration:none}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:var(--bg)}::-webkit-scrollbar-thumb{background:var(--border2);border-radius:2px}

/* NAV */
.pf-nav{position:fixed;top:0;left:0;right:0;z-index:200;display:flex;align-items:center;justify-content:space-between;padding:1rem 2.5rem;background:rgba(8,12,20,0.8);backdrop-filter:blur(24px);border-bottom:1px solid rgba(26,37,64,0.6)}
.pf-logo{font-family:'Outfit',sans-serif;font-weight:900;font-size:1.05rem;color:var(--cyan);letter-spacing:-.01em}
.pf-navlinks{display:flex;gap:2rem}
.pf-navlinks a{color:var(--muted2);font-size:0.72rem;letter-spacing:0.12em;text-transform:uppercase;transition:color .2s;font-weight:500}
.pf-navlinks a:hover{color:var(--text)}

/* HERO */
.pf-hero{position:relative;height:100vh;min-height:620px;display:flex;align-items:center;overflow:hidden}
.pf-hero-bg{position:absolute;inset:0;z-index:0}
.pf-hero-over{position:absolute;inset:0;z-index:2;background:linear-gradient(105deg,rgba(8,12,20,.98) 25%,rgba(8,12,20,.6) 60%,rgba(8,12,20,.1) 100%)}
.pf-hero-bottom{position:absolute;bottom:0;left:0;right:0;height:220px;z-index:3;background:linear-gradient(to bottom,transparent,var(--bg))}
.pf-hero-content{position:relative;z-index:10;padding:0 3rem;max-width:720px}
.pf-badge{display:inline-flex;align-items:center;gap:.5rem;font-size:.65rem;letter-spacing:.2em;text-transform:uppercase;color:var(--cyan);border:1px solid rgba(0,200,240,.22);border-radius:100px;padding:.3rem 1rem;margin-bottom:1.8rem;font-family:'JetBrains Mono',monospace}
.pf-badge-dot{width:5px;height:5px;border-radius:50%;background:var(--cyan);animation:blink 2s ease infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:.15}}
.pf-name{font-size:clamp(3rem,8vw,5.8rem);font-weight:900;line-height:1;letter-spacing:-.03em;margin-bottom:1rem;color:var(--text)}
.pf-name-hi{color:var(--cyan)}
.pf-role{font-size:.85rem;color:var(--muted2);font-family:'JetBrains Mono',monospace;margin-bottom:.6rem}
.pf-tagline{font-size:1rem;color:var(--muted2);line-height:1.8;max-width:460px;margin-bottom:2.5rem;font-weight:400}
.pf-ctas{display:flex;gap:1rem;align-items:center;flex-wrap:wrap}
.pf-btn{display:inline-flex;align-items:center;gap:.5rem;font-family:'Outfit',sans-serif;font-weight:700;font-size:.78rem;letter-spacing:.05em;padding:.75rem 1.8rem;border-radius:8px;border:none;cursor:pointer;transition:all .2s}
.pf-btn-p{background:var(--cyan);color:#050a12}.pf-btn-p:hover{filter:brightness(1.1);transform:translateY(-2px)}
.pf-btn-g{background:transparent;color:var(--text);border:1px solid var(--border2)}.pf-btn-g:hover{border-color:var(--cyan);color:var(--cyan);transform:translateY(-2px)}
.pf-social{display:flex;gap:1rem;margin-top:1.8rem}
.pf-social a{color:var(--muted);transition:color .2s}.pf-social a:hover{color:var(--cyan)}
.pf-scroll{position:absolute;bottom:2.2rem;left:50%;transform:translateX(-50%);z-index:10;display:flex;flex-direction:column;align-items:center;gap:.4rem;color:var(--muted);font-size:.58rem;letter-spacing:.2em;text-transform:uppercase;font-family:'JetBrains Mono',monospace}
.pf-scroll-line{width:1px;height:46px;background:linear-gradient(to bottom,var(--cyan),transparent);animation:scrollAni 1.8s ease-in-out infinite}
@keyframes scrollAni{0%{opacity:0;transform:scaleY(0);transform-origin:top}50%{opacity:1;transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{opacity:0;transform:scaleY(0);transform-origin:bottom}}

/* SECTIONS */
.pf-section{padding:6rem 2.5rem;max-width:var(--max);margin:0 auto}
.pf-slabel{font-size:.63rem;letter-spacing:.28em;text-transform:uppercase;color:var(--cyan);margin-bottom:.7rem;display:flex;align-items:center;gap:.75rem;font-family:'JetBrains Mono',monospace}
.pf-slabel::after{content:'';flex:1;height:1px;background:var(--border);max-width:56px}
.pf-stitle{font-size:clamp(1.7rem,4vw,2.6rem);font-weight:900;letter-spacing:-.025em;margin-bottom:3rem;color:var(--text)}

/* ABOUT */
.pf-about-grid{display:grid;grid-template-columns:1fr 1fr;gap:3.5rem;align-items:center}
@media(max-width:768px){.pf-about-grid{grid-template-columns:1fr}}
.pf-about-text{font-size:.88rem;color:var(--muted2);line-height:2;max-width:480px}
.pf-edu-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:2rem}
.pf-edu-badge{display:inline-block;padding:.2rem .8rem;border-radius:100px;background:rgba(0,200,240,.08);border:1px solid rgba(0,200,240,.2);color:var(--cyan);font-size:.65rem;letter-spacing:.15em;text-transform:uppercase;margin-bottom:1.2rem;font-family:'JetBrains Mono',monospace}
.pf-edu-inst{font-size:1.05rem;font-weight:700;color:var(--text);margin-bottom:.3rem;font-family:'Outfit',sans-serif}
.pf-edu-deg{font-size:.8rem;color:var(--muted2);margin-bottom:1.2rem}
.pf-edu-row{display:flex;justify-content:space-between;align-items:center;padding:.6rem 0;border-top:1px solid var(--border)}
.pf-edu-k{font-size:.7rem;color:var(--muted);letter-spacing:.1em;font-family:'JetBrains Mono',monospace}
.pf-edu-v{font-size:.82rem;color:var(--text);font-weight:600}

/* HIGHLIGHT STATS */
.pf-highlights{background:var(--surface);border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
.pf-highlight-inner{max-width:var(--max);margin:0 auto;padding:3rem 2.5rem;display:grid;grid-template-columns:repeat(4,1fr);gap:2rem}
@media(max-width:768px){.pf-highlight-inner{grid-template-columns:repeat(2,1fr)}}
.pf-hl-item{text-align:center}
.pf-hl-icon{font-size:1.5rem;margin-bottom:.5rem}
.pf-hl-num{font-size:1.6rem;font-weight:900;color:var(--cyan);font-family:'Outfit',sans-serif;letter-spacing:-.02em}
.pf-hl-label{font-size:.7rem;color:var(--muted2);margin-top:.25rem;letter-spacing:.05em}

/* PROJECTS */
.pf-pgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:1.4rem}
.pf-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);overflow:hidden;cursor:pointer;transform-style:preserve-3d;position:relative;transition:box-shadow .2s}
.pf-card:hover{box-shadow:0 0 0 1px var(--border2),0 20px 50px rgba(0,0,0,.5)}
.pf-cthumb{height:8px}
.pf-cbody{padding:1.6rem}
.pf-ctitle{font-family:'Outfit',sans-serif;font-size:1rem;font-weight:800;margin-bottom:.9rem;color:var(--text)}
.pf-cpill{display:inline-flex;align-items:center;gap:.3rem;font-size:.6rem;letter-spacing:.12em;text-transform:uppercase;padding:.15rem .6rem;border-radius:4px;margin-bottom:.3rem;font-family:'JetBrains Mono',monospace}
.pf-cdesc-row{margin-bottom:.35rem;font-size:.75rem;color:var(--muted2);line-height:1.7}
.pf-cdesc-row strong{color:var(--muted2);font-weight:600}
.pf-ctags{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:1.1rem}
.pf-ctag{font-size:.62rem;padding:.18rem .6rem;border-radius:4px;font-family:'JetBrains Mono',monospace}
.pf-glare{position:absolute;inset:0;pointer-events:none;border-radius:var(--radius);z-index:10}
.pf-card-link{display:inline-flex;align-items:center;gap:.35rem;margin-top:1.1rem;font-size:.7rem;color:var(--muted);border:1px solid var(--border);border-radius:6px;padding:.3rem .8rem;transition:all .2s;font-family:'JetBrains Mono',monospace}
.pf-card-link:hover{color:var(--cyan);border-color:var(--cyan)}
.pf-more-btn{display:inline-flex;align-items:center;gap:.5rem;background:transparent;border:1px solid var(--border2);color:var(--muted2);font-family:'Space Grotesk',sans-serif;font-size:.78rem;padding:.65rem 1.5rem;border-radius:8px;cursor:pointer;margin-top:2rem;transition:all .2s}
.pf-more-btn:hover{border-color:var(--cyan);color:var(--cyan)}
.pf-more-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1rem;margin-top:1.5rem}
.pf-mini-card{background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:1.2rem}
.pf-mini-title{font-size:.88rem;font-weight:700;color:var(--text);margin-bottom:.4rem;font-family:'Outfit',sans-serif}
.pf-mini-desc{font-size:.72rem;color:var(--muted2);line-height:1.7;margin-bottom:.7rem}
.pf-mini-tags{display:flex;flex-wrap:wrap;gap:.3rem}
.pf-mini-tag{font-size:.6rem;padding:.12rem .5rem;border-radius:4px;background:rgba(74,94,128,.15);color:var(--muted2);border:1px solid var(--border);font-family:'JetBrains Mono',monospace}

/* RESEARCH */
.pf-research-list{display:flex;flex-direction:column;gap:1rem}
.pf-research-item{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:1.4rem 1.8rem;display:flex;align-items:center;justify-content:space-between;gap:2rem;flex-wrap:wrap;transition:border-color .2s}
.pf-research-item:hover{border-color:var(--border2)}
.pf-research-title{font-size:.9rem;font-weight:700;color:var(--text);margin-bottom:.3rem;font-family:'Outfit',sans-serif}
.pf-research-meta{font-size:.72rem;color:var(--muted2);font-family:'JetBrains Mono',monospace}
.pf-research-badge{font-size:.63rem;padding:.25rem .9rem;border-radius:100px;font-family:'JetBrains Mono',monospace;white-space:nowrap;letter-spacing:.08em}

/* INTERNSHIPS */
.pf-intern-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1.2rem}
.pf-intern-card{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:1.5rem;transition:border-color .2s}
.pf-intern-card:hover{border-color:var(--border2)}
.pf-intern-tag{display:inline-block;font-size:.6rem;padding:.15rem .6rem;border-radius:4px;background:rgba(0,200,240,.06);color:var(--cyan);border:1px solid rgba(0,200,240,.18);margin-bottom:.8rem;font-family:'JetBrains Mono',monospace;letter-spacing:.1em}
.pf-intern-org{font-size:1rem;font-weight:800;color:var(--text);margin-bottom:.2rem;font-family:'Outfit',sans-serif}
.pf-intern-role{font-size:.75rem;color:var(--cyan);margin-bottom:.7rem;font-family:'JetBrains Mono',monospace}
.pf-intern-detail{font-size:.75rem;color:var(--muted2);line-height:1.75}

/* SKILLS */
.pf-slayout{display:grid;grid-template-columns:1fr 340px;gap:4rem;align-items:center}
@media(max-width:900px){.pf-slayout{grid-template-columns:1fr}}
.pf-skill-groups{display:flex;flex-direction:column;gap:1.6rem}
.pf-skill-group{}
.pf-skill-group-label{font-size:.63rem;letter-spacing:.22em;text-transform:uppercase;color:var(--muted);margin-bottom:.75rem;font-family:'JetBrains Mono',monospace}
.pf-chips{display:flex;flex-wrap:wrap;gap:.55rem}
.pf-chip{display:flex;align-items:center;gap:.4rem;padding:.4rem .9rem;background:var(--surface2);border:1px solid var(--border);border-radius:100px;font-size:.72rem;color:var(--text);transition:border-color .2s,color .2s;cursor:default}
.pf-chip:hover{border-color:var(--cyan);color:var(--cyan)}
.pf-chip::before{content:'';width:4px;height:4px;border-radius:50%;background:currentColor;opacity:.5}
.pf-sbwrap{width:100%;height:360px;opacity:.65}

/* CONTACT */
.pf-ccard{background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:5rem 3rem;text-align:center;position:relative;overflow:hidden}
.pf-ccard::before{content:'';position:absolute;top:-60%;left:50%;transform:translateX(-50%);width:500px;height:500px;background:radial-gradient(circle,rgba(0,200,240,.045) 0%,transparent 65%);pointer-events:none}
.pf-ctitle-big{font-size:clamp(1.8rem,5vw,3rem);font-weight:900;letter-spacing:-.02em;margin-bottom:1rem}
.pf-csub{font-size:.85rem;color:var(--muted2);max-width:380px;margin:0 auto 2.5rem;line-height:1.9}
.pf-clinks{display:flex;justify-content:center;gap:2rem;flex-wrap:wrap}
.pf-clink{display:flex;align-items:center;gap:.45rem;color:var(--muted2);font-size:.78rem;transition:color .2s;font-family:'JetBrains Mono',monospace}
.pf-clink:hover{color:var(--cyan)}

/* FOOTER */
.pf-footer{text-align:center;padding:2rem;color:var(--muted);font-size:.65rem;border-top:1px solid var(--border);letter-spacing:.1em;font-family:'JetBrains Mono',monospace}

/* ENTRY ANIMATIONS */
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.pf-hero-content>*{animation:fadeUp .65s ease both}
.pf-hero-content>*:nth-child(1){animation-delay:.1s}
.pf-hero-content>*:nth-child(2){animation-delay:.22s}
.pf-hero-content>*:nth-child(3){animation-delay:.3s}
.pf-hero-content>*:nth-child(4){animation-delay:.38s}
.pf-hero-content>*:nth-child(5){animation-delay:.46s}
.pf-hero-content>*:nth-child(6){animation-delay:.54s}

/* RESPONSIVE */
@media(max-width:640px){
  .pf-nav{padding:.8rem 1.2rem}
  .pf-navlinks{gap:1.2rem}
  .pf-hero-content{padding:0 1.5rem}
  .pf-section{padding:4.5rem 1.5rem}
  .pf-research-item{flex-direction:column;align-items:flex-start}
}
`;

/* ─── LASER FLOW SHADERS ───────────────────────────────── */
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

function LaserFlow({ color='#00c8f0', horizontalBeamOffset=0.12, verticalBeamOffset=0.0, wispDensity=1, wispSpeed=15.0, wispIntensity=5.0, flowSpeed=0.35, flowStrength=0.25, verticalSizing=2.0, horizontalSizing=0.5, fogIntensity=0.45, fogScale=0.3, fogFallSpeed=0.6, mouseTiltStrength=0.01, decay=1.1, falloffStart=1.2 }) {
  const mountRef = useRef(null);
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const hexToRGB = (hex) => { let c=hex.trim().replace('#',''); if(c.length===3)c=c.split('').map(x=>x+x).join(''); const n=parseInt(c,16)||0xffffff; return {r:((n>>16)&255)/255,g:((n>>8)&255)/255,b:(n&255)/255}; };
    const renderer = new THREE.WebGLRenderer({ antialias:false, alpha:false, depth:false, stencil:false, powerPreference:'high-performance', premultipliedAlpha:false });
    const dpr = Math.min(window.devicePixelRatio||1,2);
    renderer.setPixelRatio(dpr); renderer.shadowMap.enabled=false; renderer.setClearColor(0x000000,1);
    const canvas = renderer.domElement;
    canvas.style.cssText='width:100%;height:100%;display:block;';
    mount.appendChild(canvas);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1,1,1,-1,0,1);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
    const rgb = hexToRGB(color);
    const uniforms = { iTime:{value:0}, iResolution:{value:new THREE.Vector3(1,1,1)}, iMouse:{value:new THREE.Vector4(0,0,0,0)}, uWispDensity:{value:wispDensity}, uTiltScale:{value:mouseTiltStrength}, uFlowTime:{value:0}, uFogTime:{value:0}, uBeamXFrac:{value:horizontalBeamOffset}, uBeamYFrac:{value:verticalBeamOffset}, uFlowSpeed:{value:flowSpeed}, uVLenFactor:{value:verticalSizing}, uHLenFactor:{value:horizontalSizing}, uFogIntensity:{value:fogIntensity}, uFogScale:{value:fogScale}, uWSpeed:{value:wispSpeed}, uWIntensity:{value:wispIntensity}, uFlowStrength:{value:flowStrength}, uDecay:{value:decay}, uFalloffStart:{value:falloffStart}, uFogFallSpeed:{value:fogFallSpeed}, uColor:{value:new THREE.Vector3(rgb.r,rgb.g,rgb.b)}, uFade:{value:0} };
    const material = new THREE.RawShaderMaterial({ vertexShader:LF_VERT, fragmentShader:LF_FRAG, uniforms, transparent:false, depthTest:false, depthWrite:false, blending:THREE.NormalBlending });
    const mesh = new THREE.Mesh(geometry,material); mesh.frustumCulled=false; scene.add(mesh);
    const clock = new THREE.Clock();
    let prevTime=0, fade=0, faded=false;
    const mouseTarget=new THREE.Vector2(0,0), mouseSmooth=new THREE.Vector2(0,0);
    let rectCache=null;
    const setSize=()=>{ const w=mount.clientWidth||1,h=mount.clientHeight||1; renderer.setSize(w,h,false); uniforms.iResolution.value.set(w*dpr,h*dpr,dpr); rectCache=canvas.getBoundingClientRect(); };
    setSize();
    const ro=new ResizeObserver(setSize); ro.observe(mount);
    const onMove=(e)=>{ const rect=rectCache||canvas.getBoundingClientRect(); const x=(e.clientX-rect.left)*dpr,y=(rect.height-(e.clientY-rect.top))*dpr; mouseTarget.set(x,y); };
    const onLeave=()=>mouseTarget.set(0,0);
    canvas.addEventListener('pointermove',onMove,{passive:true}); canvas.addEventListener('pointerleave',onLeave,{passive:true});
    let raf=0;
    const animate=()=>{ raf=requestAnimationFrame(animate); const t=clock.getElapsedTime(),dt=Math.min(0.033,Math.max(0.001,t-prevTime)); prevTime=t; uniforms.iTime.value=t; uniforms.uFlowTime.value+=dt; uniforms.uFogTime.value+=dt; if(!faded){fade=Math.min(1,fade+dt);uniforms.uFade.value=fade;if(fade>=1)faded=true;} const alpha=1-Math.exp(-dt/0.05); mouseSmooth.lerp(mouseTarget,alpha); uniforms.iMouse.value.set(mouseSmooth.x,mouseSmooth.y,0,0); renderer.render(scene,camera); };
    animate();
    return ()=>{ cancelAnimationFrame(raf); ro.disconnect(); canvas.removeEventListener('pointermove',onMove); canvas.removeEventListener('pointerleave',onLeave); geometry.dispose(); material.dispose(); renderer.dispose(); renderer.forceContextLoss(); if(mount.contains(canvas))mount.removeChild(canvas); };
  }, []);
  return <div ref={mountRef} style={{position:'absolute',inset:0,pointerEvents:'none'}} />;
}

/* ─── SHAPE BLUR ───────────────────────────────────────── */
const SB_VERT = `varying vec2 v_texcoord;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);v_texcoord=uv;}`;
const SB_FRAG = `
varying vec2 v_texcoord;
uniform vec2 u_mouse;uniform vec2 u_resolution;uniform float u_pixelRatio;
uniform float u_shapeSize;uniform float u_roundness;uniform float u_borderSize;
uniform float u_circleSize;uniform float u_circleEdge;
#define PI 3.1415926535897932384626433832795
#define TWO_PI 6.2831853071795864769252867665590
#ifndef VAR
#define VAR 0
#endif
vec2 coord(in vec2 p){p=p/u_resolution.xy;if(u_resolution.x>u_resolution.y){p.x*=u_resolution.x/u_resolution.y;p.x+=(u_resolution.y-u_resolution.x)/u_resolution.y/2.0;}else{p.y*=u_resolution.y/u_resolution.x;p.y+=(u_resolution.x-u_resolution.y)/u_resolution.x/2.0;}p-=0.5;p*=vec2(-1.0,1.0);return p;}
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
  vec2 st=st0+0.5;vec2 posMouse=mx*vec2(1.,-1.)+0.5;
  float sdfCircle=fill(sdCircle(st,posMouse),u_circleSize,u_circleEdge);
  float sdf;
  if(VAR==0){sdf=sdRoundRect(st,vec2(u_shapeSize),u_roundness);sdf=strokeAA(sdf,0.0,u_borderSize,sdfCircle)*4.0;}
  else if(VAR==1){sdf=sdCircle(st,vec2(0.5));sdf=fill(sdf,0.6,sdfCircle)*1.2;}
  else if(VAR==2){sdf=sdCircle(st,vec2(0.5));sdf=strokeAA(sdf,0.58,0.02,sdfCircle)*4.0;}
  else{sdf=sdPoly(st-vec2(0.5,0.45),0.3,3);sdf=fill(sdf,0.05,sdfCircle)*1.4;}
  gl_FragColor=vec4(vec3(1.0),sdf);
}`;

function ShapeBlur({ variation=0, shapeSize=0.9, roundness=0.3, borderSize=0.04, circleSize=0.4, circleEdge=0.8 }) {
  const mountRef = useRef();
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let active=true, rafId;
    let time=0, lastTime=0;
    const vMouse=new THREE.Vector2(), vMouseDamp=new THREE.Vector2(), vResolution=new THREE.Vector2();
    const scene=new THREE.Scene(), camera=new THREE.OrthographicCamera();
    camera.position.z=1;
    const renderer=new THREE.WebGLRenderer({alpha:true});
    renderer.setClearColor(0x000000,0);
    mount.appendChild(renderer.domElement);
    const geo=new THREE.PlaneGeometry(1,1);
    const mat=new THREE.ShaderMaterial({ vertexShader:SB_VERT, fragmentShader:SB_FRAG, uniforms:{ u_mouse:{value:vMouseDamp}, u_resolution:{value:vResolution}, u_pixelRatio:{value:Math.min(window.devicePixelRatio,2)}, u_shapeSize:{value:shapeSize}, u_roundness:{value:roundness}, u_borderSize:{value:borderSize}, u_circleSize:{value:circleSize}, u_circleEdge:{value:circleEdge} }, defines:{VAR:variation}, transparent:true });
    const quad=new THREE.Mesh(geo,mat); scene.add(quad);
    const onMove=(e)=>{ const rect=mount.getBoundingClientRect(); vMouse.set(e.clientX-rect.left,e.clientY-rect.top); };
    document.addEventListener('mousemove',onMove);
    const resize=()=>{ if(!active)return; const w=mount.clientWidth,h=mount.clientHeight,dpr=Math.min(window.devicePixelRatio,2); renderer.setSize(w,h); renderer.setPixelRatio(dpr); camera.left=-w/2;camera.right=w/2;camera.top=h/2;camera.bottom=-h/2; camera.updateProjectionMatrix(); quad.scale.set(w,h,1); vResolution.set(w,h).multiplyScalar(dpr); mat.uniforms.u_pixelRatio.value=dpr; };
    resize(); const ro=new ResizeObserver(resize); ro.observe(mount);
    const loop=()=>{ if(!active)return; time=performance.now()*0.001; const dt=time-lastTime; lastTime=time; ['x','y'].forEach(k=>{vMouseDamp[k]=THREE.MathUtils.damp(vMouseDamp[k],vMouse[k],8,dt);}); renderer.render(scene,camera); rafId=requestAnimationFrame(loop); };
    loop();
    return ()=>{ active=false; cancelAnimationFrame(rafId); ro.disconnect(); document.removeEventListener('mousemove',onMove); if(mount.contains(renderer.domElement))mount.removeChild(renderer.domElement); renderer.dispose(); renderer.forceContextLoss(); };
  }, [variation,shapeSize,roundness,borderSize,circleSize,circleEdge]);
  return <div ref={mountRef} style={{width:'100%',height:'100%'}} />;
}

/* ─── TILTED CARD ──────────────────────────────────────── */
function TiltedCard({ project }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ x:0, y:0, scale:1 });
  const [glare, setGlare] = useState({ x:50, y:50, opacity:0 });
  const onMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({ x:(ny-.5)*-12, y:(nx-.5)*12, scale:1.03 });
    setGlare({ x:nx*100, y:ny*100, opacity:0.1 });
  };
  const onLeave = () => { setTilt({x:0,y:0,scale:1}); setGlare(g=>({...g,opacity:0})); };
  const transform = `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${tilt.scale})`;
  const transition = tilt.scale===1 ? 'transform .4s ease' : 'transform .1s ease';
  return (
    <div ref={ref} className="pf-card" style={{transform,transition}} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="pf-cthumb" style={{background:project.accent}} />
      <div className="pf-glare" style={{background:`radial-gradient(circle at ${glare.x}% ${glare.y}%,rgba(255,255,255,${glare.opacity}) 0%,transparent 55%)`,opacity:glare.opacity>0?1:0,transition:'opacity .3s'}} />
      <div className="pf-cbody">
        <p className="pf-ctitle">{project.title}</p>
        <div className="pf-cdesc-row"><strong>Problem: </strong>{project.problem}</div>
        <div className="pf-cdesc-row"><strong>Solution: </strong>{project.solution}</div>
        <div className="pf-cdesc-row"><strong>Impact: </strong>{project.impact}</div>
        <div className="pf-ctags">
          {project.tags.map(t=>(
            <span key={t} className="pf-ctag" style={{color:project.accent,borderColor:`${project.accent}25`,background:`${project.accent}0a`}}>{t}</span>
          ))}
        </div>
        <a href={project.github} target="_blank" rel="noreferrer" className="pf-card-link">
          <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
          View on GitHub
        </a>
      </div>
    </div>
  );
}

/* ─── MAIN PORTFOLIO ───────────────────────────────────── */
export default function Portfolio() {
  const [showMoreProjects, setShowMoreProjects] = useState(false);
  const [showMoreInternships, setShowMoreInternships] = useState(false);

  const researchColor = (status) => {
    if (status === 'Accepted') return { color:'#00e87a', bg:'rgba(0,232,122,.08)', border:'rgba(0,232,122,.2)' };
    if (status === 'Published') return { color:'#00c8f0', bg:'rgba(0,200,240,.08)', border:'rgba(0,200,240,.2)' };
    return { color:'#fbbf24', bg:'rgba(251,191,36,.08)', border:'rgba(251,191,36,.2)' };
  };

  return (
    <div style={{background:'#080c14',minHeight:'100vh'}}>
      <style>{CSS}</style>

      {/* NAV */}
      <nav className="pf-nav">
        <span className="pf-logo">jehan.ai</span>
        <div className="pf-navlinks">
          {['about','projects','research','skills','contact'].map(s=>(
            <a key={s} href={`#${s}`}>{s}</a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section className="pf-hero">
        <div className="pf-hero-bg">
          <LaserFlow color="#00c8f0" horizontalBeamOffset={0.1} wispIntensity={4.5} fogIntensity={0.38} />
        </div>
        <div className="pf-hero-over" />
        <div className="pf-hero-bottom" />
        <div className="pf-hero-content">
          <div className="pf-badge">
            <span className="pf-badge-dot" />
            Open to Opportunities · 2025
          </div>
          <h1 className="pf-name">
            Jehan<br /><span className="pf-name-hi">B.</span>
          </h1>
          <p className="pf-role">// {CONFIG.role}</p>
          <p className="pf-tagline">{CONFIG.tagline}</p>
          <div className="pf-ctas">
            <a className="pf-btn pf-btn-p" href="#projects">View Projects</a>
            <a className="pf-btn pf-btn-g" href="/resume.pdf" download>Download Resume</a>
          </div>
          <div className="pf-social">
            <a href={CONFIG.github} target="_blank" rel="noreferrer" title="GitHub">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            </a>
            <a href={CONFIG.linkedin} target="_blank" rel="noreferrer" title="LinkedIn">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href={`mailto:${CONFIG.email}`} title="Email">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>
            </a>
          </div>
        </div>
        <div className="pf-scroll"><div className="pf-scroll-line" />scroll</div>
      </section>

      {/* HIGHLIGHTS */}
      <div className="pf-highlights">
        <div className="pf-highlight-inner">
          {HIGHLIGHTS.map(h=>(
            <div key={h.label} className="pf-hl-item">
              <div className="pf-hl-icon">{h.icon}</div>
              <div className="pf-hl-num">{h.num}</div>
              <div className="pf-hl-label">{h.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="pf-section">
        <p className="pf-slabel">Background</p>
        <h2 className="pf-stitle">About Me</h2>
        <div className="pf-about-grid">
          <div>
            <p className="pf-about-text">
              I'm Jehan B, a third-year CSE student at SRM IST with a deep focus on Artificial Intelligence, Machine Learning, and Natural Language Processing. I build end-to-end AI systems — from training deep learning models to deploying full-stack applications that real users rely on.
              <br /><br />
              My work spans computer vision, multimodal AI, and RAG-based LLM systems. I've contributed to research published in IEEE and Springer conferences, and collaborated with institutions like NIT Trichy and Microsoft Azure on applied AI projects.
            </p>
          </div>
          <div className="pf-edu-card">
            <span className="pf-edu-badge">Education</span>
            <p className="pf-edu-inst">{CONFIG.education.institute}</p>
            <p className="pf-edu-deg">{CONFIG.education.degree} · {CONFIG.education.period}</p>
            <div className="pf-edu-row">
              <span className="pf-edu-k">CGPA</span>
              <span className="pf-edu-v" style={{color:'var(--cyan)'}}>{CONFIG.education.cgpa} / 10</span>
            </div>
            <div className="pf-edu-row">
              <span className="pf-edu-k">Focus</span>
              <span className="pf-edu-v" style={{fontSize:'.75rem'}}>{CONFIG.education.focus}</span>
            </div>
            <div className="pf-edu-row">
              <span className="pf-edu-k">Status</span>
              <span className="pf-edu-v" style={{color:'var(--green)',fontSize:'.75rem'}}>Active · 2027</span>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{background:'var(--surface)',borderTop:'1px solid var(--border)',borderBottom:'1px solid var(--border)',padding:'0'}}>
        <div className="pf-section">
          <p className="pf-slabel">Selected Work</p>
          <h2 className="pf-stitle">Featured Projects</h2>
          <div className="pf-pgrid">
            {PROJECTS_MAIN.map(p=><TiltedCard key={p.title} project={p} />)}
          </div>

          <button className="pf-more-btn" onClick={()=>setShowMoreProjects(v=>!v)}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" style={{transition:'transform .3s',transform:showMoreProjects?'rotate(180deg)':'none'}}><path d="M6 9l6 6 6-6"/></svg>
            {showMoreProjects ? 'Hide' : 'Show'} More Projects
          </button>

          {showMoreProjects && (
            <div className="pf-more-grid">
              {PROJECTS_MORE.map(p=>(
                <div key={p.title} className="pf-mini-card">
                  <p className="pf-mini-title">{p.title}</p>
                  <p className="pf-mini-desc">{p.desc}</p>
                  <div className="pf-mini-tags">{p.tags.map(t=><span key={t} className="pf-mini-tag">{t}</span>)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className="pf-section">
        <p className="pf-slabel">Academic Work</p>
        <h2 className="pf-stitle">Research & Publications</h2>
        <div className="pf-research-list">
          {RESEARCH.map(r=>{
            const style = researchColor(r.status);
            return (
              <div key={r.title} className="pf-research-item">
                <div>
                  <p className="pf-research-title">{r.title}</p>
                  <p className="pf-research-meta">{r.venue} · {r.publisher}</p>
                </div>
                <span className="pf-research-badge" style={{color:style.color,background:style.bg,border:`1px solid ${style.border}`}}>{r.status}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* INTERNSHIPS */}
      <section id="internships" style={{background:'var(--surface)',borderTop:'1px solid var(--border)',borderBottom:'1px solid var(--border)',padding:'0'}}>
        <div className="pf-section">
          <p className="pf-slabel">Industry Experience</p>
          <h2 className="pf-stitle">Internships</h2>
          <div className="pf-intern-grid">
            {INTERNSHIPS_MAIN.map(i=>(
              <div key={i.org} className="pf-intern-card">
                <span className="pf-intern-tag">{i.tag}</span>
                <p className="pf-intern-org">{i.org}</p>
                <p className="pf-intern-role">{i.role}</p>
                <p className="pf-intern-detail">{i.detail}</p>
              </div>
            ))}
          </div>

          <button className="pf-more-btn" onClick={()=>setShowMoreInternships(v=>!v)}>
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" style={{transition:'transform .3s',transform:showMoreInternships?'rotate(180deg)':'none'}}><path d="M6 9l6 6 6-6"/></svg>
            {showMoreInternships ? 'Hide' : 'Show'} Additional Experience
          </button>

          {showMoreInternships && (
            <div className="pf-more-grid" style={{marginTop:'1.2rem'}}>
              {INTERNSHIPS_MORE.map(i=>(
                <div key={i.org} className="pf-mini-card">
                  <p className="pf-mini-title">{i.org}</p>
                  <p className="pf-mini-desc" style={{color:'var(--muted2)',fontSize:'.75rem'}}>{i.role}</p>
                  <div className="pf-mini-tags"><span className="pf-mini-tag">{i.tag}</span></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="pf-section">
        <p className="pf-slabel">Tech Stack</p>
        <h2 className="pf-stitle">Skills & Tools</h2>
        <div className="pf-slayout">
          <div className="pf-skill-groups">
            {Object.entries(SKILLS).map(([group, items])=>(
              <div key={group} className="pf-skill-group">
                <p className="pf-skill-group-label">{group}</p>
                <div className="pf-chips">
                  {items.map(s=><span key={s} className="pf-chip">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
          <div className="pf-sbwrap">
            <ShapeBlur variation={0} shapeSize={0.9} roundness={0.35} borderSize={0.04} circleSize={0.42} circleEdge={0.85} />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{background:'var(--surface)',borderTop:'1px solid var(--border)',padding:'0'}}>
        <div className="pf-section">
          <div className="pf-ccard">
            <p className="pf-slabel" style={{justifyContent:'center'}}>Get In Touch</p>
            <h2 className="pf-ctitle-big">
              Let's Build<br /><span style={{color:'var(--cyan)'}}>Something.</span>
            </h2>
            <p className="pf-csub">
              Open to research collaborations, internships, and AI/ML projects. Drop me a message — I reply fast.
            </p>
            <div className="pf-clinks">
              <a className="pf-clink" href={`mailto:${CONFIG.email}`}>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/></svg>
                {CONFIG.email}
              </a>
              <a className="pf-clink" href={CONFIG.github} target="_blank" rel="noreferrer">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844a9.59 9.59 0 012.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
                GitHub
              </a>
              <a className="pf-clink" href={CONFIG.linkedin} target="_blank" rel="noreferrer">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="pf-footer">
        jehan.ai · Built with React + Three.js · {new Date().getFullYear()} · Jehan B
      </footer>
    </div>
  );
}
