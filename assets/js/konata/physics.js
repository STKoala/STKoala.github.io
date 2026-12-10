/**
 * Live2D-style Second-Order Spring & Pendulum Physics Solver
 * Simulates hair chains, ahoge bounce, ribbon jiggle, skirt follow-through,
 * bag swing, and interactive touch impulses.
 */

class Spring {
  constructor({ stiffness = 90, damping = 10, value = 0, clamp = 1.5 } = {}) {
    this.stiffness = stiffness;
    this.damping = damping;
    this.value = value;
    this.velocity = 0;
    this.clamp = clamp;
  }

  step(target, dt, extraAccel = 0) {
    // Sub-step for rock-solid stability even on frame hiccups
    const steps = dt > 0.02 ? 2 : 1;
    const h = Math.min(dt, 0.05) / steps;
    for (let i = 0; i < steps; i++) {
      const accel = (target - this.value) * this.stiffness - this.velocity * this.damping + extraAccel;
      this.velocity += accel * h;
      this.value += this.velocity * h;
      if (this.value > this.clamp) {
        this.value = this.clamp;
        this.velocity *= -0.25;
      } else if (this.value < -this.clamp) {
        this.value = -this.clamp;
        this.velocity *= -0.25;
      }
    }
    return this.value;
  }

  impulse(vel) {
    this.velocity += vel;
  }
}

export class KonataPhysics {
  constructor() {
    // Multi-segment hair chains (live2d pendulum feel)
    this.backHairMid = new Spring({ stiffness: 52, damping: 5.5, clamp: 1.8 });
    this.backHairTip = new Spring({ stiffness: 32, damping: 4.0, clamp: 2.2 });
    this.frontHairSway = new Spring({ stiffness: 78, damping: 7.2, clamp: 1.5 });
    this.sideLockL = new Spring({ stiffness: 65, damping: 5.2, clamp: 1.8 });
    this.sideLockR = new Spring({ stiffness: 62, damping: 5.0, clamp: 1.8 });

    // Bouncy ahoge on top of crown
    this.ahoge = new Spring({ stiffness: 125, damping: 5.0, clamp: 2.2 });

    // Outfit secondary motion
    this.ribbonX = new Spring({ stiffness: 105, damping: 7.8, clamp: 1.5 });
    this.ribbonY = new Spring({ stiffness: 135, damping: 8.5, clamp: 1.5 });
    this.skirt = new Spring({ stiffness: 56, damping: 6.2, clamp: 1.5 });
    this.bag = new Spring({ stiffness: 28, damping: 3.4, clamp: 2.0 });

    // Interactive touch spring responses
    this.headSquash = new Spring({ stiffness: 190, damping: 10.5, clamp: 1.0 });
    this.cheekBounce = new Spring({ stiffness: 210, damping: 9.5, clamp: 1.0 });
    this.armBounce = new Spring({ stiffness: 110, damping: 8.0, clamp: 1.2 });

    this.springs = [
      this.backHairMid, this.backHairTip, this.frontHairSway, this.sideLockL, this.sideLockR,
      this.ahoge, this.ribbonX, this.ribbonY, this.skirt, this.bag,
      this.headSquash, this.cheekBounce, this.armBounce,
    ];
    this.reset();
  }

  reset() {
    for (const spring of this.springs) spring.value = spring.velocity = 0;
    this.prevHeadX = 0;
    this.prevHeadY = 0;
    this.prevHeadZ = 0;
    this.prevBodyX = 0;
    this.time = 0;
  }

  triggerHeadPat() {
    this.headSquash.impulse(-5.2);
    this.ahoge.impulse(9.5);
    this.sideLockL.impulse(-3.2);
    this.sideLockR.impulse(3.2);
    this.backHairMid.impulse(1.8);
  }

  triggerCheekPoke(side = 1) {
    this.cheekBounce.impulse(side * 6.5);
    this.frontHairSway.impulse(-side * 3.5);
    this.ahoge.impulse(-side * 6.0);
  }

  triggerRibbonBoop() {
    this.ribbonY.impulse(-7.5);
    this.ribbonX.impulse((Math.random() > 0.5 ? 1 : -1) * 5.5);
    this.armBounce.impulse(2.8);
  }

  triggerBagTap() {
    this.bag.impulse(-7.2);
    this.skirt.impulse(-2.2);
  }

