import Phaser from 'phaser'
import { layoutBalloons, type BalloonSlot } from '../logic/layout'
import type { BalloonSpec } from '../logic/types'
import type { BalloonLooks, BalloonView, EyeLook } from './types'

const TEXTURE_KEY = 'balloon'
const SPARK_KEY = 'spark'
const TEXTURE_WIDTH = 256
const TEXTURE_HEIGHT = 300
// The ellipse inside the texture: its center, size, and the knot below it.
const CENTER_X = 128
const CENTER_Y = 130
const ELLIPSE_WIDTH = 200
const ELLIPSE_HEIGHT = 240
const TEXTURE_RADIUS = ELLIPSE_HEIGHT / 2
const SPARK_SIZE = 16
// Light shades from the rim (dark) to the middle (white). Tinting multiplies them, so the balloon keeps its hue.
const SHADES = [0.55, 0.64, 0.73, 0.82, 0.9, 0.96, 1]
const SHADE_STEP = 0.055
const SHADE_SHIFT = 3

// The label is sized in texture units: the whole balloon body is scaled to the balloon's radius.
const LABEL_FONT_UNITS = 104
const LABEL_OUTLINE_UNITS = 12
const LABEL_RESOLUTION = 2

const ENTRANCE_DURATION_MS = 480
const ENTRANCE_STAGGER_MS = 10
const IDLE_RISE_UNITS = 14
const IDLE_TILT = 0.06
const IDLE_RISE_MS = 1500
const IDLE_TILT_MS = 2100
const IDLE_STAGGER_MS = 110
const HOVER_SCALE = 1.1
const HOVER_MS = 120

const POP_DURATION_MS = 180
const POP_SCALE = 1.3
const SHARD_COUNT = 12
const SHARD_MIN_MS = 340
const SHARD_MAX_MS = 560
const SHARD_GRAVITY_RATIO = 0.8
const BURST_MS = 280
const BURST_GROWTH = 2
const CONFETTI_COUNT = 44
const CONFETTI_MIN_MS = 1000
const CONFETTI_MAX_MS = 1900

const SHAKE_DURATION_MS = 50
const SHAKE_DISTANCE_RATIO = 0.12
const SHAKE_REPEATS = 2
const RING_WIDTH_RATIO = 0.07
const RING_MIN_WIDTH = 3
const RING_GROWTH = 1.18

interface BalloonSprite {
  spec: BalloonSpec
  slotIndex: number
  look: EyeLook
  // Placed, popped and shaken by the scene.
  container: Phaser.GameObjects.Container
  // Scaled to the balloon's radius and moved by the idle animation.
  body: Phaser.GameObjects.Container
  image: Phaser.GameObjects.Image
  label: Phaser.GameObjects.Text | null
  idle: Phaser.Tweens.Tween[]
}

function toCss(color: number): string {
  return `#${color.toString(16).padStart(6, '0')}`
}

function gray(value: number): number {
  const channel = Math.round(255 * value)
  return (channel << 16) | (channel << 8) | channel
}

// Draws the balloons and reports taps. It holds no game rules: React owns the state and sends views.
export class BalloonScene extends Phaser.Scene {
  private readonly sprites = new Map<string, BalloonSprite>()
  private slots: BalloonSlot[] = []
  private ring: Phaser.GameObjects.Graphics | null = null
  private view: BalloonView | null = null
  private layoutKey = ''
  private lastPulseSeq = 0
  private celebrated = false
  private ready = false
  private readonly onPress: (id: string) => void

  constructor(onPress: (id: string) => void) {
    super('balloon-scene')
    this.onPress = onPress
  }

  create(): void {
    this.createTextures()
    this.ring = this.add.graphics()
    this.game.canvas.setAttribute('aria-hidden', 'true')
    this.scale.on('resize', this.relayout, this)
    this.events.once('shutdown', () => this.scale.off('resize', this.relayout, this))
    this.ready = true
    if (this.view) this.render(this.view)
  }

