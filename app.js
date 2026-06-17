// window.addEventListener("DOMContentLoaded", FetchData)

// function FetchData() {
//     const response = await fetch("https://api.adviceslip.com/advice")
//     console.log(response.json());
// }

// const getAdvice = async () => {
//     const response = await fetch("https://api.adviceslip.com/advice");
//     const data = await response.json();
//     console.log(data.slip.advice);
// }


window.addEventListener("DOMContentLoaded", fetchData);

const ad_title = document.querySelector("#ad-id");
const ad_body = document.querySelector("#ad-text");
const dice = document.querySelector("#dice");
async function fetchData() {
    const response = await fetch("https://api.adviceslip.com/advice");
    const json = await response.json();
    console.log(json);
    ad_title.innerText = `Advice ${json.slip.id}`;  
    ad_body.innerText = `:${json.slip.advice}`;
}
dice.addEventListener("click", fetchData);







// const ad_title = document.querySelector("#ad-id");
// const ad_body = document.querySelector("#ad-text");
// const dice = document.querySelector("#dice");

// async function fetchAdvice(){
//     dice.disabled = true;
//     try{
//         const response = await fetch(`https://api.adviceslip.com/advice?t=${Date.now()}`);
//         const data = await response.json();
        
//         ad_title.innerText = `Advice ${data.slip.id}`;
//         ad_body.innerText = `"${data.slip.advice}"`;
//     } catch (error) {
//         console.error
// }