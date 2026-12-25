auMain01.play();
// vidStart.play();

// setTimeout(() => {
//   console.log('Video finished!');
//   vidStart.className = 'hide';
// }, 3000);

playBtn.onclick = function () {
  menuPage.className = "hide";
  SelectLevel.className = "show";
  auClick.play();
};
levelOne.onclick = function () {
  auClick.play();
  SelectLevel.className = "hide";
  levelOnePage.className = "show";
  end.className = "hide";

  auMain02.play();
  auMain01.pause();

  fillDoogh();
  moshtary1();
};
MenuTop.onclick = function () {
  auClick.play();
  levelOne.className = "hide";
  MenuSettings.className = "show";
  backMenuSettings.className = "show";
};
closeMenuSettings.onclick = function () {
  auClick.play();
  levelOne.className = "show";
  MenuSettings.className = "hide";
  backMenuSettings.className = "hide";
};

Settings.onclick = function () {
  auClick.play();

  levelOne.className = "hide";
  MenuSettings.className = "hide";

  backMenuSettings.className = "show";
  Settings01.className = "show";
};
closeSettings01.onclick = function () {
  auClick.play();
  levelOne.className = "show";
  MenuSettings.className = "show";

  backMenuSettings.className = "show";
  Settings01.className = "hide";
};

HomePage.onclick = function () {
  auClick.play();
  levelOne.className = "hide";
  MenuSettings.className = "hide";
  menuPage.className = "show";
  backMenuSettings.className = "hide";
};

MenuLevelOnePage.onclick = function () {
  auClick.play();
  MenuLevelOnePage01.className = "show";
  edame.className = "show";
};
function resetGame() {
  auMain02.pause();
  auMain02.currentTime = 0;
  auMain02.play();
  clearTimeout(timerDoogh);
  fillDoogh();
  parch.className = "";

  parch.style.display = "fill";
  parch1.style.display = "";

  livan1.style.display = "none";
  livan1.className = "";

  clearTimeout(timerFill);
  clearTimeout(timerAmade);
  clearTimeout(timerSokhte);
  moshtary1();

  man.style.display = "none";
  man.className = "";
  woman.style.display = "none";
  woman.className = "";
  oldWoman.style.display = "none";
  oldWoman.className = "";
  oldMan.style.display = "none";
  oldMan.className = "";
  food.style.display = "none";
  siniBardashteShode = false;
  noonInSini = false;
  diziInSini = false;
  sini.className = "";
  dizi.style.display = "none";
  diziBardashteShode = false;
  darhalPodkht = false;
}
Restart.onclick = function () {
  auClick.play();
  resetGame();
  MenuLevelOnePage01.className = "hide";
};
Continued.onclick = function () {
  auClick.play();
  MenuLevelOnePage01.className = "hide";
};
HomePage01.onclick = function () {
  auClick.play();
  MenuLevelOnePage01.className = "hide";
  menuPage.className = "show";
};
closeLevelOnePage.onclick = function () {
  auClick.play();

  MenuLevelOnePage01.className = "hide";
};

end__background_return.addEventListener("click", () => {
  auClick.play();
  end.className = "hide";
  SelectLevel.className = "show";
});
end__background_HomePage.addEventListener("click", () => {
  auClick.play();
  end.className = "hide";
  menuPage.className = "show";
});
let satisfiedCount = 0;
let dissatisfiedCount = 0;
function customerSatisfied() {
  satisfiedCount++;
}

function customerDissatisfied() {
  dissatisfiedCount++;
  console.log("مشتری ناراضی:", dissatisfiedCount);
}
let diziBardashteShode = false;
let darhalPodkht = false;
let timerAmade;
let timerSokhte;

putDizi.onclick = function () {
  if (
    !diziBardashteShode &&
    !siniBardashteShode &&
    !darhalPodkht &&
    !dooghIsUp
  ) {
    auDizi1.play();

    clearTimeout(timerAmade);
    clearTimeout(timerSokhte);
    dizi.style.display = "block";
    darhalPodkht = true;
    dizi.className = "pokht";
    timerAmade = setTimeout(() => {
      if (darhalPodkht) {
        dizi.className = "amade";
        auDizi1.pause();
        auDizi2.play();
      }
    }, 8000);

    timerSokhte = setTimeout(() => {
      if (darhalPodkht) {
        dizi.className = "sokhte";
      }
    }, 18000);
  }
};

