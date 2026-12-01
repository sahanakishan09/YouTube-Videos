import {
  Circle,
  Grid,
  Layout,
  Line,
  Rect,
  Txt,
  makeScene2D,
} from '@motion-canvas/2d';
import {
  all,
  createRef,
  easeOutCubic,
  waitUntil,
} from '@motion-canvas/core';
import {EvidenceBadge} from '../components/EvidenceBadge';
import {playImageCutaway} from '../components/DocumentaryImage';
import jensenImg from '../images/jensen_huang.jpg';

export default makeScene2D(function* (view) {
  view.fill('#0d1117');

  view.add(
    <Grid
      width={1920}
      height={1080}
      spacing={60}
      stroke={'#141920'}
      lineWidth={1.5}
    />,
  );

  const badgeRef = createRef<EvidenceBadge>();

  // Chart line & marker refs
  const crashLine = createRef<Line>();
  const reboundLine = createRef<Line>();
  const peakDot = createRef<Circle>();
  const bottomDot = createRef<Circle>();
  const reboundDot = createRef<Circle>();

  // Callout pills & bottom cards
  const peakLabel = createRef<Rect>();
  const crashPill = createRef<Rect>();
  const reboundPill = createRef<Rect>();
  const indexStrip = createRef<Rect>();
  const rewindBanner = createRef<Rect>();

  // 1. Top Cold-Open Header
  view.add(
    <Layout
      layout
      direction={'row'}
      justifyContent={'space-between'}
      alignItems={'center'}
      width={1680}
      y={-425}
    >
      <Layout layout direction={'column'} gap={6}>
        <Txt
          text={'OCTOBER – NOVEMBER 2026 // MARKET SHOCKWAVE'}
          fill={'#8b949e'}
          fontSize={20}
          fontFamily={'JetBrains Mono, monospace'}
          letterSpacing={2}
        />
        <Txt
          text={'NVDA MARKET CAP: THE $2.7 TRILLION WHIPLASH'}
          fill={'#ffffff'}
          fontSize={44}
          fontWeight={800}
          fontFamily={'Inter, sans-serif'}
        />
      </Layout>

      <EvidenceBadge ref={badgeRef} status={'CONFIRMED'} />
    </Layout>,
  );

  // 2. Main Chart Container
  view.add(
    <Rect
      y={-65}
      width={1660}
      height={520}
      radius={20}
      fill={'#12171f'}
      stroke={'#262c36'}
      lineWidth={2}
    />,
  );

  // Horizontal Y-Axis Reference Lines & Labels
  const yLevels = [
    {y: -255, label: '$6.0T'},
    {y: -130, label: '$4.5T'},
    {y: -5, label: '$3.0T'},
    {y: 120, label: '$1.5T'},
  ];

  for (const level of yLevels) {
    view.add(
      <Line
        points={[
          [-680, level.y],
          [760, level.y],
        ]}
        stroke={'#1f2630'}
        lineWidth={1.5}
        lineDash={[8, 8]}
      />,
    );
    view.add(
      <Txt
        text={level.label}
        x={-755}
        y={level.y}
        fill={'#6e7681'}
        fontSize={18}
        fontWeight={600}
        fontFamily={'JetBrains Mono, monospace'}
      />,
    );
  }

  // X-Axis Date Labels
  const xDates = [
    {x: -630, label: 'OCT 6 (PEAK)'},
    {x: -360, label: 'OCT 29 (NYT REPORT)'},
    {x: -90, label: 'NOV 8 (LETTER)'},
    {x: 160, label: 'NOV 12 (EXIT)'},
    {x: 410, label: 'NOV 20 (BOTTOM)'},
    {x: 690, label: 'NOV 23 (RETURN)'},
  ];

  for (const d of xDates) {
    view.add(
      <Txt
        text={d.label}
        x={d.x}
        y={162}
        fill={'#8b949e'}
        fontSize={16}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />,
    );
  }

  // 3. Animated Red Crash Curve (Oct 6 Peak -> Nov 20 Bottom)
  view.add(
    <Line
      ref={crashLine}
      points={[
        [-630, -230], // Oct 6: ~$5.7T ($243.37)
        [-495, -205],
        [-360, -170], // Oct 29: NYT story breaks
        [-225, -135],
        [-90, -105],  // Nov 8: Staff letter
        [40, -65],
        [160, -35],   // Nov 12: Resignation
        [290, -18],
        [410, -5],    // Nov 20: ~$3.0T ($125.53)
      ]}
      stroke={'#f85149'}
      lineWidth={7}
      lineCap={'round'}
      lineJoin={'round'}
      end={0}
    />,
  );

  // 4. Animated Green Rebound Line (Nov 20 Bottom -> Nov 23 Close)
  view.add(
    <Line
      ref={reboundLine}
      points={[
        [410, -5],    // Nov 20: ~$3.0T ($125.53)
        [690, -155],  // Nov 23: ~$3.95T ($165.05, +31.48%)
      ]}
      stroke={'#76b900'}
      lineWidth={8}
      lineCap={'round'}
      end={0}
    />,
  );

  // Data Point Dots
  view.add(
    <Circle
      ref={peakDot}
      x={-630}
      y={-230}
      size={18}
      fill={'#ffffff'}
      stroke={'#f85149'}
      lineWidth={4}
      opacity={0}
    />,
  );

  view.add(
    <Circle
      ref={bottomDot}
      x={410}
      y={-5}
      size={18}
      fill={'#f85149'}
      stroke={'#ffffff'}
      lineWidth={4}
      opacity={0}
    />,
  );

  view.add(
    <Circle
      ref={reboundDot}
      x={690}
      y={-155}
      size={22}
      fill={'#76b900'}
      stroke={'#ffffff'}
      lineWidth={4}
      opacity={0}
    />,
  );

  // 5. Floating Callout Pills on the Chart
  // Peak Pill
  view.add(
    <Rect
      ref={peakLabel}
      x={-470}
      y={-275}
      radius={10}
      fill={'#1f2630'}
      stroke={'#484f58'}
      lineWidth={1.5}
      paddingTop={8}
      paddingBottom={8}
      paddingLeft={16}
      paddingRight={16}
      opacity={0}
      layout
    >
      <Txt
        text={'PEAK: ~$5.7T ($243.37)'}
        fill={'#ffffff'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
    </Rect>,
  );

  // Crash Pill
  view.add(
    <Rect
      ref={crashPill}
      x={45}
      y={-195}
      radius={12}
      fill={'#2a1215'}
      stroke={'#f85149'}
      lineWidth={2}
      paddingTop={12}
      paddingBottom={12}
      paddingLeft={20}
      paddingRight={20}
      opacity={0}
      layout
      direction={'column'}
      gap={2}
    >
      <Txt
        text={'-$2.7 TRILLION (-48%)'}
        fill={'#ff7b72'}
        fontSize={24}
        fontWeight={800}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'7-week slide to $125.53/share'}
        fill={'#e6edf3'}
        fontSize={17}
        fontFamily={'Inter, sans-serif'}
      />
    </Rect>,
  );

  // Rebound Pill
  view.add(
    <Rect
      ref={reboundPill}
      x={535}
      y={-255}
      radius={12}
      fill={'#132a1c'}
      stroke={'#76b900'}
      lineWidth={2.5}
      paddingTop={12}
      paddingBottom={12}
      paddingLeft={20}
      paddingRight={20}
      opacity={0}
      layout
      direction={'column'}
      gap={2}
    >
      <Txt
        text={'+$952 BILLION (+31.5%)'}
        fill={'#76b900'}
        fontSize={24}
        fontWeight={800}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'Largest 1-day gain in market history'}
        fill={'#ffffff'}
        fontSize={17}
        fontFamily={'Inter, sans-serif'}
      />
    </Rect>,
  );

  // 6. Bottom S&P 500 Context Strip
  view.add(
    <Rect
      ref={indexStrip}
      y={265}
      width={1660}
      height={88}
      radius={14}
      fill={'#141920'}
      stroke={'#58a6ff'}
      lineWidth={2}
      paddingLeft={32}
      paddingRight={32}
      opacity={0}
      layout
      direction={'row'}
      alignItems={'center'}
      justifyContent={'space-between'}
    >
      <Txt
        text={'SYSTEMIC WEIGHT // 8.5% OF THE ENTIRE S&P 500'}
        fill={'#58a6ff'}
        fontSize={20}
        fontWeight={800}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'Fastest index surge of any stock since 1960 (up from 1% in 2022)'}
        fill={'#e6edf3'}
        fontSize={20}
        fontFamily={'Inter, sans-serif'}
      />
    </Rect>,
  );

  // 7. Rewind Transition Strip
  view.add(
    <Rect
      ref={rewindBanner}
      y={380}
      width={1660}
      height={92}
      radius={14}
      fill={'#1b1814'}
      stroke={'#e3b341'}
      lineWidth={2.5}
      paddingLeft={32}
      paddingRight={32}
      opacity={0}
      layout
      direction={'row'}
      alignItems={'center'}
      justifyContent={'space-between'}
    >
      <Txt
        text={'REWIND // 33 YEARS EARLIER'}
        fill={'#e3b341'}
        fontSize={20}
        fontWeight={800}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'How did one founder’s crisis trigger the wildest 11 days in tech history?'}
        fill={'#ffffff'}
        fontSize={21}
        fontWeight={600}
        fontFamily={'Inter, sans-serif'}
      />
    </Rect>,
  );

  // =========================================================================
  // ANIMATION SEQUENCE
  // =========================================================================

  // Beat 1: Graph plunges down from Oct 6 peak to Nov 20 bottom
  yield* waitUntil('hook_crash');
  yield* all(
    peakDot().opacity(1, 0.3),
    peakLabel().opacity(1, 0.4),
  );
  yield* crashLine().end(1, 2.0, easeOutCubic);
  yield* all(
    bottomDot().opacity(1, 0.3),
    crashPill().opacity(1, 0.5, easeOutCubic),
  );

  // Beat 2: Graph rockets up on Nov 23 reinstatement
  yield* waitUntil('hook_rebound');
  yield* reboundLine().end(1, 1.1, easeOutCubic);
  yield* all(
    reboundDot().opacity(1, 0.3),
    reboundPill().opacity(1, 0.5, easeOutCubic),
  );

  // Beat 3: S&P 500 8.5% context strip
  yield* waitUntil('hook_index');
  yield* indexStrip().opacity(1, 0.8, easeOutCubic);

  // Beat 4: Rewind 33 years banner
  yield* waitUntil('hook_rewind');
  yield* rewindBanner().opacity(1, 0.8, easeOutCubic);

  yield* waitUntil('hook_end');
});