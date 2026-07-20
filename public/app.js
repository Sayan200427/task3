const itemsContainer = document.getElementById('items');

async function loadItems() {
  const response = await fetch('/api/items');
  const items = await response.json();
  renderItems(items);
}

function renderItems(items) {
  itemsContainer.innerHTML = '';

  items.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <h2>${item.name}</h2>
      <p>${item.description}</p>
      <button class="vote-btn" data-id="${item.id}">Vote</button>
      <div class="vote-count">Votes: <span>${item.votes}</span></div>
    `;
    itemsContainer.appendChild(card);
  });

  itemsContainer.querySelectorAll('.vote-btn').forEach((button) => {
    button.addEventListener('click', async () => {
      const itemId = button.dataset.id;
      const response = await fetch(`/api/items/${itemId}/vote`, { method: 'POST' });
      const updatedItem = await response.json();

      if (!response.ok) {
        alert(updatedItem.error || 'Unable to vote right now.');
        return;
      }

      const voteCount = button.parentElement.querySelector('.vote-count span');
      voteCount.textContent = updatedItem.votes;
    });
  });
}

loadItems();
