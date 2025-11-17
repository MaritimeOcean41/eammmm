var URL_PARAMS;
var exam, num, time;
var prms = [];
var questions = [];
var haveEstrang = false;

var runTimer = false;

function toggle_popup(popup) {
    let popup_parent = document.querySelector('section.popups');
    var popup = popup_parent.querySelector(`div.${popup}`);
    popup_parent.classList.toggle('show');
    popup.classList.toggle('show');
    runTimer = false;
}
function hide_all() {
    let popup_parent = document.querySelector('section.popups');
    var popups = popup_parent.querySelectorAll('div.pop');
    popup_parent.classList.remove('show');
    popups.forEach(pop => {
        pop.classList.remove('show');
    });
}
function finish_exam(reas) {
    toggle_popup('finish_' + reas);
    runTimer = false;
}
function continue_exam(run) {
    hide_all();
    if(run) runTimer = true;
    console.log(questions);
}

function start_timer() {
    let timerDOM = document.querySelector('li.timer');
    var timeSplit = time.split(":");
    var secTime = (Number(timeSplit[0])*60)+(Number(timeSplit[1]));
    //var msTime = (Number(timeSplit[0])*60*1000)+(Number(timeSplit[1])*1000);
    setInterval(() => {
        if(runTimer) secTime -= 1;
        if(secTime <= 0) {
            secTime = 0; // Não permitie que continue o tempo
            if(runTimer) finish_exam('timer');
        }
        var deltaMinuto = Math.floor(secTime/60);
        var deltaSegundo = Math.floor(secTime - (deltaMinuto*60));
        var preencheMin = '';
        var preencheSeg = '';
        if(deltaMinuto < 10) {
            preencheMin = '0';
        }
        if(deltaSegundo < 10) {
            preencheSeg = '0';
        }
        timerDOM.innerHTML = preencheMin + deltaMinuto + ':' + preencheSeg + deltaSegundo; 
    }, 1000)
}

function show_exam(title, index, year, discipline, context, files, altIntro, alts) { // Eu de verdade não faço ideia como isso funcionou de primeria praticamente, não, não irei comentar esse código, ele é todo feito com gambiarra e é bem tosco, me recuso!
    let examDOM = document.querySelector('div.exam');
    let questionDOM = document.createElement('div');
    questionDOM.classList.add('question');
    questionDOM.classList.add(`${discipline}-${year}-${index}`);
    let qimageDOM = '';
    if(files.length >= 1) {
        files.forEach(file => {
            qimageDOM += `<img src="${file}">`
        });
    };
    let alternativesDOM = '';
    alts.forEach(alt => {
        var altText = '';
        if(alt.file == null) {
            altText = alt.text;
        } else {
            altText = `<img src="${alt.file}">`;
        }
        alternativesDOM += `
            <input name="${discipline}-${year}-${index}" id="${discipline}-${year}-${index}-${alt.letter}" type="radio" value="${alt.isCorrect}">
            <label for="${discipline}-${year}-${index}-${alt.letter}" class="altText">${altText}</label><br>
        `
    });
    questionDOM.innerHTML = `
    <a class="title">${title}</a>
    <a class="context">${context}</a>
    ${qimageDOM}
    <a class="altIntro">${altIntro}</a>
    <div class="alternatives">
        ${alternativesDOM}
    </div>`;

    examDOM.append(questionDOM);
}

function generate() {
    prms = prms.reverse(); // Gambiarra para corrigir ""erro"" onde a língua estrangeira era lida apenas no final e por isso o valor de 'k' não atualiza a tempo
    fetch(`https://localhost/db/${exam}.json`)
        .then(response => response.json())
        .then(file_list => {
            var k = 0; // Arrumar números de questões além da língua estrangeira
            prms.forEach(p => {
                // Feito para a língua estrangeira do ENEM
                if(file_list[p][1] == null) {
                    getQuest(`https://localhost/db/${exam}/${file_list[p][0]}`, (num / (prms.length - k)));
                } else {
                    haveEstrang = true;
                    getQuest(`https://localhost/db/${exam}/${file_list[p][0]}`, file_list[p][1]);
                    k++;
                }
            });
        })
        .catch(error => {
            console.log(error);
        })
}

function getQuest(file_path, n) {
    fetch(file_path)
        .then(response => response.json())
        .then(data => {
            for(let j = 0; j < n; j++) {
                var qNum = Math.floor(Math.random()*data.length);
                show_exam(data[qNum].title,data[qNum].index,data[qNum].year,data[qNum].discipline,data[qNum].context,data[qNum].files,data[qNum].alternativesIntroduction,data[qNum].alternatives);
                questions.push(`${data[qNum].discipline}-${data[qNum].year}-${data[qNum].index}`)
            }
        });

    start_timer();
}

function corrigir() {
    var certas = 0;
    var q = num;
    questions.forEach(quest => {
        var questionDOM = document.querySelector(`div.question.${quest}`);
        var answerDOM = document.querySelector(`input[name="${quest}"]:checked`);
        if(answerDOM.value == 'true') {
            questionDOM.classList.add('correto');
            certas++;
        } else {questionDOM.classList.add('errado');} 
        console.log(answerDOM.value);
    });
    if(haveEstrang) q += 5;

    alert(certas + '/' + q);
}

window.addEventListener('load', (e) => {
    URL_PARAMS = new URLSearchParams(window.location.search);
    exam = URL_PARAMS.get('exam');
    time = URL_PARAMS.get('time');
    num = URL_PARAMS.get('num');
    //alert(exam,time,num);

    for(let i = 0; i < URL_PARAMS.size; i++) {
        var p = URL_PARAMS.get(i);
        if(p == 'true') prms.push(i);
        if(!isNaN(+p) && p !== null) prms.push(+p);
    }
    generate()
});

let submit_finish = document.querySelector('div.submit > button.finish');
submit_finish.addEventListener('click', () => {
    finish_exam('sure');
    corrigir();
});
let submit_pause = document.querySelector('div.submit > button.pause');
let pause_icon = submit_pause.querySelector('span');
submit_pause.addEventListener('click', () => {
    if(pause_icon.textContent == 'pause') pause_icon.textContent = 'play_arrow';
    else if(pause_icon.textContent == 'play_arrow') pause_icon.textContent = 'pause';
    runTimer = !runTimer;
});
let continue_buttons = document.querySelectorAll('button#continue');
continue_buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        var run = false;
        if(btn.className) run = true;
        continue_exam(run);
    })
});
let back_buttons = document.querySelectorAll('button#back');
back_buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        window.location.href = '/templates/chat';
    })
});