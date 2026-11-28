
const timestamp = document.querySelector('#timestamp');
const detailButtons = document.querySelectorAll('.details-button');

const dialog = document.querySelector('#membership-details');
const dialogTitle = document.querySelector('#membership-title');
const dialogBenefits = document.querySelector('#membership-benefits');
const dialogCost = document.querySelector('#cost');
const closeButton = document.querySelector('#close-dialog');

timestamp.value = new Date().toISOString();

let memberships = [];  

async function getMembershipLevels() {
  try {
    const response = await fetch("data/membership.json");

    if (!response.ok) {
      throw new Error("Unable to load membership data.");
    }

    const data = await response.json();

    memberships = data.memberships;

  } 
  catch (error) {
    console.error("Error loading membership levels:", error);
  }
}

detailButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const selected = memberships.find((membership) => membership.level === button.dataset.level);
        if (selected) showMembershipDetails(selected);
    });
});

function showMembershipDetails(membership) {
    dialogTitle.textContent = membership.name;
    dialogBenefits.innerHTML = membership.benefits.map((benefit) => `<li>${benefit}</li>`).join('');
    dialogCost.innerHTML = `<strong>Cost:</strong> ${membership.cost}`;
    dialog.showModal();
}


closeButton.addEventListener('click', () => dialog.close());

dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close(); 
});

getMembershipLevels();