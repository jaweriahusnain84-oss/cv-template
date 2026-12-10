import React from 'react';

const data = {
  name: 'Your Full Name',
  role: 'Your Professional Title',
  contact: [
    'your.email@example.com',
    '+1 (000) 000-0000',
    'City, Country',
    'linkedin.com/in/username',
    'yourwebsite.com',
  ],
  profile:
    'A concise two-to-four-sentence summary of who you are professionally, your areas of expertise, and the value you bring. Highlight years of experience, core domains, and the kind of role you are pursuing next.',
  experience: [
    {
      title: 'Position Title',
      company: 'Company Name · City, Country',
      period: 'Month YYYY — Present',
      bullets: [
        'Led a cross-functional initiative that delivered a measurable outcome (e.g. +30% conversion).',
        'Owned end-to-end delivery of a key project from discovery through launch.',
        'Mentored junior team members and established team-wide best practices.',
      ],
    },
    {
      title: 'Previous Position Title',
      company: 'Company Name · City, Country',
      period: 'Month YYYY — Month YYYY',
      bullets: [
        'Describe a meaningful achievement with quantifiable impact.',
        'Highlight a technical or strategic contribution.',
        'Note collaboration with stakeholders or external partners.',
      ],
    },
    {
      title: 'Earlier Position Title',
      company: 'Company Name · City, Country',
      period: 'Month YYYY — Month YYYY',
      bullets: [
        'Outcome-oriented bullet describing what you did and the result.',
        'Skill or tool you applied and the context.',
      ],
    },
  ],
  projects: [
    { name: 'Project Name', year: 'YYYY', desc: 'One-line description of the project and your role.' },
    { name: 'Project Name', year: 'YYYY', desc: 'One-line description of the project and your role.' },
  ],
  education: [
    { degree: 'Degree, Field of Study', school: 'Institution Name', period: 'YYYY — YYYY' },
    { degree: 'Degree, Field of Study', school: 'Institution Name', period: 'YYYY — YYYY' },
  ],
  skills: ['Skill One','Skill Two','Skill Three','Skill Four','Skill Five','Skill Six','Skill Seven','Skill Eight'],
  languages: ['Language — Native','Language — Fluent','Language — Conversational'],
  certifications: ['Certification Name — YYYY','Certification Name — YYYY'],
  interests: 'Interest one, interest two, interest three.',
};

export default function CV() {
  return (
    <>
      <div className="toolbar no-print">
        <span className="toolbar-title">CV Template</span>
        <button className="btn" onClick={() => window.print()}>Download / Print PDF</button>
      </div>

      <main className="cv">
        <header className="cv-header">
          <div>
            <h1 className="name">{data.name}</h1>
            <p className="role">{data.role}</p>
          </div>
          <ul className="contact">
            {data.contact.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </header>

        <hr className="divider" />

        <section className="section">
          <h2 className="section-title">Profile</h2>
          <p className="section-body">{data.profile}</p>
        </section>

        <div className="grid">
          <div className="col-main">
            <section className="section">
              <h2 className="section-title">Experience</h2>
              {data.experience.map((e, i) => (
                <article className="entry" key={i}>
                  <div className="entry-head">
                    <h3 className="entry-title">{e.title}</h3>
                    <span className="entry-meta">{e.period}</span>
                  </div>
                  <p className="entry-sub">{e.company}</p>
                  <ul className="bullets">
                    {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
                  </ul>
                </article>
              ))}
            </section>

            <section className="section">
              <h2 className="section-title">Selected Projects</h2>
              {data.projects.map((p, i) => (
                <article className="entry" key={i}>
                  <div className="entry-head">
                    <h3 className="entry-title">{p.name}</h3>
                    <span className="entry-meta">{p.year}</span>
                  </div>
                  <p className="entry-sub">{p.desc}</p>
                </article>
              ))}
            </section>
          </div>

          <aside className="col-side">
            <section className="section">
              <h2 className="section-title">Education</h2>
              {data.education.map((ed, i) => (
                <article className="entry" key={i}>
                  <h3 className="entry-title">{ed.degree}</h3>
                  <p className="entry-sub">{ed.school}</p>
                  <span className="entry-meta">{ed.period}</span>
                </article>
              ))}
            </section>

            <section className="section">
              <h2 className="section-title">Skills</h2>
              <ul className="tags">
                {data.skills.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </section>

            <section className="section">
              <h2 className="section-title">Languages</h2>
              <ul className="plain">
                {data.languages.map((l, i) => <li key={i}>{l}</li>)}
              </ul>
            </section>

            <section className="section">
              <h2 className="section-title">Certifications</h2>
              <ul className="plain">
                {data.certifications.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </section>

            <section className="section">
              <h2 className="section-title">Interests</h2>
              <p className="section-body">{data.interests}</p>
            </section>
          </aside>
        </div>
      </main>
    </>
  );
}
