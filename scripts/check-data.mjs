import { resumeData } from '../src/data.js';

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}
function nonEmptyString(v, path) {
  assert(typeof v === 'string' && v.trim().length > 0, `${path} must be a non-empty string`);
}
function stringArray(v, path) {
  assert(Array.isArray(v) && v.length > 0, `${path} must be a non-empty array`);
  v.forEach((item, i) => nonEmptyString(item, `${path}[${i}]`));
}

resumeData.experience.forEach((e, i) => {
  const p = `experience[${i}]`;
  nonEmptyString(e.role, `${p}.role`);
  nonEmptyString(e.company, `${p}.company`);
  nonEmptyString(e.location, `${p}.location`);
  nonEmptyString(e.duration, `${p}.duration`);
  stringArray(e.description, `${p}.description`);
});

resumeData.education.forEach((e, i) => {
  const p = `education[${i}]`;
  nonEmptyString(e.institution, `${p}.institution`);
  nonEmptyString(e.location, `${p}.location`);
  nonEmptyString(e.degree, `${p}.degree`);
  nonEmptyString(e.duration, `${p}.duration`);
  stringArray(e.points, `${p}.points`);
});

resumeData.projects.forEach((e, i) => {
  const p = `projects[${i}]`;
  nonEmptyString(e.title, `${p}.title`);
  nonEmptyString(e.tech, `${p}.tech`);
  stringArray(e.points, `${p}.points`);
});

resumeData.certifications.forEach((e, i) => {
  const p = `certifications[${i}]`;
  nonEmptyString(e.title, `${p}.title`);
  nonEmptyString(e.issuer, `${p}.issuer`);
  nonEmptyString(e.date, `${p}.date`);
});

resumeData.researchAndPublications.forEach((e, i) => {
  const p = `researchAndPublications[${i}]`;
  nonEmptyString(e.type, `${p}.type`);
  nonEmptyString(e.title, `${p}.title`);
  nonEmptyString(e.publisher, `${p}.publisher`);
  nonEmptyString(e.year, `${p}.year`);
});

console.log('data shape ok');
