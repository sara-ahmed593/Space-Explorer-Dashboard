// WRITE YOUR JS CODE HERE

// show sidebar and create overlay
var sidebar = document.getElementById("sidebar");
var menuIcon = document.getElementById("sidebar-toggle");

var overlay = document.createElement("div");
overlay.style.position = "fixed";
overlay.style.top = "0";
overlay.style.left = "0";
overlay.style.width = "100%";
overlay.style.height = "100%";
overlay.style.background = "rgba(0,0,0,0.5)";
overlay.style.opacity = "0";
overlay.style.visibility = "hidden";
overlay.style.transition = " 0.3s ";

document.body.append(overlay);


menuIcon.addEventListener("click", function () {
  if (sidebar.style.transform === "translateX(0%)" && window.innerWidth > 1024) {
    sidebar.style.transform = "translateX(-100%)";
    overlay.style.opacity = "0";
    overlay.style.visibility = "hidden";
  } else {
    sidebar.style.transform = "translateX(0%)";
    overlay.style.opacity = "1";
    overlay.style.visibility = "visible";
  }
});


overlay.addEventListener("click", function () {
  sidebar.style.transform = "translateX(-100%)";
  overlay.style.opacity = "0";
  overlay.style.visibility = "hidden";
});


var navLinks = document.querySelectorAll('.nav-link');

var sections = document.querySelectorAll('.app-section');


function resetView() {
  sections.forEach(function (sec) {
    sec.classList.add('hidden');
    navLinks.forEach(function (link) {
      link.classList.remove('bg-blue-500/10', 'text-blue-400');
      link.classList.add('text-slate-300');
    });
  }
  )
};


//go to another section

navLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    var sectionID = link.getAttribute('data-section');
    var target = document.getElementById(sectionID);
    resetView();

    if (target) {
      target.classList.remove('hidden');
    }
    link.classList.add('bg-blue-500/10', 'text-blue-400');
    link.classList.remove('text-slate-300');

    
    if (sectionID === "planets") {
      getplanets()

      planetCards.forEach(function (card) {
        if (card.getAttribute("data-planet-id") === "terre") {
          card.click();
        }
      });
    }
  });
});

resetView();
navLinks[0].click();



// formate date
var dateInput = document.getElementById("apod-date-input");
var dateLabel = document.querySelector(".date-input-wrapper span");
var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatDate(datein) {
  var date = new Date(datein);
  var month = months[date.getMonth()];
  var day = date.getDate();
  var year = date.getFullYear();
  return month + " " + day + ", " + year;
}

dateInput.addEventListener("change", function () {
  dateLabel.textContent = formatDate(dateInput.value);
});

dateLabel.textContent = formatDate(dateInput.value);




//full image view

var viewButtons = document.querySelectorAll(".view-full-btn");

viewButtons.forEach(function (btn) {
  btn.addEventListener("click", function (e) {

    var card = btn.closest(".group");
    var img = card.querySelector("img");

    if (img && img.src) {
      window.open(img.src);
    } else {
      console.error("No image found!");
    }
  });
});



function formatTime(datein) {
  var date = new Date(datein);

  var hours = date.getUTCHours();
  var minutes = date.getUTCMinutes();
  var ampm = hours >= 12 ? "PM" : "AM";

  if (hours % 12 === 0) {
    hours = 12;
  }

  if (minutes < 10) {
    minutes = "0" + minutes;
  } else {
    minutes = minutes;
  }


  return hours + ":" + minutes + " " + ampm + " UTC";
}





var NASA_API_KEY = "xpdEnlz1D3cfRzNuXyurocXdcuv29orb8zhIbQVV";




var apodBtn = document.getElementById("today-apod-btn");
var apodImg = document.getElementById("apod-image");
var apodTitle = document.getElementById("apod-title");
var apoddate = document.getElementById("apod-date-detail");
var apodExplanation = document.getElementById("apod-explanation");
var apodCopyright = document.getElementById("apod-copyright");

var adate = document.getElementById("apod-date-info");
var  atype = document.getElementById("apod-media-type");

var apodheader = document.getElementById("apod-date");



