import globals from "../src/globals.js";
export function drawCharts() {
  drawDonutChart();
  drawbars();
  drawLineChart();
}

export function drawDonutChart() {

 let winrate = getWins()
  console.log(winrate);
  // Configuración de los datos
  const data = google.visualization.arrayToDataTable([
    ['Result', 'Quantity'],
    ['Wins', winrate[0]],
    ['Loses', winrate[1]]
  ]);

  // Configuración de las opciones
  const options = {
    title: 'Games',
    pieHole: 0.4, // Tamaño del agujero en el centro para hacerlo donut
    backgroundColor: 'white', // Color de fondo del gráfico
    is3D: true,
    width: 600, // Anchura del gráfico
    height: 400, // Altura del gráfico
  };

  // Creación del gráfico de donas
  const chart = new google.visualization.PieChart(document.getElementById('pie'));
  chart.draw(data, options);
}


function drawbars() {
  // Datos de ejemplo
  let arrayAtaques = createArray();
  let arraychart  =  [['Fecha', 'Ataques melee', 'Ataques a distancia']];
  for (let j = 0; j < arrayAtaques.length; j++) {
    arraychart.push(arrayAtaques[j])
    
  }
  const data = google.visualization.arrayToDataTable(arraychart);

  // Opciones del gráfico
  const options = {
      title: 'Ataques por fecha',
      chartArea: { width: '80%' },
      isStacked: true,
      hAxis: {
          title: 'Fecha',
          minValue: 0,
          maxValue: 30
      },
      vAxis: {
          title: 'Cantidad'
      },
      width: 600, // Anchura del gráfico
      height: 400, // Altura del gráfico
  };

  // Crear el gráfico de barras
  const chart = new google.visualization.BarChart(document.getElementById('bars'));
  chart.draw(data, options);
}

function drawLineChart() {
  // Crear un DataTable con los datos
  var data = new google.visualization.DataTable();
  data.addColumn('date', 'Fecha');
  data.addColumn('number', 'Damage Recived (Rojo)');
  data.addColumn('number', 'Damage Dealed (Azul)');

  let arrayDamage = createDamageArray();
  // Insertar datos de ejemplo
  data.addRows(arrayDamage);

  
  // Configurar las opciones del gráfico
  var options = {
      title: 'Cartas usadas por fecha',
      curveType: 'function',
      legend: { position: 'bottom' },
      colors: ['red', 'blue'],
      vAxis: {
          title: 'Cantidad de cartas'
      },
      hAxis: {
          title: 'Fecha'
      },
      width: 600, // Anchura del gráfico
      height: 400, // Altura del gráfico
  };

  // Crear el gráfico de líneas con puntos
  var chart = new google.visualization.LineChart(document.getElementById('linechart_div'));
  chart.draw(data, options);
}
function getWins(){
let wins = 0;
let losses = 0;
  
  console.log(globals.playerGames[0].partidas[0].ganador);
  for (let i = 0; i < globals.playerGames[0].partidas.length; i++) {
   
    if(globals.playerGames[0].partidas[i].ganador === globals.playerGames[0]._id){
     wins++;
    }
    else{
      losses++;
    }
    
  }
  let winrate = [wins,losses];
  return winrate;
}

function createArray() {
  let ataques = [];
  for (let i = 0; i < globals.playerGames[0].partidas.length; i++) {
    let fecha = globals.playerGames[0].partidas[i].fecha;
    let ataquesMelee = globals.playerGames[0].partidas[i].ataques[0].cantidad;
    let ataquesDistancia = globals.playerGames[0].partidas[i].ataques[1].cantidad;
    ataques.push([fecha, ataquesMelee, ataquesDistancia]);
  }
  return ataques;
}

function createDamageArray(){
  let damage = [];
  for (let i = 0; i < globals.playerGames[0].partidas.length; i++) {
    let fecha = new Date(2024, 4, i);
    let damageRecived = globals.playerGames[0].partidas[i].ataques[0].cantidad;
    let damageDealed = globals.playerGames[0].partidas[i].ataques[1].cantidad;
    damage.push([fecha, damageRecived, damageDealed]);
  }
  return damage;
}
