async function findUsers() {
  const userId1 = document.getElementById('userId1').value;
  const errorDiv = document.getElementById('error');
  const cardsContainer = document.getElementById('cardsContainer');
  
  
  cardsContainer.innerHTML = '';
  errorDiv.innerHTML = '';


  if (!userId1 ) {
    errorDiv.innerHTML = '<div class="error">Please enter User IDs</div>';
    return;
  }

  try {
    const response1 = await fetch(`https://jsonplaceholder.typicode.com/users/${userId1}`);
    if (!response1.ok ) {
      throw new Error('User not found');
    }

    const user1 = await response1.json();
    displayUserCard(user1);
    console.log('User 1:', user1);
  } catch (error) {
    errorDiv.innerHTML = `<div class="error">Error: ${error.message}</div>`;
    console.log('Error:', error);
  }
}


function displayUserCard(user) {
  const cardsContainer = document.getElementById('cardsContainer');
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <h2> ${user.name}</h2>
    <p><strong>Username:</strong> @${user.username}</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Phone:</strong> ${user.phone}</p>
    <p><strong>Website:</strong> ${user.website}</p>
    <p><strong>Company:</strong> ${user.company.name}</p>
    <p><strong>City:</strong> ${user.address.city}</p>
  `;
  cardsContainer.appendChild(card);
}
async function findUsers() {
  const userId1 = document.getElementById('userId1').value;
  const errorDiv = document.getElementById('error');
  const cardsContainer = document.getElementById('cardsContainer');
  
  
  cardsContainer.innerHTML = '';
  errorDiv.innerHTML = '';


  if (!userId1 ) {
    errorDiv.innerHTML = '<div class="error">Please enter User IDs</div>';
    return;
  }

  try {
    const response1 = await fetch(`https://jsonplaceholder.typicode.com/users/${userId1}`);
    if (!response1.ok ) {
      throw new Error('User not found');
    }

    const user1 = await response1.json();
    displayUserCard(user1);
    console.log('User 1:', user1);
  } catch (error) {
    errorDiv.innerHTML = `<div class="error">Error: ${error.message}</div>`;
    console.log('Error:', error);
  }
}


function displayUserCard(user) {
  const cardsContainer = document.getElementById('cardsContainer');
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <h2> ${user.name}</h2>
    <p><strong>Username:</strong> @${user.username}</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Phone:</strong> ${user.phone}</p>
    <p><strong>Website:</strong> ${user.website}</p>
    <p><strong>Company:</strong> ${user.company.name}</p>
    <p><strong>City:</strong> ${user.address.city}</p>
  `;
  cardsContainer.appendChild(card);
}