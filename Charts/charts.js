export function drawCharts() {
  drawDonutChart();
  drawbars();
  drawLineChart();
}

export function drawDonutChart() {

  
  
  // Configuración de los datos
  const data = google.visualization.arrayToDataTable([
    ['Result', 'Quantity'],
    ['Wins', 30],
    ['Loses', 20]
  ]);

  // Configuración de las opciones
  const options = {
    title: 'Games',
    pieHole: 0.4, // Tamaño del agujero en el centro para hacerlo donut
    backgroundColor: 'grey', // Color de fondo del gráfico
    is3D: true,
  };

  // Creación del gráfico de donas
  const chart = new google.visualization.PieChart(document.getElementById('pie'));
  chart.draw(data, options);
}


function drawbars() {
  // Datos de ejemplo
  const data = google.visualization.arrayToDataTable([
      ['Fecha', 'Ataques melee', 'Ataques a distancia'],
      ['2024-04-01', 10, 5],
      ['2024-04-02', 15, 8],
      ['2024-04-03', 20, 12]
  ]);

  // Opciones del gráfico
  const options = {
      title: 'Ataques por fecha',
      chartArea: { width: '50%' },
      isStacked: true,
      hAxis: {
          title: 'Fecha',
          minValue: 0
      },
      vAxis: {
          title: 'Cantidad'
      }
  };

  // Crear el gráfico de barras
  const chart = new google.visualization.BarChart(document.getElementById('bars'));
  chart.draw(data, options);
}

function drawLineChart() {
  // Crear un DataTable con los datos
  var data = new google.visualization.DataTable();
  data.addColumn('date', 'Fecha');
  data.addColumn('number', 'Cartas usadas (Rojo)');
  data.addColumn('number', 'Cartas usadas (Azul)');

  // Insertar datos de ejemplo
  data.addRows([
      [new Date(2024, 3, 1), 5, 10],
      [new Date(2024, 3, 2), 8, 12],
      [new Date(2024, 3, 3), 12, 15],
      [new Date(2024, 3, 4), 10, 14],
      [new Date(2024, 3, 5), 6, 11]
  ]);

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
      }
  };

  // Crear el gráfico de líneas con puntos
  var chart = new google.visualization.LineChart(document.getElementById('linechart_div'));
  chart.draw(data, options);
}