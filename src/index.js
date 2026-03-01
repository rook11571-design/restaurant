import "./styles.css";
import home from './home.js';
import menu from './menu.js';
import contact from './contact.js';

const container = document.querySelector('#content');
container.classList.add('home');
document.addEventListener('DOMContentLoaded', () => {
    const homeContainer = document.createElement('div');
    homeContainer.id = 'home-container';
    const headingContainer = document.createElement('div');
    headingContainer.classList.add('heading-container');
    const heading = document.createElement('div');
    const h1 = document.createElement('h1');
    heading.classList.add('heading');
    h1.textContent = "Beary's Breakfast Bar";

    heading.appendChild(h1);
    headingContainer.appendChild(heading);
    //heading

    const reviewOuter = document.createElement('div');
    reviewOuter.classList.add('comb-outer');
    const reviewInner = document.createElement('div');
    reviewInner.classList.add('comb-inner');
    const pReview = document.createElement('p');
    pReview.classList.add('review');
    pReview.textContent = "Beary's has the best porridge! The atmosphere and customer service make you feel like you are sitting in the middle of the woods, eating like a bear! This is exactly the kind of place that I like to return to again and again.";
    const pCustomer = document.createElement('p');
    pCustomer.textContent = "Goldilocks";
    pCustomer.classList.add('customer');

    reviewInner.appendChild(pReview);
    reviewInner.appendChild(pCustomer);
    reviewOuter.appendChild(reviewInner);
    //review    

    const infoHourOuter = document.createElement('div');
    infoHourOuter.classList.add('comb-outer');
    infoHourOuter.classList.add('info-hour-outer')
    const infoHourInner = document.createElement('div');
    infoHourInner.classList.add('comb-inner');
    infoHourInner.classList.add('info-hour-inner');

    const hour = document.createElement('h3');
    hour.textContent = 'Hours';
    const pSun = document.createElement('p');
    pSun.textContent = "Sunday: 8am - 8pm";
    const pMon = document.createElement('p');
    pMon.textContent = "Monday: 6am - 6pm";
    const pTue = document.createElement('p');
    pTue.textContent = "Tuesday: 6am - 6pm";
    const pWed = document.createElement('p');
    pWed.textContent = "Wednesday: 6am - 6pm";
    const pThu = document.createElement('p');
    pThu.textContent = "Thursday: 6am - 10pm";
    const pFri = document.createElement('p');
    pFri.textContent = "Friday: 6am - 10pm";
    const pSat = document.createElement('p');
    pSat.textContent = "Saturday: 8am - 10pm";

    infoHourInner.appendChild(hour);
    infoHourInner.appendChild(pSun);
    infoHourInner.appendChild(pMon);
    infoHourInner.appendChild(pTue);
    infoHourInner.appendChild(pWed);
    infoHourInner.appendChild(pThu);
    infoHourInner.appendChild(pFri);
    infoHourInner.appendChild(pSat);
    infoHourOuter.appendChild(infoHourInner);
    //hour

    const infoLocationOuter = document.createElement('div');
    infoLocationOuter.classList.add('comb-outer');
    infoLocationOuter.classList.add('info-location-outer');
    const infoLocationInner = document.createElement('div');
    infoLocationInner.classList.add('comb-inner');
    infoLocationInner.classList.add('info-location-inner');

    const location = document.createElement('h3');
    location.textContent="Location";
    const pLocation = document.createElement('p');
    pLocation.textContent = "123 Forest Drive, Forestville, Maine";
    infoLocationInner.appendChild(location);
    infoLocationInner.appendChild(pLocation);
    infoLocationOuter.appendChild(infoLocationInner);

    homeContainer.appendChild(headingContainer);
    homeContainer.appendChild(reviewOuter);
    homeContainer.appendChild(infoHourOuter);
    homeContainer.appendChild(infoLocationOuter);
    container.appendChild(homeContainer);
})
const homeBtn = document.querySelector('#home');
const menuBtn = document.querySelector('#menu');
const contactBtn = document.querySelector('#contact');

homeBtn.addEventListener('click', () => home());
menuBtn.addEventListener('click', () => menu());
contactBtn.addEventListener('click', () => contact());

console.log('testing');