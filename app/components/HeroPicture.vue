<script setup lang="ts">
const { heroPhoto } = useAppConfig()
// Window bays on the two wings: x positions
const bays = [226, 286, 346, 594, 654, 714]
</script>
<template>
  <img v-if="heroPhoto" class="pic" :src="heroPhoto" alt="">
  <svg v-else class="pic" viewBox="0 0 940 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5f9fb5" /><stop offset="1" stop-color="#e6eee6" /></linearGradient>
      <linearGradient id="brick" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#c9764a" /><stop offset="1" stop-color="#a95735" /></linearGradient>
      <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5d6b70" /><stop offset="1" stop-color="#3d4a50" /></linearGradient>
    </defs>
    <path fill="url(#sky)" d="M0 0h940v640H0z" />
    <path fill="#8db3bd" d="M0 330 90 250 170 296 300 176 392 262 470 214 590 300 700 190 800 268 940 160V640H0z" />
    <path fill="#fff" d="M300 176 250 222 276 218 296 240 318 214 344 218zM700 190 660 228 690 222 706 244 726 218 746 226zM940 160 872 214 902 210 920 232 940 214zM90 250 62 275 88 270 104 284 116 264z" />
    <path fill="#4f8290" d="M0 400C140 340 250 372 420 364s330-50 520-14v290H0z" />
    <!-- wings -->
    <path fill="url(#roof)" d="M186 330 226 262H714L754 330z" />
    <path fill="url(#brick)" d="M196 328H744V560H196z" />
    <path fill="#8d4529" d="M560 328h184v232H640z" opacity=".35" />
    <path fill="#eadfc6" d="M188 322H752v12H188zM196 436H744v8H196z" />
    <path fill="#b9ab90" d="M190 520H750v46H190z" /><path stroke="#9b8d73" stroke-width="2" d="M190 543H750M250 520v23M330 520v23M610 520v23M690 520v23M290 543v23M650 543v23" />
    <g v-for="x in bays" :key="x">
      <path :d="`M${x - 17} 424v-52a17 17 0 0 1 34 0v52z`" fill="#f3ead4" /><path :d="`M${x - 12} 420v-46a12 12 0 0 1 24 0v46z`" fill="#26434d" /><path :d="`M${x - 12} 396h24M${x} 362v58`" stroke="#f3ead4" stroke-width="2" />
      <path :d="`M${x - 17} 458h34v50h-34z`" fill="#f3ead4" /><path :d="`M${x - 12} 462h24v42h-24z`" fill="#26434d" /><path :d="`M${x - 12} 483h24M${x} 462v42`" stroke="#f3ead4" stroke-width="2" />
    </g>
    <!-- central bay and clock tower -->
    <path fill="#c06b41" d="M402 288H538V560H402z" /><path fill="#8d4529" d="M500 288h38v272h-38z" opacity=".4" />
    <path fill="url(#roof)" d="M388 292 470 220 552 292z" /><path fill="#eadfc6" d="M388 288H552v10H388z" />
    <path fill="#c97a50" d="M430 120H510V262H430z" /><path fill="#8d4529" d="M486 120h24v142h-24z" opacity=".4" />
    <path fill="#eadfc6" d="M422 114H518v10H422zM424 196H516v8H424z" />
    <path fill="url(#roof)" d="M424 114 462 20h16L516 114z" /><path fill="#2f3b40" d="M478 20 516 114H488L472 20z" opacity=".6" /><path stroke="#2f3b40" stroke-width="4" d="M470 22V0" />
    <circle cx="470" cy="160" r="26" fill="#eadfc6" /><circle cx="470" cy="160" r="21" fill="#fffdf6" /><path d="M470 160V146M470 160l11 6" stroke="#1d2b30" stroke-width="3" stroke-linecap="round" /><path d="M470 141v4M470 175v4M451 160h4M485 160h4" stroke="#1d2b30" stroke-width="2" />
    <path d="M446 250v-26a9 9 0 0 1 18 0v26zM476 250v-26a9 9 0 0 1 18 0v26z" fill="#26434d" />
    <path d="M420 424v-50a50 50 0 0 1 100 0v50z" fill="#f3ead4" /><path d="M428 420v-46a42 42 0 0 1 84 0v46z" fill="#26434d" /><path d="M456 334v86M484 334v86M428 386h84" stroke="#f3ead4" stroke-width="3" />
    <path d="M426 562v-70a44 40 0 0 1 88 0v70z" fill="#b9ab90" /><path d="M442 562v-64a28 28 0 0 1 56 0v64z" fill="#5a2b1c" /><path d="M470 472v90" stroke="#b9ab90" stroke-width="2" /><circle cx="463" cy="526" r="2.5" fill="#eadfc6" /><circle cx="477" cy="526" r="2.5" fill="#eadfc6" />
    <!-- lawn, steps, path -->
    <path fill="#4d7a4a" d="M0 556c200-14 700-14 940 0v84H0z" /><path fill="#3a6340" d="M0 592c240-20 320 10 470 6s300-20 470-4v46H0z" />
    <path fill="#e3dac6" d="M424 560H516l74 80H350z" /><path fill="#c4b99f" d="M418 556H522v8H418zM410 564H530v8H410z" />
    <!-- trees -->
    <path fill="#4b3526" d="M104 470h14v110h-14zM838 462h16v118h-16z" />
    <path fill="#2f5f47" d="M110 240c52 10 66 54 52 84 40 22 36 92-8 104-16 40-74 42-92 8C18 432 4 372 40 338c-16-50 24-98 70-98z" /><path fill="#4b8260" d="M110 240c-46 0-86 48-70 98-22 20-26 50-16 72 30-4 42-30 36-58 34-10 60-60 50-112z" />
    <path fill="#2f5f47" d="M846 216c58 6 84 62 66 102 44 26 36 98-10 110-20 44-90 46-110 4-50-4-66-70-28-104-18-56 30-114 82-112z" /><path fill="#4b8260" d="M846 216c-52-2-100 56-82 112-24 22-28 52-16 76 34-4 48-34 42-64 38-14 66-66 56-124z" />
  </svg>
</template>
