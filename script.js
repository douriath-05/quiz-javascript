let questions =[

    {
    text : 'Quelle est la bonne façon de déclarer une variable qui ne doit pas être réassignée ?', 

    choice:[ 'var','let', 'const' , 'int'] ,

    answer: 'const'

},

{
    text : 'Que retourne typeof "hello" ?', 

    choice:[ 'string','text', 'object' , 'char'] ,

    answer: 'string'

},


{
    text : 'Quelle méthode permet d\'ajouter un élément à la fin d`\'un tableau ?', 

    choice:[ 'push()','add()', 'append()' , 'insert()'] ,

    answer: 'push()'

},

{
    text : 'Quel symbole utilise-t-on pour les commentaires sur une seule ligne en JavaScript ?', 

    choice:[ '//','/* */', '#' , '--'] ,

    answer: '//'

},


 {
    text : 'Comment sélectionne-t-on un élément HTML par son id en JavaScript ?', 

    choice:[ `document.querySelector('#id')`,`document.getElement('id')`, `document.find('#id')` , `document.select(id') `] ,

    answer: `document.querySelector('#id')`

},



];

let currentIndex = 0 ;

let score = 0;

const quesText = document.querySelector('#question-text');

const choiCont = document.querySelector('#choice-container')

const btnNext = document.querySelector('#btn-next');

const showScore = document.querySelector('#score');


function selectFunc(event){
        const selected = event.target.textContent
         console.log(selected)
         
         const btnAll = choiCont.querySelectorAll('button');

         if(selected === questions[currentIndex].answer){
            event.target.classList.add('selected')
             score = score + 1
             showScore.textContent = score
         }
         else{
            event.target.classList.add('selected')
             showScore.textContent = score
         }

         btnAll.forEach(function(btn){
             btn.disabled = true
         });
     }

function displayQuestion (){
     quesText.textContent = questions[currentIndex].text;

     choiCont.textContent = "";

    const choices = questions[currentIndex].choice
    choices.forEach(function(choix){
        const button = document.createElement('button');
        button.textContent = `${choix}`;
        choiCont.appendChild(button)
        button.addEventListener('click',selectFunc)

});
}

btnNext.addEventListener('click' , showNext)

function showNext(){
    
    if(btnNext.textContent === "replay"){
        currentIndex = 0;
        score = 0;
        btnNext.textContent = "Next";
        showScore.textContent = "";
         displayQuestion();
    } else if(currentIndex < questions.length - 1) {

        currentIndex += 1 ;
        displayQuestion ()
    }
    else{
        quesText.textContent = "";
        choiCont.textContent ="";
        showScore.textContent =` votre score finale est ${score}`
        btnNext.textContent = "replay";
    }
}

displayQuestion();