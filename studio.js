'use strict';
window.createStudio = ({el, label, local, pageLink, routeUrl, marketId, marketSwitch, marketIndustries,
                        findIndustry, sectorIcon, fieldIcon, player, t, catalogLink, filterPortfolio}) => {
  const {services,sectors,plans,works} = window.ACUMELO.studio;
  const kr = () => marketId()==='kr';
  const params = () => routeUrl().searchParams;
  const serviceById = id => services.find(item=>item.id===id);
  const workById = id => works.find(item=>item.id===id);
  const planById = id => plans.find(item=>item.id===id);
  const kinds = () => ({
    production:label('제작 견적','Production'),
    education:label('교육 문의','Training'),
    automation:label('업무 자동화','Automation'),
    development:label('개발 프로젝트','Development')
  });
  const categories = () => ({
    video:label('영상','Video'),design:label('디자인','Design'),
    automation:label('자동화','Automation'),xr:'3D / XR'
  });
  function link(page,text,options={},style='line-link') {
    const a=pageLink(page,text,style);
    for (const [key,value] of Object.entries(options)) {
      if (value) a.href+='&'+key+'='+encodeURIComponent(value);
    }
    return a;
  }
  const contact=(kind,text,options={})=>link('contact',text+' →',{kind,...options},'line-link peach');
  function heading(n,title) {
    const bar=el('div','section-heading studio-heading');
    const index=el('p','section-index');
    index.append(el('span','',n),el('span','',title));
    bar.append(index,marketSwitch());
    return bar;
  }
  function intro(title,desc) {
    const row=el('div','section-intro');
    row.append(el('h1','page-title',title),el('p','',desc));
    return row;
  }
  function actions(...items) {
    const bar=el('div','studio-actions');
    bar.append(...items);
    return bar;
  }
  function navFor(choices,selected,makeLink,title) {
    const nav=el('nav','learning-tabs sector-tabs studio-tabs');
    nav.setAttribute('aria-label',title);
    for (const [id,text] of Object.entries(choices)) {
      const a=makeLink(id,text);
      a.className='learning-tab';
      if (id===selected) a.setAttribute('aria-current','page');
      nav.append(a);
    }
    return nav;
  }
  function hero() {
    const set=(selector,value)=>document.querySelector(selector).textContent=value;
    document.querySelector('.hero-top').replaceChildren(el('span','small-caps','ACUMELO  /  LEARN AI. MAKE IT.'),marketSwitch());
    set('[data-i18n=heroEyebrow]',kr()?label('한국  /  소상공인 AI 스튜디오','KOREA  /  SMALL BUSINESS STUDIO'):label('UAE  /  기업·기관 실무 교육','UAE  /  AI FOR TEAMS'));
    set('[data-i18n=heroLineOne]',kr()?label('매장 사진을','Your photos.') : t('heroLineOne'));
    set('[data-i18n=heroLineTwo]',kr()?label('홍보영상으로.','Our studio.') : t('heroLineTwo'));
    set('.hero-english',kr()?label('영상·디자인 제작부터 SNS 운영까지','Short videos, design and social content'):label('팀의 업무로 시작하는 AI 워크숍','Hands-on AI training for UAE teams'));
    const desc=kr()
      ? label('메뉴나 제품 사진을 보내주세요. 어큐멜로가 릴스·쇼츠용 영상과 광고 이미지를 제작합니다. 직접 만들고 싶다면 단기 수업으로 시작하세요.','Send us your menu or product photos. We’ll make short videos and ad creatives for your channels. Prefer to make your own? Join a workshop.')
      : label('팀과 함께 보고서 자동화, 영어·아랍어 안내 콘텐츠 제작을 실습하세요. 마지막 세션에서는 결과물을 시연하고 경영진용 요약 보고서를 작성합니다.','Build a reporting workflow or create English and Arabic content with your team. Present a working demo and a one-page executive brief at the end of the workshop.');
    set('.hero-description',desc);
    document.querySelector('meta[name=description]').content=desc;
    const hero=document.querySelector('.hero-actions');
    const links=kr() ? [
      contact('production',label('제작 견적 받기','Request a quote')),
      pageLink('portfolio',label('제작 사례 보기','View portfolio')+' →','line-link'),
      link('industries',label('직접 배우기','Workshops')+' →',{view:'short'},'text-action')
    ] : [
      pageLink('lectures',label('교육 과정 보기','Explore training')+' →','line-link'),
      contact('education',label('교육 제안 요청','Request a proposal')),
      link('studio',label('자동화 상담','Automation')+' →',{service:'workflow'},'text-action')
    ];
    hero.replaceChildren(...links);
    set('[data-i18n=heroTopics]',kr()?'AI STUDIO   ·   EDUCATION   ·   AUTOMATION':'TRAINING   ·   AUTOMATION   ·   AI STUDIO');
  }
  function discovery(box) {
    const grid=el('div','outcome-grid');
    const choices=[
      ['studio','video',label('제작을 맡기고 싶어요','Commission creative work'),label('홍보영상 · 광고 디자인 · SNS','Videos, design and social content'),{view:'single'}],
      ['studio','docs',label('업무를 자동화하고 싶어요','Automate a workflow'),label('문서 정리 · 보고서 · 고객 관리','Documents, reporting and enquiries'),{service:'workflow'}],
      ['lectures','development',label('직접 배우고 싶어요','Train with Acumelo'),label('4개 교육 분야와 산업별 실습','Four fields and industry workshops'),{}]
    ];
    if (!kr()) choices.reverse();
    for(const [page,icon,title,desc,options] of choices) {
      const a=link(page,undefined,options,'package-card outcome-card intent');
      const body=el('div');
      body.append(el('h3','',title),el('p','',desc));
      a.append(icon==='development'?fieldIcon(icon):sectorIcon(icon),body,el('span','','→'));
      grid.append(a);
    }
    box.append(el('h2','page-title',label('어떤 도움이 필요하신가요?','How can we help?')),grid);
    if (kr()) box.append(featured());
  }
  function studioPage(section) {
    const search=params(), industry=findIndustry(search.get('industry'));
    const selected=serviceById(search.get('service'));
    const view=['monthly','single'].includes(search.get('view')) ? search.get('view') : 'services';
    const tabs={services:label('서비스','Services'),single:label('단건 제작','One-off'),monthly:label('월정액','Monthly')};
    section.append(heading('02',t('navStudio')));
    if(industry) section.append(link(industry.id,'← '+local(industry.title),{mode:selected?.kind==='automation'?'automation':'production'},'course-back context-back'));
    if (selected && view==='services') {
      section.append(link('studio','← '+label('서비스 전체 보기','All services'),{industry:industry?.id},'course-back context-back'));
      renderService(section,selected,industry);
      return;
    }
    section.append(intro(view==='services'?label('AI 제작 스튜디오','AI Studio'):view==='single'?label('단건 제작 패키지','One-off production'):label('월정액 콘텐츠 제작','Monthly content'),
      view==='services'?label('매장 사진으로 만드는 첫 광고부터 팀의 업무 자동화와 인터랙티브 개발까지, 필요한 서비스를 선택하세요.','Choose a service, from your first product campaign to workflow automation and interactive development.'):
      view==='single'?label('출시일과 광고 채널에 맞춰 영상과 이미지를 한 번에 제작합니다.','Plan one set of videos and images around a launch or event.'):
      label('매달 필요한 영상과 이미지 수량, 게시 대행 범위를 비교하세요.','Compare monthly volumes and decide who will publish your content.')));
    section.append(navFor(tabs,view,(id,title)=>link('studio',title,{view:id,industry:industry?.id}),t('navStudio')));
    if(view!=='services'){
      renderPlans(section,view,industry);
      return;
    }
    const grid=el('div','outcome-grid');
    const ordered=kr()?services:['workflow','agent','video','design','social','interactive'].map(serviceById);
    for(const service of ordered){
      const a=link('studio',undefined,{service:service.id,industry:industry?.id},'package-card outcome-card service-card');
      const body=el('div');
      body.append(el('h3','',local(service.title)),el('p','',local(service.description)));
      a.append(service.icon==='design'?fieldIcon('design'):sectorIcon(service.icon),body,el('span','','→'));
      grid.append(a);
    }
    section.append(grid,featured());
  }
  function renderService(section,service,industry) {
    const {id,kind}=service;
    section.append(intro(local(service.title),local(service.description)));
    const info=el('dl','learning-field-summary');
    info.append(el('dt','',label('진행 순서','Process')),el('dd','',local(service.steps)),
      el('dt','',label('준비할 자료','What to prepare')),el('dd','',kind==='production'
        ?label('사용 권한이 있는 사진과 로고, 강조할 문구, 게시할 채널','Cleared images and logos, key messages and target channels')
        :kind==='automation'?label('개인정보를 제거한 예시 자료, 반복 업무 순서, 검토 담당자','Redacted samples, current steps and a reviewer')
        :label('사용 시나리오, 대상 기기, 구현할 기능과 참고 화면','Use cases, target devices, core features and reference screens')));
    if(!kr()) info.append(el('dt','','UAE'),el('dd','',label('영어·아랍어 병기와 현지 검수, 시연 및 경영진용 요약 자료를 협의합니다.','Discuss bilingual English and Arabic delivery, local review, a demo and an executive brief.')));
    const bar=actions(contact(kind,label('이 서비스 문의','Discuss this service'),{service:id,industry:industry?.id}));
    if(kind==='production') bar.append(link('studio',label('제작 패키지 비교','Compare plans')+' →',{view:id==='social'?'monthly':'single',industry:industry?.id}));
    const category=kind==='automation'?'automation':kind==='development'?'xr':id==='video'?'video':'design';
    bar.append(link('portfolio',label('관련 데모 보기','See demos')+' →',{category}));
    section.append(info,bar);
    if(kind==='development') {
      section.append(el('h2','discover-title',label('웹에서 체험하는 3D 모형','Try an interactive model')),workCard(workById('villa')));
      return;
    }
    section.append(el('h2','discover-title',label('산업별 활용 예시','Industry applications')));
    const grid=el('div','package-grid');
    for (const item of marketIndustries()) {
      const a=link(item.id,undefined,{mode:kind},'package-card');
      a.append(el('h3','',local(item.title)+' →'),el('p','',local(sectors[item.id][id])));
      grid.append(a);
    }
    section.append(grid);
  }
  const cycleLabel=plan=>plan.cycle==='monthly'?label('월정액','Monthly'):label('단건','One-off');
  const amount=plan=>kr()?(plan.cycle==='monthly'?label('월 ','Monthly '):'')+'₩'+plan.price.toLocaleString('en-US'):label('맞춤 견적','Custom quote');
  const units=plan=>label('영상 '+plan.videos+'편 · 광고 이미지 '+plan.images+'장',plan.videos+(plan.videos===1?' video':' videos')+' · '+plan.images+' images');
  function renderPlans(section,cycle,industry) {
    section.append(el('p','estimate',kr()?
      label('한국 시장 참고 견적입니다. 제작 범위와 부가세를 포함한 최종 금액은 상담 후 확정합니다.','Illustrative Korean prices. Confirm scope and the final amount including VAT before ordering.'):
      label('UAE는 언어, 현지 검수, 사용 매체에 맞춰 별도로 견적을 제안합니다.','UAE proposals are tailored to language, local review and distribution requirements.')));
    const grid=el('div','plan-grid');
    for (const plan of plans.filter(item=>item.cycle===cycle)){
      const card=el('article','package-card plan');
      const monthly=cycle==='monthly';
      const qty=el('div','plan-units');
      qty.append(el('strong','',units(plan)),el('p','',local(plan.scope)));
      card.append(el('span','small-caps',cycleLabel(plan)),el('h2','',plan.name),
        el('p','',local(plan.audience)),el('strong','plan-price',amount(plan)),qty,
        contact('production',label('견적 문의','Request quote'),{industry:industry?.id,service:monthly?'social':'video',plan:plan.id}));
      grid.append(card);
    }
    section.append(grid,el('p','estimate',label('고객이 사용 권한을 보유한 자료를 기준으로 합니다. 현장 촬영·광고비·추가 수정은 별도 협의하며, 월정액 수량은 매월 기준입니다. 교육비는 포함되지 않습니다.','Based on materials you have permission to use. Filming, ad spend and extra revisions are quoted separately. Monthly quantities renew each month. Training is separate.')));
    section.append(actions(pageLink('portfolio',label('제작 사례 보기','Portfolio')+' →','line-link'),
      link('industries',label('직접 만드는 단기 교육','Hands-on workshops')+' →',{view:'short',sector:industry && window.ACUMELO.programs.some(p=>p.tier && p.industryId===industry.id)?industry.id:null})));
  }
  function industryView(section,industry) {
    const {id}=industry, search=params(), data=sectors[id];
    const tabs={production:label('제작 대행','Production'),education:label('교육','Training'),automation:label('업무 자동화','Automation')};
    // Older bookmarks such as ?page=food&tab=programs must still open Education.
    const mode=search.has('tab')?'education':Object.hasOwn(tabs,search.get('mode'))?search.get('mode'):kr()?'production':'education';
    const nav=navFor(tabs,mode,(key,name)=>{
      const a=catalogLink(id,name,'',search);
      a.href+='&mode='+key;
      return a;
    },label('서비스 선택','Service type'));
    section.append(nav);
    if(mode==='education') return true;
    const production=mode==='production';
    const rows=production?['video','design','social']:['workflow','agent'];
    const grid=el('div','sector-services');
    for(const key of rows){
      const service=serviceById(key), body=el('div'), card=el('article','package-card sector-offer');
      body.append(el('h2','',local(service.title)),el('p','',local(data[key])));
      card.append(service.icon==='design'?fieldIcon('design'):sectorIcon(service.icon),body,
        contact(mode,label('문의하기','Enquire'),{industry:id,service:key}));
      grid.append(card);
    }
    const note=el('div','short-feature');
    const text=el('div');
    text.append(el('h3','',label('시작 전 확인 사항','Before we start')),el('p','',local(data.review)));
    if (!production) text.append(el('p','',label('비식별 예시 자료로 테스트하고 실제 적용 전에 담당자 검토 절차를 정합니다.','Use redacted samples and agree a human review step before launch.')));
    if (!kr()) text.append(el('p','',label('영어·아랍어 버전은 현지 용어와 표기 방향을 검수합니다.','For English and Arabic versions, check local terminology and text direction.')));
    note.append(text);
    const bar=actions();
    if (production) {
      bar.append(link('studio',label('단건 제작 패키지','One-off plans')+' →',{view:'single',industry:id}),
        link('studio',label('월정액 상품','Monthly plans')+' →',{view:'monthly',industry:id}));
    } else bar.append(link('studio',label('자동화 진행 순서','Automation process')+' →',{service:'workflow',industry:id}));
    const relevant=works.filter(w=>w.industry===id && (production?['video','design'].includes(w.category):w.category==='automation'));
    bar.append(link('portfolio',relevant.length?label('관련 데모 보기','Related demos')+' →':label('전체 데모 보기','All demos')+' →',
      relevant.length?{industry:id}:{}));
    section.append(grid,bar,note);
    return false;
  }
  function automationDemo(id,interactive) {
    const route=id==='route';
    const board=el('div','demo-board '+id);
    const top=el('div','demo-top');
    top.append(el('span','',route?'ROUTE  /  DXB':'PACE  /  STUDIO'),el('span','','●  DEMO'));
    const meter=el('div','demo-bars');
    const result=el('strong'),note=el('p');
    result.setAttribute('aria-live','polite');
    const slider=el('input');
    slider.type='range';slider.min=route?9:0;slider.max=route?17:12;slider.value=route?13:7;
    const title=el('label');
    const caption=el('span');
    title.append(caption);
    if(interactive)title.append(slider);
    const draw=()=>{
      const n=+slider.value,diff=Math.max(0,n-(route?10:5));
      caption.textContent=route?label('6월 10일 입항 예정  →  6월 '+n+'일','Due 10 June  →  ETA '+n+' June'):label('잔여 5석  /  '+n+'명 신청','5 open seats  /  '+n+' requests');
      result.textContent=route?(diff?label(diff+'일 지연',diff+(diff===1?' day late':' days late')):label('지연 없음','On time')):
        label(Math.min(n,5)+'명 확정',Math.min(n,5)+' booked');
      note.textContent=route?(diff?label('안내 초안  ·  도착 예정일이 6월 '+n+'일로 변경되었습니다.','Draft  ·  Your shipment is now due on '+n+' June.'):label('지연 안내 대상에서 제외합니다.','No delay notice needed.')):
        label('잔여 '+Math.max(0,5-n)+'석  ·  대기 '+diff+'명',Math.max(0,5-n)+' open  ·  '+diff+' on waitlist');
      meter.replaceChildren();
      for(let i=1;i<=+slider.max;i++){
        const bar=el('i',i>n?'':i<=(route?10:5)?'ok':'extra');
        bar.style.height=(route?40+Math.sin(i*.8+1)*17+i*2:100)+'%';
        meter.append(bar);
      }
    };
    slider.oninput=draw;
    draw();
    board.append(top,meter,title,result,note);
    return board;
  }
  function visual(work,interactive=false) {
    const v=el('div','artwork '+work.id);
    if (work.category==='design') {
      const img=el('img','campaign-sheet');
      img.alt=local(work.title); img.loading=interactive?'eager':'lazy'; img.src='assets/portfolio/campaigns.png';
      v.append(img);
    } else if (work.category==='video') {
      const path='assets/portfolio/'+work.id;
      if(interactive) v.append(player({src:path+'.mp4',title:work.title,poster:path+'.png'}));
      else {
        const img=el('img');
        img.src=path+'.png'; img.alt=''; img.loading='lazy';
        v.append(img,el('span','play-time','▶  0:'+(work.id==='terra'?'10':'08')));
      }
    } else if (work.category==='xr') {
      const canvas=el('canvas');
      canvas.width=canvas.height=900;
      canvas.setAttribute('aria-label',local(work.title));
      window.drawResidence(canvas,54);
      v.append(canvas);
      if(interactive){
        const rotate=el('label','rotate',label('시점 이동','Rotate'));
        const slider=el('input');
        slider.type='range';slider.min=4;slider.max=83;slider.value=54;
        slider.oninput=()=>window.drawResidence(canvas,+slider.value);
        rotate.append(slider);v.append(rotate);
      } else v.append(el('span','play-time','↔  3D'));
    } else v.append(automationDemo(work.id,interactive));
    return v;
  }
  function workCard(work,filters={}) {
    const card=link('portfolio',undefined,{...filters,work:work.id},'member-link work-card');
    const text=el('div','work-caption');
    text.append(el('span','sector-action',categories()[work.category]+'  /  '+local(findIndustry(work.industry).title)),el('h3','',local(work.title)+' →'));
    card.append(visual(work),text);
    return card;
  }
  function featured() {
    const section=el('div','featured');
    const grid=el('div','work-grid');
    for(const key of kr()?['latte','bloom','trials']:['terra','route','dune'])grid.append(workCard(workById(key)));
    section.append(el('h2','discover-title',label('스튜디오 데모','Studio demos')),grid,
      pageLink('portfolio',label('전체 포트폴리오','Full portfolio')+' →','line-link other-sector'));
    return section;
  }
  function portfolio(section) {
    const search=params(),work=workById(search.get('work')),categoriesMap=categories();
    const filters={
      category:Object.hasOwn(categoriesMap,search.get('category'))?search.get('category'):null,
      industry:findIndustry(search.get('industry'))?.id
    };
    const notice=label('가상 브랜드와 예시 데이터로 만든 자체 데모입니다.','In-house concepts featuring fictional brands and sample data.');
    if (work) {
      const industry=findIndustry(work.industry),kind=serviceById(work.service).kind;
      const bar=el('div','section-heading');
      bar.append(link('portfolio','← '+t('navPortfolio'),filters,'course-back'),el('span','small-caps','STUDIO  /  DEMO'));
      const body=el('div','work-body');
      const text=el('div','work-description');
      text.append(el('p','eyebrow',categoriesMap[work.category]+'  /  '+local(industry.title)),
        el('h1','page-title',local(work.title)),el('p','course-lead',local(work.description)));
      if(work.category==='automation')text.append(el('p','demo-hint',label('슬라이더로 조건을 바꿔 계산 결과를 확인하세요. 실제 예약이나 발송은 이루어지지 않습니다.','Move the slider to test the calculation. Nothing is booked or sent.')));
      text.append(el('p','demo-hint',notice),actions(contact(kind,label('비슷한 작업 문의','Request a similar project'),
        {service:work.service,industry:industry.id,work:work.id}),
        link(industry.id,label('산업별 서비스','Industry services')+' →',{mode:kind==='development'?'production':kind})));
      body.append(visual(work,true),text);
      section.append(bar,body);
      return;
    }
    section.append(heading('04',t('navPortfolio')),intro(label('스튜디오 포트폴리오','Studio portfolio'),notice+' '+label('영상을 재생하고 자동화와 3D 모형을 직접 체험해 보세요.','Play the films, test a workflow or rotate the model.')));
    const tools=el('div','portfolio-tools');
    const bar=el('div','people-filters');
    for (const [key,name] of Object.entries({all:label('전체','All'),...categoriesMap})) {
      const a=link('portfolio',name,{...filters,category:key==='all'?null:key},'field-filter');
      if((filters.category||'all')===key)a.setAttribute('aria-current','true');
      bar.append(a);
    }
    const select=el('select','learning-field-select');
    select.setAttribute('aria-label',label('산업별 데모','Demos by industry'));
    select.add(new Option(label('전체 산업','All industries'),''));
    for(const s of marketIndustries().filter(s=>works.some(w=>w.industry===s.id)))select.add(new Option(local(s.title),s.id));
    select.value=filters.industry||'';
    select.onchange=()=>{
      filterPortfolio(link('portfolio','',{...filters,industry:select.value}).href);
    };
    tools.append(bar,select);
    section.append(tools);
    const grid=el('div','work-grid');
    const sorted=kr()?works:[...works].sort((a,b)=>window.ACUMELO.markets.uae.indexOf(a.industry)-window.ACUMELO.markets.uae.indexOf(b.industry));
    for(const item of sorted) {
      if(filters.category && item.category!==filters.category || filters.industry && item.industry!==filters.industry)continue;
      grid.append(workCard(item,filters));
    }
    if (!grid.children.length) section.append(el('p','people-count',label('조건에 맞는 데모가 없습니다.','No demos match these filters.')),pageLink('portfolio',label('필터 초기화','Reset filters'),'line-link'));
    else section.append(grid);
  }
  return {kinds,serviceById,planById,workById,cycleLabel,amount,units,hero,discovery,featured,studioPage,portfolio,industryView};
};
