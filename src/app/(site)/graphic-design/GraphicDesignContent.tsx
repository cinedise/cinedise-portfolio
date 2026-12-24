'use client';

import NextCategoryNav from '@/components/NextCategoryNav';
import { CDN_BASE } from '@/config/content';

export default function GraphicDesignContent() {
  return (
    <>
      {/* Page Header */}
      <div
        id="page-header"
        className="ph-full ph-cap-xxlg ph-center ph-image-cropped ph-image-cover-2 ph-content-parallax"
      >
        <div className="page-header-inner tt-wrap">
          <div className="ph-image">
            <div className="ph-image-inner">
              <img
                src={`${CDN_BASE}/category-thumbnails/category-8.jpg`}
                alt="Graphic design by Cinedise Studio"
              />
            </div>
          </div>

          <div className="ph-caption">
            <h1 className="ph-caption-title ph-appear">Graphic Design</h1>
            <div className="ph-caption-title-ghost ph-appear">Graphic</div>
            <div className="ph-caption-subtitle ph-appear">Selected Works</div>
          </div>
        </div>

        <a href="#work" className="scroll-down-circle" data-offset="30">
          <div className="sdc-inner ph-appear">
            <div className="sdc-icon">
              <i className="fas fa-chevron-down"></i>
            </div>
            <svg viewBox="0 0 500 500">
              <defs>
                <path
                  d="M50,250c0-110.5,89.5-200,200-200s200,89.5,200,200s-89.5,200-200,200S50,360.5,50,250"
                  id="textcircle"
                ></path>
              </defs>
              <text dy="30">
                <textPath xlinkHref="#textcircle">Scroll down - Scroll down -</textPath>
              </text>
            </svg>
          </div>
        </a>
      </div>

      {/* Page Content */}
      <div id="work">
        <div className="tt-section padding-top-xlg-150">
          <div className="tt-section-inner">
            <div id="portfolio-grid" className="pgi-cap-inside pgi-cap-hover">
              <div className="tt-grid ttgr-layout-1-2 ttgr-gap-4">
                <div className="tt-grid-items-wrap isotope-items-wrap">
                  {/* Item 1: BPF */}
                  <div className="tt-grid-item isotope-item creative">
                    <div className="ttgr-item-inner">
                      <div className="portfolio-grid-item">
                        <a
                          href={`${CDN_BASE}/graphic/bpf.png`}
                          target="_blank"
                          className="pgi-image-wrap"
                          data-cursor="View<br>Project"
                        >
                          <div className="pgi-image-holder cover-opacity-2">
                            <div className="pgi-image-inner anim-zoomin">
                              <figure className="pgi-image ttgr-height">
                                <img
                                  src={`${CDN_BASE}/graphic/bpf.png`}
                                  alt="BPF logo in pink pixel lettering on black"
                                />
                              </figure>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Item 2: Broken Brand */}
                  <div className="tt-grid-item isotope-item creative">
                    <div className="ttgr-item-inner">
                      <div className="portfolio-grid-item">
                        <a
                          href={`${CDN_BASE}/graphic/broken-brand.png`}
                          target="_blank"
                          className="pgi-image-wrap"
                          data-cursor="View<br>Project"
                        >
                          <div className="pgi-image-holder cover-opacity-2">
                            <div className="pgi-image-inner anim-zoomin">
                              <figure className="pgi-image ttgr-height">
                                <img
                                  src={`${CDN_BASE}/graphic/broken-brand.png`}
                                  alt="Broken Brand abstract artwork of swirling blue liquid"
                                />
                              </figure>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Item 3: Caminus */}
                  <div className="tt-grid-item isotope-item people">
                    <div className="ttgr-item-inner">
                      <div className="portfolio-grid-item">
                        <a
                          href={`${CDN_BASE}/graphic/caminus.png`}
                          target="_blank"
                          className="pgi-image-wrap"
                          data-cursor="View<br>Project"
                        >
                          <div className="pgi-image-holder cover-opacity-2">
                            <div className="pgi-image-inner anim-zoomin">
                              <figure className="pgi-image ttgr-height">
                                <img
                                  src={`${CDN_BASE}/graphic/caminus.png`}
                                  alt="Aminova Caminus photography exhibition poster with a white sci-fi interface layout"
                                />
                              </figure>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Item 4: Cinedise Live 2 */}
                  <div className="tt-grid-item isotope-item creative">
                    <div className="ttgr-item-inner">
                      <div className="portfolio-grid-item">
                        <a
                          href={`${CDN_BASE}/graphic/cinedise-live-2.png`}
                          target="_blank"
                          className="pgi-image-wrap"
                          data-cursor="View<br>Project"
                        >
                          <div className="pgi-image-holder cover-opacity-2">
                            <div className="pgi-image-inner anim-zoomin">
                              <figure className="pgi-image ttgr-height">
                                <img
                                  src={`${CDN_BASE}/graphic/cinedise-live-2.png`}
                                  alt="Cinedise launch poster, a black and white collage reading Hello there, we are live"
                                />
                              </figure>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Item 5: Cinedise Live */}
                  <div className="tt-grid-item isotope-item people">
                    <div className="ttgr-item-inner">
                      <div className="portfolio-grid-item">
                        <a
                          href={`${CDN_BASE}/graphic/cinedise-live.png`}
                          target="_blank"
                          className="pgi-image-wrap"
                          data-cursor="View<br>Project"
                        >
                          <div className="pgi-image-holder cover-opacity-2">
                            <div className="pgi-image-inner anim-zoomin">
                              <figure className="pgi-image ttgr-height">
                                <img
                                  src={`${CDN_BASE}/graphic/cinedise-live.png`}
                                  alt="Cinedise we are live launch post with a glowing orange sunrise"
                                />
                              </figure>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Item 6: Infatuated */}
                  <div className="tt-grid-item isotope-item creative">
                    <div className="ttgr-item-inner">
                      <div className="portfolio-grid-item">
                        <a
                          href={`${CDN_BASE}/graphic/infatuated.png`}
                          target="_blank"
                          className="pgi-image-wrap"
                          data-cursor="View<br>Project"
                        >
                          <div className="pgi-image-holder cover-opacity-2">
                            <div className="pgi-image-inner anim-zoomin">
                              <figure className="pgi-image ttgr-height">
                                <img
                                  src={`${CDN_BASE}/graphic/infatuated.png`}
                                  alt="Infatuated, an anime-style illustration of a couple embracing on a pink background"
                                />
                              </figure>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Item 7: Interlude */}
                  <div className="tt-grid-item isotope-item people">
                    <div className="ttgr-item-inner">
                      <div className="portfolio-grid-item">
                        <a
                          href={`${CDN_BASE}/graphic/interlude.jpg`}
                          target="_blank"
                          className="pgi-image-wrap"
                          data-cursor="View<br>Project"
                        >
                          <div className="pgi-image-holder cover-opacity-2">
                            <div className="pgi-image-inner anim-zoomin">
                              <figure className="pgi-image ttgr-height">
                                <img
                                  src={`${CDN_BASE}/graphic/interlude.jpg`}
                                  alt="Interlude, magenta planets and light beams in a purple space scene"
                                />
                              </figure>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Item 8: Paper Cuts */}
                  <div className="tt-grid-item isotope-item creative">
                    <div className="ttgr-item-inner">
                      <div className="portfolio-grid-item">
                        <a
                          href={`${CDN_BASE}/graphic/paper-cuts.png`}
                          target="_blank"
                          className="pgi-image-wrap"
                          data-cursor="View<br>Project"
                        >
                          <div className="pgi-image-holder cover-opacity-2">
                            <div className="pgi-image-inner anim-zoomin">
                              <figure className="pgi-image ttgr-height">
                                <img
                                  src={`${CDN_BASE}/graphic/paper-cuts.png`}
                                  alt="Paper Cuts, a red, black and white paper collage of a falling figure"
                                />
                              </figure>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Item 9: Saras Mercer */}
                  <div className="tt-grid-item isotope-item people">
                    <div className="ttgr-item-inner">
                      <div className="portfolio-grid-item">
                        <a
                          href={`${CDN_BASE}/graphic/saras-mercer.jpg`}
                          target="_blank"
                          className="pgi-image-wrap"
                          data-cursor="View<br>Project"
                        >
                          <div className="pgi-image-holder cover-opacity-2">
                            <div className="pgi-image-inner anim-zoomin">
                              <figure className="pgi-image ttgr-height">
                                <img
                                  src={`${CDN_BASE}/graphic/saras-mercer.jpg`}
                                  alt="Mercer x Saras poster of two men posing against black and gold paint splatter"
                                />
                              </figure>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Item 10: Send Noods */}
                  <div className="tt-grid-item isotope-item creative">
                    <div className="ttgr-item-inner">
                      <div className="portfolio-grid-item">
                        <a
                          href={`${CDN_BASE}/graphic/send-noods.png`}
                          target="_blank"
                          className="pgi-image-wrap"
                          data-cursor="View<br>Project"
                        >
                          <div className="pgi-image-holder cover-opacity-2">
                            <div className="pgi-image-inner anim-zoomin">
                              <figure className="pgi-image ttgr-height">
                                <img
                                  src={`${CDN_BASE}/graphic/send-noods.png`}
                                  alt="Send Noods logo, a ramen bowl with noodles and chopsticks"
                                />
                              </figure>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Item 11: Synx */}
                  <div className="tt-grid-item isotope-item people">
                    <div className="ttgr-item-inner">
                      <div className="portfolio-grid-item">
                        <a
                          href={`${CDN_BASE}/graphic/synx.png`}
                          target="_blank"
                          className="pgi-image-wrap"
                          data-cursor="View<br>Project"
                        >
                          <div className="pgi-image-holder cover-opacity-2">
                            <div className="pgi-image-inner anim-zoomin">
                              <figure className="pgi-image ttgr-height">
                                <img
                                  src={`${CDN_BASE}/graphic/synx.png`}
                                  alt="Synx logo in glitchy blue and red lettering on black"
                                />
                              </figure>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Item 12: Unequals Red */}
                  <div className="tt-grid-item isotope-item creative">
                    <div className="ttgr-item-inner">
                      <div className="portfolio-grid-item">
                        <a
                          href={`${CDN_BASE}/graphic/unequals-red.png`}
                          target="_blank"
                          className="pgi-image-wrap"
                          data-cursor="View<br>Project"
                        >
                          <div className="pgi-image-holder cover-opacity-2">
                            <div className="pgi-image-inner anim-zoomin">
                              <figure className="pgi-image ttgr-height">
                                <img
                                  src={`${CDN_BASE}/graphic/unequals-red.png`}
                                  alt="The Unequals short film poster in red, premiering 10 December at Amity University Mumbai"
                                />
                              </figure>
                            </div>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <NextCategoryNav
          href="https://brkn.me/web"
          categoryName="UI/UX"
          thumbnailUrl={`${CDN_BASE}/category-thumbnails/category-9.jpg`}
        />
      </div>
    </>
  );
}
