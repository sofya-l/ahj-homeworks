const films = [
  { id: 26, title: 'Побег из Шоушенка', imdb: 9.30, year: 1994 },
  { id: 25, title: 'Крёстный отец', imdb: 9.20, year: 1972 },
  { id: 27, title: 'Крёстный отец 2', imdb: 9.00, year: 1974 },
  { id: 1047, title: 'Тёмный рыцарь', imdb: 9.00, year: 2008 },
  { id: 223, title: 'Криминальное чтиво', imdb: 8.90, year: 1994 },
];
renderTable();

const sortOptions = [
  { field: 'id', direction: 'asc' },
  { field: 'id', direction: 'desc' },
  { field: 'title', direction: 'asc' },
  { field: 'title', direction: 'desc' },
  { field: 'year', direction: 'asc' },
  { field: 'year', direction: 'desc' },
  { field: 'imdb', direction: 'asc' },
  { field: 'imdb', direction: 'desc' },
];
let sortIndex = 0;

setInterval(() => {
  const option = sortOptions[sortIndex % sortOptions.length];
  sortFilms(option.field, option.direction);
  updateArrow(option.field, option.direction);
  sortIndex += 1;
}, 2000);

function renderTable() {
  const tbody = document.querySelector('.tbody');
  tbody.replaceChildren();

  for (const film of films) {
    const tr = document.createElement('tr');
    const values = [ `#${film.id}`, film.title, `(${film.year})`, `imdb: ${film.imdb.toFixed(2)}` ];

    values.forEach((element) => {
      const cell = tr.insertCell();
      cell.textContent = element;
    });

    tbody.appendChild(tr);
  }

}

function sortFilms(arg, course) {
  if(arg === 'title') {
    if(course === 'asc') {
      films.sort((a, b) => a[arg].localeCompare(b[arg], 'ru'));
    } else films.sort((a, b) => b[arg].localeCompare(a[arg], 'ru'));
  } else {
    if(course === 'asc') {
      films.sort((a, b) => a[arg] - b[arg]);
    } else films.sort((a, b) => b[arg] - a[arg]);
  }
  renderTable();
}

function updateArrow(field, direction) {
  const th = document.querySelectorAll('.columnName');
  let symbol;

  if(direction === 'asc') {
    symbol = ' ↑';
  } else symbol = ' ↓';

  for (const element of th) {
    element.textContent = element.textContent.replace(' ↑', '').replace(' ↓', '');
    if (element.textContent === field) element.textContent += symbol;
  }
}