function createBirds(count = 8) {
  const root = document.getElementById("birds-root");
  const counter = document.getElementById("counter");
  let score = 0;
  for (let i = 0; i < count; i++) {
    const b = document.createElement("div");
    b.className = "bird";
    b.innerHTML = `<img src="bird.gif" alt="bird" width="100" height="100" />`;

    b.style.top = Math.random() * 80 + "vh";

    const goRight = Math.random() > 0.5;

    const duration = (6 + Math.random() * 8).toFixed(2) + "s";

    b.style.animation = `${
      goRight ? "fly-right" : "fly-left"
    } ${duration} linear -1s infinite`;

    b.addEventListener(
      "click",
      function (e) {
        this.style.left = `${e.pageX - 30}px`;
        this.style.top = `${e.pageY - 55}px`;
        this.style.animation = "none";
        this.style.transform = "rotate(90deg)";
        this.children[0].src = "shooted bird.png";
        b.style.animation = `killed 2s ease-in forwards`;
        score++;
        counter.innerText = score;
        setTimeout(() => {
          if (score == count) {
            alert("you have shotted all birds");
          }
        }, 1000);
      },
      { once: true }
    );

    root.appendChild(b);
  }
}
let birdsCount = parseInt(prompt("Enter number of birds:", 8)) || 8;
createBirds(birdsCount);
