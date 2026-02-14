const main = document.querySelector('main');

let counter = 1;
let arrOFTasks = [];
let arrOFHistory = [];

const STATUS = {
    ACTIVE: 'active',
    EDITED: 'edited',
    DELETED: 'deleted',
    CREATED: 'create',
};



function renderPage() {
    counter = localStorage.getItem('counter')? Number(localStorage.getItem('counter')): 0;
    let tasks = localStorage.getItem('tasks')
    console.dir(tasks);
    
    let history = localStorage.getItem('history')
    console.log(tasks);

    if (tasks === null || tasks === '[]') {
        // counter = 0;

        let tasks = document.querySelector('.task ul');
        // let addTotask = document.createElement('li');
        // addTotask.innerHTML = 'add to first Task'
        // tasks.append(addTotask)

    } 
    else if (tasks !== null) {

        // counter = localStorage.getItem('counter')
        arrOFTasks = JSON.parse(tasks);

        let tasksDOM = document.querySelector('.task ul');

        arrOFTasks.forEach(item => {
            let addTotask = createElement(item)
            tasksDOM.append(addTotask)

        })

    }
    if (history === null || history === '[]') {

        // counter = 0;
        let history = document.querySelector('.history ul');
        // let addToHistory = document.createElement('li');
        // addToHistory.innerHTML = 'waiting for your tasks...'
        // history.append(addToHistory)
    }
    else if (history !== null) {

        // counter = localStorage.getItem('counter')

        arrOFHistory = JSON.parse(history);
        arrOFHistory.forEach(element => {

            let blockHistory = document.querySelector('.history ul');
            let addToHistory = createElement(element);
            blockHistory.append(addToHistory)

        })
    }

}
renderPage()

main.addEventListener('click', (e) => {
    e.preventDefault();
    if (e.target.id === 'btn') {


        let inputValue = document.querySelector('input').value;
        if (inputValue === '' || inputValue === null || inputValue === undefined) {
            inputValue = 'Uppss...empty task. Discribe me!';
        }
        // console.log(inputValue);
        let time = new Date();
        let hours = time.getHours() < 10 ? '0' + time.getHours() : time.getHours();
        let min = time.getMinutes() < 10 ? '0' + time.getMinutes() : time.getMinutes();
        // console.log(time);

        let tasksObj = {
            id: `${counter}`,
            text: `${inputValue}`,
            timeCreate: `${hours}:${min}`,
            status: STATUS.CREATED,
        }
        // console.log(tasksObj);
        arrOFTasks.push(tasksObj);
        setDataLS('tasks', arrOFTasks)

        let tasks = document.querySelector('.task ul');

        let addTotask = createElement(tasksObj)
        tasks.prepend(addTotask);


        let historyObj = {
            id: `${tasksObj.id}`,
            text: `${tasksObj.text}`,
            timeCreate: `${tasksObj.timeCreate}`,
            status: STATUS.CREATED,
        }

        arrOFHistory.push(historyObj);
        localStorage.setItem('history', JSON.stringify(arrOFHistory));

        let history = document.querySelector('.history ul');

        let addToHistory = createElement(historyObj)
        history.prepend(addToHistory)

        counter++;
        setDataLS('counter', counter)


    }
    else if (e.target.id === 'change') {
        // console.log(e);
        

        let closestLi = e.target.closest('li');
        let changeText = closestLi.querySelector('textarea');
        if (changeText.value === '' || changeText.value === null || changeText.value === undefined) {
            changeText.value = 'Uppss...empty task. Discribe me!';
        }

        let parseTask = getDataLS('tasks')

        parseTask.forEach(task => {
            if (closestLi.id === task.id) {
                task.text = changeText.value;
                task.status = STATUS.EDITED;
                // console.log(task.text);

                closestLi.innerHTML = `<p>${task.timeCreate}</p> <p>${changeText.value}</p> <p>${task.status}</p>`


                closestLi.classList.remove('active')
                closestLi.classList.add('edit')

                setDataLS('tasks', parseTask)

            }
            let parseChangeTaskHistory = getDataLS('history')


            parseChangeTaskHistory.forEach(itemOfHistory => {
                if (closestLi.id === itemOfHistory.id) {

                    itemOfHistory.text = changeText.value;
                    itemOfHistory.status = STATUS.EDITED;

                    let currLiforHistory = document.querySelector(`.history ul li[id='${itemOfHistory.id}']`)
                    console.log(currLiforHistory);


                    if (currLiforHistory) {
                        currLiforHistory.innerHTML = `<p>${itemOfHistory.timeCreate}</p> <p>${changeText.value}</p> <p>${STATUS.EDITED}</p>`
                        currLiforHistory.classList.remove('active')
                        currLiforHistory.classList.add('edit')
                    }
                    setDataLS('history', parseChangeTaskHistory)

                }
            })

        })


    }
    else if (e.target.classList.contains('btnClear')) {
        console.log(e);


        let closestDiv = e.target.closest('.task') || e.target.closest('.history')
        console.log(closestDiv);

        if (closestDiv.classList.contains('task')) {
            arrOFTasks = []
            setDataLS('tasks', arrOFTasks)
            let clearDisplay = document.querySelector('.task ul');
            clearDisplay.innerHTML = ''
        } else if (closestDiv.classList.contains('history')) {
            arrOFHistory = []
            setDataLS('history', arrOFHistory)
            let clearDisplay = document.querySelector('.history ul');
            clearDisplay.innerHTML = '';
        }
    }

    else if (e.target.closest('.task') && e.target.tagName !== 'BUTTON') {

        console.log('im here');
        let parseChangeTask = getDataLS('tasks')
        console.log(parseChangeTask);
        

        parseChangeTask.forEach((task, i) => {
            if (task.id === e.target.id) {
                let existTextArea = document.querySelector('.textarea');
                console.log(existTextArea);

                let tempTextArea = existTextArea.cloneNode(true);
                // console.log(tempTextArea);
                let currLi = e.target.closest('li');

                currLi.append(tempTextArea)
                tempTextArea.classList.remove('hidden');

                if (currLi.querySelectorAll('.textarea').length > 1) {
                    currLi.removeChild(tempTextArea)
                }

            }
        });



    }


})


