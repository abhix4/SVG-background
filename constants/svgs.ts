export const backgrounds = [
  {
    name: "Mountain Landscape",
    svg: `<svg viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Sky gradient -->
    <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#87CEEB;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#B0D4E3;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#E8F4F8;stop-opacity:1" />
    </linearGradient>
    
    <!-- Mountain gradients -->
    <linearGradient id="mountain1" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#4A5F7F;stop-opacity:1" />
      <stop offset="60%" style="stop-color:#5B7392;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#6B84A0;stop-opacity:1" />
    </linearGradient>
    
    <linearGradient id="mountain2" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#5C7A99;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#7D99B8;stop-opacity:1" />
    </linearGradient>
    
    <linearGradient id="mountain3" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#708AAA;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#8FA9C4;stop-opacity:1" />
    </linearGradient>
    
    <!-- Snow gradient -->
    <linearGradient id="snowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#FFFFFF;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#E6F3F7;stop-opacity:1" />
    </linearGradient>
    
    <!-- Tree trunk gradient -->
    <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#3D2817;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#4A3420;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#3D2817;stop-opacity:1" />
    </linearGradient>
    
    <!-- Pine green gradient -->
    <radialGradient id="pineGrad" cx="50%" cy="30%" r="60%">
      <stop offset="0%" style="stop-color:#4A7856;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#2F5233;stop-opacity:1" />
    </radialGradient>
    
    <!-- Ground gradient -->
    <linearGradient id="groundGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#E8F4E8;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#D4E8D4;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Sky -->
  <rect width="1200" height="800" fill="url(#skyGrad)"/>
  
  <!-- Sun -->
  <circle cx="950" cy="120" r="50" fill="#FFF4D6" opacity="0.9"/>
  <circle cx="950" cy="120" r="55" fill="#FFF9E6" opacity="0.5"/>
  <circle cx="950" cy="120" r="60" fill="#FFFEF0" opacity="0.3"/>
  
  <!-- Clouds -->
  <g opacity="0.7">
    <ellipse cx="200" cy="100" rx="60" ry="25" fill="#FFFFFF"/>
    <ellipse cx="170" cy="105" rx="40" ry="20" fill="#FFFFFF"/>
    <ellipse cx="230" cy="105" rx="45" ry="22" fill="#FFFFFF"/>
    
    <ellipse cx="700" cy="150" rx="70" ry="30" fill="#FFFFFF"/>
    <ellipse cx="665" cy="155" rx="45" ry="22" fill="#FFFFFF"/>
    <ellipse cx="740" cy="158" rx="50" ry="25" fill="#FFFFFF"/>
    
    <ellipse cx="1050" cy="200" rx="55" ry="28" fill="#FFFFFF"/>
    <ellipse cx="1025" cy="205" rx="38" ry="20" fill="#FFFFFF"/>
    <ellipse cx="1080" cy="208" rx="42" ry="23" fill="#FFFFFF"/>
  </g>
  
  <!-- Distant mountains (background) -->
  <path d="M 0 450 L 200 350 L 350 400 L 500 320 L 700 380 L 900 300 L 1050 360 L 1200 320 L 1200 800 L 0 800 Z" 
        fill="url(#mountain3)" opacity="0.6"/>
  
  <!-- Middle mountains -->
  <path d="M 0 500 L 150 420 L 300 380 L 450 450 L 650 360 L 800 420 L 950 350 L 1200 430 L 1200 800 L 0 800 Z" 
        fill="url(#mountain2)" opacity="0.8"/>
  
  <!-- Main mountain range -->
  <path d="M 0 550 L 250 300 L 350 380 L 500 250 L 650 350 L 800 280 L 1000 400 L 1200 350 L 1200 800 L 0 800 Z" 
        fill="url(#mountain1)"/>
  
  <!-- Snow caps on main mountains -->
  <g fill="url(#snowGrad)">
    <!-- Peak 1 -->
    <path d="M 220 340 L 250 300 L 280 340 Q 265 330 250 335 Q 235 330 220 340 Z" opacity="0.95"/>
    <path d="M 230 350 L 250 335 L 270 350 Q 260 345 250 347 Q 240 345 230 350 Z" opacity="0.85"/>
    
    <!-- Peak 2 (tallest) -->
    <path d="M 470 290 L 500 250 L 530 290 Q 515 275 500 280 Q 485 275 470 290 Z" opacity="0.95"/>
    <path d="M 475 310 L 500 280 L 525 310 Q 512 295 500 300 Q 488 295 475 310 Z" opacity="0.85"/>
    <path d="M 485 330 L 500 300 L 515 330 Q 507 315 500 320 Q 493 315 485 330 Z" opacity="0.75"/>
    
    <!-- Peak 3 -->
    <path d="M 770 320 L 800 280 L 830 320 Q 815 305 800 310 Q 785 305 770 320 Z" opacity="0.95"/>
    <path d="M 780 340 L 800 310 L 820 340 Q 810 325 800 330 Q 790 325 780 340 Z" opacity="0.85"/>
  </g>
  
  <!-- Snow texture on mountains -->
  <g opacity="0.3">
    <path d="M 240 360 Q 245 355 250 360 T 260 360" stroke="#FFFFFF" stroke-width="2" fill="none"/>
    <path d="M 490 340 Q 495 335 500 340 T 510 340" stroke="#FFFFFF" stroke-width="2" fill="none"/>
    <path d="M 785 360 Q 790 355 795 360 T 805 360" stroke="#FFFFFF" stroke-width="2" fill="none"/>
  </g>
  
  <!-- Ground with snow -->
  <path d="M 0 550 L 0 650 Q 150 630 300 650 T 600 650 T 900 650 T 1200 650 L 1200 800 L 0 800 Z" 
        fill="url(#groundGrad)"/>
  
  <!-- Pine trees - back row -->
  <g opacity="0.7">
    <!-- Tree 1 -->
    <rect x="148" y="580" width="4" height="40" fill="url(#trunkGrad)"/>
    <path d="M 150 580 L 135 600 L 165 600 Z" fill="url(#pineGrad)"/>
    <path d="M 150 590 L 137 608 L 163 608 Z" fill="url(#pineGrad)"/>
    <path d="M 150 600 L 140 615 L 160 615 Z" fill="url(#pineGrad)"/>
    
    <!-- Tree 2 -->
    <rect x="898" y="590" width="4" height="35" fill="url(#trunkGrad)"/>
    <path d="M 900 590 L 887 607 L 913 607 Z" fill="url(#pineGrad)"/>
    <path d="M 900 599 L 890 614 L 910 614 Z" fill="url(#pineGrad)"/>
    <path d="M 900 607 L 893 620 L 907 620 Z" fill="url(#pineGrad)"/>
    
    <!-- Tree 3 -->
    <rect x="1048" y="595" width="4" height="32" fill="url(#trunkGrad)"/>
    <path d="M 1050 595 L 1038 610 L 1062 610 Z" fill="url(#pineGrad)"/>
    <path d="M 1050 603 L 1041 616 L 1059 616 Z" fill="url(#pineGrad)"/>
    <path d="M 1050 610 L 1044 622 L 1056 622 Z" fill="url(#pineGrad)"/>
  </g>
  
  <!-- Pine trees - front row (more detailed) -->
  <g>
    <!-- Tree 4 - Large left -->
    <rect x="78" y="620" width="8" height="80" fill="url(#trunkGrad)"/>
    <rect x="76" y="650" width="3" height="20" fill="#4A3420"/>
    <rect x="89" y="660" width="3" height="15" fill="#4A3420"/>
    <path d="M 82 620 L 60 650 L 104 650 Z" fill="#3D6344"/>
    <path d="M 82 635 L 62 662 L 102 662 Z" fill="url(#pineGrad)"/>
    <path d="M 82 650 L 65 674 L 99 674 Z" fill="url(#pineGrad)"/>
    <path d="M 82 665 L 68 685 L 96 685 Z" fill="#2F5233"/>
    <path d="M 82 680 L 72 695 L 92 695 Z" fill="#2F5233"/>
    
    <!-- Tree 5 - Medium center -->
    <rect x="548" y="640" width="6" height="65" fill="url(#trunkGrad)"/>
    <rect x="546" y="665" width="2.5" height="18" fill="#4A3420"/>
    <rect x="558" y="672" width="2.5" height="13" fill="#4A3420"/>
    <path d="M 551 640 L 533 665 L 569 665 Z" fill="#3D6344"/>
    <path d="M 551 653 L 536 675 L 566 675 Z" fill="url(#pineGrad)"/>
    <path d="M 551 665 L 539 684 L 563 684 Z" fill="url(#pineGrad)"/>
    <path d="M 551 677 L 543 693 L 559 693 Z" fill="#2F5233"/>
    <path d="M 551 689 L 546 700 L 556 700 Z" fill="#2F5233"/>
    
    <!-- Tree 6 - Large right -->
    <rect x="348" y="630" width="8" height="75" fill="url(#trunkGrad)"/>
    <rect x="346" y="658" width="3" height="22" fill="#4A3420"/>
    <rect x="359" y="668" width="3" height="16" fill="#4A3420"/>
    <path d="M 352 630 L 331 658 L 373 658 Z" fill="#3D6344"/>
    <path d="M 352 644 L 334 669 L 370 669 Z" fill="url(#pineGrad)"/>
    <path d="M 352 658 L 338 679 L 366 679 Z" fill="url(#pineGrad)"/>
    <path d="M 352 672 L 342 690 L 362 690 Z" fill="#2F5233"/>
    <path d="M 352 686 L 346 700 L 358 700 Z" fill="#2F5233"/>
    
    <!-- Tree 7 - Small right -->
    <rect x="720" y="655" width="5" height="50" fill="url(#trunkGrad)"/>
    <path d="M 722.5 655 L 708 678 L 737 678 Z" fill="#3D6344"/>
    <path d="M 722.5 666 L 711 685 L 734 685 Z" fill="url(#pineGrad)"/>
    <path d="M 722.5 677 L 715 692 L 730 692 Z" fill="#2F5233"/>
    <path d="M 722.5 688 L 718 700 L 727 700 Z" fill="#2F5233"/>
  </g>
  
  <!-- Wildflowers in foreground -->
  <g>
    <!-- Purple flowers -->
    <circle cx="180" cy="695" r="3" fill="#9B7EBD"/>
    <circle cx="177" cy="693" r="2.5" fill="#B39DDB"/>
    <circle cx="183" cy="693" r="2.5" fill="#B39DDB"/>
    <circle cx="180" cy="690" r="2.5" fill="#B39DDB"/>
    <circle cx="180" cy="698" r="2.5" fill="#B39DDB"/>
    <line x1="180" y1="695" x2="180" y2="710" stroke="#4A7C59" stroke-width="1.5"/>
    
    <circle cx="450" cy="690" r="3" fill="#9B7EBD"/>
    <circle cx="447" cy="688" r="2.5" fill="#B39DDB"/>
    <circle cx="453" cy="688" r="2.5" fill="#B39DDB"/>
    <circle cx="450" cy="685" r="2.5" fill="#B39DDB"/>
    <circle cx="450" cy="693" r="2.5" fill="#B39DDB"/>
    <line x1="450" y1="690" x2="450" y2="705" stroke="#4A7C59" stroke-width="1.5"/>
    
    <circle cx="640" cy="698" r="3" fill="#9B7EBD"/>
    <circle cx="637" cy="696" r="2.5" fill="#B39DDB"/>
    <circle cx="643" cy="696" r="2.5" fill="#B39DDB"/>
    <circle cx="640" cy="693" r="2.5" fill="#B39DDB"/>
    <circle cx="640" cy="701" r="2.5" fill="#B39DDB"/>
    <line x1="640" y1="698" x2="640" y2="712" stroke="#4A7C59" stroke-width="1.5"/>
    
    <!-- Yellow flowers -->
    <circle cx="220" cy="700" r="2.5" fill="#FFD93D"/>
    <circle cx="223" cy="698" r="2" fill="#FFF176"/>
    <circle cx="217" cy="698" r="2" fill="#FFF176"/>
    <circle cx="220" cy="696" r="2" fill="#FFF176"/>
    <circle cx="220" cy="703" r="2" fill="#FFF176"/>
    <circle cx="220" cy="700" r="1.5" fill="#FFB300"/>
    <line x1="220" y1="700" x2="220" y2="712" stroke="#6B8E23" stroke-width="1.5"/>
    
    <circle cx="490" cy="697" r="2.5" fill="#FFD93D"/>
    <circle cx="493" cy="695" r="2" fill="#FFF176"/>
    <circle cx="487" cy="695" r="2" fill="#FFF176"/>
    <circle cx="490" cy="693" r="2" fill="#FFF176"/>
    <circle cx="490" cy="700" r="2" fill="#FFF176"/>
    <circle cx="490" cy="697" r="1.5" fill="#FFB300"/>
    <line x1="490" y1="697" x2="490" y2="710" stroke="#6B8E23" stroke-width="1.5"/>
    
    <circle cx="820" cy="703" r="2.5" fill="#FFD93D"/>
    <circle cx="823" cy="701" r="2" fill="#FFF176"/>
    <circle cx="817" cy="701" r="2" fill="#FFF176"/>
    <circle cx="820" cy="699" r="2" fill="#FFF176"/>
    <circle cx="820" cy="706" r="2" fill="#FFF176"/>
    <circle cx="820" cy="703" r="1.5" fill="#FFB300"/>
    <line x1="820" y1="703" x2="820" y2="715" stroke="#6B8E23" stroke-width="1.5"/>
    
    <!-- Pink flowers -->
    <circle cx="260" cy="702" r="2.5" fill="#FF69B4"/>
    <circle cx="258" cy="700" r="2" fill="#FFB6D9"/>
    <circle cx="262" cy="700" r="2" fill="#FFB6D9"/>
    <circle cx="260" cy="698" r="2" fill="#FFB6D9"/>
    <circle cx="260" cy="705" r="2" fill="#FFB6D9"/>
    <line x1="260" y1="702" x2="260" y2="715" stroke="#5C8B5A" stroke-width="1.5"/>
    
    <circle cx="580" cy="704" r="2.5" fill="#FF69B4"/>
    <circle cx="578" cy="702" r="2" fill="#FFB6D9"/>
    <circle cx="582" cy="702" r="2" fill="#FFB6D9"/>
    <circle cx="580" cy="700" r="2" fill="#FFB6D9"/>
    <circle cx="580" cy="707" r="2" fill="#FFB6D9"/>
    <line x1="580" y1="704" x2="580" y2="717" stroke="#5C8B5A" stroke-width="1.5"/>
    
    <circle cx="950" cy="706" r="2.5" fill="#FF69B4"/>
    <circle cx="948" cy="704" r="2" fill="#FFB6D9"/>
    <circle cx="952" cy="704" r="2" fill="#FFB6D9"/>
    <circle cx="950" cy="702" r="2" fill="#FFB6D9"/>
    <circle cx="950" cy="709" r="2" fill="#FFB6D9"/>
    <line x1="950" y1="706" x2="950" y2="718" stroke="#5C8B5A" stroke-width="1.5"/>
  </g>
  
  <!-- Grass blades in foreground -->
  <g opacity="0.6">
    <path d="M 100 720 Q 102 710 104 720" stroke="#6B8E23" stroke-width="1.5" fill="none"/>
    <path d="M 108 720 Q 110 708 112 720" stroke="#7FA04E" stroke-width="1.5" fill="none"/>
    <path d="M 300 720 Q 302 712 304 720" stroke="#6B8E23" stroke-width="1.5" fill="none"/>
    <path d="M 308 720 Q 310 709 312 720" stroke="#7FA04E" stroke-width="1.5" fill="none"/>
    <path d="M 530 720 Q 532 711 534 720" stroke="#6B8E23" stroke-width="1.5" fill="none"/>
    <path d="M 538 720 Q 540 708 542 720" stroke="#7FA04E" stroke-width="1.5" fill="none"/>
    <path d="M 700 720 Q 702 713 704 720" stroke="#6B8E23" stroke-width="1.5" fill="none"/>
    <path d="M 708 720 Q 710 710 712 720" stroke="#7FA04E" stroke-width="1.5" fill="none"/>
    <path d="M 1000 720 Q 1002 712 1004 720" stroke="#6B8E23" stroke-width="1.5" fill="none"/>
    <path d="M 1008 720 Q 1010 709 1012 720" stroke="#7FA04E" stroke-width="1.5" fill="none"/>
  </g>
  
  <!-- Snow patches on ground -->
  <g opacity="0.5">
    <ellipse cx="250" cy="660" rx="40" ry="8" fill="#FFFFFF"/>
    <ellipse cx="620" cy="665" rx="35" ry="7" fill="#FFFFFF"/>
    <ellipse cx="880" cy="670" rx="45" ry="9" fill="#FFFFFF"/>
    <ellipse cx="1100" cy="662" rx="38" ry="8" fill="#FFFFFF"/>
  </g>
</svg>`
  },
  {
    name:"sunset landscape",
    svg:`<svg viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Sky gradient - sunset -->
    <linearGradient id="sunsetSky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#FF6B35;stop-opacity:1" />
      <stop offset="25%" style="stop-color:#FF8C42;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#FFB347;stop-opacity:1" />
      <stop offset="75%" style="stop-color:#FFDAB3;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#FFE8D6;stop-opacity:1" />
    </linearGradient>
    
    <!-- Mountain gradients -->
    <linearGradient id="darkMountain" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#2C3E50;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#34495E;stop-opacity:1" />
    </linearGradient>
    
    <linearGradient id="midMountain" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#8B4513;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#A0522D;stop-opacity:1" />
    </linearGradient>
    
    <!-- Lake gradient -->
    <linearGradient id="lakeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#FF8C42;stop-opacity:0.7" />
      <stop offset="50%" style="stop-color:#5B9BD5;stop-opacity:0.8" />
      <stop offset="100%" style="stop-color:#4A7BA7;stop-opacity:0.9" />
    </linearGradient>
    
    <!-- Tree gradients -->
    <linearGradient id="darkTrunk" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#2C1810;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#3E2723;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#2C1810;stop-opacity:1" />
    </linearGradient>
    
    <radialGradient id="foliageGrad" cx="50%" cy="40%" r="60%">
      <stop offset="0%" style="stop-color:#6BA368;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#2D5016;stop-opacity:1" />
    </radialGradient>
    
    <radialGradient id="foliageGrad2" cx="50%" cy="40%" r="60%">
      <stop offset="0%" style="stop-color:#7CB342;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#33691E;stop-opacity:1" />
    </radialGradient>
    
    <!-- Grass gradient -->
    <linearGradient id="grassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#8BC34A;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#689F38;stop-opacity:1" />
    </linearGradient>
    
    <!-- Shore gradient -->
    <linearGradient id="shoreGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#A1887F;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#8D6E63;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Sky -->
  <rect width="1200" height="800" fill="url(#sunsetSky)"/>
  
  <!-- Sun -->
  <circle cx="950" cy="200" r="70" fill="#FFE066" opacity="0.9"/>
  <circle cx="950" cy="200" r="85" fill="#FFE899" opacity="0.5"/>
  <circle cx="950" cy="200" r="100" fill="#FFF4CC" opacity="0.3"/>
  <circle cx="950" cy="200" r="115" fill="#FFF9E6" opacity="0.2"/>
  
  <!-- Sun rays -->
  <g opacity="0.3">
    <line x1="950" y1="200" x2="850" y2="100" stroke="#FFE066" stroke-width="2"/>
    <line x1="950" y1="200" x2="780" y2="150" stroke="#FFE066" stroke-width="2"/>
    <line x1="950" y1="200" x2="1050" y2="100" stroke="#FFE066" stroke-width="2"/>
    <line x1="950" y1="200" x2="1120" y2="150" stroke="#FFE066" stroke-width="2"/>
    <line x1="950" y1="200" x2="900" y2="50" stroke="#FFE066" stroke-width="2"/>
    <line x1="950" y1="200" x2="1000" y2="50" stroke="#FFE066" stroke-width="2"/>
  </g>
  
  <!-- Birds -->
  <g stroke="#2C3E50" stroke-width="2" fill="none" opacity="0.6">
    <path d="M 200 150 Q 205 145 210 150" />
    <path d="M 210 150 Q 215 145 220 150" />
    
    <path d="M 350 180 Q 355 175 360 180" />
    <path d="M 360 180 Q 365 175 370 180" />
    
    <path d="M 550 120 Q 555 115 560 120" />
    <path d="M 560 120 Q 565 115 570 120" />
    
    <path d="M 720 160 Q 725 155 730 160" />
    <path d="M 730 160 Q 735 155 740 160" />
  </g>
  
  <!-- Distant mountains -->
  <path d="M 0 420 L 180 320 L 320 360 L 480 280 L 650 340 L 820 300 L 1000 380 L 1200 340 L 1200 800 L 0 800 Z" 
        fill="#4A5F7F" opacity="0.5"/>
  
  <!-- Middle mountain range -->
  <path d="M 0 480 L 200 360 L 350 400 L 550 320 L 750 380 L 950 340 L 1200 420 L 1200 800 L 0 800 Z" 
        fill="url(#midMountain)" opacity="0.7"/>
  
  <!-- Main mountains -->
  <path d="M 0 520 L 280 380 L 420 440 L 600 350 L 800 420 L 1000 380 L 1200 460 L 1200 800 L 0 800 Z" 
        fill="url(#darkMountain)"/>
  
  <!-- Mountain shadows and details -->
  <g opacity="0.3">
    <path d="M 280 380 L 320 420 L 280 460" fill="#000000"/>
    <path d="M 600 350 L 640 390 L 600 430" fill="#000000"/>
    <path d="M 1000 380 L 1040 420 L 1000 460" fill="#000000"/>
  </g>
  
  <!-- Hillside -->
  <path d="M 0 580 Q 200 560 400 580 T 800 580 T 1200 580 L 1200 800 L 0 800 Z" 
        fill="url(#grassGrad)"/>
  
  <!-- Lake -->
  <ellipse cx="600" cy="640" rx="380" ry="85" fill="url(#lakeGrad)"/>
  
  <!-- Lake reflections -->
  <g opacity="0.4">
    <ellipse cx="600" cy="635" rx="360" ry="75" fill="#FFB347"/>
    <ellipse cx="950" cy="645" rx="120" ry="40" fill="#FFE066"/>
  </g>
  
  <!-- Water ripples -->
  <g stroke="#FFFFFF" stroke-width="1" fill="none" opacity="0.3">
    <ellipse cx="600" cy="625" rx="340" ry="60"/>
    <ellipse cx="600" cy="635" rx="360" ry="70"/>
    <ellipse cx="600" cy="650" rx="370" ry="78"/>
  </g>
  
  <!-- Shore details -->
  <path d="M 220 610 Q 300 605 380 610 Q 450 615 520 610" 
        stroke="url(#shoreGrad)" stroke-width="3" fill="none"/>
  <path d="M 680 610 Q 760 605 840 610 Q 910 615 980 610" 
        stroke="url(#shoreGrad)" stroke-width="3" fill="none"/>
  
  <!-- Rocks by lake -->
  <g>
    <ellipse cx="240" cy="620" rx="18" ry="12" fill="#6D6D6D"/>
    <ellipse cx="245" cy="618" rx="12" ry="8" fill="#8B8B8B"/>
    
    <ellipse cx="370" cy="625" rx="22" ry="15" fill="#6D6D6D"/>
    <ellipse cx="375" cy="622" rx="15" ry="10" fill="#8B8B8B"/>
    
    <ellipse cx="830" cy="622" rx="20" ry="13" fill="#6D6D6D"/>
    <ellipse cx="835" cy="620" rx="13" ry="9" fill="#8B8B8B"/>
    
    <ellipse cx="960" cy="628" rx="25" ry="16" fill="#6D6D6D"/>
    <ellipse cx="966" cy="625" rx="17" ry="11" fill="#8B8B8B"/>
  </g>
  
  <!-- Large trees - left side -->
  <g>
    <!-- Tree 1 - Tall oak -->
    <ellipse cx="140" cy="690" rx="15" ry="75" fill="url(#darkTrunk)"/>
    <rect x="135" y="650" width="3" height="35" fill="#4A3420"/>
    <rect x="142" y="660" width="2.5" height="28" fill="#4A3420"/>
    <circle cx="140" cy="600" r="55" fill="url(#foliageGrad)"/>
    <circle cx="110" cy="620" r="45" fill="url(#foliageGrad)"/>
    <circle cx="170" cy="625" r="42" fill="url(#foliageGrad)"/>
    <circle cx="140" cy="640" r="48" fill="url(#foliageGrad)"/>
    <circle cx="125" cy="595" r="35" fill="#5C8A4D" opacity="0.8"/>
    <circle cx="155" cy="598" r="38" fill="#5C8A4D" opacity="0.8"/>
    
    <!-- Tree 2 - Medium tree -->
    <ellipse cx="90" cy="705" rx="12" ry="60" fill="url(#darkTrunk)"/>
    <rect x="86" y="675" width="2.5" height="28" fill="#4A3420"/>
    <rect x="92" y="682" width="2" height="22" fill="#4A3420"/>
    <circle cx="90" cy="640" r="42" fill="url(#foliageGrad2)"/>
    <circle cx="70" cy="655" r="35" fill="url(#foliageGrad2)"/>
    <circle cx="110" cy="658" r="33" fill="url(#foliageGrad2)"/>
    <circle cx="90" cy="668" r="38" fill="url(#foliageGrad2)"/>
    <circle cx="78" cy="638" r="28" fill="#6FB342" opacity="0.8"/>
  </g>
  
  <!-- Large trees - right side -->
  <g>
    <!-- Tree 3 - Large oak -->
    <ellipse cx="1060" cy="695" rx="16" ry="78" fill="url(#darkTrunk)"/>
    <rect x="1055" y="655" width="3.5" height="38" fill="#4A3420"/>
    <rect x="1067" y="665" width="3" height="30" fill="#4A3420"/>
    <circle cx="1060" cy="605" r="58" fill="url(#foliageGrad)"/>
    <circle cx="1025" cy="625" r="48" fill="url(#foliageGrad)"/>
    <circle cx="1095" cy="630" r="45" fill="url(#foliageGrad)"/>
    <circle cx="1060" cy="645" r="50" fill="url(#foliageGrad)"/>
    <circle cx="1040" cy="600" r="38" fill="#5C8A4D" opacity="0.8"/>
    <circle cx="1080" cy="605" r="40" fill="#5C8A4D" opacity="0.8"/>
    
    <!-- Tree 4 - Medium -->
    <ellipse cx="1120" cy="710" rx="11" ry="55" fill="url(#darkTrunk)"/>
    <rect x="1117" y="683" width="2.5" height="25" fill="#4A3420"/>
    <circle cx="1120" cy="650" r="38" fill="url(#foliageGrad2)"/>
    <circle cx="1100" cy="663" r="32" fill="url(#foliageGrad2)"/>
    <circle cx="1140" cy="665" r="30" fill="url(#foliageGrad2)"/>
    <circle cx="1120" cy="675" r="35" fill="url(#foliageGrad2)"/>
  </g>
  
  <!-- Pine trees on hillside -->
  <g>
    <!-- Pine 1 -->
    <rect x="448" y="620" width="5" height="50" fill="url(#darkTrunk)"/>
    <path d="M 450.5 620 L 435 642 L 466 642 Z" fill="#2D5016"/>
    <path d="M 450.5 633 L 438 652 L 463 652 Z" fill="#3E6B23"/>
    <path d="M 450.5 645 L 442 662 L 459 662 Z" fill="#2D5016"/>
    <path d="M 450.5 657 L 445 668 L 456 668 Z" fill="#2D5016"/>
    
    <!-- Pine 2 -->
    <rect x="750" y="615" width="5" height="52" fill="url(#darkTrunk)"/>
    <path d="M 752.5 615 L 736 638 L 769 638 Z" fill="#2D5016"/>
    <path d="M 752.5 628 L 739 648 L 766 648 Z" fill="#3E6B23"/>
    <path d="M 752.5 641 L 743 659 L 762 659 Z" fill="#2D5016"/>
    <path d="M 752.5 654 L 747 665 L 758 665 Z" fill="#2D5016"/>
    
    <!-- Pine 3 -->
    <rect x="518" y="625" width="4" height="45" fill="url(#darkTrunk)"/>
    <path d="M 520 625 L 507 644 L 533 644 Z" fill="#2D5016"/>
    <path d="M 520 636 L 510 653 L 530 653 Z" fill="#3E6B23"/>
    <path d="M 520 647 L 514 662 L 526 662 Z" fill="#2D5016"/>
    <path d="M 520 658 L 517 668 L 523 668 Z" fill="#2D5016"/>
    
    <!-- Pine 4 -->
    <rect x="680" y="622" width="4" height="46" fill="url(#darkTrunk)"/>
    <path d="M 682 622 L 668 642 L 696 642 Z" fill="#2D5016"/>
    <path d="M 682 633 L 671 651 L 693 651 Z" fill="#3E6B23"/>
    <path d="M 682 644 L 675 660 L 689 660 Z" fill="#2D5016"/>
    <path d="M 682 656 L 678 666 L 686 666 Z" fill="#2D5016"/>
  </g>
  
  <!-- Bushes and shrubs -->
  <g opacity="0.8">
    <ellipse cx="280" cy="695" rx="35" ry="20" fill="#6BA368"/>
    <ellipse cx="265" cy="688" rx="25" ry="15" fill="#7CB342"/>
    <ellipse cx="295" cy="690" rx="28" ry="16" fill="#7CB342"/>
    
    <ellipse cx="920" cy="698" rx="38" ry="22" fill="#6BA368"/>
    <ellipse cx="905" cy="691" rx="27" ry="16" fill="#7CB342"/>
    <ellipse cx="938" cy="693" rx="30" ry="17" fill="#7CB342"/>
    
    <ellipse cx="380" cy="685" rx="30" ry="18" fill="#6BA368"/>
    <ellipse cx="368" cy="680" rx="22" ry="14" fill="#7CB342"/>
    
    <ellipse cx="820" cy="690" rx="32" ry="19" fill="#6BA368"/>
    <ellipse cx="808" cy="684" rx="24" ry="15" fill="#7CB342"/>
  </g>
  
  <!-- Wildflowers - scattered across meadow -->
  <g>
    <!-- Red poppies -->
    <circle cx="200" cy="705" r="4" fill="#E53935"/>
    <circle cx="197" cy="703" r="3" fill="#EF5350"/>
    <circle cx="203" cy="703" r="3" fill="#EF5350"/>
    <circle cx="200" cy="700" r="3" fill="#EF5350"/>
    <circle cx="200" cy="708" r="3" fill="#EF5350"/>
    <circle cx="200" cy="705" r="2" fill="#B71C1C"/>
    <line x1="200" y1="705" x2="200" y2="720" stroke="#558B2F" stroke-width="2"/>
    
    <circle cx="320" cy="710" r="4" fill="#E53935"/>
    <circle cx="317" cy="708" r="3" fill="#EF5350"/>
    <circle cx="323" cy="708" r="3" fill="#EF5350"/>
    <circle cx="320" cy="705" r="3" fill="#EF5350"/>
    <circle cx="320" cy="713" r="3" fill="#EF5350"/>
    <circle cx="320" cy="710" r="2" fill="#B71C1C"/>
    <line x1="320" y1="710" x2="320" y2="725" stroke="#558B2F" stroke-width="2"/>
    
    <circle cx="880" cy="708" r="4" fill="#E53935"/>
    <circle cx="877" cy="706" r="3" fill="#EF5350"/>
    <circle cx="883" cy="706" r="3" fill="#EF5350"/>
    <circle cx="880" cy="703" r="3" fill="#EF5350"/>
    <circle cx="880" cy="711" r="3" fill="#EF5350"/>
    <circle cx="880" cy="708" r="2" fill="#B71C1C"/>
    <line x1="880" y1="708" x2="880" y2="723" stroke="#558B2F" stroke-width="2"/>
    
    <circle cx="1000" cy="712" r="4" fill="#E53935"/>
    <circle cx="997" cy="710" r="3" fill="#EF5350"/>
    <circle cx="1003" cy="710" r="3" fill="#EF5350"/>
    <circle cx="1000" cy="707" r="3" fill="#EF5350"/>
    <circle cx="1000" cy="715" r="3" fill="#EF5350"/>
    <circle cx="1000" cy="712" r="2" fill="#B71C1C"/>
    <line x1="1000" y1="712" x2="1000" y2="727" stroke="#558B2F" stroke-width="2"/>
    
    <!-- White daisies -->
    <circle cx="240" cy="708" r="3" fill="#FFD93D"/>
    <circle cx="237" cy="706" r="2.5" fill="#FFFFFF"/>
    <circle cx="243" cy="706" r="2.5" fill="#FFFFFF"/>
    <circle cx="240" cy="703" r="2.5" fill="#FFFFFF"/>
    <circle cx="240" cy="711" r="2.5" fill="#FFFFFF"/>
    <circle cx="238" cy="708" r="2.5" fill="#FFFFFF"/>
    <circle cx="242" cy="708" r="2.5" fill="#FFFFFF"/>
    <circle cx="240" cy="708" r="1.8" fill="#FFD93D"/>
    <line x1="240" y1="708" x2="240" y2="722" stroke="#6B8E23" stroke-width="1.8"/>
    
    <circle cx="540" cy="715" r="3" fill="#FFD93D"/>
    <circle cx="537" cy="713" r="2.5" fill="#FFFFFF"/>
    <circle cx="543" cy="713" r="2.5" fill="#FFFFFF"/>
    <circle cx="540" cy="710" r="2.5" fill="#FFFFFF"/>
    <circle cx="540" cy="718" r="2.5" fill="#FFFFFF"/>
    <circle cx="538" cy="715" r="2.5" fill="#FFFFFF"/>
    <circle cx="542" cy="715" r="2.5" fill="#FFFFFF"/>
    <circle cx="540" cy="715" r="1.8" fill="#FFD93D"/>
    <line x1="540" y1="715" x2="540" y2="728" stroke="#6B8E23" stroke-width="1.8"/>
    
    <circle cx="660" cy="717" r="3" fill="#FFD93D"/>
    <circle cx="657" cy="715" r="2.5" fill="#FFFFFF"/>
    <circle cx="663" cy="715" r="2.5" fill="#FFFFFF"/>
    <circle cx="660" cy="712" r="2.5" fill="#FFFFFF"/>
    <circle cx="660" cy="720" r="2.5" fill="#FFFFFF"/>
    <circle cx="658" cy="717" r="2.5" fill="#FFFFFF"/>
    <circle cx="662" cy="717" r="2.5" fill="#FFFFFF"/>
    <circle cx="660" cy="717" r="1.8" fill="#FFD93D"/>
    <line x1="660" y1="717" x2="660" y2="730" stroke="#6B8E23" stroke-width="1.8"/>
    
    <!-- Blue wildflowers -->
    <circle cx="350" cy="712" r="3" fill="#1976D2"/>
    <circle cx="347" cy="710" r="2.5" fill="#42A5F5"/>
    <circle cx="353" cy="710" r="2.5" fill="#42A5F5"/>
    <circle cx="350" cy="707" r="2.5" fill="#42A5F5"/>
    <circle cx="350" cy="715" r="2.5" fill="#42A5F5"/>
    <line x1="350" y1="712" x2="350" y2="725" stroke="#558B2F" stroke-width="1.8"/>
    
    <circle cx="610" cy="718" r="3" fill="#1976D2"/>
    <circle cx="607" cy="716" r="2.5" fill="#42A5F5"/>
    <circle cx="613" cy="716" r="2.5" fill="#42A5F5"/>
    <circle cx="610" cy="713" r="2.5" fill="#42A5F5"/>
    <circle cx="610" cy="721" r="2.5" fill="#42A5F5"/>
    <line x1="610" y1="718" x2="610" y2="731" stroke="#558B2F" stroke-width="1.8"/>
    
    <circle cx="850" cy="713" r="3" fill="#1976D2"/>
    <circle cx="847" cy="711" r="2.5" fill="#42A5F5"/>
    <circle cx="853" cy="711" r="2.5" fill="#42A5F5"/>
    <circle cx="850" cy="708" r="2.5" fill="#42A5F5"/>
    <circle cx="850" cy="716" r="2.5" fill="#42A5F5"/>
    <line x1="850" y1="713" x2="850" y2="726" stroke="#558B2F" stroke-width="1.8"/>
  </g>
  
  <!-- Tall grass in foreground -->
  <g opacity="0.7">
    <path d="M 150 735 Q 152 720 154 735" stroke="#7CB342" stroke-width="2" fill="none"/>
    <path d="M 158 735 Q 160 718 162 735" stroke="#8BC34A" stroke-width="2" fill="none"/>
    <path d="M 165 735 Q 167 722 169 735" stroke="#7CB342" stroke-width="2" fill="none"/>
    
    <path d="M 400 735 Q 402 721 404 735" stroke="#7CB342" stroke-width="2" fill="none"/>
    <path d="M 408 735 Q 410 719 412 735" stroke="#8BC34A" stroke-width="2" fill="none"/>
    <path d="M 415 735 Q 417 723 419 735" stroke="#7CB342" stroke-width="2" fill="none"/>
    
    <path d="M 600 735 Q 602 722 604 735" stroke="#7CB342" stroke-width="2" fill="none"/>
    <path d="M 608 735 Q 610 720 612 735" stroke="#8BC34A" stroke-width="2" fill="none"/>
    <path d="M 615 735 Q 617 724 619 735" stroke="#7CB342" stroke-width="2" fill="none"/>
    
    <path d="M 800 735 Q 802 721 804 735" stroke="#7CB342" stroke-width="2" fill="none"/>
    <path d="M 808 735 Q 810 719 812 735" stroke="#8BC34A" stroke-width="2" fill="none"/>
    <path d="M 815 735 Q 817 723 819 735" stroke="#7CB342" stroke-width="2" fill="none"/>
    
    <path d="M 1050 735 Q 1052 722 1054 735" stroke="#7CB342" stroke-width="2" fill="none"/>
    <path d="M 1058 735 Q 1060 720 1062 735" stroke="#8BC34A" stroke-width="2" fill="none"/>
    <path d="M 1065 735 Q 1067 724 1069 735" stroke="#7CB342" stroke-width="2" fill="none"/>
  </g>
  
  <!-- Fireflies / sparkles -->
  <g opacity="0.8">
    <circle cx="180" cy="650" r="2" fill="#FFEB3B">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="420" cy="670" r="2" fill="#FFEB3B">
      <animate attributeName="opacity" values="0.5;1;0.5" dur="2.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="780" cy="660" r="2" fill="#FFEB3B">
      <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite"/>
    </circle>
    <circle cx="950" cy="680" r="2" fill="#FFEB3B">
      <animate attributeName="opacity" values="0.6;1;0.6" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="1080" cy="670" r="2" fill="#FFEB3B">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="2.8s" repeatCount="indefinite"/>
    </circle>
  </g>
</svg>`
  },
  {
    name:"Flower",
    svg:`<svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Background gradient -->
    <radialGradient id="bgGrad" cx="50%" cy="50%" r="70%">
      <stop offset="0%" style="stop-color:#FFF9E6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#FFE8CC;stop-opacity:1" />
    </radialGradient>
    
    <!-- Petal gradients -->
    <radialGradient id="petalGrad1" cx="30%" cy="30%" r="70%">
      <stop offset="0%" style="stop-color:#FF6B9D;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#E91E63;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#C2185B;stop-opacity:1" />
    </radialGradient>
    
    <radialGradient id="petalGrad2" cx="30%" cy="30%" r="70%">
      <stop offset="0%" style="stop-color:#FF8A80;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#FF5252;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#D32F2F;stop-opacity:1" />
    </radialGradient>
    
    <radialGradient id="petalGrad3" cx="30%" cy="30%" r="70%">
      <stop offset="0%" style="stop-color:#FFC1E3;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#F48FB1;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#EC407A;stop-opacity:1" />
    </radialGradient>
    
    <!-- Center gradients -->
    <radialGradient id="centerGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#FFF176;stop-opacity:1" />
      <stop offset="60%" style="stop-color:#FFD54F;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#FFB300;stop-opacity:1" />
    </radialGradient>
    
    <radialGradient id="innerCenter" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#FFE082;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#FFA000;stop-opacity:1" />
    </radialGradient>
    
    <!-- Stem gradient -->
    <linearGradient id="stemGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#558B2F;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#689F38;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#558B2F;stop-opacity:1" />
    </linearGradient>
    
    <!-- Leaf gradient -->
    <linearGradient id="leafGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#7CB342;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#689F38;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#558B2F;stop-opacity:1" />
    </linearGradient>
    
    <linearGradient id="leafGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#7CB342;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#689F38;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#558B2F;stop-opacity:1" />
    </linearGradient>
    
    <!-- Shadow gradient -->
    <radialGradient id="shadowGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#000000;stop-opacity:0.2" />
      <stop offset="100%" style="stop-color:#000000;stop-opacity:0" />
    </radialGradient>
  </defs>
  
  <!-- Background -->
  <rect width="800" height="800" fill="url(#bgGrad)"/>
  
  <!-- Shadow under flower -->
  <ellipse cx="400" cy="720" rx="120" ry="25" fill="url(#shadowGrad)"/>
  
  <!-- Stem -->
  <path d="M 400 450 Q 395 550 400 650 Q 405 550 400 450" fill="url(#stemGrad)" stroke="#4A7C2F" stroke-width="1"/>
  
  <!-- Stem details/ridges -->
  <path d="M 398 480 Q 397 530 398 580" stroke="#4A7C2F" stroke-width="0.5" fill="none" opacity="0.5"/>
  <path d="M 402 490 Q 403 540 402 590" stroke="#7CB342" stroke-width="0.5" fill="none" opacity="0.5"/>
  
  <!-- Left leaf -->
  <g>
    <path d="M 380 550 Q 320 540 280 560 Q 260 580 280 600 Q 310 610 360 590 Q 375 580 380 550" 
          fill="url(#leafGrad1)" stroke="#4A7C2F" stroke-width="1.5"/>
    <!-- Leaf veins -->
    <path d="M 380 550 Q 350 565 320 575" stroke="#4A7C2F" stroke-width="1" fill="none" opacity="0.6"/>
    <path d="M 370 560 Q 345 568 325 578" stroke="#558B2F" stroke-width="0.8" fill="none" opacity="0.5"/>
    <path d="M 365 570 Q 340 580 320 590" stroke="#558B2F" stroke-width="0.8" fill="none" opacity="0.5"/>
    <path d="M 365 580 Q 345 590 330 595" stroke="#558B2F" stroke-width="0.8" fill="none" opacity="0.5"/>
  </g>
  
  <!-- Right leaf -->
  <g>
    <path d="M 420 580 Q 480 570 520 590 Q 540 610 520 630 Q 490 640 440 620 Q 425 610 420 580" 
          fill="url(#leafGrad2)" stroke="#4A7C2F" stroke-width="1.5"/>
    <!-- Leaf veins -->
    <path d="M 420 580 Q 450 595 480 605" stroke="#4A7C2F" stroke-width="1" fill="none" opacity="0.6"/>
    <path d="M 430 590 Q 455 598 475 608" stroke="#558B2F" stroke-width="0.8" fill="none" opacity="0.5"/>
    <path d="M 435 600 Q 460 610 480 620" stroke="#558B2F" stroke-width="0.8" fill="none" opacity="0.5"/>
    <path d="M 435 610 Q 455 620 470 625" stroke="#558B2F" stroke-width="0.8" fill="none" opacity="0.5"/>
  </g>
  
  <!-- Small decorative leaves on stem -->
  <g opacity="0.8">
    <ellipse cx="395" cy="520" rx="8" ry="15" fill="url(#leafGrad1)" 
             transform="rotate(-30 395 520)" stroke="#4A7C2F" stroke-width="0.8"/>
    <ellipse cx="405" cy="610" rx="7" ry="13" fill="url(#leafGrad2)" 
             transform="rotate(25 405 610)" stroke="#4A7C2F" stroke-width="0.8"/>
  </g>
  
  <!-- Flower petals - back layer -->
  <g opacity="0.9">
    <!-- Petal 1 (top) -->
    <ellipse cx="400" cy="280" rx="45" ry="85" fill="url(#petalGrad1)" 
             stroke="#C2185B" stroke-width="2" transform="rotate(0 400 280)"/>
    <ellipse cx="400" cy="290" rx="35" ry="70" fill="#FF8A9E" opacity="0.3"/>
    
    <!-- Petal 2 (top-right) -->
    <ellipse cx="480" cy="310" rx="45" ry="85" fill="url(#petalGrad2)" 
             stroke="#D32F2F" stroke-width="2" transform="rotate(45 480 310)"/>
    <ellipse cx="475" cy="315" rx="35" ry="70" fill="#FFA3A3" opacity="0.3" transform="rotate(45 475 315)"/>
    
    <!-- Petal 3 (right) -->
    <ellipse cx="520" cy="380" rx="45" ry="85" fill="url(#petalGrad3)" 
             stroke="#EC407A" stroke-width="2" transform="rotate(90 520 380)"/>
    <ellipse cx="515" cy="380" rx="35" ry="70" fill="#FFCCE0" opacity="0.3" transform="rotate(90 515 380)"/>
    
    <!-- Petal 4 (bottom-right) -->
    <ellipse cx="480" cy="450" rx="45" ry="85" fill="url(#petalGrad1)" 
             stroke="#C2185B" stroke-width="2" transform="rotate(135 480 450)"/>
    <ellipse cx="475" cy="445" rx="35" ry="70" fill="#FF8A9E" opacity="0.3" transform="rotate(135 475 445)"/>
    
    <!-- Petal 5 (bottom) -->
    <ellipse cx="400" cy="480" rx="45" ry="85" fill="url(#petalGrad2)" 
             stroke="#D32F2F" stroke-width="2" transform="rotate(180 400 480)"/>
    <ellipse cx="400" cy="475" rx="35" ry="70" fill="#FFA3A3" opacity="0.3" transform="rotate(180 400 475)"/>
    
    <!-- Petal 6 (bottom-left) -->
    <ellipse cx="320" cy="450" rx="45" ry="85" fill="url(#petalGrad3)" 
             stroke="#EC407A" stroke-width="2" transform="rotate(225 320 450)"/>
    <ellipse cx="325" cy="445" rx="35" ry="70" fill="#FFCCE0" opacity="0.3" transform="rotate(225 325 445)"/>
    
    <!-- Petal 7 (left) -->
    <ellipse cx="280" cy="380" rx="45" ry="85" fill="url(#petalGrad1)" 
             stroke="#C2185B" stroke-width="2" transform="rotate(270 280 380)"/>
    <ellipse cx="285" cy="380" rx="35" ry="70" fill="#FF8A9E" opacity="0.3" transform="rotate(270 285 380)"/>
    
    <!-- Petal 8 (top-left) -->
    <ellipse cx="320" cy="310" rx="45" ry="85" fill="url(#petalGrad2)" 
             stroke="#D32F2F" stroke-width="2" transform="rotate(315 320 310)"/>
    <ellipse cx="325" cy="315" rx="35" ry="70" fill="#FFA3A3" opacity="0.3" transform="rotate(315 325 315)"/>
  </g>
  
  <!-- Petal details - veins -->
  <g stroke="#AD1457" stroke-width="1" fill="none" opacity="0.4">
    <path d="M 400 320 Q 398 290 400 260"/>
    <path d="M 395 315 Q 390 290 385 265"/>
    <path d="M 405 315 Q 410 290 415 265"/>
    
    <path d="M 460 330 Q 475 315 490 300" transform="rotate(0 400 380)"/>
    <path d="M 465 340 Q 480 323 493 308" transform="rotate(0 400 380)"/>
  </g>
  
  <!-- Flower center -->
  <circle cx="400" cy="380" r="65" fill="url(#centerGrad)" stroke="#FFA000" stroke-width="2"/>
  
  <!-- Center texture - dots pattern -->
  <g fill="#F57C00">
    <circle cx="380" cy="365" r="3" opacity="0.6"/>
    <circle cx="395" cy="360" r="2.5" opacity="0.6"/>
    <circle cx="410" cy="365" r="3" opacity="0.6"/>
    <circle cx="420" cy="375" r="2.5" opacity="0.6"/>
    <circle cx="420" cy="390" r="3" opacity="0.6"/>
    <circle cx="410" cy="400" r="2.5" opacity="0.6"/>
    <circle cx="395" cy="405" r="3" opacity="0.6"/>
    <circle cx="380" cy="400" r="2.5" opacity="0.6"/>
    <circle cx="375" cy="385" r="3" opacity="0.6"/>
    <circle cx="375" cy="370" r="2.5" opacity="0.6"/>
    
    <circle cx="390" cy="375" r="2" opacity="0.7"/>
    <circle cx="405" cy="373" r="2.5" opacity="0.7"/>
    <circle cx="413" cy="383" r="2" opacity="0.7"/>
    <circle cx="410" cy="393" r="2.5" opacity="0.7"/>
    <circle cx="398" cy="398" r="2" opacity="0.7"/>
    <circle cx="385" cy="393" r="2.5" opacity="0.7"/>
    <circle cx="382" cy="380" r="2" opacity="0.7"/>
    
    <circle cx="395" cy="383" r="1.8" opacity="0.8"/>
    <circle cx="405" cy="385" r="2" opacity="0.8"/>
    <circle cx="407" cy="392" r="1.8" opacity="0.8"/>
    <circle cx="400" cy="392" r="2" opacity="0.8"/>
    <circle cx="392" cy="390" r="1.8" opacity="0.8"/>
    <circle cx="388" cy="382" r="2" opacity="0.8"/>
  </g>
  
  <!-- Inner center circle -->
  <circle cx="400" cy="380" r="30" fill="url(#innerCenter)"/>
  
  <!-- Center highlight -->
  <circle cx="392" cy="372" r="15" fill="#FFEB3B" opacity="0.5"/>
  <circle cx="388" cy="368" r="8" fill="#FFF9C4" opacity="0.7"/>
  
  <!-- Stamens around center -->
  <g>
    <!-- Stamen group 1 -->
    <line x1="400" y1="380" x2="400" y2="350" stroke="#8D6E63" stroke-width="2"/>
    <circle cx="400" cy="348" r="4" fill="#6D4C41"/>
    <circle cx="400" cy="348" r="2.5" fill="#FFD54F" opacity="0.8"/>
    
    <!-- Stamen group 2 -->
    <line x1="400" y1="380" x2="425" y2="365" stroke="#8D6E63" stroke-width="2"/>
    <circle cx="427" cy="363" r="4" fill="#6D4C41"/>
    <circle cx="427" cy="363" r="2.5" fill="#FFD54F" opacity="0.8"/>
    
    <!-- Stamen group 3 -->
    <line x1="400" y1="380" x2="430" y2="390" stroke="#8D6E63" stroke-width="2"/>
    <circle cx="432" cy="391" r="4" fill="#6D4C41"/>
    <circle cx="432" cy="391" r="2.5" fill="#FFD54F" opacity="0.8"/>
    
    <!-- Stamen group 4 -->
    <line x1="400" y1="380" x2="415" y2="405" stroke="#8D6E63" stroke-width="2"/>
    <circle cx="416" cy="407" r="4" fill="#6D4C41"/>
    <circle cx="416" cy="407" r="2.5" fill="#FFD54F" opacity="0.8"/>
    
    <!-- Stamen group 5 -->
    <line x1="400" y1="380" x2="385" y2="405" stroke="#8D6E63" stroke-width="2"/>
    <circle cx="383" cy="407" r="4" fill="#6D4C41"/>
    <circle cx="383" cy="407" r="2.5" fill="#FFD54F" opacity="0.8"/>
    
    <!-- Stamen group 6 -->
    <line x1="400" y1="380" x2="370" y2="390" stroke="#8D6E63" stroke-width="2"/>
    <circle cx="368" cy="391" r="4" fill="#6D4C41"/>
    <circle cx="368" cy="391" r="2.5" fill="#FFD54F" opacity="0.8"/>
    
    <!-- Stamen group 7 -->
    <line x1="400" y1="380" x2="375" y2="365" stroke="#8D6E63" stroke-width="2"/>
    <circle cx="373" cy="363" r="4" fill="#6D4C41"/>
    <circle cx="373" cy="363" r="2.5" fill="#FFD54F" opacity="0.8"/>
  </g>
  
  <!-- Dewdrops on petals -->
  <g opacity="0.8">
    <ellipse cx="360" cy="340" rx="6" ry="8" fill="#E3F2FD" stroke="#90CAF9" stroke-width="1"/>
    <ellipse cx="361" cy="338" rx="3" ry="4" fill="#FFFFFF" opacity="0.9"/>
    
    <ellipse cx="445" cy="360" rx="5" ry="7" fill="#E3F2FD" stroke="#90CAF9" stroke-width="1"/>
    <ellipse cx="446" cy="358" rx="2.5" ry="3.5" fill="#FFFFFF" opacity="0.9"/>
    
    <ellipse cx="490" cy="420" rx="6" ry="8" fill="#E3F2FD" stroke="#90CAF9" stroke-width="1"/>
    <ellipse cx="491" cy="418" rx="3" ry="4" fill="#FFFFFF" opacity="0.9"/>
    
    <ellipse cx="310" cy="420" rx="5" ry="7" fill="#E3F2FD" stroke="#90CAF9" stroke-width="1"/>
    <ellipse cx="311" cy="418" rx="2.5" ry="3.5" fill="#FFFFFF" opacity="0.9"/>
  </g>
  
  <!-- Decorative sparkles -->
  <g fill="#FFEB3B" opacity="0.6">
    <circle cx="340" cy="290" r="2">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="460" cy="285" r="2.5">
      <animate attributeName="opacity" values="0.5;1;0.5" dur="2.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="530" cy="360" r="2">
      <animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite"/>
    </circle>
    <circle cx="270" cy="360" r="2.5">
      <animate attributeName="opacity" values="0.6;1;0.6" dur="2.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="340" cy="470" r="2">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="2.8s" repeatCount="indefinite"/>
    </circle>
    <circle cx="460" cy="475" r="2.5">
      <animate attributeName="opacity" values="0.5;1;0.5" dur="2.3s" repeatCount="indefinite"/>
    </circle>
  </g>
</svg>`
  },
  {
    name: "Sky Mountains",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#e6e9ff" stop-opacity="1"/><stop offset="100%" stop-color="#f3f4ff" stop-opacity="1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#skyGradient)"/><path d="M0 600 L300 400 L600 550 L900 380 L1200 500 L1500 420 L1800 480 L1920 550 L1920 1080 L0 1080 Z" fill="#e2e6ff" opacity="0.5"/><path d="M0 650 L400 500 L800 600 L1200 480 L1600 580 L1920 520 L1920 1080 L0 1080 Z" fill="#d8ddff" opacity="0.6"/><path d="M0 700 L500 600 L1000 680 L1500 580 L1920 680 L1920 1080 L0 1080 Z" fill="#ccd3ff" opacity="0.7"/><g opacity="0.9"><path d="M100 300 Q150 250 200 300 Q250 250 300 300 Q250 350 200 300 Q150 350 100 300" fill="white" opacity="0.8"/><path d="M500 400 Q550 350 600 400 Q650 350 700 400 Q650 450 600 400 Q550 450 500 400" fill="white" opacity="0.7"/><path d="M900 350 Q950 300 1000 350 Q1050 300 1100 350 Q1050 400 1000 350 Q950 400 900 350" fill="white" opacity="0.9"/><path d="M1300 450 Q1350 400 1400 450 Q1450 400 1500 450 Q1450 500 1400 450 Q1350 500 1300 450" fill="white" opacity="0.8"/></g></svg>`
  },
  {
    name: "Sunset Waves",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="sunsetGradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ff9a56" stop-opacity="1"/><stop offset="50%" stop-color="#ff6b9d" stop-opacity="1"/><stop offset="100%" stop-color="#c06c84" stop-opacity="1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#sunsetGradient)"/><circle cx="1600" cy="200" r="120" fill="#ffd700" opacity="0.8"/><circle cx="1600" cy="200" r="140" fill="#ffed4e" opacity="0.3"/><path d="M0 700 Q480 650 960 700 T1920 700 L1920 1080 L0 1080 Z" fill="#ff8fab" opacity="0.6"/><path d="M0 800 Q480 750 960 800 T1920 800 L1920 1080 L0 1080 Z" fill="#f77ea1" opacity="0.7"/><path d="M0 900 Q480 850 960 900 T1920 900 L1920 1080 L0 1080 Z" fill="#e66594" opacity="0.8"/></svg>`
  },
  {
    name: "Ocean Deep",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="oceanGradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#4facfe" stop-opacity="1"/><stop offset="100%" stop-color="#00f2fe" stop-opacity="1"/></linearGradient><radialGradient id="bubble1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.8"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0.2"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#oceanGradient)"/><path d="M0 400 Q320 350 640 400 T1280 400 Q1600 350 1920 400 L1920 1080 L0 1080 Z" fill="#3a9bdc" opacity="0.5"/><path d="M0 550 Q320 500 640 550 T1280 550 Q1600 500 1920 550 L1920 1080 L0 1080 Z" fill="#2884c9" opacity="0.6"/><circle cx="300" cy="300" r="40" fill="url(#bubble1)"/><circle cx="800" cy="450" r="60" fill="url(#bubble1)"/><circle cx="1400" cy="350" r="35" fill="url(#bubble1)"/><circle cx="1100" cy="250" r="45" fill="url(#bubble1)"/><circle cx="500" cy="500" r="30" fill="url(#bubble1)"/><circle cx="1600" cy="500" r="50" fill="url(#bubble1)"/></svg>`
  },
  {
    name: "Forest Mist",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="forestGradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#d4fc79" stop-opacity="1"/><stop offset="100%" stop-color="#96e6a1" stop-opacity="1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#forestGradient)"/><ellipse cx="960" cy="1080" rx="1200" ry="400" fill="#7bc47f" opacity="0.3"/><ellipse cx="400" cy="1080" rx="800" ry="300" fill="#68b86d" opacity="0.4"/><ellipse cx="1500" cy="1080" rx="900" ry="350" fill="#5aa75f" opacity="0.4"/><polygon points="200,800 250,600 300,800" fill="#4a9350" opacity="0.6"/><polygon points="600,750 680,500 760,750" fill="#3d8044" opacity="0.7"/><polygon points="1100,820 1180,580 1260,820" fill="#4a9350" opacity="0.6"/><polygon points="1500,780 1580,550 1660,780" fill="#3d8044" opacity="0.65"/></svg>`
  },
  {
    name: "Northern Lights",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="nightGradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#0f2027" stop-opacity="1"/><stop offset="50%" stop-color="#203a43" stop-opacity="1"/><stop offset="100%" stop-color="#2c5364" stop-opacity="1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#nightGradient)"/><path d="M0 200 Q480 150 960 250 T1920 200 L1920 0 L0 0 Z" fill="#26d0ce" opacity="0.3"/><path d="M0 350 Q480 300 960 400 T1920 350 L1920 0 L0 0 Z" fill="#1a2980" opacity="0.2"/><path d="M0 500 Q480 450 960 550 T1920 500 L1920 0 L0 0 Z" fill="#7f5a83" opacity="0.15"/><circle cx="200" cy="150" r="2" fill="white" opacity="0.8"/><circle cx="600" cy="200" r="1.5" fill="white" opacity="0.9"/><circle cx="1000" cy="100" r="2" fill="white" opacity="0.7"/><circle cx="1400" cy="180" r="1.5" fill="white" opacity="0.85"/><circle cx="1700" cy="120" r="2" fill="white" opacity="0.75"/><path d="M0 800 L400 650 L800 750 L1200 600 L1600 700 L1920 650 L1920 1080 L0 1080 Z" fill="#1a2a3a" opacity="0.8"/></svg>`
  },
  {
    name: "Desert Dunes",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="desertGradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ffecd2" stop-opacity="1"/><stop offset="100%" stop-color="#fcb69f" stop-opacity="1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#desertGradient)"/><circle cx="1650" cy="150" r="100" fill="#ffa726" opacity="0.8"/><path d="M0 600 Q480 500 960 600 T1920 600 L1920 1080 L0 1080 Z" fill="#f4a582" opacity="0.6"/><path d="M0 700 Q480 600 960 700 T1920 700 L1920 1080 L0 1080 Z" fill="#e08968" opacity="0.7"/><path d="M0 850 Q480 750 960 850 T1920 850 L1920 1080 L0 1080 Z" fill="#d4734e" opacity="0.8"/></svg>`
  },
  {
    name: "Cosmic Purple",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="cosmicGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#667eea" stop-opacity="1"/><stop offset="100%" stop-color="#764ba2" stop-opacity="1"/></linearGradient><radialGradient id="star1"><stop offset="0%" stop-color="#ffffff" stop-opacity="1"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#cosmicGradient)"/><circle cx="300" cy="200" r="3" fill="url(#star1)"/><circle cx="600" cy="150" r="2" fill="url(#star1)"/><circle cx="900" cy="300" r="2.5" fill="url(#star1)"/><circle cx="1200" cy="180" r="2" fill="url(#star1)"/><circle cx="1500" cy="250" r="3" fill="url(#star1)"/><circle cx="1700" cy="150" r="2" fill="url(#star1)"/><circle cx="400" cy="400" r="2" fill="url(#star1)"/><circle cx="800" cy="500" r="2.5" fill="url(#star1)"/><circle cx="1100" cy="450" r="2" fill="url(#star1)"/><circle cx="1400" cy="550" r="3" fill="url(#star1)"/><ellipse cx="960" cy="300" rx="800" ry="200" fill="#8b5cf6" opacity="0.3" transform="rotate(-15 960 300)"/><ellipse cx="1200" cy="500" rx="600" ry="150" fill="#a78bfa" opacity="0.2" transform="rotate(20 1200 500)"/><circle cx="1600" cy="400" r="150" fill="#c4b5fd" opacity="0.15"/></svg>`
  },
  {
    name: "Cherry Blossom",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="blossomGradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ffeef8" stop-opacity="1"/><stop offset="100%" stop-color="#ffd6e8" stop-opacity="1"/></linearGradient><radialGradient id="petalGrad"><stop offset="0%" stop-color="#ffc0e0" stop-opacity="0.9"/><stop offset="100%" stop-color="#ffb3d9" stop-opacity="0.6"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#blossomGradient)"/><rect x="200" y="400" width="30" height="680" fill="#8b6f47" opacity="0.6"/><rect x="800" y="300" width="35" height="780" fill="#8b6f47" opacity="0.7"/><rect x="1400" y="350" width="30" height="730" fill="#8b6f47" opacity="0.65"/><circle cx="215" cy="420" r="80" fill="url(#petalGrad)"/><circle cx="815" cy="320" r="100" fill="url(#petalGrad)"/><circle cx="1415" cy="370" r="90" fill="url(#petalGrad)"/><circle cx="150" cy="200" r="12" fill="#ffb3d9" opacity="0.8"/><circle cx="400" cy="300" r="10" fill="#ffb3d9" opacity="0.7"/><circle cx="650" cy="250" r="15" fill="#ffc0e0" opacity="0.8"/><circle cx="1000" cy="180" r="11" fill="#ffb3d9" opacity="0.75"/><circle cx="1200" cy="280" r="13" fill="#ffc0e0" opacity="0.8"/><circle cx="1550" cy="200" r="10" fill="#ffb3d9" opacity="0.7"/><circle cx="1750" cy="320" r="14" fill="#ffc0e0" opacity="0.8"/></svg>`
  },
  {
    name: "Neon City",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="neonGradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#1a1a2e" stop-opacity="1"/><stop offset="100%" stop-color="#16213e" stop-opacity="1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#neonGradient)"/><rect x="150" y="600" width="120" height="480" fill="#0f3460" opacity="0.8"/><rect x="300" y="500" width="150" height="580" fill="#0f3460" opacity="0.85"/><rect x="480" y="650" width="100" height="430" fill="#0f3460" opacity="0.8"/><rect x="650" y="550" width="130" height="530" fill="#0f3460" opacity="0.9"/><rect x="850" y="450" width="140" height="630" fill="#0f3460" opacity="0.85"/><rect x="1050" y="600" width="110" height="480" fill="#0f3460" opacity="0.8"/><rect x="1200" y="520" width="160" height="560" fill="#0f3460" opacity="0.88"/><rect x="1400" y="580" width="125" height="500" fill="#0f3460" opacity="0.82"/><rect x="1600" y="500" width="140" height="580" fill="#0f3460" opacity="0.87"/><rect x="160" y="610" width="100" height="8" fill="#00d4ff" opacity="0.9"/><rect x="310" y="510" width="130" height="8" fill="#ff006e" opacity="0.9"/><rect x="660" y="560" width="110" height="8" fill="#ffbe0b" opacity="0.9"/><rect x="860" y="460" width="120" height="8" fill="#00d4ff" opacity="0.9"/><rect x="1210" y="530" width="140" height="8" fill="#8338ec" opacity="0.9"/><rect x="1610" y="510" width="120" height="8" fill="#ff006e" opacity="0.9"/><circle cx="960" cy="150" r="60" fill="#ffbe0b" opacity="0.4"/></svg>`
  },
  {
    name: "Mint Dream",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="mintGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#a8edea" stop-opacity="1"/><stop offset="100%" stop-color="#fed6e3" stop-opacity="1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#mintGradient)"/><circle cx="300" cy="300" r="200" fill="#80deea" opacity="0.3"/><circle cx="1600" cy="400" r="250" fill="#f8bbd0" opacity="0.3"/><circle cx="900" cy="700" r="180" fill="#b2dfdb" opacity="0.35"/><circle cx="1200" cy="200" r="150" fill="#f48fb1" opacity="0.3"/><path d="M0 650 Q480 550 960 650 T1920 650 L1920 1080 L0 1080 Z" fill="#4dd0e1" opacity="0.4"/><path d="M0 800 Q480 700 960 800 T1920 800 L1920 1080 L0 1080 Z" fill="#26c6da" opacity="0.5"/><circle cx="500" cy="500" r="80" fill="#ffffff" opacity="0.5"/><circle cx="1400" cy="600" r="100" fill="#ffffff" opacity="0.5"/><circle cx="700" cy="300" r="60" fill="#ffffff" opacity="0.5"/></svg>`
  },
  {
    name: "Lava Flow",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="lavaGradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#2c1810" stop-opacity="1"/><stop offset="100%" stop-color="#1a0e09" stop-opacity="1"/></linearGradient><radialGradient id="glowOrange"><stop offset="0%" stop-color="#ff9500" stop-opacity="0.9"/><stop offset="100%" stop-color="#ff5e00" stop-opacity="0.3"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#lavaGradient)"/><path d="M0 700 Q300 650 600 720 Q900 650 1200 700 Q1500 650 1800 720 L1920 750 L1920 1080 L0 1080 Z" fill="#ff3c00" opacity="0.6"/><path d="M0 800 Q300 750 600 820 Q900 750 1200 800 Q1500 750 1800 820 L1920 850 L1920 1080 L0 1080 Z" fill="#ff6000" opacity="0.7"/><path d="M0 900 Q300 850 600 920 Q900 850 1200 900 Q1500 850 1800 920 L1920 950 L1920 1080 L0 1080 Z" fill="#ff8c00" opacity="0.8"/><ellipse cx="400" cy="700" rx="150" ry="80" fill="url(#glowOrange)"/><ellipse cx="900" cy="750" rx="180" ry="90" fill="url(#glowOrange)"/><ellipse cx="1400" cy="720" rx="160" ry="85" fill="url(#glowOrange)"/><circle cx="600" cy="680" r="30" fill="#ffeb3b" opacity="0.7"/><circle cx="1100" cy="720" r="35" fill="#ffeb3b" opacity="0.7"/><circle cx="1600" cy="700" r="28" fill="#ffeb3b" opacity="0.7"/></svg>`
  },
  {
    name: "Lavender Fields",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="lavenderGradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#e0c3fc" stop-opacity="1"/><stop offset="100%" stop-color="#8ec5fc" stop-opacity="1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#lavenderGradient)"/><ellipse cx="1500" cy="200" rx="180" ry="120" fill="#ffd700" opacity="0.6"/><path d="M0 600 L200 550 L400 580 L600 520 L800 570 L1000 530 L1200 580 L1400 540 L1600 590 L1800 550 L1920 580 L1920 1080 L0 1080 Z" fill="#b8a4e8" opacity="0.5"/><path d="M0 650 L200 600 L400 630 L600 570 L800 620 L1000 580 L1200 630 L1400 590 L1600 640 L1800 600 L1920 630 L1920 1080 L0 1080 Z" fill="#9d88d6" opacity="0.6"/><path d="M0 750 L200 700 L400 730 L600 670 L800 720 L1000 680 L1200 730 L1400 690 L1600 740 L1800 700 L1920 730 L1920 1080 L0 1080 Z" fill="#8470c4" opacity="0.7"/><path d="M0 850 L200 800 L400 830 L600 770 L800 820 L1000 780 L1200 830 L1400 790 L1600 840 L1800 800 L1920 830 L1920 1080 L0 1080 Z" fill="#6b5ab2" opacity="0.8"/></svg>`
  },
  {
    name: "Tropical Paradise",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="tropicalGradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#00c9ff" stop-opacity="1"/><stop offset="100%" stop-color="#92fe9d" stop-opacity="1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#tropicalGradient)"/><circle cx="1700" cy="150" r="100" fill="#ffeb3b" opacity="0.8"/><circle cx="1700" cy="150" r="120" fill="#fdd835" opacity="0.3"/><ellipse cx="300" cy="900" rx="150" ry="250" fill="#2e7d32" opacity="0.7"/><ellipse cx="250" cy="900" rx="130" ry="230" fill="#388e3c" opacity="0.6"/><ellipse cx="350" cy="900" rx="140" ry="240" fill="#43a047" opacity="0.65"/><ellipse cx="1600" cy="920" rx="160" ry="260" fill="#2e7d32" opacity="0.7"/><ellipse cx="1550" cy="920" rx="140" ry="240" fill="#388e3c" opacity="0.6"/><ellipse cx="1650" cy="920" rx="150" ry="250" fill="#43a047" opacity="0.65"/><path d="M0 850 Q480 800 960 850 T1920 850 L1920 1080 L0 1080 Z" fill="#00acc1" opacity="0.5"/><path d="M0 950 Q480 900 960 950 T1920 950 L1920 1080 L0 1080 Z" fill="#0097a7" opacity="0.6"/></svg>`
  },
  {
    name: "Aurora Dreams",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="auroraGradient" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#a9c9ff" stop-opacity="1"/><stop offset="50%" stop-color="#ffbbec" stop-opacity="1"/><stop offset="100%" stop-color="#ffc6ff" stop-opacity="1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#auroraGradient)"/><path d="M0 300 Q320 200 640 300 T1280 300 Q1600 200 1920 300 L1920 0 L0 0 Z" fill="#e0f7fa" opacity="0.4"/><path d="M0 450 Q320 350 640 450 T1280 450 Q1600 350 1920 450 L1920 0 L0 0 Z" fill="#f8bbd0" opacity="0.3"/><path d="M0 600 Q320 500 640 600 T1280 600 Q1600 500 1920 600 L1920 0 L0 0 Z" fill="#e1bee7" opacity="0.35"/><ellipse cx="960" cy="400" rx="400" ry="150" fill="#ce93d8" opacity="0.2"/><ellipse cx="600" cy="300" rx="300" ry="120" fill="#90caf9" opacity="0.2"/><ellipse cx="1400" cy="350" rx="350" ry="130" fill="#f48fb1" opacity="0.2"/></svg>`
  },
  {
    name: "Sunset Mountain",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="sunsetMtnGradient" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ffa751" stop-opacity="1"/><stop offset="50%" stop-color="#ffe259" stop-opacity="1"/><stop offset="100%" stop-color="#ff6b95" stop-opacity="1"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#sunsetMtnGradient)"/><circle cx="960" cy="300" r="140" fill="#ffe066" opacity="0.8"/><circle cx="960" cy="300" r="170" fill="#ffed4e" opacity="0.3"/><path d="M0 800 L400 450 L600 600 L800 380 L960 550 L1200 400 L1500 650 L1920 500 L1920 1080 L0 1080 Z" fill="#1a237e" opacity="0.7"/><path d="M0 850 L300 550 L700 650 L1000 500 L1400 700 L1920 550 L1920 1080 L0 1080 Z" fill="#283593" opacity="0.6"/><path d="M0 900 L500 700 L900 750 L1300 650 L1700 750 L1920 700 L1920 1080 L0 1080 Z" fill="#3949ab" opacity="0.5"/></svg>`
  },
  {
    name:"Hand drawn flower",
    svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
  <defs>
    <!-- Background gradient -->
    <linearGradient id="artBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1a1625;stop-opacity:1"/>
      <stop offset="50%" style="stop-color:#2d1b3d;stop-opacity:1"/>
      <stop offset="100%" style="stop-color:#1a1625;stop-opacity:1"/>
    </linearGradient>

    <!-- Petal gradients - artistic -->
    <radialGradient id="petalArt1" cx="40%" cy="30%" r="80%">
      <stop offset="0%" style="stop-color:#ff6b9d;stop-opacity:0.9"/>
      <stop offset="60%" style="stop-color:#c2185b;stop-opacity:0.95"/>
      <stop offset="100%" style="stop-color:#880e4f;stop-opacity:1"/>
    </radialGradient>

    <radialGradient id="petalArt2" cx="35%" cy="35%" r="80%">
      <stop offset="0%" style="stop-color:#ff8a80;stop-opacity:0.9"/>
      <stop offset="60%" style="stop-color:#ff5252;stop-opacity:0.95"/>
      <stop offset="100%" style="stop-color:#d32f2f;stop-opacity:1"/>
    </radialGradient>

    <radialGradient id="petalArt3" cx="45%" cy="30%" r="80%">
      <stop offset="0%" style="stop-color:#ffc1e3;stop-opacity:0.9"/>
      <stop offset="60%" style="stop-color:#f48fb1;stop-opacity:0.95"/>
      <stop offset="100%" style="stop-color:#ec407a;stop-opacity:1"/>
    </radialGradient>

    <!-- Glow effects -->
    <radialGradient id="glow1" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#ff6b9d;stop-opacity:0.6"/>
      <stop offset="100%" style="stop-color:#ff6b9d;stop-opacity:0"/>
    </radialGradient>

    <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#ffd93d;stop-opacity:0.9"/>
      <stop offset="60%" style="stop-color:#ffb300;stop-opacity:0.8"/>
      <stop offset="100%" style="stop-color:#ff6f00;stop-opacity:0.7"/>
    </radialGradient>

    <!-- Beam gradient -->
    <linearGradient id="beam1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#ff6b9d;stop-opacity:0"/>
      <stop offset="50%" style="stop-color:#ff6b9d;stop-opacity:0.15"/>
      <stop offset="100%" style="stop-color:#ff6b9d;stop-opacity:0"/>
    </linearGradient>

    <!-- Textured brush stroke filter -->
    <filter id="roughEdge">
      <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G"/>
    </filter>

    <filter id="softGlow">
      <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="100%" height="100%" fill="url(#artBg)"/>

  <!-- Ambient light beams -->
  <rect x="-400" y="150" width="2800" height="160" fill="url(#beam1)" transform="rotate(-12 960 540)" opacity="0.4"/>
  <rect x="-400" y="480" width="2800" height="200" fill="url(#beam1)" transform="rotate(-12 960 540)" opacity="0.3"/>
  <rect x="-400" y="780" width="2800" height="140" fill="url(#beam1)" transform="rotate(-12 960 540)" opacity="0.35"/>

  <!-- Scattered light particles -->
  <g opacity="0.4">
    <circle cx="300" cy="200" r="3" fill="#ff8a80">
      <animate attributeName="opacity" values="0.2;0.8;0.2" dur="4s" repeatCount="indefinite"/>
    </circle>
    <circle cx="1600" cy="350" r="2.5" fill="#ffc1e3">
      <animate attributeName="opacity" values="0.3;0.9;0.3" dur="5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="450" cy="850" r="2" fill="#ff6b9d">
      <animate attributeName="opacity" values="0.4;1;0.4" dur="3.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="1500" cy="900" r="3" fill="#ffb3d9">
      <animate attributeName="opacity" values="0.2;0.7;0.2" dur="4.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="800" cy="180" r="2" fill="#ff8a80">
      <animate attributeName="opacity" values="0.3;0.85;0.3" dur="3.8s" repeatCount="indefinite"/>
    </circle>
    <circle cx="1200" cy="120" r="2.5" fill="#ffc1e3">
      <animate attributeName="opacity" values="0.25;0.9;0.25" dur="4.2s" repeatCount="indefinite"/>
    </circle>
  </g>

  <!-- Main flower group -->
  <g transform="translate(960, 540)">
    
    <!-- Glow behind flower -->
    <circle cx="0" cy="0" r="380" fill="url(#glow1)" opacity="0.5" filter="url(#softGlow)"/>
    
    <!-- Hand-drawn stem -->
    <path d="M 0 180 Q -8 280 -5 380 Q -2 480 0 580 Q 3 680 -5 780" 
          stroke="#4a6b3a" stroke-width="16" fill="none" 
          stroke-linecap="round" stroke-linejoin="round" filter="url(#roughEdge)"/>
    
    <path d="M -3 200 Q -6 290 -4 390 Q -1 490 1 590" 
          stroke="#5d8a47" stroke-width="4" fill="none" opacity="0.6"
          stroke-linecap="round"/>

    <!-- Left leaf - hand drawn style -->
    <path d="M -15 420 Q -120 410 -180 440 Q -220 470 -200 510 Q -170 540 -90 530 Q -40 520 -15 480 Z" 
          fill="#558b3f" stroke="#3d5c2e" stroke-width="3" 
          filter="url(#roughEdge)" opacity="0.85"/>
    <path d="M -15 420 Q -80 450 -120 475 Q -160 495 -180 510" 
          stroke="#3d5c2e" stroke-width="2.5" fill="none" opacity="0.5"/>
    <path d="M -50 435 Q -90 455 -130 475" 
          stroke="#4a6b3a" stroke-width="2" fill="none" opacity="0.4"/>

    <!-- Right leaf - hand drawn style -->
    <path d="M 15 500 Q 130 485 195 515 Q 240 545 220 590 Q 185 625 105 610 Q 50 595 20 550 Z" 
          fill="#5d8a47" stroke="#3d5c2e" stroke-width="3" 
          filter="url(#roughEdge)" opacity="0.85"/>
    <path d="M 15 500 Q 85 530 130 560 Q 175 585 200 600" 
          stroke="#3d5c2e" stroke-width="2.5" fill="none" opacity="0.5"/>
    <path d="M 55 520 Q 100 545 145 570" 
          stroke="#4a6b3a" stroke-width="2" fill="none" opacity="0.4"/>

    <!-- Back petals layer -->
    <g opacity="0.75" filter="url(#roughEdge)">
      <!-- Petal back 1 -->
      <ellipse cx="0" cy="-180" rx="75" ry="140" fill="url(#petalArt2)" 
               stroke="#880e4f" stroke-width="2.5"/>
      
      <!-- Petal back 2 -->
      <ellipse cx="135" cy="-110" rx="70" ry="135" fill="url(#petalArt1)" 
               stroke="#c2185b" stroke-width="2.5" transform="rotate(50 135 -110)"/>
      
      <!-- Petal back 3 -->
      <ellipse cx="170" cy="40" rx="75" ry="140" fill="url(#petalArt3)" 
               stroke="#ec407a" stroke-width="2.5" transform="rotate(100 170 40)"/>
      
      <!-- Petal back 4 -->
      <ellipse cx="120" cy="150" rx="70" ry="135" fill="url(#petalArt2)" 
               stroke="#d32f2f" stroke-width="2.5" transform="rotate(145 120 150)"/>
      
      <!-- Petal back 5 -->
      <ellipse cx="-130" cy="-120" rx="72" ry="138" fill="url(#petalArt3)" 
               stroke="#ec407a" stroke-width="2.5" transform="rotate(-50 -130 -120)"/>
      
      <!-- Petal back 6 -->
      <ellipse cx="-175" cy="35" rx="75" ry="140" fill="url(#petalArt1)" 
               stroke="#c2185b" stroke-width="2.5" transform="rotate(-95 -175 35)"/>
    </g>

    <!-- Middle petals layer -->
    <g filter="url(#roughEdge)">
      <!-- Petal mid 1 -->
      <path d="M -5 -90 Q -35 -160 -10 -230 Q 10 -260 30 -230 Q 50 -160 15 -90 Z" 
            fill="url(#petalArt1)" stroke="#c2185b" stroke-width="3" opacity="0.95"/>
      <path d="M 0 -100 Q -15 -150 -5 -210 Q 8 -170 5 -120" 
            stroke="#ff8a9e" stroke-width="2" fill="none" opacity="0.4"/>

      <!-- Petal mid 2 -->
      <path d="M 75 -55 Q 130 -100 175 -85 Q 200 -60 185 -30 Q 140 0 85 -40 Z" 
            fill="url(#petalArt2)" stroke="#d32f2f" stroke-width="3" opacity="0.95"/>
      <path d="M 80 -50 Q 120 -80 155 -70 Q 140 -45 100 -30" 
            stroke="#ffa3a3" stroke-width="2" fill="none" opacity="0.4"/>

      <!-- Petal mid 3 -->
      <path d="M 85 60 Q 145 90 185 115 Q 205 145 180 170 Q 135 185 80 80 Z" 
            fill="url(#petalArt3)" stroke="#ec407a" stroke-width="3" opacity="0.95"/>
      <path d="M 90 70 Q 135 95 165 120 Q 145 145 110 100" 
            stroke="#ffcce0" stroke-width="2" fill="none" opacity="0.4"/>

      <!-- Petal mid 4 -->
      <path d="M 5 85 Q 15 155 -5 220 Q -25 245 -45 220 Q -70 155 -20 85 Z" 
            fill="url(#petalArt1)" stroke="#c2185b" stroke-width="3" opacity="0.95"/>
      <path d="M 0 95 Q 10 145 0 200 Q -12 160 -8 110" 
            stroke="#ff8a9e" stroke-width="2" fill="none" opacity="0.4"/>

      <!-- Petal mid 5 -->
      <path d="M -80 60 Q -145 90 -190 110 Q -210 140 -185 165 Q -140 185 -85 75 Z" 
            fill="url(#petalArt2)" stroke="#d32f2f" stroke-width="3" opacity="0.95"/>
      <path d="M -85 70 Q -135 95 -170 115 Q -150 140 -110 95" 
            stroke="#ffa3a3" stroke-width="2" fill="none" opacity="0.4"/>

      <!-- Petal mid 6 -->
      <path d="M -80 -60 Q -140 -105 -185 -90 Q -210 -65 -190 -35 Q -145 -5 -85 -45 Z" 
            fill="url(#petalArt3)" stroke="#ec407a" stroke-width="3" opacity="0.95"/>
      <path d="M -85 -55 Q -130 -85 -165 -75 Q -145 -45 -105 -35" 
            stroke="#ffcce0" stroke-width="2" fill="none" opacity="0.4"/>
    </g>

    <!-- Front petals - most detailed -->
    <g filter="url(#roughEdge)">
      <!-- Front petal 1 (top-right) -->
      <path d="M 30 -25 Q 95 -80 145 -50 Q 165 -20 145 5 Q 95 30 40 -5 Z" 
            fill="url(#petalArt1)" stroke="#c2185b" stroke-width="3.5" opacity="1"/>
      <path d="M 40 -20 Q 85 -55 125 -35 Q 105 -10 65 5" 
            stroke="#ff8a9e" stroke-width="2.5" fill="none" opacity="0.5"/>
      <path d="M 50 -15 Q 90 -45 120 -30" 
            stroke="#ffb3d9" stroke-width="2" fill="none" opacity="0.3"/>

      <!-- Front petal 2 (right) -->
      <path d="M 35 25 Q 95 55 140 85 Q 155 115 130 135 Q 80 145 40 50 Z" 
            fill="url(#petalArt2)" stroke="#d32f2f" stroke-width="3.5" opacity="1"/>
      <path d="M 45 35 Q 90 65 120 90 Q 105 115 70 75" 
            stroke="#ffa3a3" stroke-width="2.5" fill="none" opacity="0.5"/>

      <!-- Front petal 3 (bottom) -->
      <path d="M -5 50 Q -15 115 -30 165 Q -55 185 -75 165 Q -90 115 -30 55 Z" 
            fill="url(#petalArt3)" stroke="#ec407a" stroke-width="3.5" opacity="1"/>
      <path d="M -10 60 Q -20 105 -35 145 Q -50 120 -35 80" 
            stroke="#ffcce0" stroke-width="2.5" fill="none" opacity="0.5"/>

      <!-- Front petal 4 (left) -->
      <path d="M -40 20 Q -100 50 -145 75 Q -165 105 -140 130 Q -90 145 -45 45 Z" 
            fill="url(#petalArt1)" stroke="#c2185b" stroke-width="3.5" opacity="1"/>
      <path d="M -50 30 Q -95 55 -125 80 Q -110 110 -70 70" 
            stroke="#ff8a9e" stroke-width="2.5" fill="none" opacity="0.5"/>

      <!-- Front petal 5 (top-left) -->
      <path d="M -35 -30 Q -100 -85 -150 -55 Q -170 -25 -150 0 Q -100 25 -40 -10 Z" 
            fill="url(#petalArt2)" stroke="#d32f2f" stroke-width="3.5" opacity="1"/>
      <path d="M -45 -25 Q -90 -60 -130 -40 Q -110 -15 -65 0" 
            stroke="#ffa3a3" stroke-width="2.5" fill="none" opacity="0.5"/>
    </g>

    <!-- Flower center -->
    <circle cx="0" cy="0" r="85" fill="url(#centerGlow)" 
            stroke="#ff8f00" stroke-width="3" filter="url(#roughEdge)"/>
    
    <!-- Center texture - organic dots -->
    <g fill="#d84315" opacity="0.7">
      <circle cx="-25" cy="-30" r="4.5"/>
      <circle cx="15" cy="-35" r="5"/>
      <circle cx="35" cy="-15" r="4"/>
      <circle cx="40" cy="15" r="5.5"/>
      <circle cx="30" cy="35" r="4.5"/>
      <circle cx="5" cy="45" r="5"/>
      <circle cx="-20" cy="40" r="4.5"/>
      <circle cx="-40" cy="20" r="5"/>
      <circle cx="-45" cy="-10" r="4"/>
      <circle cx="-35" cy="-25" r="4.5"/>
      
      <circle cx="-10" cy="-20" r="3.5"/>
      <circle cx="20" cy="-18" r="4"/>
      <circle cx="28" cy="0" r="3.5"/>
      <circle cx="20" cy="25" r="4"/>
      <circle cx="-5" cy="30" r="3.5"/>
      <circle cx="-28" cy="18" r="4"/>
      <circle cx="-32" cy="-5" r="3.5"/>
    </g>

    <!-- Inner center highlight -->
    <circle cx="0" cy="0" r="45" fill="#ffe082" opacity="0.6"/>
    <circle cx="-12" cy="-15" r="25" fill="#fff9c4" opacity="0.5"/>
    <circle cx="-15" cy="-18" r="12" fill="#ffffff" opacity="0.4"/>

    <!-- Hand-drawn stamens -->
    <g stroke="#8d6e63" stroke-width="3" stroke-linecap="round" opacity="0.9">
      <path d="M 0 0 Q 2 -28 0 -48" fill="none"/>
      <circle cx="0" cy="-50" r="6" fill="#6d4c41"/>
      <circle cx="0" cy="-50" r="3.5" fill="#ffd54f"/>
      
      <path d="M 0 0 Q 25 -18 38 -28" fill="none"/>
      <circle cx="40" cy="-30" r="6" fill="#6d4c41"/>
      <circle cx="40" cy="-30" r="3.5" fill="#ffd54f"/>
      
      <path d="M 0 0 Q 30 8 45 12" fill="none"/>
      <circle cx="47" cy="13" r="6" fill="#6d4c41"/>
      <circle cx="47" cy="13" r="3.5" fill="#ffd54f"/>
      
      <path d="M 0 0 Q 18 25 22 42" fill="none"/>
      <circle cx="23" cy="44" r="6" fill="#6d4c41"/>
      <circle cx="23" cy="44" r="3.5" fill="#ffd54f"/>
      
      <path d="M 0 0 Q -22 20 -28 38" fill="none"/>
      <circle cx="-30" cy="40" r="6" fill="#6d4c41"/>
      <circle cx="-30" cy="40" r="3.5" fill="#ffd54f"/>
      
      <path d="M 0 0 Q -32 5 -48 8" fill="none"/>
      <circle cx="-50" cy="9" r="6" fill="#6d4c41"/>
      <circle cx="-50" cy="9" r="3.5" fill="#ffd54f"/>
      
      <path d="M 0 0 Q -28 -20 -42 -30" fill="none"/>
      <circle cx="-44" cy="-32" r="6" fill="#6d4c41"/>
      <circle cx="-44" cy="-32" r="3.5" fill="#ffd54f"/>
    </g>

  </g>

  <!-- Foreground artistic elements -->
  <g opacity="0.3" filter="url(#roughEdge)">
    <circle cx="200" cy="950" r="8" fill="#ff6b9d"/>
    <circle cx="1750" cy="880" r="10" fill="#ffc1e3"/>
    <circle cx="150" cy="200" r="6" fill="#ff8a80"/>
    <circle cx="1800" cy="180" r="7" fill="#ffb3d9"/>
  </g>

  <!-- Signature artistic brush strokes -->
  <g opacity="0.15" stroke-linecap="round">
    <path d="M 100 950 Q 200 920 350 940" stroke="#ff6b9d" stroke-width="3" fill="none"/>
    <path d="M 1600 100 Q 1700 120 1800 110" stroke="#ffc1e3" stroke-width="3" fill="none"/>
  </g>

</svg>`
  },
  {
    name:"Fungal",
    svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
  <defs>
    <!-- Dark atmospheric background -->
    <linearGradient id="darkBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0a0a0a;stop-opacity:1"/>
      <stop offset="50%" style="stop-color:#1a1410;stop-opacity:1"/>
      <stop offset="100%" style="stop-color:#0f0f0f;stop-opacity:1"/>
    </linearGradient>

    <!-- Fungal gradients -->
    <radialGradient id="fungalGlow1" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#8b6914;stop-opacity:0.9"/>
      <stop offset="50%" style="stop-color:#6b4e11;stop-opacity:0.7"/>
      <stop offset="100%" style="stop-color:#4a3410;stop-opacity:0.3"/>
    </radialGradient>

    <radialGradient id="fungalGlow2" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#9b7922;stop-opacity:0.8"/>
      <stop offset="60%" style="stop-color:#7b5e18;stop-opacity:0.6"/>
      <stop offset="100%" style="stop-color:#3a2a0f;stop-opacity:0.2"/>
    </radialGradient>

    <radialGradient id="sporeGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" style="stop-color:#a67c00;stop-opacity:0.9"/>
      <stop offset="100%" style="stop-color:#a67c00;stop-opacity:0"/>
    </radialGradient>

    <!-- Organic textures -->
    <filter id="organicTexture">
      <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" seed="2"/>
      <feColorMatrix type="saturate" values="0.3"/>
      <feBlend mode="multiply"/>
    </filter>

    <filter id="fungalEdge">
      <feTurbulence type="fractalNoise" baseFrequency="0.15" numOctaves="5" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G"/>
    </filter>

    <filter id="softGlow">
      <feGaussianBlur stdDeviation="12" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>

    <filter id="sporeBlur">
      <feGaussianBlur stdDeviation="2"/>
    </filter>

    <!-- Light beam gradient -->
    <linearGradient id="dustBeam" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#8b6914;stop-opacity:0"/>
      <stop offset="50%" style="stop-color:#8b6914;stop-opacity:0.08"/>
      <stop offset="100%" style="stop-color:#8b6914;stop-opacity:0"/>
    </linearGradient>
  </defs>

  <!-- Dark background -->
  <rect width="100%" height="100%" fill="url(#darkBg)"/>
  
  <!-- Ambient texture overlay -->
  <rect width="100%" height="100%" fill="#1a1410" opacity="0.3" filter="url(#organicTexture)"/>

  <!-- Dust/light beams -->
  <g opacity="0.4">
    <rect x="-500" y="200" width="3000" height="150" fill="url(#dustBeam)" transform="rotate(-15 960 540)"/>
    <rect x="-500" y="600" width="3000" height="120" fill="url(#dustBeam)" transform="rotate(-15 960 540)"/>
    <rect x="-500" y="850" width="3000" height="180" fill="url(#dustBeam)" transform="rotate(-15 960 540)"/>
  </g>

  <!-- Floating spores/particles -->
  <g opacity="0.6" filter="url(#sporeBlur)">
    <circle cx="250" cy="180" r="2.5" fill="#9b7922">
      <animate attributeName="cy" values="180;220;180" dur="8s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.3;0.8;0.3" dur="8s" repeatCount="indefinite"/>
    </circle>
    <circle cx="420" cy="350" r="2" fill="#8b6914">
      <animate attributeName="cy" values="350;380;350" dur="10s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.4;0.9;0.4" dur="10s" repeatCount="indefinite"/>
    </circle>
    <circle cx="680" cy="250" r="3" fill="#a67c00">
      <animate attributeName="cy" values="250;290;250" dur="12s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.2;0.7;0.2" dur="12s" repeatCount="indefinite"/>
    </circle>
    <circle cx="920" cy="450" r="2.5" fill="#9b7922">
      <animate attributeName="cy" values="450;480;450" dur="9s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.3;0.85;0.3" dur="9s" repeatCount="indefinite"/>
    </circle>
    <circle cx="1180" cy="320" r="2" fill="#8b6914">
      <animate attributeName="cy" values="320;355;320" dur="11s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.4;0.8;0.4" dur="11s" repeatCount="indefinite"/>
    </circle>
    <circle cx="1450" cy="580" r="3" fill="#a67c00">
      <animate attributeName="cy" values="580;620;580" dur="13s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.2;0.75;0.2" dur="13s" repeatCount="indefinite"/>
    </circle>
    <circle cx="1650" cy="280" r="2.5" fill="#9b7922">
      <animate attributeName="cy" values="280;315;280" dur="10s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.35;0.9;0.35" dur="10s" repeatCount="indefinite"/>
    </circle>
    <circle cx="350" cy="720" r="2" fill="#8b6914">
      <animate attributeName="cy" values="720;755;720" dur="14s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.3;0.8;0.3" dur="14s" repeatCount="indefinite"/>
    </circle>
    <circle cx="780" cy="850" r="2.5" fill="#a67c00">
      <animate attributeName="cy" values="850;885;850" dur="11s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.25;0.85;0.25" dur="11s" repeatCount="indefinite"/>
    </circle>
    <circle cx="1200" cy="920" r="3" fill="#9b7922">
      <animate attributeName="cy" values="920;960;920" dur="12s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.3;0.75;0.3" dur="12s" repeatCount="indefinite"/>
    </circle>
    <circle cx="1580" cy="780" r="2" fill="#8b6914">
      <animate attributeName="cy" values="780;815;780" dur="13s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.4;0.9;0.4" dur="13s" repeatCount="indefinite"/>
    </circle>
  </g>

  <!-- Main cordyceps fungal growth - center -->
  <g transform="translate(960, 540)">
    
    <!-- Ambient glow -->
    <circle cx="0" cy="0" r="450" fill="url(#sporeGlow)" opacity="0.3" filter="url(#softGlow)"/>
    
    <!-- Main stalk - twisted organic -->
    <g filter="url(#fungalEdge)">
      <path d="M 0 200 Q -15 150 -8 100 Q 0 50 8 0 Q 15 -50 5 -100 Q -5 -150 0 -200" 
            stroke="#5a4420" stroke-width="35" fill="none" stroke-linecap="round" opacity="0.9"/>
      <path d="M 0 200 Q -12 150 -6 100 Q 0 50 6 0 Q 12 -50 3 -100 Q -3 -150 0 -200" 
            stroke="#6b5228" stroke-width="28" fill="none" stroke-linecap="round" opacity="0.8"/>
      <path d="M 0 200 Q -8 150 -4 100 Q 0 50 4 0 Q 8 -50 2 -100 Q -2 -150 0 -200" 
            stroke="#7a5e30" stroke-width="20" fill="none" stroke-linecap="round" opacity="0.7"/>
    </g>

    <!-- Fungal branches - asymmetric growth -->
    <g filter="url(#fungalEdge)" opacity="0.85">
      <!-- Left branch cluster -->
      <path d="M -8 50 Q -60 40 -95 65 Q -115 85 -105 105" 
            stroke="#6b5228" stroke-width="18" fill="none" stroke-linecap="round"/>
      <path d="M -8 50 Q -50 55 -80 75" 
            stroke="#7a5e30" stroke-width="12" fill="none" stroke-linecap="round"/>
      
      <path d="M -6 -20 Q -75 -35 -125 -15 Q -155 0 -145 25" 
            stroke="#6b5228" stroke-width="16" fill="none" stroke-linecap="round"/>
      <path d="M -6 -20 Q -65 -30 -110 -10" 
            stroke="#7a5e30" stroke-width="11" fill="none" stroke-linecap="round"/>

      <path d="M -5 -80 Q -55 -95 -90 -110 Q -115 -125 -105 -145" 
            stroke="#6b5228" stroke-width="14" fill="none" stroke-linecap="round"/>

      <!-- Right branch cluster -->
      <path d="M 8 30 Q 70 25 110 45 Q 135 65 125 90" 
            stroke="#6b5228" stroke-width="17" fill="none" stroke-linecap="round"/>
      <path d="M 8 30 Q 60 30 95 50" 
            stroke="#7a5e30" stroke-width="11" fill="none" stroke-linecap="round"/>

      <path d="M 6 -45 Q 80 -55 130 -35 Q 165 -15 155 10" 
            stroke="#6b5228" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M 6 -45 Q 70 -50 120 -30" 
            stroke="#7a5e30" stroke-width="10" fill="none" stroke-linecap="round"/>

      <path d="M 5 -120 Q 65 -140 105 -160 Q 130 -180 120 -200" 
            stroke="#6b5228" stroke-width="13" fill="none" stroke-linecap="round"/>

      <!-- Small tendrils -->
      <path d="M -95 65 Q -105 55 -120 60 Q -130 68 -125 80" 
            stroke="#7a5e30" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M 110 45 Q 125 38 140 45 Q 150 55 145 68" 
            stroke="#7a5e30" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M -125 -15 Q -140 -25 -155 -18 Q -165 -8 -160 5" 
            stroke="#7a5e30" stroke-width="7" fill="none" stroke-linecap="round"/>
    </g>

    <!-- Fungal fruiting bodies (mushroom caps) -->
    <g filter="url(#fungalEdge)">
      <!-- Top cluster -->
      <ellipse cx="0" cy="-200" rx="45" ry="35" fill="#8b6914" opacity="0.85"/>
      <ellipse cx="0" cy="-205" rx="40" ry="30" fill="#9b7922" opacity="0.7"/>
      <ellipse cx="-3" cy="-208" rx="25" ry="18" fill="#a67c00" opacity="0.5"/>
      <circle cx="0" cy="-200" r="50" fill="url(#fungalGlow1)" opacity="0.4"/>

      <!-- Left caps -->
      <ellipse cx="-105" cy="105" rx="38" ry="28" fill="#8b6914" opacity="0.8"/>
      <ellipse cx="-105" cy="100" rx="33" ry="24" fill="#9b7922" opacity="0.6"/>
      <circle cx="-105" cy="105" r="42" fill="url(#fungalGlow1)" opacity="0.35"/>

      <ellipse cx="-145" cy="25" rx="35" ry="26" fill="#8b6914" opacity="0.82"/>
      <ellipse cx="-145" cy="21" rx="30" ry="22" fill="#9b7922" opacity="0.65"/>
      <circle cx="-145" cy="25" r="40" fill="url(#fungalGlow2)" opacity="0.3"/>

      <ellipse cx="-105" cy="-145" rx="32" ry="24" fill="#8b6914" opacity="0.8"/>
      <ellipse cx="-105" cy="-148" rx="27" ry="20" fill="#9b7922" opacity="0.6"/>
      <circle cx="-105" cy="-145" r="38" fill="url(#fungalGlow1)" opacity="0.32"/>

      <!-- Right caps -->
      <ellipse cx="125" cy="90" rx="40" ry="30" fill="#8b6914" opacity="0.83"/>
      <ellipse cx="125" cy="86" rx="35" ry="26" fill="#9b7922" opacity="0.65"/>
      <circle cx="125" cy="90" r="44" fill="url(#fungalGlow1)" opacity="0.36"/>

      <ellipse cx="155" cy="10" rx="37" ry="28" fill="#8b6914" opacity="0.81"/>
      <ellipse cx="155" cy="6" rx="32" ry="24" fill="#9b7922" opacity="0.63"/>
      <circle cx="155" cy="10" r="42" fill="url(#fungalGlow2)" opacity="0.33"/>

      <ellipse cx="120" cy="-200" rx="34" ry="25" fill="#8b6914" opacity="0.79"/>
      <ellipse cx="120" cy="-203" rx="29" ry="21" fill="#9b7922" opacity="0.62"/>
      <circle cx="120" cy="-200" r="39" fill="url(#fungalGlow1)" opacity="0.31"/>

      <!-- Small caps on tendrils -->
      <ellipse cx="-125" cy="80" rx="22" ry="16" fill="#8b6914" opacity="0.75"/>
      <ellipse cx="-125" cy="77" rx="18" ry="13" fill="#9b7922" opacity="0.55"/>

      <ellipse cx="145" cy="68" rx="24" ry="18" fill="#8b6914" opacity="0.77"/>
      <ellipse cx="145" cy="65" rx="20" ry="15" fill="#9b7922" opacity="0.57"/>

      <ellipse cx="-160" cy="5" rx="20" ry="15" fill="#8b6914" opacity="0.74"/>
      <ellipse cx="-160" cy="2" rx="16" ry="12" fill="#9b7922" opacity="0.54"/>
    </g>

    <!-- Spore release effects -->
    <g opacity="0.5">
      <circle cx="0" cy="-210" r="3" fill="#a67c00">
        <animate attributeName="cy" values="-210;-240;-270" dur="6s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.8;0.3;0" dur="6s" repeatCount="indefinite"/>
      </circle>
      <circle cx="-8" cy="-215" r="2.5" fill="#9b7922">
        <animate attributeName="cy" values="-215;-250;-285" dur="7s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.7;0.2;0" dur="7s" repeatCount="indefinite"/>
      </circle>
      <circle cx="10" cy="-208" r="2" fill="#8b6914">
        <animate attributeName="cy" values="-208;-235;-260" dur="8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.6;0.25;0" dur="8s" repeatCount="indefinite"/>
      </circle>

      <circle cx="-105" cy="95" r="2.5" fill="#a67c00">
        <animate attributeName="cy" values="95;75;55" dur="7s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.7;0.3;0" dur="7s" repeatCount="indefinite"/>
      </circle>
      <circle cx="125" cy="80" r="2" fill="#9b7922">
        <animate attributeName="cy" values="80;60;40" dur="6.5s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0.8;0.2;0" dur="6.5s" repeatCount="indefinite"/>
      </circle>
    </g>

    <!-- Bioluminescent spots on caps -->
    <g opacity="0.6">
      <circle cx="-2" cy="-205" r="4" fill="#d4a574">
        <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite"/>
      </circle>
      <circle cx="5" cy="-198" r="3" fill="#d4a574">
        <animate attributeName="opacity" values="0.5;0.9;0.5" dur="3.5s" repeatCount="indefinite"/>
      </circle>
      <circle cx="-108" cy="100" r="3.5" fill="#d4a574">
        <animate attributeName="opacity" values="0.45;0.85;0.45" dur="4s" repeatCount="indefinite"/>
      </circle>
      <circle cx="128" cy="85" r="3" fill="#d4a574">
        <animate attributeName="opacity" values="0.5;0.95;0.5" dur="3.2s" repeatCount="indefinite"/>
      </circle>
      <circle cx="-148" cy="20" r="3" fill="#d4a574">
        <animate attributeName="opacity" values="0.4;0.75;0.4" dur="3.8s" repeatCount="indefinite"/>
      </circle>
      <circle cx="158" cy="5" r="2.5" fill="#d4a574">
        <animate attributeName="opacity" values="0.45;0.8;0.45" dur="4.2s" repeatCount="indefinite"/>
      </circle>
    </g>

    <!-- Texture details on stalks -->
    <g opacity="0.3" stroke="#4a3410" stroke-width="1.5" fill="none">
      <path d="M -6 180 Q -8 175 -6 170"/>
      <path d="M 4 160 Q 6 155 4 150"/>
      <path d="M -5 130 Q -7 125 -5 120"/>
      <path d="M 6 100 Q 8 95 6 90"/>
      <path d="M -4 70 Q -6 65 -4 60"/>
      <path d="M 5 40 Q 7 35 5 30"/>
      <path d="M -6 10 Q -8 5 -6 0"/>
      <path d="M 4 -30 Q 6 -35 4 -40"/>
      <path d="M -5 -60 Q -7 -65 -5 -70"/>
      <path d="M 6 -90 Q 8 -95 6 -100"/>
      <path d="M -4 -120 Q -6 -125 -4 -130"/>
      <path d="M 5 -160 Q 7 -165 5 -170"/>
    </g>

  </g>

  <!-- Foreground decay/debris -->
  <g opacity="0.15" filter="url(#fungalEdge)">
    <ellipse cx="280" cy="980" rx="60" ry="25" fill="#4a3410"/>
    <ellipse cx="850" cy="1020" rx="80" ry="35" fill="#4a3410"/>
    <ellipse cx="1520" cy="995" rx="70" ry="30" fill="#4a3410"/>
    <ellipse cx="1680" cy="1040" rx="55" ry="22" fill="#4a3410"/>
  </g>

  <!-- Vignette effect -->
  <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
    <stop offset="0%" style="stop-color:#000000;stop-opacity:0"/>
    <stop offset="100%" style="stop-color:#000000;stop-opacity:0.7"/>
  </radialGradient>
  <rect width="100%" height="100%" fill="url(#vignette)"/>

</svg>`
  },
  {
    name:"vercel",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="prismBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0b0f19;stop-opacity:1"/>
      <stop offset="100%" style="stop-color:#111827;stop-opacity:1"/>
    </linearGradient>

    <linearGradient id="beam1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#7c7cff;stop-opacity:0"/>
      <stop offset="50%" style="stop-color:#7c7cff;stop-opacity:0.35"/>
      <stop offset="100%" style="stop-color:#7c7cff;stop-opacity:0"/>
    </linearGradient>
  </defs>

  <rect width="100%" height="100%" fill="url(#prismBg)"/>

  <rect x="-400" y="100" width="2800" height="140" fill="url(#beam1)" transform="rotate(-8 960 540)"/>
  <rect x="-400" y="420" width="2800" height="180" fill="url(#beam1)" transform="rotate(-8 960 540)"/>
  <rect x="-400" y="760" width="2800" height="120" fill="url(#beam1)" transform="rotate(-8 960 540)"/>
</svg>
`
  },
  {
    name:"calm",
    svg:`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
  <!-- sky -->
  <rect width="100%" height="100%" fill="#eef2ff"/>

  <!-- soft sky band -->
  <rect y="0" width="100%" height="420" fill="#e0e7ff"/>

  <!-- distant hills -->
  <path d="M0 560 C300 520 600 620 900 560 C1200 500 1500 620 1920 560 L1920 1080 L0 1080 Z"
        fill="#c7d2fe"/>

  <!-- mid fields -->
  <path d="M0 700 C300 660 600 760 900 700 C1200 640 1500 760 1920 700 L1920 1080 L0 1080 Z"
        fill="#a5b4fc"/>

  <!-- foreground -->
  <path d="M0 860 C300 820 600 920 900 860 C1200 800 1500 920 1920 860 L1920 1080 L0 1080 Z"
        fill="#818cf8"/>
</svg>

`
  },
  {
    name:"Forest mist",
    svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
  <!-- sky -->
  <rect width="100%" height="100%" fill="#0f1f1a"/>

  <!-- upper sky -->
  <rect y="0" width="100%" height="380" fill="#1f3a2e"/>

  <!-- mist -->
  <ellipse cx="960" cy="520" rx="900" ry="240" fill="#2e5a45" opacity="0.6"/>

  <!-- forest -->
  <g fill="#1b3f2b">
    <polygon points="200,900 280,560 360,900"/>
    <polygon points="420,920 520,520 620,920"/>
    <polygon points="700,900 780,560 860,900"/>
    <polygon points="980,940 1080,540 1180,940"/>
    <polygon points="1280,920 1360,580 1440,920"/>
    <polygon points="1560,960 1660,560 1760,960"/>
  </g>

  <!-- ground -->
  <rect y="900" width="100%" height="180" fill="#3f6f58"/>
</svg>
`
  },
  {
    name:"Mountain Dusk",
    svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
  <!-- sky -->
  <rect width="100%" height="100%" fill="#0f172a"/>

  <!-- sky glow -->
  <ellipse cx="960" cy="420" rx="900" ry="360" fill="#1e293b" opacity="0.9"/>

  <!-- far mountains -->
  <path d="M0 600 L300 420 L600 540 L900 400 L1200 520 L1500 440 L1920 500 L1920 1080 L0 1080 Z"
        fill="#1e293b"/>

  <!-- mid mountains -->
  <path d="M0 700 L260 520 L520 640 L820 500 L1100 640 L1420 540 L1920 620 L1920 1080 L0 1080 Z"
        fill="#334155"/>

  <!-- foreground hills -->
  <path d="M0 820 C300 760 600 860 900 820 C1200 780 1500 860 1920 820 L1920 1080 L0 1080 Z"
        fill="#475569"/>
</svg>
`
  },
  {
    name:"Desert pleatue",
    svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
  <!-- sky -->
  <rect width="100%" height="100%" fill="#2a1a12"/>

  <rect y="0" width="100%" height="360" fill="#4b2e22"/>

  <!-- sun -->
  <circle cx="420" cy="260" r="90" fill="#fbbf24"/>

  <!-- mesas -->
  <path d="M0 540 L300 520 L520 560 L820 520 L1100 560 L1500 520 L1920 560 L1920 1080 L0 1080 Z"
        fill="#6b3f2a"/>

  <!-- dunes -->
  <path d="M0 700 C300 660 600 760 900 700 C1200 640 1500 760 1920 700 L1920 1080 L0 1080 Z"
        fill="#a16207"/>

  <!-- foreground -->
  <path d="M0 860 C400 820 800 900 1200 860 C1500 840 1700 860 1920 860 L1920 1080 L0 1080 Z"
        fill="#78350f"/>
</svg>
`
  },
  {
    name:"Grid",
    svg:`<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <!-- Background -->
  <rect width="800" height="600" fill="none"/>
  
  <!-- Grid pattern -->
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#333333" stroke-width="1"/>
    </pattern>
  </defs>
  
  <!-- Apply grid pattern -->
  <rect width="800" height="600" fill="url(#grid)"/>
</svg>`
  },
   {
    name:"Dot Grid",
    svg:`<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="600" fill="none"/>
  <defs>
    <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse">
      <circle cx="15" cy="15" r="1.5" fill="#444444"/>
    </pattern>
  </defs>
  <rect width="800" height="600" fill="url(#dots)"/>
</svg>`
  },{
    name:"isometric grid",
    svg:`<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="600" fill="none"/>
  <defs>
    <pattern id="isometric" width="60" height="34.64" patternUnits="userSpaceOnUse">
      <path d="M 0 17.32 L 30 0 L 60 17.32 M 30 0 L 30 34.64" fill="none" stroke="#2a2a3e" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="800" height="600" fill="url(#isometric)"/>
</svg>`
  }
]

