import { projectsData } from './data/projects.js';
import { portfolioData } from './data/portfolio.js';
import { createProjectCard } from './components/cards.js';
import {
  createCourseCard,
  createExperienceItem,
  createHobbyItem,
  createSkillCard
} from './components/content.js';

const renderCollection = (containerId, items, renderItem) => {
  const container = document.getElementById(containerId);

  if (!container) {
    throw new Error(`No se encontró el contenedor #${containerId}.`);
  }

  container.innerHTML = items.map(renderItem).join('');
};

const aboutDescription = document.getElementById('about-description');
const resumeLink = document.getElementById('resume-link');

if (!aboutDescription || !resumeLink) {
  throw new Error('Falta el contenido principal del perfil en index.html.');
}

aboutDescription.textContent = portfolioData.about;
resumeLink.href = encodeURI(portfolioData.resume);

renderCollection('hobbies-container', portfolioData.hobbies, createHobbyItem);
renderCollection('experience-container', portfolioData.experience, createExperienceItem);
renderCollection('skills-container', portfolioData.skills, createSkillCard);
renderCollection('projects-container', projectsData, createProjectCard);
renderCollection('courses-container', portfolioData.courses, createCourseCard);