const form = document.getElementById("profileForm");
const profileCard = document.getElementById("profileCard");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value;
    const bio = document.getElementById("bio").value;
    const imageUrl = document.getElementById("imageUrl").value;

    // Send POST request
    const response = await fetch("/create-profile", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            bio,
            imageUrl
        })
    });

    const data = await response.json();

    // Display profile card
    if (data.success) {
        profileCard.innerHTML = `
            <div class="profile-card">
                <img src="${data.profile.imageUrl}" alt="Profile Image">
                <h2>${data.profile.name}</h2>
                <p>${data.profile.bio}</p>
            </div>
        `;
    }
});