const ctx = document.getElementById("revenueChart");

new Chart(ctx, {
    type: "line",
    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [{
            label: "Revenue",
            data: [3000, 4000, 3500, 5000, 6000, 7000],
            borderColor: "#3b82f6",
            fill: false
        }]
    }
});

document.getElementById("themeToggle").onclick = () => {
    document.body.classList.toggle("dark");
};
