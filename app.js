/* =========================================================
   TERRAGUARD FRONTEND
   JavaScript
========================================================= */


/* =========================================================
   1. LOGIN
========================================================= */

const loginForm = document.getElementById("loginForm");

const loginScreen = document.getElementById("loginScreen");

const app = document.getElementById("app");

const loginError = document.getElementById("loginError");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value.trim();


    /*
       Demo login.

       Later Django authentication will replace this.
    */

    if (
        username === "operator" &&
        password === "terraguard"
    ) {

        loginScreen.classList.add("hidden");

        app.classList.remove("hidden");

        initializeDashboard();

    } else {

        loginError.textContent =
            "Incorrect username or password.";

    }

});


/* =========================================================
   2. LOGOUT
========================================================= */

const logoutButton =
    document.getElementById("logoutButton");

logoutButton.addEventListener("click", function() {

    app.classList.add("hidden");

    loginScreen.classList.remove("hidden");

    document.getElementById("loginForm").reset();

});


/* =========================================================
   3. NAVIGATION
========================================================= */

const navigationButtons =
    document.querySelectorAll(".nav-button");


navigationButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const sectionId =
            button.getAttribute("data-section");

        showSection(sectionId);

    });

});


/*
   Buttons such as "View All" also use navigation.
*/

const viewButtons =
    document.querySelectorAll(".view-button");


viewButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const sectionId =
            button.getAttribute("data-section");

        showSection(sectionId);

    });

});


function showSection(sectionId) {

    /*
       Hide every page section.
    */

    const sections =
        document.querySelectorAll(".page-section");

    sections.forEach(function(section) {

        section.classList.remove("active-section");

    });


    /*
       Show selected section.
    */

    const selectedSection =
        document.getElementById(sectionId);

    if (selectedSection) {

        selectedSection.classList.add("active-section");

    }


    /*
       Update active navigation button.
    */

    navigationButtons.forEach(function(button) {

        button.classList.remove("active");

        if (
            button.getAttribute("data-section")
            === sectionId
        ) {

            button.classList.add("active");

        }

    });


    /*
       Leaflet map needs this when its
       container becomes visible.
    */

    if (sectionId === "mapSection") {

        setTimeout(function() {

            if (mineMap) {

                mineMap.invalidateSize();

            }

        }, 200);

    }

}


/* =========================================================
   4. CURRENT TIME
========================================================= */

function updateTime() {

    const now = new Date();

    const time =
        now.toLocaleTimeString();

    document.getElementById("currentTime")
        .textContent = time;

}


/*
   Update every second.
*/

setInterval(updateTime, 1000);

updateTime();


/* =========================================================
   5. DUMMY SENSOR DATA
========================================================= */

/*
   This is temporary data.

   Later:

   Django API
       ↓
   JavaScript
       ↓
   updateSensorData()
*/

let sensorData = {

    tilt: 2.40,

    vibration: 0.31,

    displacement: 8.20,

    crack: 1.20

};


/* =========================================================
   6. UPDATE SENSOR VALUES
========================================================= */

function updateSensorDisplay() {

    document.getElementById("tiltValue")
        .textContent =
        sensorData.tilt.toFixed(2) + "°";


    document.getElementById("vibrationValue")
        .textContent =
        sensorData.vibration.toFixed(2) + " g";


    document.getElementById("displacementValue")
        .textContent =
        sensorData.displacement.toFixed(2) + " mm";


    document.getElementById("crackValue")
        .textContent =
        sensorData.crack.toFixed(2) + " mm";

}


/* =========================================================
   7. SIMULATE SENSOR DATA
========================================================= */

function generateSensorData() {

    /*
       Small random changes.

       This gives the appearance of
       real-time sensor readings.
    */

    sensorData.tilt +=
        (Math.random() - 0.5) * 0.10;

    sensorData.vibration +=
        (Math.random() - 0.5) * 0.04;

    sensorData.displacement +=
        (Math.random() - 0.5) * 0.30;

    sensorData.crack +=
        (Math.random() - 0.5) * 0.05;


    /*
       Prevent negative values.
    */

    sensorData.tilt =
        Math.max(0, sensorData.tilt);

    sensorData.vibration =
        Math.max(0, sensorData.vibration);

    sensorData.displacement =
        Math.max(0, sensorData.displacement);

    sensorData.crack =
        Math.max(0, sensorData.crack);


    updateSensorDisplay();

    updateCharts();

}


/*
   Update every 3 seconds.
*/

setInterval(generateSensorData, 3000);


/* =========================================================
   8. CHART.JS
========================================================= */

let displacementChart;

let vibrationChart;


/*
   Initial chart values.
*/

let timeLabels = [
    "10:30",
    "10:32",
    "10:34",
    "10:36",
    "10:38",
    "10:40",
    "10:42"
];


let displacementValues = [
    5.1,
    5.8,
    6.2,
    6.7,
    7.1,
    7.6,
    8.2
];


