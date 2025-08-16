import React, { useState } from "react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";
import "./filter.css";

export default function FilterWithSidebar() {
  const [showFilter, setShowFilter] = useState(false);
  const [openSections, setOpenSections] = useState({
    category: true,
    discount: true,
    family: true,
    type: true,
    size: true,
    intensity: false,
    occasions: false,
    patternType: false,
    readyToWear: false,
    priceSection: false,
  });

  const [priceRange, setPriceRange] = useState([420, 37493]);

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div>
      {/* Filter Button */}
      <button
        className="filter-button"
        onClick={() => setShowFilter(!showFilter)}
      >
        <span className="filter-button-text">Filters</span>
        <img
          src="images/Filter/filter-image.svg"
          alt="Filter Icon"
          className="filter-button-icon"
        />
      </button>

      {/* Filter Sidebar */}
      {showFilter && (
        <div className="filter-sidebar">
          <button className="close-button" onClick={() => setShowFilter(false)}>
            &times;
          </button>
          <div className="filter-heading">
            <h5>Filter</h5>
          </div>

          {/* CATEGORY */}
          <div
            className="filter-subheading clickable"
            onClick={() => toggleSection("category")}
          >
            <h5>Category</h5>
          </div>
          {openSections.category && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="saleMensWear">
                  Sale On Mens Wear Collection
                </label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="saleMensWear"
                />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="saleOnKidClothing">Sale On Kids Clothing</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="saleOnKidClothing"
                />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="saleOnPretCollection">
                  Sale on Pret Collection
                </label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="saleOnPretCollection"
                />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="saleOnWomenUnstitchedSuit">
                  Sale on Women Unstitched Suits
                </label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="saleOnWomenUnstitchedSuit"
                />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="saleOnHomeBeddingEssentials">
                  Sale on Home Bedding Essentials
                </label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="saleOnHomeBeddingEssentials"
                />
              </div>
            </>
          )}

          {/* BIGGEST DISCOUNT */}
          <div
            className="my-3 clickable"
            onClick={() => toggleSection("discount")}
          >
            <h5 className="underlined-heading">Biggest Discount</h5>
          </div>
          {openSections.discount && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="discount11to20">11% to 20%</label>
                <input type="checkbox" id="discount11to20" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="discount21to30">21% to 30%</label>
                <input type="checkbox" id="discount21to30" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="discount31to40">31% to 40%</label>
                <input type="checkbox" id="discount31to40" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="discount41to50">41% to 50%</label>
                <input type="checkbox" id="discount41to50" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="discount51to60">51% to 60%</label>
                <input type="checkbox" id="discount51to60" />
              </div>
            </>
          )}

          {/* FRAGRANCE FAMILY */}
          <div
            className="my-3 clickable"
            onClick={() => toggleSection("family")}
          >
            <h5 className="underlined-heading">Fragrance Family</h5>
          </div>
          {openSections.family && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="citrusAmbery">Citrus Ambery</label>
                <input type="checkbox" id="citrusAmbery" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="citrusWoodyMusk">Citrus Woody Musk</label>
                <input type="checkbox" id="citrusWoodyMusk" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="floralFruity">Floral Fruity</label>
                <input type="checkbox" id="floralFruity" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="floralMusky">Floral Musky</label>
                <input type="checkbox" id="floralMusky" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="freshAmberyWoody">Fresh Ambery Woody</label>
                <input type="checkbox" id="freshAmberyWoody" />
              </div>
            </>
          )}

          {/* FRAGRANCE TYPE */}
          <div className="my-3 clickable" onClick={() => toggleSection("type")}>
            <h5 className="underlined-heading">Fragrance Type</h5>
          </div>
          {openSections.type && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="perfume">Perfume</label>
                <input type="checkbox" id="perfume" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="candles">Candles</label>
                <input type="checkbox" id="candles" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="giftSet">Gift Set</label>
                <input type="checkbox" id="giftSet" />
              </div>
            </>
          )}

          {/* FRAGRANCE SIZE */}
          <div className="my-3 clickable" onClick={() => toggleSection("size")}>
            <h5 className="underlined-heading">Fragrance Size</h5>
          </div>
          {openSections.size && (
            <div className="circle-options">
              <div className="circle-option">30ml</div>
              <div className="circle-option">50ml</div>
              <div className="circle-option">100ml</div>
              <div className="circle-option">170gm</div>
              <div className="circle-option">2550gm</div>
            </div>
          )}

          {/* INTENSITY */}
          <div
            className="my-4 clickable"
            onClick={() => toggleSection("intensity")}
          >
            <h5 className="underlined-heading">Intensity</h5>
          </div>
          {openSections.intensity && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="intensityMild">Mild</label>
                <input type="checkbox" id="intensityMild" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="intensitySoft">Soft</label>
                <input type="checkbox" id="intensitySoft" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="intensityStrong">Strong</label>
                <input type="checkbox" id="intensityStrong" />
              </div>
            </>
          )}

          {/* OCCASIONS */}
          <div
            className="my-4 clickable"
            onClick={() => toggleSection("occasions")}
          >
            <h5 className="underlined-heading">Occasions</h5>
          </div>
          {openSections.occasions && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="occasionFormal">Formal</label>
                <input type="checkbox" id="occasionFormal" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="occasionNight">Night</label>
                <input type="checkbox" id="occasionNight" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="occasionCasual">Casual</label>
                <input type="checkbox" id="occasionCasual" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="occasionHomely">Homely</label>
                <input type="checkbox" id="occasionHomely" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="occasionOutdoor">Outdoor</label>
                <input type="checkbox" id="occasionOutdoor" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="sporty">Sporty</label>
                <input type="checkbox" id="sporty" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="summer">Summer</label>
                <input type="checkbox" id="summer" />
              </div>
            </>
          )}

          {/* PATTERN TYPE */}
          <div
            className="my-4 clickable"
            onClick={() => toggleSection("patternType")}
          >
            <h5 className="underlined-heading">Pattern Type</h5>
          </div>
          {openSections.patternType && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="patternPlain">Plain</label>
                <input type="checkbox" id="patternPlain" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="patternPrinted">Printed</label>
                <input type="checkbox" id="patternPrinted" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="patternChecks">Checks</label>
                <input type="checkbox" id="patternChecks" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="patternTextured">Textured</label>
                <input type="checkbox" id="patternTextured" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="patternColorBlock">Colour Block</label>
                <input type="checkbox" id="patternColorBlock" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="patternGraphic">Graphic</label>
                <input type="checkbox" id="patternGraphic" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="patternStripe">Stripe</label>
                <input type="checkbox" id="patternStripe" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="patternPattern">Pattern</label>
                <input type="checkbox" id="patternPattern" />
              </div>
            </>
          )}

          {/* READY TO WEAR TYPE */}
          <div
            className="my-4 clickable"
            onClick={() => toggleSection("readyToWear")}
          >
            <h5 className="underlined-heading">Ready To Wear Type</h5>
          </div>
          {openSections.readyToWear && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="readyToWearOnePiece">1 Piece</label>
                <input type="checkbox" id="readyToWearOnePiece" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="readyToWearTwoPiece">2 Piece</label>
                <input type="checkbox" id="readyToWearTwoPiece" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="readyToWearThreePiece">3 Piece</label>
                <input type="checkbox" id="readyToWearThreePiece" />
              </div>
            </>
          )}

          {/* PRICE RANGE SLIDER */}
          <div
            className="my-4 clickable"
            onClick={() => toggleSection("priceSection")}
          >
            <h5 className="underlined-heading">Price</h5>
          </div>
          {openSections.priceSection && (
            <div
              className="filter-checkbox mb-3"
              style={{ display: "block", textAlign: "center" }}
            >
              <Slider
                range
                min={420}
                max={37493}
                value={priceRange}
                onChange={(value) => setPriceRange(value)}
                allowCross={false}
                trackStyle={[{ backgroundColor: "lightgreen", height: 6 }]}
                handleStyle={[
                  {
                    borderColor: "#0d6efd",
                    height: 20,
                    width: 20,
                    marginTop: -7,
                    backgroundColor: "#fff",
                  },
                  {
                    borderColor: "#0d6efd",
                    height: 20,
                    width: 20,
                    marginTop: -7,
                    backgroundColor: "#fff",
                  },
                ]}
                railStyle={{ backgroundColor: "#ddd", height: 6 }}
              />
              <label
                className="form-label"
                style={{ display: "block", marginTop: "8px", color: "#555" }}
              >
                PKR {priceRange[0]} - PKR {priceRange[1]}
              </label>
            </div>
          )}

          <div
            className="my-4 clickable"
            onClick={() => toggleSection("readyToWear")}
          >
            <h5 className="underlined-heading">Product Type</h5>
          </div>
          {openSections.readyToWear && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="readyToWearOnePiece">1 Piece</label>
                <input type="checkbox" id="readyToWearOnePiece" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="readyToWearTwoPiece">2 Piece</label>
                <input type="checkbox" id="readyToWearTwoPiece" />
              </div>
              <div className="filter-checkbox">
                <label htmlFor="readyToWearThreePiece">3 Piece</label>
                <input type="checkbox" id="readyToWearThreePiece" />
              </div>
            </>
          )}

          <div
            className="my-4 clickable"
            onClick={() => toggleSection("colorSection")}
          >
            <h5 className="underlined-heading">Color</h5>
          </div>

          {openSections.colorSection && (
            <div className="color-options">
              <div
                className="color-circle"
                style={{ backgroundColor: "black" }}
                title="Black"
              ></div>
              <div
                className="color-circle"
                style={{ backgroundColor: "white", border: "1px solid #ccc" }}
                title="White"
              ></div>
              <div
                className="color-circle"
                style={{ backgroundColor: "red" }}
                title="Red"
              ></div>
              <div
                className="color-circle"
                style={{ backgroundColor: "blue" }}
                title="Blue"
              ></div>
              <div
                className="color-circle"
                style={{ backgroundColor: "green" }}
                title="Green"
              ></div>
              <div
                className="color-circle"
                style={{ backgroundColor: "yellow" }}
                title="Yellow"
              ></div>
              <div
                className="color-circle"
                style={{ backgroundColor: "pink" }}
                title="Pink"
              ></div>
              <div
                className="color-circle"
                style={{ backgroundColor: "orange" }}
                title="Orange"
              ></div>
              <div
                className="color-circle"
                style={{ backgroundColor: "purple" }}
                title="Purple"
              ></div>
              <div
                className="color-circle"
                style={{ backgroundColor: "brown" }}
                title="Brown"
              ></div>
              <div
                className="color-circle"
                style={{ backgroundColor: "grey" }}
                title="Grey"
              ></div>
              <div
                className="color-circle"
                style={{ backgroundColor: "maroon" }}
                title="Maroon"
              ></div>
            </div>
          )}

          <div
            className="my-4 clickable"
            onClick={() => toggleSection("kidsType")}
          >
            <h5 className="underlined-heading">Kids Type</h5>
          </div>

          {openSections.kidsType && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="juniorBoys">Junior Boys</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="juniorBoys"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="juniorGirls">Junior Girls</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="juniorGirls"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="toddlerBoys">Toddler Boys</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="toddlerBoys"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="toddlerGirls">Toddler Girls</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="toddlerGirls"
                />
              </div>
            </>
          )}

          <div
            className="my-4 clickable"
            onClick={() => toggleSection("threadCount")}
          >
            <h5 className="underlined-heading">Thread Count</h5>
          </div>

          {openSections.threadCount && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="tc150">TC-150</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="tc150"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="tc200">TC-200</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="tc200"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="tc250">TC-250</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="tc250"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="tc300">TC-300</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="tc300"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="tc400">TC-400</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="tc400"
                />
              </div>
            </>
          )}

          <div
            className="my-4 clickable"
            onClick={() => toggleSection("gender")}
          >
            <h5 className="underlined-heading">Gender</h5>
          </div>

          {openSections.gender && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="genderMen">Men</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="genderMen"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="genderWomen">Women</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="genderWomen"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="genderKids">Kids</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="genderKids"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="genderUnisex">Unisex</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="genderUnisex"
                />
              </div>
            </>
          )}

          <div
            className="my-4 clickable"
            onClick={() => toggleSection("shirtFabric")}
          >
            <h5 className="underlined-heading">Shirt Fabric</h5>
          </div>

          {openSections.shirtFabrics && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="fabricLawn">Lawn</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="fabricLawn"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="fabricChiffon">Chiffon</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="fabricChiffon"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="fabricJacquard">Jacquard</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="fabricJacquard"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="fabricSwissVoile">Swiss Voile</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="fabricSwissVoile"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="fabricBlended">Blended</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="fabricBlended"
                />
              </div>
            </>
          )}

          <div
            className="my-4 clickable"
            onClick={() => toggleSection("gender")}
          >
            <h5 className="underlined-heading">Gender</h5>
          </div>

          {openSections.gender && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="genderMen">Men</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="genderMen"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="genderWomen">Women</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="genderWomen"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="genderKids">Kids</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="genderKids"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="genderUnisex">Unisex</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="genderUnisex"
                />
              </div>
            </>
          )}

          <div
            className="my-4 clickable"
            onClick={() => toggleSection("dupattaFabrics")}
          >
            <h5 className="underlined-heading">Dupatta Fabric</h5>
          </div>

          {openSections.dupattaFabrics && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="dupattaLawn">Lawn</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="dupattaLawn"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="dupattaChiffon">Chiffon</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="dupattaChiffon"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="dupattaCottonNet">Cotton Net</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="dupattaCottonNet"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="dupattaJacquard">Jacquard</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="dupattaJacquard"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="dupattaKhaddiNet">Khaddi Net</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="dupattaKhaddiNet"
                />
              </div>
            </>
          )}

          <div
            className="my-4 clickable"
            onClick={() => toggleSection("homeFabrics")}
          >
            <h5 className="underlined-heading">Home Fabrics</h5>
          </div>

          {openSections.homeFabrics && (
            <>
              <div className="filter-checkbox">
                <label htmlFor="homeFabricCotton">Cotton</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="homeFabricCotton"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="homeFabricEasyCare">Easy Care</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="homeFabricEasyCare"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="homeFabricVelvet">Velvet</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="homeFabricVelvet"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="homeFabricPolyCotton">Poly Cotton</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="homeFabricPolyCotton"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="homeFabricCottonRich">Cotton Rich</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="homeFabricCottonRich"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="homeFabricMicroFiber">Micro Fiber</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="homeFabricMicroFiber"
                />
              </div>

              <div className="filter-checkbox">
                <label htmlFor="homeFabricPolyester">Polyester</label>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="homeFabricPolyester"
                />
              </div>
            </>
          )}

          <div
  className="my-4 clickable"
  onClick={() => toggleSection("womenSize")}
