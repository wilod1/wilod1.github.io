
import Cloud from './Cloud'
import styles from './HomeScene.module.css'

const clouds = [
  { left: '4%', top: '10%', width: 'clamp(110px, 16vw, 260px)' },
  { left: '25%', top: '29%', width: 'clamp(85px, 11vw, 180px)' },
  { left: '64%', top: '12%', width: 'clamp(100px, 14vw, 230px)' },
  { left: '83%', top: '37%', width: 'clamp(75px, 9vw, 160px)' },
  { left: '87%', top: '5%', width: 'clamp(75px, 10vw, 165px)' },
]

function GrassTuft({
  x,
  y,
  scale = 1,
  rotate = 0,
}: {
  x: number
  y: number
  scale?: number
  rotate?: number
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}
      className={styles.grassTuft}
    >
      <path d="
        M 0 0 Q -5 -11 -14 -18
        M 0 0 Q -3 -15 1 -27
        M 0 0 Q 5 -12 15 -19
        M -2 -2 Q -12 -7 -19 -8
        M 2 -2 Q 11 -7 19 -10
      " />
    </g>
  )
}

function Flower({
  x,
  y,
  scale = 1,
}: {
  x: number
  y: number
  scale?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        className={styles.stem}
        d="M 0 0 Q -5 -15 1 -29"
      />
      <path
        className={styles.stem}
        d="M 0 -12 Q -10 -19 -14 -14"
      />

      <g className={styles.petal}>
        <ellipse cx="-8" cy="-36" rx="6" ry="7" />
        <ellipse cx="8" cy="-35" rx="6" ry="7" />
        <ellipse cx="0" cy="-44" rx="6" ry="7" />
        <ellipse cx="1" cy="-27" rx="6" ry="7" />
      </g>

      <circle
        className={styles.flowerCentre}
        cx="0"
        cy="-36"
        r="4"
      />
    </g>
  )
}

