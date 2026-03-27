
const createTable = (data, idTable) => {
    if (data.length != 0) {
        const table = document.getElementById(idTable);
        const header = Object.keys(data[0]);
    
        /* создание шапки таблицы */
        const headerRow = createHeaderRow(header);
        table.append(headerRow);
        
        /* создание тела таблицы */
        let nullRow = true;
        Object.keys(data[0]).forEach(key => {
            if (data[0][key] != null) {
                nullRow = false;
            }
        });
        if (!nullRow) {
            const bodyRows = createBodyRows(data);
            table.append(bodyRows);  
        }
        
    }
};

const createHeaderRow = (headers) => {
    const tr = document.createElement('tr');
    headers.forEach(header => {
        const th = document.createElement('th');
        th.innerHTML = header;
        tr.append(th);
    });
    return tr;
};

const createBodyRows = (data) => {
    const tbody = document.createElement('tbody');
    data.forEach(dataElem => {
        let tr = document.createElement('tr');
        console.log(dataElem);
        for (let key in dataElem) {
            let td = document.createElement('td');
            td.textContent = dataElem[key];
            tr.appendChild(td);
        }
        tbody.appendChild(tr);
    }); 
    return tbody;
}

const clearTable = (idTable) => {
    const table = document.getElementById(idTable);
    Array.from(table.rows).forEach(row => {
        row.remove();
    });
    if (document.querySelector('tbody') != null) {
       document.querySelector('tbody').remove(); 
    }
} 