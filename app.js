// All Apps ////
const apps = [
  { image: "Assets/3d-computer.png", title: "This-Pc", folder: [] },
  { image: "Assets/recycle-bin.png", title: "Recycle", folder: [] },
  { image: "Assets/calculator.png", title: "Calculator" },
  { image: "Assets/chrome.png", title: "Chrome", folder: [] },
];
let clut = "";

//renders app dynmically with equal space
const renderApps = () => {
  const software = document.querySelector("#softwares");
  clut = ""; // Reset every time render is called

  apps.forEach((app, index) => {
    clut += `
      <div class="mainApps" data-app="${app.title}">
        <img src="${app.image}" alt="${app.title}">
        <p>${app.title}</p>
      </div>`;
  });

  software.innerHTML = clut; // Render all icons

  // 🔻 Post-render adjustments
  const icons = document.querySelectorAll(".mainApps");
  const iconWidth = 80;
  const iconHeight = 100;
  const gapX = 20;
  const gapY = 20;
  const iconsPerColumn = 5;

  icons.forEach((icon, index) => {
    const row = index % iconsPerColumn;
    const col = Math.floor(index / iconsPerColumn);
    const top = row * (iconHeight + gapY);
    const left = (col + 0.2) * (iconWidth + gapX);

    icon.style.position = "absolute";
    icon.style.top = `${top}px`;
    icon.style.left = `${left}px`;

    makeDraggable(icon);
  });
};

//makes the app dragable //
const makeDraggable = (el) => {
  el.addEventListener("mousedown", function (e) {
    e.preventDefault(); // Prevent text/image selection
    const offsetX = e.clientX - el.offsetLeft;
    const offsetY = e.clientY - el.offsetTop;

    const move = (e) => {
      el.style.left = `${e.clientX - offsetX}px`;
      el.style.top = `${e.clientY - offsetY}px`;
    };

    const stop = () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", stop);
    };

    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", stop);
  });
};

/// opens windows menu ///
function windowMenu() {
  let start = document.querySelector(".start");
  let wind = document.querySelector(".wind");
  let recapp = document.querySelector(".recapp");
  let windApps = document.querySelector(".apps");
  let openWind = true;

  recapp.innerHTML += clut;
  windApps.innerHTML += clut;

  start.addEventListener("click", () => {
    if (openWind) {
      wind.style.display = "flex";
      openWind = !openWind;
    } else {
      wind.style.display = "none";
      openWind = !openWind;
    }
  });

  start.addEventListener("mouseenter", function () {
    start.setAttribute(
      "src",
      "./Assets/ChatGPT Image Jun 24, 2025, 05_35_06 PM.png"
    );
  });
  start.addEventListener("mouseleave", function () {
    start.setAttribute(
      "src",
      "./Assets/Windows Logo on Transparent Background.png"
    );
  });
}

//{@ windows  menu} opens when clicked on windows//
function menu() {
  let menu = document.querySelector(".menu");
  let sub = document.querySelector(".sub");
  let New = document.querySelector(".new");
  let timeout;

  New.addEventListener("mouseenter", function (e) {
    sub.style.top = e.pageY + "px";
    sub.style.left = e.pageX + 50 + "px";
    sub.style.display = "block";
    clearTimeout(timeout);
  });

  New.addEventListener("mouseleave", function () {
    timeout = setTimeout(() => {
      sub.style.display = "none";
    }, 300);
  });

  sub.addEventListener("mouseenter", function () {
    clearTimeout(timeout);
  });

  sub.addEventListener("mouseleave", function () {
    sub.style.display = "none";
  });

  window.addEventListener("contextmenu", function (e) {
    e.preventDefault();
    menu.style.top = e.pageY + "px";
    menu.style.left = e.pageX + "px";
    menu.style.display = "block";
  });

  document.addEventListener("click", function () {
    menu.style.display = "none";
    sub.style.display = "none";
  });
}

//{@ time } function goes here---///
function time() {
  let time = document.querySelector(".time");

  const renderTime = () => {
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let period = hours >= 12 ? "PM" : "AM";

    // Convert 24hr to 12hr format
    hours = hours % 12;
    hours = hours ? hours : 12; // hour 0 should be 12

    // Add leading zero
    if (hours < 10) hours = "0" + hours;
    if (minutes < 10) minutes = "0" + minutes;

    // Set the time
    time.innerHTML = `${hours}:${minutes} ${period}`;
  };
  renderTime();
  setInterval(() => {
    renderTime();
  }, 1000);
}
// {@calander }all element selection for calander//

