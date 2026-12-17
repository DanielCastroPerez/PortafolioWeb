export const renderBadges = (items) => items
  .map(item => `<span class="badge bg-secondary bg-opacity-50 text-light me-1 mb-1">${item}</span>`)
  .join('');

export const createHobbyItem = ({ icon, title, description }) => `
  <li class="col-md-6">
    <article class="h-100 rounded border border-secondary border-opacity-25 bg-secondary bg-opacity-10 p-3">
      <h3 class="h5 text-info"><i class="bi ${icon} me-2" aria-hidden="true"></i>${title}</h3>
      <p class="text-secondario mb-0">${description}</p>
    </article>
  </li>
`;

export const createExperienceItem = ({ role, organization, period, description, technologies }) => `
  <article class="timeline-item">
    <h3 class="h4 text-white fw-semibold mb-1">${role} | ${organization}</h3>
    <p class="text-primary small fw-bold mb-2">${period}</p>
    <p class="text-secondario mt-2">${description}</p>
    <div>${renderBadges(technologies)}</div>
  </article>
`;

export const createSkillCard = ({ title, technologies }) => `
  <div class="col-md-6 col-xl-3">
    <section class="skill-card p-3 rounded border border-secondary border-opacity-25 h-100">
      <h3 class="h5 text-info mb-3">${title}</h3>
      <div>${renderBadges(technologies)}</div>
    </section>
  </div>
`;

export const createCourseCard = ({ title, academy, type, document, info }) => `
  <div class="col-md-6 col-lg-4">
    <article class="course-card p-4 rounded border border-secondary border-opacity-25 h-100 d-flex flex-column">
      <span class="small text-info fw-semibold text-uppercase mb-2">${type}</span>
      <h3 class="h5 text-white fw-semibold mb-2">${title}</h3>
      <p class="small text-info mb-2">
        <i class="bi bi-building me-2" aria-hidden="true"></i>${academy}
      </p>
      <p class="text-secondario mt-2 mb-4">${info}</p>
      <a class="btn btn-outline-primary mt-auto align-self-start" href="${encodeURI(document)}"
        target="_blank" rel="noopener noreferrer">
        <i class="bi bi-file-earmark-pdf me-2" aria-hidden="true"></i>Abrir documento
      </a>
    </article>
  </div>
`;
