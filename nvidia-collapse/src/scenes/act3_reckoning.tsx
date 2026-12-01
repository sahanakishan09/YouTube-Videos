import {
  Circle,
  Grid,
  Layout,
  Line,
  Node,
  Rect,
  Txt,
  makeScene2D,
} from '@motion-canvas/2d';
import {
  all,
  createRef,
  easeInOutCubic,
  easeOutCubic,
  waitUntil,
} from '@motion-canvas/core';
import {EvidenceBadge} from '../components/EvidenceBadge';
import {playActIntro} from '../components/ActTitleCard';
import {playImageCutaway} from '../components/DocumentaryImage';

import pressReleaseImg from '../images/nvidia_press_release_jensen.png';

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
  const playhead = createRef<Circle>();
  const progressLine = createRef<Line>();

  const nov8Card = createRef<Rect>();
  const humanCostBanner = createRef<Rect>();
  const nov12Card = createRef<Rect>();

  // Header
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
          text={'ACT 03 // THE RECKONING'}
          fill={'#8b949e'}
          fontSize={20}
          fontFamily={'JetBrains Mono, monospace'}
          letterSpacing={2}
        />
        <Txt
          text={'NOVEMBER 8 TO NOVEMBER 12, 2026'}
          fill={'#ffffff'}
          fontSize={44}
          fontWeight={800}
          fontFamily={'Inter, sans-serif'}
        />
      </Layout>

      <EvidenceBadge ref={badgeRef} status={'CONFIRMED'} />
    </Layout>,
  );

  // Scrubber Track
  view.add(
    <Node y={-275}>
      <Line
        points={[
          [-640, 0],
          [640, 0],
        ]}
        stroke={'#262c36'}
        lineWidth={4}
      />
      <Line
        ref={progressLine}
        points={[
          [-640, 0],
          [640, 0],
        ]}
        stroke={'#f85149'}
        lineWidth={4}
        end={0}
      />
      <Txt
        text={'OCT 29 (NYT)'}
        fill={'#8b949e'}
        fontSize={18}
        fontFamily={'JetBrains Mono, monospace'}
        x={-640}
        y={-28}
      />
      <Txt
        text={'NOV 08 (LETTER)'}
        fill={'#e3b341'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
        x={-120}
        y={-28}
      />
      <Txt
        text={'NOV 12 (RESIGNATION)'}
        fill={'#f85149'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
        x={640}
        y={-28}
      />
      <Circle
        ref={playhead}
        size={22}
        fill={'#f85149'}
        stroke={'#0d1117'}
        lineWidth={3}
        x={-640}
        y={0}
      />
    </Node>,
  );

  // Left Card: Nov 8 Internal Letter & Board Probe
  view.add(
    <Rect
      ref={nov8Card}
      x={-430}
      y={25}
      width={790}
      height={410}
      radius={18}
      fill={'#141920'}
      stroke={'#e3b341'}
      lineWidth={2}
      opacity={0}
      layout
      direction={'column'}
      justifyContent={'center'}
      gap={16}
      padding={36}
    >
      <Txt
        text={'SATURDAY // NOV 08, 2026'}
        fill={'#e3b341'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'Board Probe & Internal Admission'}
        fill={'#ffffff'}
        fontSize={30}
        fontWeight={800}
        fontFamily={'Inter, sans-serif'}
      />
      <Rect
        width={'100%'}
        fill={'#1b212b'}
        radius={12}
        padding={22}
        stroke={'#30363d'}
        lineWidth={1.5}
        layout
        direction={'column'}
      >
        <Txt
          text={
            '“I take full responsibility for what I did and the hurt I caused.” — Jensen Huang, message to staff'
          }
          fill={'#f0f6fc'}
          fontSize={22}
          fontStyle={'italic'}
          lineHeight={30}
          width={'100%'}
          textWrap
          fontFamily={'Inter, sans-serif'}
        />
      </Rect>
      <Txt
        text={
          'Board opens an independent outside-counsel review; Huang maintains he never compromised Nvidia or U.S. national security.'
        }
        fill={'#8b949e'}
        fontSize={20}
        lineHeight={28}
        width={'100%'}
        textWrap
        fontFamily={'Inter, sans-serif'}
      />
    </Rect>,
  );

  // Right Card: Nov 12 Resignation & New Leadership
  view.add(
    <Rect
      ref={nov12Card}
      x={430}
      y={25}
      width={790}
      height={410}
      radius={18}
      fill={'#141920'}
      stroke={'#f85149'}
      lineWidth={2}
      opacity={0}
      layout
      direction={'column'}
      justifyContent={'center'}
      gap={16}
      padding={36}
    >
      <Txt
        text={'WEDNESDAY // NOV 12, 2026'}
        fill={'#ff7b72'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'Resignation After 33 Years'}
        fill={'#ffffff'}
        fontSize={30}
        fontWeight={800}
        fontFamily={'Inter, sans-serif'}
      />
      <Txt
        text={
          'Following further reporting on workplace relationships, Nvidia’s board accepts Huang’s immediate exit as CEO, president, and director.'
        }
        fill={'#c9d1d9'}
        fontSize={21}
        lineHeight={30}
        width={'100%'}
        textWrap
        fontFamily={'Inter, sans-serif'}
      />
      <Layout layout direction={'row'} gap={18} width={'100%'} marginTop={8}>
        <Rect
          fill={'#1b212b'}
          radius={10}
          padding={16}
          grow={1}
          layout
          direction={'column'}
          gap={4}
        >
          <Txt
            text={'INTERIM CEO'}
            fill={'#76b900'}
            fontSize={15}
            fontWeight={700}
            fontFamily={'JetBrains Mono, monospace'}
          />
          <Txt
            text={'Colette Kress (CFO)'}
            fill={'#ffffff'}
            fontSize={21}
            fontWeight={700}
            fontFamily={'Inter, sans-serif'}
          />
        </Rect>
        <Rect
          fill={'#1b212b'}
          radius={10}
          padding={16}
          grow={1}
          layout
          direction={'column'}
          gap={4}
        >
          <Txt
            text={'INDEPENDENT CHAIR'}
            fill={'#58a6ff'}
            fontSize={15}
            fontWeight={700}
            fontFamily={'JetBrains Mono, monospace'}
          />
          <Txt
            text={'Harvey Jones'}
            fill={'#ffffff'}
            fontSize={21}
            fontWeight={700}
            fontFamily={'Inter, sans-serif'}
          />
        </Rect>
      </Layout>
    </Rect>,
  );

  // Bottom Human Cost Banner
  view.add(
    <Rect
      ref={humanCostBanner}
      y={355}
      width={1650}
      height={125}
      radius={14}
      fill={'#1b1814'}
      stroke={'#e3b341'}
      lineWidth={2}
      opacity={0}
      layout
      direction={'column'}
      justifyContent={'center'}
      gap={6}
      paddingLeft={36}
      paddingRight={36}
    >
      <Txt
        text={'THE PERSONAL COST'}
        fill={'#e3b341'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={
          'For Lori Mills—who stood beside him from a college engineering lab to a Denny’s booth—a private betrayal became global headlines.'
        }
        fill={'#f0f6fc'}
        fontSize={22}
        width={'100%'}
        textWrap
        fontFamily={'Inter, sans-serif'}
      />
    </Rect>,
  );

  // =========================================================================
  // ANIMATION SEQUENCE
  // =========================================================================

  yield* playActIntro(view, {
    actNumber: 'ACT 03',
    title: 'THE RECKONING',
    subtitle: 'NOVEMBER 8 – NOVEMBER 12, 2026',
    accentColor: '#f85149',
  });

  yield* waitUntil('nov_8_admission');
  yield* all(
    progressLine().end(0.42, 1.4, easeInOutCubic),
    playhead().x(-120, 1.4, easeInOutCubic),
    nov8Card().opacity(1, 1.2, easeOutCubic),
  );

  yield* playImageCutaway(view, {
    src: pressReleaseImg,
    tag: 'NVIDIA NEWSROOM // NOV 2026',
    caption: 'Jensen Huang’s official message to Nvidia employees.',
    accentColor: '#e3b341',
    holdDuration: 4.5,
  });

  yield* waitUntil('human_cost');
  yield* humanCostBanner().opacity(1, 1.2, easeOutCubic);

  yield* waitUntil('nov_12_resignation');
  yield* all(
    progressLine().end(1, 1.4, easeInOutCubic),
    playhead().x(640, 1.4, easeInOutCubic),
    nov12Card().opacity(1, 1.2, easeOutCubic),
  );

  yield* waitUntil('act3_end');
});