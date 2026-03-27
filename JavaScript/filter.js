const correspond = {
    "Название": "name",
    "Возраст города": ["beginAge","endAge"],
    "Климат": "climat",
    "Высота над морем, м": ["beginHeight","endHeight"],
    "Площадь": ["beginSquare", "endSquare"],
    "Численность населения": ["beginPopulation", "endPopulation"],
    "Административная единица": "administrativeUnit",
    "Средняя зарплата": ["beginMoney", "endMoney"],
    "Индекс стоимости жизни": ["beginIndex", "endIndex"],
    'Преобладающие сферы экономики': 'economics',
    'Диалект': 'language',
    'Достопримечательности': 'places'
};

const dataFilter = (dataForm) => {
    
    let dictFilter = {};

    // перебираем все элементы формы с фильтрами
    Array.from(dataForm.elements).forEach(item => {
        console.log(item);
        let valInput = item.value;

        if (item.type === "text") {
            valInput = valInput.toLowerCase();
        } else if (item.type === "number" && valInput != '') {
            valInput = Number(valInput);
        } else if (valInput === "" && item.id.includes('begin')) {
            valInput = -Infinity;
        } else if (valInput === "" && item.id.includes('end')) {
            valInput = Infinity;
        }
        dictFilter[item.id] = valInput;
    });       
    console.log(dictFilter);
    return dictFilter;
}

const filterTable = (data, idTable, dataForm) =>{
    
    const datafilter = dataFilter(dataForm);
    let tableFilter = data.filter(item => {
            let result = true;
                Object.entries(item).map(([key, val]) => {
                    console.log(key,val,!isNaN(val) && !isNaN(parseFloat(val)) && isFinite(val));
                    result &&= (typeof val == 'string') ? true : false;
                    result &&= (!isNaN(val) && !isNaN(parseFloat(val)) && isFinite(val)) ? (datafilter[correspond[key][0]]) <= val && val <= (datafilter[correspond[key][1]]) : val.toLowerCase().includes(datafilter[correspond[key]]);

                });
            return result;
        });
    clearTable(idTable);
    if (tableFilter.length == 0) {
        tableFilter = [];
        let temp = {};
        Object.keys(data[0]).forEach(element => {
            temp[element] = null;
        });
        tableFilter.push(temp);
    }
    createTable(tableFilter, idTable);
}

const clearFilter = (data, idTable, dataForm) => {
    clearTable(idTable);
    createTable(data, idTable);
    dataForm.reset();
}