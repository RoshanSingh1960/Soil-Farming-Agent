import { database, ref, onValue } from './firebase-config.js';

document.addEventListener('DOMContentLoaded', () => {
    const soilDetailsContainer = document.getElementById('soilDetailsContainer');
    const distributorDetailsContainer = document.getElementById('distributorDetailsContainer');

    if (soilDetailsContainer) {
        // Function to display soil details
        const displaySoilDetails = () => {
            const soilRef = ref(database, 'soilDetails');
            onValue(soilRef, (snapshot) => {
                const soils = snapshot.val();
                if (soils) {
                    soilDetailsContainer.innerHTML = '<h3>Available Soil Types:</h3>';
                    Object.keys(soils).forEach(key => {
                        const soil = soils[key];
                        const soilCard = document.createElement('div');
                        soilCard.className = 'card soil-card'; // Add a class for styling
                        soilCard.innerHTML = `
                            <h4>${soil.name}</h4>
                            <p><strong>Type:</strong> ${soil.type}</p>
                            <p><strong>pH:</strong> ${soil.pH}</p>
                            <p><strong>Nutrients:</strong> ${soil.nutrients}</p>
                            <p><strong>Suitable Crops:</strong> ${soil.suitableCrops}</p>
                        `;
                        soilDetailsContainer.appendChild(soilCard);
                    });
                } else {
                    soilDetailsContainer.innerHTML = '<p>No soil details available.</p>';
                }
            });
        };
        displaySoilDetails(); // Call function to load soil details
    }

    if (distributorDetailsContainer) {
        // Function to display distributor details
        const displayDistributorDetails = () => {
            const distributorRef = ref(database, 'distributorDetails');
            onValue(distributorRef, (snapshot) => {
                const distributors = snapshot.val();
                if (distributors) {
                    distributorDetailsContainer.innerHTML = '<h3>Crop/Seed Distributors:</h3>';
                    Object.keys(distributors).forEach(key => {
                        const distributor = distributors[key];
                        const distributorCard = document.createElement('div');
                        distributorCard.className = 'card distributor-card'; // Add a class for styling
                        distributorCard.innerHTML = `
                            <h4>${distributor.name}</h4>
                            <p><strong>Contact:</strong> ${distributor.contact}</p>
                            <p><strong>Location:</strong> ${distributor.location}</p>
                            <p><strong>Products:</strong> ${distributor.products}</p>
                        `;
                        distributorDetailsContainer.appendChild(distributorCard);
                    });
                } else {
                    distributorDetailsContainer.innerHTML = '<p>No distributor details available.</p>';
                }
            });
        };
        displayDistributorDetails(); // Call function to load distributor details
    }
});