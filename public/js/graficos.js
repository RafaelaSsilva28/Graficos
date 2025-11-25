(function(){
    const{ line, bar, pie} = window.pageData || {line: {}, bar: {}, pie: {}, bubble:{}};
    const paleta = {
    cyano: 	'rgba(34, 211, 238, 1)',
    azul: 	'rgba(59, 130, 246, 1)',
    violeta:'rgba(139, 92, 246, 1)',
    pink: 	'rgba(236, 72, 153, 1)',
    verde: 	'rgba(45, 212, 191, 1)',
    cinza: 	'rgb(97, 95, 95)'
    }

    // Configurações Globais (Legenda do Gráfico de Pizza pode não respeitar a cor global)
    Chart.defaults.color = 'rgba(148, 163, 184, 0.2)';
    Chart.defaults.borderColor = 'rgba(148, 163, 184, 0.2)';
    Chart.defaults.plugins.legend.labels.color = '#f8f8f8'; // Cor da legenda global
    Chart.defaults.font.family = 'Arial'

    //---

    //GRAFICO DE LINHA
    const graficoLinha = document.getElementById('lineChart');
    if(graficoLinha){
        new Chart(graficoLinha,{
            type: 'line',
            data:{
                labels: line.labels,
                datasets: [{
                    label: 'Vendas',
                    data: line.values,
                    borderColor: paleta.cyano,
                    backgroundColor: 'rgba(34, 211, 238, 0.15)',
                    fill: true,
                    tension: 0.35,
                    pointRadius: 3,
                    pointHoverRadius: 5
                }]
            },
            options:{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    // Cor da legenda local. A cor '#6d7072ff' é muito escura se o fundo for claro
                    legend: {display: true, labels: {color: '#6d7072ff'}}, 
                    title: {
                        display: true,
                        text: 'Gráfico de Linha',
                         color: '#d91b78'
                    },
                    tooltip: {mode: 'index', intersect: false}
                },
                // CORREÇÃO: Removido 'interaction: false' dentro do objeto interaction
                interaction: {mode: 'nearest', axis: 'x'}, 
                // CORREÇÃO: Alterado 'scale' para 'scales'
                scales: { 
                    x: {grid: {display: false}},
                    y: {beginAtZero: true}
                }
            }
        })
    }

    //---

    //GRAFICO DE BARRA
    const graficoBarra = document.getElementById('barChart');
    if(graficoBarra){
        new Chart(graficoBarra,{
            type: 'bar',
            data:{
                labels: bar.labels,
                datasets: [{
                    label: 'Quantidade',
                    data: bar.values,
                    borderColor: paleta.cyano,
                    backgroundColor: [paleta.azul, paleta.violeta, paleta.pink, paleta.verde],
                    borderRadius: 6
                }]
            },
            options:{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {display: true, labels: {color: '#6d7072ff'}},
                    title: {
                        display: true,
                        text: 'Gráfico de Barra',
                        color: '#d91b78'
                    }
                },
                // CORREÇÃO: Alterado 'scale' para 'scales'
                scales: { 
                    x: {grid: {display: false}},
                    y: {beginAtZero: true}
                }
            }
        })
    }

    //---

    //GRAFICO DE TORTA
    const graficoTorta = document.getElementById('pieChart');
    if(graficoTorta){
        new Chart(graficoTorta,{
            type: 'pie',
            data:{
                labels: pie.labels,
                datasets: [{
                    label: 'Quantidade',
                    data: pie.values,
                    // Nota: O borderColor do Pie Chart geralmente é a cor da borda da fatia.
                    borderColor: paleta.cyano, 
                    backgroundColor: [paleta.cyano, paleta.azul, paleta.cinza],
                    hoverOffset: 6
                }]
            },
            options:{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: {color: '#6d7072ff'}}, // Adicionado labels para garantir a cor
                    title: {
                        display: true,
                        text: 'Gráfico de Pizzas',
                         color: '#d91b78'
                    }
                },
                
            }
        })
    }
    
    //---

    //GRAFICO DE BOLHA
    // Não tem erros estruturais aparentes.
    const graficoBolha = document.getElementById('bubbleChart');
    if (graficoBolha) {
        new Chart(graficoBolha, {
            type: 'bubble',
            data: {
                datasets: [
                    {
                        label: 'Céu Azul',
                        data: [
                            { x: 10, y: 20, r: 10 },
                            { x: 20, y: 15, r: 15 },
                            { x: 30, y: 30, r: 8 }
                        ],
                        backgroundColor: paleta.cyano,
                        borderColor: paleta.cyano
                    },
                    {
                        label: 'Morango',
                        data: [
                            { x: 12, y: 10, r: 12 }, 
                            { x: 25, y: 22, r: 18 }, 
                            { x: 35, y: 28, r: 14 } 
                        ],
                        backgroundColor: paleta.pink,
                        borderColor: paleta.pink
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'top', labels: {color: '#6d7072ff'}},
                    title: {
                        display: true,
                        text: 'Gráfico de Bolhas',
                         color: '#d91b78'
                    }
                },
                scales: {
                    x: { beginAtZero: true },
                    y: { beginAtZero: true }
                }
            }
        });
    }

})();