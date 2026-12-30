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
    const link = pageLink('contact',label('맞춤 교육 문의','Enquire about training')+' ↗','line-link');
    link.href += '&industry='+industry.id+(program ? '&program='+program.id : '');
    return link;
  }
  function industryList(section) {
    const top = el('div','section-heading');
    const index = el('p','section-index');
    index.append(el('span','','02'),el('span','',t('navIndustries')));
    top.append(index,el('p','small-caps','INDUSTRY TRAINING'));
    const intro = el('div','section-intro');
    intro.append(el('h1','page-title',label('우리 산업에 맞는 AI,\n우리 업무에 필요한 교육.','AI for your industry.\nBuilt around your work.')),
      el('p','',label('업종을 선택하면 다섯 가지 교육 패키지를 비교할 수 있습니다. 팀이 해결할 과제와 실습을 통해 만들 결과물을 살펴보세요.','Choose an industry to compare five sample programmes. Explore the tasks your team can practise and what you can build together.')));
    const grid = el('div','course-list');
    industries.forEach((industry,i) => {
      const ready = industryPages.includes(industry.id);
      const link = ready ? pageLink(industry.id) : sectorEnquiry(industry);
      link.className = 'comparison-link sector-card';
      const body = el('div');
      body.append(el('span','sector-action',number(i+1)+'  /  '+(ready ? label('패키지 살펴보기','Explore programmes') : label('맞춤 교육 문의','Tailored enquiry'))),
        el('h2','',local(industry.title)),el('p','',local(industry.summary)));
      link.replaceChildren(sectorIcon(industry.id),body,el('span','',ready ? '→':'↗'));
      grid.append(link);
    });
    section.append(top,intro,grid,pageLink('contact',label('다른 산업의 교육 문의하기','Enquire about another industry')+' ↗','line-link other-sector'));
  }
  function programList(panel,items) {
    items.forEach((p,i) => {
      const card = el('article','record');
      card.append(el('span','sector-action','PACKAGE '+number(i+1)+'   ·   '+p.hours+label('시간',' h')),
        el('h3','',local(p.title)),fieldTags(p.fieldIds,true),
        el('p','program-copy',local(p.output)),
        pageLink(p.id,label('커리큘럼 보기','View curriculum')+' →','line-link'),sectorEnquiry(findIndustry(p.industryId),p));
      panel.append(card);
    });
  }
  function sectorDetail(section) {
    const program = findProgram(activePage);
    const industry = findIndustry(program?.industryId || activePage);
    const items = program ? [program] : programs.filter(p => p.industryId === industry.id);
    const copy = t('learning');
    const params = routeUrl().searchParams;
    const source = t('fields').find(f => f.id === params.get('fromField') && program?.fieldIds.includes(f.id));
    const filter = params.get('packages') === industry.id ? industry.id : 'all';
    const back = source
      ? pageLink(source.id,'← '+source.title,'course-back')
      : pageLink(program ? industry.id : 'industries','← '+(program ? local(industry.title) : t('navIndustries')),'course-back');
    if (source) back.href += '&packages='+filter;
    else if (program) back.href += '&tab=programs';
    const top = el('div','section-heading');
    top.append(back,el('span','small-caps',label('교육 구성 예시','SAMPLE PROGRAMME')));
    const hero = el('header','sector-heading');
    hero.append(sectorIcon(industry.id),el('h1','page-title',sectorTitle()));
    section.append(top,hero,el('p','course-lead',program ? local(program.goal) : local(industry.intro)));
    const info = el('dl','learning-field-summary');
    const row = (k,v) => info.append(el('dt','',k),el('dd','',v));
    row(copy.audience,local((program || industry).audience));
    if (program) {
      row(copy.outcome,local(program.output));
      row(label('권장 시간 · 난이도','Duration · level'),program.hours+label('시간',' h')+' · '+local(program.level));
      row(label('활용 도구 예시','Suggested tools'),program.tools);
      row(label('교육 방식','Format'),label('현장 출강 또는 실시간 온라인','On site or live online'));
    }
    const teachers = content.members.filter(m => items.some(p => p.instructorIds.includes(m.id)));
    const pending = label('담당 강사 확인 중','Instructor to be confirmed');
    if (program) row(label('담당 강사','Instructor'),teachers.map(m => local(m.name)).join(', ') || pending);
    section.append(info,fieldTags(items.flatMap(i=>i.fieldIds),true));
    const names = { ...copy, overview:label('교육 개요','Overview'), programs:label('교육 패키지','Programs'), instructors:label('담당 강사','Instructors') };
    const tabs = program ? ['curriculum','lecture','cases'] : ['overview','programs','lecture','cases','instructors'];
    const tab = tabs.includes(params.get('tab')) ? params.get('tab') : tabs[0];
    const workspace = el('div','learning-workspace');
    const nav = el('nav','learning-tabs sector-tabs');
    nav.setAttribute('aria-label',copy.contents);
    for (const key of tabs) {
      const link = pageLink(activePage,names[key],'learning-tab');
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
        const link = pageLink(item.id,undefined,'sector-row');
        link.append(el('strong','',local(item.challenge)),el('span','',local(item.output)+' →'));
        panel.append(link);
      }
      const link = pageLink(industry.id,names.programs+' →','line-link');
      link.href += '&tab=programs';
      panel.append(link);
    } else if (tab === 'programs') programList(panel,items);
    else if (tab === 'curriculum') {
      panel.append(el('h2','learning-panel-title',label('차시별 실습','Practical sessions')+' · '+program.sessions.length+' × '+program.hours/program.sessions.length+label('시간',' h')));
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
  }
  function industryForm() {
    const params = routeUrl().searchParams;
    const industry = findIndustry(params.get('industry'));
    const items = programs.filter(p=>p.industryId === industry?.id);
    const program = items.find(p=>p.id === params.get('program'));
    const options = $('#industry-options');
    const details = $('#industry-details');
    const values = Object.fromEntries([...details.querySelectorAll('input')].map(input=>[input.id,input.value]));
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
        for (const key of ['program','field','instructor','topics']) url.searchParams.delete(key);
        url.searchParams.set(id,select.value);
        history.replaceState({},'',browserHref(url));
        showPage('contact',false,false);
        document.getElementById(id).focus({preventScroll:true});
      });
      row.append(name,select);
      options.append(row);
    }
    selectField('industry',label('산업 분야','Industry'),industries,industry);
    if (items.length) selectField('program',label('교육 패키지 예시','Sample programme'),items,program);
    $('#topic').parentElement.hidden = Boolean(industry);
    if (!industry) return;
    const group = el('fieldset','interest');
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
    for (const [id,ko,en] of [
      ['audience','교육 대상','Participants'],['size','예상 인원','Group size'],['hours','희망 교육시간','Preferred duration'],
      ['format','교육 방식','Delivery format'],['schedule','희망 일정','Preferred dates'],['output','희망 결과물','Desired output'],['reply','회신 연락처','Contact details']
    ]) {
      const row = el('div','field');
      const name = el('label','',label(ko,en));
      name.htmlFor = id;
      const input = el('input');
      input.id = id;
      input.maxLength = 240;
      if (id === 'size') {input.type='number';input.min='1';}
      if (id === 'format') input.placeholder = label('현장 출강 / 실시간 온라인','On site / live online');
      input.value = values[id] || '';
      row.append(name,input);
      details.append(row);
    }
  }
  function enquiryLines(topic) {
    if (!$('#industry')?.value) return [t('formTopic') + ': ' + topic];
    const result = [];
    for (const select of document.querySelectorAll('#industry-options select')) {
      if (select.value) result.push(select.labels[0].textContent+': '+select.selectedOptions[0].text);
    }
    const interests = [...document.querySelectorAll('.interest :checked')].map(box=>box.parentElement.textContent);
    result.push(t('formTopic')+': '+(interests.join(', ') || t('topicAny')));
    for (const input of document.querySelectorAll('#industry-details .field input')) {
      if (input.value.trim()) result.push(input.labels[0].textContent+': '+input.value.trim());
    }
    return result;
  }
  let selectedTeachingField = '';
  const pages = ['home', 'lectures', 'people', 'about', 'contact', ...fieldIds, ...instructorIds, ...industryPages];
  function pauseVideos(except) {
    document.querySelectorAll('video').forEach(video => { if (video !== except) video.pause(); });
  }
  document.addEventListener('play', event => {
    if (event.target instanceof HTMLVideoElement) pauseVideos(event.target);
  }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) pauseVideos(); });
  [...fieldIds, ...instructorIds, ...industryPages].forEach(id => {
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
      url.search = url.hash.startsWith('#page=') ? url.hash.slice(1) : '';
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
    return browserHref(new URL('?page=' + page,location.href));
  }
  function pageFromLocation() {
    const requested = resolvePage(routeUrl().searchParams.get('page'));
    const legacyHash = resolvePage(location.hash.slice(1));
    return pages.includes(requested) ? requested : pages.includes(legacyHash) ? legacyHash : 'home';
  }
  function updatePageTitle() {
    if (industryPages.includes(activePage)) {
      document.title = sectorTitle() + ' — Acumelo';
      return;
    }
    const keys = { lectures: 'navLectures', people: 'navPeople', about: 'navAbout', contact: 'navContact' };
    const course = t('fields').find(c => c.id === activePage);
    const member = content.members.find(m => m.id === activePage);
    const memberTitle = member && (member.name[lang] || t('memberPending'));
    document.title = activePage === 'home' ? t('title') : (course ? course.title : memberTitle || t(keys[activePage])) + ' — Acumelo';
  }
  function updatePageLinks() {
    document.querySelectorAll('[data-page-link]').forEach(link => {
      if (link.closest('.sector-tabs')) return;
      if (link.dataset.pageLink === 'industries' && industryPages.includes(activePage)) link.setAttribute('aria-current','location');
      else if (link.dataset.pageLink === activePage) link.setAttribute('aria-current', 'page');
      else if (link.closest('.main-nav') && link.dataset.pageLink === 'lectures' && (fieldIds.includes(activePage))) link.setAttribute('aria-current', 'location');
      else if (link.closest('.main-nav') && link.dataset.pageLink === 'people' && instructorIds.includes(activePage)) link.setAttribute('aria-current', 'location');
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
      if (member && member.teachingFieldIds.includes(field)) {
        const note = el('p', 'learning-note', member.name[lang] + ' · ' + t('fields').find(c => c.id === field).title);
        note.id = 'enquiry-context'; form.prepend(note);
      }
      if (!$('#enquiry-result').hidden) $('#enquiry-draft').value = buildDraft();
    }
    document.body.dataset.page = activePage;
    document.querySelectorAll('main > section').forEach(section => {
      section.hidden = section.id !== activePage && !(activePage === 'about' && section.classList.contains('expertise'));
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
      const samePage = activePage === page && !link.closest('.learning-panel,.profile-assignments');
      const target = new URL(link.href, location.href);
      if (target.href !== location.href) {
        try { history.pushState({ page }, '', target.href); }
        catch { location.href = link.href; return; }
      }
      showPage(page, true, !samePage);
      if (link.closest('.sector-tabs')) {
        const selected = $('.sector-tabs [aria-current=page]');
        selected.focus({preventScroll:true});
        selected.closest('nav').scrollIntoView({block:'nearest'});
      }
  });
  window.addEventListener('popstate', () => {
    const page = pageFromLocation();
    showPage(page, false, page !== activePage);
  });
  function pageLink(page, text, className = '') {
    const link = el('a', className, text);
    link.href = pageUrl(page);
    link.dataset.pageLink = page;
    return link;
  }
  function renderCourses() {
    const list = $('#course-list');
    list.replaceChildren();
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
  function renderActivePage() {
    // Unmounted contexts contain no hidden media, captions or stale playback.
    pauseVideos();
    [...fieldIds, ...instructorIds, ...industryPages].forEach(id => document.getElementById(id).replaceChildren());
    const member = content.members.find(m => m.id === activePage);
    const course = t('fields').find(c => c.id === activePage);
    if (activePage === 'industries') industryList($('#industries'));
    else if (industryPages.includes(activePage)) sectorDetail(document.getElementById(activePage));
    else if (member) renderInstructorPage(member, content.members.indexOf(member));
    else if (course) renderCoursePage(course);

  }
  const relatedPrograms = fieldId => programs.filter(p => p.fieldIds.includes(fieldId));
  const packageCount = n => label('산업별 교육 패키지 '+n+'개', n+' industry programmes');

  function fieldPrograms(field) {
    const matches = relatedPrograms(field.id);
    const sectors = industries.filter(i => matches.some(p => p.industryId === i.id));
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
        const sector = findIndustry(item.industryId);
        const link = pageLink(item.id,undefined,'package-card');
        link.href += '&fromField='+field.id+'&packages='+filter.value;
        const meta = el('div','package-meta');
        meta.append(sectorIcon(sector.id),el('span','',local(sector.title)),
          el('span','package-hours',item.hours+label('시간',' h')));
        const title = el('h3','',local(item.title));
        const type = item.fieldIds.length > 1 ? label('통합 과정','Integrated') : field.title;
        link.append(meta,title,el('p','',local(item.output)),el('span','package-more',type+'  →'));
        grid.append(link);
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
    breadcrumb.append(pageLink('lectures', t('courseBack'), 'course-back'), el('span', 'small-caps', course.tag));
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
        enquiry.href += '&field=' + course.id + (member ? '&instructor=' + member.id : '');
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
    const steps = $('#vibe-steps'), process = $('#process-list');
    steps.replaceChildren(); process.replaceChildren();
    t('vibeSteps').forEach((step, i) => {
      const item = el('div', 'vibe-step'), text = el('div');
      text.append(el('h4', '', step[0]), el('p', '', step[1]));
      item.append(el('span', '', String(i+1).padStart(2,'0')), text); steps.append(item);
    });
    t('process').forEach((step, i) => {
      const item = el('li', 'process-item');
      const number = el('span', '', String(i+1).padStart(2,'0')); number.setAttribute('aria-hidden','true');
      item.append(number, el('h4', '', step[0]), el('p', '', step[1])); process.append(item);
    });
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
    return [t('subject'), '', t('formOrganization') + ': ' + org, ...enquiryLines(topic),
      ...(member ? [t('profileLabel') + ': ' + member.name[lang]] : []), '', t('draftBodyLabel'), $('#enquiry').value.trim()].join('\n');
  }
  function setLanguage(next, save = true) {
    pauseVideos();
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
    $('.languages').setAttribute('aria-label', t('language'));
    menuButton.querySelector('[data-i18n]').textContent = t(menuOpen ? 'menuClose' : 'menu');

    renderCourses(); renderSequences(); renderPeople(); renderActivePage();
    const selected = $('#topic').value;
    $('#topic').replaceChildren();
    const first = el('option', '', t('topicAny')); first.value = ''; $('#topic').append(first);
    t('fields').forEach(c => { const option = el('option', '', c.title); option.value = c.id; $('#topic').append(option); });
    $('#topic').value = selected;
    if (!$('#enquiry-result').hidden) $('#enquiry-draft').value = buildDraft();
    $('#form-status').textContent = '';
    $('#enquiry').setCustomValidity('');
    if (save && activePage === 'contact') {
      const selectedTopic = $('#topic').value;
      showPage('contact',false,false);
      $('#topic').value = selectedTopic;
      if (!$('#enquiry-result').hidden) $('#enquiry-draft').value = buildDraft();
    }
    if (save) { try { localStorage.setItem('acumelo.language', lang); } catch {} }
  }
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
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
  setLanguage(lang, false);
  showPage(pageFromLocation());
})();
