"use strict";

const dashboard = document.querySelector(".dashboard");

fetch("data.json").then(populateDashboard);

const timeframeOptions = document.querySelectorAll(".timeframe-switcher > li");
timeframeOptions.forEach((timeframeOption) => {
  timeframeOption.addEventListener("click", () => {
    removeActiveInfo();
    timeframeOption.classList.add("active-period");
    setActiveInfo(timeframeOption.innerText.toLowerCase());
  });
});

function removeActiveInfo() {
  timeframeOptions.forEach((timeframeOption) => {
    timeframeOption.classList.remove("active-period");
  });

  document.querySelectorAll(".activity-hours-info-active").forEach((info) => {
    info.classList.remove("activity-hours-info-active");
  });
}

function setActiveInfo(currentPeriod) {
  document.querySelectorAll(`.activity-hours-info[data-period="${currentPeriod}"]`).forEach((info) => {
    info.classList.add("activity-hours-info-active");
  });
}

async function populateDashboard(data) {
  const parsedData = await data.json();
  parsedData.forEach((acivityInfo) => {
    composeActivityWidget(acivityInfo);
  });
}

function composeActivityWidget(acivityInfo) {
  const activityName = acivityInfo.title.toLowerCase().replace(" ", "-");

  const activityWidget = document.createElement("div");
  activityWidget.classList.add("dashboard-card", "activity-card");
  const color = getComputedStyle(document.documentElement).getPropertyValue(`--background-${activityName}`);
  activityWidget.style.backgroundColor = color;

  const body = document.createElement("div");
  body.classList.add("activuty-card-body");
  body.style.setProperty("--icon", `url(./images/icon-${activityName}.svg)`);

  body.appendChild(composeActivityHeader(acivityInfo.title));
  body.appendChild(composeActivityHours(acivityInfo.timeframes));

  activityWidget.appendChild(body);
  dashboard.appendChild(activityWidget);
}

function composeActivityHeader(titleName) {
  if (!titleName) {
    return;
  }

  const header = document.createElement("header");
  header.classList.add("activity-card-header");

  const title = Object.assign(document.createElement("span"), {
    className: "activity-card-header-title",
    innerText: titleName,
  });
  const menu = Object.assign(document.createElement("img"), {
    src: "./images/icon-ellipsis.svg",
    alt: "",
  });

  header.appendChild(title);
  header.appendChild(menu);

  return header;
}

function composeActivityHours(timeframes) {
  const hours = Object.assign(document.createElement("div"), { className: "activity-hours" });

  for (const key of Object.keys(timeframes)) {
    hours.appendChild(composeFrameInfo(key, timeframes[key]));
  }

  return hours;
}

function composeFrameInfo(framePeriod, info) {
  const conteiner = Object.assign(document.createElement("div"), {
    className: "activity-hours-info",
  });
  if (framePeriod == "daily") {
    conteiner.classList.add("activity-hours-info-active");
  }
  conteiner.dataset.period = framePeriod;

  conteiner.appendChild(
    Object.assign(document.createElement("span"), {
      className: "current-hours",
      innerText: `${composeHoursString(info.current)}`,
    }),
  );
  let previousPrefix = "Yesterday";
  switch (framePeriod) {
    case "weekly":
      previousPrefix = "Last week";
      break;
    case "monthly":
      previousPrefix = "Last month";
      break;
  }
  const previous = info.previous;
  conteiner.appendChild(
    Object.assign(document.createElement("span"), {
      className: "previous-hours",
      innerText: `${previousPrefix} - ${composeHoursString(previous)}`,
    }),
  );

  return conteiner;
}

function composeHoursString(value) {
  return `${value}${value > 1 ? "hrs" : "hr"}`;
}
