// Press a button to choose your path
// See the README file for more information

/* VARIABLES */
let enterButton;
let a1Button;
let a2Button;
let b1Button;
let b2Button;
let next2Button;
let next3Button;
let next4Button;
let next5Button;
let next6Button;
let next7Button;
let next8Button;
let next9Button;
let next11Button;
let next12Button;
let next13Button;
let next14Button;
let next15Button;
let next16Button;
let next17Button;
let exitButton;
let replayButton;



let screen = 0;

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(600, 400);
  textAlign(CENTER);
  textSize(20);
  noStroke();

  // Set up the home screen
  background("pink");
  text(
    "Welcome! Ready to test your brain with a little math magic?",
    width / 2,
    height / 2 - 100
  );

  // Create buttons for all screens
  enterButton = new Sprite(width/2, height/2+100);
  a1Button = new Sprite(-200, -200);
  a2Button = new Sprite(-50, -50);
  b1Button = new Sprite(-100, -100);
  b2Button = new Sprite(-150, -150);
  next2Button = new Sprite(-250, -250);
  next3Button = new Sprite(-300, -300);
  next4Button = new Sprite(-350, -350);
  next5Button = new Sprite(-400, -400);
  next6Button = new Sprite(-450, -450);
  next7Button = new Sprite(-500, -500);
  next8Button = new Sprite(-550, -550);
  next9Button = new Sprite(-600, -600);
  next11Button = new Sprite(-650, -650);
  next12Button = new Sprite(-700, -700);
  next13Button = new Sprite(-750, -750);
  next14Button = new Sprite(-800, -800);
  next15Button = new Sprite(-850, -850);
  next16Button = new Sprite(-900, -900);
  next17Button = new Sprite(-950, -950);
  replayButton = new Sprite(-1000, -1000);
  exitButton = new Sprite(-1050, -1050);
  

}