apodBtn.addEventListener("click", gettoday);

  async function gettoday() {
  
  try {
    var response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`);
    var data = await response.json();
    console.log(data);

    if (data.hdurl || data.url !== null) {
      apodImg.src = data.hdurl || data.url;
    } else {
      apodImg.src = "./assets/images/placeholder.webp"
    }

     
    apodTitle.textContent = data.title;
    apoddate.textContent =formatDate( data.date);
    apodExplanation.textContent = data.explanation;
    apodCopyright.textContent = data.copyright ? data.copyright : "";

    adate.textContent =data.date;
    atype.textContent =data.media_type;

    apodheader.textContent = "Astronomy Picture of the Day - " + formatDate(data.date);


    dateInput.value = data.date;
dateLabel.textContent = formatDate(data.date);
    

  } catch  {
    console.error("error-today");
  }
};
gettoday()



var dateBtn = document.getElementById("load-date-btn");


dateBtn.addEventListener("click",getdays);
  
  async function getdays()  {

  try {
    var response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}&date=${dateInput.value}`
    );
    var data = await response.json();
    console.log(data);

    
   if (data.hdurl || data.url !== nul) {
      apodImg.src = data.hdurl || data.url;
    } else {
      apodImg.src = "./assets/images/placeholder.webp"
    }

    
    apodTitle.textContent = data.title;
    apoddate.textContent = formatDate(data.date);
    apodExplanation.textContent = data.explanation;
    apodCopyright.textContent = data.copyright || "";
    adate.textContent = data.date;
    atype.textContent = data.media_type;
    apodheader.textContent = "Astronomy Picture of the Day - " + formatDate(data.date);

    dateInput.value = data.date;
dateLabel.textContent = formatDate(data.date);


  } catch {
    console.error("error-days");
   
  }
};









//define API
var launches ;
var ltitles = document.querySelector(".launchtitle");
var lship = document.querySelector(".launchship");
var lprovider = document.querySelector(".launchprovider");
var ldescription = document.querySelector(".launchdescription");
var ldate = document.querySelector(".launchdate");
var ltime = document.querySelector(".launchtime");
var llocation = document.querySelector(".launchlocation");
var lcountry = document.querySelector(".launchcountry");
var limage = document.getElementById("launchimage");

 document.querySelector('.days').style.display = 'none';
 

var launchPlaceholder = document.getElementById("launch-placeholder");


 function errorimage(img) {
  img.src = "https://cosmos-space-dashboard-route.vercel.app/images/launch-placeholder.png";
}





async function getLaunches() {
  try {
    var res = await fetch('https://ll.thespacedevs.com/2.3.0/launches/upcoming');
    var data = await res.json();
    var launches = data.results;
    console.log(launches);


    ltitles.textContent = launches[0].name;
    lship.textContent = launches[0].name.split(" Block")[0];
    lprovider.textContent = launches[0].launch_service_provider.name;
    ldescription.textContent = launches[0].mission.description;
    ldate.textContent = formatDate(launches[0].net);
    ltime.textContent = formatTime(launches[0].net);
    llocation.textContent = launches[0].pad.location.name;
    lcountry.textContent = launches[0].pad.location.country.name;
    

    if (launches[0].image && launches[0].image.image_url) { 
      limage.src = launches[0].image.image_url; 
      limage.classList.remove("hidden");
       launchPlaceholder.classList.add("hidden");

       limage.onerror = function () {
    limage.src = "https://cosmos-space-dashboard-route.vercel.app/images/launch-placeholder.png";
    limage.classList.remove("hidden");
    launchPlaceholder.classList.add("hidden");
  };
      
      }
       else  {
         limage.classList.add("hidden"); 
        launchPlaceholder.classList.remove("hidden"); } 

       


          var cardscontainer = document.getElementById("launches-grid");
          
      
          
          cardscontainer.innerHTML = "";

          for (var i = 1; i < launches.length; i++) {
        

         var cardHTML =
          `<div
              class=" bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
            >
              <div
                class="relative h-48 bg-slate-900/50 flex items-center justify-center"
              >
              <img src="${launches[i].image ? launches[i].image.image_url : ""}"  onerror="errorimage(this)" class=" absolute inset-0 w-full h-full object-cover" alt="Launch Image" />
                <i  class="fas fa-space-shuttle text-5xl text-slate-700"></i>
                <div class="absolute top-3 right-3">
                  <span
                    class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold"
                  >
                    Go
                  </span>
                </div>
              </div>
              <div class="p-5">
                <div class="mb-3">
                  <h4
                    class=" font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors"
                  >
                   ${launches[i].name}
                  </h4>
                  <p class="text-sm text-slate-400 flex items-center gap-2">
                    <i class="fas fa-building text-xs"></i>
                    ${launches[i].launch_service_provider.name}
                  </p>
                </div>
                <div class="space-y-2 mb-4">
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formatDate(launches[i].net)}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-clock text-slate-500 w-4"></i>
                    <span class="text-slate-300">${formatTime(launches[i].net)} </span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-rocket text-slate-500 w-4"></i>
                    <span class="text-slate-300">${launches[i].name.split("|")[0]}</span>
                  </div>
                  <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                    <span class="text-slate-300 line-clamp-1">${launches[i].pad.location.name}</span>
                  </div>
                </div>
                <div
                  class="flex items-center gap-2 pt-4 border-t border-slate-700"
                >
                  <button
                    class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold"
                  >
                    Details
                  </button>
                  <button
                    class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors"
                  >
                    <i class="far fa-heart"></i>
                  </button>
                </div>
              </div>
            </div>`

            cardscontainer.innerHTML += cardHTML;
       }
      }

     

   catch  {
    console.log("error-launches" );
  }
}