  // Called by the engine every time React has a new view. It may arrive before the scene is ready.
  applyView(view: BalloonView): void {
    this.view = view
    if (this.ready) this.render(view)
  }

  private createTextures(): void {
    const art = this.make.graphics({}, false)

    // Body: a shaded ellipse, darker at the rim and lighter toward the upper left, like a lit balloon.
    SHADES.forEach((shade, step) => {
      art.fillStyle(gray(shade), 1)
      const shrink = 1 - step * SHADE_STEP
      art.fillEllipse(
        CENTER_X - step * SHADE_SHIFT,
        CENTER_Y - step * SHADE_SHIFT,
        ELLIPSE_WIDTH * shrink,
        ELLIPSE_HEIGHT * shrink,
      )
    })
    // Knot and a short curly string.
    const knotTop = CENTER_Y + TEXTURE_RADIUS - 4
    art.fillStyle(gray(0.7), 1)
    art.fillTriangle(CENTER_X, knotTop, CENTER_X - 14, knotTop + 22, CENTER_X + 14, knotTop + 22)
    art.lineStyle(3, gray(0.85), 1)
    art.beginPath()
    art.moveTo(CENTER_X, knotTop + 22)
    art.lineTo(CENTER_X + 6, knotTop + 30)
    art.lineTo(CENTER_X - 5, knotTop + 38)
    art.lineTo(CENTER_X + 4, knotTop + 44)
    art.strokePath()
    art.generateTexture(TEXTURE_KEY, TEXTURE_WIDTH, TEXTURE_HEIGHT)
    art.clear()

    art.fillStyle(0xffffff, 1)
    art.fillCircle(SPARK_SIZE / 2, SPARK_SIZE / 2, SPARK_SIZE / 2)
    art.generateTexture(SPARK_KEY, SPARK_SIZE, SPARK_SIZE)
    art.destroy()
  }

  private render(view: BalloonView): void {
    if (view.layoutKey !== this.layoutKey) this.rebuild(view)
    this.popRemoved(view)
    this.applyLooks(view.looks)
    this.relayout()
    this.syncIdle(view)
    this.drawRing(view)
    this.shake(view)
    this.celebrate(view)
  }

  private rebuild(view: BalloonView): void {
    this.sprites.forEach((sprite) => sprite.container.destroy())
    this.sprites.clear()
    this.layoutKey = view.layoutKey
    this.lastPulseSeq = view.pulse?.seq ?? 0
    this.celebrated = false
    view.balloons.forEach((spec, slotIndex) => {
      const sprite = this.createSprite(spec, slotIndex, view)
      this.sprites.set(spec.id, sprite)
    })
  }

  private createSprite(spec: BalloonSpec, slotIndex: number, view: BalloonView): BalloonSprite {
    const image = this.add.image(0, 0, TEXTURE_KEY)
    image.setOrigin(CENTER_X / TEXTURE_WIDTH, CENTER_Y / TEXTURE_HEIGHT)
    image.setInteractive({ useHandCursor: true })

    const label =
      spec.value === null
        ? null
        : this.add
            .text(0, 0, String(spec.value), {
              fontFamily: view.looks.fontFamily,
              fontStyle: 'bold',
              fontSize: `${LABEL_FONT_UNITS}px`,
            })
            .setOrigin(0.5)
            .setResolution(LABEL_RESOLUTION)
    const body = this.add.container(0, 0, label ? [image, label] : [image])
    const container = this.add.container(0, 0, [body])
    const sprite: BalloonSprite = { spec, slotIndex, look: view.looks.target, container, body, image, label, idle: [] }

    image.on('pointerdown', () => this.onPress(spec.id))
    image.on('pointerover', () => this.hover(sprite, HOVER_SCALE))
    image.on('pointerout', () => this.hover(sprite, 1))

    if (!view.reduceMotion) {
      container.setScale(0)
      this.tweens.add({
        targets: container,
        scale: 1,
        duration: ENTRANCE_DURATION_MS,
        delay: slotIndex * ENTRANCE_STAGGER_MS,
        ease: 'Back.easeOut',
      })
    }
    return sprite
  }

