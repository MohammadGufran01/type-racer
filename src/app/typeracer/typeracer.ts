import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-typeracer',
  imports: [],
  templateUrl: './typeracer.html',
  styleUrl: './typeracer.css'
})
export class Typeracer {

  paragraphs = [
    'The quick brown fox jumps over the lazy dog.',

    'Practice makes perfect, so keep typing and improve your speed every day.',

    'Learning something new takes time, patience, and regular practice.',

    'The best way to improve your typing speed is to practice consistently.',

    'Today is a great day to learn something new and improve your skills.',

    'Good communication is an important skill for success in both work and life.',

    'Technology is changing the way we work, learn, and communicate with others.',

    'Small improvements every day can lead to big results over time.',

    'Stay focused on your goal and do not give up when things become difficult.',

    'A positive attitude can help you solve problems and handle difficult situations.',

    'The internet has made it easier than ever to find information and learn new skills.',

    'Java is a popular programming language used to build many different applications.',

    'Writing clean and simple code makes software easier to understand and maintain.',

    'Every developer makes mistakes, but learning from those mistakes makes you better.',

    'Building projects is one of the best ways to improve your programming skills.',

    'The more you practice, the more confident you become in your abilities.',

    'Success does not happen overnight, but consistent effort can make a big difference.',

    'Sometimes the simplest solution is the best solution to a programming problem.',

    'Good habits and regular practice can help you achieve your goals faster.',

    'Never stop learning because there is always something new to discover.'
  ];

  text = this.paragraphs[0];

  // Game data
  time = signal(0);
  wpm = signal(0);
  accuracy = signal(100);

  // User typing
  typedText = signal('');

  // Game state
  isStarted = signal(false);
  finished = signal(false);

  // Countdown
  countdown = signal(0);
  showGo = signal(false);

  // Timers
  timer: ReturnType<typeof setInterval> | null = null;
  countdownTimer: ReturnType<typeof setInterval> | null = null;
  goTimer: ReturnType<typeof setTimeout> | null = null;

  totalKeystrokes = signal(0)
  correctKeystrokes = signal(0)
  

  // ==========================================
  // START GAME
  // ==========================================

  newGame() {

    // Stop all old timers
    this.clearTimers();
    const randomIndex = Math.floor(
      Math.random() * this.paragraphs.length
    );
    this.text = this.paragraphs[randomIndex]
    // Reset everything
    this.time.set(0);
    this.wpm.set(0);
    this.accuracy.set(100);
    this.typedText.set('');

    this.isStarted.set(false);
    this.finished.set(false);

    this.countdown.set(3);
    this.showGo.set(false);


    // Start countdown
    this.countdownTimer = setInterval(() => {

      this.countdown.update(value => value - 1);

      // Countdown finished
      if (this.countdown() === 0) {

        this.clearCountdown();

        // Show GO
        this.showGo.set(true);

        // Start typing
        this.isStarted.set(true);

        // Start timer
        this.startTimer();


        // Hide GO after 500ms
        this.goTimer = setTimeout(() => {

          this.showGo.set(false);
          this.goTimer = null;

        }, 500);
      }

    }, 1000);
  }


  // ==========================================
  // USER TYPING
  // ==========================================

  handleTyping(event: Event) {

    const input = event.target as HTMLTextAreaElement;

    this.typedText.set(input.value);

    // Calculate accuracy
    this.calculateAccuracy();

    // Calculate WPM
    this.calculateWPM();

    // Check if typing is complete
    if (input.value === this.text) {

      this.finishGame();

    }
  }


  // ==========================================
  // ACCURACY
  // ==========================================

  calculateAccuracy() {

    const typed = this.typedText();

    // Nothing typed
    if (typed.length === 0) {

      this.accuracy.set(100);

      return;
    }


    let correctCharacters = 0;


    for (let i = 0; i < typed.length; i++) {

      if (typed[i] === this.text[i]) {

        correctCharacters++;

      }

    }


    const result =
      (correctCharacters / typed.length) * 100;


    this.accuracy.set(Math.round(result));
  }


  // ==========================================
  // WPM
  // ==========================================

  calculateWPM() {

    const characters = this.typedText().length;

    const seconds = this.time();


    // Timer has not started
    if (seconds === 0) {

      this.wpm.set(0);

      return;
    }


    const minutes = seconds / 60;


    const result =
      characters / 5 / minutes;


    this.wpm.set(Math.round(result));
  }


  // ==========================================
  // START TIMER
  // ==========================================

  startTimer() {

    // Don't create another timer
    if (this.timer !== null) {

      return;
    }


    this.timer = setInterval(() => {

      // Increase time by 1 second
      this.time.update(value => value + 1);

      // Update WPM
      this.calculateWPM();

    }, 1000);
  }


  // ==========================================
  // FINISH GAME
  // ==========================================

  finishGame() {

    this.finished.set(true);

    this.isStarted.set(false);

    this.clearTimers();
  }



  clearTimers() {

    this.clearCountdown();


    if (this.timer !== null) {

      clearInterval(this.timer);

      this.timer = null;
    }


    // Clear GO timeout
    if (this.goTimer !== null) {

      clearTimeout(this.goTimer);

      this.goTimer = null;
    }
  }


  // ==========================================
  // CLEAR COUNTDOWN
  // ==========================================

  clearCountdown() {

    if (this.countdownTimer !== null) {

      clearInterval(this.countdownTimer);

      this.countdownTimer = null;
    }
  }

} 