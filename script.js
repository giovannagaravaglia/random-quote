let advice = document.querySelector('.advice');
let author = document.querySelector('.author');
let firstTopic = document.querySelector('.topic1')
let secondTopic = document.querySelector('.topic2');
let btn = document.querySelector ('.regroup')
let share = document.querySelector ('.share')



function adviceGenerator (){

    
    fetch(
        "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/3-javascript/challenges/group_1/data/random-quotes.json"
      )
        .then((response) => response.json())
        .then((data) => {

            const randomQuote = data[Math.floor(Math.random() * data.length)];

            author.textContent = randomQuote.author;
            advice.textContent = `"${randomQuote.quote}"`;
            const tag = randomQuote.tags[0]; // pega a palavra
            firstTopic.textContent = tag.charAt(0).toUpperCase() + tag.slice(1);
            const tagg = randomQuote.tags[1]; // pega a palavra
            secondTopic.textContent = tagg.charAt(0).toUpperCase() + tag.slice(1);
            
        })
        .catch((error) => {
            console.log('erro')
        });
}



adviceGenerator ();

btn.addEventListener('click', adviceGenerator)
share.addEventListener('click', ()=>{
    navigator.clipboard.writeText(advice.textContent)

    .then(()=>{
        share.textContent = 'Copied!'
        setTimeout(() => btnCopy.textContent = 'Copy', 2000)
    })

    .catch(err => console.error('Error copying:', err));
})


