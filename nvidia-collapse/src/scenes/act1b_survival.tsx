import {
  Grid,
  Layout,
  Rect,
  Txt,
  makeScene2D,
} from '@motion-canvas/2d';
import {
  all,
  createRef,
  createSignal,
  easeOutCubic,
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
      stroke={'#141920'}
      lineWidth={1.5}
    />,
  );

  const badgeRef = createRef<EvidenceBadge>();
  const runwayDays = createSignal(30);
  const runwayFill = createRef<Rect>();
  const runwayColor = createSignal('#f85149');

  const cardSega = createRef<Rect>();
  const card2008 = createRef<Rect>();
  const cardTattoo = createRef<Rect>();
  const ironRuleBanner = createRef<Rect>();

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
          text={'CHAPTER 02 // THE SURVIVAL YEARS (1995–2008)'}
          fill={'#8b949e'}
          fontSize={20}
          fontFamily={'JetBrains Mono, monospace'}
          letterSpacing={2}
        />
        <Txt
          text={'THIRTY DAYS FROM BANKRUPTCY'}
          fill={'#ffffff'}
          fontSize={44}
          fontWeight={800}
          fontFamily={'Inter, sans-serif'}
        />
      </Layout>

      <EvidenceBadge ref={badgeRef} status={'CONFIRMED'} />
    </Layout>,
  );

  // 2. Cash Runway Survival Meter
  view.add(
    <Rect
      y={-230}
      width={1646}
      height={110}
      radius={16}
      fill={'#141920'}
      stroke={'#30363d'}
      lineWidth={2}
      paddingLeft={34}
      paddingRight={34}
      layout
      direction={'row'}
      alignItems={'center'}
      justifyContent={'space-between'}
      gap={30}
    >
      <Layout layout direction={'column'} gap={4} width={440}>
        <Txt
          text={'1995–1996 CASH RUNWAY'}
          fill={'#8b949e'}
          fontSize={16}
          fontWeight={700}
          fontFamily={'JetBrains Mono, monospace'}
        />
        <Txt
          text={() => `${Math.round(runwayDays())} Days Left to Payroll`}
          fill={() => runwayColor()}
          fontSize={28}
          fontWeight={800}
          fontFamily={'JetBrains Mono, monospace'}
        />
      </Layout>

      {/* Progress Bar Track */}
      <Rect
        grow={1}
        height={26}
        radius={13}
        fill={'#21262d'}
        clip
        layout
        direction={'row'}
        alignItems={'center'}
      >
        <Rect
          ref={runwayFill}
          width={'16%'}
          height={'100%'}
          radius={13}
          fill={() => runwayColor()}
        />
      </Rect>
    </Rect>,
  );

  // 3. Three Real Survival Story Cards
  view.add(
    <Layout layout direction={'row'} gap={28} y={60}>
      {/* Card 1: The Sega $5M Honesty Lifeline */}
      <Rect
        ref={cardSega}
        width={530}
        height={380}
        radius={18}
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
          text={'1995–1996 // THE TOKYO CONFESSION'}
          fill={'#e3b341'}
          fontSize={17}
          fontWeight={700}
          fontFamily={'JetBrains Mono, monospace'}
        />
        <Txt
          text={'Sega’s $5M Lifeline'}
          fill={'#ffffff'}
          fontSize={30}
          fontWeight={800}
          fontFamily={'Inter, sans-serif'}
        />
        <Txt
          text={
            'Nvidia’s first chip flopped, leaving 30 days of cash. Huang flew to Japan, admitted to Sega’s president the console chip wouldn’t work, and asked Sega to cancel the deal—yet still invest $5M so Nvidia could pay staff and build the RIVA 128.'
          }
          fill={'#c9d1d9'}
          fontSize={20}
          lineHeight={28}
          width={'100%'}
          textWrap
          fontFamily={'Inter, sans-serif'}
        />
      </Rect>

      {/* Card 2: 2008 Crisis & $1 Salary */}
      <Rect
        ref={card2008}
        width={530}
        height={380}
        radius={18}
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
          text={'2008 CRASH // PROTECTING STAFF'}
          fill={'#76b900'}
          fontSize={17}
          fontWeight={700}
          fontFamily={'JetBrains Mono, monospace'}
        />
        <Txt
          text={'The $1 CEO Salary'}
          fill={'#ffffff'}
          fontSize={30}
          fontWeight={800}
          fontFamily={'Inter, sans-serif'}
        />
        <Txt
          text={
            'While rival chipmakers slashed tens of thousands of jobs during the 2008 financial meltdown, Huang cut his own salary to $1—refusing mass layoffs so Nvidia could keep paying its engineers and bet on AI computing.'
          }
          fill={'#c9d1d9'}
          fontSize={20}
          lineHeight={28}
          width={'100%'}
          textWrap
          fontFamily={'Inter, sans-serif'}
        />
      </Rect>

      {/* Card 3: The $100 Tattoo & Overnight War Rooms */}
      <Rect
        ref={cardTattoo}
        width={530}
        height={380}
        radius={18}
        fill={'#141920'}
        stroke={'#58a6ff'}
        lineWidth={2}
        opacity={0}
        layout
        direction={'column'}
        justifyContent={'center'}
        gap={14}
        padding={32}
      >
        <Txt
          text={'SHARED GRIND // SKIN IN THE GAME'}
          fill={'#58a6ff'}
          fontSize={17}
          fontWeight={700}
          fontFamily={'JetBrains Mono, monospace'}
        />
        <Txt
          text={'The Logo on His Shoulder'}
          fill={'#ffffff'}
          fontSize={30}
          fontWeight={800}
          fontFamily={'Inter, sans-serif'}
        />
        <Txt
          text={
            'When Nvidia’s stock first hit $100, Huang kept a bet with employees and tattooed the green Nvidia swirl onto his arm—and slept under desks during chip crises rather than blame his team.'
          }
          fill={'#c9d1d9'}
          fontSize={20}
          lineHeight={28}
          width={'100%'}
          textWrap
          fontFamily={'Inter, sans-serif'}
        />
      </Rect>
    </Layout>,
  );

  // 4. Bottom Iron-Rule Banner
  view.add(
    <Rect
      ref={ironRuleBanner}
      y={365}
      width={1646}
      height={115}
      radius={16}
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
        text={'THE WEEKLY WARNING // FOR 30 YEARS'}
        fill={'#e3b341'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={
          '“Our company is thirty days from going out of business.” — The survival creed that earned fierce employee loyalty—and made November 2026 so shocking.'
        }
        fill={'#ffffff'}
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
    actNumber: 'CHAPTER 02',
    title: 'THIRTY DAYS FROM BANKRUPTCY',
    subtitle: 'HOW HONESTY & LOYALTY SAVED NVIDIA',
    accentColor: '#e3b341',
  });

  // Beat 1: Sega $5M Lifeline (Runway jumps from 30 days to 180 days!)
  yield* waitUntil('sega_lifeline');
  yield* cardSega().opacity(1, 1.2, easeOutCubic);
  runwayColor('#76b900');
  yield* all(
    runwayDays(180, 1.6, easeOutCubic),
    runwayFill().width('100%', 1.6, easeOutCubic),
  );

  // Beat 2: 2008 Crash & $1 Salary
  yield* waitUntil('dollar_salary');
  yield* card2008().opacity(1, 1.2, easeOutCubic);

  // Beat 3: The $100 Tattoo & Shared Sacrifice
  yield* waitUntil('shoulder_tattoo');
  yield* cardTattoo().opacity(1, 1.2, easeOutCubic);

  // Beat 4: Weekly Warning Banner
  yield* waitUntil('thirty_days_creed');
  yield* ironRuleBanner().opacity(1, 1.2, easeOutCubic);

  yield* waitUntil('act1b_end');
});