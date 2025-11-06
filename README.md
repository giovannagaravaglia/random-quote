# Random Advice Generator

![Project Badge](https://img.shields.io/badge/Project-JavaScript-blue) ![License Badge](https://img.shields.io/badge/License-MIT-green)

A **vanilla JavaScript project** that fetches and displays random advice from a public API. Users can generate new advice with a button click, see the author and tags, and copy the advice to their clipboard.

![Demo GIF](demo.gif) *(replace with your own GIF or screenshot)*

---

## Table of Contents

- [Demo](#demo)
- [Features](#features)
- [Technologies](#technologies)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Code Example](#code-example)
- [Future Improvements](#future-improvements)
- [License](#license)

---

## Demo

Live demo: [View Here](#) *(replace with actual hosted link)*

---

## Features

- Fetch random advice from a public API.
- Display advice text, author, and associated tags.
- Generate a new advice with a button click.
- Copy advice text to clipboard.
- Automatically capitalize the first letter of the advice.
- Responsive and mobile-friendly layout.

---

## Technologies

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

- HTML5  
- CSS3  
- JavaScript (Vanilla)  
- Fetch API for data fetching  
- Clipboard API

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/giovannagaravaglia/random-quote
.git
```

2. Open the project folder.  
3. Open `index.html` in a web browser.  

No server is required — the project runs entirely on the client-side.

---

## Usage

1. Click the **“Generate Advice”** button to fetch a new random advice.  
2. The advice text, author, and tags will update automatically.  
3. Click the **“Copy”** button to copy the current advice to your clipboard.

---

## Project Structure

```
random-advice-generator/
│
├─ index.html       # Main HTML structure
├─ style.css        # Styling and layout
├─ script.js        # JavaScript logic (fetch, display, copy)
├─ demo.gif         # Optional GIF showing project in action
└─ README.md        # Project documentation
```

---

## Code Example

**Generate Random Advice:**

```js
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
```

**Copy Advice to Clipboard:**

```js
share.addEventListener('click', ()=>{
    navigator.clipboard.writeText(advice.textContent)

    .then(()=>{
        share.textContent = 'Copied!'
        setTimeout(() => btnCopy.textContent = 'Copy', 2000)
    })

    .catch(err => console.error('Error copying:', err));
})

```

---

## Future Improvements

- Add smooth animations when the advice changes.  
- Implement filtering advice by tag or author.  
- Store favorite advice using `localStorage`.  
- Enhance UI with a modern, responsive design.  
- Dark/light mode toggle.  
- Make it a Progressive Web App (PWA) for offline use.

---

## License

This project is licensed under the [MIT License](LICENSE).