function calander() {
  let date = document.querySelector(".date");
  let dat = document.querySelector(".dat");
  let calanderDate = document.querySelector("#calander-date");
  let calander = document.querySelector("#calander");
  let prev = document.querySelector(".prev");
  let next = document.querySelector(".next");
  let curr = document.querySelector(".curr");
  let isCalander = true;

  let fetchDate = new Date();

  const renderCalander = () => {
    let today = new Date(); // Actual today
    let currMonth = fetchDate.getMonth();
    let currYear = fetchDate.getFullYear();
    let firstDay = new Date(currYear, currMonth, 1).getDay();
    let totalDay = new Date(currYear, currMonth + 1, 0).getDate();

    // Print full calendar title
    curr.innerHTML = `${fetchDate.toLocaleString("default", {
      month: "short",
    })} ${currYear}`;

    // Update date text (top header or outside)
    date.innerHTML = `${today.getDate()}/${today.getMonth() + 1
      }/${today.getFullYear()}`;

    // Clear calendar days
    calanderDate.innerHTML = "";

    // Offset blank cells
    for (let i = 0; i < firstDay; i++) {
      calanderDate.innerHTML += `<div></div>`;
    }

    // Fill calendar days
    for (let i = 1; i <= totalDay; i++) {
      const isToday =
        i === today.getDate() &&
        currMonth === today.getMonth() &&
        currYear === today.getFullYear();

      calanderDate.innerHTML += `<div class="${isToday ? "today" : "days"
        }">${i}</div>`;
    }
  };

  dat.addEventListener("click", function () {
    if (isCalander) {
      calander.style.bottom = "6%";
      calander.style.right = "0%";
    } else {
      calander.style.bottom = "-60%";
      calander.style.right = "-10%";
    }
    isCalander = !isCalander;
    renderCalander(); // Always render fresh
  });

  prev.addEventListener("click", () => {
    fetchDate.setMonth(fetchDate.getMonth() - 1);
    renderCalander(); // Re-render with new month
  });

  next.addEventListener("click", () => {
    fetchDate.setMonth(fetchDate.getMonth() + 1);
    renderCalander(); // Re-render with new month
  });

  calanderDate.addEventListener("click", function (e) {
    if (e.target.matches(".days") && e.target.textContent.trim() != "") {
      if (!isNaN(e.target.textContent.trim())) {
        const selected = calanderDate.querySelector(".selected");
        if (selected) selected.classList.remove("selected");
        e.target.classList.add("selected");
      }
    }
  });

  renderCalander(); // Initial render
}

/// handles brightness and volume section the setting part//
const deskHandler = () => {
  let container = document.querySelector(".container");
  let isSettTab = true;
  let setting = document.querySelector("#setting");
  let settingTab = document.querySelector(".setting-tab");

  setting.addEventListener("click", function () {
    if (isSettTab) {
      settingTab.style.bottom = "7%";
      settingTab.style.right = "0%";
    } else {
      settingTab.style.bottom = "-60%";
      settingTab.style.right = "-10%";
    }
    isSettTab = !isSettTab;
  });

  container.addEventListener("click", function (e) {
    // Check if the clicked target is a child (not the container itself)
    if (e.target !== container && e.target.classList.contains("icons")) {
      e.target.classList.toggle("selected");
    }
  });

  function brightness() {
    const slider = document.querySelector("#brightness");
    const overlay = document.getElementById("overlay");
    if (!slider || !overlay) return;

    function updateSliderProgress() {
      slider.style.setProperty("--progress", `${slider.value}%`);
      overlay.style.display = "block";

      // Convert brightness to darkness (0 = fully bright, 1 = fully dark)
      const darkness = 100 - slider.value;
      overlay.style.opacity = darkness + "%";
    }

    slider.addEventListener("input", updateSliderProgress);
    updateSliderProgress();
  }

  function volume() {
    const slider = document.querySelector("#volum");
    if (!slider) return;
    function updateSliderProgress() {
      const volume = slider.value;
      slider.style.setProperty("--progress", `${slider.value}%`);
    }
    slider.addEventListener("input", updateSliderProgress);
    updateSliderProgress();

    const audios = document.querySelectorAll("audio");
    audios.forEach(audio => {
      audio.volume = volume / 100; // volume must be between 0 and 1
    });
  }

  brightness();
  volume();
};

