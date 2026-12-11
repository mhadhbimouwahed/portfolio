const projectsStatus = document.getElementById('projects-status');
const projectsGrid = document.getElementById('projects-grid');
const repositoriesUrl = new URL('https://api.github.com/users/mhadhbimouwahed/repos?per_page=100&sort=updated');

function createProjectCard(repository) {
  const card = document.createElement('a');
  card.className = 'project-card';
  card.href = `https://github.com/mhadhbimouwahed/${encodeURIComponent(repository.name)}`;
  card.target = '_blank';
  card.rel = 'noopener noreferrer';
  card.setAttribute('aria-label', `Open ${repository.name} on GitHub`);

  const heading = document.createElement('h3');
  heading.textContent = repository.name;
  card.append(heading);

  const description = repository.description?.trim();
  if (description) {
    const descriptionElement = document.createElement('p');
    descriptionElement.textContent = description;
    card.append(descriptionElement);
  }

  const meta = document.createElement('div');
  meta.className = 'project-meta';
  if (repository.language) {
    const language = document.createElement('span');
    language.textContent = repository.language;
    meta.append(language);
  }
  if (repository.stargazers_count > 0) {
    const stars = document.createElement('span');
    stars.textContent = `★ ${new Intl.NumberFormat().format(repository.stargazers_count)}`;
    meta.append(stars);
  }

  card.append(meta);
  return card;
}

async function loadProjects() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const repositories = [];
    for (let page = 1; ; page += 1) {
      const pageUrl = new URL(repositoriesUrl);
      pageUrl.searchParams.set('page', page);
      const response = await fetch(pageUrl, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(`GitHub API returned ${response.status}`);
      }

      const pageRepositories = await response.json();
      if (!Array.isArray(pageRepositories)) {
        throw new Error('GitHub API returned an unexpected response');
      }
      repositories.push(...pageRepositories);
      if (pageRepositories.length < 100) {
        break;
      }
    }

    const projects = repositories
      .filter((repository) =>
        typeof repository.name === 'string' &&
        !repository.fork &&
        !repository.archived &&
        repository.name.toLowerCase() !== 'mhadhbimouwahed'
      );

    projectsGrid.replaceChildren(...projects.map(createProjectCard));
    projectsStatus.hidden = projects.length > 0;
    projectsStatus.textContent = 'No public repositories are available to show yet.';
  } catch (error) {
    console.error('Unable to load GitHub projects:', error);
    projectsStatus.hidden = false;
    projectsStatus.textContent = 'Projects could not be loaded right now. You can still browse all repositories on GitHub below.';
  } finally {
    clearTimeout(timeout);
  }
}

loadProjects();
