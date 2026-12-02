"use strict";

const dashboard = document.querySelector(".dashboard");

fetch("data.json").then(populateDashboard);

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

  const title = document.createElement("span");
  title.classList.add("activity-card-header-title");
  title.innerText = titleName;

  header.appendChild(title);

  return header;
}

function composeActivityHours(timeframes) {
  const hours = Object.assign(document.createElement("div"), { className: "activity-hours" });
  hours.appendChild(
    Object.assign(document.createElement("span"), {
      className: "current-hours",
      innerText: `${timeframes.daily.current}hrs`,
    }),
  );
  hours.appendChild(
    Object.assign(document.createElement("span"), {
      className: "previous-hours",
      innerText: `Yesterday - ${timeframes.daily.previous}${timeframes.daily.previous > 1 ? "hrs" : "hr"}`,
    }),
  );

  return hours;
}
