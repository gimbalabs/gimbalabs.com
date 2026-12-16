import Head from "next/head";
import Link from "next/link";
import { useRef } from "react";
import { enoughCss } from "~/components/sustainability-hackathon/enoughCss";
import { useEnoughInteractions } from "~/components/sustainability-hackathon/useEnoughInteractions";

// Layout, copy, SVGs, and tokens come from the approved registration reference.
export default function SustainabilityHackathonInterest() {
  const rootRef = useRef<HTMLDivElement>(null);
  useEnoughInteractions(rootRef);

  return (
    <>
      <Head>
        <title>Sustainability Hackathon · Registrations open · Gimbalabs</title>
        <meta
          name="description"
          content="Register for the Gimbalabs Sustainability Hackathon, a six-month cohort for activities that need financial support to keep going."
        />
        <link
          rel="canonical"
          href="https://www.gimbalabs.com/sustainability-hackathon-interest"
        />
        <meta
          property="og:title"
          content="Sustainability Hackathon · Registrations open"
        />
        <meta
          property="og:description"
          content="Understand your costs. Find what can sustain them. A six-month cohort by Gimbalabs."
        />
        <meta
          property="og:url"
          content="https://www.gimbalabs.com/sustainability-hackathon-interest"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="enough-interest" ref={rootRef}>
        <canvas className="board-marks" aria-hidden="true"></canvas>
        <svg
          className="pictograms"
          width="0"
          height="0"
          aria-hidden="true"
          focusable="false"
        >
          <symbol id="p-chat" viewBox="0 0 48 48">
            <polygon points="6,8 42,8 42,30 24,30 14,40 14,30 6,30" />
          </symbol>
          <symbol id="p-person" viewBox="0 0 48 48">
            <polygon points="20,8 28,8 32,12 32,18 28,22 20,22 16,18 16,12" />
            <polyline points="8,42 8,36 14,30 34,30 40,36 40,42" />
          </symbol>
          <symbol id="p-month" viewBox="0 0 48 48">
            <polygon points="6,10 42,10 42,42 6,42" />
            <polyline points="6,20 42,20" />
            <polyline points="14,4 14,14" />
            <polyline points="34,4 34,14" />
          </symbol>
        </svg>
        <main className="sheet">
          <header className="masthead">
            <p className="brand">
              <svg
                className="brand-logo"
                width="160"
                height="48"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="128 90 825 256"
                role="img"
                aria-label="Gimbalabs"
              >
                <path
                  fill="currentColor"
                  fillRule="evenodd"
                  d="M248,91 249,91 249,93 248,93 248,96 247,96 247,98 246,98 245,104 244,104 244,106 243,106 242,112 241,112 241,114 240,114 240,118 241,118 241,120 242,120 244,126 246,127 246,129 247,129 247,131 248,131 250,137 252,138 252,140 253,140 253,142 254,142 254,144 255,144 255,146 256,146 258,152 260,153 260,155 261,155 261,157 262,157 264,163 266,164 266,166 267,166 267,168 268,168 268,170 269,170 269,172 270,172 270,174 268,175 268,177 267,177 267,178 265,179 265,181 261,184 261,186 258,188 258,190 255,192 255,194 254,194 253,196 252,196 252,195 253,195 253,192 254,192 254,190 255,190 255,188 256,188 256,185 257,185 257,183 258,183 258,180 259,180 259,178 260,178 261,171 260,171 259,168 257,167 256,163 254,162 253,158 252,158 251,155 249,154 248,150 247,150 246,147 244,146 243,142 241,141 240,137 238,136 237,132 235,131 235,129 233,128 233,126 232,126 231,123 172,123 172,125 171,125 169,131 167,132 167,134 166,134 166,136 165,136 163,142 161,143 161,145 160,145 160,147 159,147 159,149 158,149 156,155 154,156 154,158 153,158 153,160 152,160 152,162 151,162 151,164 150,164 148,170 146,171 146,173 147,173 148,177 150,178 151,182 153,183 154,187 155,187 156,190 158,191 159,195 160,195 161,198 163,199 163,201 164,201 164,203 166,204 167,208 169,209 170,213 171,213 172,216 174,217 174,219 234,219 235,216 236,216 236,215 242,210 242,208 243,208 243,207 249,202 248,207 247,207 247,210 246,210 246,213 245,213 245,216 244,216 244,219 243,219 243,222 242,222 242,225 243,225 243,227 244,227 244,229 245,229 247,235 249,236 249,238 250,238 250,240 251,240 251,242 252,242 254,248 256,249 256,251 257,251 257,253 258,253 258,255 259,255 261,261 263,262 263,264 264,264 264,266 265,266 267,272 269,273 269,275 270,275 270,277 271,277 271,279 272,279 274,285 273,285 272,289 270,290 270,292 268,293 267,297 265,298 264,302 262,303 261,307 260,307 259,310 257,311 256,315 255,315 254,318 252,319 251,323 249,324 248,328 246,329 245,333 243,334 243,336 241,337 241,339 240,339 240,341 238,342 237,345 202,345 202,344 200,344 200,345 190,345 190,344 188,344 188,345 187,345 187,344 166,344 166,342 165,342 165,340 164,340 164,338 163,338 163,336 162,336 162,333 161,333 161,331 160,331 160,329 159,329 159,327 158,327 158,324 157,324 157,322 156,322 156,320 155,320 155,318 154,318 154,316 153,316 153,314 152,314 152,311 151,311 151,309 150,309 150,307 149,307 149,305 148,305 148,302 149,302 149,304 152,306 152,308 154,309 154,311 156,312 156,314 159,316 159,318 162,320 162,322 164,323 164,325 167,327 167,329 169,330 169,332 170,332 172,335 189,335 189,334 191,334 191,335 201,335 201,334 203,334 203,335 204,335 204,334 230,334 230,333 232,332 232,330 233,330 233,328 234,328 236,322 238,321 238,319 239,319 239,317 240,317 242,311 244,310 244,308 245,308 245,306 246,306 246,304 247,304 247,302 248,302 250,296 252,295 252,293 253,293 255,287 257,286 257,283 256,283 256,281 254,280 254,278 253,278 253,276 251,275 251,273 249,272 249,270 248,270 248,268 246,267 246,265 244,264 244,262 243,262 243,260 241,259 240,255 239,255 238,252 236,251 236,249 235,249 235,247 233,246 232,242 231,242 230,239 227,238 227,237 226,237 226,238 166,238 166,237 164,238 163,235 162,235 162,233 161,233 161,231 160,231 160,229 158,228 158,225 156,224 156,222 155,222 155,220 154,220 152,214 150,213 150,211 149,211 149,209 148,209 146,203 144,202 144,200 143,200 143,198 142,198 140,192 138,191 138,189 137,189 137,187 136,187 136,185 135,185 135,183 134,183 132,177 130,176 129,171 131,170 132,166 133,166 134,163 136,162 137,158 138,158 139,155 141,154 141,152 142,152 142,150 144,149 145,145 147,144 148,140 149,140 150,137 152,136 153,132 155,131 155,129 157,128 158,124 160,123 161,119 163,118 163,116 165,115 165,113 166,113 167,111 225,111 225,112 226,112 226,111 229,111 229,112 230,112 230,111 232,111 232,110 234,109 234,107 239,103 239,101 244,97 244,95 245,95Z M584,110 589,111 589,150 590,150 593,146 595,146 595,145 597,145 597,144 599,144 599,143 602,143 602,142 617,142 617,143 620,143 620,144 626,146 627,148 629,148 629,149 632,151 632,153 635,155 635,157 636,157 636,159 637,159 637,161 638,161 638,164 639,164 639,171 640,171 640,178 639,178 639,184 638,184 638,187 637,187 635,193 633,194 633,196 632,196 628,201 626,201 626,202 624,202 624,203 622,203 622,204 620,204 620,205 617,205 617,206 602,206 602,205 596,204 595,202 593,202 592,200 590,200 589,197 588,197 588,205 576,205 576,204 575,204 575,202 576,202 576,201 575,201 575,111 584,111Z M726,110 728,110 728,111 736,111 736,110 739,111 739,205 726,205Z M830,110 832,110 832,111 840,111 840,110 843,110 843,150 844,150 847,146 849,146 849,145 851,145 851,144 853,144 853,143 856,143 856,142 870,142 870,143 874,143 874,144 880,146 881,148 883,148 883,149 886,151 886,153 889,155 889,157 890,157 890,159 891,159 891,161 892,161 892,164 893,164 893,170 894,170 893,184 892,184 892,187 891,187 889,193 887,194 887,196 886,196 883,200 881,200 879,203 874,204 874,205 871,205 871,206 856,206 856,205 853,205 853,204 848,203 848,202 847,202 846,200 844,200 843,197 842,197 842,205 830,205 830,204 829,204 829,112 830,112Z M432,111 439,112 439,113 442,115 442,117 443,117 443,124 441,125 441,127 439,127 439,128 437,128 437,129 431,129 431,128 429,128 429,127 425,124 425,117 426,117 426,115 427,115 429,112 432,112Z M364,142 379,142 379,143 383,143 383,144 387,145 388,147 390,147 393,151 394,151 394,150 393,150 393,148 394,148 393,143 406,143 406,204 405,204 405,209 404,209 404,212 403,212 401,218 400,218 395,224 393,224 393,225 391,225 391,226 389,226 389,227 386,227 386,228 382,228 382,229 368,229 368,228 360,227 360,226 355,225 354,223 350,222 347,218 345,218 346,215 350,212 350,210 351,210 352,208 354,208 356,211 358,211 359,213 361,213 361,214 363,214 363,215 366,215 366,216 372,216 372,217 377,217 377,216 382,216 382,215 386,214 386,213 390,210 390,208 391,208 391,206 392,206 392,198 393,198 392,196 391,196 388,200 386,200 386,201 384,201 384,202 381,202 381,203 375,203 375,204 368,204 368,203 363,203 363,202 360,202 360,201 354,199 354,198 353,198 353,197 347,192 347,190 346,190 345,187 344,187 344,184 343,184 343,181 342,181 342,165 343,165 343,161 344,161 346,155 348,154 348,152 349,152 352,148 354,148 355,146 357,146 357,145 359,145 359,144 361,144 361,143 364,143Z M485,142 499,142 499,143 502,143 502,144 506,145 511,151 512,151 516,146 518,146 519,144 522,144 522,143 525,143 525,142 539,142 539,143 542,143 542,144 544,144 545,146 547,146 547,147 550,149 550,151 552,152 553,157 554,157 554,162 555,162 555,205 541,205 541,163 540,163 540,160 539,160 535,155 532,155 532,154 525,154 525,155 522,155 522,156 519,157 518,160 516,161 516,164 515,164 515,205 502,205 502,165 501,165 501,162 500,162 499,158 498,158 497,156 493,155 493,154 485,154 485,155 482,155 482,156 477,160 477,162 476,162 476,201 475,201 475,205 462,205 462,143 475,143 474,147 476,148 478,145 480,145 480,144 482,144 482,143 485,143Z M673,142 688,142 688,143 692,143 692,144 696,145 697,147 699,147 699,148 701,149 701,151 703,152 703,154 704,154 704,156 705,156 705,160 706,160 706,205 694,205 694,199 693,199 693,200 690,201 689,203 687,203 687,204 685,204 685,205 682,205 682,206 667,206 667,205 661,204 661,203 660,203 659,201 657,201 657,199 654,197 654,194 653,194 653,183 654,183 655,179 656,179 660,174 662,174 662,173 664,173 664,172 668,172 668,171 693,171 693,163 692,163 692,160 691,160 691,158 690,158 689,156 687,156 687,155 685,155 685,154 675,154 675,155 672,155 672,156 670,156 669,158 667,158 663,163 662,163 662,162 661,162 661,161 655,156 655,154 656,154 656,153 657,153 662,147 664,147 664,146 667,145 667,144 673,143Z M777,142 792,142 792,143 795,143 795,144 801,146 801,147 806,151 806,153 807,153 807,155 808,155 808,158 809,158 809,162 810,162 810,205 797,205 797,199 796,199 793,203 788,204 788,205 785,205 785,206 770,206 770,205 765,204 764,202 762,202 762,201 759,199 759,197 758,197 758,195 757,195 757,192 756,192 756,185 757,185 757,182 758,182 759,178 760,178 762,175 764,175 764,174 766,174 766,173 768,173 768,172 771,172 771,171 796,171 796,161 795,161 795,159 794,159 791,155 788,155 788,154 778,154 778,155 773,156 773,157 772,157 767,163 766,163 766,162 765,162 765,161 759,156 760,152 761,152 764,148 766,148 767,146 769,146 769,145 771,145 771,144 773,144 773,143 777,143Z M923,142 937,142 937,143 940,143 940,144 945,145 947,148 949,148 949,149 951,150 950,154 949,154 945,159 943,159 942,157 940,157 940,156 938,156 938,155 936,155 936,154 932,154 932,153 931,153 931,154 929,154 929,153 928,153 928,154 924,154 924,155 922,156 922,158 921,158 922,162 923,162 925,165 928,165 928,166 930,166 930,167 932,167 932,168 935,168 935,169 937,169 937,170 939,170 939,171 945,173 945,174 950,178 950,180 951,180 951,182 952,182 952,193 951,193 949,199 948,199 946,202 944,202 944,203 942,203 942,204 940,204 940,205 937,205 937,206 921,206 921,205 918,205 918,204 912,202 911,200 909,200 909,199 904,195 904,194 909,190 909,188 910,188 911,186 913,186 917,191 919,191 919,192 921,192 921,193 923,193 923,194 926,194 926,195 932,195 932,194 935,194 935,193 937,193 938,190 939,190 939,186 938,186 937,183 935,183 935,182 933,182 933,181 931,181 931,180 928,180 928,179 926,179 926,178 924,178 924,177 921,177 921,176 917,175 917,174 914,173 914,172 910,169 910,167 909,167 909,164 908,164 908,155 909,155 910,150 911,150 914,146 916,146 917,144 920,144 920,143 923,143Z M427,143 441,143 441,205 427,205Z M370,154 364,156 364,157 361,158 360,161 358,162 358,164 357,164 357,166 356,166 356,173 355,173 355,174 356,174 356,179 357,179 358,184 359,184 363,189 365,189 365,190 367,190 367,191 370,191 370,192 379,192 379,191 382,191 382,190 384,190 385,188 387,188 387,187 389,186 389,184 391,183 391,180 392,180 392,174 393,174 392,165 391,165 390,161 389,161 386,157 384,157 384,156 382,156 382,155 380,155 380,154Z M604,154 603,154 603,155 600,155 600,156 598,156 598,157 596,157 596,158 592,161 592,163 591,163 591,165 590,165 590,168 589,168 589,180 590,180 590,183 591,183 592,187 593,187 596,191 598,191 598,192 600,192 600,193 603,193 603,194 612,194 612,193 617,192 617,191 623,186 623,184 624,184 624,182 625,182 625,178 626,178 626,170 625,170 625,166 624,166 623,162 622,162 617,156 614,156 614,155 612,155 612,154Z M858,154 857,154 857,155 854,155 854,156 852,156 852,157 850,157 850,158 846,161 846,163 845,163 845,165 844,165 844,168 843,168 843,180 844,180 844,183 845,183 846,187 847,187 851,192 854,192 854,193 856,193 856,194 866,194 866,193 871,192 871,191 877,186 877,184 878,184 878,182 879,182 879,178 880,178 880,170 879,170 879,166 878,166 877,162 876,162 871,156 868,156 868,155 865,155 865,154Z M676,180 675,180 675,181 671,181 671,182 669,182 669,183 667,184 667,186 666,186 666,190 667,190 667,192 668,192 670,195 673,195 673,196 681,196 681,195 686,194 686,193 691,189 692,184 693,184 693,181 690,181 690,180 689,180 689,181 680,181 680,180 677,181 677,180Z M780,180 779,180 779,181 774,181 773,183 771,183 771,185 770,185 770,191 771,191 771,193 773,193 774,195 777,195 777,196 784,196 784,195 787,195 787,194 791,193 791,192 794,190 794,188 795,188 795,186 796,186 796,180 795,180 795,181 784,181 784,180 781,181 781,180Z"
                />
              </svg>
            </p>
            <a className="jump" href="#interest">
              <span className="text-backing">
                Register <span aria-hidden="true">↓</span>
              </span>
            </a>
          </header>

          <div className="spread">
            <section className="intro" aria-labelledby="title">
              <h1 id="title">
                <span className="text-backing">
                  Sustainability
                  <br />
                  Hackathon
                </span>
              </h1>
              <p className="lead">
                <span className="text-backing">
                  Understand your costs.
                  <br />
                  Find what can sustain them.
                </span>
              </p>
              <p className="intro-copy">
                <span className="text-backing">
                  A six-month cohort to test ways your activity can develop
                  repeatable income or financial support. Pursue your own
                  measurable financial goal and learn alongside others.
                </span>
              </p>
              <p className="eligibility">
                <strong className="label-text">
                  <span className="text-backing">Who can join</span>
                </strong>{" "}
                <span className="text-backing">
                  Bring an existing product, service, business, or activity that
                  needs financial backing to continue. Join solo or with a team.
                  Up to <span className="number">30</span> active teams.
                </span>
              </p>
            </section>

            <section
              className="paper cut interest"
              id="interest"
              aria-labelledby="interest-title"
            >
              <span className="registration-shine">Registrations open</span>
              <h2 id="interest-title">Ready to join?</h2>
              <p>
                Visit the Sustainability Hackathon page to explore the programme
                and register solo or with your team.
              </p>
              <Link className="primary cut" href="/sustainabilityhackathon">
                Explore &amp; register <span aria-hidden="true">→</span>
              </Link>
            </section>

            <section
              className="sustainability"
              aria-labelledby="sustainability-title"
            >
              <div className="goal-intro">
                <h2 id="sustainability-title">
                  <span className="text-backing">
                    Minimum viable
                    <br />
                    sustainability
                  </span>
                </h2>
                <p className="goal-definition">
                  <span className="text-backing">
                    Set your own measurable financial goal, based on what your
                    activity needs to keep running.
                  </span>
                </p>
              </div>
              <div className="goal-visual">
                <figure>
                  <div
                    className="threshold-drawing"
                    role="img"
                    aria-label="The goal: repeatable income or support reaches the level needed to cover your costs and income needs."
                  >
                    <p className="label-text threshold-label">
                      <span className="text-backing">
                        Your costs +<br />
                        income needs
                      </span>
                    </p>
                    <div className="threshold-rule" aria-hidden="true"></div>
                    <div className="paper cut support-column">
                      <p>
                        <span className="text-backing">
                          Repeatable
                          <br />
                          income or
                          <br />
                          support
                        </span>
                      </p>
                    </div>
                  </div>
                  <figcaption>
                    <span className="label-text text-backing">The goal</span>
                    <span className="text-backing">
                      Enough to keep running.
                    </span>
                  </figcaption>
                </figure>
                <section className="reward" aria-labelledby="reward-title">
                  <h3 id="reward-title">
                    <span className="text-backing">
                      Sustain it. Earn a reward.
                    </span>
                  </h3>
                  <p>
                    <span className="text-backing">
                      Meet your agreed financial sustainability target for two
                      consecutive months to receive{" "}
                      <span className="number">2,000 ADA</span>, after
                      verification and while reward funds last.
                    </span>
                  </p>
                </section>
              </div>
            </section>

            <section className="cohort" aria-labelledby="cohort-title">
              <div className="cohort-heading">
                <h2 id="cohort-title">
                  <span className="text-backing">How the cohort works</span>
                </h2>
                <p>
                  <span className="text-backing">
                    Test ideas with customers or supporters. Bring what you
                    learn back to the cohort.
                  </span>
                </p>
              </div>
              <dl className="rhythm">
                <div>
                  <dt>
                    <svg className="pict" aria-hidden="true" focusable="false">
                      <use className="pict-edge" href="#p-chat" />
                      <use href="#p-chat" />
                    </svg>
                    <span>
                      <span className="text-backing">Share knowledge</span>
                    </span>
                  </dt>
                  <dd>
                    <span className="text-backing">
                      Exchange what you learn about customers, pricing, income,
                      and financial support.
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>
                    <svg className="pict" aria-hidden="true" focusable="false">
                      <use className="pict-edge" href="#p-person" />
                      <use href="#p-person" />
                    </svg>
                    <span>
                      <span className="text-backing">Check in weekly</span>
                    </span>
                  </dt>
                  <dd>
                    <span className="text-backing">
                      Share progress with peers, discuss obstacles, and commit
                      to your next experiment.
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>
                    <svg className="pict" aria-hidden="true" focusable="false">
                      <use className="pict-edge" href="#p-month" />
                      <use href="#p-month" />
                    </svg>
                    <span>
                      <span className="text-backing">Post monthly</span>
                    </span>
                  </dt>
                  <dd>
                    <span className="text-backing">
                      Write a short blog post on what you tried, what you
                      learned, and what comes next.
                    </span>
                  </dd>
                </div>
              </dl>
            </section>
          </div>

          <footer className="footer">
            <p>
              <span className="text-backing">
                Sustainability Hackathon · An initiative by Gimbalabs
              </span>
            </p>
            <Link href="/">
              <span className="text-backing">
                Back to Gimbalabs <span aria-hidden="true">↗</span>
              </span>
            </Link>
          </footer>
        </main>
      </div>
      <style jsx>{`
        .registration-shine {
          display: inline-block;
          margin-bottom: 16px;
          border-radius: 999px;
          padding: 6px 12px;
          background-color: var(--color-amber-300, #ffd230);
          color: #030b2e;
          font: bold 12px/1.25 sans-serif;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        @media (prefers-reduced-motion: no-preference) {
          .registration-shine {
            background-image: linear-gradient(
              110deg,
              transparent 40%,
              rgb(255 255 255 / 75%) 50%,
              transparent 60%
            );
            background-size: 220% 100%;
            animation: registration-shine 4s ease-in-out infinite;
          }

          @keyframes registration-shine {
            from {
              background-position: 100% 0;
            }
            30%,
            to {
              background-position: 0 0;
            }
          }
        }
      `}</style>
      <style jsx global>
        {enoughCss}
      </style>
    </>
  );
}
