// 1­ (1pt) In this script, create a "to_verify" JAVASCRIPT table of 9 boxes out of 9.
const to_verify = new Array(9);
for (let i = 0; i < to_verify.length; i++){
    to_verify[i] = new Array(9);
};
/* 2­ (4pt) Insert a JAVASCRIPT "F11" function allowing you to read the table which
has been provided to you (table_digits, 1 dimension) and to transfer it to the table
defined in 1 ("to_check", 2 dimensions). */
F11 = table_digits => {
    for (let row = 0; row < table_digits.length; row++) {
        let numbers = table_digits[row].split(' ');
        
        for (let col = 0; col < table_digits.length; col++) {
            to_verify[row][col] = parseInt(numbers[col], 10);
        };
    };
};
/* 3­ (3pt) Then insert a function "F12" allowing to display the content of the table "to
be verified", in the form of an HTML table (9x9). */
F12 = () => {
    let html = '<p>Table to check :<p>';
    html += '<table border="1" cellpadding="15">';
    for (let row = 0; row < to_verify.length; row++){
        html += '<tr>';
        
        for (let col = 0; col < to_verify.length; col++){
            html += '<td>' + to_verify[row][col] + '</td>';
        };
        html += '</tr>';
    };
    html += '</table>';
    return html;
};