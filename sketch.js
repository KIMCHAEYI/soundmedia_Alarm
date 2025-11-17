let button;
let hoursInput;
let minutesInput;
let secondsInput;

let targetHour = null;
let targetMinute = null;
let targetSecond = null;
let armed = false;  
let played = false;  

let alert; 

function preload() {
  alert = loadSound('alert.mp3'); 
}

function setup() {
  createCanvas(400, 400);
  textAlign(CENTER, CENTER);
  textSize(20);

  hoursInput = createInput();
  hoursInput.size(30);
  hoursInput.position(140, 65);

  minutesInput = createInput();
  minutesInput.size(30);
  minutesInput.position(180, 65);

  secondsInput = createInput();
  secondsInput.size(30);
  secondsInput.position(220, 65);

  button = createButton('알람 설정');
  button.position(170, 100);
  button.mousePressed(setTime); 
}

function draw() {
  background(149, 178, 142);

  // 현재 시간
  const h = hour();
  const m = minute();
  const s = second();
  fill(255);
  text("현재 시각  " + h + ":" + nf(m, 2) + ":" + nf(s, 2), width/2, height/2 - 20);

  // 목표 시간
  if (armed) {
    text(
      "알람이 " + targetHour + ":" + nf(targetMinute, 2) + ":" + nf(targetSecond, 2) + " 에 울립니다.",
      width/2,
      height/2 + 20
    );
  } 

  if (armed && !played) {
    if (h === targetHour && m === targetMinute && s === targetSecond) {
      alert.stop(); 
      alert.play();
      played = true;
      console.log("알람 울림");
    }
  }
}

function setTime() {
  const hVal = int(hoursInput.value() || 0);
  const mVal = int(minutesInput.value() || 0);
  const sVal = int(secondsInput.value() || 0);

  const valid =
    hVal >= 0 && hVal <= 23 &&
    mVal >= 0 && mVal <= 59 &&
    sVal >= 0 && sVal <= 59;

  if (!valid) {
    console.log("시간 입력 방법 수정 필요");
    return;
  }

  targetHour = hVal;
  targetMinute = mVal;
  targetSecond = sVal;
  armed = true;
  played = false; 
  console.log(targetHour + "시 " + targetMinute + "분 " + targetSecond + "초로 알람 설정");
}
