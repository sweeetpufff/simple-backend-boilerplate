const apiUrl = 'http://localhost:5000/api/users';

async function fetchUsers() {
  const res = await fetch(apiUrl);
  const users = await res.json();
  const list = document.getElementById('userList');
  list.innerHTML =
    users.map(u => `<li>${u.id}: ${u.name}</li>`).join('') || '<li>No users yet</li>';
}

async function addUser(name) {
  await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name })
  });
  await fetchUsers();
}

document.getElementById('addBtn').addEventListener('click', () => {
  const name = document.getElementById('username').value.trim();
  if (name) addUser(name);
});

window.onload = fetchUsers;
