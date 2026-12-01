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
  chain,
  createRef,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  loop,
  waitUntil,
} from '@motion-canvas/core';
import {EvidenceBadge} from '../components/EvidenceBadge';
import {playActIntro} from '../components/ActTitleCard';

export default makeScene2D(function* (view) {
  view.fill('#0d1117');

  view.add(
    <Grid
      width={1920}
      height={1080}
      spacing={60}
      stroke={'#161b22'}
      lineWidth={1.5}
    />,
  );

  const badgeRef = createRef<EvidenceBadge>();
  const wallGroup = createRef<Node>();
  const nvidiaNode = createRef<Rect>();
  const chinaNode = createRef<Rect>();
  const megaspeedNode = createRef<Rect>();
  const aliceNode = createRef<Rect>();

  const blockedRoute = createRef<Line>();
  const blockedX = createRef<Txt>();
  const leg1Route = createRef<Line>();
  const leg2Route = createRef<Line>();
  const packet1 = createRef<Circle>();
  const packet2 = createRef<Circle>();

  const statementCard = createRef<Rect>();
  const statementTitle = createRef<Txt>();
  const statementBody = createRef<Txt>();

  // Top Header
  view.add(
    <Layout
      layout
      direction={'row'}
      justifyContent={'space-between'}
      alignItems={'center'}
      width={1680}
      y={-430}
    >
      <Layout layout direction={'column'} gap={6}>
        <Txt
          text={'ACT 02 // SUPPLY CHAIN & EXPORT CONTROLS'}
          fill={'#8b949e'}
          fontSize={20}
          fontFamily={'JetBrains Mono, monospace'}
          letterSpacing={2}
        />
        <Txt
          text={'FOLLOW THE SILICON'}
          fill={'#ffffff'}
          fontSize={44}
          fontWeight={800}
          fontFamily={'Inter, sans-serif'}
        />
      </Layout>

      <EvidenceBadge ref={badgeRef} status={'CONFIRMED'} opacity={0} />
    </Layout>,
  );

  // Node 1: NVIDIA
  view.add(
    <Rect
      ref={nvidiaNode}
      x={-620}
      y={-40}
      width={330}
      height={155}
      radius={16}
      fill={'#161b22'}
      stroke={'#76b900'}
      lineWidth={3}
      layout
      direction={'column'}
      alignItems={'center'}
      justifyContent={'center'}
      gap={8}
      padding={20}
    >
      <Txt
        text={'SILICON VALLEY'}
        fill={'#76b900'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'NVIDIA'}
        fill={'#ffffff'}
        fontSize={36}
        fontWeight={800}
        fontFamily={'Inter, sans-serif'}
      />
      <Txt
        text={'H100 / H200 / Blackwell'}
        fill={'#8b949e'}
        fontSize={18}
        fontFamily={'JetBrains Mono, monospace'}
      />
    </Rect>,
  );

  // Export Control Wall
  view.add(
    <Node ref={wallGroup} opacity={0}>
      <Line
        points={[
          [-160, -310],
          [-160, 240],
        ]}
        stroke={'#f85149'}
        lineWidth={5}
        lineDash={[18, 12]}
      />
      <Rect
        x={-160}
        y={-330}
        width={300}
        height={46}
        radius={8}
        fill={'#2d1215'}
        stroke={'#f85149'}
        lineWidth={2}
        layout
        alignItems={'center'}
        justifyContent={'center'}
      >
        <Txt
          text={'U.S. EXPORT CONTROLS'}
          fill={'#ff7b72'}
          fontSize={18}
          fontWeight={700}
          fontFamily={'JetBrains Mono, monospace'}
        />
      </Rect>
    </Node>,
  );

  // Node 2: China Buyers
  view.add(
    <Rect
      ref={chinaNode}
      x={560}
      y={-180}
      width={330}
      height={145}
      radius={16}
      fill={'#161b22'}
      stroke={'#484f58'}
      lineWidth={2.5}
      opacity={0}
      layout
      direction={'column'}
      alignItems={'center'}
      justifyContent={'center'}
      gap={8}
      padding={20}
    >
      <Txt
        text={'RESTRICTED ENTITY'}
        fill={'#ff7b72'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'CHINA BUYERS'}
        fill={'#ffffff'}
        fontSize={32}
        fontWeight={800}
        fontFamily={'Inter, sans-serif'}
      />
      <Txt
        text={'Direct Advanced GPU Ban'}
        fill={'#8b949e'}
        fontSize={18}
        fontFamily={'JetBrains Mono, monospace'}
      />
    </Rect>,
  );

  // Node 3: Megaspeed
  view.add(
    <Rect
      ref={megaspeedNode}
      x={130}
      y={160}
      width={370}
      height={155}
      radius={16}
      fill={'#161b22'}
      stroke={'#58a6ff'}
      lineWidth={3}
      scale={0}
      layout
      direction={'column'}
      alignItems={'center'}
      justifyContent={'center'}
      gap={8}
      padding={20}
    >
      <Txt
        text={'SINGAPORE / MALAYSIA'}
        fill={'#58a6ff'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'MEGASPEED'}
        fill={'#ffffff'}
        fontSize={34}
        fontWeight={800}
        fontFamily={'Inter, sans-serif'}
      />
      <Txt
        text={'Cloud & AI Infrastructure Buyer'}
        fill={'#8b949e'}
        fontSize={18}
        fontFamily={'JetBrains Mono, monospace'}
      />
    </Rect>,
  );

  // Node 4: Alice Huang
  view.add(
    <Rect
      ref={aliceNode}
      x={580}
      y={160}
      width={360}
      height={135}
      radius={14}
      fill={'#2b2111'}
      stroke={'#d29922'}
      lineWidth={2.5}
      scale={0}
      layout
      direction={'column'}
      alignItems={'center'}
      justifyContent={'center'}
      gap={6}
      padding={18}
    >
      <Txt
        text={'U.S. INTEL CONCERN'}
        fill={'#e3b341'}
        fontSize={16}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'ALICE HUANG'}
        fill={'#ffffff'}
        fontSize={28}
        fontWeight={800}
        fontFamily={'Inter, sans-serif'}
      />
      <Txt
        text={'Ex-Megaspeed Exec (Left Aug 2025)'}
        fill={'#c9d1d9'}
        fontSize={16}
        fontFamily={'JetBrains Mono, monospace'}
      />
    </Rect>,
  );

  // Routes & Animated Packets
  view.add(
    <>
      <Line
        ref={blockedRoute}
        points={[
          [-455, -90],
          [395, -180],
        ]}
        stroke={'#484f58'}
        lineWidth={3}
        lineDash={[10, 10]}
        end={0}
      />
      <Txt
        ref={blockedX}
        text={'✕ BLOCKED'}
        fill={'#f85149'}
        fontSize={22}
        fontWeight={800}
        fontFamily={'JetBrains Mono, monospace'}
        x={-160}
        y={-150}
        opacity={0}
      />
      <Line
        ref={leg1Route}
        points={[
          [-455, 10],
          [-55, 160],
        ]}
        stroke={'#76b900'}
        lineWidth={4}
        endArrow
        arrowSize={14}
        end={0}
      />
      <Line
        ref={leg2Route}
        points={[
          [315, 110],
          [455, -108],
        ]}
        stroke={'#d29922'}
        lineWidth={4}
        lineDash={[12, 10]}
        endArrow
        arrowSize={14}
        end={0}
      />
      <Circle
        ref={packet1}
        size={18}
        fill={'#76b900'}
        x={-455}
        y={10}
        opacity={0}
      />
      <Circle
        ref={packet2}
        size={18}
        fill={'#e3b341'}
        x={315}
        y={110}
        opacity={0}
      />
    </>,
  );

  // Bottom Statement Card
  view.add(
    <Rect
      ref={statementCard}
      x={0}
      y={385}
      width={1580}
      height={130}
      radius={14}
      fill={'#161b22'}
      stroke={'#30363d'}
      lineWidth={2}
      opacity={0}
      layout
      direction={'column'}
      justifyContent={'center'}
      gap={8}
      paddingLeft={36}
      paddingRight={36}
    >
      <Txt
        ref={statementTitle}
        text={''}
        fill={'#3fb950'}
        fontSize={21}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        ref={statementBody}
        text={''}
        fill={'#e6edf3'}
        fontSize={24}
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
    actNumber: 'ACT 02',
    title: 'FOLLOW THE SILICON',
    subtitle: 'EXPORT CONTROLS & THE MEGASPEED SHADOW',
    accentColor: '#58a6ff',
  });

  yield* waitUntil('geopolitics_shift');
  badgeRef().setStatus('CONFIRMED');
  yield* all(
    badgeRef().opacity(1, 0.8),
    wallGroup().opacity(1, 1.0),
    chinaNode().opacity(1, 1.0),
    blockedRoute().end(1, 1.4, easeInOutCubic),
  );
  yield* blockedX().opacity(1, 0.6);

  yield* waitUntil('megaspeed_intro');
  yield* all(
    megaspeedNode().scale(1, 0.9, easeOutBack),
    leg1Route().end(1, 1.4, easeInOutCubic),
  );

  yield* waitUntil('facts_vs_probes');
  badgeRef().setStatus('ALLEGED');
  yield* leg2Route().end(1, 1.4, easeInOutCubic);

  yield loop(Infinity, () =>
    all(
      chain(
        packet1().opacity(1, 0.1),
        packet1().position([-55, 160], 1.3, easeInOutCubic),
        packet1().opacity(0, 0.1),
        packet1().position([-455, 10], 0),
      ),
      chain(
        packet2().opacity(1, 0.1),
        packet2().position([455, -108], 1.3, easeInOutCubic),
        packet2().opacity(0, 0.1),
        packet2().position([315, 110], 0),
      ),
    ),
  );

  badgeRef().setStatus('CONFIRMED');
  statementTitle().text('OFFICIAL RECORD // NO CRIMINAL CHARGES FILED');
  statementBody().text(
    'Megaspeed states it conducts strictly "lawful business"; Beijing denies espionage claims.',
  );
  yield* statementCard().opacity(1, 1.0, easeOutCubic);

  yield* waitUntil('alice_meetings');
  badgeRef().setStatus('ALLEGED');
  yield* all(
    statementCard().opacity(0, 0.6),
    aliceNode().scale(1, 0.9, easeOutBack),
    megaspeedNode().stroke('#d29922', 0.6),
  );

  yield* waitUntil('act2_end');
});