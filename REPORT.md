1. What feature did you build, and what does it do?
I built a random fact generator button on my home page that displays fun facts about my favorite athletes. Two facts each about Lionel Messi, Steph Curry, and Yuji Nishida. When clicked, it uses JavaScript's built-in Math functions to pick a random index, loops through my array to match that item, and updates the page text safely.

2. Which line of your JavaScript was hardest to get working, and how did you figure it out?
The hardest line to get working was const randomFact = Math.floor(Math.random() * goats_facts.length); along with remembering exact JavaScript syntax like document.querySelector and addEventListener, since I am still getting used to JS. It has some similarities with C++ and that kind of helps. While the overall logic was straightforward, testing my code in the browser DevTools Console and double-checking syntax rules helped me get everything working cleanly

3. How many accessibility errors did your audit find, and what were the most common?
The audit found around 4 errors across my pages, and the most common issue was insufficient color contrast. Specifically, the default blue and visited purple colors on my 'Read more' and 'Source' links did not have enough contrast against my dark background.

4. What did you change about your site that you would not have thought to change without running
the audit?
Without running the audit, I would not have thought to explicitly style the :visited state of my links or add custom :focus-visible outlines for keyboard navigation. I assumed styling regular links was enough, so seeing how visited purple links ruined color contrast on a dark theme—and making my 'Read more' links more descriptive for screen readers—was a really useful catch.
