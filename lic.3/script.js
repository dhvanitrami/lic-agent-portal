const fields = ['cname','phone','email','address','nominee','medical'];
let clients = JSON.parse(localStorage.getItem('clients') || '[]');
let editIndex = -1;
const el = id => document.getElementById(id);

function show(page) {
  el('dash').hidden = page !== 'dash';
  el('clients').hidden = page !== 'clients';
}

function addButton(cell, text, action) {
  const b = document.createElement('button');
  b.textContent = text;
  b.onclick = action;
  cell.appendChild(b);
}

function render() {
  localStorage.setItem('clients', JSON.stringify(clients));
  el('total').textContent = clients.length;
  el('list').innerHTML = '';
  clients.forEach((c, i) => {
    const row = el('list').insertRow();
    row.insertCell().textContent = c.cname;
    row.insertCell().textContent = c.phone;
    const cell = row.insertCell();
    addButton(cell, 'View', () => alert(fields.map(f => f + ': ' + c[f]).join('\n')));
    addButton(cell, 'Edit', () => {
      fields.forEach(f => el(f).value = c[f]);
      editIndex = i;
    });
    addButton(cell, 'Delete', () => {
      if (confirm('Delete karvu chhe?')) {
        clients.splice(i, 1);
        editIndex = -1;
        el('form').reset();
        render();
      }
    });
  });
}

el('form').onsubmit = e => {
  e.preventDefault();
  const c = {};
  fields.forEach(f => c[f] = el(f).value);
  if (editIndex < 0) clients.push(c);
  else clients[editIndex] = c;
  editIndex = -1;
  el('form').reset();
  render();
};

render();