  private hover(sprite: BalloonSprite, scale: number): void {
    if (this.view?.reduceMotion) return
    this.tweens.add({ targets: sprite.container, scale, duration: HOVER_MS, ease: 'Sine.easeOut' })
  }

  private applyLooks(looks: BalloonLooks): void {
    this.sprites.forEach((sprite) => {
      const { spec, container, image, label } = sprite
      sprite.look =
        spec.kind === 'target' ? looks.target : looks.distractors[spec.variant % looks.distractors.length]
      image.setTint(sprite.look.color)
      container.setAlpha(sprite.look.alpha)
      label?.setColor(toCss(looks.text))
      label?.setStroke(toCss(looks.textOutline), LABEL_OUTLINE_UNITS)
    })
  }

  // The balloons float and sway gently, unless the player asked for less motion.
  private syncIdle(view: BalloonView): void {
    this.sprites.forEach((sprite) => {
      if (view.reduceMotion && sprite.idle.length > 0) {
        sprite.idle.forEach((tween) => tween.stop())
        sprite.idle = []
        sprite.body.setPosition(0, 0).setRotation(0)
      } else if (!view.reduceMotion && sprite.idle.length === 0) {
        sprite.idle = this.startIdle(sprite)
      }
    })
  }

  private startIdle({ body, slotIndex }: BalloonSprite): Phaser.Tweens.Tween[] {
    const delay = slotIndex * IDLE_STAGGER_MS
    body.setRotation(-IDLE_TILT)
    return [
      this.tweens.add({
        targets: body,
        y: -IDLE_RISE_UNITS,
        duration: IDLE_RISE_MS + slotIndex * 60,
        delay,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      }),
      this.tweens.add({
        targets: body,
        rotation: IDLE_TILT,
        duration: IDLE_TILT_MS + slotIndex * 80,
        delay,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      }),
    ]
  }

  private popRemoved(view: BalloonView): void {
    view.poppedIds.forEach((id) => {
      const sprite = this.sprites.get(id)
      if (!sprite) return
      this.sprites.delete(id)
      sprite.idle.forEach((tween) => tween.stop())
      const slot = this.slots[sprite.slotIndex]
      if (view.reduceMotion || !slot) {
        sprite.container.destroy()
        return
      }
      this.burst(slot, sprite.look)
      this.tweens.add({
        targets: sprite.container,
        scale: sprite.container.scale * POP_SCALE,
        alpha: 0,
        duration: POP_DURATION_MS,
        ease: 'Quad.easeOut',
        onComplete: () => sprite.container.destroy(),
      })
    })
  }

  // A pop leaves an expanding ring and a spray of little pieces in the balloon's own color and strength.
  private burst(slot: BalloonSlot, look: EyeLook): void {
    const ring = this.add.graphics({ x: slot.x, y: slot.y })
    ring.lineStyle(Math.max(RING_MIN_WIDTH, slot.radius * RING_WIDTH_RATIO), look.color, look.alpha)
    ring.strokeCircle(0, 0, slot.radius)
    this.tweens.add({
      targets: ring,
      scale: BURST_GROWTH,
      alpha: 0,
      duration: BURST_MS,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    })

    for (let piece = 0; piece < SHARD_COUNT; piece += 1) {
      const angle = (piece / SHARD_COUNT) * Math.PI * 2 + Phaser.Math.FloatBetween(-0.2, 0.2)
      const distance = slot.radius * Phaser.Math.FloatBetween(1, 2.1)
      const shard = this.add.image(slot.x, slot.y, SPARK_KEY)
      shard.setTint(look.color).setAlpha(look.alpha)
      shard.setScale((slot.radius / SPARK_SIZE) * Phaser.Math.FloatBetween(0.25, 0.55))
      this.tweens.add({
        targets: shard,
        x: slot.x + Math.cos(angle) * distance,
        y: slot.y + Math.sin(angle) * distance + slot.radius * SHARD_GRAVITY_RATIO,
        scale: 0,
        alpha: 0,
        duration: Phaser.Math.Between(SHARD_MIN_MS, SHARD_MAX_MS),
        ease: 'Cubic.easeOut',
        onComplete: () => shard.destroy(),
      })
    }
  }

