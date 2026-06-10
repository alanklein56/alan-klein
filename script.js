
const news=[
'Vinicius Jr. renova com o Real Madrid',
'Palmeiras goleia Grêmio por 4 a 0',
'Bayern elimina PSG na Champions',
'Dorival convoca Seleção Brasileira'
];

const standings=[
['1','Flamengo',38],
['2','Palmeiras',35],
['3','Atlético-MG',30],
['4','São Paulo',28]
];

const results=[
['Flamengo 2x1 Palmeiras'],
['Real Madrid 4x0 Sevilla'],
['Arsenal 3x1 Chelsea'],
['PSG 2x2 Marseille']
];

document.getElementById('ticker').innerText=
'Flamengo 2-1 Palmeiras | Real Madrid 1-1 Barcelona | Man City 0-0 Arsenal';

function renderNews(id){
 document.getElementById(id).innerHTML='<h2>Últimas Notícias</h2>'+
 news.map(n=>`<div class="card">${n}</div>`).join('');
}

function renderStandings(id){
 document.getElementById(id).innerHTML='<h2>Classificação</h2>'+
 standings.map(t=>`<div class="card">${t[0]}. ${t[1]} - ${t[2]} pts</div>`).join('');
}

function renderResults(id){
 document.getElementById(id).innerHTML='<h2>Resultados</h2>'+
 results.map(r=>`<div class="card">${r[0]}</div>`).join('');
}

function showTab(tab){
 document.getElementById('home').classList.add('hidden');
 document.getElementById('news-tab').classList.add('hidden');
 document.getElementById('standings-tab').classList.add('hidden');
 document.getElementById('results-tab').classList.add('hidden');

 if(tab==='home') document.getElementById('home').classList.remove('hidden');
 if(tab==='news') document.getElementById('news-tab').classList.remove('hidden');
 if(tab==='standings') document.getElementById('standings-tab').classList.remove('hidden');
 if(tab==='results') document.getElementById('results-tab').classList.remove('hidden');
}

renderNews('news');
renderNews('all-news');
renderStandings('standings-home');
renderStandings('standings-full');
renderResults('results-home');
renderResults('results-full');
