function getApi() {
  const input = document.querySelector(".input");
  const url = `https://api.api-ninjas.com/v1/animals?name=${encodeURIComponent(input.value)}`;
  const tabList = document.querySelector('.tab-list');
  const tabPanels = document.querySelector('.tab-panels');
  const buttonDiv = document.querySelector('.buttonDiv');


  tabPanels.innerHTML = ''
  tabList.innerHTML = ''
  // clear previous
  tabList.innerHTML = '';
  tabPanels.innerHTML = '';
  buttonDiv.innerHTML = '<p class="loading">Loading...</p>';

  fetch(url, {
    method: "GET",
    headers: { "X-Api-Key": "Sge6uzhiEW+sDDX6NR+esA==sal0MxtCUkulmgcn" },
  })
  .then((res) => res.json())
  .then((data) => {
    buttonDiv.innerHTML = '<button class="submit">Get fact</button>';

    if (!Array.isArray(data) || data.length === 0) {
      tabPanels.innerHTML = `<p>Sorry, we couldn't find any information on that animal. Please try again.</p>`;
      return;
    }

document.querySelector('.submit').addEventListener('click', () => {
  document.querySelector('.buttonDiv').innerHTML = '<p class="loading">Loading...</p>';
  getApi();
});

    data.forEach((item, idx) => {
      const id = `tab-${idx}`;
      // create button
      const btn = document.createElement('button');
      btn.className = 'tab-btn';
      btn.type = 'button';
      btn.setAttribute('data-target', `#${id}`);
      btn.textContent = item.name || `Result ${idx + 1}`;
      if (idx === 0) btn.classList.add('active');
      tabList.appendChild(btn);

      // create panel
      const panel = document.createElement('div');
      panel.className = 'tab-content';
      panel.id = id;
      if (idx === 0) panel.classList.add('active');

      // safely read fields with optional chaining and fallback
      const c = item.characteristics ?? {};
      const t = item.taxonomy ?? {};
      panel.innerHTML = `
        <h1>${item.name ?? 'Unknown'}</h1>
        <h2>Characteristics</h2>
        <p><span class="span">Locations: </span>${Array.isArray(item.locations) ? item.locations.join(', ') : (item.locations ?? 'N/A')}</p>
        <p><span class="span">Habitat: </span>${c.habitat ?? 'N/A'}</p>
        <p><span class="span">Diet: </span>${c.diet ?? 'N/A'}</p>
        <p><span class="span">Color: </span>${c.color ?? 'N/A'}</p>
        <p><span class="span">Favorite Food: </span>${c.favourite_food ?? 'N/A'}</p>
        <p><span class="span">Length: </span>${c.length ?? 'N/A'}</p>
        <p><span class="span">Lifespan: </span>${c.lifespan ?? 'N/A'}</p>
        <p><span class="span">Weight: </span>${c.weight ?? 'N/A'}</p>
        <h2>Taxonomy</h2>
        <p><span class="span">Class: </span>${t.class ?? 'N/A'}</p>
        <p><span class="span">Family: </span>${t.family ?? 'N/A'}</p>
        <p><span class="span">Order: </span>${t.order ?? 'N/A'}</p>
        <p><span class="span">Phylum: </span>${t.phylum ?? 'N/A'}</p>
        <p><span class="span">Kingdom: </span>${t.kingdom ?? 'N/A'}</p>
        <p class="note">Note: Where you see 'N/A', it means unavailable</p>
      `;
      tabPanels.appendChild(panel);
    });

    // one event listener handles all tab clicks
    tabList.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      // toggle active classes
      tabList.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      tabPanels.querySelectorAll('.tab-content').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const target = document.querySelector(btn.getAttribute('data-target'));
      if (target) target.classList.add('active');
    });
  })
  
  .catch((err) => {
    document.querySelector('.buttonDiv').innerHTML = '<button class="submit">Get fact</button>';

    tabPanels.innerHTML = `<p>Sorry, we couldn't find any information on that animal. Please try again.</p>`;
    console.error(err);
  });
}

document.querySelector('.submit').addEventListener('click', () => {
  document.querySelector('.buttonDiv').innerHTML = '<p class="loading">Loading...</p>';
  getApi();
});

  document.querySelector('.input').addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    // Prevent the default action (like submitting a form) if necessary
    event.preventDefault(); 
  document.querySelector('.buttonDiv').innerHTML = '<p class="loading">Loading...</p>';
    
    // Trigger your action here
    getApi()
  }
});
