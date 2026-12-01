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
  createSignal,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  waitUntil,
} from '@motion-canvas/core';
import {EvidenceBadge} from '../components/EvidenceBadge';
import {playActIntro} from '../components/ActTitleCard';
import {playImageCutaway} from '../components/DocumentaryImage';

import dennysImg from '../images/dennys_san_jose.jpg';
import osuImg from '../images/oregon_state_hall.png';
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
  const currentYear = createSignal(1993);
  const trackColor = createSignal('#e3b341');

  const activeTrack = createRef<Line>();
  const playheadDot = createRef<Circle>();

  const dot1993 = createRef<Circle>();
  const dot1990s = createRef<Circle>();
  const dot2020s = createRef<Circle>();
  const dot2026 = createRef<Circle>();

  const card1 = createRef<Rect>();
  const card2 = createRef<Rect>();
  const card3 = createRef<Rect>();
  const turningBanner = createRef<Rect>();

  // 1. Top Header
  view.add(
    <Layout
      layout
      direction={'row'}
      justifyContent={'space-between'}
      alignItems={'start'}
      width={1680}
      y={-415}
    >
      <Layout layout direction={'column'} gap={6}>
        <Txt
          text={'ACT 01 // THE 33-YEAR FOUNDATION'}
          fill={'#8b949e'}
          fontSize={20}
          fontFamily={'JetBrains Mono, monospace'}
          letterSpacing={2}
        />
        <Txt
          text={'THE DENNY’S BOOTH & THE GRIND'}
          fill={'#ffffff'}
          fontSize={44}
          fontWeight={800}
          fontFamily={'Inter, sans-serif'}
        />
      </Layout>

      <Layout layout direction={'column'} alignItems={'end'} gap={10}>
        <EvidenceBadge ref={badgeRef} status={'CONFIRMED'} />
        <Layout layout direction={'row'} alignItems={'baseline'} gap={12}>
          <Txt
            text={'ERA:'}
            fill={'#8b949e'}
            fontSize={20}
            fontFamily={'JetBrains Mono, monospace'}
          />
          <Txt
            text={() => `${Math.round(currentYear())}`}
            fill={() => trackColor()}
            fontSize={48}
            fontWeight={800}
            fontFamily={'JetBrains Mono, monospace'}
          />
        </Layout>
      </Layout>
    </Layout>,
  );

  // 2. Horizontal Timeline
  view.add(
    <Node y={-140}>
      <Line
        points={[
          [-720, 0],
          [720, 0],
        ]}
        stroke={'#262c36'}
        lineWidth={5}
        radius={3}
      />
      <Line
        ref={activeTrack}
        points={[
          [-720, 0],
          [720, 0],
        ]}
        stroke={() => trackColor()}
        lineWidth={5}
        radius={3}
        end={0}
      />

      <Circle ref={dot1993} size={18} fill={'#e3b341'} x={-720} y={0} scale={0} />
      <Txt
        text={'1993'}
        fill={'#e3b341'}
        fontSize={20}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
        x={-720}
        y={-32}
      />

      <Circle ref={dot1990s} size={18} fill={'#e3b341'} x={-220} y={0} scale={0} />
      <Txt
        text={'1995–1999'}
        fill={'#e3b341'}
        fontSize={20}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
        x={-220}
        y={-32}
      />

      <Circle ref={dot2020s} size={18} fill={'#76b900'} x={320} y={0} scale={0} />
      <Txt
        text={'2000–2025'}
        fill={'#76b900'}
        fontSize={20}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
        x={320}
        y={-32}
      />

      <Circle ref={dot2026} size={22} fill={'#f85149'} x={720} y={0} scale={0} />
      <Txt
        text={'NOV 2026'}
        fill={'#f85149'}
        fontSize={20}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
        x={720}
        y={-32}
      />

      <Circle
        ref={playheadDot}
        size={26}
        fill={() => trackColor()}
        stroke={'#0d1117'}
        lineWidth={4}
        x={-720}
        y={0}
      />
    </Node>,
  );

  // 3. Milestone Cards
  view.add(
    <Layout layout direction={'row'} gap={28} y={130}>
      <Rect
        ref={card1}
        width={530}
        height={310}
        radius={16}
        fill={'#141920'}
        stroke={'#e3b341'}
        lineWidth={2}
        opacity={0}
        layout
        direction={'column'}
        justifyContent={'center'}
        gap={14}
        padding={32}
      >
        <Txt
          text={'01 // EAST SAN JOSE, 1993'}
          fill={'#e3b341'}
          fontSize={18}
          fontWeight={700}
          fontFamily={'JetBrains Mono, monospace'}
        />
        <Txt
          text={'The Denny’s Booth'}
          fill={'#ffffff'}
          fontSize={30}
          fontWeight={800}
          fontFamily={'Inter, sans-serif'}
        />
        <Txt
          text={
            'Former teenage dishwasher Jensen Huang sketches Nvidia on paper napkins at age 30—bringing speed, humility, and relentless endurance.'
          }
          fill={'#c9d1d9'}
          fontSize={21}
          lineHeight={30}
          width={'100%'}
          textWrap
          fontFamily={'Inter, sans-serif'}
        />
      </Rect>

      <Rect
        ref={card2}
        width={530}
        height={310}
        radius={16}
        fill={'#141920'}
        stroke={'#e3b341'}
        lineWidth={2}
        opacity={0}
        layout
        direction={'column'}
        justifyContent={'center'}
        gap={14}
        padding={32}
      >
        <Txt
          text={'02 // FAMILY SACRIFICE'}
          fill={'#e3b341'}
          fontSize={18}
          fontWeight={700}
          fontFamily={'JetBrains Mono, monospace'}
        />
        <Txt
          text={'Lori Mills’ Quiet Pillar'}
          fill={'#ffffff'}
          fontSize={30}
          fontWeight={800}
          fontFamily={'Inter, sans-serif'}
        />
        <Txt
          text={
            'His Oregon State engineering lab partner steps back from her own career to raise two kids while Jensen works 14-hour days through near-bankruptcies.'
          }
          fill={'#c9d1d9'}
          fontSize={21}
          lineHeight={30}
          width={'100%'}
          textWrap
          fontFamily={'Inter, sans-serif'}
        />
      </Rect>

      <Rect
        ref={card3}
        width={530}
        height={310}
        radius={16}
        fill={'#141920'}
        stroke={'#76b900'}
        lineWidth={2}
        opacity={0}
        layout
        direction={'column'}
        justifyContent={'center'}
        gap={14}
        padding={32}
      >
        <Txt
          text={'03 // CULTURE & LOYALTY'}
          fill={'#76b900'}
          fontSize={18}
          fontWeight={700}
          fontFamily={'JetBrains Mono, monospace'}
        />
        <Txt
          text={'Intellectual Honesty'}
          fill={'#ffffff'}
          fontSize={30}
          fontWeight={800}
          fontFamily={'Inter, sans-serif'}
        />
        <Txt
          text={
            'Zero mass layoffs during crashes, the Nvidia logo tattooed on his arm, and one core rule: admit mistakes fast and never hide from the truth.'
          }
          fill={'#c9d1d9'}
          fontSize={21}
          lineHeight={30}
          width={'100%'}
          textWrap
          fontFamily={'Inter, sans-serif'}
        />
      </Rect>
    </Layout>,
  );

  // 4. Bottom Turning-Point Banner
  view.add(
    <Rect
      ref={turningBanner}
      y={395}
      width={1646}
      height={105}
      radius={14}
      fill={'#241417'}
      stroke={'#f85149'}
      lineWidth={2}
      opacity={0}
      layout
      direction={'row'}
      alignItems={'center'}
      justifyContent={'space-between'}
      paddingLeft={34}
      paddingRight={34}
    >
      <Txt
        text={'NOVEMBER 2026 // THE FRACTURE'}
        fill={'#ff7b72'}
        fontSize={21}
        fontWeight={800}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={
          'Why losing Jensen Huang didn’t just rattle Wall Street—it shook the people who trusted him most.'
        }
        fill={'#ffffff'}
        fontSize={23}
        fontWeight={600}
        fontFamily={'Inter, sans-serif'}
      />
    </Rect>,
  );

  // =========================================================================
  // ANIMATION SEQUENCE
  // =========================================================================

  yield* playActIntro(view, {
    actNumber: 'ACT 01',
    title: 'THE 33-YEAR FOUNDATION',
    subtitle: 'THE DENNY’S BOOTH & THE GRIND',
    accentColor: '#e3b341',
  });

  yield* waitUntil('dennys_origin');
  yield* all(
    dot1993().scale(1, 0.7, easeOutBack),
    card1().opacity(1, 1.3, easeOutCubic),
  );
  yield* playImageCutaway(view, {
    src: dennysImg,
    tag: 'ARCHIVAL // 1993',
    caption: 'The East San Jose Denny’s booth where Nvidia was sketched on napkins.',
    accentColor: '#e3b341',
    holdDuration: 3.5,
  });

  yield* waitUntil('lori_sacrifice');
  yield* all(
    activeTrack().end(0.35, 1.8, easeInOutCubic),
    playheadDot().x(-220, 1.8, easeInOutCubic),
    currentYear(1999, 1.8, easeInOutCubic),
    dot1990s().scale(1, 0.7, easeOutBack),
    card2().opacity(1, 1.3, easeOutCubic),
  );
  yield* playImageCutaway(view, {
    src: osuImg,
    tag: 'OREGON STATE UNIVERSITY',
    caption: 'Where Jensen Huang and Lori Mills met as electrical engineering lab partners.',
    accentColor: '#e3b341',
    holdDuration: 3.5,
  });

  yield* waitUntil('culture_integrity');
  trackColor('#76b900');
  yield* all(
    activeTrack().end(0.72, 2.0, easeInOutCubic),
    playheadDot().x(320, 2.0, easeInOutCubic),
    currentYear(2025, 2.0, easeInOutCubic),
    dot2020s().scale(1, 0.7, easeOutBack),
    card3().opacity(1, 1.3, easeOutCubic),
  );
  yield* playImageCutaway(view, {
    src: jensenImg,
    tag: '33 YEARS AT NVIDIA',
    caption: 'Jensen Huang built a culture anchored in loyalty and intellectual honesty.',
    accentColor: '#76b900',
    holdDuration: 3.5,
  });

  yield* waitUntil('nov_2026_turn');
  trackColor('#f85149');
  yield* all(
    activeTrack().end(1, 1.8, easeInOutCubic),
    playheadDot().x(720, 1.8, easeInOutCubic),
    currentYear(2026, 1.8, easeInOutCubic),
    dot2026().scale(1, 0.7, easeOutBack),
    turningBanner().opacity(1, 1.2, easeOutCubic),
  );

  yield* waitUntil('act1_end');
});