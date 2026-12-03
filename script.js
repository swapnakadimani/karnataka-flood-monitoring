
// Rainfall chart
const ctx = document.getElementById("rainChart");

new Chart(ctx, {
    type: "bar",

    data: {
        labels: ["July 1–7", "July 8–14", "July 15–21", "July 22–28", "August 1–7", "August 8–14", "August 15–21"],

        datasets: [{
            label: "Illustrative rainfall (mm)",
            data: [120, 180, 145, 210, 260, 310, 190],
            backgroundColor: "#159b91",
            borderRadius: 6
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: true
            },
            title: {
                display: true,
                text: "Illustrative Weekly Rainfall"
            }
        },

        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: "Rainfall (mm)"
                }
            }
        }
    }
});

// Highlight the selected navigation link
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
    });
});
