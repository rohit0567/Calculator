let input = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button'); 

let string = "";
let arr = Array.from (buttons);
arr.forEach(button =>{
    button.addEventListener('click',(e)=>{
        if(e.target.innerHTML == '='){
            string = eval(string);
            input.value =string;
        }
        else if (e.target.innerText == 'AC'){
            string = "" ;
            input.value = string;
        }
        else if(e.target.innerText == 'DEL') {
            string = string.substring(0, string.length-1);
            input.value = string; 
        }
        else{
            string += e.target.innerHTML;
        input.value = string;
        }
    })
})
/* ---------- KEYBOARD SUPPORT ---------- */
document.addEventListener('keydown', (e) => {
    let key = e.key;

    // Numbers
    if (!isNaN(key)) {
        handleInput(key);
    }

    // Operators
    else if (key === '+' || key === '-' || key === '*' || key === '/' || key === '.') {
        handleInput(key);
    }

    // Enter = Equal
    else if (key === 'Enter') {
        handleEqual();
    }

    // Backspace = DEL
    else if (key === 'Backspace') {
        handleDelete();
    }

    // Escape = AC
    else if (key === 'Escape') {
        handleClear();
    }
});

/* ---------- FUNCTIONS ---------- */
function handleInput(value) {
    string += value;
    input.value = string;
}

function handleEqual() {
    try {
        string = eval(string);
        input.value = string;
    } catch {
        input.value = "Error";
        string = "";
    }
}

function handleDelete() {
    string = string.slice(0, -1);
    input.value = string;
}

function handleClear() {
    string = "";
    input.value = "";
}
