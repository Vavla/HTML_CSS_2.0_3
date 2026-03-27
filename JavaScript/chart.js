// Входные данные:
//   data - исходный массив (например, buildings)
//   key - поле, по которому осуществляется группировка

function createArrGraph(data, key) {  
  
    const groupObj = d3.group(data, d => d[key]);
    console.log('groupObj', groupObj);
    let arrGraph =[];
    for(let entry of groupObj) {
        const minMax = d3.extent(entry[1].map(d => Number(d['Площадь'])));
        arrGraph.push({labelX : entry[0], values : minMax});
     }
     console.log('arrGraph', arrGraph);
    return arrGraph;
}

function drawGraph(data, dataForm) {
    
    const keyX = dataForm.money.checked ? "Средняя зарплата" : "Административная единица";
    // создаем массив для построения графика
    let arrGraph = createArrGraph(data, keyX);
    if (keyX === "Средняя зарплата") {
        // Для годов - числовая сортировка
        arrGraph.sort((a, b) => a.labelX - b.labelX);
    }
    const svg = d3.select("svg")
    svg.selectAll('*').remove();

    // создаем словарь с атрибутами области вывода графика
    const attr_area = {
        width: parseFloat(svg.style('width')),
        height: parseFloat(svg.style('height')),
        marginX: 80,
        marginY: 80
    }
    const typeGraph = dataForm.graph.value;
    if (dataForm.maxP.checked && dataForm.minP.checked) {
        const [scX, scY] = createAxis(svg, arrGraph, attr_area, 2);
        createChart(svg, arrGraph, scX, scY, attr_area, 'red', 1, typeGraph)
        createChart(svg, arrGraph, scX, scY, attr_area, 'blue', 0, typeGraph)
    } else {
        const index = dataForm.maxP.checked ? 1 : 0;
        const [scX, scY] = createAxis(svg, arrGraph, attr_area, index);
        if (dataForm.maxP.checked || dataForm.minP.checked) {
            createChart(svg, arrGraph, scX, scY, attr_area, index === 0 ? 'blue' : 'red', index, typeGraph)
        } else {
            createChart(svg, arrGraph, scX, scY, attr_area, index === 0 ? 'blue' : 'red', 3, typeGraph)
        }
    }
}

function createAxis(svg, data, attr_area, index){
    // находим интервал значений, которые нужно отложить по оси OY 
    // максимальное и минимальное значение и максимальных высот по каждой стране
    let min = 0;
    let max = 0;
    if (index >= 2) {
        console.log(data)
        min = d3.extent(data.map(d => Number(d.values[0])))[0]; 
        max = d3.extent(data.map(d => Number(d.values[1])))[1];
        console.log(min,max)
    } else {
        [min, max] = d3.extent(data.map(d => Number(d.values[index])));
    }
    console.log(min,max)
    // функция интерполяции значений на оси
    // по оси ОХ текстовые значения
    const scaleX = d3.scaleBand()
                    .domain(data.map(d => d.labelX))
                    .range([0, attr_area.width - 2 * attr_area.marginX]);
                    
    const scaleY = d3.scaleLinear()
                    .domain([min * 0.95, max * 1.05 ])
                    .range([attr_area.height - 2 * attr_area.marginY, 0]);               
     
     // создание осей
     const axisX = d3.axisBottom(scaleX); // горизонтальная 
     const axisY = d3.axisLeft(scaleY); // вертикальная

     // отрисовка осей в SVG-элементе
     svg.append("g")
        .attr("transform", `translate(${attr_area.marginX}, 
                                      ${attr_area.height - attr_area.marginY})`)
        .call(axisX)
        .selectAll("text") // подписи на оси - наклонные
        .style("text-anchor", "end")
        .attr("dx", "-.8em")
        .attr("dy", ".15em")
        .attr("transform", d => "rotate(-20)");
    
    svg.append("g")
        .attr("transform", `translate(${attr_area.marginX}, ${attr_area.marginY})`)
        .call(axisY);
        
    return [scaleX, scaleY]
}


function createChart(svg, data, scaleX, scaleY, attr_area, color, index, typeGraph) {
    if (index != 3) {
        if (typeGraph == 0) {
            const r = 4;
            svg.selectAll(".dot")
            .data(data)
            .enter()
            .append("circle")
            .attr("r", color === 'red' ? r : r - 1)
            .attr("cx", d => scaleX(d.labelX) + scaleX.bandwidth() / 2)
            .attr("cy", d => scaleY(d.values[index]))
            .attr("transform", `translate(${attr_area.marginX}, ${attr_area.marginY})`)
            .style("fill", color)
        } else if (typeGraph == 1) {
            svg.selectAll(".bar")
            .data(data)
            .enter()
            .append("rect")
            .attr("x", d => index === 1 ?  scaleX(d.labelX) +  scaleX.bandwidth() * 0.05 : scaleX(d.labelX) + scaleX.bandwidth() * 0.25) 
            .attr("y", d => scaleY(d.values[index])) 
            .attr("width", scaleX.bandwidth() * 0.3) 
            .attr("height", d => Math.abs(scaleY.range()[0] - scaleY(d.values[index]))) // высота столбца (от 0 до значения)
            .attr("transform", `translate(${attr_area.marginX}, ${attr_area.marginY})`)
            .style("fill", color)
            .style("opacity", 0.8)
            .style("stroke", "none")
        } else {
            if (color == "red") {
                let lineF = d3.line()
                .x(d => scaleX(d.labelX) + scaleX.bandwidth() / 2)
                .y(d => scaleY(d.values[index]))
                .curve(d3.curveMonotoneX)
                svg.append("path")
                .datum(data)
                .attr("d", lineF)
                .attr("transform", `translate(${attr_area.marginX}, ${attr_area.marginY})`)
                .style("stroke-width", 2)
                .style("stroke", color)
            } else {
                let lineF = d3.line()
                .x(d => scaleX(d.labelX) + scaleX.bandwidth() / 2)
                .y(d => scaleY(d.values[index]) + 3)
                .curve(d3.curveMonotoneX)
                svg.append("path")
                .datum(data)
                .attr("d", lineF)
                .attr("transform", `translate(${attr_area.marginX}, ${attr_area.marginY})`)
                .style("stroke-width", 2)
                .style("stroke", color)
            }
        }
    }
}