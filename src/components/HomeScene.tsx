import Cloud from './Cloud'
import styles from './HomeScene.module.css'

// Original cartoon scene: clouds, rolling grass and a red doghouse.
// The sky is the page background colour.
//
// Clouds are plain HTML positioned by percentage, so they are never cropped when the
// window shape changes. Edit this list to move, resize, add or remove clouds.
const clouds = [
  { left: '4%', top: '10%', width: 'clamp(100px, 16vw, 280px)' },
  { left: '22%', top: '30%', width: 'clamp(80px, 11vw, 200px)' },
  { left: '64%', top: '14%', width: 'clamp(90px, 13vw, 230px)' },
  { left: '82%', top: '38%', width: 'clamp(70px, 9vw, 170px)' },
]

// The ground and doghouse are one SVG on a 1600 x 700 canvas. It scales to fill the
// scene and crops the sides on narrow screens, so the doghouse sits at x = 800 (centre)
// to stay in view. The hill paths run past the canvas edges so no outline shows there.

function Tuft({ x, y }: { x: number; y: number }) {
  return (
    <path
      className={styles.tuft}
      d={`M ${x} ${y} l -9 -22 M ${x} ${y} l 0 -28 M ${x} ${y} l 9 -22`}
    />
  )
}

function Flower({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path className={styles.stem} d={`M ${x} ${y} l 0 -30`} />
      <circle className={styles.petal} cx={x} cy={y - 36} r="11" />
      <circle className={styles.flowerCentre} cx={x} cy={y - 36} r="4" />
    </g>
  )
}

export default function HomeScene() {
  return (
    <div className={styles.scene}>
      {clouds.map((cloud) => (
        <Cloud key={cloud.left} style={cloud} />
      ))}

      <svg
        className={styles.svg}
        viewBox="0 0 1600 700"
        preserveAspectRatio="xMidYMax slice"
        role="img"
        aria-label="A red doghouse on a green lawn under a blue sky with white clouds"
      >
        {/* Grass: back hill, then front lawn */}
        <path
          className={styles.hillBack}
          d="M -40 520 L 0 520 Q 330 430 700 515 T 1600 495 L 1640 495 L 1640 760 L -40 760 Z"
        />
        <path
          className={styles.hillFront}
          d="M -40 580 L 0 580 Q 400 545 800 568 T 1600 556 L 1640 556 L 1640 760 L -40 760 Z"
        />

        {/* Doghouse */}
        <ellipse className={styles.shadow} cx="800" cy="598" rx="175" ry="13" />
        <path
          className={styles.wall}
          d="M 670 596 L 670 430 L 800 330 L 930 430 L 930 596 Z"
        />
        <path
          className={styles.plank}
          d="M 710 430 L 710 590 M 890 430 L 890 590"
        />
        <circle className={styles.atticWindow} cx="800" cy="402" r="17" />
        <path
          className={styles.door}
          d="M 750 596 L 750 500 A 50 50 0 0 1 850 500 L 850 596 Z"
        />
        <path
          className={styles.roofOutline}
          d="M 648 446 L 800 322 L 952 446"
        />
        <path className={styles.roof} d="M 648 446 L 800 322 L 952 446" />

        {/* Details on the lawn */}
        <Tuft x={150} y={640} />
        <Tuft x={360} y={610} />
        <Tuft x={520} y={662} />
        <Tuft x={1060} y={632} />
        <Tuft x={1240} y={602} />
        <Tuft x={1440} y={655} />
        <Flower x={250} y={650} />
        <Flower x={1160} y={660} />
        <Flower x={1345} y={625} />
      </svg>
    </div>
  )
}