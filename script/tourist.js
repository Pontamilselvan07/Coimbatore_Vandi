const spotsPerPage = 4;
let currentPage = 1;
let allSpots = [];

function renderSpots(page) {
  const container = document.getElementById('spots-container');
  container.innerHTML = '';

  const start = (page - 1) * spotsPerPage;
  const end = start + spotsPerPage;
  const spotsToShow = allSpots.slice(start, end);

  spotsToShow.forEach(spot => {
    const card = document.createElement('div');
    card.className = 'spot-card';
    card.innerHTML = `
      <img src="${spot.image}" alt="${spot.name}">
      <h3>${spot.name}</h3>
      <p>${spot.description}</p>
    `;
    container.appendChild(card);
  });

  renderPagination();
}

function renderPagination() {
  const totalPages = Math.ceil(allSpots.length / spotsPerPage);
  const pagination = document.getElementById('pagination');
  pagination.innerHTML = '';

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement('button');
    btn.textContent = i;
    btn.onclick = () => {
      currentPage = i;
      renderSpots(currentPage);
    };
    pagination.appendChild(btn);
  }
}

fetch('tourist.json')
  .then(response => response.json())
  .then(spots => {
    allSpots = spots;
    renderSpots(currentPage);
  })
  .catch(error => {
    console.error("Error loading tourist spots:", error);
  });