let vibrationValues = [
    0.18,
    0.21,
    0.23,
    0.26,
    0.28,
    0.29,
    0.31
];


/* =========================================================
   CREATE CHARTS
========================================================= */

function createCharts() {

    const displacementCanvas =
        document.getElementById("displacementChart");


    const vibrationCanvas =
        document.getElementById("vibrationChart");


    /*
       Displacement chart
    */

    displacementChart =
        new Chart(displacementCanvas, {

            type: "line",

            data: {

                labels: timeLabels,

                datasets: [

                    {
                        label: "Displacement",

                        data: displacementValues,

                        borderWidth: 2,

                        tension: 0.3,

                        fill: false

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                scales: {

                    y: {

                        beginAtZero: true

                    }

                }

            }

        });


    /*
       Vibration chart
    */

    vibrationChart =
        new Chart(vibrationCanvas, {

            type: "line",

            data: {

                labels: timeLabels,

                datasets: [

                    {
                        label: "Vibration",

                        data: vibrationValues,

                        borderWidth: 2,

                        tension: 0.3,

                        fill: false

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                scales: {

                    y: {

                        beginAtZero: true

                    }

                }

            }

        });

}


/* =========================================================
   9. UPDATE CHARTS
========================================================= */

function updateCharts() {

    if (!displacementChart ||
        !vibrationChart) {

        return;

    }


    /*
       Add current time.
    */

    const now = new Date();

    const currentTime =
        now.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });


    /*
       Add new values.
    */

    displacementChart.data.labels.push(
        currentTime
    );

    displacementChart.data.datasets[0]
        .data.push(
            sensorData.displacement
        );


    vibrationChart.data.labels.push(
        currentTime
    );

    vibrationChart.data.datasets[0]
        .data.push(
            sensorData.vibration
        );


    /*
       Keep only latest 10 readings.
    */

    if (
        displacementChart.data.labels.length > 10
    ) {

        displacementChart.data.labels.shift();

        displacementChart.data.datasets[0]
            .data.shift();

    }


    if (
        vibrationChart.data.labels.length > 10
    ) {

        vibrationChart.data.labels.shift();

        vibrationChart.data.datasets[0]
            .data.shift();

    }


    /*
       Redraw charts.
    */

    displacementChart.update();

    vibrationChart.update();

}


/* =========================================================
   10. LEAFLET MAP
========================================================= */

let mineMap;


/* =========================================================
   CREATE MAP
========================================================= */

function createMineMap() {

    /*
       Example coordinates.

       These are NOT actual mine coordinates.
       They are only prototype locations.
    */

    mineMap =
        L.map("mineMap")
        .setView(
            [20.5937, 78.9629],
            5
        );


    /*
       OpenStreetMap tiles.
    */

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {

            attribution:
                "&copy; OpenStreetMap contributors"

        }
    ).addTo(mineMap);


    /*
       Sensor nodes.
    */

    const nodes = [

        {
            id: "N01",
            zone: "Zone A",
            lat: 20.5937,
            lng: 78.9629,
            status: "NORMAL"
        },

        {
            id: "N02",
            zone: "Zone A",
            lat: 20.5980,
            lng: 78.9680,
            status: "NORMAL"
        },

        {
            id: "N03",
            zone: "Zone B",
            lat: 20.5870,
            lng: 78.9700,
            status: "WARNING"
        },

        {
            id: "N04",
            zone: "Zone C",
            lat: 20.5900,
            lng: 78.9500,
            status: "CRITICAL"
        }

    ];


    /*
       Add markers.
    */

    nodes.forEach(function(node) {

        const marker =
            L.marker([
                node.lat,
                node.lng
            ]).addTo(mineMap);


        marker.bindPopup(

            "<strong>Sensor " +
            node.id +
            "</strong><br>" +

            "Zone: " +
            node.zone +
            "<br>" +

            "Status: " +
            node.status

        );

    });


    /*
       Gateway marker.
    */

    const gateway =
        L.marker([
            20.5950,
            78.9600
        ]).addTo(mineMap);


    gateway.bindPopup(
        "<strong>LoRa Gateway</strong><br>" +
        "Status: Online"
    );

}


/* =========================================================
   11. NODE SELECTION
========================================================= */

const nodeSelect =
    document.getElementById("nodeSelect");


nodeSelect.addEventListener(
    "change",
    function() {

        const selectedNode =
            nodeSelect.value;

        console.log(
            "Selected node:",
            selectedNode
        );

        /*
           Later this will call Django API:

           /api/sensors/N01/
        */

    }
);


/* =========================================================
   12. INITIALIZE DASHBOARD
========================================================= */

let dashboardInitialized = false;


function initializeDashboard() {

    /*
       Prevent creating duplicate charts/maps
       if user logs in again.
    */

    if (dashboardInitialized) {

        return;

    }


    createCharts();

    createMineMap();

    updateSensorDisplay();

    dashboardInitialized = true;

}