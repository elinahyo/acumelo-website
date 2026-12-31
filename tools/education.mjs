import assert from 'node:assert/strict';

export function checkEducation(data) {
  const fields = ['design','development','analytics','automation'];
  for (const lang of ['en','ko']) {
    const copy = data.copy[lang];
    for (const key of ['navAbout','navLectures','navStudio','navContact','navFields','navIndustries','navPeople','navVideos','navResults','navPortfolio','heroEnquiry']) {
      assert(copy[key]?.trim(), 'Missing '+lang+' label for '+key);
    }
    for (const key of ['aboutTitle','aboutSecond','aboutBody','philosophyTitle','founderName','founderRole','founderTitle','founderIntro','founderExample','technologyTitle','applicationsTitle','processTitle','outputsTitle','visionTitle','visionBody']) {
      assert(copy[key]?.trim(), 'Missing '+lang+' About text for '+key);
    }
    for (const [key,count] of Object.entries({principles:3,technologies:6,applications:6,process:6})) {
      assert.equal(copy[key].length,count,lang+' '+key);
      for (const [title,description] of copy[key]) assert(title?.trim() && description?.trim(),lang+' '+key);
    }
    assert.deepEqual(Array.from(copy.fields, f => f.id),fields);
    assert.deepEqual(Array.from(copy.fields, f => f.title), lang === 'en'
      ? ['AI Design','AI Development','AI Data Analytics','AI Automation']
      : ['AI 디자인','AI 개발','AI 데이터 분석','AI 자동화']);
    assert.deepEqual(['curriculum','lecture','cases'].map(k => copy.learning[k]),lang === 'en'
      ? ['Curriculum','Lecture Video','Case Studies'] : ['커리큘럼','강의영상','실제사례']);
  }
  for (const list of [data.members,data.courses,data.curricula,data.videos,data.cases]) {
    assert.equal(new Set(list.map(i => i.id)).size,list.length);
    for (const item of list) assert(item.id);
  }
  const routes = new Set(['home','lectures','industries','contact','about','people','videos','results','studio','portfolio',...fields,...data.members.map(m=>m.id)]);
  for (const item of [...data.industries,...data.programs]) {
    assert(/^[a-z][a-z0-9-]*$/.test(item.id) && !routes.has(item.id),item.id);
    routes.add(item.id);
    assert(item.title.ko && item.title.en);
  }
  const sectors = Array.from(data.industries, item => item.id).sort();
  const outcomes = new Set(data.outcomes.map(item => item.id));
  assert.equal(outcomes.size, data.outcomes.length);
  for (const lang of ['ko','en']) {
    assert.deepEqual(Array.from(data.outcomeOrder[lang]).sort(),Array.from(outcomes).sort());
    assert.deepEqual(Array.from(data.industryOrder[lang]).sort(),sectors,'Each language must list every industry once');
  }
  assert.deepEqual(Object.keys(data.customerProfiles.public),['public'],'Public sector is for government agencies only');
  for(const type of ['public','company','small']){
    const profiles=data.customerProfiles[type];
    assert.deepEqual(Object.keys(profiles).sort(),Array.from(data.industries).filter(i=>i.customers.includes(type)).map(i=>i.id).sort());
    for (const profile of Object.values(profiles)) {
      for (const lang of ['ko','en']) assert(profile[lang]?.audience && profile[lang]?.task);
    }
  }
  for (const sector of data.industries) {
    assert(sector.customers.length && sector.customers.every(type=>['small','company','public'].includes(type)));
    const courses = data.programs.filter(p => p.industryId === sector.id);
    assert(courses.length > 0);
    for (const lang of ['ko','en']) assert(sector.intro[lang] && sector.audience[lang] && sector.summary[lang]);
  }
  for (const id of outcomes) assert(data.programs.some(p => p.outcomeIds.includes(id)),id);
  for (const p of data.programs) {
    assert(p.outcomeIds.length && p.outcomeIds.every(id => outcomes.has(id)),p.id);
    if (p.tier) {
      assert.equal(p.hours, {Starter:2,Standard:4,Premium:8}[p.tier]);
      assert(data.industries.some(i=>i.id===p.industryId && i.customers.includes('small')));
    }
    assert(data.industries.some(i=>i.id === p.industryId));
    assert(p.fieldIds.length && p.fieldIds.every(id=>fields.includes(id)));
    assert(p.courseIds.every(id=>data.courses.some(c=>c.id === id && p.fieldIds.includes(c.fieldId))));
    assert(p.instructorIds.every(id=>data.members.some(m=>m.id === id)));
    assert(p.hours > 0 && p.sessions.length && Number.isInteger(p.hours * 60 / p.sessions.length),p.id);
    for (const lang of ['ko','en']) {
      assert(p.goal[lang] && p.output[lang] && p.challenge[lang]);
      assert(p.sessions.every(s=>s.title[lang] && s.task[lang]));
    }
  }
  for (const m of data.members) {
    assert(m.teachingFieldIds.every(id => fields.includes(id)));
    assert.equal(new Set(m.teachingFieldIds).size,m.teachingFieldIds.length);
  }
  for (const c of data.courses) {
    assert(fields.includes(c.fieldId) && c.instructorIds.length);
    for (const id of c.instructorIds) assert(data.members.some(m => m.id === id && m.teachingFieldIds.includes(c.fieldId)),c.id);
  }
  for (const item of [...data.curricula,...data.videos,...data.cases]) {
    if (item.status !== 'approved') continue;
    const ids = data.cases.includes(item) ? item.courseIds : [item.courseId];
    const teachers = data.cases.includes(item) ? item.instructorIds : [item.instructorId];
    const courses = ids.map(id => data.courses.find(c => c.id === id));
    assert(ids.length && teachers.length);
    assert(courses.every(c => c && teachers.some(id => c.instructorIds.includes(id))),item.id);
    assert(teachers.every(id => courses.some(c => c.instructorIds.includes(id))),item.id);
    if (data.cases.includes(item)) assert(item.cover?.src && item.results && item.application);
    if (data.videos.includes(item)) assert(item.src && item.poster && item.duration);
    if (data.curricula.includes(item)) assert(item.modules?.ko.length && item.modules.en.length);
  }
}
