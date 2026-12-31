'use strict';
(() => {
  const content = window.ACUMELO;
  // English for a first visit; only a user's explicit language choice overrides it.
  let lang = 'en';
  try { const stored = localStorage.getItem('acumelo.language'); if (stored === 'ko' || stored === 'en') lang = stored; } catch {}
  const $ = s => document.querySelector(s);
  const media = matchMedia('(max-width: 900px)');
  const menuButton = $('#menu-toggle');
  const panel = $('#menu-panel');
  const form = $('#enquiry-form');
  const languageSwitch = $('.languages');
  let menuOpen = false;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const t = key => content.copy[lang][key];
  function toggleMenu(open, restoreFocus = false) {
    menuOpen = Boolean(open && media.matches);
    panel.classList.toggle('is-open', menuOpen);
    menuButton.setAttribute('aria-expanded', String(menuOpen));
    menuButton.querySelector('[data-i18n]').textContent = t(menuOpen ? 'menuClose' : 'menu');
    document.body.classList.toggle('menu-open', menuOpen);
    $('#main').inert = menuOpen;
    if (restoreFocus) menuButton.focus();
  }
  menuButton.addEventListener('click', () => toggleMenu(!menuOpen));
  media.addEventListener('change', () => toggleMenu(false));
  document.addEventListener('keydown', e => {
    if (!menuOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); toggleMenu(false, true); }
    if (e.key === 'Tab') {
      const focusable = [...document.querySelectorAll('.sidebar a, .sidebar button')].filter(n => n.getClientRects().length);
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  const fieldIds = content.copy.ko.fields.map(course => course.id);
  const instructorIds = content.members.map(member => member.id);
  const instructorAliases = Object.fromEntries(content.members.flatMap(member => (member.legacyIds || []).map(id => [id, member.id])));
  const fieldAlias = id => id === 'workflow' ? 'automation' : id;
  const resolvePage = page => ['marketing','strategy','library'].includes(page) ? 'lectures' : instructorAliases[page] || fieldAlias(page);
  const teachingCourses = member => t('fields').filter(course => member.teachingFieldIds.includes(course.id));
  const local = value => value?.[lang] ?? value;
  const label = (ko,en) => lang === 'ko' ? ko : en;
  const coursesFor = (field, member) => content.courses.filter(c =>
    c.fieldId === field && (!member || c.instructorIds.includes(member.id)));

  function player(asset) {
    const video = el('video');
    video.controls = true;
    video.preload = 'none';
    video.playsInline = true;
    video.src = asset.src;
    if (asset.poster) video.poster = asset.poster;
    video.setAttribute('aria-label', local(asset.title));
    for (const [language, src] of Object.entries(asset.captions || {})) {
      const track = el('track');
      Object.assign(track, {kind:'captions', srclang:language, label:language.toUpperCase(), src, default:language === lang});
      video.append(track);
    }
    return video;
  }
  function illustration(asset) {
    if (asset.type === 'video') return player(asset);
    const image = el('img');
    image.src = asset.src;
    image.alt = local(asset.title);
    image.loading = 'lazy';
    return image;
  }
  function facts(container, item, labels) {
    for (const [key, ko, en] of labels) {
      if (!item[key]) continue;
      container.append(el('h4','',label(ko,en)), el('p','',local(item[key])));
    }
  }
  function caseDetail(card, item) {
    const back = pageLink(activePage, '← ' + t('learning').cases, 'line-link');
    const url = routeUrl();
    url.searchParams.delete('case');
    back.href = browserHref(url);
    card.prepend(back);
    facts(card,item,[
      ['industry','산업군','Industry'],['client','고객사·기관','Client'],
      ['problem','교육 전 과제','Challenge'],['process','교육 및 프로젝트','Training and project'],
      ['tools','활용 기술과 도구','Technology and tools'],['deliverables','제작·납품 결과물','Deliverables'],
      ['application','현장 적용','Implementation'],['comparison','도입 전후','Before and after'],
      ['results','적용 성과','Results']
    ]);
    for (const asset of item.gallery || []) card.append(illustration(asset));
    for (const {title,href} of item.links || []) {
      if (!/^https?:\/\//i.test(href)) continue;
      const link = el('a','line-link',local(title));
      link.href = href;
      card.append(link);
    }
  }
  function renderRecords(panel, field, member, tab, courses = coursesFor(field.id,member)) {
    const copy = t('learning');

    const curriculum = tab === 'curriculum';
    const cases = tab === 'cases';
    const records = curriculum ? content.curricula : cases ? content.cases : content.videos;
    const cards = [];
    const requested = cases && routeUrl().searchParams.get('case');
    for (const item of records) {
      if (item.status !== 'approved' || (requested && item.id !== requested)) continue;
      const ids = cases ? item.courseIds : [item.courseId];
      const teachers = cases ? item.instructorIds : [item.instructorId];
      if (member && !teachers.includes(member.id)) continue;
      if (!courses.some(c => ids.includes(c.id) && c.instructorIds.some(id => teachers.includes(id)))) continue;
      const related = content.courses.filter(c => ids.includes(c.id) && (!member || c.instructorIds.includes(member.id)));
      const names = content.members.filter(m => teachers.includes(m.id) && (!member || member === m)).map(m => local(m.name));
      const card = el('article','record');
      card.dataset.recordId = item.id;
      card.append(el('h3','',local(curriculum ? related[0].title : item.title)),
        el('p','learning-note',[field.title, ...names, ...(!curriculum ? related.map(c => local(c.title)) : [])].join(' · ')));
      if (curriculum) {
        facts(card,item,[
          ['intro','강의 소개','Overview'],['audience','교육 대상','Audience'],['goals','교육 목표','Objectives'],
          ['level','난이도','Level'],['duration','교육시간','Duration'],['prerequisites','선수지식','Prerequisites'],
          ['tools','활용 도구','Tools'],['output','결과물','Deliverables']
        ]);
        card.append(curriculumModules(local(item.modules)));
      } else if (cases) {
        card.append(illustration(item.cover));
        if (requested) caseDetail(card,item);
        else {
          const link = pageLink(activePage,label('사례 자세히 보기','View case study') + ' →','line-link');
          const url = routeUrl();
          url.searchParams.set('case',item.id);
          link.href = browserHref(url);
          card.append(link);
        }
      } else {
        card.append(player(item),el('p','',item.duration + ' · ' + local(item.description)));
      }
      cards.push(card);
    }
    if (!cards.length) {
      panel.append(el('p','learning-pending',copy[tab+'Pending']));
      if (requested) panel.append(contextLink(activePage,field.id,'cases',copy.cases,'line-link'));
      return;
    }
    if (!requested) {
      const input = el('input','record-search');
      input.type = 'search';
      input.placeholder = copy.search;
      input.setAttribute('aria-label',copy.search);
      const empty = el('p','learning-note',copy.empty);
      empty.hidden = true;
      input.addEventListener('input', () => {
        pauseVideos();
        for (const card of cards) card.hidden = !card.textContent.toLowerCase().includes(input.value.trim().toLowerCase());
        empty.hidden = cards.some(card => !card.hidden);
      });
      panel.append(input,empty);
    }
    panel.append(...cards);
  }
  const industries = content.industries;
  const programs = content.programs;
  const industryPages = ['industries', ...industries.filter(i => programs.some(p => p.industryId === i.id)).map(i => i.id), ...programs.map(p => p.id)];
  const findIndustry = id => industries.find(i => i.id === id);
  const findProgram = id => programs.find(p => p.id === id);
  const sectorTitle = () => local((findIndustry(activePage) || findProgram(activePage))?.title) || t('navIndustries');
  const number = n => String(n).padStart(2,'0');
  function sectorIcon(id) {
    const icon = el('img','sector-icon');
    icon.src = 'assets/studio/industry-' + id + '.svg';
    icon.alt = '';
    return icon;
  }
  function sectorEnquiry(industry,program) {
    const link = pageLink('contact',label('맞춤 교육 문의','Enquire about training')+' →','line-link');
    link.href += '&kind=education&industry='+industry.id+(program ? '&program='+program.id : '');
    const task = content.tasks.find(t=>t.id===routeUrl().searchParams.get('task'));
    if (task) link.href += '&task='+task.id;
    return link;
  }
  const isKorean = () => lang==='ko';
  const orderedIndustries = () => content.industryOrder[lang].map(findIndustry);
  const catalogKeys = ['view','task','q','level','outcome','sector','duration','all','origin'];
  function catalogLink(page, title, style, params) {
    const link = pageLink(page,title,style);
    for (const key of catalogKeys) {
      const value = params.get(key);
      if (value) link.href += '&'+key+'='+encodeURIComponent(value);
    }
    return link;
  }
  function programCard(item,link) {
    const sector = findIndustry(item.industryId);
    const meta = el('div','package-meta');
    meta.append(sectorIcon(sector.id),el('span','',local(sector.title)),
      el('span','package-hours',levels()[item.difficulty]+' · '+item.hours+label('시간',' h')));
    const type = item.tier ? shortTitle() :
      item.fieldIds.length > 1 ? label('통합 과정','Integrated') :
        t('fields').find(f=>f.id===item.fieldIds[0]).title;
    link.append(meta,el('h3','',local(item.title)),el('p','',local(item.output)),el('span','package-more',type+'  →'));
    return link;
  }
  const orderedOutcomes = () => content.outcomeOrder[lang].map(id=>content.outcomes.find(o=>o.id===id));
  function sectorCard(industry,i,params) {
    const link = catalogLink(industry.id,undefined,'comparison-link sector-card',params);
    const body = el('div');
    const short=programs.some(p=>p.industryId===industry.id && p.tier);
    const summary=local((!isKorean() && industry.teamSummary) || industry.summary);
    const badge=short ? label('단기 과정 포함','Short workshops available') : label('교육과정 보기','View courses');
    body.append(el('span','sector-action',number(i+1)+'  /  '+badge),
      el('h2','',local(industry.title)),el('p','',summary));
    link.append(sectorIcon(industry.id),body,el('span','','→'));
    return link;
  }
  const educationLinks = {
    lectures:'navFinder', people:'navPeople', videos:'navVideos', results:'navResults'
  };
  function educationNav() {
    const nav=el('nav','section-nav education-nav');
    nav.setAttribute('aria-label',t('navLectures'));
    for (const [page,key] of Object.entries(educationLinks)) {
      const link=pageLink(page,t(key));
      if(page===activePage || (page==='lectures' && activePage==='industries')) link.setAttribute('aria-current','page');
      nav.append(link);
    }
    return nav;
  }
  function homeLink(page,title) {
    return pageLink(page,title+' →','home-link');
  }
  function homeSection(name,tag,title,link) {
    const block=el('section','home-block '+name);
    const header=el('header','block-title');
    const heading=el('h2','',title);
    heading.id='home-'+name;
    block.setAttribute('aria-labelledby',heading.id);
    header.append(heading);
    if(link) header.append(link);
    block.append(el('p','small-caps',tag),header);
    return block;
  }
  function homeDiscovery() {
    const intro=homeSection('approach','HOW WE TEACH',
      label('현업 개발자와 함께하는 실습','Learn with working developers'),homeLink('about',t('navAbout')));
    const steps=el('ol','home-steps');
    const method=[
      [label('업무에서 과제 찾기','Choose a task'),label('반복하는 업무나 만들고 싶은 콘텐츠를 한 가지 정합니다.','Pick a recurring task or a piece of content you need.')],
      [label('강사와 함께 만들기','Build it together'),label('강사의 시연을 따라 도구를 익히고, 내 업무에 맞게 바꿔 봅니다.','Follow the instructor’s demonstration and adapt it to your work.')],
      [label('현장에 맞게 다듬기','Test and refine'),label('결과물을 검토하고 다음에도 활용할 방법을 정리합니다.','Review the result and document how to use it again.')]
    ];
    method.forEach(([title,description],i)=>{
      const step=el('li');
      step.append(el('span','',number(i+1)),el('h3','',title),el('p','',description));
      steps.append(step);
    });
    intro.append(steps);

    const fields=homeSection('fields','AI EDUCATION',t('coursesTitle'),homeLink('lectures',t('explore')));
    fields.querySelector('a').href+='&view=fields';
    const courses=el('div','field-preview');
    for(const field of t('fields')) {
      const a=pageLink(field.id,undefined,'field-tile');
      a.dataset.field=field.id;
      const text=el('div');
      text.append(el('h3','',field.title),el('p','',field.comparison.output));
      a.append(fieldIcon(field.id),text,el('span','','→'));
      courses.append(a);
    }
    fields.append(courses);

    const tasks=homeSection('tasks','AI IN PRACTICE',finderQuestion(),
      homeLink('industries',label(industries.length+'개 산업 전체 보기','All '+industries.length+' industries')));
    tasks.append(taskCards(),workshopLink());

    const faculty=homeSection('faculty','INSTRUCTORS',t('peopleTitle'),homeLink('people',label('강사진 전체 보기','View all instructors')));
    const portraits=el('div','faculty-preview');
    for(const member of content.members.slice(0,4)) {
      const link=pageLink(member.id,undefined,'faculty-link');
      const portrait=memberVisual(member);
      portrait.querySelector('img')?.setAttribute('alt','');
      link.append(portrait,el('h3','',local(member.name)+' →'),
        el('p','',teachingCourses(member).map(f=>f.title).join(' · ')));
      portraits.append(link);
    }
    faculty.append(portraits,homeLink('videos',t('navVideos')));

    const projects=homeSection('projects','LEARNING OUTCOMES',
      label('수업에서 만드는 결과물 예시','What you can make in class'),homeLink('results',t('navResults')));
    const examples=el('div','project-preview');
    for (const id of ['public-automation','manufacturing-analytics','food-design']) {
      const item=findProgram(id);
      if(!item) continue;
      const sector=findIndustry(item.industryId);
      const link=pageLink(id,undefined,'example-link');
      link.append(sectorIcon(sector.id),el('p','',local(sector.title)),el('h3','',local(item.output)),el('span','',label('실습 과정 보기','View lesson plan')+' →'));
      examples.append(link);
    }
    projects.append(examples);
    const studioBar=pageLink('studio',undefined,'studio-strip');
    studioBar.append(el('h2','',t('navStudio')),el('p','',label('제작과 기술 지원이 필요할 때, 프로젝트를 상담하세요.','Explore production, automation and development support.')),el('span','','→'));
    const closing=el('section','home-inquiry');
    closing.append(el('h2','',label('어떤 교육이 필요하신가요?','What would you like to learn?')),
      el('p','',label('교육 대상과 해결하고 싶은 업무를 알려주세요.','Tell us about your team and the task you have in mind.')),
      pageLink('contact',t('heroEnquiry')+' →','line-link peach'));
    $('#discover').replaceChildren(intro,tasks,fields,faculty,projects,studioBar,closing);
  }

  function educationLibrary(section) {
    const videos=activePage==='videos';
    const top=el('div','section-heading');
    const index=el('p','section-index');
    index.append(el('span','','02'),el('span','',t('navLectures')));
    top.append(index);
    const intro=el('div','section-intro');
    intro.append(el('h1','page-title',t(educationLinks[activePage])),el('p','',videos
      ? label('교육 분야를 선택하면 해당 강의의 영상과 커리큘럼을 확인할 수 있습니다.','Choose a field to explore its lecture recordings and course outlines.')
      : label('만들고 싶은 결과물을 선택해 관련 실습 과정을 살펴보세요.','Choose a project to see the workshops that teach you how to build it.')));
    section.append(top,intro);
    if(!videos) {
      const grid=el('div','outcome-grid');
      for (const item of orderedOutcomes()) {
        const link = catalogLink('industries',undefined,'package-card outcome-card',new URLSearchParams({view:'results',outcome:item.id}));
        const visual = ['design','analytics','app'].includes(item.id) ? fieldIcon(item.id==='app' ? 'development' : item.id) : sectorIcon(item.id);
        const body = el('div');
        body.append(el('h3','',local(item.title)),el('p','',local(item.summary)));
        link.append(visual,body,el('span','','→'));
        grid.append(link);
      }
      section.append(grid,el('h2','discover-title',t('learning').cases));
    }
    const tab=videos?'lecture':'cases';
    const available=(videos?content.videos:content.cases).some(item=>item.status==='approved');
    if(!available) section.append(el('p','library-status',t('learning')[tab+'Pending']));
    const links=el('div','field-preview');
    for(const field of t('fields')){
      const link=contextLink(field.id,field.id,tab,undefined,'field-tile');
      link.dataset.field=field.id;
      link.append(fieldIcon(field.id),el('h3','',field.title),el('span','','→'));
      links.append(link);
    }
    section.append(links);
    if(videos) section.append(homeLink('people',t('navPeople')));
  }

  const finderQuestion = () => label('AI로 어떤 일을 하고 싶으신가요?','What would you like to achieve with AI?');
  const shortTitle = () => label('AI 단기 실습과정','Short AI workshops');
  const levels = () => ({
    beginner:label('입문','Beginner'), practical:label('실무','Practical'), advanced:label('심화','Advanced')
  });
  function taskCards() {
    const grid=el('div','task-grid');
    for (const task of content.tasks) {
      const link=catalogLink('lectures',undefined,'task-card',new URLSearchParams({task:task.id}));
      link.dataset.task=task.id;
      const icon=el('img');
      icon.src=task.icon;
      icon.alt='';
      icon.width=66;
      icon.height=70;
      const copy=el('div');
      copy.append(el('h3','',local(task.title)),el('p','',local(task.summary)));
      link.append(icon,copy,el('span','','→'));
      grid.append(link);
    }
    return grid;
  }
  function workshopLink() {
    return catalogLink('industries',shortTitle()+label(' · 2·4·8시간 →',' · 2, 4 or 8 hours →'),'home-link',new URLSearchParams({view:'short'}));
  }
  // Index both languages together so that switching language keeps the same matches.
  const normalise = text => text.normalize('NFKC').toLowerCase().replace(/[\s·.\-_/]+/g,'');
  const searchable = new Map(programs.map(p=>{
    const industry=findIndustry(p.industryId);
    const titles=content.tasks.filter(t=>p.taskIds.includes(t.id)).map(t=>t.title);
    const outputs=content.outcomes.filter(o=>p.outcomeIds.includes(o.id)).map(o=>o.title);
    const words=[industry.title,industry.keywords,p.title,p.goal,p.audience,p.tools,p.keywords,p.output,
      ...titles,...outputs,...p.sessions.flatMap(s=>[s.title,s.task])].filter(Boolean);
    return [p.id,words.flatMap(w=>typeof w==='string'?[w]:Object.values(w)).map(normalise).join(' ')];
  }));
  function searchTerms(text) {
    const aliases={'챗지피티':'chatgpt','챗gpt':'chatgpt','캔바':'canva','캡컷':'capcut','엑셀':'excel',
      '유니티':'unity','언리얼':'unreal','언리얼엔진':'unrealengine','엔에잇엔':'n8n','구글시트':'googlesheets',
      'ga':'보험대리점','crm':'고객관리','이메일':'메일','메일링':'메일','영업관리':'고객관리'};
    return text.split(/\s+/).map(normalise).filter(Boolean).map(word=>Object.hasOwn(aliases,word)?aliases[word]:word);
  }
  function courseFinder(section) {
    const params=routeUrl().searchParams;
    const industriesPage=activePage==='industries';
    const task=industriesPage ? null : content.tasks.find(t=>t.id===params.get('task'));
    const view=industriesPage ? (['short','results'].includes(params.get('view')) ? params.get('view') : 'sectors') :
      (!task && params.get('view')==='fields' ? 'fields' : 'tasks');
    const short=view==='short', byOutput=view==='results';
    const listing=Boolean(task || short || byOutput);
    const base=short ? programs.filter(p=>p.tier) : task ? programs.filter(p=>p.taskIds.includes(task.id)) : programs;
    const box=el('div','course-finder');
    if (industriesPage) section.append($('#lectures .section-heading').cloneNode(true),box);
    else $('#course-finder').append(box);
    const title=task ? local(task.title) : short ? shortTitle() : byOutput ? label('결과물로 교육 찾기','Find training by output') : finderQuestion();
    const heading=el('h1','finder-question',title);
    if (!industriesPage) heading.id='courses-title';
    const nav=el('nav','learning-tabs catalog-views');
    nav.setAttribute('aria-label',t('navFinder'));
    for (const [key,page,name] of [
      ['tasks','lectures',label('업무별 교육','By task')],
      ['sectors','industries',label('산업별 교육','By industry')],
      ['fields','lectures',label('교육 분야별 탐색','By field')]
    ]) {
      const link=pageLink(page,name,'learning-tab');
      link.dataset.view=key;
      if (key==='fields') link.href+='&view=fields';
      if (key===view) link.setAttribute('aria-current','page');
      nav.append(link);
    }
    if (listing) {
      const back=pageLink(byOutput?'results':'lectures','← '+t(byOutput?'navResults':'navFinder'),'course-back');
      box.append(back,heading);
    } else box.append(heading,nav);

    const bar=el('div','finder-search');
    bar.setAttribute('role','search');
    const search=el('input','record-search');
    search.type='search';
    search.maxLength=80;
    search.value=(params.get('q')||'').slice(0,80);
    search.placeholder=label('업무, 산업, AI 도구 검색','Search tasks, industries or AI tools');
    search.setAttribute('aria-label',search.placeholder);
    const reset=el('button','field-filter',label('초기화','Reset'));
    reset.type='button';
    bar.append(search,reset);
    const filters=el('div','catalog-actions finder-filters');
    const choices=[];
    function addFilter(key,caption,options) {
      if (!options.length) return;
      const select=el('select','learning-field-select');
      select.dataset.filter=key;
      select.setAttribute('aria-label',caption);
      select.add(new Option(caption,''));
      for (const [id,name] of options) select.add(new Option(name,id));
      if (options.some(([id])=>id===params.get(key))) select.value=params.get(key);
      else params.delete(key);
      select.onchange=()=>change(key,select.value);
      filters.append(select);
      choices.push(select);
    }
    if (byOutput) addFilter('outcome',label('전체 결과물','All outputs'),orderedOutcomes().map(o=>[o.id,local(o.title)]));
    addFilter('level',label('전체 난이도','All levels'),Object.entries(levels()).filter(([id])=>base.some(p=>p.difficulty===id)));
    const duration=p=>p.tier ? String(p.hours) : 'custom';
    addFilter('duration',label('전체 교육시간','All durations'),['2','4','8','custom']
      .filter(h=>base.some(p=>duration(p)===h)).map(h=>[h,h==='custom'?label('맞춤형 (12시간 이상)','Custom (12+ h)'):h+label('시간',' h')]));
    addFilter('sector',label('전체 산업','All industries'),orderedIndustries()
      .filter(i=>base.some(p=>p.industryId===i.id)).map(i=>[i.id,local(i.title)]));
    const status=el('p','people-count');
    status.setAttribute('role','status');
    const grid=el('div');
    const footer=el('div','finder-footer');
    const more=el('button','line-link');
    more.type='button';
    more.onclick=()=>change('all','1');
    const enquiry=pageLink('contact',t('heroEnquiry')+' →','line-link peach');
    footer.append(more,enquiry);
    box.append(bar,filters,status,grid,footer);
    reset.onclick=()=>{
      for (const select of choices) {
        select.value='';
        params.delete(select.dataset.filter);
      }
      search.value='';
      change('q','');
      search.focus({preventScroll:true});
    };
    search.oninput=()=>change('q',search.value);
    function change(key,value) {
      if (key!=='all') params.delete('all');
      if (value) params.set(key,value);
      else params.delete(key);
      if (!listing && key==='q' && !value.trim()) {
        for (const select of choices) {
          select.value='';
          params.delete(select.dataset.filter);
        }
      }
      const url=routeUrl();
      url.search=params.toString();
      url.searchParams.set('page',activePage);
      history.replaceState(history.state,'',browserHref(url));
      draw();
    }
    function draw() {
      const terms=searchTerms(search.value);
      const results=listing || terms.length>0;
      filters.hidden=status.hidden=!results;
      more.hidden=true;
      footer.querySelector('.home-link')?.remove();
      grid.replaceChildren();
      grid.className='';
      enquiry.href=pageUrl('contact')+'&kind=education'+(task?'&task='+task.id:'');
      if (!results) {
        if (view==='sectors') {
          grid.className='course-list';
          orderedIndustries().forEach((i,n)=>grid.append(sectorCard(i,n,params)));
        } else if (view==='tasks') grid.append(taskCards());
        else {
          const list=el('div','course-list');
          list.id='course-list';
          renderCourses(list);
          grid.append(list);
        }
        footer.prepend(workshopLink());
        return;
      }
      if (params.has('sector')) enquiry.href+='&industry='+params.get('sector');
      const matches=base.filter(p=>
        (!params.has('sector') || p.industryId===params.get('sector')) &&
        (!params.has('level') || p.difficulty===params.get('level')) &&
        (!params.has('duration') || duration(p)===params.get('duration')) &&
        (!byOutput || !params.has('outcome') || p.outcomeIds.includes(params.get('outcome'))) &&
        terms.every(term=>searchable.get(p.id).includes(term)));
      // Lead with the short sales exercises when the visitor is exploring client work.
      const salesWorkshop=p=>Number(Boolean(p.tier) && p.taskIds.includes('sales'));
      if (task?.id==='sales' || short || terms.length) matches.sort((a,b)=>salesWorkshop(b)-salesWorkshop(a));
      const shown=params.has('all') ? matches : matches.slice(0,12);
      const origin=new URLSearchParams(params);
      origin.set('origin',activePage);
      grid.className='package-grid';
      for (const p of shown) grid.append(programCard(p,catalogLink(p.id,undefined,'package-card',origin)));
      status.textContent=matches.length ? label('교육과정 예시','Sample programmes')+'  '+shown.length+' / '+matches.length :
        label('조건에 맞는 과정이 없습니다. 검색어나 필터를 바꾸거나 맞춤 교육을 문의해 주세요.','No matches. Try other terms, reset the filters or request a tailored workshop.');
      more.hidden=shown.length===matches.length;
      more.textContent=label('더 보기','Show more')+'  +'+(matches.length-shown.length);
    }
    draw();
  }

  function programList(panel,items) {
    const short = items.filter(p=>p.tier);
    if (short.length) {
      const regular = items.filter(p=>!p.tier);
      const groups = [short,regular];
      if (!isKorean()) groups.reverse();
      for (const group of groups) {
        panel.append(el('h2','program-group',group===short ? shortTitle() : label('실무 교육 패키지','Team programmes')));
        programCards(panel,group);
      }
    } else programCards(panel,items);
  }
  function programCards(panel,items) {
    items.forEach((p,i) => {
      const card = el('article','record');
      card.append(el('span','sector-action',(p.tier || 'PACKAGE '+number(i+1))+'   ·   '+p.hours+label('시간',' h')),
        el('h3','',local(p.title)),fieldTags(p.fieldIds,true),
        el('p','program-copy',local(p.output)),
        catalogLink(p.id,label('커리큘럼 보기','View curriculum')+' →','line-link',routeUrl().searchParams),sectorEnquiry(findIndustry(p.industryId),p));
      panel.append(card);
    });
  }
  function sectorDetail(section) {
    const program = findProgram(activePage);
    const industry = findIndustry(program?.industryId || activePage);
    const params = routeUrl().searchParams;
    const items = program ? [program] : programs.filter(p => p.industryId === industry.id);
    if (!program && isKorean()) items.sort((a,b)=>Number(Boolean(b.tier))-Number(Boolean(a.tier)));
    const copy = t('learning');
    const source = t('fields').find(f => f.id === params.get('fromField') && program?.fieldIds.includes(f.id));
    const filter = params.get('packages') === industry.id ? industry.id : 'all';
    const origin = params.get('origin')==='lectures' ? 'lectures' : 'industries';
    const direct = program && (params.has('origin') || ['short','results'].includes(params.get('view')));
    const back = source
      ? pageLink(source.id,'← '+source.title,'course-back')
      : catalogLink(program && !direct ? industry.id : origin,'← '+(direct ? label('교육과정 목록','Course list') : program ? local(industry.title) : t('navIndustries')),'course-back',params);
    if (!program && studio.industryMode(params)!=='education') {
      back.textContent='← '+t('navStudio');
      back.dataset.pageLink='studio';
      back.href=pageUrl('studio');
    }
    if (source) back.href += '&packages='+filter;
    else if (program && !direct) back.href += '&tab=programs';
    const top = el('div','section-heading');
    top.append(back);
    if(program) top.append(el('span','small-caps',label('교육 구성 예시','SAMPLE PROGRAMME')));
    const hero = el('header','sector-heading');
    hero.append(sectorIcon(industry.id),el('h1','page-title',sectorTitle()));
    section.append(top,hero);
    if (!program && !studio.industryView(section,industry)) return;
    section.append(el('p','course-lead',program ? local(program.goal) : local(industry.intro)));
    const info = el('dl','learning-field-summary');
    const row = (k,v) => info.append(el('dt','',k),el('dd','',v));
    row(copy.audience,local(program?.audience || industry.audience));
    if (program) {
      row(copy.outcome,local(program.output));
      row(label('권장 시간 · 난이도','Duration · level'),program.hours+label('시간',' h')+' · '+levels()[program.difficulty]+(local(program.level)===levels()[program.difficulty]?'':' ('+local(program.level)+')'));
      row(label('활용 도구 예시','Suggested tools'),program.tools);
      row(label('교육 방식','Format'),label('현장 출강 또는 실시간 온라인','On site or live online'));
    }
    const teachers = content.members.filter(m => items.some(p => p.instructorIds.includes(m.id)));
    const pending = label('담당 강사 확인 중','Instructor to be confirmed');
    if (program) row(label('담당 강사','Instructor'),teachers.map(m => local(m.name)).join(', ') || pending);
    if (program?.tier && program.outcomeIds.includes('video')) row(label('실습 범위','Workshop scope'),label('직접 만드는 시안 기준이며 제작 대행과 채널 게시 비용은 포함하지 않습니다.','Hands-on drafts only. Production services and publishing are separate.'));
    if (!isKorean() && program && !program.tier) {
      row('Team options',program.fieldIds.length>1
        ? 'Team demonstration and a one-page executive brief with local review for translated versions.'
        : program.fieldIds.includes('design')
          ? 'Multilingual drafts with checks for terminology, text direction and cultural context.'
          : 'A prototype using sample data and a multilingual terminology checklist.');
    }
    section.append(info,fieldTags(items.flatMap(i=>i.fieldIds),true));
    if (!program && items.some(p=>p.tier)) {
      section.append(catalogLink('industries',label('2·4·8시간 단기 과정 비교','Compare 2, 4 and 8-hour workshops')+' →','line-link other-sector',
        new URLSearchParams({view:'short',sector:industry.id})));
    }
    const names = { ...copy, overview:label('교육 개요','Overview'), programs:label('교육 패키지','Programs'), instructors:label('담당 강사','Instructors') };
    const tabs = program ? ['curriculum','lecture','cases'] : ['overview','programs','lecture','cases','instructors'];
    const tab = tabs.includes(params.get('tab')) ? params.get('tab') : tabs[0];
    const workspace = el('div','learning-workspace');
    const nav = el('nav','learning-tabs sector-tabs');
    nav.setAttribute('aria-label',copy.contents);
    for (const key of tabs) {
      const link = catalogLink(activePage,names[key],'learning-tab',params);
      link.href += '&tab='+key;
      if (source) link.href += '&fromField='+source.id+'&packages='+filter;
      if (key === tab) link.setAttribute('aria-current','page');
      nav.append(link);
    }
    const panel = el('div','learning-panel');
    const samples = el('p','learning-note',label('제안용 구성입니다. 교육 시간과 실습 범위는 팀의 업무에 맞춰 협의합니다.','These sample plans can be adapted to your team’s work and schedule.'));
    workspace.append(samples,nav,panel);
    section.append(workspace);
    if (tab === 'overview') {
      for (const item of items) {
        const link = catalogLink(item.id,undefined,'sector-row',params);
        link.append(el('strong','',local(item.challenge)),el('span','',local(item.output)+' →'));
        panel.append(link);
      }
      const link = catalogLink(industry.id,names.programs+' →','line-link',params);
      link.href += '&tab=programs';
      panel.append(link);
    } else if (tab === 'programs') programList(panel,items);
    else if (tab === 'curriculum') {
      const minutes = program.hours*60/program.sessions.length;
      const duration = minutes%60 ? minutes+label('분',' min') : minutes/60+label('시간',' h');
      panel.append(el('h2','learning-panel-title',label('차시별 실습','Practical sessions')+' · '+program.sessions.length+' × '+duration));
      program.sessions.forEach((session,i) => {
        const step = el('div','sector-row');
        step.append(el('strong','',number(i+1)+'  '+local(session.title)),el('span','',local(session.task)));
        panel.append(step);
      });
    } else if (tab === 'instructors') {
      if (!teachers.length) panel.append(el('p','learning-pending',pending));
      for (const m of teachers) panel.append(pageLink(m.id,local(m.name)+' →','line-link'));
    } else {
      const courseIds = new Set(items.flatMap(i => i.courseIds));
      renderRecords(panel,{id:activePage,title:sectorTitle()},null,tab,content.courses.filter(c=>courseIds.has(c.id)));
    }
    panel.append(sectorEnquiry(industry,program));
    const support=pageLink('studio',label('제작·구축 상담은 AI Studio에서','Production and implementation with AI Studio')+' →','home-link');
    support.href+='&industry='+industry.id;
    section.append(support);
  }
  function enquiryKind() {
    const params=routeUrl().searchParams;
    if (Object.hasOwn(studio.kinds(),params.get('kind'))) return params.get('kind');
    return 'education';
  }
  function enquiryHeader(kind,industry) {
    const titles = {
      production:label('무엇을 만들어 드릴까요?','What can we create for you?'),
      automation:label('어떤 일을 반복하시나요?','Which tasks repeat?'),
      development:label('프로젝트를 소개해 주세요.','Tell us about your project.'),
      education:t('contactTitle')
    };
    const prompts = {
      production:label('제품, 목표 고객, 참고할 영상이나 이미지, 게시 채널을 알려주세요.','Describe the product, audience, reference material and channels.'),
      automation:label('지금 쓰는 도구와 반복 업무, 검토가 필요한 단계를 알려주세요. 개인정보나 기밀 자료는 제외해 주세요.','Describe your tools, repetitive tasks and review steps. Leave out confidential or personal data.'),
      development:label('사용자와 실행 환경, 구현하고 싶은 기능을 알려주세요.','Describe the users, target devices and features you have in mind.'),
      education:t('contactBody')
    };
    const nav=el('nav','learning-tabs sector-tabs');
    nav.setAttribute('aria-label',label('문의 유형','Enquiry type'));
    for(const [id,title] of Object.entries(studio.kinds())){
      const a=pageLink('contact',title,'learning-tab');
      a.href+='&kind='+id+(industry?'&industry='+industry.id:'');
      if (id===kind) {
        a.href=location.href;
        a.setAttribute('aria-current','page');
      }
      nav.append(a);
    }
    $('#enquiry-kinds').replaceChildren(nav);
    $('#contact-title').textContent=titles[kind];
    $('[data-i18n=contactBody]').textContent=prompts[kind];
    $('[data-i18n=formMessage]').textContent=kind==='education'?t('formMessage'):label('요청 내용 *','Project requirements *');
    $('#enquiry').placeholder=kind==='education'?t('messagePlaceholder'):prompts[kind];
    $('#download-enquiry').textContent=label('문안 저장 (.txt)','Save draft (.txt)');
  }
  function industryForm() {
    const params = routeUrl().searchParams;
    const industry = findIndustry(params.get('industry'));
    const kind=enquiryKind();
    enquiryHeader(kind,industry);
    const items = programs.filter(p=>p.industryId === industry?.id);
    const program = items.find(p=>p.id === params.get('program'));
    const options = $('#industry-options');
    const details = $('#industry-details');
    const values = Object.fromEntries([...details.querySelectorAll('.field input, .field select')].map(input=>[input.id,input.value]));
    const support = new Set([...details.querySelectorAll('.followup :checked')].map(box=>box.value));
    options.replaceChildren();
    details.replaceChildren();
    function selectField(id,title,list,selected) {
      const row = el('div','field');
      const name = el('label','',title);
      name.htmlFor = id;
      const select = el('select');
      select.id = id;
      select.add(new Option(t('topicAny'),''));
      for (const item of list) select.add(new Option(local(item.title),item.id));
      select.value = selected?.id || '';
      select.addEventListener('change',()=>{
        const url = routeUrl();
        if (kind==='education' && ['industry','program'].includes(id)) for (const key of ['program','field','instructor','topics']) url.searchParams.delete(key);
        if (id==='industry' || id==='service') url.searchParams.delete('work');
        if (['training','task'].includes(id) && !industry && $('#topic').value) url.searchParams.set('field',$('#topic').value);
        url.searchParams.set('kind',kind);
        url.searchParams.set(id,select.value);
        history.replaceState({},'',browserHref(url));
        showPage('contact',false,false);
        document.getElementById(id).focus({preventScroll:true});
      });
      row.append(name,select);
      options.append(row);
    }
    const training = kind==='education';
    details.classList.toggle('training-details',training);
    if (training) {
      const types=[
        {id:'individual',title:label('개인 맞춤 교육','Individual coaching')},
        {id:'team',title:label('팀·부서 단체교육','Team or department workshop')},
        {id:'company',title:label('전사 임직원 교육','Organisation-wide training')},
        {id:'association',title:label('협회·단체 회원교육','Training for association members')},
        {id:'partners',title:label('고객·파트너 초청교육','Client or partner workshop')}
      ];
      selectField('training',label('교육 형태','Training type'),types,types.find(item=>item.id===params.get('training')));
      selectField('task',label('관심 업무','Task of interest'),content.tasks,content.tasks.find(t=>t.id===params.get('task')));
    }
    selectField('industry',label('산업 분야','Industry'),orderedIndustries(),industry);
    $('#topic').parentElement.hidden = !training || Boolean(industry);
    if (!training) {
      const services = content.studio.services.filter(s=>s.kind===kind);
      const service = services.find(s=>s.id===params.get('service')) || (!params.has('service') && services.length===1?services[0]:null);
      selectField('service',label('희망 서비스','Service'),services,service);
      if (kind==='production') {
        const plans=content.studio.plans.map(p=>({id:p.id,title:studio.cycleLabel(p)+' · '+p.name}));
        const plan=studio.planById(params.get('plan'));
        selectField('plan',label('제작 상품','Production plan'),plans,plan);
        if (plan) details.append(el('p','quote-note',studio.units(plan)+' · '+local(plan.scope)+' · '+label('상담 후 견적 안내','Quoted after consultation')));
      }
      const work=studio.workById(params.get('work'));
      if (work && work.industry===industry?.id && work.service===service?.id) {
        const note=el('p','quote-note',label('참고 데모','Reference demo')+' · '+local(work.title));
        note.id='demo-reference';
        details.append(note);
      }
    } else if (industry) {
      selectField('program',label('교육 패키지 예시','Sample programme'),items,program);
      const group = el('fieldset','interest topics');
      group.append(el('legend','',t('formTopic')));
      const ids = params.has('topics') ? params.get('topics').split(',') : program?.fieldIds || [];
      for (const field of t('fields')) {
        const box = el('input');
        box.type = 'checkbox';
        box.value = field.id;
        box.checked = ids.includes(field.id);
        const name = el('label');
        name.append(box,field.title);
        group.append(name);
      }
      group.addEventListener('change',()=>{
        const url = routeUrl();
        url.searchParams.set('topics',[...group.querySelectorAll(':checked')].map(box=>box.value).join(','));
        history.replaceState({},'',browserHref(url));
      });
      details.append(group);
    }
    const fields={
      education:[['role','담당 업무','Your role'],['audience','교육 대상','Participants'],['size','예상 인원','Group size'],['hours','희망 교육시간','Preferred duration'],['format','교육 방식','Delivery format']],
      production:[['channels','게시 채널','Channels'],['materials','보유 사진·영상·자료','Available assets']],
      automation:[['systems','현재 사용 도구','Current tools'],['volume','업무 빈도·처리량','Frequency and volume']],
      development:[['platform','플랫폼·기기','Platform and devices'],['scope','필수 기능','Core features']]
    };
    for (const [id,ko,en] of [...fields[kind],
      ['schedule','희망 일정','Preferred dates'],['output','희망 결과물','Desired output'],['reply','회신 연락처','Contact details']
    ]) {
      const row = el('div','field');
      const name = el('label','',label(ko,en));
      name.htmlFor = id;
      const input = el(id==='size' ? 'select' : 'input');
      input.id = id;
      if (id==='size') {
        input.add(new Option(t('topicAny'),''));
        for (const count of ['1','2–5','6–10','11–30','31–50','51+']) {
          const name=label(count==='51+'?'51명 이상':count.replace('–','~')+'명',count+(count==='1'?' person':' people'));
          input.add(new Option(name,count));
        }
      } else input.maxLength = 240;
      if (id === 'hours' && program) input.placeholder=program.hours+label('시간 (예시)',' h (suggested)');
      if (id === 'format') input.placeholder = label('현장 출강 / 실시간 온라인','On site / live online');
      input.value = values[id] || '';
      row.append(name,input);
      details.append(row);
    }
    if (training) {
      const group=el('fieldset','interest followup');
      group.append(el('legend','',label('교육 후 필요한 지원 (선택 · 복수 응답)','Follow-up support (optional, select any)')));
      for (const [id,title] of [
        ['templates',label('실습자료 및 템플릿 제공','Practice files and templates')],
        ['content',label('홍보 콘텐츠 제작 지원','Promotional content production')],
        ['workflow',label('업무 자동화 구축 지원','Workflow implementation')],
        ['system',label('맞춤형 시스템 개발 상담','Custom system consultation')]
      ]) {
        const box=el('input');
        box.type='checkbox';
        box.value=id;
        box.checked=support.has(id);
        const name=el('label');
        name.append(box,title);
        group.append(name);
      }
      details.append(group);
    }
  }
  function enquiryLines(topic) {
    const kind=enquiryKind();
    const result = [];
    for (const select of document.querySelectorAll('#industry-options select')) {
      if (select.value) result.push(select.labels[0].textContent+': '+select.selectedOptions[0].text);
    }
    const service = $('#service')?.value;
    const industry = $('#industry')?.value;
    if (industry && service && content.studio.sectors[industry][service]) {
      result.push(label('참고 서비스','Service example')+': '+local(content.studio.sectors[industry][service]));
    }
    const chosen = findProgram($('#program')?.value);
    if (chosen) result.push(label('과정 예시 시간','Sample duration')+': '+chosen.hours+label('시간',' h'));
    const interests = [...document.querySelectorAll('.topics :checked')].map(box=>box.parentElement.textContent);
    if (kind==='education') result.push(t('formTopic')+': '+($('#industry')?.value?interests.join(', ')||t('topicAny'):topic));
    for (const note of document.querySelectorAll('#industry-details .quote-note')) result.push(note.textContent);
    for (const input of document.querySelectorAll('#industry-details .field input, #industry-details .field select')) {
      if (input.value.trim()) result.push(input.labels[0].textContent+': '+(input.selectedOptions?.[0]?.text || input.value.trim()));
    }
    const support=[...document.querySelectorAll('.followup :checked')].map(box=>box.parentElement.textContent);
    if (support.length) result.push(label('교육 후 지원','Follow-up support')+': '+support.join(', '));
    return result;
  }
  let selectedTeachingField = '';
  const dynamicPages = ['studio','portfolio','videos','results', ...fieldIds, ...instructorIds, ...industryPages];
  const pages = ['home','lectures','people','about','contact',...dynamicPages];
  function pauseVideos(except) {
    document.querySelectorAll('video').forEach(video => { if (video !== except) video.pause(); });
  }
  document.addEventListener('play', event => {
    if (event.target instanceof HTMLVideoElement) pauseVideos(event.target);
  }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseVideos(); });
  dynamicPages.forEach(id => {
    const section = el('section', 'section ' + (instructorIds.includes(id) ? 'instructor-page' : 'course-page'));
    section.id = id; section.hidden = true;
    $('#lectures').after(section);
  });
  let activePage = 'home';
  // HTML Preview reserves the query string for the source file and sets an external base.
  const embedded = location.hostname === 'htmlpreview.github.io';
  function routeUrl() {
    const url = new URL(location.href);
    if (embedded) {
      url.search = /^#(page|market|lang)=/.test(url.hash) ? url.hash.slice(1) : '';
      url.hash = '';
    }
    return url;
  }
  function browserHref(url) {
    if (!embedded) return url.href;
    const outer = new URL(location.href);
    outer.hash = url.search.slice(1);
    return outer.href;
  }
  function pageUrl(page) {
    const url = new URL('?page=' + page,location.href);
    url.searchParams.set('lang',lang);
    return browserHref(url);
  }
  function pageFromLocation() {
    const requested = resolvePage(routeUrl().searchParams.get('page'));
    const legacyHash = resolvePage(location.hash.slice(1));
    return pages.includes(requested) ? requested : pages.includes(legacyHash) ? legacyHash : 'home';
  }
  function updatePageTitle() {
    if (activePage==='studio' || activePage==='portfolio') {
      const current = routeUrl().searchParams;
      const detail = activePage==='studio'?studio.serviceById(current.get('service')):studio.workById(current.get('work'));
      document.title = (detail?local(detail.title):activePage==='studio'?t('navStudio'):t('navPortfolio'))+' — Acumelo';
      return;
    }
    if (activePage==='lectures' || activePage==='industries') {
      const task = content.tasks.find(t=>t.id===routeUrl().searchParams.get('task'));
      document.title = (task ? local(task.title) : t('navFinder'))+' — Acumelo';
      return;
    }
    if (industryPages.includes(activePage)) {
      document.title = sectorTitle() + ' — Acumelo';
      return;
    }
    const keys = {...educationLinks, lectures:'navLectures', about:'navAbout', contact:'navContact'};
    const course = t('fields').find(c => c.id === activePage);
    const member = content.members.find(m => m.id === activePage);
    const memberTitle = member && (member.name[lang] || t('memberPending'));
    document.title = activePage === 'home' ? t('title') : (course ? course.title : memberTitle || t(keys[activePage])) + ' — Acumelo';
  }
  function updatePageLinks() {
    const education=Object.hasOwn(educationLinks,activePage) || industryPages.includes(activePage) ||
      fieldIds.includes(activePage) || instructorIds.includes(activePage);
    const inStudio=activePage==='portfolio' || (findIndustry(activePage) && studio.industryMode(routeUrl().searchParams)!=='education');
    const parent=inStudio?'studio':education?'lectures':activePage;
    document.querySelectorAll('.sidebar [data-page-link]').forEach(link => {
      if(link.dataset.pageLink===parent) link.setAttribute('aria-current',parent===activePage?'page':'location');
      else link.removeAttribute('aria-current');
    });
  }
  function showPage(page, focus = false, resetScroll = true) {
    pauseVideos();
    activePage = pages.includes(page) ? page : 'home';
    toggleMenu(false);
    renderActivePage();
    if (activePage === 'contact') {
      industryForm();
      const requested = routeUrl().searchParams;
      const field = fieldAlias(requested.get('field'));
      const member = content.members.find(m => m.id === requested.get('instructor'));
      if (!field && !requested.has('industry')) $('#topic').value = '';
      if (fieldIds.includes(field) && (!member || member.teachingFieldIds.includes(field))) $('#topic').value = field;
      document.getElementById('enquiry-context')?.remove();
      if (enquiryKind()==='education' && member && member.teachingFieldIds.includes(field)) {
        const note = el('p', 'learning-note', member.name[lang] + ' · ' + t('fields').find(c => c.id === field).title);
        note.id = 'enquiry-context'; form.prepend(note);
      }
      if (!$('#enquiry-result').hidden) $('#enquiry-draft').value = buildDraft();
    }
    document.body.dataset.page = activePage;
    document.querySelectorAll('main > section').forEach(section => {
      section.hidden = section.id !== activePage && !(activePage === 'home' && section.id === 'discover');
    });
    $('.footer').hidden = false;
    updatePageLinks();
    document.querySelectorAll('main > section h2[aria-level]').forEach(heading => heading.removeAttribute('aria-level'));
    const section = document.getElementById(activePage);
    const heading = section.querySelector('h1, h2');
    if (heading) heading.setAttribute('aria-level', '1');
    updatePageTitle();
    if (resetScroll) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    if (focus && heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }
  document.querySelectorAll('a[href*="#"]').forEach(link => {
    const page = link.hash.slice(1);
    if (!pages.includes(page)) return;
    link.dataset.pageLink = page;
    link.dataset.staticPage = page;
    link.href = pageUrl(page);
  });
  document.addEventListener('click', event => {
      const link = event.target.closest('a[data-page-link]');
      if (!link) return;
      const page = link.dataset.pageLink;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.dataset.course) {
        $('#topic').value = link.dataset.course;
        if (!$('#enquiry-result').hidden) $('#enquiry-draft').value = buildDraft();
        $('#form-status').textContent = '';
      }
      const samePage = activePage === page && link.closest('.sector-tabs') && !link.closest('.catalog-views');
      const target = new URL(link.href, location.href);
      if (target.href !== location.href) {
        try { history.pushState({ page }, '', target.href); }
        catch { location.href = link.href; return; }
      }
      showPage(page, true, !samePage);
      if (samePage) {
        const selected = [...document.querySelectorAll('main > section:not([hidden]) .sector-tabs [aria-current=page]')].find(a=>a.href===target.href);
        if (!selected) return;
        selected.focus({preventScroll:true});
        selected.closest('nav').scrollIntoView({block:'nearest'});
      }
  });
  window.addEventListener('popstate', () => {
    const page = pageFromLocation();
    const next=routeUrl().searchParams.get('lang');
    if (['ko','en'].includes(next) && next!==lang) setLanguage(next,false,false);
    else refreshLinks();
    showPage(page, false, page !== activePage);
  });
  function pageLink(page, text, className = '') {
    const link = el('a', className, text);
    link.href = pageUrl(page);
    link.dataset.pageLink = page;
    return link;
  }
  function renderCourses(list) {
    const copy = t('learning');
    t('fields').forEach((c, i) => {
      const article = el('article', 'course');
      article.dataset.courseId = c.id;
      const link = contextLink(c.id, c.id, 'curriculum', undefined, 'course-link comparison-link');
      const number = el('span', 'course-number', String(i + 1).padStart(2, '0'));
      number.setAttribute('aria-hidden', 'true');
      const title = el('div', 'course-title');
      title.append(el('span', 'small-caps', c.tag), el('h2', '', c.title), el('span', 'course-view', t('courseView')));
      const arrow = el('span', 'course-arrow', '→'); arrow.setAttribute('aria-hidden', 'true');
      const audience = el('div', 'comparison-cell');
      const output = el('div', 'comparison-cell');
      audience.append(el('span', 'comparison-mobile-label', copy.audience), el('p', '', c.comparison.audience));
      output.append(el('span', 'comparison-mobile-label', copy.outcome), el('p', '', c.comparison.output));
      title.prepend(fieldIcon(c.id), number); title.append(arrow);
      link.append(title, audience, output);
      const count = relatedPrograms(c.id).length;
      article.append(link);
      if (count) {
        const shortcut = pageLink(c.id,packageCount(count)+' →','package-count');
        shortcut.href += '&packages=all';
        shortcut.setAttribute('aria-label',c.title+' · '+packageCount(count));
        article.append(shortcut);
      }
      list.append(article);
    });
    updatePageLinks();
  }
  function contextLink(page, field, tab, label, className = '') {
    const link = pageLink(page, label, className);
    link.href += '&field=' + encodeURIComponent(field) + '&tab=' + tab;
    return link;
  }
  function fieldIcon(field) {
    const icon = el('img', 'field-icon');
    icon.src = 'assets/studio/field-' + (field === 'automation' ? 'workflow' : field) + '.svg'; icon.alt = '';
    icon.width = 48; icon.height = 48; icon.setAttribute('aria-hidden', 'true');
    return icon;
  }
  const studio = window.createStudio({el,label,local,pageLink,routeUrl,isKorean,orderedIndustries,
    findIndustry,sectorIcon,fieldIcon,player,t,catalogLink,
    filterPortfolio(href) {
      history.pushState({},'',href);
      showPage('portfolio',false,false);
      $('.portfolio-tools select').focus({preventScroll:true});
    }});
  function renderActivePage() {
    // Unmounted contexts contain no hidden media, captions or stale playback.
    pauseVideos();
    dynamicPages.forEach(id => document.getElementById(id).replaceChildren());
    const member = content.members.find(m => m.id === activePage);
    const course = t('fields').find(c => c.id === activePage);
    $('#discover').replaceChildren();
    $('#course-finder').replaceChildren();
    if (activePage === 'home') homeDiscovery();
    else if (activePage === 'studio') studio.studioPage($('#studio'));
    else if (activePage === 'portfolio') studio.portfolio($('#portfolio'));
    else if (['lectures','industries'].includes(activePage)) courseFinder(document.getElementById(activePage));
    else if (activePage === 'videos' || activePage === 'results') educationLibrary(document.getElementById(activePage));
    else if (industryPages.includes(activePage)) sectorDetail(document.getElementById(activePage));
    else if (member) renderInstructorPage(member, content.members.indexOf(member));
    else if (course) renderCoursePage(course);
    document.querySelector('.education-nav')?.remove();
    if (Object.hasOwn(educationLinks,activePage) || activePage==='industries') {
      document.getElementById(activePage).querySelector('.section-heading').after(educationNav());
    }
  }
  const relatedPrograms = fieldId => orderedIndustries().flatMap(i=>programs.filter(p=>p.industryId===i.id && p.fieldIds.includes(fieldId)));
  const packageCount = n => label('산업별 교육 패키지 '+n+'개', n+' industry programmes');

  function fieldPrograms(field) {
    const matches = relatedPrograms(field.id);
    const sectors = orderedIndustries().filter(i => matches.some(p => p.industryId === i.id));
    const params = routeUrl().searchParams;
    const container = el('div','field-programs');
    const toggle = el('button','line-link');
    toggle.type = 'button';
    const panel = el('section','learning-workspace package-panel');
    panel.id = field.id+'-programs';
    toggle.setAttribute('aria-controls',panel.id);
    const toolbar = el('div','package-toolbar');
    const heading = el('h2','learning-title');
    heading.id = panel.id+'-title';
    panel.setAttribute('aria-labelledby',heading.id);
    heading.setAttribute('aria-live','polite');
    const filter = el('select','learning-field-select');
    filter.setAttribute('aria-label',label('산업 선택','Filter by industry'));
    filter.add(new Option(label('전체 산업','All industries'),'all'));
    for (const sector of sectors) filter.add(new Option(local(sector.title),sector.id));
    if (sectors.some(i => i.id === params.get('packages'))) filter.value = params.get('packages');
    const grid = el('div','package-grid');
    toolbar.append(heading,filter);
    panel.append(toolbar,el('p','learning-note',label(
      '교육 구성 예시입니다. 패키지를 선택해 차시별 실습과 결과물을 확인하세요.',
      'Select a sample programme to explore its sessions and deliverables.')),grid);
    container.append(toggle,panel);

    function draw() {
      const visible = matches.filter(p => filter.value === 'all' || p.industryId === filter.value);
      heading.textContent = packageCount(visible.length);
      grid.replaceChildren();
      for (const item of visible) {
        const link = pageLink(item.id,undefined,'package-card');
        link.href += '&fromField='+field.id+'&packages='+filter.value;
        grid.append(programCard(item,link));
      }
    }
    function display(open, save) {
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded',String(open));
      toggle.textContent = open ? label('산업별 교육 패키지 접기 ↑','Hide industry programmes ↑')
        : packageCount(matches.length) + label(' 보기 ↓',' · View ↓');
      if (open) draw();
      if (save) {
        const url = routeUrl();
        if (open) url.searchParams.set('packages',filter.value);
        else url.searchParams.delete('packages');
        history.replaceState(history.state,'',browserHref(url));
      }
    }
    toggle.addEventListener('click',()=>display(panel.hidden,true));
    filter.addEventListener('change',()=>display(true,true));
    display(params.has('packages'),false);
    return container;
  }
  function renderCoursePage(course) {
    const section = document.getElementById(course.id);
    const breadcrumb = el('div', 'section-heading');
    breadcrumb.append(catalogLink('lectures',t('courseBack'),'course-back',new URLSearchParams({view:'fields'})), el('span', 'small-caps', course.tag));
    const header = el('header', 'course-header learning-header');
    const heading = el('h1', 'page-title', course.title);
    heading.id = course.id + '-title'; section.setAttribute('aria-labelledby', heading.id);
    header.append(heading, el('p', 'course-lead', course.subtitle));
    const summary = el('dl', 'learning-field-summary');
    summary.append(el('dt', '', content.copy[lang].learning.audience), el('dd', '', course.comparison.audience), el('dt', '', content.copy[lang].learning.outcome), el('dd', '', course.comparison.output));
    header.append(summary);
    if (relatedPrograms(course.id).length) header.append(fieldPrograms(course));
    section.append(breadcrumb, header, learningWorkspace(null, course.id));
  }
  function curriculumModules(modules) {
    const list = el('div', 'learning-modules');
    modules.forEach((step, index) => {
      const item = el('details', 'learning-module');
      item.append(el('summary', '', String(index + 1).padStart(2, '0') + ' · ' + step[0]));
      const body = el('div'); body.append(el('p', '', step[1]), el('p', 'module-practice', t('coursePractice') + ' ' + step[2]));
      item.append(body); list.append(item);
    });
    return list;
  }
  function learningWorkspace(member, defaultField) {
    const copy = content.copy[lang].learning;
    const courses = member ? teachingCourses(member) : t('fields');
    const requested = routeUrl().searchParams;

    const initialField = member ? courses.find(c => c.id === fieldAlias(requested.get('field')))?.id || courses[0]?.id : defaultField;
    const tabs = ['curriculum', 'lecture', 'cases'];
    const state = {field: initialField, tab: tabs.includes(requested.get('tab')) ? requested.get('tab') : 'curriculum'};
    const workspace = el('section', 'learning-workspace');
    const prefix = member?.id || defaultField;
    workspace.dataset.instructorId = member?.id || '';
    const heading = el('h2', 'learning-title', member ? copy.instructorTitle : copy.fieldTitle);
    heading.id = prefix + '-learning-title'; workspace.setAttribute('aria-labelledby', heading.id);
    const help = el('p', 'learning-help', copy.help);
    const fieldLabel = el('label', 'learning-field-label', copy.field);
    const select = el('select', 'learning-field-select'); select.id = prefix + '-field'; fieldLabel.htmlFor = select.id;
    const fieldButtons = el('div', 'learning-fields'); fieldButtons.setAttribute('role', 'group'); fieldButtons.setAttribute('aria-label', copy.field);
    const fieldControls = courses.map(course => {
      const option = el('option', '', course.title); option.value = course.id; select.append(option);
      const button = el('button', 'learning-field-button', course.title); button.type = 'button'; button.dataset.fieldId = course.id;
      button.prepend(fieldIcon(course.id));
      button.addEventListener('click', () => changeField(course.id)); fieldButtons.append(button);
      return button;
    });
    select.addEventListener('change', () => changeField(select.value));
    const tablist = el('div', 'learning-tabs'); tablist.setAttribute('role', 'tablist'); tablist.setAttribute('aria-label', copy.contents);
    const tabButtons = tabs.map(id => {
      const button = el('button', 'learning-tab', copy[id]); button.type = 'button'; button.dataset.tab = id;
      button.id = prefix + '-tab-' + id; button.setAttribute('role', 'tab'); button.setAttribute('aria-controls', prefix + '-panel');
      button.addEventListener('click', () => {state.tab = id; writeRoute(); update();});
      button.addEventListener('keydown', event => {
        let next;
        const index = tabs.indexOf(id);
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next !== undefined) {event.preventDefault(); tabButtons[next].focus({preventScroll:true}); tabButtons[next].click();}
      });
      tablist.append(button); return button;
    });
    const panel = el('div', 'learning-panel'); panel.setAttribute('role', 'tabpanel'); panel.tabIndex = 0;
    const notice = el('p', 'sr-only'); notice.setAttribute('role', 'status'); notice.setAttribute('aria-live', 'polite');
    workspace.append(heading, help, fieldLabel, select, fieldButtons, tablist, notice, panel);
    function writeRoute(replace = false) {
      const url = routeUrl();
      if (!replace && url.searchParams.get('page') !== state.field) url.searchParams.delete('packages');
      if (!replace || state.tab !== 'cases') url.searchParams.delete('case');
      url.hash = ''; url.searchParams.set('page', member?.id || state.field);
      url.searchParams.set('field', state.field); url.searchParams.set('tab', state.tab);
      if (browserHref(url) !== location.href) history[replace ? 'replaceState' : 'pushState']({page:member?.id || state.field, ...state}, '', browserHref(url));
    }
    function changeField(field) {
      if (!courses.some(c => c.id === field) || state.field === field) return;
      const wasExpanded = !member && routeUrl().searchParams.has('packages');
      state.field = field; writeRoute();
      if (!member) {
        const y = window.scrollY;
        showPage(field, false, false);
        const target = media.matches ? document.querySelector('#' + field + ' .learning-field-select') : document.querySelector('#' + field + ' .learning-field-button[aria-pressed=true]');
        target?.focus({preventScroll:true});
        window.scrollTo({top:wasExpanded ? 0 : y,behavior:'instant'});
      } else update();
    }
    function update() {
      pauseVideos();
      select.value = state.field;
      fieldControls.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.fieldId === state.field)));
      tabButtons.forEach(button => {const chosen = button.dataset.tab === state.tab; button.setAttribute('aria-selected', String(chosen)); button.tabIndex = chosen ? 0 : -1;});
      workspace.dataset.fieldId = state.field; workspace.dataset.tab = state.tab;
      panel.id = prefix + '-panel'; panel.setAttribute('aria-labelledby', prefix + '-tab-' + state.tab);
      panel.replaceChildren();
      const course = courses.find(c => c.id === state.field);
      if (!course) {panel.append(el('p', 'learning-pending', t('teachingFieldsPending'))); return;}
      notice.textContent = course.title + ' · ' + copy[state.tab];
      panel.append(el('h3', 'learning-panel-title', course.title + ' · ' + copy[state.tab]));
      if (state.tab === 'curriculum') {
        renderRecords(panel,course,member,state.tab);
        if (!member) {
          panel.append(el('h3','learning-panel-title sample-title',copy.example),el('p','learning-note',t('curriculumNote')),curriculumModules(course.curriculum));
          const details = el('details', 'learning-course-details'); details.append(el('summary', '', copy.courseDetails));
          const goals = el('ul'); course.learning.forEach(goal => goals.append(el('li', '', goal)));
          details.append(el('p', '', course.body), el('h4', '', t('courseLearning')), goals, el('h4', '', t('courseAudience')), el('p', '', course.audience), el('h4', '', t('coursePrerequisites')), el('p', '', course.prerequisites), el('h4', '', t('outputLabel')), el('p', '', course.output), el('h4', '', t('courseFormat')), el('p', '', t('courseFormatBody')));
          if (course.id === 'development') details.append(el('h4', '', t('courseExtension')), el('p', '', t('courseExtensionBody')));
          panel.append(details);
          const links = el('nav', 'learning-instructors'); links.setAttribute('aria-label', copy.instructorCurricula);
          links.append(el('h4', '', copy.instructorCurricula));
          content.members.filter(m => m.teachingFieldIds.includes(course.id)).forEach(m => links.append(contextLink(m.id, course.id, 'curriculum', m.name[lang] + ' →', 'line-link')));
          panel.append(links);
        }
        const enquiry = pageLink('contact', t('courseEnquiry') + ' →', 'line-link');
        enquiry.href += '&kind=education&field=' + course.id + (member ? '&instructor=' + member.id : '');
        enquiry.dataset.course = course.id; panel.append(enquiry);
      } else renderRecords(panel,course,member,state.tab);
    }
    writeRoute(true); update();
    if (state.tab === 'cases' && requested.has('case')) {
      requestAnimationFrame(() => panel.scrollIntoView({block:'start'}));
    }
    return workspace;
  }
  function renderSequences() {
    const steps = $('#vibe-steps');
    steps.replaceChildren();
    t('vibeSteps').forEach((step, i) => {
      const item = el('div', 'vibe-step'), text = el('div');
      text.append(el('h4', '', step[0]), el('p', '', step[1]));
      item.append(el('span', '', String(i+1).padStart(2,'0')), text); steps.append(item);
    });
    renderAbout();
  }
  function renderAbout() {
    const principles=['LEARN','MAKE','APPLY'];
    $('#principle-list').replaceChildren(...t('principles').map(([title,body],i)=>{
      const item=el('li');
      item.append(el('span','',principles[i]),el('h3','',title),el('p','',body));
      return item;
    }));

    const icons=[...fieldIds.map(fieldIcon),sectorIcon('xr'),sectorIcon('agent')];
    $('#technology-list').replaceChildren(...t('technologies').map(([title,body],i)=>{
      const item=el('li');
      const copy=el('div');
      copy.append(el('h3','',title),el('p','',body));
      item.append(icons[i],copy);
      return item;
    }));

    const industryIds=['real-estate','manufacturing','public','education','hospitality','retail'];
    $('#application-list').replaceChildren(...t('applications').map(([title,body],i)=>{
      const item=el('li');
      item.append(sectorIcon(industryIds[i]),el('strong','',title),el('p','',body));
      return item;
    }));

    $('#process-list').replaceChildren(...t('process').map(([title,body],i)=>{
      const item=el('li','process-item');
      const n=el('span','',number(i+1));
      n.setAttribute('aria-hidden','true');
      item.append(n,el('h3','',title),el('p','',body));
      return item;
    }));
  }
  const avatar = '<svg viewBox="0 0 240 270" fill="none" aria-hidden="true"><circle cx="120" cy="103" r="43" fill="currentColor" opacity=".36"/><path d="M36 255v-29a84 84 0 0 1 168 0v29" fill="currentColor" opacity=".36"/><circle cx="120" cy="103" r="43" stroke="currentColor" stroke-width="1"/><path d="M36 255v-29a84 84 0 0 1 168 0v29" stroke="currentColor" stroke-width="1"/><path d="M120 28v226M22 155h196" stroke="currentColor" stroke-width=".5" stroke-dasharray="3 5"/></svg>';
  function memberVisual(member) {
    const visual = el('div', 'member-visual');
    if (member.visualTone) visual.dataset.tone = member.visualTone;
    if (member.image) {
      const image = el('img', member.imagePresentation === 'cutout' ? 'avatar-cutout' : '');
      if (member.imageMirrored === true) image.classList.add('avatar-mirrored');
      image.src = member.image; image.alt = member.name[lang] || t('memberPending'); image.loading = 'lazy'; visual.append(image);
    } else {
      visual.innerHTML = avatar; visual.setAttribute('role', 'img'); visual.setAttribute('aria-label', t('memberAvatar'));
    }
    return visual;
  }
  function fieldTags(fieldIds, linked = false) {
    const tags = el('div', 'field-tags');
    t('fields').filter(course => fieldIds.includes(course.id)).forEach(course => {
      tags.append(linked ? pageLink(course.id, course.title, 'field-tag') : el('span', 'field-tag', course.title));
    });
    return tags;
  }
  function renderPeopleList() {
    const list = $('#people-list'); list.replaceChildren();
    const visible = content.members.filter(member => !selectedTeachingField || member.teachingFieldIds.includes(selectedTeachingField));
    visible.forEach(member => {
      const i = content.members.indexOf(member);
      const article = el('article', 'member'); article.dataset.memberId = member.id;
      // Keep each avatar's presentation attached to its identity while filtering.
      article.dataset.avatarIndex = i + 1;
      const link = selectedTeachingField ? contextLink(member.id, selectedTeachingField, 'curriculum', undefined, 'member-link') : pageLink(member.id, undefined, 'member-link');
      const visual = memberVisual(member);
      visual.append(el('span', 'member-index', String(i + 1).padStart(2, '0')));
      const details = el('div', 'member-details');
      details.append(el('h2', 'member-name', member.name[lang] || t('memberPending')));
      if (member.teachingFieldIds.length) {
        details.append(el('p', 'small-caps member-fields-label', t('profileSpecialty')), fieldTags(member.teachingFieldIds));
      } else details.append(el('p', 'member-fields-pending', t('teachingFieldsPending')));
      details.append(el('span', 'member-caption', t('profileView') + ' →'));
      link.append(visual, details); article.append(link); list.append(article);
    });
    const selectedLabel = selectedTeachingField ? t('fields').find(c => c.id === selectedTeachingField).title : t('filterAll');
    $('#people-count').textContent = selectedLabel + ' · ' + t(visible.length === 1 ? 'filterCountOne' : 'filterCount').replace('{count}', visible.length);
    $('#people-empty').textContent = t('filterEmpty');
    $('#people-empty').hidden = visible.length !== 0;
    $('#people-filters').querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.fieldId === selectedTeachingField)));
    updatePageLinks();
  }
  function renderPeople() {
    const filters = $('#people-filters'); filters.replaceChildren();
    filters.setAttribute('aria-label', t('filterLabel'));
    [{ id: '', title: t('filterAll') }, ...t('fields')].forEach(course => {
      const button = el('button', 'field-filter', course.title);
      button.type = 'button'; button.dataset.fieldId = course.id;
      button.setAttribute('aria-controls', 'people-list');
      button.addEventListener('click', () => { selectedTeachingField = course.id; renderPeopleList(); });
      filters.append(button);
    });
    renderPeopleList();
  }
  function renderInstructorPage(member, i) {

    const section = document.getElementById(member.id); section.replaceChildren();
    const breadcrumb = el('div', 'section-heading');
    breadcrumb.append(pageLink('people', t('profileBack'), 'course-back'), el('span', 'small-caps', t('profileLabel') + ' / ' + String(i + 1).padStart(2, '0')));
    const hero = el('header', 'profile-hero');
    const text = el('div', 'profile-intro');
    const heading = el('h1', 'page-title', member.name[lang] || t('memberPending'));
    heading.id = member.id + '-title'; section.setAttribute('aria-labelledby', heading.id);
    text.append(el('p', 'small-caps', t('profileLabel')), heading);
    if (member.role[lang]) text.append(el('p', 'profile-field', member.role[lang]));
    const copy = t('learning');
    text.append(el('p','profile-field',copy.specialty + ' · ' + (local(member.specialty) || copy.pending)));
    const assignments = el('div','profile-assignments');
    assignments.append(el('h3','',copy.field),fieldTags(member.teachingFieldIds),el('h3','',copy.list));
    const assigned = content.courses.filter(c => c.instructorIds.includes(member.id));
    if (!assigned.length) assignments.append(el('p','',t('profileCoursesPending')));
    for (const course of assigned) assignments.append(contextLink(member.id,course.fieldId,'curriculum',local(course.title),'line-link'));
    hero.append(memberVisual(member), text);
    section.append(breadcrumb, hero, assignments, learningWorkspace(member));
    // Preserve original profile data without two empty, full-height sections.
    const biography = el('details', 'learning-biography');
    biography.append(el('summary', '', t('profileAbout') + ' / ' + t('profileCareer')));
    biography.append(el('h3', '', t('profileAbout')), el('p', '', member.bio[lang] || t('profileAboutPending')),
      el('h3', '', t('profileCareer')), el('p', '', member.career[lang] || t('profileCareerPending')));
    section.append(biography);
  }
  function buildDraft() {
    const org = $('#organization').value.trim() || t('notProvided');
    const selected = t('fields').find(c => c.id === $('#topic').value);
    const topic = selected ? selected.title + ' / ' + selected.subtitle : t('topicAny');
    const member = content.members.find(m => m.id === routeUrl().searchParams.get('instructor') && m.teachingFieldIds.includes(selected?.id));
    const training = enquiryKind()==='education';
    const subject=training?t('subject'):'[Acumelo] '+studio.kinds()[enquiryKind()];
    return [subject, '', t('formOrganization') + ': ' + org, ...enquiryLines(topic),
      ...(training && member ? [t('profileLabel') + ': ' + member.name[lang]] : []), '', training?t('draftBodyLabel'):label('요청 내용','Requirements'), $('#enquiry').value.trim()].join('\n');
  }
  $('#discover-jump').addEventListener('click', event => {
    event.preventDefault();
    const target = $('#discover');
    target.tabIndex = -1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  });
  function refreshLinks() {
    document.querySelectorAll('[data-static-page]').forEach(link => link.href=pageUrl(link.dataset.staticPage));
    $('#discover-jump').textContent = label('교육 방식 보기 ↓','How we teach ↓');
    $('#discover').setAttribute('aria-label',t('navLectures'));
    renderPeople();
  }
  function setLanguage(next, save = true, redraw = true) {
    pauseVideos();
    if (save) {
      const url = routeUrl();
      // Keep the active service and any draft while changing languages.
      if (activePage==='contact') url.searchParams.set('kind',enquiryKind());
      if (findIndustry(activePage) && !url.searchParams.has('tab')) url.searchParams.set('mode',studio.industryMode(url.searchParams));
      url.searchParams.set('page',activePage);
      url.searchParams.set('lang',next);
      history.replaceState(history.state,'',browserHref(url));
    }
    lang = next;
    document.documentElement.lang = lang;
    updatePageTitle();
    $('meta[name="description"]').content = t('heroDescription');
    document.querySelectorAll('[data-i18n]').forEach(node => {
      const value = t(node.dataset.i18n);
      if (typeof value === 'string') node.textContent = value;
    });
    document.querySelectorAll('[data-placeholder]').forEach(node => node.placeholder = t(node.dataset.placeholder));
    document.querySelectorAll('[data-label]').forEach(node => node.setAttribute('aria-label', t(node.dataset.label)));
    document.querySelectorAll('[data-lang]').forEach(node => node.setAttribute('aria-pressed', String(node.dataset.lang === lang)));
    $('.main-nav').setAttribute('aria-label', t('navigation'));
    languageSwitch.setAttribute('aria-label', t('language'));
    menuButton.querySelector('[data-i18n]').textContent = t(menuOpen ? 'menuClose' : 'menu');

    refreshLinks(); renderSequences();
    if (redraw) renderActivePage();
    const selected = $('#topic').value;
    $('#topic').replaceChildren();
    const first = el('option', '', t('topicAny')); first.value = ''; $('#topic').append(first);
    t('fields').forEach(c => { const option = el('option', '', c.title); option.value = c.id; $('#topic').append(option); });
    $('#topic').value = selected;
    if (!$('#enquiry-result').hidden) $('#enquiry-draft').value = buildDraft();
    $('#form-status').textContent = '';
    $('#enquiry').setCustomValidity('');
    if (redraw && activePage === 'contact') {
      const selectedTopic = $('#topic').value;
      showPage('contact',false,false);
      $('#topic').value = selectedTopic;
      if (!$('#enquiry-result').hidden) $('#enquiry-draft').value = buildDraft();
    }
    if (save) { try { localStorage.setItem('acumelo.language', lang); } catch {} }
  }
  languageSwitch.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
    const mobileMenu=menuOpen;
    if (button.dataset.lang!==lang) setLanguage(button.dataset.lang);
    if (mobileMenu) toggleMenu(false,true);
    else button.focus({preventScroll:true});
  }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!$('#enquiry').value.trim()) {
      $('#enquiry').setCustomValidity(t('required')); $('#enquiry').reportValidity(); return;
    }
    $('#enquiry-draft').value = buildDraft();
    $('#enquiry-result').hidden = false;
    $('#form-status').textContent = t('prepared');
    $('#enquiry-draft').focus();
  });
  form.addEventListener('input', () => {
    $('#enquiry').setCustomValidity('');
    if (!$('#enquiry-result').hidden) $('#enquiry-draft').value = buildDraft();
    $('#form-status').textContent = '';
  });
  $('#topic').addEventListener('change', () => {
    const url = routeUrl();
    if (url.searchParams.get('field') !== $('#topic').value) {
      document.getElementById('enquiry-context')?.remove();
      url.searchParams.delete('instructor');
      url.searchParams.set('field',$('#topic').value);
      history.replaceState(history.state,'',browserHref(url));
    }
    if (!$('#enquiry-result').hidden) $('#enquiry-draft').value = buildDraft(); });
  $('#download-enquiry').addEventListener('click',()=>{
    const file=new Blob(['\ufeff',buildDraft()],{type:'text/plain;charset=utf-8'});
    const url=URL.createObjectURL(file);
    const download=el('a');
    download.download='Acumelo-'+enquiryKind()+'.txt';
    download.href=url;
    download.click();
    setTimeout(()=>URL.revokeObjectURL(url),10000);
  });
  $('#copy-enquiry').addEventListener('click', async () => {
    try {
      if (!navigator.clipboard || !window.isSecureContext) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText($('#enquiry-draft').value);
      $('#form-status').textContent = t('copied');
    } catch {
      $('#enquiry-draft').focus(); $('#enquiry-draft').select();
      $('#form-status').textContent = t('copyFallback');
    }
  });
  Object.entries(content.assets).forEach(([name,asset]) => {
    if (name === 'intro') return;
    if (!asset.src && !asset.video) return;
    if (name === 'logo') {
      document.querySelectorAll('.wordmark').forEach(mark => {
        const logo = el('img', 'brand-image');
        logo.src = asset.src; logo.alt = 'Acumelo';
        logo.width = 654; logo.height = 331;
        mark.replaceChildren(logo);
      });
      return;
    }
    const slot = document.querySelector('[data-image-slot="'+name+'"]');
    if (!slot) return;
    slot.classList.add('has-media');
    if (asset.video) {
      // Future showreels are user-controlled and never autoplay or play audio by default.
      slot.removeAttribute('aria-hidden');
      const video = el('video', 'slot-photo');
      video.src = asset.video; video.controls = true; video.muted = true;
      video.playsInline = true; video.preload = 'none';
      video.poster = asset.poster || asset.src || '';
      video.dataset.label = name + 'MediaLabel';
      video.setAttribute('aria-label', t(name + 'MediaLabel'));
      video.style.objectPosition = asset.position || '50% 50%';
      slot.replaceChildren(video);
    } else {
      const image = el('img','slot-photo'); image.alt = ''; image.src = asset.src;
      image.style.objectPosition = asset.position || '50% 50%';
      if (name !== 'hero') image.loading = 'lazy';
      slot.replaceChildren(image);
    }
  });
  // Accept old shared links, but keep only the language and the content selection.
  const initial=routeUrl();
  if (initial.searchParams.has('market')) {
    if(!initial.searchParams.has('lang')) initial.searchParams.set('lang',initial.searchParams.get('market')==='kr'?'ko':'en');
    initial.searchParams.delete('market');
    history.replaceState(history.state,'',browserHref(initial));
  }
  const languageParam = initial.searchParams.get('lang');
  if (['en','ko'].includes(languageParam)) lang = languageParam;
  setLanguage(lang, false, false);
  showPage(pageFromLocation());
})();
