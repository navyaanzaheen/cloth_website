import React from 'react'
import './ideasreward.css'

export default function IdeasReward() {
  return (
    <div>
      <div className="r-row text-center">
        <h1 className="royalty-heading upper-case text-center mt-5">INTRODUCING</h1>
        <img className="royalty-logo" src="https://www.gulahmedshop.com/media/wysiwyg/cms-page/00_royalty_points/23_03_16/01_r-ideas-logo.png" alt="" />
      </div>

      <div className="r-row flex">
        <div className="r-column">
          <a className="sign-up d-flex" href="/customer/account/create/">Sign up Now</a>
          <div className="general-theme upper-case promo-1 mt-0">And get a bonus of</div>
          <div className="ideas-theme upper-case promo-amount mt-0">PKR 200</div>
        </div>
        <div className="r-column">
          <img className="r-mark-1" src="https://www.gulahmedshop.com/media/wysiwyg/cms-page/00_royalty_points/23_03_16/02_r-marketing-1.png?format=jpg" alt="" />
        </div>
      </div>

      <div className="r-row flex">
        <div className="r-column">
          <img className="r-mark-2" src="https://www.gulahmedshop.com/media/wysiwyg/cms-page/00_royalty_points/23_03_16/03_r-marketing-2.png?format=jpg" alt="" />
        </div>
        <div className="r-column">
          <div className="rs-row header">
            <span className="general-theme">Earn Rewards </span>
            <span className="ideas-theme">While You Shop</span>
          </div>
          <div className="rs-row flex">
            <div className="rs-column">
              <img className="rs-mark-1" src="https://www.gulahmedshop.com/media/wysiwyg/cms-page/00_royalty_points/23_03_16/04_r-gift-img.png?format=jpg" alt="" />
              <div className="general-theme promo-2 small-text mt-2">Special Birthday Offers</div>
            </div>
            <div className="rs-column">
              <img className="rs-mark-2" src="https://www.gulahmedshop.com/media/wysiwyg/cms-page/00_royalty_points/23_03_16/05_r-early-access.png?format=jpg" alt="" />
              <div className="general-theme promo-2 small-text mt-2">Early Access To Sales</div>
            </div>
            <div className="rs-column">
              <img className="rs-mark-3" src="https://www.gulahmedshop.com/media/wysiwyg/cms-page/00_royalty_points/23_03_16/06_r-bonus.png?format=jpg" alt="" />
              <div className="general-theme promo-2 small-text mt-2">Shopping Bonus &amp; Benefits</div>
            </div>
          </div>
        </div>
      </div>

      <div className="r-row">
        <div className="general-theme rs-row header text-center">How Does This Work?</div>
        <div className="rs-row flex">
          <div className="rs-column">
            <div className="ideas-theme head">01</div>
            <img className="rss-mark-1" src="https://www.gulahmedshop.com/media/wysiwyg/cms-page/00_royalty_points/23_03_16/07_r-signup.png?format=jpg" alt="" />
            <div className="rss-row small-text">
              <span className="general-theme"><strong>Online: </strong></span>
              <span className="ideas-theme">Sign up </span>
              <span className="general-theme">on our </span>
              <span className="ideas-theme">website, </span>
              <span className="general-theme">Create an account and Shop for </span>
              <span className="ideas-theme">PKR 5000+</span>
              <p></p>
              <span className="general-theme"><strong>Retail: </strong>Provide your </span>
              <span className="ideas-theme">mobile number </span>
              <span className="general-theme">on cash counter to receive OTP via SMS. Enter OTP to complete registration</span>
            </div>
          </div>

          <div className="rs-column">
            <div className="ideas-theme head">02</div>
            <img className="rss-mark-2" src="https://www.gulahmedshop.com/media/wysiwyg/cms-page/00_royalty_points/23_03_16/08_r-earn.png?format=jpg" alt="" />
            <div className="rss-row small-text">
              <span className="ideas-theme">Start earning </span>
              <span className="general-theme">points from next purchase according to your tier </span>
              <span className="ideas-theme">(Bronze, Silver, Gold, Platinum)</span>
            </div>
          </div>

          <div className="rs-column">
            <div className="ideas-theme head">03</div>
            <img className="rss-mark-3" src="https://www.gulahmedshop.com/media/wysiwyg/cms-page/00_royalty_points/23_03_16/09_r-redeem.png?format=jpg" alt="" />
            <div className="rss-row small-text">
              <span className="ideas-theme">Redeem points </span>
              <span className="general-theme">on our </span>
              <span className="ideas-theme">website </span>
              <span className="general-theme">or at your nearest </span>
              <span className="ideas-theme">ideas outlet</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