dizi.onclick = function () {
  if (dizi.className === "amade" && !dooghIsUp) {
    clearTimeout(timerAmade);
    clearTimeout(timerSokhte);
    diziBardashteShode = true;
    darhalPodkht = false;
    dizi.style.display = "none";
    dizi.className = "";
    move(dizi1);
  } else if (dizi.className === "sokhte" && !dooghIsUp) {
    clearTimeout(timerAmade);
    clearTimeout(timerSokhte);
    darhalPodkht = false;
    diziBardashteShode = true;
    dizi.style.display = "none";
    dizi.className = "";
    move(dizi2);
  }
};

zobale.onclick = function () {
  if (!dooghIsUp) {
    dizi1.style.display = "none";
    dizi2.style.display = "none";
    diziBardashteShode = false;
    siniBardashteShode = false;
    sini.className = "";
    noonInSini = false;
    diziInSini = false;
    dizi3.style.display = "none";
    noon1.style.display = "none";
    food.style.display = "none";
    auZobale.play();
  }
};

let noonInSini = false;
let diziInSini = false;
let siniBardashteShode = false;

noon.onclick = function () {
  if (!diziBardashteShode && !dooghIsUp && !siniBardashteShode) {
    if (diziInSini) {
      sini.className = "full";
      noonInSini = true;
    } else {
      sini.className = "noonOn";
      noonInSini = true;
    }
  }
};

sini.onclick = function () {
  if (dizi1.style.display == "block") {
    if (noonInSini) {
      sini.className = "full";
      diziInSini = true;
      dizi1.style.display = "none";
      diziBardashteShode = false;
    } else {
      sini.className = "diziOn";
      diziInSini = true;
      dizi1.style.display = "none";
      diziBardashteShode = false;
    }
  } else {
    if (!dooghIsUp) {
      if (noonInSini && diziInSini) {
        sini.className = "khali";
        move(food);
        diziInSini = true;
        siniBardashteShode = true;
      } else if (noonInSini) {
        sini.className = "khali";
        move(noon1);
        siniBardashteShode = true;
      } else if (diziInSini) {
        sini.className = "khali";
        move(dizi3);
        siniBardashteShode = true;
      }
    }
  }
};

let timerDoogh;
let timerFill;
let dooghIsUp = false;

function fillDoogh() {
  if (!dooghIsUp) {
    timerDoogh = setTimeout(() => {
      parch1.className = "Up";
    }, 300);
    timerFill = setTimeout(() => {
      parch1.style.display = "none";
      livan1.style.display = "none";
      parch1.className = "";
      parch.className = "fill";
      auDogh.play();
    }, 2300);
    timerFill = setTimeout(() => {
      parch1.style.display = "block";
      livan2.style.display = "block";
      parch.className = "";
    }, 8900);
  }
}

livan2.onclick = function () {
  if (!diziBardashteShode && !siniBardashteShode) {
    move(doogh);
    livan2.style.display = "none";
    dooghIsUp = true;
  }
};

function move(x) {
  x.style.display = "block";
  document.addEventListener("mousemove", function (e) {
    x.style.left = e.clientX + "px";
    x.style.top = e.clientY + "px";
  });
}

function moshtary1() {
  setTimeout(() => {
    man.style.display = "block";
    man.className = "manCame";
  }, 5000);
  setTimeout(() => {
    woman.style.display = "block";
    woman.className = "womanCame";
  }, 12000);
  setTimeout(() => {
    oldWoman.style.display = "block";
    oldWoman.className = "oldWomanCame";
  }, 18000);
}

function moshtary2() {
  setTimeout(() => {
    oldMan.style.display = "block";
    oldMan.className = "oldManCame";
  }, 3000);
}

man.addEventListener("animationend", function (e) {
  if (e.animationName === "moveMan") {
    sefaresh.style.display = "block";
    man.className = "happyMan";
  } else if (e.animationName === "manHappy") {
    man.className = "angryMan";
  } else if (e.animationName === "manAngry") {
    man.className = "manLeaves";
    sefaresh.style.display = "none";
    moshtary2();
    kamKardanClient();
    customerDissatisfied();
  }
});

woman.addEventListener("animationend", function (e) {
  if (e.animationName === "moveWoman") {
    sefaresh1.style.display = "block";
    woman.className = "happyWoman";
  } else if (e.animationName === "womanHappy") {
    woman.className = "angryWoman";
  } else if (e.animationName === "womanAngry") {
    woman.className = "womanLeaves";
    sefaresh1.style.display = "none";
    kamKardanClient();
    customerDissatisfied();
  }
});

oldWoman.addEventListener("animationend", function (e) {
  if (e.animationName === "moveOldWoman") {
    sefaresh2.style.display = "block";
    oldWoman.className = "happyOldWoman";
  } else if (e.animationName === "oldWomanHappy") {
    oldWoman.className = "angryOldWoman";
  } else if (e.animationName === "oldWomanAngry") {
    oldWoman.className = "oldWomanLeaves";
    sefaresh2.style.display = "none";
    kamKardanClient();
    customerDissatisfied();
  }
});