  update(params, dt, enabled = true) {
    this.time += dt;
    const hx = params.angleX / 30; // [-1, 1]
    const hy = params.angleY / 30;
    const hz = params.angleZ / 25;
    const bx = params.bodyX / 10;
    const wind = params.wind || 0;

    // Angular & translational velocities feed pendulum inertia!
    const safeDt = Math.max(dt, 0.004);
    const vhx = Math.max(-12, Math.min(12, (hx - this.prevHeadX) / safeDt));
    const vhy = Math.max(-12, Math.min(12, (hy - this.prevHeadY) / safeDt));
    const vhz = Math.max(-12, Math.min(12, (hz - this.prevHeadZ) / safeDt));
    const vbx = Math.max(-12, Math.min(12, (bx - this.prevBodyX) / safeDt));

    this.prevHeadX = hx;
    this.prevHeadY = hy;
    this.prevHeadZ = hz;
    this.prevBodyX = bx;

    if (!enabled) {
      // Smoothly relax everything to rest when physics toggle is off
      const decay = Math.exp(-dt * 8);
      for (const spring of this.springs) {
        spring.value *= decay;
        spring.velocity *= decay;
      }
      return this.getOutput();
    }

    // Gentle organic breeze turbulence
    const gust =
      wind * 0.72 +
      (Math.abs(wind) * 0.35 + 0.06) * Math.sin(this.time * 2.1) +
      (Math.abs(wind) * 0.22 + 0.03) * Math.sin(this.time * 4.7 + 1.2);

    // Back hair 2-stage pendulum: tilts with gravity + opposes head/body acceleration + wind
    const backTargetMid = -hz * 0.42 - bx * 0.22 + gust * 0.55;
    this.backHairMid.step(backTargetMid, dt, -vhx * 5.2 - vhz * 4.0 - vbx * 6.5);

    const backTargetTip = this.backHairMid.value * 1.15 + gust * 0.48 + 0.04 * Math.sin(this.time * 1.7);
    this.backHairTip.step(backTargetTip, dt, -vhx * 2.6 + (this.backHairMid.velocity) * 2.8);

    // Front bangs & dangling cyan side-locks
    const frontTarget = -hz * 0.32 + gust * 0.35;
    this.frontHairSway.step(frontTarget, dt, -vhx * 4.5 - vhz * 3.5);

    const sideTargetL = -hz * 0.45 + gust * 0.46 + 0.03 * Math.sin(this.time * 2.4);
    const sideTargetR = -hz * 0.45 + gust * 0.46 + 0.03 * Math.sin(this.time * 2.4 + 0.9);
    this.sideLockL.step(sideTargetL, dt, -vhx * 6.0 - vhz * 4.5);
    this.sideLockR.step(sideTargetR, dt, -vhx * 6.0 - vhz * 4.5);

    // Ahoge bounces enthusiastically on head pitch/roll + gentle idle wiggle
    const ahogeTarget = -hz * 0.55 + hy * 0.28 + gust * 0.45 + 0.05 * Math.sin(this.time * 3.3);
    this.ahoge.step(ahogeTarget, dt, -vhx * 7.5 + vhy * 6.5 - vhz * 8.0);

    // Orange ribbon jiggles with breathing & torso sway
    const breathDelta = Math.cos(this.time * 2.15) * 0.12;
    this.ribbonX.step(-bx * 0.25 + gust * 0.18, dt, -vbx * 7.0 - vhx * 2.0);
    this.ribbonY.step((params.breath - 0.5) * 0.22 + breathDelta, dt, vhy * 3.2);

    // Skirt & heavy school bag follow body inertia
    this.skirt.step(-bx * 0.32 + gust * 0.22, dt, -vbx * 6.5);
    this.bag.step(-bx * 0.45 + gust * 0.12, dt, -vbx * 9.0);

    // Touch reactions relax cleanly back to 0
    this.headSquash.step(0, dt);
    this.cheekBounce.step(0, dt);
    this.armBounce.step(0, dt);

    return this.getOutput();
  }

  getOutput() {
    return {
      backHairMid: this.backHairMid.value,
      backHairTip: this.backHairTip.value,
      frontHairSway: this.frontHairSway.value,
      sideLockL: this.sideLockL.value,
      sideLockR: this.sideLockR.value,
      ahoge: this.ahoge.value,
      ribbonX: this.ribbonX.value,
      ribbonY: this.ribbonY.value,
      skirt: this.skirt.value,
      bag: this.bag.value,
      headSquash: this.headSquash.value,
      cheekBounce: this.cheekBounce.value,
      armBounce: this.armBounce.value,
      time: this.time,
    };
  }
}