>
  <h5 className="underlined-heading">Women Size</h5>
</div>

{openSections.womenSize && (
  <div className="circle-options">
    <div className="circle-option">XS</div>
    <div className="circle-option">S</div>
    <div className="circle-option">M</div>
    <div className="circle-option">L</div>
    <div className="circle-option">XL</div>
    <div className="circle-option">XXL</div>
    <div className="circle-option">26</div>
    <div className="circle-option">27</div>
    <div className="circle-option">28</div>
    <div className="circle-option">29</div>
    <div className="circle-option">30</div>
    <div className="circle-option">31</div>
    <div className="circle-option">32</div>
    <div className="circle-option">33</div>
    <div className="circle-option">34</div>
    <div className="circle-option">FS</div>
    <div className="circle-option">M-L</div>
  </div>
)}



          <div
  className="my-4 clickable"
  onClick={() => toggleSection("womenSize")}
>
  <h5 className="underlined-heading">Men Size</h5>
</div>

{openSections.womenSize && (
  <div className="circle-options">
    <div className="circle-option">XS</div>
    <div className="circle-option">S</div>
    <div className="circle-option">M</div>
    <div className="circle-option">L</div>
    <div className="circle-option">XL</div>
    <div className="circle-option">XXL</div>
    <div className="circle-option">14.5</div>
    <div className="circle-option">15</div>
    <div className="circle-option">15.5</div>
    <div className="circle-option">16</div>
    <div className="circle-option">16.5</div>
    <div className="circle-option">17</div>
    <div className="circle-option">17.5</div>
    <div className="circle-option">32X32</div>
    <div className="circle-option">34X32</div>
    <div className="circle-option">36X32</div>
    <div className="circle-option">38X32</div>
    <div className="circle-option">29</div>
    <div className="circle-option">30</div>
    <div className="circle-option">31</div>
    <div className="circle-option">32</div>
    <div className="circle-option">33</div>
    <div className="circle-option">34</div>
    <div className="circle-option">36</div>
    <div className="circle-option">38</div>
    <div className="circle-option">40</div>
    <div className="circle-option">30X30</div>
    <div className="circle-option">40X32</div>
  </div>
)}





        </div>
      )}
    </div>
  );
}