export default function HomeScene({
  showDoghouse = true,
}: {
  showDoghouse?: boolean
}) {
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
        aria-label="A red doghouse with Woodstock on its roof, surrounded by layered green grassy hills and wildflowers"
      >
        {/* Distant hills */}
        <path
          className={styles.hillBack}
          d="
            M -40 490
            C 35 457 91 425 166 439
            C 232 450 258 481 330 468
            C 397 455 434 408 514 414
            C 598 420 626 470 712 454
            C 790 438 823 396 904 405
            C 990 414 1022 456 1099 442
            C 1170 429 1213 388 1290 395
            C 1375 402 1411 449 1494 438
            C 1550 430 1594 420 1640 430
            L 1640 760 L -40 760 Z
          "
        />

        {/* Middle hill */}
        <path
          className={styles.hillMiddle}
          d="
            M -40 540
            C 45 506 112 488 193 507
            C 266 524 302 557 383 537
            C 460 518 506 474 589 486
            C 665 498 696 545 776 526
            C 848 509 897 469 978 484
            C 1064 500 1097 546 1184 525
            C 1260 506 1305 471 1390 483
            C 1480 496 1530 536 1640 508
            L 1640 760 L -40 760 Z
          "
        />

        {/* Foreground lawn */}
        <path
          className={styles.hillFront}
          d="
            M -40 587
            C 40 558 111 551 184 567
            C 253 582 300 604 375 587
            C 449 570 490 542 570 553
            C 648 563 686 596 764 585
            C 838 574 882 545 962 554
            C 1040 563 1083 597 1164 582
            C 1243 568 1294 541 1371 552
            C 1450 563 1502 591 1640 558
            L 1640 760 L -40 760 Z
          "
        />

        {/* Distant meadow texture */}
        <g className={styles.textureBack}>
          <path d="
            M 75 485 q 8 -9 15 -7
            M 95 478 q 4 -8 10 -9
            M 180 468 q 7 -8 14 -7
            M 212 474 q 5 -6 11 -5
            M 365 459 q 7 -8 14 -7
            M 391 455 q 5 -7 10 -6
            M 548 439 q 8 -8 16 -6
            M 580 444 q 6 -7 12 -6
            M 742 444 q 8 -7 15 -5
            M 770 438 q 5 -8 11 -7
            M 933 426 q 7 -8 15 -6
            M 960 431 q 5 -7 11 -6
            M 1120 454 q 7 -8 13 -6
            M 1150 448 q 5 -7 12 -5
            M 1320 425 q 8 -8 15 -7
            M 1350 430 q 6 -7 12 -5
            M 1500 462 q 7 -8 14 -6
            M 1530 456 q 5 -7 11 -6
          " />
        </g>

        {/* Middle hill texture */}
        <g className={styles.textureMiddle}>
          <path d="
            M 48 535 q 7 -12 13 -10
            M 66 529 q 4 -9 11 -9
            M 120 515 q 8 -10 15 -8
            M 145 519 q 5 -8 11 -7
            M 280 547 q 7 -10 14 -8
            M 302 540 q 5 -8 12 -7
            M 440 520 q 8 -11 16 -9
            M 464 515 q 5 -9 12 -8
            M 625 505 q 8 -10 15 -8
            M 650 510 q 5 -8 11 -7
            M 820 523 q 8 -10 15 -8
            M 844 516 q 5 -8 12 -7
            M 1010 510 q 8 -10 15 -8
            M 1034 516 q 5 -8 12 -7
            M 1215 519 q 8 -11 15 -9
            M 1240 513 q 5 -8 11 -7
            M 1440 518 q 8 -10 15 -8
            M 1465 526 q 5 -8 12 -7
          " />
        </g>

                {showDoghouse && (
          <>

        {/* Doghouse shadow */}
        <path
          className={styles.shadow}
          d="
            M 615 650
            Q 690 641 780 646
            Q 900 638 990 650
            Q 1000 656 970 660
            Q 800 671 630 660
            Q 600 657 615 650
            Z
          "
        />

        {/* Doghouse body */}
        <path
          className={styles.body}
          d="
            M 680 514
            Q 800 509 920 515
            L 916 654
            Q 800 658 684 654
            Z
          "
        />

        {/* Interior wood lines: clipped to an inset body shape */}
        <defs>
          <clipPath
            id="doghouseBodyInteriorClip"
            clipPathUnits="userSpaceOnUse"
          >
            <path d="
              M 687 520
              Q 800 515 913 521
              L 909 648
              Q 800 652 691 648
              Z
            " />
          </clipPath>
        </defs>

        <g
          className={styles.bodyDetail}
          clipPath="url(#doghouseBodyInteriorClip)"
        >
          {/* New upper interior line */}
          <path d="M 700 536 Q 800 539 900 536" />

          {/* Three lower continuous plank lines */}
          <path d="M 697 570 Q 800 573 903 570" />
          <path d="M 695 606 Q 800 609 905 606" />
          <path d="M 694 638 Q 800 641 906 638" />
        </g>

        {/* Doghouse roof */}
        <path
          className={styles.roof}
          d="
            M 672 383
            Q 800 378 928 383
            L 978 525
            Q 982 537 969 539
            Q 800 550 631 539
            Q 618 537 622 525
            Z
          "
        />

        
        {/* Roof planks - all lines safely inside the roof */}
        <defs>
        <clipPath
            id="doghouseRoofInteriorClip"
            clipPathUnits="userSpaceOnUse"
        >
            <path d="
            M 680 391
            Q 800 386 920 391
            L 964 520
            Q 800 534 636 520
            Z
            " />
        </clipPath>
        </defs>

        <g
        className={styles.roofDetail}
        clipPath="url(#doghouseRoofInteriorClip)"
        >
        {/* Upper line */}
        <path d="
            M 691 414
            Q 800 420 909 413
        " />

        {/* Second line */}
        <path d="
            M 674 449
            Q 745 457 810 452
            Q 875 446 927 453
        " />

        {/* Middle line */}
        <path d="
            M 651 485
            Q 728 478 800 490
            Q 872 498 949 482
        " />

        {/* Bottom line */}
        <path d="
            M 643 512
            Q 710 507 791 518
            Q 885 525 958 510
        " />
        </g>


        {/* Actual Woodstock PNG */}
        <image
          href="/images/woodstock.png"
          x="735"
          y="310"
          width="70"
          height="83"
          preserveAspectRatio="xMidYMax meet"
        />

        {/* Jagged grass underneath doghouse */}
        <path
          className={styles.baseGrass}
          d="
            M 615 654
            Q 624 647 633 651
            L 640 640 L 645 653
            L 655 645 L 657 658
            L 671 642 L 675 658
            L 687 647 L 689 660
            L 702 650 L 708 662
            L 719 647 L 724 662
            L 739 651 L 743 665
            L 755 651 L 760 665
            L 773 653 L 779 666
            L 791 651 L 799 665
            L 810 653 L 817 665
            L 831 649 L 835 663
            L 849 651 L 854 664
            L 868 648 L 872 662
            L 886 651 L 892 663
            L 905 646 L 909 660
            L 924 650 L 930 663
            L 943 647 L 949 660
            L 962 646 L 967 659
            L 981 650
          "
        />

                  </>
        )}

        {/* Foreground grass clusters */}
        <GrassTuft x={65} y={608} scale={0.9} rotate={-8} />
        <GrassTuft x={145} y={631} scale={1.1} rotate={8} />
        <GrassTuft x={230} y={599} scale={0.75} rotate={-12} />
        <GrassTuft x={350} y={630} scale={1.15} rotate={5} />
        <GrassTuft x={435} y={648} scale={0.8} rotate={-5} />
        <GrassTuft x={535} y={626} scale={1.1} rotate={12} />
        <GrassTuft x={610} y={664} scale={0.85} rotate={-8} />
        <GrassTuft x={990} y={650} scale={1.1} rotate={5} />
        <GrassTuft x={1090} y={624} scale={0.85} rotate={-10} />
        <GrassTuft x={1190} y={615} scale={1.15} rotate={8} />
        <GrassTuft x={1300} y={630} scale={0.9} rotate={-5} />
        <GrassTuft x={1435} y={614} scale={1.1} rotate={10} />
        <GrassTuft x={1530} y={640} scale={0.85} rotate={-8} />

        {/* Additional small grass marks */}
        <path
          className={styles.grassDetails}
          d="
            M 280 630 q -4 -8 -8 -10
            M 285 630 q 4 -10 10 -12
            M 480 666 q -4 -8 -8 -10
            M 485 666 q 6 -10 12 -11
            M 1040 657 q -4 -8 -8 -10
            M 1045 657 q 6 -10 12 -11
            M 1370 615 q -5 -7 -9 -8
            M 1375 615 q 5 -9 11 -10
          "
        />

        {/* Flowers */}
        <Flower x={250} y={655} />
        <Flower x={1160} y={665} scale={0.85} />
        <Flower x={1350} y={630} scale={1.1} />
      </svg>
    </div>
  )
}
