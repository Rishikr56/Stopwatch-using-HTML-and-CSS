function start() {
  document.getElementById("mark").disabled = false;
  startTime = Date.now();

  id = setInterval(() => {
    let elapsed = Date.now() - startTime;
    document.getElementById("milisecond").innerText = Math.floor(
      elapsed % 1000,
    );
    document.getElementById("sec").innerText = Math.floor(
      (elapsed % 60000) / 1000,
    );
    document.getElementById("min").innerText = Math.floor(elapsed / 60000);
  }, 10);
}

//stop button
function stop() {
  console.log("stop");
  clearInterval(id);
}

//clear Interval

let count = 1;
//marking scheme
function mark() {
  console.log("fg");
  let list = document.getElementById("list");
  list.classList.remove("hidden");
  let newTr = document.createElement("tr");
  let newTd1 = document.createElement("td");
  let newTd2 = document.createElement("td");
  newTd2.innerText = count;
  count++;
  let second = document.getElementById("sec").innerText;
  let minute = document.getElementById("min").innerText;
  let mSecond = document.getElementById("milisecond").innerText;
  let dta = `${minute}:${second}.${mSecond}`;
  newTd1.innerText = dta;
  newTr.append(newTd2);
  newTr.append(newTd1);
  document.getElementById("list").append(newTr);
}

function clearStopWatch() {
  clearInterval(id);
  document.getElementById("milisecond").innerText = 0;
  document.getElementById("sec").innerText = "00";
  document.getElementById("min").innerHTML = "00";
  document.getElementById("list").innerHTML = "";
  window.location.reload();
}
