const scholar='https://scholar.google.com/citations?user=p1tCuLAAAAAJ&hl=en';
const publications=[
{y:2026,t:'RigRecon: Efficient Rig-Aware Street Reconstruction via Dual-Path Spatio-Temporal Interaction',a:'Jiaming Guo, Hongcheng Luo, Cheng Chi, Lijun Zhou, Bing Wang, Guang Chen, Hangjun Ye, Jiaqi Yang, Xiaowei Zhou, Haiyang Sun, Sida Peng',v:'NeurIPS 2026',c:'3d',image:'assets/rigrecon.webp',imageSource:'https://zju3dv.github.io/rigrecon_project_page/',url:'https://openreview.net/forum?id=PdpQ8Gxwy0',project:'https://zju3dv.github.io/rigrecon_project_page/',code:'https://github.com/zju3dv/RigRecon'},
{y:2026,t:'PointForward V2: Point-Aligned Interaction for Feedforward Driving Reconstruction',a:'Xianqi Wang*, Cheng Chi*, Yuechuan Pu*, Hongcheng Luo, Junda Cheng, Guang Chen, Hangjun Ye, Bing Wang, Xin Yang',v:'arXiv 2026 · * Equal contribution',c:'world',image:'assets/pointforward-v2.webp',imageSource:'https://arxiv.org/html/2610.28120v1#S2.F2',url:'https://arxiv.org/abs/2610.28120'},
{y:2026,t:'Xiaomi Auto World Model 2.0: Causal World Models for Real-World Driving and Embodied Intelligence',a:"Zhenxin Zhu, Zhijian Huang, Cheng Chi, Yuru Wang, Jianhua Wu, Jiayi Guan, Yonggang Li, Mingfei Tu, JiaKui Hu, Tao Xu, Xianqi Wang, Hao Li, Yuechuan Pu, Qizeng Jia, Ruiling Yang, Hongxiao Yu, Xuhan Sheng, Jian Mao, Ruiqiang Zhang, Yu Zhu, Guang Chen, Hangjun Ye, Bing Wang",v:'arXiv 2026',c:'world',image:'assets/xiaomi-world-model-v2.webp',images:[{src:'assets/xiaomi-world-model-v2.webp',label:'World model architecture'},{src:'assets/xiaomi-worldrec-v2.webp',label:'WorldRec 2.0 reconstruction framework'}],imageSource:'https://xiaomiautoworldmodel.github.io/CausalWorldModel/',project:'https://xiaomiautoworldmodel.github.io/CausalWorldModel/',url:'https://arxiv.org/abs/2611.01677'},
{y:2026,t:'PointForward: Feedforward Driving Reconstruction through Point-Aligned Representations',a:'Cheng Chi*, Xianqi Wang*, Hongcheng Luo*, Mingfei Tu, Gangwei Xu, Zehan Zhang, Bing Wang, Guang Chen, Hangjun Ye, Sida Peng, Xin Yang, Haiyang Sun',v:'NeurIPS 2026 · * Equal contribution',c:'world',image:'assets/pointforward-pipeline.png',imageSource:'https://wm-research.github.io/PointForward/',url:'https://arxiv.org/abs/2605.11594',project:'https://wm-research.github.io/PointForward/'},
{y:2026,t:'Xiaomi Auto World Model: A Joint World Model Integrating Reconstruction and Generation for Autonomous Driving',a:'Lijun Zhou, Hongcheng Luo, Zhenxin Zhu, Cheng Chi, Mingfei Tu, Kaixin Xiong, Lei Gong, Zhanqian Wu, Guang Chen, Hangjun Ye, Bing Wang, Haiyang Sun',v:'arXiv 2026',c:'world',image:'assets/xiaomi-world-model.png',imageSource:'https://haiyangs.cn/',project:'https://jointwm.github.io/',url:'https://arxiv.org/abs/2605.18137'},
{y:2025,t:'Pixel-perfect depth with semantics-prompted diffusion transformers',a:"Gangwei Xu, Haotong Lin, Hongcheng Luo, Xianqi Wang, Jingfeng Yao, Lianghui Zhu, Yuechuan Pu, Cheng Chi, Haiyang Sun, Bing Wang, Guang Chen, Hangjun Ye, Sida Peng, Xin Yang",v:'NeurIPS 2025',c:'3d',image:'assets/pixel-perfect-depth.png',imageSource:'https://haiyangs.cn/',url:'https://arxiv.org/abs/2510.07316',project:'https://pixel-perfect-depth.github.io/',code:'https://github.com/gangweix/pixel-perfect-depth'},
{y:2025,t:'Uni-Gaussians: Unifying Camera and LiDAR Simulation with Gaussians for Dynamic Driving Scenarios',a:"Zikang Yuan, Yuechuan Pu, Hongcheng Luo, Fengtian Lang, Cheng Chi, Teng Li, Yingying Shen, Haiyang Sun, Bing Wang, Xin Yang",v:'arXiv 2025',c:'world',image:'assets/uni-gaussians.png',imageSource:'https://haiyangs.cn/',url:'https://arxiv.org/abs/2503.08317'},
{y:2023,t:'IHNet: Iterative Hierarchical Network Guided by High-Resolution Estimated Information for Scene Flow Estimation',a:"Yun Wang*, Cheng Chi*, Min Lin, Xin Yang",v:'ICCV 2023 · * Equal contribution',c:'3d',image:'assets/ihnet.webp',imageSource:'https://openaccess.thecvf.com/content/ICCV2023/papers/Wang_IHNet_Iterative_Hierarchical_Network_Guided_by_High-Resolution_Estimated_Information_for_ICCV_2023_paper.pdf#page=3',url:'https://openaccess.thecvf.com/content/ICCV2023/html/Wang_IHNet_Iterative_Hierarchical_Network_Guided_by_High-Resolution_Estimated_Information_for_ICCV_2023_paper.html'},
{y:2023,t:'Exploiting Implicit Rigidity Constraints via Weight-Sharing Aggregation for Scene Flow Estimation from Point Clouds',a:'Yun Wang*, Cheng Chi*, Xin Yang',v:'arXiv 2023 · * Equal contribution',c:'3d',image:'assets/rigidity-flow.webp',imageSource:'https://arxiv.org/html/2303.02454v1#S1.F1',url:'https://arxiv.org/abs/2303.02454'},
{y:2022,t:'Subspace-PnP: A Geometric Constraint Loss for Mutual Assistance of Depth and Optical Flow Estimation',a:'Cheng Chi, Tianyu Hao, Qingjie Wang, Peng Guo, Xin Yang',v:'International Journal of Computer Vision (IJCV) 2022',c:'3d',image:'assets/subspace-pnp.webp',imageSource:'https://link.springer.com/article/10.1007/s11263-022-01652-2/figures/2',url:'https://link.springer.com/article/10.1007/s11263-022-01652-2'},
{y:2022,t:'PUA-MOS: End-to-End Point-wise Uncertainty Weighted Aggregation for Moving Object Segmentation',a:"Cheng Chi, Peiliang Li, Xiaozhi Chen, Xin Yang",v:'IROS 2022',c:'3d',image:'assets/pua-mos.webp',imageSource:'https://ieeexplore.ieee.org/document/9981500',url:'https://ieeexplore.ieee.org/document/9981500'},
{y:2021,t:'Feature-level Collaboration: Joint Unsupervised Learning of Optical Flow, Stereo Depth and Camera Motion',a:'Cheng Chi, Qingjie Wang, Tianyu Hao, Peng Guo, Xin Yang',v:'CVPR 2021',c:'3d',image:'assets/feature-level-collaboration.webp',imageSource:'https://openaccess.thecvf.com/content/CVPR2021/papers/Chi_Feature-Level_Collaboration_Joint_Unsupervised_Learning_of_Optical_Flow_Stereo_Depth_CVPR_2021_paper.pdf#page=3',url:'https://openaccess.thecvf.com/content/CVPR2021/html/Chi_Feature-Level_Collaboration_Joint_Unsupervised_Learning_of_Optical_Flow_Stereo_Depth_CVPR_2021_paper.html'},
{y:2020,t:'Robust and Efficient RGB-D SLAM in Dynamic Environments',a:"Xin Yang, Zikang Yuan, Dongfu Zhu, Cheng Chi, Kun Li, Chunyuan Liao",v:'IEEE Transactions on Multimedia',c:'3d',url:'https://ieeexplore.ieee.org/document/9261135'},
{y:2019,t:'Visual-inertial State Estimation with Pre-integration Correction for Robust Mobile Augmented Reality',a:"Zikang Yuan, Dongfu Zhu, Cheng Chi, Jinhui Tang, Chunyuan Liao, Xin Yang",v:'ACM Multimedia 2019',c:'3d',url:'https://dl.acm.org/doi/10.1145/3343031.3351079'}
];
let activeFilter='all';
const list=document.querySelector('#publication-list'),search=document.querySelector('#search');
const groups=[{id:'world',anchor:'world-models',title:'World Models',description:'World models (world action models) and the PointForward series.'},{id:'3d',anchor:'vision-3d',title:'3D Vision',description:'Depth estimation and motion estimation.'}];
function render(){
 const query=search.value.toLowerCase().trim();
 const matches=publications.filter(p=>(activeFilter==='all'||p.c===activeFilter)&&[p.t,p.a,p.v,p.y].join(' ').toLowerCase().includes(query));
 list.replaceChildren();
 for(const group of groups){
  const items=matches.filter(p=>p.c===group.id);
  if(!items.length)continue;
  const section=document.createElement('section');section.className='publication-group';section.id=group.anchor;section.setAttribute('aria-label',group.title);
  const heading=document.createElement('div');heading.className='group-heading';heading.innerHTML=`<h3>${group.title}<span class="group-count">${items.length}</span></h3><p>${group.description}</p>`;section.append(heading);
  for(const p of items){
   const article=document.createElement('article');article.className='publication'+(p.image?' with-image':'');
   const url=p.url||'https://scholar.google.com/scholar?q='+encodeURIComponent(p.t);
   article.innerHTML=`${p.image?`<button class="pub-image" data-publication="${publications.indexOf(p)}" type="button" aria-label="Enlarge figure: ${p.t}" title="Click to enlarge"><img src="${p.image}" alt="${p.t} overview" loading="lazy">${p.images?`<span class="figure-count">${p.images.length} figures</span>`:''}</button>`:''}<div class="pub-content"><h4 class="pub-title"><a href="${url}" target="_blank" rel="noopener">${p.t}</a></h4><p class="pub-authors">${p.a.replaceAll('Cheng Chi','<strong>Cheng Chi</strong>')}</p><div class="pub-bottom"><span class="venue">${p.v}</span><a href="${url}" target="_blank" rel="noopener">${p.url?'Paper':'Find paper'}</a>${p.project?`<a href="${p.project}" target="_blank" rel="noopener">Project</a>`:''}</div></div>`;
   section.append(article);
  }
  list.append(section);
 }
 document.querySelector('#empty-state').hidden=matches.length>0;
 document.querySelector('#result-count').textContent=matches.length+' publication'+(matches.length===1?'':'s');
}
function setFilter(value){activeFilter=value;document.querySelectorAll('[data-filter]').forEach(b=>{const selected=b.dataset.filter===value;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected))});render()}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>setFilter(button.dataset.filter)));
search.addEventListener('input',render);render();
document.querySelectorAll('.direction').forEach(link=>link.addEventListener('click',()=>{search.value='';setFilter('all')}));
const sections=document.querySelectorAll('main>section[id]');const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id))},{rootMargin:'-15% 0px -65% 0px'});sections.forEach(s=>observer.observe(s));

