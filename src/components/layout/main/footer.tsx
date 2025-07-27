import React from 'react';
import Link from 'next/link';
import Image from 'next/image';


const Footer = () => {
  return (
    <footer className="section  section-footer" data-theme-section="dark" data-bg-section="dark">
      <div className="container wide">
        <div className="row row-logo grid" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px' }}>
          <div className="col-logo" style={{ flex: '1' }}>
            <div className="col-row col-row-payoff">
              <p>You only live once, so think</p>
            </div>
            <div className="col-row flex flex-1 text-[30px] sm:text-[10px]  col-row-logo">
              <h1 style={{ color: 'rgba(192, 202, 201, 0.8)' }}>골드 브랜드</h1>
            </div>
          </div>
          <div className="col col-text styled-col" style={{ flex: '1', textAlign: 'right', paddingLeft: '20px' }}>
            <div className="col-row col-row-text">
              <p>We’re a luxury clothing boutique dedicated to offering exclusive fashion pieces that help you stand out in every occasion.</p>
            </div>
            <div className="col-row col-row-btn">
              <div className="btn">
                <a href="mailto:redahaloubi8@gmail.com" className="btn-click">
                  <div className="btn-icon">
                    <div className="icon-sprite">
                      <svg width={144} height={24} viewBox="0 0 144 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* SVG paths here - kept as is */}
                        <path d="M102.5 6.5H113.5V17.5H102.5V6.5ZM111.718 15.7179V8.28207H104.282V15.7179H111.718Z" fill="black" />
                        <path d="M30 12C30 8.70046 32.7005 6 36 6C39.2995 6 42 8.70046 42 12C42 15.2995 39.2995 18 36 18C32.7005 18 30 15.2995 30 12ZM40.1309 12C40.1309 9.73824 38.2618 7.86913 36 7.86913C33.7383 7.86913 31.8691 9.73824 31.8691 12C31.8691 14.2617 33.7383 16.1309 36 16.1309C38.2618 16.1309 40.1309 14.2617 40.1309 12Z" fill="black" />
                        <path d="M84.8248 13.9873V18H83.1752V13.9873L80.0625 17.1L78.8999 15.9375L82.0127 12.8248H78V11.1752H82.0127L78.8999 8.06247L80.0625 6.89995L83.1752 10.0127V6H84.8248V10.0127L87.9375 6.89995L89.1001 8.06247L85.9873 11.1752H90V12.8248H85.9873L89.1001 15.9375L87.9375 17.1L84.8248 13.9873Z" fill="black" />
                        <path d="M136.5 14.6138V17.5045L131.889 14.3058L127.5 17.5045V14.6138L131.889 11.5477L136.5 14.6138ZM136.5 9.56106V12.4731L131.889 9.27443L127.5 12.4731V9.56106L131.889 6.495L136.5 9.56106Z" fill="black" />
                        <path d="M59.6043 8.435V11.9362L57.3022 15.5638H55L57.3022 11.9362H55.9461V8.435H59.6065H59.6043ZM64.9978 8.435V11.9362L62.6957 15.5638H60.3935L62.6957 11.9362H61.3397V8.435H65H64.9978Z" fill="black" />
                        <path d="M10.1016 16.6517L8.36246 15.5498L10.2178 12.7367L7 11.7509L7.57904 9.77938L10.9712 10.7932V7.345H13.0288V10.7952L16.421 9.78139L17 11.7529L13.7522 12.7387L15.6075 15.5518L13.8684 16.6538L11.983 13.7545L10.0976 16.6538L10.1016 16.6517Z" fill="black" />
                      </svg>
                    </div>
                  </div>
                  <div className="btn-content">
                    <div className="btn-text">
                      <span>Contact us</span>
                      <span className="duplicate">Contact us</span>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="row row-links">
          <ul className="col col-sitemap">
            <li className="link large" data-link-status="not-active">
              <Link href="/AllProducts" className="link-click">
                <div className="link-content">
                  <div className="link-text">
                    <span>Product</span>
                    <span className="duplicate">Product</span>
                  </div>
                </div>
              </Link>
            </li>
            <li className="link large" data-link-status="not-active">
              <Link href="" className="link-click">
                <div className="link-content">
                  <div className="link-text">
                    <span>Men</span>
                    <span className="duplicate">Men</span>
                  </div>
                </div>
              </Link>
            </li>
            <li className="link large" data-link-status="not-active">
              <Link href="" className="link-click">
                <div className="link-content">
                  <div className="link-text">
                    <span>Kids</span>
                    <span className="duplicate">Kids</span>
                  </div>
                </div>
              </Link>
            </li>
            <li className="link large" data-link-status="not-active">
              <Link href="/AllProducts" className="link-click">
                <div className="link-content">
                  <div className="link-text">
                    <span>New Arrivals</span>
                    <span className="duplicate">New Arrivals</span>
                  </div>
                </div>
              </Link>
            </li>
          </ul>
          <ul className="col col-socials">
            {/* Social links here - kept as is, but using Next.js Link if needed */}
            <li className="social-link">
              <a href="#" target="_blank" className="social-link-click">
                {/* Instagram SVG */}
              </a>
            </li>
            <li className="social-link">
              <a href="#" target="_blank" className="social-link-click">
                {/* TikTok SVG */}
              </a>
            </li>
            <li className="social-link">
              <a href="https://www.linkedin.com/in/reda-haloubi-b41774209/" target="_blank" className="social-link-click">
                {/* LinkedIn SVG */}
              </a>
            </li>
          </ul>
        </div>
        <div className="row row-credentials">
          <div className="col col-copyright">
            <div className="copyright-visual">
              <div className="visual">
                <Image src="/img/logo-gb.png" alt="description of image" width={30}  height={30} style={{ objectFit: 'contain' }} />
              </div>
              <div className="text">
                <div className="top">
                  <h4 className="xxs">2024 © All rights reserved</h4>
                </div>
                <div className="bottom">
                  <p>골드 브랜드 in Tangier offers luxury clothing from top global brands with elegance.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col col-legal">
            <div className="col-row">
              <span className="eyebrow inactive">Legal</span>
            </div>
            <ul className="col-row col-row-links">
              <li className="link">
                <Link href="/general-terms" className="link-click">
                  <div className="link-content">
                    <div className="link-text">
                      <span>General Terms</span>
                      <span className="duplicate">General Terms</span>
                    </div>
                  </div>
                </Link>
              </li>
            </ul>
          </div>
          <div className="col col-credits">
            <div className="col-row">
              <span className="eyebrow inactive">Credits</span>
            </div>
            <div className="col-row col-row-links">
              <li className="link" target="_blank">
                <a href="https://github.com/rhaloubi" target="_blank" className="link-click">
                  <div className="link-content">
                    <div className="link-text">
                      <span>Design by Reda</span>
                      <span className="duplicate">Design by Reda</span>
                    </div>
                  </div>
                </a>
              </li>
              <li className="link" target="_blank">
                <a href="https://github.com/rhaloubi" target="_blank" className="link-click">
                  <div className="link-content">
                    <div className="link-text">
                      <span>Code by Reda</span>
                      <span className="duplicate">Code by Reda</span>
                    </div>
                  </div>
                </a>
              </li>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;