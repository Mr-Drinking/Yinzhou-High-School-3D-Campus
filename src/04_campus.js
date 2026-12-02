/* ---------- the campus: every block measured from satellite imagery on a local metre grid ----------
   origin = centre of the main lawn; +x east, +z south.
   Building footprints are corrected northward by 0.17 × roof height to remove the Esri satellite lean. */
function defineCampus() {
  /* 教学楼 1–4, numbered from the gate inward (T1..T4; T4 is the bar nearest the library): a comb of four bars joined
     by an east spine and an open-air west corridor (DJI_0139, 05_teach_bridges & MC N-S sections).
     Asymmetric facade design (NO flat coffin boxes):
       - T4 (20.6 m, 5F): OPEN 2F–5F corridor on NORTH (river) face (-63.5..-60.9) above 1F brick arches; classroom fin wall + 3D projecting AC boxes on SOUTH face;
       - T3, T2, T1 (16.7 m, 4F): OPEN 1F–4F corridors on SOUTH face (2.6 m deep); classroom fin wall + 3D projecting AC boxes on NORTH face;
       - East spine: OPEN 1F–4F courtyard corridors on WEST face (104..106.4); classroom fin wall + 3D projecting AC boxes on EAST face. */
  box(43, -63.5, 104, -60.9, H5, { base: H5 - 1.3, wall: 'bplain', roof: 'dark', parapet: 1.1 });        // T4 north open-corridor roof overhang
  box(43, -60.9, 104, -51.5, H5, { id: 'T4', base: 4.4, fh: 3.8, vbase: 0.6, sides: { n: 'corr', s: 'fin' } }); // T4 five floors, OPEN 1F arcade + recessed north corridor wall
  box(104, -63.5, 115, -51.5, H5, { base: 4.4 });                      // its east end (ground floor: a crossroads of corridors, buildSpecials)
  box(104, -51.5, 107.2, -49.2, H4, { wall: 'brick' });                 // east spine, four floors: wide open east-end corridor pass-through (107.2..112.2)
  box(112.2, -51.5, 115, -49.2, H4, { wall: 'brick' });
  box(107.2, -51.5, 112.2, -49.2, H4, { base: 4.4, wall: 'brick' });
  box(104, -49.2, 115, -33.8, H4, { base: 4.4 });                      //   the bridge over the campus road (aligned with the road bridge),
  box(104, -33.8, 115, -26.3, H4, { base: 4.4, sides: { e: 'fin' } });   //   north of T3: wide 11 m open piloti underneath (d2_0003@60–75s)
  box(104, -26.3, 109.5, -15.3, H4, { base: 4.4, sides: { w: 'bplain' } }); //   T3 wide east 1F corridor underpass (5.5 m clear!)
  box(109.5, -26.3, 115, -15.3, H4, { sides: { e: 'bplain' } });         //   T3 east stairwell block (5.5 m wide)
  box(104, -15.3, 106.4, 10.2, H4, { base: H4 - 1.3, wall: 'bplain', roof: 'dark', parapet: 1.1 });              // east spine west 2F–4F open courtyard corridor overhang (T3–T2)
  box(106.4, -15.3, 115, 10.2, H4, { base: 4.4, fh: 3.8, vbase: 0.6, sides: { e: 'fin', w: 'corr' } });          // east spine core (T3–T2 courtyard, wide 11 m open 1F piloti)
  box(104, 10.2, 109.5, 21.2, H4, { base: 4.4, sides: { w: 'bplain' } }); //   T2 wide east 1F corridor underpass (5.5 m clear!)
  box(109.5, 10.2, 115, 21.2, H4, { sides: { e: 'bplain' } });           //   T2 east stairwell block
  box(104, 21.2, 106.4, 47.2, H4, { base: H4 - 1.3, wall: 'bplain', roof: 'dark', parapet: 1.1 });               // east spine west 2F–4F open courtyard corridor overhang (T2–T1)
  box(106.4, 21.2, 115, 47.2, H4, { base: 4.4, fh: 3.8, vbase: 0.6, sides: { e: 'fin', w: 'corr' } });           // east spine core (T2–T1 courtyard, wide 11 m open 1F piloti)
  box(104, 47.2, 109.5, 56.6, H4, { base: 4.4, sides: { w: 'bplain', s: 'corr' } }); //   T1 wide east 1F corridor underpass + recessed 2F–4F balcony back wall
  box(104, 56.6, 109.5, 59.2, H4, { base: H4 - 1.3, wall: 'bplain', roof: 'dark', parapet: 1.1 });               //   T1 SE 2F–4F open glass-railed balcony bay above 1F portal (d2_0003@26s)
  box(109.5, 47.2, 115, 61.8, H4, { sides: { e: 'bplain', s: 'bplain', w: 'bplain' } }); //   T1 protruding SE stairwell at south end of east corridor (d2_0003@26s, photos/segate.jpg)
  // West corridor roof slabs only (H4-1.1..H4): unbroken 2F–4F open corridors, road brick arch & wide 1F entrances/steps built in buildSpecials!
  box(43, -51.5, 47, -26.3, H4, { base: H4 - 1.1, wall: 'bplain', roof: 'light', parapet: 0.7 });
  box(43, -2.5, 47, 10.2, H4, { base: H4 - 1.1, wall: 'bplain', roof: 'light', parapet: 0.7 });
  box(43, 34.0, 47, 47.2, H4, { base: H4 - 1.1, wall: 'bplain', roof: 'light', parapet: 0.7 });
  // 教学楼 3, 2, 1: real 2.6 m deep OPEN 1F–4F south corridors connecting straight into both west (43..47) & east (104..109.5) 1F corridors;
  // west ends (43..47) open at 1F for the continuous north–south 1F west corridor (d2_0002@5–60s); west end walls use plain brick for lettering + small holes
  box(43, -26.3, 47, -15.3, H4, { id: 'T3', base: 4.2, sides: { w: 'bplain' } });
  box(47, -26.3, 54, -17.9, H4, { sides: { w: 'bplain' } });
  box(47, -17.9, 54, -15.3, H4, { base: 4.2, sides: { w: 'bplain' } });  //   open 1F south corridor continues west to meet 1F west corridor!
  box(54, -26.3, 104, -17.9, H4, { fh: 3.8, vbase: 0.4, sides: { s: 'corr', n: 'fin' } });
  box(54, -17.9, 104, -15.3, H4, { base: H4 - 1.3, wall: 'bplain', roof: 'dark', parapet: 1.1 });
  box(43, 10.2, 47, 21.2, H4, { id: 'T2', base: 4.2, sides: { w: 'bplain' } });
  box(47, 10.2, 54, 18.6, H4, { sides: { w: 'bplain' } });
  box(47, 18.6, 54, 21.2, H4, { base: 4.2, sides: { w: 'bplain' } });    //   open 1F south corridor continues west to meet 1F west corridor!
  box(54, 10.2, 104, 18.6, H4, { fh: 3.8, vbase: 0.4, sides: { s: 'corr', n: 'fin' } });
  box(54, 18.6, 104, 21.2, H4, { base: H4 - 1.3, wall: 'bplain', roof: 'dark', parapet: 1.1 });
  box(47, 47.2, 104, 56.6, H4, { id: 'T1', fh: 3.8, vbase: 0.4, sides: { s: 'corr', n: 'fin' } });
  box(47, 56.6, 104, 59.2, H4, { base: H4 - 1.3, wall: 'bplain', roof: 'dark', parapet: 1.1 });
  // Tall protruding SW stair tower (~1 floor higher than T1; photos/gate.jpg, d2_0002@40–91s):
  // north half (47.2..59.2) bridges over the 1F west corridor (43.2..47.0); south half (59.2..65.6) protrudes 6.4 m south past T1 as the stairwell head
  box(41, 47.2, 47, 59.2, 21.8, { base: 4.2, wall: 'brick', sides: { w: 'bplain', s: 'bplain' } });
  box(41, 47.2, 43.2, 59.2, 4.2, { wall: 'bplain', roof: 'none' });
  box(41, 59.2, 47, 65.6, 21.8, { base: 4.2, wall: 'brick', sides: { w: 'bplain', s: 'bplain', e: 'bplain' } });
  box(41, 61.6, 47, 65.6, 4.2, { wall: 'bplain', roof: 'none' });        // solid stairwell south mass; 59.2..61.6 opens west to the gate yard & stairwell door (d2_0002@48–55s)
  // Courtyard west 4F brick service/stair blocks (FLUSH height H4, tv_d140_15, hd_0012_libt4 & d2_0002@5–40s):
  // 43..47 raised to base 4.2 for the continuous 1F west corridor; zD0..zD1 ALSO open through 47..54 so the west canopy stairs pass right through into the corridor & courtyard!
  for (const [zA, zD0, zD1, zB] of [[-15.3, -7.8, -3.0, -2.5], [21.2, 28.6, 33.4, 34.0]]) {
    box(47.0, zA, 54, zD0, H4, { wall: 'brick', sides: { w: 'bplain' }, roof: 'light', parapet: 1.1 });
    box(47.0, zD0, 54, zD1, H4, { base: 4.2, wall: 'brick', sides: { w: 'bplain' }, roof: 'light', parapet: 1.1 });
    box(47.0, zD1, 54, zB, H4, { wall: 'brick', sides: { w: 'bplain' }, roof: 'light', parapet: 1.1 });
    box(45.2, zA, 47.0, zB, H4, { base: 4.2, wall: 'brick', sides: { w: 'bplain' }, roof: 'light', parapet: 1.1 });
    box(43, zA, 45.2, zD0, H4, { base: 4.2, wall: 'bplain', sides: { w: 'fin' }, roof: 'light', parapet: 1.1 });
    box(43, zD0, 45.2, zD1, H4, { base: 4.2, wall: 'bplain', sides: { w: 'fin' }, roof: 'light', parapet: 1.1 });
    box(43, zD1, 45.2, zB, H4, { base: 4.2, wall: 'bplain', sides: { w: 'bplain' }, roof: 'light', parapet: 1.1 });
  }
  // Two-storey brick courtyard pavilions on the east side of all three courtyards (DJI_0132@98s, DJI_0139@3s & MC archive)
  box(85, -34.2, 97, -26.3, 7.6, { wall: 'brick', roof: 'mid', parapet: 0.5 });
  box(85, -1.5, 97, 10.2, 7.6, { wall: 'brick', roof: 'mid', parapet: 0.5 });
  box(85, 35.0, 97, 47.2, 7.6, { wall: 'brick', roof: 'mid', parapet: 0.5 });
  /* link between the library and 教学楼 4 (hd_0012_libt4.jpg, hd_2260_libt4.jpg & MC archive):
     recessed slightly north (-52.8) behind Library's south face (-51.5); upper 2 floors (12.6..H5) solid brick pierced by
     tall narrow vertical slits (buildSpecials); east full-height solid brick corner/stair pier (38.8..43.0) carries 「教学楼4」 + small square holes;
     west 3-storey open pass-through portal (33.0..38.8) divided by 1 slim brick pier with 2F/3F walkways & stairs to 喷泉鱼池 */
  box(33, -63.5, 43, -52.8, H5, { base: 12.6, wall: 'bplain', roof: 'dark', parapet: 1.2 });
  box(38.8, -55.4, 43.0, -52.8, 12.6, { wall: 'bplain', roof: 'none' });
  box(38.8, -63.5, 43.0, -61.4, 12.6, { wall: 'bplain', roof: 'none' });

  /* 图书馆 (2023-12, 2024-09, hd_0012_libt4 & MC clean_lib_west/east): south & north 2-storey recessed colonnades;
     WEST side: SW full-height vertical open slot + 1F entrance (-61.5..-57.8), 2F projecting terracotta block (-80.5..-64.5) +
       flanking recessed 1F side door (-85.2..-81.8), NW glazed stairwell shaft + 1F entrance vestibule (-99.6..-90.6);
     EAST side: NE north-facing recessed 1F side entrance (27.8..32.0) & deeply recessed 喷泉鱼池 glazed side entrance (-77.3..-63.5). */
  box(-47, -57.8, -43.5, -51.5, 15.8, { wall: 'bplain', roof: 'none' });                                 // SW solid red-brick corner pier up to top floor (photos/lib.jpg)
  box(-43.5, -61.5, -38.0, -51.5, 8.2, { wall: 'bplain', roof: 'none' });                                // lower solid base behind 2F brick wing
  box(-43.5, -61.5, -38.0, -55.1, 15.8, { base: 8.2, wall: 'bplain', roof: 'none' });                    // deeply recessed 2-storey SW square cutout back wall (y 8.2..15.8)
  box(-38.0, -61.5, -31, -51.5, 8.2, { wall: 'bplain', roof: 'none' });                                  // SW east brick pier w/ small square holes
  box(-31, -61.5, 25, -55.3, 8, { wall: 'brick', roof: 'none' });      // recessed 3.8 m behind the south colonnade piers
  box(25, -61.5, 33, -51.5, 8, { wall: 'brick', roof: 'none' });
  box(-47, -57.8, -43.5, -51.5, 20.9, { base: 15.8, vbase: 8, wall: 'slit', sides: { w: 'bplain', n: 'bplain' }, roof: 'dark', parapet: 1.2, cap: 1 });
  box(-43.5, -61.5, -38.0, -51.5, 20.9, { base: 15.8, vbase: 8, wall: 'slit', roof: 'dark', parapet: 1.2, cap: 1 });
  box(-38.0, -61.5, 33, -51.5, 20.9, { base: 8.2, vbase: 8, wall: 'slit', sides: { e: 'brick', w: 'bplain' }, roof: 'dark', parapet: 1.2, cap: 1 });
  box(-45.4, -97.5, -38.5, -61.5, 20.9, { wall: 'slit', vbase: 8, sides: { w: 'bplain', n: 'bplain' }, roof: 'dark', parapet: 1.2 });
  box(-47.0, -81.8, -45.4, -61.5, 20.9, { wall: 'bplain', roof: 'dark', parapet: 1.2 });
  box(-47.0, -85.2, -45.4, -81.8, 20.9, { base: 3.9, wall: 'bplain', roof: 'dark', parapet: 1.2 });       // recessed 1F west side entrance
  box(-47.0, -90.6, -45.4, -85.2, 20.9, { wall: 'bplain', roof: 'dark', parapet: 1.2 });
  box(-47.0, -94.2, -45.4, -90.6, 20.9, { wall: 'bplain', sides: { w: 'cw' }, roof: 'dark', parapet: 1.2 }); // NW glazed stairwell (no 1F exterior door)
  box(-47.0, -97.5, -45.4, -94.2, 20.9, { wall: 'bplain', roof: 'dark', parapet: 1.2 });
  box(-48.8, -80.5, -47.0, -64.5, 8.6, { wall: 'bplain', roof: 'dark', parapet: 0.45, cap: 1 });         // west center 2F projecting terracotta block (tv_d132_45 & clean_lib_west)
  /* NW stair tower standing out north of the library (IMG_2264–2268, the user's marked satellite view & MC upper-floor plans):
     full height, flush with the west face, about 3.3 m clear of the north facade and joined to it by a narrow neck that is open
     at the ground (trees grow in the gap on either side of it); small square windows (buildSpecials) */
  box(-45.4, -104.9, -37.1, -100.8, 20.9, { wall: 'punch', roof: 'dark', parapet: 1.2 });   // regular staggered deep square windows (IMG_2264, 2267)
  box(-40.7, -100.8, -38.3, -97.5, 20.9, { base: 4.0, wall: 'bplain', roof: 'dark', parapet: 1.2, noBottom: true });
  box(-38.5, -97.5, -31, -86.0, 20.9, { wall: 'slit', vbase: 8, sides: { n: 'bplain' }, roof: 'dark', parapet: 1.2 });
  box(-31, -97.5, -10, -93.8, 20.9, { base: 17.6, vbase: 8, wall: 'slit', roof: 'dark', parapet: 1.2 });  // north west 3-storey recessed atrium cutout overhang (06_lib_pond_clock)
  box(-10, -97.5, 25, -93.8, 20.9, { base: 8, vbase: 8, wall: 'slit', roof: 'dark', parapet: 1.2 });     // upper overhang over the north entrance colonnade east bays
  box(-31, -93.8, -10, -89.5, 20.9, { wall: 'slit', vbase: 8, sides: { n: 'cw' }, roof: 'dark', parapet: 1.2 }); // glazed atrium back wall behind north 3F terrace
  box(-10, -93.8, 25, -89.5, 20.9, { wall: 'slit', vbase: 8, sides: { n: 'brick' }, roof: 'dark', parapet: 1.2 });
  box(25, -97.5, 27.8, -93.5, 20.9, { wall: 'slit', vbase: 8, roof: 'dark', parapet: 1.2 });             // NE west pier
  box(27.8, -97.5, 32.0, -94.6, 20.9, { base: 4.0, wall: 'slit', vbase: 8, roof: 'dark', parapet: 1.2 }); // NE recessed north-facing 1F side entrance vestibule
  box(27.8, -94.6, 33.0, -93.5, 20.9, { wall: 'slit', vbase: 8, sides: { n: 'bplain' }, roof: 'dark', parapet: 1.2 });
  box(32.0, -97.5, 33.0, -94.6, 20.9, { wall: 'slit', vbase: 8, roof: 'dark', parapet: 1.2 });           // NE east corner pier
  box(25, -93.5, 29.8, -89.5, 20.9, { wall: 'slit', vbase: 8, sides: { e: 'cw' }, roof: 'dark', parapet: 1.2 });
  box(-38.5, -86.0, -22, -61.5, 12.8, { wall: 'slit', vbase: 8, roof: 'dark', parapet: 1.0 });          // recessed west terrace in front of sloped glass hall (DJI_0140_03)
  box(-31, -89.5, -22, -86.0, 12.8, { wall: 'slit', vbase: 8, roof: 'dark', parapet: 1.0 });
  box(-22, -89.5, 29.8, -61.5, 20.9, { wall: 'slit', vbase: 8, sides: { w: 'cw', e: 'cw' }, roof: 'dark', parapet: 1.2 });
  box(29.8, -89.5, 33, -78.5, 8.4, { wall: 'brick', roof: 'none' });                                     // solid lower east base behind 2F annex
  box(29.8, -93.5, 33, -78.5, 20.9, { base: 17.2, vbase: 8, wall: 'slit', roof: 'dark', parapet: 1.2 }); // deep 2–3 storey recessed east open loggia overhang above 2F annex
  box(29.8, -78.5, 31.2, -61.5, 20.9, { wall: 'slit', vbase: 8, sides: { e: 'cw' }, roof: 'dark', parapet: 1.2 }); // recessed east curtain wall overlooking 喷泉鱼池
  box(31.2, -78.5, 33.0, -77.3, 20.9, { wall: 'slit', vbase: 8, sides: { e: 'bplain', s: 'bplain' }, roof: 'dark', parapet: 1.2 });
  box(31.2, -77.3, 33.0, -63.5, 20.9, { base: 12.6, vbase: 8, wall: 'slit', sides: { e: 'bplain' }, roof: 'dark', parapet: 1.2 }); // 3-storey deeply recessed 喷泉鱼池 entrance frame
  box(31.2, -63.5, 33.0, -61.5, 20.9, { wall: 'slit', vbase: 8, sides: { e: 'bplain', n: 'bplain' }, roof: 'dark', parapet: 1.2 });
  // two-storey annex east of library: flush north with library (-97.5), borders 喷泉鱼池 at z=-77.5; solid red-brick walls with
  // deep full-height vertical slit bays (north, east & pool side), NE recessed stairwell slot & small square holes (0054@65–102s)
  box(33, -97.5, 55.5, -77.5, 8.4, { wall: 'bplain', roof: 'mid', parapet: 0.7, cap: 1 });
  /* two-storey solid-brick wing from the library (-51.5) past the clock tower (-12..-4) to the 行政楼 (1.8);
     its north end bridges the campus road on an arch, cleanly meeting the bottom of the Library's SW square cutout (y = 8.2) */
  box(-43.5, -43.5, -37.5, 1.8, 8.2, { wall: 'bplain', roof: 'dark', parapet: 0.7, cap: 1 });
  box(-43.5, -51.5, -37.5, -43.5, 8.2, { base: 4.8, wall: 'bplain', roof: 'dark', parapet: 0.7, cap: 1, noBottom: true });

  /* 科教中心 (the lettering on its south-east stair tower; lean-corrected -2.8 m, SE tower & link flush with library -51.5):
     two courtyard rings of FOUR storeys (16.7 m), only the stair tower with the lettering stands higher (20.6 m).
     Both 实验楼 & 科艺楼 share the signature asymmetric wall-vs-corridor architecture (tv_d132_45, tv_d136_keyi_c & MC slices):
       - West outer flanks read as pure solid red-brick walls (bplain), while inner courtyard sides open into multi-storey corridors & 1F round-column colonnades;
       - Facing 2F/3F projecting brick entrance porches straddle the 林荫路 zebra crossing (实验楼 NE & 科艺楼 SE). */
  // 实验楼 south bar (-146..-75, -63.1..-53.1): SW open 1F entrance, REAL 3D open 1F–4F north courtyard corridor (-63.1..-60.3), & SE wide open 1F portal (-90.5..-75.0)
  box(-146.0, -63.1, -142.8, -53.1, H4, { sides: { s: 'bplain', w: 'bplain', n: 'bplain' }, roof: 'light' }); // SW corner pier
  box(-142.8, -63.1, -136.2, -53.1, H4, { base: 4.2, sides: { s: 'fin', n: 'bplain' }, roof: 'light' }); // SW open 1F entrance vestibule (hd_0136_labs.jpg)
  box(-136.2, -63.1, -75.0, -60.3, H4, { base: H4 - 1.3, wall: 'bplain', roof: 'light' });           // south bar north courtyard 2F–4F open corridor roof overhang!
  // main south bar core: 1F south outer wall is solid brick behind the low gallery (photos/lab.jpg & MC), 2F–4F carry the 3 classroom window bands
  box(-136.2, -60.3, -90.5, -53.1, 4.4, { fh: 3.7, vbase: 0.7, sides: { s: 'bplain', n: 'corr' }, roof: 'none' });
  box(-136.2, -60.3, -90.5, -53.1, H4, { base: 4.4, fh: 3.7, vbase: 4.4, sides: { s: 'fin', n: 'corr' }, roof: 'light', noBottom: true });
  box(-90.5, -60.3, -75.0, -53.1, H4, { base: 4.4, fh: 3.7, vbase: 4.4, sides: { s: 'fin', n: 'corr' }, roof: 'light' }); // SE WIDE OPEN 1F pass-through portal into courtyard!
  box(-75, -63.1, -62, -51.5, H5, { wall: 'brick' });                                              // stair tower with the lettering, flush with the library south face
  box(-62.0, -63.1, -47.0, -51.5, 20.9, { base: 15.8, vbase: 8, wall: 'slit', roof: 'dark', parapet: 1.2, cap: 1 });   // link to library: top-floor slit bridge matching library height & rhythm (photos/lib.jpg)
  // 实验楼 east wing (-74..-62.6, -87.8..-63.1): west courtyard 1F–4F open corridor, east 2F projecting brick block, recessed 1F door & SE vertical open slot
  box(-74.0, -87.8, -71.4, -63.1, H4, { base: H4 - 1.3, wall: 'bplain', roof: 'light' });          // east wing west courtyard 2F–4F open corridor roof overhang
  box(-71.4, -87.8, -64.4, -63.1, H4, { fh: 3.7, vbase: 0.7, sides: { w: 'corr', e: 'bplain' }, roof: 'light' });
  box(-64.4, -87.8, -62.6, -86.2, H4, { sides: { e: 'bplain' }, roof: 'light' });
  box(-64.4, -86.2, -62.6, -82.6, H4, { base: 3.9, sides: { e: 'fin' }, roof: 'light' });          // north-flank recessed 1F east side entrance
  box(-64.4, -82.6, -62.6, -65.4, H4, { sides: { e: 'fin' }, roof: 'light' });
  box(-62.6, -82.6, -60.6, -67.0, 8.6, { wall: 'bplain', roof: 'dark', parapet: 0.45, cap: 1 });   // east center 2F projecting terracotta block (clean_lab_east)
  // 实验楼 north bar (-146.8..-62.6, -99.0..-87.8): NW pass-through, REAL 3D open 1F–4F south courtyard corridor, central-west portal & NE projecting brick porch
  box(-146.8, -99.0, -142.8, -87.8, H4, { sides: { n: 'bplain', s: 'bplain' }, roof: 'light' });
  box(-142.8, -99.0, -136.2, -87.8, H4, { base: 4.4, sides: { n: 'fin', s: 'bplain' }, roof: 'light' }); // NW open 1F pass-through to 林荫路
  box(-136.2, -99.0, -111.0, -90.6, H4, { fh: 3.7, vbase: 0.7, sides: { n: 'fin', s: 'corr' }, roof: 'light' });
  box(-111.0, -99.0, -99.0, -90.6, H4, { base: 4.4, fh: 3.7, vbase: 0.7, sides: { n: 'fin', s: 'corr' }, roof: 'light' }); // central-west WIDE OPEN 1F pass-through portal (tv_d132_45)
  box(-99.0, -99.0, -75.5, -90.6, H4, { fh: 3.7, vbase: 0.7, sides: { n: 'fin', s: 'corr' }, roof: 'light' });
  box(-75.5, -99.0, -68.5, -96.6, H4, { base: 4.0, sides: { n: 'bplain' }, roof: 'light' });       // NE recessed 1F north entrance
  box(-75.5, -96.6, -68.5, -90.6, H4, { fh: 3.7, vbase: 0.7, sides: { n: 'bplain', s: 'corr' }, roof: 'light' });
  box(-75.5, -101.6, -68.5, -99.0, 9.0, { base: 4.0, wall: 'bplain', roof: 'dark', parapet: 0.5, cap: 1 }); // NE projecting 2F brick entrance porch over steps (tv_d132_45)
  box(-136.2, -90.6, -74.0, -87.8, H4, { base: H4 - 1.3, wall: 'bplain', roof: 'light' });         // continuous north bar south courtyard 2F–4F open corridor roof overhang!
  box(-68.5, -99.0, -62.6, -87.8, H4, { sides: { e: 'bplain', n: 'bplain' }, roof: 'light' });
  box(-74.0, -90.6, -68.5, -87.8, H4, { sides: { w: 'bplain' }, roof: 'light' });
  box(-172.6, -99.0, -146.8, -87.8, H4, { base: 7.8, roof: 'light' });                             // west tail on tall columns (built in buildSpecials)
  box(-172.6, -99.0, -168.4, -87.8, 7.8, { wall: 'bplain', roof: 'none' });                        // its solid west pier
  // 实验楼 west 2F low block (-146.8..-136.2, -87.8..-63.1): 2F west classroom fin windows (photos/bakery.jpg far right) + OPEN 1F colonnade + OPEN 2F east courtyard corridor!
  box(-146.8, -87.8, -138.6, -63.1, KL, { base: 4.4, fh: 3.8, vbase: 4.4, sides: { w: 'fin', e: 'corr' }, equip: 3 });
  box(-138.6, -87.8, -136.2, -63.1, KL, { base: KL - 1.0, wall: 'bplain', roof: 'dark', parapet: 0.6 });
  box(-146.8, -123.1, -136.2, -118.2, KL, { sides: { e: 'fin', w: 'fin' } });              // low block between the two rings, in three parts:
  box(-146.8, -118.2, -136.2, -111.7, KL, { base: 3.9, sides: { e: 'fin', w: 'fin' } });   //   the 回廊, where the avenue passes under its upper floor,
  box(-146.8, -111.7, -136.2, -99.0, KL, { base: 3.9, sides: { e: 'fin', w: 'fin' }, equip: 2 }); // upper floor continuous over 课间物语
  box(-145.9, -110.8, -136.2, -99.0, 3.9, { wall: 'bplain', roof: 'none' });               //   and 课间物语 ground floor recessed 0.9 m back under the overhang & 回廊 shade
  box(-146.8, -99.9, -145.9, -99.0, 3.9, { wall: 'bplain', roof: 'none' });                //   SW corner brick pier framing the recessed café front
  // 科艺楼 / 艺术楼 south bar (-146.8..-62.6, -134.0..-123.1): SW solid brick corner, REAL 3D open 1F–4F north courtyard corridor,
  //   west-half 4F RECESSED OPEN GREEN-TURF TERRACE GALLERY (-134.5..-96.0, tv_d136_keyi_c!), & SE projecting brick+skylight porch!
  box(-146.8, -134.0, -134.5, -123.1, H4, { roof: 'dark', sides: { s: 'bplain', w: 'bplain', n: 'bplain' } });
  box(-134.5, -131.2, -96.0, -123.1, 12.15, { fh: 3.7, vbase: 0.7, roof: 'green', parapet: 0.15, sides: { s: 'fin', n: 'corr' } }); // 1F–3F core below open 4F green roof terrace gallery!
  box(-134.5, -131.6, -96.0, -131.2, H4 - 1.3, { base: 11.8, fh: 3.7, vbase: 0.7, wall: 'bplain', sides: { n: 'corr', s: 'bplain' }, roof: 'none' }); // 4F north corridor back wall facing green terrace
  box(-96.0, -131.2, -74.0, -123.1, H4, { fh: 3.7, vbase: 0.7, roof: 'dark', sides: { s: 'fin', n: 'corr', w: 'bplain' } });         // east half full 4F supporting observatory dome
  box(-134.5, -134.0, -74.0, -131.2, H4, { base: H4 - 1.3, wall: 'bplain', roof: 'dark' });                                          // continuous north courtyard 2F–4F open corridor overhang
  box(-74.0, -134.0, -70.6, -123.1, H4, { roof: 'dark', sides: { s: 'fin', n: 'fin' } });
  box(-70.6, -134.0, -63.8, -125.6, H4, { roof: 'dark', sides: { s: 'bplain' } });
  box(-70.6, -125.6, -63.8, -123.1, H4, { base: 4.0, roof: 'dark', sides: { s: 'bplain' } });      // SE recessed 1F entrance opposite 实验楼 NE entrance
  box(-70.6, -123.1, -63.8, -119.8, 12.2, { base: 4.0, wall: 'bplain', roof: 'dark', parapet: 0.45 }); // SE projecting 2F–3F brick+skylight porch inset cleanly from east corner!
  box(-63.8, -134.0, -62.6, -123.1, H4, { roof: 'dark', sides: { e: 'bplain', s: 'bplain' } });    // clean solid brick SE corner pier
  // 科艺楼 west wing (-146.8..-131.5, -167.3..-134.0): 1F green-roofed terrace podium + PURE SOLID RED-BRICK WEST OUTER WALL + OPEN 4-STOREY EAST COURTYARD CORRIDOR!
  box(-146.8, -167.3, -139.7, -134.0, 4.6, { wall: 'bplain', roof: 'green', parapet: 0.6 });
  box(-139.7, -167.3, -135.2, -134.0, H4, { fh: 4.1, wall: 'bplain', sides: { w: 'bplain', e: 'corr' }, roof: 'light', parapet: 0.7 });
  box(-135.2, -167.3, -131.5, -134.0, H4, { base: H4 - 1.3, wall: 'bplain', roof: 'light', parapet: 0.7 });
  // 科艺楼 east wing (-74..-62.5, -167.3..-134.0): REAL 3D open 1F–4F west courtyard corridor + 4F OPEN GREEN-TURF ROOF TERRACE GALLERY above 演播厅 (tv_d136_keyi_n!)
  box(-74.0, -167.3, -71.4, -134.0, H4, { base: H4 - 1.3, wall: 'bplain', roof: 'light' });        // west courtyard 2F–4F open corridor roof overhang
  box(-71.8, -167.3, -71.4, -134.0, H4 - 1.3, { base: 11.8, fh: 3.7, vbase: 0.7, wall: 'bplain', sides: { w: 'corr', e: 'bplain' }, roof: 'none' }); // 4F west corridor back wall
  box(-71.4, -167.3, -62.5, -134.0, 12.15, { fh: 3.7, vbase: 0.7, sides: { e: 'fin', w: 'corr' }, roof: 'green', parapet: 0.15 });   // 1F–3F east core below open 4F green roof terrace!
  // 科艺楼 north bar (-146..-62.5, -178.3..-167.3): 1F north pass-through (-124..-114) & OPEN 3F–4F south courtyard corridors w/ recessed 'corr' inner wall (tv_d136_keyi_c top!)
  box(-146.0, -178.3, -131.5, -167.3, H4, { sides: { w: 'bplain', s: 'bplain', n: 'bplain' }, roof: 'light' });
  // real aerials (0059/0060) show the north (back) face solid brick at ground level with 2F–4F window bands and AC boxes (MC omits the AC boxes and opens 1F)
  box(-131.5, -178.3, -124.0, -170.0, 4.1, { fh: 4.1, sides: { n: 'bplain', s: 'corr' }, roof: 'none' });
  box(-131.5, -178.3, -124.0, -170.0, H4, { base: 4.1, fh: 4.1, sides: { n: 'fin', s: 'corr' }, roof: 'light' });
  box(-124.0, -178.3, -114.0, -170.0, H4, { base: 4.2, fh: 4.1, sides: { n: 'fin', s: 'corr' }, roof: 'light' }); // 1F north pass-through portal (plan_keyi_floors)
  box(-114.0, -178.3, -74.0, -170.0, 4.1, { fh: 4.1, sides: { n: 'bplain', s: 'corr' }, roof: 'none' });
  box(-114.0, -178.3, -74.0, -170.0, H4, { base: 4.1, fh: 4.1, sides: { n: 'fin', s: 'corr' }, roof: 'light' });
  box(-131.5, -170.0, -124.0, -167.3, 8.2, { wall: 'bplain', roof: 'none' });
  box(-124.0, -170.0, -114.0, -167.3, 8.2, { base: 4.2, wall: 'bplain', roof: 'none' });
  box(-114.0, -170.0, -74.0, -167.3, 8.2, { wall: 'bplain', roof: 'none' });
  box(-131.5, -170.0, -74.0, -167.3, H4, { base: H4 - 1.3, wall: 'bplain', roof: 'light' });        // open 3F–4F courtyard corridor roof overhang
  box(-74.0, -178.3, -62.5, -167.3, H4, { sides: { e: 'bplain' }, roof: 'light' });
  box(-62.5, -176.2, -54.8, -168.4, 13.0, { wall: 'bplain', roof: 'dark', parapet: 0.7 });          // NE brick stair/utility tower just north of 演播厅 (zoom_keyi_sign.jpg)
  // 科艺楼 courtyard blocks accurately matching DJI_0136 (d136_05/06/07):
  //   2-storey green-roofed north block (-124.5..-97.0, h=8.2) + recessed east glass bridge (-97.0..-74.0) + freestanding 2-storey dark-roof pavilion (-95.5..-78.5, h=8.6)
  box(-124.5, -167.3, -97.0, -156.5, 8.2, { wall: 'slit', roof: 'green', parapet: 0.5 });
  box(-97.0, -167.3, -74.0, -160.5, 8.2, { wall: 'cw', roof: 'green', parapet: 0.5 });
  box(-95.5, -158.0, -78.5, -142.5, 8.6, { wall: 'brick', sides: { s: 'cw' }, roof: 'dark', parapet: 0.6, equip: 2 });
  box(-131.5, -162.5, -124.5, -153.5, 18.8, { wall: 'cw', roof: 'light', parapet: 0.5 });           // NW tall glass curtain-wall stair tower flush with 2F green-roofed block

  /* clock tower (lean-corrected -8.0 m: now stands ~6 m north of the 行政楼, separated by trees as in reality) */
  box(-37.5, -12, -29.5, -4, 11.7, { wall: 'bplain', roof: 'none' });
  box(-37.5, -12, -29.5, -4, 37.7, { base: 11.7, vbase: 11.7, wall: 'tower', roof: 'none', noBottom: true });
  box(-37.5, -12, -29.5, -4, 47.4, { base: 37.7, wall: 'bplain', roof: 'deck', parapet: 1.3, capCol: [222, 190, 176], noBottom: true });

  /* 行政楼 (lean-corrected -2.2 m): the building between the clock tower and the gate, west of the lawn */
  box(-90, 1.8, -30, 17.8, H3, { roof: 'dark', equip: 5, sides: { e: 'brick' } });         // its east end wall is plain brick with the lettering (2024 footage)
  box(-96, 7.8, -90, 21.8, 15, { wall: 'brick' });

  /* gate bridge (-2.8 m): built with custom beveled west end, standing-seam metal roof, asymmetric piers & guardhouses in buildSpecials */

  /* dormitories / 公寓楼 1–6 (5 storeys, HD = 17.6 m) & Northern 3 dorms (6 storeys, HD6 = 20.9 m; 8K aerials & MC DORMS N-S section):
     Asymmetric facade architecture (NO flat coffin boxes):
       - SOUTH faces: recessed 1.65 m back (zb - 1.65) with real 3D balconies (floor slabs, brick party walls, parapets/rails, AC & laundry in buildSpecials)
         and 'dorm' interior balcony sliding-door/window back walls; roof overhang box keeps top roof & pale coping continuous to zb!
       - NORTH faces: narrow vertical brick corridor windows ('slit') + bold 3D projecting brick utility/AC boxes (01_dorms_main & 02_dorms_north)! */
  /* the ground floor of every dormitory block is an open undercroft (架空层: brick columns, pale ceiling with pipes, the courtyards
     seen straight through; DJI_20261130 0041, 0038–0040 & MC ground-floor plan); the rooms and balconies start at 2F */
  const dormBlock = (x0, za, x1, zb, h, heaters, solidSouthRanges) => {
    const zIn = zb - 1.65;
    box(x0, za, x1, zIn, h, { base: 3.3, wall: 'dorm', fh: 3.3, sides: { s: 'dorm', n: 'slit', e: 'brick', w: 'brick' }, roof: 'mid', heaters: heaters, cap: 1, noBottom: true });
    DORM_UNDERCROFTS.push([x0, za, x1, zb, h]);
    box(x0, zIn, x1, zb, h, { base: h - 1.15, wall: 'bplain', roof: 'mid', parapet: 1.1, cap: 1 });          // roof overhang tying cleanly flush to south balcony line
    if (solidSouthRanges) for (const [sa, sb] of solidSouthRanges) {
      box(sa, zIn, sb, zb, h - 1.15, { wall: 'bplain', roof: 'none' });                                    // solid south fill where northern connecting wing abuts
    }
  };
  for (const [za, zb] of [[-207.6, -196.3], [-176.6, -165.6]]) {
    dormBlock(105, za, 145.6, zb, HD, 4);
    box(145.6, za, 152, zb, HD + 1.6, { wall: 'bplain', roof: 'dark', parapet: 0.7, cap: 1 });
    box(168, za, 174.4, zb, HD + 1.6, { wall: 'bplain', roof: 'dark', parapet: 0.7, cap: 1 });
    dormBlock(174.4, za, 219.6, zb, HD, 3);
  }
  // 公寓楼 2 & 1 (south row): symmetric east/west brick stairwell bays (143.6..152 & 168..176.4) with deeply recessed 1F 女寝/男寝入口 & elevated inner stairwell headhouses
  dormBlock(105, -145.3, 143.6, -135.2, HD, 4);
  box(143.6, -145.3, 152, -135.2, HD, { base: 3.65, wall: 'bplain', roof: 'mid', cap: 1, noBottom: true }); // underside = lobby ceiling (dormEntry)
  box(143.6, -145.3, 152, -136.6, 3.65, { wall: 'bplain', roof: 'none' });
  box(145.6, -145.3, 152, -139.6, HD + 1.5, { base: HD, wall: 'bplain', roof: 'dark', parapet: 0.6, cap: 1, noBottom: true });
  box(168, -145.3, 176.4, -135.2, HD, { base: 3.65, wall: 'bplain', roof: 'mid', cap: 1, noBottom: true }); // underside = lobby ceiling (dormEntry)
  box(168, -145.3, 176.4, -136.6, 3.65, { wall: 'bplain', roof: 'none' });
  box(168, -145.3, 174.4, -139.6, HD + 1.5, { base: HD, wall: 'bplain', roof: 'dark', parapet: 0.6, cap: 1, noBottom: true });
  dormBlock(176.4, -145.3, 219.6, -135.2, HD, 3);
  // 1-storey flat dark-roofed central podium linking Row 1 & Row 2 ONLY (z -165.6..-145.3); Row 2–Row 3 courtyard (-196.3..-176.6) is open green space!
  box(152, -165.6, 168, -145.3, 5.9, { wall: 'bplain', roof: 'dark', parapet: 0.7, equip: 3 });
  /* in the south row the link is one storey high; projecting perforated-terracotta arch fascia & deeply recessed 启真教育超市 built in buildSpecials */
  box(152, -145.3, 168, SHOP_Z - 2.3, 5.9, { wall: 'bplain', roof: 'dark', parapet: 0.7 });
  // Northern 3 dormitory blocks (6 storeys, HD6 = 20.9 m; bright-blue hot-water pipes & 3 blue tanks per 02_dorms_north.jpg)
  dormBlock(174, -309.6, 212, -298.6, HD6, 1, [[188, 206]]);
  dormBlock(188, -274.6, 260, -264.6, HD6, 2, [[188, 208]]);
  dormBlock(174, -240.6, 289.5, -230.2, HD6, 2);
  // Protruding northern brick stairwell towers & 5-storey connecting wings (02_dorms_north.jpg)
  box(218, -280.2, 228, -274.6, HD6 + 1.4, { wall: 'bplain', roof: 'dark', parapet: 0.7, cap: 1 });
  box(224, -246.2, 234, -240.6, HD6 + 1.4, { wall: 'bplain', roof: 'dark', parapet: 0.7, cap: 1 });
  box(188, -298.6, 200, -274.6, 17.2, { wall: 'dorm', sides: { e: 'brick', w: 'brick' }, roof: 'dark', parapet: 0.7, cap: 1 });
  box(200, -298.6, 206, -274.6, 14.3, { wall: 'glass', parapet: 0.5 });
  box(188, -264.6, 198, -255.2, 16.5, { wall: 'brick', roof: 'dark', parapet: 0.6 });
  box(198, -264.6, 208, -240.6, 17.2, { wall: 'glass', parapet: 0.5 });

  /* canteen (lean-corrected -2.4 m; north annex north edge at -117.5; NW 3F stairwell headhouse;
     south ground floor recessed 4.1 m behind a shaded round-brick-column colonnade as filmed in MVI_0013.MP4) */
  // the west ground floor is a deep open colonnade all along the west front (2026-09 fly-over 0062@19s), the walk from the
  // gateway's 回廊 down to the double-deck bridge: the 2F–3F carry on above it, the 1F glass wall stands 4.4 m back
  box(168, -86.4, 172.4, -59.5, 14.2, { base: 4.37, fh: 4.37, sides: { n: 'glass' }, cap: 1 });
  box(172.4, -86.4, 212, -59.5, 14.2, { fh: 4.37, sides: { n: 'glass' }, cap: 1 });        // main hall (recessed south 1F dining wall at -59.5)
  box(168, -59.5, 212, -55.4, 14.2, { base: 4.37, fh: 4.37, cap: 1, noBottom: true });     // 2F–3F overhang above shaded 1F round-column colonnade (its soffit: buildSpecials)
  box(168, -107.4, 172.4, -86.4, 9.84, { base: 4.37, fh: 4.37, roof: 'light' });
  box(172.4, -107.4, 212, -86.4, 9.84, { fh: 4.37, roof: 'light' });                       // 3F roof terrace; doors, balustrade & canopies: buildSpecials
  box(174.6, -107.4, 181.6, -101.6, 14.2, { base: 9.84, wall: 'brick', roof: 'dark', parapet: 0.6, cap: 1 }); // NW brick stairwell headhouse on the 3F terrace (2024 & 2026 aerials)
  box(212, -107.4, 219, -55.4, 14.2, { wall: 'brick', fh: 4.37, equip: 8, cap: 1 });
  box(168, -117.5, 211, -107.4, 9, { fh: 3.95, sides: { n: 'punch' }, roof: 'dark', parapet: 0.15, equip: 3 });   // north annex: punched small windows + lattice parapet (0043@28s)

  /* gymnasium halls (lean-corrected -3.2 m; 2023-12 DJI_0137/0138 & 2026-09 8K 04_gym_egate / zoom_egate_gym):
     split into iconic solid smooth cantilevered terracotta outer prows (bplain) framing the recessed central vertical-fin
     bands (gym) + inner atrium corners; beveled undersides, dark roof deck, reflecting courtyard pools, and grand steps in buildSpecials */
  box(168.4, -36.2, 180.5, 6.3, 19, { base: 7.4, wall: 'terra', roof: 'dark', parapet: 1.2, cap: 1, noBottom: true });
  box(180.5, -36.2, 206.5, 6.3, 19, { base: 7.4, vbase: 0, wall: 'gym', roof: 'dark', parapet: 1.2, cap: 1, noBottom: true });
  box(206.5, -36.2, 211.5, 6.3, 19, { base: 7.4, wall: 'terra', sides: { e: 'cw' }, roof: 'dark', parapet: 1.2, cap: 1, noBottom: true });
  box(171.2, -33.8, 211.5, 4.1, 4.6, { wall: 'glass', roof: 'none' });
  box(223.8, -36.2, 231.0, 6.3, 19, { base: 7.4, wall: 'terra', roof: 'dark', parapet: 1.2, cap: 1, noBottom: true });
  box(231.0, -36.2, 274.5, 6.3, 19, { base: 7.4, vbase: 0, wall: 'gym', roof: 'dark', parapet: 1.2, cap: 1, noBottom: true });
  box(274.5, -36.2, 286.2, 6.3, 19, { base: 7.4, wall: 'terra', roof: 'dark', parapet: 1.2, cap: 1, noBottom: true });
  // its east end cantilevers ~9 m over the top landing of the grand stair, with a recessed full-height glass storey below (0048@27–81s, MC)
  box(286.2, -36.2, 295.5, 6.3, 19, { base: 12.0, wall: 'terra', roof: 'dark', parapet: 1.2, cap: 1, noBottom: true });
  // blue glass stair tower standing between the two halls at their north end, over the 2F bridge (DJI_20261130 0045, 0047@3–5s)
  box(213.4, -35.4, 221.9, -29.8, 18.2, { base: 4.6, wall: 'cw', roof: 'dark', parapet: 0.4, noBottom: true });
  box(223.8, -33.8, 286.2, 4.1, 4.6, { wall: 'glass', roof: 'none' });

  /* 蓝青学校 next door (same brick family, lean-corrected -3.5 m / -2.8 m) */
  box(-15.5, -202.5, 72.5, -192.0, H5, { ctx: 1, cap: 1 });
  box(-15.5, -247.5, -5, -202.5, H5, { ctx: 1, cap: 1 });
  box(-5, -247.5, 72.5, -237.0, H5, { ctx: 1, cap: 1 });
  box(58, -237.0, 72.5, -202.5, H5, { ctx: 1, cap: 1 });
  box(3.5, -284.5, 92, -273.5, H5, { ctx: 1, cap: 1 });
  box(3.5, -273.5, 22, -250.5, H5, { ctx: 1, cap: 1 });
  box(50, -273.5, 64, -247.5, H5, { roof: 'dark', ctx: 1, cap: 1 });
  box(57, -299.8, 65, -284.5, H4, { roof: 'dark', ctx: 1, cap: 1 });
  box(57, -384.8, 92, -299.8, H4, { ctx: 1, cap: 1 });
}

/* things that are not plain boxes */
function buildSpecials(G, scene, dyn) {
  const brick = C(PAL.brick), stone = C(PAL.stone), conc = C(PAL.concrete), white = C([238, 238, 234]);
  /* small helpers shared by the detail blocks below */
  /* timber pergola on four brick-footed posts; the slatted roof leaves a square open in the middle (as filmed) */
  const pergola = (px0, pz0, px1, pz1) => {
    const wood = C([96, 60, 46]), zc = (pz0 + pz1) / 2, xc = (px0 + px1) / 2;
    G.misc.box(px0 - 0.6, 0, pz0 - 0.6, px1 + 0.6, 0.14, pz1 + 0.6, C([190, 186, 178]), C([200, 196, 188]), true);
    for (const x of [px0, px1 - 0.4]) for (const z of [pz0, pz1 - 0.4]) {
      G.bplain.walls(x - 0.15, z - 0.15, x + 0.55, z + 0.55, 0.14, 0.95, 4, 4); G.misc.top(x - 0.15, z - 0.15, x + 0.55, z + 0.55, 0.95, 1, 1, C(PAL.cap));
      G.misc.box(x, 0.95, z, x + 0.4, 3.3, z + 0.4, wood, wood, true);
    }
    for (const z of [pz0, pz1 - 0.4]) G.misc.box(px0 - 0.6, 3.3, z + 0.05, px1 + 0.6, 3.6, z + 0.35, wood, wood, false);
    for (let x = px0 - 0.3; x <= px1 + 0.3; x += 0.6) {
      if (Math.abs(x + 0.09 - xc) < 1.1) { G.misc.box(x, 3.6, pz0 - 0.6, x + 0.18, 3.78, zc - 1.1, wood, wood, false); G.misc.box(x, 3.6, zc + 1.1, x + 0.18, 3.78, pz1 + 0.6, wood, wood, false); }
      else G.misc.box(x, 3.6, pz0 - 0.6, x + 0.18, 3.78, pz1 + 0.6, wood, wood, false);
    }
  };
  /* white triangular steel brackets standing on a canopy band: along (ax,az)→(bx,bz), pointing out along (nx,nz) */
  const brackets = (ax, az, bx, bz, nx, nz, y, step, d, h) => {
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / step)), wh = C([238, 238, 234]), tx = (bx - ax) / L, tz = (bz - az) / L;
    for (let k = 0; k <= n; k++) {
      const x = lerp(ax, bx, k / n), z = lerp(az, bz, k / n), a = [x, y, z], b = [x, y + h, z], c = [x + nx * d, y + 0.03, z + nz * d], a2 = [x + tx * 0.34, y + 0.03, z + tz * 0.34];
      G.misc.tri(a, c, b, null, wh); G.misc.tri(a, b, c, null, wh); G.misc.tri(a, a2, c, null, wh); G.misc.tri(a, c, a2, null, wh);
    }
  };
  /* flat slab with an outline given counter-clockwise on the map (x east, z south, north up) */
  const slab = (pts, y0, y1, side, topC) => {
    let cx = 0, cz = 0; for (const q of pts) { cx += q[0] / pts.length; cz += q[1] / pts.length; }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      G.misc.tri([cx, y1, cz], [a[0], y1, a[1]], [b[0], y1, b[1]], null, topC);
      G.misc.wall(a[0], a[1], b[0], b[1], y0, y1, 0, 1, 0, 1, side);
    }
  };
  const arc = (cx, cz, r, a0, a1, n) => { const o = []; for (let k = 0; k <= n; k++) { const a = lerp(a0, a1, k / n); o.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]); } return o; };
  /* café umbrella */
  const umbrella = (x, z, r, col) => { G.misc.cyl(x, z, 0.04, 0.04, 0.2, 2.5, 5, C([70, 70, 74])); G.misc.cyl(x, z, r, 0.06, 2.3, 2.95, 8, col); };
  /* a low fence drawn as a thin two-sided band */
  const fence = (pts, y0, y1, col) => { for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; G.misc.wall(a[0], a[1], b[0], b[1], y0, y1, 0, 1, 0, 1, col); G.misc.wall(b[0], b[1], a[0], a[1], y0, y1, 0, 1, 0, 1, col); } };

  /* REAL 3D RECESSED OPEN-AIR CORRIDOR GALLERY (Teaching 1–4, 科艺楼 & 实验楼):
     axis='x': runs along X [u0..u1], recessed classroom wall at z=vIn, outer brick screen at z=vOut;
     axis='z': runs along Z [u0..u1], recessed classroom wall at x=vIn, outer brick screen at x=vOut.
     Emits real concrete floor slabs, waist-high red-brick balustrades + safety top rail, and rhythmic vertical red-brick piers with true open-air bays between them! */
  const buildOpenCorridor = (axis, u0, u1, vIn, vOut, floorYs, yTop, opts) => {
    opts = opts || {};
    const dir = vOut > vIn ? 1 : -1;
    const sMin = Math.min(vIn, vOut), sMax = Math.max(vIn, vOut);
    const bk = C(PAL.brick), cap = C(PAL.cap), deck = C([208, 206, 200]), railD = C([60, 64, 70]);
    const tSlab = 0.34, tPar = 0.36, hPar = opts.hPar || 1.02, pW = opts.pierW || 0.42, pD = opts.pierD || 0.56;
    const e0 = Math.min(vOut, vOut - dir * tPar), e1 = Math.max(vOut, vOut - dir * tPar);
    const p0 = Math.min(vOut, vOut - dir * pD), p1 = Math.max(vOut, vOut - dir * pD);
    const yBase = opts.yBase !== undefined ? opts.yBase : floorYs[0] - tSlab;
    /* Piers (and the solid end walls) stand flush with the outer face. Everything else only fills the bays between them:
       a full-length balustrade or slab edge shares the outer plane with every pier and flickers there, and shrinking the
       slab 2 cm to dodge that left it short of the end walls (a visible slot) and still fought from far away. The deck
       and soffit stay single faces over the whole run, so there are no T-junctions to sparkle along the slab. */
    const pitch = opts.pitch || 2.2, n = Math.max(2, Math.round((u1 - u0) / pitch)), posts = [];
    if (opts.endA) posts.push([u0, u0 + 0.42]);
    for (let k = opts.endA ? 1 : 0; k <= (opts.endB ? n - 1 : n); k++) { const u = lerp(u0 + pW * 0.5, u1 - pW * 0.5, k / n); posts.push([u - pW * 0.5, u + pW * 0.5]); }
    if (opts.endB) posts.push([u1 - 0.42, u1]);
    const bays = [];
    for (let i = 0; i + 1 < posts.length; i++) if (posts[i + 1][0] - posts[i][1] > 0.005) bays.push([posts[i][1], posts[i + 1][0]]);
    const XZ = (u, v) => axis === 'x' ? [u, v] : [v, u];
    const rect = (ua, va, ub, vb) => { const a = XZ(ua, Math.min(va, vb)), b = XZ(ub, Math.max(va, vb)); return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])]; };
    const faceV = (V, ua, ub, y0, y1, s, col) => {          // on the line v = V over u = ua..ub, facing +v when s > 0
      const fwd = (axis === 'x') === (s > 0), a = XZ(fwd ? ua : ub, V), b = XZ(fwd ? ub : ua, V);
      G.misc.wall(a[0], a[1], b[0], b[1], y0, y1, 0, 1, 0, 1, col);
    };
    const faceU = (U, va, vb, y0, y1, s, col) => {          // on the line u = U over v = va..vb, facing +u when s > 0
      const lo = Math.min(va, vb), hi = Math.max(va, vb), desc = (axis === 'x') === (s > 0), a = XZ(U, desc ? hi : lo), b = XZ(U, desc ? lo : hi);
      G.misc.wall(a[0], a[1], b[0], b[1], y0, y1, 0, 1, 0, 1, col);
    };
    const sa = opts.endA ? u0 + 0.42 : u0, sb = opts.endB ? u1 - 0.42 : u1, vMid = vOut - dir * pD, inner = (vMid - vIn) * dir > 0.005;
    const Rb = rect(u0, e0, u1, e1);                                                                        // the balustrade as the one full-length block it was: its brick bond
    const uEnds = axis === 'x' ? [2, 3] : [0, 1];                                                           // walls() faces across the run (a bay's ends, inside the piers)
    /* deck, soffit and back face are cut at every pier edge, at the pier line and at the balustrade's inner face, so each of
       their edges is shared whole with the fascia, pier and end faces they meet: an edge that only meets part of a longer
       one can open a hairline crack. Where a pier passes through the slab, or the balustrade stands on it, the deck (and the
       soffit inside a pier) is buried: it goes to the pushed-back layer, as its edge lies in the outer face. */
    const vPar = vOut - dir * tPar;                                                                         // the balustrade's inner face
    const us = [sa, sb]; for (const p of posts) for (const u of p) if (u > sa + 1e-6 && u < sb - 1e-6) us.push(u);
    us.sort((a, b) => a - b);
    const vs = [vIn]; if (inner) vs.push(vMid); if ((vPar - vIn) * dir > 0.005 && (vPar - vMid) * dir > 1e-4) vs.push(vPar); vs.push(vOut);
    const within = (ua, ub, list) => list.some(p => ua >= p[0] - 1e-6 && ub <= p[1] + 1e-6);
    const outside = (va, vb, vEdge) => Math.min((va - vEdge) * dir, (vb - vEdge) * dir) > -1e-6;          // the cell lies on the vOut side of vEdge
    const through = yy => yy > yBase + 1e-4 && yy < yTop - 1e-4;                                          // the piers pass through this height
    for (const y of floorYs) {
      const ys = y - tSlab;
      for (let i = 0; i + 1 < us.length; i++) {
        if (us[i + 1] - us[i] < 1e-4) continue;
        for (let j = 0; j + 1 < vs.length; j++) {
          const r = rect(us[i], vs[j], us[i + 1], vs[j + 1]);
          const inPier = within(us[i], us[i + 1], posts) && outside(vs[j], vs[j + 1], vMid), underPar = within(us[i], us[i + 1], bays) && outside(vs[j], vs[j + 1], vPar);
          ((inPier && through(y)) || underPar ? G.hid : G.misc).top(r[0], r[1], r[2], r[3], y, 1, 1, deck);  // concrete deck
          (inPier && through(ys) ? G.hid : G.misc).bottom(r[0], r[1], r[2], r[3], ys, bk);                  // shaded soffit
        }
        faceV(vIn, us[i], us[i + 1], ys, y, -dir, bk);
      }
      if (ys >= yBase - 1e-3) for (const [b0, b1] of bays) faceV(vOut, Math.max(b0, sa), Math.min(b1, sb), ys, y, dir, bk);   // brick fascia between the piers (below yBase the wall underneath is the face)
      if (inner) {                                                                                          // slab ends behind the end piers
        if (!opts.endA) faceU(sa, vIn, vMid, ys, y, -1, bk);
        if (!opts.endB) faceU(sb, vIn, vMid, ys, y, 1, bk);
      }
      for (const [b0, b1] of bays) {
        const w = rect(b0, e0, b1, e1);
        G.bplain.wallsIn(w[0], w[1], w[2], w[3], y, y + hPar, 4, 4, undefined, { R: Rb, skip: uEnds });     // waist-high outer red-brick balustrade
        G.misc.top(w[0], w[1], w[2], w[3], y + hPar, 1, 1, cap);
        const vr = vOut - dir * (tPar * 0.5), h = rect(b0, vr - 0.03, b1, vr + 0.03);
        G.misc.box(h[0], y + hPar + 0.10, h[1], h[2], y + hPar + 0.16, h[3], railD, railD, false);         // slim dark safety handrail above brick parapet
      }
    }
    /* piers and end walls cut where the slabs and balustrades meet them (their sides also at the slab's cut lines vMid and
       vPar); at balustrade height their outer face carries the balustrade's brick bond, so the brick runs on across them as
       it did when the balustrade passed in front of them */
    const cuts = [yBase, yTop];
    for (const y of floorYs) for (const c of [y - tSlab, y, y + hPar]) if (c > yBase + 1e-4 && c < yTop - 1e-4) cuts.push(c);
    cuts.sort((a, b) => a - b);
    const outer = axis === 'x' ? (dir > 0 ? 0 : 1) : (dir > 0 ? 2 : 3);                                    // walls() face in the plane v = vOut
    const sideCuts = axis === 'x' ? { cz: [vMid, vPar] } : { cx: [vMid, vPar] };
    const pier = (r, skipF) => {
      for (let k = 0; k + 1 < cuts.length; k++) {
        const ya = cuts[k], yb = cuts[k + 1];
        if (yb - ya < 1e-4) continue;
        const band = floorYs.some(y => Math.abs(ya - y) < 1e-6 && Math.abs(yb - (y + hPar)) < 1e-6);
        const o = band ? Object.assign({ R: Rb, of: [outer] }, sideCuts) : Object.assign({}, sideCuts);
        if (skipF) o.skip = skipF;
        G.bplain.wallsIn(r[0], r[1], r[2], r[3], ya, yb, 4, 4, undefined, o);
      }
    };
    const midPosts = posts.slice(opts.endA ? 1 : 0, opts.endB ? -1 : undefined);
    midPosts.forEach(([a, b], idx) => {
      const sk = [];
      if (opts.skipA && !opts.endA && idx === 0) sk.push(axis === 'x' ? 3 : 1);
      if (opts.skipB && !opts.endB && idx === midPosts.length - 1) sk.push(axis === 'x' ? 2 : 0);
      pier(rect(a, p0, b, p1), sk.length ? sk : null);
    });
    if (opts.endA) pier(rect(u0, sMin, u0 + 0.42, sMax), opts.skipA ? [axis === 'x' ? 3 : 1] : null);
    if (opts.endB) pier(rect(u1 - 0.42, sMin, u1, sMax), opts.skipB ? [axis === 'x' ? 2 : 0] : null);
  };

  /* REAL 3D PROJECTING RED-BRICK AC / UTILITY BALCONY BOXES (outer classroom walls of Teaching 1–4, 科艺楼, 实验楼 & north walls of all 9 dorms):
     hollow U-shaped red-brick balcony trays sticking out ~0.95 m from the facade with crisp white AC condenser units nestled inside (05_teach_bridges, hd_0136_labs, 01_dorms_main!) */
  const buildACBoxes = (axis, faceCoord, dir, uList, floorYs, opts) => {
    opts = opts || {};
    const w = opts.w || 2.4, d = opts.d || 0.95, h = opts.h || 1.06, t = 0.22;
    const bk = C(PAL.brick), cap = opts.paleCap ? C([212, 176, 158]) : C(PAL.cap);
    const unitW = C([234, 236, 236]), unitT = C([172, 176, 182]), dark = C([42, 44, 50]);
    const v0 = Math.min(faceCoord, faceCoord + dir * d), v1 = Math.max(faceCoord, faceCoord + dir * d);
    const vf0 = dir > 0 ? v1 - t : v0, vf1 = dir > 0 ? v1 : v0 + t;
    const acV0 = dir > 0 ? faceCoord + 0.14 : faceCoord - 0.66, acV1 = dir > 0 ? faceCoord + 0.66 : faceCoord - 0.14;
    for (const u of uList) {
      for (const y of floorYs) {
        if (opts.skip && opts.skip(u, y)) continue;
        const ua = u - w / 2, ub = u + w / 2;
        if (axis === 'x') {
          G.misc.box(ua, y - 0.24, v0, ub, y, v1, bk, cap, false);                                         // projecting bottom slab
          // the front parapet stops at the side walls (sharing their corner faces made both flicker)
          // (both keep the brick bond the full-width parapet had: Rf)
          const Rf = [ua, vf0, ub, vf1], fr = [dir > 0 ? 0 : 1];
          G.bplain.wallsIn(ua + t, vf0, ub - t, vf1, y, y + h, 4, 4, undefined, { R: Rf, skip: [2, 3] }); G.misc.top(ua + t, vf0, ub - t, vf1, y + h, 1, 1, cap);// front brick parapet
          G.bplain.wallsIn(ua, v0, ua + t, v1, y, y + h, 4, 4, undefined, { R: Rf, of: fr }); G.misc.top(ua, v0, ua + t, v1, y + h, 1, 1, cap);
          G.bplain.wallsIn(ub - t, v0, ub, v1, y, y + h, 4, 4, undefined, { R: Rf, of: fr }); G.misc.top(ub - t, v0, ub, v1, y + h, 1, 1, cap);
          if (opts.ac !== false) {
            const ax0 = ua + 0.36, ax1 = ax0 + 1.12;
            G.misc.box(ax0, y + 0.36, acV0, ax1, y + h + 0.32, acV1, unitW, unitT, true);                  // white AC outdoor condenser peeking crisply above the brick tray (hd_0136_labs!)
            G.decal.box(ax0 + 0.18, y + 0.56, dir > 0 ? acV1 : acV0 - 0.03, ax0 + 0.78, y + h + 0.18, dir > 0 ? acV1 + 0.03 : acV0, dark, dark, false);
          }
        } else {
          G.misc.box(v0, y - 0.24, ua, v1, y, ub, bk, cap, false);
          const Rf = [vf0, ua, vf1, ub], fr = [dir > 0 ? 2 : 3];
          G.bplain.wallsIn(vf0, ua + t, vf1, ub - t, y, y + h, 4, 4, undefined, { R: Rf, skip: [0, 1] }); G.misc.top(vf0, ua + t, vf1, ub - t, y + h, 1, 1, cap);
          G.bplain.wallsIn(v0, ua, v1, ua + t, y, y + h, 4, 4, undefined, { R: Rf, of: fr }); G.misc.top(v0, ua, v1, ua + t, y + h, 1, 1, cap);
          G.bplain.wallsIn(v0, ub - t, v1, ub, y, y + h, 4, 4, undefined, { R: Rf, of: fr }); G.misc.top(v0, ub - t, v1, ub, y + h, 1, 1, cap);
          if (opts.ac !== false) {
            const az0 = ua + 0.36, az1 = az0 + 1.12;
            G.misc.box(acV0, y + 0.36, az0, acV1, y + h + 0.32, az1, unitW, unitT, true);
          }
        }
      }
    }
  };

  /* REAL 3D RECESSED DORMITORY BALCONIES (south faces of 公寓楼 1–6 & northern 6F dorms; zoom_dorm_south_balc & MC DORMS N-S section):
     deep 1.65 m balconies with full-height vertical brick party walls per room bay, horizontal floor slabs, brick waist parapets + open metal top rails,
     white AC outdoor units and subtle hanging campus laundry inside every alcove — zero flat painted coffin boxes! */
  const buildDormBalconies = (x0, x1, zIn, zOut, nFloors, yTop, seed) => {
    const bk = C(PAL.brick), cap = C([212, 176, 158]), deck = C([204, 200, 194]), railD = C([62, 66, 72]);
    const unitW = C([228, 230, 228]), unitT = C([164, 168, 174]), poleC = C([192, 196, 200]);
    const clothCols = [[236, 236, 232], [68, 102, 168], [206, 86, 78], [224, 188, 92], [116, 162, 132], [198, 200, 204], [64, 68, 78]];
    const nBays = Math.max(2, Math.round((x1 - x0) / 3.6)), bw = (x1 - x0) / nBays, pw = 0.36;
    const s = Math.sign(zOut - zIn), zA = Math.min(zIn, zOut), zB = Math.max(zIn, zOut), zP = zOut - 0.24 * s;
    const Rp = [x0, Math.min(zP, zOut), x1, Math.max(zP, zOut)], outerP = [s > 0 ? 0 : 1];                // the parapet as the one full-length block it was
    // 1) Vertical red-brick party walls dividing every room balcony (aligned 1:1 with texDorm bays); every other one carries on down
    //    to the ground as a column of the open ground floor (DJI_20261130 0041)
    const party = [];
    for (let i = 0; i <= nBays; i++) {
      const xc = x0 + i * bw, xa = Math.max(x0, xc - pw * 0.5), xb = Math.min(x1, xc + pw * 0.5);
      const toGround = i === 0 || i === nBays || i % 2 === 0;
      const y0 = toGround ? 0 : 3.04, cuts = [y0, yTop];
      party.push([Math.max(x0, toGround ? xa - 0.12 : xa), Math.min(x1, toGround ? xb + 0.12 : xb), y0]);
      // cut where slabs and parapets meet it (its sides also at the parapet's inner face, where the deck is cut); at parapet
      // height its outer face carries the parapet's brick bond (as when the parapet ran on in front of it)
      for (let f = 1; f < nFloors; f++) for (const c of [f * 3.3 - 0.26, f * 3.3, f * 3.3 + 0.8]) if (c > y0 + 1e-4 && c < yTop - 1e-4) cuts.push(c);
      cuts.sort((a, b) => a - b);
      for (let k = 0; k + 1 < cuts.length; k++) {
        const ya = cuts[k], yb = cuts[k + 1];
        if (yb - ya < 1e-4) continue;
        let par = false; for (let f = 1; f < nFloors; f++) if (Math.abs(ya - f * 3.3) < 1e-6 && Math.abs(yb - (f * 3.3 + 0.8)) < 1e-6) par = true;
        G.bplain.wallsIn(party[i][0], zA, party[i][1], zB, ya, yb, 4, 4, undefined, par ? { R: Rp, of: outerP, cz: [zP] } : { cz: [zP] });
      }
    }
    // 2) Balcony floor slabs (2F upwards: the ground floor is the open undercroft), flush with the party walls. Deck and soffit run the
    //    whole length; the slab edge, brick waist parapet and metal rails only fill each alcove, so none of them shares the outer
    //    plane with a party wall (full-length ones flickered there, and a slab pulled 2 cm back still fought from a distance)
    for (let f = 1; f < nFloors; f++) {
      const y = f * 3.3, yFl = y;
      /* deck and soffit cut at every party wall edge and at the parapet's inner face (crack-free joints); under a party wall
         that passes through the slab, and under the parapet, the deck is buried and goes to the pushed-back layer (its edge
         lies in the outer face) — as does the soffit inside a party wall that carries on below it */
      for (let i = 0; i <= nBays; i++) {
        const xs = [i === 0 ? x0 : party[i][0], party[i][1]].concat(i < nBays ? [party[i + 1][0]] : []).map(v => clamp(v, x0, x1));
        for (let k = 0; k + 1 < xs.length; k++) if (xs[k + 1] - xs[k] > 1e-4) {
          for (const [za, zb] of [[zA, zP], [zP, zB]]) {                                                    // zA < zP < zB
            const buried = k === 0 ? y > party[i][2] + 1e-4 : ((za + zb) / 2 - zP) * s > 0;                // in the party wall / under the parapet
            (buried ? G.hid : G.misc).top(xs[k], za, xs[k + 1], zb, y, 1, 1, deck);
            (k === 0 && y - 0.26 > party[i][2] + 1e-4 ? G.hid : G.misc).bottom(xs[k], za, xs[k + 1], zb, y - 0.26, bk);
          }
          // inner edge: only in the open alcove between party walls (k > 0); inside a party wall (k === 0) the pier's own north face already covers zIn
          if (k > 0) {
            if (s > 0) G.misc.wall(xs[k + 1], zIn, xs[k], zIn, y - 0.26, y, 0, 1, 0, 1, bk); else G.misc.wall(xs[k], zIn, xs[k + 1], zIn, y - 0.26, y, 0, 1, 0, 1, bk);
          }
        }
      }
      for (let i = 0; i < nBays; i++) {
        const a = party[i][1], b = party[i + 1][0];
        if (s > 0) G.misc.wall(a, zOut, b, zOut, y - 0.26, y, 0, 1, 0, 1, bk); else G.misc.wall(b, zOut, a, zOut, y - 0.26, y, 0, 1, 0, 1, bk);
        G.bplain.wallsIn(a, Math.min(zP, zOut), b, Math.max(zP, zOut), yFl, yFl + 0.80, 4, 4, undefined, { R: Rp, skip: [2, 3] }); // red-brick balcony parapet (ends: party walls)
        G.misc.top(a, Math.min(zP, zOut), b, Math.max(zP, zOut), yFl + 0.80, 1, 1, cap);                  // pale precast coping lip
        const r0 = zOut - 0.14 * s, r1 = zOut - 0.08 * s, m1 = zOut - 0.09 * s;
        G.misc.box(a, yFl + 1.06, Math.min(r0, r1), b, yFl + 1.12, Math.max(r0, r1), railD, railD, false); // top open metal rail bar
        G.misc.box(a, yFl + 0.92, Math.min(r0, m1), b, yFl + 0.96, Math.max(r0, m1), railD, railD, false); // mid metal rail bar
      }
    }
    // 3) Seeded AC units & drying laundry tucked inside recessed alcoves
    const r = mulberry32(seed);
    for (let i = 0; i < nBays; i++) {
      const bx0 = x0 + i * bw + pw * 0.55, bx1 = x0 + (i + 1) * bw - pw * 0.55;
      for (let f = 1; f < nFloors; f++) {
        const yFl = f * 3.3;
        if (r() < 0.84) {
          G.misc.box(bx1 - 0.78, yFl + 0.04, zIn + 0.16, bx1 - 0.08, yFl + 0.62, zIn + 0.52, unitW, unitT, true); // AC unit inside balcony
        }
        if (r() < 0.64) {
          const yRod = yFl + 2.28, zRod = zIn + 0.96;
          G.misc.box(bx0 + 0.15, yRod, zRod - 0.02, bx1 - 0.15, yRod + 0.03, zRod + 0.02, poleC, poleC, false);
          const nc = 2 + (r() * 3 | 0);
          for (let k = 0; k < nc; k++) {
            const cx = lerp(bx0 + 0.35, bx1 - 0.65, (k + 0.25 + r() * 0.45) / nc), cw = 0.26 + r() * 0.16, ch = 0.56 + r() * 0.34;
            const cc = C(clothCols[r() * clothCols.length | 0]);
            G.misc.wall(cx, zRod, cx + cw, zRod, yRod - ch, yRod, 0, 1, 0, 1, cc);
            G.misc.wall(cx + cw, zRod, cx, zRod, yRod - ch, yRod, 0, 1, 0, 1, cc);
          }
        }
      }
    }
  };

  /* --- clock tower (-8.0 m, DJI_0140_03/05): sleek brick crown parapet with 4 narrow vertical center slits,
         recessed metal safety railing cage and horn speakers on roof deck, arched glazed door facing the lawn --- */
  (function () {
    const X0 = -37.5, X1 = -29.5, Z0 = -12, Z1 = -4, XC = (X0 + X1) / 2, ZC = -8, top = 47.4, deck = 46.1, ph = 0.85, sl = 0.28, tW = 0.42;
    const capC = C([222, 190, 176]), rail = C([150, 156, 160]), black = C([30, 30, 32]);
    // 4-sided crown parapet split by one narrow centered vertical slit on each face (DJI_0140_03/05)
    for (const [xa, za, xb, zb] of [
      [X0, Z0, XC - sl, Z0 + tW], [XC + sl, Z0, X1, Z0 + tW],
      [X0, Z1 - tW, XC - sl, Z1], [XC + sl, Z1 - tW, X1, Z1],
      [X0, Z0 + tW, X0 + tW, ZC - sl], [X0, ZC + sl, X0 + tW, Z1 - tW],
      [X1 - tW, Z0 + tW, X1, ZC - sl], [X1 - tW, ZC + sl, X1, Z1 - tW]
    ]) {
      G.bplain.walls(xa, za, xb, zb, top, top + ph, 4, 4);
      G.misc.top(xa, za, xb, zb, top + ph, 1, 1, capC);
    }
    const r0x = X0 + 1.4, r1x = X1 - 1.4, r0z = Z0 + 1.4, r1z = Z1 - 1.4, ry = deck + 1.15;
    G.misc.box(r0x, ry, r0z, r1x, ry + 0.06, r0z + 0.06, rail, null, true); G.misc.box(r0x, ry, r1z - 0.06, r1x, ry + 0.06, r1z, rail, null, true);
    G.misc.box(r0x, ry, r0z, r0x + 0.06, ry + 0.06, r1z, rail, null, true); G.misc.box(r1x - 0.06, ry, r0z, r1x, ry + 0.06, r1z, rail, null, true);
    for (const [x, z] of [[r0x, r0z], [r1x - 0.06, r0z], [r0x, r1z - 0.06], [r1x - 0.06, r1z - 0.06]]) G.misc.box(x, deck, z, x + 0.06, ry, z + 0.06, rail, null, true);
    G.misc.tube([X0 + 1.1, top + 0.35, Z0 + 0.6], [X0 + 1.6, top + 0.35, Z0 + 1.0], 0.24, 8, black, true);
    G.misc.tube([X1 - 1.1, top + 0.35, Z0 + 0.6], [X1 - 1.6, top + 0.35, Z0 + 1.0], 0.24, 8, black, true);
    // arched glazed door with a pale frame and steps, on the east face
    const fx = X1, frame = C([150, 160, 166]), glassC = C([46, 58, 66]), stoneC = C([188, 184, 176]);
    const door = (x, w, y0, yc, col) => {
      G.decal.quad([x, y0, ZC + w], [x, y0, ZC - w], [x, yc, ZC - w], [x, yc, ZC + w], null, col);
      for (let k = 0; k < 10; k++) {
        const a0 = Math.PI * k / 10, a1 = Math.PI * (k + 1) / 10;
        G.decal.tri([x, yc, ZC], [x, yc + w * Math.sin(a1), ZC + w * Math.cos(a1)], [x, yc + w * Math.sin(a0), ZC + w * Math.cos(a0)], null, col);
      }
    };
    door(fx + 0.03, 1.45, 0.35, 3.3, frame); door(fx + 0.06, 1.2, 0.35, 3.3, glassC);
    G.misc.box(fx, 0, ZC - 1.9, fx + 1.5, 0.35, ZC + 1.9, stoneC, stoneC, true);
  })();
  const clockC = makeCanvas(512, 512), emblemC = makeCanvas(256, 256);
  drawClockDial(clockC); drawEmblem(emblemC);
  const clockT = toTex(clockC, { repeat: false }), emblemT = toTex(emblemC, { repeat: false });
  dyn.clock = { canvas: clockC, tex: clockT }; dyn.emblem = { canvas: emblemC, tex: emblemT };
  const yc0 = 38.6, yc1 = 44.6, e = 0.08, YC = (yc0 + yc1) / 2, ZC = -8, dialR = (yc1 - yc0) * 0.44;
  const glowC = makeCanvas(512, 512); drawClockGlow(glowC);
  dyn.clockMat = new THREE.MeshStandardMaterial({ map: clockT, roughness: 0.6, emissive: 0xffffff, emissiveMap: toTex(glowC, { repeat: false }), emissiveIntensity: 0 });   // at night only the hour bars glow
  const embMat = new THREE.MeshStandardMaterial({ map: emblemT, roughness: 0.85 });
  const dq = (mat, ax, az, bx, bz) => {
    const g = new Geo(); g.wall(ax, az, bx, bz, yc0, yc1, 0, 1, 0, 1); const m = g.mesh(mat, { cast: false }); scene.add(m); return m;
  };
  dq(dyn.clockMat, -29.5 + e, -5, -29.5 + e, -11); dq(dyn.clockMat, -37.5 - e, -11, -37.5 - e, -5);
  dq(embMat, -36.5, -4 + e, -30.5, -4 + e); dq(embMat, -30.5, -12 - e, -36.5, -12 - e);
  /* 3D draggable clock hands modelled after the real clock tower (DJI_0373):
     tapered beveled white metallic frames with luminous cream-sage glass inlays and solid white rectangular counterweight hubs */
  const hourMat = new THREE.MeshStandardMaterial({ color: C([222, 228, 206]), roughness: 0.34, metalness: 0.05, emissive: C([246, 240, 210]), emissiveIntensity: 0.16 });
  const minMat = new THREE.MeshStandardMaterial({ color: C([222, 228, 206]), roughness: 0.34, metalness: 0.05, emissive: C([246, 240, 210]), emissiveIntensity: 0.16 });
  const hourFrameMat = new THREE.MeshStandardMaterial({ color: C([244, 244, 240]), roughness: 0.38, metalness: 0.18, emissive: C([248, 242, 228]), emissiveIntensity: 0.08 });
  const minFrameMat = new THREE.MeshStandardMaterial({ color: C([244, 244, 240]), roughness: 0.38, metalness: 0.18, emissive: C([248, 242, 228]), emissiveIntensity: 0.08 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: C([44, 40, 38]), roughness: 0.72 });
  const capMat = new THREE.MeshStandardMaterial({ color: C([232, 234, 230]), roughness: 0.32, metalness: 0.3, emissive: C([248, 242, 228]), emissiveIntensity: 0.1 });
  const lenH = 1.62, lenM = 2.26;
  const taperedShape = (y0, y1, w0, w1, rTip) => {
    const sh = new THREE.Shape(), a = w0 / 2, b = w1 / 2, rt = Math.min(rTip || 0.04, b * 0.8);
    sh.moveTo(-a, y0); sh.lineTo(a, y0);
    sh.lineTo(b, y1 - rt); sh.quadraticCurveTo(b, y1, b - rt, y1);
    sh.lineTo(-b + rt, y1); sh.quadraticCurveTo(-b, y1, -b, y1 - rt);
    sh.closePath();
    return sh;
  };
  const rectShape = (y0, y1, w, r) => {
    const sh = new THREE.Shape(), hw = w / 2, cr = Math.min(r || 0.03, hw * 0.6);
    sh.moveTo(-hw + cr, y0); sh.lineTo(hw - cr, y0); sh.quadraticCurveTo(hw, y0, hw, y0 + cr);
    sh.lineTo(hw, y1 - cr); sh.quadraticCurveTo(hw, y1, hw - cr, y1);
    sh.lineTo(-hw + cr, y1); sh.quadraticCurveTo(-hw, y1, -hw, y1 - cr);
    sh.lineTo(-hw, y0 + cr); sh.quadraticCurveTo(-hw, y0, -hw + cr, y0);
    return sh;
  };
  const extrudeOut = (shape, depth, bevel, side) => {
    const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: Boolean(bevel), bevelThickness: bevel || 0, bevelSize: bevel ? bevel * 0.85 : 0, bevelSegments: 2, curveSegments: 6 });
    geo.rotateY(side > 0 ? Math.PI / 2 : -Math.PI / 2);
    return geo;
  };
  const makeHand = (len, tail, wBase, wTip, wTail, frameMat, inlayMat, side) => {
    const grp = new THREE.Group();
    // crisp dark backing rim so hands read sharply against the bright ivory-stone dial
    const back = new THREE.Mesh(extrudeOut(taperedShape(-tail - 0.03, len + 0.03, wBase + 0.11, wTip + 0.09, 0.05), 0.026, 0, side), edgeMat);
    back.position.x = side * 0.002;
    // tapered white metal outer body + solid white rectangular counterweight hub block
    const body = new THREE.Mesh(extrudeOut(taperedShape(-0.04, len, wBase, wTip, 0.045), 0.052, 0.012, side), frameMat);
    body.position.x = side * 0.018;
    const hub = new THREE.Mesh(extrudeOut(rectShape(-tail, 0.22, wTail, 0.04), 0.064, 0.014, side), frameMat);
    hub.position.x = side * 0.018;
    // luminous cream-sage tapered glass inlay inside the blade
    const inlay = new THREE.Mesh(extrudeOut(taperedShape(0.24, len - 0.065, wBase * 0.64, wTip * 0.56, 0.025), 0.024, 0.005, side), inlayMat);
    inlay.position.x = side * 0.054;
    grp.add(back, body, hub, inlay);
    return grp;
  };
  const capGeo = new THREE.CylinderGeometry(0.085, 0.10, 0.06, 16); capGeo.rotateZ(Math.PI / 2);
  const clockFaces = [
    { id: 'e', x: -29.5 + e, side: 1 },
    { id: 'w', x: -37.5 - e, side: -1 }
  ].map(f => {
    const hour = makeHand(lenH, 0.48, 0.35, 0.22, 0.37, hourFrameMat, hourMat, f.side);
    hour.position.set(f.x + f.side * 0.01, YC, ZC); scene.add(hour);
    const min = makeHand(lenM, 0.54, 0.31, 0.18, 0.35, minFrameMat, minMat, f.side);
    min.position.set(f.x + f.side * 0.105, YC, ZC); scene.add(min);
    const cap = new THREE.Mesh(capGeo, capMat);
    cap.position.set(f.x + f.side * 0.185, YC, ZC); scene.add(cap);
    return { id: f.id, x: f.x, yc: YC, zc: ZC, side: f.side, r: dialR, hour, min };
  });
  dyn.clockHands = { faces: clockFaces, hourMat, minMat, hourFrameMat, minFrameMat, edgeMat, capMat, lenH, lenM };

  /* --- library (-3.5 m): reading hall wedge; BOTH south (front) and north (back) recessed colonnades with tall brick piers,
         glazed curtain walls, framed double glass entrance doors, dark granite mats and wide granite steps (2023-12 & 2024-09 footage) --- */
  (function () {
    const x0 = -22, x1 = 21, xW = -27.8, z0 = -88.5, z1 = -63.5, yb = 19.7, yBaseW = 12.8, yw = 30.6, ye = 22.4;
    const ys = x => yw + (ye - yw) * (x - x0) / (x1 - x0);
    G.bplain.quad([x0, yb, z1], [x1, yb, z1], [x1, ye, z1], [x0, yw, z1], [x0 / 4, yb / 4, x1 / 4, yb / 4, x1 / 4, ye / 4, x0 / 4, yw / 4]);
    G.bplain.quad([x1, yb, z0], [x0, yb, z0], [x0, yw, z0], [x1, ye, z0], [x1 / 4, yb / 4, x0 / 4, yb / 4, x0 / 4, yw / 4, x1 / 4, ye / 4]);
    // Sloped triangular south & north brick cheeks closing the outward-leaning glass reading hall (DJI_0140_03)
    G.bplain.tri([xW, yBaseW, z1], [x0, yBaseW, z1], [x0, yw, z1], [xW / 4, yBaseW / 4, x0 / 4, yBaseW / 4, x0 / 4, yw / 4]);
    G.bplain.tri([x0, yBaseW, z0], [xW, yBaseW, z0], [x0, yw, z0], [x0 / 4, yBaseW / 4, xW / 4, yBaseW / 4, x0 / 4, yw / 4]);
    G.bplain.wall(x1, z1, x1, z0, yb, ye, 0, (z1 - z0) / 4, yb / 4, ye / 4);
    // Iconic outward-sloping blue-green glass curtain wall on the reading hall west face (DJI_0140_03.jpg!)
    G.cw.quad([xW, yBaseW, z0], [xW, yBaseW, z1], [x0, yw, z1], [x0, yw, z0], [0, 0, (z1 - z0) / 5.5, 0, (z1 - z0) / 5.5, 19.4 / 5.5, 0, 19.4 / 5.5]);
    const slMull = C([78, 92, 98]);
    for (let k = 0; k <= 10; k++) {
      const z = lerp(z0, z1, k / 10);
      G.misc.tube([xW - 0.04, yBaseW, z], [x0 - 0.04, yw, z], 0.075, 4, slMull, false);
    }
    for (let k = 1; k <= 6; k++) {
      const t = k / 7, x = lerp(xW, x0, t) - 0.04, y = lerp(yBaseW, yw, t);
      G.misc.tube([x, y, z0], [x, y, z1], 0.06, 4, slMull, false);
    }
    const roofW = C([238, 238, 234]), seam = C([172, 174, 172]), rim = C([206, 206, 202]), glassD = C([66, 78, 88]);
    // 5 stepped 3D white clerestory sawtooth bays stepping down west -> east (06_lib_pond_clock & v24_46@18s)
    const nb = 5, bw = (x1 - x0) / nb, clH = 0.72;
    for (let k = 0; k < nb; k++) {
      const xa = x0 + k * bw, xb = xa + bw, xm = xb - 0.55;
      const ya = ys(xa) + clH, ym = ys(xm) + clH, yb = ys(xb);
      // stepped white roof bay deck + overhanging north/south cornices
      G.misc.quad([xa, ya, z1], [xm, ym, z1], [xm, ym, z0], [xa, ya, z0], null, roofW);
      G.misc.quad([xa, ya, z1 + 0.36], [xm, ym, z1 + 0.36], [xm, ym, z1], [xa, ya, z1], null, rim);
      G.misc.quad([xa, ya, z0], [xm, ym, z0], [xm, ym, z0 - 0.36], [xa, ya, z0 - 0.36], null, rim);
      // south & north cheek triangles closing the raised clerestory monitor cleanly into the brick wedge
      G.misc.quad([xa, ys(xa), z1], [xm, ys(xm), z1], [xm, ym, z1], [xa, ya, z1], null, rim);
      G.misc.quad([xm, ys(xm), z0], [xa, ys(xa), z0], [xa, ya, z0], [xm, ym, z0], null, rim);
      // recessed dark clerestory glazing step facing east + pale mullions
      G.misc.quad([xm, ys(xm), z1], [xm, ys(xm), z0], [xm, ym, z0], [xm, ym, z1], null, glassD);
      G.misc.quad([xm, ys(xm), z1], [xb, yb, z1], [xb, yb, z0], [xm, ys(xm), z0], null, seam);
      for (let j = 1; j < 10; j++) {
        const zm = lerp(z0 + 0.5, z1 - 0.5, j / 10);
        G.misc.box(xm, ys(xm), zm - 0.06, xm + 0.08, ym, zm + 0.06, rim, rim, false);
      }
    }
    // west top fascia lip closing bay 0
    G.misc.quad([x0, yw, z0], [x0, yw, z1], [x0, yw + clH, z1], [x0, yw + clH, z0], null, rim);
    // Low grey-blue standing-seam mechanical shed & small green/yellow terrace court in front of sloped glass wall (DJI_0140_03 & DJI_0132_02)
    const slate = C([92, 110, 136]), slateD = C([72, 86, 106]);
    G.misc.box(-37.8, 11.8, -84.8, -30.2, 15.6, -74.2, slateD, slate, true);
    G.misc.gridBlock([-37.2, -34.2, -28.2, -28.0], [-73.8, -66.8, -63.0], 11.8, 11.92, C([184, 182, 176]), (i, j) => i === 1 && j === 1 ? C([218, 186, 56]) : C([72, 166, 98]));

    /* front (south) and back (north) recessed colonnades, glass double doors and grand granite steps */
    const yP = 1.05, granS = C([184, 182, 176]), granT = C([216, 214, 208]), matC = C([54, 56, 62]);
    const glDark = C([34, 46, 56]), mull = C([62, 66, 72]), frameL = C([188, 194, 198]), handle = C([228, 232, 234]), lob = C([24, 22, 24]);
    const piers = [-19.8, -8.6, 2.6, 13.8];
    const colonnade = (zFace, zGlass, out, zLand, zStepEnd, xW, xS) => {
      const zMin = Math.min(zGlass, zLand), zMax = Math.max(zGlass, zLand), xa = xW === undefined ? -31 : xW, xs = xS === undefined ? xa : xS, nS = out > 0 ? 7 : 8;
      // raised granite portico deck with flush dark charcoal entrance apron in the central bay (DJI_0133.MP4@5s, photos/pond.jpg)
      const m0 = Math.min(zGlass, zFace + out * 0.4), m1 = Math.max(zGlass, zFace + out * 0.4);
      const zs = [zMin, m0, m1, zMax].sort((a, b) => a - b).filter((v, i, a) => i === 0 || v - a[i - 1] > 1e-4);
      G.misc.gridBlock([-31, -8.1, 2.1, 25], zs, 0, yP, granS, (i, j) => (i === 1 && zs[j] >= m0 - 1e-4 && zs[j + 1] <= m1 + 1e-4) ? matC : granT);
      if (xa < -31) G.misc.box(xa, 0, Math.min(zFace, zLand), -31, yP, Math.max(zFace, zLand), granS, granT, true);   // carried on west in front of the solid wall
      for (let k = 0; k < nS; k++) {
        const za = lerp(zLand, zStepEnd, k / nS), zb = lerp(zLand, zStepEnd, (k + 1) / nS), y = lerp(yP, 0, (k + 1) / nS);
        G.misc.box(xs, 0, Math.min(za, zb), 25, Math.max(0.08, y), Math.max(za, zb), granS, granT, true);
      }
      if (xs > xa) G.misc.box(xa, 0, Math.min(zLand, zStepEnd), xs - 0.02, yP, Math.max(zLand, zStepEnd), granS, granT, true);   // landing beside the stair tower
      // 4 freestanding brick piers along the outer line (5 wide bays) + planters at their feet
      for (const px of piers) {
        const zA = out > 0 ? zFace - 1.15 : zFace, zB = out > 0 ? zFace : zFace + 1.15;
        G.bplain.walls(px - 0.52, zA, px + 0.52, zB, yP, 8.0, 4, 4);
        G.misc.cyl(px, zFace + out * 0.45, 0.42, 0.34, yP, yP + 0.55, 8, C([138, 108, 86]), C([62, 104, 54]));
        G.misc.cyl(px, zFace + out * 0.45, 0.65, 0.22, yP + 0.55, yP + 1.45, 7, C([72, 122, 58]), C([72, 122, 58]));
      }
      // recessed two-storey dark glass curtain wall with steel mullions (all proud on the outer side of zg — zero backing conflict)
      const zg = zGlass + out * 0.06;
      if (out > 0) G.decal.wall(-31, zg, 25, zg, yP, 8.0, 0, 1, 0, 1, glDark);
      else G.decal.wall(25, zg, -31, zg, yP, 8.0, 0, 1, 0, 1, glDark);
      const mzA = Math.min(zg + out * 0.005, zg + out * 0.085), mzB = Math.max(zg + out * 0.005, zg + out * 0.085);
      const tzA = Math.min(zg + out * 0.005, zg + out * 0.06), tzB = Math.max(zg + out * 0.005, zg + out * 0.06);
      for (let x = -31; x <= 25.01; x += 2.24) G.misc.box(x - 0.04, yP, mzA, x + 0.04, 8.0, mzB, mull, mull, true);
      for (const ym of [yP + 2.65, yP + 4.85, 7.85]) G.misc.box(-31, ym - 0.05, tzA, 25, ym + 0.05, tzB, mull, mull, false);
      // framed glass double entrance doors: 3 pairs in the central bay + side doors in the outer bays
      const dblDoor = (xa, xb, openPair) => {
        const xm = (xa + xb) / 2, yd = yP + 2.55, zd = zg + out * 0.10;
        if (out > 0) G.decal2.wall(xa, zd, xb, zd, yP, yd, 0, 1, 0, 1, openPair ? lob : C([26, 36, 46]));
        else G.decal2.wall(xb, zd, xa, zd, yP, yd, 0, 1, 0, 1, openPair ? lob : C([26, 36, 46]));
        const dzA = Math.min(zd + out * 0.005, zd + out * 0.085), dzB = Math.max(zd + out * 0.005, zd + out * 0.085);
        const dlA = Math.min(zd + out * 0.005, zd + out * 0.06), dlB = Math.max(zd + out * 0.005, zd + out * 0.06);
        for (const x of [xa, xm, xb]) G.misc.box(x - 0.05, yP, dzA, x + 0.05, yd, dzB, frameL, frameL, true);
        G.misc.box(xa - 0.05, yd - 0.06, dlA, xb + 0.05, yd + 0.06, dlB, frameL, frameL, false);
        if (!openPair) {
          for (const [bx0, bx1] of [[xa + 0.06, xm - 0.06], [xm + 0.06, xb - 0.06]]) G.misc.box(bx0, yP + 1.12, dlA, bx1, yP + 1.24, dlB, C([184, 186, 178]), null, false);
          const hzA = Math.min(zd + out * 0.05, zd + out * 0.11), hzB = Math.max(zd + out * 0.05, zd + out * 0.11);
          for (const dx of [-0.14, 0.14]) G.misc.box(xm + dx - 0.025, yP + 0.9, hzA, xm + dx + 0.025, yP + 1.55, hzB, handle, handle, true);
        } else {
          // doors swung outward slightly (as in DJI_0133.MP4@5s)
          for (const [hx, sg] of [[xa, 1], [xb, -1]]) {
            const p0 = [hx, yP, zd], p1 = [hx + sg * 0.25, yP, zd + out * 0.95];
            G.misc.wall(p0[0], p0[2], p1[0], p1[2], yP, yd, 0, 1, 0, 1, frameL);
            G.misc.wall(p1[0], p1[2], p0[0], p0[2], yP, yd, 0, 1, 0, 1, frameL);
          }
        }
      };
      dblDoor(-6.8, -4.2, false); dblDoor(-4.0, -1.4, false); dblDoor(-1.2, 1.4, true);                 // main triple double-doors in the central bay
      dblDoor(-27.2, -24.6, false); dblDoor(17.8, 20.4, false);                                        // secondary doors in east & west bays
    };
    colonnade(-51.5, -55.3, 1, -47.6, -44.8);                                                          // front (south) entrance facing central lawn
    // back (north) entrance facing the pond: per the MC save the terrace runs the whole north front, from the NW stair tower's neck
    // to the north-east corner, kept narrow (about 2 m beyond the facade) with one long flight of steps all along its outer edge
    colonnade(-97.5, -93.8, -1, -99.7, -102.5, -38.3, -37.1);
    // Solid windowless brick panel behind south 5F 「图书馆」 lettering (DJI_0374 & DJI_0133@18s — crisp day & night!)
    G.bplainD.walls(1.4, -51.52, 10.6, -51.45, 17.45, 20.65, 4, 4);
    // South-west solid red-brick facade: 3×4 neat small square punched holes + accessible white-railed stone ramp & side steps (hd_0012_libt4.jpg left!)
    const holeC = C([36, 32, 30]), rampRail = C([218, 222, 224]), tealG = C([56, 168, 186]);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      const xh = -36.8 + c * 2.1, yh = 1.65 + r * 1.45;
      G.decal.wall(xh, -51.45, xh + 0.62, -51.45, yh, yh + 0.56, 0, 1, 0, 1, holeC);
    }
    for (let k = 0; k < 8; k++) {
      const xa = lerp(-37.4, -31.0, k / 8), xb = lerp(-37.4, -31.0, (k + 1) / 8), y = lerp(0.08, yP, (k + 1) / 8);
      G.misc.box(xa, 0, -51.4, xb, y, -49.2, granS, granT, true);
    }
    G.misc.tube([-37.4, 1.0, -49.26], [-31.0, yP + 0.92, -49.26], 0.04, 5, rampRail, false);
    for (let k = 0; k <= 4; k++) {
      const rx = lerp(-37.4, -31.0, k / 4), ry = lerp(0.1, yP, k / 4);
      G.misc.cyl(rx, -49.26, 0.03, 0.03, ry, ry + 0.92, 5, rampRail, rampRail);
    }
    for (let k = 0; k < 5; k++) {
      const za = lerp(-49.2, -46.8, k / 5), zb = lerp(-49.2, -46.8, (k + 1) / 5), y = lerp(0.72, 0.08, (k + 1) / 5);
      G.misc.box(-37.2, 0, za, -33.2, y, zb, granS, granT, true);                                       // narrow SW side stairs down to plaza
    }
    // Helper: framed recessed side double-door facing west (-1), east (+1), or north (-2) — placed cleanly proud of the backing wall (no z-fighting)
    const sideDoor = (x0, z0, x1, z1, y0, y1, dir) => {
      if (dir === -1) {
        const xm = x1 - 0.08, zm = (z0 + z1) / 2;
        G.misc.wall(xm, z0, xm, z1, y0, y1, 0, 1, 0, 1, glDark);
        for (const z of [z0, zm, z1]) G.misc.box(xm - 0.06, y0, z - 0.045, xm, y1, z + 0.045, frameL, frameL, true);
        for (const y of [y0 + 2.45, y1 - 0.05]) G.misc.box(xm - 0.045, y - 0.045, z0, xm, y + 0.045, z1, frameL, frameL, false);
      } else if (dir === 1) {
        const xm = x0 + 0.09, zm = (z0 + z1) / 2;
        G.decal2.wall(xm, z1, xm, z0, y0, y1, 0, 1, 0, 1, glDark);
        for (const z of [z0, zm, z1]) G.misc.box(xm, y0, z - 0.045, xm + 0.06, y1, z + 0.045, frameL, frameL, true);
        for (const y of [y0 + 2.45, y1 - 0.05]) G.misc.box(xm, y - 0.045, z0, xm + 0.045, y + 0.045, z1, frameL, frameL, false);
      } else if (dir === -2) {
        const zm = z1 - 0.08, xm = (x0 + x1) / 2;
        G.misc.wall(x1, zm, x0, zm, y0, y1, 0, 1, 0, 1, glDark);
        for (const x of [x0, xm, x1]) G.misc.box(x - 0.045, y0, zm - 0.06, x + 0.045, y1, zm, frameL, frameL, true);
        for (const y of [y0 + 2.45, y1 - 0.05]) G.misc.box(x0, y - 0.045, zm - 0.045, x1, y + 0.045, zm, frameL, frameL, false);
      }
    };
    const nRail = C([158, 192, 196]);
    // LIBRARY WEST SIDE ENTRANCES (clean_lib_west & tv_d132_45.jpg):
    // Floor slab inside the Library's giant 2-storey SW square cutout above the 2F brick wing (photos/lib.jpg; soffit comes from emitBoxes at y=15.8)
    G.misc.top(-43.48, -55.08, -38.02, -51.52, 8.22, 1, 1, C([184, 180, 172]));
    // 1) SW full-height open vertical slot (-47..-43.5, z -61.5..-57.8): 1F west entrance + steps + 2F & 4F glass-railed bridges
    sideDoor(-43.56, -61.2, -43.5, -58.1, 0.35, 3.85, -1);
    G.misc.box(-47.0, 0, -61.46, -43.52, 0.35, -57.84, granS, granT, true);
    for (let k = 0; k < 3; k++) G.misc.box(-48.05 + k * 0.35, 0, -61.46, -47.7 + k * 0.35, 0.1 + k * 0.12, -57.84, granS, granT, true);
    for (const y of [8.0, 15.8]) {
      G.misc.box(-46.98, y - 0.35, -61.48, -43.52, y, -57.82, C(PAL.brick), granT, false);
      G.misc.wall(-46.92, -61.48, -46.92, -57.82, y, y + 1.05, 0, 1, 0, 1, nRail);
      G.misc.wall(-46.92, -57.82, -46.92, -61.48, y, y + 1.05, 0, 1, 0, 1, nRail);
    }
    // 2) West center recessed 1F side entrance (-47..-45.4, z -85.2..-81.8) + white granite steps to alley zebra crossing (tv_d132_45!)
    sideDoor(-45.46, -85.0, -45.4, -82.0, 0.45, 3.85, -1);
    G.misc.box(-47.0, 0, -85.18, -45.42, 0.45, -81.82, granS, granT, true);
    for (let k = 0; k < 4; k++) G.misc.box(-48.6 + k * 0.4, 0, -85.18, -48.2 + k * 0.4, 0.1 + k * 0.11, -81.82, granS, granT, true);
    // 3) NW facade small square windows flanking the NW stair tower neck (NW stairwell has no 1F exterior door)
    for (let r = 0; r < 6; r++) for (const xn of [-44.6, -42.15]) G.decal.wall(xn + 0.56, -97.55, xn, -97.55, 5.4 + r * 2.45, 5.92 + r * 2.45, 0, 1, 0, 1, holeC);
    // NW stair tower: staggered small square windows on its north, west and east faces, a glazed door + steps on its east face
    // (towards the north terrace), and the open ground under the neck between tower and facade
    // (the tower's windows come from its 'punch' brick: deep small square windows in staggered rows)
    sideDoor(-37.1, -104.6, -36.98, -102.8, 0.15, 3.1, 1);
    G.misc.box(-37.08, 0, -104.7, -36.2, 0.15, -102.6, granS, granT, true);
    G.misc.bottom(-40.7, -100.8, -38.3, -97.5, 4.0, C([196, 192, 186]));
    // LIBRARY NE NORTH-FACING RECESSED 1F SIDE ENTRANCE (27.8..32.0, z -97.5..-94.6; plan_lib_1f_low)
    sideDoor(28.0, -94.66, 31.8, -94.6, 0.48, 3.9, -2);
    G.misc.box(27.82, 0, -97.5, 31.98, 0.48, -94.62, granS, granT, true);
    for (let k = 0; k < 4; k++) G.misc.box(27.82, 0, -99.1 + k * 0.4, 31.98, 0.12 + k * 0.12, -98.7 + k * 0.4, granS, granT, true);
    // North facade cantilevered 2F exterior walkway + west 3-storey recessed atrium balcony railings & pier (06_lib_pond_clock)
    G.misc.box(-31.0, 4.15, -99.15, 25.0, 4.55, -97.5, C(PAL.brick), granT, false);
    G.misc.wall(25.0, -99.1, -31.0, -99.1, 4.55, 5.55, 0, 1, 0, 1, nRail);
    G.misc.wall(-31.0, -99.1, 25.0, -99.1, 4.55, 5.55, 0, 1, 0, 1, nRail);
    G.misc.box(-31.0, 5.55, -99.16, 25.0, 5.62, -99.04, frameL, frameL, false);
    // 3F–4F open balcony decks & slim brick pier inside the north west recessed atrium bay (-31..-10, z -97.5..-93.8)
    G.bplain.wallsAt(-21.0, -97.5, -19.8, -96.6, [8.0, 12.48, 12.8, 17.6], 4, 4);                                 // cut at the 4F deck edge
    for (const y of [8.0, 12.8]) {
      /* flush with the bay's side walls and the facade line (pulled 2 cm in all round, it left a slot at both ends), cut at
         the slim pier's edges; at 4F the pier stands in front of the deck edge and is the face there */
      const xs = [-31.0, -21.0, -19.8, -10.0], ys = y - 0.32, brick = C(PAL.brick);
      for (let i = 0; i < 3; i++) {
        // also cut along the pier's back face (z -96.6): inside the pier the deck, and at 4F the soffit, are buried, their edges
        // in the pier's faces, and go to the pushed-back layer
        for (const [za, zb] of [[-97.5, -96.6], [-96.6, -93.8]]) {
          const inPier = i === 1 && za < -97;
          (inPier ? G.hid : G.misc).top(xs[i], za, xs[i + 1], zb, y, 1, 1, granT);
          (inPier && ys > 8.01 ? G.hid : G.misc).bottom(xs[i], za, xs[i + 1], zb, ys, brick);
        }
        if (i !== 1 || y < 8.01) G.misc.wall(xs[i + 1], -97.5, xs[i], -97.5, ys, y, 0, 1, 0, 1, brick);
        G.misc.wall(xs[i], -93.8, xs[i + 1], -93.8, ys, y, 0, 1, 0, 1, brick);
      }
      G.misc.wall(-31.0, -97.5, -31.0, -93.8, ys, y, 0, 1, 0, 1, brick); G.misc.wall(-10.0, -93.8, -10.0, -97.5, ys, y, 0, 1, 0, 1, brick);
      G.misc.wall(-10.0, -97.42, -31.0, -97.42, y, y + 1.05, 0, 1, 0, 1, nRail);
      G.misc.wall(-31.0, -97.42, -10.0, -97.42, y, y + 1.05, 0, 1, 0, 1, nRail);
    }
    // East recessed 2–3 storey open loggia floors & glass railings above the 2F green annex (x 29.8..33.0, z -93.5..-78.5)
    G.bplain.walls(32.1, -86.6, 33.0, -85.4, 8.4, 17.2, 4, 4);
    for (const y of [8.4, 12.8]) {
      G.misc.box(29.8, y - 0.32, -93.48, 32.98, y, -78.52, C(PAL.brick), granT, false);
      G.misc.wall(32.92, -78.5, 32.92, -93.5, y, y + 1.05, 0, 1, 0, 1, nRail);
      G.misc.wall(32.92, -93.5, 32.92, -78.5, y, y + 1.05, 0, 1, 0, 1, nRail);
    }
    // Library EAST deeply recessed glazed side entrance overlooking 喷泉鱼池 (x 31.2..33.0, z -77.3..-63.5; clean_lib_east & plan_lib_1f_low)
    G.misc.wall(31.28, -63.5, 31.28, -77.3, 0.2, 12.6, 0, 1, 0, 1, glDark);
    for (let z = -77.3; z <= -63.49; z += 1.97) G.misc.box(31.28, 0.2, z - 0.04, 31.36, 12.6, z + 0.04, mull, mull, true);
    for (const ym of [4.2, 8.4, 12.5]) G.misc.box(31.28, ym - 0.05, -77.3, 31.34, ym + 0.05, -63.5, mull, mull, false);
    sideDoor(31.28, -68.0, 31.42, -64.8, 0.2, 3.1, 1);                                                 // recessed east double glass side door to 喷泉鱼池 walkway
    sideDoor(31.28, -75.6, 31.42, -72.8, 0.2, 3.1, 1);
    G.misc.box(31.22, 0, -77.28, 33.12, 0.22, -63.52, granS, granT, true);                                   // pale granite threshold along east glazed side entrance
    G.misc.box(33.0, 0, -77.6, 33.55, 8.4, -77.1, tealG, tealG, true);                                 // vertical cyan-teal glass seam where 2F annex meets Library (clean_lib_east)
    // 2-storey Library east annex (x 33..55.5, z -97.5..-77.5, h 8.4 m; 0054@65–102s & IMG_2253/2254/2256):
    // clean solid red-brick massing with dramatic 2-storey-tall deep vertical slit recesses on north, east & pool faces,
    // NE recessed entrance slot w/ granite steps, two 3×2 grids of small square holes + white-fenced AC bay on north face
    const hDark = C([34, 38, 44]), slitGl = C([30, 42, 50]), sillC = C([196, 198, 196]), mullC = C([150, 154, 158]);
    // 1) South (pool) facade: 8 tall two-storey slit windows (6 west, 2 east), AC condensers & planting strip
    for (const xs of [34.2, 36.1, 38.0, 39.9, 41.8, 43.7, 47.6, 49.6]) {
      G.decal.wall(xs, -77.45, xs + 0.95, -77.45, 0.9, 6.8, 0, 1, 0, 1, slitGl);
      G.decal2.box(xs - 0.06, 0.82, -77.56, xs + 1.01, 0.92, -77.42, sillC, sillC, false);
      G.decal2.box(xs, 3.88, -77.52, xs + 0.95, 3.98, -77.42, mullC, null, false);
    }
    for (const xs of [36.1, 43.7, 49.6]) G.misc.box(xs, 0.2, -77.45, xs + 0.9, 0.85, -77.0, C([232, 234, 232]), C([200, 202, 204]), true);
    G.misc.box(33.56, 0.16, -77.45, 53.3, 0.42, -77.1, C([62, 104, 50]), C([70, 118, 56]), true);
    // 2) North facade (z -97.5; 0054@65s & 78s): 7 tall deep vertical brick slit recesses on west half, two 3×2 small
    //    square hole grids in the middle (with white picket AC enclosure at base), and a tall recessed stairwell slot + steps at NE
    for (let k = 0; k < 7; k++) {
      const xs = 34.4 + k * 1.56;
      G.decal.wall(xs + 0.86, -97.55, xs, -97.55, 0.55, 6.65, 0, 1, 0, 1, slitGl);
      G.decal2.box(xs - 0.05, 0.48, -97.60, xs + 0.91, 0.58, -97.48, sillC, sillC, false);
      G.decal2.box(xs, 3.82, -97.58, xs + 0.86, 3.92, -97.48, mullC, null, false);
      G.bplain.walls(xs - 0.34, -97.76, xs, -97.50, 0.45, 6.75, 4, 4);                                 // deep vertical brick fin reveal
    }
    G.bplain.walls(45.26, -97.76, 45.62, -97.50, 0.45, 6.75, 4, 4);
    for (const y of [1.9, 3.05, 4.9, 6.05]) for (const x of [46.8, 48.2, 49.6]) {
      G.decal.wall(x + 0.42, -97.55, x, -97.55, y, y + 0.44, 0, 1, 0, 1, hDark);                        // two 3×2 small square hole grids (0054@78s)
    }
    // tall recessed NE entrance/stairwell vertical slot + 3 granite steps (0054@78s)
    G.decal.wall(53.25, -97.55, 51.65, -97.55, 0.52, 6.75, 0, 1, 0, 1, C([28, 32, 36]));
    for (const [xa, xb] of [[51.45, 51.65], [53.25, 53.45]]) G.bplain.walls(xa, -97.78, xb, -97.50, 0.52, 6.85, 4, 4);
    for (let k = 0; k < 3; k++) G.misc.box(51.35, 0, -98.45 + k * 0.32, 53.55, 0.18 + k * 0.17, -98.13 + k * 0.32, granS, granT, true);
    // neat grey louvered AC unit behind a low white picket fence on the north lawn strip (0054@78s)
    G.misc.box(46.5, 0, -98.55, 49.1, 1.35, -97.62, C([128, 134, 140]), C([148, 154, 160]), true);
    const pW = C([226, 228, 226]);
    for (let xp = 46.2; xp <= 50.2; xp += 0.28) G.misc.box(xp - 0.035, 0, -99.18, xp + 0.035, 1.05, -99.10, pW, pW, false);
    for (const yr of [0.28, 0.82]) G.misc.box(46.2, yr, -99.16, 50.2, yr + 0.06, -99.12, pW, pW, false);
    // 3) East facade (x 55.5, z -97.5..-77.5; 0054@65s & 92s): solid brick dado + 6 tall deep vertical brick slit bays
    for (let k = 0; k < 6; k++) {
      const zs = -93.8 + k * 2.15;
      G.decal.wall(55.55, zs + 1.05, 55.55, zs, 1.95, 6.65, 0, 1, 0, 1, slitGl);
      G.decal2.box(55.48, 1.88, zs - 0.05, 55.60, 1.98, zs + 1.10, sillC, sillC, false);
      G.bplain.walls(55.50, zs - 0.42, 55.76, zs, 1.85, 6.75, 4, 4);                                   // deep vertical brick fin reveal
    }
    G.bplain.walls(55.50, -82.0, 55.76, -81.58, 1.85, 6.75, 4, 4);
    // Open square roof lightwell with brick crossbeams atop the Library–T4 bridge (tv_d132_35 bottom-left)
    G.misc.box(34.6, H5 - 1.2, -61.2, 41.4, H5 - 1.05, -54.0, C([38, 40, 44]), C([38, 40, 44]), true);
    for (const x of [36.8, 39.2]) G.misc.box(x - 0.2, H5 - 1.15, -61.2, x + 0.2, H5 - 0.5, -54.0, C(PAL.brick), C(PAL.cap), false);
    for (const z of [-59.0, -56.4]) G.misc.box(34.6, H5 - 1.15, z - 0.2, 41.4, H5 - 0.5, z + 0.2, C(PAL.brick), C(PAL.cap), false);
  })();

  /* --- Library–教学楼 4 recessed junction & open portal (hd_0012_libt4, hd_2260_libt4 & MC plan_lib_1f_low),
         喷泉鱼池 + white stone arched footbridge + timber weir (DJI_0044@92s),
         and 教学楼 4 completely OPEN 1F pass-through arcade w/ 3 wide segmental brick arches on both north & south faces (8K 0059) --- */
  (function () {
    const deck = C([196, 190, 180]), rail = C([150, 186, 190]), granS = C([178, 176, 170]), granT = C([216, 214, 208]);
    const slitG = C([30, 40, 48]), holeC = C([36, 32, 30]), frL = C([188, 194, 198]);
    // 1) Recessed Library–教学楼 4 junction (x 33..43, z -63.5..-52.8; hd_0012_libt4 & hd_2260_libt4):
    //    - Upper 2 floors (12.6..H5): 4 iconic tall narrow vertical slits over west portal + 3 matching slits over east pier (south & north)
    for (const sx of [33.6, 34.9, 36.2, 37.5, 39.4, 40.6, 41.8]) {
      G.decal.wall(sx, -52.76, sx + 0.62, -52.76, 13.5, 18.8, 0, 1, 0, 1, slitG);
      G.decal.wall(sx + 0.62, -63.54, sx, -63.54, 13.5, 18.8, 0, 1, 0, 1, slitG);
    }
    //    - East full-height brick corner pier (38.8..43.0, -55.4..-52.8): carries 「教学楼4」 on left + 3×4 small square punched holes on right (hd_2260_libt4!)
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
      const xh = 40.95 + c * 0.62, yh = 5.0 + r * 1.65;
      G.decal.wall(xh, -52.76, xh + 0.34, -52.76, yh, yh + 0.44, 0, 1, 0, 1, holeC);
    }
    //    - West 3-storey open portal (33.0..38.8, y 0..12.6) with slim full-height divider brick piers + low glass panels in 1F–2F slits (d2_0001@19–24s)
    for (const px of [34.9, 36.7]) {
      G.bplain.walls(px - 0.35, -53.9, px + 0.35, -52.8, 0, 12.6, 4, 4);
      G.bplain.walls(px - 0.35, -63.5, px + 0.35, -62.4, 0, 12.6, 4, 4);
    }
    for (const [xa, xb] of [[33.1, 34.5], [35.3, 36.3]]) {
      for (const yg of [0.35, 4.4]) {
        G.misc.wall(xa, -53.35, xb, -53.35, yg, yg + 1.1, 0, 1, 0, 1, rail);
        G.misc.wall(xb, -53.35, xa, -53.35, yg, yg + 1.1, 0, 1, 0, 1, rail);
      }
    }
    //    - Giant cylindrical red-brick column on east side of the junction forecourt supporting 2 slim overhead crossbeams (d2_0001@19–25s)
    G.misc.cyl(38.6, -50.8, 0.68, 0.68, 0, 19.2, 16, C(PAL.brick), C(PAL.cap));
    G.misc.box(37.75, 0, -51.65, 39.45, 0.28, -49.95, granS, granT, true);                                     // stone base plinth
    for (const zb of [-51.1, -50.45]) G.misc.box(33.0, 18.6, zb - 0.16, 43.0, 19.2, zb + 0.16, C(PAL.brick), C(PAL.cap), false); // twin slim sky crossbeams
    //    - Recessed 1F north stairwell doorway inside east junction pier, 4-step granite stair, and dark-brown wooden planter boxes (d2_0001@19–24s)
    G.misc.wall(38.76, -61.2, 38.76, -55.6, 0.1, 3.2, 0, 1, 0, 1, slitG);
    for (const z of [-61.2, -58.4, -55.6]) G.decal.box(38.72, 0.1, z - 0.05, 38.8, 3.2, z + 0.05, frL, frL, true);
    for (let k = 0; k < 4; k++) G.misc.box(35.0, 0, -53.6 + k * 0.36, 38.8, 0.64 - k * 0.16, -53.24 + k * 0.36, granS, granT, true);
    const woodBox = C([102, 64, 52]), woodRim = C([86, 52, 42]), shrubC = C([46, 86, 42]);
    for (const [bx0, bx1, bz0, bz1, y0, hasShrub] of [
      [35.4, 36.4, -54.5, -53.7, 0.64, true], [36.5, 37.5, -54.5, -53.7, 0.64, true], [37.6, 38.6, -54.5, -53.7, 0.64, true],
      [34.3, 35.8, -50.9, -49.9, 0, false], [36.0, 37.5, -50.9, -49.9, 0, false],
      [39.5, 41.0, -51.1, -50.1, 0, false], [41.1, 42.6, -51.1, -50.1, 0, false]
    ]) {
      G.misc.box(bx0, y0, bz0, bx1, y0 + 0.88, bz1, woodBox, woodRim, true);
      if (hasShrub) G.misc.box(bx0 + 0.1, y0 + 0.88, bz0 + 0.1, bx1 - 0.1, y0 + 1.32, bz1 - 0.1, shrubC, C([58, 102, 50]), true);
    }
    // 2) 喷泉鱼池 as photographed from 教学楼 4's roof (IMG_2253/2254/2256) and walked through (DJI_20261130 0054@96–121s):
    //    a dark pool between a raised artificial-turf terrace along the library's east wall (west) and a granite walkway (east);
    //    the walkway climbs from the lake path over a small white-coped brick arch bridge, runs south between a glass railing (pool
    //    side) and steel rails (water-plant side), and steps up to a landing along 教学楼 4 that leads to its entrance
    const slate = C([34, 44, 48]), poolW = C([30, 44, 46]), jetC = C([226, 240, 246]), rimC = C([192, 190, 184]);
    const fx0 = 40.6, fx1 = 53.4, fz0 = -77.1, fz1 = -65.3, yRim = -0.22;
    const turfC = C([74, 156, 70]), turfD = C([62, 134, 60]);
    G.misc.box(34.4, -1.2, fz0, fx0, 0.16, -63.6, granS, turfC, true);                                           // turf terrace (x 34.4..40.6)
    G.misc.box(33.12, -1.2, fz0, 34.4, 0.2, -63.6, turfD, turfD, true);                                          // darker strip at the library's foot
    for (let z = fz0 + 1.6; z < -64; z += 2.6) G.misc.box(35.0, 0.16, z, 39.9, 0.19, z + 0.08, C([226, 228, 220]), C([226, 228, 220]), true); // turf seam/ edging lines
    G.misc.box(33.12, 0.2, fz0, 34.4, 0.34, fz0 + 0.5, C([60, 104, 50]), C([66, 118, 54]), true);                // hedge at the annex foot
    G.misc.box(34.4, 0.16, fz0, 40.6, 0.34, fz0 + 0.5, C([60, 104, 50]), C([66, 118, 54]), true);
    G.misc.wallsIn(fx0, fz0, fx1, fz1, -1.5, -0.72, 1, 1, slate, { skip: [2] });                                 // dark basin bed (east face buried behind bridge/walkway)
    G.misc.top(fx0, fz0, fx1, fz1, -0.72, 1, 1, slate);
    G.misc.top(fx0 + 0.45, fz0 + 0.45, fx1 - 0.45, fz1 - 0.45, -0.45, 1, 1, poolW);                       // deep reflecting pond water
    // stepped pale granite coping rim framing all four edges of the fountain fish pond (corners trimmed flush, east faces omitted against bridge/walkway)
    G.misc.wallsIn(fx0, fz0, fx1, fz0 + 0.48, -0.72, yRim, 1, 1, granS, { skip: [2] });
    G.misc.top(fx0, fz0, fx1, fz0 + 0.48, yRim, 1, 1, rimC);
    G.misc.wallsIn(fx0, fz1 - 0.48, fx1, fz1, -0.72, yRim, 1, 1, granS, { skip: [2] });
    G.misc.top(fx0, fz1 - 0.48, fx1, fz1, yRim, 1, 1, rimC);
    G.misc.wallsIn(fx0, fz0 + 0.48, fx0 + 0.48, fz1 - 0.48, -0.72, yRim, 1, 1, granS, { skip: [0, 1] });
    G.misc.top(fx0, fz0 + 0.48, fx0 + 0.48, fz1 - 0.48, yRim, 1, 1, rimC);
    G.misc.wallsIn(fx1 - 0.48, fz0 + 0.48, fx1, fz1 - 0.48, -0.72, yRim, 1, 1, granS, { skip: [0, 1, 2] });
    G.misc.top(fx1 - 0.48, fz0 + 0.48, fx1, fz1 - 0.48, yRim, 1, 1, rimC);
    // a few fountain heads and floating lily pads
    for (let ix = 0; ix < 3; ix++) for (let iz = 0; iz < 2; iz++) {
      const jx = lerp(fx0 + 2.6, fx1 - 2.6, ix / 2), jz = iz ? -68.8 : -73.6;
      G.misc.cyl(jx, jz, 0.12, 0.04, -0.45, 0.32, 6, jetC, jetC);
      G.misc.cyl(jx, jz, 0.3, 0.3, -0.45, -0.40, 8, jetC, jetC);
    }
    for (const [lx, lz] of [[44.2, -71.0], [47.6, -67.6], [49.8, -70.2], [46.0, -75.0]]) G.misc.cyl(lx, lz, 0.32, 0.32, -0.45, -0.41, 8, C([86, 140, 66]), C([96, 156, 72]));
    // 3) the walkway along the pool's east side (x 53.4..56.0): small white-coped brick arch bridge at the north end, glass and
    //    steel railings along the level stretch, three steps up to the landing along 教学楼 4
    const wx0 = 53.4, wx1 = 56.0, yW = 0.35, yL = 0.8, balW = C([236, 234, 228]), glassR = C([168, 200, 206]), steelR = C([206, 210, 214]);
    const bz0 = -77.4, bz1 = -72.4, bn = 10, brTop = t => lerp(0.2, yW, t) + 0.38 * Math.sin(Math.PI * t), brArch = t => -1.2 + 1.35 * Math.sin(Math.PI * clamp((t - 0.12) / 0.76, 0, 1));
    for (let k = 0; k < bn; k++) {
      const t0 = k / bn, t1 = (k + 1) / bn, za = lerp(bz0, bz1, t0), zb = lerp(bz0, bz1, t1), ya = brTop(t0), yb = brTop(t1), aa = brArch(t0), ab = brArch(t1);
      G.misc.quad([wx0, yb, zb], [wx1, yb, zb], [wx1, ya, za], [wx0, ya, za], null, granT);
      G.bplain.quad([wx1, ab, zb], [wx1, aa, za], [wx1, ya, za], [wx1, yb, zb], [zb / 4, ab / 4, za / 4, aa / 4, za / 4, ya / 4, zb / 4, yb / 4]);
      G.bplain.quad([wx0, aa, za], [wx0, ab, zb], [wx0, yb, zb], [wx0, ya, za], [za / 4, aa / 4, zb / 4, ab / 4, zb / 4, yb / 4, za / 4, ya / 4]);
      G.misc.quad([wx0, aa, za], [wx1, aa, za], [wx1, ab, zb], [wx0, ab, zb], null, granS);
      for (const bx of [wx0 + 0.12, wx1 - 0.12]) {                                                         // sloped white-coped brick parapets (no overlap with spandrel)
        const px0 = bx - 0.12, px1 = bx + 0.12;
        G.misc.quad([px1, yb, zb], [px1, ya, za], [px1, ya + 0.7, za], [px1, yb + 0.7, zb], null, C(PAL.brick));
        G.misc.quad([px0, ya, za], [px0, yb, zb], [px0, yb + 0.7, zb], [px0, ya + 0.7, za], null, C(PAL.brick));
        if (k === 0) G.misc.wall(px1, za, px0, za, ya, ya + 0.7, 0, 1, 0, 1, C(PAL.brick));
        if (k === bn - 1) G.misc.wall(px0, zb, px1, zb, yb, yb + 0.7, 0, 1, 0, 1, C(PAL.brick));
        G.misc.quad([bx - 0.16, yb + 0.7, zb], [bx + 0.16, yb + 0.7, zb], [bx + 0.16, ya + 0.7, za], [bx - 0.16, ya + 0.7, za], null, balW);
      }
      G.decal.quad([wx1 + 0.02, ab, zb], [wx1 + 0.02, aa, za], [wx1 + 0.02, aa + 0.14, za], [wx1 + 0.02, ab + 0.14, zb], null, balW);   // white arch rings
      G.decal.quad([wx0 - 0.02, aa, za], [wx0 - 0.02, ab, zb], [wx0 - 0.02, ab + 0.14, zb], [wx0 - 0.02, aa + 0.14, za], null, balW);
    }
    for (let k = 0; k < 3; k++) G.misc.box(wx0 - 0.2, -0.2, bz0 - 0.9 + k * 0.3, wx1 + 0.2, 0.05 + k * 0.06, bz0 - 0.6 + k * 0.3, granS, granT, true);   // steps up from the lake path
    G.misc.box(wx0, -1.2, bz1, wx1, yW, -66.2, granS, granT, true);                                                   // level stretch
    for (let k = 0; k < 3; k++) G.misc.box(wx0, -1.2, -66.2 + k * 0.33, wx1, yW + (k + 1) * 0.15, -65.87 + k * 0.33, granS, granT, true);
    G.misc.box(40.6, -1.2, -65.18, wx1, yL, -63.5, granS, granT, true);                                               // landing along 教学楼 4
    G.misc.box(wx1, -1.45, -65.18, 115, 0.12, -63.5, granS, granT, true);                                             // the waterfront walk further east (2 cm off the river bank wall)
    const glassRail = (x0, z0, x1, z1, y0, y1) => {                                                                    // glass panel + steel handrail, both faces
      G.misc.quad([x0, y0, z0], [x1, y1, z1], [x1, y1 + 1.05, z1], [x0, y0 + 1.05, z0], null, glassR);
      G.misc.quad([x1, y1, z1], [x0, y0, z0], [x0, y0 + 1.05, z0], [x1, y1 + 1.05, z1], null, glassR);
      G.misc.tube([x0, y0 + 1.07, z0], [x1, y1 + 1.07, z1], 0.035, 5, steelR, false);
    };
    for (const [z0, z1, ya, yb] of [[bz1, -66.2, yW, yW], [-66.2, -65.2, yW, yL]]) {
      glassRail(wx0 + 0.05, z0, wx0 + 0.05, z1, ya, yb);                                                                // pool side
      for (const y of [0.45, 0.95]) G.misc.tube([wx1 - 0.06, ya + y, z0], [wx1 - 0.06, yb + y, z1], 0.03, 5, steelR, false);   // steel rails, plant side
      for (let z = z0; z < z1 - 0.1; z += 1.5) G.misc.cyl(wx1 - 0.06, z, 0.035, 0.035, lerp(ya, yb, (z - z0) / (z1 - z0)), lerp(ya, yb, (z - z0) / (z1 - z0)) + 0.98, 5, steelR);
    }
    glassRail(40.6, -65.15, wx0 + 0.05, -65.15, yL, yL);                                                                // along the landing above the pool
    // 4) the water-plant strip between the walkway and the lake, in a white stone curb
    G.misc.top(wx1, -77.4, 58.3, -65.2, -0.42, 1, 1, C([66, 116, 58]));
    for (let k = 0; k < 26; k++) { const px = 56.2 + (k * 0.37) % 1.9, pz = -77.0 + k * 0.45; G.misc.cyl(px, pz, 0.28, 0.24, -0.42, -0.34, 6, C([82, 140, 66]), C([96, 158, 74])); }
    G.misc.box(58.3, -0.9, -77.6, 58.7, -0.12, -65.2, C([210, 210, 204]), C([226, 226, 220]), true);
    G.misc.box(wx1, -0.9, -77.6, 58.7, -0.12, -77.2, C([210, 210, 204]), C([226, 226, 220]), true);
    // 5) 教学楼 4's ground floor (the user's marked views of 2026-11-30 & 12-01, 0054@117–147s, MC section): laid out like the floors
    //    above — only the corridor half is open: behind the three wide north arches runs the corridor at the landing level, the rooms
    //    behind it look onto it, and the south face is an arch wall (the same three arches, closed behind). The entrance is the west
    //    end of the first north arch, level with the landing; inside is a pale lobby (wall phones, grey door, display boards) and a
    //    white corridor running south along the west bay (x 43..46.6) to the exit in the south pier, which opens under the T3–T4
    //    west bridge onto its covered walkway; a twin corridor crosses the east end, where the double bridge's lower walk comes in
    const soff = C([218, 214, 206]);
    G.misc.top(33.0, -63.5, 104.0, -51.0, 0.08, 1, 1, granT);
    // Waterside 3 square granite-rimmed planter beds east of the white arched bridge along T4 north waterfront (05_teach_bridges & MC)
    for (const [xa, xb] of [[58.8, 72.5], [75.0, 88.5], [91.0, 104.0]]) {
      G.misc.box(xa, 0.12, -65.15, xb, 0.42, -64.15, granS, granT, true);
      G.misc.box(xa + 0.22, 0.42, -64.95, xb - 0.22, 0.72, -64.35, C([68, 112, 52]), C([82, 128, 60]), true);
    }
    // Projecting 2F–3F solid-brick box cantilevered from T4 north facade overlooking the lotus pond (05_teach_bridges.jpg)
    G.bplain.walls(93.2, -65.0, 100.8, -63.5, 5.4, 13.2, 4, 4);
    G.misc.top(93.2, -65.0, 100.8, -63.5, 13.2, 1, 1, C(PAL.cap));
    G.misc.bottom(93.2, -65.0, 100.8, -63.5, 5.4, C(PAL.brickDark));
    for (const yw of [7.2, 10.6]) for (let k = 0; k < 4; k++) {
      const xw = 94.1 + k * 1.65;
      G.decal.wall(xw + 0.56, -65.03, xw, -65.03, yw, yw + 0.62, 0, 1, 0, 1, C([34, 38, 44]));
    }
    // Structural brick piers & 3 huge wide segmental brick arches on BOTH north (-63.5, open onto the corridor) and south (-51.5,
    // an arch wall closed behind) facades of T4
    for (const [px0, px1] of [[43.0, 46.8], [64.5, 67.5], [84.5, 87.5], [102.0, 104.0]]) {
      G.bplain.walls(px0, -63.5, px1, px0 === 43.0 ? -61.8 : -62.9, 0, 4.4, 4, 4);         // north piers only as deep as the arch wall: the corridor runs behind
      if (px0 === 43.0) {                                                                    // the west south pier holds the corridor's exit
        G.bplain.walls(43.0, -53.2, 43.35, -51.5, 0, 4.4, 4, 4);
        G.bplain.walls(46.45, -53.2, 46.8, -51.5, 0, 4.4, 4, 4);
        G.bplain.walls(43.35, -53.2, 46.45, -51.5, 3.3, 4.4, 4, 4);
      } else G.bplain.walls(px0, -53.2, px1, -51.5, 0, 4.4, 4, 4);
    }
    // the south arches are blind: plain brick closes each of them 1.7 m in (the user: "拱墙，不是窗墙")
    for (const [xa, xb] of [[46.8, 64.5], [67.5, 84.5], [87.5, 102.0]]) G.bplain.wall(xa, -53.18, xb, -53.18, 0, 4.4, xa / 4, xb / 4, 0, 4.4 / 4);
    // 3 wide segmental brick arches on north & south faces (0059 8K aerial)
    const t4Arch = (xa, xb, zOut, zIn) => {
      const segA = 14, yA = u => 1.55 + 2.45 * Math.sin(Math.PI * u), north = zOut < zIn;
      for (let j = 0; j < segA; j++) {
        const x0 = lerp(xa, xb, j / segA), x1 = lerp(xa, xb, (j + 1) / segA), y0 = yA(j / segA), y1 = yA((j + 1) / segA);
        if (north) {
          G.bplain.quad([x1, y1, zOut], [x0, y0, zOut], [x0, 4.4, zOut], [x1, 4.4, zOut], [x1 / 4, y1 / 4, x0 / 4, y0 / 4, x0 / 4, 4.4 / 4, x1 / 4, 4.4 / 4]);
          G.bplain.quad([x0, y0, zIn], [x1, y1, zIn], [x1, 4.4, zIn], [x0, 4.4, zIn], [x0 / 4, y0 / 4, x1 / 4, y1 / 4, x1 / 4, 4.4 / 4, x0 / 4, 4.4 / 4]);
          G.misc.quad([x0, y0, zOut], [x1, y1, zOut], [x1, y1, zIn], [x0, y0, zIn], null, soff);
          G.misc.quad([x1, y1 - 0.12, zOut - 0.02], [x0, y0 - 0.12, zOut - 0.02], [x0, y0, zOut - 0.02], [x1, y1, zOut - 0.02], null, soff);
        } else {
          G.bplain.quad([x0, y0, zOut], [x1, y1, zOut], [x1, 4.4, zOut], [x0, 4.4, zOut], [x0 / 4, y0 / 4, x1 / 4, y1 / 4, x1 / 4, 4.4 / 4, x0 / 4, 4.4 / 4]);
          G.bplain.quad([x1, y1, zIn], [x0, y0, zIn], [x0, 4.4, zIn], [x1, 4.4, zIn], [x1 / 4, y1 / 4, x0 / 4, y0 / 4, x0 / 4, 4.4 / 4, x1 / 4, 4.4 / 4]);
          G.misc.quad([x0, y0, zIn], [x1, y1, zIn], [x1, y1, zOut], [x0, y0, zOut], null, soff);
        }
      }
    };
    for (const [xa, xb] of [[46.8, 64.5], [67.5, 84.5], [87.5, 102.0]]) {
      t4Arch(xa, xb, -63.5, -62.9);
      t4Arch(xa, xb, -51.5, -53.2);
    }
    // the raised west end at the landing level (0.8): entrance under the first north arch, lobby and the corridor to the exit
    const plaster = C([234, 232, 226]), ceilD = C([48, 52, 56]), phoneY = C([238, 188, 38]), doorG = C([96, 104, 108]), board = C([150, 62, 70]);
    G.misc.box(46.8, 0, -63.5, 55.0, 0.8, -61.8, granS, granT, true);                                                // entrance under the arch
    G.misc.box(43.14, 0, -61.8, 55.0, 0.8, -57.2, granS, granT, true);                                               // lobby + corridor head
    G.misc.box(43.14, 0, -57.2, 46.46, 0.8, -53.2, granS, granT, true);                                              // corridor
    G.misc.box(43.35, 0, -53.2, 46.45, 0.8, -51.5, granS, granT, true);                                              // through the exit
    G.misc.box(55.0, 0, -63.48, 104.0, 0.8, -60.92, granS, granT, true);                                             // the north corridor on to the east end
    for (const [xa, xb] of [[50.4, 64.5], [67.5, 84.5], [87.5, 102.0]]) glassRail(xa, -63.4, xb, -63.4, 0.8, 0.8);   // glass rails in the arches but the entrance
    // the rooms behind the corridor look onto it through the same windows and doors as the floors above; the lobby's east wall
    G.corr.wall(104.0, -60.9, 55.0, -60.9, 0.8, 4.4, 0, (104.0 - 55.0) / 61 * 17 / 2, (0.8 - 0.6) / 3.8 / 2, (4.4 - 0.6) / 3.8 / 2);
    G.misc.box(55.0, 0.8, -60.88, 55.14, 4.28, -57.2, plaster, plaster, false);
    // lobby (x 46.6..55, z -61.8..-57.2): white south wall with four yellow phones over a low shelf and a grey steel door
    G.misc.box(46.46, 0.08, -57.32, 54.9, 4.3, -57.18, plaster, plaster, false);
    for (let k = 0; k < 4; k++) G.misc.box(47.4 + k * 0.75, 1.75, -57.46, 47.62 + k * 0.75, 2.05, -57.32, phoneY, phoneY, true);
    G.misc.box(47.1, 0.8, -57.75, 50.4, 1.55, -57.32, C([222, 214, 196]), C([230, 224, 208]), true);
    G.decal.wall(52.9, -57.35, 51.8, -57.35, 0.8, 2.95, 0, 1, 0, 1, doorG);
    for (const x of [47.6, 49.4, 51.2, 53.0]) {                                                                      // maroon display boards on stands
      G.misc.box(x, 1.05, -59.66, x + 1.3, 2.55, -59.58, board, board, true);
      G.misc.box(x + 0.1, 0.8, -59.65, x + 0.16, 1.05, -59.59, steelR, steelR, true);
      G.misc.box(x + 1.14, 0.8, -59.65, x + 1.2, 1.05, -59.59, steelR, steelR, true);
    }
    G.misc.bottom(43.0, -63.5, 55.0, -57.2, 4.28, plaster);
    // corridor (x 43.0..46.6): white walls, small deep square windows + 4 vertical core-values plaques on west wall,
    // lush green artificial-grass wall panel w/ framed white display board on east wall, dark runner mats & metal-grid ceiling (d2_0006@20s)
    G.misc.box(43.03, 0, -61.78, 43.14, 4.3, -53.22, plaster, plaster, false);
    G.misc.box(46.46, 0.08, -57.18, 46.6, 4.3, -53.2, plaster, plaster, false);
    for (let z = -60.9; z < -53.8; z += 1.5) for (const y of [2.1, 2.75]) G.decal.wall(43.17, z + 0.22, 43.17, z - 0.22, y, y + 0.42, 0, 1, 0, 1, C([60, 66, 70]));
    for (let k = 0; k < 4; k++) {
      const zp = -58.8 + k * 0.52;
      G.decal2.box(43.15, 1.35, zp, 43.19, 3.15, zp + 0.34, C([216, 214, 206]), C([190, 48, 44]), false);       // tall vertical plaques
      G.decal2.box(43.15, 2.86, zp, 43.20, 3.16, zp + 0.34, C([184, 46, 42]), C([184, 46, 42]), false);         // red top header
    }
    G.misc.box(46.30, 0.8, -57.1, 46.46, 1.24, -53.3, C([128, 130, 128]), C([164, 166, 164]), true);          // stone plinth bench
    G.misc.box(46.38, 1.24, -57.1, 46.46, 3.52, -53.3, C([46, 108, 42]), C([56, 122, 48]), false);            // green artificial-grass wall panel
    G.decal.box(46.34, 1.68, -56.6, 46.39, 3.08, -53.8, C([192, 114, 82]), C([192, 114, 82]), false);          // terracotta frame
    G.decal2.wall(46.33, -56.5, 46.33, -53.9, 1.76, 3.00, 0, 1, 0, 1, C([236, 238, 238]));                      // white display board
    G.misc.box(43.65, 0.80, -61.5, 46.05, 0.84, -51.6, C([48, 50, 52]), C([54, 56, 58]), true);               // dark anti-slip rubber runner mats
    G.misc.bottom(43.14, -57.2, 46.46, -51.5, 3.6, ceilD);
    for (let z = -56.9; z < -51.6; z += 0.6) G.misc.box(43.14, 3.5, z, 46.46, 3.6, z + 0.06, C([90, 94, 98]), null, false);
    for (const [x0, x1] of [[43.4, 43.62], [46.2, 46.42]]) G.misc.box(x0, 1.7, -52.9, x1, 2.02, -52.78, phoneY, phoneY, true);  // phones by the exit
    // the east end (x 104..115), next to the sports-hall side: north waterfront wall is solid brick (no north doorway; user 2026-12-01 & 0054@22s);
    // inside, the north corridor runs east to the double bridge's lower walk and branches south to the spine (T-junction)
    const xC0 = 108.0, xC1 = 111.4, zE0 = -62.9, zE1 = -60.9;
    G.bplain.walls(104.0, -63.5, 115.0, zE0, 0, 4.4, 4, 4);                                                          // continuous solid-brick north wall (no north doorway)
    G.bplain.walls(104.0, zE1, xC0, -51.5, 0, 4.4, 4, 4); G.bplain.walls(xC1, zE1, 115.0, -51.5, 0, 4.4, 4, 4);      // the two blocks south of the junction
    G.misc.box(xC0, 0, zE0 + 0.02, xC1, 0.8, -52.4, granS, granT, true);                                             // corridor floor at the landing level
    G.misc.box(104.0, 0, zE0 + 0.02, xC0, 0.8, zE1 - 0.02, granS, granT, true);                                      // west arm: the north corridor
    G.misc.box(xC1, 0, zE0 + 0.02, 113.5, 0.8, zE1 - 0.02, granS, granT, true);                                      // east arm, then steps down to the lower walk
    for (let k = 0; k < 3; k++) {
      G.misc.box(113.5 + k * 0.5, 0, zE0 + 0.02, 114.0 + k * 0.5, 0.6 - k * 0.2, zE1 - 0.02, granS, granT, true);
      G.misc.box(xC0, 0, -52.4 + k * 0.29, xC1, 0.6 - k * 0.2, -52.11 + k * 0.29, granS, granT, true);               // steps down to the way under the spine
    }
    G.misc.box(xC0 + 0.02, 0.8, zE1 + 0.02, xC0 + 0.14, 4.3, -51.52, plaster, plaster, false);                       // white walls, small deep windows, phones on south arm
    G.misc.box(xC1 - 0.14, 0.8, zE1 + 0.02, xC1 - 0.02, 4.3, -51.52, plaster, plaster, false);
    for (let z = -59.6; z < -53.8; z += 1.5) for (const y of [2.1, 2.75]) G.decal.wall(xC1 - 0.16, z - 0.22, xC1 - 0.16, z + 0.22, y, y + 0.42, 0, 1, 0, 1, C([60, 66, 70]));
    G.misc.bottom(xC0, zE0, xC1, -51.5, 3.6, ceilD);
    for (let z = zE0 + 0.3; z < -51.6; z += 0.6) G.misc.box(xC0 + 0.14, 3.5, z, xC1 - 0.14, 3.6, z + 0.06, C([90, 94, 98]), null, false);
    for (const [x0, x1] of [[xC0 + 0.15, xC0 + 0.37], [xC1 - 0.37, xC1 - 0.15]]) G.misc.box(x0, 1.7, -53.4, x1, 2.02, -53.28, phoneY, phoneY, true);
  })();

  /* --- the ramp down to the underground car park (the user's marked photo "地下车库入口" and DJI_0139@0s "地库入口"): between
         教学楼 4's arcade and the T3–T4 road, level with the road at its east end and sinking west to the car park's dark mouth;
         concrete retaining walls, a granite-capped kerb wall along the road, granite copings and stainless railings --- */
  (function () {
    const x0 = GARAGE_RAMP[0][0], x1 = GARAGE_RAMP[1][0], zN = GARAGE_RAMP[0][1], zS = GARAGE_RAMP[2][1], deep = -3.3, xFlat = x0 + 6;
    const conc = C([182, 180, 174]), floorC = C([156, 158, 156]), granT = C([208, 206, 200]), granS = C([170, 168, 162]);
    const steel = C([206, 210, 214]), dark = C([20, 22, 24]), barY = C([228, 186, 44]);
    const yF = x => x <= xFlat ? deep : deep * (x1 - x) / (x1 - xFlat);
    const nSeg = 16;
    for (let k = 0; k < nSeg; k++) {
      const xa = lerp(x0, x1, k / nSeg), xb = lerp(x0, x1, (k + 1) / nSeg), ya = yF(xa), yb = yF(xb);
      G.misc.quad([xa, ya, zS], [xb, yb, zS], [xb, yb, zN], [xa, ya, zN], null, floorC);                     // ramp floor
      G.misc.quad([xa, ya, zN], [xb, yb, zN], [xb, 0, zN], [xa, 0, zN], null, conc);                         // retaining walls, facing in
      G.misc.quad([xb, yb, zS], [xa, ya, zS], [xa, 0, zS], [xb, 0, zS], null, conc);
    }
    for (let x = xFlat + 1.2; x < x1 - 1.5; x += 1.6) {                                                      // anti-skid grooves across the slope
      const ya = yF(x) + 0.02, yb = yF(x + 0.3) + 0.02;
      G.decal.quad([x, ya, zS - 0.15], [x + 0.3, yb, zS - 0.15], [x + 0.3, yb, zN + 0.15], [x, ya, zN + 0.15], null, C([136, 138, 138]));
    }
    G.misc.wall(x0, zS, x0, zN, deep, 0, 0, 1, 0, 1, conc);                                                  // end wall with the car park's mouth
    G.decal.wall(x0 + 0.02, zS - 0.45, x0 + 0.02, zN + 0.45, deep, deep + 2.45, 0, 1, 0, 1, dark);
    G.misc.box(x0 + 0.04, deep + 2.5, zN + 0.35, x0 + 0.2, deep + 2.72, zS - 0.35, barY, barY, false);       // yellow height bar over it
    // copings, the kerb wall along the road and the railings
    G.decal.box(x0 - 0.3, 0, zN - 0.3, x1 - 1.0, 0.12, zN, granS, granT, true);
    G.misc.box(x0 - 0.3, 0, zS, x1 - 4.0, 0.45, zS + 0.32, granS, granT, true);
    G.misc.box(x0 - 0.3, 0, zN, x0, 0.45, zS, granS, granT, true);
    const rail = (pts, y0) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 1.6));
        for (let k = 0; k <= n; k++) { const x = lerp(a[0], b[0], k / n), z = lerp(a[1], b[1], k / n); G.misc.cyl(x, z, 0.025, 0.025, y0, y0 + 1.05, 5, steel, steel); }
        for (const yy of [y0 + 0.5, y0 + 1.05]) G.misc.tube([a[0], yy, a[1]], [b[0], yy, b[1]], 0.025, 5, steel, false);
      }
    };
    rail([[x1 - 1.4, zN - 0.15], [x0 - 0.15, zN - 0.15]], 0.12);
    rail([[x0 - 0.15, zN - 0.15], [x0 - 0.15, zS + 0.16], [x1 - 4.4, zS + 0.16]], 0.45);
  })();

  /* --- South curved underground car park entrance / 南门地库入口 (user satellite & d2_0002@95–105s, d2_0003@5–15s):
         C-shaped 2-lane grooved concrete ramp sweeping south → east → north-east from the 车入口 driveway down into the woods
         south of 教学楼 1, bordered by curved terracotta-brick retaining parapets, pale granite copings, stainless tubular guardrails,
         a yellow-and-black speed bump + drainage grate at the mouth, and the blue P underground garage sign --- */
  (function () {
    const s = GARAGE_RAMP_S_SPEC, deep = -3.8, yPar = 0.56, yCap = 0.64, wPar = 0.28;
    const floorC = C([166, 168, 166]), grooveC = C([132, 134, 134]), laneC = C([222, 222, 214]);
    const retW = C([162, 114, 100]), retD = C([138, 94, 82]), capT = C([208, 206, 200]), capS = C([172, 170, 164]);
    const steel = C([208, 212, 216]), dark = C([20, 22, 24]), barY = C([228, 186, 44]), signB = C([34, 86, 152]);
    const pt = (r, a) => [s.cx + r * Math.cos(a), s.cz + r * Math.sin(a)];
    const yAt = t => t >= 0.86 ? deep : deep * (t / 0.86);
    const n = s.n;
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n, aA = lerp(s.a0, s.a1, t0), aB = lerp(s.a0, s.a1, t1);
      const yA = yAt(t0), yB = yAt(t1);
      const oA = pt(s.rOut, aA), oB = pt(s.rOut, aB), iA = pt(s.rIn, aA), iB = pt(s.rIn, aB);
      const o2A = pt(s.rOut + wPar, aA), o2B = pt(s.rOut + wPar, aB), i2A = pt(s.rIn - wPar, aA), i2B = pt(s.rIn - wPar, aB);
      // Sloping 2-lane concrete floor + painted centre lane divider + anti-skid ribs
      G.misc.quad([oA[0], yA, oA[1]], [oB[0], yB, oB[1]], [iB[0], yB, iB[1]], [iA[0], yA, iA[1]], null, floorC);
      const rMid = (s.rIn + s.rOut) / 2;
      const m0A = pt(rMid + 0.09, aA), m0B = pt(rMid + 0.09, aB), m1A = pt(rMid - 0.09, aA), m1B = pt(rMid - 0.09, aB);
      G.decal.quad([m0A[0], yA + 0.02, m0A[1]], [m0B[0], yB + 0.02, m0B[1]], [m1B[0], yB + 0.02, m1B[1]], [m1A[0], yA + 0.02, m1A[1]], null, laneC);
      if (k % 2 === 1 && k < n - 1) {
        const aG = lerp(aA, aB, 0.25), yG = lerp(yA, yB, 0.25) + 0.02;
        const gO0 = pt(s.rOut - 0.15, aA), gO1 = pt(s.rOut - 0.15, aG), gI1 = pt(s.rIn + 0.15, aG), gI0 = pt(s.rIn + 0.15, aA);
        G.decal.quad([gO0[0], yA + 0.02, gO0[1]], [gO1[0], yG, gO1[1]], [gI1[0], yG, gI1[1]], [gI0[0], yA + 0.02, gI0[1]], null, grooveC);
      }
      // Curved retaining walls (inner faces down to ramp floor, outer parapet faces 0..yPar, granite coping tops)
      G.misc.quad([oB[0], yB, oB[1]], [oA[0], yA, oA[1]], [oA[0], yPar, oA[1]], [oB[0], yPar, oB[1]], null, retW);      // outer wall facing in
      G.misc.quad([o2A[0], 0, o2A[1]], [o2B[0], 0, o2B[1]], [o2B[0], yPar, o2B[1]], [o2A[0], yPar, o2A[1]], null, retD);// outer parapet lawn side
      G.misc.quad([o2A[0], yCap, o2A[1]], [o2B[0], yCap, o2B[1]], [oB[0], yCap, oB[1]], [oA[0], yCap, oA[1]], null, capT);
      G.misc.quad([o2A[0], yPar, o2A[1]], [o2B[0], yPar, o2B[1]], [o2B[0], yCap, o2B[1]], [o2A[0], yCap, o2A[1]], null, capS);
      G.misc.quad([iA[0], yA, iA[1]], [iB[0], yB, iB[1]], [iB[0], yPar, iB[1]], [iA[0], yPar, iA[1]], null, retW);      // inner wall facing ramp
      G.misc.quad([i2B[0], 0, i2B[1]], [i2A[0], 0, i2A[1]], [i2A[0], yPar, i2A[1]], [i2B[0], yPar, i2B[1]], null, retD);// inner parapet island side
      G.misc.quad([iA[0], yCap, iA[1]], [iB[0], yCap, iB[1]], [i2B[0], yCap, i2B[1]], [i2A[0], yCap, i2A[1]], null, capT);
      G.misc.quad([i2B[0], yPar, i2B[1]], [i2A[0], yPar, i2A[1]], [i2A[0], yCap, i2A[1]], [i2B[0], yCap, i2B[1]], null, capS);
      // Curved silver stainless-steel tubular guardrails along both outer & inner copings (d2_0002@95–100s, d2_0003@5–10s)
      for (const rRail of [s.rOut + wPar * 0.5, s.rIn - wPar * 0.5]) {
        const rA = pt(rRail, aA), rB = pt(rRail, aB);
        G.misc.cyl(rA[0], rA[1], 0.028, 0.028, yCap, yCap + 0.96, 5, steel, steel);
        if (k === n - 1) G.misc.cyl(rB[0], rB[1], 0.028, 0.028, yCap, yCap + 0.96, 5, steel, steel);
        for (const yr of [yCap + 0.14, yCap + 0.54, yCap + 0.96]) G.misc.tube([rA[0], yr, rA[1]], [rB[0], yr, rB[1]], 0.026, 5, steel, false);
        const rM = pt(rRail, (aA + aB) / 2);
        G.misc.cyl(rM[0], rM[1], 0.016, 0.016, yCap + 0.14, yCap + 0.96, 4, steel, steel);
      }
    }
    // End wall & dark underground garage portal at bottom east end (a = a1) + top coping & railing across portal head
    const o1 = pt(s.rOut, s.a1), i1 = pt(s.rIn, s.a1);
    G.misc.wall(i1[0], i1[1], o1[0], o1[1], deep, yPar, 0, 1, 0, 1, C([172, 170, 164]));
    const ux = (o1[0] - i1[0]) / (s.rOut - s.rIn), uz = (o1[1] - i1[1]) / (s.rOut - s.rIn);
    const tx = -uz, tz = ux;                                                                                  // -tangent pointing slightly up-ramp off the end wall
    const mA = [i1[0] + ux * 0.45 + tx * 0.06, i1[1] + uz * 0.45 + tz * 0.06];
    const mB = [o1[0] - ux * 0.45 + tx * 0.06, o1[1] - uz * 0.45 + tz * 0.06];
    G.decal.wall(mA[0], mA[1], mB[0], mB[1], deep, deep + 2.55, 0, 1, 0, 1, dark);
    G.misc.tube([mA[0], deep + 2.68, mA[1]], [mB[0], deep + 2.68, mB[1]], 0.09, 5, barY, false);              // yellow clearance bar
    for (const yr of [yCap + 0.5, yCap + 0.96]) G.misc.tube([i1[0], yr, i1[1]], [o1[0], yr, o1[1]], 0.026, 5, steel, false);
    // Entry threshold details at west mouth (z = 75.8..78.0): yellow-black speed bump, drainage grate, and blue P garage sign (d2_0002@100s)
    for (let x = 52.8; x < 59.1; x += 0.65) {
      G.misc.box(x, 0, 75.55, x + 0.34, 0.07, 75.92, barY, barY, false);
      G.misc.box(x + 0.34, 0, 75.55, Math.min(59.2, x + 0.65), 0.07, 75.92, dark, dark, false);
    }
    G.decal.box(52.7, 0.01, 77.65, 59.3, 0.04, 78.02, C([154, 158, 162]), C([192, 196, 200]), false);          // steel drainage trench grate
    G.misc.cyl(60.6, 76.2, 0.045, 0.045, 0, 2.35, 6, steel, steel);                                           // blue P underground garage sign
    G.decal.box(60.22, 1.55, 76.16, 60.98, 2.32, 76.24, signB, signB, false);
    G.decal2.box(60.45, 1.82, 76.14, 60.75, 2.18, 76.26, C([242, 244, 246]), C([242, 244, 246]), false);
  })();

  /* --- 科艺楼 / 艺术楼 courtyard, asymmetric west wall-vs-corridor, north 3F–4F open corridors & SE projecting entrance porch
         (5D5A4381.MP4, tv_d136_keyi_c/n, tv_d132_58 & MC elev_keyi_ns/ew) --- */
  (function () {
    const granS = C([166, 164, 158]), granT = C([204, 202, 196]), railG = C([158, 194, 198]), steel = C([206, 210, 214]);
    const wood = C([146, 94, 48]), dark = C([34, 34, 38]), glD = C([32, 44, 54]), bk = C(PAL.brick), capC = C(PAL.cap), holeC = C([36, 32, 30]);
    // 1) West wing courtyard EAST-SIDE open 4-storey corridor (x -135.2..-131.5, z -167.3..-134.0; west outer wall -139.7 is pure solid red brick!)
    const wx0 = -135.2, wx1 = -131.5, wz0 = -167.3, wz1 = -134.0;
    for (const z of [-167.0, -161.2, -155.4, -149.6, -143.8, -138.0, -134.3]) {
      G.bplain.walls(wx1 - 0.65, z - 0.32, wx1, z + 0.32, 0, H4 - 1.3, 4, 4);
    }
    for (const y of [4.1, 8.2, 12.3]) {
      G.misc.box(wx0, y - 0.32, wz0, wx1 - 0.02, y, wz1, bk, granT, false);                                  // open courtyard corridor floor slabs
      G.misc.wall(wx1 - 0.12, wz0, wx1 - 0.12, wz1, y, y + 1.08, 0, 1, 0, 1, railG);
      G.misc.wall(wx1 - 0.12, wz1, wx1 - 0.12, wz0, y, y + 1.08, 0, 1, 0, 1, railG);
      G.misc.tube([wx1 - 0.12, y + 1.1, wz0], [wx1 - 0.12, y + 1.1, wz1], 0.04, 4, steel, false);
    }
    // Crisp white safety railing around the 1F west green-roofed terrace podium (-146.8..-139.7, y=4.6; tv_d136_keyi_c left!)
    G.misc.box(-146.65, 5.22, -167.15, -146.55, 5.30, -134.15, steel, steel, false);
    G.misc.box(-146.65, 4.90, -167.15, -146.55, 4.96, -134.15, steel, steel, false);
    for (let z = -166.8; z <= -134.4; z += 3.6) G.misc.box(-146.64, 4.6, z - 0.03, -146.56, 5.26, z + 0.03, steel, steel, true);
    // 2) North bar courtyard SOUTH-SIDE: 3F (y=8.2) pale-concrete open gallery overlooking the 2F green roof + 4F (y=11.8..H4-1.3) dense red-brick pier corridor (photos/keyi.jpg, DJI_0136 & MC!) + NORTH OUTER projecting brick AC boxes
    G.misc.top(-131.5, -170.0, -74.0, -167.3, 8.22, 1, 1, C([222, 222, 218]));                                // crisp pale 3F gallery deck atop 1F–2F core
    G.misc.wall(-131.5, -167.42, -74.0, -167.42, 8.22, 9.27, 0, 1, 0, 1, railG);
    G.misc.wall(-74.0, -167.42, -131.5, -167.42, 8.22, 9.27, 0, 1, 0, 1, railG);
    G.misc.tube([-131.5, 9.30, -167.42], [-74.0, 9.30, -167.42], 0.04, 4, steel, false);
    for (let x = -129.0; x <= -76.0; x += 7.5) G.bplain.walls(x - 0.32, -167.9, x + 0.32, -167.3, 8.22, 11.46, 4, 4);
    buildOpenCorridor('x', -131.5, -74.0, -170.0, -167.3, [11.8], H4 - 1.3, { pitch: 2.15, pierW: 0.42, pierD: 0.56 });
    buildACBoxes('x', -178.3, -1, [-126.0, -114.0, -102.0, -90.0, -79.0], [4.1, 8.2, 12.3], { w: 2.35, d: 0.92, h: 1.30 });
    // 2b) South bar & East wing REAL 3D OPEN 2F–4F COURTYARD CORRIDORS + SOUTH/EAST OUTER projecting AC boxes + 4F OPEN GREEN-TURF TERRACE GALLERIES (tv_d136_keyi_c/s/n & 0059/0060!)
    buildOpenCorridor('x', -134.5, -74.0, -131.2, -134.0, [4.4, 8.1, 11.8], H4 - 1.3, { pitch: 2.15, pierW: 0.42, pierD: 0.56 });
    buildOpenCorridor('z', -167.3, -134.0, -71.4, -74.0, [4.4, 8.1, 11.8], H4 - 1.3, { pitch: 2.15, pierW: 0.42, pierD: 0.56 });
    buildACBoxes('x', -123.1, 1, [-126.0, -114.5, -103.0, -89.5, -79.0], [4.4, 8.1, 11.8], { w: 2.35, d: 0.92, h: 1.30, skip: (u, y) => u < -96.0 && y > 11.0 });
    buildACBoxes('z', -62.5, 1, [-155.8, -148.2], [8.1], { w: 2.25, d: 0.90, h: 1.25 });                      // 2 projecting 3F AC boxes visible above the 演播厅 roof (0059/0060)
    // South bar west-half 4F OPEN GREEN-TURF TERRACE GALLERY (-134.5..-96.0, z -131.2..-123.1, y 12.0..H4; tv_d136_keyi_c & tv_d136_keyi_s!)
    const deckC = C([116, 76, 62]), paleW = C([218, 216, 212]);
    G.misc.box(-131.0, 12.0, -129.6, -116.0, 12.08, -127.0, deckC, deckC, true);
    G.misc.box(-116.0, 12.0, -128.8, -101.0, 12.08, -126.2, deckC, deckC, true);
    G.decal.wall(-134.5, -131.14, -96.0, -131.14, 12.0, H4 - 1.1, 0, 1, 0, 1, paleW);                       // pale-plaster north gallery wall behind the 4F garden
    for (let x = -132.5; x <= -97.5; x += 2.2) G.misc.box(x - 0.08, 12.0, -131.18, x + 0.08, H4 - 1.1, -131.04, granS, granS, false);
    G.bplain.walls(-134.5, -123.72, -96.0, -123.1, H4 - 1.15, H4, 4, 4);                                   // continuous south top parapet beam bridging over open 4F terrace
    G.misc.top(-134.5, -123.72, -96.0, -123.1, H4, 1, 1, capC);
    for (let k = 0; k <= 18; k++) {
      const xp = lerp(-134.28, -96.22, k / 18);
      G.bplain.walls(xp - 0.22, -123.68, xp + 0.22, -123.1, 12.15, H4 - 1.15, 4, 4);                        // open south colonnade brick piers showing green turf right through!
    }
    for (const xd of [-121.7, -108.8]) {
      G.bplain.wallsIn(xd - 0.28, -131.2, xd + 0.28, -123.72, 12.15, H4 - 0.55, 4, 4, null, { skip: [0, 1] }); // two transverse brick garden divider walls (tv_d136_keyi_c!)
      G.misc.top(xd - 0.28, -131.2, xd + 0.28, -123.72, H4 - 0.55, 1, 1, capC);
    }
    // East wing 4F OPEN GREEN-TURF TERRACE GALLERY above 演播厅 (-71.4..-62.5, z -167.3..-134.0, y 12.0..H4; tv_d136_keyi_n!)
    G.misc.box(-70.0, 12.0, -163.0, -67.2, 12.08, -150.0, deckC, deckC, true);
    G.misc.box(-67.8, 12.0, -150.0, -65.0, 12.08, -138.0, deckC, deckC, true);
    G.bplain.walls(-63.12, -167.3, -62.5, -134.0, H4 - 1.15, H4, 4, 4);                                    // continuous east top parapet beam
    G.misc.top(-63.12, -167.3, -62.5, -134.0, H4, 1, 1, capC);
    for (let k = 0; k <= 15; k++) {
      const zp = lerp(-167.08, -134.22, k / 15);
      G.bplain.walls(-63.08, zp - 0.22, -62.5, zp + 0.22, 12.15, H4 - 1.15, 4, 4);                          // open east colonnade piers overlooking 演播厅 & lake!
    }
    for (let z = -166.0; z <= -135.5; z += 6.1) {
      G.bplain.wallsIn(-71.4, z - 0.28, -63.12, z + 0.28, H4 - 1.15, H4, 4, 4, null, { skip: [2, 3] });     // 5 transverse overhead brick pergola beams (tv_d136_keyi_n!)
      G.misc.top(-71.4, z - 0.28, -63.12, z + 0.28, H4, 1, 1, capC);
    }
    // 3) Raised perimeter stone colonnade deck (y = 0.78) along south (recessed into -131.2!) & west courtyard sides + round brick columns (5D5A4381 & tv_d132_58)
    const yD = 0.78;
    G.misc.box(-131.5, 0, -138.6, -74.0, yD, -131.2, granS, granT, true);
    G.misc.box(-135.2, 0, -158.5, -126.4, yD, -138.6, granS, granT, true);
    // 5 wide grey granite steps descending from the south & west colonnades into the central courtyard square (5D5A4381.MP4)
    for (let k = 0; k < 5; k++) {
      const y = lerp(yD, 0, (k + 1) / 5);
      G.misc.box(-124.2, 0, -138.6 - (k + 1) * 0.42, -74.5, Math.max(0.08, y), -138.6 - k * 0.42, granS, granT, true);
      G.misc.box(-126.4 + k * 0.42, 0, -153.5, -126.4 + (k + 1) * 0.42, Math.max(0.08, y), -138.6, granS, granT, true);
    }
    // Accessible wheelchair ramp with dual stainless-steel handrails next to the NW glass stair tower (5D5A4381.MP4)
    for (let k = 0; k < 8; k++) {
      const za = lerp(-154.0, -145.5, k / 8), zb = lerp(-154.0, -145.5, (k + 1) / 8), y = lerp(yD, 0.04, (k + 1) / 8);
      G.misc.box(-126.4, 0, za, -124.5, y, zb, granS, granT, true);
    }
    G.misc.tube([-124.55, yD + 0.9, -154.0], [-124.55, 0.92, -145.5], 0.035, 5, steel, false);
    G.misc.tube([-124.55, yD + 0.5, -154.0], [-124.55, 0.52, -145.5], 0.025, 4, steel, false);
    for (let k = 0; k <= 4; k++) {
      const z = lerp(-154.0, -145.5, k / 4), y = lerp(yD, 0.04, k / 4);
      G.misc.cyl(-124.55, z, 0.03, 0.03, y, y + 0.92, 5, steel, steel);
    }
    // Round red-brick colonnade columns UNDER the real south (-134.0..-131.2) & east (-74.0..-71.4) 1F overhangs + recessed wooden doors (5D5A4381 & tv_d136_keyi_n!)
    for (let x = -128.0; x <= -77.0; x += 7.2) G.misc.cyl(x, -133.4, 0.42, 0.42, yD, 4.4, 12, bk);   // no cap: it lay level with the corridor deck above and flickered through it
    G.misc.wall(-75.0, -131.28, -130.5, -131.28, yD, 4.2, 0, 1, 0, 1, glD);
    for (const dx of [-114.5, -96.5, -82.5]) {
      G.misc.wall(dx + 1.1, -131.36, dx - 1.1, -131.36, yD, yD + 2.65, 0, 1, 0, 1, wood);
      G.decal.box(dx - 0.04, yD, -131.40, dx + 0.04, yD + 2.65, -131.30, dark, dark, true);
      G.decal.box(dx - 1.15, yD + 2.6, -131.40, dx + 1.15, yD + 2.72, -131.28, dark, dark, false);
    }
    for (let z = -163.0; z <= -137.0; z += 6.5) G.misc.cyl(-73.4, z, 0.40, 0.40, 0.08, 4.4, 12, bk);   // (capless under the deck, as above)
    G.decal.wall(-71.46, -165.0, -71.46, -136.0, 0.1, 4.2, 0, 1, 0, 1, glD);
    // 4) SE projecting brick+skylight entrance porch (-70.6..-63.8, z -123.1..-119.8; tv_d136_keyi_c bottom-right & tv_d132_keyi_w!)
    //    overhanging the recessed 1F glazed doorway & wide white granite steps descending to the 林荫路 zebra crossing + SW corner small holes
    G.misc.box(-70.4, 12.2, -123.0, -64.0, 12.65, -120.0, steel, railG, false);                            // sloped glass skylight atop the SE projecting brick porch
    for (let x = -70.0; x <= -64.4; x += 1.4) G.misc.box(x - 0.05, 12.6, -123.0, x + 0.05, 12.72, -120.0, steel, steel, false);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      const xh = -69.8 + c * 1.48, yh = 5.2 + r * 1.65;
      G.decal.wall(xh, -119.76, xh + 0.44, -119.76, yh, yh + 0.46, 0, 1, 0, 1, holeC);                     // small square punched holes on SE projecting porch
    }
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const xh = -144.8 + c * 2.8, yh = 9.2 + r * 2.2;
      G.decal.wall(xh, -123.06, xh + 0.48, -123.06, yh, yh + 0.48, 0, 1, 0, 1, holeC);                     // SW solid brick corner small square holes (tv_d136_keyi_c)
    }
    G.decal.wall(-70.4, -125.54, -64.0, -125.54, 0.65, 3.85, 0, 1, 0, 1, glD);                             // SE recessed 1F glazed double entrance doors
    for (const x of [-70.4, -68.25, -66.15, -64.0]) G.decal2.box(x - 0.05, 0.65, -125.58, x + 0.05, 3.85, -125.48, steel, steel, true);
    G.misc.box(-70.6, 0, -125.6, -63.8, 0.65, -121.6, granS, granT, true);
    for (let k = 0; k < 5; k++) G.misc.box(-70.6, 0, -121.6 + k * 0.46, -63.8, 0.65 - (k + 1) * 0.12, -121.14 + k * 0.46, granS, granT, true);
    G.bplain.walls(-70.9, -121.6, -70.6, -119.3, 0, 0.72, 4, 4); G.bplain.walls(-63.8, -121.6, -63.5, -119.3, 0, 0.72, 4, 4);
    // SE lakeside 1F entrance south of 演播厅 drum (x = -62.5, z -138.8..-135.2; clear of centered drum)
    G.decal.wall(-62.46, -135.3, -62.46, -138.7, 0.35, 3.4, 0, 1, 0, 1, glD);
    G.misc.box(-62.5, 0, -138.9, -61.0, 0.35, -135.1, granS, granT, true);
    // Wide stone staircase between 科艺楼 2F north block and freestanding 2F courtyard hall + east glass canopy skirt (d136_06/07)
    for (let k = 0; k < 6; k++) {
      const za = lerp(-159.5, -155.2, k / 6), zb = lerp(-159.5, -155.2, (k + 1) / 6), y = lerp(1.15, 0.08, (k + 1) / 6);
      G.misc.box(-101.8, 0, za, -95.6, y, zb, granS, granT, true);
    }
    G.misc.box(-78.5, 3.65, -157.8, -74.2, 3.82, -142.2, steel, railG, false);                             // glass canopy skirt east of courtyard hall
  })();

  /* --- 实验楼 4-side entrances, symmetric north & south 1F round-column courtyard colonnades,
         asymmetric west wall-vs-corridor low block & east 2F projecting brick block + SE slot (hd_0136_labs/labn, tv_d132_45 & MC) --- */
  (function () {
    const granS = C([166, 164, 158]), granT = C([216, 214, 208]), hedge = C([62, 108, 50]), hedgeT = C([76, 126, 60]);
    const bk = C(PAL.brick), capC = C(PAL.cap), darkS = C([36, 34, 34]), glD = C([32, 44, 54]);
    const steel = C([204, 208, 212]), railG = C([158, 194, 198]), unitW = C([232, 234, 234]), unitT = C([164, 168, 174]), wood = C([146, 94, 48]);
    // 1) South outer face: low brick screen gallery (-132.5..-90.5) w/ 8 white AC condensers + SW recessed 1F doorway + SE wide open 1F portal (hd_0136_labs!)
    G.bplain.walls(-132.5, -53.1, -90.5, -50.8, 0, 3.4, 4, 4);
    G.misc.top(-132.5, -53.1, -90.5, -50.8, 3.4, 1, 1, capC);
    G.decal.wall(-131.5, -50.76, -91.5, -50.76, 2.55, 2.95, 0, 1, 0, 1, darkS);
    for (const ax of [-124.2, -120.4, -114.6, -111.0, -108.5, -103.5, -99.8, -93.6]) {
      G.misc.box(ax, 3.4, -52.5, ax + 1.1, 4.35, -51.5, unitW, unitT, true);                               // 8 white AC condensers along gallery top (hd_0136_labs)
    }
    // SW open 1F entrance vestibule (-142.8..-136.2): recessed glazed lobby doors on east jamb + pale stone floor
    G.misc.top(-142.8, -63.1, -136.2, -53.1, 0.08, 1, 1, granT);
    G.decal.wall(-136.26, -59.5, -136.26, -54.5, 0.08, 3.4, 0, 1, 0, 1, glD);
    for (const z of [-59.5, -57.0, -54.5]) G.decal2.box(-136.3, 0.08, z - 0.05, -136.2, 3.4, z + 0.05, steel, steel, true);
    // SE WIDE OPEN 1F PASS-THROUGH PORTAL (-90.5..-75.0, z -63.1..-53.1): round brick piers + paved pass-through floor
    G.misc.top(-90.5, -63.1, -75.0, -53.1, 0.08, 1, 1, granT);
    for (const x of [-89.6, -82.8, -75.8]) for (const z of [-62.3, -53.9]) G.misc.cyl(x, z, 0.36, 0.36, 0.08, 4.4, 12, bk);
    // 2) SYMMETRIC North (-90.6..-82.4) & South (-66.5..-60.3) courtyard raised 1F open colonnades on round red-brick columns (hd_0136_labn & tv_d132_45!)
    const yL = 1.05;
    // North courtyard colonnade (under north bar overhang -90.6..-87.8)
    G.misc.box(-136.2, 0, -90.6, -74.0, yL, -82.4, granS, granT, true);
    for (const cx of [-132.5, -124.2, -115.6, -108.5, -101.5, -94.0, -85.4, -77.0]) G.misc.cyl(cx, -88.3, 0.35, 0.35, yL, 4.4, 12, bk);   // capless under the deck
    for (const [xa, xb] of [[-135.5, -111.5], [-98.5, -74.5]]) G.decal.wall(xa, -90.54, xb, -90.54, yL, 4.2, 0, 1, 0, 1, glD);
    for (const dx of [-124.0, -86.0]) G.decal2.wall(dx - 1.0, -90.48, dx + 1.0, -90.48, yL, yL + 2.55, 0, 1, 0, 1, wood);
    // South courtyard colonnade (under south bar overhang -63.1..-60.3; tv_d132_45 top!)
    G.misc.box(-136.2, 0, -66.5, -90.5, yL, -60.3, granS, granT, true);
    for (const cx of [-132.5, -124.2, -115.6, -108.5, -101.5, -94.0]) G.misc.cyl(cx, -62.5, 0.35, 0.35, yL, 4.4, 12, bk);   // capless under the deck
    G.decal.wall(-91.0, -60.36, -135.5, -60.36, yL, 4.2, 0, 1, 0, 1, glD);
    // Matching 3 granite staircases & 2 raised brick hedge planters on BOTH north & south courtyard edges
    for (const [xa, xb] of [[-135.4, -129.6], [-110.8, -99.2], [-82.0, -75.6]]) {
      for (let k = 0; k < 6; k++) {
        const za = lerp(-82.4, -79.4, k / 6), zb = lerp(-82.4, -79.4, (k + 1) / 6), y = lerp(yL, 0.08, (k + 1) / 6);
        G.misc.box(xa, 0, za, xb, y, zb, granS, granT, true);
      }
    }
    for (const [xa, xb] of [[-135.4, -129.6], [-110.8, -99.2]]) {
      for (let k = 0; k < 6; k++) {
        const zb = lerp(-66.5, -69.5, k / 6), za = lerp(-66.5, -69.5, (k + 1) / 6), y = lerp(yL, 0.08, (k + 1) / 6);
        G.misc.box(xa, 0, za, xb, y, zb, granS, granT, true);
      }
    }
    for (const [xa, xb] of [[-129.4, -111.2], [-98.8, -82.4]]) {
      G.bplain.walls(xa, -82.4, xb, -79.4, 0, yL + 0.12, 4, 4);
      G.misc.box(xa + 0.3, yL + 0.12, -82.1, xb - 0.3, yL + 0.68, -79.7, hedge, hedgeT, true);
    }
    for (const [xa, xb] of [[-129.4, -111.2], [-98.8, -90.8]]) {
      G.bplain.walls(xa, -69.5, xb, -66.5, 0, yL + 0.12, 4, 4);
      G.misc.box(xa + 0.3, yL + 0.12, -69.2, xb - 0.3, yL + 0.68, -66.8, hedge, hedgeT, true);
    }
    // 2b) REAL 3D OPEN 2F–4F COURTYARD CORRIDORS on South Bar, North Bar & East Wing + OUTER projecting brick AC boxes (hd_0136_labs/labn & MC!)
    buildOpenCorridor('x', -136.2, -75.0, -60.3, -63.1, [4.4, 8.1, 11.8], H4 - 1.3, { pitch: 2.15, pierW: 0.42, pierD: 0.56 });
    buildOpenCorridor('x', -136.2, -74.0, -90.6, -87.8, [4.4, 8.1, 11.8], H4 - 1.3, { pitch: 2.15, pierW: 0.42, pierD: 0.56 });
    buildOpenCorridor('z', -87.8, -63.1, -71.4, -74.0, [4.4, 8.1, 11.8], H4 - 1.3, { pitch: 2.15, pierW: 0.42, pierD: 0.56, skipB: true });
    buildACBoxes('x', -53.1, 1, [-129.0, -118.5, -108.0, -97.5, -83.0], [4.4, 8.1, 11.8], { w: 2.35, d: 0.92, h: 1.30 });
    buildACBoxes('x', -99.0, -1, [-129.0, -118.5, -105.0, -92.0, -82.0], [4.4, 8.1, 11.8], { w: 2.35, d: 0.92, h: 1.30 });
    buildACBoxes('x', -99.0, -1, [-165.0, -149.2], [8.1, 11.8], { w: 2.35, d: 0.92, h: 1.30 });              // 3F–4F AC boxes on north face of west tail (photos/bakery.jpg, DJI_0132 & MC!)
    // 3) West 2F low block (-146.8..-136.2, -87.8..-63.1): OPEN 1F round-column colonnade + OPEN 2F EAST COURTYARD CORRIDOR (west outer face is PURE SOLID BRICK!)
    G.misc.top(-146.8, -87.8, -136.2, -63.1, 0.08, 1, 1, granT);
    G.misc.box(-138.6, 4.08, -87.8, -136.2, 4.42, -63.1, bk, granT, false);                               // 2F open courtyard corridor slab
    G.misc.wall(-136.32, -87.8, -136.32, -63.1, 4.42, 5.48, 0, 1, 0, 1, railG);
    G.misc.wall(-136.32, -63.1, -136.32, -87.8, 4.42, 5.48, 0, 1, 0, 1, railG);
    G.misc.tube([-136.32, 5.5, -87.8], [-136.32, 5.5, -63.1], 0.04, 4, steel, false);
    for (let z = -85.6; z <= -65.2; z += 5.1) {
      G.misc.cyl(-146.1, z, 0.36, 0.36, 0.08, 4.4, 12, bk);
      G.misc.cyl(-136.8, z, 0.36, 0.36, 0.08, KL - 1.0, 12, bk);                                          // courtyard round columns rising through 1F & 2F corridor (capless under deck/overhang)
    }
    for (let k = 0; k < 3; k++) G.misc.box(-148.0 + k * 0.4, 0, -75.5, -147.6 + k * 0.4, 0.08 + k * 0.08, -68.5, granS, granT, true);
    // 4) North bar entrances: central-west wide open 1F pass-through (-111..-99) & NE projecting 2F brick porch + steps (-75.5..-68.5; tv_d132_45!)
    G.misc.top(-111.0, -99.0, -99.0, -90.6, 0.08, 1, 1, granT);
    G.decal.wall(-110.94, -91.2, -110.94, -98.4, 0.08, 3.6, 0, 1, 0, 1, glD);                              // recessed west vestibule glazing inside central portal
    G.decal.wall(-99.06, -98.4, -99.06, -91.2, 0.08, 3.6, 0, 1, 0, 1, glD);                                // recessed east vestibule glazing inside central portal
    G.decal.wall(-68.7, -96.66, -75.3, -96.66, 0.65, 3.85, 0, 1, 0, 1, glD);                               // NE recessed 1F glazed double entrance doors
    for (const x of [-75.3, -73.1, -70.9, -68.7]) G.decal2.box(x - 0.05, 0.65, -96.72, x + 0.05, 3.85, -96.60, steel, steel, true);
    G.misc.box(-75.5, 0, -101.6, -68.5, 0.65, -96.6, granS, granT, true);
    for (let k = 0; k < 5; k++) G.misc.box(-75.5, 0, -101.6 - (k + 1) * 0.48, -68.5, 0.65 - (k + 1) * 0.12, -101.6 - k * 0.48, granS, granT, true);
    G.bplain.walls(-75.8, -104.0, -75.5, -101.6, 0, 0.72, 4, 4); G.bplain.walls(-68.5, -104.0, -68.2, -101.6, 0, 0.72, 4, 4);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) {
      const xh = -74.6 + c * 1.55, yh = 5.2 + r * 1.7;
      G.decal.wall(xh + 0.44, -101.64, xh, -101.64, yh, yh + 0.46, 0, 1, 0, 1, darkS);                     // small square holes on NE projecting porch
    }
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const xh = -67.6 + c * 1.25, yh = 10.6 + r * 1.55;
      G.decal.wall(xh + 0.42, -99.04, xh, -99.04, yh, yh + 0.44, 0, 1, 0, 1, darkS);                       // NE corner brick small square holes (tv_d132_45!)
    }
    // 5) East wing: courtyard west 1F round-column colonnade + east alley side door (-86.2..-82.6) + SE vertical open slot (-65.4..-63.1; clean_lab_east!)
    for (let z = -84.5; z <= -66.5; z += 6.0) G.misc.cyl(-73.4, z, 0.36, 0.36, 0.08, 4.06, 12, bk);
    G.decal.wall(-71.46, -86.5, -71.46, -64.5, 0.08, 4.2, 0, 1, 0, 1, glD);
    G.decal.wall(-64.34, -82.8, -64.34, -86.0, 0.4, 3.8, 0, 1, 0, 1, glD);                                 // east side recessed 1F door north of 2F brick projection
    G.misc.box(-64.4, 0, -86.2, -62.2, 0.4, -82.6, granS, granT, true);
    for (let k = 0; k < 3; k++) G.misc.box(-62.2 + k * 0.36, 0, -86.2, -61.84 + k * 0.36, 0.3 - k * 0.09, -82.6, granS, granT, true);
    // SE vertical open slot (-64.4..-62.6, z -65.4..-63.1): 1F doorway + steps + 2F/3F/4F open floor decks & railings
    G.decal.wall(-64.34, -63.2, -64.34, -65.3, 0.35, 3.8, 0, 1, 0, 1, glD);
    G.misc.box(-64.4, 0, -65.4, -62.0, 0.35, -63.1, granS, granT, true);
    for (const y of [4.2, 8.4, 12.6]) {
      G.misc.box(-64.4, y - 0.3, -65.4, -62.6, y, -63.1, bk, granT, false);
      G.misc.wall(-62.68, -63.1, -62.68, -65.4, y, y + 1.0, 0, 1, 0, 1, railG);
      G.misc.wall(-62.68, -65.4, -62.68, -63.1, y, y + 1.0, 0, 1, 0, 1, railG);
    }
  })();

  /* --- observatory on the 科艺楼 roof (-2.8 m, d136_05/06): golden geodesic dome positioned on the SE corner of the south bar --- */
  (function () {
    const cx = -72.5, cz = -128.4, ry = H4 - 1.1, r = 3.85;
    G.misc.cyl(cx, cz, 3.1, 3.1, ry, ry + 0.7, 18, C([206, 204, 198]));
    const geo = new THREE.IcosahedronGeometry(r, 2);
    const dome = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: C([206, 170, 98]), metalness: 0.7, roughness: 0.34, flatShading: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }));
    dome.position.set(cx, ry + 0.7 + r * 0.55, cz); dome.castShadow = true; scene.add(dome);
    const seams = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 1), new THREE.LineBasicMaterial({ color: C([238, 216, 156]) }));
    seams.position.copy(dome.position); seams.scale.setScalar(1.005); scene.add(seams);
  })();

  /* --- monumental 3-storey open portal under the 科教中心–图书馆 top bridge (photos/lib.jpg & aerial comparison):
         two tall full-height cylindrical red-brick columns near the south plane framing a wide 8.5 m open road portal,
         a projecting brick soffit cornice beam along y=15.8, and 2F–4F walkways deeply recessed 6 m north inside the shade --- */
  (function () {
    const deck = C([172, 168, 160]), rail = C([136, 166, 172]), bk = C(PAL.brick), capC = C([208, 174, 156]), plinth = C([120, 118, 114]);
    // Bold projecting horizontal brick cornice beam along the south bottom edge of the top bridge (photos/lib.jpg)
    G.misc.box(-61.98, 15.22, -52.2, -47.02, 15.85, -51.12, bk, capC, false);
    // Two tall slender cylindrical red-brick columns flanking the wide central road portal (matching Library–T4 junction)
    for (const xc of [-59.5, -50.2]) {
      G.misc.cyl(xc, -52.35, 0.44, 0.44, 0.45, 15.35, 14, bk, bk);
      G.misc.cyl(xc, -52.35, 0.50, 0.48, 0.0, 0.45, 14, plinth, plinth);
    }
    // Deeply recessed 2F–4F connecting galleries tucked back north (z -63.0..-58.2) in deep shadow behind the front columns
    for (const y of [4.4, 8.2, 12.0]) {
      G.misc.box(-61.98, y - 0.48, -63.0, -47.02, y, -58.2, bk, deck, false);
      for (const z of [-62.9, -58.3]) {
        G.misc.wall(-61.98, z, -47.02, z, y, y + 1.0, 0, 1, 0, 1, rail);
        G.misc.wall(-47.02, z, -61.98, z, y, y + 1.0, 0, 1, 0, 1, rail);
      }
      G.decal.box(-61.98, y + 0.98, -58.36, -47.02, y + 1.04, -58.24, C([186, 190, 194]), null, false);
    }
    // Inner rear piers supporting the recessed galleries
    for (const xc of [-59.5, -50.2]) G.bplain.walls(xc - 0.35, -58.8, xc + 0.35, -58.1, 0, 15.8, 4, 4);
  })();

  /* --- 演播厅 (-2.8 m, centered on 科艺楼 east wing at z=-151.5, h=8.8 m below 3F windows & 4F green terrace per 0059/0060, photos/studio.jpg & MC):
         a half-drum of perforated brick facing the pond; below it a crescent of dark stone steps, then the timber deck
         (painted on the ground) with a stone kerb, bollards and lamps at the water --- */
  (function () {
    const cx = -62.5, cz = -151.5, r = 12.2, h = 8.8, seg = 28, A0 = -Math.PI / 2, A1 = Math.PI / 2;
    const P = (Rr, t) => [cx + Rr * Math.cos(t), cz + Rr * Math.sin(t)];
    for (let k = 0; k < seg; k++) {
      const t0 = lerp(A0, A1, k / seg), t1 = lerp(A0, A1, (k + 1) / seg), a = P(r, t1), b = P(r, t0), u1 = (k + 1) / seg * 10, u0 = k / seg * 10;
      G.bplain.wall(a[0], a[1], b[0], b[1], 0, 1.1, u1, u0, 0, 0.275);
      G.perf.wall(a[0], a[1], b[0], b[1], 1.1, 7.0, u1, u0, 0, 1.475);
      G.bplain.wall(a[0], a[1], b[0], b[1], 7.0, h, u1, u0, 7.0 / 4, h / 4);
      G.roofDark.tri([cx, h - 0.8, cz], [a[0], h - 0.8, a[1]], [b[0], h - 0.8, b[1]], [0, 0, 1, 0, 1, 1]);
      const ai = P(r - 0.35, t1), bi = P(r - 0.35, t0);
      G.misc.quad([bi[0], h, bi[1]], [ai[0], h, ai[1]], [a[0], h, a[1]], [b[0], h, b[1]], null, C(PAL.cap));
      G.misc.wall(bi[0], bi[1], ai[0], ai[1], h - 0.8, h, 0, 1, 0, 1, C(PAL.brickDark));
    }
    const n2 = 24;
    const ring = (R0, R1, y, col, S0, S1) => {
      for (let k = 0; k < n2; k++) {
        const t0 = lerp(S0, S1, k / n2), t1 = lerp(S0, S1, (k + 1) / n2), a0 = P(R0, t0), a1 = P(R0, t1), b0 = P(R1, t0), b1 = P(R1, t1);
        G.misc.quad([a0[0], y, a0[1]], [a1[0], y, a1[1]], [b1[0], y, b1[1]], [b0[0], y, b0[1]], null, col);
      }
    };
    const riser = (Rr, y0, y1, col, S0, S1) => {
      for (let k = 0; k < n2; k++) { const p0 = P(Rr, lerp(S0, S1, (k + 1) / n2)), p1 = P(Rr, lerp(S0, S1, k / n2)); G.misc.wall(p0[0], p0[1], p1[0], p1[1], y0, y1, 0, 1, 0, 1, col); }
    };
    const stone = C([74, 76, 82]), stoneL = C([100, 102, 106]), kerb = C([204, 200, 190]);
    ring(12.2, 13.5, 0.75, stone, -1.05, 1.35); riser(13.5, 0.5, 0.75, stoneL, -1.05, 1.35);
    ring(13.5, 14.7, 0.5, stoneL, -1.05, 1.35); riser(14.7, 0.25, 0.5, stone, -1.05, 1.35);
    ring(14.7, 15.9, 0.25, stone, -1.05, 1.35); riser(15.9, 0, 0.25, stoneL, -1.05, 1.35);
    ring(20.6, 21.1, 0.3, kerb, -1.15, 1.35); riser(21.1, -1.5, 0.3, kerb, -1.15, 1.35); riser(20.6, 0, 0.3, kerb, -1.15, 1.35);
    const iron = C([58, 60, 66]), lampC = C([236, 236, 230]);
    for (let t = -1.10; t <= 1.32; t += 0.16) { const q = P(20.3, t); G.misc.cyl(q[0], q[1], 0.13, 0.13, 0, 0.9, 6, iron, iron); }
    for (const t of [-0.68, 0.38]) { const q = P(19.8, t); G.misc.cyl(q[0], q[1], 0.07, 0.07, 0, 3.6, 5, iron); G.misc.cyl(q[0], q[1], 0.3, 0.3, 3.6, 4.1, 8, lampC, lampC); }
    // 2 white AC condenser units on the 演播厅 curved dark roof + small north windows on the NE brick stair tower (0059/0060)
    const acW = C([232, 234, 234]), acT = C([158, 162, 166]), winD = C([34, 38, 44]);
    for (const dz of [-1.2, 0.5]) G.misc.box(-58.2, h - 0.8, cz - 0.7 + dz, -56.4, h + 0.55, cz + 0.6 + dz, acW, acT, true);
    for (const xw of [-59.8, -58.4]) G.decal.wall(xw + 0.65, -176.24, xw, -176.24, 9.2, 10.4, 0, 1, 0, 1, winD);
  })();

  /* --- the arch under the 2F brick wing where the campus road passes + small square holes along the full wing (photos/lib.jpg) --- */
  (function () {
    const xa = -43.5, xb = -37.5, za = -51.5, zb = -43.5, yTop = 4.8, n = 12, soffit = C([208, 204, 196]);
    const yA = z => 3.55 + 1.25 * Math.sin(Math.PI * (z - za) / (zb - za));
    for (let k = 0; k < n; k++) {
      const z0 = za + (zb - za) * k / n, z1 = za + (zb - za) * (k + 1) / n, y0 = yA(z0), y1 = yA(z1);
      G.bplain.quad([xa, y0, z0], [xa, y1, z1], [xa, yTop, z1], [xa, yTop, z0], [z0 / 4, y0 / 4, z1 / 4, y1 / 4, z1 / 4, yTop / 4, z0 / 4, yTop / 4]);
      G.bplain.quad([xb, y1, z1], [xb, y0, z0], [xb, yTop, z0], [xb, yTop, z1], [z1 / 4, y1 / 4, z0 / 4, y0 / 4, z0 / 4, yTop / 4, z1 / 4, yTop / 4]);
      G.misc.quad([xa, y0, z0], [xb, y0, z0], [xb, y1, z1], [xa, y1, z1], null, soffit);
    }
    // Delicate rows of small deep square punched holes along BOTH east and west solid-brick faces of the 2F wing (photos/lib.jpg)
    const winD = C([38, 42, 46]);
    for (const yw of [5.15, 6.45]) for (let zw = -50.6; zw <= 0.8; zw += 1.65) {
      G.decal.wall(xa - 0.03, zw - 0.22, xa - 0.03, zw + 0.22, yw, yw + 0.44, 0, 1, 0, 1, winD);
      if (zw < -12.2 || zw > -3.8) G.decal.wall(xb + 0.03, zw + 0.22, xb + 0.03, zw - 0.22, yw, yw + 0.44, 0, 1, 0, 1, winD);
    }
  })();

  /* --- 校史馆 (photos/oldhouse.jpg & aerial comparison): authentic grey-brick, pale blue-grey slate-tile 工/cross-T
         historic hall with north cross-gable pavilion, main east–west south hall, central N–S spine, overhanging eaves
         with recessed dark roof vent slots, stepped dark-grey window plinths, red-framed windows & red-star south pediment --- */
  (function () {
    const tileA = C([122, 132, 144]), tileB = C([110, 120, 132]), ridgeC = C([166, 172, 178]), fasciaC = C([58, 64, 72]);
    const gableC = C([158, 162, 168]), pedC = C([194, 198, 200]), plinthC = C([102, 108, 116]), ventD = C([38, 42, 48]);
    const red = C([204, 34, 30]), awnR = C([184, 34, 34]), stoneC = C([184, 184, 180]), shrubC = C([46, 86, 40]);
    const winFrm = C([142, 30, 32]), winGl = C([36, 44, 52]), sillW = C([208, 210, 206]);
    /* pitched gable roof wing with overhanging verges, dark fascia trim, crisp pale ridge cap & optional gable end walls */
    const gableWing = (x0, z0, x1, z1, ye, yr, axis, ov, endA, endB) => {
      G.old.walls(x0, z0, x1, z1, 0, ye, 3.2, 4.2);
      const ax0 = x0 - ov, ax1 = x1 + ov, az0 = z0 - ov, az1 = z1 + ov;
      if (axis === 'x') {
        const zc = (z0 + z1) / 2;
        G.misc.quad([ax0, ye - 0.14, az1], [ax1, ye - 0.14, az1], [ax1, yr, zc], [ax0, yr, zc], null, tileA);
        G.misc.quad([ax1, ye - 0.14, az0], [ax0, ye - 0.14, az0], [ax0, yr, zc], [ax1, yr, zc], null, tileB);
        G.misc.quad([ax0, ye - 0.24, az1], [ax1, ye - 0.24, az1], [ax1, ye - 0.12, az1], [ax0, ye - 0.12, az1], null, fasciaC);
        G.decal.quad([ax1, ye - 0.24, az0], [ax0, ye - 0.24, az0], [ax0, ye - 0.12, az0], [ax1, ye - 0.12, az0], null, fasciaC);
        G.misc.box(ax0, yr - 0.04, zc - 0.16, ax1, yr + 0.14, zc + 0.16, ridgeC, ridgeC, false);
        if (endA) {
          G.misc.tri([x0, ye, z0], [x0, ye, z1], [x0, yr, zc], null, gableC);
          G.misc.tube([ax0, ye - 0.16, az0], [ax0, yr + 0.04, zc], 0.11, 5, fasciaC, false);
          G.misc.tube([ax0, ye - 0.16, az1], [ax0, yr + 0.04, zc], 0.11, 5, fasciaC, false);
        }
        if (endB) {
          G.misc.tri([x1, ye, z1], [x1, ye, z0], [x1, yr, zc], null, gableC);
          G.misc.tube([ax1, ye - 0.16, az0], [ax1, yr + 0.04, zc], 0.11, 5, fasciaC, false);
          G.misc.tube([ax1, ye - 0.16, az1], [ax1, yr + 0.04, zc], 0.11, 5, fasciaC, false);
        }
      } else {
        const xc = (x0 + x1) / 2;
        G.misc.quad([ax1, ye - 0.14, az1], [ax1, ye - 0.14, az0], [xc, yr, az0], [xc, yr, az1], null, tileA);
        G.misc.quad([ax0, ye - 0.14, az0], [ax0, ye - 0.14, az1], [xc, yr, az1], [xc, yr, az0], null, tileB);
        G.misc.quad([ax1, ye - 0.24, az1], [ax1, ye - 0.24, az0], [ax1, ye - 0.12, az0], [ax1, ye - 0.12, az1], null, fasciaC);
        G.misc.quad([ax0, ye - 0.24, az0], [ax0, ye - 0.24, az1], [ax0, ye - 0.12, az1], [ax0, ye - 0.12, az0], null, fasciaC);
        G.misc.box(xc - 0.16, yr - 0.04, az0, xc + 0.16, yr + 0.14, az1, ridgeC, ridgeC, false);
        if (endA) {
          G.misc.tri([x1, ye, z0], [x0, ye, z0], [xc, yr, z0], null, gableC);
          G.misc.tube([ax0, ye - 0.16, az0], [xc, yr + 0.04, az0], 0.11, 5, fasciaC, false);
          G.misc.tube([ax1, ye - 0.16, az0], [xc, yr + 0.04, az0], 0.11, 5, fasciaC, false);
        }
        if (endB) {
          G.misc.tri([x0, ye, z1], [x1, ye, z1], [xc, yr, z1], null, pedC);
          G.misc.tube([ax0, ye - 0.16, az1], [xc, yr + 0.04, az1], 0.12, 5, fasciaC, false);
          G.misc.tube([ax1, ye - 0.16, az1], [xc, yr + 0.04, az1], 0.12, 5, fasciaC, false);
          G.misc.box(x0 - 0.25, ye - 0.12, z1 - 0.1, x1 + 0.25, ye + 0.04, z1 + 0.24, fasciaC, fasciaC, false);
        }
      }
    };
    // 1) South main east–west hall (-135.5..-92.5, -22.6..-13.0), crisp gable ends at both sides
    gableWing(-135.5, -22.6, -92.5, -13.0, 3.85, 7.05, 'x', 0.65, true, true);
    // 2) Central north–south spine (-118.2..-109.8, -41.4..-11.4), ending in the iconic south red-star pediment
    gableWing(-118.2, -41.4, -109.8, -11.4, 3.85, 7.25, 'z', 0.60, true, true);
    // 3) North cross-gable pavilion (-124.2..-103.8, -40.8..-33.4), crisp east & west gables facing the square plaza & road (photos/oldhouse.jpg)
    gableWing(-124.2, -40.8, -103.8, -33.4, 3.85, 6.55, 'x', 0.62, true, true);
    // Crisp dark recessed horizontal roof-eave vent slots along main slopes (photos/oldhouse.jpg)
    for (const [xa, xb] of [[-133.2, -119.2], [-108.8, -94.8]]) G.misc.box(xa, 4.48, -14.2, xb, 4.66, -13.78, ventD, ventD, false);
    for (const [xa, xb] of [[-122.8, -118.8], [-109.2, -105.2]]) G.misc.box(xa, 4.35, -34.5, xb, 4.52, -34.15, ventD, ventD, false);
    for (const x of [-117.4, -110.6]) G.misc.box(x - 0.18, 4.48, -33.2, x + 0.18, 4.66, -23.2, ventD, ventD, false);
    // Stepped dark-grey foundation plinth bays along south facade & north cross-wing (photos/oldhouse.jpg)
    for (const [xa, xb] of [[-134.8, -119.2], [-108.8, -93.2]]) G.misc.box(xa, 0, -13.0, xb, 0.56, -11.85, plinthC, plinthC, true);
    G.misc.box(-103.8, 0, -40.5, -103.05, 0.52, -33.7, plinthC, plinthC, true);
    G.misc.box(-124.95, 0, -40.5, -124.2, 0.52, -33.7, plinthC, plinthC, true);
    // Explicit crisp 3D red-framed windows on east/west gable ends of the north cross-wing & south hall (real_oldhouse_road.jpg)
    const gWin = (x, out, zc) => {
      const xf = x + out * 0.04;
      if (out > 0) {
        G.decal.wall(xf, zc + 0.55, xf, zc - 0.55, 1.05, 2.75, 0, 1, 0, 1, winGl);
      } else {
        G.decal.wall(xf, zc - 0.55, xf, zc + 0.55, 1.05, 2.75, 0, 1, 0, 1, winGl);
      }
      const sx0 = out > 0 ? x - 0.06 : x - 0.14, sx1 = out > 0 ? x + 0.14 : x + 0.06;
      G.misc.box(sx0, 0.96, zc - 0.68, sx1, 1.08, zc + 0.68, sillW, sillW, false);
      G.decal.box(x - 0.06, 2.75, zc - 0.66, x + 0.06, 2.88, zc + 0.66, sillW, sillW, false);
      for (const dz of [-0.58, 0, 0.58]) G.decal2.box(xf - 0.03, 1.05, zc + dz - 0.04, xf + 0.03, 2.75, zc + dz + 0.04, winFrm, winFrm, false);
      for (const yw of [1.06, 1.98, 2.72]) G.decal2.box(xf - 0.03, yw - 0.035, zc - 0.60, xf + 0.03, yw + 0.035, zc + 0.60, winFrm, winFrm, false);
    };
    for (const zc of [-38.8, -35.4]) { gWin(-103.8, 1, zc); gWin(-124.2, -1, zc); }
    for (const zc of [-19.6, -16.0]) { gWin(-92.5, 1, zc); gWin(-135.5, -1, zc); }
    // South entrance gable pediment: bright 5-pointed red star, red door, red pitched entrance awning, steps & 2 potted shrubs
    const xc = -114.0, pz1 = -11.4, pe = 3.85;
    const sx = xc, sy = pe + 1.25, so = pz1 + 0.04, R1 = 0.52, R2 = 0.21;
    const SP = (ang, r) => [sx + r * Math.cos(ang), sy - r * Math.sin(ang), so];
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI / 2 + k * TAU / 5;
      G.decal.tri([sx, sy, so], SP(a, R1), SP(a - TAU / 10, R2), null, red);
      G.decal.tri([sx, sy, so], SP(a + TAU / 10, R2), SP(a, R1), null, red);
    }
    G.decal.quad([xc - 0.82, 0.45, pz1 + 0.04], [xc + 0.82, 0.45, pz1 + 0.04], [xc + 0.82, 2.65, pz1 + 0.04], [xc - 0.82, 2.65, pz1 + 0.04], null, C([166, 28, 28]));
    G.misc.quad([xc - 1.35, 2.62, pz1 + 1.25], [xc + 1.35, 2.62, pz1 + 1.25], [xc + 1.35, 3.15, pz1], [xc - 1.35, 3.15, pz1], null, awnR);
    for (let k = 0; k < 3; k++) G.misc.box(xc - 1.45, 0, pz1 + k * 0.42, xc + 1.45, 0.45 - k * 0.14, pz1 + (k + 1) * 0.42, stoneC, stoneC, true);
    for (const dx of [-2.4, 2.4]) {
      G.misc.box(xc + dx - 0.35, 0, pz1 + 0.35, xc + dx + 0.35, 0.42, pz1 + 1.05, plinthC, plinthC, true);
      G.misc.cyl(xc + dx, pz1 + 0.7, 0.42, 0.32, 0.42, 1.05, 8, shrubC, C([58, 108, 48]));
    }
  })();

  /* --- 课间物语, the 回廊 and the west garden (-2.8 m). Sources: 2024-09 fly-over, 2026 MV, student markings:
         课间物语's white-framed glass door opens UNDER the shade of the 回廊 corridor / rust canopy (not protruding outside);
         the curved timber café terrace sits immediately south of the passage, against the tail of the middle bar --- */
  (function () {
    const white = C([238, 238, 234]), dark = C([44, 46, 52]), rust = C([156, 90, 68]), glass = C([52, 62, 70]), tan = C([216, 198, 162]);
    const timber = C([190, 134, 84]), tile = C([178, 128, 104]), paveC = C([198, 194, 186]);
    /* the tail of the middle bar stands two storeys clear of the ground on pairs of tall brick columns; the campus road runs
       through the wide bay next to the main building. A rust-brown edge beam carries the floors above. */
    for (const x of [-163.2, -157.2, -149.4]) for (const z of [-98.5, -89.2]) G.bplain.walls(x, z, x + 0.9, z + 0.9, 0, 7.8, 4, 4);
    G.misc.box(-172.6, 7.0, -99.2, -146.8, 7.8, -99.0, rust, rust, false); G.misc.box(-172.6, 7.0, -87.8, -146.8, 7.8, -87.6, rust, rust, false);
    /* white capsule in the bay beside the solid west pier: a cylinder lying north–south, its round door face to the north */
    const cx = -165.8, cy = 2.05, r = 1.85, zf = -100.2, zb = -95.0;
    G.misc.tube([cx, cy, zf], [cx, cy, zb], r, 20, white, true);
    G.decal.tube([cx, cy, zf - 0.06], [cx, cy, zf], r * 0.9, 20, C([246, 246, 242]), true);
    G.decal2.wall(cx + 0.36, zf - 0.08, cx - 0.36, zf - 0.08, 0.75, 2.75, 0, 1, 0, 1, dark);
    for (const [dx, dy] of [[-1.05, 2.7], [1.05, 2.7], [-1.05, 1.2], [1.05, 1.2]]) G.decal2.wall(cx + dx + 0.22, zf - 0.08, cx + dx - 0.22, zf - 0.08, dy, dy + 0.4, 0, 1, 0, 1, dark);
    for (const z of [zf + 0.9, zb - 0.9]) G.misc.box(cx - 1.25, 0, z - 0.18, cx + 1.25, 0.55, z + 0.18, C([124, 126, 130]), null, true);
    G.misc.box(-169.2, 0, -105.0, -161.2, 0.08, -99.0, paveC, paveC, true);
    G.misc.box(-162.2, 0.08, -103.7, -162.1, 1.0, -103.6, dark, dark, true); G.misc.box(-162.5, 1.0, -103.75, -161.8, 1.45, -103.55, dark, dark, false);   // the little notice board
    /* west face & shaded 回廊 of the low block: rust canopy over the passage; 课间物语's white-framed glass door & shopfront
       are recessed 0.9 m back inside the building footprint beneath the 2F overhang and shaded 回廊 (zero protrusion or pier overlap) */
    const fx = -146.8, rx = -145.9, zN = -118.2, zS = -111.7, rz = -110.8;
    G.misc.box(fx - 2.6, 3.58, zN - 0.15, fx + 0.02, 3.92, zS + 0.15, rust, C([126, 74, 58]), false);            // rust canopy shading the 回廊 west mouth
    for (const z of [zN + 0.2, zS - 0.2]) G.misc.cyl(fx - 2.35, z, 0.075, 0.075, 0, 3.58, 6, white, white);      // slender canopy posts
    G.misc.box(-136.2, 3.4, zN, -135.95, 3.9, zS, rust, rust, false);                                            // lintel on the avenue side
    G.bplain.walls(fx, zN, fx + 0.45, zN + 0.45, 0, 3.9, 4, 4);                                                  // north-west jamb pier of the 回廊
    for (const z of [zN, zS - 0.45]) G.bplain.walls(-136.65, z, -136.2, z + 0.45, 0, 3.9, 4, 4);                 // east jamb piers on the avenue side
    // pale stone threshold floor under the recessed overhang along both the 回廊 side and the terrace side
    G.misc.box(fx, 0, zS, -139.6, 0.1, rz, paveC, paveC, true);
    G.misc.box(fx, 0, rz, rx, 0.1, -99.9, paveC, paveC, true);
    // north-facing recessed glass door & shopfront inside the shaded 回廊 (z = rz - 0.06, x = rx..-139.8)
    const gx0 = rx, gx1 = -139.8, gz = rz - 0.06;
    G.decal.wall(gx1, gz, gx0, gz, 0.1, 2.85, 0, 1, 0, 1, glass);                                                 // recessed entrance glazing facing north into 回廊
    for (const x of [gx0, -144.4, -142.85, -141.3, gx1]) G.misc.box(x - 0.045, 0.1, gz - 0.06, x + 0.045, 2.85, gz - 0.005, white, white, true);
    G.misc.box(gx0 - 0.05, 2.85, gz - 0.06, gx1 + 0.05, 2.98, gz + 0.06, white, white, false);                   // white transom bar
    for (const dx of [-0.14, 0.14]) G.misc.box(-143.62 + dx - 0.02, 0.9, gz - 0.11, -143.62 + dx + 0.02, 1.55, gz - 0.05, white, white, true);   // double door handles
    // dark sign board cleanly tucked inside the recess above the glass door (clear of every brick pier)
    G.misc.box(-145.7, 2.98, gz - 0.08, -141.5, 3.64, gz + 0.04, C([66, 44, 38]), C([66, 44, 38]), false);
    // west-facing recessed café glazing tucked 0.9 m back beneath the 2F overhang behind the south terrace
    const wx = rx - 0.06;
    G.decal.wall(wx, rz, wx, -100.0, 0.14, 2.85, 0, 1, 0, 1, glass);
    for (let z = rz; z <= -99.99; z += 1.8) G.misc.box(wx - 0.06, 0.14, z - 0.045, wx - 0.005, 2.85, z + 0.045, white, white, true);
    G.misc.box(wx - 0.06, 2.85, rz, wx + 0.05, 2.98, -100.0, white, white, false);
    G.decal2.box(wx - 0.06, 0.1, rz, wx + 0.05, 0.2, -100.0, white, white, false);
    /* the two terraces with their curved timber kerbs; the southern one, in the corner against the tail of the middle bar, is the café terrace:
       umbrellas over timber tables, a dark wall lettered HELLO at its south end, white letters "I ♥ YZZX" on the kerb */
    const S = [[-152, -99.3], [rx, -99.3], [rx, -110.9], [-149.4, -110.9]].concat(arc(-149.4, -108.3, 2.6, -Math.PI / 2, -Math.PI, 7).slice(1));
    slab(S, 0, 0.2, timber, tile);
    const N = arc(-148.8, -120.4, 2, Math.PI, Math.PI / 2, 5).concat([[fx, -118.4], [fx, -126.0]], arc(-148.8, -124.0, 2, -Math.PI / 2, -Math.PI, 5));
    slab(N, 0, 0.2, timber, tile);
    umbrella(-149.5, -106.0, 1.7, tan); umbrella(-149.5, -102.4, 1.7, tan); umbrella(-148.9, -122.2, 1.6, tan);
    const tbl = C([150, 104, 70]);
    for (const [x, z] of [[-149.5, -106.0], [-149.5, -102.4], [-148.9, -122.2]]) {
      G.misc.box(x - 0.75, 0.9, z - 0.4, x + 0.75, 0.98, z + 0.4, tbl, tbl, false);
      for (const dz of [-0.75, 0.75]) G.misc.box(x - 0.7, 0.52, z + dz - 0.15, x + 0.7, 0.6, z + dz + 0.15, tbl, tbl, false);
      for (const dx of [-0.6, 0.6]) G.misc.box(x + dx - 0.04, 0.2, z - 0.8, x + dx + 0.04, 0.9, z + 0.8, C([60, 60, 64]), null, true);
    }
    G.misc.box(-151.7, 0.2, -99.55, -147.4, 2.9, -99.3, C([62, 64, 70]), C([62, 64, 70]), true);
    for (const x of [-147.75, -151.35]) for (let k = 0; k < 6; k++) G.decal.wall(x + 0.3 - (k % 2) * 0.33, -99.57, x + 0.03 - (k % 2) * 0.33, -99.57, 1.25 + (k >> 1) * 0.42, 1.6 + (k >> 1) * 0.42, 0, 1, 0, 1, white);
    G.misc.cyl(-151.2, -107.0, 0.06, 0.06, 0.2, 3.4, 5, C([70, 72, 76])); G.misc.cyl(-151.2, -107.0, 0.34, 0.34, 3.4, 3.55, 10, white, white);
    for (const [x, z] of [[-150.9, -101.0], [-151.2, -104.2]]) { G.misc.cyl(x, z, 0.26, 0.22, 0.2, 0.7, 8, white, C([70, 110, 60])); }
    /* fields west of the road (2026 spring, shifted -2.8 m with the tail/terraces): rapeseed, fenced vegetable plot, pergolas */
    const rr = mulberry32(2026);
    const rape = (x0, z0, x1, z1) => {
      const nx = Math.max(1, Math.round((x1 - x0) / 1.3)), nz = Math.max(1, Math.round((z1 - z0) / 1.3));
      G.misc.box(x0, 0, z0, x1, 0.5, z1, C([104, 144, 60]), C([150, 168, 58]), true);
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const t = rr(), xa = lerp(x0, x1, i / nx), xb = lerp(x0, x1, (i + 1) / nx), za = lerp(z0, z1, j / nz), zb = lerp(z0, z1, (j + 1) / nz), h = 0.55 + rr() * 0.18;
        G.misc.box(xa + 0.08, 0.5, za + 0.08, xb - 0.08, h, zb - 0.08, C(mix([120, 158, 60], [196, 190, 56], t)), C(mix([170, 180, 56], [236, 214, 44], Math.min(1, t * 1.5))), true);
      }
    };
    rape(-171.4, -124.4, -158.8, -105.7); rape(-163.4, -144.2, -157.6, -128.0); rape(-171.4, -135.6, -163.4, -128.0);
    const pick = C([74, 52, 44]);
    fence([[-185.4, -124.6], [-174.4, -124.6], [-174.4, -105.6], [-185.4, -105.6], [-185.4, -124.6]], 0, 0.95, pick);
    for (let x = -184.6; x < -174.6; x += 1.5) G.misc.box(x, 0, -124.0, x + 0.75, 0.14, -106.2, C([118, 96, 74]), C([104, 132, 76]), true);         // planted ridges
    fence([[-171.5, -124.8], [-158.7, -124.8]], 0, 0.8, pick); fence([[-171.5, -127.8], [-163.4, -127.8]], 0, 0.8, pick);
    pergola(-169.6, -142.4, -165.2, -137.4); pergola(-193.2, -106.6, -188.6, -102.0);
    for (let k = 0; k < 9; k++) G.misc.box(-182.4 + k * 1.0, 0, -96.3 + k * 1.15, -181.7 + k * 1.0, 0.07, -95.8 + k * 1.15, paveC, paveC, true);        // stepping stones across the south-west lawn
  })();

  /* --- stairs along the route from the library to 课间物语 & pond lakeside stepped terrace (2024-09 & 2023-12 footage):
         1) lakeside white-granite steps along the pond south shore descending to the stone quay;
         2) stepped transition terrace on the west side of the library north plaza leading down into the 林荫路 toward 回廊/课间物语;
         3) granite entrance steps flanking the east end of the avenue into 实验楼 & 科艺楼 --- */
  (function () {
    const granS = C([184, 182, 176]), granT = C([218, 216, 210]), darkS = C([148, 144, 138]), hedge = C([76, 128, 60]);
    // 1) Continuous straight lakeside stone quay + 7 broad white-granite amphitheatre steps (06_lib_pond_clock, DJI_0132@72s, v23_136@42s & MC)
    //    terminating flush at x = 58.5 where the extended lotus-pond bridge west abutment lands
    const yQ = -0.58;
    G.misc.box(-46, -1.7, -127.5, 58.5, yQ, -124.8, granS, granT, true);                                // continuous straight stone quay along water's edge
    for (let k = 0; k < 7; k++) {
      const za = lerp(-124.8, -121.2, k / 7), zb = lerp(-124.8, -121.2, (k + 1) / 7), y = lerp(yQ, 0.04, (k + 1) / 7);
      G.misc.box(-45, yQ - 0.1, za, 57.5, y, zb, granS, (k & 1) ? granT : C([208, 206, 200]), true);
    }
    // granite cheek blocks closing both ends of the flight (the ground is cut back over the quay and steps: 05_ground.js)
    for (const [xa, xb] of [[-46, -45], [57.5, 58.5]]) G.misc.box(xa, yQ, -124.8, xb, 0.04, -121.2, granS, granT, true);
    // neat green planting terrace strips embedded cleanly into the broad granite lakeside steps
    for (const [xa, xb] of [[-42, -26], [-16, -6], [14, 24], [34, 44], [49.5, 56.0]]) {
      G.misc.box(xa, -0.36, -124.2, xb, -0.02, -122.4, granS, hedge, true);
    }
    // 2) transition steps on the route from the library north plaza westward down into the 林荫路 toward 课间物语
    //    (low raised terrace along the NW library corner with crisp east–west granite flights & cheek walls)
    G.misc.box(-48.5, 0, -118.2, -45.2, 0.65, -105.1, granS, granT, true);
    for (let k = 0; k < 5; k++) {
      const xa = lerp(-51.8, -48.5, k / 5), xb = lerp(-51.8, -48.5, (k + 1) / 5), y = lerp(0.06, 0.65, (k + 1) / 5);
      G.misc.box(xa, 0, -117.6, xb, y, -109.6, darkS, granT, true);                                    // main steps on the Library → 课间物语 walk
    }
    // low granite cheek walls framing the steps
    for (const z of [-118.0, -109.6]) G.misc.box(-51.9, 0, z, -48.4, 0.72, z + 0.4, granS, granT, true);
    // stepping down north from the raised NW terrace to the lakeside promenade
    for (let k = 0; k < 4; k++) {
      const za = lerp(-120.4, -118.2, k / 4), zb = lerp(-120.4, -118.2, (k + 1) / 4), y = lerp(0.06, 0.65, (k + 1) / 4);
      G.misc.box(-48.5, 0, za, -45.2, y, zb, darkS, granT, true);
    }
  })();

  /* --- canteen west front & 3rd-floor rooftop terrace (cover photo DSC01715 + 2024-09 & 2026-09 aerials, -2.4 m):
         west front: 2F entrance at bridge level under a grey rod-hung canopy, 3F loggia with brick lattice above;
         3F rooftop terrace (y = 9.84): tiled floor, glazed 3F south dining-hall doors with blue awning, NW brick stairwell
         headhouse door (walk in to go down the stairs), NE east-wing glazed stairwell entrance, brick-lattice terrace parapet --- */
  (function () {
    const grey = C([150, 152, 156]), dark = C([58, 46, 42]), lattice = C([196, 132, 112]), za = -64.8, zb = -56.1, f1 = 4.37, f2 = 8.74;
    const piers = (y0, y1) => { for (const z of [za, (za + zb) / 2 - 0.25, zb - 0.5]) G.bplain.walls(167.6, z, 168.02, z + 0.5, y0, y1, 4, 4); };
    G.misc.wall(167.93, za, 167.93, zb, f1 + 0.05, f2 - 0.45, 0, 1, 0, 1, dark); piers(f1, f2 - 0.45);
    G.misc.box(164.5, f2 - 0.3, za - 0.4, 168, f2 - 0.05, zb + 0.4, grey, C([176, 178, 180]), false);
    for (const z of [za + 0.3, za + 3.1, zb - 3.1, zb - 0.3]) G.misc.tube([164.8, f2 - 0.05, z], [167.95, f2 + 2.6, z], 0.035, 4, white, false);
    G.misc.wall(167.93, za, 167.93, zb, f2 + 0.1, f2 + 3.5, 0, 1, 0, 1, dark);
    G.decal.wall(167.9, za, 167.9, zb, f2 + 0.1, f2 + 1.2, 0, 1, 0, 1, lattice); piers(f2 + 0.1, f2 + 3.5);
    // west semi-piloti colonnade (x 168..172.4, z -107.4..-59.5): round red-brick columns along the outer line (0043@14s),
    // glazed dining-hall wall set back; granite stairs attach directly to the colonnade west edge (x 168.0) descending onto
    // the open red-and-white striped waterfront promenade, with slim low hedge curbs between flights & a narrow south ramp (user 2026-12-01)
    const colF = C([196, 192, 184]), glW = C([40, 54, 66]), frW = C([206, 210, 212]);
    const colS = C([170, 166, 158]), yC = 0.45, colBk = C(PAL.brick);
    const granT2 = C([204, 202, 196]), granS2 = C([170, 168, 162]), curbB = C([150, 98, 84]), shrub = C([62, 108, 50]);
    G.misc.box(168.0, 0, -107.4, 172.4, yC, -66.0, colS, colF, true);                                       // raised colonnade floor
    for (let k = 0; k < 3; k++) G.misc.box(168.0, 0, -66.0 + k * 0.33, 172.4, Math.max(0.06, yC - (k + 1) * 0.15), -65.67 + k * 0.33, colS, colF, true); // steps down at bridge end
    // Granite steps directly attached to the colonnade west edge (x 166.74..168.0): north step bay meeting 回廊 + 3 wide promenade flights aligned cleanly between columns
    for (const [za2, zb2] of [[-107.4, -105.05], [-104.35, -99.75], [-88.45, -83.85], [-77.85, -73.25]]) {
      for (let k = 0; k < 3; k++) G.misc.box(168.0 - (k + 1) * 0.42, 0, za2, 168.0 - k * 0.42, yC - k * 0.15, zb2, granS2, granT2, true);
    }
    // Slim brick-curbed shrub planters along the non-stair colonnade bays (x 166.74..168.0, matching 0043@14s edge shrubs)
    for (const [za2, zb2] of [[-99.75, -88.45], [-83.85, -77.85]]) {
      G.misc.box(166.74, 0, za2, 168.0, 0.48, zb2, curbB, granT2, true);
      G.misc.box(166.86, 0.48, za2 + 0.12, 167.90, 0.72, zb2 - 0.12, C([54, 96, 44]), shrub, true);
    }
    // Narrow granite wheelchair ramp + stainless handrail at the south end of the colonnade leading down to the bridge walk (0054@15s)
    for (let k = 0; k < 6; k++) G.misc.box(166.74, 0, -73.25 + k * 1.2, 168.0, yC - k * 0.075, -72.05 + k * 1.2, granS2, granT2, true);
    G.misc.tube([166.78, yC + 0.92, -73.25], [166.78, 0.92, -66.05], 0.032, 5, C([204, 208, 212]), false);
    for (let k = 0; k <= 3; k++) {
      const zp = lerp(-73.25, -66.05, k / 3), yp = lerp(yC, 0, k / 3);
      G.misc.cyl(166.78, zp, 0.025, 0.025, yp, yp + 0.92, 5, C([204, 208, 212]));
    }
    G.misc.wall(172.32, -107.3, 172.32, -59.6, 0.07, 4.2, 0, 1, 0, 1, glW);
    for (let z = -107.0; z <= -59.8; z += 2.4) G.decal.box(172.26, 0.07, z - 0.05, 172.38, 4.2, z + 0.05, frW, frW, true);
    G.decal.box(172.26, 2.95, -107.3, 172.38, 3.05, -59.6, frW, frW, false);
    for (let z = -104.7; z < -60; z += 5.3) G.misc.cyl(168.35, z, 0.36, 0.36, z < -66.0 ? yC : 0.0, f1, 12, colBk, colBk);
    G.bplainD.walls(167.96, -86.6, 168.02, -82.4, 12.6, 14.15, 4, 4);                                   // clean solid-brick spandrel backing for 「餐厅」 lettering (full_v26_62_20_shop)

    // 3rd-floor rooftop terrace (x: 168..212, z: -107.4..-86.4, y = 9.84)
    const yT = 9.84, glC = C([38, 52, 64]), frC = C([210, 214, 216]), stepC = C([192, 188, 180]), blueC = C([62, 102, 168]), bkC = C(PAL.brick);
    // tiled terrace floor pattern
    for (let ix = 0; ix < 11; ix++) for (let iz = 0; iz < 5; iz++) {
      const xa = lerp(168.8, 211.4, ix / 11), xb = lerp(168.8, 211.4, (ix + 1) / 11);
      const z0 = lerp(-106.6, -86.6, iz / 5), z1 = lerp(-106.6, -86.6, (iz + 1) / 5);
      if (xa < 181.8 && xb > 174.4 && z0 < -101.4) continue;                                           // under NW stairwell headhouse
      G.misc.top(xa, z0, xb, z1, yT, 1, 1, (ix + iz) & 1 ? C([184, 180, 174]) : C([172, 168, 162]));
    }
    // 3F south dining-hall glazed wall doors leading out onto the terrace (z = -86.4, facing north)
    const terraceDoor = (xa, xb, zWall, outZ) => {
      const xm = (xa + xb) / 2, yd = yT + 2.45, zd = zWall + outZ * 0.07;
      if (outZ < 0) G.misc.wall(xb, zd, xa, zd, yT, yd, 0, 1, 0, 1, glC); else G.misc.wall(xa, zd, xb, zd, yT, yd, 0, 1, 0, 1, glC);
      const fzA = Math.min(zd, zd + outZ * 0.06), fzB = Math.max(zd, zd + outZ * 0.06);
      const lzA = Math.min(zd, zd + outZ * 0.045), lzB = Math.max(zd, zd + outZ * 0.045);
      for (const x of [xa, xm, xb]) G.misc.box(x - 0.05, yT, fzA, x + 0.05, yd, fzB, frC, frC, true);
      G.misc.box(xa - 0.06, yd - 0.06, lzA, xb + 0.06, yd + 0.06, lzB, frC, frC, false);
      const hzA = Math.min(zd + outZ * 0.05, zd + outZ * 0.10), hzB = Math.max(zd + outZ * 0.05, zd + outZ * 0.10);
      for (const dx of [-0.14, 0.14]) G.misc.box(xm + dx - 0.025, yT + 0.85, hzA, xm + dx + 0.025, yT + 1.45, hzB, white, white, true);
      G.misc.box(xa - 0.25, yT, Math.min(zWall, zWall + outZ * 0.9), xb + 0.25, yT + 0.14, Math.max(zWall, zWall + outZ * 0.9), stepC, stepC, true);
    };
    terraceDoor(171.0, 173.8, -86.4, -1); terraceDoor(193.0, 195.8, -86.4, -1);                        // two 3F exit doors out to the terrace
    // NW brick stairwell headhouse door (z = -101.6, facing south onto the terrace: walk in to go down the stairs)
    terraceDoor(176.7, 179.5, -101.6, 1);
    G.misc.box(176.2, yT + 2.55, -101.6, 180.0, yT + 2.75, -100.6, grey, grey, false);                 // small lintel over the stairwell door
    // NE east-wing glazed stairwell entrance opening onto the terrace (x = 212, z: -106.2..-101.0, facing west; v46_36s)
    G.misc.wall(211.92, -106.0, 211.92, -101.2, yT, yT + 3.1, 0, 1, 0, 1, glC);
    for (let z = -106.0; z <= -101.19; z += 1.2) G.decal.box(211.86, yT, z - 0.04, 211.96, yT + 3.1, z + 0.04, frC, frC, true);
    G.decal.box(211.86, yT + 2.45, -106.0, 211.96, yT + 2.55, -101.2, frC, frC, false);
    G.misc.box(211.0, yT, -105.0, 212.0, yT + 0.14, -102.2, stepC, stepC, true);
    // brick-lattice balustrade along the west and north edges of the 3F terrace (d113_06 diamond brick lattice on west!)
    for (const [za2, zb2] of [[-106.7, -97.3], [-96.6, -86.6]]) {
      G.perf.wall(168.02, za2, 168.02, zb2, yT, yT + 1.05, 0, (zb2 - za2) / 3.8, 0, 1.05 / 3.8);
      G.perf.wall(168.42, zb2, 168.42, za2, yT, yT + 1.05, 0, (zb2 - za2) / 3.8, 0, 1.05 / 3.8);
      G.misc.top(168.02, za2, 168.42, zb2, yT + 1.05, 1, 1, C(PAL.cap));
    }
    for (const [xa2, xb2] of [[168.7, 174.6], [181.6, 197.0], [197.7, 211.3]]) {
      G.misc.box(xa2, yT, -107.38, xb2, yT + 1.05, -106.98, bkC, C(PAL.cap), true);
    }
    // 1F south shaded colonnade along canteen south edge (z -59.5..-55.4, MVI_0013.MP4 m13_08/09/10):
    // tall round red-brick columns, recessed glazed dining-hall wall, giant diamond brick lattice screen & red fire cabinet!
    const colSoff = C([192, 188, 180]), fireR = C([184, 30, 28]);
    G.misc.bottom(168.0, -59.5, 212.0, -55.4, f1, colSoff);                                              // the overhang's own underside (it has noBottom)
    G.misc.top(168.0, -59.5, 212.0, -55.4, 0.06, 1, 1, stepC);
    G.decal.wall(168.0, -59.44, 212.0, -59.44, 0.06, f1 - 0.1, 0, 1, 0, 1, glC);
    for (let x = 169.5; x <= 210.5; x += 4.5) G.decal2.box(x - 0.05, 0.06, -59.48, x + 0.05, f1 - 0.1, -59.38, frC, frC, true);
    for (let x = 174.0; x <= 210.0; x += 4.5) G.misc.cyl(x, -56.2, 0.36, 0.36, 0.06, f1, 12, bkC, bkC);
    // Giant SW corner diamond brick lattice portal wall + flanking brick jambs + bright red fire cabinet behind (m13_08/09)
    G.bplain.walls(168.0, -56.4, 168.8, -55.4, 0, f1, 4, 4);
    G.bplain.walls(171.6, -56.4, 172.4, -55.4, 0, f1, 4, 4);
    G.perf.wall(168.8, -55.5, 171.6, -55.5, 0.06, f1, 0, 1.35, 0, 2.1);
    G.perf.wall(171.6, -56.3, 168.8, -56.3, 0.06, f1, 0, 1.35, 0, 2.1);
    G.misc.box(169.4, 0.06, -59.2, 170.8, 2.05, -58.65, fireR, fireR, true);                            // bright red fire cabinet inside shaded SW bay
    // small blue arched awnings on the terrace (visible in crop59_canteen.jpg & v46_33s_dorm_canteen.jpg)
    const awning = (xa, xb, za2, zb2) => {
      const xm = (xa + xb) / 2, yA = yT + 2.35, yB = yT + 2.95;
      G.canopy.quad([xa, yA, zb2], [xm, yB, zb2], [xm, yB, za2], [xa, yA, za2], null, blueC);
      G.canopy.quad([xm, yB, zb2], [xb, yA, zb2], [xb, yA, za2], [xm, yB, za2], null, blueC);
      for (const x of [xa + 0.1, xb - 0.1]) for (const z of [za2 + 0.1, zb2 - 0.1]) G.misc.cyl(x, z, 0.05, 0.05, yT, yA, 5, grey);
    };
    awning(170.2, 174.4, -88.2, -86.4); awning(199.2, 203.4, -107.0, -104.8); awning(203.8, 208.0, -107.0, -104.8);
  })();

  /* --- the double-deck footbridge from 教学楼 4 to the canteen (cover photo DSC01715 + lean-corrected alignment):
         with both 教学楼 4 (-63.5..-52.0) and canteen (-86.4..-55.4) corrected for satellite lean, the 8.5 m bridge
         (z -63.9..-55.4) meets the canteen's SW corner flush AND aligns cleanly with 教学楼 4's north face (-63.5) --- */
  (function () {
    const X0 = 115, X1 = 168, Z0 = -63.9, Z1 = -55.4, yD = 4.4, tD = 0.45, top = yD + 0.32, T = 0.4;
    const pvA = C([190, 190, 186]), pvB = C([174, 175, 172]), stoneE = C([150, 146, 140]), glassC = C([150, 186, 190]), trim = C([228, 224, 214]), dark = C([40, 38, 40]), soff = C([120, 112, 108]);
    const nx = 35, nz = 6, wells = [[12, 15, 4, 5, 1], [18, 22, 0, 1, -1]];           // stair wells in deck cells: [i0, i1, j0, j1, direction of descent]
    const cx = i => lerp(X0, X1, i / nx), cz = j => lerp(Z0 + T, Z1 - T, j / nz);
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      if (wells.some(w => i >= w[0] && i <= w[1] && j >= w[2] && j <= w[3])) continue;
      G.misc.top(cx(i), cz(j), cx(i + 1), cz(j + 1), yD, 1, 1, (i + j) & 1 ? pvA : pvB);
    }
    G.misc.bottom(X0, Z0 + T, X1, Z1 - T, yD - tD, soff);
    G.misc.box(X0, -0.3, Z0 + T, X1, 0.2, Z1 - T, stoneE, pvB, true);                 // the lower walk
    /* glass rail along a polyline of [x, z] points, standing on y0 */
    const rail = (pts, y0) => {
      for (let k = 0; k < pts.length - 1; k++) {
        const a = pts[k], b = pts[k + 1];
        G.misc.wall(a[0], a[1], b[0], b[1], y0, y0 + 1.0, 0, 1, 0, 1, glassC); G.misc.wall(b[0], b[1], a[0], a[1], y0, y0 + 1.0, 0, 1, 0, 1, glassC);
        G.misc.box(Math.min(a[0], b[0]) - 0.03, y0 + 1.0, Math.min(a[1], b[1]) - 0.03, Math.max(a[0], b[0]) + 0.03, y0 + 1.06, Math.max(a[1], b[1]) + 0.03, C([206, 210, 212]), null, false);
      }
    };
    for (const [i0, i1, j0, j1, dir] of wells) {
      const xa = cx(i0), xb = cx(i1 + 1), za = cz(j0), zb = cz(j1 + 1), head = dir > 0 ? xa : xb, foot = dir > 0 ? xb : xa, n = 10;
      for (let k = 0; k < n - 1; k++) {
        const x0 = lerp(head, foot, k / n), x1 = lerp(head, foot, (k + 1) / n), y = lerp(yD, 0.2, (k + 1) / n);
        G.misc.box(Math.min(x0, x1), y - 0.22, za + 0.1, Math.max(x0, x1), y, zb - 0.1, C([126, 126, 124]), C([170, 170, 166]), false);
      }
      rail([[head, j0 === 0 ? zb : za], [foot, j0 === 0 ? zb : za], [foot, j0 === 0 ? za : zb]], yD);     // open at the head of the stairs
    }
    /* vertical brick quad on the plane z, between xa and xb, from the bottom edge (ya at xa, yb at xb) up to y1; out = +1 faces south */
    const vq = (xa, xb, ya, yb, y1, z, out) => {
      const uv = [xa / 4, ya / 4, xb / 4, yb / 4, xb / 4, y1 / 4, xa / 4, y1 / 4];
      if (out > 0) G.bplain.quad([xa, ya, z], [xb, yb, z], [xb, y1, z], [xa, y1, z], uv);
      else G.bplain.quad([xb, yb, z], [xa, ya, z], [xa, y1, z], [xb, y1, z], [uv[2], uv[3], uv[0], uv[1], uv[6], uv[7], uv[4], uv[5]]);
    };
    // 3 grand wide flat segmental brick arches (west bank, main river span, east bank) with thick crisp white arch-soffit bands (zoom_shop_canteen_bridge & full_v26_62_12_pond)
    const yArch = u => 1.65 + 1.95 * Math.sin(Math.PI * u);
    const spans = [[117.2, 131.6], [134.0, 150.4], [152.8, 165.8]];
    const sideWall = (z, out, wet0, wet1) => {
      const zi = z - out * T, zl = Math.min(z, zi), zh = Math.max(z, zi), n = 18, foot = x => (x > wet0 && x < wet1 ? -1.9 : 0);
      let x = X0;
      for (let k = 0; k <= spans.length; k++) {
        const xa = k < spans.length ? spans[k][0] : X1, xb = k < spans.length ? spans[k][1] : X1;
        const fp = foot((x + xa) / 2), fa = foot((xa + xb) / 2);
        for (const [zz, o] of [[z, out], [zi, -out]]) {
          vq(x, xa, fp, fp, top, zz, o);                                                                // sturdy brick pier
          if (k === spans.length) continue;
          vq(xa, xb, fa, fa, 0.2, zz, o);                                                               // continuous wall below lower walk
          for (let j = 0; j < n; j++) vq(lerp(xa, xb, j / n), lerp(xa, xb, (j + 1) / n), yArch(j / n), yArch((j + 1) / n), top, zz, o);
        }
        if (k === spans.length) break;
        for (let j = 0; j < n; j++) {
          const x0 = lerp(xa, xb, j / n), x1 = lerp(xa, xb, (j + 1) / n), y0 = yArch(j / n), y1 = yArch((j + 1) / n), ze = z + out * 0.035;
          G.misc.quad([x0, y0, zl], [x1, y1, zl], [x1, y1, zh], [x0, y0, zh], null, soff);              // wide curved arch soffit
          if (out > 0) G.decal.quad([x0, y0, ze], [x1, y1, ze], [x1, y1 + 0.28, ze], [x0, y0 + 0.28, ze], null, trim);    // crisp bold white arch fascia band
          else G.decal.quad([x1, y1, ze], [x0, y0, ze], [x0, y0 + 0.28, ze], [x1, y1 + 0.28, ze], null, trim);
        }
        G.misc.wall(xa, zh, xa, zl, 0.2, 1.65, 0, 1, 0, 1, soff); G.misc.wall(xb, zl, xb, zh, 0.2, 1.65, 0, 1, 0, 1, soff);
        x = xb;
      }
      G.misc.top(X0, zl, X1, zh, top, 1, 1, C(PAL.cap));
      rail([[X0, (z + zi) / 2], [X1, (z + zi) / 2]], top);
    };
    sideWall(Z0, -1, X0 - 1, 149); sideWall(Z1, 1, 131, 149);
    /* at 教学楼 4: the 2F door under a glass canopy; flush with 教学楼 4's east end wall */
    G.decal.wall(115.04, -57.9, 115.04, -61.2, yD, yD + 2.7, 0, 1, 0, 1, dark);
    G.misc.box(115, yD + 3.5, -61.9, 118.4, yD + 3.6, -57.3, glassC, glassC, false);
    for (const z of [-61.6, -59.6, -57.6]) G.misc.tube([118.2, yD + 3.6, z], [115.05, yD + 5.2, z], 0.03, 4, white, false);
  })();

  /* --- REAL 3D RECESSED BALCONIES (south faces) & PROJECTING BRICK UTILITY BOXES (north faces) on all 9 dormitory buildings
         (公寓楼 1–6 & northern 6F dorms; verified against zoom_dorm_south_balc.jpg, 01_dorms_main.jpg, 02_dorms_north.jpg & MC DORMS N-S) --- */
  (function () {
    const f5 = [3.3, 6.6, 9.9, 13.2], f6 = [3.3, 6.6, 9.9, 13.2, 16.5];
    // 公寓楼 6 & 5 (row 3) + 公寓楼 4 & 3 (row 2)
    let seed = 4101;
    for (const [za, zb] of [[-207.6, -196.3], [-176.6, -165.6]]) {
      buildDormBalconies(105.0, 145.6, zb - 1.65, zb, 5, HD - 1.15, seed += 137);
      buildDormBalconies(174.4, 219.6, zb - 1.65, zb, 5, HD - 1.15, seed += 137);
      buildACBoxes('x', za, -1, [112.5, 121.0, 129.5, 138.0], f5, { w: 2.55, d: 0.96, h: 1.44, paleCap: true });
      buildACBoxes('x', za, -1, [181.5, 191.0, 200.5, 210.0], f5, { w: 2.55, d: 0.96, h: 1.44, paleCap: true });
    }
    // 公寓楼 2 & 1 (row 1, south row flanking 女寝/男寝 stairwells)
    buildDormBalconies(105.0, 143.6, -135.2 - 1.65, -135.2, 5, HD - 1.15, seed += 137);
    buildDormBalconies(176.4, 219.6, -135.2 - 1.65, -135.2, 5, HD - 1.15, seed += 137);
    buildACBoxes('x', -145.3, -1, [112.5, 120.5, 128.5, 136.5], f5, { w: 2.55, d: 0.96, h: 1.44, paleCap: true });
    buildACBoxes('x', -145.3, -1, [183.5, 192.5, 201.5, 210.5], f5, { w: 2.55, d: 0.96, h: 1.44, paleCap: true });
    // Northern 3 six-storey dormitories (6F, HD6 = 20.9 m; balconies cleanly skip connecting wing abutments, north boxes skip protruding stairwell towers!)
    buildDormBalconies(174.0, 188.0, -298.6 - 1.65, -298.6, 6, HD6 - 1.15, seed += 137);
    buildDormBalconies(206.0, 212.0, -298.6 - 1.65, -298.6, 6, HD6 - 1.15, seed += 137);
    buildACBoxes('x', -309.6, -1, [180.5, 189.0, 197.5, 205.5], f6, { w: 2.55, d: 0.96, h: 1.44, paleCap: true });
    buildDormBalconies(208.0, 260.0, -264.6 - 1.65, -264.6, 6, HD6 - 1.15, seed += 137);
    buildACBoxes('x', -274.6, -1, [213.0, 234.5, 243.5, 252.5], f6, { w: 2.55, d: 0.96, h: 1.44, paleCap: true });
    buildDormBalconies(174.0, 289.5, -230.2 - 1.65, -230.2, 6, HD6 - 1.15, seed += 137);
    buildACBoxes('x', -240.6, -1, [180.5, 189.5, 215.5, 241.5, 251.5, 261.5, 271.5, 281.5], f6, { w: 2.55, d: 0.96, h: 1.44, paleCap: true });
    /* the open ground floors: pale ceiling with service pipes, square brick columns along the north face and down the middle,
       and on 公寓楼 1–6 an enclosed stair at the outer end entered from the courtyard through a small brick porch with a white door
       and a flat canopy, air-conditioning condensers on the ground beside it (DJI_20261130 0038–0041, 0044@24s) */
    const ceil = C([206, 202, 194]), pipeW = C([226, 228, 226]), pipeG = C([150, 156, 160]), doorW = C([236, 236, 230]);
    const unitW = C([228, 230, 228]), unitT = C([164, 168, 174]), granT = C([206, 204, 198]);
    for (const [x0, za, x1, zb, h] of DORM_UNDERCROFTS) {
      const zIn = zb - 1.65, zm = (za + zIn) / 2, n = Math.max(2, Math.round((x1 - x0) / 7.2));
      G.misc.bottom(x0, za, x1, zIn, 3.3, ceil);
      for (let k = 0; k <= n; k++) {
        const x = lerp(x0 + 0.35, x1 - 0.35, k / n);
        G.bplain.walls(x - 0.35, za, x + 0.35, za + 0.62, 0, 3.3, 4, 4);                                  // north-face columns
        if (k > 0 && k < n) G.bplain.walls(x - 0.3, zm - 0.3, x + 0.3, zm + 0.3, 0, 3.3, 4, 4);          // middle row
      }
      for (const [zp, col] of [[za + 1.4, pipeW], [za + 1.75, pipeG], [zIn - 1.1, pipeW]]) G.misc.tube([x0 + 0.4, 3.02, zp], [x1 - 0.4, 3.02, zp], 0.075, 6, col, false);
      for (let k = 1; k < n; k += 2) G.misc.cyl(lerp(x0 + 0.35, x1 - 0.35, k / n) + 0.42, za + 0.2, 0.06, 0.06, 0, 3.3, 6, pipeW);
      if (h !== HD) continue;
      // outer-end enclosed stair core + porch (east end for 公寓楼 1, 3, 5; west end for 2, 4, 6)
      const east = x1 > 200, xs0 = east ? x1 - 4.6 : x0, xs1 = east ? x1 : x0 + 4.6;
      G.bplain.walls(xs0, za, xs1, za + 4.8, 0, 3.3, 4, 4);
      const px0 = east ? x1 - 4.2 : x0 + 0.9, px1 = px0 + 3.3, zp0 = za - 1.7;
      G.bplain.walls(px0, zp0, px1, za, 0, 2.9, 4, 4);
      G.misc.box(px0 - 0.5, 2.9, zp0 - 0.55, px1 + 0.5, 3.1, za, C([214, 212, 206]), C([200, 198, 192]), false);   // flat canopy slab over the door
      G.decal.wall(px1 - 0.85, zp0 - 0.02, px0 + 0.85, zp0 - 0.02, 0.15, 2.45, 0, 1, 0, 1, doorW);                 // white door, facing north
      G.misc.box(px0 - 0.3, 0, zp0 - 1.2, px1 + 0.3, 0.15, zp0, granT, granT, true);                              // step in front of it
      for (let k = 0; k < 3; k++) {
        const ux = east ? px0 - 1.4 - k * 1.05 : px1 + 0.35 + k * 1.05;
        G.misc.box(ux, 0, za - 0.95, ux + 0.9, 0.75, za - 0.35, unitW, unitT, true);                              // condensers on the ground
      }
    }
  })();

  /* --- dormitory gate, 小卖部 (启真教育超市) & 女寝入口 (verified against zbr20260519_0716.MP4, DJI_0001.MP4 & photos/shop.jpg):
         公寓楼 2 east bay (143.6..152.0): solid brick wall with rows of small square windows & recessed dark-glass 女寝入口 below;
         小卖部 (152.0..167.4): wide segmental brick arch recessed 1.6 m deep, 3 granite steps, glass double doors & dark-blue
         启真教育超市 signboard, topped by the 2024–2026 rust canopy + white brackets; 男寝入口 under the gateway's north bay. --- */
  (function () {
    const rust = C([156, 90, 68]), rustD = C([126, 74, 58]), glass = C([38, 48, 56]), frame = C([214, 216, 212]), soffit = C([208, 202, 192]), doorC = C([32, 32, 36]);
    const granS = C([176, 174, 168]), granT = C([212, 210, 204]), signB = C([26, 44, 78]);
    const X0 = 167.4, X1 = 175.4, ZN = SHOP_Z, ZS = -117.5, top = 5.9, roof = 5.2, T = 0.45, cap = C(PAL.cap);
    const zP = [ZN, -134.5, -130.7, -129.8, -119.8, -118.9, ZS];        // end pier | side passage (3.8m) | pier | wide arch (10m) | pier | narrow passage (1.4m)
    const zA = zP[3], zB = zP[4], spring = 3.0, rise = 1.0, band = 4.55, lintel = 3.1;
    const yArch = z => spring + rise * Math.sin(Math.PI * (z - zA) / (zB - zA));
    for (const k of [0, 2, 4]) for (const x of [X0, X1 - 0.9]) G.bplain.walls(x, zP[k], x + 0.9, zP[k + 1], 0, top, 4, 4);
    /* one face of the gateway: a thin brick wall from the curve yb(z) up to the parapet, facing `out` (-1 west, +1 east) */
    const face = (x, out, z0, z1, yb, n) => {
      const xi = x - out * T, xa = Math.min(x, xi), xb = Math.max(x, xi);
      for (let k = 0; k < n; k++) {
        const za = lerp(z0, z1, k / n), zb = lerp(z0, z1, (k + 1) / n), ya = yb(za), yc = yb(zb);
        const uvA = [za / 4, ya / 4, zb / 4, yc / 4, zb / 4, top / 4, za / 4, top / 4], uvB = [zb / 4, yc / 4, za / 4, ya / 4, za / 4, top / 4, zb / 4, top / 4];
        const W = xx => G.bplain.quad([xx, ya, za], [xx, yc, zb], [xx, top, zb], [xx, top, za], uvA), E = xx => G.bplain.quad([xx, yc, zb], [xx, ya, za], [xx, top, za], [xx, top, zb], uvB);
        if (out < 0) { W(x); E(xi); } else { E(x); W(xi); }
        G.misc.quad([xa, ya, za], [xb, ya, za], [xb, yc, zb], [xa, yc, zb], null, soffit);
      }
    };
    /* the gateway as it stands in 2026-11 (DJI_20261130 0043, 0052, 0053): plain brick faces with no canopy band, the wall over the
       north side passage pierced by small deep square windows, a ribbed metal-slat ceiling under the roof, perforated light-grey
       cladding on the two beams over the road edges, round brick columns at the arch springings, a diamond brick lattice facing the
       road on each side (the fruit shop behind the north one, the two vending machines behind the south one), granite ball bollards */
    for (const [x, out] of [[X0, -1], [X1, 1]]) {
      face(x, out, zP[1], zP[2], () => lintel, 1); face(x, out, zA, zB, yArch, 14); face(x, out, zP[5], ZS, () => lintel, 1);
      G.misc.top(Math.min(x, x - out * T), ZN, Math.max(x, x - out * T), ZS, top, 1, 1, cap);
      const xp = x + out * 0.03;
      if (out < 0) G.punchD.wall(xp, zP[0], xp, zP[2], lintel + 0.15, top - 0.25, zP[0] / 4, zP[2] / 4, (lintel + 0.15) / 4, (top - 0.25) / 4);
      else G.punchD.wall(xp, zP[2], xp, zP[0], lintel + 0.15, top - 0.25, -zP[2] / 4, -zP[0] / 4, (lintel + 0.15) / 4, (top - 0.25) / 4);
    }
    G.roofDark.top(X0 + T, ZN, X1 - T, ZS, roof, 16);
    G.misc.bottom(X0 + T, ZN, X1 - T, ZS, 4.76, C([44, 44, 46]));
    const slatC = C([128, 126, 122]);
    for (let z = ZN + 0.08; z < ZS - 0.06; z += 0.17) G.misc.box(X0 + T, 4.6, z, X1 - T, 4.74, z + 0.075, slatC, slatC, false);
    const perfM = C([200, 202, 200]), perfD = C([150, 152, 152]);
    for (const zb of [(zP[2] + zP[3]) / 2, (zP[4] + zP[5]) / 2]) {
      G.misc.box(X0 + T, 3.95, zb - 0.32, X1 - T, 4.6, zb + 0.32, perfM, perfM, false);
      for (let x = X0 + T + 0.25; x < X1 - T - 0.1; x += 0.22) for (const y of [4.12, 4.28, 4.44]) for (const s of [-1, 1]) {
        const zz = zb + s * 0.325;
        G.decal.wall(s > 0 ? x : x + 0.06, zz, s > 0 ? x + 0.06 : x, zz, y, y + 0.06, 0, 1, 0, 1, perfD);    // perforations
      }
    }
    for (const [x, z] of [[X0 + 1.35, zA + 0.55], [X0 + 1.35, zB - 0.55], [X1 - 1.35, zB - 0.55]]) G.misc.cyl(x, z, 0.42, 0.42, 0, 3.95, 14, C(PAL.brick), C(PAL.brick));
    G.bplain.walls(171.45, zP[2], 171.8, zP[3], 0, lintel + 0.2, 4, 4);                                         // brick jamb framing the fruit shop's lattice
    // north bay (the user's marked frame of 0043@19.5s, 0052, 0053): the walk to the 男生宿舍 doors runs north through its west part;
    // the east part is the fruit shop — glass walls, a side door onto that walk, and the big diamond brick lattice on its pier
    // facing the road
    const xF = 171.8, glF = C([150, 184, 196]), glFd = C([60, 84, 96]);
    G.misc.wall(xF, zP[1] + 0.1, xF, zP[2] - 0.1, 0.12, lintel - 0.1, 0, 1, 0, 1, glF);                     // glass wall onto the walk
    G.decal.wall(xF - 0.01, -133.4, xF - 0.01, -132.2, 0.12, 2.5, 0, 1, 0, 1, glFd);                          // its side door
    G.misc.wall(X1 - 0.4, zP[2] - 0.1, X1 - 0.4, zP[1] + 0.1, 0.12, lintel - 0.1, 0, 1, 0, 1, glF);         // glass wall to the east
    for (const z of [zP[1] + 0.1, -133.4, -132.2, zP[2] - 0.1]) G.decal2.box(xF - 0.05, 0.12, z - 0.04, xF + 0.05, lintel - 0.1, z + 0.04, frame, frame, true);
    G.misc.box(xF, 0, zP[1], X1 - 0.4, 0.12, zP[2], C([200, 198, 192]), C([212, 210, 204]), true);
    const fruitC = [[214, 58, 46], [236, 150, 40], [232, 206, 70], [96, 160, 64], [150, 70, 120]];
    for (let k = 0; k < 10; k++) {                                                                       // crates of fruit on low stands
      const zc = lerp(zP[1] + 0.5, zP[2] - 0.6, (k % 5) / 4), xc = k < 5 ? X1 - 1.0 : xF + 0.9;
      G.misc.box(xc - 0.35, 0.12, zc - 0.28, xc + 0.35, 0.72, zc + 0.28, C([176, 140, 96]), C(fruitC[k % 5]), true);
    }
    G.misc.wall(xF + 0.05, zP[2] - 0.02, X1 - 0.95, zP[2] - 0.02, 0.12, lintel - 0.1, 0, 1, 0, 1, glF);    // glass to the south, behind the lattice
    G.lattice.wall(X1 - 0.92, zP[3] - 0.05, xF + 0.02, zP[3] - 0.05, 0.3, lintel - 0.05, (X1 - 0.92) / 1.6, (xF + 0.02) / 1.6, 0.3 / 1.6, (lintel - 0.05) / 1.6);
    G.misc.box(xF, lintel - 0.05, zP[2], X1 - 0.9, lintel + 0.2, zP[3], C(PAL.brick), C(PAL.cap), false);
    G.misc.box(xF, 0, zP[3] - 0.2, X1 - 0.9, 0.3, zP[3], C(PAL.brick), C(PAL.cap), true);                        // the lattice's brick sill
    const ballC = C([196, 194, 188]);
    for (const x of [X0 - 1.0, X1 + 1.0]) for (const z of [-126.4, -124.8, -123.2]) {
      G.misc.cyl(x, z, 0.22, 0.22, 0, 0.1, 10, ballC);                                                     // granite ball on a short plinth
      G.misc.cyl(x, z, 0.16, 0.27, 0.1, 0.27, 10, ballC); G.misc.cyl(x, z, 0.27, 0.27, 0.27, 0.45, 10, ballC); G.misc.cyl(x, z, 0.27, 0.12, 0.45, 0.62, 10, ballC, ballC);
    }
    G.bplain.walls(173.2, -132.4, 174.9, -121.0, roof, roof + 0.9, 4, 4); G.misc.top(173.4, -132.2, 174.7, -121.2, roof + 0.7, 1, 1, C([64, 66, 72]));
    /* 小卖部 (启真教育超市, x 152.0..167.4, 0043@20.5s & zbr20260519_0716.MP4):
       wide gentle segmental arch framed by a warm terracotta arch spandrel band below a continuous textured red-brick
       parapet wall (with spaced small recessed square windows), 3 wide granite steps across the full mouth, deeply recessed
       red-brick shopfront wall pierced by 3 grids of small square niches + slender cream/blue plaques, flanked by two
       identical dark-framed glass double doors under crisp dark-navy signboards */
    const sxA = 152.3, sxB = 167.1, zFront = SHOP_Z, zRec = SHOP_Z - 2.3, sSeg = 20, yBand = 4.42;
    const yShop = u => 3.22 + 0.88 * Math.sin(Math.PI * u);
    const terraBand = C([192, 134, 108]), archTrim = C([222, 218, 210]), winRim = C([184, 176, 168]);
    const doorFrm = C([46, 52, 58]), doorGl = C([38, 54, 66]), doorGlow = C([86, 78, 62]), signGold = C([238, 194, 72]);
    // slim brick return piers at left/right edges below springline + silver downspout on west corner (zbr20260519_0716.MP4)
    G.bplain.walls(152.0, zRec, sxA, zFront, 0, 3.22, 4, 4);
    G.bplain.walls(sxB, zRec, X0, zFront, 0, 3.22, 4, 4);
    G.misc.cyl(152.10, zFront + 0.04, 0.065, 0.065, 0, yBand, 6, C([184, 188, 190]), C([184, 188, 190]));
    // continuous terracotta arch spandrel band full width 152.0..X0 (yShop(u)..yBand) + pale curved soffit back to zRec
    G.misc.box(152.0, 3.22, zFront - 0.35, sxA, yBand, zFront, terraBand, terraBand, false);
    G.misc.box(sxB, 3.22, zFront - 0.35, X0, yBand, zFront, terraBand, terraBand, false);
    for (let k = 0; k < sSeg; k++) {
      const u0 = k / sSeg, u1 = (k + 1) / sSeg, xa = lerp(sxA, sxB, u0), xb = lerp(sxA, sxB, u1), ya = yShop(u0), yb = yShop(u1);
      G.misc.quad([xa, ya, zFront], [xb, yb, zFront], [xb, yBand, zFront], [xa, yBand, zFront], null, terraBand);
      G.decal.quad([xa, ya, zFront + 0.015], [xb, yb, zFront + 0.015], [xb, yb + 0.06, zFront + 0.015], [xa, ya + 0.06, zFront + 0.015], null, archTrim);
      G.misc.quad([xa, ya, zRec], [xb, yb, zRec], [xb, yb, zFront], [xa, ya, zFront], null, soffit);
    }
    // upper continuous red-brick parapet wall (yBand..top) matching the adjacent dormitories & gateway arch (0043@20.5s)
    G.bplain.walls(152.0, zFront - 0.35, X0, zFront, yBand, top, 4, 4);
    G.misc.top(152.0, zFront - 0.35, X0, zFront, top, 1, 1, cap);
    // spaced small recessed square windows across the upper brick parapet wall (0043@20.5s)
    for (const xw of [152.35, 153.10, 153.85, 155.60, 157.55, 159.70, 163.00]) {
      G.decal.box(xw - 0.03, 4.66, zFront - 0.01, xw + 0.31, 5.00, zFront + 0.025, winRim, winRim, false);
      G.decal2.wall(xw, zFront + 0.03, xw + 0.28, zFront + 0.03, 4.69, 4.97, 0, 1, 0, 1, doorC);
    }
    // recessed flat dark roof tucked behind front parapet
    G.roofDark.top(152.3, zRec, X0 - 0.3, zFront - 0.35, roof - 0.4, 16);
    // 3 wide light-grey granite steps & covered porch landing across full arch width
    G.misc.box(sxA, 0, zRec, sxB, 0.45, zFront + 0.05, granS, granT, true);
    for (let k = 0; k < 3; k++) G.misc.box(sxA, 0, zFront + 0.05 + k * 0.34, sxB, 0.45 - (k + 1) * 0.13, zFront + 0.39 + k * 0.34, granS, granT, true);
    // Deeply recessed red-brick shopfront wall (zRec + 0.08, 0043@20.5s): continuous brick wall with 3 symmetric fields
    // of small recessed square niches & slender cream/blue plaques, flanked by two identical dark-framed glass double doors
    const zgS = zRec + 0.08, nicheD = C([62, 42, 34]), nicheL = C([166, 114, 92]);
    G.bplain.walls(sxA, zRec, 154.0, zgS, 0.45, 4.35, 4, 4);                                             // west brick jamb
    G.bplain.walls(154.0, zRec, 155.9, zgS, 2.78, 4.35, 4, 4);                                           // brick wall over left door
    G.bplain.walls(155.9, zRec, 163.5, zgS, 0.45, 4.35, 4, 4);                                           // central holed brick wall
    G.bplain.walls(163.5, zRec, 165.4, zgS, 2.78, 4.35, 4, 4);                                           // brick wall over right door
    G.bplain.walls(165.4, zRec, sxB, zgS, 0.45, 4.35, 4, 4);                                             // east brick jamb
    // 3 symmetric groups (4 + 5 + 4 cols × 6 rows) of crisp small recessed square brick niches (0043@20.5s)
    for (const [xg, nc] of [[156.42, 4], [158.62, 5], [161.26, 4]]) for (let c = 0; c < nc; c++) for (let r = 0; r < 6; r++) {
      const xn = xg + c * 0.46, yn = 0.78 + r * 0.45;
      G.decal.wall(xn, zgS + 0.025, xn + 0.24, zgS + 0.025, yn, yn + 0.24, 0, 1, 0, 1, nicheD);
      G.decal2.wall(xn, zgS + 0.028, xn + 0.24, zgS + 0.028, yn, yn + 0.045, 0, 1, 0, 1, nicheL);          // sunlit inner bottom sill
    }
    // slender cream horizontal notice plaques with neat navy-blue label tags (0043@20.5s)
    const plaques = [[156.6, 1.56, 1.05], [158.5, 2.02, 1.15], [159.4, 1.12, 1.10], [160.8, 2.46, 1.05], [161.4, 1.56, 1.15], [157.3, 2.46, 0.95]];
    for (const [xp, yp, wp] of plaques) {
      G.decal2.box(xp, yp, zgS + 0.025, xp + wp, yp + 0.11, zgS + 0.055, C([232, 228, 218]), C([232, 228, 218]), false);
      G.decal2.box(xp + 0.08, yp + 0.02, zgS + 0.05, xp + 0.42, yp + 0.09, zgS + 0.065, C([34, 78, 152]), C([34, 78, 152]), false);
    }
    // Two identical dark-framed double glass doors with subtle warm interior depth & slim handles (0043@20.5s)
    const shopDoor = (xa, xb) => {
      const xm = (xa + xb) / 2;
      G.decal.wall(xa, zgS - 0.02, xb, zgS - 0.02, 0.45, 2.78, 0, 1, 0, 1, doorGl);
      G.decal2.wall(xa + 0.12, zgS - 0.015, xb - 0.12, zgS - 0.015, 0.85, 2.28, 0, 1, 0, 1, doorGlow);     // subtle warm shop interior hint
      for (const x of [xa, xm, xb]) G.decal.box(x - 0.04, 0.45, zgS - 0.04, x + 0.04, 2.78, zgS + 0.05, doorFrm, doorFrm, true);
      for (const y of [0.50, 2.34, 2.74]) G.misc.box(xa - 0.04, y - 0.035, zgS - 0.04, xb + 0.04, y + 0.035, zgS + 0.05, doorFrm, doorFrm, false);
      for (const dx of [-0.11, 0.11]) G.misc.box(xm + dx - 0.018, 1.24, zgS + 0.03, xm + dx + 0.018, 1.66, zgS + 0.075, C([204, 208, 212]), C([204, 208, 212]), false);
    };
    shopDoor(154.0, 155.9); shopDoor(163.5, 165.4);
    // Clean dark-navy signboards framed cleanly under the arch curve over both doors (0043@20.5s)
    G.misc.box(153.65, 2.82, zgS - 0.01, 156.25, 3.36, zgS + 0.09, signB, signB, false);                 // left 「启真教育超市」 signboard
    G.decal.box(153.78, 2.99, zgS + 0.085, 154.06, 3.19, zgS + 0.105, signGold, signGold, false);         // small gold wing emblem on left of board
    G.misc.box(163.55, 2.82, zgS - 0.01, 165.35, 3.36, zgS + 0.09, signB, signB, false);                 // matching navy signboard over right door
    G.decal.box(163.75, 2.99, zgS + 0.085, 164.05, 3.19, zgS + 0.105, signGold, signGold, false);         // small gold emblem on right board
    /* Symmetric 女寝入口 (公寓楼 2 east bay 143.6..152.0) & 男寝入口 (公寓楼 1 west bay 168.0..176.4, zbr20260519_0716.MP4):
       identical deeply recessed 1F dark-glass entrance lobby behind brick piers + 4 neat rows of 5 recessed small square windows above */
    const zfRec = -136.52, zf = SHOP_Z + 0.04, hedgeC = C([54, 104, 48]), hedgeT = C([68, 122, 56]);
    const dormEntry = (x0, x1, withHedges) => {
      const xi0 = x0 + 0.7, xi1 = x1 - 0.7;
      G.bplain.walls(x0, -136.6, xi0, zFront, 0, 3.65, 4, 4);                                           // west jamb pier
      G.bplain.walls(xi1, -136.6, x1, zFront, 0, 3.65, 4, 4);                                           // east jamb pier
      G.misc.bottom(xi0, -136.6, xi1, zFront, 3.65, soffit);                                            // shaded lobby ceiling (the block above has noBottom)
      G.misc.wall(xi0, zfRec, xi1, zfRec, 0.14, 3.62, 0, 1, 0, 1, C([24, 34, 40]));
      for (let k = 0; k <= 5; k++) {
        const xm = lerp(xi0, xi1, k / 5);
        G.decal.box(xm - 0.05, 0.14, zfRec - 0.04, xm + 0.05, 3.62, zfRec + 0.06, C([42, 46, 52]), C([42, 46, 52]), true);
      }
      for (const ym of [2.45, 3.55]) G.decal.box(xi0, ym - 0.05, zfRec - 0.04, xi1, ym + 0.05, zfRec + 0.06, C([42, 46, 52]), C([42, 46, 52]), false);
      G.misc.box(xi0 - 0.1, 0, -136.6, xi1 + 0.2, 0.14, zFront + 0.2, granS, granT, true);
      if (withHedges) {
        G.misc.box(x0, 0, zFront + 0.15, x0 + 5.0, 0.78, zFront + 0.95, hedgeC, hedgeT, true);
        G.misc.box(x1 - 1.4, 0, zFront + 0.15, x1 + 0.15, 0.78, zFront + 0.95, hedgeC, hedgeT, true);
      }
      for (const yw of [4.8, 8.0, 11.2, 14.4]) for (let k = 0; k < 5; k++) {
        const x = x0 + 0.7 + k * 1.48;
        G.decal.box(x - 0.05, yw - 0.05, zFront - 0.02, x + 0.65, yw + 0.67, zf, C([120, 74, 58]), C([120, 74, 58]), false);
        G.decal2.wall(x, zf + 0.01, x + 0.60, zf + 0.01, yw, yw + 0.62, 0, 1, 0, 1, doorC);
      }
    };
    dormEntry(143.6, 152.0, true);                                                                      // 女寝入口 (west of 启真教育超市)
    dormEntry(168.0, 176.4, false);                                                                     // 男寝入口 (identical design, east of 启真教育超市 / north of gateway)
    /* the covered walk (回廊) from the gateway south along the canteen annex's west wall to the canteen's west colonnade
       (0043@7–14s): red fire cabinet on the annex wall, a low wall and then a wall of small deep square windows on the west side
       all the way to the colonnade; the vending machines stand just north of its entrance, in the gateway's south bay */
    const hX0 = 163.4, hX1 = 168.0, hZ0 = ZS, hZ1 = -107.4, hY = 4.0;
    G.misc.box(hX0, hY, hZ0, hX1, hY + 0.45, hZ1, C(PAL.brick), C([92, 94, 98]), true);                      // roof slab
    G.misc.bottom(hX0, hZ0, hX1, hZ1, hY - 0.01, C([60, 62, 66]));
    for (let z = hZ0 + 0.2; z < hZ1 - 0.1; z += 0.19) G.misc.box(hX0 + 0.1, hY - 0.14, z, hX1 - 0.02, hY - 0.02, z + 0.08, C([128, 126, 122]), null, false);
    G.misc.top(hX0, hZ0, hX1, hZ1, 0.05, 1, 1, C([186, 184, 178]));
    G.bplain.walls(hX0, hZ0, hX0 + 0.3, -113.2, 0, 0.9, 4, 4); G.misc.top(hX0, hZ0, hX0 + 0.3, -113.2, 0.9, 1, 1, cap);   // low wall at first
    for (const z of [hZ0, -113.2]) G.bplain.walls(hX0, z, hX0 + 0.45, z + 0.45, 0, hY, 4, 4);
    G.punchD.wall(hX0 - 0.01, -113.2, hX0 - 0.01, hZ1, 0, hY, -113.2 / 4, hZ1 / 4, 0, hY / 4);                // then the square-window wall
    G.punch.wall(hX0 + 0.31, hZ1, hX0 + 0.31, -113.2, 0, hY, -hZ1 / 4, 113.2 / 4, 0, hY / 4);
    G.misc.top(hX0, -113.2, hX0 + 0.3, hZ1 - 0.45, hY, 1, 1, cap);
    G.bplain.walls(hX0, hZ1 - 0.45, hX0 + 0.45, hZ1, 0, hY, 4, 4);                                            // end pier at the colonnade
    /* the two vending machines (0043@15.5–19s; the user: added later — the save only has the empty bay): in the gateway's narrow
       south bay, standing side by side with their backs to a diamond brick lattice that faces the road (a twin of the fruit
       shop's across the road) and their fronts to the bay; a low brick wall closes the bay's east end towards the canteen lawn */
    const vmBody = C([96, 176, 214]), vmTop = C([232, 236, 238]), vmGlass = C([170, 210, 222]), vmDark = C([30, 34, 40]);
    G.bplain.walls(171.45, zP[4], 171.8, zP[5], 0, lintel + 0.2, 4, 4);                                       // brick jamb framing the lattice
    G.lattice.wall(171.82, zP[4] + 0.05, X1 - 0.92, zP[4] + 0.05, 0.3, lintel - 0.05, 171.82 / 1.6, (X1 - 0.92) / 1.6, 0.3 / 1.6, (lintel - 0.05) / 1.6);
    G.misc.box(171.8, lintel - 0.05, zP[4], X1 - 0.9, lintel + 0.2, zP[5], C(PAL.brick), C(PAL.cap), false);  // header over it
    G.misc.box(171.8, 0, zP[4], X1 - 0.9, 0.3, zP[4] + 0.2, C(PAL.brick), C(PAL.cap), true);                   // its brick sill
    for (const x0 of [172.3, 173.28]) {
      const x1 = x0 + 0.92, z0 = zP[4] + 0.12, z1 = z0 + 0.76;
      G.misc.box(x0, 0, z0, x1, 0.7, z1, vmBody, vmBody, true);
      G.misc.box(x0, 0.7, z0, x1, 1.92, z1, vmTop, vmTop, true);
      G.decal.wall(x0 + 0.08, z1 + 0.01, x1 - 0.3, z1 + 0.01, 0.78, 1.84, 0, 1, 0, 1, vmGlass);              // lit glass front with the drinks
      for (let r = 0; r < 4; r++) G.decal2.wall(x0 + 0.12, z1 + 0.03, x1 - 0.34, z1 + 0.03, 0.92 + r * 0.24, 0.98 + r * 0.24, 0, 1, 0, 1, C([[210, 70, 60], [60, 150, 90], [230, 200, 80], [70, 110, 190]][r]));
      G.decal.wall(x1 - 0.22, z1 + 0.01, x1 - 0.05, z1 + 0.01, 1.3, 1.62, 0, 1, 0, 1, vmDark);                 // payment screen
      G.decal.wall(x0 + 0.1, z1 + 0.01, x1 - 0.1, z1 + 0.01, 0.18, 0.42, 0, 1, 0, 1, vmDark);                  // delivery slot
    }
    G.bplain.walls(X1 - 0.45, zP[5], X1, ZS - 0.02, 0, 0.75, 4, 4); G.misc.box(X1 - 0.5, 0.75, zP[5] + 0.02, X1 + 0.05, 0.82, ZS - 0.02, cap, cap, false);   // low east wall
    G.misc.box(167.68, 0.6, -116.4, 167.98, 1.95, -115.2, C([184, 30, 28]), C([184, 30, 28]), false);         // red fire cabinet on the annex wall
    G.punchD.wall(167.99, hZ0 + 0.3, 167.99, hZ1, 0, hY, (hZ0 + 0.3) / 4, hZ1 / 4, 0, hY / 4);                 // annex west wall under the walk
    // lamp post with two heads on the paving south of the road
    const iron = C([70, 72, 78]), lampC = C([240, 240, 234]);
    G.misc.cyl(163, -121.4, 0.08, 0.08, 0, 4.6, 6, iron);
    for (const dx of [-0.55, 0.55]) { G.misc.box(163 + Math.min(0, dx), 4.5, -121.45, 163 + Math.max(0, dx), 4.58, -121.35, iron, iron, false); G.misc.cyl(163 + dx, -121.4, 0.24, 0.24, 4.3, 4.5, 8, lampC, lampC); }
    /* east of the gateway, on the canteen side of the road (DJI_20261130 0042, 0043@27–28s): a white gas-regulator cabinet with
       silver pipes on the lawn in front of the canteen annex, then the pink-walled refuse station with two dark roll-up-door bays
       facing the east road, blue wheelie bins beside it and a double run of stainless guard rails in front */
    const pinkW = C([214, 142, 130]), steelC = C([200, 204, 208]);
    G.misc.box(196.0, 0, -121.0, 198.6, 2.1, -119.5, C([236, 238, 236]), C([224, 226, 226]), true);
    for (const z of [-120.6, -119.9]) G.misc.tube([198.6, 0.9, z], [199.5, 0.9, z], 0.07, 6, steelC, true);
    G.misc.tube([199.5, 0, -120.25], [199.5, 1.25, -120.25], 0.09, 6, steelC, true);
    G.misc.box(212.8, 0, -121.4, 218.2, 3.1, -112.8, pinkW, C([168, 170, 172]), true);
    G.misc.box(212.6, 3.1, -121.6, 218.5, 3.28, -112.6, C([150, 150, 152]), C([150, 150, 152]), false);
    G.decal.walls(212.75, -121.45, 218.25, -112.75, 0, 0.32, 1, 1, C([52, 54, 60]));                              // dark plinth course (vertical skirt only)
    for (const [za, zb] of [[-120.8, -117.4], [-116.8, -113.4]]) {
      G.decal.wall(218.22, zb, 218.22, za, 0.32, 2.55, 0, 1, 0, 1, C([26, 26, 28]));                          // open bay, facing east
      G.misc.box(218.2, 2.55, za - 0.05, 218.55, 2.85, zb + 0.05, C([236, 236, 232]), C([236, 236, 232]), false); // roll-up door box
    }
    G.decal.box(218.22, 1.0, -121.2, 218.26, 1.7, -120.9, C([60, 120, 80]), null, false);                      // small green notice board
    // diamond brick lattice parapet along the north edge of the canteen annex roof (starts at y=9.0 atop north parapet)
    G.lattice.wall(211, -117.45, 168, -117.45, 9.0, 10.05, 211 / 1.6, 168 / 1.6, 9.0 / 1.6, 10.05 / 1.6);
    G.misc.box(168, 10.05, -117.6, 211, 10.25, -117.3, C(PAL.brick), C(PAL.cap), false);
    for (let x = 168.2; x < 211; x += 6.1) G.bplain.walls(x, -117.6, x + 0.45, -117.3, 9.0, 10.05, 4, 4);
    for (let k = 0; k < 3; k++) { const x = 213.4 + k * 1.0; G.misc.box(x, 0, -112.5, x + 0.72, 1.05, -111.75, C([40, 104, 178]), C([34, 88, 156]), true); }
    for (const x of [219.4, 220.3]) {
      for (const y of [0.45, 0.9]) G.misc.tube([x, y, -121.8], [x, y, -112.4], 0.03, 5, steelC, false);
      for (let z = -121.8; z <= -112.39; z += 1.175) G.misc.cyl(x, z, 0.035, 0.035, 0, 0.95, 5, steelC);
    }
  })();

  /* --- lotus-pond garden square, waterside domed pavilion (亭子) & stepped waterfront boardwalk (DJI_0001.MP4 & DJI_0132@72s):
         stone equatorial sundial, white boulder, hedges, lakeside pavilion north of the pond bridge, & stepped boardwalk --- */
  (function () {
    const stone = C([216, 214, 206]), stoneD = C([184, 182, 174]), bronze = C([58, 50, 44]), hedge = C([62, 108, 50]);
    const sx = 123.8, sz = -108.5;                                                               // exact position verified in 0062@12s & 0132@76s
    // the white marble disc standing upright on its plinth with a gilded centre (0054@27s), and a broad rough natural stone slab
    // lying in the lawn beside it (0054@29s)
    const marble = C([236, 236, 232]), marbleV = C([214, 214, 210]), gold = C([206, 160, 60]);
    G.misc.box(sx - 0.9, 0, sz - 0.6, sx + 0.9, 0.55, sz + 0.6, stoneD, stone, true);
    G.misc.tube([sx, 1.75, sz - 0.2], [sx, 1.75, sz + 0.2], 1.2, 26, marble, true);
    G.decal.tube([sx, 1.75, sz + 0.2], [sx, 1.75, sz + 0.24], 0.32, 18, gold, true);
    G.decal.tube([sx, 1.75, sz - 0.24], [sx, 1.75, sz - 0.2], 0.32, 18, gold, true);
    for (const [dx, dy] of [[-0.6, 0.4], [0.3, -0.7], [0.75, 0.55]]) G.misc.tube([sx + dx - 0.25, 1.75 + dy, sz + 0.205], [sx + dx + 0.25, 1.75 + dy + 0.1, sz + 0.205], 0.02, 4, marbleV, false);   // grey veining
    G.misc.rbox(118.0, -103.0, 2.1, 0.95, 0.0, 0.42, 0.35, C([168, 164, 154]), C([190, 186, 176]));
    G.misc.rbox(117.6, -103.2, 1.6, 0.7, 0.42, 0.62, 0.42, C([176, 172, 162]), C([198, 194, 184]));
    G.misc.box(125.2, 0, -109.2, 130.6, 0.65, -104.2, hedge, C([72, 120, 56]), true);
    G.misc.box(125.2, 0, -114.6, 130.6, 0.55, -112.2, hedge, C([72, 120, 56]), true);
    // Waterside stepped granite & timber boardwalk bordering the lotus pond (x 91.5..136, z -116.5..-93.5, DJI_0001 & DJI_0132@72s)
    const deckW = C([158, 124, 102]);
    G.misc.box(90.0, -1.35, -116.5, 93.2, -0.45, -92.5, stoneD, deckW, true);
    G.misc.box(90.0, -1.35, -94.2, 136.5, -0.45, -91.8, stoneD, deckW, true);
    for (let k = 0; k < 3; k++) {
      G.misc.box(93.2 + k * 0.55, -0.45, -115.5, 93.75 + k * 0.55, -0.35 + (k + 1) * 0.14, -95.0, stoneD, stone, true);
      G.misc.box(94.8, -0.45, -95.0 - k * 0.55, 134.5, -0.35 + (k + 1) * 0.14, -94.45 - k * 0.55, stoneD, stone, true);
    }
    // on the east edge, facing the canteen across the river, a pale stone landing steps down into the water in two broad flights
    // (0054@15s): from the square to a mid landing, then down to a long slab just above the water
    for (let k = 0; k < 3; k++) G.misc.box(136.0 + k * 0.45, -1.3, -104.6, 136.45 + k * 0.45, -0.12 - k * 0.14, -96.8, stoneD, stone, true);
    G.misc.box(137.35, -1.3, -104.6, 139.4, -0.5, -96.8, stoneD, stone, true);
    for (let k = 0; k < 2; k++) G.misc.box(139.4 + k * 0.45, -1.3, -104.6, 139.85 + k * 0.45, -0.62 - k * 0.14, -96.8, stoneD, stone, true);
    G.misc.box(140.3, -1.3, -104.0, 143.4, -0.92, -97.4, stoneD, C([206, 204, 198]), true);
    G.misc.box(136.0, -1.3, -104.9, 143.4, 0.35, -104.6, stoneD, stone, true);                            // low side cheek walls
    G.misc.box(136.0, -1.3, -96.8, 143.4, 0.35, -96.5, stoneD, stone, true);
    // Domed brick-and-stone waterside pavilion (亭子) north of the pond bridge's east abutment (DJI_0136 d136_10: warm terracotta brick-red dome!)
    const px = 93.2, pz = -126.8, pavBrick = C(PAL.brick), domeC = C([194, 142, 118]), domeD = C([166, 112, 90]);
    G.misc.box(px - 2.6, -1.45, pz - 2.6, px + 2.6, 0.35, pz + 2.6, stoneD, stone, true);
    for (const dx of [-1.85, 1.85]) for (const dz of [-1.85, 1.85]) G.misc.box(px + dx - 0.28, 0.35, pz + dz - 0.28, px + dx + 0.28, 2.85, pz + dz + 0.28, pavBrick, pavBrick, true);
    G.misc.box(px - 2.35, 2.85, pz - 2.35, px + 2.35, 3.22, pz + 2.35, pavBrick, domeD, false);
    for (let k = 0; k < 5; k++) {
      const r0 = lerp(2.25, 0.35, k / 5), r1 = lerp(2.25, 0.35, (k + 1) / 5);
      G.misc.cyl(px, pz, r0, r1, 3.22 + k * 0.42, 3.22 + (k + 1) * 0.42, 10, (k & 1) ? domeC : domeD, domeC);
    }
    for (const zc of [-24, -18.8]) {
      G.misc.box(-66.3, 0, zc - 1.6, -65.7, 3.6, zc + 1.6, stone, stone, true);
      G.misc.box(-65.7, 1.2, zc - 0.9, -65.58, 2.7, zc + 0.9, bronze, bronze, true);
    }
  })();

  /* --- South Gate (-2.8 m, DSC00298..0301, DJI_0132, DJI_0140, photos/gate.jpg):
         sleek terracotta-panel clad overhead beam (y 7.6..10.2) with a beveled diagonal west abutment and champagne-gold
         standing-seam double-slope roof; asymmetric supports (wide east-center sign pier with circular school emblem &
         vertical Chinese/English lettering + slender west-center cylindrical terracotta column + east pier against T1);
         west brick slit-window guardhouse, east dark-navy sentry tent + pedestrian turnstile canopy + SE guard pavilion,
         continuous silver vertical-picket security fence/sliding gates, and 6 brick-edged plaza tree planters --- */
  (function () {
    const terra = C([166, 102, 78]), terraD = C([138, 82, 62]), seamC = C([116, 68, 52]), soffit = C([144, 86, 66]);
    const roofG = C([224, 198, 162]), roofR = C([192, 166, 134]), steel = C([158, 164, 170]), steelD = C([116, 122, 128]);
    const navy = C([38, 60, 108]), navyL = C([50, 76, 130]), darkG = C([34, 42, 48]), plinth = C([92, 90, 88]);
    const zN = 47.2, zS = 55.7, zM = (zN + zS) / 2, yB = 7.6, yT = 10.2, yR = 10.85, xE = 41.0, xWN = -45.5, xWS = -51.2;

    // 1) Overhead cantilevered gate bridge with diagonal/beveled west end matching 日丽东路
    G.misc.quad([xWS, yB, zS], [xE, yB, zS], [xE, yT, zS], [xWS, yT, zS], null, terra);                           // south fascia
    G.misc.quad([xE, yB, zN], [xWN, yB, zN], [xWN, yT, zN], [xE, yT, zN], null, terra);                           // north fascia
    G.misc.quad([xWN, yB, zN], [xWS, yB, zS], [xWS, yT, zS], [xWN, yT, zN], null, terraD);                        // diagonal west fascia
    G.misc.quad([xWN, yB, zN], [xE, yB, zN], [xE, yB, zS], [xWS, yB, zS], null, soffit);                          // underside soffit
    // terracotta cladding horizontal & vertical joint reveals along the beam (DSC00299 — vertical-only decals, solid proud drip trim)
    G.decal.wall(xWS, zS + 0.02, xE, zS + 0.02, yB + 1.25, yB + 1.32, 0, 1, 0, 1, seamC);
    G.decal.wall(xE, zN - 0.02, xWN, zN - 0.02, yB + 1.25, yB + 1.32, 0, 1, 0, 1, seamC);
    G.misc.box(xWS, yT - 0.14, zS, xE, yT + 0.06, zS + 0.08, terraD, terraD, false);                                // top drip trim
    G.misc.box(xWN, yT - 0.14, zN - 0.08, xE, yT + 0.06, zN, terraD, terraD, false);
    for (let x = -44; x <= 40; x += 2.6) {
      G.decal2.wall(x - 0.025, zS + 0.025, x + 0.025, zS + 0.025, yB, yT - 0.14, 0, 1, 0, 1, seamC);
      G.decal2.wall(x + 0.025, zN - 0.025, x - 0.025, zN - 0.025, yB, yT - 0.14, 0, 1, 0, 1, seamC);
    }
    // champagne-gold standing-seam double-slope metal roof (DJI_0132@16s)
    const xWM = (xWN + xWS) / 2;
    G.misc.quad([xWS + 0.3, yT, zS - 0.3], [xE, yT, zS - 0.3], [xE, yR, zM], [xWM + 0.3, yR, zM], null, roofG);
    G.misc.quad([xE, yT, zN + 0.3], [xWN + 0.3, yT, zN + 0.3], [xWM + 0.3, yR, zM], [xE, yR, zM], null, roofG);
    G.misc.tri([xWN + 0.3, yT, zN + 0.3], [xWS + 0.3, yT, zS - 0.3], [xWM + 0.3, yR, zM], null, roofR);
    G.misc.box(xWM + 0.3, yR - 0.02, zM - 0.1, xE, yR + 0.08, zM + 0.1, roofR, roofR, true);
    for (let x = -44; x <= 40; x += 1.8) {
      G.misc.tube([x, yT + 0.06, zS - 0.35], [x, yR + 0.05, zM], 0.03, 4, roofR, false);
      G.misc.tube([x, yT + 0.06, zN + 0.35], [x, yR + 0.05, zM], 0.03, 4, roofR, false);
    }
    // diagonal terracotta west end abutment descending to the ground
    G.misc.quad([xWN, 0, zN], [xWS, 0, zS], [xWS, yB, zS], [xWN, yB, zN], null, terraD);
    G.misc.quad([xWS + 2.8, 0, zS], [xWN + 2.8, 0, zN], [xWN + 2.8, yB, zN], [xWS + 2.8, yB, zS], null, terra);
    G.misc.quad([xWS, 0, zS], [xWS + 2.8, 0, zS], [xWS + 2.8, yB, zS], [xWS, yB, zS], null, terra);
    G.misc.quad([xWN + 2.8, 0, zN], [xWN, 0, zN], [xWN, yB, zN], [xWN + 2.8, yB, zN], null, terra);

    // 2) Asymmetric structural supports (2024_DJI_0381/0382, DSC00299, DJI_0132):
    // Wide east-center monolithic sign pier FLUSH at zS = 55.7 rising seamlessly into the beam fascia (x 13.0..17.8, z 48.8..55.7)
    G.misc.box(12.95, 0, 48.75, 17.85, 0.24, zS + 0.04, plinth, plinth, true);
    G.misc.box(13.0, 0.24, 48.8, 17.8, yB, zS, terra, terra, true);
    for (let y = 1.1; y < yB - 0.3; y += 0.92) G.decal.walls(12.98, 48.78, 17.82, zS + 0.02, y, y + 0.04, 1, 1, seamC);
    // Circular silver/white School Emblem mounted HIGH in the flush beam fascia zone (y 8.15..9.55, z = zS + 0.09 — zero beam clip!)
    const geC = makeCanvas(256, 256); drawGateEmblem(geC);
    const geT = toTex(geC, { repeat: false }), geG = new Geo();
    geG.wall(14.7, zS + 0.09, 16.1, zS + 0.09, 8.15, 9.55, 0, 1, 0, 1);
    const geM = geG.mesh(new THREE.MeshBasicMaterial({ map: geT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), { cast: false, receive: false });
    geM.renderOrder = 2; scene.add(geM);
    // Slender west-center cylindrical terracotta column (x = -18.4, z = 51.6, r = 0.88 m) — NO lettering!
    G.misc.cyl(-18.4, 51.6, 0.96, 0.96, 0, 0.24, 18, plinth, plinth);
    G.misc.cyl(-18.4, 51.6, 0.88, 0.88, 0.24, yB, 20, terraD, terraD);
    // East end pier abutting 教学楼 1 stair tower (rises cleanly from the 1F house roof at y=3.88, east face omitted against x=41.0)
    G.misc.wallsIn(38.2, 48.8, 41.0, 54.5, 3.88, yB, 1, 1, terraD, { skip: [2] });

    // 3) West brick guardhouse on the left side, straddling inside & outside the gate (photos/gate.jpg, DSC00301):
    //    protrudes ~5.3 m south past the bridge fascia (zS = 55.7) and ~2.8 m north inside the gate (zN = 47.2) across the z = 51.8 fence line
    G.bplain.walls(-43.8, 44.4, -32.6, 61.0, 0, 4.05, 4, 4);
    G.misc.box(-44.0, 3.92, 44.2, -32.4, 4.16, 61.2, C([184, 180, 174]), C([212, 208, 200]), false);              // bright pale concrete flat roof & overhang (photos/gate.jpg)
    for (let x = -42.8; x <= -36.8; x += 1.05) G.decal.wall(x, 61.04, x + 0.42, 61.04, 0.75, 3.2, 0, 1, 0, 1, darkG); // south vertical slit windows (outside gate)
    G.decal.wall(-35.6, 61.04, -33.6, 61.04, 0, 2.6, 0, 1, 0, 1, darkG);                                           // south entry door
    G.decal.wall(-32.56, 59.5, -32.56, 53.0, 0.9, 2.9, 0, 1, 0, 1, darkG);                                         // east guard observation window (outside gate)
    G.decal.wall(-32.56, 50.6, -32.56, 45.8, 0.9, 2.9, 0, 1, 0, 1, darkG);                                         // east guard observation window (inside gate)
    G.decal.wall(-34.8, 44.36, -41.8, 44.36, 0.85, 2.85, 0, 1, 0, 1, darkG);                                       // north windows facing inside campus

    // 4) East security sentry tent, pedestrian turnstile canopy & SE 1-storey flat-roofed house beside 教学楼 1 SW stair tower (photos/gate.jpg, d2_0002@40–91s)
    G.misc.box(17.9, 0, 51.8, 20.8, 2.55, 54.4, navy, navyL, true);                                               // dark-navy sentry booth next to sign pier
    G.decal.wall(18.7, 54.43, 20.0, 54.43, 1.05, 1.95, 0, 1, 0, 1, C([170, 154, 126]));                            // small window on sentry tent
    // arched dark-navy pedestrian entry canopy over student turnstile lanes (x: 24.4..33.4)
    for (let k = 0; k < 6; k++) {
      const a0 = k / 6, a1 = (k + 1) / 6, z0c = lerp(50.4, 54.4, a0), z1c = lerp(50.4, 54.4, a1);
      const y0c = 2.45 + 0.52 * Math.sin(Math.PI * a0), y1c = 2.45 + 0.52 * Math.sin(Math.PI * a1);
      G.canopy.quad([24.4, y0c, z0c], [33.4, y0c, z0c], [33.4, y1c, z1c], [24.4, y1c, z1c], null, navyL);
    }
    for (const x of [24.5, 28.9, 33.3]) for (const z of [50.5, 54.3]) G.misc.cyl(x, z, 0.05, 0.05, 0, 2.45, 5, steelD);
    for (let x = 25.4; x <= 32.6; x += 1.4) G.misc.box(x - 0.14, 0, 51.6, x + 0.14, 1.02, 52.8, steel, steel, true); // face-recognition turnstile bollards
    // East 1-storey flat-roofed building extending from under the bridge south to align with T1's protruding SW stair tower + south glass canopy (east faces omitted against x=41.0)
    G.bplain.wallsIn(35.4, 48.0, 41.0, 65.2, 0, 3.75, 4, 4, null, { skip: [2] });
    G.misc.wallsIn(35.2, 47.8, 41.0, 65.4, 3.75, 3.88, 1, 1, C([184, 180, 174]), { skip: [2] });
    G.misc.top(35.2, 47.8, 41.0, 65.4, 3.88, 1, 1, C([138, 136, 132]));
    G.misc.bottom(35.2, 47.8, 41.0, 65.4, 3.75, C([184, 180, 174]));
    G.decal.wall(35.36, 56.5, 35.36, 63.8, 0.85, 2.9, 0, 1, 0, 1, darkG);                                          // west glazing facing plaza
    G.decal.wall(36.0, 65.24, 40.4, 65.24, 0.2, 3.1, 0, 1, 0, 1, darkG);                                           // south glazed entrance beside 车入口
    G.misc.box(35.6, 3.55, 65.2, 40.8, 3.72, 67.5, steelD, C([136, 168, 176]), false);                            // cantilevered south glass canopy (d2_0002@91s)

    // 5) Continuous silver vertical-picket security fence & electric sliding gates (z = 51.8, DSC00299/301)
    const picketRun = (xa, xb, h) => {
      for (let x = xa + 0.25; x < xb - 0.15; x += 0.42) G.misc.box(x - 0.03, 0.08, 51.75, x + 0.03, h, 51.85, steel, null, true);
      for (const y of [0.16, h * 0.52, h - 0.06]) G.misc.box(xa, y, 51.73, xb, y + 0.08, 51.87, steel, steel, false);
      for (const x of [xa, xb]) G.misc.box(x - 0.08, 0, 51.68, x + 0.08, h + 0.12, 51.92, steelD, steelD, true);
    };
    picketRun(-32.6, -19.3, 2.35);                                                                                // west section (flush with protruding guardhouse)
    picketRun(-17.5, -2.2, 2.35); picketRun(-2.2, 13.0, 2.35);                                                    // central sliding gates
    picketRun(20.8, 24.4, 2.35); picketRun(33.4, 35.4, 2.35);                                                     // east pedestrian wings

    // 6) 6 brick-edged square tree planters lining the South Plaza walkways (DJI_0132@16s, photos/gate.jpg)
    const soil = C([78, 106, 56]);
    for (const x of [-20.5, 22.5]) for (const z of [66, 77, 88]) {
      G.misc.gridBlock([x - 1.25, x - 1.0, x + 1.0, x + 1.25], [z - 1.25, z - 1.0, z + 1.0, z + 1.25], 0, 0.48, C(PAL.brick), (i, j) => (i === 1 && j === 1) ? soil : C(PAL.cap));
    }
  })();

  /* --- Gymnasium / 体育中心 (-3.2 m, DJI_0137, DJI_0138, 8K 0059, photos/gym.jpg, photos/teach.jpg):
         1) 45° beveled terracotta-brick undersides below both cantilevered halls (y 4.6..7.4);
         2) continuous elevated granite podium promenade (y = 4.6 m) wrapping west, south, central courtyard & east landing;
         3) East Grand Stepped Granite Plaza (x 294.5..313.5, 16 wide steps) cut by 3 brick-walled sunken staircases
            (including the dramatic NE angled retaining wall descending into the recessed 1F east entrance);
         4) South Riverside Promenade with SW & SE sweeping exterior ramp-staircases and a small waterfront brick landing;
         5) Central Open Courtyard between West & East Halls: 2 sunken landscaped lightwells, diagonal elevated skybridge,
            courtyard stairs, and West Hall's 3F glass curtain wall lobby;
         6) North exterior staircase (rising along East Hall north face) + recessed 1F glazed lobbies & double doors,
            and West terrace with NW wide exterior granite steps descending to the campus road --- */
  (function () {
    const terra = C(TERRA), terraD = C(shade(TERRA, -0.12)), capC = C(PAL.cap);
    const granT = C([216, 214, 208]), granM = C([198, 196, 190]), granS = C([166, 164, 158]), darkP = C([94, 96, 100]);
    const glDark = C([34, 48, 58]), railG = C([158, 190, 194]), steel = C([202, 206, 210]), frame = C([214, 218, 220]);
    const yP = 4.6, yH = 7.4;

    // 1) Beveled trapezoidal terracotta undersides (connecting 1F plinth y=4.6 to cantilevered hall y=7.4)
    const bevel = (xi0, zi0, xi1, zi1, xo0, zo0, xo1, zo1) => {
      G.misc.quad([xi0, yP, zi1], [xi1, yP, zi1], [xo1, yH, zo1], [xo0, yH, zo1], null, terra);                   // south chamfer
      G.misc.quad([xi1, yP, zi0], [xi0, yP, zi0], [xo0, yH, zo0], [xo1, yH, zo0], null, terra);                   // north chamfer
      if (xo1 > xi1 + 0.05) G.misc.quad([xi1, yP, zi1], [xi1, yP, zi0], [xo1, yH, zo0], [xo1, yH, zo1], null, terraD); // east chamfer
      if (xi0 > xo0 + 0.05) G.misc.quad([xi0, yP, zi0], [xi0, yP, zi1], [xo0, yH, zo1], [xo0, yH, zo0], null, terraD); // west chamfer
    };
    bevel(171.2, -33.8, 211.5, 4.1, 168.4, -36.2, 211.5, 6.3);                                                    // West Hall cantilevered hull
    bevel(223.8, -33.8, 286.2, 4.1, 223.8, -36.2, 286.2, 6.3);                                                    // East Hall cantilevered hull (north & south)
    // East end: the grand stair climbs INTO a recess under the cantilever (0048@27–81s & MC sections) — a full-height glass storey
    // (y 4.6..9.4) set back at x 286.2, and a sloping terracotta soffit rising from the glass head to the outer edge (y 12.0 at x 295.5)
    {
      const xF = 286.2, xO = 295.5, yG = 9.4, yO = 12.0, zN = -36.2, zS = 6.3;
      G.misc.quad([xF, yG, zN], [xO, yO, zN], [xO, yO, zS], [xF, yG, zS], null, terraD);                          // sloping soffit
      G.terra.tri([xF, yG, zN], [xF, yO, zN], [xO, yO, zN], [-xF / 4, yG / 4, -xF / 4, yO / 4, -xO / 4, yO / 4]);     // the wedge's north side
      G.terra.tri([xF, yG, zS], [xO, yO, zS], [xF, yO, zS], [xF / 4, yG / 4, xO / 4, yO / 4, xF / 4, yO / 4]);        // and south side
      G.misc.wall(xF + 0.07, 4.1, xF + 0.07, -33.8, yP, 7.4, 0, 1, 0, 1, glDark);                                   // the recessed glass storey
      G.misc.wall(xF + 0.07, zS, xF + 0.07, zN, 7.4, yG, 0, 1, 0, 1, glDark);
      for (let z = -33.8; z <= 4.11; z += 2.65) G.misc.box(xF + 0.07, yP, z - 0.05, xF + 0.15, yG, z + 0.05, frame, frame, true);
      for (const y of [7.4, yG - 0.06]) G.misc.box(xF + 0.07, y - 0.06, -33.8, xF + 0.13, y + 0.06, 4.1, frame, frame, false);
      G.decal.wall(xF + 0.09, -7.9, xF + 0.09, -13.2, yP, yP + 2.6, 0, 1, 0, 1, C([22, 30, 36]));                   // the doors onto the landing
    }

    // Helper: glazed glass railing along a polyline at height y0
    const gRail = (pts, y0, h) => {
      h = h || 1.05;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        G.misc.wall(a[0], a[1], b[0], b[1], y0, y0 + h, 0, 1, 0, 1, railG);
        G.misc.wall(b[0], b[1], a[0], a[1], y0, y0 + h, 0, 1, 0, 1, railG);
        G.misc.tube([a[0], y0 + h + 0.03, a[1]], [b[0], y0 + h + 0.03, b[1]], 0.035, 4, steel, false);
      }
    };
    // Helper: recessed glass entrance doors along north/east 1F plinths
    const gymDoors = (xa, xb, z, outZ) => {
      const yd = 3.2, zd = z + outZ * 0.08;
      if (outZ < 0) G.misc.wall(xb, zd, xa, zd, 0, yd, 0, 1, 0, 1, glDark); else G.misc.wall(xa, zd, xb, zd, 0, yd, 0, 1, 0, 1, glDark);
      const n = Math.max(2, Math.round((xb - xa) / 2.0));
      const fzA = Math.min(zd, zd + outZ * 0.06), fzB = Math.max(zd, zd + outZ * 0.06);
      const lzA = Math.min(zd, zd + outZ * 0.045), lzB = Math.max(zd, zd + outZ * 0.045);
      for (let k = 0; k <= n; k++) { const x = lerp(xa, xb, k / n); G.misc.box(x - 0.045, 0, fzA, x + 0.045, yd, fzB, frame, frame, true); }
      G.misc.box(xa - 0.05, yd - 0.06, lzA, xb + 0.05, yd + 0.06, lzB, frame, frame, false);
    };
    gymDoors(178, 204, -33.8, -1); gymDoors(230, 260, -33.8, -1); gymDoors(272, 285, -33.8, -1);                  // north 1F shaded lobby entrances

    // 2) Continuous elevated granite podium decks (y = 4.6 m): West promenade, South riverside promenade, East upper landing
    // West terrace (x 160.5..171.2, z -36.2..12.2): solid brick riverside base + flush dark service lane + pale granite outer border
    G.bplain.walls(160.5, -36.2, 171.2, 12.2, 0, yP, 4, 4);
    const wxG = [160.5, 163.5, 168.5, 171.2], wzG = [-36.2, -33.5, 6.0, 12.2];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) G.misc.top(wxG[i], wzG[j], wxG[i + 1], wzG[j + 1], yP, 1, 1, (i === 1 && j === 1) ? darkP : granT);
    G.bplain.walls(160.5, -36.2, 161.0, 12.2, yP, yP + 0.85, 4, 4); G.misc.top(160.5, -36.2, 161.0, 12.2, yP + 0.85, 1, 1, capC);
    // NW wide exterior granite stairs descending from west podium (y=4.6) northward to campus road (y=0)
    for (let k = 0; k < 12; k++) {
      const zb = lerp(-36.2, -41.4, k / 12), za = lerp(-36.2, -41.4, (k + 1) / 12), y = lerp(yP, 0, (k + 1) / 12);
      G.misc.box(160.8, 0, za, 168.4, Math.max(0.15, y), zb, granS, (k & 1) ? granT : granM, true);
    }
    G.bplain.walls(160.5, -41.4, 160.95, -36.2, 0, yP + 0.4, 4, 4);

    // Helper: smooth continuous sloped brick parapet / retaining wall between (x0, y0) and (x1, y1), thickness z0..z1
    const slopedWall = (x0, y0Bot, y0Top, x1, y1Bot, y1Top, z0, z1, sideC, topC) => {
      const lx = Math.min(x0, x1), rx = Math.max(x0, x1);
      const lBot = x0 <= x1 ? y0Bot : y1Bot, rBot = x0 <= x1 ? y1Bot : y0Bot;
      const lTop = x0 <= x1 ? y0Top : y1Top, rTop = x0 <= x1 ? y1Top : y0Top;
      G.misc.quad([lx, lBot, z1], [rx, rBot, z1], [rx, rTop, z1], [lx, lTop, z1], null, sideC);                     // south face
      G.misc.quad([rx, rBot, z0], [lx, lBot, z0], [lx, lTop, z0], [rx, rTop, z0], null, sideC);                     // north face
      G.misc.quad([lx, lTop, z1], [rx, rTop, z1], [rx, rTop, z0], [lx, lTop, z0], null, topC);                      // smooth sloped top coping
      G.misc.quad([lx, lBot, z0], [lx, lBot, z1], [lx, lTop, z1], [lx, lTop, z0], null, sideC);                     // west end
      G.misc.quad([rx, rBot, z1], [rx, rBot, z0], [rx, rTop, z0], [rx, rTop, z1], null, sideC);                     // east end
    };

    // South riverside promenade (x 171.2..294.5, z 4.1..12.2, y = 4.6 m)
    // its east end runs into the landing deck below (x 286.2..294.5, z ..11.8): the end wall only where the deck leaves it
    // showing, flush with the deck's face (it used to stand 2 cm behind that face all the way along and flicker against it)
    G.bplain.wall(171.2, 12.2, 294.5, 12.2, 0, yP, 0, (294.5 - 171.2) / 4, 0, yP / 4);                         // south brick fascia, one piece
    G.bplain.wall(294.5, 4.1, 171.2, 4.1, 0, yP, 0, (294.5 - 171.2) / 4, 0, yP / 4);                           // runs on inside the deck, as it always did
    G.bplain.wall(171.2, 4.1, 171.2, 12.2, 0, yP, 0, 8.1 / 4, 0, yP / 4);
    G.bplain.wall(294.5, 12.2, 294.5, 4.1, 0, yP, 0, 8.1 / 4, 0, yP / 4);
    G.misc.top(171.2, 4.1, 294.5, 12.2, yP, 1, 1, granT);
    // Parapet along south podium with OPEN entrance gaps cleanly feeding the SW (206..210) & SE (238..242) ramp-stairs!
    for (const [xa, xb] of [[160.5, 206.0], [210.0, 238.0], [242.0, 294.5]]) {
      G.bplain.walls(xa, 11.75, xb, 12.2, yP, yP + 0.9, 4, 4);
      G.misc.top(xa, 11.75, xb, 12.2, yP + 0.9, 1, 1, capC);
      gRail([[xa + 0.1, 11.7], [xb - 0.1, 11.7]], yP + 0.9, 0.35);
    }
    // SW & SE sweeping exterior ramp-staircases along south promenade (SOLID to ground y=0, ZERO floating landings, smooth sloped brick parapets; DJI_0138@20s/26s)
    const rampStair = (xLand0, xLand1, xStart, xEnd, z0, z1, n) => {
      // Solid masonry-backed top landing connecting flush into the south podium gap (y 0..yP)
      G.bplain.walls(xLand0, z0, xLand1, z1, 0, yP, 4, 4);
      G.misc.top(xLand0, z0, xLand1, z1, yP, 1, 1, granT);
      G.bplain.walls(xLand0, z1 - 0.42, xLand1, z1, yP, yP + 0.92, 4, 4);
      G.misc.top(xLand0, z1 - 0.42, xLand1, z1, yP + 0.92, 1, 1, capC);
      const xOuter = xStart === xLand0 ? xLand1 : xLand0;
      G.bplain.walls(xOuter - (xStart === xLand0 ? 0.42 : 0), z0, xOuter + (xStart === xLand0 ? 0 : 0.42), z1, yP, yP + 0.92, 4, 4);
      G.misc.top(xOuter - (xStart === xLand0 ? 0.42 : 0), z0, xOuter + (xStart === xLand0 ? 0 : 0.42), z1, yP + 0.92, 1, 1, capC);
      for (let k = 0; k < n; k++) {
        const xa = lerp(xStart, xEnd, k / n), xb = lerp(xStart, xEnd, (k + 1) / n), y = lerp(yP, 0, (k + 1) / n);
        G.misc.box(Math.min(xa, xb), 0, z0, Math.max(xa, xb), Math.max(0.14, y), z1 - 0.42, granS, (k & 1) ? granT : granM, true);
      }
      // Smooth continuous sloped terracotta parapet wall running down to ground along outer south edge
      slopedWall(xStart, 0, yP + 0.92, xEnd, 0, 0.92, z1 - 0.42, z1, terra, capC);
    };
    rampStair(206.0, 210.0, 206.0, 164.0, 12.2, 15.6, 22);                                                         // SW sweeping stair/ramp
    rampStair(238.0, 242.0, 242.0, 294.5, 12.2, 15.6, 24);                                                         // SE sweeping stair/ramp meeting East Plaza
    // small riverside brick-stepped viewing landing at the canal edge cleanly between both ramp-stairs (DJI_0138@20.6s & DJI_0132@88s)
    for (let k = 0; k < 5; k++) G.misc.box(223.5, 0, 12.2 + k * 0.85, 231.5, 1.8 - k * 0.34, 13.05 + k * 0.85, terraD, terra, true);

    // 3) Central Open Courtyard, 2 Sunken Lightwells, Diagonal Skybridge & West Hall 3F Glass Lobby (DJI_0138@30.1s, DJI_0132@85s)
    // North courtyard portal bridge (y=4.6, open ground pass-through below) & south courtyard deck
    G.misc.box(211.5, yP - 0.55, -36.2, 223.8, yP, -29.2, terraD, granT, false);
    G.bplain.walls(211.5, -36.2, 213.4, -33.2, 0, yP - 0.55, 4, 4); G.bplain.walls(221.9, -36.2, 223.8, -33.2, 0, yP - 0.55, 4, 4);
    gRail([[211.6, -36.05], [223.7, -36.05]], yP, 1.05);                                                       // glass railing on the 2F bridge (0045)
    G.misc.box(211.5, yP - 0.55, 0.2, 223.8, yP, 4.1, terraD, granT, false);
    // Diagonal elevated skybridge spanning the central courtyard between West & East Halls (DJI_0138@30.1s)
    const bdA = [211.5, -13.0], bdB = [223.8, -16.8], bdC = [223.8, -10.8], bdD = [211.5, -7.0];
    G.misc.quad([bdD[0], yP, bdD[1]], [bdC[0], yP, bdC[1]], [bdB[0], yP, bdB[1]], [bdA[0], yP, bdA[1]], null, granT);
    G.misc.quad([bdA[0], yP - 0.5, bdA[1]], [bdB[0], yP - 0.5, bdB[1]], [bdC[0], yP - 0.5, bdC[1]], [bdD[0], yP - 0.5, bdD[1]], null, terraD);
    G.misc.wall(bdA[0], bdA[1], bdB[0], bdB[1], yP - 0.5, yP, 0, 1, 0, 1, terra); G.misc.wall(bdC[0], bdC[1], bdD[0], bdD[1], yP - 0.5, yP, 0, 1, 0, 1, terra);
    gRail([bdA, bdB], yP, 1.05); gRail([bdD, bdC], yP, 1.05);
    // Sunken central atrium dark reflecting water basins bordered by pale stone curbs (04_gym_egate.jpg & MC archive)
    const poolRim = C([184, 182, 176]), poolWater = C([30, 50, 54]);
    G.misc.top(212.2, -29.0, 223.1, -16.8, 0.08, 1, 1, poolRim);
    G.misc.top(212.2, -7.0, 223.1, 0.0, 0.08, 1, 1, poolRim);
    G.misc.box(213.4, 0.08, -27.6, 221.9, 0.34, -18.2, granS, poolWater, true);
    G.misc.box(213.4, 0.08, -6.0, 221.9, 0.34, -0.9, granS, poolWater, true);
    gRail([[212.0, -29.2], [223.3, -29.2]], yP, 1.05); gRail([[212.0, 0.2], [223.3, 0.2]], yP, 1.05);
    for (let k = 0; k < 10; k++) {                                                                                // courtyard stairs descending north to ground
      const za = lerp(-29.2, -23.5, k / 10), zb = lerp(-29.2, -23.5, (k + 1) / 10), y = lerp(yP, 0.08, (k + 1) / 10);
      G.misc.box(212.0, 0, za, 214.0, Math.max(0.15, y), zb, granS, granM, true);
    }
    // White structural columns framing the West Hall's 3F glass curtain wall lobby (DJI_0138@20.6s/26.9s)
    for (const z of [-28.5, -20.5, -12.5, -4.5]) G.misc.cyl(212.1, z, 0.34, 0.34, 0, 16.5, 8, C([222, 224, 226]));

    // 4) EAST GRAND STEPPED GRANITE PLAZA & 3 SUNKEN BRICK STAIR SLOTS (x 286.2..314.0, z -36.2..12.2, DJI_0137 & DJI_0044@68s)
    // Upper east landing deck beneath cantilevered overhang (x 286.2..294.5, y = 4.6; stops flush at south promenade z = 4.1)
    G.misc.box(286.2, 0, -26.5, 294.5, yP, 4.1, granS, granT, true);
    // Broad grand cascade of 16 granite steps descending eastward from x=294.5 (y=4.6) to x=313.5 (y=0), cleanly split around Slot B & C cheek walls
    const nE = 16;
    for (let k = 0; k < nE; k++) {
      const xa = lerp(294.5, 313.5, k / nE), xb = lerp(294.5, 313.5, (k + 1) / nE), y = lerp(yP, 0, (k + 1) / nE);
      const col = (k % 4 === 0) ? granM : granT;
      const xCuts = [xa, xb];
      for (const xc of [296.12, 299.12, 303.8, 307.2]) if (xc > xa + 1e-4 && xc < xb - 1e-4) xCuts.push(xc);
      xCuts.sort((a, b) => a - b);
      for (let s = 0; s + 1 < xCuts.length; s++) {
        const x0 = xCuts[s], x1 = xCuts[s + 1], xm = (x0 + x1) / 2;
        const inB = xm > 296.12 && xm < 303.8, inC = xm > 299.12 && xm < 307.2;
        const zSpans = [[-26.5, inB ? -18.52 : -18.2], [inB ? -12.88 : -13.2, inC ? -5.92 : -5.6], [inC ? -0.28 : -0.6, 11.75]];
        if (!inB) zSpans.push([-18.2, -13.2]);
        if (!inC) zSpans.push([-5.6, -0.6]);
        for (const [za, zb] of zSpans) G.misc.box(x0, 0, za, x1, Math.max(0.14, y), zb, granS, col, true);
      }
    }
    // Smooth sloped brick cheek wall framing the south edge of East Grand Steps flush with SE ramp-stair & south podium
    slopedWall(294.5, 0, yP + 0.9, 313.5, 0, 0.45, 11.75, 12.2, terra, capC);
    // Slot A: Smooth sloped north brick retaining wing wall + recessed sunken stair flight descending to 1F NE door (DJI_0044@68s)
    slopedWall(286.2, 0, yP + 0.85, 313.5, 0, 0.45, -36.2, -35.5, terra, capC);
    slopedWall(286.2, 0, yP + 0.95, 313.5, 0, 0.55, -27.2, -26.5, terra, capC);
    G.misc.top(286.2, -35.5, 313.5, -27.2, 0.06, 1, 1, granM);
    for (let k = 0; k < 8; k++) {
      const xa = lerp(296.0, 309.5, k / 8), xb = lerp(296.0, 309.5, (k + 1) / 8), y = lerp(0.12, 1.9, (k + 1) / 8);
      G.misc.box(xa, 0, -35.3, xb, y, -31.2, granS, granT, true);
    }
    G.misc.wall(286.3, -27.5, 286.3, -34.2, 0, 3.6, 0, 1, 0, 1, glDark);
    G.misc.box(286.24, 3.55, -34.4, 286.4, 3.7, -27.3, frame, frame, false);

    // Slot B & Slot C: brick-parapet framed sunken stairwells recessed cleanly into the grand east cascade (DJI_0044@68s)
    // sloped glass balustrade with a steel handrail along the top of a sloped wall (0048@37–59s: terracotta walls topped by glass)
    const gRailS = (x0, y0, x1, y1, z, h) => {
      G.misc.quad([x0, y0, z], [x1, y1, z], [x1, y1 + h, z], [x0, y0 + h, z], null, railG); G.misc.quad([x1, y1, z], [x0, y0, z], [x0, y0 + h, z], [x1, y1 + h, z], null, railG);
      G.misc.tube([x0, y0 + h + 0.03, z], [x1, y1 + h + 0.03, z], 0.035, 4, steel, false);
    };
    gRailS(286.2, yP + 0.85, 313.5, 0.45, -35.85, 0.95); gRailS(286.2, yP + 0.95, 313.5, 0.55, -26.85, 0.95);
    const sunkenSlot = (x0, x1, z0, z1) => {
      const yTop = yP * (1 - (x0 - 294.5) / (313.5 - 294.5)), yBot = Math.max(0.2, yP * (1 - (x1 - 294.5) / (313.5 - 294.5)));
      G.misc.box(x0 - 0.38, 0, z0 - 0.32, x0, yTop + 0.95, z1 + 0.32, terra, capC, true);
      slopedWall(x0, 0, yTop + 0.85, x1, 0, yBot + 0.85, z0 - 0.32, z0, terra, capC);
      slopedWall(x0, 0, yTop + 0.85, x1, 0, yBot + 0.85, z1, z1 + 0.32, terra, capC);
      gRailS(x0, yTop + 0.85, x1, yBot + 0.85, z0 - 0.16, 0.95); gRailS(x0, yTop + 0.85, x1, yBot + 0.85, z1 + 0.16, 0.95);
      gRail([[x0 - 0.19, z0 - 0.3], [x0 - 0.19, z1 + 0.3]], yTop + 0.95, 0.95);
      for (let k = 0; k < 7; k++) {
        const xa = lerp(x0, x1, k / 7), xb = lerp(x0, x1, (k + 1) / 7), y = lerp(yBot + 0.1, yTop - 0.35, 1 - (k + 1) / 7);
        G.misc.box(xa, 0, z0, xb, Math.max(0.14, y), z1, granS, granM, true);
      }
    };
    sunkenSlot(296.5, 303.8, -18.2, -13.2);
    sunkenSlot(299.5, 307.2, -5.6, -0.6);

    // 5) Continuous North Elevated Podium along East Hall north facade (x 223.8..258.5) connecting cleanly to the central
    //    courtyard bridge + smooth sloped exterior staircase descending eastward to ground (x 258.5..282.5; crop59_gym!)
    G.misc.top(223.8, -35.75, 258.5, -33.8, yP, 1, 1, granT);
    for (const [bx0, bx1, skip] of [[223.8, 233.5, [2]], [234.6, 245.5, [2, 3]], [246.6, 257.2, [2, 3]], [258.3, 258.5, [3]]]) {
      G.misc.wallsIn(bx0, -36.2, bx1, -33.8, yP - 0.55, yP, 1, 1, terraD, { skip });
      G.misc.bottom(bx0, -36.2, bx1, -33.8, yP - 0.55, terraD);
    }
    G.bplain.walls(223.8, -36.2, 258.5, -35.75, yP, yP + 1.0, 4, 4);
    G.misc.top(223.8, -36.2, 258.5, -35.75, yP + 1.0, 1, 1, capC);
    for (const px of [233.5, 245.5, 257.2]) G.bplain.wallsAt(px, -36.2, px + 1.1, -33.8, [0, yP - 0.55, yP], 4, 4);
    for (let k = 0; k < 14; k++) {
      const xa = lerp(258.5, 282.5, k / 14), xb = lerp(258.5, 282.5, (k + 1) / 14), y = lerp(yP, 0, (k + 1) / 14);
      G.misc.box(xa, 0, -35.75, xb, Math.max(0.14, y), -33.85, granS, (k & 1) ? granT : granM, true);
    }
    slopedWall(258.5, 0, yP + 1.0, 282.5, 0, 0.95, -36.2, -35.75, terra, capC);
    // 6) stainless-steel figure sculptures on stone plinths along the road north of the halls, under ginkgo trees (0045, 0046, 0047)
    const stl = C([198, 180, 156]), stlD = C([156, 138, 116]), plC = C([182, 182, 180]), plT = C([204, 204, 202]);   // warm champagne steel (0047@1/21s)
    const statue = (x, z, pose) => {
      G.misc.box(x - 0.7, 0, z - 0.7, x + 0.7, 0.5, z + 0.7, plC, plT, true);
      const yb = 0.5, hip = yb + 1.0, sh = yb + 1.62, sx = pose === 2 ? 0.28 : 0.16;
      G.misc.tube([x - 0.12, hip, z], [x - sx, yb + 0.04, z + (pose === 2 ? 0.22 : 0)], 0.085, 5, stl, true);
      G.misc.tube([x + 0.12, hip, z], [x + sx, yb + 0.04, z - (pose === 2 ? 0.22 : 0)], 0.085, 5, stl, true);
      G.misc.rbox(x, z, 0.2, 0.13, hip - 0.08, sh + 0.04, 0.3 * pose, stlD, stl);                       // faceted torso
      G.misc.rbox(x, z, 0.11, 0.12, sh + 0.12, sh + 0.42, 0.2, stl, stl);                                // head
      const arms = pose === 0 ? [[-0.55, 0.5], [0.45, -0.35]] : pose === 1 ? [[-0.75, 0.05], [0.75, 0.05]] : [[-0.35, -0.45], [0.5, 0.25]];
      for (const [dx, dy] of arms) G.misc.tube([x + Math.sign(dx) * 0.2, sh, z], [x + dx, sh + dy, z + 0.12], 0.06, 5, stl, true);
      if (pose === 1) G.misc.box(x + 0.55, sh - 0.12, z + 0.02, x + 0.85, sh + 0.25, z + 0.24, stlD, stl, true);   // a folded book in one hand
    };
    [[176.5, 0], [189.5, 1], [202.0, 2], [229.0, 1], [242.5, 0], [255.5, 2]].forEach(([x, p]) => statue(x, -38.5, p));
  })();

  /* --- stadium west grandstand / 主席台 (DJI_0055, DJI_0062, DJI_0138@36.4s):
         ALL THREE SECTIONS ARE CONNECTED CONTINUOUSLY:
         - North wing (-184..-158), Center 主席台 (-152..-125, taller), South wing (-119..-93), linked by two
           6 m brick bridge/pass-through galleries (-158..-152 and -125..-119) with ground walk-throughs and
           slanted white connecting membrane canopies linking the center canopy down to both wings;
         - 3 wide white membrane vaults per section (9 total + 2 slanted links) with tall steel masts & stays;
         - Back (west) facade accurately matches 0062 & 0138 (NO generic arcade arches!):
             * Center 主席台 back: 3 wide low segmental brick arches at ground + 9 tall narrow vertical slit windows above;
             * North & south wing backs: solid brick with lower row of narrow vertical slit windows + outer-end doorways --- */
  (function () {
    const xF = 284.2, xB = 273.4, xo = 271.4, steel = C([226, 228, 230]), capC = C(PAL.cap);
    const seat = C([226, 208, 196]), riser = C([194, 176, 166]), dark = C([38, 34, 34]), glC = C([36, 46, 56]);
    const soff = C([140, 128, 122]), banner = C([178, 36, 34]), cloth = C([166, 28, 32]);

    const buildSection = (z0, z1, o) => {
      const H = o.back, yF = o.yF, yB = o.yB;
      // front brick podium wall facing the track (+x)
      G.bplain.wall(xF, z1, xF, z0, 0, yF, 0, (z1 - z0) / 4, 0, yF / 4);
      G.misc.top(xF - 0.32, z0, xF, z1, yF + 0.04, 1, 1, capC);
      if (o.banner) G.decal.wall(xF + 0.04, z1 - 3.5, xF + 0.04, z0 + 3.5, yF - 0.72, yF - 0.14, 0, 1, 0, 1, banner);
      // tiered seating or wider ceremonial rostrum terraces
      const n = o.tiers;
      for (let k = 0; k < n; k++) {
        const xa = xF + (xB - xF) * k / n, xb = xF + (xB - xF) * (k + 1) / n;
        const y = yF + (yB - yF) * k / n, y2 = yF + (yB - yF) * (k + 1) / n;
        G.misc.top(xb, z0, xa, z1, y, 1, 1, seat);
        G.misc.wall(xb, z1, xb, z0, y, y2, 0, 1, 0, 1, riser);
      }
      if (o.rostrum) {
        // ceremonial crimson-draped leadership table on center 主席台 (DJI_0055@12s)
        const ym = lerp(yF, yB, 0.35);
        G.misc.box(279.6, ym, -143.5, 280.9, ym + 0.85, -133.5, cloth, cloth, true);
        // recessed dark VIP room openings along rear concourse wall behind the 主席台
        for (const [za, zb] of [[-148.5, -144.0], [-141.5, -135.5], [-133.0, -128.5]]) G.decal.wall(xB + 0.04, zb, xB + 0.04, za, yB, yB + 2.9, 0, 1, 0, 1, glC);
      }
      // rear brick building behind top tier (x: xo..xB, y: 0..H)
      G.misc.top(xo, z0, xB, z1, H, 1, 1, capC);
      G.bplain.wall(xB, z1, xB, z0, yB, H, 0, (z1 - z0) / 4, yB / 4, H / 4);                                     // east wall facing track
      G.bplain.wall(xB, z0, xo, z0, 0, H, 0, 0.5, 0, H / 4); G.bplain.wall(xo, z1, xB, z1, 0, H, 0, 0.5, 0, H / 4);
      // cheek side walls enclosing the seating tiers
      for (const z of [z0, z1]) {
        const s = z === z0 ? -1 : 1, zz = z + s * 0.01;
        const a = [xF, 0, zz], b = [xB, 0, zz], c = [xB, yB + 1.0, zz], d = [xF, yF + 0.9, zz];
        if (s > 0) G.bplain.quad(b, a, d, c, [0, 0, 3, 0, 3, 0.6, 0, 1.8]); else G.bplain.quad(a, b, c, d, [0, 0, 3, 0, 3, 1.8, 0, 0.6]);
      }

      // ACCURATE BACK (WEST) FACADE at x = xo (facing -x toward basketball courts; DJI_0062 & DJI_0138@36.4s)
      if (o.rostrum) {
        // Center 主席台: 3 wide low segmental brick arches at ground (y 0..4.0) + 9 tall narrow vertical slit windows above (y 5.0..8.1)
        const piers = [[z0, z0 + 1.35], [-143.7, -142.3], [-134.7, -133.3], [z1 - 1.35, z1]];
        const arches = [[z0 + 1.35, -143.7], [-142.3, -134.7], [-133.3, z1 - 1.35]];
        for (const [za, zb] of piers) G.bplain.wall(xo, za, xo, zb, 0, H, za / 4, zb / 4, 0, H / 4);
        for (const [za, zb] of arches) {
          const segA = 10, yA = u => 2.55 + 1.45 * Math.sin(Math.PI * u);
          for (let j = 0; j < segA; j++) {
            const u0 = j / segA, u1 = (j + 1) / segA, zA = lerp(za, zb, u0), zB = lerp(za, zb, u1), ya = yA(u0), yb = yA(u1);
            G.bplain.quad([xo, ya, zA], [xo, yb, zB], [xo, H, zB], [xo, H, zA], [zA / 4, ya / 4, zB / 4, yb / 4, zB / 4, H / 4, zA / 4, H / 4]);
            G.misc.quad([xo, ya, zA], [xB - 0.1, ya, zA], [xB - 0.1, yb, zB], [xo, yb, zB], null, soff);
          }
          // dark recessed arched undercroft shadow wall behind each arch
          G.misc.wall(xB - 0.15, za, xB - 0.15, zb, 0, 4.1, 0, 1, 0, 1, dark);
          G.misc.wall(xo, za, xB - 0.15, za, 0, 2.6, 0, 1, 0, 1, soff); G.misc.wall(xB - 0.15, zb, xo, zb, 0, 2.6, 0, 1, 0, 1, soff);
        }
        // 9 tall vertical slit windows on the 2nd floor of the center back facade (3 above each arch)
        for (let k = 0; k < 9; k++) {
          const zc = lerp(z0 + 2.4, z1 - 2.4, k / 8);
          G.decal.wall(xo - 0.04, zc - 0.42, xo - 0.04, zc + 0.42, 5.0, 8.15, 0, 1, 0, 1, glC);
        }
      } else {
        // North & South wing backs: solid red brick wall with lower row of narrow vertical slit windows + outer-end door (NO arches!)
        G.bplain.wall(xo, z0, xo, z1, 0, H, 0, (z1 - z0) / 4, 0, H / 4);
        const zDoor = o.endDoor === 'n' ? z0 + 2.2 : z1 - 2.2;
        G.decal.wall(xo - 0.04, zDoor - 0.95, xo - 0.04, zDoor + 0.95, 0, 2.85, 0, 1, 0, 1, dark);
        const s0 = o.endDoor === 'n' ? z0 + 5.0 : z0 + 1.8, s1 = o.endDoor === 'n' ? z1 - 1.8 : z1 - 5.0;
        for (let k = 0; k < 10; k++) {
          const zc = lerp(s0, s1, k / 9);
          G.decal.wall(xo - 0.04, zc - 0.28, xo - 0.04, zc + 0.28, 0.95, 3.35, 0, 1, 0, 1, glC);
        }
      }

      // 3 wide white membrane vaults per section (as in DJI_0055@12s: 3 + 3 + 3!)
      const m = 3, cx0 = xB - 0.4, cx1 = xF + 2.6, seg = 8;
      for (let k = 0; k < m; k++) {
        const za = lerp(z0, z1, k / m), zb = lerp(z0, z1, (k + 1) / m);
        for (let j = 0; j < seg; j++) {
          const t0 = j / seg, t1 = (j + 1) / seg, y0 = o.yE + o.rise * Math.sin(Math.PI * t0), y1 = o.yE + o.rise * Math.sin(Math.PI * t1);
          const zA = lerp(za, zb, t0), zB = lerp(za, zb, t1);
          G.canopy.quad([cx0, y0 + 0.85, zA], [cx1, y0, zA], [cx1, y1, zB], [cx0, y1 + 0.85, zB], null, white);
        }
        G.misc.tube([xB, H, za], [xB, o.yE + o.rise + 2.6, za], 0.13, 6, steel, false);
        G.misc.tube([xB, o.yE + o.rise + 2.6, za], [cx1, o.yE + 0.05, za], 0.04, 4, steel, false);
      }
      G.misc.tube([xB, H, z1], [xB, o.yE + o.rise + 2.6, z1], 0.13, 6, steel, false);
      G.misc.tube([xB, o.yE + o.rise + 2.6, z1], [cx1, o.yE + 0.05, z1], 0.04, 4, steel, false);
      G.misc.tube([cx1, o.yE, z0], [cx1, o.yE, z1], 0.09, 6, steel, false);
    };

    // Connecting brick bridge / ground pass-through + slanted connecting white membrane canopy between center & wings
    const buildLink = (z0, z1, yWing, yCenter, centerAtZ1) => {
      const zm = (z0 + z1) / 2, yDeck = 3.7, yTop = 6.3, xEast = 282.8, cx0 = xB - 0.4, cx1 = xF + 2.6;
      // flanking brick jamb piers leaving a 4.0 m wide open walk-through passage at ground level (y 0..3.7)
      G.bplain.walls(xo, z0, xEast, zm - 2.0, 0, yTop, 4, 4);
      G.bplain.walls(xo, zm + 2.0, xEast, z1, 0, yTop, 4, 4);
      // solid brick bridge span above the pass-through (y 3.7..6.3) connecting both buildings continuously
      G.bplain.walls(xo, zm - 2.0, xEast, zm + 2.0, yDeck, yTop, 4, 4);
      G.misc.bottom(xo, zm - 2.0, xEast, zm + 2.0, yDeck, soff);
      G.misc.top(xo, z0, xEast, z1, yTop, 1, 1, capC);
      G.misc.top(xo, zm - 2.0, xF, zm + 2.0, 0.05, 1, 1, C([192, 190, 184]));                                    // paved walk-through floor
      // dark balcony / stairwell window in the upper bridge face on both east & west
      G.decal.wall(xEast + 0.04, zm + 1.4, xEast + 0.04, zm - 1.4, yDeck + 0.4, yTop - 0.5, 0, 1, 0, 1, dark);
      G.decal.wall(xo - 0.04, zm - 1.2, xo - 0.04, zm + 1.2, yDeck + 0.5, yTop - 0.6, 0, 1, 0, 1, glC);
      // curved/tapered white tensioned membrane saddle seamlessly joining the taller center roof to the wing roof (full_d136_65_courts & DJI_0055)
      const ya = centerAtZ1 ? yWing : yCenter, yb = centerAtZ1 ? yCenter : yWing, segL = 8;
      for (let j = 0; j < segL; j++) {
        const t0 = j / segL, t1 = (j + 1) / segL;
        const zA = lerp(z0, z1, t0), zB = lerp(z0, z1, t1);
        const arch0 = 0.42 * Math.sin(Math.PI * t0), arch1 = 0.42 * Math.sin(Math.PI * t1);
        const pinch0 = 1.65 * Math.sin(Math.PI * t0), pinch1 = 1.65 * Math.sin(Math.PI * t1);
        const y0 = lerp(ya, yb, t0) + arch0, y1 = lerp(ya, yb, t1) + arch1;
        G.canopy.quad([cx0 + pinch0 * 0.25, y0 + 0.85, zA], [cx1 - pinch0, y0, zA], [cx1 - pinch1, y1, zB], [cx0 + pinch1 * 0.25, y1 + 0.85, zB], null, white);
      }
    };

    buildSection(-184, -158, { yE: 8.4, rise: 1.35, back: 7.8, yF: 1.55, yB: 5.5, tiers: 7, banner: true, endDoor: 'n' });
    buildLink(-158, -152, 8.4, 10.6, true);
    buildSection(-152, -125, { yE: 10.6, rise: 1.75, back: 10.0, yF: 2.2, yB: 4.9, tiers: 3, rostrum: true });
    buildLink(-125, -119, 8.4, 10.6, false);
    buildSection(-119, -93, { yE: 8.4, rise: 1.35, back: 7.8, yF: 1.55, yB: 5.5, tiers: 7, banner: true, endDoor: 's' });
  })();
  /* --- east side of the field (2026-09-28 nadir still & satellite): the 风雨跑道 (20 vaults, x 386.5..397.5, z -200..-80,
         leaving clean green tree clearance before 金达南路); in front of it the rostrum with three flagpoles; big screen at north bend --- */
  (function () {
    /* one continuous white membrane barrel vault spanning the lanes, carried by arched white steel portal frames whose legs are
       pierced by round holes (DJI_20261130 0050@51–61s, 0051@1–3s) */
    const steel = C([238, 240, 242]), holeD = C([70, 76, 84]), x0 = 386.5, x1 = 394.8, z0 = -200, z1 = -80, bays = 20, yE = 4.1, rise = 1.75, seg = 12;
    const vx = t => lerp(x0 - 0.35, x1 + 0.35, t), vy = t => yE + rise * Math.sin(Math.PI * t);
    for (let k = 0; k < bays; k++) {
      const za = lerp(z0, z1, k / bays), zb = lerp(z0, z1, (k + 1) / bays), zm = (za + zb) / 2, sag = 0.18;
      for (let j = 0; j < seg; j++) {
        const t0 = j / seg, t1 = (j + 1) / seg, xa = vx(t0), xb = vx(t1), ya = vy(t0), yb = vy(t1);
        G.canopy.quad([xa, ya, za], [xb, yb, za], [xb, yb - sag, zm], [xa, ya - sag, zm], null, white);           // gentle sag between frames
        G.canopy.quad([xa, ya - sag, zm], [xb, yb - sag, zm], [xb, yb, zb], [xa, ya, zb], null, white);
      }
    }
    for (let k = 0; k <= bays; k++) {
      const z = lerp(z0, z1, k / bays);
      for (let j = 0; j < seg; j++) G.misc.tube([vx(j / seg), vy(j / seg) + 0.05, z], [vx((j + 1) / seg), vy((j + 1) / seg) + 0.05, z], 0.11, 5, steel, false);
      for (const [xb, xt] of [[x0 + 0.15, x0 - 0.35], [x1 - 0.15, x1 + 0.35]]) {
        G.misc.box(Math.min(xb, xt) - 0.13, 0, z - 0.14, Math.max(xb, xt) + 0.13, yE, z + 0.14, steel, steel, false);   // white plate leg
        for (const yh of [1.2, 2.2, 3.2]) for (const s of [-1, 1]) G.decal.wall(s > 0 ? (xb + xt) / 2 - 0.13 : (xb + xt) / 2 + 0.13, z + s * 0.145, s > 0 ? (xb + xt) / 2 + 0.13 : (xb + xt) / 2 - 0.13, z + s * 0.145, yh, yh + 0.26, 0, 1, 0, 1, holeD);   // round holes
      }
    }
    for (const t of [0, 1]) G.misc.tube([vx(t), yE + 0.05, z0], [vx(t), yE + 0.05, z1], 0.08, 5, steel, false);
    const stoneS = C([214, 214, 210]), stoneT = C([234, 234, 230]);
    G.misc.box(382.2, 0, -142.8, 385.3, 0.9, -137.2, stoneS, stoneT, true);                                 // rostrum
    G.misc.box(381.7, 0, -141.6, 382.2, 0.45, -138.4, stoneS, stoneT, true);
    [[-142.4, 12.2], [-140.2, 13.6], [-138.0, 12.2]].forEach(([z, h], i) => {
      const x = 385.8;
      G.misc.tube([x, 0, z], [x, h, z], 0.1, 6, steel, true);
      G.canopy.quad([x, h - 1.3, z], [x, h - 1.3, z + 1.6], [x, h - 0.1, z + 1.6], [x, h - 0.1, z], null, i === 1 ? C([222, 40, 36]) : C([236, 236, 232]));
    });
    // Big LED screen at NE outer track bend, rotated ~26° clockwise to face SSW toward West Stands (full_d136_65_courts & 09_field_courts)
    (function () {
      const scx = 351.2, scz = -229.6, ang = 0.45, ca = Math.cos(ang), sa = Math.sin(ang), hw = 5.25, hd = 0.34, base = 2.4, top = 8.2;
      const P = (lx, lz) => [scx + lx * ca - lz * sa, scz + lx * sa + lz * ca];
      G.misc.rbox(scx, scz, hw, hd, base, top, ang, C([40, 42, 46]), C([60, 62, 66]));
      const fL = P(-hw + 0.3, hd + 0.03), fR = P(hw - 0.3, hd + 0.03);
      G.decal.quad([fL[0], base + 0.3, fL[1]], [fR[0], base + 0.3, fR[1]], [fR[0], top - 0.3, fR[1]], [fL[0], top - 0.3, fL[1]], null, C([22, 34, 66]));
      for (const lx of [-hw + 1.6, hw - 1.6]) {
        const leg = P(lx, 0);
        G.misc.rbox(leg[0], leg[1], 0.3, 0.25, 0, base, ang, steel, steel);
      }
    })();
    // 3D long-jump sand pits (沙坑) at the north & south ends of the east long-jump runways (2026-09 8K aerial)
    const kerb = C([226, 224, 218]), sandA = C([218, 196, 150]), sandB = C([204, 180, 134]), boardW = C([242, 242, 238]);
    const sandPit = (xA, xB, zA, zB, boardZ) => {
      const t = 0.24, yK = 0.14;
      G.misc.box(xA, 0, zA, xB, yK, zA + t, kerb, kerb, true);                                   // north rim
      G.misc.box(xA, 0, zB - t, xB, yK, zB, kerb, kerb, true);                                   // south rim
      G.misc.box(xA, 0, zA + t, xA + t, yK, zB - t, kerb, kerb, true);                           // west rim
      G.misc.box(xB - t, 0, zA + t, xB, yK, zB - t, kerb, kerb, true);                           // east rim
      G.misc.box(xA + t, 0, zA + t, xB - t, 0.07, zB - t, sandB, sandA, true);                   // recessed golden sand bed
      // subtle raked sand ridges across the pit
      for (let z = zA + 0.8; z < zB - 0.7; z += 1.1) G.misc.box(xA + t + 0.15, 0.07, z, xB - t - 0.15, 0.1, z + 0.32, sandB, sandA, true);
      // white take-off board on the blue runway just before the pit
      G.misc.box(xA + 0.5, 0, boardZ - 0.16, xB - 0.5, 0.06, boardZ + 0.16, boardW, boardW, true);
    };
    sandPit(381.8, 385.5, -200.5, -192.5, -191.2);                                               // north long-jump sand pit
    sandPit(381.8, 385.5, -87.5, -79.5, -88.8);                                                  // south long-jump sand pit
  })();

  /* --- sports courts west and east of the track (2026-09 8K aerial & photos/field.jpg):
         west: 8 basketball courts (16 hoops) + 2 tennis courts (nets) + perimeter chain-link fencing + floodlights + fitness bars;
         east (behind 风雨跑道): 2 volleyball courts (nets) + 1 small football pitch (2 goals) + 2 tennis courts (nets) + fencing + floodlights;
         main pitch: 2 football goals + north throwing cage --- */
  (function () {
    const fPost = C([38, 76, 54]), hoopBlue = C([48, 98, 176]), rimOrg = C([232, 92, 34]), boardW = C([238, 242, 246]), boardR = C([210, 44, 40]);
    const poleGrey = C([184, 190, 196]), lampW = C([246, 248, 250]), barYel = C([226, 186, 48]), barGrn = C([52, 134, 78]);
    // chain-link perimeter fence along a polyline: wire-mesh texture + tubular posts & rails
    const meshFence = (pts, h) => {
      h = h || 3.8;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (L < 0.2) continue;
        G.fence.wall(a[0], a[1], b[0], b[1], 0.05, h, 0, L / 2, 0, h / 2);
        const n = Math.max(1, Math.round(L / 3.8));
        for (let k = 0; k <= n; k++) {
          const x = lerp(a[0], b[0], k / n), z = lerp(a[1], b[1], k / n);
          G.decal.cyl(x, z, 0.055, 0.055, 0, h + 0.05, 5, fPost, fPost);
        }
        for (const yr of [0.15, h * 0.5, h]) G.misc.tube([a[0], yr, a[1]], [b[0], yr, b[1]], 0.035, 4, fPost, false);
      }
    };
    // basketball hoop stanchion facing dirZ (+1 south, -1 north), standing at baseline (cx, zBase)
    const bballHoop = (cx, zBase, dirZ) => {
      const zp = zBase - dirZ * 1.15, zb = zBase + dirZ * 0.85, zr = zb + dirZ * 0.34;
      G.misc.box(cx - 0.5, 0, zp - 0.65, cx + 0.5, 0.42, zp + 0.65, hoopBlue, hoopBlue, true);         // weighted base
      G.misc.tube([cx, 0.35, zp], [cx, 3.25, zp + dirZ * 0.35], 0.095, 6, hoopBlue, false);            // main post
      G.misc.tube([cx, 3.2, zp + dirZ * 0.32], [cx, 3.4, zb - dirZ * 0.06], 0.08, 6, hoopBlue, false); // overhang arm
      G.misc.tube([cx, 2.35, zp + dirZ * 0.22], [cx, 3.25, zb - dirZ * 0.3], 0.04, 4, hoopBlue, false);// diagonal brace
      // backboard (1.8 m x 1.05 m) with subtle red inner shooter's square
      G.misc.box(cx - 0.9, 2.92, zb - 0.04, cx + 0.9, 3.97, zb + 0.04, boardW, boardW, false);
      const zf = zb + dirZ * 0.046;
      if (dirZ > 0) G.decal.wall(cx - 0.3, zf, cx + 0.3, zf, 3.08, 3.52, 0, 1, 0, 1, boardR);
      else G.decal.wall(cx + 0.3, zf, cx - 0.3, zf, 3.08, 3.52, 0, 1, 0, 1, boardR);
      // orange rim + tapered white net
      G.misc.cyl(cx, zr, 0.25, 0.25, 3.02, 3.08, 10, rimOrg);
      G.misc.cyl(cx, zr, 0.14, 0.23, 2.62, 3.02, 8, white);
    };
    // tennis or volleyball net running east–west at z between x0 and x1
    const courtNet = (x0, x1, z, hBot, hTop, hPost, dark) => {
      const geo = dark ? G.netDark : G.netWhite;
      geo.wall(x0, z, x1, z, hBot, hTop - 0.08, 0, (x1 - x0), 0, hTop - hBot);
      G.misc.box(x0, hTop - 0.08, z - 0.03, x1, hTop, z + 0.03, white, white, false);                  // white top tape
      if (hBot > 0.4) G.misc.box(x0, hBot, z - 0.02, x1, hBot + 0.06, z + 0.02, white, white, false);   // bottom tape (volleyball)
      for (const x of [x0 - 0.1, x1 + 0.1]) G.misc.cyl(x, z, 0.06, 0.06, 0, hPost, 6, fPost, white);
    };
    // football / futsal goal centred at (cx, zLine), opening facing dirZ (+1 south, -1 north)
    const footballGoal = (cx, zLine, dirZ, w, h, d) => {
      const hw = w / 2, zb = zLine - dirZ * d;
      G.decal.tube([cx - hw, 0, zLine], [cx - hw, h, zLine], 0.06, 6, white, false);
      G.decal.tube([cx + hw, 0, zLine], [cx + hw, h, zLine], 0.06, 6, white, false);
      G.misc.tube([cx - hw, h, zLine], [cx + hw, h, zLine], 0.06, 6, white, false);
      G.decal.tube([cx - hw, 0, zb], [cx - hw, h * 0.85, zb], 0.04, 5, white, false);
      G.decal.tube([cx + hw, 0, zb], [cx + hw, h * 0.85, zb], 0.04, 5, white, false);
      G.decal.tube([cx - hw, h * 0.85, zb], [cx + hw, h * 0.85, zb], 0.04, 5, white, false);
      G.decal.tube([cx - hw, h, zLine], [cx - hw, h * 0.85, zb], 0.04, 5, white, false);
      G.decal.tube([cx + hw, h, zLine], [cx + hw, h * 0.85, zb], 0.04, 5, white, false);
      // white net back, sides and roof
      G.netWhite.wall(cx - hw, zb, cx + hw, zb, 0.05, h * 0.85, 0, w, 0, h * 0.85);
      G.netWhite.wall(cx - hw, zLine, cx - hw, zb, 0.05, h * 0.88, 0, d, 0, h * 0.88);
      G.netWhite.wall(cx + hw, zLine, cx + hw, zb, 0.05, h * 0.88, 0, d, 0, h * 0.88);
      G.netWhite.quad([cx - hw, h, zLine], [cx + hw, h, zLine], [cx + hw, h * 0.85, zb], [cx - hw, h * 0.85, zb], [0, 0, w, 0, w, d, 0, d]);
    };
    const floodLight = (x, z, h) => {
      h = h || 8.4;
      G.misc.cyl(x, z, 0.1, 0.07, 0, h, 6, poleGrey, poleGrey);
      G.misc.box(x - 0.55, h - 0.05, z - 0.12, x + 0.55, h + 0.08, z + 0.12, poleGrey, poleGrey, false);
      for (const dx of [-0.36, 0.36]) G.misc.box(x + dx - 0.16, h + 0.08, z - 0.15, x + dx + 0.16, h + 0.34, z + 0.15, lampW, poleGrey, false);
    };

    /* 1) WEST SPORTS COURTS (x 232..271, z -212..-50): 8 basketball courts + 2 tennis courts */
    for (const [z0, z1] of [[-176, -144], [-143, -112.5], [-112, -82], [-81.5, -51.2]]) {
      const l = Math.min(28, z1 - z0 - 2), zc = (z0 + z1) / 2, t = zc - l / 2, b = zc + l / 2;
      for (const cx of [(234.8 + 253.1) / 2, (253.1 + 270.3) / 2]) {
        bballHoop(cx, t, 1); bballHoop(cx, b, -1);                                                     // 16 basketball hoops total
      }
    }
    // 2 north tennis courts: nets + tall perimeter fencing pulled inward to x=268.4 (clearing 北单杠 & West Stand per 0032@112s & 0019@30s) + dividing lights
    courtNet(236.3, 248.2, -196.25, 0.08, 1.04, 1.12, true);
    courtNet(253.55, 265.45, -196.25, 0.08, 1.04, 1.12, true);
    meshFence([[249.0, -180.8], [233.3, -180.8], [233.3, -211.2], [268.4, -211.2], [268.4, -180.8], [252.8, -180.8]], 4.0);
    // basketball courts perimeter fencing (user satellite & d1_0048@0–2s): TWO west roadside gates aligned tightly with court aisles
    // (between Row 1–2 at z -145.0..-142.0 and Row 2–3 at z -113.75..-110.75), continuous south fence stopping at the SE stone walkway gate,
    // and open on the east side toward the west stands and 南单杠
    meshFence([[233.3, -180.8], [233.3, -145.0]], 3.8);
    meshFence([[233.3, -142.0], [233.3, -113.75]], 3.8);
    meshFence([[233.3, -110.75], [233.3, -50.4], [271.2, -50.4]], 3.8);
    for (const [za, zb] of [[-145.0, -142.0], [-113.75, -110.75]]) {
      for (const z of [za, zb]) G.misc.cyl(233.3, z, 0.06, 0.06, 0, 3.8, 6, fPost, fPost);
      G.misc.tube([233.3, 3.2, za], [233.3, 3.2, zb], 0.05, 5, fPost, false);
    }
    // continuous trimmed dark-green perimeter hedges hugging the basketball court west & south fences (photos/bball.jpg & d1_0051@78s)
    const bbHedgeS = C([42, 82, 40]), bbHedgeT = C([56, 102, 50]);
    for (const [za, zb] of [[-180.6, -145.3], [-141.7, -114.05], [-110.45, -50.4]]) {
      G.misc.box(232.95, 0, za, 233.85, 1.48, zb, bbHedgeS, bbHedgeT, true);
    }
    G.misc.box(233.3, 0, -50.85, 270.8, 1.48, -49.95, bbHedgeS, bbHedgeT, true);
    // dual sorted recycling trash bins outside the south fence right beside the SE walkway gate (d1_0048@2s)
    G.misc.box(269.65, 0, -49.85, 270.20, 0.88, -49.30, C([210, 146, 98]), C([62, 68, 74]), true);
    G.misc.box(270.25, 0, -49.85, 270.80, 0.88, -49.30, C([58, 92, 134]), C([62, 68, 74]), true);
    G.misc.box(269.60, 0.96, -49.88, 270.85, 1.04, -49.26, C([72, 78, 84]), C([86, 92, 98]), false);
    for (const z of [-203, -196, -189]) floodLight(250.9, z, 8.2);
    for (const z of [-160, -128, -97, -66]) floodLight(233.1, z, 8.5);
    // there are two fitness areas (the user, 2026-12-01). North one, north of the west stand (photos/bars.jpg, 0019@30s & 0032@110–112s):
    //   1) 3 E–W rows of tall blue pull-up bars (5 blue posts & 4 yellow crossbars per row);
    //   2) 2×2 grid of 4 E–W parallel-bar pairs (blue legs, pale tan handrails);
    //   3) South edge right north of the west stand: 2 side-by-side blue vertical wall-bar frames (white rungs + upper chin-up bar)
    //      plus 1 blue-legged yellow-top overhead monkey-bar ladder frame against the west tennis fence + blue trash bin
    const barBlue = C([42, 108, 198]), barSilv = C([222, 226, 230]), barYel2 = C([232, 196, 56]), barTan = C([222, 214, 196]), padG = C([40, 74, 62]);
    // 1) 3 E–W rows of tall pull-up bars (z = -207.2, -203.0, -198.8; 4 spans of yellow crossbars on 5 tall blue posts)
    const barH = [2.12, 2.38, 2.24, 2.48];
    for (const z of [-207.2, -203.0, -198.8]) {
      for (let c = 0; c <= 4; c++) {
        const xp = 270.4 + c * 2.75;
        const hp = c === 0 ? barH[0] : c === 4 ? barH[3] : Math.max(barH[c - 1], barH[c]);
        G.misc.cyl(xp, z, 0.055, 0.055, 0, hp + 0.10, 6, barBlue, barSilv);
      }
      for (let c = 0; c < 4; c++) {
        const xa = 270.4 + c * 2.75, xb = xa + 2.75, hb = barH[c];
        G.misc.tube([xa, hb, z], [xb, hb, z], 0.032, 5, barYel2, false);
      }
    }
    // 2) 2×2 grid of 4 E–W parallel-bar pairs (双杠: blue legs + pale tan rails)
    for (const z of [-194.2, -190.2]) for (const x of [272.6, 278.4]) {
      for (const dz of [-0.28, 0.28]) {
        G.misc.cyl(x - 1.25, z + dz, 0.045, 0.045, 0, 1.48, 6, barBlue, barBlue);
        G.misc.cyl(x + 1.25, z + dz, 0.045, 0.045, 0, 1.48, 6, barBlue, barBlue);
        G.misc.tube([x - 1.55, 1.48, z + dz], [x + 1.55, 1.48, z + dz], 0.032, 5, barTan, false);
      }
    }
    // 3a) Two side-by-side blue vertical wall-bar climbing frames (肋木架, 0032@110–112s) facing north in front of the west stand
    const zRack = -185.4;
    for (const [rx0, rx1] of [[275.0, 277.6], [278.8, 281.4]]) {
      const rm = (rx0 + rx1) / 2;
      for (const x of [rx0, rm, rx1]) G.misc.cyl(x, zRack, 0.048, 0.048, 0, 2.65, 6, barBlue, barBlue);
      G.misc.tube([rx0, 2.65, zRack], [rx1, 2.65, zRack], 0.042, 5, barBlue, false);
      G.misc.tube([rx0, 0.12, zRack], [rx1, 0.12, zRack], 0.036, 5, barBlue, false);
      // 8 crisp white horizontal ladder rungs per bay
      for (let k = 0; k < 8; k++) {
        const yr = lerp(0.36, 2.34, k / 7);
        G.misc.tube([rx0, yr, zRack], [rx1, yr, zRack], 0.022, 4, barSilv, false);
      }
      // projecting upper blue chin-up bar frame extending north from top of the wall-bars
      for (const x of [rx0, rx1]) G.misc.tube([x, 2.58, zRack], [x, 2.58, zRack - 0.56], 0.036, 5, barBlue, false);
      G.misc.tube([rx0, 2.58, zRack - 0.56], [rx1, 2.58, zRack - 0.56], 0.032, 5, barBlue, false);
    }
    // 3b) Blue-legged yellow-top overhead monkey-bar ladder frame (云梯架, 0032@110–112s & photos/bars.jpg) beside the west tennis fence
    {
      const mx0 = 269.8, mx1 = 273.8, mz0 = zRack - 0.34, mz1 = zRack + 0.34, mh = 2.15;
      for (const x of [mx0, mx1]) for (const z of [mz0, mz1]) G.misc.cyl(x, z, 0.045, 0.045, 0, mh, 6, barBlue, barBlue);
      for (const z of [mz0, mz1]) {
        G.misc.tube([mx0, mh, z], [mx1, mh, z], 0.034, 5, barYel2, false);
        G.misc.tube([mx0, mh, z], [mx0 - 0.55, 0, z], 0.032, 5, barYel2, false);                              // sloping west climb ladder
      }
      for (let k = 0; k <= 9; k++) {
        const xr = lerp(mx0, mx1, k / 9);
        G.misc.tube([xr, mh, mz0], [xr, mh, mz1], 0.024, 4, barYel2, false);
      }
      for (let k = 1; k <= 5; k++) {
        const t = k / 6, xr = lerp(mx0, mx0 - 0.55, t), yr = lerp(mh, 0, t);
        G.misc.tube([xr, yr, mz0], [xr, yr, mz1], 0.022, 4, barYel2, false);
      }
      // blue trash bin by the track corner next to the west stand stairs (photos/bars.jpg)
      G.misc.box(282.3, 0, -184.7, 282.9, 0.85, -184.1, barBlue, C([34, 88, 168]), true);
    }
    // South one (photos/bars2.jpg, DJI_20261130 0051@58–77s, 0048@0–2s): FOUR north–south 单杠 arranged in two pairs
    // (east & west columns, each with a lower south bar and higher north bar) flanking a central back-to-back white smart-fitness
    // terminal on dark-green rubber tiles; open on north, east and west, backed by the south perimeter fence along z = -55.8
    G.misc.box(276.4, 0, -62.0, 283.4, 0.06, -55.9, padG, padG, true);
    for (const x of [277.8, 281.8]) {
      for (const [za, zb, hb] of [[-56.4, -58.65, 2.28], [-59.05, -61.35, 2.58]]) {
        for (const z of [za, zb]) G.misc.cyl(x, z, 0.065, 0.065, 0, hb + 0.1, 8, barBlue, C([220, 60, 54]));
        G.misc.tube([x, hb, za], [x, hb, zb], 0.032, 5, barYel2, false);
      }
    }
    // central double-sided white smart-fitness terminal between the west & east pairs of bars (photos/bars2.jpg & 0051@70s)
    const kioskW = C([242, 244, 242]), kioskT = C([226, 228, 226]), scrD = C([28, 34, 42]);
    for (const [kx0, kx1, sx, sDir] of [[279.42, 279.74, 279.40, -1], [279.86, 280.18, 280.20, 1]]) {
      G.misc.box(kx0 - 0.06, 0.06, -59.22, kx1 + 0.06, 0.12, -58.48, kioskT, kioskT, true);                    // base plate
      G.misc.box(kx0, 0.12, -59.14, kx1, 2.08, -58.56, kioskW, kioskT, true);                                // standing column
      if (sDir < 0) {
        G.decal.wall(sx, -59.02, sx, -58.68, 1.08, 1.62, 0, 1, 0, 1, scrD);                                   // screen facing west pair
        G.misc.wall(sx, -58.95, sx, -58.75, 1.78, 1.96, 0, 1, 0, 1, scrD);                                   // camera housing
      } else {
        G.decal.wall(sx, -58.68, sx, -59.02, 1.08, 1.62, 0, 1, 0, 1, scrD);                                   // screen facing east pair
        G.misc.wall(sx, -58.75, sx, -58.95, 1.78, 1.96, 0, 1, 0, 1, scrD);                                   // camera housing
      }
    }
    // open green & galvanized-steel stepped stand next to 南单杠 (d1_0051@58–63s):
    // climbs EAST → WEST (6 narrow open tiers rising from x=291.6 up to x=286.6 along z=-58.6..-56.1 against the south fence),
    // with sloping side handrails, rear west safety rail, skeletal arched green canopy rib frame overhead (no fabric), and camera pole beside it
    const stGrn = C([86, 134, 96]), stTrd = C([72, 114, 82]), stGalv = C([166, 172, 174]);
    const bx0 = 286.6, bx1 = 291.8, bz0 = -58.6, bz1 = -56.1;
    // base perimeter sill + 5 floor cross-bars sitting flat on the blue rubber apron
    for (const z of [bz0, bz1]) G.misc.tube([bx0, 0.05, z], [bx1, 0.05, z], 0.032, 4, stGalv, false);
    for (let k = 0; k <= 5; k++) {
      const xb = lerp(bx1, bx0, k / 5);
      G.misc.tube([xb, 0.05, bz0], [xb, 0.05, bz1], 0.03, 4, stGalv, false);
    }
    // 6 rising open steel tiers climbing from east (k=0) up to west (k=5) + vertical galvanized/green leg frames
    for (let k = 0; k < 6; k++) {
      const xa = lerp(bx1 - 0.1, bx0 + 0.08, (k + 1) / 6), xb = lerp(bx1 - 0.1, bx0 + 0.08, k / 6), y = 0.36 + k * 0.42;
      G.misc.box(xa + 0.06, y - 0.05, bz0 + 0.06, xb - 0.06, y, bz1 - 0.06, stGrn, stTrd, false);              // slender perforated-steel step tread
      for (const z of [bz0, bz1]) G.misc.cyl(xa + 0.05, z, 0.032, 0.032, 0.04, y + (k === 5 ? 0.85 : 0.02), 5, k >= 3 ? stGalv : stGrn, stGalv);
      if (k >= 2) G.misc.tube([xa + 0.05, y * 0.52, bz0], [xa + 0.05, y * 0.52, bz1], 0.025, 4, stGalv, false);
    }
    // west rear horizontal braces & safety rails + north/south sloping raking handrails
    for (const y of [0.85, 1.65, 2.46, 2.90, 3.28]) G.misc.tube([bx0 + 0.05, y, bz0], [bx0 + 0.05, y, bz1], 0.028, 4, y > 2.4 ? stGrn : stGalv, false);
    for (const z of [bz0, bz1]) {
      G.misc.tube([bx1, 0.38, z], [bx0 + 0.05, 2.48, z], 0.035, 5, stGrn, false);                              // raking stringer
      G.misc.tube([bx1, 0.96, z], [bx0 + 0.05, 3.16, z], 0.032, 5, stGrn, false);                              // sloping handrail
      G.misc.tube([bx1, 0.66, z], [bx0 + 0.05, 2.82, z], 0.024, 4, stGrn, false);                              // mid rail
    }
    // skeletal arched green steel canopy frame overhead (3 pairs of slender columns + eaves + 8 curved arch ribs + purlins, NO sheet!)
    for (const x of [bx0, (bx0 + bx1) / 2, bx1]) for (const z of [bz0, bz1]) G.misc.cyl(x, z, 0.034, 0.034, 0.04, 3.55, 5, stGrn, stGrn);
    for (const z of [bz0, bz1]) G.misc.tube([bx0 - 0.12, 3.55, z], [bx1 + 0.12, 3.55, z], 0.03, 5, stGrn, false);
    const nArch = 8, nSegA = 6;
    for (let i = 0; i <= nArch; i++) {
      const xr = lerp(bx0 - 0.1, bx1 + 0.1, i / nArch);
      for (let s = 0; s < nSegA; s++) {
        const u0 = s / nSegA, u1 = (s + 1) / nSegA;
        const z0a = lerp(bz0 - 0.15, bz1 + 0.15, u0), z1a = lerp(bz0 - 0.15, bz1 + 0.15, u1);
        const y0a = 3.55 + 0.38 * Math.sin(Math.PI * u0), y1a = 3.55 + 0.38 * Math.sin(Math.PI * u1);
        G.misc.tube([xr, y0a, z0a], [xr, y1a, z1a], 0.024, 4, stGrn, false);
      }
    }
    for (const u of [0.25, 0.5, 0.75]) {
      const zp = lerp(bz0 - 0.15, bz1 + 0.15, u), yp = 3.55 + 0.38 * Math.sin(Math.PI * u);
      G.misc.tube([bx0 - 0.12, yp, zp], [bx1 + 0.12, yp, zp], 0.022, 4, stGrn, false);
    }
    // slender grey surveillance camera pole against the south fence between the stand & 南单杠 (d1_0051@58–63s)
    G.misc.cyl(284.7, -56.1, 0.055, 0.045, 0, 3.65, 6, stGalv, stGalv);
    G.misc.box(284.58, 3.38, -56.32, 284.82, 3.54, -56.10, C([238, 240, 242]), C([220, 224, 228]), false);
    // small brick utility hut behind the north hedge of the fitness pad (DJI_0118@44s)
    G.bplain.walls(273.5, -217.5, 279.5, -213.2, 0, 3.2, 4, 4);
    G.misc.top(273.5, -217.5, 279.5, -213.2, 3.2, 1, 1, C(PAL.roof));

    /* 2) EAST SPORTS COURTS (behind 风雨跑道, x 398.5..429.5, z -187..-107.5 — well clear of 金达南路 with a green tree belt):
           west column (398.5..414.5): 1 small football/futsal pitch (north, -187..-160) + 2 volleyball courts (-159.5..-107.5);
           east column (415.0..429.5): 2 tennis courts (-174.0..-121.0), offset north of the south volleyball court as in satellite */
    // 2 volleyball courts
    courtNet(401.8, 411.2, -146.25, 1.4, 2.25, 2.45, false);
    courtNet(401.8, 411.2, -120.25, 1.4, 2.25, 2.45, false);
    // 1 small football / futsal pitch with 2 goals
    footballGoal(406.5, -186.0, 1, 3.0, 2.0, 0.9);
    footballGoal(406.5, -161.0, -1, 3.0, 2.0, 0.9);
    // 2 east tennis courts (standard 10.97 m × 23.77 m courts inside 14.5 m × 26.5 m bays)
    courtNet(416.6, 427.9, -160.9, 0.08, 1.04, 1.12, true);
    courtNet(416.6, 427.9, -134.1, 0.08, 1.04, 1.12, true);
    // tall dark-green fencing enclosing the futsal pitch, volleyball courts, and east tennis courts
    meshFence([[398.6, -187.0], [414.5, -187.0], [414.5, -159.8], [398.6, -159.8], [398.6, -187.0]], 4.2);
    meshFence([[398.6, -159.8], [398.6, -107.5], [414.5, -107.5], [414.5, -159.8]], 3.8);
    // east fenced walkway between 风雨跑道 and the east courts (0050@60–72s)
    meshFence([[395.7, -201.0], [395.7, -107.5]], 2.6);
    // continuous south perimeter fence from the SE basketball-court walkway gate (276.2,-50.4), north to behind 南单杠 & the bleachers
    // (z -55.8), then round the track curve on a red-tipped hedge to beside the 东门 guardhouse (0048@0–23s, 0050@13–18s, 0051@58–76s)
    const arc = (R, xs) => xs.map(x => [x, -99.9 + Math.sqrt(R * R - (x - 332.5) * (x - 332.5))]);
    const fieldFence = [[276.2, -50.4], [276.2, -55.8], [294.0, -55.8]].concat(arc(50.5, [303, 309, 315, 321, 327, 333, 339, 345, 351])).concat([[359.6, -51.5]]);
    meshFence(fieldFence, 3.8);
    const hedgeR = C([118, 64, 52]), hedgeG = C([62, 104, 50]);
    const hedgeRun = (pts, side, w, inner) => {                                                            // a trimmed hedge on one side of a line
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L * w * side, nz = (b[0] - a[0]) / L * w * side;
        const p = side > 0 ? [a, b] : [b, a], q = side > 0 ? [[a[0] + nx, a[1] + nz], [b[0] + nx, b[1] + nz]] : [[b[0] + nx, b[1] + nz], [a[0] + nx, a[1] + nz]];
        G.misc.quad([p[0][0], 0.75, p[0][1]], [q[0][0], 0.75, q[0][1]], [q[1][0], 0.75, q[1][1]], [p[1][0], 0.75, p[1][1]], null, hedgeR);   // hedge top
        G.misc.quad([q[0][0], 0, q[0][1]], [q[1][0], 0, q[1][1]], [q[1][0], 0.75, q[1][1]], [q[0][0], 0.75, q[0][1]], null, hedgeG);
        if (inner) G.misc.quad([p[1][0], 0, p[1][1]], [p[0][0], 0, p[0][1]], [p[0][0], 0.75, p[0][1]], [p[1][0], 0.75, p[1][1]], null, hedgeG);
      }
    };
    hedgeRun(fieldFence.slice(3), 1, 0.5);
    // along the north-west side of the path, a red-tipped hedge keeps it apart from the planted strip (0050@20–40s)
    hedgeRun([[359.6, -51.5], [362.6, -51.0], [391.6, -75.1], [395.3, -78.4]], -1, 0.6, true);
    for (const [xa, xb, z] of [[271.2, 276.2, -50.4]]) {                                                   // open SE walkway gate frame (0048@0–2s)
      for (const x of [xa, xb]) G.misc.cyl(x, z, 0.07, 0.07, 0, 3.8, 6, fPost, fPost);
      G.misc.tube([xa, 3.1, z], [xb, 3.1, z], 0.06, 5, fPost, false);
    }
    // the small yard behind the 东门 guardhouse: a tall chain-link fence beside the path, open at the guardhouse end where its gate
    // stands open (0050@18–22s)
    meshFence([[359.0, -46.55], [363.35, -47.69], [367.96, -51.52], [369.24, -49.98]], 3.2);
    meshFence([[414.5, -174.0], [429.5, -174.0], [429.5, -121.0], [414.5, -121.0]], 4.0);
    meshFence([[414.5, -147.5], [429.5, -147.5]], 3.8);
    for (const [x, z] of [[398.6, -173.5], [414.5, -173.5], [414.5, -147.5], [414.5, -121.0], [429.5, -160.9], [429.5, -134.1]]) floodLight(x, z, 8.6);

    /* 3) MAIN TRACK INFIELD: centered football goals, high-jump mat & east-side north throwing cage (0044 nadir & photos/field.jpg) */
    footballGoal(332.5, -193.5, 1, 7.3, 2.44, 1.8);
    footballGoal(332.5, -87.0, -1, 7.3, 2.44, 1.8);
    // pale-blue high-jump landing mat beside the north goal (photos/field.jpg & 0044)
    G.misc.box(338.8, 0, -196.4, 343.6, 0.65, -193.6, C([88, 148, 206]), C([132, 182, 224]), true);
    // Throwing cage accurately positioned on the EAST side of the north D-zone (cx=353.5, cz=-199.5, opening ~14° SW toward pitch center; 0044 & DJI_0115@16s)
    (function () {
      const cx = 353.5, cz = -199.5, ang = 0.24, ca = Math.cos(ang), sa = Math.sin(ang), h = 4.6, frW = C([236, 238, 240]);
      const P = (lx, lz) => [cx + lx * ca - lz * sa, cz + lx * sa + lz * ca];
      // U-shaped cage outline + flared front gate wings (open toward +z in local coords = SSW toward pitch)
      const pts = [[-3.3, 5.2], [-3.8, 2.6], [-3.8, -1.6], [-2.5, -3.7], [0, -4.4], [2.5, -3.7], [3.8, -1.6], [3.8, 2.6], [3.3, 5.2]].map(q => P(q[0], q[1]));
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        G.netDark.wall(a[0], a[1], b[0], b[1], 0.08, h - 0.15, 0, L * 1.4, 0, h * 1.4);
        G.misc.tube([a[0], h, a[1]], [b[0], h, b[1]], 0.055, 5, frW, false);
        G.misc.tube([a[0], 0.18, a[1]], [b[0], 0.18, b[1]], 0.045, 4, frW, false);
      }
      // Distinctive bright white steel upright masts & outer buttress struts (0044_cage & DJI_0115@16s)
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i], vx = p[0] - cx, vz = p[1] - cz, vl = Math.hypot(vx, vz) || 1;
        const ox = p[0] + vx / vl * 0.9, oz = p[1] + vz / vl * 0.9;
        G.misc.cyl(p[0], p[1], 0.075, 0.075, 0, h + 0.15, 6, frW, frW);
        G.misc.tube([ox, 0, oz], [p[0], h * 0.72, p[1]], 0.045, 4, frW, false);
        G.misc.tube([ox, 0.12, oz], [p[0], 0.12, p[1]], 0.04, 4, frW, false);
      }
    })();
  })();

  /* --- 教学楼 1–4 unbroken open-air west corridors (5D5A2260.MP4 & vote_1.jpg), raised 1F plinth + granite exterior steps
         (DJI_20251210_0022/23/24_D.MP4 & photos/teach.jpg), clean non-overlapping west end wall holes, noticeboards & courtyard skylight --- */
  (function () {
    const bk = C(PAL.brick), capC = C(PAL.cap), granS = C([172, 170, 164]), granT = C([208, 206, 200]), soffit = C([210, 206, 198]);
    const steel = C([138, 144, 150]), glPane = C([136, 168, 176]), railG = C([158, 194, 198]), boardBg = C([226, 224, 218]);
    const hedgeC = C([56, 106, 48]), hedgeT = C([70, 124, 56]), holeC = C([36, 32, 30]);
    const glassRail = (x, z0, z1, y) => {
      G.misc.wall(x, z0, x, z1, y, y + 1.05, 0, 1, 0, 1, railG);
      G.misc.wall(x, z1, x, z0, y, y + 1.05, 0, 1, 0, 1, railG);
      G.misc.box(x - 0.05, y + 1.05, z0, x + 0.05, y + 1.12, z1, steel, steel, false);
    };
    // 1) T3–T4 west corridor bridge (z -51.5..-26.3, 5D5A2260.MP4 & vote_1.jpg):
    //    3 wide bays divided by full-height piers; UNBROKEN continuous 2F (4.6m), 3F (8.6m) & 4F (12.6m) glass-railed walkways;
    //    center road bay (-42.8..-33.4) carries the curved brick arch spandrel + row of 7 small square windows above the unbroken 2F bridge!
    //    the ground floor under it is a covered walkway (0054@143s): 教学楼 4's corridor exit comes out at its north end down four
    //    steps, square brick piers on both sides, a dark open-metal ceiling, the T3–T4 road crossing under the middle arch bay
    for (const [pz0, pz1] of [[-51.5, -49.6], [-44.2, -42.8], [-33.4, -32.0], [-27.4, -26.3]]) {
      G.bplain.wallsAt(43.0, pz0, 47.0, pz1, [4.26, 4.6, 8.26, 8.6, 12.26, 12.6, H4 - 1.1], 4, 4);   // cut at the flush deck edges
      const zm = (pz0 + pz1) / 2;
      G.misc.cyl(43.4, zm, 0.36, 0.36, 0, 4.26, 12, bk, bk);                                                   // round brick columns under T3–T4 west bridge (d2_0006@5/30s)
      G.misc.cyl(46.6, zm, 0.36, 0.36, 0, 4.26, 12, bk, bk);
    }
    for (const [za, zb] of [[-49.6, -44.2], [-32.0, -27.4]]) {
      for (const zp of [lerp(za, zb, 0.5)]) {
        G.misc.cyl(43.4, zp, 0.36, 0.36, 0, 4.26, 12, bk, bk);
        G.misc.cyl(46.6, zp, 0.36, 0.36, 0, 4.26, 12, bk, bk);
      }
    }
    for (const [za, zb] of [[-51.5, -42.8], [-33.4, -26.3]]) {
      G.misc.bottom(43.0, za, 47.0, zb, 4.2, C([52, 56, 60]));                                                // perforated metal ceiling
      for (let z = za + 0.6; z < zb - 0.3; z += 1.2) G.misc.box(43.0, 4.1, z, 47.0, 4.2, z + 0.08, C([150, 154, 158]), null, false);
    }
    for (let k = 0; k < 4; k++) G.misc.box(43.7, 0, -51.5 + k * 0.3, 46.3, 0.8 - (k + 1) * 0.18, -51.2 + k * 0.3, granS, granT, true);    // exit steps
    // T4 SW exit sloped-underside cantilevered red-brick wall on west + granite wheelchair ramp w/ stainless rail on east (d2_0006@10s)
    G.bplain.quad([41.1, 3.25, -51.2], [43.35, 1.95, -51.2], [43.35, 4.25, -51.2], [41.1, 4.25, -51.2], [41.1 / 4, 3.25 / 4, 43.35 / 4, 1.95 / 4, 43.35 / 4, 4.25 / 4, 41.1 / 4, 4.25 / 4]);
    G.misc.quad([41.1, 3.25, -52.8], [43.35, 1.95, -52.8], [43.35, 1.95, -51.2], [41.1, 3.25, -51.2], null, C([158, 128, 118]));
    G.misc.box(41.1, 0, -52.7, 43.3, 1.05, -51.3, C(PAL.brick), granT, true);
    G.misc.wall(41.2, -52.5, 43.25, -52.5, 1.05, 2.35, 0, 1, 0, 1, C([218, 212, 198]));                        // decorative cream lattice behind sloped brick wall
    for (let k = 0; k < 8; k++) {                                                                              // east granite wheelchair ramp descending south
      const za = lerp(-51.5, -48.1, k / 8), zb = lerp(-51.5, -48.1, (k + 1) / 8), y = lerp(0.80, 0.10, (k + 0.5) / 8);
      G.misc.box(46.35, 0, za, 47.65, y, zb, granS, granT, true);
    }
    for (const zr of [-51.4, -50.3, -49.2, -48.2]) {
      const yr = lerp(0.80, 0.10, (zr + 51.5) / 3.4);
      G.misc.cyl(47.55, zr, 0.025, 0.025, yr, yr + 0.92, 5, steel, steel);
    }
    for (const dy of [0.32, 0.62, 0.92]) G.misc.tube([47.55, 0.80 + dy, -51.4], [47.55, 0.10 + dy, -48.2], 0.024, 5, steel, false);
    G.misc.box(43.7, 0, -50.3, 46.3, 0.1, -42.9, granS, granT, true);                                          // walkway paving
    G.misc.box(43.7, 0, -33.3, 46.3, 0.1, -26.4, granS, granT, true);
    // Unbroken 2F (y=4.6), 3F (y=8.6) and 4F (y=12.6) corridor decks spanning all the way from T4 (-51.5) to T3 (-26.3)
    // + perforated terracotta spandrel fascia strip under 2F bridge deck (d2_0001@3s)
    // deck and soffit flush with the piers and cut at each pier edge; the side faces only in the three open bays (at a pier the
    // pier is the face, and both ends lie inside the end piers) — the old deck pulled 2 cm inside the pier faces fought with them.
    // Inside a pier the deck (and above 2F the soffit) is buried, its edge in the pier's face: it goes to the pushed-back layer
    const zCuts = [-51.5, -49.6, -44.2, -42.8, -33.4, -32.0, -27.4, -26.3];
    for (const y of [4.6, 8.6, 12.6]) for (let i = 0; i + 1 < zCuts.length; i++) {
      const za = zCuts[i], zb = zCuts[i + 1];
      const pier = i % 2 === 0;                                                                           // the piers (4.26 .. H4 - 1.1) bury these
      (pier ? G.hid : G.misc).top(43.0, za, 47.0, zb, y, 1, 1, granT); (pier && y - 0.34 > 4.27 ? G.hid : G.misc).bottom(43.0, za, 47.0, zb, y - 0.34, bk);
      if (i % 2 && !(i === 3 && Math.abs(y - 8.6) < 0.01)) { G.misc.wall(43.0, za, 43.0, zb, y - 0.34, y, 0, 1, 0, 1, bk); G.misc.wall(47.0, zb, 47.0, za, y - 0.34, y, 0, 1, 0, 1, bk); }
    }
    G.decal.wall(42.98, -51.4, 42.98, -26.4, 4.18, 4.62, 0, 1, 0, 1, C([158, 100, 80]));
    G.decal.wall(47.02, -26.4, 47.02, -51.4, 4.18, 4.62, 0, 1, 0, 1, C([158, 100, 80]));
    // Glass-and-metal railings on all 3 bays for 2F & 4F, and on north/south bays for 3F (center bay has the brick arch wall)
    for (const y of [4.6, 12.6]) { glassRail(43.16, -49.6, -27.4, y); glassRail(46.84, -49.6, -27.4, y); }
    for (const [za, zb] of [[-49.6, -44.2], [-32.0, -27.4]]) { glassRail(43.16, za, zb, 8.6); glassRail(46.84, za, zb, 8.6); }
    // Iconic center bay brick arch spandrel over the unbroken 2F bridge + row of 7 small square windows (5D5A2260 & vote_1.jpg)
    const za0 = -42.8, za1 = -33.4, nArch = 12, yAr = u => 5.8 + 2.3 * Math.sin(Math.PI * u), yTopA = 11.35;
    for (let k = 0; k < nArch; k++) {
      const u0 = k / nArch, u1 = (k + 1) / nArch, zA = lerp(za0, za1, u0), zB = lerp(za0, za1, u1), y0 = yAr(u0), y1 = yAr(u1);
      G.bplain.quad([43.0, y0, zA], [43.0, y1, zB], [43.0, yTopA, zB], [43.0, yTopA, zA], [zA / 4, y0 / 4, zB / 4, y1 / 4, zB / 4, yTopA / 4, zA / 4, yTopA / 4]);
      G.bplain.quad([47.0, y1, zB], [47.0, y0, zA], [47.0, yTopA, zA], [47.0, yTopA, zB], [zB / 4, y1 / 4, zA / 4, y0 / 4, zA / 4, yTopA / 4, zB / 4, yTopA / 4]);
      G.misc.quad([43.0, y0, zA], [47.0, y0, zA], [47.0, y1, zB], [43.0, y1, zB], null, soffit);
    }
    G.misc.top(43.0, za0, 47.0, za1, yTopA, 1, 1, granT);
    for (let k = 0; k < 7; k++) {
      const zw = lerp(za0 + 0.9, za1 - 0.9, k / 6);
      G.decal.wall(42.96, zw - 0.28, 42.96, zw + 0.28, 9.4, 10.0, 0, 1, 0, 1, holeC);
      G.decal.wall(47.04, zw + 0.28, 47.04, zw - 0.28, 9.4, 10.0, 0, 1, 0, 1, holeC);
    }
    // 2) T2–T3 (-2.5..10.2) & T1–T2 (34.0..47.2) open-air west corridors w/ sleek dark-framed glass/horizontal-rail balconies (DJI_0139_01!)
    //    + RAISED 1F PLINTH (y=1.05m) + wide granite exterior steps (0022/23/24_D.MP4 & photos/teach.jpg)
    const openCorridor = (z0, z1, ys, colStep) => {
      for (const y of ys) {
        G.misc.box(43.02, y - 0.34, z0 + 0.02, 46.98, y, z1 - 0.02, bk, granT, false);
        glassRail(43.16, z0 + 0.25, z1 - 0.25, y);
        glassRail(46.84, z0 + 0.25, z1 - 0.25, y);
      }
      const n = Math.max(2, Math.round((z1 - z0) / (colStep || 4.2)));
      const yMin = ys[0] - 0.34;
      for (let k = 0; k <= n; k++) {
        const z = lerp(z0 + 0.35, z1 - 0.35, k / n);
        G.bplain.walls(43.0, z - 0.28, 43.65, z + 0.28, yMin, H4 - 1.1, 4, 4);
        G.bplain.walls(46.35, z - 0.28, 47.0, z + 0.28, yMin, H4 - 1.1, 4, 4);
      }
    };
    openCorridor(-2.5, 10.2, [4.6, 8.6, 12.6], 4.2);
    openCorridor(34.0, 47.2, [4.6, 8.6, 12.6], 4.2);
    // 3 columns of 2×2 small square windows on east courtyard faces of both 4F brick stair blocks (x=54, DJI_0139_01!)
    for (const [zB0, zB1] of [[-14.2, -3.6], [22.3, 32.9]]) {
      for (const y of [2.4, 6.2, 10.0, 13.8]) for (let c = 0; c < 3; c++) {
        const zc = lerp(zB0 + 1.2, zB1 - 1.2, c / 2);
        for (const dz of [-0.52, 0.08]) for (const dy of [0, 0.72]) G.decal.wall(54.04, zc + dz + 0.44, 54.04, zc + dz, y + dy, y + dy + 0.48, 0, 1, 0, 1, holeC);
      }
    }
    // Raised brick planter / retaining lawn terrace along south edge of T3–T4 road courtyard (stops cleanly west of the 3rd courtyard brick pavilion at x=85)
    G.bplain.walls(56.0, -34.2, 83.5, -28.0, 0, 0.85, 4, 4);
    G.misc.top(56.3, -33.9, 83.2, -28.3, 0.88, 1, 1, hedgeT);
    const yPl = 0.85, glD = C([32, 44, 54]), frL = C([192, 198, 202]), wood = C([146, 94, 48]);
    const plaster = C([234, 232, 226]), ceilD = C([48, 52, 56]), ceilB = C([92, 96, 100]), doorB = C([96, 118, 128]);
    // 2b) Wide open 1F west corridor portals (-1.2..8.8 & 35.4..45.6; clean_teach_west, tv_d140_15 & d2_0002@38–40s):
    //     paired brick piers framing the continuous N–S 1F west corridor (43.65..46.35 stays OPEN!), broad ~10 m granite staircases flush with corridor floor, and grey canopies
    for (const [z0, z1, za, zb] of [[-2.5, 10.2, -1.2, 8.8], [34.0, 47.2, 35.4, 45.6]]) {
      for (const [pa, pb] of [[z0, za], [zb, z1]]) {
        G.bplain.walls(43.0, pa, 43.65, pb, 0, 4.6, 4, 4);
        G.bplain.walls(46.35, pa, 47.0, pb, 0, 4.6, 4, 4);
        G.misc.box(43.65, 0, pa, 46.35, yPl, pb, granS, granT, true);
        G.misc.bottom(43.65, pa, 46.35, pb, 3.65, ceilD);
      }
      G.misc.box(41.2, 0, za, 47.0, yPl, zb, granS, granT, true);
      for (let k = 0; k < 6; k++) {
        const xa = lerp(38.4, 41.2, k / 6), xb = lerp(38.4, 41.2, (k + 1) / 6), y = lerp(0, yPl, (k + 1) / 6);
        G.misc.box(xa, 0, za, xb, Math.max(0.14, y), zb, granS, granT, true);                            // broad west entrance steps climbing up into corridor
        const ca = lerp(47.0, 49.6, k / 6), cb = lerp(47.0, 49.6, (k + 1) / 6), yc = lerp(yPl, 0, (k + 1) / 6);
        G.misc.box(ca, 0, za, cb, Math.max(0.14, yc), zb, granS, granT, true);                           // broad courtyard steps descending
      }
      G.bplain.walls(38.4, za - 0.35, 41.2, za, 0, yPl + 0.15, 4, 4);
      G.bplain.walls(38.4, zb, 41.2, zb + 0.35, 0, yPl + 0.15, 4, 4);
      G.misc.box(40.7, 4.42, za - 0.3, 43.0, 4.60, zb + 0.3, C([150, 152, 156]), C([176, 178, 180]), false);
      for (const zt of [za + 0.2, (za + zb) / 2, zb - 0.2]) G.misc.tube([40.9, 4.60, zt], [42.95, 5.8, zt], 0.03, 4, white, false);
    }
    // stainless wheelchair ramp rail along the south side of T1–T2 wide west portal landing (d2_0002@38–40s)
    for (const z of [44.2, 45.4]) {
      for (let x = 38.6; x <= 42.6; x += 1.0) G.misc.cyl(x, z, 0.025, 0.025, yPl, yPl + 0.92, 5, steel, steel);
      for (const y of [yPl + 0.45, yPl + 0.92]) G.misc.tube([38.6, y, z], [42.6, y, z], 0.025, 5, steel, false);
    }
    // 2c) Continuous 1F WEST INTERIOR CORRIDOR running N–S through T3, T3–T2 block, T2, T2–T1 block, and T1 to the protruding SW stairwell
    //     (d2_0002@5–60s): raised granite floor, white plaster walls, small square windows on west outer brick wall, dark metal-grid ceiling,
    //     open on the east side where T3/T2/T1 1F south corridors meet it, and completely OPEN at both west canopy stairs (-7.8..-3.0 & 28.6..33.4)
    const west1FCorridor = (z0, z1, yF, hasOuterWall, xW, openEastZ0, openEastZ1) => {
      const x0 = xW || 43.0, xIn = x0 + 0.36, xOut = 46.96;
      if (hasOuterWall) G.bplain.walls(x0, z0, xIn, z1, 0, 4.2, 4, 4);                                   // outer west brick wall
      G.misc.gridBlock([xIn, xIn + 0.65, xOut - 0.65, xOut], [z0, z1], 0, yF, granS, i => i === 1 ? C([54, 56, 58]) : granT); // raised corridor floor w/ flush dark rubber runner
      G.misc.box(xIn + 0.02, yF, z0 + 0.02, xIn + 0.12, 4.18, z1 - 0.02, plaster, plaster, false);       // white west interior wall
      // split east interior wall around any open junction into a building's 1F south corridor
      const eSegs = (openEastZ0 !== undefined) ? [[z0 + 0.02, openEastZ0], [openEastZ1, z1 - 0.02]] : [[z0 + 0.02, z1 - 0.02]];
      for (const [ea, eb] of eSegs) if (eb > ea + 0.1) G.misc.box(xOut - 0.14, yF, ea, xOut - 0.02, 4.18, eb, plaster, plaster, false);
      G.misc.bottom(xIn + 0.12, z0, xOut - 0.14, z1, 3.65, ceilD);                                       // dark metal-grille ceiling
      for (let z = z0 + 0.6; z < z1 - 0.2; z += 0.9) G.misc.box(xIn + 0.12, 3.56, z, xOut - 0.14, 3.65, z + 0.06, ceilB, null, false);
      // indoor corridor props: wall-mounted TV screen, red/white fire hydrant cabinet & noticeboard (d2_0002@35–60s)
      if (z1 - z0 >= 6.5) {
        const zm = (z0 + z1) / 2;
        G.decal2.box(xOut - 0.20, yF + 1.35, zm - 0.45, xOut - 0.14, yF + 1.85, zm + 0.45, C([24, 28, 34]), C([38, 42, 48]), false); // wall TV
        G.decal2.box(xOut - 0.22, yF, zm + 1.1, xOut - 0.14, yF + 1.55, zm + 1.75, C([220, 218, 212]), C([192, 52, 46]), false);     // fire hydrant box
        G.decal2.wall(xOut - 0.23, zm + 1.15, xOut - 0.23, zm + 1.70, yF + 0.72, yF + 1.48, 0, 1, 0, 1, C([184, 48, 42]));
        G.decal.wall(xOut - 0.16, zm - 2.2, xOut - 0.16, zm - 1.2, yF + 0.95, yF + 2.1, 0, 1, 0, 1, C([226, 224, 218]));            // noticeboard
      }
      for (let z = z0 + 1.4; z < z1 - 1.0; z += 1.8) {
        if (hasOuterWall) for (const y of [1.85, 2.55]) G.decal.wall(xIn + 0.14, z + 0.22, xIn + 0.14, z - 0.22, y, y + 0.42, 0, 1, 0, 1, C([60, 66, 70]));
        if ((openEastZ0 === undefined || z < openEastZ0 - 0.6 || z > openEastZ1 + 0.6) && Math.floor((z - z0) / 4.2) !== Math.floor((z - 1.8 - z0) / 4.2)) {
          G.decal.wall(xOut - 0.16, z - 0.5, xOut - 0.16, z + 0.5, yF, yF + 2.25, 0, 1, 0, 1, doorB);
        }
      }
    };
    west1FCorridor(-26.3, -15.3, 0.85, true, 43.0, -17.9, -15.3);                                        // T3 1F west corridor (opens east into T3 south corridor!)
    west1FCorridor(-15.3, -7.8, 0.85, true);                                                             // T3–T2 block north half
    west1FCorridor(-3.0, -2.5, 0.85, true);                                                              // T3–T2 block south pier
    west1FCorridor(10.2, 21.2, 0.85, true, 43.0, 18.6, 21.2);                                            // T2 1F west corridor (opens east into T2 south corridor!)
    west1FCorridor(21.2, 28.6, 0.85, true);                                                              // T2–T1 block north half
    west1FCorridor(33.4, 34.0, 0.85, true);                                                              // T2–T1 block south pier
    west1FCorridor(47.2, 56.6, 0.85, false, 43.2);                                                       // T1 1F west corridor (41..43.2 is solid outer wall)
    // Open junction at T1 SW end (56.6..61.6): west corridor meets T1's south 1F open corridor & turns west past the protruding SW stairwell (d2_0002@48–55s)
    G.misc.box(41.0, 0, 59.2, 47.0, 0.85, 61.6, granS, granT, true);
    G.misc.box(43.2, 0, 56.6, 47.0, 0.85, 59.2, granS, granT, true);
    G.misc.bottom(41.0, 59.2, 47.0, 61.6, 3.65, ceilD);
    G.misc.wall(43.4, 61.56, 45.8, 61.56, 0.85, 3.2, 0, 1, 0, 1, glD);                                   // stairwell entry door + window on protruding SW stairwell (d2_0002@55s)
    for (let k = 0; k < 4; k++) G.misc.box(41.0 - (k + 1) * 0.35, 0, 59.2, 41.0 - k * 0.35, 0.85 - (k + 1) * 0.18, 61.6, granS, granT, true);
    // Open pass-through west canopy staircases (-7.8..-3.0 & 28.6..33.4; d2_0002@5.5s): NO glass wall! Stairs climb straight into the 1F west corridor & through to the courtyard
    for (const [zD0, zD1] of [[-7.8, -3.0], [28.6, 33.4]]) {
      G.misc.box(42.0, 0, zD0, 54.0, 0.85, zD1, granS, granT, true);                                     // continuous raised pass-through landing into 1F west corridor & courtyard
      G.misc.bottom(43.0, zD0, 54.0, zD1, 3.65, ceilD);
      for (let x = 43.8; x < 53.6; x += 1.4) G.misc.box(x, 3.56, zD0, x + 0.08, 3.65, zD1, ceilB, null, false);
      for (let k = 0; k < 6; k++) {
        const xa = lerp(39.2, 42.0, k / 6), xb = lerp(39.2, 42.0, (k + 1) / 6), y = lerp(0, 0.85, (k + 1) / 6);
        G.misc.box(xa, 0, zD0, xb, Math.max(0.12, y), zD1, granS, granT, true);                          // west granite entrance stairs up to corridor
        const ea = lerp(54.0, 56.4, k / 6), eb = lerp(54.0, 56.4, (k + 1) / 6), ye = lerp(0.85, 0, (k + 1) / 6);
        G.misc.box(ea, 0, zD0, eb, Math.max(0.12, ye), zD1, granS, granT, true);                         // courtyard steps descending east
      }
      // flanking low brick hedge planters beside the west steps (d2_0002@5.5s)
      for (const [pa, pb] of [[zD0 - 1.35, zD0], [zD1, zD1 + 1.35]]) {
        G.bplain.walls(39.4, pa, 43.0, pb, 0, 0.82, 4, 4);
        G.misc.box(39.55, 0.82, pa + 0.14, 42.85, 1.32, pb - 0.14, hedgeC, hedgeT, true);
      }
      G.misc.box(40.2, 3.95, zD0 - 0.35, 43.0, 4.12, zD1 + 0.35, steel, glPane, false);                  // cantilevered glass-and-steel canopy
      for (const zt of [zD0 + 0.15, zD1 - 0.15]) G.misc.tube([40.4, 4.12, zt], [42.95, 5.25, zt], 0.03, 4, white, false);
      // dual sorted recycling trash bin beside the west canopy steps (d2_0002@5.5s)
      G.misc.box(38.45, 0, zD0 - 1.25, 38.95, 0.85, zD0 - 0.72, C([210, 146, 98]), C([62, 68, 74]), true);
      G.misc.box(38.45, 0, zD0 - 0.68, 38.95, 0.85, zD0 - 0.15, C([58, 92, 134]), C([62, 68, 74]), true);
    }
    // low brick ventilation shafts with pale horizontal louver grilles along courtyard edges of the west brick blocks (d2_0002@14–22s)
    for (const [vz0, vz1] of [[-14.9, -8.2], [21.6, 28.2]]) {
      G.bplain.walls(54.0, vz0, 55.3, vz1, 0, 1.22, 4, 4);
      G.misc.top(54.0, vz0, 55.3, vz1, 1.22, 1, 1, granT);
      G.decal.wall(55.33, vz1 - 0.35, 55.33, vz0 + 0.35, 0.25, 1.02, 0, 1, 0, 1, C([172, 166, 152]));
      for (let y = 0.36; y <= 0.96; y += 0.15) G.decal2.box(55.31, y, vz0 + 0.35, 55.38, y + 0.04, vz1 - 0.35, C([122, 118, 108]), null, false);
    }
    // 2e) REAL 3D OPEN CORRIDORS + ASYMMETRIC CLASSROOM AC BOXES on Teaching 1–4 & East Spine (MC N-S sections & 05_teach_bridges!):
    //     - T4: NORTH open 2F–5F corridor (-63.5..-60.9) above 1F brick arches; SOUTH classroom wall (-51.5) w/ 3D projecting brick AC boxes;
    //     - T3, T2, T1: SOUTH raised 1F colonnade (round brick columns per d2_0002@14–25/65s) reaching all the way to x=47 (meeting 1F west corridor!) + OPEN 2F–4F corridors (2.6 m deep);
    //     - East spine: WEST open 2F–4F courtyard corridors (104..106.4) + wide open 11 m 1F east piloti + wide 5.5 m 1F east corridor through T3, T2, T1 to T1 SE stairwell.
    buildOpenCorridor('x', 43.0, 104.0, -60.9, -63.5, [4.4, 8.2, 12.0, 15.8], H5 - 1.3, { pitch: 2.15, pierW: 0.44, pierD: 0.58, endA: true, endB: true, yBase: 4.4 });   // stands on the arcade wall
    buildACBoxes('x', -51.5, 1, [52.0, 62.5, 73.0, 83.5, 94.0], [4.4, 8.2, 12.0, 15.8], { w: 2.4, d: 0.92, h: 1.30 });
    for (const [xA, xB, zIn, zOut, zNorth, stairs, x2F] of [
      [47.0, 104.0, -17.9, -15.3, -26.3, [[56.0, 62.6], [96.8, 103.0]], 54.0],
      [47.0, 104.0, 18.6, 21.2, 10.2, [[56.0, 62.6], [96.8, 103.0]], 54.0],
      [47.0, 104.0, 56.6, 59.2, 47.2, [], 47.0]
    ]) {
      const yC = 0.85;
      G.misc.box(xA, 0, zIn, xB, yC, zOut, granS, granT, true);                                          // raised 1F south corridor terrace reaching west corridor (x=47)
      G.decal.wall(xA + 0.4, zIn + 0.06, xB - 0.4, zIn + 0.06, yC, 4.1, 0, 1, 0, 1, glD);                 // recessed 1F classroom strip glazing
      for (let x = xA + 1.6; x <= xB - 0.8; x += 7.4) {
        G.misc.cyl(x, zOut - 0.45, 0.36, 0.36, yC, 4.2, 12, bk, x - 0.36 >= x2F + 0.42 ? null : bk);    // round brick colonnade columns along south rim (d2_0002@14/65s); no cap where the corridor deck lies on it
        if (x + 3.8 < xB - 2.0) G.decal2.wall(x + 2.6, zIn + 0.11, x + 4.4, zIn + 0.11, yC, yC + 2.45, 0, 1, 0, 1, wood); // recessed wooden classroom doors
      }
      // REAL 3D OPEN 2F–4F SOUTH CORRIDOR directly above the 1F colonnade!
      buildOpenCorridor('x', x2F, xB, zIn, zOut, [4.2, 8.0, 11.8], H4 - 1.3, { pitch: 2.2, pierW: 0.42, pierD: 0.56, endA: true, endB: true });
      // Projecting 3D brick AC balcony boxes on the NORTH classroom wall (skip lower floor where 2F courtyard brick pavilion abuts at x=85..97!)
      buildACBoxes('x', zNorth, -1, [57.5, 67.0, 76.5, 86.0, 95.5], [4.2, 8.0, 11.8], { w: 2.35, d: 0.92, h: 1.30, skip: (u, y) => u > 83.2 && u < 98.8 && y < 8.0 });
      for (const [sx0, sx1] of stairs) {
        for (let k = 0; k < 5; k++) {
          const za = zOut + k * 0.42, zb = zOut + (k + 1) * 0.42, y = lerp(yC, 0.08, (k + 1) / 5);
          G.misc.box(sx0, 0, za, sx1, y, zb, granS, granT, true);                                        // wide granite stairs down to courtyard / driveway
        }
      }
    }
    // East spine: WEST open 2F–4F courtyard corridors across both southern courtyards + EAST facade 3D projecting brick AC boxes (photos/segate.jpg)
    // + T1 SE open 2F–4F glass-railed balcony bay (d2_0003@26s)
    buildOpenCorridor('z', -15.3, 10.2, 106.4, 104.0, [4.4, 8.2, 12.0], H4 - 1.3, { pitch: 2.3, pierW: 0.40, pierD: 0.52 });
    buildOpenCorridor('z', 21.2, 47.2, 106.4, 104.0, [4.4, 8.2, 12.0], H4 - 1.3, { pitch: 2.3, pierW: 0.40, pierD: 0.52 });
    buildACBoxes('z', 115.0, 1, [-12.0, -5.5, 1.0, 7.5, 24.5, 31.0, 37.5, 44.0], [4.4, 8.2, 12.0], { w: 2.35, d: 0.90, h: 1.30 });
    // three red fire hydrants standing in the grass strip outside east spine (d2_0003@60s) & colorful sorted trash bins at T4 SE (d2_0003@72–75s)
    const hydR = C([188, 42, 42]), hydT = C([210, 56, 56]);
    for (const zh of [1.8, 3.1, 4.4]) {
      G.misc.cyl(117.5, zh, 0.11, 0.09, 0, 0.78, 8, hydR, hydT);
      G.misc.cyl(117.5, zh, 0.14, 0.14, 0.56, 0.68, 8, hydR, hydT);
      G.misc.box(117.56, 0.48, zh - 0.14, 117.64, 0.66, zh + 0.14, hydT, C([238, 236, 230]), false);
    }
    for (const [zb, col, lid] of [[-49.8, C([46, 136, 72]), C([38, 116, 62])], [-49.1, C([44, 96, 166]), C([38, 82, 146])], [-48.4, C([216, 98, 98]), C([192, 78, 78])], [-47.6, C([212, 152, 106]), C([72, 78, 84])]]) {
      G.misc.box(115.2, 0.08, zb - 0.28, 115.85, 0.92, zb + 0.28, col, lid, true);
    }
    for (const y of [4.4, 8.2, 12.0]) {
      G.misc.box(104.0, y - 0.34, 56.6, 109.5, y, 59.18, bk, granT, false);
      G.misc.wall(104.1, 59.04, 109.4, 59.04, y, y + 1.05, 0, 1, 0, 1, railG);
      G.misc.wall(109.4, 59.04, 104.1, 59.04, y, y + 1.05, 0, 1, 0, 1, railG);
      G.misc.box(104.1, y + 1.05, 58.99, 109.4, y + 1.12, 59.09, steel, steel, false);
    }
    // tall recessed glazed slots where the spine meets the stair ends of 教学楼 1 and 3 and the south side of 教学楼 2 (MC east elevation)
    for (const [za, zb] of [[46.3, 47.2], [21.2, 22.1], [-27.2, -26.3]]) {
      G.decal.wall(115.05, zb, 115.05, za, 4.4, H4 - 0.9, 0, 1, 0, 1, C([30, 38, 46]));
      for (const y of [8.3, 12.1]) G.misc.box(115.0, y - 0.06, za, 115.12, y + 0.06, zb, frL, frL, false);
      for (const z of [za, zb]) G.misc.box(115.0, 4.4, z - 0.05, 115.14, H4 - 0.9, z + 0.05, frL, frL, false);
    }
    // 2f) EAST SPINE WIDE OPEN 1F PILOTI (104..115 = 11 m wide under courtyard spans w/ round brick columns, d2_0003@60–75s)
    //     + WIDE CONTINUOUS 1F EAST CORRIDOR (104.0..109.5 = 5.5 m wide through T3, T2, T1) + T1 SE south entrance portal & protruding SE stairwell (d2_0003@25–26s)
    for (const [z0, z1, zp1, zp2] of [[-33.8, -26.3, -30.0, -30.0], [-15.3, 10.2, -7.2, 1.6], [21.2, 47.2, 29.4, 38.2]]) {
      G.misc.top(104.0, z0, 115.0, z1, 0.08, 1, 1, granT);
      // Continuous pale granite east terrace kerb + 2 low steps along the lakeside road
      G.misc.box(115.0, 0, z0, 115.9, 0.36, z1, granS, granT, true);
      G.misc.box(115.9, 0, z0, 116.5, 0.18, z1, granS, granT, true);
      // Paired round brick structural columns supporting the wide 11 m open piloti ceiling (d2_0003@60–72s)
      for (const zp of (zp1 === zp2 ? [zp1] : [zp1, zp2])) {
        G.misc.cyl(104.7, zp, 0.44, 0.44, 0.08, 4.4, 14, bk, z0 > -20 ? null : bk);                  // capless where the spine corridor deck lies on it
        G.misc.cyl(113.8, zp, 0.44, 0.44, 0.08, 4.4, 14, bk, bk);
      }
      // Small recessed 1F glazed room set far back east (110.6..113.4) in south third of T3–T2 span, leaving 6.6+ m wide unobstructed east corridor!
      if (z0 !== -15.3) continue;
      G.bplain.walls(110.6, zp2 + 0.8, 113.4, z1, 0.08, 4.4, 4, 4);
      G.decal.wall(113.45, z1 - 0.6, 113.45, zp2 + 1.1, 0.36, 3.8, 0, 1, 0, 1, glD);
      for (let z = zp2 + 1.1; z <= z1 - 0.5; z += 2.2) G.misc.box(113.42, 0.36, z - 0.04, 113.52, 3.8, z + 0.04, frL, frL, true);
    }
    // Wide continuous 1F east corridor bays inside T3 (-26.3..-15.3), T2 (10.2..21.2), and T1 (47.2..59.2):
    // full 5.5 m width (104.0..109.5), open west into each building's south 1F colonnade, white east stairwell wall w/ door, dark metal-grid ceiling, wide steps
    for (const [z0, z1, zOpenS] of [[-26.3, -15.3, -17.9], [10.2, 21.2, 18.6], [47.2, 59.2, 56.6]]) {
      G.misc.box(104.0, 0, z0, 109.5, 0.85, z1, granS, granT, true);
      G.misc.box(109.34, 0.85, z0 + 0.02, 109.48, 4.35, z1 - 0.02, plaster, plaster, false);             // white east corridor wall
      G.misc.box(104.02, 0.85, z0 + 0.02, 104.34, 4.35, zOpenS, plaster, plaster, false);                // white west wall north of south corridor opening
      G.misc.bottom(104.34, z0, 109.34, z1, 3.65, ceilD);                                                // wide dark metal-grid ceiling
      for (let z = z0 + 0.6; z < z1 - 0.2; z += 0.9) G.misc.box(104.34, 3.56, z, 109.34, 3.65, z + 0.06, ceilB, null, false);
      G.decal.wall(109.32, (z0 + z1) / 2 - 0.85, 109.32, (z0 + z1) / 2 + 0.85, 0.85, 3.15, 0, 1, 0, 1, doorB); // stairwell door
      G.misc.cyl(104.35, z1 - 0.45, 0.40, 0.40, 0.85, 4.35, 14, bk, bk);                                 // corner round brick column (d2_0003@25–26s)
      for (let k = 0; k < 4; k++) {
        G.misc.box(104.35, 0, z0 - (k + 1) * 0.36, 109.35, 0.85 - (k + 1) * 0.19, z0 - k * 0.36, granS, granT, true); // wide north steps
        G.misc.box(104.35, 0, z1 + k * 0.36, 109.35, 0.85 - (k + 1) * 0.19, z1 + (k + 1) * 0.36, granS, granT, true); // wide south steps
      }
    }
    // T1 SE south entrance portal flanking brick planter + projecting canopy ledge + continuous low hedges along T1 south & SW stair flank (d2_0002@70–78s, d2_0003@23–26.5s)
    G.misc.box(103.6, 4.15, 59.2, 109.7, 4.45, 59.95, bk, capC, false);
    G.bplain.walls(101.8, 59.2, 104.1, 60.8, 0, 0.85, 4, 4);
    G.misc.box(101.95, 0.85, 59.35, 103.95, 1.32, 60.65, hedgeC, hedgeT, true);
    G.misc.box(47.0, 0.85, 58.92, 104.0, 1.38, 59.2, bk, granT, false);                                        // low 1F south corridor parapet facing T1 south lawn (d2_0002@74s)
    G.misc.box(47.0, 0, 59.22, 101.7, 0.72, 60.15, hedgeC, hedgeT, true);                                      // continuous trimmed green hedge along T1 south facade
    G.misc.box(47.02, 0, 60.15, 47.95, 0.72, 65.5, hedgeC, hedgeT, true);                                      // clipped hedge hugging east side of T1 SW stair tower (d2_0002@78s)
    for (const [zE0, zE1] of [[-26.3, -15.3], [10.2, 21.2], [47.2, 61.8]]) {
      const zM = (zE0 + zE1) / 2;
      for (const yw of [3.6, 9.6]) for (let k = 0; k < 4; k++) {
        const zw = lerp(zE0 + 1.5, zE1 - 1.5, k / 3);
        G.decal.wall(115.04, zw + 0.45, 115.04, zw - 0.45, yw, yw + 0.95, 0, 1, 0, 1, holeC);             // neat 2×4 small square windows on east stairwell ends
      }
      G.decal.wall(115.04, zM + 1.35, 115.04, zM - 1.35, 0.3, 3.1, 0, 1, 0, 1, glD);                      // east stairwell 1F exit door
      G.misc.box(115.0, 0, zM - 1.6, 116.4, 0.3, zM + 1.6, granS, granT, true);
    }
    // Small square windows on south face of the protruding SE stairwell (109.5..115, z=61.8)
    for (const yw of [3.6, 9.6]) for (const xw of [110.6, 113.0]) G.decal.wall(xw, 61.84, xw + 0.9, 61.84, yw, yw + 0.95, 0, 1, 0, 1, holeC);
    // 2g) Recessed 1F glazed doors & pale granite entrance steps on north courtyard faces of all three 2F brick pavilions (85..97)
    for (const zN of [-34.2, -1.5, 35.0]) {
      G.decal.wall(94.2, zN - 0.04, 87.8, zN - 0.04, 0.48, 3.25, 0, 1, 0, 1, glD);
      for (const x of [87.8, 91.0, 94.2]) G.decal2.box(x - 0.05, 0.48, zN - 0.08, x + 0.05, 3.25, zN + 0.02, frL, frL, true);
      G.misc.box(87.4, 0, zN - 1.2, 94.6, 0.48, zN, granS, granT, true);
      for (let k = 0; k < 3; k++) G.misc.box(87.4, 0, zN - 1.2 - (k + 1) * 0.38, 94.6, 0.48 - (k + 1) * 0.14, zN - 1.2 - k * 0.38, granS, granT, true);
    }
    // Low brick retaining plinth & trimmed green hedges along the raised 1F west terrace cleanly split around EVERY staircase (hd_0012_libt4)
    for (const [za, zb] of [[-25.8, -19.6], [-18.6, -9.4], [9.4, 12.6], [18.8, 27.0]]) {
      G.bplain.walls(40.2, za, 43.0, zb, 0, 0.92, 4, 4);
      G.misc.box(40.4, 0.92, za + 0.2, 42.8, 1.48, zb - 0.2, hedgeC, hedgeT, true);
    }
    // 3) Neat grids of small square holes on the SOUTH 2/3 ONLY of T1, T2, T3 west end walls (continuing onto T1's protruding SW stair tower; photos/gate.jpg, photos/teach.jpg!)
    for (const [xw, zH0, zH1, yMax, zSkip1F] of [[43.0, -22.2, -16.0, 14.5, 99], [43.0, 14.3, 20.5, 14.5, 99], [41.0, 51.6, 64.2, 19.6, 58.6]]) {
      for (let y = 2.4; y <= yMax; y += 3.85) {
        for (let z = zH0; z <= zH1; z += 1.45) {
          if (y < 5.0 && z >= zSkip1F && z < 61.8) continue;
          G.decal.wall(xw - 0.03, z, xw - 0.03, z + 0.56, y, y + 0.56, 0, 1, 0, 1, holeC);
          G.decal.wall(xw - 0.03, z, xw - 0.03, z + 0.56, y + 1.0, y + 1.56, 0, 1, 0, 1, holeC);
        }
      }
    }
    // 4) Low glass-roofed stairwell/courtyard pavilions (relocated clear of staircases to T3 & T2 west fronts per clean_teach_west!) & campus noticeboards
    for (const [za, zb] of [[-24.2, -19.2], [13.2, 18.2]]) {
      G.misc.box(36.8, 0, za, 39.6, 0.85, zb, granS, granT, true);
      G.misc.box(36.8, 2.45, za, 39.6, 2.62, zb, steel, glPane, false);
      for (const x of [36.88, 39.52]) for (const z of [za + 0.08, zb - 0.08]) G.decal.box(x - 0.06, 0.85, z - 0.06, x + 0.06, 2.45, z + 0.06, steel, steel, true);
      G.misc.wall(36.84, za, 36.84, zb, 0.85, 2.45, 0, 1, 0, 1, glPane);
    }
    for (let z = -14; z <= 34; z += 6.2) {
      if ((z > -9 && z < 10) || (z > 27 && z < 47)) continue;
      G.misc.box(35.2, 0.6, z - 1.6, 35.42, 2.25, z + 1.6, steel, boardBg, true);
      G.decal.wall(35.18, z - 1.48, 35.18, z + 1.48, 0.72, 2.12, 0, 1, 0, 1, boardBg);
      for (const dz of [-1.5, 1.5]) G.misc.cyl(35.31, z + dz, 0.05, 0.05, 0, 2.35, 5, steel, steel);
    }
    // 5) T2–T3 courtyard central glass skylight framed by green hedge & dark wood deck (DJI_0132@98s)
    G.misc.top(66.8, -12.6, 77.2, -2.6, 0.04, 1, 1, C([106, 76, 68]));
    G.misc.box(68.2, 0.04, -11.4, 75.8, 0.62, -3.8, C([60, 104, 48]), C([72, 120, 56]), true);
    G.misc.box(69.6, 0.4, -10.0, 74.4, 1.35, -5.2, steel, glPane, true);
  })();

  /* --- 行政楼 (-2.2 m, 2024-09 fly-over): the main entrance is on the south face, in its eastern half: a glazed lobby between brick
         piers, and in front of it a pale stone forecourt a few steps above the ground --- */
  (function () {
    const glass = C([50, 62, 72]), frame = C([214, 216, 212]), stoneS = C([196, 192, 184]), stoneT = C([214, 210, 202]), z = 17.86;
    G.decal.wall(-58, z, -32, z, 0.5, 3.7, 0, 1, 0, 1, glass);
    for (let x = -58; x <= -31.99; x += 4.3333) G.bplain.walls(x - 0.35, 17.8, x + 0.35, 18.25, 0, 3.7, 4, 4);
    for (let x = -55.8333; x < -32; x += 4.3333) G.misc.box(x - 0.04, 0.5, z, x + 0.04, 3.7, z + 0.06, frame, frame, true);
    G.misc.box(-58.35, 3.7, 17.82, -31.65, 4.0, 18.3, C([150, 152, 156]), C([176, 178, 180]), false);
    G.misc.wallsIn(-58.6, 17.8, -31, 28.8, 0, 0.5, 1, 1, stoneS, { skip: [1] });
    G.misc.top(-58.6, 17.8, -31, 28.8, 0.5, 1, 1, stoneT);
    for (let k = 1; k <= 3; k++) {
      G.misc.box(-58.6, 0, 28.8 + (k - 1) * 0.36, -31, 0.5 - k * 0.125, 28.8 + k * 0.36, stoneS, stoneT, true);                 // steps to the south
      G.misc.box(-31 + (k - 1) * 0.36, 0, 19.8, -31 + k * 0.36, 0.5 - k * 0.125, 28.8, stoneS, stoneT, true);                   // and to the east, towards the lawn
    }
  })();

  /* --- 东门 (verified against DJI_0136 d136_15.jpg & DJI_0138_06.jpg):
         NO overhead road canopy! Real compact red-brick flat-roofed guardhouse with dark glass windows on the NW side,
         flanking low brick gate piers, silver retractable electric sliding gate, and yellow/black vehicle barrier arms --- */
  (function () {
    const gx = 355, gz = -35, ca = Math.cos(ROT), sa = Math.sin(ROT), L = (lx, lz) => [gx + lx * ca - lz * sa, gz + lx * sa + lz * ca];
    const bk = C(PAL.brick), roofD = C([76, 78, 84]), glD = C([34, 44, 52]), steel = C([188, 192, 196]), barY = C([232, 186, 42]);
    // NW guardhouse (DJI_20261130 0050@1–11s): a tall brick block, its ground floor opened up on the gate side by a glazed duty booth
    const gh = L(-1.6, -8.0);
    G.misc.rbox(gh[0], gh[1], 3.0, 2.6, 0, 5.6, ROT, bk, roofD);
    G.misc.rbox(gh[0], gh[1], 3.25, 2.85, 5.6, 5.85, ROT, roofD, C([108, 110, 116]));
    const gb = L(1.0, -8.0);
    G.misc.rbox(gb[0], gb[1], 0.55, 2.35, 0.5, 3.0, ROT, C([120, 160, 176]), C([96, 100, 106]));                   // glass booth
    G.misc.rbox(gb[0], gb[1], 0.62, 2.45, 3.0, 3.25, ROT, C([96, 100, 106]), C([96, 100, 106]));
    // a row of grey steel sign slabs of different heights in front of it, one carrying the school badge
    const slabC = C([132, 138, 144]), slabT = C([150, 156, 162]);
    [[-6.2, -9.4, 0.55, 3.2], [-5.0, -9.5, 0.7, 2.5], [-3.6, -9.3, 0.5, 3.6], [-2.4, -9.6, 0.75, 2.8], [-1.0, -9.4, 0.5, 3.3]].forEach(([lx, lz, hw, h], i) => {
      const p = L(lx, lz); G.misc.rbox(p[0], p[1], hw, 0.07, 0, h, ROT, slabC, slabT);
      if (i === 2) { const q = L(lx, lz + 0.09); G.misc.cyl(q[0], q[1], 0.28, 0.28, 2.6, 2.62, 12, C([236, 238, 240])); }
    });
    // flanking brick gate piers + tall dark-grey picket sliding gate + vehicle barrier arm
    for (const [lx, lz] of [[0, -4.7], [0, 4.7]]) {
      const p = L(lx, lz); G.misc.rbox(p[0], p[1], 0.42, 0.42, 0, 2.35, ROT, bk, C(PAL.cap));
    }
    const gateC = C([92, 96, 102]);
    for (let k = 0; k <= 20; k++) { const p = L(0, -4.2 + k * 0.29); G.misc.rbox(p[0], p[1], 0.03, 0.03, 0.1, 2.05, ROT, gateC, gateC); }
    for (const y of [0.2, 1.9]) { const p = L(0, -1.3); G.misc.rbox(p[0], p[1], 0.05, 2.95, y, y + 0.1, ROT, gateC, gateC); }
    const bp = L(-2.4, -4.4), ba = L(-2.4, -1.4);
    G.misc.rbox(bp[0], bp[1], 0.22, 0.22, 0, 1.05, ROT, barY, C([42, 44, 48]));
    G.misc.rbox(ba[0], ba[1], 0.05, 2.75, 0.88, 0.98, ROT, barY, barY);
  })();

  /* --- campus perimeter boundary walls (2026-12-01 user schematics & Day 2 footage 0002/0003, plus 0050@20–38s):
         1) Railing walls (red on schematics): square red-brick piers about every 3.4 m on a low brick plinth with pale coping,
            black steel vertical bars under a top rail — east/north of the field (with vehicle sliding gate), south of 东门 along
            金达南路 to the river, south of the 南门 east driveway 车入口, and along the west/south campus edge (下应南路 → 日丽东路 → 南门);
         2) Concrete walls (black on schematics, 0002@125–189s & 0003@15–155s): weathered grey plastered concrete wall (~2.4 m tall
            with dark base plinth and coping) wrapping the wooded SE corner and running NE along the car park & wild lot to the river,
            with an opening for 东南门's arched dark-green turnstile canopy --- */
  (function () {
    const pierC = C([132, 66, 54]), capC = C([198, 194, 186]), railC = C([40, 42, 46]), gateC = C([150, 154, 158]);
    const concW = C([170, 168, 160]), concB = C([122, 120, 114]), concT = C([148, 146, 138]);
    const railingWall = (P, gateSpec) => {
      for (let i = 0; i < P.length - 1; i++) {
        const a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, ang = Math.atan2(uz, ux);
        const n = Math.max(1, Math.round(L / 3.4)), step = L / n, at = s => [a[0] + ux * s, a[1] + uz * s];
        const kg = (gateSpec && i === gateSpec.seg) ? Math.floor(gateSpec.at / step) : -9;
        for (let k = i ? 1 : 0; k <= n; k++) {
          const p = at(k * step), h = k === kg || k === kg + 1 ? 2.6 : 2.3;
          G.misc.rbox(p[0], p[1], 0.28, 0.28, 0, h, ang, pierC, pierC);
          G.misc.rbox(p[0], p[1], 0.34, 0.34, h, h + 0.12, ang, capC, capC);
        }
        for (let k = 0; k < n; k++) {
          const s0 = k * step + 0.28, s1 = (k + 1) * step - 0.28, m = at((s0 + s1) / 2), hl = (s1 - s0) / 2, p0 = at(s0), p1 = at(s1);
          if (k === kg) {                                                                                   // the sliding vehicle gate
            G.bars.wall(p0[0], p0[1], p1[0], p1[1], 0.1, 2.0, 0, (s1 - s0) * 0.8, 0, 1.9);
            for (const y of [0.1, 1.05, 1.95]) G.misc.rbox(m[0], m[1], hl, 0.03, y, y + 0.06, ang, gateC, gateC);
            continue;
          }
          G.misc.rbox(m[0], m[1], hl, 0.13, 0, 0.5, ang, pierC, pierC);                                     // brick plinth
          G.misc.rbox(m[0], m[1], hl, 0.17, 0.5, 0.56, ang, capC, capC);                                    // its coping
          G.bars.wall(p0[0], p0[1], p1[0], p1[1], 0.56, 1.96, s0, s1, 0, 1.40);
          G.misc.rbox(m[0], m[1], hl, 0.03, 1.96, 2.03, ang, railC, railC);                                 // top rail
        }
      }
    };
    const concreteWall = (P) => {
      for (let i = 0; i < P.length - 1; i++) {
        const a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
        G.misc.rbox(mx, mz, L / 2 + 0.16, 0.18, 0, 0.32, ang, concB, concB);                                // weathered dark base strip
        G.misc.rbox(mx, mz, L / 2 + 0.16, 0.16, 0.32, 2.38, ang, concW, concT);                             // plastered concrete wall body
        G.misc.rbox(mx, mz, L / 2 + 0.18, 0.19, 2.38, 2.48, ang, concT, concT);                             // coping
      }
    };
    railingWall(BOUNDARY_FIELD, { seg: 0, at: 18.5 });
    railingWall(BOUNDARY_EAST_S);
    railingWall(BOUNDARY_SE_RAIL);
    railingWall(BOUNDARY_SW);
    concreteWall(BOUNDARY_SE_CONC_1);
    concreteWall(BOUNDARY_SE_CONC_2);
    // overgrown lush riverside scrub strictly on the river (NE) side of the SE concrete wall opposite the Gym (d2_0003@160–195s, 0004, 0005)
    for (let k = 0; k < 14; k++) {
      const t = (k + 0.5) / 14, sx = lerp(190.5, 274.5, t) + 0.95, sz = lerp(28.0, 93.5, t) - 1.15;
      const r = 0.92 + (k % 3) * 0.25, h = 1.05 + (k % 4) * 0.26;
      G.misc.cyl(sx, sz, r, r * 0.72, 0, h, 7, C([58, 96, 46]), C([74, 116, 54]));
    }
    // Riverside brick promenade, glass-and-steel riverbank railings, lifebuoys & south sunken wedge bay w/ red-brick retaining walls & steps
    // (user satellite & d2_0003@80–120s): runs along west bank x=131 south of car bridge (-34..46.8) and along diagonal SE edge (131,46.8 -> 142.5,33.8)
    const rDeck = C([184, 166, 152]), rStepS = C([158, 156, 150]), rStepT = C([202, 200, 194]);
    const rGlass = C([162, 198, 204]), rSteel = C([206, 210, 214]), buoyC = C([218, 92, 54]);
    const glassEdge = (ax, az, bx, bz, y0) => {
      const L = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.round(L / 1.65));
      G.misc.quad([ax, y0, az], [bx, y0, bz], [bx, y0 + 1.02, bz], [ax, y0 + 1.02, az], null, rGlass);
      G.misc.quad([bx, y0, bz], [ax, y0, az], [ax, y0 + 1.02, az], [bx, y0 + 1.02, bz], null, rGlass);
      G.misc.tube([ax, y0 + 1.04, az], [bx, y0 + 1.04, bz], 0.032, 5, rSteel, false);
      for (let k = 0; k <= n; k++) G.decal.cyl(lerp(ax, bx, k / n), lerp(az, bz, k / n), 0.028, 0.028, y0, y0 + 1.04, 5, rSteel, rSteel);
    };
    G.misc.box(128.4, 0, -34.0, 130.98, 0.08, 46.8, rStepS, rDeck, true);                                     // waterside brick walkway above ground
    glassEdge(130.88, -34.0, 130.88, 46.75, 0.08);                                                            // continuous west riverbank glass railing
    for (const zb of [-18.0, 22.0]) {                                                                         // bright orange lifebuoys hung on railing (d2_0003@85s)
      G.misc.box(130.78, 0.34, zb - 0.34, 130.98, 1.02, zb + 0.34, buoyC, buoyC, false);
      G.decal.box(130.76, 0.50, zb - 0.18, 131.00, 0.86, zb + 0.18, rGlass, rGlass, false);
    }
    for (const zs of [-24.0, 6.0]) {                                                                          // granite terrace steps beside lakeside road
      for (let k = 0; k < 3; k++) G.misc.box(127.3 + k * 0.36, 0, zs - 1.5, 127.66 + k * 0.36, 0.42 - k * 0.11, zs + 1.5, rStepS, rStepT, true);
    }
    // South wedge landing & red-brick retaining walls + granite steps + diagonal waterside glass-railed path (d2_0003@100–115s)
    G.bplain.walls(127.4, 34.0, 128.4, 41.2, 0, 1.02, 4, 4);                                                  // west brick retaining wall along road
    G.misc.top(127.36, 33.96, 128.44, 41.24, 1.03, 1, 1, capC);
    G.bplain.walls(129.8, 34.0, 130.9, 39.0, 0, 1.02, 4, 4);                                                  // east brick retaining wall framing the steps
    G.misc.top(129.76, 33.96, 130.94, 39.04, 1.03, 1, 1, capC);
    for (let k = 0; k < 4; k++) G.misc.box(128.4, 0, 34.2 + k * 0.42, 129.8, 0.52 - k * 0.11, 34.62 + k * 0.42, rStepS, rStepT, true);
    // narrow glass-railed waterside strip flush with the diagonal SE water wedge (131,47.0 -> 150.5,25.0) + lifebuoy on grassy bank (d2_0003@105s)
    const dEnd = [lerp(131.0, 150.5, 0.54), lerp(47.0, 25.0, 0.54)];
    const ddx = dEnd[0] - 131.0, ddz = dEnd[1] - 47.0, dL = Math.hypot(ddx, ddz), dAng = Math.atan2(ddz, ddx);
    const nx = -ddz / dL, nz = ddx / dL;                                                                      // unit normal pointing SE (inland, away from water)
    G.misc.rbox((131.0 + dEnd[0]) / 2 + nx * 0.81, (47.0 + dEnd[1]) / 2 + nz * 0.81, dL / 2, 0.75, -0.45, 0.08, dAng, rStepS, rDeck);
    glassEdge(131.0 + nx * 0.12, 47.0 + nz * 0.12, dEnd[0] + nx * 0.12, dEnd[1] + nz * 0.12, 0.08);
    G.misc.cyl(137.5, 44.2, 0.34, 0.34, 0.02, 0.14, 10, buoyC, buoyC);
    // SE driveway vehicle gate (车入口, d2_0002@91–95s) between the protruding T1 SW stair/east house and BOUNDARY_SE_RAIL
    G.misc.rbox(38.5, 65.8, 0.28, 0.28, 0, 2.45, 0, pierC, capC);
    G.misc.box(38.1, 0, 66.2, 38.7, 1.05, 67.2, C([38, 40, 44]), C([62, 64, 68]), true);                    // barrier pedestal
    G.misc.box(38.34, 0.45, 67.2, 38.46, 1.15, 74.8, C([232, 232, 228]), C([204, 52, 48]), false);          // white-and-red fence barrier arm
  })();

  /* --- car park (outline, wall and gates marked by a student on satellite imagery & Day 2 0002@125–135s):
         东南门 arched dark-green turnstile canopy in the concrete wall opening, the booth at the vehicle entrance on 金达南路, and a hut in the trees --- */
  (function () {
    const body = C([212, 208, 200]), roofR = C([150, 62, 52]), steel = C([188, 192, 196]), canopyG = C([34, 64, 54]);
    // 东南门 (0002@125–135s): arched dark-green canopy over face-recognition turnstiles and silver retractable gate in the concrete wall gap
    const gx = 103.1, gz = 91.0, ang = Math.atan2(88.2 - 93.8, 106.0 - 100.2), ca = Math.cos(ang), sa = Math.sin(ang);
    const L = (u, v) => [gx + u * ca - v * sa, gz + u * sa + v * ca];
    for (let k = 0; k < 6; k++) {
      const a0 = k / 6, a1 = (k + 1) / 6, u0 = lerp(-2.7, 2.7, a0), u1 = lerp(-2.7, 2.7, a1);
      const y0 = 2.45 + 0.52 * Math.sin(Math.PI * a0), y1 = 2.45 + 0.52 * Math.sin(Math.PI * a1);
      const p0 = L(u0, -2.5), p1 = L(u0, 2.3), p2 = L(u1, 2.3), p3 = L(u1, -2.5);
      G.canopy.quad([p0[0], y0, p0[1]], [p1[0], y0, p1[1]], [p2[0], y1, p2[1]], [p3[0], y1, p3[1]], null, canopyG);
    }
    for (const u of [-2.6, 2.6]) for (const v of [-2.4, 0, 2.2]) { const p = L(u, v); G.misc.cyl(p[0], p[1], 0.05, 0.05, 0, 2.45, 5, steel); }
    for (const u of [-1.7, -0.55, 0.55, 1.7]) { const p = L(u, -0.4); G.misc.rbox(p[0], p[1], 0.12, 0.52, 0, 1.05, ang, steel, steel); }
    G.bars.wall(100.4, 93.6, 105.8, 88.4, 0.1, 1.9, 0, 5.4, 0, 1.8);
    G.misc.rbox(244, 123, 1.5, 1.5, 0, 2.7, ROT, body, roofR);
    // utility shed sitting cleanly INSIDE the concrete wall in the SW wooded corner (user satellite & d2_0002@175s)
    G.misc.rbox(65.5, 119.0, 2.6, 1.8, 0, 2.75, Math.atan2(93.8 - 134.5, 100.2 - 53.5), C([48, 116, 118]), roofR);
  })();

  /* --- arched bridges over the campus river. o.rail: metal railings; o.arches: number of brick arch spans (3 for road bridge per DJI_0132_04!) --- */
  const archBridge = (x0, x1, z0, z1, rise, o) => {
    o = o || {};
    const nSpan = o.arches || 1, nPer = o.arches ? 8 : 14, n = nSpan * nPer, yW = -1.5, deckT = 0.5, stoneC = o.deck || C([186, 180, 170]), soffit = C([110, 84, 74]), ph = o.rail ? 0.28 : 1.0, railC = C([214, 218, 220]), trimC = C([232, 230, 224]);
    const top = t => rise * Math.sin(Math.PI * t);
    const arch = t => {
      if (nSpan === 1) return yW + (rise + 1.5 - deckT) * Math.sin(Math.PI * clamp((t - 0.07) / 0.86, 0, 1));
      const u = (t * nSpan) % 1;
      if (u < 0.08 || u > 0.92) return yW;
      return yW + (top(t) + 1.5 - deckT) * Math.sin(Math.PI * (u - 0.08) / 0.84);
    };
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n, xa = lerp(x0, x1, t0), xb = lerp(x0, x1, t1);
      const ta = top(t0), tb = top(t1), aa = arch(t0), ab = arch(t1);
      G.bplain.quad([xa, aa, z1], [xb, ab, z1], [xb, tb + ph, z1], [xa, ta + ph, z1], [xa / 4, aa / 4, xb / 4, ab / 4, xb / 4, (tb + ph) / 4, xa / 4, (ta + ph) / 4]);
      G.bplain.quad([xb, ab, z0], [xa, aa, z0], [xa, ta + ph, z0], [xb, tb + ph, z0], [xb / 4, ab / 4, xa / 4, aa / 4, xa / 4, (ta + ph) / 4, xb / 4, (tb + ph) / 4]);
      G.misc.quad([xa, ta, z1 - 0.35], [xb, tb, z1 - 0.35], [xb, tb, z0 + 0.35], [xa, ta, z0 + 0.35], null, stoneC);                // deck
      G.misc.quad([xa, aa, z0], [xb, ab, z0], [xb, ab, z1], [xa, aa, z1], null, soffit);                                          // soffit
      G.misc.quad([xb, tb + ph, z1 - 0.35], [xa, ta + ph, z1 - 0.35], [xa, ta, z1 - 0.35], [xb, tb, z1 - 0.35], null, C(PAL.brickDark)); // parapet inner faces
      G.misc.quad([xa, ta + ph, z0 + 0.35], [xb, tb + ph, z0 + 0.35], [xb, tb, z0 + 0.35], [xa, ta, z0 + 0.35], null, C(PAL.brickDark));
      G.misc.quad([xa, ta + ph, z1], [xb, tb + ph, z1], [xb, tb + ph, z1 - 0.35], [xa, ta + ph, z1 - 0.35], null, C(PAL.cap));
      G.misc.quad([xa, ta + ph, z0 + 0.35], [xb, tb + ph, z0 + 0.35], [xb, tb + ph, z0], [xa, ta + ph, z0], null, C(PAL.cap));
      if (o.trim) {
        G.decal.quad([xa, aa, z1 + 0.03], [xb, ab, z1 + 0.03], [xb, ab + 0.2, z1 + 0.03], [xa, aa + 0.2, z1 + 0.03], null, trimC);
        G.decal.quad([xb, ab, z0 - 0.03], [xa, aa, z0 - 0.03], [xa, aa + 0.2, z0 - 0.03], [xb, ab + 0.2, z0 - 0.03], null, trimC);
      }
      if (o.rail) for (const z of [z0 + 0.17, z1 - 0.17]) {
        G.misc.tube([xa, ta + ph + 0.92, z], [xb, tb + ph + 0.92, z], 0.055, 5, railC, false);
        G.misc.tube([xa, ta + ph + 0.48, z], [xb, tb + ph + 0.48, z], 0.03, 5, railC, false);
        if (k % 2 === 0) G.misc.cyl(xa, z, 0.045, 0.045, ta + ph, ta + ph + 0.92, 5, railC, railC);
        if (k === n - 1) G.misc.cyl(xb, z, 0.045, 0.045, tb + ph, tb + ph + 0.92, 5, railC, railC);
      }
    }
  };
  archBridge(127.5, 152, -46.4, -38.6, 0.72, { rail: true, trim: true, arches: 3, deck: C([112, 114, 120]) }); // 3-arch brick road bridge (DJI_0132_04!)
  archBridge(58.8, 91.5, -124.5, -118, 0.95, { rail: true, trim: true, deck: C([106, 108, 114]) });    // extended lotus-pond bridge spanning full west–east channel (photos/pond.jpg & DJI_0136@42s)

  /* --- 鄞州中学与蓝青学校的三道黑色竖杆分隔门 + 西北跨河红砖拱桥 (d1_0044@13–14s, DJI_0136@29s, MC & user markings):
         1) East dorm road gate at (228.0, -216.5), between 公寓楼 5 / west tennis courts and the northern 6F dorms;
         2) West dorm road gate at (96.5, -216.5), between 公寓楼 6 and 蓝青学校 SE corner;
         3) NW red-brick arched bridge crossing the canal west of 蓝青学校 ((-102.0,-225.5) -> (-85.0,-242.5)), with
            the 3rd black vertical-picket separator gate mounted directly across the bridge deck! --- */
  (function () {
    const gateB = C([38, 40, 44]), gateS = C([26, 28, 32]), gateCap = C([52, 56, 62]);
    const blackSeparatorGate = (cx, cz, span, ang, y0, wing) => {
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const pt = (u, v) => [cx + u * ca - v * sa, cz + u * sa + v * ca];
      const hw = span / 2;
      // Stout black square main gate posts
      for (const s of [-1, 1]) {
        const p = pt(s * hw, 0);
        G.misc.rbox(p[0], p[1], 0.13, 0.13, y0, y0 + 2.22, ang, gateB, gateS);
        G.misc.rbox(p[0], p[1], 0.16, 0.16, y0 + 2.22, y0 + 2.30, ang, gateCap, gateCap);
      }
      // Double-leaf gate horizontal rails (bottom, mid, top) + central meeting stiles + closely spaced vertical black pickets
      const addPanel = (ua, ub, hTop) => {
        const mid = pt((ua + ub) / 2, 0), hl = (ub - ua) / 2;
        for (const y of [y0 + 0.16, y0 + 1.12, y0 + hTop - 0.12]) {
          G.misc.rbox(mid[0], mid[1], hl, 0.028, y, y + 0.065, ang, gateB, gateS);
        }
        const nPick = Math.max(2, Math.round((ub - ua) / 0.24));
        for (let k = 0; k <= nPick; k++) {
          const u = lerp(ua + 0.06, ub - 0.06, k / nPick), p = pt(u, 0);
          G.misc.rbox(p[0], p[1], 0.022, 0.022, y0 + 0.16, y0 + hTop + 0.06, ang, gateB, gateCap);
        }
      };
      addPanel(-hw + 0.13, -0.05, 2.04);
      addPanel(0.05, hw - 0.13, 2.04);
      for (const u of [-0.04, 0.04]) {
        const p = pt(u, 0);
        G.misc.rbox(p[0], p[1], 0.036, 0.036, y0 + 0.16, y0 + 2.08, ang, gateB, gateCap);
      }
      // Flanking pedestrian / hedge-tie side wings on ground gates
      if (wing > 0) {
        for (const s of [-1, 1]) {
          const uIn = s * (hw + 0.13), uOut = s * (hw + wing);
          addPanel(Math.min(uIn, uOut), Math.max(uIn, uOut), 1.98);
          const pe = pt(uOut, 0);
          G.misc.rbox(pe[0], pe[1], 0.08, 0.08, y0, y0 + 2.08, ang, gateB, gateCap);
        }
      }
    };
    // Gates 1 & 2 across the east & west dormitory roads along the z = -216.5 boundary line (d1_0044@13s & MC)
    blackSeparatorGate(228.0, -216.5, 6.0, 0, 0, 1.35);
    blackSeparatorGate(96.5, -216.5, 5.4, 0, 0, 1.35);

    // NW red-brick arch bridge west of 蓝青学校 (DJI_0136@29s & Esri satellite): SW (-102.0,-225.5) -> NE (-85.0,-242.5)
    const ax = -102.0, az = -225.5, bx = -85.0, bz = -242.5;
    const L = Math.hypot(bx - ax, bz - az), ang = Math.atan2(bz - az, bx - ax), ca = Math.cos(ang), sa = Math.sin(ang);
    const hw = 2.7, rise = 0.78, yW = -1.5, deckT = 0.48, ph = 0.34, n = 14;
    const stoneC = C([112, 114, 120]), soffit = C([110, 84, 74]), railC = C([218, 222, 224]), trimC = C([232, 230, 224]), holeW = C([222, 220, 214]);
    const P = (u, v) => [ax + u * ca - v * sa, az + u * sa + v * ca];
    const topY = t => rise * Math.sin(Math.PI * t);
    const archY = t => yW + (rise + 1.5 - deckT) * Math.sin(Math.PI * clamp((t - 0.10) / 0.80, 0, 1));
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n, u0 = t0 * L, u1 = t1 * L;
      const ta = topY(t0), tb = topY(t1), aa = archY(t0), ab = archY(t1);
      const aL = P(u0, -hw), bL = P(u1, -hw), aR = P(u0, hw), bR = P(u1, hw);
      const aLi = P(u0, -hw + 0.34), bLi = P(u1, -hw + 0.34), aRi = P(u0, hw - 0.34), bRi = P(u1, hw - 0.34);
      G.bplain.quad([aR[0], aa, aR[1]], [bR[0], ab, bR[1]], [bR[0], tb + ph, bR[1]], [aR[0], ta + ph, aR[1]], [u0 / 4, aa / 4, u1 / 4, ab / 4, u1 / 4, (tb + ph) / 4, u0 / 4, (ta + ph) / 4]);
      G.bplain.quad([bL[0], ab, bL[1]], [aL[0], aa, aL[1]], [aL[0], ta + ph, aL[1]], [bL[0], tb + ph, bL[1]], [u1 / 4, ab / 4, u0 / 4, aa / 4, u0 / 4, (ta + ph) / 4, u1 / 4, (tb + ph) / 4]);
      G.misc.quad([aRi[0], ta, aRi[1]], [bRi[0], tb, bRi[1]], [bLi[0], tb, bLi[1]], [aLi[0], ta, aLi[1]], null, stoneC);
      G.misc.quad([aL[0], aa, aL[1]], [bL[0], ab, bL[1]], [bR[0], ab, bR[1]], [aR[0], aa, aR[1]], null, soffit);
      G.misc.quad([bRi[0], tb + ph, bRi[1]], [aRi[0], ta + ph, aRi[1]], [aRi[0], ta, aRi[1]], [bRi[0], tb, bRi[1]], null, C(PAL.brickDark));
      G.misc.quad([aLi[0], ta + ph, aLi[1]], [bLi[0], tb + ph, bLi[1]], [bLi[0], tb, bLi[1]], [aLi[0], ta, aLi[1]], null, C(PAL.brickDark));
      G.misc.quad([aR[0], ta + ph, aR[1]], [bR[0], tb + ph, bR[1]], [bRi[0], tb + ph, bRi[1]], [aRi[0], ta + ph, aRi[1]], null, C(PAL.cap));
      G.misc.quad([aLi[0], ta + ph, aLi[1]], [bLi[0], tb + ph, bLi[1]], [bL[0], tb + ph, bL[1]], [aL[0], ta + ph, aL[1]], null, C(PAL.cap));
      // white arch-soffit edge trim
      const aRo = P(u0, hw + 0.03), bRo = P(u1, hw + 0.03), aLo = P(u0, -hw - 0.03), bLo = P(u1, -hw - 0.03);
      G.decal.quad([aRo[0], aa, aRo[1]], [bRo[0], ab, bRo[1]], [bRo[0], ab + 0.18, bRo[1]], [aRo[0], aa + 0.18, aRo[1]], null, trimC);
      G.decal.quad([bLo[0], ab, bLo[1]], [aLo[0], aa, aLo[1]], [aLo[0], aa + 0.18, aLo[1]], [bLo[0], ab + 0.18, bLo[1]], null, trimC);
      // light grey metal bridge railings
      for (const vr of [-hw + 0.17, hw - 0.17]) {
        const ra = P(u0, vr), rb = P(u1, vr);
        G.misc.tube([ra[0], ta + ph + 0.92, ra[1]], [rb[0], tb + ph + 0.92, rb[1]], 0.052, 5, railC, false);
        G.misc.tube([ra[0], ta + ph + 0.48, ra[1]], [rb[0], tb + ph + 0.48, rb[1]], 0.028, 5, railC, false);
        if (k % 2 === 0) G.misc.cyl(ra[0], ra[1], 0.042, 0.042, ta + ph, ta + ph + 0.92, 5, railC, railC);
        if (k === n - 1) G.misc.cyl(rb[0], rb[1], 0.042, 0.042, tb + ph, tb + ph + 0.92, 5, railC, railC);
      }
    }
    // Decorative small white square holes on the red-brick bridge abutment spandrels (DJI_0136@29s)
    for (const uBase of [2.6, 17.4]) for (let c = 0; c < 3; c++) for (const yOff of [-0.25, 0.15]) {
      const ua = uBase + c * 0.58, ub = ua + 0.24, y0h = yOff, y1h = yOff + 0.24;
      const pR0 = P(ua, hw + 0.03), pR1 = P(ub, hw + 0.03), pL0 = P(ua, -hw - 0.03), pL1 = P(ub, -hw - 0.03);
      G.decal.quad([pR0[0], y0h, pR0[1]], [pR1[0], y0h, pR1[1]], [pR1[0], y1h, pR1[1]], [pR0[0], y1h, pR0[1]], null, holeW);
      G.decal.quad([pL1[0], y0h, pL1[1]], [pL0[0], y0h, pL0[1]], [pL0[0], y1h, pL0[1]], [pL1[0], y1h, pL1[1]], null, holeW);
    }
    // Gate 3: mounted DIRECTLY ON THE BRIDGE DECK at midpoint (t = 0.5, y0 = rise)
    const pm = P(L * 0.5, 0);
    blackSeparatorGate(pm[0], pm[1], (hw - 0.36) * 2, ang + Math.PI / 2, rise, 0);
  })();

  /* --- pond islands (as filmed): three square stone-edged planters with damp waterline plinths, four trees each --- */
  for (const [x, z] of [[32, -143], [51, -143], [69, -143]]) {
    G.misc.box(x - 4.34, -1.6, z - 4.34, x + 4.34, -0.78, z + 4.34, C([106, 106, 98]), C([106, 106, 98]), false);
    G.misc.walls(x - 4.3, z - 4.3, x + 4.3, z + 4.3, -0.78, 0.30, 1, 1, C([166, 162, 152]));
    /* stone kerb as a ring round the planting, all at one level (a full stone slab with the planting laid 1 cm above it
       flickered from every view); 3 × 3 cells so every edge is shared whole and no crack can open along it */
    const rimT = C([204, 200, 192]), plant = C([86, 128, 64]);
    G.misc.gridBlock([x - 4.36, x - 3.8, x + 3.8, x + 4.36], [z - 4.36, z - 3.8, z + 3.8, z + 4.36], 0.30, 0.42, C([192, 188, 180]), (a, b) => a === 1 && b === 1 ? plant : rimT);
  }
}

/* wall-mounted lettering, added once fonts are available */
function buildLettering(scene, dyn) {
  const add = (text, ax, az, bx, bz, y0, y1, o) => {
    const t = textTexture(text, o), g = new Geo();
    g.wall(ax, az, bx, bz, y0, y1, 0, 1, 0, 1);
    const m = g.mesh(new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, fog: true, side: o && o.both ? THREE.DoubleSide : THREE.FrontSide }), { cast: false, receive: false });
    m.renderOrder = 2; scene.add(m); dyn.letters.push(m); return m;
  };
  dyn.letters.forEach(m => { scene.remove(m); m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); });
  dyn.letters = [];
  const e = 0.1, white = { color: '#f4efe6', vertical: true, weight: 700 };
  /* a row of plates sized from the text itself: centred on (cx, cz), running along (tx, tz) = left→right as seen from outside */
  const row = (parts, cx, cz, tx, tz, y0, h, gap) => {
    const ws = parts.map(([s, o]) => { const t = textTexture(s, o), w = h * t.userData.aspect; t.dispose(); return w; });
    let d = -(ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1)) / 2;
    parts.forEach(([s, o], i) => { add(s, cx + tx * d, cz + tz * d, cx + tx * (d + ws[i]), cz + tz * (d + ws[i]), y0, y0 + h, o); d += ws[i] + gap; });
  };
  // 教学楼 1–3 on the blank solid-brick NORTH 1/3 strip of each west end wall (zero window overlap; photos/teach.jpg & 5D5A2260);
  // 教学楼 4 on the east full-height brick corner pier of the recessed Library–T4 junction (hd_2260_libt4 & hd_0012_libt4!)
  [['教学楼3', -24.6, 14.9], ['教学楼2', 11.9, 14.9], ['教学楼1', 49.0, 20.2]].forEach(([s, zc, yTop]) => {
    const x = s === '教学楼1' ? 41 - e : 43 - e;
    const h = 8 * (Array.from(s).length * 103.68 + 38.4) / 453.1;
    add(s, x, zc - 0.75, x, zc + 0.75, yTop - h, yTop, white);
  });
  {
    const h4 = 8 * (4 * 103.68 + 38.4) / 453.1;
    add('教学楼4', 39.25, -52.8 + e, 40.55, -52.8 + e, 12.0 - h4, 12.0, white);
  }
  add('图书馆', 2.6, -51.5 + e, 9.4, -51.5 + e, 18.1, 19.9, { color: '#f4efe6', weight: 700, serif: true });
  add('科教中心', -69.25, -51.5 + e, -68.12, -51.5 + e, 13.0, 16.8, { color: '#f4efe6', vertical: true, weight: 700, serif: true });
  // 科艺中心 horizontal white lettering high on the east end wall of 科艺楼 south bar right below the golden observatory dome (zoom_keyi_sign.jpg)
  add('科艺中心', -62.6 + e, -125.6, -62.6 + e, -131.6, 14.1, 15.4, { color: '#f4efe6', weight: 700, serif: true });
  // 启真教育超市 (小卖部) golden-yellow signboard centered cleanly over the left door inside the gentle arch (0043@20.5s & zbr20260519_0716)
  row([['启真教育超市', { color: '#f6c848', weight: 700 }]], 155.14, SHOP_Z - 2.07, 1, 0, 2.91, 0.35, 0);
  // 体育中心 on BOTH west hall west face (north end) AND east hall east face (facing east grand stepped plaza, DJI_0138@14s/20s)
  add('体育中心', 168.4 - e, -34.8, 168.4 - e, -28.9, 14.4, 16.6, { color: '#f4efe6', weight: 700, serif: true });
  add('体育中心', 295.5 + e, -11.4, 295.5 + e, -18.4, 14.6, 16.8, { color: '#f4efe6', weight: 700, serif: true });
  // 演播厅 round the drum (-2.8 m, cz=-151.5, r=12.2, h=8.8): one tangent plate per character, read from outside
  ['演', '播', '厅'].forEach((ch, i) => {
    const t = -0.42 - i * 0.2, Rr = 12.32, px = -62.5 + Rr * Math.cos(t), pz = -151.5 + Rr * Math.sin(t), rx = Math.sin(t), rz = -Math.cos(t), w = 1.48;
    add(ch, px - rx * w / 2, pz - rz * w / 2, px + rx * w / 2, pz + rz * w / 2, 7.15, 8.65, { color: '#f4efe6', weight: 700, serif: true });
  });
  // 课间物语 (-2.8 m): sign board cleanly recessed inside the shaded 回廊 above the glass door; HELLO on the dark terrace wall; I ♥ YZZX on the kerb
  row([['课间物语', { color: '#fff1d6', weight: 700, both: true }]], -143.6, -110.94 - e, -1, 0, 3.04, 0.54, 0);
  row([['HELLO', { color: '#f4f4f0', weight: 800 }]], -149.55, -99.6 - e, -1, 0, 1.5, 1.05, 0);
  row([['I', { color: '#f6f6f2', weight: 800, both: true }], ['♥', { color: '#d8232a', weight: 800, both: true }], ['YZZX', { color: '#f6f6f2', weight: 800, both: true }]],
    -151.05, -109.65, -Math.SQRT1_2, Math.SQRT1_2, 0.12, 1.15, -0.3);
  // 行政楼 (-2.2 m), vertical, high on the east end wall near its south corner (2024-09 fly-over)
  add('行政楼', -30 + e, 16.2, -30 + e, 15.1, 11.5 - 1.1 * (3 * 103.68 + 38.4) / 134.4, 11.5, white);
  // 餐厅 (-2.4 m), small and high on the west face of the canteen (2026 fly-over)
  row([['餐厅', { color: '#f4efe6', weight: 700, serif: true }]], 168 - e, -85.0, 0, 1, 13.2, 0.92, 0);
  // dormitory blocks (five storeys, HD = 17.6 m, -3.6 m): 公寓楼 2, 4, 6 numbered vertically on their west end walls (photos/dorm.jpg),
  // 公寓楼 1, 3, 5 the same way on their east end walls (DJI_20261130 0037)
  const hDorm = 1.4 * (4 * 103.68 + 38.4) / 134.4;
  [['公寓楼2', -138.2], ['公寓楼4', -168.9], ['公寓楼6', -199.6]].forEach(([s, zc]) => add(s, 105 - e, zc - 0.7, 105 - e, zc + 0.7, 16.0 - hDorm, 16.0, white));
  [['公寓楼1', -138.2], ['公寓楼3', -168.9], ['公寓楼5', -199.6]].forEach(([s, zc]) => add(s, 219.6 + e, zc + 0.7, 219.6 + e, zc - 0.7, 16.0 - hDorm, 16.0, white));
  // South Gate name plate FLUSH on the wide east-center pier (zS = 55.7, 2024_DJI_0382): white calligraphy + sideways English cleanly below the high circular emblem
  add('宁波市鄞州中学', 15.15, 55.7 + e, 16.55, 55.7 + e, 1.85, 7.65, { color: '#f6f5f0', vertical: true, weight: 700, serif: true, shadow: true });
  add('NINGBO YINZHOU HIGH SCHOOL', 14.28, 55.7 + e, 14.98, 55.7 + e, 1.9, 7.55, { color: '#eef0ec', rotate90: true, weight: 600, shadow: true });
}
