var [hours, minutes, seconds, milliseconds] = [0, 0, 0, 0];
var display = document.getElementById('display');
var timer = null;

function stopwatch() {
    milliseconds += 10;
    if (milliseconds === 1000) {
        milliseconds = 0;
        seconds++;
        if (seconds === 60) {
            seconds = 0;
            minutes++;
            if (minutes === 60) {
                minutes = 0;
                hours++;
            }
        }
    }

    var h = hours < 10 ? "0" + hours : hours;
    var m = minutes < 10 ? "0" + minutes : minutes;
    var s = seconds < 10 ? "0" + seconds : seconds;
    var ms = milliseconds.toString().padStart(3, '0');

    display.textContent = `${h}:${m}:${s}:${ms}`;
}

document.getElementById('startBtn').addEventListener('click', function() {
    if (timer !== null) clearInterval(timer);
    timer = setInterval(stopwatch, 10);
});

document.getElementById('stopBtn').addEventListener('click', function() {
    clearInterval(timer);
});

document.getElementById('resetBtn').addEventListener('click', function() {
    clearInterval(timer);
    [hours, minutes, seconds, milliseconds] = [0, 0, 0, 0];
    display.textContent = "00:00:00:000";
});
