document.addEventListener("DOMContentLoaded", () => {
  const envelope = document.getElementById("envelope");
  const flap = document.querySelector(".flap");
  const letter = document.getElementById("letter");

  let opened = false;

  envelope.addEventListener("click", () => {
    if (opened) return;
    opened = true;

    console.log("CLICK WORKED ✅");

    flap.style.transform = "rotateX(180deg)";

setTimeout(() => {
  letter.style.opacity = "1";
  letter.style.transform = "translate(-50%, -60%)";
}, 600);

    playMusic();
    typeWriter();
    startHearts();
  });

  function playMusic() {
    const audio = document.getElementById("myAudio");
    audio.volume = 0;
    audio.play().catch(() => {});

    let volume = 0;
    const fade = setInterval(() => {
      if (volume < 1) {
        volume += 0.05;
        audio.volume = volume;
      } else {
        clearInterval(fade);
      }
    }, 200);
  }

  const text = `Dear Love,
Hiiii loveee, happpyy 1st monthsary. Thanks for everything and sacrifices, it's our first month from the time that the roleta decides hehe. That roleta knows that day that I love youuu already, that first kiss and first cry. It's been a while when we first talk, the "house your they?", I didn't know that the search is over when I send that message to you. Now I know why I can't change myself from being clingy to cold hearted one, just because of my past heartbreak. And now I know why, and I'm thankful that I didn't change that, that's because one day I'll meet you in that platform and with all doubts in my heart, it all gone when I cry that day. I know that everything happens for a reason and God itself just trained me for being tough, even though there's so much chaos and heartbreaks, and so much learnings. And I'm thankful because you are deserving for what I'm now, you deserve all of me and please don't question yourself love, just because you didn't give me something or what, you deserve this kind of treatment. I know it's our first months and there's so much problems in the future, but one thing for sure, I'll stay with you and loved you no matter. Happyyyy first monthsary loveeee hehe, this my first time to feel this kind of feelings mweheh, and this my first time to feel the real loved, thanks for everything, and don't worryyy I won't leave youuu, I'll loved you and choose you everyday. Thanks so muchhh loveee for everything, iloveyouuuuuuuu so muchhh. 
`;

  let i = 0;

  function typeWriter() {
    const msg = document.getElementById("message");

    function typing() {
      if (i < text.length) {
        msg.innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 40);
      }
    }

    typing();
  }

  function startHearts() {
    setInterval(() => {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.innerHTML = "💖";

      heart.style.left = Math.random() * 100 + "vw";

      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 5000);
    }, 300);
  }
});


