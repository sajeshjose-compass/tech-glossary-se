/**
 * Minimal Tech Glossary
 * Simple static glossary with embedded data
 */

// Glossary entries data
const glossaryEntries = [
  {
    term: "API",
    description: "Application Programming Interface - A set of rules and protocols that allows different software applications to communicate with each other.",
    tags: ["Architecture", "Web Development", "Integration"]
  },
  {
    term: "CI/CD",
    description: "Continuous Integration/Continuous Deployment - A method to frequently deliver apps by introducing automation into app development stages.",
    tags: ["DevOps", "Automation", "Deployment"]
  },
  {
    term: "Docker",
    description: "A platform that uses OS-level virtualization to deliver software in packages called containers.",
    tags: ["DevOps", "Containers", "Virtualization"]
  },
  {
    term: "GraphQL",
    description: "A query language for APIs that provides a complete description of data and gives clients the power to ask for exactly what they need.",
    tags: ["API", "Query Language", "Data Fetching"]
  },
  {
    term: "Kubernetes",
    description: "An open-source container orchestration platform that automates deployment, scaling, and management of containerized applications.",
    tags: ["DevOps", "Orchestration", "Containers"]
  },
  {
    term: "Microservices",
    description: "An architectural style that structures an application as a collection of small, autonomous services.",
    tags: ["Architecture", "Design Pattern", "Scalability"]
  },
  {
    term: "OAuth",
    description: "An open standard for access delegation, commonly used for users to grant applications access without sharing passwords.",
    tags: ["Security", "Authentication", "Authorization"]
  },
  {
    term: "REST",
    description: "Representational State Transfer - An architectural style for designing networked applications using standard HTTP methods.",
    tags: ["API", "Architecture", "HTTP"]
  }
];

/**
 * Filter glossary entries based on search query
 * @param {string} query - Search query string
 * @returns {Array} Filtered glossary entries
 */
export function filterGlossaryEntries(query) {
  if (!query || query.trim() === '') {
    return glossaryEntries;
  }

  const searchQuery = query.trim().toLowerCase();
  
  return glossaryEntries.filter(entry => {
    // Check if query matches term (case-insensitive)
    const termMatch = entry.term.toLowerCase().includes(searchQuery);
    
    // Check if query matches description (case-insensitive)
    const descriptionMatch = entry.description.toLowerCase().includes(searchQuery);
    
    // Check if query matches any tag (case-insensitive)
    const tagMatch = entry.tags.some(tag => 
      tag.toLowerCase().includes(searchQuery)
    );
    
    return termMatch || descriptionMatch || tagMatch;
  });
}

/**
 * Render glossary entries to the page
 * @param {Array} entries - Optional array of entries to render (defaults to all entries)
 */
function renderGlossary(entries = glossaryEntries) {
  const container = document.getElementById('glossary-list');
  
  if (!container) {
    console.error('Glossary container not found');
    return;
  }

  container.innerHTML = entries.map(entry => `
    <article class="glossary-entry bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">${escapeHtml(entry.term)}</h2>
      <p class="text-gray-700 mb-4">${escapeHtml(entry.description)}</p>
      <div class="flex flex-wrap gap-2">
        ${entry.tags.map(tag => `
          <span class="px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full">
            ${escapeHtml(tag)}
          </span>
        `).join('')}
      </div>
    </article>
  `).join('');
}

/**
 * Escape HTML to prevent XSS
 * @param {string} text
 * @returns {string}
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Initial render
  renderGlossary();
  
  // Set up search input event listener
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value;
      const filteredEntries = filterGlossaryEntries(query);
      renderGlossary(filteredEntries);
    });
  }
});
