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
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/4e9e9b48-1b70-4834-bc4e-817bd25285bb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'glossary.js:82',message:'renderGlossary called',data:{entriesCount:entries.length,entriesType:typeof entries},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
  // #endregion
  
  const container = document.getElementById('glossary-list');
  
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/4e9e9b48-1b70-4834-bc4e-817bd25285bb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'glossary.js:87',message:'Container lookup',data:{containerFound:!!container,containerId:'glossary-list'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
  // #endregion
  
  if (!container) {
    console.error('Glossary container not found');
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/4e9e9b48-1b70-4834-bc4e-817bd25285bb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'glossary.js:91',message:'Container not found error',data:{documentBodyExists:!!document.body},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
    // #endregion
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

// #region agent log
fetch('http://127.0.0.1:7242/ingest/4e9e9b48-1b70-4834-bc4e-817bd25285bb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'glossary.js:117',message:'Script loaded - checking DOM state',data:{documentReadyState:document.readyState,hasGlossaryList:!!document.getElementById('glossary-list'),hasSearchInput:!!document.getElementById('search-input')},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A,B,C,D'})}).catch(()=>{});
// #endregion

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/4e9e9b48-1b70-4834-bc4e-817bd25285bb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'glossary.js:121',message:'DOMContentLoaded fired',data:{glossaryEntriesCount:glossaryEntries.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
  // #endregion
  
  // Initial render
  try {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/4e9e9b48-1b70-4834-bc4e-817bd25285bb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'glossary.js:126',message:'About to call renderGlossary',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
    // #endregion
    renderGlossary();
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/4e9e9b48-1b70-4834-bc4e-817bd25285bb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'glossary.js:129',message:'renderGlossary completed',data:{containerExists:!!document.getElementById('glossary-list'),containerInnerHTML:document.getElementById('glossary-list')?.innerHTML?.substring(0,100)},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
    // #endregion
  } catch (error) {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/4e9e9b48-1b70-4834-bc4e-817bd25285bb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'glossary.js:132',message:'Error in renderGlossary',data:{errorMessage:error.message,errorStack:error.stack},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'})}).catch(()=>{});
    // #endregion
    console.error('Error rendering glossary:', error);
  }
  
  // Set up search input event listener
  const searchInput = document.getElementById('search-input');
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/4e9e9b48-1b70-4834-bc4e-817bd25285bb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'glossary.js:139',message:'Search input setup',data:{searchInputFound:!!searchInput},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
  // #endregion
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value;
      const filteredEntries = filterGlossaryEntries(query);
      renderGlossary(filteredEntries);
    });
  }
});

// Also try immediate execution if DOM is already loaded
if (document.readyState === 'loading') {
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/4e9e9b48-1b70-4834-bc4e-817bd25285bb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'glossary.js:150',message:'DOM still loading, waiting for DOMContentLoaded',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
  // #endregion
} else {
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/4e9e9b48-1b70-4834-bc4e-817bd25285bb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'glossary.js:153',message:'DOM already loaded, executing immediately',data:{readyState:document.readyState},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
  // #endregion
  try {
    renderGlossary();
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        const filteredEntries = filterGlossaryEntries(query);
        renderGlossary(filteredEntries);
      });
    }
  } catch (error) {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/4e9e9b48-1b70-4834-bc4e-817bd25285bb',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'glossary.js:165',message:'Error in immediate execution',data:{errorMessage:error.message,errorStack:error.stack},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'})}).catch(()=>{});
    // #endregion
    console.error('Error initializing glossary:', error);
  }
}