/* DRAW LOOP REPEATS */
function draw() {
  // Display enter button
  enterButton.w = 100;
  enterButton.h = 50;
  enterButton.collider = "k";
  enterButton.color = "plum";
  enterButton.text = "Enter";

  

  // Check enter button
  if (enterButton.mouse.presses()) {
    print("pressed");
    showScreen1();
    
  screen = 1;

  }

  if (screen == 1) {
    if (a1Button.mouse.presses()) {
      print("Display Challenge 1");
      showScreen2();
      screen = 2;
      
    } else if (a2Button.mouse.presses()) {
      print("Display Challenge 2");
      showScreen11();
      screen = 11;
    }
  
  }

  else if (screen == 2) {
    if (next2Button.mouse.presses()) {
      showScreen3();
      screen = 3;
    }
  }

  else if (screen == 3) {
    if (next3Button.mouse.presses()) {
      showScreen4();
      screen = 4;
    }
  }

  else if (screen == 4) {
    if (next4Button.mouse.presses()) {
      showScreen5();
      screen = 5;
    }
  }

  else if (screen == 5) {
    if (next5Button.mouse.presses()) {
      showScreen6();
      screen = 6;
    }
  }

  else if (screen == 6) {
    if (next6Button.mouse.presses()) {
      showScreen7();
      screen = 7;
    }
  }

  else if (screen == 7) {
    if (next7Button.mouse.presses()) {
      showScreen8();
      screen = 8;
    }
  }

  else if (screen == 8) {
    if (next8Button.mouse.presses()) {
      showScreen9();
      screen = 9;
    }
  }

  else if (screen == 9) {
    if (next9Button.mouse.presses()) {
      showScreen10();
      screen = 10;
    }
  }
  

  else if (screen == 10) {
    if (a2Button.mouse.presses()) {
      showScreen11();
      screen = 11;
    } else if (exitButton.mouse.presses()) {
      exit();
      screen = 18;
    }
  }

  else if (screen == 11) {
    if (next11Button.mouse.presses()) {
      showScreen12();
      screen = 12;
    }
  }

    else if (screen == 12) {
    if (next12Button.mouse.presses()) {
      showScreen13();
      screen = 13;
    }
  }

  else if (screen == 13) {
    if (next13Button.mouse.presses()) {
      showScreen14();
      screen = 14;
    }
  }

  else if (screen == 14) {
    if (next14Button.mouse.presses()) {
      showScreen15();
      screen = 15;
    }
  }

  else if (screen == 15) {
    if (next15Button.mouse.presses()) {
      showScreen16();
      screen = 16;
    }
  }

  else if (screen == 16) {
    if (next16Button.mouse.presses()) {
      showScreen17();
      screen = 17;
    }
  }

  else if (screen == 17) {
    if (a1Button.mouse.presses()) {
      showScreen2();
      screen = 2;
    } else if (exitButton.mouse.presses()) {
      exit();
      screen = 18;
    }
  }

  else if (screen == 18) {
    if (replayButton.mouse.presses()) {
      showScreen1();
      screen = 1;
    }
  }



  


  

  function showScreen1() {
    background("paleturquoise");
    text("Choose one of the challenges below.", width/2, height/2-100);
    enterButton.pos = {x: -100, y: -100};
    replayButton.pos = { x: -200, y: -200 };

    // Add A1 button
    a1Button.pos = {x: width / 2 - 150, y: height / 2 + 100};
    a1Button.w = 120;
    a1Button.h = 50;
    a1Button.collider = "k";
    a1Button.color = "plum";
    a1Button.text = "Challenge 1";

    // Add A2 button
    a2Button.pos = {x: width / 2 + 150, y: height / 2 + 100};
    a2Button.w = 120;
    a2Button.h = 50;
    a2Button.collider = "k";
    a2Button.color = "plum";
    a2Button.text = "Challenge 2";
    
  }

  function showScreen2() {
    background("palegreen");
    text("Great choice!\n I'm going to predict the outcome of your calculations.\n \nDon't worry, I won't ask you to reveal your secret number.", width/2, height/2-100);
    // Move extra buttons off screen
    a1Button.pos = { x: -200, y: -200 };
    a2Button.pos = { x: -50, y: -50 };
    exitButton.pos = { x: -200, y: -200 };

    // Add next2Button button
    next2Button.pos = {x: width / 2, y: height / 2 + 100};
    next2Button.w = 100;
    next2Button.h = 50;
    next2Button.collider = "k";
    next2Button.color = "plum";
    next2Button.text = "Next";
  }

  function showScreen3() {
    background("lavender");
    text("First, think of any number. Keep it completely to yourself.", width/2, height/2-100);
    // Move extra buttons off screen
    next2Button.pos = { x: -100, y: -100 };

    // Add next3Button button
    next3Button.pos = {x: width / 2, y: height / 2 + 100};
    next3Button.w = 100;
    next3Button.h = 50;
    next3Button.collider = "k";
    next3Button.color = "plum";
    next3Button.text = "Next";
  }

  function showScreen4() {
    background("mediumorchid");
    text("Now, multiply your number by 2.", width/2, height/2-100);
    // Move extra buttons off screen
    next3Button.pos = { x: -100, y: -100 };

    // Add next4Button button
    next4Button.pos = {x: width / 2, y: height / 2 + 100};
    next4Button.w = 100;
    next4Button.h = 50;
    next4Button.collider = "k";
    next4Button.color = "plum";
    next4Button.text = "Next";
  }

    function showScreen5() {
    background("ivory");
    text("Nice! Next, add 10.", width/2, height/2-100);
    // Move extra buttons off screen
    next4Button.pos = { x: -100, y: -100 };

    // Add next5Button button
    next5Button.pos = {x: width / 2, y: height / 2 + 100};
    next5Button.w = 100;
    next5Button.h = 50;
    next5Button.collider = "k";
    next5Button.color = "plum";
    next5Button.text = "Next";

  }
  function showScreen6() {
    background("beige");
    text("Done? Great. Now divide your answer by 2.", width/2, height/2-100);
    // Move extra buttons off screen
    next5Button.pos = { x: -100, y: -100 };

    // Add next6Button button
    next6Button.pos = {x: width / 2, y: height / 2 + 100};
    next6Button.w = 100;
    next6Button.h = 50;
    next6Button.collider = "k";
    next6Button.color = "plum";
    next6Button.text = "Next";

  }
  function showScreen7() {
    background("oldlace");
    text("One last step. Subtract the original number you started with.", width/2, height/2-100);
    // Move extra buttons off screen
    next6Button.pos = { x: -100, y: -100 };

    // Add next7Button button
    next7Button.pos = {x: width / 2, y: height / 2 + 100};
    next7Button.w = 100;
    next7Button.h = 50;
    next7Button.collider = "k";
    next7Button.color = "plum";
    next7Button.text = "Next";

  }
  function showScreen8() {
    background("linen");
    text("Ready for the surprise?\n \n\n\n🎉 Your answer should be... 5!", width/2, height/2-100);
    // Move extra buttons off screen
    next7Button.pos = { x: -100, y: -100 };

    // Add next8Button button
    next8Button.pos = {x: width / 2, y: height / 2 + 100};
    next8Button.w = 100;
    next8Button.h = 50;
    next8Button.collider = "k";
    next8Button.color = "plum";
    next8Button.text = "Next";

  }
  function showScreen9() {
    background("lightblue");
    text("Pretty amazing, right?\n \nNo matter what number you picked,\n \nyou'll always end up with 5.", width/2, height/2-100);
    // Move extra buttons off screen
    next8Button.pos = { x: -100, y: -100 };

    // Add next9Button button
    next9Button.pos = {x: width / 2, y: height / 2 + 100};
    next9Button.w = 100;
    next9Button.h = 50;
    next9Button.collider = "k";
    next9Button.color = "plum";
    next9Button.text = "Next";

  }

  function showScreen10() {
    background("palegreen");
    text("Want to try another challenge?", width/2, height/2-100);
    // Move extra buttons off screen
    next9Button.pos = { x: -200, y: -200 };

    // Add A2 button
    a2Button.pos = {x: width / 2 - 150, y: height / 2 + 100};
    a2Button.w = 150;
    a2Button.h = 50;
    a2Button.collider = "k";
    a2Button.color = "plum";
    a2Button.text = "Challenge 2";

    // Add exit button
    exitButton.pos = {x: width / 2 + 150, y: height / 2 + 100};
    exitButton.w = 100;
    exitButton.h = 50;
    exitButton.collider = "k";
    exitButton.color = "plum";
    exitButton.text = "Exit";
    
  }

  function showScreen11() {
    background("teal");
    text("Think this one's easy? Let's see!\n \nOnce again, choose any secret number. Don't tell me what it is.", width/2, height/2-100);
    // Move extra buttons off screen
    a2Button.pos = { x: -100, y: -100 };
    a1Button.pos = { x: -100, y: -100 };
    exitButton.pos = { x: -100, y: -100 };

    // Add next11Button button
    next11Button.pos = {x: width / 2, y: height / 2 + 100};
    next11Button.w = 100;
    next11Button.h = 50;
    next11Button.collider = "k";
    next11Button.color = "plum";
    next11Button.text = "Next";

  }
  
  function showScreen12() {
    background("olivedrab");
    text("Multiply your number by 3. Now add 12.", width/2, height/2-100);
    // Move extra buttons off screen
    next11Button.pos = { x: -100, y: -100 };

    // Add next12Button button
    next12Button.pos = {x: width / 2, y: height / 2 + 100};
    next12Button.w = 100;
    next12Button.h = 50;
    next12Button.collider = "k";
    next12Button.color = "plum";
    next12Button.text = "Next";

  }
  function showScreen13() {
    background("goldenrod");
    text("Great! Next, divide your answer by 3.", width/2, height/2-100);
    // Move extra buttons off screen
    next12Button.pos = { x: -100, y: -100 };

    // Add next13Button button
    next13Button.pos = {x: width / 2, y: height / 2 + 100};
    next13Button.w = 100;
    next13Button.h = 50;
    next13Button.collider = "k";
    next13Button.color = "plum";
    next13Button.text = "Next";

  }

    function showScreen14() {
    background("peru");
    text("Almost there. Now subtract 4.", width/2, height/2-100);
    // Move extra buttons off screen
    next13Button.pos = { x: -100, y: -100 };

    // Add next14Button button
    next14Button.pos = {x: width / 2, y: height / 2 + 100};
    next14Button.w = 100;
    next14Button.h = 50;
    next14Button.collider = "k";
    next14Button.color = "plum";
    next14Button.text = "Next";

  }

    function showScreen15() {
    background("rosybrown");
    text("Take a look at your final answer.", width/2, height/2-100);
    // Move extra buttons off screen
    next14Button.pos = { x: -100, y: -100 };

    // Add next15Button button
    next15Button.pos = {x: width / 2, y: height / 2 + 100};
    next15Button.w = 100;
    next15Button.h = 50;
    next15Button.collider = "k";
    next15Button.color = "plum";
    next15Button.text = "Next";

  }

  function showScreen16() {
    background("lavender");
    text("🎉 It's the exact same number you started with!\n \nNo matter which number you chose, \n\nthese calculations always bring you right back\n\n to your original secret number.", width/2, height/2-100);
    // Move extra buttons off screen
    next15Button.pos = { x: -100, y: -100 };

    // Add next16Button button
    next16Button.pos = {x: width / 2, y: height / 2 + 100};
    next16Button.w = 100;
    next16Button.h = 50;
    next16Button.collider = "k";
    next16Button.color = "plum";
    next16Button.text = "Next";

  }

    function showScreen17() {
    background("lightorange");
    text("Want to try another challenge?", width/2, height/2-100);
    // Move extra buttons off screen
    next16Button.pos = { x: -100, y: -100 };

    // Add A1 button
    a1Button.pos = {x: width / 2 - 150, y: height / 2 + 100};
    a1Button.w = 150;
    a1Button.h = 50;
    a1Button.collider = "k";
    a1Button.color = "plum";
    a1Button.text = "Challenge 1";

    // Add exit button
    exitButton.pos = {x: width / 2 + 150, y: height / 2 + 100};
    exitButton.w = 100;
    exitButton.h = 50;
    exitButton.collider = "k";
    exitButton.color = "plum";
    exitButton.text = "Exit";

  }


  function exit() {
    print("Display screen 5");
    background("lightgreen");
    text("Congratulations!\n \nYou've completed the Math Challenge.\n \nDo you want to replay?", width / 2, height / 2 - 100);
    
    // Move extra buttons off screen
    exitButton.pos = { x: -200, y: -200 };
    a1Button.pos = { x: -100, y: -100 };
    a2Button.pos = { x: -100, y: -100 };

    // Add exit button
    replayButton.pos = {x: width / 2, y: height / 2 + 100};
    replayButton.w = 100;
    replayButton.h = 50;
    replayButton.collider = "k";
    replayButton.color = "plum";
    replayButton.text = "Replay";

  }

  function showShapes() {
    ellipse();
  }

  print(screen);
  
}

/* FUNCTIONS TO DISPLAY SCREENS */
