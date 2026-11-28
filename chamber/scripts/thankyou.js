const params = new URLSearchParams(window.location.search);

const outName = document.querySelector('#out-name');
const outEmail = document.querySelector('#out-email');
const outPhone = document.querySelector('#out-phone');
const outBusiness = document.querySelector('#out-business');
const outTime = document.querySelector('#out-time');

const firstName = params.get('fname');
const lastName = params.get('lname');
const email = params.get('email');
const phone = params.get('phone');
const business = params.get('business');
const timestamp = params.get('timestamp');

outName.textContent = `${firstName} ${lastName}`;
outEmail.textContent = email;
outPhone.textContent = phone;
outBusiness.textContent = business;
outTime.textContent = new Date(timestamp).toLocaleString();