let tasksDOM = document.querySelector('.task')
// console.log(tasksDOM);
tasksDOM.addEventListener('contextmenu', (e) => {

    e.preventDefault()

    let closestLi = e.target.closest('li');
    // console.log(closestLi);
    let taskId = closestLi.id;
    console.log(taskId);


    let changeText = closestLi.querySelector('textarea');
    let parseTask = getDataLS('tasks')
    let textForHistory = ''

    parseTask.forEach((task, i) => {
        if (taskId === task.id) {
            textForHistory = task.text;
            parseTask.splice(i, 1)


        }
    })




    let time = new Date();
    let hours = time.getHours() < 10 ? '0' + time.getHours() : time.getHours();
    let min = time.getMinutes() < 10 ? '0' + time.getMinutes() : time.getMinutes();
    let objforHistory = {
        id: taskId,
        text: textForHistory,
        timeCreate: `${hours}:${min}`,
        status: 'deleted',
    }
    arrOFHistory.push(objforHistory);
    setDataLS('history', arrOFHistory)

let addToHistory = createElement(objforHistory)

    let history = document.querySelector('.history ul');
    history.prepend(addToHistory)

    setDataLS('tasks', parseTask)
    closestLi.remove()

})



function setDataLS(key, item) {
    item = JSON.stringify(item);
    localStorage.setItem(key, item)
}
function getDataLS(key) {
    let item = localStorage.getItem(key)
    item = JSON.parse(item);
    return item
}
function deleteDataLS(key) {
    localStorage.removeItem(key)
}

function createElement(obj) {
    let listItem = document.createElement('li');
    listItem.id = obj.id;
    if (obj.status === STATUS.CREATED) {
        listItem.classList.add('active')
    } else if (obj.status === STATUS.EDITED) {
        listItem.classList.add('edit')
    } else if (obj.status === STATUS.DELETED) {
        listItem.classList.add('delete')
    }
    listItem.innerHTML = `<p>${obj.timeCreate}</p> <p>${obj.text}</p> <p>${obj.status}</p>`;
    return listItem;
}

