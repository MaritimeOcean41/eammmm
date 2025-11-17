//import { rotate } from './animate.js'

let sm_button = document.querySelector('span.show_more');
sm_button.addEventListener('click', (e) => {
    var parent_div = document.querySelector(`div.exam#${sm_button.id}`)
    parent_div.classList.toggle('show')
    //showhide(parent_div);
    //rotate(sm_button);
});

let start_button = document.querySelector('span.start_exam');
start_button.addEventListener('click', (e) => {
    var option_itens = document.querySelectorAll(`div.option#${start_button.id} > div.item`);
    const EXAM_URL = `/templates/exam/index.html`;
    var values = new URLSearchParams();
    var i = 0;
    values.append('exam', start_button.id)
    option_itens.forEach(opt => {
        var inp = opt.querySelector('input, select');
        var inpVal = inp.value;
        if(inp.id == 'check') {
            inpVal = inp.checked;
            values.append(i,inpVal);
        } else if(inp.id == 'num') {
            values.append('num',inpVal);        
        } else if(inp.id == 'time') {
            values.append('time',inpVal);        
        } else {
            values.append(i,inpVal);
        }
        i++;
    });
    var finalUrl = (EXAM_URL + '?' + values.toString());
    window.location.href = finalUrl;
});