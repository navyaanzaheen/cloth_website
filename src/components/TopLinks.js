import React from "react";
import "./toplinks.css";

export default function TopLinks() {
  return (
    <div className="top-links-wrapper bg-light py-2 text-center">

      {/* First Dropdown */}
      <div className="hover-wrapper d-inline-block">
        <a href="/" className="mx-3 text-decoration-none text-dark">
          Great Summer Sale
        </a>
        <div className="custom-dropdown">
          <div className="left bg-light ps-5 w-100">
            <p className="mb-4 ps-3">Sale</p>
            {[
              "Unstitched",
              "Ideas Pret",
              "Ideas Home",
              "Ideas Man",
              "Salt Western Wear",
              "Kids",
              "Fragrances",
              "Accesssories",
            ].map((text, i) => (
              <a
                key={i}
                href="/ideas-pret"
                className="d-block text-decoration-none text-secondary px-5 mb-2"
              >
                {text}
              </a>
            ))}
          </div>

          <div className="right w-75">
            <img src="./images/dropdown/image_1.jpg" alt="I_1" />
            <img src="./images/dropdown/image_2.jpg" alt="I_2" />
            <img src="./images/dropdown/image_3.jpg" alt="I_3" />
            <img src="./images/dropdown/image_4.jpg" alt="I_4" />
          </div>
        </div>
      </div>

      {/* Inline Links */}
      <a href="/" className="mx-3 text-decoration-none text-dark fw-normal">
        Lawn25
      </a>
      <a href="/" className="mx-3 text-decoration-none text-dark fw-normal">
        New Arrival
      </a>

      {/* Second Dropdown */}
      <div className="hover-wrapper d-inline-block">
        <a href="/" className="text-decoration-none text-dark mx-3">
          Women
        </a>
        <div className="custom-dropdown justify-content-start">
          <div className="left bg-light text-center">
            <p className="mb-4 mx-5 px-5  text-start">Women</p>
            {[
              "Unstitched",
              "Unstitched To Stitched",
              "Ideas Pret ",
              "Weatern",
              "Shoes",
              "Bags",
              "Abaya Collection",
              "Jewellery",
              "Fragrances",
            ].map((text, i) => (
              <a
                key={i}
                href="/ideas-pret"
                className="d-block text-decoration-none text-secondary w-100 mx-5 px-5 mb-2 text-start"
              >
                {text}
              </a>
            ))}
          </div>
          <div className="right w-50">
            <img src="./images/dropdown/image_1.jpg" alt="I_1" />
            <img src="./images/dropdown/image_5.jpg" alt="I_2" />
            <img src="./images/dropdown/image_6.jpg" alt="I_3" />
            <img src="./images/dropdown/image_7.jpg" alt="I_4" />
          </div>
        </div>
      </div>

  <div className="hover-wrapper d-inline-block">
  <a href="/" className="mx-3 text-decoration-none text-dark">
    Men
  </a>
  <div className="custom-dropdown">
    <div className="left bg-light text-start">
      <p className="mb-4 text-start px-5 mx-5">Men</p>
      {[
        "Eastern",
        "Unstitched",
        "Weastern",
        "Shoes",
        "Fragrances",
      ].map((text, i) => (
        <a
          key={i}
          href="/ideas-pret"
          className="d-block text-decoration-none text-secondary text-start px-5 mx-5 mb-2"
        >
          {text}
        </a>
      ))}
    </div>
    <div className="right">
      <img src="./images/dropdown/image_8.jpg" alt="I_1" />
      <img src="./images/dropdown/image_9.jpg" alt="I_2" />
      <img src="./images/dropdown/image_10.jpg" alt="I_3" />
      <img src="./images/dropdown/image_11.jpg" alt="I_4" />
    </div>
  </div>
</div>


<div className="hover-wrapper d-inline-block">
  <a href="/" className="mx-3 text-decoration-none text-dark">
    Ideas Home 
  </a>
  <div className="custom-dropdown">
    <div className="left bg-light text-start">
      <p className="mb-4 text-start px-5 mx-5">Ideas Home</p>

      {[
        "Bedding",
        "Bedding Basics",
        "Home Acessories",
        "Bath Linenen",
        "Scented Candles",
      ].map((text, i) => (
        <a
          key={i}
          href="/ideas-pret"
          className="d-block text-decoration-none text-secondary text-start px-5 mx-5 mb-2"
        >
          {text}
        </a>
      ))}
    </div>
    <div className="right">
      <img src="./images/dropdown/image_12.jpg" alt="I_1" />
      <img src="./images/dropdown/image_13.jpg" alt="I_2" />
      <img src="./images/dropdown/image_14.jpg" alt="I_3" />
      <img src="./images/dropdown/image_15.jpg" alt="I_4" />
    </div>
  </div>
</div>


<div className="hover-wrapper d-inline-block">
  <a href="/" className="mx-3 text-decoration-none text-dark">
    Salt 
  </a>
  <div className="custom-dropdown">
    <div className="left bg-light text-start">
      <p className="mb-4 text-start px-5 mx-5">Salt</p>

      {[
        "Men",
        "Women",
        "Boys",
        "Girls",
        
      ].map((text, i) => (
        <a
          key={i}
          href="/ideas-pret"
          className="d-block text-decoration-none text-secondary text-start px-5 mx-5 mb-2"
        >
          {text}
        </a>
      ))}
    </div>
    <div className="right">
      <img src="./images/dropdown/image_16.jpg" alt="I_1" />
      <img src="./images/dropdown/image_17.jpg" alt="I_2" />
      <img src="./images/dropdown/image_18.jpg" alt="I_3" />
      <img src="./images/dropdown/image_19.jpg" alt="I_4" />
    </div>
  </div>
</div>



<div className="hover-wrapper d-inline-block kids-dropdown">
  <a href="/" className="mx-3 text-decoration-none text-dark">
    Kids 
  </a>
  <div className="custom-dropdown">
    <div className="left bg-light">
      <p className="mb-4 text-start px-5 mx-5">kids</p>

      {[
        "Girls",
        "Boys",
        "Home"
        
        
      ].map((text, i) => (
        <a
          key={i}
          href="/ideas-pret"
          className="d-block text-decoration-none text-secondary text-start px-5 mx-5 mb-2"
        >
          {text}
        </a>
      ))}
    </div>
    <div className="right">
      <img src="./images/dropdown/image_20.jpg" alt="I_1" />
      <img src="./images/dropdown/image_21.jpg" alt="I_2" />
    
    </div>
  </div>
</div>


<div className="hover-wrapper d-inline-block shoes-dropdown">
  <a href="/" className="mx-3 text-decoration-none text-dark">
    Shoes 
  </a>
  <div className="custom-dropdown">
    <div className="left bg-light text-start">
      <p className="mb-4 text-start px-5 mx-5">Shoes</p>

      {[
        "Women",
        "Men",
        
        
        
      ].map((text, i) => (
        <a
          key={i}
          href="/ideas-pret"
          className="d-block text-decoration-none text-secondary text-start px-5 mx-5 mb-2"
        >
          {text}
        </a>
      ))}
    </div>
    <div className="right">
      <img src="./images/dropdown/image_22.jpg" alt="I_1" />
      <img src="./images/dropdown/image_11.jpg" alt="I_2" />
    
    </div>
  </div>
</div>


<div className="hover-wrapper d-inline-block bags-dropdown">
  <a href="/" className="mx-3 text-decoration-none text-dark">
    Bags 
  </a>
  <div className="custom-dropdown">
    <div className="left bg-light text-start">
      <p className="mb-4 text-start px-5 mx-5">Bags</p>

      {[
        "Wallet",
        "Tote Bags",
        "Shoulder Bags",
        "Hand Bags",
        "Fabric Bags",
        "Printed & Embroided Bags",
        "Buckket Bags",
        "Clutches"


        
        
        
      ].map((text, i) => (
        <a
          key={i}
          href="/ideas-pret"
          className="d-block text-decoration-none text-secondary text-start px-5 mx-5 mb-2"
        >
          {text}
        </a>
      ))}
    </div>
    <div className="right">
      <img src="./images/dropdown/image_2.jpg" alt="I_1" />
      <img src="./images/dropdown/image_23.jpg" alt="I_2" />
    
    </div>
  </div>
</div>












      {/* Remaining Links */}
      {["Fragrances"].map(
        (item, i) => (
          <a
            key={i}
            href="/"
            className="mx-3 text-decoration-none text-dark fw-normal"
          >
            {item}
          </a>
        )
      )}
    </div>
  );
}