// dynamic app windows//
let openWindow = 0;
const dynamicAppwindow = () => {
  const appIcons = document.querySelectorAll(".mainApps");
  const appDesk = document.querySelector("#show-apps");

  appIcons.forEach((icon) => {
    icon.addEventListener("dblclick", async () => {
      let top = 50 + openWindow * 25;
      let left = 50 + openWindow * 25;
      openWindow += 1;
      if (openWindow > 10) openWindow = 0;

      const appName = icon.dataset.app;
      // Check if the app is already open
      if (document.querySelector(`[data-window="${appName}"]`)) return;

      try {
        const res = await fetch(`Apps/${appName}.html`);
        const html = await res.text();

        // Parse the full HTML as a document

        const wrapper = document.createElement("div");
        wrapper.className = "app-window";
        wrapper.dataset.window = appName;
        wrapper.innerHTML = html;

        wrapper.style.top = `${top}px`;
        wrapper.style.left = `${left}px`;
        // console.log(wrapper);
        appDesk.appendChild(wrapper); // not innerHTML
        attachCloseFunction(wrapper);
        dragElem(wrapper);
        if (wrapper.dataset.window === "Calculator") {
          calculateHandler(wrapper.querySelector("#Calculator"))
          calcDisplay(wrapper)
        }
        if (wrapper.dataset.window === "This-Pc") {
          fileManager(wrapper)
        }
        if (wrapper.dataset.window === "Chrome") {
          googleSearch(wrapper)
        }
      } catch (error) {
        console.error(`Failed to load app '${appName}':`, error);
      }
    });
  });
};

const calcDisplay = (el) => {
  if (el.dataset.window === "Calculator") {
    const grid = document.querySelector(".button-grid")
    if (el.style.width === "25%") {
      grid.style.width = "100%";
      grid.style.height = "auto";
    } else {
      grid.style.width = "40%";
      grid.style.height = "fit-content";
      grid.style.margin = "auto"
    }
  } else return

}

const dragElem = (el) => {
  const nav = el.querySelector(".nav");
  nav.addEventListener("mousedown", function (e) {
    e.preventDefault(); // Prevent text/image selection
    const offsetX = e.clientX - el.offsetLeft;
    const offsetY = e.clientY - el.offsetTop;

    const move = (e) => {
      el.style.left = `${e.clientX - offsetX}px`;
      el.style.top = `${e.clientY - offsetY}px`;
    };

    const stop = () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", stop);
    };

    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", stop);
  });
  minmaxHandler(el);

};
const minmaxHandler = (el) => {
  const defaultWidth = "25%";
  const defaultHeight = "60%";
  // const defaultAppwindwidth = "25%"
  // const defaultAppwindheight = "60%"
  const fullWidth = "100%";
  const fullHeight = "100%";
  const defaultTop = "8%";
  const defaultLeft = "10%";
  let isMaximized = false;
  const defaultIcon = el.querySelector(".nav .left img");
  // const parent = document.querySelector(".app-window")
  el.style.width = defaultWidth;
  el.style.height = defaultHeight;
  el.style.position = "absolute"; // ensure vh/vw works properly
  // parent.style.height = defaultAppwindheight
  // parent.style.width = defaultAppwindwidth

  el.addEventListener("click", function (e) {
    const target = e.target;

    // Minimize
    if (target.classList.contains("mini") && isMaximized) {
      el.style.width = defaultWidth;
      el.style.height = defaultHeight;
      el.style.top = defaultTop;
      el.style.left = defaultLeft;
      // parent.style.height = defaultAppwindheight
      // parent.style.width = defaultAppwindwidth
      isMaximized = false;
      defaultIcon.style.width = "18%"
      defaultIcon.style.objectFit = "contain"
      calcDisplay(el)
    }

    // Maximize
    else if (target.classList.contains("maxi") && !isMaximized) {
      el.style.width = fullWidth;
      el.style.height = fullHeight;
      el.style.top = "0";
      el.style.left = "0";
      isMaximized = true;
      defaultIcon.style.width = "3%"
      defaultIcon.style.objectFit = "cover"
      // parent.style.height = fullHeight
      // parent.style.width = fullWidth
      calcDisplay(el)
    }
  });
};

// Calculation Haldler

