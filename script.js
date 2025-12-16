const fan = document.querySelector('.fan');
const button = document.getElementById('toggleBtn');
const speedControl = document.getElementById('speedControl');

let rotation = 0;
let angularVelocity = 0;
let spinning = false;
let force = parseFloat(speedControl.value);
const friction = 0.97;

function rotateFan() {
  if (spinning) angularVelocity += force;  // accelerate
  angularVelocity *= friction;             // apply friction
  rotation += angularVelocity;             // update rotation
  fan.style.transform = `rotate(${rotation}deg)`; // rotate around center
  requestAnimationFrame(rotateFan);
}

// Start/Stop fan
button.addEventListener('click', () => { spinning = !spinning; });

// Adjust speed
speedControl.addEventListener('input', (e) => { force = parseFloat(e.target.value); });

// Start animation
rotateFan();