getLaunches();










//define API

async function getplanets() {
  try{
  var response = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets");
  var data = await response.json();
  planet = data.bodies;
  console.log(planet)
  }
  catch{
    console.log("error-planet");
    
  }
}
getplanets()


var planetCards = document.querySelectorAll(".planet-card");
var pimg = document.getElementById("planet-detail-image");
var pname = document.getElementById("planet-detail-name");
var pdescription = document.getElementById("planet-detail-description");
var pdistance = document.getElementById("planet-distance");
var pradius = document.getElementById("planet-radius");
var pmass = document.getElementById("planet-mass");
var pdensity = document.getElementById("planet-density");
var porbitalperiod = document.getElementById("planet-orbital-period");
var protation = document.getElementById("planet-rotation");
var pmoons = document.getElementById("planet-moons");
var pgravity = document.getElementById("planet-gravity");


var pdiscoverer = document.getElementById("planet-discoverer");
var pdiscoverydate = document.getElementById("planet-discovery-date");
var pvolume = document.getElementById("planet-volume");

var pfacts = document.getElementById("planet-facts");

var pperihelion = document.getElementById("planet-perihelion");
var paphelion = document.getElementById("planet-aphelion");
var peccentricity = document.getElementById("planet-eccentricity");
var pinclination = document.getElementById("planet-inclination");
var paxialtilt = document.getElementById("planet-axial-tilt");
var ptemp = document.getElementById("planet-temp");
var pescape = document.getElementById("planet-escape");




var planet ;

planetCards.forEach(function (card) {
  card.addEventListener("click", function () {
    var planetID = card.getAttribute("data-planet-id");

    for (var i = 0; i < planet.length; i++) {
      if (planet[i].id === planetID) {

        pimg.src = planet[i].image;
        pname.textContent = planet[i].englishName;
        pdescription.textContent = planet[i].description;
        pdistance.textContent = (planet[i].semimajorAxis / 1000000).toFixed(1) + "M km";
        pradius.textContent = planet[i].meanRadius.toFixed(0) + " km";
        pmass.textContent = planet[i].mass.massValue + "× 10^" + planet[i].mass.massExponent + "kg";
        pdensity.textContent = planet[i].density.toFixed(2) + " g/cm³";
        porbitalperiod.textContent = planet[i].sideralOrbit.toFixed(2) + " days";
        protation.textContent = planet[i].sideralRotation.toFixed(2) + " hours";
        pgravity.textContent = planet[i].gravity + "m/s²";
        pmoons.textContent = planet[i].moons ? planet[i].moons.length : 0;



        pdiscoverer.textContent = planet[i].discoveredBy ? planet[i].discoveredBy : "Known since antiquity";
        pdiscoverydate.textContent = planet[i].discoveryDate ? planet[i].discoveryDate : "Ancient times";
        pvolume.textContent = planet[i].vol.volValue + "× 10^" + planet[i].vol.volExponent + " km³";


        var newFacts = [
          `Mass: ${planet[i].mass.massValue} × 10^${planet[i].mass.massExponent} kg`,
          `Surface gravity: ${planet[i].gravity} m/s²`,
          `Density: ${planet[i].density.toFixed(4)} g/cm³`,
          `Axial Tilt: ${planet[i].axialTilt.toFixed(4)}°`
        ];



        pfacts.innerHTML = "";

        newFacts.forEach(function (fact) {
          pfacts.innerHTML += `
    <li class="flex items-start">
      <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
      <span class="text-slate-300">${fact}</span>
    </li>
  `;
        });

        pperihelion.textContent = (planet[i].perihelion / 1000000).toFixed(1) + "M km";
        paphelion.textContent = (planet[i].aphelion / 1000000).toFixed(1) + "M km";
        peccentricity.textContent = planet[i].eccentricity.toFixed(5);
        pinclination.textContent = planet[i].inclination ? planet[i].inclination.toFixed(2) + "°" : "N/A";
        paxialtilt.textContent = planet[i].axialTilt.toFixed(2) + "°";
        ptemp.textContent = planet[i].avgTemp ? planet[i].avgTemp + "°C" : "N/A";
        pescape.textContent = (planet[i].escape / 1000).toFixed(2) + " km/s";

      }
    }
  });
});