const calculateHandler = (el) => {
  const expression = el.querySelector(".exp");
  const answer = el.querySelector(".ans");
  const btns = el.querySelector(".button-grid");

  // Global state variables
  let num1 = "";
  let num2 = "";
  let operator = "";
  let isOperatorClicked = false;

  btns.addEventListener("click", function (e) {
    const { type, value } = e.target.dataset;
    if (!type || !value) return;

    switch (type) {
      case "number":
        if (!isOperatorClicked) {
          num1 += value;
          answer.innerHTML = num1;
        } else {
          num2 += value;
          answer.innerHTML = num2;
        }
        break;

      case "operator":
        if (num1 === "") return; // Prevent pressing operator first
        if (!isOperatorClicked) {
          operator = value;
          isOperatorClicked = true;
          expression.innerHTML = `${num1} ${operator}`;
          answer.innerHTML = "";
        }
        break;

      case "function":
        handleFunction(value);
        break;
    }
  });

  const handleFunction = (value) => {
    switch (value) {
      case "clear":
        num1 = "";
        num2 = "";
        operator = "";
        isOperatorClicked = false;
        expression.innerHTML = "";
        answer.innerHTML = "";
        break;

      case "backspace":
        if (!isOperatorClicked) {
          num1 = num1.slice(0, -1);
          answer.innerHTML = num1;
        } else {
          num2 = num2.slice(0, -1);
          answer.innerHTML = num2;
        }
        break;

      case "equals":
        equalHandler();
        break;
    }
  };

  const equalHandler = () => {
    let result;
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    switch (operator) {
      case "+":
        result = n1 + n2;
        break;
      case "-":
        result = n1 - n2;
        break;
      case "X":
        result = n1 * n2;
        break;
      case "/":
        result = n2 !== 0 ? n1 / n2 : "Error";
        break;
      default:
        result = "Invalid Op";
    }

    answer.innerHTML = result;
    expression.innerHTML = `${num1} ${operator} ${num2} =`;

    // Reset for next calc
    num1 = result.toString();
    num2 = "";
    operator = "";
    isOperatorClicked = false;
  };
};

// handles closing the tab///
const attachCloseFunction = (windowEl) => {
  const closeBtn = windowEl.querySelector(".close");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      windowEl.remove();
      loaded = false;
    });
  }
};

const reff = document.querySelector(".ref")
reff.addEventListener("click", function () {
  window.location.reload()
})


const fileManager = (el) => {
  const Qa = el.querySelector(".qa");
  const Od = el.querySelector(".od");
  const Tp = el.querySelector(".tp");
  el.querySelector(".pc-aside").addEventListener("click", function (e) {
    if (e.target.id === "qa") {
      Qa.style.display = "block"
      Od.style.display = "none"
      Tp.style.display = "none"
    } else if (e.target.id === "od") {
      Od.style.display = "block"
      Qa.style.display = "none"
      Tp.style.display = "none"
    } else if (e.target.id === "tp") {
      Tp.style.display = "block"
      Qa.style.display = "none"
      Od.style.display = "none"
    } else {
      console.error('Invlid selection field');
      return;
    }
  })
}

// chrome search functionality
const googleSearch = (el) => {
  const searchInput = el.querySelector("#search-bar");
  searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      const query = searchInput.value;
      if (query) {
        const url = `https://www.google.com/search?q=${query}`;
        window.location.href = url;
      }
    }
  });
};

// new folder

// const createNewFolder = (folderName) => {
//   if (!folderName) return;

//   const iconWidth = 80;
//   const iconHeight = 100;
//   const gapX = 20;
//   const gapY = 20;
//   const iconsPerColumn = 5;
//   const software = document.querySelector("#softwares");

//   let positionFound = false;
//   let row = 0, col = 0;
//   let left, top, key;

//   // Loop until a free grid cell is found
//   while (!positionFound) {
//     row = col % iconsPerColumn;
//     top = row * (iconHeight + gapY);
//     left = Math.floor(col / iconsPerColumn) * (iconWidth + gapX);
//     key = `${left}-${top}`;
//     if (!occupiedCells.has(key)) {
//       positionFound = true;
//     } else {
//       col++;
//     }
//   }

//   // Create new folder icon
//   const folder = document.createElement("div");
//   folder.className = "mainApps";
//   folder.dataset.app = folderName;
//   folder.style.position = "absolute";
//   folder.style.left = `${left}px`;
//   folder.style.top = `${top}px`;
//   folder.innerHTML = `
//     <img src="https://cdn-icons-png.flaticon.com/512/715/715676.png" width="50" alt="folder">
//     <p>${folderName}</p>
//   `;

//   software.appendChild(folder);
//   occupiedCells.set(key, folder);

//   // Make it draggable and openable if needed
//   makeDraggable(folder);
// };


// const newFolder = document.querySelector(".Folder")
// newFolder.addEventListener("click", function () {
//   const folderName = prompt("Enter folder name:");
//   createNewFolder(folderName)
// })

// Call the function after DOM is loaded
window.addEventListener("DOMContentLoaded", menu);

renderApps();
time();
windowMenu();
menu();
calander();
deskHandler();
dynamicAppwindow()