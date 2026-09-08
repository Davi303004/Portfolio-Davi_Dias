import {resolvePath} from './utils/path_utils.js'
import {initializeProjectFilters} from './components/filter_projects.js'

async function loadProjects(){
    const currentPath = window.location.pathname;

    const isProjectsPage =
        currentPath.endsWith('/projects.html');

    const dataPath = currentPath.includes('/pages/') ? '../data/projects.json' : 'data/projects.json';
    
    const response = await fetch(dataPath);

    if(!response.ok){
        throw new Error("Não foi possível carregar os projetos");
    }
    
    const data = await response.json();

    let projects = data.projects;

    if (isProjectsPage) {

            renderProjects(projects);

            initializeProjectFilters(projects,renderProjects);
        }
    else {
            const featuredProjects = projects.filter(
                project => project.featured === true
                );
            renderProjects(featuredProjects);
        }
} 

function renderProjects(projects){
    const container = document.getElementById('project-container');

    container.innerHTML = ``;

    projects.forEach(project => {
        const card = document.createElement("article");

        card.classList.add('card');

        card.innerHTML = `
        <div class="card-img">
            <img
                src="${resolvePath(project.image)}"
                alt="${project.title}">
        </div>    
        <div class="card-content">
            <div class="card-tags">
                ${project.technologies.map(tech => `<span class="tag">${tech}</span>`).join('')}
            </div>
            <h3 class="card-title">${project.title}</h3>
        
            <p>${project.description}</p>
        
            <div class="project-link">
                <a
                    href="${project.github}"
                    target="_blank"
                    rel="noopener noreferrer">
                    <img
                        src="${resolvePath('assets/img/icons/github_icon.png')}"
                        alt="GitHub">
                </a>
            </div>
        </div>`;

        const githubIcon = card.querySelector('.project-link img');

        githubIcon.addEventListener('mouseenter',() => {
                githubIcon.src = resolvePath(
                    'assets/img/icons/redirect_icon.png'
                );
            }
        );
        githubIcon.addEventListener('mouseleave',() => {
                githubIcon.src = resolvePath(
                    'assets/img/icons/github_icon.png'
                );
            }
        );

        container.appendChild(card);
    });
}

loadProjects().catch(error => {
    console.error(error);
})