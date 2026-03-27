/*формируем массив для сортировки по двум уровням вида 
  [
    {column: номер столбца, по которому осуществляется сортировка, 
     direction: порядок сортировки (true по убыванию, false по возрастанию)
    }, 
    ...
   ]
*/
const createSortArr = (data) => {
    let sortArr = [];
    const sortSelects = data.getElementsByTagName('select');
    
    for (const item of sortSelects) {
       // получаем номер выбранной опции
        const keySort = item.value;
        if (keySort == 0) {
            break;
        }
        // получаем порядок сортировки очередного уровня
        // имя флажка сформировано как имя поля SELECT и слова Desc
        const desc = document.getElementById(item.id + 'Desc').checked;
        sortArr.push(
          {column: keySort - 1, 
           direction: desc}
        ); 
    }
    return sortArr; 
};
const testTypeValue = (val) => {
    return !isNaN(val) && !isNaN(parseFloat(val)) && isFinite(val);
};
const sortTable = (idTable, formData) => {
    
    // формируем управляющий массив для сортировки
    const sortArr = createSortArr(formData);
    
    let table = document.getElementById(idTable);
 
    const rowData = Array.from(table.rows);
    if (sortArr.length != 0) {
        const tempRowData = [...rowData];
        const headerRow = tempRowData.shift();
        tempRowData.sort((first, second) => {
            for (let { column, direction } of sortArr) {
                let comparison;
                if (testTypeValue(first.cells[column].textContent) && testTypeValue(second.cells[column].textContent)) {
                    const firstCell = Number(first.cells[column].textContent);
                    const secondCell = Number(second.cells[column].textContent);
                    comparison = (firstCell - secondCell) != 0 ? (firstCell - secondCell)/(Math.abs(firstCell - secondCell)) : 0;

                } else {

                    const firstCell = first.cells[column].innerHTML;
                    const secondCell = second.cells[column].innerHTML;
                    comparison = firstCell.localeCompare(secondCell);

                }
                if (comparison !== 0) {
                    return (direction ? -comparison : comparison);
                }
            }
            return 0; 
        });

            table.querySelector('tbody').remove();
            table.append(headerRow);
            
            let tbody = document.createElement('tbody');
            tempRowData.forEach(item => {
                tbody.append(item);
            });
            table.append(tbody);
    } else {
        filterTable([...cities],idTable, document.getElementById('filter'));
    }
    
}

const clearSort = (data, idTable, dataFormSort) => {
    
    dataFormSort.reset();
    const selects = dataFormSort.getElementsByTagName('select');
    for (let i = 0; i < selects.length; i++) {
        if (i != 0) {
            selects[i].disabled = true;
        }
    }
    filterTable([...data],idTable, document.getElementById('filter'));
}