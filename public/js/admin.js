import { database, ref, push, set } from './firebase-config.js';

document.addEventListener('DOMContentLoaded', () => {
    const postSoilForm = document.getElementById('postSoilForm');
    const postDistributorForm = document.getElementById('postDistributorForm');

    // Handle posting new soil details
    if (postSoilForm) {
        postSoilForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const soilName = postSoilForm.soilName.value;
            const soilType = postSoilForm.soilType.value;
            const soilpH = postSoilForm.soilpH.value;
            const soilNutrients = postSoilForm.soilNutrients.value;
            const suitableCrops = postSoilForm.suitableCrops.value;

            // Basic validation
            if (!soilName || !soilType || !soilpH || !soilNutrients || !suitableCrops) {
                alert("Please fill in all soil details fields.");
                return;
            }

            try {
                const newSoilRef = push(ref(database, 'soilDetails'));
                await set(newSoilRef, {
                    name: soilName,
                    type: soilType,
                    pH: soilpH,
                    nutrients: soilNutrients,
                    suitableCrops: suitableCrops
                });
                alert("Soil details posted successfully!");
                postSoilForm.reset(); // Clear the form
            } catch (error) {
                console.error("Error posting soil details:", error);
                alert("Failed to post soil details. " + error.message);
            }
        });
    }

    // Handle posting new distributor details
    if (postDistributorForm) {
        postDistributorForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const distributorName = postDistributorForm.distributorName.value;
            const distributorContact = postDistributorForm.distributorContact.value;
            const distributorLocation = postDistributorForm.distributorLocation.value;
            const distributorProducts = postDistributorForm.distributorProducts.value;

            // Basic validation
            if (!distributorName || !distributorContact || !distributorLocation || !distributorProducts) {
                alert("Please fill in all distributor details fields.");
                return;
            }

            try {
                const newDistributorRef = push(ref(database, 'distributorDetails'));
                await set(newDistributorRef, {
                    name: distributorName,
                    contact: distributorContact,
                    location: distributorLocation,
                    products: distributorProducts
                });
                alert("Distributor details posted successfully!");
                postDistributorForm.reset(); // Clear the form
            } catch (error) {
                console.error("Error posting distributor details:", error);
                alert("Failed to post distributor details. " + error.message);
            }
        });
    }
});