oldMan.addEventListener("animationend", function (e) {
  if (e.animationName === "moveOldMan") {
    sefaresh3.style.display = "block";
    oldMan.className = "happyOldMan";
  } else if (e.animationName === "oldManHappy") {
    oldMan.className = "angryOldMan";
  } else if (e.animationName === "oldManAngry") {
    oldMan.className = "oldManLeaves";
    kamKardanClient();
    sefaresh3.style.display = "none";
    customerDissatisfied();
  }
});

man.onclick = function () {
  if (food.style.display === "block" && man.className !== "manCame") {
    sefaresh.style.display = "none";
    food.style.display = "none";
    customerSatisfied();

    siniBardashteShode = false;
    noonInSini = false;
    diziInSini = false;
    sini.className = "";
    man.className = "manLeaves";
    kamKardanClient();
    // moshtary2();
    manCoin.className = "coin1";
  }
};

woman.onclick = function () {
  if (woman.className === "womanCame") return;

  const wantsDizi = getComputedStyle(diziWoman).display === "block";
  const wantsDoogh = getComputedStyle(dooghWoman).display === "block";

  if (food.style.display === "block" && wantsDizi) {
    food.style.display = "none";
    siniBardashteShode = false;
    noonInSini = false;
    diziInSini = false;
    sini.className = "";
    diziWoman.style.display = "none";
  } else if (doogh.style.display === "block" && wantsDoogh) {
    doogh.style.display = "none";
    dooghWoman.style.display = "none";
    dooghIsUp = false;
    livan1.style.display = "block";
    fillDoogh();
  } else {
    return;
  }

  if (
    getComputedStyle(diziWoman).display === "none" &&
    getComputedStyle(dooghWoman).display === "none"
  ) {
    sefaresh1.style.display = "none";
    woman.className = "womanLeaves";
    womanCoin.className = "coin2";
    kamKardanClient();
    customerSatisfied();
  }
};

oldWoman.onclick = function () {
  if (woman.className === "oldWomanCame") return;

  const wantsDoogh = getComputedStyle(dooghOldWoman).display === "block";

  if (doogh.style.display === "block" && wantsDoogh) {
    doogh.style.display = "none";
    dooghOldWoman.style.display = "none";
    customerSatisfied();
    dooghIsUp = false;
    livan1.style.display = "block";
    fillDoogh();
    sefaresh2.style.display = "none";
    oldWoman.className = "oldWomanLeaves";
    oldwomanCoin.className = "coin1";
    kamKardanClient();
  } else {
    return;
  }
};

oldMan.onclick = function () {
  if (oldMan.className === "oldManCame") return;
  const wantsDizi = getComputedStyle(diziOldMan).display === "block";
  if (food.style.display === "block" && wantsDizi) {
    customerSatisfied();
    sefaresh3.style.display = "none";
    food.style.display = "none";
    siniBardashteShode = false;
    noonInSini = false;
    diziInSini = false;
    sini.className = "";
    diziOldMan.style.display = "none";
    oldMan.className = "oldManLeaves";
    oldmanCoin.className = "coin1";
    kamKardanClient();
  } else {
    return;
  }
};
function showFinalResult() {
  console.log("راضی:", satisfiedCount);
  console.log("ناراضی:", dissatisfiedCount);
  end__background_satisfied.innerText = satisfiedCount;
  end__background_dissatisfied.innerText = dissatisfiedCount;
}
function kamKardanClient() {
  let tedad = Number(clientBox.innerText);
  if (tedad > 0) {
    clientBox.innerText = tedad - 1;
  }
  if (Number(clientBox.innerText) === 0) {
    showFinalResult();
    end.className = "show";
  }
  end__background_money.innerText = coinBox.innerText;
}

manCoin.addEventListener("click", () => {
  moshtary2();
  addCoin(manCoin);
});

womanCoin.addEventListener("click", () => {
  addCoin(womanCoin);
});

oldwomanCoin.addEventListener("click", () => {
  addCoin(oldwomanCoin);
});

oldmanCoin.addEventListener("click", () => {
  addCoin(oldmanCoin);
});

function addCoin(coin) {
  let tedad = Number(coinBox.innerText);
  if (coin.className == "coin1") {
    coinBox.innerText = tedad + 100;
  } else if (coin.className == "coin2") {
    coinBox.innerText = tedad + 150;
  }
  coin.className = "";
}