const figureDialog=document.querySelector('#figure-dialog');
const enlargedFigure=document.querySelector('#enlarged-figure');
const figureTitle=document.querySelector('#figure-title');
const figurePages=document.querySelector('#figure-pages');
const figurePosition=document.querySelector('#figure-position');
let figureTrigger=null,figureImages=[],figureIndex=0;
function showFigure(index){
 figureIndex=(index+figureImages.length)%figureImages.length;
 const figure=figureImages[figureIndex];
 enlargedFigure.src=figure.src;
 enlargedFigure.alt=figure.label;
 figurePosition.textContent=`${figureIndex+1} / ${figureImages.length} · ${figure.label}`;
 figurePages.hidden=figureImages.length<2;
 figureDialog.classList.toggle('has-pages',figureImages.length>1);
}
list.addEventListener('click',event=>{
 const trigger=event.target.closest('button.pub-image');
 if(!trigger)return;
 const thumbnail=trigger.querySelector('img');
 figureTrigger=trigger;
 const publication=publications[Number(trigger.dataset.publication)];
 figureImages=publication.images||[{src:thumbnail.currentSrc||thumbnail.src,label:thumbnail.alt}];
 showFigure(0);
 figureTitle.textContent=trigger.closest('.publication').querySelector('.pub-title').textContent;
 figureDialog.showModal();
 document.documentElement.classList.add('figure-open');
});
document.querySelector('#previous-figure').addEventListener('click',()=>showFigure(figureIndex-1));
document.querySelector('#next-figure').addEventListener('click',()=>showFigure(figureIndex+1));
figureDialog.addEventListener('keydown',event=>{
 if(figureImages.length<2)return;
 if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();showFigure(figureIndex+(event.key==='ArrowRight'?1:-1));}
});
document.querySelector('#close-figure').addEventListener('click',()=>figureDialog.close());
figureDialog.addEventListener('click',event=>{
 const bounds=figureDialog.getBoundingClientRect();
 if(event.target===figureDialog&&(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom))figureDialog.close();
});
figureDialog.addEventListener('close',()=>{
 document.documentElement.classList.remove('figure-open');
 if(figureTrigger&&figureTrigger.isConnected)figureTrigger.focus({preventScroll:true});
 enlargedFigure.removeAttribute('src');
});
