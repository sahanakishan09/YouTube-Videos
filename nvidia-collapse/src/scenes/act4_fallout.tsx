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
import {playImageCutaway} from '../components/DocumentaryImage';

import dojImg from '../images/doj_flag.png';
import trumpJensenImg from '../images/trump_jensen.jpg';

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
  const leftEngineCard = createRef<Rect>();
  const rightLegalCard = createRef<Rect>();
  const politicalCard = createRef<Rect>();
  const closingBanner = createRef<Rect>();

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
          text={'ACT 04 // THE AFTERMATH & REVERSAL'}
          fill={'#8b949e'}
          fontSize={20}
          fontFamily={'JetBrains Mono, monospace'}
          letterSpacing={2}
        />
        <Txt
          text={'THE FALLOUT & THE 11-DAY COMEBACK'}
          fill={'#ffffff'}
          fontSize={44}
          fontWeight={800}
          fontFamily={'Inter, sans-serif'}
        />
      </Layout>

      <EvidenceBadge ref={badgeRef} status={'CONFIRMED'} />
    </Layout>,
  );

  // Left Column: Financial Engine
  view.add(
    <Rect
      ref={leftEngineCard}
      x={-430}
      y={-95}
      width={790}
      height={410}
      radius={18}
      fill={'#141920'}
      stroke={'#76b900'}
      lineWidth={2.5}
      opacity={0}
      layout
      direction={'column'}
      justifyContent={'center'}
      gap={16}
      padding={40}
    >
      <Txt
        text={'PILLAR A // OPERATIONAL ENGINE'}
        fill={'#76b900'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'$115.8B Q3 Revenue'}
        fill={'#ffffff'}
        fontSize={46}
        fontWeight={800}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={
          'Reported Nov 17—just 5 days after Huang’s exit—beating forecasts even with China data-center sales excluded from Q4 guidance.'
        }
        fill={'#c9d1d9'}
        fontSize={22}
        lineHeight={31}
        width={'100%'}
        textWrap
        fontFamily={'Inter, sans-serif'}
      />
      <Txt
        text={'● CUDA ecosystem & engineering bench kept executing.'}
        fill={'#3fb950'}
        fontSize={20}
        fontWeight={700}
        width={'100%'}
        textWrap
        fontFamily={'JetBrains Mono, monospace'}
      />
    </Rect>,
  );

  // Right Column: Legal & Regulatory Overhang
  view.add(
    <Rect
      ref={rightLegalCard}
      x={430}
      y={-95}
      width={790}
      height={410}
      radius={18}
      fill={'#141920'}
      stroke={'#d29922'}
      lineWidth={2.5}
      opacity={0}
      layout
      direction={'column'}
      justifyContent={'center'}
      gap={14}
      padding={40}
    >
      <Txt
        text={'PILLAR B // LEGAL & GOVERNANCE OVERHANG'}
        fill={'#e3b341'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={'Multi-Front Scrutiny'}
        fill={'#ffffff'}
        fontSize={34}
        fontWeight={800}
        fontFamily={'Inter, sans-serif'}
      />
      <Txt
        text={'• DOJ & SEC: Inquiries into Megaspeed chip flows & customer financing'}
        fill={'#e6edf3'}
        fontSize={20}
        width={'100%'}
        textWrap
        fontFamily={'Inter, sans-serif'}
      />
      <Txt
        text={'• California AG & Courts: Nov 19 AG subpoena + SF investor lawsuit'}
        fill={'#e6edf3'}
        fontSize={20}
        width={'100%'}
        textWrap
        fontFamily={'Inter, sans-serif'}
      />
      <Txt
        text={'• Congress & Board: Dec 1 House testimony + outside probe continue'}
        fill={'#e6edf3'}
        fontSize={20}
        width={'100%'}
        textWrap
        fontFamily={'Inter, sans-serif'}
      />
      <Txt
        text={'Note: Active probes are fact-finding inquiries—not proof of guilt.'}
        fill={'#8b949e'}
        fontSize={18}
        fontStyle={'italic'}
        width={'100%'}
        textWrap
        fontFamily={'Inter, sans-serif'}
      />
    </Rect>,
  );

  // Middle-Bottom Card: Nov 23 Unanimous Reinstatement
  view.add(
    <Rect
      ref={politicalCard}
      y={215}
      width={1650}
      height={135}
      radius={16}
      fill={'#141920'}
      stroke={'#58a6ff'}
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
        text={'NOV 23, 2026 // UNANIMOUS BOARD REVERSAL'}
        fill={'#58a6ff'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={
          'Backed by 1,000+ employees, Trump’s “second chance” call, and U.S. government input, Nvidia’s board unanimously reinstates Huang—sending shares up ~30%.'
        }
        fill={'#ffffff'}
        fontSize={22}
        width={'100%'}
        textWrap
        fontFamily={'Inter, sans-serif'}
      />
    </Rect>,
  );

  // Transition Banner to Act 5
  view.add(
    <Rect
      ref={closingBanner}
      y={385}
      width={1650}
      height={125}
      radius={16}
      fill={'#1c1829'}
      stroke={'#a371f7'}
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
        text={'11 DAYS IN THE INTERIM SEAT // THE GOVERNANCE QUESTION'}
        fill={'#bc8cff'}
        fontSize={18}
        fontWeight={700}
        fontFamily={'JetBrains Mono, monospace'}
      />
      <Txt
        text={
          'Huang returns as CEO while Harvey Jones stays independent chair—and Colette Kress steps back to CFO after 11 days holding the storm.'
        }
        fill={'#ffffff'}
        fontSize={22}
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
    actNumber: 'ACT 04',
    title: 'THE FALLOUT & THE REVERSAL',
    subtitle: 'FINANCIAL RESILIENCE & THE 11-DAY COMEBACK',
    accentColor: '#76b900',
  });

  // Beat 1: Q3 Financial Resilience
  yield* waitUntil('q3_resilience');
  badgeRef().setStatus('CONFIRMED');
  yield* leftEngineCard().opacity(1, 1.3, easeOutCubic);

  // Beat 2: Active Investigations + Full-Screen DOJ Cutaway
  yield* waitUntil('legal_weight');
  badgeRef().setStatus('ALLEGED');
  yield* rightLegalCard().opacity(1, 1.3, easeOutCubic);
  yield* playImageCutaway(view, {
    src: dojImg,
    tag: 'FEDERAL & STATE OVERSIGHT',
    caption: 'Ongoing DOJ, SEC, and California AG inquiries into Megaspeed shipments and disclosures.',
    accentColor: '#d29922',
    holdDuration: 3.5,
  });

  // Beat 3: Nov 23 Reinstatement + Trump/Jensen Cutaway
  yield* waitUntil('political_debate');
  badgeRef().setStatus('CONFIRMED');
  yield* politicalCard().opacity(1, 1.3, easeOutCubic);
  yield* playImageCutaway(view, {
    src: trumpJensenImg,
    tag: 'WASHINGTON & SANTA CLARA // NOV 23, 2026',
    caption: 'Following U.S. government input and public pressure, Nvidia’s board reinstates Huang.',
    accentColor: '#58a6ff',
    holdDuration: 3.5,
  });

  // Beat 4: Transition to Act 5
  yield* waitUntil('closing_reflection');
  yield* closingBanner().opacity(1, 1.4, easeOutCubic);

  yield* waitUntil('act4_end');
});