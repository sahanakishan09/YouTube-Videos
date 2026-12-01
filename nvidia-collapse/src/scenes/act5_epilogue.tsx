import {
  Grid,
  Layout,
  Rect,
  Txt,
  makeScene2D,
} from '@motion-canvas/2d';
import {
  createRef,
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
  const cardLeft = createRef<Rect>();
  const cardRight = createRef<Rect>();
  const openThreadsBanner = createRef<Rect>();
  const finalThesis = createRef<Rect>();

  // Top Header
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
          text={'ACT 05 // THE EPILOGUE'}
          fill={'#8b949e'}
          fontSize={20}
          fontFamily={'JetBrains Mono, monospace'}
          letterSpacing={2}
        />
        <Txt
          text={'THE GLASS CLIFF & THE FOUNDER PARADOX'}
          fill={'#ffffff'}
          fontSize={44}
          fontWeight={800}
          fontFamily={'Inter, sans-serif'}
        />
      </Layout>

      <EvidenceBadge ref={badgeRef} status={'CONFIRMED'} />
    </Layout>,
  );

  // Left Card: Colette Kress & The 11-Day Glass Cliff
  view.add(
    <Rect
      ref={cardLeft}
      x={-430}
      y={-95}
      width={790}
      height={420}
      radius={18}
      fill={'#141920'}
      stroke={'#a371f7'}
      lineWidth={2.5}
      opacity={0}
      layout
      direction={'column'}
      justifyContent={'center'}
      gap={15}
      padding={38}
    >
      <Txt
        text={'GOVERNANCE PATTERN // COINED 2005'}
        fill={'#bc8cff'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'Eleven Days on the “Glass Cliff”'}
        fill={'#ffffff'}
        fontSize={34}
        fontWeight={800}
        fontFamily={'Inter, sans-serif'}
      />
      <Txt
        text={
          'Research shows boards disproportionately elevate women into top seats during crises—tasking them with stabilizing the storm while scrutiny is highest.'
        }
        fill={'#e6edf3'}
        fontSize={21}
        lineHeight={30}
        width={'100%'}
        textWrap
        fontFamily={'Inter, sans-serif'}
      />
      <Rect
        width={'100%'}
        fill={'#1c1829'}
        radius={12}
        padding={18}
        stroke={'#3d2e5c'}
        lineWidth={1.5}
        layout
        direction={'column'}
      >
        <Txt
          text={
            'Nov 12 – Nov 23, 2026: 13-year CFO Colette Kress steers Nvidia through a $115.8B earnings report and market panic—only to hand the CEO chair back after 11 days.'
          }
          fill={'#d2a8ff'}
          fontSize={19}
          fontWeight={600}
          lineHeight={27}
          width={'100%'}
          textWrap
          fontFamily={'Inter, sans-serif'}
        />
      </Rect>
    </Rect>,
  );

  // Right Card: Historical Precedents of Crisis Appointments
  view.add(
    <Rect
      ref={cardRight}
      x={430}
      y={-95}
      width={790}
      height={420}
      radius={18}
      fill={'#141920'}
      stroke={'#58a6ff'}
      lineWidth={2.5}
      opacity={0}
      layout
      direction={'column'}
      justifyContent={'center'}
      gap={13}
      padding={36}
    >
      <Txt
        text={'HISTORICAL PRECEDENTS // CRISIS HANDOFFS'}
        fill={'#58a6ff'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'When Boards Call Women to Clean Up'}
        fill={'#ffffff'}
        fontSize={31}
        fontWeight={800}
        fontFamily={'Inter, sans-serif'}
      />
      <Rect
        width={'100%'}
        fill={'#1b212b'}
        radius={10}
        padding={14}
        layout
        direction={'column'}
        gap={4}
      >
        <Txt
          text={'2012 • MARISSA MAYER (YAHOO) & 2023 • LINDA YACCARINO (X)'}
          fill={'#79c0ff'}
          fontSize={15}
          fontWeight={700}
          fontFamily={'JetBrains Mono, monospace'}
        />
        <Txt
          text={'Brought in during steep strategic decline and advertiser exodus.'}
          fill={'#e6edf3'}
          fontSize={19}
          width={'100%'}
          textWrap
          fontFamily={'Inter, sans-serif'}
        />
      </Rect>
      <Rect
        width={'100%'}
        fill={'#1b212b'}
        radius={10}
        padding={14}
        layout
        direction={'column'}
        gap={4}
      >
        <Txt
          text={'2014 • MARY BARRA (GENERAL MOTORS)'}
          fill={'#79c0ff'}
          fontSize={15}
          fontWeight={700}
          fontFamily={'JetBrains Mono, monospace'}
        />
        <Txt
          text={'Appointed CEO right as GM faced a deadly ignition-switch recall crisis.'}
          fill={'#e6edf3'}
          fontSize={19}
          width={'100%'}
          textWrap
          fontFamily={'Inter, sans-serif'}
        />
      </Rect>
      <Rect
        width={'100%'}
        fill={'#1b212b'}
        radius={10}
        padding={14}
        layout
        direction={'column'}
        gap={4}
      >
        <Txt
          text={'2014–2015 • ELLEN PAO (REDDIT INTERIM CEO)'}
          fill={'#79c0ff'}
          fontSize={15}
          fontWeight={700}
          fontFamily={'JetBrains Mono, monospace'}
        />
        <Txt
          text={'Tapped during internal leadership turmoil; exited less than a year later.'}
          fill={'#e6edf3'}
          fontSize={19}
          width={'100%'}
          textWrap
          fontFamily={'Inter, sans-serif'}
        />
      </Rect>
    </Rect>,
  );

  // Middle Banner: New Guardrails & Ongoing Probes
  view.add(
    <Rect
      ref={openThreadsBanner}
      y={215}
      width={1650}
      height={125}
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
        text={'NEW GUARDRAILS & ONGOING PROBES // NOV 23, 2026'}
        fill={'#e3b341'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={
          'Huang returns under strict new checks—Independent Chair Harvey Jones, a new Chief Compliance Officer, and an independent National Security Committee—while DOJ, SEC, CA AG, and Dec 1 House probes continue.'
        }
        fill={'#f0f6fc'}
        fontSize={21}
        width={'100%'}
        textWrap
        fontFamily={'Inter, sans-serif'}
      />
    </Rect>,
  );

  // Final Closing Card
  view.add(
    <Rect
      ref={finalThesis}
      y={385}
      width={1650}
      height={130}
      radius={16}
      fill={'#132a1c'}
      stroke={'#76b900'}
      lineWidth={2.5}
      opacity={0}
      layout
      direction={'column'}
      justifyContent={'center'}
      gap={6}
      paddingLeft={36}
      paddingRight={36}
    >
      <Txt
        text={'FINAL CLOSING // 1993 – 2026'}
        fill={'#76b900'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={
          'Boards can restore a title in eleven days—but rebuilding personal trust, family bonds, and public credibility takes far longer.'
        }
        fill={'#ffffff'}
        fontSize={23}
        fontWeight={700}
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
    actNumber: 'ACT 05',
    title: 'THE EPILOGUE',
    subtitle: 'THE GLASS CLIFF & THE FOUNDER PARADOX',
    accentColor: '#a371f7',
  });

  // Beat 1: Colette Kress & The 11-Day Glass Cliff
  yield* waitUntil('glass_cliff');
  badgeRef().setStatus('CONFIRMED');
  yield* cardLeft().opacity(1, 1.3, easeOutCubic);

  // Beat 2: Historical Precedents (Yahoo, GM, Reddit, X)
  yield* waitUntil('historical_precedents');
  yield* cardRight().opacity(1, 1.3, easeOutCubic);

  // Beat 3: New Guardrails & Ongoing Oversight
  yield* waitUntil('open_questions');
  yield* openThreadsBanner().opacity(1, 1.3, easeOutCubic);

  // Beat 4: Final Closing Thesis
  yield* waitUntil('final_signoff');
  yield* finalThesis().opacity(1, 1.5, easeOutCubic);

  yield* waitUntil('act5_end');
});