  // When the last red balloon is gone, confetti in the game's colors falls over the play area.
  private celebrate(view: BalloonView): void {
    const targets = view.balloons.filter((balloon) => balloon.kind === 'target')
    const finished = targets.length > 0 && targets.every((balloon) => view.poppedIds.includes(balloon.id))
    if (!finished || this.celebrated) return
    this.celebrated = true
    if (view.reduceMotion) return

    const looks = [view.looks.target, ...view.looks.distractors]
    const { width, height } = this.scale
    const size = Math.min(width, height) / SPARK_SIZE
    for (let piece = 0; piece < CONFETTI_COUNT; piece += 1) {
      const look = looks[piece % looks.length]
      const confetti = this.add.image(Phaser.Math.Between(0, width), -SPARK_SIZE, SPARK_KEY)
      confetti.setTint(look.color).setAlpha(look.alpha)
      confetti.setScale(size * Phaser.Math.FloatBetween(0.03, 0.07))
      this.tweens.add({
        targets: confetti,
        y: height + SPARK_SIZE,
        x: confetti.x + Phaser.Math.Between(-width * 0.1, width * 0.1),
        duration: Phaser.Math.Between(CONFETTI_MIN_MS, CONFETTI_MAX_MS),
        delay: Phaser.Math.Between(0, 400),
        ease: 'Sine.easeIn',
        onComplete: () => confetti.destroy(),
      })
    }
  }

  private shake(view: BalloonView): void {
    const { pulse } = view
    if (!pulse || pulse.seq === this.lastPulseSeq) return
    this.lastPulseSeq = pulse.seq
    const sprite = this.sprites.get(pulse.id)
    const slot = sprite ? this.slots[sprite.slotIndex] : undefined
    if (!sprite || !slot || view.reduceMotion) return
    this.tweens.add({
      targets: sprite.container,
      x: slot.x + slot.radius * SHAKE_DISTANCE_RATIO,
      duration: SHAKE_DURATION_MS,
      yoyo: true,
      repeat: SHAKE_REPEATS,
      onComplete: () => sprite.container.setX(slot.x),
    })
  }

  private relayout(): void {
    const view = this.view
    if (!view || !this.ready) return
    const { width, height } = this.scale
    this.slots = layoutBalloons({ count: view.balloons.length, width, height, seed: view.layoutSeed })
    this.sprites.forEach((sprite) => {
      const slot = this.slots[sprite.slotIndex]
      if (!slot) return
      sprite.container.setPosition(slot.x, slot.y)
      sprite.body.setScale(slot.radius / TEXTURE_RADIUS)
    })
    this.drawRing(view)
  }

  // A ring that follows keyboard focus, so players who use the keyboard can see which balloon is selected.
  private drawRing(view: BalloonView): void {
    const ring = this.ring
    if (!ring) return
    ring.clear()
    const sprite = view.highlightId ? this.sprites.get(view.highlightId) : undefined
    const slot = sprite ? this.slots[sprite.slotIndex] : undefined
    if (!sprite || !slot) return
    ring.lineStyle(Math.max(RING_MIN_WIDTH, slot.radius * RING_WIDTH_RATIO), view.looks.highlight, 1)
    ring.strokeEllipse(
      slot.x,
      slot.y,
      ELLIPSE_WIDTH * (slot.radius / TEXTURE_RADIUS) * RING_GROWTH,
      2 * slot.radius * RING_GROWTH,
    )
  }
}
