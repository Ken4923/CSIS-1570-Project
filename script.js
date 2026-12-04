// Array 
const goats_facts = ["Steph Curry was born in Akron, Ohio, the same city as LeBron James", 
    "Steph Curry rates popcorn across NBA arenas on categories like freshness, butter, and crunch.",
    "Lionel Messi is named after a singer, his mother named him after Lionel Richie, her favorite artist. ",
    "Messi often points toward the sky after scoring to honor his grandmother, who passed away when he was 10.",
    "Nishida Yuji is married to fellow Japanese volleyball star Sarina Koga.",
    "Fans often compare Nishida underdog jump power to Haikyu!!, a manga he actually enjoys reading alongside shopping." ];

// Select HTML elements using DOM selectors
const randomBtn = document.querySelector("#random-btn");

const factOuput = document.querySelector("#fact-output");

// function to display random fact
function displayRandomFact()
{
    // Pick a random fact using built-in math functions
    const randomFact = Math.floor(Math.random() * goats_facts.length);

    // A loop that goes through the array to find and match the random selected
    let selectedFact ="";
    for (let i = 0; i < goats_facts.length; i++)
    {
        if (i === randomFact)
        {
            selectedFact = goats_facts[i];
        }
    }
    // Update the HTML element
    factOuput.textContent = selectedFact;
}

// Event listner on the button
randomBtn.addEventListener("click", displayRandomFact);