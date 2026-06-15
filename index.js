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
        <p>Locations: ${Array.isArray(item.locations) ? item.locations.join(', ') : (item.locations ?? 'N/A')}</p>
        <p>Habitat: ${c.habitat ?? 'N/A'}</p>
        <p>Diet: ${c.diet ?? 'N/A'}</p>
        <p>Color: ${c.color ?? 'N/A'}</p>
        <p>Favorite Food: ${c.favourite_food ?? 'N/A'}</p>
        <p>Length: ${c.length ?? 'N/A'}</p>
        <p>Lifespan: ${c.lifespan ?? 'N/A'}</p>
        <p>Weight: ${c.weight ?? 'N/A'}</p>
        <h2>Taxonomy</h2>
        <p>Class: ${t.class ?? 'N/A'}</p>
        <p>Family: ${t.family ?? 'N/A'}</p>
        <p>Order: ${t.order ?? 'N/A'}</p>
        <p>Phylum: ${t.phylum ?? 'N/A'}</p>
        <p>Kingdom: ${t.kingdom ?? 'N/A'}</p>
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