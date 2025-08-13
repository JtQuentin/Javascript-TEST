/* 1­ (4pt) Create a new function "F31" which calls the previous function "F21" for each
line of the table "to_check". Display a relevant error message in the event of an
anomaly, indicating in particular the line number in error and the values of the
stations on the line. (see question n ° 4 and example of the anomaly table in the
annex). */
F31 = () => {
    const errors = [];
    for (let i = 0; i < to_verify.length; i++){
        if (!F21(to_verify[i])){
            errors.push({
                label: `Line ${i + 1} incorrect`,
                values: to_verify[i],
            });
        }
    }
    if (errors.length > 0){
        let html = '<table border="1" cellpadding="5">';
        for (let i = 0; i < errors.length; i++){
            html += `<tr><td>${errors[i].label}</td>`;
            for (let j = 0; j < errors[i].values.length; j++){
                html += `<td>${errors[i].values[j]}</td>`;
            }
            html += '</tr>';
        }
        html += '</table>';
        return html;
    }

}
/* 2­ (4pt) Repeat the previous operation with a "F32" function which processes each
column in the "checkbox" table. (see question n ° 4 and example of the anomaly
table in the annex). */
F32 = () => {
    const errors = [];
    for (let col = 0; col < to_verify.length; col++){
        let column = [];
        for (let row = 0; row < to_verify.length; row++){
            column.push(to_verify[row][col]);
        }
        if (!F21(column)){
            errors.push({
                label: `Column ${col + 1} incorrect`,
                values: column,
            });
        }
    }
    if (errors.length > 0){
        let html = '<table border="1" cellpadding="5">';
        for (let i = 0; i < errors.length; i++){
            html += `<tr><td>${errors[i].label}</td>`;
            for (let j = 0; j < errors[i].values.length; j++){
                html += `<td>${errors[i].values[j]}</td>`;
            }
            html += '</tr>';
        }
        html += '</table>';
        return html;
    } 
}
/* 3­ (4pt) Repeat the operation again with a function "F33" which deals with each
region of the table "checkbox". (see question n ° 4 and example of the anomaly
table in the annex) */
F33 = () => {
    const errors = [];
    let regionNumber = 1;
    for (let regionRow = 0; regionRow < to_verify.length; regionRow += 3){
        for (let regionCol = 0; regionCol < to_verify.length; regionCol += 3){
            let region = [];
            for (let row = regionRow; row < regionRow + 3; row++){
                for (let col = regionCol; col < regionCol + 3; col++){
                    region.push(to_verify[row][col]);
                }
            }
            if(!F21(region)){
                errors.push({
                    label: `Region ${regionNumber} incorrect:`,
                    values: region
                });
            }
            regionNumber++;
        }
    }
    if (errors.length > 0){
        let html = '<table border="1" cellpadding="5">';
        for (let i = 0; i < errors.length; i++){
            html += `<tr><td>${errors[i].label}</td>`;
            for (let j = 0; j < errors[i].values.length; j++){
                html += `<td>${errors[i].values[j]}</td>`;
            }
            html += '</tr>';
        }
        html += '</table>';
        return html;
    } 
}