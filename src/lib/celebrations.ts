import confetti from 'canvas-confetti';

export const celebrateLessonComplete = () => {
  // Fire confetti from the right side
  confetti({
    particleCount: 80,
    spread: 60,
    origin: { x: 0.9, y: 0.6 }
  });
  
  // Fire confetti from the left side
  confetti({
    particleCount: 80,
    spread: 60,
    origin: { x: 0.1, y: 0.6 }
  });
};

export const celebratePracticeComplete = (score: number, total: number) => {
  const ratio = score / total;
  
  if (ratio === 1) {
    // Perfect score - big celebration!
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#9333EA', '#C4F82A', '#22D3EE']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#9333EA', '#C4F82A', '#22D3EE']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    
    frame();
  } else if (ratio >= 0.7) {
    // Good score
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  } else if (ratio >= 0.5) {
    // Passing score - modest celebration
    confetti({
      particleCount: 50,
      spread: 50,
      origin: { y: 0.7 }
    });
  }
  // No celebration for less than 50%
};

export const celebrateStreak = (days: number) => {
  if (days % 7 === 0) {
    // Weekly streak milestone
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#9333EA', '#C4F82A', '#F59E0B', '#EC4899']
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }
};
